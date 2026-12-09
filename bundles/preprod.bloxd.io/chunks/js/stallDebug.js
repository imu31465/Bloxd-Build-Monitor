export const id = 73;
export const ids = [73];
export const modules = {
  6961: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => Rt,
      E: () => Ot,
      G: () => Kt,
      J: () => bt,
      K: () => rt,
      N: () => It,
      R: () => Qt,
      V: () => Dt,
      Y: () => qt,
      _: () => At,
      bb: () => it,
      e: () => Gt,
      eb: () => ot,
      i: () => et,
      m: () => kt,
      p: () => Lt,
      r: () => ft,
      s: () => Ut,
      u: () => mt,
      x: () => Tt
    });
    const Lt = {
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
      Rt = "_vs2fs_location0";

    function At(tt) {
      return tt.replace(`\nvec3 ${Rt} = vec3(0);\n`, `\nout vec3 ${Rt};\n`)
    }
    const bt = 0,
      Ut = 4,
      Gt = 6,
      et = [0, 1, 2, 0, 2, 3],
      kt = 2048,
      mt = 4,
      Tt = 256,
      Ot = 64,
      rt = 268435456,
      ft = 65536,
      Kt = /^#version [^\n]*\/\/ program (\S+)$/m;

    function it(tt) {
      return null === tt.name ? `#${tt.id}` : `#${tt.id} ${tt.name}`
    }
    const qt = [],
      ot = new WeakMap,
      It = new WeakMap,
      Qt = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Yt = 1;
    const Bt = new WeakMap;

    function Dt(tt) {
      if (null === tt) return 0;
      let pt = Bt.get(tt);
      return void 0 === pt && (pt = Yt++, Bt.set(tt, pt)), pt
    }
  },
  6967: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      f: () => At,
      g: () => bt,
      i: () => Ut
    });
    var Lt = ht(6975);
    const Rt = 20,
      At = 24,
      bt = Reflect.apply;

    function Ut(tt, pt, ht) {
      if (!tt) return;
      const Rt = tt[pt];
      if ("function" === typeof Rt) {
        const At = ht(Rt);
        tt[pt] = At, (0, Lt.v)(At, Rt)
      }
    }
  },
  58749: (tt, pt, ht) => {
    ht.d(pt, {
      startStallDebug: () => Bp
    });
    var Lt = ht(7145),
      Rt = ht(2792),
      At = ht(6417),
      bt = ht(6961),
      Ut = ht(6967);
    const Gt = 5121,
      et = 5120,
      kt = 5125,
      mt = 5124,
      Tt = 5126,
      Ot = 32819,
      rt = 32820,
      ft = 33635,
      Kt = 33640,
      it = 35899,
      qt = 35902,
      ot = 34042,
      It = 36269,
      Qt = 33319,
      Yt = 33320,
      Bt = 6410,
      Dt = 6407,
      Mt = 36248,
      Ct = 6408,
      jt = 36249,
      lt = new Map([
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

    function Xt(tt, pt) {
      switch (pt) {
        case Ot:
        case rt:
        case ft:
          return 2;
        case Kt:
        case it:
        case qt:
        case ot:
          return 4;
        case It:
          return 8
      }
      return (pt === Gt || pt === et ? 1 : pt === Tt || pt === kt || pt === mt ? 4 : 2) * function(tt) {
        switch (tt) {
          case Qt:
          case Yt:
          case Bt:
            return 2;
          case Dt:
          case Mt:
            return 3;
          case Ct:
          case jt:
            return 4;
          default:
            return 1
        }
      }(tt)
    }

    function st(tt) {
      var pt;
      return null !== (pt = lt.get(tt)) && void 0 !== pt ? pt : 4
    }

    function dt(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        At = 0;
      for (let bt = 0; bt < Math.max(1, pt); bt++) At += Math.max(1, ht >> bt) * Math.max(1, Lt >> bt) * Rt;
      return At * st(tt)
    }

    function Wt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (tt instanceof ArrayBuffer) return tt.byteLength;
      if (!ArrayBuffer.isView(tt)) return 0;
      const Lt = "BYTES_PER_ELEMENT" in tt ? tt.BYTES_PER_ELEMENT : 1,
        Rt = tt.byteLength / Lt,
        At = ht > 0 ? ht : Rt - pt;
      return Math.max(0, At) * Lt
    }

    function ut(tt) {
      return "number" === typeof tt ? tt : 0
    }

    function Pt(tt, pt, ht, Lt, Rt) {
      var At, bt, Ut;
      const Gt = function(tt) {
          var pt, ht, Lt, Rt, At, bt, Ut, Gt;
          if ("object" !== typeof tt || null === tt || ArrayBuffer.isView(tt)) return null;
          const et = null !== (pt = null === (ht = tt.constructor) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : "image",
            kt = tt,
            mt = null !== (Lt = null !== (Rt = null !== (At = kt.naturalWidth) && void 0 !== At ? At : kt.videoWidth) && void 0 !== Rt ? Rt : kt.displayWidth) && void 0 !== Lt ? Lt : kt.width,
            Tt = null !== (bt = null !== (Ut = null !== (Gt = kt.naturalHeight) && void 0 !== Gt ? Gt : kt.videoHeight) && void 0 !== Ut ? Ut : kt.displayHeight) && void 0 !== bt ? bt : kt.height;
          return "number" !== typeof mt || "number" !== typeof Tt ? null : {
            kind: et,
            width: mt,
            height: Tt
          }
        }(tt),
        et = "number" === typeof Lt ? Lt : null !== (At = null === Gt || void 0 === Gt ? void 0 : Gt.width) && void 0 !== At ? At : 0,
        kt = "number" === typeof Rt ? Rt : null !== (bt = null === Gt || void 0 === Gt ? void 0 : Gt.height) && void 0 !== bt ? bt : 0;
      return {
        bytes: et * kt * Xt(ut(pt), ut(ht)),
        alloc: 0,
        w: et,
        h: kt,
        kind: null !== (Ut = null === Gt || void 0 === Gt ? void 0 : Gt.kind) && void 0 !== Ut ? Ut : "image"
      }
    }

    function gt(tt, pt, ht, Lt, Rt, At) {
      const bt = ut(pt),
        Ut = ut(ht),
        Gt = bt * Ut * Math.max(1, ut(Lt)) * Xt(ut(Rt), ut(At));
      return null === tt || void 0 === tt ? {
        bytes: 0,
        alloc: Gt,
        w: bt,
        h: Ut,
        kind: ""
      } : "number" === typeof tt ? {
        bytes: Gt,
        alloc: 0,
        w: bt,
        h: Ut,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(tt) ? {
        bytes: Gt,
        alloc: 0,
        w: bt,
        h: Ut,
        kind: ""
      } : Pt(tt, Rt, At, bt, Ut)
    }

    function Ft(tt, pt, ht) {
      return {
        bytes: "number" === typeof tt ? tt : Wt(tt),
        alloc: 0,
        w: ut(pt),
        h: ut(ht),
        kind: "compressed"
      }
    }

    function nt(tt, pt, ht, Lt) {
      return {
        bytes: Wt(tt, ut(ht), ut(Lt)),
        alloc: pt,
        w: null,
        h: null,
        kind: ""
      }
    }
    class vt {
      constructor(tt, pt) {
        this.cols = tt, this.max = pt, this.rows = [], this.dropped = 0
      }
      push(tt) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(tt), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function Zt(tt, pt) {
      return tt.indexOf(pt)
    }

    function yt(tt) {
      return Math.round(10 * tt) / 10
    }
    const Nt = 5e3,
      wt = ["at", "tag", "fm", "w", "h", "bytes", "callMs"],
      xt = ["at", "key", "pipe"],
      Ht = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Vt = Zt(Ht, "read"),
      ct = Zt(Ht, "statusMs"),
      zt = Zt(Ht, "drawnBefore"),
      Et = Zt(Ht, "firstDrawAt");
    class St {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = tt, this.frame = {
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
        }, this.ups = new vt(wt, Nt), this.pipes = new vt(xt, Nt), this.links = new vt(Ht, Nt), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(tt) {
        return null === this.main || tt === this.main
      }
      takeFrame() {
        const tt = this.frame;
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
        }, tt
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
      install(tt) {
        const pt = (pt, ht) => {
          Jt(tt, pt, ((tt, pt, Lt) => (this.counted(tt) && ht(tt, pt), (0, Ut.g)(Lt, tt, pt))))
        };
        Jt(tt, "fenceSync", ((tt, pt, ht) => (this.main = tt, (0, Ut.g)(ht, tt, pt))));
        for (const ht of ["createTexture", "createBuffer"]) Jt(tt, ht, ((tt, pt, ht) => {
          var Lt;
          const Rt = (0, Ut.g)(ht, tt, pt),
            At = null === (Lt = window.bloxdRenderDebug) || void 0 === Lt ? void 0 : Lt.stallLabel;
          return null !== Rt && "object" === typeof Rt && At && (this.labels.set(Rt, At), this.labelled++), Rt
        }));
        pt("activeTexture", ((tt, pt) => {
          let [ht] = pt;
          this.unit = ht - bt.p.TEXTURE0
        })), pt("bindTexture", ((tt, pt) => {
          let [ht, Lt] = pt;
          this.frame.binds++, this.textures.set(65536 * this.unit + ht, Lt)
        }));
        for (const ht of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) pt(ht, ((tt, pt) => {
          this.frame.binds++;
          const Lt = "bindBuffer" === ht ? pt[1] : pt[2];
          pt[0] === bt.p.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Lt : this.elements.set(this.vao, Lt) : this.buffers.set(pt[0], Lt)
        }));
        pt("bindVertexArray", ((tt, pt) => {
          let [ht] = pt;
          this.frame.binds++, this.vao = null !== ht && void 0 !== ht ? ht : null
        })), pt("bindSampler", (() => {
          this.frame.binds++
        })), pt("useProgram", ((tt, pt) => {
          let [ht] = pt;
          this.frame.binds++, this.program = null !== ht && void 0 !== ht ? ht : null
        })), pt("bindFramebuffer", ((tt, pt) => {
          let [ht, Lt] = pt;
          if (this.frame.binds++, ht !== bt.p.FRAMEBUFFER && ht !== bt.p.DRAW_FRAMEBUFFER) return;
          const Rt = null !== Lt && void 0 !== Lt ? Lt : null;
          var At;
          Rt !== this.drawTarget && (null === (At = this.onTargetSwitch) || void 0 === At || At.call(this, tt));
          this.drawTarget = Rt
        }));
        for (const ht of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) pt(ht, (() => {
          this.draw()
        }));
        for (const ht of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) pt(ht, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        pt("flush", (() => {
          this.frame.flushes++
        }));
        for (const ht of ["readPixels", "getBufferSubData"]) pt(ht, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(pt), this.installUploads(tt), this.installLinks(tt, pt), Jt(tt, "getExtension", ((tt, pt, ht) => {
          const Lt = (0, Ut.g)(ht, tt, pt);
          return "WEBGL_multi_draw" === pt[0] && null !== Lt && "object" === typeof Lt && this.wrapMultiDraw(tt, Lt), Lt
        }))
      }
      draw() {
        var tt, pt;
        this.frame.draws++, this.pass.draws++;
        const ht = this.program;
        if (null === ht || this.drawn.has(ht)) return;
        this.drawn.add(ht), this.frame.newPipes++, this.pass.newPipes++;
        const Lt = yt(this.now()),
          Rt = this.programs.get(ht);
        null !== Rt && void 0 !== Rt && Rt.link && null === Rt.link[Et] && (Rt.link[Et] = Lt), this.pipes.push([Lt, null !== (tt = null === Rt || void 0 === Rt ? void 0 : Rt.name) && void 0 !== tt ? tt : "?", null !== (pt = null === Rt || void 0 === Rt ? void 0 : Rt.id) && void 0 !== pt ? pt : 0])
      }
      wrapMultiDraw(tt, pt) {
        var ht = this;
        const Lt = pt;
        if (!Lt.bloxdStall) {
          Lt.bloxdStall = !0;
          for (const Rt of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const At = Lt[Rt];
            "function" === typeof At && (Lt[Rt] = function() {
              ht.counted(tt) && ht.draw();
              for (var Lt = arguments.length, Rt = new Array(Lt), bt = 0; bt < Lt; bt++) Rt[bt] = arguments[bt];
              return (0, Ut.g)(At, pt, Rt)
            })
          }
        }
      }
      installAllocations(tt) {
        tt("texStorage2D", ((tt, pt) => {
          const [, ht, Lt, Rt, At] = pt;
          this.frame.allocBytes += dt(Lt, ht, Rt, At)
        })), tt("texStorage3D", ((tt, pt) => {
          const [, ht, Lt, Rt, At, bt] = pt;
          this.frame.allocBytes += dt(Lt, ht, Rt, At, bt)
        })), tt("renderbufferStorage", ((tt, pt) => {
          const [, ht, Lt, Rt] = pt;
          this.frame.allocBytes += Lt * Rt * st(ht)
        })), tt("renderbufferStorageMultisample", ((tt, pt) => {
          const [, ht, Lt, Rt, At] = pt;
          this.frame.allocBytes += Math.max(1, ht) * Rt * At * st(Lt)
        }))
      }
      installUploads(tt) {
        const pt = (pt, ht) => {
          Jt(tt, pt, ((tt, Lt, Rt) => {
            if (!this.counted(tt)) return (0, Ut.g)(Rt, tt, Lt);
            const At = this.now(),
              bt = (0, Ut.g)(Rt, tt, Lt);
            return this.uploaded(pt, Lt, ht(Lt), At, this.now() - At), bt
          }))
        };
        pt("texImage2D", (tt => 6 === tt.length ? Pt(tt[5], tt[3], tt[4]) : gt(tt[8], tt[3], tt[4], 1, tt[6], tt[7]))), pt("texSubImage2D", (tt => 7 === tt.length ? Pt(tt[6], tt[4], tt[5]) : gt(tt[8], tt[4], tt[5], 1, tt[6], tt[7]))), pt("texImage3D", (tt => gt(tt[9], tt[3], tt[4], tt[5], tt[7], tt[8]))), pt("texSubImage3D", (tt => gt(tt[10], tt[5], tt[6], tt[7], tt[8], tt[9]))), pt("compressedTexImage2D", (tt => Ft(tt[6], tt[3], tt[4]))), pt("compressedTexSubImage2D", (tt => Ft(tt[7], tt[4], tt[5]))), pt("bufferData", (tt => "number" === typeof tt[1] ? nt(0, tt[1]) : nt(tt[1], 0, tt[3], tt[4]))), pt("bufferSubData", (tt => nt(tt[2], 0, tt[3], tt[4])))
      }
      uploaded(tt, pt, ht, Lt, Rt) {
        if (this.frame.allocBytes += ht.alloc, 0 !== ht.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += ht.bytes, this.pass.upBytes += ht.bytes, ht.bytes >= 65536 || Rt >= 10) {
            const At = this.tagOf(tt, pt[0]);
            this.ups.push([yt(Lt), At, ht.kind ? `${tt}:${ht.kind}` : tt, ht.w, ht.h, ht.bytes, yt(Rt)])
          }
          var At;
          if (ht.bytes >= 1048576) null === (At = this.onBigUpload) || void 0 === At || At.call(this)
        }
      }
      tagOf(tt, pt) {
        let ht;
        if (tt.startsWith("buffer")) ht = pt !== bt.p.ELEMENT_ARRAY_BUFFER ? this.buffers.get(pt) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const tt = pt > bt.p.TEXTURE_CUBE_MAP && pt <= bt.p.TEXTURE_CUBE_MAP + 7 ? bt.p.TEXTURE_CUBE_MAP : pt;
          ht = this.textures.get(65536 * this.unit + tt)
        }
        return ht && this.labels.get(ht) || "?"
      }
      installLinks(tt, pt) {
        pt("shaderSource", ((tt, pt) => {
          let [ht, Lt] = pt;
          "string" === typeof Lt && this.sources.set(ht, Lt)
        })), pt("attachShader", ((tt, pt) => {
          var ht;
          let [Lt, Rt] = pt;
          const At = null !== (ht = this.attached.get(Lt)) && void 0 !== ht ? ht : [];
          At.push(Rt), this.attached.set(Lt, At)
        })), pt("linkProgram", ((tt, pt) => {
          var ht;
          let [Lt] = pt;
          const Rt = null !== (ht = this.programs.get(Lt)) && void 0 !== ht ? ht : {
            id: this.nextProgram++,
            name: this.nameOf(Lt),
            link: null
          };
          this.programs.set(Lt, Rt), Rt.link && null === Rt.link[Vt] && this.linksPending--, Rt.link = [Rt.id, Rt.name, yt(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Rt.link)
        })), Jt(tt, "getProgramParameter", ((tt, pt, ht) => {
          var Lt;
          const Rt = pt[1] === bt.p.LINK_STATUS && this.counted(tt) ? this.programs.get(pt[0]) : void 0;
          if (null !== (null === Rt || void 0 === Rt || null === (Lt = Rt.link) || void 0 === Lt ? void 0 : Lt[Vt])) return (0, Ut.g)(ht, tt, pt);
          const At = this.now(),
            Gt = (0, Ut.g)(ht, tt, pt),
            et = this.now(),
            kt = Rt.link;
          return kt[Vt] = yt(et), kt[ct] = yt(et - At), kt[zt] = null === kt[Et] ? 0 : 1, this.linksPending--, Gt
        }))
      }
      nameOf(tt) {
        for (const Rt of null !== (pt = this.attached.get(tt)) && void 0 !== pt ? pt : []) {
          var pt, ht, Lt;
          const tt = null === (ht = bt.G.exec(null !== (Lt = this.sources.get(Rt)) && void 0 !== Lt ? Lt : "")) || void 0 === ht ? void 0 : ht[1];
          if (tt) return tt
        }
        return "?"
      }
    }

    function Jt(tt, pt, ht) {
      (0, Ut.i)(tt, pt, (tt => function() {
        for (var pt = arguments.length, Lt = new Array(pt), Rt = 0; Rt < pt; Rt++) Lt[Rt] = arguments[Rt];
        return ht(this, Lt, tt)
      }))
    }
    const tp = 37143;
    class pp {
      constructor(tt) {
        this.fenceSync = tt, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(tt, pt, ht) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const Lt = this.fenceSync(tt);
        return null === Lt ? (this.skipped++, !1) : (this.pending.push({
          gl: tt,
          sync: Lt,
          row: pt,
          doneCol: ht
        }), !0)
      }
      poll(tt, pt) {
        if (0 === this.pending.length) return;
        this.polls++;
        const ht = null === pt || tt - pt > 8;
        let Lt = 0;
        for (const Rt of this.pending) {
          if (Rt.gl.isContextLost()) {
            Lt++;
            continue
          }
          const pt = Rt.gl.getSyncParameter(Rt.sync, 37140);
          if (37144 === pt) break;
          37145 === pt ? (Rt.row[Rt.doneCol] = yt(tt), Rt.row[Rt.doneCol + 1] = ht ? 1 : 0, ht && this.lateDone++, Rt.gl.deleteSync(Rt.sync), Lt++) : (Rt.row[Rt.doneCol + 1] = -1, Lt++)
        }
        this.pending.splice(0, Lt)
      }
      dropAll() {
        for (const tt of this.pending) tt.gl.isContextLost() || tt.gl.deleteSync(tt.sync);
        this.pending.length = 0
      }
    }

    function hp(tt) {
      return pt => {
        Reflect.apply(tt, pt, [])
      }
    }
    const Lp = ["due", "ran", "n"];
    class Rp {
      constructor(tt, pt) {
        this.clock = tt, this.ZY = pt, this.rows = new vt(Lp, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Pm = () => {
          const tt = this.clock.now();
          this.keep(this.due, tt);
          const pt = this.lastRan;
          this.lastRan = tt, this.ZY(tt, pt), tt >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(tt) {
        this.stopAtMs = tt, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(tt) {
        this.stopAtMs = tt
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Pm, 4)
      }
      keep(tt, pt) {
        const ht = pt - tt <= 2;
        if (ht && null !== this.run) return this.run[1] = yt(pt), void this.run[2]++;
        const Lt = [yt(tt), yt(pt), 1];
        this.run = this.rows.push(Lt) && ht ? Lt : null
      }
    }
    var Ap = ht(1589);
    const bp = 40,
      Up = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Gp = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class ep extends vt {
      constructor() {
        super(Up, 6e3), this.scriptCols = Gp, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function kp(tt) {
      const pt = String(null !== tt && void 0 !== tt ? tt : ""),
        ht = pt.search(/[?#]/);
      return (ht < 0 ? pt : pt.slice(0, ht)).slice(0, 300)
    }

    function mp(tt) {
      const pt = String(null !== tt && void 0 !== tt ? tt : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(pt) ? kp(pt) : pt).slice(0, 200)
    }

    function Tp(tt) {
      return "number" === typeof tt ? yt(tt) : null
    }

    function Op() {
      const tt = new ep;
      return tt.supported = null !== (0, Ap.b)("long-animation-frame", (pt => {
        tt.push(function(tt) {
          const pt = Array.from(tt.scripts);
          return [Tp(tt.startTime), Tp(tt.duration), Tp(tt.blockingDuration), Tp(tt.renderStart), Tp(tt.styleAndLayoutStart), Math.max(0, pt.length - bp), pt.slice(0, bp).map((tt => {
            var pt, ht, Lt, Rt;
            return [String(null !== (pt = tt.name) && void 0 !== pt ? pt : "").slice(0, 80), mp(tt.invoker), String(null !== (ht = tt.invokerType) && void 0 !== ht ? ht : ""), kp(tt.sourceURL), String(null !== (Lt = tt.sourceFunctionName) && void 0 !== Lt ? Lt : "").slice(0, 120), null !== (Rt = tt.sourceCharPosition) && void 0 !== Rt ? Rt : null, Tp(tt.startTime), Tp(tt.executionStart), Tp(tt.duration), Tp(tt.forcedStyleAndLayoutDuration), Tp(tt.pauseDuration)]
          }))]
        }(pt))
      })), tt
    }
    const rp = 12e4,
      fp = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Kp = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      ip = Zt(fp, "sub"),
      qp = Zt(fp, "done"),
      op = Zt(Kp, "f"),
      Ip = Zt(Kp, "done");
    class Qp {
      constructor(tt, pt, ht, Lt, Rt) {
        this.gl = tt, this.clock = ht, this.options = Rt, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Pm = (tt, pt) => {
          this.fences.poll(tt, pt), null !== this.until && tt >= this.until && this.endCapture()
        }, this.targetSwitch = tt => {
          if (null === this.until || tt !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const pt = this.gl.pass;
          if (pt.draws + pt.clears + pt.upBytes === 0 || tt.isContextLost()) return;
          const ht = [null, this.segsThisFrame.length, yt(this.clock.now()), null, null, pt.draws, pt.newPipes, pt.upBytes];
          this.fences.put(tt, ht, Ip) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(ht), this.record.segs.push(ht))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new pp(pt), this.heartbeat = new Rp(ht, this.Pm), tt.onTargetSwitch = this.targetSwitch, tt.onBigUpload = this.bigUpload;
        const At = this.fences;
        this.record = {
          version: 1,
          segFences: Rt.segFences,
          get labelled() {
            return tt.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new vt(fp, 12e3),
          segs: new vt(Kp, 4e4),
          ups: tt.ups,
          pipes: tt.pipes,
          links: tt.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return At.polls
            },
            get lateN() {
              return At.lateDone
            },
            get skipped() {
              return At.skipped
            }
          },
          loaf: Lt
        }
      }
      joined() {
        const tt = this.clock.now();
        this.record.joined.push(yt(tt)), this.setUntil(tt + rp), this.heartbeat.start(tt + rp)
      }
      view() {
        const tt = this.clock.now();
        this.record.view = yt(tt), this.framesSinceView = 0, null !== this.until && (this.setUntil(tt + 25e3), this.heartbeat.stopAt(tt + 25e3))
      }
      frame(tt, pt) {
        const ht = this.gl.takeFrame(),
          Rt = this.gl.main,
          At = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const bt = tt.headerWord(Lt.K.FrameIndex);
        for (const Lt of At) Lt[op] = bt;
        if (null === this.until) return void this.gl.resetPass();
        const Ut = tt.headerWord(Lt.K.Pacing) & Lt.gb.AheadMask,
          Gt = [bt, yt(pt), null, null, null, ht.draws, ht.binds, ht.newPipes, ht.upCalls];
        Gt.push(ht.upBytes, ht.allocBytes, ht.readbacks, this.gl.linksPending, Ut);
        if ((ht.draws + ht.clears + ht.upCalls + ht.binds > 0 || this.uploadOwed) && null !== Rt && !Rt.isContextLost()) {
          const tt = yt(this.clock.now());
          this.fences.put(Rt, Gt, qp) && (Gt[ip] = tt, this.lastFenced = Gt, ht.flushes > 0 && this.options.flush(Rt))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Gt)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(tt) {
        this.until = tt, this.record.until = yt(tt)
      }
      watched() {
        if (null === this.watchedNow) {
          const tt = null !== this.framesSinceView && this.framesSinceView < 300,
            pt = this.lastFenced,
            ht = null === pt || void 0 === pt ? void 0 : pt[ip],
            Lt = null !== pt && null === pt[qp] && "number" === typeof ht && this.clock.now() - ht >= 100;
          this.watchedNow = tt || Lt
        }
        return this.watchedNow
      }
    }
    let Yp = null;

    function Bp() {
      if (null !== Yp) return Yp;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, At.f)().stallLabels = "1";
      const tt = WebGL2RenderingContext.prototype,
        pt = (ht = tt.fenceSync, tt => Reflect.apply(ht, tt, [tp, 0]));
      var ht;
      const Lt = {
          flush: hp(tt.flush),
          segFences: "0" !== (0, Rt.k)("stallSegs")
        },
        bt = new St;
      bt.install(tt);
      const Ut = {
        now: () => performance.now(),
        setTimeout: (tt, pt) => window.setTimeout(tt, pt),
        clearTimeout: tt => {
          window.clearTimeout(tt)
        }
      };
      return Yp = new Qp(bt, pt, Ut, Op(), Lt), window.bloxdStall = Yp.record, Yp
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);