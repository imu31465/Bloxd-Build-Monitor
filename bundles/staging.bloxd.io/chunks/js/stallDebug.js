export const id = 69;
export const ids = [69];
export const modules = {
  5771: (ee, Me, Pe) => {
    Pe.d(Me, {
      $: () => Re,
      B: () => fe,
      C: () => ie,
      F: () => Oe,
      H: () => Ne,
      J: () => de,
      L: () => Se,
      O: () => re,
      R: () => be,
      U: () => ue,
      X: () => Ee,
      b: () => Fe,
      bb: () => Ze,
      f: () => ge,
      i: () => Ue,
      m: () => Be,
      q: () => me,
      s: () => Qe,
      v: () => Ke,
      y: () => ke
    });
    const Be = {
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
      fe = "_vs2fs_location0";

    function Ee(ee) {
      return ee.replace(`\nvec3 ${fe} = vec3(0);\n`, `\nout vec3 ${fe};\n`)
    }
    const Ne = 0,
      Qe = 4,
      Fe = 6,
      ge = [0, 1, 2, 0, 2, 3],
      Ue = 2048,
      Ke = 4,
      ke = 256,
      ie = 64,
      de = 268435456,
      me = 65536,
      Oe = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Re(ee) {
      return null === ee.name ? `#${ee.id}` : `#${ee.id} ${ee.name}`
    }
    const ue = [],
      Ze = new WeakMap,
      Se = new WeakMap,
      re = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Ie = 1;
    const De = new WeakMap;

    function be(ee) {
      if (null === ee) return 0;
      let Me = De.get(ee);
      return void 0 === Me && (Me = Ie++, De.set(ee, Me)), Me
    }
  },
  5778: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe,
      e: () => Ee,
      h: () => Ne,
      i: () => Qe
    });
    var Be = Pe(5785);
    const fe = 20,
      Ee = 24,
      Ne = Reflect.apply;

    function Qe(ee, Me, Pe) {
      if (!ee) return;
      const fe = ee[Me];
      if ("function" === typeof fe) {
        const Ee = Pe(fe);
        ee[Me] = Ee, (0, Be.y)(Ee, fe)
      }
    }
  },
  56304: (ee, Me, Pe) => {
    Pe.d(Me, {
      startStallDebug: () => IM
    });
    var Be = Pe(5949),
      fe = Pe(4115),
      Ee = Pe(5504),
      Ne = Pe(5771),
      Qe = Pe(5778);
    const Fe = 5121,
      ge = 5120,
      Ue = 5125,
      Ke = 5124,
      ke = 5126,
      ie = 32819,
      de = 32820,
      me = 33635,
      Oe = 33640,
      Re = 35899,
      ue = 35902,
      Ze = 34042,
      Se = 36269,
      re = 33319,
      Ie = 33320,
      De = 6410,
      be = 6407,
      ve = 36248,
      ne = 6408,
      Ae = 36249,
      ae = new Map([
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

    function oe(ee, Me) {
      switch (Me) {
        case ie:
        case de:
        case me:
          return 2;
        case Oe:
        case Re:
        case ue:
        case Ze:
          return 4;
        case Se:
          return 8
      }
      return (Me === Fe || Me === ge ? 1 : Me === ke || Me === Ue || Me === Ke ? 4 : 2) * function(ee) {
        switch (ee) {
          case re:
          case Ie:
          case De:
            return 2;
          case be:
          case ve:
            return 3;
          case ne:
          case Ae:
            return 4;
          default:
            return 1
        }
      }(ee)
    }

    function we(ee) {
      var Me;
      return null !== (Me = ae.get(ee)) && void 0 !== Me ? Me : 4
    }

    function Je(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ee = 0;
      for (let Ne = 0; Ne < Math.max(1, Me); Ne++) Ee += Math.max(1, Pe >> Ne) * Math.max(1, Be >> Ne) * fe;
      return Ee * we(ee)
    }

    function Xe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ee instanceof ArrayBuffer) return ee.byteLength;
      if (!ArrayBuffer.isView(ee)) return 0;
      const Be = "BYTES_PER_ELEMENT" in ee ? ee.BYTES_PER_ELEMENT : 1,
        fe = ee.byteLength / Be,
        Ee = Pe > 0 ? Pe : fe - Me;
      return Math.max(0, Ee) * Be
    }

    function le(ee) {
      return "number" === typeof ee ? ee : 0
    }

    function Ge(ee, Me, Pe, Be, fe) {
      var Ee, Ne, Qe;
      const Fe = function(ee) {
          var Me, Pe, Be, fe, Ee, Ne, Qe, Fe;
          if ("object" !== typeof ee || null === ee || ArrayBuffer.isView(ee)) return null;
          const ge = null !== (Me = null === (Pe = ee.constructor) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== Me ? Me : "image",
            Ue = ee,
            Ke = null !== (Be = null !== (fe = null !== (Ee = Ue.naturalWidth) && void 0 !== Ee ? Ee : Ue.videoWidth) && void 0 !== fe ? fe : Ue.displayWidth) && void 0 !== Be ? Be : Ue.width,
            ke = null !== (Ne = null !== (Qe = null !== (Fe = Ue.naturalHeight) && void 0 !== Fe ? Fe : Ue.videoHeight) && void 0 !== Qe ? Qe : Ue.displayHeight) && void 0 !== Ne ? Ne : Ue.height;
          return "number" !== typeof Ke || "number" !== typeof ke ? null : {
            kind: ge,
            width: Ke,
            height: ke
          }
        }(ee),
        ge = "number" === typeof Be ? Be : null !== (Ee = null === Fe || void 0 === Fe ? void 0 : Fe.width) && void 0 !== Ee ? Ee : 0,
        Ue = "number" === typeof fe ? fe : null !== (Ne = null === Fe || void 0 === Fe ? void 0 : Fe.height) && void 0 !== Ne ? Ne : 0;
      return {
        bytes: ge * Ue * oe(le(Me), le(Pe)),
        alloc: 0,
        w: ge,
        h: Ue,
        kind: null !== (Qe = null === Fe || void 0 === Fe ? void 0 : Fe.kind) && void 0 !== Qe ? Qe : "image"
      }
    }

    function Ve(ee, Me, Pe, Be, fe, Ee) {
      const Ne = le(Me),
        Qe = le(Pe),
        Fe = Ne * Qe * Math.max(1, le(Be)) * oe(le(fe), le(Ee));
      return null === ee || void 0 === ee ? {
        bytes: 0,
        alloc: Fe,
        w: Ne,
        h: Qe,
        kind: ""
      } : "number" === typeof ee ? {
        bytes: Fe,
        alloc: 0,
        w: Ne,
        h: Qe,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ee) ? {
        bytes: Fe,
        alloc: 0,
        w: Ne,
        h: Qe,
        kind: ""
      } : Ge(ee, fe, Ee, Ne, Qe)
    }

    function ye(ee, Me, Pe) {
      return {
        bytes: "number" === typeof ee ? ee : Xe(ee),
        alloc: 0,
        w: le(Me),
        h: le(Pe),
        kind: "compressed"
      }
    }

    function Le(ee, Me, Pe, Be) {
      return {
        bytes: Xe(ee, le(Pe), le(Be)),
        alloc: Me,
        w: null,
        h: null,
        kind: ""
      }
    }
    class Ce {
      constructor(ee, Me) {
        this.cols = ee, this.max = Me, this.rows = [], this.dropped = 0
      }
      push(ee) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(ee), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function We(ee, Me) {
      return ee.indexOf(Me)
    }

    function Ye(ee) {
      return Math.round(10 * ee) / 10
    }
    const Te = 5e3,
      xe = ["at", "tag", "PK", "w", "h", "bytes", "callMs"],
      He = ["at", "key", "pipe"],
      qe = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      ze = We(qe, "read"),
      pe = We(qe, "statusMs"),
      ce = We(qe, "drawnBefore"),
      je = We(qe, "firstDrawAt");
    class se {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = ee, this.frame = {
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
        }, this.ups = new Ce(xe, Te), this.pipes = new Ce(He, Te), this.links = new Ce(qe, Te), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(ee) {
        return null === this.main || ee === this.main
      }
      takeFrame() {
        const ee = this.frame;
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
        }, ee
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
      install(ee) {
        const Me = (Me, Pe) => {
          he(ee, Me, ((ee, Me, Be) => (this.counted(ee) && Pe(ee, Me), (0, Qe.h)(Be, ee, Me))))
        };
        he(ee, "fenceSync", ((ee, Me, Pe) => (this.main = ee, (0, Qe.h)(Pe, ee, Me))));
        for (const Pe of ["createTexture", "createBuffer"]) he(ee, Pe, ((ee, Me, Pe) => {
          var Be;
          const fe = (0, Qe.h)(Pe, ee, Me),
            Ee = null === (Be = window.bloxdRenderDebug) || void 0 === Be ? void 0 : Be.stallLabel;
          return null !== fe && "object" === typeof fe && Ee && (this.labels.set(fe, Ee), this.labelled++), fe
        }));
        Me("activeTexture", ((ee, Me) => {
          let [Pe] = Me;
          this.unit = Pe - Ne.m.TEXTURE0
        })), Me("bindTexture", ((ee, Me) => {
          let [Pe, Be] = Me;
          this.frame.binds++, this.textures.set(65536 * this.unit + Pe, Be)
        }));
        for (const Pe of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Me(Pe, ((ee, Me) => {
          this.frame.binds++;
          const Be = "bindBuffer" === Pe ? Me[1] : Me[2];
          Me[0] === Ne.m.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Be : this.elements.set(this.vao, Be) : this.buffers.set(Me[0], Be)
        }));
        Me("bindVertexArray", ((ee, Me) => {
          let [Pe] = Me;
          this.frame.binds++, this.vao = Pe
        })), Me("bindSampler", (() => {
          this.frame.binds++
        })), Me("useProgram", ((ee, Me) => {
          let [Pe] = Me;
          this.frame.binds++, this.program = Pe
        })), Me("bindFramebuffer", ((ee, Me) => {
          let [Pe, Be] = Me;
          if (this.frame.binds++, Pe === Ne.m.FRAMEBUFFER || Pe === Ne.m.DRAW_FRAMEBUFFER) {
            var fe;
            if (Be !== this.drawTarget) null === (fe = this.onTargetSwitch) || void 0 === fe || fe.call(this, ee);
            this.drawTarget = Be
          }
        }));
        for (const Pe of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Me(Pe, (() => {
          this.draw()
        }));
        for (const Pe of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Me(Pe, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Me("flush", (() => {
          this.frame.flushes++
        }));
        for (const Pe of ["readPixels", "getBufferSubData"]) Me(Pe, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Me), this.installUploads(ee), this.installLinks(ee, Me), he(ee, "getExtension", ((ee, Me, Pe) => {
          const Be = (0, Qe.h)(Pe, ee, Me);
          return "WEBGL_multi_draw" === Me[0] && null !== Be && "object" === typeof Be && this.wrapMultiDraw(ee, Be), Be
        }))
      }
      draw() {
        var ee, Me;
        this.frame.draws++, this.pass.draws++;
        const Pe = this.program;
        if (null === Pe || this.drawn.has(Pe)) return;
        this.drawn.add(Pe), this.frame.newPipes++, this.pass.newPipes++;
        const Be = Ye(this.now()),
          fe = this.programs.get(Pe);
        null !== fe && void 0 !== fe && fe.link && null === fe.link[je] && (fe.link[je] = Be), this.pipes.push([Be, null !== (ee = null === fe || void 0 === fe ? void 0 : fe.name) && void 0 !== ee ? ee : "?", null !== (Me = null === fe || void 0 === fe ? void 0 : fe.id) && void 0 !== Me ? Me : 0])
      }
      wrapMultiDraw(ee, Me) {
        var Pe = this;
        const Be = Me;
        if (!Be.bloxdStall) {
          Be.bloxdStall = !0;
          for (const fe of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Ee = Be[fe];
            "function" === typeof Ee && (Be[fe] = function() {
              Pe.counted(ee) && Pe.draw();
              for (var Be = arguments.length, fe = new Array(Be), Ne = 0; Ne < Be; Ne++) fe[Ne] = arguments[Ne];
              return (0, Qe.h)(Ee, Me, fe)
            })
          }
        }
      }
      installAllocations(ee) {
        ee("texStorage2D", ((ee, Me) => {
          const [, Pe, Be, fe, Ee] = Me;
          this.frame.allocBytes += Je(Be, Pe, fe, Ee)
        })), ee("texStorage3D", ((ee, Me) => {
          const [, Pe, Be, fe, Ee, Ne] = Me;
          this.frame.allocBytes += Je(Be, Pe, fe, Ee, Ne)
        })), ee("renderbufferStorage", ((ee, Me) => {
          const [, Pe, Be, fe] = Me;
          this.frame.allocBytes += Be * fe * we(Pe)
        })), ee("renderbufferStorageMultisample", ((ee, Me) => {
          const [, Pe, Be, fe, Ee] = Me;
          this.frame.allocBytes += Math.max(1, Pe) * fe * Ee * we(Be)
        }))
      }
      installUploads(ee) {
        const Me = (Me, Pe) => {
          he(ee, Me, ((ee, Be, fe) => {
            if (!this.counted(ee)) return (0, Qe.h)(fe, ee, Be);
            const Ee = this.now(),
              Ne = (0, Qe.h)(fe, ee, Be);
            return this.uploaded(Me, Be, Pe(Be), Ee, this.now() - Ee), Ne
          }))
        };
        Me("texImage2D", (ee => 6 === ee.length ? Ge(ee[5], ee[3], ee[4]) : Ve(ee[8], ee[3], ee[4], 1, ee[6], ee[7]))), Me("texSubImage2D", (ee => 7 === ee.length ? Ge(ee[6], ee[4], ee[5]) : Ve(ee[8], ee[4], ee[5], 1, ee[6], ee[7]))), Me("texImage3D", (ee => Ve(ee[9], ee[3], ee[4], ee[5], ee[7], ee[8]))), Me("texSubImage3D", (ee => Ve(ee[10], ee[5], ee[6], ee[7], ee[8], ee[9]))), Me("compressedTexImage2D", (ee => ye(ee[6], ee[3], ee[4]))), Me("compressedTexSubImage2D", (ee => ye(ee[7], ee[4], ee[5]))), Me("bufferData", (ee => "number" === typeof ee[1] ? Le(0, ee[1]) : Le(ee[1], 0, ee[3], ee[4]))), Me("bufferSubData", (ee => Le(ee[2], 0, ee[3], ee[4])))
      }
      uploaded(ee, Me, Pe, Be, fe) {
        if (this.frame.allocBytes += Pe.alloc, 0 !== Pe.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Pe.bytes, this.pass.upBytes += Pe.bytes, Pe.bytes >= 65536 || fe >= 10) {
            const Ee = this.tagOf(ee, Me[0]);
            this.ups.push([Ye(Be), Ee, Pe.kind ? `${ee}:${Pe.kind}` : ee, Pe.w, Pe.h, Pe.bytes, Ye(fe)])
          }
          var Ee;
          if (Pe.bytes >= 1048576) null === (Ee = this.onBigUpload) || void 0 === Ee || Ee.call(this)
        }
      }
      tagOf(ee, Me) {
        let Pe;
        if (ee.startsWith("buffer")) Pe = Me !== Ne.m.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Me) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ee = Me > Ne.m.TEXTURE_CUBE_MAP && Me <= Ne.m.TEXTURE_CUBE_MAP + 7 ? Ne.m.TEXTURE_CUBE_MAP : Me;
          Pe = this.textures.get(65536 * this.unit + ee)
        }
        return Pe && this.labels.get(Pe) || "?"
      }
      installLinks(ee, Me) {
        Me("shaderSource", ((ee, Me) => {
          let [Pe, Be] = Me;
          "string" === typeof Be && this.sources.set(Pe, Be)
        })), Me("attachShader", ((ee, Me) => {
          var Pe;
          let [Be, fe] = Me;
          const Ee = null !== (Pe = this.attached.get(Be)) && void 0 !== Pe ? Pe : [];
          Ee.push(fe), this.attached.set(Be, Ee)
        })), Me("linkProgram", ((ee, Me) => {
          var Pe;
          let [Be] = Me;
          const fe = null !== (Pe = this.programs.get(Be)) && void 0 !== Pe ? Pe : {
            id: this.nextProgram++,
            name: this.nameOf(Be),
            link: null
          };
          this.programs.set(Be, fe), fe.link && null === fe.link[ze] && this.linksPending--, fe.link = [fe.id, fe.name, Ye(this.now()), null, null, 0, null], this.linksPending++, this.links.push(fe.link)
        })), he(ee, "getProgramParameter", ((ee, Me, Pe) => {
          var Be;
          const fe = Me[1] === Ne.m.LINK_STATUS && this.counted(ee) ? this.programs.get(Me[0]) : void 0;
          if (null !== (null === fe || void 0 === fe || null === (Be = fe.link) || void 0 === Be ? void 0 : Be[ze])) return (0, Qe.h)(Pe, ee, Me);
          const Ee = this.now(),
            Fe = (0, Qe.h)(Pe, ee, Me),
            ge = this.now(),
            Ue = fe.link;
          return Ue[ze] = Ye(ge), Ue[pe] = Ye(ge - Ee), Ue[ce] = null === Ue[je] ? 0 : 1, this.linksPending--, Fe
        }))
      }
      nameOf(ee) {
        for (const fe of null !== (Me = this.attached.get(ee)) && void 0 !== Me ? Me : []) {
          var Me, Pe, Be;
          const ee = null === (Pe = Ne.F.exec(null !== (Be = this.sources.get(fe)) && void 0 !== Be ? Be : "")) || void 0 === Pe ? void 0 : Pe[1];
          if (ee) return ee
        }
        return "?"
      }
    }

    function he(ee, Me, Pe) {
      (0, Qe.i)(ee, Me, (ee => function() {
        for (var Me = arguments.length, Be = new Array(Me), fe = 0; fe < Me; fe++) Be[fe] = arguments[fe];
        return Pe(this, Be, ee)
      }))
    }
    const te = 37143;
    class eM {
      constructor(ee) {
        this.fenceSync = ee, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ee, Me, Pe) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const Be = this.fenceSync(ee);
        return null === Be ? (this.skipped++, !1) : (this.pending.push({
          gl: ee,
          sync: Be,
          row: Me,
          doneCol: Pe
        }), !0)
      }
      poll(ee, Me) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Pe = null === Me || ee - Me > 8;
        let Be = 0;
        for (const fe of this.pending) {
          if (fe.gl.isContextLost()) {
            Be++;
            continue
          }
          const Me = fe.gl.getSyncParameter(fe.sync, 37140);
          if (37144 === Me) break;
          37145 === Me ? (fe.row[fe.doneCol] = Ye(ee), fe.row[fe.doneCol + 1] = Pe ? 1 : 0, Pe && this.lateDone++, fe.gl.deleteSync(fe.sync), Be++) : (fe.row[fe.doneCol + 1] = -1, Be++)
        }
        this.pending.splice(0, Be)
      }
      dropAll() {
        for (const ee of this.pending) ee.gl.isContextLost() || ee.gl.deleteSync(ee.sync);
        this.pending.length = 0
      }
    }

    function MM(ee) {
      return Me => {
        Reflect.apply(ee, Me, [])
      }
    }
    const PM = ["due", "ran", "n"];
    class BM {
      constructor(ee, Me) {
        this.clock = ee, this.JI = Me, this.rows = new Ce(PM, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.IK = () => {
          const ee = this.clock.now();
          this.keep(this.due, ee);
          const Me = this.lastRan;
          this.lastRan = ee, this.JI(ee, Me), ee >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(ee) {
        this.stopAtMs = ee, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(ee) {
        this.stopAtMs = ee
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.IK, 4)
      }
      keep(ee, Me) {
        const Pe = Me - ee <= 2;
        if (Pe && null !== this.run) return this.run[1] = Ye(Me), void this.run[2]++;
        const Be = [Ye(ee), Ye(Me), 1];
        this.run = this.rows.push(Be) && Pe ? Be : null
      }
    }
    var fM = Pe(1520);
    const EM = 40,
      NM = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      QM = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class FM extends Ce {
      constructor() {
        super(NM, 6e3), this.scriptCols = QM, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function gM(ee) {
      const Me = String(null !== ee && void 0 !== ee ? ee : ""),
        Pe = Me.search(/[?#]/);
      return (Pe < 0 ? Me : Me.slice(0, Pe)).slice(0, 300)
    }

    function UM(ee) {
      const Me = String(null !== ee && void 0 !== ee ? ee : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Me) ? gM(Me) : Me).slice(0, 200)
    }

    function KM(ee) {
      return "number" === typeof ee ? Ye(ee) : null
    }

    function kM() {
      const ee = new FM;
      return ee.supported = null !== (0, fM.b)("long-animation-frame", (Me => {
        ee.push(function(ee) {
          const Me = Array.from(ee.scripts);
          return [KM(ee.startTime), KM(ee.duration), KM(ee.blockingDuration), KM(ee.renderStart), KM(ee.styleAndLayoutStart), Math.max(0, Me.length - EM), Me.slice(0, EM).map((ee => {
            var Me, Pe, Be, fe;
            return [String(null !== (Me = ee.name) && void 0 !== Me ? Me : "").slice(0, 80), UM(ee.invoker), String(null !== (Pe = ee.invokerType) && void 0 !== Pe ? Pe : ""), gM(ee.sourceURL), String(null !== (Be = ee.sourceFunctionName) && void 0 !== Be ? Be : "").slice(0, 120), null !== (fe = ee.sourceCharPosition) && void 0 !== fe ? fe : null, KM(ee.startTime), KM(ee.executionStart), KM(ee.duration), KM(ee.forcedStyleAndLayoutDuration), KM(ee.pauseDuration)]
          }))]
        }(Me))
      })), ee
    }
    const iM = 12e4,
      dM = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      mM = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      OM = We(dM, "sub"),
      RM = We(dM, "done"),
      uM = We(mM, "f"),
      ZM = We(mM, "done");
    class SM {
      constructor(ee, Me, Pe, Be, fe) {
        this.gl = ee, this.clock = Pe, this.options = fe, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.IK = (ee, Me) => {
          this.fences.poll(ee, Me), null !== this.until && ee >= this.until && this.endCapture()
        }, this.targetSwitch = ee => {
          if (null === this.until || ee !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Me = this.gl.pass;
          if (Me.draws + Me.clears + Me.upBytes === 0 || ee.isContextLost()) return;
          const Pe = [null, this.segsThisFrame.length, Ye(this.clock.now()), null, null, Me.draws, Me.newPipes, Me.upBytes];
          this.fences.put(ee, Pe, ZM) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Pe), this.record.segs.push(Pe))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new eM(Me), this.heartbeat = new BM(Pe, this.IK), ee.onTargetSwitch = this.targetSwitch, ee.onBigUpload = this.bigUpload;
        const Ee = this.fences;
        this.record = {
          version: 1,
          segFences: fe.segFences,
          get labelled() {
            return ee.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new Ce(dM, 12e3),
          segs: new Ce(mM, 4e4),
          ups: ee.ups,
          pipes: ee.pipes,
          links: ee.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Ee.polls
            },
            get lateN() {
              return Ee.lateDone
            },
            get skipped() {
              return Ee.skipped
            }
          },
          loaf: Be
        }
      }
      joined() {
        const ee = this.clock.now();
        this.record.joined.push(Ye(ee)), this.setUntil(ee + iM), this.heartbeat.start(ee + iM)
      }
      view() {
        const ee = this.clock.now();
        this.record.view = Ye(ee), this.framesSinceView = 0, null !== this.until && (this.setUntil(ee + 25e3), this.heartbeat.stopAt(ee + 25e3))
      }
      frame(ee, Me) {
        const Pe = this.gl.takeFrame(),
          fe = this.gl.main,
          Ee = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Ne = ee.headerWord(Be.D.FrameIndex);
        for (const Be of Ee) Be[uM] = Ne;
        if (null === this.until) return void this.gl.resetPass();
        const Qe = ee.headerWord(Be.D.Pacing) & Be.Y.AheadMask,
          Fe = [Ne, Ye(Me), null, null, null, Pe.draws, Pe.binds, Pe.newPipes, Pe.upCalls];
        Fe.push(Pe.upBytes, Pe.allocBytes, Pe.readbacks, this.gl.linksPending, Qe);
        if ((Pe.draws + Pe.clears + Pe.upCalls + Pe.binds > 0 || this.uploadOwed) && null !== fe && !fe.isContextLost()) {
          const ee = Ye(this.clock.now());
          this.fences.put(fe, Fe, RM) && (Fe[OM] = ee, this.lastFenced = Fe, Pe.flushes > 0 && this.options.flush(fe))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Fe)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ee) {
        this.until = ee, this.record.until = Ye(ee)
      }
      watched() {
        if (null === this.watchedNow) {
          const ee = null !== this.framesSinceView && this.framesSinceView < 300,
            Me = this.lastFenced,
            Pe = null === Me || void 0 === Me ? void 0 : Me[OM],
            Be = null !== Me && null === Me[RM] && "number" === typeof Pe && this.clock.now() - Pe >= 100;
          this.watchedNow = ee || Be
        }
        return this.watchedNow
      }
    }
    let rM = null;

    function IM() {
      if (null !== rM) return rM;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Ee.d)().stallLabels = "1";
      const ee = WebGL2RenderingContext.prototype,
        Me = (Pe = ee.fenceSync, ee => Reflect.apply(Pe, ee, [te, 0]));
      var Pe;
      const Be = {
          flush: MM(ee.flush),
          segFences: "0" !== (0, fe.k)("stallSegs")
        },
        Ne = new se;
      Ne.install(ee);
      const Qe = {
        now: () => performance.now(),
        setTimeout: (ee, Me) => window.setTimeout(ee, Me),
        clearTimeout: ee => {
          window.clearTimeout(ee)
        }
      };
      return rM = new SM(Ne, Me, Qe, kM(), Be), window.bloxdStall = rM.record, rM
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);