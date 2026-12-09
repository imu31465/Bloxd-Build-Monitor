export const id = 73;
export const ids = [73];
export const modules = {
  6652: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => Me,
      B: () => Ae,
      D: () => Ne,
      E: () => Re,
      G: () => we,
      I: () => ce,
      K: () => ve,
      O: () => Ge,
      S: () => me,
      V: () => ae,
      X: () => Pe,
      _: () => pe,
      c: () => Ye,
      f: () => re,
      j: () => oe,
      n: () => le,
      p: () => fe,
      s: () => ne,
      w: () => Ke,
      y: () => ie
    });
    const le = {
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
      Me = "_vs2fs_location0";

    function ae(ee) {
      return ee.replace(`\nvec3 ${Me} = vec3(0);\n`, `\nout vec3 ${Me};\n`)
    }
    const Re = 0,
      ne = 4,
      Ye = 6,
      re = [0, 1, 2, 0, 2, 3],
      oe = 2048,
      Ke = 4,
      ie = 256,
      Ae = 64,
      we = 268435456,
      fe = 65536,
      Ne = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Pe(ee) {
      return null === ee.name ? `#${ee.id}` : `#${ee.id} ${ee.name}`
    }
    const me = [],
      pe = new WeakMap,
      ce = new WeakMap,
      ve = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Se = 1;
    const he = new WeakMap;

    function Ge(ee) {
      if (null === ee) return 0;
      let Qe = he.get(ee);
      return void 0 === Qe && (Qe = Se++, he.set(ee, Qe)), Qe
    }
  },
  6660: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      g: () => ae,
      h: () => Re,
      j: () => ne
    });
    var le = je(6669);
    const Me = 20,
      ae = 24,
      Re = Reflect.apply;

    function ne(ee, Qe, je) {
      if (!ee) return;
      const Me = ee[Qe];
      if ("function" === typeof Me) {
        const ae = je(Me);
        ee[Qe] = ae, (0, le.t)(ae, Me)
      }
    }
  },
  58360: (ee, Qe, je) => {
    je.d(Qe, {
      startStallDebug: () => SQ
    });
    var le = je(6839),
      Me = je(4462),
      ae = je(6138),
      Re = je(6652),
      ne = je(6660);
    const Ye = 5121,
      re = 5120,
      oe = 5125,
      Ke = 5124,
      ie = 5126,
      Ae = 32819,
      we = 32820,
      fe = 33635,
      Ne = 33640,
      Pe = 35899,
      me = 35902,
      pe = 34042,
      ce = 36269,
      ve = 33319,
      Se = 33320,
      he = 6410,
      Ge = 6407,
      Fe = 36248,
      ge = 6408,
      te = 36249,
      Be = new Map([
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

    function ze(ee, Qe) {
      switch (Qe) {
        case Ae:
        case we:
        case fe:
          return 2;
        case Ne:
        case Pe:
        case me:
        case pe:
          return 4;
        case ce:
          return 8
      }
      return (Qe === Ye || Qe === re ? 1 : Qe === ie || Qe === oe || Qe === Ke ? 4 : 2) * function(ee) {
        switch (ee) {
          case ve:
          case Se:
          case he:
            return 2;
          case Ge:
          case Fe:
            return 3;
          case ge:
          case te:
            return 4;
          default:
            return 1
        }
      }(ee)
    }

    function Le(ee) {
      var Qe;
      return null !== (Qe = Be.get(ee)) && void 0 !== Qe ? Qe : 4
    }

    function Te(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        ae = 0;
      for (let Re = 0; Re < Math.max(1, Qe); Re++) ae += Math.max(1, je >> Re) * Math.max(1, le >> Re) * Me;
      return ae * Le(ee)
    }

    function Ue(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ee instanceof ArrayBuffer) return ee.byteLength;
      if (!ArrayBuffer.isView(ee)) return 0;
      const le = "BYTES_PER_ELEMENT" in ee ? ee.BYTES_PER_ELEMENT : 1,
        Me = ee.byteLength / le,
        ae = je > 0 ? je : Me - Qe;
      return Math.max(0, ae) * le
    }

    function qe(ee) {
      return "number" === typeof ee ? ee : 0
    }

    function Je(ee, Qe, je, le, Me) {
      var ae, Re, ne;
      const Ye = function(ee) {
          var Qe, je, le, Me, ae, Re, ne, Ye;
          if ("object" !== typeof ee || null === ee || ArrayBuffer.isView(ee)) return null;
          const re = null !== (Qe = null === (je = ee.constructor) || void 0 === je ? void 0 : je.name) && void 0 !== Qe ? Qe : "image",
            oe = ee,
            Ke = null !== (le = null !== (Me = null !== (ae = oe.naturalWidth) && void 0 !== ae ? ae : oe.videoWidth) && void 0 !== Me ? Me : oe.displayWidth) && void 0 !== le ? le : oe.width,
            ie = null !== (Re = null !== (ne = null !== (Ye = oe.naturalHeight) && void 0 !== Ye ? Ye : oe.videoHeight) && void 0 !== ne ? ne : oe.displayHeight) && void 0 !== Re ? Re : oe.height;
          return "number" !== typeof Ke || "number" !== typeof ie ? null : {
            kind: re,
            width: Ke,
            height: ie
          }
        }(ee),
        re = "number" === typeof le ? le : null !== (ae = null === Ye || void 0 === Ye ? void 0 : Ye.width) && void 0 !== ae ? ae : 0,
        oe = "number" === typeof Me ? Me : null !== (Re = null === Ye || void 0 === Ye ? void 0 : Ye.height) && void 0 !== Re ? Re : 0;
      return {
        bytes: re * oe * ze(qe(Qe), qe(je)),
        alloc: 0,
        w: re,
        h: oe,
        kind: null !== (ne = null === Ye || void 0 === Ye ? void 0 : Ye.kind) && void 0 !== ne ? ne : "image"
      }
    }

    function We(ee, Qe, je, le, Me, ae) {
      const Re = qe(Qe),
        ne = qe(je),
        Ye = Re * ne * Math.max(1, qe(le)) * ze(qe(Me), qe(ae));
      return null === ee || void 0 === ee ? {
        bytes: 0,
        alloc: Ye,
        w: Re,
        h: ne,
        kind: ""
      } : "number" === typeof ee ? {
        bytes: Ye,
        alloc: 0,
        w: Re,
        h: ne,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ee) ? {
        bytes: Ye,
        alloc: 0,
        w: Re,
        h: ne,
        kind: ""
      } : Je(ee, Me, ae, Re, ne)
    }

    function Ce(ee, Qe, je) {
      return {
        bytes: "number" === typeof ee ? ee : Ue(ee),
        alloc: 0,
        w: qe(Qe),
        h: qe(je),
        kind: "compressed"
      }
    }

    function ye(ee, Qe, je, le) {
      return {
        bytes: Ue(ee, qe(je), qe(le)),
        alloc: Qe,
        w: null,
        h: null,
        kind: ""
      }
    }
    class Ie {
      constructor(ee, Qe) {
        this.cols = ee, this.max = Qe, this.rows = [], this.dropped = 0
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

    function He(ee, Qe) {
      return ee.indexOf(Qe)
    }

    function se(ee) {
      return Math.round(10 * ee) / 10
    }
    const be = 5e3,
      de = ["at", "tag", "pK", "w", "h", "bytes", "callMs"],
      ke = ["at", "key", "pipe"],
      Oe = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Xe = He(Oe, "read"),
      xe = He(Oe, "statusMs"),
      Ee = He(Oe, "drawnBefore"),
      Ve = He(Oe, "firstDrawAt");
    class ue {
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
        }, this.ups = new Ie(de, be), this.pipes = new Ie(ke, be), this.links = new Ie(Oe, be), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const Qe = (Qe, je) => {
          Ze(ee, Qe, ((ee, Qe, le) => (this.counted(ee) && je(ee, Qe), (0, ne.h)(le, ee, Qe))))
        };
        Ze(ee, "fenceSync", ((ee, Qe, je) => (this.main = ee, (0, ne.h)(je, ee, Qe))));
        for (const je of ["createTexture", "createBuffer"]) Ze(ee, je, ((ee, Qe, je) => {
          var le;
          const Me = (0, ne.h)(je, ee, Qe),
            ae = null === (le = window.bloxdRenderDebug) || void 0 === le ? void 0 : le.stallLabel;
          return null !== Me && "object" === typeof Me && ae && (this.labels.set(Me, ae), this.labelled++), Me
        }));
        Qe("activeTexture", ((ee, Qe) => {
          let [je] = Qe;
          this.unit = je - Re.n.TEXTURE0
        })), Qe("bindTexture", ((ee, Qe) => {
          let [je, le] = Qe;
          this.frame.binds++, this.textures.set(65536 * this.unit + je, le)
        }));
        for (const je of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Qe(je, ((ee, Qe) => {
          this.frame.binds++;
          const le = "bindBuffer" === je ? Qe[1] : Qe[2];
          Qe[0] === Re.n.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = le : this.elements.set(this.vao, le) : this.buffers.set(Qe[0], le)
        }));
        Qe("bindVertexArray", ((ee, Qe) => {
          let [je] = Qe;
          this.frame.binds++, this.vao = null !== je && void 0 !== je ? je : null
        })), Qe("bindSampler", (() => {
          this.frame.binds++
        })), Qe("useProgram", ((ee, Qe) => {
          let [je] = Qe;
          this.frame.binds++, this.program = null !== je && void 0 !== je ? je : null
        })), Qe("bindFramebuffer", ((ee, Qe) => {
          let [je, le] = Qe;
          if (this.frame.binds++, je !== Re.n.FRAMEBUFFER && je !== Re.n.DRAW_FRAMEBUFFER) return;
          const Me = null !== le && void 0 !== le ? le : null;
          var ae;
          Me !== this.drawTarget && (null === (ae = this.onTargetSwitch) || void 0 === ae || ae.call(this, ee));
          this.drawTarget = Me
        }));
        for (const je of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Qe(je, (() => {
          this.draw()
        }));
        for (const je of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Qe(je, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Qe("flush", (() => {
          this.frame.flushes++
        }));
        for (const je of ["readPixels", "getBufferSubData"]) Qe(je, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Qe), this.installUploads(ee), this.installLinks(ee, Qe), Ze(ee, "getExtension", ((ee, Qe, je) => {
          const le = (0, ne.h)(je, ee, Qe);
          return "WEBGL_multi_draw" === Qe[0] && null !== le && "object" === typeof le && this.wrapMultiDraw(ee, le), le
        }))
      }
      draw() {
        var ee, Qe;
        this.frame.draws++, this.pass.draws++;
        const je = this.program;
        if (null === je || this.drawn.has(je)) return;
        this.drawn.add(je), this.frame.newPipes++, this.pass.newPipes++;
        const le = se(this.now()),
          Me = this.programs.get(je);
        null !== Me && void 0 !== Me && Me.link && null === Me.link[Ve] && (Me.link[Ve] = le), this.pipes.push([le, null !== (ee = null === Me || void 0 === Me ? void 0 : Me.name) && void 0 !== ee ? ee : "?", null !== (Qe = null === Me || void 0 === Me ? void 0 : Me.id) && void 0 !== Qe ? Qe : 0])
      }
      wrapMultiDraw(ee, Qe) {
        var je = this;
        const le = Qe;
        if (!le.bloxdStall) {
          le.bloxdStall = !0;
          for (const Me of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const ae = le[Me];
            "function" === typeof ae && (le[Me] = function() {
              je.counted(ee) && je.draw();
              for (var le = arguments.length, Me = new Array(le), Re = 0; Re < le; Re++) Me[Re] = arguments[Re];
              return (0, ne.h)(ae, Qe, Me)
            })
          }
        }
      }
      installAllocations(ee) {
        ee("texStorage2D", ((ee, Qe) => {
          const [, je, le, Me, ae] = Qe;
          this.frame.allocBytes += Te(le, je, Me, ae)
        })), ee("texStorage3D", ((ee, Qe) => {
          const [, je, le, Me, ae, Re] = Qe;
          this.frame.allocBytes += Te(le, je, Me, ae, Re)
        })), ee("renderbufferStorage", ((ee, Qe) => {
          const [, je, le, Me] = Qe;
          this.frame.allocBytes += le * Me * Le(je)
        })), ee("renderbufferStorageMultisample", ((ee, Qe) => {
          const [, je, le, Me, ae] = Qe;
          this.frame.allocBytes += Math.max(1, je) * Me * ae * Le(le)
        }))
      }
      installUploads(ee) {
        const Qe = (Qe, je) => {
          Ze(ee, Qe, ((ee, le, Me) => {
            if (!this.counted(ee)) return (0, ne.h)(Me, ee, le);
            const ae = this.now(),
              Re = (0, ne.h)(Me, ee, le);
            return this.uploaded(Qe, le, je(le), ae, this.now() - ae), Re
          }))
        };
        Qe("texImage2D", (ee => 6 === ee.length ? Je(ee[5], ee[3], ee[4]) : We(ee[8], ee[3], ee[4], 1, ee[6], ee[7]))), Qe("texSubImage2D", (ee => 7 === ee.length ? Je(ee[6], ee[4], ee[5]) : We(ee[8], ee[4], ee[5], 1, ee[6], ee[7]))), Qe("texImage3D", (ee => We(ee[9], ee[3], ee[4], ee[5], ee[7], ee[8]))), Qe("texSubImage3D", (ee => We(ee[10], ee[5], ee[6], ee[7], ee[8], ee[9]))), Qe("compressedTexImage2D", (ee => Ce(ee[6], ee[3], ee[4]))), Qe("compressedTexSubImage2D", (ee => Ce(ee[7], ee[4], ee[5]))), Qe("bufferData", (ee => "number" === typeof ee[1] ? ye(0, ee[1]) : ye(ee[1], 0, ee[3], ee[4]))), Qe("bufferSubData", (ee => ye(ee[2], 0, ee[3], ee[4])))
      }
      uploaded(ee, Qe, je, le, Me) {
        if (this.frame.allocBytes += je.alloc, 0 !== je.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += je.bytes, this.pass.upBytes += je.bytes, je.bytes >= 65536 || Me >= 10) {
            const ae = this.tagOf(ee, Qe[0]);
            this.ups.push([se(le), ae, je.kind ? `${ee}:${je.kind}` : ee, je.w, je.h, je.bytes, se(Me)])
          }
          var ae;
          if (je.bytes >= 1048576) null === (ae = this.onBigUpload) || void 0 === ae || ae.call(this)
        }
      }
      tagOf(ee, Qe) {
        let je;
        if (ee.startsWith("buffer")) je = Qe !== Re.n.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Qe) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ee = Qe > Re.n.TEXTURE_CUBE_MAP && Qe <= Re.n.TEXTURE_CUBE_MAP + 7 ? Re.n.TEXTURE_CUBE_MAP : Qe;
          je = this.textures.get(65536 * this.unit + ee)
        }
        return je && this.labels.get(je) || "?"
      }
      installLinks(ee, Qe) {
        Qe("shaderSource", ((ee, Qe) => {
          let [je, le] = Qe;
          "string" === typeof le && this.sources.set(je, le)
        })), Qe("attachShader", ((ee, Qe) => {
          var je;
          let [le, Me] = Qe;
          const ae = null !== (je = this.attached.get(le)) && void 0 !== je ? je : [];
          ae.push(Me), this.attached.set(le, ae)
        })), Qe("linkProgram", ((ee, Qe) => {
          var je;
          let [le] = Qe;
          const Me = null !== (je = this.programs.get(le)) && void 0 !== je ? je : {
            id: this.nextProgram++,
            name: this.nameOf(le),
            link: null
          };
          this.programs.set(le, Me), Me.link && null === Me.link[Xe] && this.linksPending--, Me.link = [Me.id, Me.name, se(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Me.link)
        })), Ze(ee, "getProgramParameter", ((ee, Qe, je) => {
          var le;
          const Me = Qe[1] === Re.n.LINK_STATUS && this.counted(ee) ? this.programs.get(Qe[0]) : void 0;
          if (null !== (null === Me || void 0 === Me || null === (le = Me.link) || void 0 === le ? void 0 : le[Xe])) return (0, ne.h)(je, ee, Qe);
          const ae = this.now(),
            Ye = (0, ne.h)(je, ee, Qe),
            re = this.now(),
            oe = Me.link;
          return oe[Xe] = se(re), oe[xe] = se(re - ae), oe[Ee] = null === oe[Ve] ? 0 : 1, this.linksPending--, Ye
        }))
      }
      nameOf(ee) {
        for (const Me of null !== (Qe = this.attached.get(ee)) && void 0 !== Qe ? Qe : []) {
          var Qe, je, le;
          const ee = null === (je = Re.D.exec(null !== (le = this.sources.get(Me)) && void 0 !== le ? le : "")) || void 0 === je ? void 0 : je[1];
          if (ee) return ee
        }
        return "?"
      }
    }

    function Ze(ee, Qe, je) {
      (0, ne.j)(ee, Qe, (ee => function() {
        for (var Qe = arguments.length, le = new Array(Qe), Me = 0; Me < Qe; Me++) le[Me] = arguments[Me];
        return je(this, le, ee)
      }))
    }
    const De = 37143;
    class eQ {
      constructor(ee) {
        this.fenceSync = ee, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ee, Qe, je) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const le = this.fenceSync(ee);
        return null === le ? (this.skipped++, !1) : (this.pending.push({
          gl: ee,
          sync: le,
          row: Qe,
          doneCol: je
        }), !0)
      }
      poll(ee, Qe) {
        if (0 === this.pending.length) return;
        this.polls++;
        const je = null === Qe || ee - Qe > 8;
        let le = 0;
        for (const Me of this.pending) {
          if (Me.gl.isContextLost()) {
            le++;
            continue
          }
          const Qe = Me.gl.getSyncParameter(Me.sync, 37140);
          if (37144 === Qe) break;
          37145 === Qe ? (Me.row[Me.doneCol] = se(ee), Me.row[Me.doneCol + 1] = je ? 1 : 0, je && this.lateDone++, Me.gl.deleteSync(Me.sync), le++) : (Me.row[Me.doneCol + 1] = -1, le++)
        }
        this.pending.splice(0, le)
      }
      dropAll() {
        for (const ee of this.pending) ee.gl.isContextLost() || ee.gl.deleteSync(ee.sync);
        this.pending.length = 0
      }
    }

    function QQ(ee) {
      return Qe => {
        Reflect.apply(ee, Qe, [])
      }
    }
    const jQ = ["due", "ran", "n"];
    class lQ {
      constructor(ee, Qe) {
        this.clock = ee, this.QG = Qe, this.rows = new Ie(jQ, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.IK = () => {
          const ee = this.clock.now();
          this.keep(this.due, ee);
          const Qe = this.lastRan;
          this.lastRan = ee, this.QG(ee, Qe), ee >= this.stopAtMs ? this.timer = null : this.schedule()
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
      keep(ee, Qe) {
        const je = Qe - ee <= 2;
        if (je && null !== this.run) return this.run[1] = se(Qe), void this.run[2]++;
        const le = [se(ee), se(Qe), 1];
        this.run = this.rows.push(le) && je ? le : null
      }
    }
    var MQ = je(1601);
    const aQ = 40,
      RQ = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      nQ = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class YQ extends Ie {
      constructor() {
        super(RQ, 6e3), this.scriptCols = nQ, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function rQ(ee) {
      const Qe = String(null !== ee && void 0 !== ee ? ee : ""),
        je = Qe.search(/[?#]/);
      return (je < 0 ? Qe : Qe.slice(0, je)).slice(0, 300)
    }

    function oQ(ee) {
      const Qe = String(null !== ee && void 0 !== ee ? ee : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Qe) ? rQ(Qe) : Qe).slice(0, 200)
    }

    function KQ(ee) {
      return "number" === typeof ee ? se(ee) : null
    }

    function iQ() {
      const ee = new YQ;
      return ee.supported = null !== (0, MQ.e)("long-animation-frame", (Qe => {
        ee.push(function(ee) {
          const Qe = Array.from(ee.scripts);
          return [KQ(ee.startTime), KQ(ee.duration), KQ(ee.blockingDuration), KQ(ee.renderStart), KQ(ee.styleAndLayoutStart), Math.max(0, Qe.length - aQ), Qe.slice(0, aQ).map((ee => {
            var Qe, je, le, Me;
            return [String(null !== (Qe = ee.name) && void 0 !== Qe ? Qe : "").slice(0, 80), oQ(ee.invoker), String(null !== (je = ee.invokerType) && void 0 !== je ? je : ""), rQ(ee.sourceURL), String(null !== (le = ee.sourceFunctionName) && void 0 !== le ? le : "").slice(0, 120), null !== (Me = ee.sourceCharPosition) && void 0 !== Me ? Me : null, KQ(ee.startTime), KQ(ee.executionStart), KQ(ee.duration), KQ(ee.forcedStyleAndLayoutDuration), KQ(ee.pauseDuration)]
          }))]
        }(Qe))
      })), ee
    }
    const AQ = 12e4,
      wQ = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      fQ = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      NQ = He(wQ, "sub"),
      PQ = He(wQ, "done"),
      mQ = He(fQ, "f"),
      pQ = He(fQ, "done");
    class cQ {
      constructor(ee, Qe, je, le, Me) {
        this.gl = ee, this.clock = je, this.options = Me, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.IK = (ee, Qe) => {
          this.fences.poll(ee, Qe), null !== this.until && ee >= this.until && this.endCapture()
        }, this.targetSwitch = ee => {
          if (null === this.until || ee !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Qe = this.gl.pass;
          if (Qe.draws + Qe.clears + Qe.upBytes === 0 || ee.isContextLost()) return;
          const je = [null, this.segsThisFrame.length, se(this.clock.now()), null, null, Qe.draws, Qe.newPipes, Qe.upBytes];
          this.fences.put(ee, je, pQ) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(je), this.record.segs.push(je))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new eQ(Qe), this.heartbeat = new lQ(je, this.IK), ee.onTargetSwitch = this.targetSwitch, ee.onBigUpload = this.bigUpload;
        const ae = this.fences;
        this.record = {
          version: 1,
          segFences: Me.segFences,
          get labelled() {
            return ee.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new Ie(wQ, 12e3),
          segs: new Ie(fQ, 4e4),
          ups: ee.ups,
          pipes: ee.pipes,
          links: ee.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return ae.polls
            },
            get lateN() {
              return ae.lateDone
            },
            get skipped() {
              return ae.skipped
            }
          },
          loaf: le
        }
      }
      joined() {
        const ee = this.clock.now();
        this.record.joined.push(se(ee)), this.setUntil(ee + AQ), this.heartbeat.start(ee + AQ)
      }
      view() {
        const ee = this.clock.now();
        this.record.view = se(ee), this.framesSinceView = 0, null !== this.until && (this.setUntil(ee + 25e3), this.heartbeat.stopAt(ee + 25e3))
      }
      frame(ee, Qe) {
        const je = this.gl.takeFrame(),
          Me = this.gl.main,
          ae = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Re = ee.headerWord(le.E.FrameIndex);
        for (const le of ae) le[mQ] = Re;
        if (null === this.until) return void this.gl.resetPass();
        const ne = ee.headerWord(le.E.Pacing) & le.Z.AheadMask,
          Ye = [Re, se(Qe), null, null, null, je.draws, je.binds, je.newPipes, je.upCalls];
        Ye.push(je.upBytes, je.allocBytes, je.readbacks, this.gl.linksPending, ne);
        if ((je.draws + je.clears + je.upCalls + je.binds > 0 || this.uploadOwed) && null !== Me && !Me.isContextLost()) {
          const ee = se(this.clock.now());
          this.fences.put(Me, Ye, PQ) && (Ye[NQ] = ee, this.lastFenced = Ye, je.flushes > 0 && this.options.flush(Me))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Ye)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ee) {
        this.until = ee, this.record.until = se(ee)
      }
      watched() {
        if (null === this.watchedNow) {
          const ee = null !== this.framesSinceView && this.framesSinceView < 300,
            Qe = this.lastFenced,
            je = null === Qe || void 0 === Qe ? void 0 : Qe[NQ],
            le = null !== Qe && null === Qe[PQ] && "number" === typeof je && this.clock.now() - je >= 100;
          this.watchedNow = ee || le
        }
        return this.watchedNow
      }
    }
    let vQ = null;

    function SQ() {
      if (null !== vQ) return vQ;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, ae.f)().stallLabels = "1";
      const ee = WebGL2RenderingContext.prototype,
        Qe = (je = ee.fenceSync, ee => Reflect.apply(je, ee, [De, 0]));
      var je;
      const le = {
          flush: QQ(ee.flush),
          segFences: "0" !== (0, Me.r)("stallSegs")
        },
        Re = new ue;
      Re.install(ee);
      const ne = {
        now: () => performance.now(),
        setTimeout: (ee, Qe) => window.setTimeout(ee, Qe),
        clearTimeout: ee => {
          window.clearTimeout(ee)
        }
      };
      return vQ = new cQ(Re, Qe, ne, iQ(), le), window.bloxdStall = vQ.record, vQ
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);