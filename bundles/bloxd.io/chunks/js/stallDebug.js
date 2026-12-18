export const id = 79;
export const ids = [79];
export const modules = {
  7642: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => qe,
      B: () => Le,
      F: () => ue,
      J: () => Ye,
      M: () => me,
      N: () => Ve,
      P: () => Fe,
      R: () => je,
      S: () => Xe,
      T: () => ye,
      U: () => He,
      W: () => de,
      e: () => le,
      i: () => se,
      m: () => Qe,
      o: () => Me,
      r: () => he,
      s: () => te,
      u: () => xe,
      x: () => Re
    });
    const Me = {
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
      qe = "_vs2fs_location0";

    function ye(ee) {
      return ee.replace(`\nvec3 ${qe} = vec3(0);\n`, `\nout vec3 ${qe};\n`)
    }
    const Ye = 0,
      te = 4,
      le = 6,
      se = [0, 1, 2, 0, 2, 3],
      Qe = 2048,
      xe = 4,
      Re = 256,
      Le = 64,
      me = 268435456,
      he = 65536,
      ue = /^#version [^\n]*\/\/ program (\S+)$/m;

    function He(ee) {
      return null === ee.name ? `#${ee.id}` : `#${ee.id} ${ee.name}`
    }
    const Xe = [],
      de = new WeakMap,
      Ve = new WeakMap,
      Fe = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Se = 1;
    const Ze = new WeakMap;

    function je(ee) {
      if (null === ee) return 0;
      let Pe = Ze.get(ee);
      return void 0 === Pe && (Pe = Se++, Ze.set(ee, Pe)), Pe
    }
  },
  7647: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      e: () => ye,
      h: () => Ye,
      j: () => te
    });
    var Me = Ne(7653);
    const qe = 20,
      ye = 24,
      Ye = Reflect.apply;

    function te(ee, Pe, Ne) {
      if (!ee) return;
      const qe = ee[Pe];
      if ("function" === typeof qe) {
        const ye = Ne(qe);
        ee[Pe] = ye, (0, Me.l)(ye, qe)
      }
    }
  },
  56030: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      startStallDebug: () => SP
    });
    var Me = Ne(7850),
      qe = Ne(1723),
      ye = Ne(6993),
      Ye = Ne(7642),
      te = Ne(7647);
    const le = 5121,
      se = 5120,
      Qe = 5125,
      xe = 5124,
      Re = 5126,
      Le = 32819,
      me = 32820,
      he = 33635,
      ue = 33640,
      He = 35899,
      Xe = 35902,
      de = 34042,
      Ve = 36269,
      Fe = 33319,
      Se = 33320,
      Ze = 6410,
      je = 6407,
      Ke = 36248,
      ze = 6408,
      We = 36249,
      ke = new Map([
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

    function De(ee, Pe) {
      switch (Pe) {
        case Le:
        case me:
        case he:
          return 2;
        case ue:
        case He:
        case Xe:
        case de:
          return 4;
        case Ve:
          return 8
      }
      return (Pe === le || Pe === se ? 1 : Pe === Re || Pe === Qe || Pe === xe ? 4 : 2) * function(ee) {
        switch (ee) {
          case Fe:
          case Se:
          case Ze:
            return 2;
          case je:
          case Ke:
            return 3;
          case ze:
          case We:
            return 4;
          default:
            return 1
        }
      }(ee)
    }

    function Je(ee) {
      var Pe;
      return null !== (Pe = ke.get(ee)) && void 0 !== Pe ? Pe : 4
    }

    function ve(ee, Pe, Ne, Me) {
      let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        ye = 0;
      for (let Ye = 0; Ye < Math.max(1, Pe); Ye++) ye += Math.max(1, Ne >> Ye) * Math.max(1, Me >> Ye) * qe;
      return ye * Je(ee)
    }

    function pe(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ee instanceof ArrayBuffer) return ee.byteLength;
      if (!ArrayBuffer.isView(ee)) return 0;
      const Me = "BYTES_PER_ELEMENT" in ee ? ee.BYTES_PER_ELEMENT : 1,
        qe = ee.byteLength / Me,
        ye = Ne > 0 ? Ne : qe - Pe;
      return Math.max(0, ye) * Me
    }

    function Ae(ee) {
      return "number" === typeof ee ? ee : 0
    }

    function ne(ee, Pe, Ne, Me, qe) {
      var ye, Ye, te;
      const le = function(ee) {
          var Pe, Ne, Me, qe, ye, Ye, te, le;
          if ("object" !== typeof ee || null === ee || ArrayBuffer.isView(ee)) return null;
          const se = null !== (Pe = null === (Ne = ee.constructor) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : "image",
            Qe = ee,
            xe = null !== (Me = null !== (qe = null !== (ye = Qe.naturalWidth) && void 0 !== ye ? ye : Qe.videoWidth) && void 0 !== qe ? qe : Qe.displayWidth) && void 0 !== Me ? Me : Qe.width,
            Re = null !== (Ye = null !== (te = null !== (le = Qe.naturalHeight) && void 0 !== le ? le : Qe.videoHeight) && void 0 !== te ? te : Qe.displayHeight) && void 0 !== Ye ? Ye : Qe.height;
          return "number" !== typeof xe || "number" !== typeof Re ? null : {
            kind: se,
            width: xe,
            height: Re
          }
        }(ee),
        se = "number" === typeof Me ? Me : null !== (ye = null === le || void 0 === le ? void 0 : le.width) && void 0 !== ye ? ye : 0,
        Qe = "number" === typeof qe ? qe : null !== (Ye = null === le || void 0 === le ? void 0 : le.height) && void 0 !== Ye ? Ye : 0;
      return {
        bytes: se * Qe * De(Ae(Pe), Ae(Ne)),
        alloc: 0,
        w: se,
        h: Qe,
        kind: null !== (te = null === le || void 0 === le ? void 0 : le.kind) && void 0 !== te ? te : "image"
      }
    }

    function Ue(ee, Pe, Ne, Me, qe, ye) {
      const Ye = Ae(Pe),
        te = Ae(Ne),
        le = Ye * te * Math.max(1, Ae(Me)) * De(Ae(qe), Ae(ye));
      return null === ee || void 0 === ee ? {
        bytes: 0,
        alloc: le,
        w: Ye,
        h: te,
        kind: ""
      } : "number" === typeof ee ? {
        bytes: le,
        alloc: 0,
        w: Ye,
        h: te,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ee) ? {
        bytes: le,
        alloc: 0,
        w: Ye,
        h: te,
        kind: ""
      } : ne(ee, qe, ye, Ye, te)
    }

    function we(ee, Pe, Ne) {
      return {
        bytes: "number" === typeof ee ? ee : pe(ee),
        alloc: 0,
        w: Ae(Pe),
        h: Ae(Ne),
        kind: "compressed"
      }
    }

    function Ee(ee, Pe, Ne, Me) {
      return {
        bytes: pe(ee, Ae(Ne), Ae(Me)),
        alloc: Pe,
        w: null,
        h: null,
        kind: ""
      }
    }
    class Te {
      constructor(ee, Pe) {
        this.cols = ee, this.max = Pe, this.rows = [], this.dropped = 0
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

    function oe(ee, Pe) {
      return ee.indexOf(Pe)
    }

    function ge(ee) {
      return Math.round(10 * ee) / 10
    }
    const Ge = 5e3,
      re = ["at", "tag", "Ex", "w", "h", "bytes", "callMs"],
      Be = ["at", "key", "pipe"],
      Ce = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      fe = oe(Ce, "read"),
      Ie = oe(Ce, "statusMs"),
      ie = oe(Ce, "drawnBefore"),
      Oe = oe(Ce, "firstDrawAt");
    class ce {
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
        }, this.ups = new Te(re, Ge), this.pipes = new Te(Be, Ge), this.links = new Te(Ce, Ge), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const Pe = (Pe, Ne) => {
          ae(ee, Pe, ((ee, Pe, Me) => (this.counted(ee) && Ne(ee, Pe), (0, te.h)(Me, ee, Pe))))
        };
        ae(ee, "fenceSync", ((ee, Pe, Ne) => (this.main = ee, (0, te.h)(Ne, ee, Pe))));
        for (const Ne of ["createTexture", "createBuffer"]) ae(ee, Ne, ((ee, Pe, Ne) => {
          var Me;
          const qe = (0, te.h)(Ne, ee, Pe),
            ye = null === (Me = window.bloxdRenderDebug) || void 0 === Me ? void 0 : Me.stallLabel;
          return null !== qe && "object" === typeof qe && ye && (this.labels.set(qe, ye), this.labelled++), qe
        }));
        Pe("activeTexture", ((ee, Pe) => {
          let [Ne] = Pe;
          this.unit = Ne - Ye.o.TEXTURE0
        })), Pe("bindTexture", ((ee, Pe) => {
          let [Ne, Me] = Pe;
          this.frame.binds++, this.textures.set(65536 * this.unit + Ne, Me)
        }));
        for (const Ne of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Pe(Ne, ((ee, Pe) => {
          this.frame.binds++;
          const Me = "bindBuffer" === Ne ? Pe[1] : Pe[2];
          Pe[0] === Ye.o.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Me : this.elements.set(this.vao, Me) : this.buffers.set(Pe[0], Me)
        }));
        Pe("bindVertexArray", ((ee, Pe) => {
          let [Ne] = Pe;
          this.frame.binds++, this.vao = null !== Ne && void 0 !== Ne ? Ne : null
        })), Pe("bindSampler", (() => {
          this.frame.binds++
        })), Pe("useProgram", ((ee, Pe) => {
          let [Ne] = Pe;
          this.frame.binds++, this.program = null !== Ne && void 0 !== Ne ? Ne : null
        })), Pe("bindFramebuffer", ((ee, Pe) => {
          let [Ne, Me] = Pe;
          if (this.frame.binds++, Ne !== Ye.o.FRAMEBUFFER && Ne !== Ye.o.DRAW_FRAMEBUFFER) return;
          const qe = null !== Me && void 0 !== Me ? Me : null;
          var ye;
          qe !== this.drawTarget && (null === (ye = this.onTargetSwitch) || void 0 === ye || ye.call(this, ee));
          this.drawTarget = qe
        }));
        for (const Ne of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Pe(Ne, (() => {
          this.draw()
        }));
        for (const Ne of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Pe(Ne, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Pe("flush", (() => {
          this.frame.flushes++
        }));
        for (const Ne of ["readPixels", "getBufferSubData"]) Pe(Ne, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Pe), this.installUploads(ee), this.installLinks(ee, Pe), ae(ee, "getExtension", ((ee, Pe, Ne) => {
          const Me = (0, te.h)(Ne, ee, Pe);
          return "WEBGL_multi_draw" === Pe[0] && null !== Me && "object" === typeof Me && this.wrapMultiDraw(ee, Me), Me
        }))
      }
      draw() {
        var ee, Pe;
        this.frame.draws++, this.pass.draws++;
        const Ne = this.program;
        if (null === Ne || this.drawn.has(Ne)) return;
        this.drawn.add(Ne), this.frame.newPipes++, this.pass.newPipes++;
        const Me = ge(this.now()),
          qe = this.programs.get(Ne);
        null !== qe && void 0 !== qe && qe.link && null === qe.link[Oe] && (qe.link[Oe] = Me), this.pipes.push([Me, null !== (ee = null === qe || void 0 === qe ? void 0 : qe.name) && void 0 !== ee ? ee : "?", null !== (Pe = null === qe || void 0 === qe ? void 0 : qe.id) && void 0 !== Pe ? Pe : 0])
      }
      wrapMultiDraw(ee, Pe) {
        var Ne = this;
        const Me = Pe;
        if (!Me.bloxdStall) {
          Me.bloxdStall = !0;
          for (const qe of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const ye = Me[qe];
            "function" === typeof ye && (Me[qe] = function() {
              Ne.counted(ee) && Ne.draw();
              for (var Me = arguments.length, qe = new Array(Me), Ye = 0; Ye < Me; Ye++) qe[Ye] = arguments[Ye];
              return (0, te.h)(ye, Pe, qe)
            })
          }
        }
      }
      installAllocations(ee) {
        ee("texStorage2D", ((ee, Pe) => {
          const [, Ne, Me, qe, ye] = Pe;
          this.frame.allocBytes += ve(Me, Ne, qe, ye)
        })), ee("texStorage3D", ((ee, Pe) => {
          const [, Ne, Me, qe, ye, Ye] = Pe;
          this.frame.allocBytes += ve(Me, Ne, qe, ye, Ye)
        })), ee("renderbufferStorage", ((ee, Pe) => {
          const [, Ne, Me, qe] = Pe;
          this.frame.allocBytes += Me * qe * Je(Ne)
        })), ee("renderbufferStorageMultisample", ((ee, Pe) => {
          const [, Ne, Me, qe, ye] = Pe;
          this.frame.allocBytes += Math.max(1, Ne) * qe * ye * Je(Me)
        }))
      }
      installUploads(ee) {
        const Pe = (Pe, Ne) => {
          ae(ee, Pe, ((ee, Me, qe) => {
            if (!this.counted(ee)) return (0, te.h)(qe, ee, Me);
            const ye = this.now(),
              Ye = (0, te.h)(qe, ee, Me);
            return this.uploaded(Pe, Me, Ne(Me), ye, this.now() - ye), Ye
          }))
        };
        Pe("texImage2D", (ee => 6 === ee.length ? ne(ee[5], ee[3], ee[4]) : Ue(ee[8], ee[3], ee[4], 1, ee[6], ee[7]))), Pe("texSubImage2D", (ee => 7 === ee.length ? ne(ee[6], ee[4], ee[5]) : Ue(ee[8], ee[4], ee[5], 1, ee[6], ee[7]))), Pe("texImage3D", (ee => Ue(ee[9], ee[3], ee[4], ee[5], ee[7], ee[8]))), Pe("texSubImage3D", (ee => Ue(ee[10], ee[5], ee[6], ee[7], ee[8], ee[9]))), Pe("compressedTexImage2D", (ee => we(ee[6], ee[3], ee[4]))), Pe("compressedTexSubImage2D", (ee => we(ee[7], ee[4], ee[5]))), Pe("bufferData", (ee => "number" === typeof ee[1] ? Ee(0, ee[1]) : Ee(ee[1], 0, ee[3], ee[4]))), Pe("bufferSubData", (ee => Ee(ee[2], 0, ee[3], ee[4])))
      }
      uploaded(ee, Pe, Ne, Me, qe) {
        if (this.frame.allocBytes += Ne.alloc, 0 !== Ne.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Ne.bytes, this.pass.upBytes += Ne.bytes, Ne.bytes >= 65536 || qe >= 10) {
            const ye = this.tagOf(ee, Pe[0]);
            this.ups.push([ge(Me), ye, Ne.kind ? `${ee}:${Ne.kind}` : ee, Ne.w, Ne.h, Ne.bytes, ge(qe)])
          }
          var ye;
          if (Ne.bytes >= 1048576) null === (ye = this.onBigUpload) || void 0 === ye || ye.call(this)
        }
      }
      tagOf(ee, Pe) {
        let Ne;
        if (ee.startsWith("buffer")) Ne = Pe !== Ye.o.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Pe) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ee = Pe > Ye.o.TEXTURE_CUBE_MAP && Pe <= Ye.o.TEXTURE_CUBE_MAP + 7 ? Ye.o.TEXTURE_CUBE_MAP : Pe;
          Ne = this.textures.get(65536 * this.unit + ee)
        }
        return Ne && this.labels.get(Ne) || "?"
      }
      installLinks(ee, Pe) {
        Pe("shaderSource", ((ee, Pe) => {
          let [Ne, Me] = Pe;
          "string" === typeof Me && this.sources.set(Ne, Me)
        })), Pe("attachShader", ((ee, Pe) => {
          var Ne;
          let [Me, qe] = Pe;
          const ye = null !== (Ne = this.attached.get(Me)) && void 0 !== Ne ? Ne : [];
          ye.push(qe), this.attached.set(Me, ye)
        })), Pe("linkProgram", ((ee, Pe) => {
          var Ne;
          let [Me] = Pe;
          const qe = null !== (Ne = this.programs.get(Me)) && void 0 !== Ne ? Ne : {
            id: this.nextProgram++,
            name: this.nameOf(Me),
            link: null
          };
          this.programs.set(Me, qe), qe.link && null === qe.link[fe] && this.linksPending--, qe.link = [qe.id, qe.name, ge(this.now()), null, null, 0, null], this.linksPending++, this.links.push(qe.link)
        })), ae(ee, "getProgramParameter", ((ee, Pe, Ne) => {
          var Me;
          const qe = Pe[1] === Ye.o.LINK_STATUS && this.counted(ee) ? this.programs.get(Pe[0]) : void 0;
          if (null !== (null === qe || void 0 === qe || null === (Me = qe.link) || void 0 === Me ? void 0 : Me[fe])) return (0, te.h)(Ne, ee, Pe);
          const ye = this.now(),
            le = (0, te.h)(Ne, ee, Pe),
            se = this.now(),
            Qe = qe.link;
          return Qe[fe] = ge(se), Qe[Ie] = ge(se - ye), Qe[ie] = null === Qe[Oe] ? 0 : 1, this.linksPending--, le
        }))
      }
      nameOf(ee) {
        for (const qe of null !== (Pe = this.attached.get(ee)) && void 0 !== Pe ? Pe : []) {
          var Pe, Ne, Me;
          const ee = null === (Ne = Ye.F.exec(null !== (Me = this.sources.get(qe)) && void 0 !== Me ? Me : "")) || void 0 === Ne ? void 0 : Ne[1];
          if (ee) return ee
        }
        return "?"
      }
    }

    function ae(ee, Pe, Ne) {
      (0, te.j)(ee, Pe, (ee => function() {
        for (var Pe = arguments.length, Me = new Array(Pe), qe = 0; qe < Pe; qe++) Me[qe] = arguments[qe];
        return Ne(this, Me, ee)
      }))
    }
    const be = 37143;
    class eP {
      constructor(ee) {
        this.fenceSync = ee, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ee, Pe, Ne) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const Me = this.fenceSync(ee);
        return null === Me ? (this.skipped++, !1) : (this.pending.push({
          gl: ee,
          sync: Me,
          row: Pe,
          doneCol: Ne
        }), !0)
      }
      poll(ee, Pe) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Ne = null === Pe || ee - Pe > 8;
        let Me = 0;
        for (const qe of this.pending) {
          if (qe.gl.isContextLost()) {
            Me++;
            continue
          }
          const Pe = qe.gl.getSyncParameter(qe.sync, 37140);
          if (37144 === Pe) break;
          37145 === Pe ? (qe.row[qe.doneCol] = ge(ee), qe.row[qe.doneCol + 1] = Ne ? 1 : 0, Ne && this.lateDone++, qe.gl.deleteSync(qe.sync), Me++) : (qe.row[qe.doneCol + 1] = -1, Me++)
        }
        this.pending.splice(0, Me)
      }
      dropAll() {
        for (const ee of this.pending) ee.gl.isContextLost() || ee.gl.deleteSync(ee.sync);
        this.pending.length = 0
      }
    }

    function PP(ee) {
      return Pe => {
        Reflect.apply(ee, Pe, [])
      }
    }
    const NP = ["due", "ran", "n"];
    class MP {
      constructor(ee, Pe) {
        this.clock = ee, this.mV = Pe, this.rows = new Te(NP, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.tR = () => {
          const ee = this.clock.now();
          this.keep(this.due, ee);
          const Pe = this.lastRan;
          this.lastRan = ee, this.mV(ee, Pe), ee >= this.stopAtMs ? this.timer = null : this.schedule()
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
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.tR, 4)
      }
      keep(ee, Pe) {
        const Ne = Pe - ee <= 2;
        if (Ne && null !== this.run) return this.run[1] = ge(Pe), void this.run[2]++;
        const Me = [ge(ee), ge(Pe), 1];
        this.run = this.rows.push(Me) && Ne ? Me : null
      }
    }
    var qP = Ne(1747);
    const yP = 40,
      YP = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      tP = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class lP extends Te {
      constructor() {
        super(YP, 6e3), this.scriptCols = tP, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function sP(ee) {
      const Pe = String(null !== ee && void 0 !== ee ? ee : ""),
        Ne = Pe.search(/[?#]/);
      return (Ne < 0 ? Pe : Pe.slice(0, Ne)).slice(0, 300)
    }

    function QP(ee) {
      const Pe = String(null !== ee && void 0 !== ee ? ee : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Pe) ? sP(Pe) : Pe).slice(0, 200)
    }

    function xP(ee) {
      return "number" === typeof ee ? ge(ee) : null
    }

    function RP() {
      const ee = new lP;
      return ee.supported = null !== (0, qP.d)("long-animation-frame", (Pe => {
        ee.push(function(ee) {
          const Pe = Array.from(ee.scripts);
          return [xP(ee.startTime), xP(ee.duration), xP(ee.blockingDuration), xP(ee.renderStart), xP(ee.styleAndLayoutStart), Math.max(0, Pe.length - yP), Pe.slice(0, yP).map((ee => {
            var Pe, Ne, Me, qe;
            return [String(null !== (Pe = ee.name) && void 0 !== Pe ? Pe : "").slice(0, 80), QP(ee.invoker), String(null !== (Ne = ee.invokerType) && void 0 !== Ne ? Ne : ""), sP(ee.sourceURL), String(null !== (Me = ee.sourceFunctionName) && void 0 !== Me ? Me : "").slice(0, 120), null !== (qe = ee.sourceCharPosition) && void 0 !== qe ? qe : null, xP(ee.startTime), xP(ee.executionStart), xP(ee.duration), xP(ee.forcedStyleAndLayoutDuration), xP(ee.pauseDuration)]
          }))]
        }(Pe))
      })), ee
    }
    const LP = 12e4,
      mP = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      hP = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      uP = oe(mP, "sub"),
      HP = oe(mP, "done"),
      XP = oe(hP, "f"),
      dP = oe(hP, "done");
    class VP {
      constructor(ee, Pe, Ne, Me, qe) {
        this.gl = ee, this.clock = Ne, this.options = qe, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.tR = (ee, Pe) => {
          this.fences.poll(ee, Pe), null !== this.until && ee >= this.until && this.endCapture()
        }, this.targetSwitch = ee => {
          if (null === this.until || ee !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Pe = this.gl.pass;
          if (Pe.draws + Pe.clears + Pe.upBytes === 0 || ee.isContextLost()) return;
          const Ne = [null, this.segsThisFrame.length, ge(this.clock.now()), null, null, Pe.draws, Pe.newPipes, Pe.upBytes];
          this.fences.put(ee, Ne, dP) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Ne), this.record.segs.push(Ne))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new eP(Pe), this.heartbeat = new MP(Ne, this.tR), ee.onTargetSwitch = this.targetSwitch, ee.onBigUpload = this.bigUpload;
        const ye = this.fences;
        this.record = {
          version: 1,
          segFences: qe.segFences,
          get labelled() {
            return ee.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new Te(mP, 12e3),
          segs: new Te(hP, 4e4),
          ups: ee.ups,
          pipes: ee.pipes,
          links: ee.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return ye.polls
            },
            get lateN() {
              return ye.lateDone
            },
            get skipped() {
              return ye.skipped
            }
          },
          loaf: Me
        }
      }
      joined() {
        const ee = this.clock.now();
        this.record.joined.push(ge(ee)), this.setUntil(ee + LP), this.heartbeat.start(ee + LP)
      }
      view() {
        const ee = this.clock.now();
        this.record.view = ge(ee), this.framesSinceView = 0, null !== this.until && (this.setUntil(ee + 25e3), this.heartbeat.stopAt(ee + 25e3))
      }
      frame(ee, Pe) {
        const Ne = this.gl.takeFrame(),
          qe = this.gl.main,
          ye = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Ye = ee.headerWord(Me.K.FrameIndex);
        for (const Me of ye) Me[XP] = Ye;
        if (null === this.until) return void this.gl.resetPass();
        const te = ee.headerWord(Me.K.Pacing) & Me.fb.AheadMask,
          le = [Ye, ge(Pe), null, null, null, Ne.draws, Ne.binds, Ne.newPipes, Ne.upCalls];
        le.push(Ne.upBytes, Ne.allocBytes, Ne.readbacks, this.gl.linksPending, te);
        if ((Ne.draws + Ne.clears + Ne.upCalls + Ne.binds > 0 || this.uploadOwed) && null !== qe && !qe.isContextLost()) {
          const ee = ge(this.clock.now());
          this.fences.put(qe, le, HP) && (le[uP] = ee, this.lastFenced = le, Ne.flushes > 0 && this.options.flush(qe))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(le)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ee) {
        this.until = ee, this.record.until = ge(ee)
      }
      watched() {
        if (null === this.watchedNow) {
          const ee = null !== this.framesSinceView && this.framesSinceView < 300,
            Pe = this.lastFenced,
            Ne = null === Pe || void 0 === Pe ? void 0 : Pe[uP],
            Me = null !== Pe && null === Pe[HP] && "number" === typeof Ne && this.clock.now() - Ne >= 100;
          this.watchedNow = ee || Me
        }
        return this.watchedNow
      }
    }
    let FP = null;

    function SP() {
      if (null !== FP) return FP;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, ye.f)().stallLabels = "1";
      const ee = WebGL2RenderingContext.prototype,
        Pe = (Ne = ee.fenceSync, ee => Reflect.apply(Ne, ee, [be, 0]));
      var Ne;
      const Me = {
          flush: PP(ee.flush),
          segFences: "0" !== (0, qe.n)("stallSegs")
        },
        Ye = new ce;
      Ye.install(ee);
      const te = {
        now: () => performance.now(),
        setTimeout: (ee, Pe) => window.setTimeout(ee, Pe),
        clearTimeout: ee => {
          window.clearTimeout(ee)
        }
      };
      return FP = new VP(Ye, Pe, te, RP(), Me), window.bloxdStall = FP.record, FP
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);