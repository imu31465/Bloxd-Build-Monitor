export const id = 79;
export const ids = [79];
export const modules = {
  7553: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => xO,
      E: () => IO,
      G: () => EO,
      I: () => CO,
      M: () => ZO,
      P: () => sO,
      T: () => pO,
      V: () => HO,
      X: () => XO,
      Y: () => wO,
      d: () => kO,
      e: () => aO,
      f: () => QO,
      h: () => TO,
      j: () => PO,
      l: () => uO,
      p: () => LO,
      r: () => gO,
      s: () => SO,
      w: () => zO
    });
    const TO = {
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
      SO = "_vs2fs_location0";

    function HO(OO) {
      return OO.replace(`\nvec3 ${SO} = vec3(0);\n`, `\nout vec3 ${SO};\n`)
    }
    const IO = 0,
      uO = 4,
      kO = 6,
      aO = [0, 1, 2, 0, 2, 3],
      QO = 2048,
      LO = 4,
      gO = 256,
      zO = 64,
      EO = 268435456,
      PO = 65536,
      xO = /^#version [^\n]*\/\/ program (\S+)$/m;

    function XO(OO) {
      return null === OO.name ? `#${OO.id}` : `#${OO.id} ${OO.name}`
    }
    const pO = [],
      wO = new WeakMap,
      CO = new WeakMap,
      ZO = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let KO = 1;
    const UO = new WeakMap;

    function sO(OO) {
      if (null === OO) return 0;
      let DO = UO.get(OO);
      return void 0 === DO && (DO = KO++, UO.set(OO, DO)), DO
    }
  },
  7559: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => HO,
      j: () => IO,
      n: () => uO
    });
    var TO = MO(7561);
    const SO = 20,
      HO = 24,
      IO = Reflect.apply;

    function uO(OO, DO, MO) {
      if (!OO) return;
      const SO = OO[DO];
      if ("function" === typeof SO) {
        const HO = MO(SO);
        OO[DO] = HO, (0, TO.k)(HO, SO)
      }
    }
  },
  56502: (OO, DO, MO) => {
    MO.d(DO, {
      startStallDebug: () => KD
    });
    var TO = MO(7740),
      SO = MO(1687),
      HO = MO(6939),
      IO = MO(7553),
      uO = MO(7559);
    const kO = 5121,
      aO = 5120,
      QO = 5125,
      LO = 5124,
      gO = 5126,
      zO = 32819,
      EO = 32820,
      PO = 33635,
      xO = 33640,
      XO = 35899,
      pO = 35902,
      wO = 34042,
      CO = 36269,
      ZO = 33319,
      KO = 33320,
      UO = 6410,
      sO = 6407,
      AO = 36248,
      RO = 6408,
      jO = 36249,
      eO = new Map([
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

    function yO(OO, DO) {
      switch (DO) {
        case zO:
        case EO:
        case PO:
          return 2;
        case xO:
        case XO:
        case pO:
        case wO:
          return 4;
        case CO:
          return 8
      }
      return (DO === kO || DO === aO ? 1 : DO === gO || DO === QO || DO === LO ? 4 : 2) * function(OO) {
        switch (OO) {
          case ZO:
          case KO:
          case UO:
            return 2;
          case sO:
          case AO:
            return 3;
          case RO:
          case jO:
            return 4;
          default:
            return 1
        }
      }(OO)
    }

    function iO(OO) {
      var DO;
      return null !== (DO = eO.get(OO)) && void 0 !== DO ? DO : 4
    }

    function YO(OO, DO, MO, TO) {
      let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        HO = 0;
      for (let IO = 0; IO < Math.max(1, DO); IO++) HO += Math.max(1, MO >> IO) * Math.max(1, TO >> IO) * SO;
      return HO * iO(OO)
    }

    function WO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (OO instanceof ArrayBuffer) return OO.byteLength;
      if (!ArrayBuffer.isView(OO)) return 0;
      const TO = "BYTES_PER_ELEMENT" in OO ? OO.BYTES_PER_ELEMENT : 1,
        SO = OO.byteLength / TO,
        HO = MO > 0 ? MO : SO - DO;
      return Math.max(0, HO) * TO
    }

    function fO(OO) {
      return "number" === typeof OO ? OO : 0
    }

    function NO(OO, DO, MO, TO, SO) {
      var HO, IO, uO;
      const kO = function(OO) {
          var DO, MO, TO, SO, HO, IO, uO, kO;
          if ("object" !== typeof OO || null === OO || ArrayBuffer.isView(OO)) return null;
          const aO = null !== (DO = null === (MO = OO.constructor) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : "image",
            QO = OO,
            LO = null !== (TO = null !== (SO = null !== (HO = QO.naturalWidth) && void 0 !== HO ? HO : QO.videoWidth) && void 0 !== SO ? SO : QO.displayWidth) && void 0 !== TO ? TO : QO.width,
            gO = null !== (IO = null !== (uO = null !== (kO = QO.naturalHeight) && void 0 !== kO ? kO : QO.videoHeight) && void 0 !== uO ? uO : QO.displayHeight) && void 0 !== IO ? IO : QO.height;
          return "number" !== typeof LO || "number" !== typeof gO ? null : {
            kind: aO,
            width: LO,
            height: gO
          }
        }(OO),
        aO = "number" === typeof TO ? TO : null !== (HO = null === kO || void 0 === kO ? void 0 : kO.width) && void 0 !== HO ? HO : 0,
        QO = "number" === typeof SO ? SO : null !== (IO = null === kO || void 0 === kO ? void 0 : kO.height) && void 0 !== IO ? IO : 0;
      return {
        bytes: aO * QO * yO(fO(DO), fO(MO)),
        alloc: 0,
        w: aO,
        h: QO,
        kind: null !== (uO = null === kO || void 0 === kO ? void 0 : kO.kind) && void 0 !== uO ? uO : "image"
      }
    }

    function lO(OO, DO, MO, TO, SO, HO) {
      const IO = fO(DO),
        uO = fO(MO),
        kO = IO * uO * Math.max(1, fO(TO)) * yO(fO(SO), fO(HO));
      return null === OO || void 0 === OO ? {
        bytes: 0,
        alloc: kO,
        w: IO,
        h: uO,
        kind: ""
      } : "number" === typeof OO ? {
        bytes: kO,
        alloc: 0,
        w: IO,
        h: uO,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(OO) ? {
        bytes: kO,
        alloc: 0,
        w: IO,
        h: uO,
        kind: ""
      } : NO(OO, SO, HO, IO, uO)
    }

    function dO(OO, DO, MO) {
      return {
        bytes: "number" === typeof OO ? OO : WO(OO),
        alloc: 0,
        w: fO(DO),
        h: fO(MO),
        kind: "compressed"
      }
    }

    function qO(OO, DO, MO, TO) {
      return {
        bytes: WO(OO, fO(MO), fO(TO)),
        alloc: DO,
        w: null,
        h: null,
        kind: ""
      }
    }
    class hO {
      constructor(OO, DO) {
        this.cols = OO, this.max = DO, this.rows = [], this.dropped = 0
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

    function rO(OO, DO) {
      return OO.indexOf(DO)
    }

    function cO(OO) {
      return Math.round(10 * OO) / 10
    }
    const JO = 5e3,
      BO = ["at", "tag", "PL", "w", "h", "bytes", "callMs"],
      mO = ["at", "key", "pipe"],
      FO = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      tO = rO(FO, "read"),
      oO = rO(FO, "statusMs"),
      vO = rO(FO, "drawnBefore"),
      VO = rO(FO, "firstDrawAt");
    class bO {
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
        }, this.ups = new hO(BO, JO), this.pipes = new hO(mO, JO), this.links = new hO(FO, JO), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const DO = (DO, MO) => {
          GO(OO, DO, ((OO, DO, TO) => (this.counted(OO) && MO(OO, DO), (0, uO.j)(TO, OO, DO))))
        };
        GO(OO, "fenceSync", ((OO, DO, MO) => (this.main = OO, (0, uO.j)(MO, OO, DO))));
        for (const MO of ["createTexture", "createBuffer"]) GO(OO, MO, ((OO, DO, MO) => {
          var TO;
          const SO = (0, uO.j)(MO, OO, DO),
            HO = null === (TO = window.bloxdRenderDebug) || void 0 === TO ? void 0 : TO.stallLabel;
          return null !== SO && "object" === typeof SO && HO && (this.labels.set(SO, HO), this.labelled++), SO
        }));
        DO("activeTexture", ((OO, DO) => {
          let [MO] = DO;
          this.unit = MO - IO.h.TEXTURE0
        })), DO("bindTexture", ((OO, DO) => {
          let [MO, TO] = DO;
          this.frame.binds++, this.textures.set(65536 * this.unit + MO, TO)
        }));
        for (const MO of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) DO(MO, ((OO, DO) => {
          this.frame.binds++;
          const TO = "bindBuffer" === MO ? DO[1] : DO[2];
          DO[0] === IO.h.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = TO : this.elements.set(this.vao, TO) : this.buffers.set(DO[0], TO)
        }));
        DO("bindVertexArray", ((OO, DO) => {
          let [MO] = DO;
          this.frame.binds++, this.vao = null !== MO && void 0 !== MO ? MO : null
        })), DO("bindSampler", (() => {
          this.frame.binds++
        })), DO("useProgram", ((OO, DO) => {
          let [MO] = DO;
          this.frame.binds++, this.program = null !== MO && void 0 !== MO ? MO : null
        })), DO("bindFramebuffer", ((OO, DO) => {
          let [MO, TO] = DO;
          if (this.frame.binds++, MO !== IO.h.FRAMEBUFFER && MO !== IO.h.DRAW_FRAMEBUFFER) return;
          const SO = null !== TO && void 0 !== TO ? TO : null;
          var HO;
          SO !== this.drawTarget && (null === (HO = this.onTargetSwitch) || void 0 === HO || HO.call(this, OO));
          this.drawTarget = SO
        }));
        for (const MO of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) DO(MO, (() => {
          this.draw()
        }));
        for (const MO of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) DO(MO, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        DO("flush", (() => {
          this.frame.flushes++
        }));
        for (const MO of ["readPixels", "getBufferSubData"]) DO(MO, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(DO), this.installUploads(OO), this.installLinks(OO, DO), GO(OO, "getExtension", ((OO, DO, MO) => {
          const TO = (0, uO.j)(MO, OO, DO);
          return "WEBGL_multi_draw" === DO[0] && null !== TO && "object" === typeof TO && this.wrapMultiDraw(OO, TO), TO
        }))
      }
      draw() {
        var OO, DO;
        this.frame.draws++, this.pass.draws++;
        const MO = this.program;
        if (null === MO || this.drawn.has(MO)) return;
        this.drawn.add(MO), this.frame.newPipes++, this.pass.newPipes++;
        const TO = cO(this.now()),
          SO = this.programs.get(MO);
        null !== SO && void 0 !== SO && SO.link && null === SO.link[VO] && (SO.link[VO] = TO), this.pipes.push([TO, null !== (OO = null === SO || void 0 === SO ? void 0 : SO.name) && void 0 !== OO ? OO : "?", null !== (DO = null === SO || void 0 === SO ? void 0 : SO.id) && void 0 !== DO ? DO : 0])
      }
      wrapMultiDraw(OO, DO) {
        var MO = this;
        const TO = DO;
        if (!TO.bloxdStall) {
          TO.bloxdStall = !0;
          for (const SO of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const HO = TO[SO];
            "function" === typeof HO && (TO[SO] = function() {
              MO.counted(OO) && MO.draw();
              for (var TO = arguments.length, SO = new Array(TO), IO = 0; IO < TO; IO++) SO[IO] = arguments[IO];
              return (0, uO.j)(HO, DO, SO)
            })
          }
        }
      }
      installAllocations(OO) {
        OO("texStorage2D", ((OO, DO) => {
          const [, MO, TO, SO, HO] = DO;
          this.frame.allocBytes += YO(TO, MO, SO, HO)
        })), OO("texStorage3D", ((OO, DO) => {
          const [, MO, TO, SO, HO, IO] = DO;
          this.frame.allocBytes += YO(TO, MO, SO, HO, IO)
        })), OO("renderbufferStorage", ((OO, DO) => {
          const [, MO, TO, SO] = DO;
          this.frame.allocBytes += TO * SO * iO(MO)
        })), OO("renderbufferStorageMultisample", ((OO, DO) => {
          const [, MO, TO, SO, HO] = DO;
          this.frame.allocBytes += Math.max(1, MO) * SO * HO * iO(TO)
        }))
      }
      installUploads(OO) {
        const DO = (DO, MO) => {
          GO(OO, DO, ((OO, TO, SO) => {
            if (!this.counted(OO)) return (0, uO.j)(SO, OO, TO);
            const HO = this.now(),
              IO = (0, uO.j)(SO, OO, TO);
            return this.uploaded(DO, TO, MO(TO), HO, this.now() - HO), IO
          }))
        };
        DO("texImage2D", (OO => 6 === OO.length ? NO(OO[5], OO[3], OO[4]) : lO(OO[8], OO[3], OO[4], 1, OO[6], OO[7]))), DO("texSubImage2D", (OO => 7 === OO.length ? NO(OO[6], OO[4], OO[5]) : lO(OO[8], OO[4], OO[5], 1, OO[6], OO[7]))), DO("texImage3D", (OO => lO(OO[9], OO[3], OO[4], OO[5], OO[7], OO[8]))), DO("texSubImage3D", (OO => lO(OO[10], OO[5], OO[6], OO[7], OO[8], OO[9]))), DO("compressedTexImage2D", (OO => dO(OO[6], OO[3], OO[4]))), DO("compressedTexSubImage2D", (OO => dO(OO[7], OO[4], OO[5]))), DO("bufferData", (OO => "number" === typeof OO[1] ? qO(0, OO[1]) : qO(OO[1], 0, OO[3], OO[4]))), DO("bufferSubData", (OO => qO(OO[2], 0, OO[3], OO[4])))
      }
      uploaded(OO, DO, MO, TO, SO) {
        if (this.frame.allocBytes += MO.alloc, 0 !== MO.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += MO.bytes, this.pass.upBytes += MO.bytes, MO.bytes >= 65536 || SO >= 10) {
            const HO = this.tagOf(OO, DO[0]);
            this.ups.push([cO(TO), HO, MO.kind ? `${OO}:${MO.kind}` : OO, MO.w, MO.h, MO.bytes, cO(SO)])
          }
          var HO;
          if (MO.bytes >= 1048576) null === (HO = this.onBigUpload) || void 0 === HO || HO.call(this)
        }
      }
      tagOf(OO, DO) {
        let MO;
        if (OO.startsWith("buffer")) MO = DO !== IO.h.ELEMENT_ARRAY_BUFFER ? this.buffers.get(DO) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const OO = DO > IO.h.TEXTURE_CUBE_MAP && DO <= IO.h.TEXTURE_CUBE_MAP + 7 ? IO.h.TEXTURE_CUBE_MAP : DO;
          MO = this.textures.get(65536 * this.unit + OO)
        }
        return MO && this.labels.get(MO) || "?"
      }
      installLinks(OO, DO) {
        DO("shaderSource", ((OO, DO) => {
          let [MO, TO] = DO;
          "string" === typeof TO && this.sources.set(MO, TO)
        })), DO("attachShader", ((OO, DO) => {
          var MO;
          let [TO, SO] = DO;
          const HO = null !== (MO = this.attached.get(TO)) && void 0 !== MO ? MO : [];
          HO.push(SO), this.attached.set(TO, HO)
        })), DO("linkProgram", ((OO, DO) => {
          var MO;
          let [TO] = DO;
          const SO = null !== (MO = this.programs.get(TO)) && void 0 !== MO ? MO : {
            id: this.nextProgram++,
            name: this.nameOf(TO),
            link: null
          };
          this.programs.set(TO, SO), SO.link && null === SO.link[tO] && this.linksPending--, SO.link = [SO.id, SO.name, cO(this.now()), null, null, 0, null], this.linksPending++, this.links.push(SO.link)
        })), GO(OO, "getProgramParameter", ((OO, DO, MO) => {
          var TO;
          const SO = DO[1] === IO.h.LINK_STATUS && this.counted(OO) ? this.programs.get(DO[0]) : void 0;
          if (null !== (null === SO || void 0 === SO || null === (TO = SO.link) || void 0 === TO ? void 0 : TO[tO])) return (0, uO.j)(MO, OO, DO);
          const HO = this.now(),
            kO = (0, uO.j)(MO, OO, DO),
            aO = this.now(),
            QO = SO.link;
          return QO[tO] = cO(aO), QO[oO] = cO(aO - HO), QO[vO] = null === QO[VO] ? 0 : 1, this.linksPending--, kO
        }))
      }
      nameOf(OO) {
        for (const SO of null !== (DO = this.attached.get(OO)) && void 0 !== DO ? DO : []) {
          var DO, MO, TO;
          const OO = null === (MO = IO.A.exec(null !== (TO = this.sources.get(SO)) && void 0 !== TO ? TO : "")) || void 0 === MO ? void 0 : MO[1];
          if (OO) return OO
        }
        return "?"
      }
    }

    function GO(OO, DO, MO) {
      (0, uO.n)(OO, DO, (OO => function() {
        for (var DO = arguments.length, TO = new Array(DO), SO = 0; SO < DO; SO++) TO[SO] = arguments[SO];
        return MO(this, TO, OO)
      }))
    }
    const nO = 37143;
    class OD {
      constructor(OO) {
        this.fenceSync = OO, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(OO, DO, MO) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const TO = this.fenceSync(OO);
        return null === TO ? (this.skipped++, !1) : (this.pending.push({
          gl: OO,
          sync: TO,
          row: DO,
          doneCol: MO
        }), !0)
      }
      poll(OO, DO) {
        if (0 === this.pending.length) return;
        this.polls++;
        const MO = null === DO || OO - DO > 8;
        let TO = 0;
        for (const SO of this.pending) {
          if (SO.gl.isContextLost()) {
            TO++;
            continue
          }
          const DO = SO.gl.getSyncParameter(SO.sync, 37140);
          if (37144 === DO) break;
          37145 === DO ? (SO.row[SO.doneCol] = cO(OO), SO.row[SO.doneCol + 1] = MO ? 1 : 0, MO && this.lateDone++, SO.gl.deleteSync(SO.sync), TO++) : (SO.row[SO.doneCol + 1] = -1, TO++)
        }
        this.pending.splice(0, TO)
      }
      dropAll() {
        for (const OO of this.pending) OO.gl.isContextLost() || OO.gl.deleteSync(OO.sync);
        this.pending.length = 0
      }
    }

    function DD(OO) {
      return DO => {
        Reflect.apply(OO, DO, [])
      }
    }
    const MD = ["due", "ran", "n"];
    class TD {
      constructor(OO, DO) {
        this.clock = OO, this.Gw = DO, this.rows = new hO(MD, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.fL = () => {
          const OO = this.clock.now();
          this.keep(this.due, OO);
          const DO = this.lastRan;
          this.lastRan = OO, this.Gw(OO, DO), OO >= this.stopAtMs ? this.timer = null : this.schedule()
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
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.fL, 4)
      }
      keep(OO, DO) {
        const MO = DO - OO <= 2;
        if (MO && null !== this.run) return this.run[1] = cO(DO), void this.run[2]++;
        const TO = [cO(OO), cO(DO), 1];
        this.run = this.rows.push(TO) && MO ? TO : null
      }
    }
    var SD = MO(1709);
    const HD = 40,
      ID = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      uD = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class kD extends hO {
      constructor() {
        super(ID, 6e3), this.scriptCols = uD, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function aD(OO) {
      const DO = String(null !== OO && void 0 !== OO ? OO : ""),
        MO = DO.search(/[?#]/);
      return (MO < 0 ? DO : DO.slice(0, MO)).slice(0, 300)
    }

    function QD(OO) {
      const DO = String(null !== OO && void 0 !== OO ? OO : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(DO) ? aD(DO) : DO).slice(0, 200)
    }

    function LD(OO) {
      return "number" === typeof OO ? cO(OO) : null
    }

    function gD() {
      const OO = new kD;
      return OO.supported = null !== (0, SD.c)("long-animation-frame", (DO => {
        OO.push(function(OO) {
          const DO = Array.from(OO.scripts);
          return [LD(OO.startTime), LD(OO.duration), LD(OO.blockingDuration), LD(OO.renderStart), LD(OO.styleAndLayoutStart), Math.max(0, DO.length - HD), DO.slice(0, HD).map((OO => {
            var DO, MO, TO, SO;
            return [String(null !== (DO = OO.name) && void 0 !== DO ? DO : "").slice(0, 80), QD(OO.invoker), String(null !== (MO = OO.invokerType) && void 0 !== MO ? MO : ""), aD(OO.sourceURL), String(null !== (TO = OO.sourceFunctionName) && void 0 !== TO ? TO : "").slice(0, 120), null !== (SO = OO.sourceCharPosition) && void 0 !== SO ? SO : null, LD(OO.startTime), LD(OO.executionStart), LD(OO.duration), LD(OO.forcedStyleAndLayoutDuration), LD(OO.pauseDuration)]
          }))]
        }(DO))
      })), OO
    }
    const zD = 12e4,
      ED = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      PD = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      xD = rO(ED, "sub"),
      XD = rO(ED, "done"),
      pD = rO(PD, "f"),
      wD = rO(PD, "done");
    class CD {
      constructor(OO, DO, MO, TO, SO) {
        this.gl = OO, this.clock = MO, this.options = SO, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.fL = (OO, DO) => {
          this.fences.poll(OO, DO), null !== this.until && OO >= this.until && this.endCapture()
        }, this.targetSwitch = OO => {
          if (null === this.until || OO !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const DO = this.gl.pass;
          if (DO.draws + DO.clears + DO.upBytes === 0 || OO.isContextLost()) return;
          const MO = [null, this.segsThisFrame.length, cO(this.clock.now()), null, null, DO.draws, DO.newPipes, DO.upBytes];
          this.fences.put(OO, MO, wD) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(MO), this.record.segs.push(MO))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new OD(DO), this.heartbeat = new TD(MO, this.fL), OO.onTargetSwitch = this.targetSwitch, OO.onBigUpload = this.bigUpload;
        const HO = this.fences;
        this.record = {
          version: 1,
          segFences: SO.segFences,
          get labelled() {
            return OO.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new hO(ED, 12e3),
          segs: new hO(PD, 4e4),
          ups: OO.ups,
          pipes: OO.pipes,
          links: OO.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return HO.polls
            },
            get lateN() {
              return HO.lateDone
            },
            get skipped() {
              return HO.skipped
            }
          },
          loaf: TO
        }
      }
      joined() {
        const OO = this.clock.now();
        this.record.joined.push(cO(OO)), this.setUntil(OO + zD), this.heartbeat.start(OO + zD)
      }
      view() {
        const OO = this.clock.now();
        this.record.view = cO(OO), this.framesSinceView = 0, null !== this.until && (this.setUntil(OO + 25e3), this.heartbeat.stopAt(OO + 25e3))
      }
      frame(OO, DO) {
        const MO = this.gl.takeFrame(),
          SO = this.gl.main,
          HO = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const IO = OO.headerWord(TO.K.FrameIndex);
        for (const TO of HO) TO[pD] = IO;
        if (null === this.until) return void this.gl.resetPass();
        const uO = OO.headerWord(TO.K.Pacing) & TO._.AheadMask,
          kO = [IO, cO(DO), null, null, null, MO.draws, MO.binds, MO.newPipes, MO.upCalls];
        kO.push(MO.upBytes, MO.allocBytes, MO.readbacks, this.gl.linksPending, uO);
        if ((MO.draws + MO.clears + MO.upCalls + MO.binds > 0 || this.uploadOwed) && null !== SO && !SO.isContextLost()) {
          const OO = cO(this.clock.now());
          this.fences.put(SO, kO, XD) && (kO[xD] = OO, this.lastFenced = kO, MO.flushes > 0 && this.options.flush(SO))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(kO)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(OO) {
        this.until = OO, this.record.until = cO(OO)
      }
      watched() {
        if (null === this.watchedNow) {
          const OO = null !== this.framesSinceView && this.framesSinceView < 300,
            DO = this.lastFenced,
            MO = null === DO || void 0 === DO ? void 0 : DO[xD],
            TO = null !== DO && null === DO[XD] && "number" === typeof MO && this.clock.now() - MO >= 100;
          this.watchedNow = OO || TO
        }
        return this.watchedNow
      }
    }
    let ZD = null;

    function KD() {
      if (null !== ZD) return ZD;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, HO.i)().stallLabels = "1";
      const OO = WebGL2RenderingContext.prototype,
        DO = (MO = OO.fenceSync, OO => Reflect.apply(MO, OO, [nO, 0]));
      var MO;
      const TO = {
          flush: DD(OO.flush),
          segFences: "0" !== (0, SO.i)("stallSegs")
        },
        IO = new bO;
      IO.install(OO);
      const uO = {
        now: () => performance.now(),
        setTimeout: (OO, DO) => window.setTimeout(OO, DO),
        clearTimeout: OO => {
          window.clearTimeout(OO)
        }
      };
      return ZD = new CD(IO, DO, uO, gD(), TO), window.bloxdStall = ZD.record, ZD
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);