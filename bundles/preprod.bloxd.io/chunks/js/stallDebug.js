export const id = 69;
export const ids = [69];
export const modules = {
  5920: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => ZF,
      B: () => WF,
      F: () => lF,
      G: () => DF,
      H: () => hF,
      I: () => YF,
      K: () => JF,
      L: () => vF,
      N: () => yF,
      P: () => RF,
      d: () => KF,
      h: () => zF,
      i: () => CF,
      l: () => HF,
      n: () => sF,
      r: () => tF,
      s: () => qF,
      u: () => gF,
      w: () => oF,
      z: () => iF
    });
    const HF = {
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
      oF = "_vs2fs_location0";

    function vF(FF) {
      return FF.replace(`\nvec3 ${oF} = vec3(0);\n`, `\nout vec3 ${oF};\n`)
    }
    const WF = 0,
      tF = 4,
      KF = 6,
      zF = [0, 1, 2, 0, 2, 3],
      CF = 2048,
      qF = 4,
      gF = 256,
      iF = 64,
      lF = 268435456,
      sF = 65536,
      ZF = /^#version [^\n]*\/\/ program (\S+)$/m;

    function yF(FF) {
      return null === FF.name ? `#${FF.id}` : `#${FF.id} ${FF.name}`
    }
    const JF = [],
      RF = new WeakMap,
      DF = new WeakMap,
      hF = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let bF = 1;
    const OF = new WeakMap;

    function YF(FF) {
      if (null === FF) return 0;
      let jF = OF.get(FF);
      return void 0 === jF && (jF = bF++, OF.set(FF, jF)), jF
    }
  },
  5925: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      e: () => vF,
      i: () => WF,
      l: () => tF
    });
    var HF = pF(5933);
    const oF = 20,
      vF = 24,
      WF = Reflect.apply;

    function tF(FF, jF, pF) {
      if (!FF) return;
      const oF = FF[jF];
      if ("function" === typeof oF) {
        const vF = pF(oF);
        FF[jF] = vF, (0, HF.u)(vF, oF)
      }
    }
  },
  56021: (FF, jF, pF) => {
    pF.d(jF, {
      startStallDebug: () => bj
    });
    var HF = pF(6070),
      oF = pF(4155),
      vF = pF(5666),
      WF = pF(5920),
      tF = pF(5925);
    const KF = 5121,
      zF = 5120,
      CF = 5125,
      qF = 5124,
      gF = 5126,
      iF = 32819,
      lF = 32820,
      sF = 33635,
      ZF = 33640,
      yF = 35899,
      JF = 35902,
      RF = 34042,
      DF = 36269,
      hF = 33319,
      bF = 33320,
      OF = 6410,
      YF = 6407,
      XF = 36248,
      QF = 6408,
      mF = 36249,
      IF = new Map([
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

    function MF(FF, jF) {
      switch (jF) {
        case iF:
        case lF:
        case sF:
          return 2;
        case ZF:
        case yF:
        case JF:
        case RF:
          return 4;
        case DF:
          return 8
      }
      return (jF === KF || jF === zF ? 1 : jF === gF || jF === CF || jF === qF ? 4 : 2) * function(FF) {
        switch (FF) {
          case hF:
          case bF:
          case OF:
            return 2;
          case YF:
          case XF:
            return 3;
          case QF:
          case mF:
            return 4;
          default:
            return 1
        }
      }(FF)
    }

    function TF(FF) {
      var jF;
      return null !== (jF = IF.get(FF)) && void 0 !== jF ? jF : 4
    }

    function LF(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        vF = 0;
      for (let WF = 0; WF < Math.max(1, jF); WF++) vF += Math.max(1, pF >> WF) * Math.max(1, HF >> WF) * oF;
      return vF * TF(FF)
    }

    function xF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (FF instanceof ArrayBuffer) return FF.byteLength;
      if (!ArrayBuffer.isView(FF)) return 0;
      const HF = "BYTES_PER_ELEMENT" in FF ? FF.BYTES_PER_ELEMENT : 1,
        oF = FF.byteLength / HF,
        vF = pF > 0 ? pF : oF - jF;
      return Math.max(0, vF) * HF
    }

    function fF(FF) {
      return "number" === typeof FF ? FF : 0
    }

    function aF(FF, jF, pF, HF, oF) {
      var vF, WF, tF;
      const KF = function(FF) {
          var jF, pF, HF, oF, vF, WF, tF, KF;
          if ("object" !== typeof FF || null === FF || ArrayBuffer.isView(FF)) return null;
          const zF = null !== (jF = null === (pF = FF.constructor) || void 0 === pF ? void 0 : pF.name) && void 0 !== jF ? jF : "image",
            CF = FF,
            qF = null !== (HF = null !== (oF = null !== (vF = CF.naturalWidth) && void 0 !== vF ? vF : CF.videoWidth) && void 0 !== oF ? oF : CF.displayWidth) && void 0 !== HF ? HF : CF.width,
            gF = null !== (WF = null !== (tF = null !== (KF = CF.naturalHeight) && void 0 !== KF ? KF : CF.videoHeight) && void 0 !== tF ? tF : CF.displayHeight) && void 0 !== WF ? WF : CF.height;
          return "number" !== typeof qF || "number" !== typeof gF ? null : {
            kind: zF,
            width: qF,
            height: gF
          }
        }(FF),
        zF = "number" === typeof HF ? HF : null !== (vF = null === KF || void 0 === KF ? void 0 : KF.width) && void 0 !== vF ? vF : 0,
        CF = "number" === typeof oF ? oF : null !== (WF = null === KF || void 0 === KF ? void 0 : KF.height) && void 0 !== WF ? WF : 0;
      return {
        bytes: zF * CF * MF(fF(jF), fF(pF)),
        alloc: 0,
        w: zF,
        h: CF,
        kind: null !== (tF = null === KF || void 0 === KF ? void 0 : KF.kind) && void 0 !== tF ? tF : "image"
      }
    }

    function VF(FF, jF, pF, HF, oF, vF) {
      const WF = fF(jF),
        tF = fF(pF),
        KF = WF * tF * Math.max(1, fF(HF)) * MF(fF(oF), fF(vF));
      return null === FF || void 0 === FF ? {
        bytes: 0,
        alloc: KF,
        w: WF,
        h: tF,
        kind: ""
      } : "number" === typeof FF ? {
        bytes: KF,
        alloc: 0,
        w: WF,
        h: tF,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(FF) ? {
        bytes: KF,
        alloc: 0,
        w: WF,
        h: tF,
        kind: ""
      } : aF(FF, oF, vF, WF, tF)
    }

    function EF(FF, jF, pF) {
      return {
        bytes: "number" === typeof FF ? FF : xF(FF),
        alloc: 0,
        w: fF(jF),
        h: fF(pF),
        kind: "compressed"
      }
    }

    function dF(FF, jF, pF, HF) {
      return {
        bytes: xF(FF, fF(pF), fF(HF)),
        alloc: jF,
        w: null,
        h: null,
        kind: ""
      }
    }
    class nF {
      constructor(FF, jF) {
        this.cols = FF, this.max = jF, this.rows = [], this.dropped = 0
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

    function BF(FF, jF) {
      return FF.indexOf(jF)
    }

    function AF(FF) {
      return Math.round(10 * FF) / 10
    }
    const UF = 5e3,
      eF = ["at", "tag", "Cq", "w", "h", "bytes", "callMs"],
      GF = ["at", "key", "pipe"],
      SF = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      wF = BF(SF, "read"),
      cF = BF(SF, "statusMs"),
      uF = BF(SF, "drawnBefore"),
      rF = BF(SF, "firstDrawAt");
    class kF {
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
        }, this.ups = new nF(eF, UF), this.pipes = new nF(GF, UF), this.links = new nF(SF, UF), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const jF = (jF, pF) => {
          PF(FF, jF, ((FF, jF, HF) => (this.counted(FF) && pF(FF, jF), (0, tF.i)(HF, FF, jF))))
        };
        PF(FF, "fenceSync", ((FF, jF, pF) => (this.main = FF, (0, tF.i)(pF, FF, jF))));
        for (const pF of ["createTexture", "createBuffer"]) PF(FF, pF, ((FF, jF, pF) => {
          var HF;
          const oF = (0, tF.i)(pF, FF, jF),
            vF = null === (HF = window.bloxdRenderDebug) || void 0 === HF ? void 0 : HF.stallLabel;
          return null !== oF && "object" === typeof oF && vF && (this.labels.set(oF, vF), this.labelled++), oF
        }));
        jF("activeTexture", ((FF, jF) => {
          let [pF] = jF;
          this.unit = pF - WF.l.TEXTURE0
        })), jF("bindTexture", ((FF, jF) => {
          let [pF, HF] = jF;
          this.frame.binds++, this.textures.set(65536 * this.unit + pF, HF)
        }));
        for (const pF of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) jF(pF, ((FF, jF) => {
          this.frame.binds++;
          const HF = "bindBuffer" === pF ? jF[1] : jF[2];
          jF[0] === WF.l.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = HF : this.elements.set(this.vao, HF) : this.buffers.set(jF[0], HF)
        }));
        jF("bindVertexArray", ((FF, jF) => {
          let [pF] = jF;
          this.frame.binds++, this.vao = pF
        })), jF("bindSampler", (() => {
          this.frame.binds++
        })), jF("useProgram", ((FF, jF) => {
          let [pF] = jF;
          this.frame.binds++, this.program = pF
        })), jF("bindFramebuffer", ((FF, jF) => {
          let [pF, HF] = jF;
          if (this.frame.binds++, pF === WF.l.FRAMEBUFFER || pF === WF.l.DRAW_FRAMEBUFFER) {
            var oF;
            if (HF !== this.drawTarget) null === (oF = this.onTargetSwitch) || void 0 === oF || oF.call(this, FF);
            this.drawTarget = HF
          }
        }));
        for (const pF of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) jF(pF, (() => {
          this.draw()
        }));
        for (const pF of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) jF(pF, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        jF("flush", (() => {
          this.frame.flushes++
        }));
        for (const pF of ["readPixels", "getBufferSubData"]) jF(pF, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(jF), this.installUploads(FF), this.installLinks(FF, jF), PF(FF, "getExtension", ((FF, jF, pF) => {
          const HF = (0, tF.i)(pF, FF, jF);
          return "WEBGL_multi_draw" === jF[0] && null !== HF && "object" === typeof HF && this.wrapMultiDraw(FF, HF), HF
        }))
      }
      draw() {
        var FF, jF;
        this.frame.draws++, this.pass.draws++;
        const pF = this.program;
        if (null === pF || this.drawn.has(pF)) return;
        this.drawn.add(pF), this.frame.newPipes++, this.pass.newPipes++;
        const HF = AF(this.now()),
          oF = this.programs.get(pF);
        null !== oF && void 0 !== oF && oF.link && null === oF.link[rF] && (oF.link[rF] = HF), this.pipes.push([HF, null !== (FF = null === oF || void 0 === oF ? void 0 : oF.name) && void 0 !== FF ? FF : "?", null !== (jF = null === oF || void 0 === oF ? void 0 : oF.id) && void 0 !== jF ? jF : 0])
      }
      wrapMultiDraw(FF, jF) {
        var pF = this;
        const HF = jF;
        if (!HF.bloxdStall) {
          HF.bloxdStall = !0;
          for (const oF of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const vF = HF[oF];
            "function" === typeof vF && (HF[oF] = function() {
              pF.counted(FF) && pF.draw();
              for (var HF = arguments.length, oF = new Array(HF), WF = 0; WF < HF; WF++) oF[WF] = arguments[WF];
              return (0, tF.i)(vF, jF, oF)
            })
          }
        }
      }
      installAllocations(FF) {
        FF("texStorage2D", ((FF, jF) => {
          const [, pF, HF, oF, vF] = jF;
          this.frame.allocBytes += LF(HF, pF, oF, vF)
        })), FF("texStorage3D", ((FF, jF) => {
          const [, pF, HF, oF, vF, WF] = jF;
          this.frame.allocBytes += LF(HF, pF, oF, vF, WF)
        })), FF("renderbufferStorage", ((FF, jF) => {
          const [, pF, HF, oF] = jF;
          this.frame.allocBytes += HF * oF * TF(pF)
        })), FF("renderbufferStorageMultisample", ((FF, jF) => {
          const [, pF, HF, oF, vF] = jF;
          this.frame.allocBytes += Math.max(1, pF) * oF * vF * TF(HF)
        }))
      }
      installUploads(FF) {
        const jF = (jF, pF) => {
          PF(FF, jF, ((FF, HF, oF) => {
            if (!this.counted(FF)) return (0, tF.i)(oF, FF, HF);
            const vF = this.now(),
              WF = (0, tF.i)(oF, FF, HF);
            return this.uploaded(jF, HF, pF(HF), vF, this.now() - vF), WF
          }))
        };
        jF("texImage2D", (FF => 6 === FF.length ? aF(FF[5], FF[3], FF[4]) : VF(FF[8], FF[3], FF[4], 1, FF[6], FF[7]))), jF("texSubImage2D", (FF => 7 === FF.length ? aF(FF[6], FF[4], FF[5]) : VF(FF[8], FF[4], FF[5], 1, FF[6], FF[7]))), jF("texImage3D", (FF => VF(FF[9], FF[3], FF[4], FF[5], FF[7], FF[8]))), jF("texSubImage3D", (FF => VF(FF[10], FF[5], FF[6], FF[7], FF[8], FF[9]))), jF("compressedTexImage2D", (FF => EF(FF[6], FF[3], FF[4]))), jF("compressedTexSubImage2D", (FF => EF(FF[7], FF[4], FF[5]))), jF("bufferData", (FF => "number" === typeof FF[1] ? dF(0, FF[1]) : dF(FF[1], 0, FF[3], FF[4]))), jF("bufferSubData", (FF => dF(FF[2], 0, FF[3], FF[4])))
      }
      uploaded(FF, jF, pF, HF, oF) {
        if (this.frame.allocBytes += pF.alloc, 0 !== pF.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += pF.bytes, this.pass.upBytes += pF.bytes, pF.bytes >= 65536 || oF >= 10) {
            const vF = this.tagOf(FF, jF[0]);
            this.ups.push([AF(HF), vF, pF.kind ? `${FF}:${pF.kind}` : FF, pF.w, pF.h, pF.bytes, AF(oF)])
          }
          var vF;
          if (pF.bytes >= 1048576) null === (vF = this.onBigUpload) || void 0 === vF || vF.call(this)
        }
      }
      tagOf(FF, jF) {
        let pF;
        if (FF.startsWith("buffer")) pF = jF !== WF.l.ELEMENT_ARRAY_BUFFER ? this.buffers.get(jF) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const FF = jF > WF.l.TEXTURE_CUBE_MAP && jF <= WF.l.TEXTURE_CUBE_MAP + 7 ? WF.l.TEXTURE_CUBE_MAP : jF;
          pF = this.textures.get(65536 * this.unit + FF)
        }
        return pF && this.labels.get(pF) || "?"
      }
      installLinks(FF, jF) {
        jF("shaderSource", ((FF, jF) => {
          let [pF, HF] = jF;
          "string" === typeof HF && this.sources.set(pF, HF)
        })), jF("attachShader", ((FF, jF) => {
          var pF;
          let [HF, oF] = jF;
          const vF = null !== (pF = this.attached.get(HF)) && void 0 !== pF ? pF : [];
          vF.push(oF), this.attached.set(HF, vF)
        })), jF("linkProgram", ((FF, jF) => {
          var pF;
          let [HF] = jF;
          const oF = null !== (pF = this.programs.get(HF)) && void 0 !== pF ? pF : {
            id: this.nextProgram++,
            name: this.nameOf(HF),
            link: null
          };
          this.programs.set(HF, oF), oF.link && null === oF.link[wF] && this.linksPending--, oF.link = [oF.id, oF.name, AF(this.now()), null, null, 0, null], this.linksPending++, this.links.push(oF.link)
        })), PF(FF, "getProgramParameter", ((FF, jF, pF) => {
          var HF;
          const oF = jF[1] === WF.l.LINK_STATUS && this.counted(FF) ? this.programs.get(jF[0]) : void 0;
          if (null !== (null === oF || void 0 === oF || null === (HF = oF.link) || void 0 === HF ? void 0 : HF[wF])) return (0, tF.i)(pF, FF, jF);
          const vF = this.now(),
            KF = (0, tF.i)(pF, FF, jF),
            zF = this.now(),
            CF = oF.link;
          return CF[wF] = AF(zF), CF[cF] = AF(zF - vF), CF[uF] = null === CF[rF] ? 0 : 1, this.linksPending--, KF
        }))
      }
      nameOf(FF) {
        for (const oF of null !== (jF = this.attached.get(FF)) && void 0 !== jF ? jF : []) {
          var jF, pF, HF;
          const FF = null === (pF = WF.A.exec(null !== (HF = this.sources.get(oF)) && void 0 !== HF ? HF : "")) || void 0 === pF ? void 0 : pF[1];
          if (FF) return FF
        }
        return "?"
      }
    }

    function PF(FF, jF, pF) {
      (0, tF.l)(FF, jF, (FF => function() {
        for (var jF = arguments.length, HF = new Array(jF), oF = 0; oF < jF; oF++) HF[oF] = arguments[oF];
        return pF(this, HF, FF)
      }))
    }
    const NF = 37143;
    class Fj {
      constructor(FF) {
        this.fenceSync = FF, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(FF, jF, pF) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const HF = this.fenceSync(FF);
        return null === HF ? (this.skipped++, !1) : (this.pending.push({
          gl: FF,
          sync: HF,
          row: jF,
          doneCol: pF
        }), !0)
      }
      poll(FF, jF) {
        if (0 === this.pending.length) return;
        this.polls++;
        const pF = null === jF || FF - jF > 8;
        let HF = 0;
        for (const oF of this.pending) {
          if (oF.gl.isContextLost()) {
            HF++;
            continue
          }
          const jF = oF.gl.getSyncParameter(oF.sync, 37140);
          if (37144 === jF) break;
          37145 === jF ? (oF.row[oF.doneCol] = AF(FF), oF.row[oF.doneCol + 1] = pF ? 1 : 0, pF && this.lateDone++, oF.gl.deleteSync(oF.sync), HF++) : (oF.row[oF.doneCol + 1] = -1, HF++)
        }
        this.pending.splice(0, HF)
      }
      dropAll() {
        for (const FF of this.pending) FF.gl.isContextLost() || FF.gl.deleteSync(FF.sync);
        this.pending.length = 0
      }
    }

    function jj(FF) {
      return jF => {
        Reflect.apply(FF, jF, [])
      }
    }
    const pj = ["due", "ran", "n"];
    class Hj {
      constructor(FF, jF) {
        this.clock = FF, this.mJ = jF, this.rows = new nF(pj, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Mq = () => {
          const FF = this.clock.now();
          this.keep(this.due, FF);
          const jF = this.lastRan;
          this.lastRan = FF, this.mJ(FF, jF), FF >= this.stopAtMs ? this.timer = null : this.schedule()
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
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Mq, 4)
      }
      keep(FF, jF) {
        const pF = jF - FF <= 2;
        if (pF && null !== this.run) return this.run[1] = AF(jF), void this.run[2]++;
        const HF = [AF(FF), AF(jF), 1];
        this.run = this.rows.push(HF) && pF ? HF : null
      }
    }
    var oj = pF(1494);
    const vj = 40,
      Wj = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      tj = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Kj extends nF {
      constructor() {
        super(Wj, 6e3), this.scriptCols = tj, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function zj(FF) {
      const jF = String(null !== FF && void 0 !== FF ? FF : ""),
        pF = jF.search(/[?#]/);
      return (pF < 0 ? jF : jF.slice(0, pF)).slice(0, 300)
    }

    function Cj(FF) {
      const jF = String(null !== FF && void 0 !== FF ? FF : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(jF) ? zj(jF) : jF).slice(0, 200)
    }

    function qj(FF) {
      return "number" === typeof FF ? AF(FF) : null
    }

    function gj() {
      const FF = new Kj;
      return FF.supported = null !== (0, oj.e)("long-animation-frame", (jF => {
        FF.push(function(FF) {
          const jF = Array.from(FF.scripts);
          return [qj(FF.startTime), qj(FF.duration), qj(FF.blockingDuration), qj(FF.renderStart), qj(FF.styleAndLayoutStart), Math.max(0, jF.length - vj), jF.slice(0, vj).map((FF => {
            var jF, pF, HF, oF;
            return [String(null !== (jF = FF.name) && void 0 !== jF ? jF : "").slice(0, 80), Cj(FF.invoker), String(null !== (pF = FF.invokerType) && void 0 !== pF ? pF : ""), zj(FF.sourceURL), String(null !== (HF = FF.sourceFunctionName) && void 0 !== HF ? HF : "").slice(0, 120), null !== (oF = FF.sourceCharPosition) && void 0 !== oF ? oF : null, qj(FF.startTime), qj(FF.executionStart), qj(FF.duration), qj(FF.forcedStyleAndLayoutDuration), qj(FF.pauseDuration)]
          }))]
        }(jF))
      })), FF
    }
    const ij = 12e4,
      lj = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      sj = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Zj = BF(lj, "sub"),
      yj = BF(lj, "done"),
      Jj = BF(sj, "f"),
      Rj = BF(sj, "done");
    class Dj {
      constructor(FF, jF, pF, HF, oF) {
        this.gl = FF, this.clock = pF, this.options = oF, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Mq = (FF, jF) => {
          this.fences.poll(FF, jF), null !== this.until && FF >= this.until && this.endCapture()
        }, this.targetSwitch = FF => {
          if (null === this.until || FF !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const jF = this.gl.pass;
          if (jF.draws + jF.clears + jF.upBytes === 0 || FF.isContextLost()) return;
          const pF = [null, this.segsThisFrame.length, AF(this.clock.now()), null, null, jF.draws, jF.newPipes, jF.upBytes];
          this.fences.put(FF, pF, Rj) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(pF), this.record.segs.push(pF))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Fj(jF), this.heartbeat = new Hj(pF, this.Mq), FF.onTargetSwitch = this.targetSwitch, FF.onBigUpload = this.bigUpload;
        const vF = this.fences;
        this.record = {
          version: 1,
          segFences: oF.segFences,
          get labelled() {
            return FF.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new nF(lj, 12e3),
          segs: new nF(sj, 4e4),
          ups: FF.ups,
          pipes: FF.pipes,
          links: FF.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return vF.polls
            },
            get lateN() {
              return vF.lateDone
            },
            get skipped() {
              return vF.skipped
            }
          },
          loaf: HF
        }
      }
      joined() {
        const FF = this.clock.now();
        this.record.joined.push(AF(FF)), this.setUntil(FF + ij), this.heartbeat.start(FF + ij)
      }
      view() {
        const FF = this.clock.now();
        this.record.view = AF(FF), this.framesSinceView = 0, null !== this.until && (this.setUntil(FF + 25e3), this.heartbeat.stopAt(FF + 25e3))
      }
      frame(FF, jF) {
        const pF = this.gl.takeFrame(),
          oF = this.gl.main,
          vF = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const WF = FF.headerWord(HF.K.FrameIndex);
        for (const HF of vF) HF[Jj] = WF;
        if (null === this.until) return void this.gl.resetPass();
        const tF = FF.headerWord(HF.K.Pacing) & HF.ab.AheadMask,
          KF = [WF, AF(jF), null, null, null, pF.draws, pF.binds, pF.newPipes, pF.upCalls];
        KF.push(pF.upBytes, pF.allocBytes, pF.readbacks, this.gl.linksPending, tF);
        if ((pF.draws + pF.clears + pF.upCalls + pF.binds > 0 || this.uploadOwed) && null !== oF && !oF.isContextLost()) {
          const FF = AF(this.clock.now());
          this.fences.put(oF, KF, yj) && (KF[Zj] = FF, this.lastFenced = KF, pF.flushes > 0 && this.options.flush(oF))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(KF)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(FF) {
        this.until = FF, this.record.until = AF(FF)
      }
      watched() {
        if (null === this.watchedNow) {
          const FF = null !== this.framesSinceView && this.framesSinceView < 300,
            jF = this.lastFenced,
            pF = null === jF || void 0 === jF ? void 0 : jF[Zj],
            HF = null !== jF && null === jF[yj] && "number" === typeof pF && this.clock.now() - pF >= 100;
          this.watchedNow = FF || HF
        }
        return this.watchedNow
      }
    }
    let hj = null;

    function bj() {
      if (null !== hj) return hj;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, vF.g)().stallLabels = "1";
      const FF = WebGL2RenderingContext.prototype,
        jF = (pF = FF.fenceSync, FF => Reflect.apply(pF, FF, [NF, 0]));
      var pF;
      const HF = {
          flush: jj(FF.flush),
          segFences: "0" !== (0, oF.n)("stallSegs")
        },
        WF = new kF;
      WF.install(FF);
      const tF = {
        now: () => performance.now(),
        setTimeout: (FF, jF) => window.setTimeout(FF, jF),
        clearTimeout: FF => {
          window.clearTimeout(FF)
        }
      };
      return hj = new Dj(WF, jF, tF, gj(), HF), window.bloxdStall = hj.record, hj
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);