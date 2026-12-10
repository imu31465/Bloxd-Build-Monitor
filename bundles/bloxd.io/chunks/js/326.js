export const id = 326;
export const ids = [326];
export const modules = {
  44657: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => ks,
      f: () => os,
      h: () => bs
    });
    var us = Gs(44430),
      ns = Gs(42727),
      cs = Gs(44572),
      Es = Gs(44483);
    class Ks {
      get IH() {
        return this._isDisposed
      }
      constructor(ss, ws, Gs) {
        let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ks = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          os = arguments.length > 7 ? arguments[7] : void 0,
          Zs = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Es.c)(), ss && ss.RY ? this._engine = ss.RY().NP() : this._engine = ss, this._updatable = Gs, this._instanced = Ks, this._divisor = os || 1, this._label = Zs, ws instanceof us.d ? (this._data = null, this._buffer = ws) : (this._data = ws, this._buffer = null), this.byteStride = bs ? ns : ns * Float32Array.BYTES_PER_ELEMENT, cs || this.create()
      }
      createVertexBuffer(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Es = arguments.length > 6 ? arguments[6] : void 0;
        const Ks = cs ? ws : ws * Float32Array.BYTES_PER_ELEMENT,
          os = us ? cs ? us : us * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new bs(this._engine, this, ss, this._updatable, !0, os, void 0 === ns ? this._instanced : ns, Ks, Gs, void 0, void 0, !0, this._divisor || Es)
      }
      isUpdatable() {
        return this._updatable
      }
      getData() {
        return this._data
      }
      getBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / Float32Array.BYTES_PER_ELEMENT
      }
      create() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !ss && this._buffer || (ss = ss || this._data, ss && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ss), this._data = ss) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(ss, this._label), this._data = ss) : this._buffer = this._engine.createVertexBuffer(ss, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
          ns.c.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(ss) {
        this.create(ss)
      }
      updateDirectly(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ss, us ? ws : ws * Float32Array.BYTES_PER_ELEMENT, Gs ? Gs * this.byteStride : void 0), this._data = 0 === ws && void 0 === Gs ? ss : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class bs {
      get IH() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(ss) {
        const ws = 0 != ss;
        this._instanceDivisor = ss, ws !== this._instanced && (this._instanced = ws, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const ss = this.getData();
        return ss ? Array.isArray(ss) ? ss.length / (this.byteStride / 4) - this.byteOffset / 4 : (ss.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(ss, ws, Gs, us, ns, Es, Us, Ps, xs, qs) {
        let ks, Qs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Ms = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          ls = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          Cs = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = ss, "object" === typeof us && null !== us ? (ks = us.updatable ?? !1, ns = us.postponeInternalCreation, Es = us.stride, Us = us.instanced, Ps = us.offset, xs = us.size, qs = us.type, Qs = us.normalized ?? !1, Ms = us.useBytes ?? !1, ls = us.divisor ?? 1, Cs = us.takeBufferOwnership ?? !1, this._label = us.label) : ks = !!us, ws instanceof Ks ? (this._buffer = ws, this._ownsBuffer = Cs) : (this._buffer = new Ks(ss, ws, ks, Es, ns, Us, Ms, ls, this._label), this._ownsBuffer = !0), this.uniqueId = bs._Counter++, this._kind = Gs, void 0 === qs) {
          const ss = this.getData();
          this.type = ss ? Zs(ss) : bs.FLOAT
        } else this.type = qs;
        const ms = (0, cs.m)(this.type);
        Ms ? (this._size = xs || (Es ? Es / ms : os(Gs)), this.byteStride = Es || this._buffer.byteStride || this._size * ms, this.byteOffset = Ps || 0) : (this._size = xs || Es || os(Gs), this.byteStride = Es ? Es * ms : this._buffer.byteStride || this._size * ms, this.byteOffset = (Ps || 0) * ms), this.normalized = Qs, this._instanced = void 0 !== Us && Us, this._instanceDivisor = Us ? ls : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(ss) {
        switch (ss) {
          case bs.BYTE:
            return 0;
          case bs.UNSIGNED_BYTE:
            return 1;
          case bs.SHORT:
            return 2;
          case bs.UNSIGNED_SHORT:
            return 3;
          case bs.INT:
            return 4;
          case bs.UNSIGNED_INT:
            return 5;
          case bs.FLOAT:
            return 6;
          case bs.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${ss}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (bs._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
      }
      _rebuild() {
        this._buffer?._rebuild()
      }
      getKind() {
        return this._kind
      }
      isUpdatable() {
        return this._buffer.isUpdatable()
      }
      getData() {
        return this._buffer.getData()
      }
      getFloatData(ss, ws) {
        const Gs = this.getData();
        return Gs ? (0, cs.j)(Gs, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ss, ws) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, cs.m)(this.type)
      }
      jEs() {
        return this.byteOffset / (0, cs.m)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, cs.m)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(ss) {
        this._buffer.create(ss), this._alignBuffer()
      }
      update(ss) {
        this._buffer.update(ss), this._alignBuffer()
      }
      updateDirectly(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(ss, ws, void 0, Gs), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(ss, ws) {
        (0, cs.h)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ss, this.normalized, ((ss, Gs) => {
          for (let us = 0; us < this._size; us++) ws(ss[us], Gs + us)
        }))
      }
      _alignBuffer() {}
    }

    function os(ss) {
      switch (ss) {
        case bs.UVKind:
        case bs.UV2Kind:
        case bs.UV3Kind:
        case bs.UV4Kind:
        case bs.UV5Kind:
        case bs.UV6Kind:
          return 2;
        case bs.NormalKind:
        case bs.PositionKind:
          return 3;
        case bs.ColorKind:
        case bs.ColorInstanceKind:
        case bs.MatricesIndicesKind:
        case bs.MatricesIndicesExtraKind:
        case bs.MatricesWeightsKind:
        case bs.MatricesWeightsExtraKind:
        case bs.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + ss + "'")
      }
    }

    function Zs(ss) {
      return ss instanceof Int8Array ? bs.BYTE : ss instanceof Uint8Array ? bs.UNSIGNED_BYTE : ss instanceof Int16Array ? bs.SHORT : ss instanceof Uint16Array ? bs.UNSIGNED_SHORT : ss instanceof Int32Array ? bs.INT : ss instanceof Uint32Array ? bs.UNSIGNED_INT : bs.FLOAT
    }

    function Us(ss) {
      return (0, cs.m)(ss)
    }

    function Ps(ss, ws, Gs, us, ns, Es, Ks, bs) {
      (0, cs.h)(ss, ws, Gs, us, ns, Es, Ks, ((ss, ws) => {
        for (let Gs = 0; Gs < us; Gs++) bs(ss[Gs], ws + Gs)
      }))
    }

    function xs(ss, ws, Gs, us, ns, Es, Ks, bs) {
      return (0, cs.j)(ss, ws, Gs, us, ns, Es, Ks, bs)
    }
    bs._Counter = 0, bs.BYTE = 5120, bs.UNSIGNED_BYTE = 5121, bs.SHORT = 5122, bs.UNSIGNED_SHORT = 5123, bs.INT = 5124, bs.UNSIGNED_INT = 5125, bs.FLOAT = 5126, bs.HALF_FLOAT = 5131, bs.PositionKind = "position", bs.NormalKind = "normal", bs.TangentKind = "tangent", bs.UVKind = "uv", bs.UV2Kind = "uv2", bs.UV3Kind = "uv3", bs.UV4Kind = "uv4", bs.UV5Kind = "uv5", bs.UV6Kind = "uv6", bs.ColorKind = "color", bs.ColorInstanceKind = "instanceColor", bs.MatricesIndicesKind = "matricesIndices", bs.MatricesWeightsKind = "matricesWeights", bs.MatricesIndicesExtraKind = "matricesIndicesExtra", bs.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let qs = !1;

    function ks() {
      qs || (qs = !0, bs.DeduceStride = os, bs.GetDataType = Zs, bs.GetTypeByteLength = Us, bs.ForEach = Ps, bs.GetFloatData = xs)
    }
  },
  44430: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    class us {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = us._Counter++
      }
    }
    us._Counter = 0
  },
  44652: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(41092),
      ns = Gs(44657);
    class cs {
      constructor() {
        this.hit = !1, this.oU = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || ws && !this.pickedMesh.isVerticesDataPresent(ns.h.NormalKind)) return null;
        let Gs, cs = this.pickedMesh.lJs();
        0 === cs?.length && (cs = null);
        const Es = us.l.AP[0],
          Ks = us.l.AP[1],
          bs = us.l.AP[2];
        if (ws) {
          const ss = this.pickedMesh.getVerticesData(ns.h.NormalKind);
          let ws = cs ? us.o.FromArrayToRef(ss, 3 * cs[3 * this.faceId], Es) : Es.Hus(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
            os = cs ? us.o.FromArrayToRef(ss, 3 * cs[3 * this.faceId + 1], Ks) : Ks.Hus(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
            Zs = cs ? us.o.FromArrayToRef(ss, 3 * cs[3 * this.faceId + 2], bs) : bs.Hus(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]);
          ws = ws.scale(this.bu), os = os.scale(this.bv), Zs = Zs.scale(1 - this.bu - this.bv), Gs = new us.o(ws.x + os.x + Zs.x, ws.y + os.y + Zs.y, ws.z + os.z + Zs.z)
        } else {
          const ss = this.pickedMesh.getVerticesData(ns.h.PositionKind),
            ws = cs ? us.o.FromArrayToRef(ss, 3 * cs[3 * this.faceId], Es) : Es.Hus(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
            os = cs ? us.o.FromArrayToRef(ss, 3 * cs[3 * this.faceId + 1], Ks) : Ks.Hus(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
            Zs = cs ? us.o.FromArrayToRef(ss, 3 * cs[3 * this.faceId + 2], bs) : bs.Hus(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]),
            Us = ws.subtract(os),
            Ps = Zs.subtract(os);
          Gs = us.o.Cross(Us, Ps)
        }
        const os = (ss, ws) => {
          if (-1 !== this.thinInstanceIndex) {
            const Gs = ss._thinInstanceDataStorage.matrixData,
              ns = this.thinInstanceIndex << 4;
            if (Gs && Gs.length > ns) {
              const ss = us.l.Matrix[0];
              us.d.FromArrayToRef(Gs, ns, ss), us.o.TransformNormalToRef(ws, ss, ws)
            }
          }
          let Gs = ss.getWorldMatrix();
          ss.nonUniformScaling && (us.l.Matrix[0].iW(Gs), Gs = us.l.Matrix[0], Gs.setTranslationFromFloats(0, 0, 0), Gs.invert(), Gs.transposeToRef(us.l.Matrix[1]), Gs = us.l.Matrix[1]), us.o.TransformNormalToRef(ws, Gs, ws)
        };
        if (ss && os(this.pickedMesh, Gs), this.ray) {
          const ws = us.l.AP[0].iW(Gs);
          ss || os(this.pickedMesh, ws), us.o.Dot(ws, this.ray.direction) > 0 && Gs.negateInPlace()
        }
        return Gs.normalize(), Gs
      }
      getTextureCoordinates() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ns.h.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ss)) return null;
        const ws = this.pickedMesh.lJs();
        if (!ws) return null;
        const Gs = this.pickedMesh.getVerticesData(ss);
        if (!Gs) return null;
        let cs = us.m.FromArray(Gs, 2 * ws[3 * this.faceId]),
          Es = us.m.FromArray(Gs, 2 * ws[3 * this.faceId + 1]),
          Ks = us.m.FromArray(Gs, 2 * ws[3 * this.faceId + 2]);
        return cs = cs.scale(this.bu), Es = Es.scale(this.bv), Ks = Ks.scale(1 - this.bu - this.bv), new us.m(cs.x + Es.x + Ks.x, cs.y + Es.y + Ks.y)
      }
    }
  },
  44483: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs
    });
    var us = Gs(44363);
    let ns = !1;

    function cs() {
      ns || (ns = !0, us.ThinEngine.prototype.updateDynamicIndexBuffer = function(ss, ws) {
        let Gs;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ss), Gs = ss.is32Bits ? ws instanceof Uint32Array ? ws : new Uint32Array(ws) : ws instanceof Uint16Array ? ws : new Uint16Array(ws), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Gs, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, us.ThinEngine.prototype.updateDynamicVertexBuffer = function(ss, ws, Gs, us) {
        this.bindArrayBuffer(ss), void 0 === Gs && (Gs = 0);
        const ns = ws.byteLength || ws.length;
        void 0 === us || us >= ns && 0 === Gs ? ws instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Gs, new Float32Array(ws)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Gs, ws) : ws instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Gs, new Float32Array(ws).subarray(0, us / 4)) : (ws = ArrayBuffer.isView(ws) ? new Uint8Array(ws.buffer, ws.byteOffset, us) : new Uint8Array(ws, 0, us), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Gs, ws)), this._resetVertexBufferBinding()
      })
    }
  },
  44438: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ws = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = ws, !ss && (ss = ws.createTexture(), !ss)) throw new Error("Unable to create webGL texture");
        this.set(ss)
      }
      setUsage() {}
      set(ss) {
        this._webGLTexture = ss
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(ss) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(ss)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const ss of this._MSAARenderBuffers) this._context.deleteRenderbuffer(ss);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[ss] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  44402: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ls
    });
    var us = Gs(41119),
      ns = Gs(44368),
      cs = Gs(41116),
      Es = Gs(42727),
      Ks = Gs(41109),
      bs = Gs(44411);
    class os {
      constructor() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, ss && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(ss) {
        this._zOffset !== ss && (this._zOffset = ss, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(ss) {
        this._zOffsetUnits !== ss && (this._zOffsetUnits = ss, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(ss) {
        this._cullFace !== ss && (this._cullFace = ss, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(ss) {
        this._cull !== ss && (this._cull = ss, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(ss) {
        this._depthFunc !== ss && (this._depthFunc = ss, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(ss) {
        this._depthMask !== ss && (this._depthMask = ss, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(ss) {
        this._depthTest !== ss && (this._depthTest = ss, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(ss) {
        this._frontFace !== ss && (this._frontFace = ss, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(ss) {
        this.isDirty && (this._isCullDirty && (this.cull ? ss.enable(ss.CULL_FACE) : ss.disable(ss.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (ss.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (ss.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? ss.enable(ss.DEPTH_TEST) : ss.disable(ss.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (ss.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (ss.enable(ss.POLYGON_OFFSET_FILL), ss.polygonOffset(this.zOffset, this.zOffsetUnits)) : ss.disable(ss.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (ss.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class Zs {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(ss) {
        this._func !== ss && (this._func = ss, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(ss) {
        this._backFunc !== ss && (this._backFunc = ss, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(ss) {
        this._funcRef !== ss && (this._funcRef = ss, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(ss) {
        this._funcMask !== ss && (this._funcMask = ss, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(ss) {
        this._opStencilFail !== ss && (this._opStencilFail = ss, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(ss) {
        this._opDepthFail !== ss && (this._opDepthFail = ss, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(ss) {
        this._opStencilDepthPass !== ss && (this._opStencilDepthPass = ss, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(ss) {
        this._backOpStencilFail !== ss && (this._backOpStencilFail = ss, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(ss) {
        this._backOpDepthFail !== ss && (this._backOpDepthFail = ss, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(ss) {
        this._backOpStencilDepthPass !== ss && (this._backOpStencilDepthPass = ss, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(ss) {
        this._mask !== ss && (this._mask = ss, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(ss) {
        this._enabled !== ss && (this._enabled = ss, this._isStencilTestDirty = !0)
      }
      constructor() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, ss && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(ss) {
        if (!ss) return;
        const ws = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = ws ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = ws ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = ws ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = ws ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = ws ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = ws ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = ws ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = ws ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = ws ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = ws ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = ws ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = ws ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? ss.enable(ss.STENCIL_TEST) : ss.disable(ss.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (ss.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (ss.stencilFuncSeparate(ss.FRONT, this.func, this.funcRef, this.funcMask), ss.stencilFuncSeparate(ss.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (ss.stencilOpSeparate(ss.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), ss.stencilOpSeparate(ss.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class Us {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = Us.ALWAYS, this.opStencilFail = Us.KEEP, this.opDepthFail = Us.KEEP, this.opStencilDepthPass = Us.REPLACE, this.backFunc = Us.ALWAYS, this.backOpStencilFail = Us.KEEP, this.backOpDepthFail = Us.KEEP, this.backOpStencilDepthPass = Us.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(ss) {
        this.func = ss
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(ss) {
        this.backFunc = ss
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(ss) {
        this.funcRef = ss
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(ss) {
        this.funcMask = ss
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(ss) {
        this.opStencilFail = ss
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(ss) {
        this.opDepthFail = ss
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(ss) {
        this.opStencilDepthPass = ss
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(ss) {
        this.backOpStencilFail = ss
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(ss) {
        this.backOpDepthFail = ss
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(ss) {
        this.backOpStencilDepthPass = ss
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(ss) {
        this.mask = ss
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(ss) {
        this.enabled = ss
      }
    }
    Us.ALWAYS = 519, Us.KEEP = 7680, Us.REPLACE = 7681;
    var Ps = Gs(44416),
      xs = Gs(44391),
      qs = Gs(44356),
      ks = Gs(44384),
      Qs = Gs(44389);

    function Ms(ss, ws) {
      if (ws) {
        const {
          requestAnimationFrame: Gs
        } = ws;
        if ("function" === typeof Gs) return Gs(ss)
      }
      if ((0, ks.i)()) {
        const {
          requestAnimationFrame: Gs
        } = ws || window;
        if ("function" === typeof Gs) return Gs(ss)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(ss);
      return setTimeout(ss, 16)
    }
    class ls {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(ss) {
        return this._shaderProcessor
      }
      _resetAlphaMode() {
        this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
      }
      get shaderPlatformName() {
        return this._shaderPlatformName
      }
      _clearEmptyResources() {
        this._emptyTexture = null, this._emptyCubeTexture = null, this._emptyTexture3D = null, this._emptyTexture2DArray = null
      }
      get qJs() {
        return this._useReverseDepthBuffer
      }
      set qJs(ss) {
        ss !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = ss, this._depthCullingState.depthFunc = ss ? 518 : 515)
      }
      setColorWrite(ss) {
        ss !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = ss)
      }
      getColorWrite() {
        return this._colorWrite
      }
      get depthCullingState() {
        return this._depthCullingState
      }
      get alphaState() {
        return this._alphaState
      }
      get stencilState() {
        return this._stencilState
      }
      get stencilStateComposer() {
        return this._stencilStateComposer
      }
      _getGlobalDefines(ss) {
        if (ss) return this.isNDCHalfZRange ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, this.qJs ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SRGB_CONVERSIONS);
        {
          let ss = "";
          return this.isNDCHalfZRange && (ss += "#define IS_NDC_HALF_ZRANGE"), this.qJs && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
        }
      }
      _rebuildInternalTextures() {
        const ss = this._internalTexturesCache.slice();
        for (const ws of ss) ws._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const ss = this._renderTargetWrapperCache.slice();
        for (const ws of ss) ws.textures?.some((ss => 15 === ss.source)) || ws._rebuild()
      }
      _rebuildEffects() {
        for (const ss in this._compiledEffects) {
          const ws = this._compiledEffects[ss];
          ws._pipelineContext = null, ws._prepareEffect()
        }
        ns.d.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        Es.c.Warn(this.name + " context successfully restored."), this.fP.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(ss) {
        setTimeout((() => {
          this._clearEmptyResources();
          const ws = this._depthCullingState.depthTest,
            Gs = this._depthCullingState.depthFunc,
            us = this._depthCullingState.depthMask,
            ns = this._stencilState.stencilTest;
          ss(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = ws, this._depthCullingState.depthFunc = Gs, this._depthCullingState.depthMask = us, this._stencilState.stencilTest = ns, this._flagContextRestored()
        }), 0)
      }
      get IH() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(ss) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(ss) {}
      getClassName() {
        return "AbstractEngine"
      }
      get emptyTexture() {
        return this._emptyTexture || (this._emptyTexture = this.createRawTexture(new Uint8Array(4), 1, 1, 5, !1, !1, 1)), this._emptyTexture
      }
      get emptyTexture3D() {
        return this._emptyTexture3D || (this._emptyTexture3D = this.createRawTexture3D(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture3D
      }
      get emptyTexture2DArray() {
        return this._emptyTexture2DArray || (this._emptyTexture2DArray = this.createRawTexture2DArray(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture2DArray
      }
      get emptyCubeTexture() {
        if (!this._emptyCubeTexture) {
          const ss = new Uint8Array(4),
            ws = [ss, ss, ss, ss, ss, ss];
          this._emptyCubeTexture = this.createRawCubeTexture(ws, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(ss) {
        this._framebufferDimensionsObject = ss
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(ss) {
        if (!ss) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const ws = this._activeRenderLoops.indexOf(ss);
        ws >= 0 && (this._activeRenderLoops.splice(ws, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: ss
            } = this.customAnimationFrameRequester;
            ss && ss(this.customAnimationFrameRequester.dP), delete this.customAnimationFrameRequester.dP
          }
        } else if (0 !== this._frameHandler) {
          const ss = this._frameHandler;
          if (this._frameHandler = 0, (0, ks.i)()) {
            const {
              cancelAnimationFrame: ws
            } = this.getHostWindow() || window;
            if ("function" === typeof ws) return ws(ss)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(ss);
          return clearTimeout(ss)
        }
      }
      lF() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      ho() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(ss) {
        this._maxFPS = ss, void 0 !== ss && (this._minFrameTime = ss <= 0 ? Number.MAX_VALUE : 1e3 / ss)
      }
      _isOverFrameTime(ss) {
        if (!ss || void 0 === this._maxFPS) return !1;
        const ws = ss - this._lastFrameTime;
        return this._lastFrameTime = ss, this._renderAccumulator += ws, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(ss) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(ss)) {
          let ss = !0;
          (this.IH || !this.renderEvenInBackground && this._windowIsBackground) && (ss = !1), ss && (this.lF(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.ho())
        }
      }
      _renderLoop(ss) {
        this._processFrame(ss), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let ss = 0; ss < this._activeRenderLoops.length; ss++) {
          (0, this._activeRenderLoops[ss])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(ss, ws) {
        return Ms(ss, ws)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.dP = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.dP) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(ss) {
        -1 === this._activeRenderLoops.indexOf(ss) && (this._activeRenderLoops.push(ss), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(ss) {
        this._depthCullingState.depthTest = ss
      }
      setZOffset(ss) {
        this._depthCullingState.zOffset = this.qJs ? -ss : ss
      }
      getZOffset() {
        const ss = this._depthCullingState.zOffset;
        return this.qJs ? -ss : ss
      }
      setZOffsetUnits(ss) {
        this._depthCullingState.zOffsetUnits = this.qJs ? -ss : ss
      }
      getZOffsetUnits() {
        const ss = this._depthCullingState.zOffsetUnits;
        return this.qJs ? -ss : ss
      }
      getHostWindow() {
        return (0, ks.i)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(ss) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const ss of this.scenes) ss._rebuildTextures();
        for (const ss of this._virtualScenes) ss._rebuildTextures()
      }
      _releaseRenderTargetWrapper(ss) {
        const ws = this._renderTargetWrapperCache.indexOf(ss); - 1 !== ws && this._renderTargetWrapperCache.splice(ws, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(ss, ws, Gs) {
        const us = ws || this.getRenderWidth(),
          ns = Gs || this.getRenderHeight(),
          cs = ss.x || 0,
          Es = ss.y || 0;
        this._cachedViewport = ss, this._viewport(cs * us, Es * ns, us * ss.width, ns * ss.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(ss) {
        return new Path2D(ss)
      }
      get description() {
        let ss = this.name + this.version;
        return this._caps.parallelShaderCompile && (ss += " - Parallel shader compilation"), ss
      }
      _createTextureBase(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          os = arguments.length > 7 ? arguments[7] : void 0,
          Zs = arguments.length > 8 ? arguments[8] : void 0,
          Us = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Ps = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          xs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          ks = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          Qs = arguments.length > 13 ? arguments[13] : void 0,
          Ms = arguments.length > 14 ? arguments[14] : void 0,
          Cs = arguments.length > 15 ? arguments[15] : void 0;
        const ms = "data:" === (ss = ss || "").substring(0, 5),
          gs = "blob:" === ss.substring(0, 5),
          rs = ms && -1 !== ss.indexOf(";base64,"),
          Ds = Ps || new qs.d(this, 1);
        Ds !== Ps && (Ds.label = ss.substring(0, 60));
        const ys = ss;
        !this._transformTextureUrl || rs || Ps || Us || (ss = this._transformTextureUrl(ss)), ys !== ss && (Ds._originalUrl = ys);
        const Fs = ss.lastIndexOf(".");
        let zs = ks || (Fs > -1 ? ss.substring(Fs).toLowerCase() : "");
        zs.indexOf("?") > -1 && (zs = zs.split("?")[0]);
        const Os = ls.GetCompatibleTextureLoader(zs, Qs);
        us && us.addPendingData(Ds), Ds.url = ss, Ds.generateMipMaps = !ws, Ds.samplingMode = ns, Ds.invertY = Gs, Ds._useSRGBBuffer = this._getUseSRGBBuffer(!!Cs, ws), this._doNotHandleContextLost || (Ds._buffer = Us);
        let Is = null;
        Ks && !Ps && (Is = Ds.onLoadedObservable.add(Ks)), Ps || this._internalTexturesCache.push(Ds);
        const es = (Gs, Ps) => {
          us && us.removePendingData(Ds), ss === ys ? (Is && Ds.onLoadedObservable.remove(Is), cs.c.UseFallbackTexture && ss !== cs.c.FallbackTexture && this._createTextureBase(cs.c.FallbackTexture, ws, Ds.invertY, us, ns, null, bs, os, Zs, Us, Ds), Gs = (Gs || "Unknown error") + (cs.c.UseFallbackTexture ? " - Fallback texture was used" : ""), Ds.onErrorObservable.notifyObservers({
            message: Gs,
            exception: Ps
          }), bs && bs(Gs, Ps)) : (Es.c.Warn(`Failed to load ${ss}, falling back to ${ys}`), this._createTextureBase(ys, ws, Ds.invertY, us, ns, Ks, bs, os, Zs, Us, Ds, xs, ks, Qs, Ms, Cs))
        };
        if (Os) {
          const ws = async ss => {
            (await Os).loadData(ss, Ds, ((ss, ws, Gs, cs, Es, Ks) => {
              Ks ? es("TextureLoader failed to load data") : os(Ds, zs, us, {
                width: ss,
                height: ws
              }, Ds.invertY, !Gs, cs, (() => (Es(), !1)), ns)
            }), Ms)
          };
          if (Us) {
            const ss = async ss => {
              try {
                await ws(ss)
              } catch (Gs) {
                es("Failed to parse texture data", Gs)
              }
            };
            Us instanceof ArrayBuffer ? ss(new Uint8Array(Us)) : ArrayBuffer.isView(Us) ? ss(Us) : bs && bs("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(ss, (async ss => {
            try {
              await ws(new Uint8Array(ss))
            } catch (Gs) {
              es("Failed to parse texture data", Gs)
            }
          }), void 0, us ? us.offlineProvider : void 0, !0, ((ss, ws) => {
            es("Unable to load " + (ss && ss.responseURL, ws))
          }))
        } else {
          const Gs = ss => {
            gs && !this._doNotHandleContextLost && (Ds._buffer = ss), os(Ds, zs, us, ss, Ds.invertY, ws, !1, Zs, ns)
          };
          !ms || rs ? Us && ("string" === typeof Us.decoding || Us.close) ? Gs(Us) : ls._FileToolsLoadImage(ss || "", Gs, es, us ? us.offlineProvider : null, Qs, Ds.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof Us || Us instanceof ArrayBuffer || ArrayBuffer.isView(Us) || Us instanceof Blob ? ls._FileToolsLoadImage(Us, Gs, es, us ? us.offlineProvider : null, Qs, Ds.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : Us && Gs(Us)
        }
        return Ds
      }
      _rebuildBuffers() {
        for (const ss of this._uniformBuffers) ss._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, ks.f)() ? document : null
      }
      getLoadedTexturesCache() {
        return this._internalTexturesCache
      }
      clearInternalTexturesCache() {
        this._internalTexturesCache.length = 0
      }
      getCaps() {
        return this._caps
      }
      resetTextureCache() {
        for (const ss in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, ss) && (this._boundTexturesCache[ss] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(ss) {
        this._name = ss
      }
      static get NpmPackage() {
        return "babylonjs@9.28.0"
      }
      static get Version() {
        return "9.28.0"
      }
      getRenderingCanvas() {
        return this._renderingCanvas
      }
      getAudioContext() {
        return this._audioContext
      }
      getAudioDestination() {
        return this._audioDestination
      }
      setHardwareScalingLevel(ss) {
        this._hardwareScalingLevel = ss, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(ss) {
        this._doNotHandleContextLost = ss
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(ss, ws, Gs) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new os, this._stencilStateComposer = new Zs, this._stencilState = new Us, this._alphaState = new Ps.e(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new us.b, this.onCanvasFocusObservable = new us.b, this.onNewSceneAddedObservable = new us.b, this.onResizeObservable = new us.b, this.onCanvasPointerOutObservable = new us.b, this.onEffectErrorObservable = new us.b, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new us.b, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = ss => this._renderLoop(ss), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new us.b, this.onAfterShaderCompilationObservable = new us.b, this.onBeginFrameObservable = new us.b, this.onEndFrameObservable = new us.b, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new us.b, this.fP = new us.b, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.VY = new us.b, this.onReleaseEffectsObservable = new us.b, cs.c.Instances.push(this), this.startTime = bs.d.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, Ks.e.SetMatrixPrecision(!!ws.useLargeWorldRendering || !!ws.useHighPrecisionMatrix), (0, ks.h)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), ws.antialias = ss ?? ws.antialias, ws.deterministicLockstep = ws.deterministicLockstep ?? !1, ws.lockstepMaxSteps = ws.lockstepMaxSteps ?? 4, ws.timeStep = ws.timeStep ?? 1 / 60, ws.stencil = ws.stencil ?? !0, this._audioContext = ws.audioEngineOptions?.audioContext ?? null, this._audioDestination = ws.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = ws.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!ws.doNotHandleContextLost, this._isStencilEnable = !!ws.stencil, this.useExactSrgbConversions = ws.useExactSrgbConversions ?? !1, this.canvasTabIndex = ws.canvasTabIndex ?? this.canvasTabIndex;
        const ns = (0, ks.i)() && window.devicePixelRatio || 1,
          Es = ws.limitDeviceRatio || ns;
        Gs = Gs || ws.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = Gs, this._hardwareScalingLevel = Gs ? 1 / Math.min(Es, ns) : 1, this._lastDevicePixelRatio = ns, this._creationOptions = ws
      }
      resize() {
        let ss, ws, Gs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const ss = (0, ks.i)() && window.devicePixelRatio || 1,
            ws = this._lastDevicePixelRatio / ss;
          this._lastDevicePixelRatio = ss, this._hardwareScalingLevel *= ws
        }
        if ((0, ks.i)() && (0, ks.f)())
          if (this._renderingCanvas) {
            const Gs = this._renderingCanvas.getBoundingClientRect?.();
            ss = this._renderingCanvas.clientWidth || Gs?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, ws = this._renderingCanvas.clientHeight || Gs?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else ss = window.innerWidth, ws = window.innerHeight;
        else ss = this._renderingCanvas ? this._renderingCanvas.width : 100, ws = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(ss / this._hardwareScalingLevel, ws / this._hardwareScalingLevel, Gs)
      }
      setSize(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (ss |= 0, ws |= 0, !Gs && this._renderingCanvas.width === ss && this._renderingCanvas.height === ws) return !1;
        if (this._renderingCanvas.width = ss, this._renderingCanvas.height = ws, this.scenes) {
          for (let ss = 0; ss < this.scenes.length; ss++) {
            const ws = this.scenes[ss];
            for (let ss = 0; ss < ws.cameras.length; ss++) {
              ws.cameras[ss]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us) {
        throw (0, xs.n)("engine.rawTexture")
      }
      createRawCubeTexture(ss, ws, Gs, us, ns, cs, Es, Ks) {
        throw (0, xs.n)("engine.rawTexture")
      }
      createRawTexture3D(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
        throw (0, xs.n)("engine.rawTexture")
      }
      createRawTexture2DArray(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us) {
        throw (0, xs.n)("engine.rawTexture")
      }
      _sharedInit(ss) {
        this._renderingCanvas = ss
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const ss = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== ss.indexOf("Mobile") || -1 !== ss.indexOf("Mac") && (0, ks.f)() && "ontouchend" in document
        }, this._checkForMobile(), (0, ks.i)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(ss) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(ss, !1)
      }
      getFps() {
        return this._fps
      }
      getDeltaTime() {
        return this._deltaTime
      }
      isDeterministicLockStep() {
        return this._deterministicLockstep
      }
      getLockstepMaxSteps() {
        return this._lockstepMaxSteps
      }
      getTimeStep() {
        return 1e3 * this._timeStep
      }
      _createImageBitmapFromSource(ss, ws) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(ss, ws) {
        return createImageBitmap(ss, ws)
      }
      resizeImageBitmap(ss, ws, Gs) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(ss) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(ss, ws) {
        if ("undefined" === typeof document) return new OffscreenCanvas(ss, ws);
        const Gs = document.createElement("canvas");
        return Gs.width = ss, Gs.height = ws, Gs
      }
      createCanvas(ss, ws) {
        return ls._CreateCanvas(ss, ws)
      }
      static _FileToolsLoadImage(ss, ws, Gs, us, ns, cs, Es) {
        if (!Qs.c.loadImage) throw (0, xs.n)("FileTools");
        return Qs.c.loadImage(ss, ws, Gs, us, ns, cs, Es)
      }
      _loadFile(ss, ws, Gs, us, ns, cs) {
        const Es = (0, Qs.i)(ss, ws, Gs, us, ns, cs);
        return this._activeRequests.push(Es), Es.onCompleteObservable.add((() => {
          const ss = this._activeRequests.indexOf(Es); - 1 !== ss && this._activeRequests.splice(ss, 1)
        })), Es
      }
      static _FileToolsLoadFile(ss, ws, Gs, us, ns, cs) {
        if (Qs.c.loadFile) return Qs.c.loadFile(ss, ws, Gs, us, ns, cs);
        throw (0, xs.n)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), ns.d.ResetCache();
        for (const ws of this._activeRequests) ws.abort();
        this._boundRenderFunction = null, this.VY.notifyObservers(this), this.VY.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, ks.i)() && window.removeEventListener("resize", this._checkForMobile);
        const ss = cs.c.Instances.indexOf(this);
        ss >= 0 && cs.c.Instances.splice(ss, 1), cs.c.Instances.length || (cs.c.OnEnginesDisposedObservable.notifyObservers(this), cs.c.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(ss) {
        throw (0, xs.n)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(ss, ws) {
        for (let Gs = 0; Gs < cs.c.Instances.length; Gs++) {
          const us = cs.c.Instances[Gs];
          for (let Gs = 0; Gs < us.scenes.length; Gs++) us.scenes[Gs].markAllMaterialsAsDirty(ss, ws)
        }
      }
      static GetCompatibleTextureLoader(ss, ws) {
        return null
      }
    }
    ls._RenderPassIdCounter = 0, ls._RescalePostProcessFactory = null, ls.CollisionsEpsilon = .001, ls.QueueNewFrame = Ms
  },
  44377: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.ShadersRepository : us.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.ShadersStore : us.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.IncludesShadersStore : us.IncludesShadersStoreWGSL
      }
    }
    us.ShadersRepository = "src/Shaders/", us.ShadersStore = {}, us.IncludesShadersStore = {}, us.ShadersRepositoryWGSL = "src/ShadersWGSL/", us.ShadersStoreWGSL = {}, us.IncludesShadersStoreWGSL = {}
  },
  44386: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ps,
      e: () => Cs,
      g: () => qs,
      i: () => xs,
      k: () => ks,
      m: () => ls,
      q: () => Us,
      u: () => os,
      x: () => Zs,
      A: () => bs,
      D: () => Ks
    });
    class us {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(ss) {
        ss && this.program && ss(this.program)
      }
      setEngine(ss) {
        this.engine = ss
      }
      _fillEffectInformation(ss, ws, Gs, us, ns, cs, Es, Ks) {
        const bs = this.engine;
        if (bs.supportsUniformBuffers)
          for (const Zs in ws) ss.bindUniformBlock(Zs, ws[Zs]);
        let os;
        for (this.engine.getUniforms(this, Gs).forEach(((ss, ws) => {
            us[Gs[ws]] = ss
          })), this._uniforms = us, os = 0; os < ns.length; os++) {
          null == ss.getUniform(ns[os]) && (ns.splice(os, 1), os--)
        }
        ns.forEach(((ss, ws) => {
          cs[ss] = ws
        }));
        for (const Zs of bs.getAttributes(this, Es)) Ks.push(Zs)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(ss, ws) {
        const Gs = this._valueCache[ss],
          us = ws.updateFlag;
        if (void 0 !== Gs && Gs === us) return !1;
        const ns = ws.MJs();
        let cs = this._matrixValueCache[ss];
        if (void 0 !== Gs && null !== Gs && void 0 !== cs) {
          let ws = !0;
          for (let ss = 15; ss >= 0; ss--)
            if (cs[ss] !== ns[ss]) {
              ws = !1;
              break
            } if (ws) return this._valueCache[ss] = us, !1
        }
        return void 0 === cs && (cs = this._matrixValueCache[ss] = new Float32Array(16)), cs.set(ns), this._valueCache[ss] = us, !0
      }
      _cacheFloat2(ss, ws, Gs) {
        let us = this._valueCache[ss];
        if (!us || 2 !== us.length) return us = [ws, Gs], this._valueCache[ss] = us, !0;
        let ns = !1;
        return us[0] !== ws && (us[0] = ws, ns = !0), us[1] !== Gs && (us[1] = Gs, ns = !0), ns
      }
      _cacheFloat3(ss, ws, Gs, us) {
        let ns = this._valueCache[ss];
        if (!ns || 3 !== ns.length) return ns = [ws, Gs, us], this._valueCache[ss] = ns, !0;
        let cs = !1;
        return ns[0] !== ws && (ns[0] = ws, cs = !0), ns[1] !== Gs && (ns[1] = Gs, cs = !0), ns[2] !== us && (ns[2] = us, cs = !0), cs
      }
      _cacheFloat4(ss, ws, Gs, us, ns) {
        let cs = this._valueCache[ss];
        if (!cs || 4 !== cs.length) return cs = [ws, Gs, us, ns], this._valueCache[ss] = cs, !0;
        let Es = !1;
        return cs[0] !== ws && (cs[0] = ws, Es = !0), cs[1] !== Gs && (cs[1] = Gs, Es = !0), cs[2] !== us && (cs[2] = us, Es = !0), cs[3] !== ns && (cs[3] = ns, Es = !0), Es
      }
      setInt(ss, ws) {
        const Gs = this._valueCache[ss];
        void 0 !== Gs && Gs === ws || this.engine.setInt(this._uniforms[ss], ws) && (this._valueCache[ss] = ws)
      }
      setInt2(ss, ws, Gs) {
        this._cacheFloat2(ss, ws, Gs) && (this.engine.setInt2(this._uniforms[ss], ws, Gs) || (this._valueCache[ss] = null))
      }
      setInt3(ss, ws, Gs, us) {
        this._cacheFloat3(ss, ws, Gs, us) && (this.engine.setInt3(this._uniforms[ss], ws, Gs, us) || (this._valueCache[ss] = null))
      }
      setInt4(ss, ws, Gs, us, ns) {
        this._cacheFloat4(ss, ws, Gs, us, ns) && (this.engine.setInt4(this._uniforms[ss], ws, Gs, us, ns) || (this._valueCache[ss] = null))
      }
      setIntArray(ss, ws) {
        this._valueCache[ss] = null, this.engine.setIntArray(this._uniforms[ss], ws)
      }
      setIntArray2(ss, ws) {
        this._valueCache[ss] = null, this.engine.setIntArray2(this._uniforms[ss], ws)
      }
      setIntArray3(ss, ws) {
        this._valueCache[ss] = null, this.engine.setIntArray3(this._uniforms[ss], ws)
      }
      setIntArray4(ss, ws) {
        this._valueCache[ss] = null, this.engine.setIntArray4(this._uniforms[ss], ws)
      }
      setUInt(ss, ws) {
        const Gs = this._valueCache[ss];
        void 0 !== Gs && Gs === ws || this.engine.setUInt(this._uniforms[ss], ws) && (this._valueCache[ss] = ws)
      }
      setUInt2(ss, ws, Gs) {
        this._cacheFloat2(ss, ws, Gs) && (this.engine.setUInt2(this._uniforms[ss], ws, Gs) || (this._valueCache[ss] = null))
      }
      setUInt3(ss, ws, Gs, us) {
        this._cacheFloat3(ss, ws, Gs, us) && (this.engine.setUInt3(this._uniforms[ss], ws, Gs, us) || (this._valueCache[ss] = null))
      }
      setUInt4(ss, ws, Gs, us, ns) {
        this._cacheFloat4(ss, ws, Gs, us, ns) && (this.engine.setUInt4(this._uniforms[ss], ws, Gs, us, ns) || (this._valueCache[ss] = null))
      }
      setUIntArray(ss, ws) {
        this._valueCache[ss] = null, this.engine.setUIntArray(this._uniforms[ss], ws)
      }
      setUIntArray2(ss, ws) {
        this._valueCache[ss] = null, this.engine.setUIntArray2(this._uniforms[ss], ws)
      }
      setUIntArray3(ss, ws) {
        this._valueCache[ss] = null, this.engine.setUIntArray3(this._uniforms[ss], ws)
      }
      setUIntArray4(ss, ws) {
        this._valueCache[ss] = null, this.engine.setUIntArray4(this._uniforms[ss], ws)
      }
      setArray(ss, ws) {
        this._valueCache[ss] = null, this.engine.setArray(this._uniforms[ss], ws)
      }
      setArray2(ss, ws) {
        this._valueCache[ss] = null, this.engine.setArray2(this._uniforms[ss], ws)
      }
      setArray3(ss, ws) {
        this._valueCache[ss] = null, this.engine.setArray3(this._uniforms[ss], ws)
      }
      setArray4(ss, ws) {
        this._valueCache[ss] = null, this.engine.setArray4(this._uniforms[ss], ws)
      }
      setMatrices(ss, ws) {
        ws && (this._valueCache[ss] = null, this.engine.setMatrices(this._uniforms[ss], ws))
      }
      setMatrix(ss, ws) {
        this._cacheMatrix(ss, ws) && (this.engine.setMatrices(this._uniforms[ss], ws.MJs()) || (this._valueCache[ss] = null))
      }
      setMatrix3x3(ss, ws) {
        this._valueCache[ss] = null, this.engine.setMatrix3x3(this._uniforms[ss], ws)
      }
      setMatrix2x2(ss, ws) {
        this._valueCache[ss] = null, this.engine.setMatrix2x2(this._uniforms[ss], ws)
      }
      setFloat(ss, ws) {
        const Gs = this._valueCache[ss];
        void 0 !== Gs && Gs === ws || this.engine.setFloat(this._uniforms[ss], ws) && (this._valueCache[ss] = ws)
      }
      setVector2(ss, ws) {
        this._cacheFloat2(ss, ws.x, ws.y) && (this.engine.setFloat2(this._uniforms[ss], ws.x, ws.y) || (this._valueCache[ss] = null))
      }
      setFloat2(ss, ws, Gs) {
        this._cacheFloat2(ss, ws, Gs) && (this.engine.setFloat2(this._uniforms[ss], ws, Gs) || (this._valueCache[ss] = null))
      }
      setVector3(ss, ws) {
        this._cacheFloat3(ss, ws.x, ws.y, ws.z) && (this.engine.setFloat3(this._uniforms[ss], ws.x, ws.y, ws.z) || (this._valueCache[ss] = null))
      }
      setFloat3(ss, ws, Gs, us) {
        this._cacheFloat3(ss, ws, Gs, us) && (this.engine.setFloat3(this._uniforms[ss], ws, Gs, us) || (this._valueCache[ss] = null))
      }
      setVector4(ss, ws) {
        this._cacheFloat4(ss, ws.x, ws.y, ws.z, ws.w) && (this.engine.setFloat4(this._uniforms[ss], ws.x, ws.y, ws.z, ws.w) || (this._valueCache[ss] = null))
      }
      setQuaternion(ss, ws) {
        this._cacheFloat4(ss, ws.x, ws.y, ws.z, ws.w) && (this.engine.setFloat4(this._uniforms[ss], ws.x, ws.y, ws.z, ws.w) || (this._valueCache[ss] = null))
      }
      setFloat4(ss, ws, Gs, us, ns) {
        this._cacheFloat4(ss, ws, Gs, us, ns) && (this.engine.setFloat4(this._uniforms[ss], ws, Gs, us, ns) || (this._valueCache[ss] = null))
      }
      setColor3(ss, ws) {
        this._cacheFloat3(ss, ws.r, ws.g, ws.b) && (this.engine.setFloat3(this._uniforms[ss], ws.r, ws.g, ws.b) || (this._valueCache[ss] = null))
      }
      setColor4(ss, ws, Gs) {
        this._cacheFloat4(ss, ws.r, ws.g, ws.b, Gs) && (this.engine.setFloat4(this._uniforms[ss], ws.r, ws.g, ws.b, Gs) || (this._valueCache[ss] = null))
      }
      setDirectColor4(ss, ws) {
        this._cacheFloat4(ss, ws.r, ws.g, ws.b, ws.a) && (this.engine.setFloat4(this._uniforms[ss], ws.r, ws.g, ws.b, ws.a) || (this._valueCache[ss] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var ns = Gs(44389);
    const cs = new WeakMap,
      Es = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function Ks(ss) {
      let ws = cs.get(ss);
      if (!ws) {
        if (!ss) return Es;
        ws = {
          _webGLVersion: ss.TEXTURE_BINDING_3D ? 2 : 1,
          _context: ss,
          parallelShaderCompile: ss.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, cs.set(ss, ws)
      }
      return ws
    }

    function bs(ss) {
      cs.delete(ss)
    }

    function os(ss, ws, Gs, us, ns, cs) {
      const Es = Ks(us);
      cs || (cs = Es._createShaderProgramInjection ?? Ps);
      return cs(ss, Ms(ws, "vertex", us, Es._contextWasLost), Ms(Gs, "fragment", us, Es._contextWasLost), us, ns, Es.validateShaderPrograms)
    }

    function Zs(ss, ws, Gs, us, ns) {
      let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Es = arguments.length > 6 ? arguments[6] : void 0;
      const bs = Ks(ns);
      Es || (Es = bs._createShaderProgramInjection ?? Ps);
      const os = bs._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return Es(ss, Qs(ws, "vertex", us, os, ns, bs._contextWasLost), Qs(Gs, "fragment", us, os, ns, bs._contextWasLost), ns, cs, bs.validateShaderPrograms)
    }

    function Us(ss, ws) {
      const Gs = new us,
        ns = Ks(ss);
      return ns.parallelShaderCompile && !ns.disableParallelShaderCompile && (Gs.isParallelCompiled = !0), Gs.context = ns._context, Gs
    }

    function Ps(ss, ws, Gs, us) {
      let ns = arguments.length > 5 ? arguments[5] : void 0;
      const cs = us.createProgram();
      if (ss.program = cs, !cs) throw new Error("Unable to create program");
      return us.attachShader(cs, ws), us.attachShader(cs, Gs), us.linkProgram(cs), ss.context = us, ss.vertexShader = ws, ss.fragmentShader = Gs, ss.isParallelCompiled || qs(ss, us, ns), cs
    }

    function xs(ss, ws, Gs) {
      const us = ss;
      if (us._isDisposed) return !1;
      const ns = Ks(ws);
      return !!(ns && ns.parallelShaderCompile && ns.parallelShaderCompile.COMPLETION_STATUS_KHR && us.program && ws.getProgramParameter(us.program, ns.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (qs(us, ws, Gs), !0)
    }

    function qs(ss, ws, Gs) {
      const us = ss.context,
        ns = ss.vertexShader,
        cs = ss.fragmentShader,
        Es = ss.program;
      if (!us.getProgramParameter(Es, us.LINK_STATUS)) {
        if (!ws.getShaderParameter(ns, ws.COMPILE_STATUS)) {
          const Gs = ws.getShaderInfoLog(ns);
          if (Gs) throw ss.vertexCompilationError = Gs, new Error("VERTEX SHADER " + Gs)
        }
        if (!ws.getShaderParameter(cs, ws.COMPILE_STATUS)) {
          const Gs = ws.getShaderInfoLog(cs);
          if (Gs) throw ss.fragmentCompilationError = Gs, new Error("FRAGMENT SHADER " + Gs)
        }
        const Gs = us.getProgramInfoLog(Es);
        if (Gs) throw ss.programLinkError = Gs, new Error(Gs)
      }
      if (Gs) {
        us.validateProgram(Es);
        if (!us.getProgramParameter(Es, us.VALIDATE_STATUS)) {
          const ws = us.getProgramInfoLog(Es);
          if (ws) throw ss.programValidationError = ws, new Error(ws)
        }
      }
      us.deleteShader(ns), us.deleteShader(cs), ss.vertexShader = void 0, ss.fragmentShader = void 0, ss.onCompiled && (ss.onCompiled(), ss.onCompiled = void 0)
    }

    function ks(ss, ws, Gs, us, ns, cs, Es, bs, Us) {
      let Ps = arguments.length > 10 ? arguments[10] : void 0,
        xs = arguments.length > 11 ? arguments[11] : void 0,
        qs = arguments.length > 12 ? arguments[12] : void 0;
      const ks = Ks(ss.context);
      xs || (xs = ks.createRawShaderProgramInjection ?? os), qs || (qs = ks.createShaderProgramInjection ?? Zs);
      const Qs = ss;
      Qs.program = us ? xs(Qs, ws, Gs, Qs.context, Us) : qs(Qs, ws, Gs, bs, Qs.context, Us), Qs.program.__SPECTOR_rebuildProgram = Es, Ps()
    }

    function Qs(ss, ws, Gs, us, cs, Es) {
      return Ms((0, ns.e)(ss, Gs, us), ws, cs, Es)
    }

    function Ms(ss, ws, Gs, us) {
      const ns = Gs.createShader("vertex" === ws ? Gs.VERTEX_SHADER : Gs.FRAGMENT_SHADER);
      if (!ns) {
        let ss, ns = Gs.NO_ERROR;
        for (;
          (ss = Gs.getError()) !== Gs.NO_ERROR;) ns = ss;
        throw new Error(`Something went wrong while creating a gl ${ws} shader object. gl error=${ns}, gl isContextLost=${Gs.isContextLost()}, _contextWasLost=${us}`)
      }
      return Gs.shaderSource(ns, ss), Gs.compileShader(ns), ns
    }

    function ls(ss, ws) {
      ws.useProgram(ss)
    }

    function Cs(ss, ws) {
      const Gs = ss;
      if (!Gs.isParallelCompiled) return void ws(ss);
      const us = Gs.onCompiled;
      Gs.onCompiled = () => {
        us?.(), ws(ss)
      }
    }
  },
  44363: (ss, ws, Gs) => {
    Gs.d(ws, {
      ThinEngine: () => gs
    });
    var us = Gs(44368),
      ns = Gs(44386),
      cs = Gs(44402),
      Es = Gs(44420),
      Ks = Gs(42727),
      bs = Gs(44384);
    class os {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(ss, ws, Gs, us, ns) {
        if (ns.drawBuffersExtensionDisabled) {
          const ws = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          ss = ss.replace(ws, "")
        }
        return ss
      }
    }
    const Zs = /(flat\s)?\s*varying\s*.*/;
    class Us {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(ss) {
        return ss.replace("attribute", "in")
      }
      varyingCheck(ss, ws) {
        return Zs.test(ss)
      }
      varyingProcessor(ss, ws) {
        return ss.replace("varying", ws ? "in" : "out")
      }
      postProcessor(ss, ws, Gs) {
        const us = -1 !== ss.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (ss = (ss = ss.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), Gs) {
          const Gs = -1 !== ss.search(/layout *\(location *= *0\) *out/g),
            ns = -1 !== ws.indexOf("#define DUAL_SOURCE_BLENDING"),
            cs = ns ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          ns && (ss = "#extension GL_EXT_blend_func_extended : require\n" + ss), ss = (ss = (ss = (ss = (ss = (ss = (ss = ss.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (us || Gs ? "" : cs) + "void main(")
        } else {
          ws.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (ss = "invariant gl_Position;\n" + ss);
          if (-1 !== ws.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + ss
        }
        return ss
      }
    }
    var Ps = Gs(44425),
      xs = Gs(44436),
      qs = Gs(44438),
      ks = Gs(44356),
      Qs = Gs(44389),
      Ms = Gs(44382),
      ls = Gs(44446),
      Cs = Gs(44416);
    class ms {}
    class gs extends cs.c {
      get name() {
        return this._name
      }
      set name(ss) {
        this._name = ss
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return us.d.ShadersRepository
      }
      static set ShadersRepository(ss) {
        us.d.ShadersRepository = ss
      }
      get supportsUniformBuffers() {
        return this.Fx > 1 && !this.disableUniformBuffers
      }
      get needPOTTextures() {
        return this._webGLVersion < 2 || this.forcePOTTextures
      }
      get _supportsHardwareTextureRescaling() {
        return !1
      }
      snapshotRenderingReset() {
        this.snapshotRendering = !1
      }
      constructor(ss, ws, Gs, us) {
        if (Gs = Gs || {}, super(ws ?? Gs.antialias, Gs, us), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !ss) return;
        let cs;
        if (ss.getContext) {
          if (cs = ss, void 0 === Gs.preserveDrawingBuffer && (Gs.preserveDrawingBuffer = !1), void 0 === Gs.xrCompatible && (Gs.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const ss = navigator.userAgent;
            for (const ws of gs.ExceptionList) {
              const us = ws.key,
                ns = ws.targets;
              if (new RegExp(us).test(ss)) {
                if (ws.capture && ws.captureConstraint) {
                  const Gs = ws.capture,
                    us = ws.captureConstraint,
                    ns = new RegExp(Gs).exec(ss);
                  if (ns && ns.length > 0) {
                    if (parseInt(ns[ns.length - 1]) >= us) continue
                  }
                }
                for (const ss of ns) switch (ss) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    Gs.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, ns.A)(this._gl)
            } : (this._onContextLost = ss => {
              ss.preventDefault(), this._contextWasLost = !0, (0, ns.A)(this._gl), Ks.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, cs.addEventListener("webglcontextrestored", this._onContextRestored, !1), Gs.powerPreference = Gs.powerPreference || "high-performance"), cs.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Gs.xrCompatible = !1), !Gs.disableWebGL2Support) try {
            this._gl = cs.getContext("webgl2", Gs) || cs.getContext("experimental-webgl2", Gs), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (Zs) {}
          if (!this._gl) {
            if (!cs) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = cs.getContext("webgl", Gs) || cs.getContext("experimental-webgl", Gs)
            } catch (Zs) {
              throw new Error("WebGL not supported", {
                cause: Zs
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = ss, cs = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const ws = this._gl.getContextAttributes();
          ws && (Gs.stencil = ws.stencil)
        }
        this._sharedInit(cs), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== Gs.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = Gs.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let ns = 0; ns < this._caps.maxVertexAttribs; ns++) this._currentBufferPointers[ns] = new ms;
        this._shaderProcessor = this.Fx > 1 ? new Us : new os;
        const Es = `Babylon.js v${gs.Version}`;
        Ks.c.Log(Es + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Es);
        const bs = (0, ns.D)(this._gl);
        bs.validateShaderPrograms = this.validateShaderPrograms, bs.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(ss) {
        return null
      }
      areAllEffectsReady() {
        for (const ss in this._compiledEffects) {
          if (!this._compiledEffects[ss].isReady()) return !1
        }
        return !0
      }
      _initGLContext() {
        this._caps = {
          maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
          maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
          maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
          maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
          maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
          maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
          maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
          maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
          maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
          maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
          maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
          shaderFloatPrecision: 0,
          parallelShaderCompile: this._gl.getExtension("KHR_parallel_shader_compile") || void 0,
          standardDerivatives: this._webGLVersion > 1 || null !== this._gl.getExtension("OES_standard_derivatives"),
          maxAnisotropy: 1,
          astc: this._gl.getExtension("WEBGL_compressed_texture_astc") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_astc"),
          bptc: this._gl.getExtension("EXT_texture_compression_bptc") || this._gl.getExtension("WEBKIT_EXT_texture_compression_bptc"),
          s3tc: this._gl.getExtension("WEBGL_compressed_texture_s3tc") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc"),
          s3tc_srgb: this._gl.getExtension("WEBGL_compressed_texture_s3tc_srgb") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc_srgb"),
          pvrtc: this._gl.getExtension("WEBGL_compressed_texture_pvrtc") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),
          etc1: this._gl.getExtension("WEBGL_compressed_texture_etc1") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_etc1"),
          etc2: this._gl.getExtension("WEBGL_compressed_texture_etc") || this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_etc") || this._gl.getExtension("WEBGL_compressed_texture_es3_0"),
          textureAnisotropicFilterExtension: this._gl.getExtension("EXT_texture_filter_anisotropic") || this._gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic") || this._gl.getExtension("MOZ_EXT_texture_filter_anisotropic"),
          uintIndices: this._webGLVersion > 1 || null !== this._gl.getExtension("OES_element_index_uint"),
          fragmentDepthSupported: this._webGLVersion > 1 || null !== this._gl.getExtension("EXT_frag_depth"),
          highPrecisionShaderSupported: !1,
          timerQuery: this._gl.getExtension("EXT_disjoint_timer_query_webgl2") || this._gl.getExtension("EXT_disjoint_timer_query"),
          supportOcclusionQuery: this._webGLVersion > 1,
          canUseTimestampForTimerQuery: !1,
          drawBuffersExtension: !1,
          maxMSAASamples: 1,
          colorBufferFloat: !!(this._webGLVersion > 1 && this._gl.getExtension("EXT_color_buffer_float")),
          blendFloat: null !== this._gl.getExtension("EXT_float_blend"),
          supportFloatTexturesResolve: !1,
          rg11b10ufColorRenderable: !1,
          colorBufferHalfFloat: !!(this._webGLVersion > 1 && this._gl.getExtension("EXT_color_buffer_half_float")),
          textureFloat: !!(this._webGLVersion > 1 || this._gl.getExtension("OES_texture_float")),
          textureHalfFloat: !!(this._webGLVersion > 1 || this._gl.getExtension("OES_texture_half_float")),
          textureHalfFloatRender: !1,
          textureFloatLinearFiltering: !1,
          textureFloatRender: !1,
          textureHalfFloatLinearFiltering: !1,
          vertexArrayObject: !1,
          instancedArrays: !1,
          textureLOD: !!(this._webGLVersion > 1 || this._gl.getExtension("EXT_shader_texture_lod")),
          texelFetch: 1 !== this._webGLVersion,
          blendMinMax: !1,
          multiview: this._gl.getExtension("OVR_multiview2"),
          oculusMultiview: this._gl.getExtension("OCULUS_multiview"),
          depthTextureExtension: !1,
          canUseGLInstanceID: this._webGLVersion > 1,
          canUseGLVertexID: this._webGLVersion > 1,
          supportComputeShaders: !1,
          supportSRGBBuffers: !1,
          supportTransformFeedbacks: this._webGLVersion > 1,
          textureMaxLevel: this._webGLVersion > 1,
          texture2DArrayMaxLayerCount: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_ARRAY_TEXTURE_LAYERS) : 128,
          disableMorphTargetTexture: !1,
          textureNorm16: !!this._gl.getExtension("EXT_texture_norm16"),
          blendParametersPerTarget: !1,
          dualSourceBlending: !1,
          supportReadWriteStorageTextures: !1
        }, this._caps.supportFloatTexturesResolve = this._caps.colorBufferFloat, this._caps.rg11b10ufColorRenderable = this._caps.colorBufferFloat, this._glVersion = this._gl.getParameter(this._gl.VERSION);
        const ss = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != ss && (this._glRenderer = this._gl.getParameter(ss.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(ss.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const ws = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!ws, this._alphaState = new Cs.e(this._caps.blendParametersPerTarget), ws && (this._gl.blendEquationSeparateIndexed = ws.blendEquationSeparateiOES.bind(ws), this._gl.blendEquationIndexed = ws.blendEquationiOES.bind(ws), this._gl.blendFuncSeparateIndexed = ws.blendFuncSeparateiOES.bind(ws), this._gl.blendFuncIndexed = ws.blendFunciOES.bind(ws), this._gl.colorMaskIndexed = ws.colorMaskiOES.bind(ws), this._gl.disableIndexed = ws.disableiOES.bind(ws), this._gl.enableIndexed = ws.enableiOES.bind(ws)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const ss = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== ss) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = ss.drawBuffersWEBGL.bind(ss), this._caps.maxDrawBuffers = this._gl.getParameter(ss.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let ws = 0; ws < 16; ws++) this._gl["COLOR_ATTACHMENT" + ws + "_WEBGL"] = ss["COLOR_ATTACHMENT" + ws + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const ss = this._gl.getExtension("WEBGL_depth_texture");
          null != ss && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = ss.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const ss = this._gl.getExtension("OES_vertex_array_object");
          null != ss && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = ss.createVertexArrayOES.bind(ss), this._gl.bindVertexArray = ss.bindVertexArrayOES.bind(ss), this._gl.deleteVertexArray = ss.deleteVertexArrayOES.bind(ss))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const ss = this._gl.getExtension("ANGLE_instanced_arrays");
          null != ss ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = ss.drawArraysInstancedANGLE.bind(ss), this._gl.drawElementsInstanced = ss.drawElementsInstancedANGLE.bind(ss), this._gl.vertexAttribDivisor = ss.vertexAttribDivisorANGLE.bind(ss)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const ss = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            ws = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (ss && ws && (this._caps.highPrecisionShaderSupported = 0 !== ss.precision && 0 !== ws.precision, this._caps.shaderFloatPrecision = Math.min(ss.precision, ws.precision)), !this._shouldUseHighPrecisionShader) {
            const ss = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              ws = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            ss && ws && (this._caps.shaderFloatPrecision = Math.min(ss.precision, ws.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const ss = this._gl.getExtension("EXT_blend_minmax");
          null != ss && (this._caps.blendMinMax = !0, this._gl.MAX = ss.MAX_EXT, this._gl.MIN = ss.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const ss = this._gl.getExtension("EXT_sRGB");
            null != ss && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: ss.SRGB_EXT,
              SRGB8: ss.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: ss.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const ss = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== ss && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && ss)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let Gs = 0; Gs < this._maxSimultaneousTextures; Gs++) this._nextFreeTextureSlots.push(Gs);
        "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
      }
      _initFeatures() {
        this._features = {
          forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
          supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
          supportDepthStencilTexture: 1 !== this._webGLVersion,
          supportShadowSamplers: 1 !== this._webGLVersion,
          uniformBufferHardCheckMatrix: !1,
          allowTexturePrefiltering: 1 !== this._webGLVersion,
          trackUbosInFrame: !1,
          checkUbosContentBeforeUpload: !1,
          supportCSM: 1 !== this._webGLVersion,
          basisNeedsPOT: 1 === this._webGLVersion,
          support3DTextures: 1 !== this._webGLVersion,
          needTypeSuffixInShaderConstants: 1 !== this._webGLVersion,
          supportMSAA: 1 !== this._webGLVersion,
          supportSSAO2: 1 !== this._webGLVersion,
          supportIBLShadows: 1 !== this._webGLVersion,
          supportExtendedTextureFormats: 1 !== this._webGLVersion,
          supportSwitchCaseInShader: 1 !== this._webGLVersion,
          supportSyncTextureRead: !0,
          needsInvertingBitmap: !0,
          useUBOBindingCache: !0,
          needShaderCodeInlining: !1,
          needToAlwaysBindUniformBuffers: !1,
          supportRenderPasses: !1,
          supportSpriteInstancing: !0,
          forceVertexBufferStrideAndOffsetMultiple4Bytes: !1,
          _checkNonFloatVertexBuffersDontRecreatePipelineContext: !1
        }
      }
      get Fx() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const ss = this._workingCanvas.getContext("2d");
        ss && (this._workingContext = ss)
      }
      getInfo() {
        return this.getGlInfo()
      }
      getGlInfo() {
        return {
          vendor: this._glVendor,
          renderer: this._glRenderer,
          version: this._glVersion
        }
      }
      extractDriverInfo() {
        const ss = this.getGlInfo();
        return ss && ss.renderer ? ss.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const cs = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = cs;
        let Es = 0;
        if (ws && ss) {
          let ws = !0;
          if (this._currentRenderTarget) {
            const Gs = this._currentRenderTarget.texture?.format;
            if (void 0 !== Gs && (0, ls.k)(Gs)) {
              const Gs = this._currentRenderTarget.texture?.type;
              void 0 !== Gs && (0, ls.n)(Gs) ? (gs._TempClearColorUint32[0] = 255 * ss.r, gs._TempClearColorUint32[1] = 255 * ss.g, gs._TempClearColorUint32[2] = 255 * ss.b, gs._TempClearColorUint32[3] = 255 * ss.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, gs._TempClearColorUint32), ws = !1) : (gs._TempClearColorInt32[0] = 255 * ss.r, gs._TempClearColorInt32[1] = 255 * ss.g, gs._TempClearColorInt32[2] = 255 * ss.b, gs._TempClearColorInt32[3] = 255 * ss.a, this._gl.clearBufferiv(this._gl.COLOR, 0, gs._TempClearColorInt32), ws = !1)
            }
          }
          ws && (this._gl.clearColor(ss.r, ss.g, ss.b, void 0 !== ss.a ? ss.a : 1), Es |= this._gl.COLOR_BUFFER_BIT)
        }
        Gs && (this.qJs ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Es |= this._gl.DEPTH_BUFFER_BIT), us && (this._gl.clearStencil(ns), Es |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Es)
      }
      _clearColorAttachment(ss, ws, Gs, us) {
        if ((0, ls.k)(Gs)) {
          const Gs = (0, ls.n)(us),
            ns = Gs ? gs._TempClearColorUint32 : gs._TempClearColorInt32;
          return ns[0] = ws.r, ns[1] = ws.g, ns[2] = ws.b, ns[3] = ws.a, void(Gs ? this._gl.clearBufferuiv(this._gl.COLOR, ss, ns) : this._gl.clearBufferiv(this._gl.COLOR, ss, ns))
        }
        gs._TempClearColorFloat32[0] = ws.r, gs._TempClearColorFloat32[1] = ws.g, gs._TempClearColorFloat32[2] = ws.b, gs._TempClearColorFloat32[3] = ws.a, this._gl.clearBufferfv(this._gl.COLOR, ss, gs._TempClearColorFloat32)
      }
      _viewport(ss, ws, Gs, us) {
        ss === this._viewportCached.x && ws === this._viewportCached.y && Gs === this._viewportCached.z && us === this._viewportCached.w || (this._viewportCached.x = ss, this._viewportCached.y = ws, this._viewportCached.z = Gs, this._viewportCached.w = us, this._gl.viewport(ss, ws, Gs, us))
      }
      ho() {
        super.ho(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 ? arguments[3] : void 0,
          ns = arguments.length > 4 ? arguments[4] : void 0,
          cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const bs = ss;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ss, this._integerMRTAttachmentsMask = !ss.isMulti && ss.texture && (0, ls.k)(ss.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(bs._framebuffer);
        const os = this._gl;
        ss.isMulti || (ss.is2DArray || ss.is3D ? (os.framebufferTextureLayer(os.FRAMEBUFFER, os.COLOR_ATTACHMENT0, ss.texture._hardwareTexture?.underlyingResource, cs, Es), bs._currentLOD = cs) : ss.isCube ? os.framebufferTexture2D(os.FRAMEBUFFER, os.COLOR_ATTACHMENT0, os.TEXTURE_CUBE_MAP_POSITIVE_X + ws, ss.texture._hardwareTexture?.underlyingResource, cs) : bs._currentLOD !== cs && (os.framebufferTexture2D(os.FRAMEBUFFER, os.COLOR_ATTACHMENT0, os.TEXTURE_2D, ss.texture._hardwareTexture?.underlyingResource, cs), bs._currentLOD = cs));
        const Zs = ss._depthStencilTexture;
        if (Zs) {
          ss.is3D && (ss.texture.width === Zs.width && ss.texture.height === Zs.height && ss.texture.depth === Zs.depth || Ks.c.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const Gs = ss._depthStencilTextureWithStencil ? os.DEPTH_STENCIL_ATTACHMENT : os.DEPTH_ATTACHMENT;
          ss.is2DArray || ss.is3D ? os.framebufferTextureLayer(os.FRAMEBUFFER, Gs, Zs._hardwareTexture?.underlyingResource, cs, Es) : ss.isCube ? os.framebufferTexture2D(os.FRAMEBUFFER, Gs, os.TEXTURE_CUBE_MAP_POSITIVE_X + ws, Zs._hardwareTexture?.underlyingResource, cs) : os.framebufferTexture2D(os.FRAMEBUFFER, Gs, os.TEXTURE_2D, Zs._hardwareTexture?.underlyingResource, cs)
        }
        bs._MSAAFramebuffer && this._bindUnboundFramebuffer(bs._MSAAFramebuffer), this._cachedViewport && !ns ? this.setViewport(this._cachedViewport, Gs, us) : (Gs || (Gs = ss.width, cs && (Gs /= Math.pow(2, cs))), us || (us = ss.height, cs && (us /= Math.pow(2, cs))), this._viewport(0, 0, Gs, us)), this.wipeCaches()
      }
      setStateCullFaceType(ss, ws) {
        const Gs = this.cullBackFaces ?? ss ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== Gs || ws) && (this._depthCullingState.cullFace = Gs)
      }
      setState(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ns = arguments.length > 4 ? arguments[4] : void 0,
          cs = arguments.length > 5 ? arguments[5] : void 0,
          Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== ss || Gs) && (this._depthCullingState.cull = ss), this.setStateCullFaceType(ns, Gs), this.setZOffset(ws), this.setZOffsetUnits(Es);
        const Ks = us ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== Ks || Gs) && (this._depthCullingState.frontFace = Ks), this._stencilStateComposer.stencilMaterial = cs
      }
      _resolveAndGenerateMipMapsFramebuffer(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss.disableAutomaticMSAAResolve || (ss.isMulti ? this.resolveMultiFramebuffer(ss) : this.resolveFramebuffer(ss)), ws || (ss.isMulti ? this.generateMipMapsMultiFramebuffer(ss) : this.generateMipMapsFramebuffer(ss))
      }
      _bindUnboundFramebuffer(ss) {
        this._currentFramebuffer !== ss && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, ss), this._currentFramebuffer = ss)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(ss) {
        const ws = this._getTextureTarget(ss);
        this._bindTextureDirectly(ws, ss, !0), this._gl.generateMipmap(ws), this._bindTextureDirectly(ws, null)
      }
      unBindFramebuffer(ss, ws, Gs) {
        const us = ss;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(ss, ws), Gs && (us._MSAAFramebuffer && this._bindUnboundFramebuffer(us._framebuffer), Gs()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(ss) {
        ss.isMulti || !ss.texture?.generateMipMaps || ss.isCube || this.generateMipmaps(ss.texture)
      }
      resolveFramebuffer(ss) {
        const ws = ss,
          Gs = this._gl;
        if (!ws._MSAAFramebuffer || ws.isMulti) return;
        let us = ws.resolveMSAAColors ? Gs.COLOR_BUFFER_BIT : 0;
        us |= ws._generateDepthBuffer && ws.resolveMSAADepth ? Gs.DEPTH_BUFFER_BIT : 0, us |= ws._generateStencilBuffer && ws.resolveMSAAStencil ? Gs.STENCIL_BUFFER_BIT : 0, Gs.bindFramebuffer(Gs.READ_FRAMEBUFFER, ws._MSAAFramebuffer), Gs.bindFramebuffer(Gs.DRAW_FRAMEBUFFER, ws._framebuffer), Gs.blitFramebuffer(0, 0, ss.width, ss.height, 0, 0, ss.width, ss.height, us, Gs.NEAREST)
      }
      flushFramebuffer() {
        this._gl.flush()
      }
      restoreDefaultFramebuffer() {
        this._currentRenderTarget ? this.unBindFramebuffer(this._currentRenderTarget) : this._bindUnboundFramebuffer(null), this._cachedViewport && this.setViewport(this._cachedViewport), this.wipeCaches()
      }
      _resetVertexBufferBinding() {
        this.bindArrayBuffer(null), this._cachedVertexBuffers = null
      }
      createVertexBuffer(ss, ws, Gs) {
        return this._createVertexBuffer(ss, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(ss, ws) {
        const Gs = this._gl.createBuffer();
        if (!Gs) throw new Error("Unable to create vertex buffer");
        const us = new Ps.c(Gs);
        return this.bindArrayBuffer(us), "number" !== typeof ss ? ss instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(ss), ws), us.capacity = 4 * ss.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, ws), us.capacity = ss.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(ss), ws), us.capacity = ss), this._resetVertexBufferBinding(), us.references = 1, us
      }
      createDynamicVertexBuffer(ss, ws) {
        return this._createVertexBuffer(ss, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(ss, ws, Gs) {
        const us = this._gl.createBuffer(),
          ns = new Ps.c(us);
        if (!us) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(ns);
        const cs = this._normalizeIndexData(ss);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, cs, ws ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), ns.references = 1, ns.is32Bits = 4 === cs.BYTES_PER_ELEMENT, ns
      }
      _normalizeIndexData(ss) {
        if (2 === ss.BYTES_PER_ELEMENT) return ss;
        if (this._caps.uintIndices) {
          if (ss instanceof Uint32Array) return ss;
          for (let ws = 0; ws < ss.length; ws++)
            if (ss[ws] >= 65535) return new Uint32Array(ss);
          return new Uint16Array(ss)
        }
        return new Uint16Array(ss)
      }
      bindArrayBuffer(ss) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ss, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(ss, ws, Gs) {
        const us = ss.program,
          ns = this._gl.getUniformBlockIndex(us, ws);
        this._gl.uniformBlockBinding(us, ns, Gs)
      }
      bindIndexBuffer(ss) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ss, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(ss, ws) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[ws] !== ss) && (this._gl.bindBuffer(ws, ss ? ss.underlyingResource : null), this._currentBoundBuffer[ws] = ss)
      }
      updateArrayBuffer(ss) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, ss)
      }
      _vertexAttribPointer(ss, ws, Gs, us, ns, cs, Es) {
        const Ks = this._currentBufferPointers[ws];
        if (!Ks) return;
        let bs = !1;
        Ks.active ? (Ks.buffer !== ss && (Ks.buffer = ss, bs = !0), Ks.size !== Gs && (Ks.size = Gs, bs = !0), Ks.type !== us && (Ks.type = us, bs = !0), Ks.normalized !== ns && (Ks.normalized = ns, bs = !0), Ks.stride !== cs && (Ks.stride = cs, bs = !0), Ks.offset !== Es && (Ks.offset = Es, bs = !0)) : (bs = !0, Ks.active = !0, Ks.index = ws, Ks.size = Gs, Ks.type = us, Ks.normalized = ns, Ks.stride = cs, Ks.offset = Es, Ks.buffer = ss), (bs || this._vaoRecordInProgress) && (this.bindArrayBuffer(ss), us === this._gl.UNSIGNED_INT || us === this._gl.INT ? this._gl.vertexAttribIPointer(ws, Gs, us, cs, Es) : this._gl.vertexAttribPointer(ws, Gs, us, ns, cs, Es))
      }
      _bindIndexBufferWithCache(ss) {
        null != ss && this._cachedIndexBuffer !== ss && (this._cachedIndexBuffer = ss, this.bindIndexBuffer(ss), this._uintIndicesCurrentlySet = ss.is32Bits)
      }
      _bindVertexBuffersAttributes(ss, ws, Gs) {
        const us = ws.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let ns = 0; ns < us.length; ns++) {
          const cs = ws.getAttributeLocation(ns);
          if (cs >= 0) {
            const ws = us[ns];
            let Es = null;
            if (Gs && (Es = Gs[ws]), Es || (Es = ss[ws]), !Es) continue;
            this._gl.enableVertexAttribArray(cs), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[cs] = !0);
            const Ks = Es.getBuffer();
            Ks && (this._vertexAttribPointer(Ks, cs, Es.getSize(), Es.type, Es.normalized, Es.byteStride, Es.byteOffset), Es.getIsInstanced() && (this._gl.vertexAttribDivisor(cs, Es.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(cs), this._currentInstanceBuffers.push(Ks))))
          }
        }
      }
      recordVertexArrayObject(ss, ws, Gs, us) {
        const ns = this._gl.createVertexArray();
        if (!ns) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(ns), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(ss, Gs, us), this.bindIndexBuffer(ws), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), ns
      }
      bindVertexArrayObject(ss, ws) {
        this._cachedVertexArrayObject !== ss && (this._cachedVertexArrayObject = ss, this._gl.bindVertexArray(ss), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != ws && ws.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(ss, ws, Gs, us, ns) {
        if (this._cachedVertexBuffers !== ss || this._cachedEffectForVertexBuffers !== ns) {
          this._cachedVertexBuffers = ss, this._cachedEffectForVertexBuffers = ns;
          const ws = ns.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let cs = 0;
          for (let Es = 0; Es < ws; Es++)
            if (Es < Gs.length) {
              const ws = ns.getAttributeLocation(Es);
              ws >= 0 && (this._gl.enableVertexAttribArray(ws), this._vertexAttribArraysEnabled[ws] = !0, this._vertexAttribPointer(ss, ws, Gs[Es], this._gl.FLOAT, !1, us, cs)), cs += 4 * Gs[Es]
            }
        }
        this._bindIndexBufferWithCache(ws)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(ss, ws, Gs, us) {
        this._cachedVertexBuffers === ss && this._cachedEffectForVertexBuffers === Gs || (this._cachedVertexBuffers = ss, this._cachedEffectForVertexBuffers = Gs, this._bindVertexBuffersAttributes(ss, Gs, us)), this._bindIndexBufferWithCache(ws)
      }
      unbindInstanceAttributes() {
        let ss;
        for (let ws = 0, Gs = this._currentInstanceLocations.length; ws < Gs; ws++) {
          const Gs = this._currentInstanceBuffers[ws];
          ss != Gs && Gs.references && (ss = Gs, this.bindArrayBuffer(Gs));
          const us = this._currentInstanceLocations[ws];
          this._gl.vertexAttribDivisor(us, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(ss) {
        this._gl.deleteVertexArray(ss)
      }
      _releaseBuffer(ss) {
        return ss.references--, 0 === ss.references && (this._deleteBuffer(ss), !0)
      }
      _deleteBuffer(ss) {
        this._gl.deleteBuffer(ss.underlyingResource)
      }
      updateAndBindInstancesBuffer(ss, ws, Gs) {
        if (this.bindArrayBuffer(ss), ws && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, ws), void 0 !== Gs[0].index) this.bindInstancesBuffer(ss, Gs, !0);
        else
          for (let us = 0; us < 4; us++) {
            const ws = Gs[us];
            this._vertexAttribArraysEnabled[ws] || (this._gl.enableVertexAttribArray(ws), this._vertexAttribArraysEnabled[ws] = !0), this._vertexAttribPointer(ss, ws, 4, this._gl.FLOAT, !1, 64, 16 * us), this._gl.vertexAttribDivisor(ws, 1), this._currentInstanceLocations.push(ws), this._currentInstanceBuffers.push(ss)
          }
      }
      bindInstancesBuffer(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(ss);
        let us = 0;
        if (Gs)
          for (let ns = 0; ns < ws.length; ns++) {
            us += 4 * ws[ns].attributeSize
          }
        for (let ns = 0; ns < ws.length; ns++) {
          const Gs = ws[ns];
          void 0 === Gs.index && (Gs.index = this._currentEffect.getAttributeLocationByName(Gs.attributeName)), Gs.index < 0 || (this._vertexAttribArraysEnabled[Gs.index] || (this._gl.enableVertexAttribArray(Gs.index), this._vertexAttribArraysEnabled[Gs.index] = !0), this._vertexAttribPointer(ss, Gs.index, Gs.attributeSize, Gs.attributeType || this._gl.FLOAT, Gs.normalized || !1, us, Gs.offset), this._gl.vertexAttribDivisor(Gs.index, void 0 === Gs.divisor ? 1 : Gs.divisor), this._currentInstanceLocations.push(Gs.index), this._currentInstanceBuffers.push(ss))
        }
      }
      disableInstanceAttributeByName(ss) {
        if (!this._currentEffect) return;
        const ws = this._currentEffect.getAttributeLocationByName(ss);
        this.disableInstanceAttribute(ws)
      }
      disableInstanceAttribute(ss) {
        let ws, Gs = !1;
        for (; - 1 !== (ws = this._currentInstanceLocations.indexOf(ss));) this._currentInstanceLocations.splice(ws, 1), this._currentInstanceBuffers.splice(ws, 1), Gs = !0;
        Gs && (this._gl.vertexAttribDivisor(ss, 0), this.disableAttributeByIndex(ss))
      }
      disableAttributeByIndex(ss) {
        this._gl.disableVertexAttribArray(ss), this._vertexAttribArraysEnabled[ss] = !1, this._currentBufferPointers[ss].active = !1
      }
      draw(ss, ws, Gs, us) {
        this.drawElementsType(ss ? 0 : 1, ws, Gs, us)
      }
      drawPointClouds(ss, ws, Gs) {
        this.drawArraysType(2, ss, ws, Gs)
      }
      drawUnIndexed(ss, ws, Gs, us) {
        this.drawArraysType(ss ? 0 : 1, ws, Gs, us)
      }
      drawElementsType(ss, ws, Gs, us) {
        this.applyStates(), this._reportDrawCall();
        const ns = this._drawMode(ss),
          cs = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          Es = this._uintIndicesCurrentlySet ? 4 : 2;
        us ? this._gl.drawElementsInstanced(ns, Gs, cs, ws * Es, us) : this._gl.drawElements(ns, Gs, cs, ws * Es)
      }
      drawArraysType(ss, ws, Gs, us) {
        this.applyStates(), this._reportDrawCall();
        const ns = this._drawMode(ss);
        us ? this._gl.drawArraysInstanced(ns, ws, Gs, us) : this._gl.drawArrays(ns, ws, Gs)
      }
      _drawMode(ss) {
        switch (ss) {
          case 0:
          default:
            return this._gl.TRIANGLES;
          case 2:
          case 3:
            return this._gl.POINTS;
          case 1:
          case 4:
            return this._gl.LINES;
          case 5:
            return this._gl.LINE_LOOP;
          case 6:
            return this._gl.LINE_STRIP;
          case 7:
            return this._gl.TRIANGLE_STRIP;
          case 8:
            return this._gl.TRIANGLE_FAN
        }
      }
      _releaseEffect(ss) {
        this._compiledEffects[ss._key] && delete this._compiledEffects[ss._key];
        const ws = ss.getPipelineContext();
        ws && this._deletePipelineContext(ws)
      }
      _deletePipelineContext(ss) {
        const ws = ss;
        ws && ws.program && (ws.program.__SPECTOR_rebuildProgram = null, (0, Ms.m)(ws), this._gl && (this._currentProgram === ws.program && this._setProgram(null), this._gl.deleteProgram(ws.program)))
      }
      _getGlobalDefines(ss) {
        return (0, Qs.f)(ss, this.isNDCHalfZRange, this.qJs, this.useExactSrgbConversions)
      }
      createEffect(ss, ws, Gs, cs, Es, Ks, bs, os, Zs) {
        let Us = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Ps = arguments.length > 10 ? arguments[10] : void 0;
        const xs = "string" === typeof ss ? ss : ss.vertexToken || ss.vertexSource || ss.vertexElement || ss.vertex,
          qs = "string" === typeof ss ? ss : ss.fragmentToken || ss.fragmentSource || ss.fragmentElement || ss.fragment,
          ks = this._getGlobalDefines(),
          Qs = void 0 !== ws.attributes;
        let Ms = Es ?? ws.defines ?? "";
        ks && (Ms += ks);
        const ls = xs + "+" + qs + "@" + Ms;
        if (this._compiledEffects[ls]) {
          const ss = this._compiledEffects[ls];
          return bs && ss.isReady() && bs(ss), ss._refCount++, ss
        }
        this._gl && (0, ns.D)(this._gl);
        const Cs = new us.d(ss, ws, Qs ? this : Gs, cs, this, Es, Ks, bs, os, Zs, ls, ws.shaderLanguage ?? Us, ws.extraInitializationsAsync ?? Ps);
        return this._compiledEffects[ls] = Cs, Cs
      }
      _getShaderSource(ss) {
        return this._gl.getShaderSource(ss)
      }
      createRawShaderProgram(ss, ws, Gs, us) {
        let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Es = (0, ns.D)(this._gl);
        return Es._contextWasLost = this._contextWasLost, Es.validateShaderPrograms = this.validateShaderPrograms, (0, ns.u)(ss, ws, Gs, us || this._gl, cs)
      }
      createShaderProgram(ss, ws, Gs, us, cs) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const Ks = (0, ns.D)(this._gl);
        return Ks._contextWasLost = this._contextWasLost, Ks.validateShaderPrograms = this.validateShaderPrograms, (0, ns.x)(ss, ws, Gs, us, cs || this._gl, Es)
      }
      inlineShaderCode(ss) {
        return ss
      }
      createPipelineContext(ss) {
        if (this._gl) {
          (0, ns.D)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const ws = (0, ns.q)(this._gl, ss);
        return ws.engine = this, ws
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(ss) {
        return (0, ns.g)(ss, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(ss, ws, Gs, us, cs, Es, Ks, bs, os, Zs, Us) {
        const Ps = (0, ns.D)(this._gl);
        return Ps._contextWasLost = this._contextWasLost, Ps.validateShaderPrograms = this.validateShaderPrograms, Ps._createShaderProgramInjection = this._createShaderProgram.bind(this), Ps.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), Ps.createShaderProgramInjection = this.createShaderProgram.bind(this), Ps.loadFileInjection = this._loadFile.bind(this), (0, ns.k)(ss, ws, Gs, us, cs, Es, Ks, bs, os, Zs, Us)
      }
      _createShaderProgram(ss, ws, Gs, us) {
        let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, ns.d)(ss, ws, Gs, us, cs)
      }
      _isRenderingStateCompiled(ss) {
        return !this._isDisposed && (0, ns.i)(ss, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(ss, ws) {
        (0, ns.e)(ss, ws)
      }
      getUniforms(ss, ws) {
        const Gs = new Array,
          us = ss;
        for (let ns = 0; ns < ws.length; ns++) Gs.push(this._gl.getUniformLocation(us.program, ws[ns]));
        return Gs
      }
      getAttributes(ss, ws) {
        const Gs = [],
          us = ss;
        for (let cs = 0; cs < ws.length; cs++) try {
          Gs.push(this._gl.getAttribLocation(us.program, ws[cs]))
        } catch (ns) {
          Gs.push(-1)
        }
        return Gs
      }
      enableEffect(ss) {
        (ss = null !== ss && (0, Es.b)(ss) ? ss.effect : ss) && ss !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(ss), this._currentEffect = ss, ss.onBind && ss.onBind(ss), ss._onBindObservable && ss._onBindObservable.notifyObservers(ss))
      }
      setInt(ss, ws) {
        return !!ss && (this._gl.uniform1i(ss, ws), !0)
      }
      setInt2(ss, ws, Gs) {
        return !!ss && (this._gl.uniform2i(ss, ws, Gs), !0)
      }
      setInt3(ss, ws, Gs, us) {
        return !!ss && (this._gl.uniform3i(ss, ws, Gs, us), !0)
      }
      setInt4(ss, ws, Gs, us, ns) {
        return !!ss && (this._gl.uniform4i(ss, ws, Gs, us, ns), !0)
      }
      setIntArray(ss, ws) {
        return !!ss && (this._gl.uniform1iv(ss, ws), !0)
      }
      setIntArray2(ss, ws) {
        return !(!ss || ws.length % 2 !== 0) && (this._gl.uniform2iv(ss, ws), !0)
      }
      setIntArray3(ss, ws) {
        return !(!ss || ws.length % 3 !== 0) && (this._gl.uniform3iv(ss, ws), !0)
      }
      setIntArray4(ss, ws) {
        return !(!ss || ws.length % 4 !== 0) && (this._gl.uniform4iv(ss, ws), !0)
      }
      setUInt(ss, ws) {
        return !!ss && (this._gl.uniform1ui(ss, ws), !0)
      }
      setUInt2(ss, ws, Gs) {
        return !!ss && (this._gl.uniform2ui(ss, ws, Gs), !0)
      }
      setUInt3(ss, ws, Gs, us) {
        return !!ss && (this._gl.uniform3ui(ss, ws, Gs, us), !0)
      }
      setUInt4(ss, ws, Gs, us, ns) {
        return !!ss && (this._gl.uniform4ui(ss, ws, Gs, us, ns), !0)
      }
      setUIntArray(ss, ws) {
        return !!ss && (this._gl.uniform1uiv(ss, ws), !0)
      }
      setUIntArray2(ss, ws) {
        return !(!ss || ws.length % 2 !== 0) && (this._gl.uniform2uiv(ss, ws), !0)
      }
      setUIntArray3(ss, ws) {
        return !(!ss || ws.length % 3 !== 0) && (this._gl.uniform3uiv(ss, ws), !0)
      }
      setUIntArray4(ss, ws) {
        return !(!ss || ws.length % 4 !== 0) && (this._gl.uniform4uiv(ss, ws), !0)
      }
      setArray(ss, ws) {
        return !!ss && (!(ws.length < 1) && (this._gl.uniform1fv(ss, ws), !0))
      }
      setArray2(ss, ws) {
        return !(!ss || ws.length % 2 !== 0) && (this._gl.uniform2fv(ss, ws), !0)
      }
      setArray3(ss, ws) {
        return !(!ss || ws.length % 3 !== 0) && (this._gl.uniform3fv(ss, ws), !0)
      }
      setArray4(ss, ws) {
        return !(!ss || ws.length % 4 !== 0) && (this._gl.uniform4fv(ss, ws), !0)
      }
      setMatrices(ss, ws) {
        return !!ss && (this._gl.uniformMatrix4fv(ss, !1, ws), !0)
      }
      setMatrix3x3(ss, ws) {
        return !!ss && (this._gl.uniformMatrix3fv(ss, !1, ws), !0)
      }
      setMatrix2x2(ss, ws) {
        return !!ss && (this._gl.uniformMatrix2fv(ss, !1, ws), !0)
      }
      setFloat(ss, ws) {
        return !!ss && (this._gl.uniform1f(ss, ws), !0)
      }
      setFloat2(ss, ws, Gs) {
        return !!ss && (this._gl.uniform2f(ss, ws, Gs), !0)
      }
      setFloat3(ss, ws, Gs, us) {
        return !!ss && (this._gl.uniform3f(ss, ws, Gs, us), !0)
      }
      setFloat4(ss, ws, Gs, us, ns) {
        return !!ss && (this._gl.uniform4f(ss, ws, Gs, us, ns), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const ss = this._colorWrite;
          this._gl.colorMask(ss, ss, ss, ss)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(ss) {
        this.preventCacheWipeBetweenFrames && !ss || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), ss && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(ss, ws) {
        const Gs = this._gl;
        let us = Gs.NEAREST,
          ns = Gs.NEAREST,
          cs = !1;
        switch (ss) {
          case 11:
            us = Gs.LINEAR, ns = ws ? Gs.LINEAR_MIPMAP_NEAREST : Gs.LINEAR;
            break;
          case 3:
            us = Gs.LINEAR, cs = !0, ns = ws ? Gs.LINEAR_MIPMAP_LINEAR : Gs.LINEAR;
            break;
          case 8:
            cs = !0, us = Gs.NEAREST, ns = ws ? Gs.NEAREST_MIPMAP_LINEAR : Gs.NEAREST;
            break;
          case 4:
            us = Gs.NEAREST, ns = ws ? Gs.NEAREST_MIPMAP_NEAREST : Gs.NEAREST;
            break;
          case 5:
            us = Gs.NEAREST, ns = ws ? Gs.LINEAR_MIPMAP_NEAREST : Gs.LINEAR;
            break;
          case 6:
            cs = !0, us = Gs.NEAREST, ns = ws ? Gs.LINEAR_MIPMAP_LINEAR : Gs.LINEAR;
            break;
          case 7:
            us = Gs.NEAREST, ns = Gs.LINEAR;
            break;
          case 1:
            us = Gs.NEAREST, ns = Gs.NEAREST;
            break;
          case 9:
            us = Gs.LINEAR, ns = ws ? Gs.NEAREST_MIPMAP_NEAREST : Gs.NEAREST;
            break;
          case 10:
            cs = !0, us = Gs.LINEAR, ns = ws ? Gs.NEAREST_MIPMAP_LINEAR : Gs.NEAREST;
            break;
          case 2:
            us = Gs.LINEAR, ns = Gs.LINEAR;
            break;
          case 12:
            us = Gs.LINEAR, ns = Gs.NEAREST
        }
        return {
          min: ns,
          mag: us,
          hasMipMaps: cs
        }
      }
      _createTexture() {
        const ss = this._gl.createTexture();
        if (!ss) throw new Error("Unable to create texture");
        return ss
      }
      _createHardwareTexture() {
        return new qs.e(this._createTexture(), this._gl)
      }
      _createInternalTexture(ss, ws) {
        let Gs, us, ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          cs = !1,
          Es = 0,
          bs = 3,
          os = 5,
          Zs = !1,
          Us = 1,
          Ps = !1,
          xs = 0,
          qs = !1;
        void 0 !== ws && "object" === typeof ws ? (Gs = !!ws.generateMipMaps, cs = !!ws.createMipMaps, Es = void 0 === ws.type ? 0 : ws.type, bs = void 0 === ws.samplingMode ? 3 : ws.samplingMode, os = void 0 === ws.format ? 5 : ws.format, Zs = void 0 !== ws.useSRGBBuffer && ws.useSRGBBuffer, Us = ws.samples ?? 1, us = ws.label, Ps = !!ws.createMSAATexture, xs = ws.comparisonFunction || 0, qs = !!ws.isCube) : Gs = !!ws, Zs && (Zs = this._caps.supportSRGBBuffers && (this.Fx > 1 || this.isWebGPU)), (1 !== Es || this._caps.textureFloatLinearFiltering) && (2 !== Es || this._caps.textureHalfFloatLinearFiltering) || (bs = 1), 1 !== Es || this._caps.textureFloat || (Es = 0, Ks.c.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const Qs = (0, ls.g)(os),
          Ms = (0, ls.e)(os),
          Cs = this._gl,
          ms = new ks.d(this, ns),
          gs = ss.width || ss,
          rs = ss.height || ss,
          Ds = ss.depth || 0,
          ys = ss.layers || 0,
          Fs = this._getSamplingParameters(bs, (Gs || cs) && !Qs),
          zs = 0 !== ys ? Cs.TEXTURE_2D_ARRAY : 0 !== Ds ? Cs.TEXTURE_3D : qs ? Cs.TEXTURE_CUBE_MAP : Cs.TEXTURE_2D,
          Os = Qs ? this._getInternalFormatFromDepthTextureFormat(os, !0, Ms) : this._getRGBABufferInternalSizedFormat(Es, os, Zs),
          Is = Qs ? Ms ? Cs.DEPTH_STENCIL : Cs.DEPTH_COMPONENT : this._getInternalFormat(os),
          es = Qs ? this._getWebGLTextureTypeFromDepthTextureFormat(os) : this._getWebGLTextureType(Es);
        if (this._bindTextureDirectly(zs, ms), 0 !== ys) ms.is2DArray = !0, Cs.texImage3D(zs, 0, Os, gs, rs, ys, 0, Is, es, null);
        else if (0 !== Ds) ms.is3D = !0, Cs.texImage3D(zs, 0, Os, gs, rs, Ds, 0, Is, es, null);
        else if (qs) {
          ms.isCube = !0;
          for (let ss = 0; ss < 6; ss++) Cs.texImage2D(Cs.TEXTURE_CUBE_MAP_POSITIVE_X + ss, 0, Os, gs, rs, 0, Is, es, null)
        } else Cs.texImage2D(zs, 0, Os, gs, rs, 0, Is, es, null);
        if (Cs.texParameteri(zs, Cs.TEXTURE_MAG_FILTER, Fs.mag), Cs.texParameteri(zs, Cs.TEXTURE_MIN_FILTER, Fs.min), Cs.texParameteri(zs, Cs.TEXTURE_WRAP_S, Cs.CLAMP_TO_EDGE), Cs.texParameteri(zs, Cs.TEXTURE_WRAP_T, Cs.CLAMP_TO_EDGE), Qs && this.Fx > 1 && (0 === xs ? (Cs.texParameteri(zs, Cs.TEXTURE_COMPARE_FUNC, 515), Cs.texParameteri(zs, Cs.TEXTURE_COMPARE_MODE, Cs.NONE)) : (Cs.texParameteri(zs, Cs.TEXTURE_COMPARE_FUNC, xs), Cs.texParameteri(zs, Cs.TEXTURE_COMPARE_MODE, Cs.COMPARE_REF_TO_TEXTURE))), (Gs || cs) && this._gl.generateMipmap(zs), this._bindTextureDirectly(zs, null), ms._useSRGBBuffer = Zs, ms.baseWidth = gs, ms.baseHeight = rs, ms.width = gs, ms.height = rs, ms.depth = ys || Ds, ms.isReady = !0, ms.samples = Us, ms.generateMipMaps = Gs, ms.samplingMode = bs, ms.type = Es, ms.format = os, ms.label = us, ms.comparisonFunction = xs, this._internalTexturesCache.push(ms), Ps) {
          let ss;
          if (ss = (0, ls.g)(ms.format) ? this._setupFramebufferDepthAttachments((0, ls.e)(ms.format), 19 !== ms.format, ms.width, ms.height, Us, ms.format, !0) : this._createRenderBuffer(ms.width, ms.height, Us, -1, this._getRGBABufferInternalSizedFormat(ms.type, ms.format, ms._useSRGBBuffer), -1), !ss) throw new Error("Unable to create render buffer");
          ms._autoMSAAManagement = !0;
          let ws = ms._hardwareTexture;
          ws || (ws = ms._hardwareTexture = this._createHardwareTexture()), ws.addMSAARenderBuffer(ss)
        }
        return ms
      }
      _getUseSRGBBuffer(ss, ws) {
        return ss && this._caps.supportSRGBBuffers && (this.Fx > 1 || ws)
      }
      createTexture(ss, ws, Gs, us) {
        var ns = this;
        let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          bs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          os = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Zs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Us = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          Ps = arguments.length > 11 ? arguments[11] : void 0,
          xs = arguments.length > 12 ? arguments[12] : void 0,
          qs = arguments.length > 13 ? arguments[13] : void 0,
          Qs = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(ss, ws, Gs, us, cs, Es, Ks, (function() {
          for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
          return ns._prepareWebGLTexture(...ws, Zs)
        }), ((ss, ws, Gs, ns, cs, Es) => {
          const Ks = this._gl,
            bs = Gs.width === ss && Gs.height === ws;
          cs._creationFlags = qs ?? 0;
          const os = this._getTexImageParametersForCreateTexture(cs.format, cs._useSRGBBuffer);
          if (bs) return Ks.texImage2D(Ks.TEXTURE_2D, 0, os.internalFormat, os.format, os.type, Gs), !1;
          const Zs = this._caps.maxTextureSize;
          if (Gs.width > Zs || Gs.height > Zs || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = ss, this._workingCanvas.height = ws, this._workingContext.drawImage(Gs, 0, 0, Gs.width, Gs.height, 0, 0, ss, ws), Ks.texImage2D(Ks.TEXTURE_2D, 0, os.internalFormat, os.format, os.type, this._workingCanvas), cs.width = ss, cs.height = ws, !1);
          {
            const ss = new ks.d(this, 2);
            this._bindTextureDirectly(Ks.TEXTURE_2D, ss, !0), Ks.texImage2D(Ks.TEXTURE_2D, 0, os.internalFormat, os.format, os.type, Gs), this._rescaleTexture(ss, cs, us, os.format, (() => {
              this._releaseTexture(ss), this._bindTextureDirectly(Ks.TEXTURE_2D, cs, !0), Es()
            }))
          }
          return !0
        }), bs, os, Zs, Us, Ps, xs, Qs)
      }
      _getTexImageParametersForCreateTexture(ss, ws) {
        let Gs, us;
        return 1 === this.Fx ? (Gs = this._getInternalFormat(ss, ws), us = Gs) : (Gs = this._getInternalFormat(ss, !1), us = this._getRGBABufferInternalSizedFormat(0, ss, ws)), {
          internalFormat: us,
          format: Gs,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(ss, ws, Gs, us, ns) {}
      _unpackFlipY(ss) {
        this._unpackFlipYCached !== ss && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, ss ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = ss))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(ss) {
        return ss.isCube ? this._gl.TEXTURE_CUBE_MAP : ss.is3D ? this._gl.TEXTURE_3D : ss.is2DArray || ss.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = this._getTextureTarget(ws),
          ns = this._getSamplingParameters(ss, ws.useMipMaps || Gs);
        this._setTextureParameterInteger(us, this._gl.TEXTURE_MAG_FILTER, ns.mag, ws), this._setTextureParameterInteger(us, this._gl.TEXTURE_MIN_FILTER, ns.min), Gs && ns.hasMipMaps && (ws.generateMipMaps = !0, this._gl.generateMipmap(us)), this._bindTextureDirectly(us, null), ws.samplingMode = ss
      }
      updateTextureDimensions(ss, ws, Gs) {}
      updateTextureWrappingMode(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ns = this._getTextureTarget(ss);
        null !== ws && (this._setTextureParameterInteger(ns, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(ws), ss), ss._cachedWrapU = ws), null !== Gs && (this._setTextureParameterInteger(ns, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Gs), ss), ss._cachedWrapV = Gs), (ss.is2DArray || ss.is3D) && null !== us && (this._setTextureParameterInteger(ns, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(us), ss), ss._cachedWrapR = us), this._bindTextureDirectly(ns, null)
      }
      _uploadCompressedDataToTextureDirectly(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Ks = this._gl;
        let bs = Ks.TEXTURE_2D;
        if (ss.isCube && (bs = Ks.TEXTURE_CUBE_MAP_POSITIVE_X + cs), ss._useSRGBBuffer) switch (ws) {
          case 37492:
          case 36196:
            this._caps.etc2 ? ws = Ks.COMPRESSED_SRGB8_ETC2 : ss._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? ws = Ks.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : ss._useSRGBBuffer = !1;
            break;
          case 36492:
            ws = Ks.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            ws = Ks.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? ws = Ks.COMPRESSED_SRGB_S3TC_DXT1_EXT : ss._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? ws = Ks.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : ss._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? ws = Ks.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : ss._useSRGBBuffer = !1;
            break;
          default:
            ss._useSRGBBuffer = !1
        }
        if (ss.generateMipMaps) {
          const cs = ss._hardwareTexture;
          cs.memoryAllocated || (Ks.texStorage2D(ss.isCube ? Ks.TEXTURE_CUBE_MAP : Ks.TEXTURE_2D, Math.floor(Math.log2(Math.max(Gs, us))) + 1, ws, ss.width, ss.height), cs.memoryAllocated = !0), this._gl.compressedTexSubImage2D(bs, Es, 0, 0, Gs, us, ws, ns)
        } else this._gl.compressedTexImage2D(bs, Es, ws, Gs, us, 0, ns)
      }
      _uploadDataToTextureDirectly(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ns = arguments.length > 4 ? arguments[4] : void 0,
          cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Es = this._gl,
          Ks = this._getWebGLTextureType(ss.type),
          bs = this._getInternalFormat(ss.format),
          os = void 0 === ns ? this._getRGBABufferInternalSizedFormat(ss.type, ss.format, ss._useSRGBBuffer) : this._getInternalFormat(ns, ss._useSRGBBuffer);
        this._unpackFlipY(ss.invertY);
        let Zs = Es.TEXTURE_2D;
        ss.isCube && (Zs = Es.TEXTURE_CUBE_MAP_POSITIVE_X + Gs);
        const Us = Math.round(Math.log(ss.width) * Math.LOG2E),
          Ps = Math.round(Math.log(ss.height) * Math.LOG2E),
          xs = cs ? ss.width : Math.pow(2, Math.max(Us - us, 0)),
          qs = cs ? ss.height : Math.pow(2, Math.max(Ps - us, 0));
        Es.texImage2D(Zs, us, os, xs, qs, 0, bs, Ks, ws)
      }
      updateTextureData(ss, ws, Gs, us, ns, cs) {
        let Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          bs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const os = this._gl,
          Zs = this._getWebGLTextureType(ss.type),
          Us = this._getInternalFormat(ss.format);
        this._unpackFlipY(ss.invertY);
        let Ps = os.TEXTURE_2D,
          xs = os.TEXTURE_2D;
        ss.isCube && (xs = os.TEXTURE_CUBE_MAP_POSITIVE_X + Es, Ps = os.TEXTURE_CUBE_MAP), this._bindTextureDirectly(Ps, ss, !0), os.texSubImage2D(xs, Ks, Gs, us, ns, cs, Us, Zs, ws), bs && this._gl.generateMipmap(xs), this._bindTextureDirectly(Ps, null)
      }
      _uploadArrayBufferViewToTexture(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ns = this._gl,
          cs = ss.isCube ? ns.TEXTURE_CUBE_MAP : ns.TEXTURE_2D;
        this._bindTextureDirectly(cs, ss, !0), this._uploadDataToTextureDirectly(ss, ws, Gs, us), this._bindTextureDirectly(cs, null, !0)
      }
      _prepareWebGLTextureContinuation(ss, ws, Gs, us, ns) {
        const cs = this._gl;
        if (!cs) return;
        const Es = this._getSamplingParameters(ns, !Gs);
        cs.texParameteri(cs.TEXTURE_2D, cs.TEXTURE_MAG_FILTER, Es.mag), cs.texParameteri(cs.TEXTURE_2D, cs.TEXTURE_MIN_FILTER, Es.min), Gs || us || cs.generateMipmap(cs.TEXTURE_2D), this._bindTextureDirectly(cs.TEXTURE_2D, null), ws && ws.removePendingData(ss), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
        const Zs = this.getCaps().maxTextureSize,
          Us = Math.min(Zs, this.needPOTTextures ? (0, xs.e)(us.width, Zs) : us.width),
          Ps = Math.min(Zs, this.needPOTTextures ? (0, xs.e)(us.height, Zs) : us.height),
          qs = this._gl;
        qs && (ss._hardwareTexture ? (this._bindTextureDirectly(qs.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === ns || !!ns), ss.baseWidth = us.width, ss.baseHeight = us.height, ss.width = Us, ss.height = Ps, ss.isReady = !0, ss.type = -1 !== ss.type ? ss.type : 0, ss.format = -1 !== ss.format ? ss.format : os ?? (".jpg" !== ws || ss._useSRGBBuffer ? 5 : 4), Ks(Us, Ps, us, ws, ss, (() => {
          this._prepareWebGLTextureContinuation(ss, Gs, cs, Es, bs)
        })) || this._prepareWebGLTextureContinuation(ss, Gs, cs, Es, bs)) : Gs && Gs.removePendingData(ss))
      }
      _getInternalFormatFromDepthTextureFormat(ss, ws, Gs) {
        const us = this._gl;
        if (!ws) return us.STENCIL_INDEX8;
        let ns = Gs ? us.DEPTH_STENCIL : us.DEPTH_COMPONENT;
        return this.Fx > 1 ? 15 === ss ? ns = us.DEPTH_COMPONENT16 : 16 === ss ? ns = us.DEPTH_COMPONENT24 : 17 === ss || 13 === ss ? ns = Gs ? us.DEPTH24_STENCIL8 : us.DEPTH_COMPONENT24 : 14 === ss ? ns = us.DEPTH_COMPONENT32F : 18 === ss && (ns = Gs ? us.DEPTH32F_STENCIL8 : us.DEPTH_COMPONENT32F) : ns = us.DEPTH_COMPONENT16, ns
      }
      _getWebGLTextureTypeFromDepthTextureFormat(ss) {
        const ws = this._gl;
        let Gs = ws.UNSIGNED_INT;
        return 15 === ss ? Gs = ws.UNSIGNED_SHORT : 17 === ss || 13 === ss ? Gs = ws.UNSIGNED_INT_24_8 : 14 === ss ? Gs = ws.FLOAT : 18 === ss ? Gs = ws.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === ss && (Gs = ws.UNSIGNED_BYTE), Gs
      }
      _setupFramebufferDepthAttachments(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          cs = arguments.length > 5 ? arguments[5] : void 0,
          Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Ks = this._gl;
        cs = cs ?? (ss ? 13 : 14);
        const bs = this._getInternalFormatFromDepthTextureFormat(cs, ws, ss);
        return ss && ws ? this._createRenderBuffer(Gs, us, ns, Ks.DEPTH_STENCIL, bs, Es ? -1 : Ks.DEPTH_STENCIL_ATTACHMENT) : ws ? this._createRenderBuffer(Gs, us, ns, bs, bs, Es ? -1 : Ks.DEPTH_ATTACHMENT) : ss ? this._createRenderBuffer(Gs, us, ns, bs, bs, Es ? -1 : Ks.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(ss, ws, Gs, us, ns, cs) {
        let Es = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const Ks = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(Ks, ss, ws, Gs, us, ns, cs, Es)
      }
      _updateRenderBuffer(ss, ws, Gs, us, ns, cs, Es) {
        let Ks = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const bs = this._gl;
        return bs.bindRenderbuffer(bs.RENDERBUFFER, ss), us > 1 && bs.renderbufferStorageMultisample ? bs.renderbufferStorageMultisample(bs.RENDERBUFFER, us, cs, ws, Gs) : bs.renderbufferStorage(bs.RENDERBUFFER, ns, ws, Gs), -1 !== Es && bs.framebufferRenderbuffer(bs.FRAMEBUFFER, Es, bs.RENDERBUFFER, ss), Ks && bs.bindRenderbuffer(bs.RENDERBUFFER, null), ss
      }
      _releaseTexture(ss) {
        this._deleteTexture(ss._hardwareTexture), this.unbindAllTextures();
        const ws = this._internalTexturesCache.indexOf(ss); - 1 !== ws && this._internalTexturesCache.splice(ws, 1), ss._lodTextureHigh && ss._lodTextureHigh.dispose(), ss._lodTextureMid && ss._lodTextureMid.dispose(), ss._lodTextureLow && ss._lodTextureLow.dispose(), ss._irradianceTexture && ss._irradianceTexture.dispose()
      }
      _deleteTexture(ss) {
        ss?.release()
      }
      _setProgram(ss) {
        this._currentProgram !== ss && ((0, ns.m)(ss, this._gl), this._currentProgram = ss)
      }
      bindSamplers(ss) {
        const ws = ss.getPipelineContext();
        this._setProgram(ws.program);
        const Gs = ss.getSamplers();
        for (let us = 0; us < Gs.length; us++) {
          const ws = ss.getUniform(Gs[us]);
          ws && (this._boundUniforms[us] = ws)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ns = !1;
        const cs = ws && ws._associatedChannel > -1;
        Gs && cs && (this._activeChannel = ws._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== ws || us) {
          if (this._activateCurrentTexture(), ws && ws.isMultiview) throw Ks.c.Error(["_bindTextureDirectly called with a multiview texture!", ss, ws]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(ss, ws?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = ws, ws && (ws._associatedChannel = this._activeChannel)
        } else Gs && (ns = !0, this._activateCurrentTexture());
        return cs && !Gs && this._bindSamplerUniformToChannel(ws._associatedChannel, this._activeChannel), ns
      }
      _bindTexture(ss, ws, Gs) {
        if (void 0 === ss) return;
        ws && (ws._associatedChannel = ss), this._activeChannel = ss;
        const us = ws ? this._getTextureTarget(ws) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(us, ws)
      }
      unbindAllTextures() {
        for (let ss = 0; ss < this._maxSimultaneousTextures; ss++) this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Fx > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(ss, ws, Gs, us) {
        void 0 !== ss && (ws && (this._boundUniforms[ss] = ws), this._setTexture(ss, Gs))
      }
      _bindSamplerUniformToChannel(ss, ws) {
        const Gs = this._boundUniforms[ss];
        Gs && Gs._currentState !== ws && (this._gl.uniform1i(Gs, ws), Gs._currentState = ws)
      }
      _getTextureWrapMode(ss) {
        switch (ss) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(ss, ws) {
        let Gs, us = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!ws) return null != this._boundTexturesCache[ss] && (this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Fx > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (ws.video) {
          this._activeChannel = ss;
          const Gs = ws.getInternalTexture();
          Gs && (Gs._associatedChannel = ss), ws.update()
        } else if (4 === ws.delayLoadState) return ws.delayLoad(), !1;
        Gs = ns ? ws.depthStencilTexture : ws.isReady() ? ws.getInternalTexture() : ws.isCube ? this.emptyCubeTexture : ws.is3D ? this.emptyTexture3D : ws.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !us && Gs && (Gs._associatedChannel = ss);
        let cs = !0;
        this._boundTexturesCache[ss] === Gs && (us || this._bindSamplerUniformToChannel(Gs._associatedChannel, ss), cs = !1), this._activeChannel = ss;
        const Es = this._getTextureTarget(Gs);
        if (cs && this._bindTextureDirectly(Es, Gs, us), Gs && !Gs.isMultiview) {
          if (Gs.isCube && Gs._cachedCoordinatesMode !== ws.coordinatesMode) {
            Gs._cachedCoordinatesMode = ws.coordinatesMode;
            const ss = 3 !== ws.coordinatesMode && 5 !== ws.coordinatesMode ? 1 : 0;
            ws.wrapU = ss, ws.wrapV = ss
          }
          Gs._cachedWrapU !== ws.wrapU && (Gs._cachedWrapU = ws.wrapU, this._setTextureParameterInteger(Es, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(ws.wrapU), Gs)), Gs._cachedWrapV !== ws.wrapV && (Gs._cachedWrapV = ws.wrapV, this._setTextureParameterInteger(Es, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(ws.wrapV), Gs)), Gs.is3D && Gs._cachedWrapR !== ws.wrapR && (Gs._cachedWrapR = ws.wrapR, this._setTextureParameterInteger(Es, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(ws.wrapR), Gs)), this._setAnisotropicLevel(Es, Gs, ws.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(ss, ws, Gs, us) {
        if (void 0 !== ss && ws) {
          this._textureUnits && this._textureUnits.length === Gs.length || (this._textureUnits = new Int32Array(Gs.length));
          for (let ws = 0; ws < Gs.length; ws++) {
            const us = Gs[ws].getInternalTexture();
            us ? (this._textureUnits[ws] = ss + ws, us._associatedChannel = ss + ws) : this._textureUnits[ws] = -1
          }
          this._gl.uniform1iv(ws, this._textureUnits);
          for (let ss = 0; ss < Gs.length; ss++) this._setTexture(this._textureUnits[ss], Gs[ss], !0)
        }
      }
      _setAnisotropicLevel(ss, ws, Gs) {
        const us = this._caps.textureAnisotropicFilterExtension;
        11 !== ws.samplingMode && 3 !== ws.samplingMode && 2 !== ws.samplingMode && (Gs = 1), us && ws._cachedAnisotropicFilteringLevel !== Gs && (this._setTextureParameterFloat(ss, us.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(Gs, this._caps.maxAnisotropy), ws), ws._cachedAnisotropicFilteringLevel = Gs)
      }
      _setTextureParameterFloat(ss, ws, Gs, us) {
        this._bindTextureDirectly(ss, us, !0, !0), this._gl.texParameterf(ss, ws, Gs)
      }
      _setTextureParameterInteger(ss, ws, Gs, us) {
        us && this._bindTextureDirectly(ss, us, !0, !0), this._gl.texParameteri(ss, ws, Gs)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let ss = 0; ss < this._caps.maxVertexAttribs; ss++) this.disableAttributeByIndex(ss)
        } else
          for (let ss = 0, ws = this._vertexAttribArraysEnabled.length; ss < ws; ss++) ss >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[ss] || this.disableAttributeByIndex(ss)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, bs.i)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, ns.A)(this._gl)
      }
      attachContextLostEvent(ss) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", ss, !1)
      }
      attachContextRestoredEvent(ss) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", ss, !1)
      }
      getError() {
        return this._gl.getError()
      }
      _canRenderToFloatFramebuffer() {
        return this._webGLVersion > 1 ? this._caps.colorBufferFloat : this._canRenderToFramebuffer(1)
      }
      _canRenderToHalfFloatFramebuffer() {
        return this._webGLVersion > 1 ? this._caps.colorBufferFloat : this._canRenderToFramebuffer(2)
      }
      _canRenderToFramebuffer(ss) {
        const ws = this._gl;
        for (; ws.getError() !== ws.NO_ERROR;);
        let Gs = !0;
        const us = ws.createTexture();
        ws.bindTexture(ws.TEXTURE_2D, us), ws.texImage2D(ws.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(ss), 1, 1, 0, ws.RGBA, this._getWebGLTextureType(ss), null), ws.texParameteri(ws.TEXTURE_2D, ws.TEXTURE_MIN_FILTER, ws.NEAREST), ws.texParameteri(ws.TEXTURE_2D, ws.TEXTURE_MAG_FILTER, ws.NEAREST);
        const ns = ws.createFramebuffer();
        ws.bindFramebuffer(ws.FRAMEBUFFER, ns), ws.framebufferTexture2D(ws.FRAMEBUFFER, ws.COLOR_ATTACHMENT0, ws.TEXTURE_2D, us, 0);
        const cs = ws.checkFramebufferStatus(ws.FRAMEBUFFER);
        if (Gs = Gs && cs === ws.FRAMEBUFFER_COMPLETE, Gs = Gs && ws.getError() === ws.NO_ERROR, Gs && (ws.clear(ws.COLOR_BUFFER_BIT), Gs = Gs && ws.getError() === ws.NO_ERROR), Gs) {
          ws.bindFramebuffer(ws.FRAMEBUFFER, null);
          const ss = ws.RGBA,
            us = ws.UNSIGNED_BYTE,
            ns = new Uint8Array(4);
          ws.readPixels(0, 0, 1, 1, ss, us, ns), Gs = Gs && ws.getError() === ws.NO_ERROR
        }
        for (ws.deleteTexture(us), ws.deleteFramebuffer(ns), ws.bindFramebuffer(ws.FRAMEBUFFER, null); !Gs && ws.getError() !== ws.NO_ERROR;);
        return Gs
      }
      _getWebGLTextureType(ss) {
        if (1 === this._webGLVersion) {
          switch (ss) {
            case 1:
              return this._gl.FLOAT;
            case 2:
              return this._gl.HALF_FLOAT_OES;
            case 0:
              return this._gl.UNSIGNED_BYTE;
            case 8:
              return this._gl.UNSIGNED_SHORT_4_4_4_4;
            case 9:
              return this._gl.UNSIGNED_SHORT_5_5_5_1;
            case 10:
              return this._gl.UNSIGNED_SHORT_5_6_5
          }
          return this._gl.UNSIGNED_BYTE
        }
        switch (ss) {
          case 3:
            return this._gl.BYTE;
          case 0:
            return this._gl.UNSIGNED_BYTE;
          case 4:
            return this._gl.SHORT;
          case 5:
            return this._gl.UNSIGNED_SHORT;
          case 6:
            return this._gl.INT;
          case 7:
            return this._gl.UNSIGNED_INT;
          case 1:
            return this._gl.FLOAT;
          case 2:
            return this._gl.HALF_FLOAT;
          case 8:
            return this._gl.UNSIGNED_SHORT_4_4_4_4;
          case 9:
            return this._gl.UNSIGNED_SHORT_5_5_5_1;
          case 10:
            return this._gl.UNSIGNED_SHORT_5_6_5;
          case 11:
            return this._gl.UNSIGNED_INT_2_10_10_10_REV;
          case 12:
            return this._gl.UNSIGNED_INT_24_8;
          case 13:
            return this._gl.UNSIGNED_INT_10F_11F_11F_REV;
          case 14:
            return this._gl.UNSIGNED_INT_5_9_9_9_REV;
          case 15:
            return this._gl.FLOAT_32_UNSIGNED_INT_24_8_REV
        }
        return this._gl.UNSIGNED_BYTE
      }
      _getInternalFormat(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = ws ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (ss) {
          case 0:
            Gs = this._gl.ALPHA;
            break;
          case 1:
            Gs = this._gl.LUMINANCE;
            break;
          case 2:
            Gs = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            Gs = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            Gs = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            Gs = ws ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            Gs = ws ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (ss) {
          case 8:
            Gs = this._gl.RED_INTEGER;
            break;
          case 9:
            Gs = this._gl.RG_INTEGER;
            break;
          case 10:
            Gs = this._gl.RGB_INTEGER;
            break;
          case 11:
            Gs = this._gl.RGBA_INTEGER
        }
        return Gs
      }
      _getRGBABufferInternalSizedFormat(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== ws) switch (ws) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return Gs ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (ss) {
          case 3:
            switch (ws) {
              case 6:
                return this._gl.R8_SNORM;
              case 7:
                return this._gl.RG8_SNORM;
              case 4:
                return this._gl.RGB8_SNORM;
              case 8:
                return this._gl.R8I;
              case 9:
                return this._gl.RG8I;
              case 10:
                return this._gl.RGB8I;
              case 11:
                return this._gl.RGBA8I;
              default:
                return this._gl.RGBA8_SNORM
            }
          case 0:
            switch (ws) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return Gs ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return Gs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
              case 8:
                return this._gl.R8UI;
              case 9:
                return this._gl.RG8UI;
              case 10:
                return this._gl.RGB8UI;
              case 11:
                return this._gl.RGBA8UI;
              case 0:
                return this._gl.ALPHA;
              case 1:
                return this._gl.LUMINANCE;
              case 2:
                return this._gl.LUMINANCE_ALPHA;
              default:
                return this._gl.RGBA8
            }
          case 4:
            switch (ws) {
              case 8:
                return this._gl.R16I;
              case 36760:
                return this._gl.R16_SNORM_EXT;
              case 36761:
                return this._gl.RG16_SNORM_EXT;
              case 36762:
                return this._gl.RGB16_SNORM_EXT;
              case 36763:
                return this._gl.RGBA16_SNORM_EXT;
              case 9:
                return this._gl.RG16I;
              case 10:
                return this._gl.RGB16I;
              default:
                return this._gl.RGBA16I
            }
          case 5:
            switch (ws) {
              case 8:
                return this._gl.R16UI;
              case 33322:
                return this._gl.R16_EXT;
              case 33324:
                return this._gl.RG16_EXT;
              case 32852:
                return this._gl.RGB16_EXT;
              case 32859:
                return this._gl.RGBA16_EXT;
              case 9:
                return this._gl.RG16UI;
              case 10:
                return this._gl.RGB16UI;
              default:
                return this._gl.RGBA16UI
            }
          case 6:
            switch (ws) {
              case 8:
                return this._gl.R32I;
              case 9:
                return this._gl.RG32I;
              case 10:
                return this._gl.RGB32I;
              default:
                return this._gl.RGBA32I
            }
          case 7:
            switch (ws) {
              case 8:
                return this._gl.R32UI;
              case 9:
                return this._gl.RG32UI;
              case 10:
                return this._gl.RGB32UI;
              default:
                return this._gl.RGBA32UI
            }
          case 1:
            switch (ws) {
              case 6:
                return this._gl.R32F;
              case 7:
                return this._gl.RG32F;
              case 4:
                return this._gl.RGB32F;
              default:
                return this._gl.RGBA32F
            }
          case 2:
            switch (ws) {
              case 6:
                return this._gl.R16F;
              case 7:
                return this._gl.RG16F;
              case 4:
                return this._gl.RGB16F;
              default:
                return this._gl.RGBA16F
            }
          case 10:
            return this._gl.RGB565;
          case 13:
            return this._gl.R11F_G11F_B10F;
          case 14:
            return this._gl.RGB9_E5;
          case 8:
            return this._gl.RGBA4;
          case 9:
            return this._gl.RGB5_A1;
          case 11:
            switch (ws) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return Gs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(ss, ws, Gs, us) {
        let ns = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const bs = ns ? 4 : 3,
          os = ns ? this._gl.RGBA : this._gl.RGB,
          Zs = Gs * us * bs;
        if (Es) {
          if (Es.length < Zs) return Ks.c.Error(`Data buffer is too small to store the read pixels (${Es.length} should be more than ${Zs})`), Promise.resolve(Es)
        } else Es = new Uint8Array(Zs);
        return cs && this.flushFramebuffer(), this._gl.readPixels(ss, ws, Gs, us, os, this._gl.UNSIGNED_BYTE, Es), Promise.resolve(Es)
      }
      static get IsSupportedAsync() {
        return Promise.resolve(this.isSupported())
      }
      static get IsSupported() {
        return this.isSupported()
      }
      static isSupported() {
        if (null !== this._HasMajorPerformanceCaveat) return !this._HasMajorPerformanceCaveat;
        if (null === this._IsSupported) try {
          const ss = cs.c._CreateCanvas(1, 1),
            ws = ss.getContext("webgl") || ss.getContext("experimental-webgl");
          this._IsSupported = null != ws && !!globalThis.WebGLRenderingContext
        } catch (ss) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const ss = cs.c._CreateCanvas(1, 1),
            ws = ss.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || ss.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !ws
        } catch (ss) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    gs._TempClearColorUint32 = new Uint32Array(4), gs._TempClearColorInt32 = new Int32Array(4), gs._TempClearColorFloat32 = new Float32Array(4), gs.ExceptionList = [{
      key: "Chrome/63.0",
      capture: "63\\.0\\.3239\\.(\\d+)",
      captureConstraint: 108,
      targets: ["uniformBuffer"]
    }, {
      key: "Firefox/58",
      capture: null,
      captureConstraint: null,
      targets: ["uniformBuffer"]
    }, {
      key: "Firefox/59",
      capture: null,
      captureConstraint: null,
      targets: ["uniformBuffer"]
    }, {
      key: "Chrome/72.+?Mobile",
      capture: null,
      captureConstraint: null,
      targets: ["vao"]
    }, {
      key: "Chrome/73.+?Mobile",
      capture: null,
      captureConstraint: null,
      targets: ["vao"]
    }, {
      key: "Chrome/74.+?Mobile",
      capture: null,
      captureConstraint: null,
      targets: ["vao"]
    }, {
      key: "Mac OS.+Chrome/71",
      capture: null,
      captureConstraint: null,
      targets: ["vao"]
    }, {
      key: "Mac OS.+Chrome/72",
      capture: null,
      captureConstraint: null,
      targets: ["vao"]
    }, {
      key: "Mac OS.+Chrome",
      capture: null,
      captureConstraint: null,
      targets: ["uniformBuffer"]
    }, {
      key: "Chrome/12\\d\\..+?Mobile",
      capture: null,
      captureConstraint: null,
      targets: ["uniformBuffer"]
    }, {
      key: ".*AppleWebKit.*(15.4).*Safari",
      capture: null,
      captureConstraint: null,
      targets: ["antialias", "maxMSAASamples"]
    }, {
      key: ".*(15.4).*AppleWebKit.*Safari",
      capture: null,
      captureConstraint: null,
      targets: ["antialias", "maxMSAASamples"]
    }], gs._ConcatenateShader = Qs.e, gs._IsSupported = null, gs._HasMajorPerformanceCaveat = null
  },
  44701: (ss, ws, Gs) => {
    var us;
    Gs.d(ws, {
        e: () => ns
      }),
      function(ss) {
        ss[ss.PointerMove = 0] = "PointerMove", ss[ss.PointerDown = 1] = "PointerDown", ss[ss.PointerUp = 2] = "PointerUp"
      }(us || (us = {}));
    class ns {}
    ns.DOM_DELTA_PIXEL = 0, ns.DOM_DELTA_LINE = 1, ns.DOM_DELTA_PAGE = 2
  },
  44695: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      e: () => cs,
      f: () => ns
    });
    class us {}
    us.KEYDOWN = 1, us.KEYUP = 2;
    class ns {
      constructor(ss, ws) {
        this.type = ss, this.event = ws
      }
    }
    class cs extends ns {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(ss) {
        this.skipOnKeyboardObservable = ss
      }
      constructor(ss, ws) {
        super(ss, ws), this.type = ss, this.event = ws, this.skipOnKeyboardObservable = !1
      }
    }
  },
  44687: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      f: () => Es,
      h: () => Ks
    });
    var us = Gs(41092);
    class ns {}
    ns.POINTERDOWN = 1, ns.POINTERUP = 2, ns.POINTERMOVE = 4, ns.POINTERWHEEL = 8, ns.POINTERPICK = 16, ns.POINTERTAP = 32, ns.POINTERDOUBLETAP = 64;
    class cs {
      constructor(ss, ws) {
        this.type = ss, this.event = ws
      }
    }
    class Es extends cs {
      constructor(ss, ws, Gs, ns) {
        super(ss, ws), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new us.m(Gs, ns)
      }
    }
    class Ks extends cs {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(ss, ws), this._pickInfo = Gs, this._inputManager = us
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  44713: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      static CompareLightsPriority(ss, ws) {
        return ss.shadowEnabled !== ws.shadowEnabled ? (ws.shadowEnabled ? 1 : 0) - (ss.shadowEnabled ? 1 : 0) : ws.renderPriority - ss.renderPriority
      }
    }
    us.FALLOFF_DEFAULT = 0, us.FALLOFF_PHYSICAL = 1, us.FALLOFF_GLTF = 2, us.FALLOFF_STANDARD = 3, us.LIGHTMAP_DEFAULT = 0, us.LIGHTMAP_SPECULAR = 1, us.LIGHTMAP_SHADOWSONLY = 2, us.INTENSITYMODE_AUTOMATIC = 0, us.INTENSITYMODE_LUMINOUSPOWER = 1, us.INTENSITYMODE_LUMINOUSINTENSITY = 2, us.INTENSITYMODE_ILLUMINANCE = 3, us.INTENSITYMODE_LUMINANCE = 4, us.LIGHTTYPEID_POINTLIGHT = 0, us.LIGHTTYPEID_DIRECTIONALLIGHT = 1, us.LIGHTTYPEID_SPOTLIGHT = 2, us.LIGHTTYPEID_HEMISPHERICLIGHT = 3, us.LIGHTTYPEID_RECT_AREALIGHT = 4, us.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  44356: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es
    });
    var us, ns = Gs(41119),
      cs = Gs(44358);
    ! function(ss) {
      ss[ss.Unknown = 0] = "Unknown", ss[ss.Url = 1] = "Url", ss[ss.Temp = 2] = "Temp", ss[ss.Raw = 3] = "Raw", ss[ss.Dynamic = 4] = "Dynamic", ss[ss.RenderTarget = 5] = "RenderTarget", ss[ss.MultiRenderTarget = 6] = "MultiRenderTarget", ss[ss.Cube = 7] = "Cube", ss[ss.CubeRaw = 8] = "CubeRaw", ss[ss.CubePrefiltered = 9] = "CubePrefiltered", ss[ss.Raw3D = 10] = "Raw3D", ss[ss.Raw2DArray = 11] = "Raw2DArray", ss[ss.DepthStencil = 12] = "DepthStencil", ss[ss.CubeRawRGBD = 13] = "CubeRawRGBD", ss[ss.Depth = 14] = "Depth", ss[ss.External = 15] = "External"
    }(us || (us = {}));
    class Es extends cs.e {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(ss) {
        this._useMipMaps = ss
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(ss) {
        this._uniqueId = ss
      }
      NP() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new ns.b, this.onErrorObservable = new ns.b, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = ss, this._source = ws, this._uniqueId = Es._Counter++, Gs || (this._hardwareTexture = ss._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, ss, ws, Gs), this.width = ss, this.height = ws, this.depth = Gs, this.baseWidth = ss, this.baseHeight = ws, this.baseDepth = Gs, this._size = ss * ws * Gs
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const ss = this.onRebuildCallback(this),
            ws = ws => {
              ws._swapAndDie(this, !1), this.isReady = ss.isReady
            };
          return void(ss.isAsync ? ss.proxy.then(ws) : ws(ss.proxy))
        }
        let ss;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(ss = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (ss => {
              ss._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (ss = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), ss._swapAndDie(this, !1), this._bufferViewArray)
              for (let ss = 0; ss < this._bufferViewArray.length; ss++) {
                const ws = this._bufferViewArray[ss];
                ws && this._engine.updateRawTexture(this, ws, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, ss)
              }
            this.isReady = !0;
            break;
          case 10:
            ss = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), ss._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (ss = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), ss._swapAndDie(this, !1), this._bufferViewArray)
              for (let ss = 0; ss < this._bufferViewArray.length; ss++) {
                const ws = this._bufferViewArray[ss];
                ws && this._engine.updateRawTexture2DArray(this, ws, this.format, this.invertY, this._compression, this.type, ss)
              }
            this.isReady = !0;
            break;
          case 4:
            ss = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), ss._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(ss = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              ss._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            ss = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), ss._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return ss = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (ss => {
              ss && ss._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(ss._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(ss._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), ss._hardwareTexture = this._hardwareTexture, ss._setUniqueId(Es._Counter++), ws && (ss._isRGBD = this._isRGBD), this._lodTextureHigh && (ss._lodTextureHigh && ss._lodTextureHigh.dispose(), ss._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (ss._lodTextureMid && ss._lodTextureMid.dispose(), ss._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (ss._lodTextureLow && ss._lodTextureLow.dispose(), ss._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (ss._irradianceTexture && ss._irradianceTexture.dispose(), ss._irradianceTexture = this._irradianceTexture);
        const Gs = this._engine.getLoadedTexturesCache();
        let us = Gs.indexOf(this); - 1 !== us && Gs.splice(us, 1), us = Gs.indexOf(ss), -1 === us && Gs.push(ss)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    Es._Counter = 0
  },
  44446: (ss, ws, Gs) => {
    function us(ss) {
      return 13 === ss || 14 === ss || 15 === ss || 16 === ss || 17 === ss || 18 === ss || 19 === ss
    }

    function ns(ss) {
      return 8 === ss || 9 === ss || 10 === ss || 11 === ss
    }

    function cs(ss) {
      return 0 === ss || 5 === ss || 7 === ss || 11 === ss
    }

    function Es(ss) {
      return 13 === ss || 17 === ss || 18 === ss || 19 === ss
    }
    Gs.d(ws, {
      e: () => Es,
      g: () => us,
      k: () => ns,
      n: () => cs
    })
  },
  44358: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(ss) {
        this._cachedWrapU = ss
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(ss) {
        this._cachedWrapV = ss
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(ss) {
        this._cachedWrapR = ss
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(ss) {
        this._cachedAnisotropicFilteringLevel = ss
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(ss) {
        this._comparisonFunction = ss
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(ss) {
        this._useMipMaps = ss
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = ss, this._cachedWrapV = ws, this._cachedWrapR = Gs, this._cachedAnisotropicFilteringLevel = us, this.samplingMode = ns, this._comparisonFunction = cs, this
      }
      compareSampler(ss) {
        return this._cachedWrapU === ss._cachedWrapU && this._cachedWrapV === ss._cachedWrapV && this._cachedWrapR === ss._cachedWrapR && this._cachedAnisotropicFilteringLevel === ss._cachedAnisotropicFilteringLevel && this.samplingMode === ss.samplingMode && this._comparisonFunction === ss._comparisonFunction && this._useMipMaps === ss._useMipMaps
      }
    }
  },
  44629: (ss, ws, Gs) => {
    function us(ss) {
      ss.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    Gs.d(ws, {
      d: () => us
    })
  },
  44420: (ss, ws, Gs) => {
    function us(ss) {
      return void 0 === ss.getPipelineContext
    }
    Gs.d(ws, {
      b: () => us
    })
  },
  44823: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(44398);
    class ns {
      static GetEffect(ss) {
        return void 0 === ss.getPipelineContext ? ss.effect : ss
      }
      constructor(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = ss.createDrawContext(), ws && (this.materialContext = ss.createMaterialContext())
      }
      setEffect(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        Gs || this.effect === ss || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = ss, void 0 !== ws && (this.defines = ws), Gs && this.drawContext?.reset()
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const ws = this.effect;
          ss ? ws.dispose() : us.b.SetImmediate((() => {
            ws.NP().onEndFrameObservable.addOnce((() => {
              ws.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  44382: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Us,
      g: () => xs,
      i: () => os,
      m: () => Zs
    });
    var us = Gs(44384),
      ns = Gs(44386),
      cs = Gs(44377),
      Es = Gs(42727),
      Ks = Gs(44394),
      bs = Gs(44389);

    function os(ss, ws) {
      return (0, ns.D)(ws).cachedPipelines[ss]
    }

    function Zs(ss) {
      const ws = ss._name,
        Gs = ss.context;
      if (ws && Gs) {
        const ss = (0, ns.D)(Gs),
          us = ss.cachedPipelines[ws];
        us?.dispose(), delete ss.cachedPipelines[ws]
      }
    }

    function Us(ss, ws, Gs, ns, cs, Es, bs) {
      let os, Zs;
      const Us = (0, us.i)() ? Es?.getHostDocument() : null;
      os = "string" === typeof ws ? ws : "string" === typeof ws.vertexSource ? "source:" + ws.vertexSource : "string" === typeof ws.vertexElement ? Us?.getElementById(ws.vertexElement) || ws.vertexElement : ws.vertex || ws, Zs = "string" === typeof ws ? ws : "string" === typeof ws.fragmentSource ? "source:" + ws.fragmentSource : "string" === typeof ws.fragmentElement ? Us?.getElementById(ws.fragmentElement) || ws.fragmentElement : ws.fragment || ws;
      const xs = [void 0, void 0],
        qs = () => {
          if (xs[0] && xs[1]) {
            const [us, os] = xs;
            (0, Ks.e)(ss), (0, Ks.j)(us, ss, ((us, Zs) => {
              bs && (bs._vertexSourceCodeBeforeMigration = Zs), Gs && (us = Gs("vertex", us)), ss.isFragment = !0, (0, Ks.j)(os, ss, ((Es, os) => {
                bs && (bs._fragmentSourceCodeBeforeMigration = os), Gs && (Es = Gs("fragment", Es));
                const Zs = (0, Ks.d)(us, Es, ss);
                ss = null;
                const Us = function(ss, ws, Gs, us) {
                  if (Gs) {
                    return {
                      vertexSourceCode: (1 === us ? "//" : "") + "#define SHADER_NAME vertex:" + (Gs.vertexElement || Gs.vertex || Gs.spectorName || Gs) + "\n" + ss,
                      fragmentSourceCode: (1 === us ? "//" : "") + "#define SHADER_NAME fragment:" + (Gs.fragmentElement || Gs.fragment || Gs.spectorName || Gs) + "\n" + ws
                    }
                  }
                  return {
                    vertexSourceCode: ss,
                    fragmentSourceCode: ws
                  }
                }(Zs.vertexCode, Zs.fragmentCode, ws, cs);
                ns?.(Us.vertexSourceCode, Us.fragmentSourceCode)
              }), Es)
            }), Es)
          }
        };
      Ps(os, "Vertex", "", (ss => {
        bs && (bs._rawVertexSourceCode = ss), xs[0] = ss, qs()
      }), cs), Ps(Zs, "Fragment", "Pixel", (ss => {
        bs && (bs._rawFragmentSourceCode = ss), xs[1] = ss, qs()
      }), cs)
    }

    function Ps(ss, ws, Gs, ns, Es, Ks) {
      if ("undefined" !== typeof HTMLElement && ss instanceof HTMLElement) {
        return void ns((0, us.e)(ss))
      }
      if ("source:" === ss.substring(0, 7)) return void ns(ss.substring(7));
      if ("base64:" === ss.substring(0, 7)) {
        return void ns(window.atob(ss.substring(7)))
      }
      const os = cs.e.GetShadersStore(Es);
      if (os[ss + ws + "Shader"]) return void ns(os[ss + ws + "Shader"]);
      if (Gs && os[ss + Gs + "Shader"]) return void ns(os[ss + Gs + "Shader"]);
      let Zs;
      if (Zs = "." === ss[0] || "/" === ss[0] || ss.indexOf("http") > -1 ? ss : cs.e.GetShadersRepository(Es) + ss, !(Ks = Ks || bs.i)) throw new Error("loadFileInjection is not defined");
      Ks(Zs + "." + ws.toLowerCase() + ".fx", ns)
    }
    const xs = (ss, ws, Gs, us) => {
      try {
        const cs = ss.context ? (0, ns.D)(ss.context) : null;
        cs && (cs.disableParallelShaderCompile = ss.disableParallelCompilation);
        const Es = ss.existingPipelineContext || ws(ss.shaderProcessingContext);
        return Es._name = ss.name, ss.name && cs && (cs.cachedPipelines[ss.name] = Es), Gs(Es, ss.vertex, ss.fragment, !!ss.createAsRaw, "", "", ss.rebuildRebind, ss.defines, ss.transformFeedbackVaryings, "", (() => {
          us(Es, (() => {
            ss.onRenderingStateCompiled?.(Es)
          }))
        })), Es
      } catch (cs) {
        throw Es.c.Error("Error compiling effect"), cs
      }
    }
  },
  44368: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs
    });
    var us = Gs(41119),
      ns = Gs(42727),
      cs = Gs(44377),
      Es = Gs(44382),
      Ks = Gs(44398);
    class bs {
      static get ShadersRepository() {
        return cs.e.ShadersRepository
      }
      static set ShadersRepository(ss) {
        cs.e.ShadersRepository = ss
      }
      get IH() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new us.b), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ss, ws, Gs) {
        let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          cs = arguments.length > 4 ? arguments[4] : void 0,
          Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Zs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Us = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Ps = arguments.length > 9 ? arguments[9] : void 0,
          xs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          qs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          ks = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new us.b, this.onErrorObservable = new us.b, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = ss, this._key = xs;
        const Qs = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let Ms;
        if (ws.attributes) {
          const ss = ws;
          if (this._engine = Gs, this._attributesNames = ss.attributes, this._uniformsNames = ss.uniformsNames.concat(ss.samplers), this._samplerList = ss.samplers.slice(), this.defines = ss.defines, this.onError = ss.onError, this.onCompiled = ss.onCompiled, this._fallbacks = ss.fallbacks, this._indexParameters = ss.indexParameters, this._transformFeedbackVaryings = ss.transformFeedbackVaryings || null, this._multiTarget = !!ss.multiTarget, this._shaderLanguage = ss.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!ss.disableParallelShaderCompilation, ss.uniformBuffersNames) {
            this._uniformBuffersNamesList = ss.uniformBuffersNames.slice();
            for (let ws = 0; ws < ss.uniformBuffersNames.length; ws++) this._uniformBuffersNames[ss.uniformBuffersNames[ws]] = ws
          }
          this._processFinalCode = ss.processFinalCode ?? null, this._processCodeAfterIncludes = ss.processCodeAfterIncludes ?? void 0, ks = ss.extraInitializationsAsync, Ms = ss.existingPipelineContext
        } else this._engine = cs, this.defines = null == Ks ? "" : Ks, this._uniformsNames = Gs.concat(ns), this._samplerList = ns ? ns.slice() : [], this._attributesNames = ws, this._uniformBuffersNamesList = [], this._shaderLanguage = qs, this.onError = Us, this.onCompiled = Zs, this._indexParameters = Ps, this._fallbacks = os;
        "WEBGL2" === this._engine.shaderPlatformName && (Ms = (0, Es.i)(Qs, this._engine._gl) ?? Ms), this._attributeLocationByName = {}, this.uniqueId = bs._UniqueIdSeed++, Ms ? (this._pipelineContext = Ms, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, ks).catch((ss => {
          const ws = ss?.message ?? String(ss),
            Gs = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${ws}`);
          ss && "string" === typeof ss.stack && (Gs.stack = `${Gs.message}\nCaused by: ${ss.stack}`), this._processCompilationErrors(Gs)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.IH || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          us = arguments.length > 3 ? arguments[3] : void 0;
        us && await us(), this._processingContext = Gs || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const ns = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: ss ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: cs.e.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: cs.e.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          qJs: this._engine.qJs,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, Es.c)(ns, this.name, this._processFinalCode, ((ss, Gs) => {
          this._vertexSourceCode = ss, this._fragmentSourceCode = Gs, this._prepareEffect(ws)
        }), this._shaderLanguage, this._engine, this)
      }
      get key() {
        return this._key
      }
      isReady() {
        try {
          return this._isReadyInternal()
        } catch {
          return !1
        }
      }
      _isReadyInternal() {
        return !!this._engine.IH || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      NP() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(ss) {
        return this._attributes[ss]
      }
      getAttributeLocationByName(ss) {
        return this._attributeLocationByName[ss]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(ss) {
        return this._uniformsNames.indexOf(ss)
      }
      getUniform(ss) {
        return this._uniforms[ss]
      }
      getSamplers() {
        return this._samplerList
      }
      getUniformNames() {
        return this._uniformsNames
      }
      getUniformBuffersNames() {
        return this._uniformBuffersNamesList
      }
      getIndexParameters() {
        return this._indexParameters
      }
      getCompilationError() {
        return this._compilationError
      }
      allFallbacksProcessed() {
        return this._allFallbacksProcessed
      }
      async whenCompiledAsync() {
        return await new Promise((ss => {
          this.executeWhenCompiled(ss)
        }))
      }
      executeWhenCompiled(ss) {
        this.isReady() ? ss(this) : (this.onCompileObservable.add((ws => {
          ss(ws)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(ss) {
        (0, Ks.d)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (ws => {
          this._processCompilationErrors(ws, ss)
        }), 16, 12e4, !0, ` - Effect: ${"string"===typeof this.name?this.name:this.key}`)
      }
      get vertexSourceCode() {
        return this._vertexSourceCodeOverride && this._fragmentSourceCodeOverride ? this._vertexSourceCodeOverride : this._pipelineContext?._getVertexShaderCode() ?? this._vertexSourceCode
      }
      get fragmentSourceCode() {
        return this._vertexSourceCodeOverride && this._fragmentSourceCodeOverride ? this._fragmentSourceCodeOverride : this._pipelineContext?._getFragmentShaderCode() ?? this._fragmentSourceCode
      }
      get vertexSourceCodeBeforeMigration() {
        return this._vertexSourceCodeBeforeMigration
      }
      get fragmentSourceCodeBeforeMigration() {
        return this._fragmentSourceCodeBeforeMigration
      }
      get rawVertexSourceCode() {
        return this._rawVertexSourceCode
      }
      get rawFragmentSourceCode() {
        return this._rawFragmentSourceCode
      }
      getPipelineGenerationOptions() {
        return {
          platformName: this._engine.shaderPlatformName,
          shaderLanguage: this._shaderLanguage,
          shaderNameOrContent: this.name,
          key: this._key,
          defines: this.defines.split("\n"),
          addGlobalDefines: !1,
          extendedProcessingOptions: {
            indexParameters: this._indexParameters,
            isNDCHalfZRange: this._engine.isNDCHalfZRange,
            qJs: this._engine.qJs,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(ss, ws, Gs, us) {
        this._isReady = !1, this._vertexSourceCodeOverride = ss, this._fragmentSourceCodeOverride = ws, this.onError = (ss, ws) => {
          us && us(ws)
        }, this.onCompiled = () => {
          const ss = this.NP().scenes;
          if (ss)
            for (let ws = 0; ws < ss.length; ws++) ss[ws].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(Gs)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(ss) {
        if (this._pipelineContext = ss, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let ws = 0; ws < this._attributesNames.length; ws++) {
            const ss = this._attributesNames[ws];
            this._attributeLocationByName[ss] = this._attributes[ws]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), bs.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = this._pipelineContext;
        this._isReady = !1;
        try {
          const Gs = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            us = Gs ? null : this.defines,
            ns = Gs ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            cs = Gs ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            Ks = this._engine;
          this._pipelineContext = (0, Es.g)({
            existingPipelineContext: ss ? ws : null,
            vertex: ns,
            fragment: cs,
            context: "WEBGL2" === Ks.shaderPlatformName || "WEBGL1" === Ks.shaderPlatformName ? Ks._gl : void 0,
            rebuildRebind: (ss, ws, Gs, us) => this._rebuildProgram(ss, ws, Gs, us),
            defines: us,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: Gs,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: Gs => {
              ws && !ss && this._engine._deletePipelineContext(ws), Gs && this._onRenderingStateCompiled(Gs)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(ws)
        } catch (Gs) {
          this._processCompilationErrors(Gs, ws)
        }
      }
      _getShaderCodeAndErrorLine(ss, ws, Gs) {
        const us = Gs ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let ns = null;
        if (ws && ss) {
          const cs = ws.match(us);
          if (cs && 2 === cs.length) {
            const ws = parseInt(cs[1]),
              us = ss.split("\n", -1);
            us.length >= ws && (ns = `Offending line [${ws}] in ${Gs?"fragment":"vertex"} code: ${us[ws-1]}`)
          }
        }
        return [ss, ns]
      }
      _processCompilationErrors(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof ss?.stack ? ss.stack : ss?.message ?? String(ss);
        const Gs = this._attributesNames,
          us = this._fallbacks;
        if (ns.c.Error("Unable to compile effect:"), ns.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), ns.c.Error(`Attributes: ${Gs.join(" ")}`), ns.c.Error("Defines:\n" + this.defines), bs.LogShaderCodeOnCompilationError) {
          let ss, ws = null,
            Gs = null;
          this._pipelineContext?._getVertexShaderCode() && ([ss, ws] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), ss && (ns.c.Error("Vertex code:"), ns.c.Error(ss))), this._pipelineContext?._getFragmentShaderCode() && ([ss, Gs] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), ss && (ns.c.Error("Fragment code:"), ns.c.Error(ss))), ws && ns.c.Error(ws), Gs && ns.c.Error(Gs)
        }
        ns.c.Error("Error: " + this._compilationError);
        const cs = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        ws && (this._pipelineContext = ws, this._isReady = !0, cs()), us ? (this._pipelineContext = null, us.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, ns.c.Error("Trying next fallback."), this.defines = us.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, cs(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, ws || cs())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(ss, ws) {
        this._engine._bindTexture(this._samplers[ss], ws, ss)
      }
      setTexture(ss, ws) {
        this._engine.setTexture(this._samplers[ss], this._uniforms[ss], ws, ss)
      }
      setTextureArray(ss, ws) {
        const Gs = ss + "Ex";
        if (-1 === this._samplerList.indexOf(Gs + "0")) {
          const us = this._samplerList.indexOf(ss);
          for (let ss = 1; ss < ws.length; ss++) {
            const ws = Gs + (ss - 1).toString();
            this._samplerList.splice(us + ss, 0, ws)
          }
          let ns = 0;
          for (const ss of this._samplerList) this._samplers[ss] = ns, ns += 1
        }
        this._engine.setTextureArray(this._samplers[ss], this._uniforms[ss], ws, ss)
      }
      bindUniformBuffer(ss, ws) {
        const Gs = this._uniformBuffersNames[ws];
        void 0 === Gs || bs._BaseCache[Gs] === ss && this._engine._features.useUBOBindingCache || (bs._BaseCache[Gs] = ss, this._engine.bindUniformBufferBase(ss, Gs, ws))
      }
      bindUniformBlock(ss, ws) {
        this._engine.bindUniformBlock(this._pipelineContext, ss, ws)
      }
      setInt(ss, ws) {
        return this._pipelineContext.setInt(ss, ws), this
      }
      setInt2(ss, ws, Gs) {
        return this._pipelineContext.setInt2(ss, ws, Gs), this
      }
      setInt3(ss, ws, Gs, us) {
        return this._pipelineContext.setInt3(ss, ws, Gs, us), this
      }
      setInt4(ss, ws, Gs, us, ns) {
        return this._pipelineContext.setInt4(ss, ws, Gs, us, ns), this
      }
      setIntArray(ss, ws) {
        return this._pipelineContext.setIntArray(ss, ws), this
      }
      setIntArray2(ss, ws) {
        return this._pipelineContext.setIntArray2(ss, ws), this
      }
      setIntArray3(ss, ws) {
        return this._pipelineContext.setIntArray3(ss, ws), this
      }
      setIntArray4(ss, ws) {
        return this._pipelineContext.setIntArray4(ss, ws), this
      }
      setUInt(ss, ws) {
        return this._pipelineContext.setUInt(ss, ws), this
      }
      setUInt2(ss, ws, Gs) {
        return this._pipelineContext.setUInt2(ss, ws, Gs), this
      }
      setUInt3(ss, ws, Gs, us) {
        return this._pipelineContext.setUInt3(ss, ws, Gs, us), this
      }
      setUInt4(ss, ws, Gs, us, ns) {
        return this._pipelineContext.setUInt4(ss, ws, Gs, us, ns), this
      }
      setUIntArray(ss, ws) {
        return this._pipelineContext.setUIntArray(ss, ws), this
      }
      setUIntArray2(ss, ws) {
        return this._pipelineContext.setUIntArray2(ss, ws), this
      }
      setUIntArray3(ss, ws) {
        return this._pipelineContext.setUIntArray3(ss, ws), this
      }
      setUIntArray4(ss, ws) {
        return this._pipelineContext.setUIntArray4(ss, ws), this
      }
      setFloatArray(ss, ws) {
        return this._pipelineContext.setArray(ss, ws), this
      }
      setFloatArray2(ss, ws) {
        return this._pipelineContext.setArray2(ss, ws), this
      }
      setFloatArray3(ss, ws) {
        return this._pipelineContext.setArray3(ss, ws), this
      }
      setFloatArray4(ss, ws) {
        return this._pipelineContext.setArray4(ss, ws), this
      }
      setArray(ss, ws) {
        return this._pipelineContext.setArray(ss, ws), this
      }
      setArray2(ss, ws) {
        return this._pipelineContext.setArray2(ss, ws), this
      }
      setArray3(ss, ws) {
        return this._pipelineContext.setArray3(ss, ws), this
      }
      setArray4(ss, ws) {
        return this._pipelineContext.setArray4(ss, ws), this
      }
      setMatrices(ss, ws) {
        return this._pipelineContext.setMatrices(ss, ws), this
      }
      setMatrix(ss, ws) {
        return this._pipelineContext.setMatrix(ss, ws), this
      }
      setMatrix3x3(ss, ws) {
        return this._pipelineContext.setMatrix3x3(ss, ws), this
      }
      setMatrix2x2(ss, ws) {
        return this._pipelineContext.setMatrix2x2(ss, ws), this
      }
      setFloat(ss, ws) {
        return this._pipelineContext.setFloat(ss, ws), this
      }
      setBool(ss, ws) {
        return this._pipelineContext.setInt(ss, ws ? 1 : 0), this
      }
      setVector2(ss, ws) {
        return this._pipelineContext.setVector2(ss, ws), this
      }
      setFloat2(ss, ws, Gs) {
        return this._pipelineContext.setFloat2(ss, ws, Gs), this
      }
      setVector3(ss, ws) {
        return this._pipelineContext.setVector3(ss, ws), this
      }
      setFloat3(ss, ws, Gs, us) {
        return this._pipelineContext.setFloat3(ss, ws, Gs, us), this
      }
      setVector4(ss, ws) {
        return this._pipelineContext.setVector4(ss, ws), this
      }
      setQuaternion(ss, ws) {
        return this._pipelineContext.setQuaternion(ss, ws), this
      }
      setFloat4(ss, ws, Gs, us, ns) {
        return this._pipelineContext.setFloat4(ss, ws, Gs, us, ns), this
      }
      setColor3(ss, ws) {
        return this._pipelineContext.setColor3(ss, ws), this
      }
      setColor4(ss, ws, Gs) {
        return this._pipelineContext.setColor4(ss, ws, Gs), this
      }
      setDirectColor4(ss, ws) {
        return this._pipelineContext.setDirectColor4(ss, ws), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (bs.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Es.m)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        ws && (cs.e.GetShadersStore(us)[`${ss}PixelShader`] = ws), Gs && (cs.e.GetShadersStore(us)[`${ss}VertexShader`] = Gs)
      }
      static ResetCache() {
        bs._BaseCache = {}
      }
    }
    bs.LogShaderCodeOnCompilationError = !0, bs.PersistentMode = !1, bs.AutomaticallyClearCodeCache = !1, bs._UniqueIdSeed = 0, bs._BaseCache = {}, bs.ShadersStore = cs.e.ShadersStore, bs.IncludesShadersStore = cs.e.IncludesShadersStore
  },
  44668: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Zs,
      g: () => Ds,
      h: () => rs
    });
    var us = Gs(44368),
      ns = Gs(41092),
      cs = Gs(41130),
      Es = Gs(44646);
    const Ks = new ns.d,
      bs = new ns.d,
      os = new ns.d,
      Zs = {
        RY: () => {},
        eyeAtCamera: !0
      };

    function Us(ss, ws, Gs) {
      const us = Gs.MJs(),
        ns = ws.MJs();
      for (let cs = 0; cs < 16; cs++) us[cs] = ns[cs];
      return us[12] -= ss.x, us[13] -= ss.y, us[14] -= ss.z, Gs.markAsUpdated(), Gs
    }

    function Ps(ss, ws, Gs) {
      return (0, cs.g)(ws, bs), Us(ss, bs, os), (0, cs.g)(os, Gs), Gs
    }

    function xs(ss, ws, Gs) {
      if (!Zs.eyeAtCamera) return Ps(ss, ws, Gs);
      const us = Gs.MJs(),
        ns = ws.MJs();
      for (let cs = 0; cs < 16; cs++) us[cs] = ns[cs];
      return us[12] = 0, us[13] = 0, us[14] = 0, Gs.markAsUpdated(), Gs
    }

    function qs(ss, ws, Gs, us) {
      return (0, cs.k)(xs(ss, ws, us), Gs, us), us
    }

    function ks(ss, ws, Gs, us) {
      return (0, cs.g)(Gs, bs), (0, cs.k)(ws, bs, os), Us(ss, os, bs), xs(ss, Gs, os), (0, cs.k)(bs, os, us), us
    }

    function Qs(ss, ws, Gs, us, ns, Es) {
      return (0, cs.g)(Gs, bs), (0, cs.k)(ws, bs, os), Us(ss, os, bs), qs(ss, us, ns, os), (0, cs.k)(bs, os, Es), Es
    }

    function Ms(ss, ws) {
      const Gs = Zs.RY();
      if (!Gs || Ks === ws) return ws;
      Ks.updateFlag = ws.updateFlag;
      const us = Gs.floatingOriginOffset;
      switch (ss) {
        case "world":
          return Us(us, ws, Ks);
        case "view":
          return xs(us, ws, Ks);
        case "worldView":
          return ks(us, ws, Gs.getViewMatrix(), Ks);
        case "viewProjection":
          return qs(us, Gs.getViewMatrix(), Gs.getProjectionMatrix(), Ks);
        case "worldViewProjection":
          return Qs(us, ws, Gs.getTransformMatrix(), Gs.getViewMatrix(), Gs.getProjectionMatrix(), Ks);
        default:
          if (ss.startsWith("u_")) {
            const ns = ss.toLowerCase();
            if (ns.startsWith("u_worldviewprojection")) return Qs(us, ws, Gs.getTransformMatrix(), Gs.getViewMatrix(), Gs.getProjectionMatrix(), Ks);
            if (ns.startsWith("u_viewprojection")) return qs(us, Gs.getViewMatrix(), Gs.getProjectionMatrix(), Ks);
            if (ns.startsWith("u_worldview")) return ks(us, ws, Gs.getViewMatrix(), Ks);
            if (ns.startsWith("u_world")) return Us(us, ws, Ks);
            if (ns.startsWith("u_view")) return xs(us, ws, Ks)
          }
          return ws
      }
    }
    const ls = Es.c,
      Cs = us.d,
      ms = ls.prototype._updateMatrixForUniform,
      gs = us.d.prototype.setMatrix;

    function rs() {
      us.d.prototype.setMatrix = gs, Cs._setMatrixOverride = void 0, ls.prototype._updateMatrixForUniform = ms, ls.prototype._updateMatrixForUniformOverride = void 0
    }

    function Ds() {
      Cs.prototype._setMatrixOverride = gs, Cs.prototype.setMatrix = function(ss, ws) {
        return this._setMatrixOverride(ss, Ms(ss, ws)), this
      }, ls.prototype._updateMatrixForUniformOverride = ms, ls.prototype._updateMatrixForUniform = function(ss, ws) {
        this._updateMatrixForUniformOverride(ss, Ms(ss, ws))
      }
    }
  },
  44638: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      e: () => ns
    });
    var us = Gs(44629);

    function ns(ss, ws) {
      ws.WHITEBALANCE && ss.push("whiteBalanceMatrix"), ws.EXPOSURE && ss.push("exposureLinear"), ws.CONTRAST && ss.push("contrast"), ws.COLORGRADING && ss.push("colorTransformSettings"), (ws.VIGNETTE || ws.DITHER) && ss.push("vInverseScreenSize"), ws.VIGNETTE && (ss.push("vignetteSettings1"), ss.push("vignetteSettings2")), ws.COLORCURVES && (0, us.d)(ss), ws.DITHER && ss.push("ditherIntensity")
    }

    function cs(ss, ws) {
      ws.COLORGRADING && ss.push("txColorTransform")
    }
  },
  44620: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Is,
      e: () => Hs
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(41119),
      Es = Gs(41193),
      Ks = Gs(41124),
      bs = Gs(41092);
    const os = [
        [0, .18006, .26352, -.24341],
        [10, .18066, .26589, -.25479],
        [20, .18133, .26846, -.26876],
        [30, .18208, .27119, -.28539],
        [40, .18293, .27407, -.3047],
        [50, .18388, .27709, -.32675],
        [60, .18494, .28021, -.35156],
        [70, .18611, .28342, -.37915],
        [80, .1874, .28668, -.40955],
        [90, .1888, .28997, -.44278],
        [100, .19032, .29326, -.47888],
        [125, .19462, .30141, -.58204],
        [150, .19962, .30921, -.70471],
        [175, .20525, .31647, -.84901],
        [200, .21142, .32312, -1.0182],
        [225, .21807, .32909, -1.2168],
        [250, .22511, .33439, -1.4512],
        [275, .23247, .33904, -1.7298],
        [300, .2401, .34308, -2.0637],
        [325, .24792, .34655, -2.4681],
        [350, .25591, .34951, -2.9641],
        [375, .264, .352, -3.5814],
        [400, .27218, .35407, -4.3633],
        [425, .28039, .35577, -5.3762],
        [450, .28863, .35714, -6.7262],
        [475, .29685, .35823, -8.5955],
        [500, .30505, .35907, -11.324],
        [525, .3132, .35968, -15.628],
        [550, .32129, .36011, -23.325],
        [575, .32931, .36038, -40.77],
        [600, .33724, .36051, -116.45]
      ],
      Zs = 1e6 / os[os.length - 1][0],
      Us = 150;

    function Ps(ss, ws) {
      const Gs = Number.isNaN(ss) ? Zs : Math.max(ss, Zs),
        us = (0, Ks.Clamp)(1e6 / Gs, os[0][0], os[os.length - 1][0]);
      let ns = 0,
        cs = os.length - 1;
      for (; cs - ns > 1;) {
        const ss = ns + cs >> 1;
        os[ss][0] <= us ? ns = ss : cs = ss
      }
      const Es = ns,
        [Ps, xs, qs, ks] = os[Es],
        [Qs, Ms, ls, Cs] = os[Es + 1],
        ms = (us - Ps) / (Qs - Ps),
        gs = bs.m.Lerp(new bs.m(xs, qs), new bs.m(Ms, ls), ms),
        rs = bs.m.Normalize(new bs.m(1, ks)),
        Ds = bs.m.Normalize(new bs.m(1, Cs)),
        ys = bs.m.Normalize(bs.m.Lerp(rs, Ds, ms)),
        Fs = (0, Ks.Clamp)(ws, -150, Us);
      gs.Cbs(ys.scale(Fs / 3e3));
      const zs = 2 * gs.x - 8 * gs.y + 4,
        Os = 3 * gs.x / zs,
        Is = 2 * gs.y / zs;
      return new bs.o(Os / Is, 1, (1 - Os - Is) / Is)
    }
    const xs = bs.d.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      qs = bs.d.Invert(xs);

    function ks(ss, ws) {
      const Gs = ws > 0 ? ss / ws : 10;
      return (0, Ks.Clamp)(Gs, .1, 10)
    }

    function Qs(ss, ws) {
      const Gs = bs.o.TransformNormal(ss, xs),
        us = bs.o.TransformNormal(ws, xs),
        ns = bs.d.FromArray([ks(us.x, Gs.x), 0, 0, 0, 0, ks(us.y, Gs.y), 0, 0, 0, 0, ks(us.z, Gs.z), 0, 0, 0, 0, 1]);
      return xs.multiply(ns).multiply(qs)
    }
    const Ms = new bs.o(.95047, 1, 1.08883),
      ls = bs.d.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Qs(Ms, Ps(6500, 0))),
      Cs = bs.d.Invert(ls),
      ms = bs.o.TransformNormal(new bs.o(1, 1, 1), ls);
    var gs = Gs(44535),
      rs = Gs(44629);
    let Ds = (() => {
      var ss;
      let ws, Gs, cs, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs = [],
        Ms = [],
        ls = [],
        Cs = [],
        ms = [],
        Ds = [],
        ys = [],
        Fs = [],
        zs = [],
        Os = [],
        Is = [],
        es = [],
        Bs = [],
        Hs = [],
        Ts = [],
        hs = [],
        Ss = [],
        ts = [],
        Rs = [],
        Ws = [],
        Vs = [],
        Ls = [],
        ps = [],
        vs = [];
      return ss = class {
        constructor() {
          this._dirty = !0, this._tempColor = new Es.e(0, 0, 0, 0), this._globalCurve = new Es.e(0, 0, 0, 0), this._highlightsCurve = new Es.e(0, 0, 0, 0), this._midtonesCurve = new Es.e(0, 0, 0, 0), this._shadowsCurve = new Es.e(0, 0, 0, 0), this._positiveCurve = new Es.e(0, 0, 0, 0), this._negativeCurve = new Es.e(0, 0, 0, 0), this._globalHue = (0, us.g)(this, Qs, 30), this._globalDensity = ((0, us.g)(this, Ms), (0, us.g)(this, ls, 0)), this._globalSaturation = ((0, us.g)(this, Cs), (0, us.g)(this, ms, 0)), this._globalExposure = ((0, us.g)(this, Ds), (0, us.g)(this, ys, 0)), this._highlightsHue = ((0, us.g)(this, Fs), (0, us.g)(this, zs, 30)), this._highlightsDensity = ((0, us.g)(this, Os), (0, us.g)(this, Is, 0)), this._highlightsSaturation = ((0, us.g)(this, es), (0, us.g)(this, Bs, 0)), this._highlightsExposure = ((0, us.g)(this, Hs), (0, us.g)(this, Ts, 0)), this._midtonesHue = ((0, us.g)(this, hs), (0, us.g)(this, Ss, 30)), this._midtonesDensity = ((0, us.g)(this, ts), (0, us.g)(this, Rs, 0)), this._midtonesSaturation = ((0, us.g)(this, Ws), (0, us.g)(this, Vs, 0)), this._midtonesExposure = ((0, us.g)(this, Ls), (0, us.g)(this, ps, 0)), this._shadowsHue = ((0, us.g)(this, vs), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(ss) {
          this._globalHue = ss, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(ss) {
          this._globalDensity = ss, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(ss) {
          this._globalSaturation = ss, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(ss) {
          this._globalExposure = ss, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(ss) {
          this._highlightsHue = ss, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(ss) {
          this._highlightsDensity = ss, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(ss) {
          this._highlightsSaturation = ss, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(ss) {
          this._highlightsExposure = ss, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(ss) {
          this._midtonesHue = ss, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(ss) {
          this._midtonesDensity = ss, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(ss) {
          this._midtonesSaturation = ss, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(ss) {
          this._midtonesExposure = ss, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(ss) {
          this._shadowsHue = ss, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(ss) {
          this._shadowsDensity = ss, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(ss) {
          this._shadowsSaturation = ss, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(ss) {
          this._shadowsExposure = ss, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(ws, Gs, us, ns, cs) {
          null != ws && (ws = ss._Clamp(ws, 0, 360), Gs = ss._Clamp(Gs, -100, 100), us = ss._Clamp(us, -100, 100), ns = ss._Clamp(ns, -100, 100), Gs = ss._ApplyColorGradingSliderNonlinear(Gs), Gs *= .5, ns = ss._ApplyColorGradingSliderNonlinear(ns), Gs < 0 && (Gs *= -1, ws = (ws + 180) % 360), ss._FromHSBToRef(ws, Gs, 50 + .25 * ns, cs), cs.scaleToRef(2, cs), cs.a = 1 + .01 * us)
        }
        static _ApplyColorGradingSliderNonlinear(ss) {
          ss /= 100;
          let ws = Math.abs(ss);
          return ws = Math.pow(ws, 2), ss < 0 && (ws *= -1), ws *= 100, ws
        }
        static _FromHSBToRef(ws, Gs, us, ns) {
          let cs = ss._Clamp(ws, 0, 360);
          const Es = ss._Clamp(Gs / 100, 0, 1),
            Ks = ss._Clamp(us / 100, 0, 1);
          if (0 === Es) ns.r = Ks, ns.g = Ks, ns.b = Ks;
          else {
            cs /= 60;
            const ss = Math.floor(cs),
              ws = cs - ss,
              Gs = Ks * (1 - Es),
              us = Ks * (1 - Es * ws),
              bs = Ks * (1 - Es * (1 - ws));
            switch (ss) {
              case 0:
                ns.r = Ks, ns.g = bs, ns.b = Gs;
                break;
              case 1:
                ns.r = us, ns.g = Ks, ns.b = Gs;
                break;
              case 2:
                ns.r = Gs, ns.g = Ks, ns.b = bs;
                break;
              case 3:
                ns.r = Gs, ns.g = us, ns.b = Ks;
                break;
              case 4:
                ns.r = bs, ns.g = Gs, ns.b = Ks;
                break;
              default:
                ns.r = Ks, ns.g = Gs, ns.b = us
            }
          }
          ns.a = 1
        }
        static _Clamp(ss, ws, Gs) {
          return Math.min(Math.max(ss, ws), Gs)
        }
        clone() {
          return gs.b.Clone((() => new ss), this)
        }
        serialize() {
          return gs.b.Serialize(this)
        }
        _bind(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), ss && (ss.setFloat4(ws, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), ss.setFloat4(Gs, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), ss.setFloat4(us, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [(0, ns.P)()], Gs = [(0, ns.P)()], cs = [(0, ns.P)()], Ks = [(0, ns.P)()], bs = [(0, ns.P)()], os = [(0, ns.P)()], Zs = [(0, ns.P)()], Us = [(0, ns.P)()], Ps = [(0, ns.P)()], xs = [(0, ns.P)()], qs = [(0, ns.P)()], ks = [(0, ns.P)()], (0, us.f)(null, null, ws, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalHue" in ss,
            get: ss => ss._globalHue,
            set: (ss, ws) => {
              ss._globalHue = ws
            }
          },
          metadata: Es
        }, Qs, Ms), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalDensity" in ss,
            get: ss => ss._globalDensity,
            set: (ss, ws) => {
              ss._globalDensity = ws
            }
          },
          metadata: Es
        }, ls, Cs), (0, us.f)(null, null, cs, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalSaturation" in ss,
            get: ss => ss._globalSaturation,
            set: (ss, ws) => {
              ss._globalSaturation = ws
            }
          },
          metadata: Es
        }, ms, Ds), (0, us.f)(null, null, Ks, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalExposure" in ss,
            get: ss => ss._globalExposure,
            set: (ss, ws) => {
              ss._globalExposure = ws
            }
          },
          metadata: Es
        }, ys, Fs), (0, us.f)(null, null, bs, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsHue" in ss,
            get: ss => ss._highlightsHue,
            set: (ss, ws) => {
              ss._highlightsHue = ws
            }
          },
          metadata: Es
        }, zs, Os), (0, us.f)(null, null, os, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsDensity" in ss,
            get: ss => ss._highlightsDensity,
            set: (ss, ws) => {
              ss._highlightsDensity = ws
            }
          },
          metadata: Es
        }, Is, es), (0, us.f)(null, null, Zs, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsSaturation" in ss,
            get: ss => ss._highlightsSaturation,
            set: (ss, ws) => {
              ss._highlightsSaturation = ws
            }
          },
          metadata: Es
        }, Bs, Hs), (0, us.f)(null, null, Us, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsExposure" in ss,
            get: ss => ss._highlightsExposure,
            set: (ss, ws) => {
              ss._highlightsExposure = ws
            }
          },
          metadata: Es
        }, Ts, hs), (0, us.f)(null, null, Ps, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesHue" in ss,
            get: ss => ss._midtonesHue,
            set: (ss, ws) => {
              ss._midtonesHue = ws
            }
          },
          metadata: Es
        }, Ss, ts), (0, us.f)(null, null, xs, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesDensity" in ss,
            get: ss => ss._midtonesDensity,
            set: (ss, ws) => {
              ss._midtonesDensity = ws
            }
          },
          metadata: Es
        }, Rs, Ws), (0, us.f)(null, null, qs, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesSaturation" in ss,
            get: ss => ss._midtonesSaturation,
            set: (ss, ws) => {
              ss._midtonesSaturation = ws
            }
          },
          metadata: Es
        }, Vs, Ls), (0, us.f)(null, null, ks, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesExposure" in ss,
            get: ss => ss._midtonesExposure,
            set: (ss, ws) => {
              ss._midtonesExposure = ws
            }
          },
          metadata: Es
        }, ps, vs), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss.PrepareUniforms = rs.d, ss
    })();

    function ys(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      ss._bind(ws, Gs, us, ns)
    }
    var Fs = Gs(44436),
      zs = Gs(44638),
      Os = Gs(41135);
    let Is = (() => {
        var ss;
        let ws, Gs, os, xs, qs, ks, Ms, rs, Os, Is, es, Bs, Hs, Ts, hs, Ss, ts, Rs, Ws, Vs, Ls, ps, vs, Ys, as, fs, Ns, Xs, As = [],
          ds = [],
          is = [],
          sw = [],
          ww = [],
          Gw = [],
          uw = [],
          nw = [],
          Ew = [],
          Jw = [],
          Kw = [],
          jw = [],
          bw = [],
          ow = [],
          Zw = [],
          Uw = [],
          Pw = [],
          xw = [],
          qw = [],
          kw = [],
          Qw = [],
          Mw = [],
          lw = [],
          Cw = [],
          mw = [],
          gw = [],
          rw = [],
          Dw = [],
          yw = [],
          Fw = [],
          zw = [],
          Ow = [],
          Iw = [],
          ew = [],
          Bw = [],
          Hw = [],
          Tw = [],
          hw = [],
          Sw = [],
          tw = [],
          Rw = [],
          Ww = [],
          Vw = [],
          Lw = [],
          pw = [],
          vw = [],
          Yw = [],
          aw = [],
          fw = [],
          Nw = [],
          Xw = [],
          Aw = [],
          dw = [],
          iw = [],
          sG = [],
          wG = [];
        return ss = class {
          constructor() {
            this.colorCurves = (0, us.g)(this, As, new Ds), this._colorCurvesEnabled = ((0, us.g)(this, ds), (0, us.g)(this, is, !1)), this._colorGradingTexture = ((0, us.g)(this, sw), (0, us.g)(this, ww, void 0)), this._colorGradingEnabled = ((0, us.g)(this, Gw), (0, us.g)(this, uw, !1)), this._colorGradingWithGreenDepth = ((0, us.g)(this, nw), (0, us.g)(this, Ew, !0)), this._colorGradingBGR = ((0, us.g)(this, Jw), (0, us.g)(this, Kw, !0)), this._exposure = ((0, us.g)(this, jw), (0, us.g)(this, bw, 1)), this._toneMappingEnabled = ((0, us.g)(this, ow), (0, us.g)(this, Zw, !1)), this._toneMappingType = ((0, us.g)(this, Uw), (0, us.g)(this, Pw, ss.TONEMAPPING_STANDARD)), this._contrast = ((0, us.g)(this, xw), (0, us.g)(this, qw, 1)), this._whiteBalanceEnabled = ((0, us.g)(this, kw), (0, us.g)(this, Qw, !1)), this._temperature = ((0, us.g)(this, Mw), (0, us.g)(this, lw, 6500)), this._tint = ((0, us.g)(this, Cw), (0, us.g)(this, mw, 0)), this._whiteBalanceMatrix = ((0, us.g)(this, gw), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, us.g)(this, rw, 0), this.vignetteCenterX = ((0, us.g)(this, Dw), (0, us.g)(this, yw, 0)), this.vignetteCenterY = ((0, us.g)(this, Fw), (0, us.g)(this, zw, 0)), this.vignetteWeight = ((0, us.g)(this, Ow), (0, us.g)(this, Iw, 1.5)), this.vignetteColor = ((0, us.g)(this, ew), (0, us.g)(this, Bw, new Es.e(0, 0, 0, 0))), this.vignetteCameraFov = ((0, us.g)(this, Hw), (0, us.g)(this, Tw, .5)), this._vignetteBlendMode = ((0, us.g)(this, hw), (0, us.g)(this, Sw, ss.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, us.g)(this, tw), (0, us.g)(this, Rw, !1)), this._ditheringEnabled = ((0, us.g)(this, Ww), (0, us.g)(this, Vw, !1)), this._ditheringIntensity = ((0, us.g)(this, Lw), (0, us.g)(this, pw, 1 / 255)), this._skipFinalColorClamp = ((0, us.g)(this, vw), (0, us.g)(this, Yw, !1)), this._applyByPostProcess = ((0, us.g)(this, aw), (0, us.g)(this, fw, !1)), this._isEnabled = ((0, us.g)(this, Nw), (0, us.g)(this, Xw, !0)), this.outputTextureWidth = ((0, us.g)(this, Aw), (0, us.g)(this, dw, 0)), this.outputTextureHeight = ((0, us.g)(this, iw), (0, us.g)(this, sG, 0)), this.onUpdateParameters = ((0, us.g)(this, wG), new cs.b)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(ss) {
            this._colorCurvesEnabled !== ss && (this._colorCurvesEnabled = ss, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(ss) {
            this._colorGradingTexture !== ss && (this._colorGradingTexture = ss, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(ss) {
            this._colorGradingEnabled !== ss && (this._colorGradingEnabled = ss, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(ss) {
            this._colorGradingWithGreenDepth !== ss && (this._colorGradingWithGreenDepth = ss, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(ss) {
            this._colorGradingBGR !== ss && (this._colorGradingBGR = ss, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(ss) {
            this._exposure !== ss && (this._exposure = ss, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(ss) {
            this._toneMappingEnabled !== ss && (this._toneMappingEnabled = ss, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(ss) {
            this._toneMappingType !== ss && (this._toneMappingType = ss, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(ss) {
            this._contrast !== ss && (this._contrast = ss, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(ss) {
            this._whiteBalanceEnabled !== ss && (this._whiteBalanceEnabled = ss, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(ss) {
            ss = Number.isNaN(ss) ? Zs : Math.max(ss, Zs), this._temperature !== ss && (this._temperature = ss, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(ss) {
            ss = (0, Ks.Clamp)(ss, -150, Us), this._tint !== ss && (this._tint = ss, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(ss, ws) {
              const Gs = Qs(Ps(ss, ws), ms),
                us = ls.multiply(Gs).multiply(Cs);
              return bs.d.GetAsMatrix3x3(us)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(ss) {
            this.vignetteCenterY = ss
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(ss) {
            this.vignetteCenterX = ss
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(ss) {
            this._vignetteBlendMode !== ss && (this._vignetteBlendMode = ss, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(ss) {
            this._vignetteEnabled !== ss && (this._vignetteEnabled = ss, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(ss) {
            this._ditheringEnabled !== ss && (this._ditheringEnabled = ss, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(ss) {
            this._ditheringIntensity !== ss && (this._ditheringIntensity = ss, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(ss) {
            this._skipFinalColorClamp !== ss && (this._skipFinalColorClamp = ss, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(ss) {
            this._applyByPostProcess !== ss && (this._applyByPostProcess = ss, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(ss) {
            this._isEnabled !== ss && (this._isEnabled = ss, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(ws) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return ws.WHITEBALANCE = !1, ws.VIGNETTE = !1, ws.TONEMAPPING = 0, ws.CONTRAST = !1, ws.EXPOSURE = !1, ws.COLORCURVES = !1, ws.COLORGRADING = !1, ws.COLORGRADING3D = !1, ws.DITHER = !1, ws.IMAGEPROCESSING = !1, ws.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(ws.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (ws.WHITEBALANCE = this._whiteBalanceEnabled, ws.VIGNETTE = this.vignetteEnabled, ws.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === ss._VIGNETTEMODE_MULTIPLY, ws.VIGNETTEBLENDMODEOPAQUE = !ws.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case ss.TONEMAPPING_KHR_PBR_NEUTRAL:
                ws.TONEMAPPING = 3;
                break;
              case ss.TONEMAPPING_ACES:
                ws.TONEMAPPING = 2;
                break;
              default:
                ws.TONEMAPPING = 1
            } else ws.TONEMAPPING = 0;
            ws.CONTRAST = 1 !== this.contrast, ws.EXPOSURE = 1 !== this.exposure, ws.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, ws.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, ws.COLORGRADING ? ws.COLORGRADING3D = this.colorGradingTexture.is3D : ws.COLORGRADING3D = !1, ws.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, ws.SAMPLER3DBGRMAP = this.colorGradingBGR, ws.DITHER = this._ditheringEnabled, ws.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, ws.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, ws.IMAGEPROCESSING = ws.WHITEBALANCE || ws.VIGNETTE || !!ws.TONEMAPPING || ws.CONTRAST || ws.EXPOSURE || ws.COLORCURVES || ws.COLORGRADING || ws.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(ss, ws) {
            if (this._whiteBalanceEnabled && ss.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && ys(this.colorCurves, ss), this._vignetteEnabled || this._ditheringEnabled) {
              const Gs = 1 / (this.outputTextureWidth || ss.NP().getRenderWidth()),
                us = 1 / (this.outputTextureHeight || ss.NP().getRenderHeight());
              if (ss.setFloat2("vInverseScreenSize", Gs, us), this._ditheringEnabled && ss.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const ns = null != ws ? ws : us / Gs;
                let cs = Math.tan(.5 * this.vignetteCameraFov),
                  Es = cs * ns;
                const Ks = Math.sqrt(Es * cs);
                Es = (0, Fs.k)(Es, Ks, this.vignetteStretch), cs = (0, Fs.k)(cs, Ks, this.vignetteStretch), ss.setFloat4("vignetteSettings1", Es, cs, -Es * this.vignetteCenterX, -cs * this.vignetteCenterY);
                const bs = -2 * this.vignetteWeight;
                ss.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, bs)
              }
            }
            if (ss.setFloat("exposureLinear", this.exposure), ss.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              ss.setTexture("txColorTransform", this.colorGradingTexture);
              const ws = this.colorGradingTexture.getSize().height;
              ss.setFloat4("colorTransformSettings", (ws - 1) / ws, .5 / ws, ws, this.colorGradingTexture.level)
            }
          }
          clone() {
            return gs.b.Clone((() => new ss), this)
          }
          serialize() {
            return gs.b.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ws = [(0, ns.o)()], Gs = [(0, ns.P)()], os = [(0, ns.E)("colorGradingTexture")], xs = [(0, ns.P)()], qs = [(0, ns.P)()], ks = [(0, ns.P)()], Ms = [(0, ns.P)()], rs = [(0, ns.P)()], Os = [(0, ns.P)()], Is = [(0, ns.P)()], es = [(0, ns.P)()], Bs = [(0, ns.P)()], Hs = [(0, ns.P)()], Ts = [(0, ns.P)()], hs = [(0, ns.P)()], Ss = [(0, ns.P)()], ts = [(0, ns.P)()], Rs = [(0, ns.t)()], Ws = [(0, ns.P)()], Vs = [(0, ns.P)()], Ls = [(0, ns.P)()], ps = [(0, ns.P)()], vs = [(0, ns.P)()], Ys = [(0, ns.P)()], as = [(0, ns.P)()], fs = [(0, ns.P)()], Ns = [(0, ns.P)()], Xs = [(0, ns.P)()], (0, us.f)(null, null, ws, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: ss => "colorCurves" in ss,
              get: ss => ss.colorCurves,
              set: (ss, ws) => {
                ss.colorCurves = ws
              }
            },
            metadata: cs
          }, As, ds), (0, us.f)(null, null, Gs, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorCurvesEnabled" in ss,
              get: ss => ss._colorCurvesEnabled,
              set: (ss, ws) => {
                ss._colorCurvesEnabled = ws
              }
            },
            metadata: cs
          }, is, sw), (0, us.f)(null, null, os, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingTexture" in ss,
              get: ss => ss._colorGradingTexture,
              set: (ss, ws) => {
                ss._colorGradingTexture = ws
              }
            },
            metadata: cs
          }, ww, Gw), (0, us.f)(null, null, xs, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingEnabled" in ss,
              get: ss => ss._colorGradingEnabled,
              set: (ss, ws) => {
                ss._colorGradingEnabled = ws
              }
            },
            metadata: cs
          }, uw, nw), (0, us.f)(null, null, qs, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingWithGreenDepth" in ss,
              get: ss => ss._colorGradingWithGreenDepth,
              set: (ss, ws) => {
                ss._colorGradingWithGreenDepth = ws
              }
            },
            metadata: cs
          }, Ew, Jw), (0, us.f)(null, null, ks, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingBGR" in ss,
              get: ss => ss._colorGradingBGR,
              set: (ss, ws) => {
                ss._colorGradingBGR = ws
              }
            },
            metadata: cs
          }, Kw, jw), (0, us.f)(null, null, Ms, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: ss => "_exposure" in ss,
              get: ss => ss._exposure,
              set: (ss, ws) => {
                ss._exposure = ws
              }
            },
            metadata: cs
          }, bw, ow), (0, us.f)(null, null, rs, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_toneMappingEnabled" in ss,
              get: ss => ss._toneMappingEnabled,
              set: (ss, ws) => {
                ss._toneMappingEnabled = ws
              }
            },
            metadata: cs
          }, Zw, Uw), (0, us.f)(null, null, Os, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: ss => "_toneMappingType" in ss,
              get: ss => ss._toneMappingType,
              set: (ss, ws) => {
                ss._toneMappingType = ws
              }
            },
            metadata: cs
          }, Pw, xw), (0, us.f)(null, null, Is, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: ss => "_contrast" in ss,
              get: ss => ss._contrast,
              set: (ss, ws) => {
                ss._contrast = ws
              }
            },
            metadata: cs
          }, qw, kw), (0, us.f)(null, null, es, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_whiteBalanceEnabled" in ss,
              get: ss => ss._whiteBalanceEnabled,
              set: (ss, ws) => {
                ss._whiteBalanceEnabled = ws
              }
            },
            metadata: cs
          }, Qw, Mw), (0, us.f)(null, null, Bs, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: ss => "_temperature" in ss,
              get: ss => ss._temperature,
              set: (ss, ws) => {
                ss._temperature = ws
              }
            },
            metadata: cs
          }, lw, Cw), (0, us.f)(null, null, Hs, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: ss => "_tint" in ss,
              get: ss => ss._tint,
              set: (ss, ws) => {
                ss._tint = ws
              }
            },
            metadata: cs
          }, mw, gw), (0, us.f)(null, null, Ts, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteStretch" in ss,
              get: ss => ss.vignetteStretch,
              set: (ss, ws) => {
                ss.vignetteStretch = ws
              }
            },
            metadata: cs
          }, rw, Dw), (0, us.f)(null, null, hs, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCenterX" in ss,
              get: ss => ss.vignetteCenterX,
              set: (ss, ws) => {
                ss.vignetteCenterX = ws
              }
            },
            metadata: cs
          }, yw, Fw), (0, us.f)(null, null, Ss, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCenterY" in ss,
              get: ss => ss.vignetteCenterY,
              set: (ss, ws) => {
                ss.vignetteCenterY = ws
              }
            },
            metadata: cs
          }, zw, Ow), (0, us.f)(null, null, ts, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteWeight" in ss,
              get: ss => ss.vignetteWeight,
              set: (ss, ws) => {
                ss.vignetteWeight = ws
              }
            },
            metadata: cs
          }, Iw, ew), (0, us.f)(null, null, Rs, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteColor" in ss,
              get: ss => ss.vignetteColor,
              set: (ss, ws) => {
                ss.vignetteColor = ws
              }
            },
            metadata: cs
          }, Bw, Hw), (0, us.f)(null, null, Ws, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCameraFov" in ss,
              get: ss => ss.vignetteCameraFov,
              set: (ss, ws) => {
                ss.vignetteCameraFov = ws
              }
            },
            metadata: cs
          }, Tw, hw), (0, us.f)(null, null, Vs, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "_vignetteBlendMode" in ss,
              get: ss => ss._vignetteBlendMode,
              set: (ss, ws) => {
                ss._vignetteBlendMode = ws
              }
            },
            metadata: cs
          }, Sw, tw), (0, us.f)(null, null, Ls, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_vignetteEnabled" in ss,
              get: ss => ss._vignetteEnabled,
              set: (ss, ws) => {
                ss._vignetteEnabled = ws
              }
            },
            metadata: cs
          }, Rw, Ww), (0, us.f)(null, null, ps, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ditheringEnabled" in ss,
              get: ss => ss._ditheringEnabled,
              set: (ss, ws) => {
                ss._ditheringEnabled = ws
              }
            },
            metadata: cs
          }, Vw, Lw), (0, us.f)(null, null, vs, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ditheringIntensity" in ss,
              get: ss => ss._ditheringIntensity,
              set: (ss, ws) => {
                ss._ditheringIntensity = ws
              }
            },
            metadata: cs
          }, pw, vw), (0, us.f)(null, null, Ys, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: ss => "_skipFinalColorClamp" in ss,
              get: ss => ss._skipFinalColorClamp,
              set: (ss, ws) => {
                ss._skipFinalColorClamp = ws
              }
            },
            metadata: cs
          }, Yw, aw), (0, us.f)(null, null, as, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: ss => "_applyByPostProcess" in ss,
              get: ss => ss._applyByPostProcess,
              set: (ss, ws) => {
                ss._applyByPostProcess = ws
              }
            },
            metadata: cs
          }, fw, Nw), (0, us.f)(null, null, fs, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_isEnabled" in ss,
              get: ss => ss._isEnabled,
              set: (ss, ws) => {
                ss._isEnabled = ws
              }
            },
            metadata: cs
          }, Xw, Aw), (0, us.f)(null, null, Ns, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: ss => "outputTextureWidth" in ss,
              get: ss => ss.outputTextureWidth,
              set: (ss, ws) => {
                ss.outputTextureWidth = ws
              }
            },
            metadata: cs
          }, dw, iw), (0, us.f)(null, null, Xs, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "outputTextureHeight" in ss,
              get: ss => ss.outputTextureHeight,
              set: (ss, ws) => {
                ss.outputTextureHeight = ws
              }
            },
            metadata: cs
          }, sG, wG), cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cs
          })
        })(), ss.TONEMAPPING_STANDARD = 0, ss.TONEMAPPING_ACES = 1, ss.TONEMAPPING_KHR_PBR_NEUTRAL = 2, ss.PrepareUniforms = zs.e, ss.PrepareSamplers = zs.b, ss._VIGNETTEMODE_MULTIPLY = 0, ss._VIGNETTEMODE_OPAQUE = 1, ss
      })(),
      es = !1;

    function Bs(ss) {
      const ws = gs.b.Parse((() => new Is), ss, null, null);
      return void 0 !== ss.vignetteCentreX && (ws.vignetteCenterX = ss.vignetteCentreX), void 0 !== ss.vignetteCentreY && (ws.vignetteCenterY = ss.vignetteCentreY), ws
    }

    function Hs() {
      es || (es = !0, Is.Parse = Bs, gs.b._ImageProcessingConfigurationParser = Bs, (0, Os.c)("BABYLON.ImageProcessingConfiguration", Is))
    }
  },
  44646: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs
    });
    var us = Gs(42727),
      ns = Gs(44603);
    class cs {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 ? arguments[3] : void 0,
          ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          cs = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = ss, this._noUBO = !ss.supportsUniformBuffers || ns, this._dynamic = Gs, this._name = us ?? "no-name", this._data = ws || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === cs && this._engine._features.trackUbosInFrame || !0 === cs) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.kus = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.kus = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
      }
      get useUbo() {
        return !this._noUBO
      }
      get isSync() {
        return !this._needSync
      }
      isDynamic() {
        return this._dynamic
      }
      getData() {
        return this._bufferData
      }
      getBuffer() {
        return this._buffer
      }
      getUniformNames() {
        return this._uniformNames
      }
      _fillAlignment(ss) {
        let ws;
        if (ws = ss <= 2 ? ss : 4, this._uniformLocationPointer % ws !== 0) {
          const ss = this._uniformLocationPointer;
          this._uniformLocationPointer += ws - this._uniformLocationPointer % ws;
          const Gs = this._uniformLocationPointer - ss;
          for (let ws = 0; ws < Gs; ws++) this._data.push(0)
        }
      }
      addUniform(ss, ws) {
        let Gs, us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (us > 0 && "number" === typeof ws && (this._uniformArraySizes[ss] = {
            strideSize: ws,
            arraySize: us
          }), void 0 === this._uniformLocations[ss] && (this._uniformNames.push(ss), !this._noUBO)) {
          if (us > 0) {
            if (ws instanceof Array) throw "addUniform should not be use with Array in UBO: " + ss;
            if (this._fillAlignment(4), 16 == ws) ws *= us;
            else {
              ws = ws * us + (4 - ws) * us
            }
            Gs = [];
            for (let ss = 0; ss < ws; ss++) Gs.push(0)
          } else {
            if (ws instanceof Array) Gs = ws, ws = Gs.length;
            else {
              Gs = [];
              for (let ss = 0; ss < ws; ss++) Gs.push(0)
            }
            this._fillAlignment(ws)
          }
          this._uniformSizes[ss] = ws, this._uniformLocations[ss] = this._uniformLocationPointer, this._uniformLocationPointer += ws;
          for (let ss = 0; ss < ws; ss++) this._data.push(Gs[ss]);
          this._needSync = !0
        }
      }
      addMatrix(ss, ws) {
        this.addUniform(ss, Array.prototype.slice.call(ws.MJs()))
      }
      addFloat2(ss, ws, Gs) {
        const us = [ws, Gs];
        this.addUniform(ss, us)
      }
      addFloat3(ss, ws, Gs, us) {
        const ns = [ws, Gs, us];
        this.addUniform(ss, ns)
      }
      addColor3(ss, ws) {
        const Gs = [ws.r, ws.g, ws.b];
        this.addUniform(ss, Gs)
      }
      addColor4(ss, ws, Gs) {
        const us = [ws.r, ws.g, ws.b, Gs];
        this.addUniform(ss, us)
      }
      addVector3(ss, ws) {
        const Gs = [ws.x, ws.y, ws.z];
        this.addUniform(ss, Gs)
      }
      addMatrix3x3(ss) {
        this.addUniform(ss, 12)
      }
      addMatrix2x2(ss) {
        this.addUniform(ss, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const ss = [];
        let ws = 0;
        for (const Gs in this._uniformLocations)
          if (ss.push(Gs), 10 === ++ws) break;
        return ss.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const ss of this._ownerListsBySlot.values()) this._removeOwnerBacklink(ss);
        this._ownerListsBySlot = new Map, this._slotByOwner = new WeakMap, this._slotFrameId = [], this._ownerCount = 0, this._freeSlots = [], this._slotGeneration = []
      }
      get _numBuffers() {
        return this._buffers.length
      }
      get _indexBuffer() {
        return this._bufferIndex
      }
      get name() {
        return this._name
      }
      set name(ss) {
        this._name = ss
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(ss, ws) {
        for (let Gs = 0; Gs < ss.length; ++Gs)
          if (ss[Gs] !== ws[Gs]) return !1;
        return !0
      }
      _copyBuffer(ss, ws) {
        for (let Gs = 0; Gs < ss.length; ++Gs) ws[Gs] = ss[Gs]
      }
      update() {
        if (!this._noUBO)
          if (this.bindUniformBuffer(), this._buffer)
            if (this._dynamic || this._needSync) {
              if (this._buffers && this._buffers.length > 1 && this._buffers[this._bufferIndex][1]) {
                if (this._buffersEqual(this._bufferData, this._buffers[this._bufferIndex][1])) return this._needSync = !1, void(this._createBufferOnWrite = this._trackUBOsInFrame);
                this._copyBuffer(this._bufferData, this._buffers[this._bufferIndex][1])
              }
              this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData), this._needSync = !1, this._createBufferOnWrite = this._trackUBOsInFrame
            } else this._createBufferOnWrite = this._trackUBOsInFrame;
        else this.create()
      }
      _updateOwnerKeyed(ss) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let ws = this._slotByOwner.get(ss);
        if (void 0 === ws && (ws = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(ss, ws), this._ownerCount++, ss._uniformBuffersWithOwnedSlot || (ss._uniformBuffersWithOwnedSlot = []), ss._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(ws, ss._uniformBuffersWithOwnedSlot)), this._slotGeneration[ws] === this._dataGeneration) return this._bufferIndex = ws, this._buffer = this._buffers[ws][0], this.bindUniformBuffer(), this._slotFrameId[ws] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const Gs = this._buffers[ws][1];
        this._slotFrameId[ws] === this._currentFrameId && Gs && !this._buffersEqual(this._bufferData, Gs) && (ws = this._takeFreeSlot(!1)), this._bufferIndex = ws, this._buffer = this._buffers[ws][0], this.bindUniformBuffer();
        const us = this._buffers[ws][1];
        us && this._buffersEqual(this._bufferData, us) || (us && this._copyBuffer(this._bufferData, us), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[ws] = this._currentFrameId, this._slotGeneration[ws] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(ss) {
        for (let Gs = 0; Gs < this._freeSlots.length; ++Gs) {
          const ws = this._freeSlots[Gs];
          if (this._slotFrameId[ws] !== this._currentFrameId) return ss && (this._freeSlots[Gs] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), ws
        }
        this._rebuild();
        const ws = this._buffers.length - 1;
        return ss || this._freeSlots.push(ws), ws
      }
      _releaseOwnerSlot(ss) {
        const ws = this._slotByOwner?.get(ss);
        if (void 0 === ws) return;
        this._slotByOwner.delete(ss);
        const Gs = this._ownerListsBySlot.get(ws);
        Gs && (this._removeOwnerBacklink(Gs), this._ownerListsBySlot.delete(ws)), this._ownerCount--, this._freeSlots.push(ws)
      }
      _removeOwnerBacklink(ss) {
        const ws = ss.indexOf(this); - 1 !== ws && (ss[ws] = ss[ss.length - 1], ss.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(ss, ws, Gs) {
        this._checkNewFrame();
        let ns = this._uniformLocations[ss];
        if (void 0 === ns) {
          if (this._buffer) return void us.c.Error("Cannot add an uniform after UBO has been created. uniformName=" + ss);
          this.addUniform(ss, Gs), ns = this._uniformLocations[ss]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let ss = 0; ss < Gs; ss++) this._bufferData[ns + ss] = ws[ss];
          this._dataGeneration++
        } else {
          let ss = !1;
          for (let us = 0; us < Gs; us++)(16 === Gs && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[ns + us] !== Math.fround(ws[us])) && (ss = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[ns + us] = ws[us]);
          this._needSync = this._needSync || ss, ss && this._dataGeneration++
        }
      }
      updateUniformArray(ss, ws, Gs) {
        this._checkNewFrame();
        const cs = this._uniformLocations[ss];
        if (void 0 === cs) return void us.c.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const Es = this._uniformArraySizes[ss];
        if (this._dynamic) {
          for (let ss = 0; ss < Gs; ss++) this._bufferData[cs + ss] = ws[ss];
          this._dataGeneration++
        } else {
          let ss = !1,
            us = 0,
            Ks = 0;
          for (let bs = 0; bs < Gs; bs++)
            if (this._bufferData[cs + 4 * Ks + us] !== ns.h.FloatRound(ws[bs]) && (ss = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[cs + 4 * Ks + us] = ws[bs]), us++, us === Es.strideSize) {
              for (; us < 4; us++) this._bufferData[cs + 4 * Ks + us] = 0;
              us = 0, Ks++
            } this._needSync = this._needSync || ss, ss && this._dataGeneration++
        }
      }
      _cacheMatrix(ss, ws) {
        this._checkNewFrame();
        const Gs = this._valueCache[ss],
          us = ws.updateFlag;
        return (void 0 === Gs || Gs !== us) && (this._valueCache[ss] = us, !0)
      }
      _updateMatrix3x3ForUniform(ss, ws) {
        for (let Gs = 0; Gs < 3; Gs++) cs._TempBuffer[4 * Gs] = ws[3 * Gs], cs._TempBuffer[4 * Gs + 1] = ws[3 * Gs + 1], cs._TempBuffer[4 * Gs + 2] = ws[3 * Gs + 2], cs._TempBuffer[4 * Gs + 3] = 0;
        this.updateUniform(ss, cs._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(ss, ws) {
        this._currentEffect.setMatrix3x3(ss, ws)
      }
      _updateMatrix2x2ForEffect(ss, ws) {
        this._currentEffect.setMatrix2x2(ss, ws)
      }
      _updateMatrix2x2ForUniform(ss, ws) {
        for (let Gs = 0; Gs < 2; Gs++) cs._TempBuffer[4 * Gs] = ws[2 * Gs], cs._TempBuffer[4 * Gs + 1] = ws[2 * Gs + 1], cs._TempBuffer[4 * Gs + 2] = 0, cs._TempBuffer[4 * Gs + 3] = 0;
        this.updateUniform(ss, cs._TempBuffer, 8)
      }
      _updateFloatForEffect(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(ss + Gs, ws)
      }
      _updateFloatForUniform(ss, ws) {
        cs._TempBuffer[0] = ws, this.updateUniform(ss, cs._TempBuffer, 1)
      }
      _updateFloat2ForEffect(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(ss + us, ws, Gs)
      }
      _updateFloat2ForUniform(ss, ws, Gs) {
        cs._TempBuffer[0] = ws, cs._TempBuffer[1] = Gs, this.updateUniform(ss, cs._TempBuffer, 2)
      }
      _updateFloat3ForEffect(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(ss + ns, ws, Gs, us)
      }
      _updateFloat3ForUniform(ss, ws, Gs, us) {
        cs._TempBuffer[0] = ws, cs._TempBuffer[1] = Gs, cs._TempBuffer[2] = us, this.updateUniform(ss, cs._TempBuffer, 3)
      }
      _updateFloat4ForEffect(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(ss + cs, ws, Gs, us, ns)
      }
      _updateFloat4ForUniform(ss, ws, Gs, us, ns) {
        cs._TempBuffer[0] = ws, cs._TempBuffer[1] = Gs, cs._TempBuffer[2] = us, cs._TempBuffer[3] = ns, this.updateUniform(ss, cs._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[ss]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(ss + Gs, ws);
            break;
          case 3:
            this._currentEffect.setFloatArray3(ss + Gs, ws);
            break;
          case 4:
            this._currentEffect.setFloatArray4(ss + Gs, ws);
            break;
          default:
            this._currentEffect.setFloatArray(ss + Gs, ws)
        }
      }
      _updateFloatArrayForUniform(ss, ws) {
        this.updateUniformArray(ss, ws, ws.length)
      }
      _updateArrayForEffect(ss, ws) {
        this._currentEffect.setArray(ss, ws)
      }
      _updateArrayForUniform(ss, ws) {
        this.updateUniformArray(ss, ws, ws.length)
      }
      _updateIntArrayForEffect(ss, ws) {
        this._currentEffect.setIntArray(ss, ws)
      }
      _updateIntArrayForUniform(ss, ws) {
        cs._TempBufferInt32View.set(ws), this.updateUniformArray(ss, cs._TempBuffer, ws.length)
      }
      _updateUIntArrayForEffect(ss, ws) {
        this._currentEffect.setUIntArray(ss, ws)
      }
      _updateUIntArrayForUniform(ss, ws) {
        cs._TempBufferUInt32View.set(ws), this.updateUniformArray(ss, cs._TempBuffer, ws.length)
      }
      _updateMatrixForEffect(ss, ws) {
        this._currentEffect.setMatrix(ss, ws)
      }
      _updateMatrixForUniform(ss, ws) {
        this._cacheMatrix(ss, ws) && this.updateUniform(ss, ws.MJs(), 16)
      }
      _updateMatricesForEffect(ss, ws) {
        this._currentEffect.setMatrices(ss, ws)
      }
      _updateMatricesForUniform(ss, ws) {
        this.updateUniform(ss, ws, ws.length)
      }
      _updateVector3ForEffect(ss, ws) {
        this._currentEffect.setVector3(ss, ws)
      }
      _updateVector3ForUniform(ss, ws) {
        cs._TempBuffer[0] = ws.x, cs._TempBuffer[1] = ws.y, cs._TempBuffer[2] = ws.z, this.updateUniform(ss, cs._TempBuffer, 3)
      }
      _updateVector4ForEffect(ss, ws) {
        this._currentEffect.setVector4(ss, ws)
      }
      _updateVector4ForUniform(ss, ws) {
        cs._TempBuffer[0] = ws.x, cs._TempBuffer[1] = ws.y, cs._TempBuffer[2] = ws.z, cs._TempBuffer[3] = ws.w, this.updateUniform(ss, cs._TempBuffer, 4)
      }
      _updateColor3ForEffect(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(ss + Gs, ws)
      }
      _updateColor3ForUniform(ss, ws) {
        cs._TempBuffer[0] = ws.r, cs._TempBuffer[1] = ws.g, cs._TempBuffer[2] = ws.b, this.updateUniform(ss, cs._TempBuffer, 3)
      }
      _updateColor4ForEffect(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(ss + us, ws, Gs)
      }
      _updateDirectColor4ForEffect(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(ss + Gs, ws)
      }
      _updateColor4ForUniform(ss, ws, Gs) {
        cs._TempBuffer[0] = ws.r, cs._TempBuffer[1] = ws.g, cs._TempBuffer[2] = ws.b, cs._TempBuffer[3] = Gs, this.updateUniform(ss, cs._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(ss, ws) {
        cs._TempBuffer[0] = ws.r, cs._TempBuffer[1] = ws.g, cs._TempBuffer[2] = ws.b, cs._TempBuffer[3] = ws.a, this.updateUniform(ss, cs._TempBuffer, 4)
      }
      _updateIntForEffect(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(ss + Gs, ws)
      }
      _updateIntForUniform(ss, ws) {
        cs._TempBufferInt32View[0] = ws, this.updateUniform(ss, cs._TempBuffer, 1)
      }
      _updateInt2ForEffect(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(ss + us, ws, Gs)
      }
      _updateInt2ForUniform(ss, ws, Gs) {
        cs._TempBufferInt32View[0] = ws, cs._TempBufferInt32View[1] = Gs, this.updateUniform(ss, cs._TempBuffer, 2)
      }
      _updateInt3ForEffect(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(ss + ns, ws, Gs, us)
      }
      _updateInt3ForUniform(ss, ws, Gs, us) {
        cs._TempBufferInt32View[0] = ws, cs._TempBufferInt32View[1] = Gs, cs._TempBufferInt32View[2] = us, this.updateUniform(ss, cs._TempBuffer, 3)
      }
      _updateInt4ForEffect(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(ss + cs, ws, Gs, us, ns)
      }
      _updateInt4ForUniform(ss, ws, Gs, us, ns) {
        cs._TempBufferInt32View[0] = ws, cs._TempBufferInt32View[1] = Gs, cs._TempBufferInt32View[2] = us, cs._TempBufferInt32View[3] = ns, this.updateUniform(ss, cs._TempBuffer, 4)
      }
      _updateUIntForEffect(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(ss + Gs, ws)
      }
      _updateUIntForUniform(ss, ws) {
        cs._TempBufferUInt32View[0] = ws, this.updateUniform(ss, cs._TempBuffer, 1)
      }
      _updateUInt2ForEffect(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(ss + us, ws, Gs)
      }
      _updateUInt2ForUniform(ss, ws, Gs) {
        cs._TempBufferUInt32View[0] = ws, cs._TempBufferUInt32View[1] = Gs, this.updateUniform(ss, cs._TempBuffer, 2)
      }
      _updateUInt3ForEffect(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(ss + ns, ws, Gs, us)
      }
      _updateUInt3ForUniform(ss, ws, Gs, us) {
        cs._TempBufferUInt32View[0] = ws, cs._TempBufferUInt32View[1] = Gs, cs._TempBufferUInt32View[2] = us, this.updateUniform(ss, cs._TempBuffer, 3)
      }
      _updateUInt4ForEffect(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(ss + cs, ws, Gs, us, ns)
      }
      _updateUInt4ForUniform(ss, ws, Gs, us, ns) {
        cs._TempBufferUInt32View[0] = ws, cs._TempBufferUInt32View[1] = Gs, cs._TempBufferUInt32View[2] = us, cs._TempBufferUInt32View[3] = ns, this.updateUniform(ss, cs._TempBuffer, 4)
      }
      setTexture(ss, ws) {
        this._currentEffect.setTexture(ss, ws)
      }
      setTextureArray(ss, ws) {
        this._currentEffect.setTextureArray(ss, ws)
      }
      bindTexture(ss, ws) {
        this._currentEffect._bindTexture(ss, ws)
      }
      updateUniformDirectly(ss, ws) {
        this.updateUniform(ss, ws, ws.length), this.update()
      }
      bindToEffect(ss, ws) {
        this._currentEffect = ss, this._currentEffectName = ws
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(ss) {
        if (!this._buffers) return this._buffer === ss;
        for (let ws = 0; ws < this._buffers.length; ++ws) {
          if (this._buffers[ws][0] === ss) return this._bufferIndex = ws, this._buffer = ss, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[ws][1] && (this._bufferData.set(this._buffers[ws][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(ss) {
        return void 0 !== this._uniformLocations[ss]
      }
      dispose() {
        if (this._noUBO) return;
        const ss = this._engine._uniformBuffers,
          ws = ss.indexOf(this);
        if (-1 !== ws && (ss[ws] = ss[ss.length - 1], ss.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let ss = 0; ss < this._buffers.length; ++ss) {
            const ws = this._buffers[ss][0];
            this._engine._releaseBuffer(ws)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    cs._MAX_UNIFORM_SIZE = 256, cs._TempBuffer = new Float32Array(cs._MAX_UNIFORM_SIZE), cs._TempBufferInt32View = new Int32Array(cs._TempBuffer.buffer), cs._TempBufferUInt32View = new Uint32Array(cs._TempBuffer.buffer)
  },
  44425: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    var us = Gs(44430);
    class ns extends us.d {
      constructor(ss) {
        super(), this._buffer = ss
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  44520: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs,
      f: () => os
    });
    const us = "__bjs_serializable__",
      ns = new WeakMap;

    function cs(ss, ws) {
      return Object.prototype.hasOwnProperty.call(ss, ws)
    }
    const Es = function() {
      let ss = Symbol.metadata;
      return ss || (ss = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: ss
      })), ss
    }();

    function Ks(ss) {
      return "function" === typeof ss ? ss : ss?.constructor
    }

    function bs(ss) {
      if (!ss) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Es)}) polyfill must run before decorated classes are evaluated.`);
      return cs(ss, us) || (ss[us] = {}), ss[us]
    }

    function os(ss) {
      const ws = Ks(ss),
        Gs = ws ? ws[Es] : void 0;
      if (!Gs) return {};
      const bs = ns.get(Gs);
      if (bs) return bs;
      const os = {},
        Zs = [];
      let Us = Gs;
      for (; Us;) Zs.push(Us), Us = Object.getPrototypeOf(Us);
      for (const ns of Zs)
        if (cs(ns, us)) {
          const ss = ns[us];
          for (const ws in ss) os[ws] = ss[ws]
        } return ns.set(Gs, os), os
    }
  },
  44513: (ss, ws, Gs) => {
    Gs.d(ws, {
      C: () => ks,
      E: () => Ks,
      H: () => Zs,
      L: () => Us,
      P: () => Es,
      e: () => Cs,
      i: () => cs,
      k: () => ls,
      o: () => xs,
      s: () => bs,
      t: () => qs,
      u: () => os,
      v: () => Qs,
      y: () => Ps
    });
    var us = Gs(44520);

    function ns(ss, ws) {
      return (Gs, ns) => {
        if (!ns.metadata) return;
        const cs = String(ns.name),
          Es = (0, us.e)(ns.metadata);
        Es[cs] || (Es[cs] = {
          type: ss,
          sourceName: ws
        })
      }
    }

    function cs(ss) {
      return function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (Gs, us) => {
          const ns = ws || "_" + String(us.name);
          return {
            init(ss) {
              return void 0 === ss && ns in this || (this[ns] = ss), ss
            },
            get() {
              return this[ns]
            },
            set(ws) {
              "function" === typeof this[ns]?.equals && this[ns].equals(ws) || this[ns] !== ws && (this[ns] = ws, this[ss]())
            }
          }
        }
      }(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Es(ss) {
      return ns(0, ss)
    }

    function Ks(ss) {
      return ns(1, ss)
    }

    function bs(ss) {
      return ns(2, ss)
    }

    function os(ss) {
      return ns(3, ss)
    }

    function Zs(ss) {
      return ns(4, ss)
    }

    function Us(ss) {
      return ns(5, ss)
    }

    function Ps(ss) {
      return ns(6, ss)
    }

    function xs(ss) {
      return ns(7, ss)
    }

    function qs(ss) {
      return ns(8, ss)
    }

    function ks(ss) {
      return ns(10, ss)
    }

    function Qs(ss) {
      return ns(12, ss)
    }

    function Ms(ss, ws, Gs) {
      const us = String(ws.name);
      let ns = null;
      const cs = function() {
        if (null === ns) {
          ns = ss, "undefined" !== typeof _native && _native[us] && (ns = Gs(_native[us], ss));
          const Es = this && (ws.static ? this : Object.getPrototypeOf(this));
          Es?.[us] === cs && (Es[us] = ns)
        }
        for (var Es = arguments.length, Ks = new Array(Es), bs = 0; bs < Es; bs++) Ks[bs] = arguments[bs];
        return ns.apply(this, Ks)
      };
      return cs
    }

    function ls(ss, ws) {
      return Ms(ss, ws, (ss => ss))
    }

    function Cs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (Gs, us) => {
        const ns = ws || "_" + String(us.name);
        return {
          get() {
            return this[ns]?.value
          },
          set(ws) {
            "function" === typeof this[ns]?.value?.equals && this[ns].value.equals(ws) || this[ns].value !== ws && (this[ns].value = ws, this[ss]())
          }
        }
      }
    }
    ls.filter = function(ss) {
      return (ws, Gs) => Ms(ws, Gs, ((ws, Gs) => function() {
        for (var us = arguments.length, ns = new Array(us), cs = 0; cs < us; cs++) ns[cs] = arguments[cs];
        return ss(...ns) ? ws(...ns) : Gs.apply(this, ns)
      }))
    }
  },
  44535: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => os
    });
    var us = Gs(44391),
      ns = Gs(44539),
      cs = Gs(41193),
      Es = Gs(41092),
      Ks = Gs(44520);
    const bs = function(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const cs = ss();
      ns.c && ns.c.HasTags(ws) && ns.c.AddTagsTo(cs, ns.c.GetTags(ws, !0));
      const Es = (0, Ks.f)(cs),
        bs = {};
      for (const ns in Es) {
        const ss = Es[ns],
          Ks = ws[ns],
          Zs = ss.type;
        if (void 0 !== Ks && null !== Ks && ("uniqueId" !== ns || os.AllowLoadingUniqueId)) switch (Zs) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof Ks.slice ? cs[ns] = Ks.slice() : cs[ns] = Ks;
            break;
          case 1:
            us.cloneTexturesOnlyOnce && bs[Ks.uniqueId] ? cs[ns] = bs[Ks.uniqueId] : (cs[ns] = Gs || Ks.isRenderTarget ? Ks : Ks.clone(), bs[Ks.uniqueId] = cs[ns]);
            break;
          case 2:
          case 3:
          case 4:
          case 5:
          case 7:
          case 8:
          case 10:
          case 12:
          case 13:
            cs[ns] = Gs ? Ks : Ks.clone()
        }
      }
      return cs
    };
    class os {
      static AppendSerializedAnimations(ss, ws) {
        if (ss.animations) {
          ws.animations = [];
          for (let Gs = 0; Gs < ss.animations.length; Gs++) {
            const us = ss.animations[Gs];
            ws.animations.push(us.serialize())
          }
        }
      }
      static Serialize(ss, ws) {
        ws || (ws = {}), ns.c && (ws.tags = ns.c.GetTags(ss));
        const Gs = (0, Ks.f)(ss);
        for (const us in Gs) {
          const ns = Gs[us],
            cs = ns.sourceName || us,
            Es = ns.type,
            Ks = ss[us];
          if (void 0 !== Ks && null !== Ks && ("uniqueId" !== us || os.AllowLoadingUniqueId)) switch (Es) {
            case 0:
              Array.isArray(Ks) ? ws[cs] = Ks.slice() : ws[cs] = Ks;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              ws[cs] = Ks.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              ws[cs] = Ks.MJs();
              break;
            case 6:
            case 11:
              ws[cs] = Ks.id
          }
        }
        return ws
      }
      static ParseProperties(ss, ws, Gs, us) {
        us || (us = "");
        const ns = (0, Ks.f)(ws);
        for (const Ks in ns) {
          const bs = ns[Ks],
            Zs = ss[bs.sourceName || Ks],
            Us = bs.type;
          if (void 0 !== Zs && null !== Zs && ("uniqueId" !== Ks || os.AllowLoadingUniqueId)) {
            const ss = ws;
            switch (Us) {
              case 0:
                ss[Ks] = Zs;
                break;
              case 1:
                Gs && (ss[Ks] = os._TextureParser(Zs, Gs, us));
                break;
              case 2:
                ss[Ks] = cs.d.FromArray(Zs);
                break;
              case 3:
                ss[Ks] = os._FresnelParametersParser(Zs);
                break;
              case 4:
                ss[Ks] = Es.m.FromArray(Zs);
                break;
              case 5:
                ss[Ks] = Es.o.FromArray(Zs);
                break;
              case 6:
                Gs && (ss[Ks] = Gs.getLastMeshById(Zs));
                break;
              case 7:
                ss[Ks] = os._ColorCurvesParser(Zs);
                break;
              case 8:
                ss[Ks] = cs.e.FromArray(Zs);
                break;
              case 9:
                ss[Ks] = os._ImageProcessingConfigurationParser(Zs);
                break;
              case 10:
                ss[Ks] = Es.g.FromArray(Zs);
                break;
              case 11:
                Gs && (ss[Ks] = Gs.getCameraById(Zs));
                break;
              case 12:
                ss[Ks] = Es.d.FromArray(Zs);
                break;
              case 13:
                ss[Ks] = Es.s.FromArray(Zs)
            }
          }
        }
      }
      static Parse(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const cs = ss();
        return ns.c && ns.c.AddTagsTo(cs, ws.tags), os.ParseProperties(ws, cs, Gs, us), cs
      }
      static Clone(ss, ws) {
        return bs(ss, ws, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(ss, ws) {
        return bs(ss, ws, !0)
      }
    }
    os.AllowLoadingUniqueId = !1, os._ImageProcessingConfigurationParser = ss => {
      throw (0, us.n)("ImageProcessingConfiguration")
    }, os._FresnelParametersParser = ss => {
      throw (0, us.n)("FresnelParameters")
    }, os._ColorCurvesParser = ss => {
      throw (0, us.n)("ColorCurves")
    }, os._TextureParser = (ss, ws, Gs) => {
      throw (0, us.n)("Texture")
    }
  },
  44454: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns
    });
    var us = Gs(44411);
    class ns {
      get min() {
        return this._min
      }
      get max() {
        return this._max
      }
      get average() {
        return this._average
      }
      get lastSecAverage() {
        return this._lastSecAverage
      }
      get current() {
        return this._current
      }
      get total() {
        return this._totalAccumulated
      }
      get count() {
        return this._totalValueCount
      }
      constructor() {
        this._startMonitoringTime = 0, this._min = 0, this._max = 0, this._hasResult = !1, this._hasCurrentValue = !1, this._average = 0, this._lastSecAverage = 0, this._current = 0, this._totalValueCount = 0, this._totalAccumulated = 0, this._lastSecAccumulated = 0, this._lastSecTime = 0, this._lastSecValueCount = 0
      }
      fetchNewFrame() {
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = ns.Enabled, this._lastSecValueCount++
      }
      addCount(ss, ws) {
        ns.Enabled && (this._current += ss, this._hasCurrentValue = !0, ws && this._fetchResult())
      }
      beginMonitoring() {
        ns.Enabled && (this._startMonitoringTime = us.d.Now)
      }
      endMonitoring() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!ns.Enabled) return;
        ss && this.fetchNewFrame();
        const ws = us.d.Now;
        this._current = ws - this._startMonitoringTime, this._hasCurrentValue = !0, ss && this._fetchResult()
      }
      ho() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const ss = us.d.Now;
        ss - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = ss, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    ns.Enabled = !0
  },
  44614: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      e: () => us
    });
    class us {
      constructor(ss) {
        this.length = 0, this.data = new Array(ss), this._id = us._GlobalId++
      }
      push(ss) {
        this.data[this.length++] = ss, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(ss) {
        for (let ws = 0; ws < this.length; ws++) ss(this.data[ws])
      }
      sort(ss) {
        this.data.sort(ss)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(ss) {
        if (0 !== ss.length) {
          this.length + ss.length > this.data.length && (this.data.length = 2 * (this.length + ss.length));
          for (let ws = 0; ws < ss.length; ws++) this.data[this.length++] = (ss.data || ss)[ws]
        }
      }
      indexOf(ss) {
        const ws = this.data.indexOf(ss);
        return ws >= this.length ? -1 : ws
      }
      contains(ss) {
        return -1 !== this.indexOf(ss)
      }
    }
    us._GlobalId = 0;
    class ns extends us {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(ss) {
        super.push(ss), ss.__smartArrayFlags || (ss.__smartArrayFlags = {}), ss.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(ss) {
        return (!ss.__smartArrayFlags || ss.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(ss), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(ss) {
        if (0 !== ss.length) {
          this.length + ss.length > this.data.length && (this.data.length = 2 * (this.length + ss.length));
          for (let ws = 0; ws < ss.length; ws++) {
            const Gs = (ss.data || ss)[ws];
            this.pushNoDuplicate(Gs)
          }
        }
      }
    }
  },
  44539: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    class us {
      static Eval(ss, ws) {
        return "true" === (ss = ss.match(/\([^()]*\)/g) ? ss.replace(/\([^()]*\)/g, (ss => (ss = ss.slice(1, ss.length - 1), us._HandleParenthesisContent(ss, ws)))) : us._HandleParenthesisContent(ss, ws)) || "false" !== ss && us.Eval(ss, ws)
      }
      static _HandleParenthesisContent(ss, ws) {
        let Gs;
        ws = ws || (ss => "true" === ss);
        const ns = ss.split("||");
        for (const cs in ns)
          if (Object.prototype.hasOwnProperty.call(ns, cs)) {
            let ss = us._SimplifyNegation(ns[cs].trim());
            const Es = ss.split("&&");
            if (Es.length > 1)
              for (let ns = 0; ns < Es.length; ++ns) {
                const cs = us._SimplifyNegation(Es[ns].trim());
                if (Gs = "true" !== cs && "false" !== cs ? "!" === cs[0] ? !ws(cs.substring(1)) : ws(cs) : "true" === cs, !Gs) {
                  ss = "false";
                  break
                }
              }
            if (Gs || "true" === ss) {
              Gs = !0;
              break
            }
            Gs = "true" !== ss && "false" !== ss ? "!" === ss[0] ? !ws(ss.substring(1)) : ws(ss) : "true" === ss
          } return Gs ? "true" : "false"
      }
      static _SimplifyNegation(ss) {
        return "!true" === (ss = (ss = ss.replace(/^[\s!]+/, (ss => (ss = ss.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? ss = "false" : "!false" === ss && (ss = "true"), ss
      }
    }
    class ns {
      static EnableFor(ss) {
        ss._tags = ss._tags || {}, ss.hasTags = () => ns.HasTags(ss), ss.addTags = ws => ns.AddTagsTo(ss, ws), ss.removeTags = ws => ns.RemoveTagsFrom(ss, ws), ss.matchesTagsQuery = ws => ns.MatchesQuery(ss, ws)
      }
      static DisableFor(ss) {
        delete ss._tags, delete ss.hasTags, delete ss.addTags, delete ss.removeTags, delete ss.matchesTagsQuery
      }
      static HasTags(ss) {
        if (!ss._tags) return !1;
        const ws = ss._tags;
        for (const Gs in ws)
          if (Object.prototype.hasOwnProperty.call(ws, Gs)) return !0;
        return !1
      }
      static GetTags(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss._tags) return null;
        if (ws) {
          const ws = [];
          for (const Gs in ss._tags) Object.prototype.hasOwnProperty.call(ss._tags, Gs) && !0 === ss._tags[Gs] && ws.push(Gs);
          return ws.join(" ")
        }
        return ss._tags
      }
      static AddTagsTo(ss, ws) {
        if (!ws) return;
        if ("string" !== typeof ws) return;
        const Gs = ws.split(" ");
        for (const us of Gs) ns._AddTagTo(ss, us)
      }
      static _AddTagTo(ss, ws) {
        "" !== (ws = ws.trim()) && "true" !== ws && "false" !== ws && (ws.match(/[\s]/) || ws.match(/^([!]|([|]|[&]){2})/) || (ns.EnableFor(ss), ss._tags[ws] = !0))
      }
      static RemoveTagsFrom(ss, ws) {
        if (!ns.HasTags(ss)) return;
        const Gs = ws.split(" ");
        for (const us in Gs) ns._RemoveTagFrom(ss, Gs[us])
      }
      static _RemoveTagFrom(ss, ws) {
        delete ss._tags[ws]
      }
      static MatchesQuery(ss, ws) {
        return void 0 === ws || ("" === ws ? ns.HasTags(ss) : us.Eval(ws, (ws => ns.HasTags(ss) && ss._tags[ws])))
      }
    }
  },
  44662: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(44657),
      ns = Gs(41119);
    class cs {
      constructor(ss) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new ns.b, this._scene = ss
      }
      _prepareBuffers() {
        if (this._vertexBuffers[us.h.PositionKind]) return;
        const ss = [];
        ss.push(1, 1), ss.push(-1, 1), ss.push(-1, -1), ss.push(1, -1), this._vertexBuffers[us.h.PositionKind] = new us.h(this._scene.NP(), ss, us.h.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const ss = [];
        ss.push(0), ss.push(1), ss.push(2), ss.push(0), ss.push(2), ss.push(3), this._indexBuffer = this._scene.NP().createIndexBuffer(ss)
      }
      _getActivePostProcesses(ss) {
        const ws = this._activePostProcesses;
        ws.length = 0;
        for (let Gs = 0; Gs < ss.length; Gs++) {
          const us = ss[Gs];
          us && ws.push(us)
        }
        return ws
      }
      _rebuild() {
        const ss = this._vertexBuffers[us.h.PositionKind];
        ss && (ss._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Gs = this._scene.activeCamera;
        return !!Gs && (ws = ws || this._getActivePostProcesses(Gs._postProcesses), !(!ws || 0 === ws.length || !this._scene.postProcessesEnabled) && (ws[0].activate(Gs, ss, null !== ws && void 0 !== ws), !0))
      }
      directRender(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ss.length;
        const Ks = this._scene.NP();
        for (let bs = 0; bs < Es; bs++) {
          bs < ss.length - 1 ? ss[bs + 1].activate(this._scene.activeCamera || this._scene, ws?.texture) : (ws ? Ks.bindFramebuffer(ws, us, void 0, void 0, Gs, ns) : cs || Ks.restoreDefaultFramebuffer(), Ks._debugInsertMarker?.(`post process ${ss[bs].name} output`));
          const Es = ss[bs],
            os = Es.apply();
          os && (Es.onBeforeRenderObservable.notifyObservers(os), this._prepareBuffers(), Ks.bindBuffers(this._vertexBuffers, this._indexBuffer, os), Ks.drawElementsType(0, 0, 6), Es.onAfterRenderObservable.notifyObservers(os))
        }
        Ks.setDepthBuffer(!0), Ks.setDepthWrite(!0)
      }
      _finalizeFrame(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const cs = this._scene.activeCamera;
        if (!cs) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (us = us || this._getActivePostProcesses(cs._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const Es = this._scene.NP();
        for (let Ks = 0, bs = us.length; Ks < bs; Ks++) {
          const os = us[Ks];
          if (Ks < bs - 1 ? os._outputTexture = us[Ks + 1].activate(cs, ws?.texture) : (ws ? (Es.bindFramebuffer(ws, Gs, void 0, void 0, ns), os._outputTexture = ws) : (Es.restoreDefaultFramebuffer(), os._outputTexture = null), Es._debugInsertMarker?.(`post process ${us[Ks].name} output`)), ss) break;
          const Zs = os.apply();
          Zs && (os.onBeforeRenderObservable.notifyObservers(Zs), this._prepareBuffers(), Es.bindBuffers(this._vertexBuffers, this._indexBuffer, Zs), Es.drawElementsType(0, 0, 6), os.onAfterRenderObservable.notifyObservers(Zs))
        }
        Es.setDepthBuffer(!0), Es.setDepthWrite(!0), Es.setAlphaMode(0)
      }
      dispose() {
        const ss = this._vertexBuffers[us.h.PositionKind];
        ss && (ss.dispose(), this._vertexBuffers[us.h.PositionKind] = null), this._indexBuffer && (this._scene.NP()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  44677: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os
    });
    var us = Gs(44614),
      ns = Gs(41092);
    const cs = [],
      Es = [];
    let Ks = !1;

    function bs(ss, ws) {
      for (; ss.length < ws;) ss.push(void 0)
    }
    class os {
      set opaqueSortCompareFn(ss) {
        this._opaqueSortCompareFn = ss || os.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(ss) {
        this._alphaTestSortCompareFn = ss || os.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(ss) {
        this._transparentSortCompareFn = ss || os.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = ss, this._opaqueSubMeshes = new us.e(256), this._transparentSubMeshes = new us.e(256), this._alphaTestSubMeshes = new us.e(256), this._depthOnlySubMeshes = new us.e(256), this._particleSystems = new us.e(256), this._spriteManagers = new us.e(256), this._empty = !0, this._edgesRenderers = new us.c(16), this.disableDepthPrePass = !1, this._scene = ws, this.opaqueSortCompareFn = Gs, this.alphaTestSortCompareFn = ns, this.transparentSortCompareFn = cs
      }
      render(ss, ws, Gs, us) {
        let ns = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Es = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Ks = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          bs = arguments.length > 8 ? arguments[8] : void 0;
        if (ss) return void ss(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const os = this._scene.NP();
        ns && 0 !== this._depthOnlySubMeshes.length && (os.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), os.setColorWrite(!0)), cs && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), Es && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const Zs = os.getStencilBuffer();
        if (os.setStencilBuffer(!1), ws && this._renderSprites(), Gs && this._renderParticles(us), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), Ks && (bs || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (os.setStencilBuffer(Zs), bs) bs(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const ss = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            ss.length && this._renderTransparent(ss)
          } else this._renderTransparent(this._transparentSubMeshes);
          os.setAlphaMode(0)
        }
        if (os.setStencilBuffer(!1), cs && this._edgesRenderers.length) {
          for (let ss = 0; ss < this._edgesRenderers.length; ss++) this._edgesRenderers.data[ss].render();
          os.setAlphaMode(0)
        }
        os.setStencilBuffer(Zs)
      }
      _renderOpaqueSorted(ss) {
        os._RenderSorted(ss, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(ss) {
        os._RenderSorted(ss, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(ss) {
        os._RenderSorted(ss, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(ss, ws, Gs, us, cs) {
        let Zs, Us = 0;
        const Ps = Gs ? Gs.globalPosition : os._ZeroVector;
        if (us && ws !== os.PainterSortCompare)
          for (; Us < ss.length; Us++) Zs = ss.data[Us], Zs._alphaIndex = Zs.getMesh().alphaIndex, Zs._distanceToCamera = ns.o.Distance(Zs.P_().ybs.centerWorld, Ps);
        const xs = ss.length;
        let qs = ss.data;
        const ks = xs !== qs.length && !Ks;
        if (ks) {
          for (Ks = !0, bs(Es, xs), Us = 0; Us < xs; Us++) Es[Us] = qs[Us];
          qs = Es
        } else xs !== qs.length && (qs = qs.slice(0, xs));
        try {
          ws && os._StableSort(qs, xs, ws), os._DrawSorted(qs, xs, us, cs)
        } finally {
          ks && (Es.fill(void 0, 0, xs), Ks = !1)
        }
      }
      static _DrawSorted(ss, ws, Gs, us) {
        let ns;
        const cs = ss[0].getMesh().RY();
        for (let Es = 0; Es < ws; Es++) {
          if (ns = ss[Es], cs._activeMeshesFrozenButKeepClipping && !ns.isInFrustum(cs._frustumPlanes)) continue;
          let ws = !1;
          if (Gs) {
            const ss = ns.sx();
            if (ss && ss.needDepthPrePass && !us) {
              ws = !0;
              const Gs = ss.RY().NP();
              Gs.setColorWrite(!1), Gs.setAlphaMode(0), ns.render(!1), Gs.setColorWrite(!0)
            }
          }
          const Ks = ns._renderingMesh;
          !ws && Ks._renderRunFollower(ns, Gs) || ns.render(Gs)
        }
      }
      static _StableSort(ss, ws, Gs) {
        for (let us = 0; us < ws; us += 16) {
          const ns = Math.min(us + 16, ws);
          for (let ws = us + 1; ws < ns; ws++) {
            const ns = ss[ws];
            let cs = us,
              Es = ws;
            for (; cs < Es;) {
              const ws = cs + Es >>> 1;
              Gs(ns, ss[ws]) < 0 ? Es = ws : cs = ws + 1
            }
            for (let Gs = ws; Gs > cs; Gs--) ss[Gs] = ss[Gs - 1];
            ss[cs] = ns
          }
        }
        if (!(ws <= 16)) {
          bs(cs, ws);
          try {
            let us = ss,
              ns = cs;
            for (let ss = 16; ss < ws; ss *= 2) {
              for (let Es = 0; Es < ws; Es += 2 * ss) {
                const cs = Math.min(Es + ss, ws),
                  Ks = Math.min(Es + 2 * ss, ws);
                let bs = Es,
                  os = cs,
                  Zs = Es;
                if (cs < Ks && Gs(us[cs], us[cs - 1]) < 0)
                  for (; bs < cs && os < Ks;) ns[Zs++] = Gs(us[os], us[bs]) < 0 ? us[os++] : us[bs++];
                for (; bs < cs;) ns[Zs++] = us[bs++];
                for (; os < Ks;) ns[Zs++] = us[os++]
              }
              const cs = ns;
              ns = us, us = cs
            }
            if (us !== ss)
              for (let Gs = 0; Gs < ws; Gs++) ss[Gs] = us[Gs]
          } finally {
            cs.fill(void 0, 0, ws)
          }
        }
      }
      static defaultTransparentSortCompare(ss, ws) {
        return ss._alphaIndex > ws._alphaIndex ? 1 : ss._alphaIndex < ws._alphaIndex ? -1 : os.backToFrontSortCompare(ss, ws)
      }
      static backToFrontSortCompare(ss, ws) {
        return ss._distanceToCamera < ws._distanceToCamera ? 1 : ss._distanceToCamera > ws._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(ss, ws) {
        return ss._distanceToCamera < ws._distanceToCamera ? -1 : ss._distanceToCamera > ws._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(ss, ws) {
        const Gs = ss.getMesh(),
          us = ws.getMesh();
        return Gs.material && us.material ? Gs.material.uniqueId - us.material.uniqueId : Gs.uniqueId - us.uniqueId
      }
      prepare() {
        this._opaqueSubMeshes.reset(), this._transparentSubMeshes.reset(), this._alphaTestSubMeshes.reset(), this._depthOnlySubMeshes.reset(), this._particleSystems.reset(), this.prepareSprites(), this._edgesRenderers.reset(), this._empty = !0
      }
      prepareSprites() {
        this._spriteManagers.reset()
      }
      dispose() {
        this._opaqueSubMeshes.dispose(), this._transparentSubMeshes.dispose(), this._alphaTestSubMeshes.dispose(), this._depthOnlySubMeshes.dispose(), this._particleSystems.dispose(), this._spriteManagers.dispose(), this._edgesRenderers.dispose()
      }
      dispatch(ss, ws, Gs) {
        void 0 === ws && (ws = ss.getMesh()), void 0 === Gs && (Gs = ss.sx()), null !== Gs && void 0 !== Gs && (Gs.needAlphaBlendingForMesh(ws) ? this._transparentSubMeshes.push(ss) : Gs.needAlphaTestingForMesh(ws) ? (Gs.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ss), this._alphaTestSubMeshes.push(ss)) : (Gs.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ss), this._opaqueSubMeshes.push(ss)), ws._renderingGroup = this, ws._edgesRenderer && ws.isEnabled() && ws.isVisible && ws._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(ws._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(ss) {
        this._spriteManagers.push(ss), this._empty = !1
      }
      dispatchParticles(ss) {
        this._particleSystems.push(ss), this._empty = !1
      }
      _renderParticles(ss) {
        if (0 === this._particleSystems.length) return;
        const ws = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let Gs = 0; Gs < this._particleSystems.length; Gs++) {
          const us = this._particleSystems.data[Gs];
          if (0 === (ws && ws.layerMask & us.layerMask)) continue;
          const ns = us.emitter;
          ns.position && ss && -1 === ss.indexOf(ns) || this._scene._activeParticles.addCount(us.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const ss = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let ws = 0; ws < this._spriteManagers.length; ws++) {
          const Gs = this._spriteManagers.data[ws];
          0 !== (ss && ss.layerMask & Gs.layerMask) && Gs.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    os._ZeroVector = ns.o.Zero()
  },
  44673: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(44677);
    class ns {}
    class cs {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ss) {
        this._disableDepthPrePass = ss;
        for (const ws of this._renderingGroups) ws.disableDepthPrePass = ss
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(ss) {
        ss !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = ss, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const ss of this._scene.meshes)
          if (ss.JI)
            for (const ws of ss.JI) ws._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const ss of this._scene.spriteManagers) ss._wasDispatched = !1;
        for (const ss of this._scene.xI) ss._wasDispatched = !1
      }
      constructor(ss) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new ns, this._maintainStateBetweenFrames = !1, this._scene = ss;
        for (let ws = cs.MIN_RENDERINGGROUPS; ws < cs.MAX_RENDERINGGROUPS; ws++) this._autoClearDepthStencil[ws] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(ss) {
        const ws = ss || 0;
        return this._prepareRenderingGroup(ws), this._renderingGroups[ws]
      }
      _clearDepthStencilBuffer() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.NP().clear(null, !1, ss, ws), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(ss, ws, Gs, us) {
        let ns = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ks = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          bs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          os = arguments.length > 8 ? arguments[8] : void 0,
          Zs = arguments.length > 9 ? arguments[9] : void 0;
        const Us = this._renderingGroupInfo;
        Us.Zq = this._scene, Us.camera = this._scene.activeCamera, Us.renderingManager = this;
        const Ps = Zs ?? this._scene.spriteManagers;
        if (Ps && us)
          for (let cs = 0; cs < Ps.length; cs++) {
            const ss = Ps[cs];
            this.dispatchSprites(ss)
          }
        for (let xs = cs.MIN_RENDERINGGROUPS; xs < cs.MAX_RENDERINGGROUPS; xs++) {
          this._depthStencilBufferAlreadyCleaned = xs === cs.MIN_RENDERINGGROUPS;
          const Zs = this._renderingGroups[xs];
          if (!Zs || Zs._empty) continue;
          const Ps = 1 << xs;
          if (Us.renderingGroupId = xs, this._scene.onBeforeRenderingGroupObservable.notifyObservers(Us, Ps), cs.AUTOCLEAR) {
            const ss = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(xs) : this._autoClearDepthStencil[xs];
            ss && ss.autoClear && this._clearDepthStencilBuffer(ss.depth, ss.stencil)
          }
          for (let ss = 0, ws = this._scene._beforeRenderingGroupDrawStage; ss < ws.length; ss++) {
            ws[ss].action(xs)
          }
          Zs.render(ss, us, Gs, ws, ns, Es, Ks, bs, os);
          for (let ss = 0, ws = this._scene._afterRenderingGroupDrawStage; ss < ws.length; ss++) {
            ws[ss].action(xs)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(Us, Ps)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let ss = cs.MIN_RENDERINGGROUPS; ss < cs.MAX_RENDERINGGROUPS; ss++) {
            const ws = this._renderingGroups[ss];
            ws && ws.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let ss = cs.MIN_RENDERINGGROUPS; ss < cs.MAX_RENDERINGGROUPS; ss++) {
            const ws = this._renderingGroups[ss];
            ws && ws.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let ss = cs.MIN_RENDERINGGROUPS; ss < cs.MAX_RENDERINGGROUPS; ss++) {
          const ws = this._renderingGroups[ss];
          ws && ws.dispose()
        }
      }
      _prepareRenderingGroup(ss) {
        void 0 === this._renderingGroups[ss] && (this._renderingGroups[ss] = new us.d(ss, this._scene, this._customOpaqueSortCompareFn[ss], this._customAlphaTestSortCompareFn[ss], this._customTransparentSortCompareFn[ss]), this._renderingGroups[ss].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(ss) {
        this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ss.renderingGroupId).dispatchSprites(ss))
      }
      dispatchParticles(ss) {
        this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ss.renderingGroupId).dispatchParticles(ss))
      }
      dispatch(ss, ws, Gs) {
        void 0 === ws && (ws = ss.getMesh()), this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ws.renderingGroupId).dispatch(ss, ws, Gs))
      }
      setRenderingOrder(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[ss] = ws, this._customAlphaTestSortCompareFn[ss] = Gs, this._customTransparentSortCompareFn[ss] = us, this._renderingGroups[ss]) {
          const ws = this._renderingGroups[ss];
          ws.opaqueSortCompareFn = this._customOpaqueSortCompareFn[ss], ws.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[ss], ws.transparentSortCompareFn = this._customTransparentSortCompareFn[ss]
        }
      }
      setRenderingAutoClearDepthStencil(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[ss] = {
          autoClear: ws,
          depth: Gs,
          stencil: us
        }
      }
      getAutoClearDepthStencilSetup(ss) {
        return this._autoClearDepthStencil[ss]
      }
    }
    cs.MAX_RENDERINGGROUPS = 4, cs.MIN_RENDERINGGROUPS = 0, cs.AUTOCLEAR = !0
  },
  44416: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      constructor(ss) {
        this._supportBlendParametersPerTarget = ss, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(ss) {
        this.setAlphaBlend(ss)
      }
      setAlphaBlend(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[ws] !== ss && (ss ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[ws] = ss, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(ss, ws, Gs, us) {
        this._blendConstants[0] === ss && this._blendConstants[1] === ws && this._blendConstants[2] === Gs && this._blendConstants[3] === us || (this._blendConstants[0] = ss, this._blendConstants[1] = ws, this._blendConstants[2] = Gs, this._blendConstants[3] = us, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(ss, ws, Gs, us) {
        const ns = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[ns + 0] === ss && this._blendFunctionParameters[ns + 1] === ws && this._blendFunctionParameters[ns + 2] === Gs && this._blendFunctionParameters[ns + 3] === us || (this._blendFunctionParameters[ns + 0] = ss, this._blendFunctionParameters[ns + 1] = ws, this._blendFunctionParameters[ns + 2] = Gs, this._blendFunctionParameters[ns + 3] = us, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(ss, ws) {
        const Gs = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[Gs + 0] === ss && this._blendEquationParameters[Gs + 1] === ws || (this._blendEquationParameters[Gs + 0] = ss, this._blendEquationParameters[Gs + 1] = ws, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== ws && (this._numTargets = ws, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== Gs && (this._blendDisabledTargetsMask = Gs, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (ss.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === ws || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (ws > 1 && 0 !== Gs && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & Gs) ? ss.enable(ss.BLEND) : ss.disable(ss.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (ss.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (ss.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const us = ss;
        if (this._isAlphaBlendDirty) {
          for (let ns = 0; ns < ws; ns++) {
            const ws = ns < this._numTargetEnabled ? ns : 0;
            this._alphaBlend[ws] && 0 === (Gs & 1 << ns) ? us.enableIndexed(ss.BLEND, ns) : us.disableIndexed(ss.BLEND, ns)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let ss = 0; ss < ws; ss++) {
            const ws = ss < this._numTargetEnabled ? 4 * ss : 0;
            us.blendFuncSeparateIndexed(ss, this._blendFunctionParameters[ws + 0], this._blendFunctionParameters[ws + 1], this._blendFunctionParameters[ws + 2], this._blendFunctionParameters[ws + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let ss = 0; ss < ws; ss++) {
            const ws = ss < this._numTargetEnabled ? 2 * ss : 0;
            us.blendEquationSeparateIndexed(ss, this._blendEquationParameters[ws + 0], this._blendEquationParameters[ws + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(ss, ws) {
        let Gs = 32774;
        switch (ss) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, ws);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, ws);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, ws);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, ws);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, ws);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, ws);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, ws);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, ws);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, ws);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, ws);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, ws);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, ws);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, ws);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, ws);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, ws);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, ws);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, ws), Gs = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, ws), Gs = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, ws);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, ws)
        }
        this.setAlphaEquationParameters(Gs, Gs, ws)
      }
    }
  },
  44706: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    class us {}
    us._IsPickingAvailable = !1
  },
  44595: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bG,
      c: () => KG
    });
    var us = Gs(44603),
      ns = Gs(44398),
      cs = Gs(44411),
      Es = Gs(41119),
      Ks = Gs(44614);
    class bs {
      constructor() {
        this._count = 0, this._data = {}
      }
      iW(ss) {
        this.clear(), ss.forEach(((ss, ws) => this.add(ss, ws)))
      }
      get(ss) {
        const ws = this._data[ss];
        if (void 0 !== ws) return ws
      }
      getOrAddWithFactory(ss, ws) {
        let Gs = this.get(ss);
        return void 0 !== Gs || (Gs = ws(ss), Gs && this.add(ss, Gs)), Gs
      }
      getOrAdd(ss, ws) {
        const Gs = this.get(ss);
        return void 0 !== Gs ? Gs : (this.add(ss, ws), ws)
      }
      contains(ss) {
        return void 0 !== this._data[ss]
      }
      add(ss, ws) {
        return void 0 === this._data[ss] && (this._data[ss] = ws, ++this._count, !0)
      }
      set(ss, ws) {
        return void 0 !== this._data[ss] && (this._data[ss] = ws, !0)
      }
      getAndRemove(ss) {
        const ws = this.get(ss);
        return void 0 !== ws ? (delete this._data[ss], --this._count, ws) : null
      }
      remove(ss) {
        return !!this.contains(ss) && (delete this._data[ss], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(ss) {
        for (const ws in this._data) {
          ss(ws, this._data[ws])
        }
      }
      first(ss) {
        for (const ws in this._data) {
          const Gs = ss(ws, this._data[ws]);
          if (Gs) return Gs
        }
        return null
      }
    }
    var os = Gs(44539),
      Zs = Gs(41092),
      Us = Gs(44620),
      Ps = Gs(44646),
      xs = Gs(44652);
    class qs {
      constructor(ss, ws, Gs, us, ns, cs) {
        this.source = ss, this.pointerX = ws, this.pointerY = Gs, this.meshUnderPointer = us, this.sourceEvent = ns, this.additionalData = cs
      }
      static CreateNew(ss, ws, Gs) {
        const us = ss.RY();
        return new qs(ss, us.pointerX, us.pointerY, us.meshUnderPointer || ss, ws, Gs)
      }
      static CreateNewFromSprite(ss, ws, Gs, us) {
        return new qs(ss, ws.pointerX, ws.pointerY, ws.meshUnderPointer, Gs, us)
      }
      static CreateNewFromScene(ss, ws) {
        return new qs(null, ss.pointerX, ss.pointerY, ss.meshUnderPointer, ws)
      }
      static CreateNewFromPrimitive(ss, ws, Gs, us) {
        return new qs(ss, ws.x, ws.y, null, Gs, us)
      }
    }
    var ks = Gs(44662),
      Qs = Gs(44668),
      Ms = Gs(44673),
      ls = Gs(44680),
      Cs = Gs(44384),
      ms = Gs(41116),
      gs = Gs(44391),
      rs = Gs(44687);
    class Ds {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const ss in Ds.Triggers)
          if (Object.prototype.hasOwnProperty.call(Ds.Triggers, ss)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const ss in Ds.Triggers)
          if (Object.prototype.hasOwnProperty.call(Ds.Triggers, ss)) {
            const ws = parseInt(ss);
            if (ws >= 1 && ws <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(ss) {
        for (const ws in Ds.Triggers)
          if (Object.prototype.hasOwnProperty.call(Ds.Triggers, ws)) {
            if (parseInt(ws) === ss) return !0
          } return !1
      }
    }
    Ds.Triggers = {};
    var ys, Fs, zs, Os, Is, es, Bs, Hs = Gs(44695);
    ! function(ss) {
      ss[ss.Generic = 0] = "Generic", ss[ss.Keyboard = 1] = "Keyboard", ss[ss.Mouse = 2] = "Mouse", ss[ss.Touch = 3] = "Touch", ss[ss.DualShock = 4] = "DualShock", ss[ss.Xbox = 5] = "Xbox", ss[ss.Switch = 6] = "Switch", ss[ss.DualSense = 7] = "DualSense"
    }(ys || (ys = {})),
    function(ss) {
      ss[ss.Horizontal = 0] = "Horizontal", ss[ss.Vertical = 1] = "Vertical", ss[ss.LeftClick = 2] = "LeftClick", ss[ss.MiddleClick = 3] = "MiddleClick", ss[ss.RightClick = 4] = "RightClick", ss[ss.BrowserBack = 5] = "BrowserBack", ss[ss.BrowserForward = 6] = "BrowserForward", ss[ss.MouseWheelX = 7] = "MouseWheelX", ss[ss.MouseWheelY = 8] = "MouseWheelY", ss[ss.MouseWheelZ = 9] = "MouseWheelZ", ss[ss.Move = 12] = "Move"
    }(Fs || (Fs = {})),
    function(ss) {
      ss[ss.Horizontal = 0] = "Horizontal", ss[ss.Vertical = 1] = "Vertical", ss[ss.LeftClick = 2] = "LeftClick", ss[ss.MiddleClick = 3] = "MiddleClick", ss[ss.RightClick = 4] = "RightClick", ss[ss.BrowserBack = 5] = "BrowserBack", ss[ss.BrowserForward = 6] = "BrowserForward", ss[ss.MouseWheelX = 7] = "MouseWheelX", ss[ss.MouseWheelY = 8] = "MouseWheelY", ss[ss.MouseWheelZ = 9] = "MouseWheelZ", ss[ss.DeltaHorizontal = 10] = "DeltaHorizontal", ss[ss.DeltaVertical = 11] = "DeltaVertical"
    }(zs || (zs = {})),
    function(ss) {
      ss[ss.Cross = 0] = "Cross", ss[ss.Circle = 1] = "Circle", ss[ss.Square = 2] = "Square", ss[ss.Triangle = 3] = "Triangle", ss[ss.L1 = 4] = "L1", ss[ss.R1 = 5] = "R1", ss[ss.L2 = 6] = "L2", ss[ss.R2 = 7] = "R2", ss[ss.Share = 8] = "Share", ss[ss.Options = 9] = "Options", ss[ss.L3 = 10] = "L3", ss[ss.R3 = 11] = "R3", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.TouchPad = 17] = "TouchPad", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(Os || (Os = {})),
    function(ss) {
      ss[ss.Cross = 0] = "Cross", ss[ss.Circle = 1] = "Circle", ss[ss.Square = 2] = "Square", ss[ss.Triangle = 3] = "Triangle", ss[ss.L1 = 4] = "L1", ss[ss.R1 = 5] = "R1", ss[ss.L2 = 6] = "L2", ss[ss.R2 = 7] = "R2", ss[ss.Create = 8] = "Create", ss[ss.Options = 9] = "Options", ss[ss.L3 = 10] = "L3", ss[ss.R3 = 11] = "R3", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.TouchPad = 17] = "TouchPad", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(Is || (Is = {})),
    function(ss) {
      ss[ss.A = 0] = "A", ss[ss.B = 1] = "B", ss[ss.X = 2] = "X", ss[ss.Y = 3] = "Y", ss[ss.LB = 4] = "LB", ss[ss.RB = 5] = "RB", ss[ss.LT = 6] = "LT", ss[ss.RT = 7] = "RT", ss[ss.Back = 8] = "Back", ss[ss.Start = 9] = "Start", ss[ss.LS = 10] = "LS", ss[ss.RS = 11] = "RS", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.LStickXAxis = 17] = "LStickXAxis", ss[ss.LStickYAxis = 18] = "LStickYAxis", ss[ss.RStickXAxis = 19] = "RStickXAxis", ss[ss.RStickYAxis = 20] = "RStickYAxis"
    }(es || (es = {})),
    function(ss) {
      ss[ss.B = 0] = "B", ss[ss.A = 1] = "A", ss[ss.Y = 2] = "Y", ss[ss.X = 3] = "X", ss[ss.L = 4] = "L", ss[ss.R = 5] = "R", ss[ss.ZL = 6] = "ZL", ss[ss.ZR = 7] = "ZR", ss[ss.Minus = 8] = "Minus", ss[ss.Plus = 9] = "Plus", ss[ss.LS = 10] = "LS", ss[ss.RS = 11] = "RS", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.Capture = 17] = "Capture", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(Bs || (Bs = {}));
    var Ts = Gs(44701);
    class hs {
      static CreateDeviceEvent(ss, ws, Gs, us, ns, cs, Es) {
        switch (ss) {
          case ys.Keyboard:
            return this._CreateKeyboardEvent(Gs, us, ns, cs);
          case ys.Mouse:
            if (Gs === Fs.MouseWheelX || Gs === Fs.MouseWheelY || Gs === Fs.MouseWheelZ) return this._CreateWheelEvent(ss, ws, Gs, us, ns, cs);
          case ys.Touch:
            return this._CreatePointerEvent(ss, ws, Gs, us, ns, cs, Es);
          default:
            throw `Unable to generate event for device ${ys[ss]}`
        }
      }
      static _CreatePointerEvent(ss, ws, Gs, us, ns, cs, Es) {
        const Ks = this._CreateMouseEvent(ss, ws, Gs, us, ns, cs);
        ss === ys.Mouse ? (Ks.deviceType = ys.Mouse, Ks.pointerId = 1, Ks.pointerType = "mouse") : (Ks.deviceType = ys.Touch, Ks.pointerId = Es ?? ws, Ks.pointerType = "touch");
        let bs = 0;
        return bs += ns.pollInput(ss, ws, Fs.LeftClick), bs += 2 * ns.pollInput(ss, ws, Fs.RightClick), bs += 4 * ns.pollInput(ss, ws, Fs.MiddleClick), Ks.buttons = bs, Gs === Fs.Move ? Ks.type = "pointermove" : Gs >= Fs.LeftClick && Gs <= Fs.RightClick && (Ks.type = 1 === us ? "pointerdown" : "pointerup", Ks.button = Gs - 2), Ks
      }
      static _CreateWheelEvent(ss, ws, Gs, us, ns, cs) {
        const Es = this._CreateMouseEvent(ss, ws, Gs, us, ns, cs);
        switch (Es.pointerId = 1, Es.type = "wheel", Es.deltaMode = Ts.e.DOM_DELTA_PIXEL, Es.deltaX = 0, Es.deltaY = 0, Es.deltaZ = 0, Gs) {
          case Fs.MouseWheelX:
            Es.deltaX = us;
            break;
          case Fs.MouseWheelY:
            Es.deltaY = us;
            break;
          case Fs.MouseWheelZ:
            Es.deltaZ = us
        }
        return Es
      }
      static _CreateMouseEvent(ss, ws, Gs, us, ns, cs) {
        const Es = this._CreateEvent(cs),
          Ks = ns.pollInput(ss, ws, Fs.Horizontal),
          bs = ns.pollInput(ss, ws, Fs.Vertical);
        return cs ? (Es.movementX = 0, Es.movementY = 0, Es.offsetX = Es.movementX - cs.getBoundingClientRect().x, Es.offsetY = Es.movementY - cs.getBoundingClientRect().y) : (Es.movementX = ns.pollInput(ss, ws, 10), Es.movementY = ns.pollInput(ss, ws, 11), Es.offsetX = 0, Es.offsetY = 0), this._CheckNonCharacterKeys(Es, ns), Es.clientX = Ks, Es.clientY = bs, Es.x = Ks, Es.y = bs, Es.deviceType = ss, Es.deviceSlot = ws, Es.inputIndex = Gs, Es
      }
      static _CreateKeyboardEvent(ss, ws, Gs, us) {
        const ns = this._CreateEvent(us);
        return this._CheckNonCharacterKeys(ns, Gs), ns.deviceType = ys.Keyboard, ns.deviceSlot = 0, ns.inputIndex = ss, ns.type = 1 === ws ? "keydown" : "keyup", ns.key = String.fromCharCode(ss), ns.keyCode = ss, ns
      }
      static _CheckNonCharacterKeys(ss, ws) {
        const Gs = ws.isDeviceAvailable(ys.Keyboard),
          us = Gs && 1 === ws.pollInput(ys.Keyboard, 0, 18),
          ns = Gs && 1 === ws.pollInput(ys.Keyboard, 0, 17),
          cs = Gs && (1 === ws.pollInput(ys.Keyboard, 0, 91) || 1 === ws.pollInput(ys.Keyboard, 0, 92) || 1 === ws.pollInput(ys.Keyboard, 0, 93)),
          Es = Gs && 1 === ws.pollInput(ys.Keyboard, 0, 16);
        ss.altKey = us, ss.ctrlKey = ns, ss.metaKey = cs, ss.shiftKey = Es
      }
      static _CreateEvent(ss) {
        const ws = {
          preventDefault: () => {}
        };
        return ws.target = ss, ws
      }
    }
    class Ss {
      constructor(ss, ws, Gs) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(ss, ws, ((ss, ws, us, ns) => {
          const cs = hs.CreateDeviceEvent(ss, ws, us, ns, this);
          Gs(ss, ws, cs)
        })) : this._createDummyNativeInput()
      }
      pollInput(ss, ws, Gs) {
        return this._nativeInput.pollInput(ss, ws, Gs)
      }
      isDeviceAvailable(ss) {
        return ss === ys.Mouse || ss === ys.Touch
      }
      dispose() {
        this._nativeInput.dispose()
      }
      _createDummyNativeInput() {
        return {
          pollInput: () => 0,
          isDeviceAvailable: () => !1,
          dispose: () => {}
        }
      }
    }
    const ts = Object.keys(Fs).length / 2;
    class Rs {
      constructor(ss, ws, Gs, ns) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = us.h.IsSafari(), this._usingMacOs = (0, Cs.h)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = ss => {}, this._keyboardUpEvent = ss => {}, this._keyboardBlurEvent = ss => {}, this._pointerMoveEvent = ss => {}, this._pointerDownEvent = ss => {}, this._pointerUpEvent = ss => {}, this._pointerCancelEvent = ss => {}, this._pointerCancelTouch = ss => {}, this._pointerLeaveEvent = ss => {}, this._pointerWheelEvent = ss => {}, this._pointerBlurEvent = ss => {}, this._pointerMacOsChromeOutEvent = ss => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, Cs.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, Cs.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = ss => {}, this._gamepadDisconnectedEvent = ss => {}, this._eventPrefix = us.h.GetPointerPrefix(ss), this._engine = ss, this._onDeviceConnected = ws, this._onDeviceDisconnected = Gs, this._onInputChanged = ns, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(ss, ws, Gs) {
        const ns = this._inputs[ss][ws];
        if (!ns) throw `Unable to find device ${ys[ss]}`;
        ss >= ys.DualShock && ss <= ys.DualSense && this._updateDevice(ss, ws, Gs);
        const cs = ns[Gs];
        if (void 0 === cs) throw `Unable to find input ${Gs} for device ${ys[ss]} in slot ${ws}`;
        return Gs === Fs.Move && us.h.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), cs
      }
      isDeviceAvailable(ss) {
        return void 0 !== this._inputs[ss]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const ss = this?._engine.getInputElement();
        if (ss && (!this._eventsAttached || this._elementToAttachTo !== ss)) {
          if (this._disableEvents(), this._inputs)
            for (const ss of this._inputs)
              if (ss)
                for (const ws in ss) {
                  const Gs = ss[+ws];
                  if (Gs)
                    for (let ss = 0; ss < Gs.length; ss++) Gs[ss] = 0
                }
          this._elementToAttachTo = ss, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const ss = navigator.getGamepads();
          for (const ws of ss) ws && this._addGamePad(ws)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(ys.Mouse, 0, 0, 0)
      }
      _addGamePad(ss) {
        const ws = this._getGamepadDeviceType(ss.id),
          Gs = ss.index;
        this._gamepads = this._gamepads || new Array(ss.index + 1), this._registerDevice(ws, Gs, ss.buttons.length + ss.axes.length), this._gamepads[Gs] = ws
      }
      _addPointerDevice(ss, ws, Gs, us) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(ss, ws, ts);
        const ns = this._inputs[ss][ws];
        ns[0] = Gs, ns[1] = us
      }
      _registerDevice(ss, ws, Gs) {
        if (void 0 === ws) throw `Unable to register device ${ys[ss]} to undefined slot.`;
        if (this._inputs[ss] || (this._inputs[ss] = {}), !this._inputs[ss][ws]) {
          const us = new Array(Gs);
          us.fill(0), this._inputs[ss][ws] = us, this._onDeviceConnected(ss, ws)
        }
      }
      _unregisterDevice(ss, ws) {
        this._inputs[ss][ws] && (delete this._inputs[ss][ws], this._onDeviceDisconnected(ss, ws))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = ss => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(ys.Keyboard, 0, 255));
          const ws = this._inputs[ys.Keyboard][0];
          if (ws) {
            ws[ss.keyCode] = 1;
            const Gs = ss;
            Gs.inputIndex = ss.keyCode, this._usingMacOs && ss.metaKey && "Meta" !== ss.key && (this._metaKeys.includes(ss.keyCode) || this._metaKeys.push(ss.keyCode)), this._onInputChanged(ys.Keyboard, 0, Gs)
          }
        }, this._keyboardUpEvent = ss => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(ys.Keyboard, 0, 255));
          const ws = this._inputs[ys.Keyboard][0];
          if (ws) {
            ws[ss.keyCode] = 0;
            const Gs = ss;
            if (Gs.inputIndex = ss.keyCode, this._usingMacOs && "Meta" === ss.key && this._metaKeys.length > 0) {
              for (const ss of this._metaKeys) {
                const Gs = hs.CreateDeviceEvent(ys.Keyboard, 0, ss, 0, this, this._elementToAttachTo);
                ws[ss] = 0, this._onInputChanged(ys.Keyboard, 0, Gs)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(ys.Keyboard, 0, Gs)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const ss = this._inputs[ys.Keyboard][0];
            for (let ws = 0; ws < ss.length; ws++)
              if (0 !== ss[ws]) {
                ss[ws] = 0;
                const Gs = hs.CreateDeviceEvent(ys.Keyboard, 0, ws, 0, this, this._elementToAttachTo);
                this._onInputChanged(ys.Keyboard, 0, Gs)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, Cs.h)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let us = 0; us < this._maxTouchPoints; us++) this._activeTouchIds[us] = -1;
        this._pointerMoveEvent = ss => {
          const ws = this._getPointerType(ss);
          let Gs = ws === ys.Mouse ? 0 : this._activeTouchIds.indexOf(ss.pointerId);
          if (ws === ys.Touch && -1 === Gs) {
            if (0 === ss.buttons) return;
            const ns = this._activeTouchIds.indexOf(-1);
            if (!(ns >= 0)) return void us.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            Gs = ns, this._activeTouchIds[ns] = ss.pointerId, this._onDeviceConnected(ws, Gs)
          }
          this._inputs[ws] || (this._inputs[ws] = {}), this._inputs[ws][Gs] || this._addPointerDevice(ws, Gs, ss.clientX, ss.clientY);
          const ns = this._inputs[ws][Gs];
          if (ns) {
            const us = ss;
            us.inputIndex = Fs.Move, ns[Fs.Horizontal] = ss.clientX, ns[Fs.Vertical] = ss.clientY, ws === ys.Touch && 0 === ns[Fs.LeftClick] && (ns[Fs.LeftClick] = 1), void 0 === ss.pointerId && (ss.pointerId = this._mouseId), this._onInputChanged(ws, Gs, us), this._usingSafari || -1 === ss.button || (us.inputIndex = ss.button + 2, ns[ss.button + 2] = ns[ss.button + 2] ? 0 : 1, this._onInputChanged(ws, Gs, us))
          }
        }, this._pointerDownEvent = ss => {
          const ws = this._getPointerType(ss);
          let Gs = ws === ys.Mouse ? 0 : ss.pointerId;
          if (ws === ys.Touch) {
            let ws = this._activeTouchIds.indexOf(ss.pointerId);
            if (-1 === ws && (ws = this._activeTouchIds.indexOf(-1)), !(ws >= 0)) return void us.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            Gs = ws, this._activeTouchIds[ws] = ss.pointerId
          }
          this._inputs[ws] || (this._inputs[ws] = {}), this._inputs[ws][Gs] ? ws === ys.Touch && this._onDeviceConnected(ws, Gs) : this._addPointerDevice(ws, Gs, ss.clientX, ss.clientY);
          const ns = this._inputs[ws][Gs];
          if (ns) {
            const us = ns[Fs.Horizontal],
              Es = ns[Fs.Vertical];
            if (ws === ys.Mouse) {
              if (void 0 === ss.pointerId && (ss.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (cs) {}
            } else if (ss.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(ss.pointerId)
            } catch (cs) {}
            ns[Fs.Horizontal] = ss.clientX, ns[Fs.Vertical] = ss.clientY, ns[ss.button + 2] = 1;
            const Ks = ss;
            Ks.inputIndex = ss.button + 2, this._onInputChanged(ws, Gs, Ks), us === ss.clientX && Es === ss.clientY || (Ks.inputIndex = Fs.Move, this._onInputChanged(ws, Gs, Ks))
          }
        }, this._pointerUpEvent = ss => {
          const ws = this._getPointerType(ss),
            Gs = ws === ys.Mouse ? 0 : this._activeTouchIds.indexOf(ss.pointerId);
          if (ws === ys.Touch) {
            if (-1 === Gs) return;
            this._activeTouchIds[Gs] = -1
          }
          const us = this._inputs[ws]?.[Gs];
          let ns = ss.button,
            cs = us && 0 !== us[ns + 2];
          if (!cs && this._isUsingFirefox && this._usingMacOs && us && (ns = 2 === ns ? 0 : 2, cs = 0 !== us[ns + 2]), cs) {
            const cs = us[Fs.Horizontal],
              Es = us[Fs.Vertical];
            us[Fs.Horizontal] = ss.clientX, us[Fs.Vertical] = ss.clientY, us[ns + 2] = 0;
            const Ks = ss;
            void 0 === ss.pointerId && (ss.pointerId = this._mouseId), cs === ss.clientX && Es === ss.clientY || (Ks.inputIndex = Fs.Move, this._onInputChanged(ws, Gs, Ks)), Ks.inputIndex = ns + 2, ws === ys.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : ss.pointerId && this._elementToAttachTo.hasPointerCapture?.(ss.pointerId) && this._elementToAttachTo.releasePointerCapture(ss.pointerId), this._onInputChanged(ws, Gs, Ks), ws === ys.Touch && this._onDeviceDisconnected(ws, Gs)
          }
        }, this._pointerCancelTouch = ss => {
          const ws = this._activeTouchIds.indexOf(ss);
          if (-1 === ws) return;
          this._elementToAttachTo.hasPointerCapture?.(ss) && this._elementToAttachTo.releasePointerCapture(ss), this._inputs[ys.Touch][ws][Fs.LeftClick] = 0;
          const Gs = hs.CreateDeviceEvent(ys.Touch, ws, Fs.LeftClick, 0, this, this._elementToAttachTo, ss);
          this._onInputChanged(ys.Touch, ws, Gs), this._activeTouchIds[ws] = -1, this._onDeviceDisconnected(ys.Touch, ws)
        }, this._pointerCancelEvent = ss => {
          if ("mouse" === ss.pointerType) {
            const ss = this._inputs[ys.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let ws = Fs.LeftClick; ws <= Fs.BrowserForward; ws++)
              if (1 === ss[ws]) {
                ss[ws] = 0;
                const Gs = hs.CreateDeviceEvent(ys.Mouse, 0, ws, 0, this, this._elementToAttachTo);
                this._onInputChanged(ys.Mouse, 0, Gs)
              }
          } else this._pointerCancelTouch(ss.pointerId)
        }, this._pointerLeaveEvent = ss => {
          "pen" === ss.pointerType && this._pointerCancelTouch(ss.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let ss = !1;
        const ws = function() {};
        try {
          const Gs = Object.defineProperty({}, "passive", {
            get: function() {
              ss = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", ws, Gs), this._elementToAttachTo.removeEventListener("test", ws, Gs)
        } catch (Gs) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(ys.Mouse)) {
            const ss = this._inputs[ys.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let ws = Fs.LeftClick; ws <= Fs.BrowserForward; ws++)
              if (1 === ss[ws]) {
                ss[ws] = 0;
                const Gs = hs.CreateDeviceEvent(ys.Mouse, 0, ws, 0, this, this._elementToAttachTo);
                this._onInputChanged(ys.Mouse, 0, Gs)
              }
          }
          if (this.isDeviceAvailable(ys.Touch)) {
            const ss = this._inputs[ys.Touch];
            for (let ws = 0; ws < this._activeTouchIds.length; ws++) {
              const Gs = this._activeTouchIds[ws];
              if (this._elementToAttachTo.hasPointerCapture?.(Gs) && this._elementToAttachTo.releasePointerCapture(Gs), -1 !== Gs && 1 === ss[ws]?.[Fs.LeftClick]) {
                ss[ws][Fs.LeftClick] = 0;
                const us = hs.CreateDeviceEvent(ys.Touch, ws, Fs.LeftClick, 0, this, this._elementToAttachTo, Gs);
                this._onInputChanged(ys.Touch, ws, us), this._activeTouchIds[ws] = -1, this._onDeviceDisconnected(ys.Touch, ws)
              }
            }
          }
        }, this._pointerWheelEvent = ss => {
          const ws = ys.Mouse;
          this._inputs[ws] || (this._inputs[ws] = []), this._inputs[ws][0] || (this._pointerActive = !0, this._registerDevice(ws, 0, ts));
          const Gs = this._inputs[ws][0];
          if (Gs) {
            Gs[Fs.MouseWheelX] = ss.deltaX || 0, Gs[Fs.MouseWheelY] = ss.deltaY || ss.wheelDelta || 0, Gs[Fs.MouseWheelZ] = ss.deltaZ || 0;
            const us = ss;
            void 0 === ss.pointerId && (ss.pointerId = this._mouseId), 0 !== Gs[Fs.MouseWheelX] && (us.inputIndex = Fs.MouseWheelX, this._onInputChanged(ws, 0, us)), 0 !== Gs[Fs.MouseWheelY] && (us.inputIndex = Fs.MouseWheelY, this._onInputChanged(ws, 0, us)), 0 !== Gs[Fs.MouseWheelZ] && (us.inputIndex = Fs.MouseWheelZ, this._onInputChanged(ws, 0, us))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = ss => {
          ss.buttons > 1 && this._pointerCancelEvent(ss)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!ss && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(ys.Mouse)) {
            const ss = this._inputs[ys.Mouse][0];
            ss[Fs.MouseWheelX] = 0, ss[Fs.MouseWheelY] = 0, ss[Fs.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = ss => {
          this._addGamePad(ss.gamepad)
        }, this._gamepadDisconnectedEvent = ss => {
          if (this._gamepads) {
            const ws = this._getGamepadDeviceType(ss.gamepad.id),
              Gs = ss.gamepad.index;
            this._unregisterDevice(ws, Gs), delete this._gamepads[Gs]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(ss, ws, Gs) {
        const us = navigator.getGamepads()[ws];
        if (us && ss === this._gamepads[ws]) {
          const ns = this._inputs[ss][ws];
          Gs >= us.buttons.length ? ns[Gs] = us.axes[Gs - us.buttons.length].valueOf() : ns[Gs] = us.buttons[Gs].value
        }
      }
      _getGamepadDeviceType(ss) {
        return -1 !== ss.indexOf("054c") ? -1 !== ss.indexOf("0ce6") ? ys.DualSense : ys.DualShock : -1 !== ss.indexOf("Xbox One") || -1 !== ss.search("Xbox 360") || -1 !== ss.search("xinput") || -1 !== ss.indexOf("045e") && -1 === ss.indexOf("Surface Dock") ? ys.Xbox : -1 !== ss.indexOf("057e") ? ys.Switch : ys.Generic
      }
      _getPointerType(ss) {
        let ws = ys.Mouse;
        return ("touch" === ss.pointerType || "pen" === ss.pointerType || ss.touches) && (ws = ys.Touch), ws
      }
    }
    class Ws {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = ws, this.deviceSlot = Gs, this.onInputChangedObservable = new Es.b, this._deviceInputSystem = ss
      }
      getInput(ss) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, ss)
      }
    }
    class Vs {
      constructor(ss) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = ss => {
          for (let ws = 0; ws < this._devices.length; ws++) {
            const Gs = this._devices[ws];
            for (const us in Gs) {
              const Gs = +us;
              ss._addDevice(new Ws(this._deviceInputSystem, ws, Gs))
            }
          }
          this._registeredManagers.push(ss)
        }, this.unregisterManager = ss => {
          const ws = this._registeredManagers.indexOf(ss);
          ws > -1 && this._registeredManagers.splice(ws, 1)
        };
        const ws = Object.keys(ys).length / 2;
        this._devices = new Array(ws);
        const Gs = (ss, ws) => {
            this._devices[ss] || (this._devices[ss] = new Array), this._devices[ss][ws] || (this._devices[ss][ws] = ws);
            for (const Gs of this._registeredManagers) {
              const us = new Ws(this._deviceInputSystem, ss, ws);
              Gs._addDevice(us)
            }
          },
          us = (ss, ws) => {
            this._devices[ss]?.[ws] && delete this._devices[ss][ws];
            for (const Gs of this._registeredManagers) Gs._removeDevice(ss, ws)
          },
          ns = (ss, ws, Gs) => {
            if (Gs)
              for (const us of this._registeredManagers) us._onInputChanged(ss, ws, Gs)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new Ss(Gs, us, ns) : this._deviceInputSystem = new Rs(ss, Gs, us, ns)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class Ls {
      getDeviceSource(ss, ws) {
        if (void 0 === ws) {
          if (void 0 === this._firstDevice[ss]) return null;
          ws = this._firstDevice[ss]
        }
        return this._devices[ss] && void 0 !== this._devices[ss][ws] ? this._devices[ss][ws] : null
      }
      getDeviceSources(ss) {
        return this._devices[ss] ? this._devices[ss].filter((ss => !!ss)) : []
      }
      constructor(ss) {
        const ws = Object.keys(ys).length / 2;
        this._devices = new Array(ws), this._firstDevice = new Array(ws), this._engine = ss, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new Vs(ss)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Es.b((ss => {
          for (const ws of this._devices)
            if (ws)
              for (const Gs of ws) Gs && this.onDeviceConnectedObservable.notifyObserver(ss, Gs)
        })), this.onDeviceDisconnectedObservable = new Es.b, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = ss.VY.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.VY.remove(this._onDisposeObserver)
      }
      _addDevice(ss) {
        this._devices[ss.deviceType] || (this._devices[ss.deviceType] = []), this._devices[ss.deviceType][ss.deviceSlot] || (this._devices[ss.deviceType][ss.deviceSlot] = ss, this._updateFirstDevices(ss.deviceType)), this.onDeviceConnectedObservable.notifyObservers(ss)
      }
      _removeDevice(ss, ws) {
        const Gs = this._devices[ss]?.[ws];
        this.onDeviceDisconnectedObservable.notifyObservers(Gs), this._devices[ss]?.[ws] && delete this._devices[ss][ws], this._updateFirstDevices(ss)
      }
      _onInputChanged(ss, ws, Gs) {
        this._devices[ss]?.[ws]?.onInputChangedObservable.notifyObservers(Gs)
      }
      _updateFirstDevices(ss) {
        switch (ss) {
          case ys.Keyboard:
          case ys.Mouse:
            this._firstDevice[ss] = 0;
            break;
          case ys.Touch:
          case ys.DualSense:
          case ys.DualShock:
          case ys.Xbox:
          case ys.Switch:
          case ys.Generic: {
            delete this._firstDevice[ss];
            const ws = this._devices[ss];
            if (ws)
              for (let Gs = 0; Gs < ws.length; Gs++)
                if (ws[Gs]) {
                  this._firstDevice[ss] = Gs;
                  break
                } break
          }
        }
      }
    }
    var ps = Gs(44706);
    class vs {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get yE() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(ss) {
        this._singleClick = ss
      }
      set yE(ss) {
        this._doubleClick = ss
      }
      set hasSwiped(ss) {
        this._hasSwiped = ss
      }
      set ignore(ss) {
        this._ignore = ss
      }
    }
    class Ys {
      constructor(ss) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new Zs.m(0, 0), this._previousStartingPointerPosition = new Zs.m(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = ss || ms.c.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(ss) {
        return this._meshUnderPointerId[ss] || null
      }
      get unTranslatedPointer() {
        return new Zs.m(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(ss) {
        this._pointerX = ss
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(ss) {
        this._pointerY = ss
      }
      _updatePointerPosition(ss) {
        const ws = this._scene.NP().getInputElementClientRect();
        ws && (this._pointerX = ss.clientX - ws.left, this._pointerY = ss.clientY - ws.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(ss, ws) {
        const Gs = this._scene,
          us = Gs.NP(),
          ns = us.getInputElement();
        ns && (ns.tabIndex = us.canvasTabIndex, Gs.doNotHandleCursors || (ns.style.cursor = Gs.defaultCursor)), this._setCursorAndPointerOverMesh(ss, ws, Gs);
        for (const Ks of Gs._pointerMoveStage) {
          ss = ss || this._pickMove(ws);
          const Gs = !!ss?.pickedMesh;
          ss = Ks.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, Gs, ns)
        }
        const cs = ws.inputIndex >= Fs.MouseWheelX && ws.inputIndex <= Fs.MouseWheelZ ? rs.c.POINTERWHEEL : rs.c.POINTERMOVE;
        let Es;
        Gs.onPointerMove && (ss = ss || this._pickMove(ws), Gs.onPointerMove(ws, ss, cs)), ss ? (Es = new rs.h(cs, ws, ss), this._setRayOnPointerInfo(ss, ws)) : (Es = new rs.h(cs, ws, null, this), this._movePointerInfo = Es), Gs.onPointerObservable.hasObservers() && Gs.onPointerObservable.notifyObservers(Es, cs)
      }
      _setRayOnPointerInfo(ss, ws) {
        const Gs = this._scene;
        ss && ps.b._IsPickingAvailable && (ss.ray || (ss.ray = Gs.createPickingRay(ws.offsetX, ws.offsetY, Zs.d.Identity(), Gs.activeCamera)))
      }
      _addCameraPointerObserver(ss, ws) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(ss, ws)
      }
      _removeCameraPointerObserver(ss) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(ss)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(ss, ws, Gs) {
        const us = this._scene,
          ns = new rs.f(Gs, ws, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return ss && (ns.originalPickingInfo = ss, ns.ray = ss.ray, "xr-near" === ws.pointerType && ss.originMesh && (ns.nearInteractionPickingInfo = ss)), us.onPrePointerObservable.notifyObservers(ns, Gs), !!ns.skipOnPointerObservable
      }
      _pickMove(ss) {
        const ws = this._scene,
          Gs = ws.IU(this._unTranslatedPointerX, this._unTranslatedPointerY, ws.pointerMovePredicate, ws.pointerMoveFastCheck, ws.cameraToUseForPointers, ws.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(Gs, ss, ws), Gs
      }
      _updateMeshUnderPointer() {
        const ss = this._scene;
        if (!ss.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || ss.skipPointerMovePicking || !ss.cameraToUseForPointers && !ss.activeCamera) return;
        this._ensurePointerMovePredicate();
        const ws = this._pointerX,
          Gs = this._pointerY,
          us = this._unTranslatedPointerX,
          ns = this._unTranslatedPointerY;
        for (const cs of this._latestPointerMoveEvents.values()) this._pointerX = cs.pointerX, this._pointerY = cs.pointerY, this._unTranslatedPointerX = cs.unTranslatedPointerX, this._unTranslatedPointerY = cs.unTranslatedPointerY, this._pickMove(cs.event);
        this._pointerX = ws, this._pointerY = Gs, this._unTranslatedPointerX = us, this._unTranslatedPointerY = ns
      }
      _ensurePointerMovePredicate() {
        const ss = this._scene;
        ss.pointerMovePredicate || (ss.pointerMovePredicate = ws => (ws._isPointerMovePickable ?? ws.Pq) && ws.isVisible && ws.isReady() && ws.isEnabled() && (ws.enablePointerMoveEvents || ss.constantlyUpdateMeshUnderPointer || null !== ws._getActionManagerForTrigger()) && (!ss.cameraToUseForPointers || 0 !== (ss.cameraToUseForPointers.layerMask & ws.layerMask)))
      }
      _setCursorAndPointerOverMesh(ss, ws, Gs) {
        const us = Gs.NP().getInputElement();
        if (ss?.pickedMesh) {
          if (this.setPointerOverMesh(ss.pickedMesh, ws.pointerId, ss, ws), !Gs.doNotHandleCursors && us && this._pointerOverMesh) {
            const ss = this._pointerOverMesh._getActionManagerForTrigger();
            ss && ss.hasPointerTriggers && (us.style.cursor = ss.hoverCursor || Gs.hoverCursor)
          }
        } else this.setPointerOverMesh(null, ws.pointerId, ss, ws)
      }
      simulatePointerMove(ss, ws) {
        const Gs = new PointerEvent("pointermove", ws);
        Gs.inputIndex = Fs.Move, this._checkPrePointerObservable(ss, Gs, rs.c.POINTERMOVE) || this._processPointerMove(ss, Gs)
      }
      simulatePointerDown(ss, ws) {
        const Gs = new PointerEvent("pointerdown", ws);
        Gs.inputIndex = Gs.button + 2, this._checkPrePointerObservable(ss, Gs, rs.c.POINTERDOWN) || this._processPointerDown(ss, Gs)
      }
      _processPointerDown(ss, ws) {
        const Gs = this._scene;
        if (ss?.pickedMesh) {
          this._pickedDownMesh = ss.pickedMesh;
          const us = ss.pickedMesh._getActionManagerForTrigger();
          if (us) {
            if (us.hasPickTriggers) switch (us.processTrigger(5, new qs(ss.pickedMesh, Gs.pointerX, Gs.pointerY, ss.pickedMesh, ws, ss)), ws.button) {
              case 0:
                us.processTrigger(2, new qs(ss.pickedMesh, Gs.pointerX, Gs.pointerY, ss.pickedMesh, ws, ss));
                break;
              case 1:
                us.processTrigger(4, new qs(ss.pickedMesh, Gs.pointerX, Gs.pointerY, ss.pickedMesh, ws, ss));
                break;
              case 2:
                us.processTrigger(3, new qs(ss.pickedMesh, Gs.pointerX, Gs.pointerY, ss.pickedMesh, ws, ss))
            }
            us.hasSpecificTrigger(8) && window.setTimeout((() => {
              const ss = Gs.IU(this._unTranslatedPointerX, this._unTranslatedPointerY, (ss => ss.Pq && ss.isVisible && ss.isReady() && ss.actionManager && ss.actionManager.hasSpecificTrigger(8) && ss === this._pickedDownMesh), !1, Gs.cameraToUseForPointers);
              ss?.pickedMesh && us && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > Ys.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, us.processTrigger(8, qs.CreateNew(ss.pickedMesh, ws)))
            }), Ys.LongPressDelay)
          }
        } else
          for (const cs of Gs._pointerDownStage) ss = cs.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, ws, !1);
        let us;
        const ns = rs.c.POINTERDOWN;
        ss ? (Gs.onPointerDown && Gs.onPointerDown(ws, ss, ns), us = new rs.h(ns, ws, ss), this._setRayOnPointerInfo(ss, ws)) : us = new rs.h(ns, ws, null, this), Gs.onPointerObservable.hasObservers() && Gs.onPointerObservable.notifyObservers(us, ns)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(ss, ws, Gs) {
        const us = new PointerEvent("pointerup", ws);
        us.inputIndex = Fs.Move;
        const ns = new vs;
        Gs ? ns.yE = !0 : ns.singleClick = !0, this._checkPrePointerObservable(ss, us, rs.c.POINTERUP) || this._processPointerUp(ss, us, ns)
      }
      _processPointerUp(ss, ws, Gs) {
        const us = this._scene;
        if (ss?.pickedMesh) {
          if (this._pickedUpMesh = ss.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (us.onPointerPick && us.onPointerPick(ws, ss), Gs.singleClick && !Gs.ignore && us.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const Gs = rs.c.POINTERPICK,
              ns = new rs.h(Gs, ws, ss);
            this._setRayOnPointerInfo(ss, ws), us.onPointerObservable.notifyObservers(ns, Gs)
          }
          const ns = ss.pickedMesh._getActionManagerForTrigger();
          if (ns && !Gs.ignore) {
            ns.processTrigger(7, qs.CreateNew(ss.pickedMesh, ws, ss)), !Gs.hasSwiped && Gs.singleClick && ns.processTrigger(1, qs.CreateNew(ss.pickedMesh, ws, ss));
            const us = ss.pickedMesh._getActionManagerForTrigger(6);
            Gs.yE && us && us.processTrigger(6, qs.CreateNew(ss.pickedMesh, ws, ss))
          }
        } else if (!Gs.ignore)
          for (const ns of us._pointerUpStage) ss = ns.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, ws, Gs.yE);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const ss = this._pickedDownMesh._getActionManagerForTrigger(16);
          ss && ss.processTrigger(16, qs.CreateNew(this._pickedDownMesh, ws))
        }
        if (!Gs.ignore) {
          const ns = new rs.h(rs.c.POINTERUP, ws, ss);
          if (this._setRayOnPointerInfo(ss, ws), us.onPointerObservable.notifyObservers(ns, rs.c.POINTERUP), us.onPointerUp && us.onPointerUp(ws, ss, rs.c.POINTERUP), !Gs.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let ns = 0;
            if (Gs.singleClick ? ns = rs.c.POINTERTAP : Gs.yE && (ns = rs.c.POINTERDOUBLETAP), ns) {
              const Gs = new rs.h(ns, ws, ss);
              us.onPointerObservable.hasObservers() && us.onPointerObservable.hasSpecificMask(ns) && us.onPointerObservable.notifyObservers(Gs, ns)
            }
          }
        }
      }
      isPointerCaptured() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[ss]
      }
      attachControl() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ns = this._scene,
          cs = ns.NP();
        us || (us = cs.getInputElement()), this._alreadyAttached && this.detachControl(), us && (this._alreadyAttachedTo = us), this._deviceSourceManager = new Ls(cs), this._initActionManager = ss => {
          if (!this._meshPickProceed) {
            const ws = ns.skipPointerUpPicking || 0 === ns._registeredActions && !this._checkForPicking() && !ns.onPointerUp ? null : ns.IU(this._unTranslatedPointerX, this._unTranslatedPointerY, ns.pointerUpPredicate, ns.pointerUpFastCheck, ns.cameraToUseForPointers, ns.pointerUpTrianglePredicate);
            this._currentPickResult = ws, ws && (ss = ws.hit && ws.pickedMesh ? ws.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return ss
        }, this._delayedSimpleClick = (ss, ws, Gs) => {
          if ((Date.now() - this._previousStartingPointerTime > Ys.DoubleClickDelay && !this._doubleClickOccured || ss !== this._previousButtonPressed) && (this._doubleClickOccured = !1, ws.singleClick = !0, ws.ignore = !1, this._delayedClicks[ss])) {
            const ws = this._delayedClicks[ss].evt,
              Gs = rs.c.POINTERTAP,
              us = new rs.h(Gs, ws, this._currentPickResult);
            ns.onPointerObservable.hasObservers() && ns.onPointerObservable.hasSpecificMask(Gs) && ns.onPointerObservable.notifyObservers(us, Gs), this._delayedClicks[ss] = null
          }
        }, this._initClickEvent = (ss, ws, Gs, us) => {
          const ns = new vs;
          this._currentPickResult = null;
          let cs = null,
            Es = ss.hasSpecificMask(rs.c.POINTERPICK) || ws.hasSpecificMask(rs.c.POINTERPICK) || ss.hasSpecificMask(rs.c.POINTERTAP) || ws.hasSpecificMask(rs.c.POINTERTAP) || ss.hasSpecificMask(rs.c.POINTERDOUBLETAP) || ws.hasSpecificMask(rs.c.POINTERDOUBLETAP);
          !Es && Ds && (cs = this._initActionManager(cs, ns), cs && (Es = cs.hasPickTriggers));
          let Ks = !1;
          if (Es = Es && !this._isMultiTouchGesture, Es) {
            const Es = Gs.button;
            if (ns.hasSwiped = this._isPointerSwiping(), !ns.hasSwiped) {
              let bs = !Ys.ExclusiveDoubleClickMode;
              if (bs || (bs = !ss.hasSpecificMask(rs.c.POINTERDOUBLETAP) && !ws.hasSpecificMask(rs.c.POINTERDOUBLETAP), bs && !Ds.HasSpecificTrigger(6) && (cs = this._initActionManager(cs, ns), cs && (bs = !cs.hasSpecificTrigger(6)))), bs)(Date.now() - this._previousStartingPointerTime > Ys.DoubleClickDelay || Es !== this._previousButtonPressed) && (ns.singleClick = !0, us(ns, this._currentPickResult), Ks = !0);
              else {
                const ss = {
                  evt: Gs,
                  clickInfo: ns,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, Es, ns, us), Ys.DoubleClickDelay)
                };
                this._delayedClicks[Es] = ss
              }
              let os = ss.hasSpecificMask(rs.c.POINTERDOUBLETAP) || ws.hasSpecificMask(rs.c.POINTERDOUBLETAP);
              !os && Ds.HasSpecificTrigger(6) && (cs = this._initActionManager(cs, ns), cs && (os = cs.hasSpecificTrigger(6))), os && (Es === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < Ys.DoubleClickDelay && !this._doubleClickOccured ? (ns.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Es, Ys.ExclusiveDoubleClickMode ? (this._delayedClicks[Es] && (clearTimeout(this._delayedClicks[Es]?.timeoutId), this._delayedClicks[Es] = null), us(ns, this._previousPickResult)) : us(ns, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, ns.yE = !0, ns.ignore = !1, Ys.ExclusiveDoubleClickMode && this._delayedClicks[Es] && (clearTimeout(this._delayedClicks[Es]?.timeoutId), this._delayedClicks[Es] = null), us(ns, this._currentPickResult)), Ks = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Es))
            }
          }
          Ks || us(ns, this._currentPickResult)
        }, this._onPointerMove = ss => {
          if (this._updatePointerPosition(ss), this._latestPointerMoveEvents.set(ss.pointerId, {
              event: ss,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > Ys.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > Ys.DragMovementThreshold), cs.isPointerLock && cs._verifyPointerLock(), this._checkPrePointerObservable(null, ss, ss.inputIndex >= Fs.MouseWheelX && ss.inputIndex <= Fs.MouseWheelZ ? rs.c.POINTERWHEEL : rs.c.POINTERMOVE)) return;
          if (!ns.cameraToUseForPointers && !ns.activeCamera) return;
          if (ns.skipPointerMovePicking) return void this._processPointerMove(new xs.b, ss);
          this._ensurePointerMovePredicate();
          const ws = ns._registeredActions > 0 || ns.constantlyUpdateMeshUnderPointer ? this._pickMove(ss) : null;
          this._processPointerMove(ws, ss)
        }, this._onPointerDown = ss => {
          const ws = this._activePointerIds.indexOf(-1);
          if (-1 === ws ? this._activePointerIds.push(ss.pointerId) : this._activePointerIds[ws] = ss.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, Ys.ExclusiveDoubleClickMode)
            for (let us = 0; us < this._delayedClicks.length; us++)
              if (this._delayedClicks[us])
                if (ss.button === us) clearTimeout(this._delayedClicks[us]?.timeoutId);
                else {
                  const ss = this._delayedClicks[us].clickInfo;
                  this._doubleClickOccured = !1, ss.singleClick = !0, ss.ignore = !1;
                  const ws = this._delayedClicks[us].evt,
                    Gs = rs.c.POINTERTAP,
                    cs = new rs.h(Gs, ws, this._currentPickResult);
                  ns.onPointerObservable.hasObservers() && ns.onPointerObservable.hasSpecificMask(Gs) && ns.onPointerObservable.notifyObservers(cs, Gs), this._delayedClicks[us] = null
                } if (this._updatePointerPosition(ss), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = ss.button), ns.preventDefaultOnPointerDown && us && (ss.preventDefault(), us.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, ss, rs.c.POINTERDOWN)) return;
          if (!ns.cameraToUseForPointers && !ns.activeCamera) return;
          let Gs;
          this._pointerCaptures[ss.pointerId] = !0, ns.pointerDownPredicate || (ns.pointerDownPredicate = ss => ss.Pq && ss.isVisible && ss.isReady() && ss.isEnabled() && (!ns.cameraToUseForPointers || 0 !== (ns.cameraToUseForPointers.layerMask & ss.layerMask))), this._pickedDownMesh = null, Gs = ns.skipPointerDownPicking || 0 === ns._registeredActions && !this._checkForPicking() && !ns.onPointerDown ? new xs.b : ns.IU(this._unTranslatedPointerX, this._unTranslatedPointerY, ns.pointerDownPredicate, ns.pointerDownFastCheck, ns.cameraToUseForPointers, ns.pointerDownTrianglePredicate), this._processPointerDown(Gs, ss)
        }, this._onPointerUp = ss => {
          const ws = this._activePointerIds.indexOf(ss.pointerId); - 1 !== ws && (this._activePointerIds[ws] = -1, this._activePointerIdsCount--, "touch" === ss.pointerType && this._latestPointerMoveEvents.delete(ss.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(ss), ns.preventDefaultOnPointerUp && us && (ss.preventDefault(), us.focus()), this._initClickEvent(ns.onPrePointerObservable, ns.onPointerObservable, ss, ((ws, Gs) => {
            if (ns.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !ws.ignore)) {
              if (this._checkPrePointerObservable(null, ss, rs.c.POINTERUP)) return this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === ss.buttons && (this._pointerCaptures[ss.pointerId] = !1));
              ws.hasSwiped || (ws.singleClick && ns.onPrePointerObservable.hasSpecificMask(rs.c.POINTERTAP) && this._checkPrePointerObservable(null, ss, rs.c.POINTERTAP) && (this._skipPointerTap = !0), ws.yE && ns.onPrePointerObservable.hasSpecificMask(rs.c.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, ss, rs.c.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[ss.pointerId] ? (0 === ss.buttons && (this._pointerCaptures[ss.pointerId] = !1), (ns.cameraToUseForPointers || ns.activeCamera) && (ns.pointerUpPredicate || (ns.pointerUpPredicate = ss => ss.Pq && ss.isVisible && ss.isReady() && ss.isEnabled() && (!ns.cameraToUseForPointers || 0 !== (ns.cameraToUseForPointers.layerMask & ss.layerMask))), !this._meshPickProceed && (Ds && Ds.HasTriggers || this._checkForPicking() || ns.onPointerUp) && this._initActionManager(null, ws), Gs || (Gs = this._currentPickResult), this._processPointerUp(Gs, ss, ws), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = ss => {
          const ws = Hs.c.KEYDOWN;
          if (ns.onPreKeyboardObservable.hasObservers()) {
            const Gs = new Hs.e(ws, ss);
            if (ns.onPreKeyboardObservable.notifyObservers(Gs, ws), Gs.skipOnKeyboardObservable) return
          }
          if (ns.onKeyboardObservable.hasObservers()) {
            const Gs = new Hs.f(ws, ss);
            ns.onKeyboardObservable.notifyObservers(Gs, ws)
          }
          ns.actionManager && ns.actionManager.processTrigger(14, qs.CreateNewFromScene(ns, ss))
        }, this._onKeyUp = ss => {
          const ws = Hs.c.KEYUP;
          if (ns.onPreKeyboardObservable.hasObservers()) {
            const Gs = new Hs.e(ws, ss);
            if (ns.onPreKeyboardObservable.notifyObservers(Gs, ws), Gs.skipOnKeyboardObservable) return
          }
          if (ns.onKeyboardObservable.hasObservers()) {
            const Gs = new Hs.f(ws, ss);
            ns.onKeyboardObservable.notifyObservers(Gs, ws)
          }
          ns.actionManager && ns.actionManager.processTrigger(15, qs.CreateNewFromScene(ns, ss))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((us => {
          us.deviceType === ys.Mouse ? us.onInputChangedObservable.add((ns => {
            this._originMouseEvent = ns, ns.inputIndex === Fs.LeftClick || ns.inputIndex === Fs.MiddleClick || ns.inputIndex === Fs.RightClick || ns.inputIndex === Fs.BrowserBack || ns.inputIndex === Fs.BrowserForward ? ws && 1 === us.getInput(ns.inputIndex) ? this._onPointerDown(ns) : ss && 0 === us.getInput(ns.inputIndex) && this._onPointerUp(ns) : Gs && (ns.inputIndex === Fs.Move ? this._onPointerMove(ns) : ns.inputIndex !== Fs.MouseWheelX && ns.inputIndex !== Fs.MouseWheelY && ns.inputIndex !== Fs.MouseWheelZ || this._onPointerMove(ns))
          })) : us.deviceType === ys.Touch ? us.onInputChangedObservable.add((ns => {
            ns.inputIndex === Fs.LeftClick && (ws && 1 === us.getInput(ns.inputIndex) ? (this._onPointerDown(ns), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : ss && 0 === us.getInput(ns.inputIndex) && (this._onPointerUp(ns), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), Gs && ns.inputIndex === Fs.Move && this._onPointerMove(ns)
          })) : us.deviceType === ys.Keyboard && us.onInputChangedObservable.add((ss => {
            "keydown" === ss.type ? this._onKeyDown(ss) : "keyup" === ss.type && this._onKeyUp(ss)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[ws] === ss && (!ss || !ss._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const ns = this._meshUnderPointerId[ws];
        let cs;
        ns && (cs = ns._getActionManagerForTrigger(10), cs && cs.processTrigger(10, new qs(ns, this._pointerX, this._pointerY, ss, us, {
          pointerId: ws
        }))), ss ? (this._meshUnderPointerId[ws] = ss, this._pointerOverMesh = ss, cs = ss._getActionManagerForTrigger(9), cs && cs.processTrigger(9, new qs(ss, this._pointerX, this._pointerY, ss, us, {
          pointerId: ws,
          pickResult: Gs
        }))) : (delete this._meshUnderPointerId[ws], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: ss,
          pointerId: ws
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(ss) {
        this._pointerOverMesh === ss && (this._pointerOverMesh = null), this._pickedDownMesh === ss && (this._pickedDownMesh = null), this._pickedUpMesh === ss && (this._pickedUpMesh = null);
        for (const ws in this._meshUnderPointerId) this._meshUnderPointerId[ws] === ss && delete this._meshUnderPointerId[ws]
      }
    }
    Ys.DragMovementThreshold = 10, Ys.LongPressDelay = 500, Ys.DoubleClickDelay = 300, Ys.ExclusiveDoubleClickMode = !1;
    var as = Gs(44454),
      fs = Gs(41193),
      Ns = Gs(41738);
    class Xs {
      static get UniqueId() {
        const ss = this._UniqueIdCounter;
        return this._UniqueIdCounter++, ss
      }
    }
    Xs._UniqueIdCounter = 1;
    var As = Gs(44550),
      ds = Gs(44713),
      is = Gs(41101);
    class sw {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var ww, Gw, uw, nw, Ew, Jw, Kw, jw, bw, ow, Zw, Uw, Pw, xw, qw, kw, Qw, Mw, lw, Cw, mw, gw, rw, Dw, yw, Fw, zw, Ow, Iw, ew, Bw, Hw, Tw, hw, Sw, tw, Rw, Ww, Vw, Lw, pw, vw, Yw, aw, fw, Nw, Xw, Aw, dw, iw, sG, wG, GG, uG = Gs(42727),
      nG = Gs(41135);
    const cG = new Zs.s,
      EG = new Zs.s;
    var JG;
    ! function(ss) {
      ss[ss.BackwardCompatible = 0] = "BackwardCompatible", ss[ss.Intermediate = 1] = "Intermediate", ss[ss.Aggressive = 2] = "Aggressive"
    }(JG || (JG = {}));
    class KG {
      static DefaultMaterialFactory(ss) {
        throw (0, gs.n)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, gs.n)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(ss) {
        ss !== this._clearColor && (this._clearColor = ss, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(ss) {
        if (ss !== this._performancePriority) {
          switch (this._performancePriority = ss, ss) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(ss)
        }
      }
      set forceWireframe(ss) {
        this._forceWireframe !== ss && (this._forceWireframe = ss, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(ss) {
        this._skipFrustumClipping !== ss && (this._skipFrustumClipping = ss)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(ss) {
        this._forcePointsCloud !== ss && (this._forcePointsCloud = ss, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(ss) {
        this._environmentTexture !== ss && (this._environmentTexture = ss, this.onEnvironmentTextureChangedObservable.notifyObservers(ss), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let ss = [];
        ss = ss.concat(this.meshes), ss = ss.concat(this.lights), ss = ss.concat(this.cameras), ss = ss.concat(this.transformNodes);
        for (const ws of this.skeletons) ss = ss.concat(ws.bones);
        return ss
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(ss) {
        this._animationPropertiesOverride = ss
      }
      set onDispose(ss) {
        this._onDisposeObserver && this.VY.remove(this._onDisposeObserver), this._onDisposeObserver = this.VY.add(ss)
      }
      set beforeRender(ss) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), ss && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ss))
      }
      set afterRender(ss) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), ss && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(ss))
      }
      set beforeCameraRender(ss) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(ss)
      }
      set afterCameraRender(ss) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(ss)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(ss) {
        this._pointerPickingConfiguration.pointerDownPredicate = ss
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(ss) {
        this._pointerPickingConfiguration.pointerUpPredicate = ss
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(ss) {
        this._pointerPickingConfiguration.pointerMovePredicate = ss
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(ss) {
        this._pointerPickingConfiguration.pointerDownFastCheck = ss
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(ss) {
        this._pointerPickingConfiguration.pointerUpFastCheck = ss
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(ss) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = ss
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(ss) {
        this._pointerPickingConfiguration.skipPointerMovePicking = ss
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(ss) {
        this._pointerPickingConfiguration.skipPointerDownPicking = ss
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(ss) {
        this._pointerPickingConfiguration.skipPointerUpPicking = ss
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return Ys.DragMovementThreshold
      }
      static set DragMovementThreshold(ss) {
        Ys.DragMovementThreshold = ss
      }
      static get LongPressDelay() {
        return Ys.LongPressDelay
      }
      static set LongPressDelay(ss) {
        Ys.LongPressDelay = ss
      }
      static get DoubleClickDelay() {
        return Ys.DoubleClickDelay
      }
      static set DoubleClickDelay(ss) {
        Ys.DoubleClickDelay = ss
      }
      static get ExclusiveDoubleClickMode() {
        return Ys.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(ss) {
        Ys.ExclusiveDoubleClickMode = ss
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? Zs.o.ZeroReadOnly
      }
      bindEyePosition(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = this._eyePosition,
          ns = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          cs = this.floatingOriginOffset,
          Es = cG.set(us.x, us.y, us.z, ns ? -1 : 1),
          Ks = Es.subtractFromFloatsToRef(cs.x, cs.y, cs.z, 0, EG);
        return ss && (Gs ? ss.setFloat3(ws, Ks.x, Ks.y, Ks.z) : ss.setVector4(ws, Ks)), Es
      }
      finalizeSceneUbo() {
        const ss = this.getSceneUniformBuffer(),
          ws = this.bindEyePosition(null),
          Gs = this.floatingOriginOffset;
        return ss.updateFloat4("vEyePosition", ws.x - Gs.x, ws.y - Gs.y, ws.z - Gs.z, ws.w), ss.update(), ss
      }
      set useRightHandedSystem(ss) {
        this._useRightHandedSystem !== ss && (this._useRightHandedSystem = ss, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(ss) {
        this._currentStepId = ss
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(ss) {
        this._fogEnabled !== ss && (this._fogEnabled = ss, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(ss) {
        this._fogMode !== ss && (this._fogMode = ss, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(ss) {
        this._shadowsEnabled !== ss && (this._shadowsEnabled = ss, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(ss) {
        this._lightsEnabled !== ss && (this._lightsEnabled = ss, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(ss) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), ss && (this._unObserveActiveCameras = (0, is.h)(ss, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = ss
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(ss) {
        ss !== this._activeCamera && (this._activeCamera = ss, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return KG.DefaultMaterialFactory !== KG._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = KG.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(ss) {
        this._defaultMaterial = ss
      }
      set texturesEnabled(ss) {
        this._texturesEnabled !== ss && (this._texturesEnabled = ss, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(ss) {
        if (this._frameGraph) return this._frameGraph = ss, void(ss || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = ss, ss && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(ss) {
        this._skeletonsEnabled !== ss && (this._skeletonsEnabled = ss, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = KG.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const ss of this._transientComponents) ss.register();
          this._transientComponents.length = 0
        }
      }
      YEs(ss) {
        this._components.push(ss), this._transientComponents.push(ss);
        const ws = ss;
        ws.addFromContainer && ws.serialize && this._serializableComponents.push(ws)
      }
      _getComponent(ss) {
        for (const ws of this._components)
          if (ws.name === ss) return ws;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(ss, ws) {
        this._inputManager = new Ys(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new fs.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new Es.b, this.ambientColor = new fs.d(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new Es.b, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.xI = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.VY = new Es.b, this._onDisposeObserver = null, this.onBeforeRenderObservable = new Es.b, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new Es.b, this.onAfterRenderCameraObservable = new Es.b, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new Es.b, this.onAfterAnimationsObservable = new Es.b, this.onBeforeDrawPhaseObservable = new Es.b, this.onAfterDrawPhaseObservable = new Es.b, this.onReadyObservable = new Es.b, this.onBeforeCameraRenderObservable = new Es.b, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new Es.b, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new Es.b, this.onAfterActiveMeshesEvaluationObservable = new Es.b, this.onBeforeParticlesRenderingObservable = new Es.b, this.onAfterParticlesRenderingObservable = new Es.b, this.onDataLoadedObservable = new Es.b, this.onNewCameraAddedObservable = new Es.b, this.onCameraRemovedObservable = new Es.b, this.onNewLightAddedObservable = new Es.b, this.onLightRemovedObservable = new Es.b, this.onNewGeometryAddedObservable = new Es.b, this.onGeometryRemovedObservable = new Es.b, this.onNewTransformNodeAddedObservable = new Es.b, this.onTransformNodeRemovedObservable = new Es.b, this.onNewMeshAddedObservable = new Es.b, this.onMeshRemovedObservable = new Es.b, this.onNewSkeletonAddedObservable = new Es.b, this.onSkeletonRemovedObservable = new Es.b, this.onNewParticleSystemAddedObservable = new Es.b, this.onParticleSystemRemovedObservable = new Es.b, this.onNewAnimationGroupAddedObservable = new Es.b, this.onAnimationGroupRemovedObservable = new Es.b, this.onNewMaterialAddedObservable = new Es.b, this.onNewMultiMaterialAddedObservable = new Es.b, this.onMaterialRemovedObservable = new Es.b, this.onMultiMaterialRemovedObservable = new Es.b, this.onNewTextureAddedObservable = new Es.b, this.onTextureRemovedObservable = new Es.b, this.onNewFrameGraphAddedObservable = new Es.b, this.onFrameGraphRemovedObservable = new Es.b, this.onNewObjectRendererAddedObservable = new Es.b, this.onObjectRendererRemovedObservable = new Es.b, this.onNewPostProcessAddedObservable = new Es.b, this.onPostProcessRemovedObservable = new Es.b, this.onNewEffectLayerAddedObservable = new Es.b, this.onEffectLayerRemovedObservable = new Es.b, this.onBeforeRenderTargetsRenderObservable = new Es.b, this.onAfterRenderTargetsRenderObservable = new Es.b, this.onBeforeStepObservable = new Es.b, this.onAfterStepObservable = new Es.b, this.onActiveCameraChanged = new Es.b, this.onActiveCamerasChanged = new Es.b, this.onBeforeRenderingGroupObservable = new Es.b, this.onAfterRenderingGroupObservable = new Es.b, this.onMeshImportedObservable = new Es.b, this.onAnimationFileImportedObservable = new Es.b, this.onEnvironmentTextureChangedObservable = new Es.b, this.onMeshUnderPointerUpdatedObservable = new Es.b, this._registeredForLateAnimationBindings = new Ks.c(256), this._pointerPickingConfiguration = new sw, this.onPrePointerObservable = new Es.b, this.onPointerObservable = new Es.b, this.onPreKeyboardObservable = new Es.b, this.onKeyboardObservable = new Es.b, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = KG.FOGMODE_NONE, this.fogColor = new fs.d(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.N7 = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new Zs.o(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new Ks.c(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new as.b, this._activeIndices = new as.b, this._activeParticles = new as.b, this._activeBones = new as.b, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new Ks.e(256), this._processedMaterials = new Ks.e(256), this._renderTargets = new Ks.c(256), this._materialsRenderTargets = new Ks.c(256), this._activeParticleSystems = new Ks.e(256), this._activeSkeletons = new Ks.c(32), this._softwareSkinnedMeshes = new Ks.c(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = Zs.d.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = ls.h.Create(), this._beforeClearStage = ls.h.Create(), this._beforeRenderTargetClearStage = ls.h.Create(), this._gatherRenderTargetsStage = ls.h.Create(), this._gatherActiveCameraRenderTargetsStage = ls.h.Create(), this._isReadyForMeshStage = ls.h.Create(), this._beforeEvaluateActiveMeshStage = ls.h.Create(), this._evaluateSubMeshStage = ls.h.Create(), this._preActiveMeshStage = ls.h.Create(), this._cameraDrawRenderTargetStage = ls.h.Create(), this._beforeCameraDrawStage = ls.h.Create(), this._beforeRenderTargetDrawStage = ls.h.Create(), this._beforeRenderingGroupDrawStage = ls.h.Create(), this._beforeRenderingMeshStage = ls.h.Create(), this._afterRenderingMeshStage = ls.h.Create(), this._afterRenderingGroupDrawStage = ls.h.Create(), this._afterCameraDrawStage = ls.h.Create(), this._afterCameraPostProcessStage = ls.h.Create(), this._afterRenderTargetDrawStage = ls.h.Create(), this._afterRenderTargetPostProcessStage = ls.h.Create(), this._afterRenderStage = ls.h.Create(), this._pointerMoveStage = ls.h.Create(), this._pointerDownStage = ls.h.Create(), this._pointerUpStage = ls.h.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new Es.b, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const Gs = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...ws
        };
        this.defaultCameraLayerMask = Gs.defaultCameraLayerMask, this.defaultRenderableLayerMask = Gs.defaultRenderableLayerMask, ss = this._engine = ss || ms.c.LastCreatedEngine, Gs.virtual ? ss._virtualScenes.push(this) : (ms.c._LastCreatedScene = this, ss.scenes.push(this)), (ss.getCreationOptions().useLargeWorldRendering || ws?.useFloatingOrigin) && ((0, Qs.g)(), this._floatingOriginScene = this, Qs.e.RY = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new Ms.d(this), ks.e && (this.postProcessManager = new ks.e(this)), (0, Cs.i)() && this.attachControl(), this._createUbo(), Us.c && (this._imageProcessingConfiguration = new Us.c), this.setDefaultCandidateProviders(), Gs.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = Gs.useMaterialMeshMap, this.useClonedMeshMap = Gs.useClonedMeshMap, ws && ws.virtual || ss.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(ss) {
        return this._defaultSubMeshCandidates.data = ss.JI, this._defaultSubMeshCandidates.length = ss.JI.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = ss => this._getDefaultSubMeshCandidates(ss), this.getIntersectingSubMeshCandidates = (ss, ws) => this._getDefaultSubMeshCandidates(ss), this.getCollidingSubMeshCandidates = (ss, ws) => this._getDefaultSubMeshCandidates(ss)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(ss) {
        this._inputManager.pointerX = ss
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(ss) {
        this._inputManager.pointerY = ss
      }
      getCachedMaterial() {
        return this._cachedMaterial
      }
      getCachedEffect() {
        return this._cachedEffect
      }
      getCachedVisibility() {
        return this._cachedVisibility
      }
      isCachedMaterialInvalid(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== ws || this._cachedMaterial !== ss || this._cachedVisibility !== Gs
      }
      NP() {
        return this._engine
      }
      getTotalVertices() {
        return this._totalVertices.current
      }
      get totalVerticesPerfCounter() {
        return this._totalVertices
      }
      getActiveIndices() {
        return this._activeIndices.current
      }
      get totalActiveIndicesPerfCounter() {
        return this._activeIndices
      }
      getActiveParticles() {
        return this._activeParticles.current
      }
      get activeParticlesPerfCounter() {
        return this._activeParticles
      }
      getActiveBones() {
        return this._activeBones.current
      }
      get activeBonesPerfCounter() {
        return this._activeBones
      }
      getActiveMeshes() {
        return this._activeMeshes
      }
      getAnimationRatio() {
        return void 0 !== this._animationRatio ? this._animationRatio : 1
      }
      getRenderId() {
        return this._renderId
      }
      getFrameId() {
        return this._frameId
      }
      incrementRenderId() {
        this._renderId++
      }
      _createUbo() {
        this.setSceneUniformBuffer(this.createSceneUniformBuffer())
      }
      simulatePointerMove(ss, ws) {
        return this._inputManager.simulatePointerMove(ss, ws), this
      }
      simulatePointerDown(ss, ws) {
        return this._inputManager.simulatePointerDown(ss, ws), this
      }
      simulatePointerUp(ss, ws, Gs) {
        return this._inputManager.simulatePointerUp(ss, ws, Gs), this
      }
      isPointerCaptured() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(ss)
      }
      attachControl() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(ss, ws, Gs)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let ss, ws = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const Gs = this.NP(),
          us = Gs.currentRenderPassId;
        Gs.currentRenderPassId = this.activeCamera?.renderPassId ?? us;
        let ns = !0;
        for (this._pendingData.length > 0 && (ns = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && ns && (ns = this.depthPeelingRenderer.isReady()), ws && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), ss = 0; ss < this.meshes.length; ss++) {
          const us = this.meshes[ss];
          if (!us.JI || 0 === us.JI.length) continue;
          if (!us.isReady(!0)) {
            ns = !1;
            continue
          }
          const cs = us.hasThinInstances || "InstancedMesh" === us.getClassName() || "InstancedLinesMesh" === us.getClassName() || Gs.getCaps().instancedArrays && us.instances.length > 0;
          for (let ss = 0, ws = this._isReadyForMeshStage; ss < ws.length; ss++) {
            ws[ss].action(us, cs) || (ns = !1)
          }
          if (!ws) continue;
          const Es = us.material || this.defaultMaterial;
          if (Es)
            if (Es._storeEffectOnSubMeshes)
              for (const ss of us.JI) {
                const ws = ss.sx();
                ws && ws.hasRenderTargetTextures && null != ws.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(ws) && (this._processedMaterials.push(ws), this._materialsRenderTargets.concatWithNoDuplicate(ws.getRenderTargetTextures()))
              } else Es.hasRenderTargetTextures && null != Es.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Es) && (this._processedMaterials.push(Es), this._materialsRenderTargets.concatWithNoDuplicate(Es.getRenderTargetTextures()))
        }
        if (ws) {
          for (ss = 0; ss < this._materialsRenderTargets.length; ++ss) {
            this._materialsRenderTargets.data[ss].isReadyForRendering() || (ns = !1)
          }
          for (ss = 0; ss < this.customRenderTargets.length; ++ss) {
            this.customRenderTargets[ss].isReadyForRendering() || (ns = !1)
          }
        }
        for (ss = 0; ss < this.geometries.length; ss++) {
          2 === this.geometries[ss].delayLoadState && (ns = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const cs of this.activeCameras) cs.isReady(!0) || (ns = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (ns = !1));
        for (const cs of this.xI) cs.isReady() || (ns = !1);
        if (this.proceduralTexturesEnabled)
          for (const cs of this.proceduralTextures) cs.isReady() || (ns = !1);
        if (this.layers)
          for (const cs of this.layers) cs.isReady() || (ns = !1);
        if (this.effectLayers)
          for (const cs of this.effectLayers) cs.isLayerReady() || (ns = !1);
        for (const cs of this._isReadyChecks) cs.isReady() || (ns = !1);
        return Gs.areAllEffectsReady() || (ns = !1), Gs.currentRenderPassId = us, ns
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(ss) {
        this.onBeforeRenderObservable.add(ss)
      }
      unregisterBeforeRender(ss) {
        this.onBeforeRenderObservable.removeCallback(ss)
      }
      registerAfterRender(ss) {
        this.onAfterRenderObservable.add(ss)
      }
      unregisterAfterRender(ss) {
        this.onAfterRenderObservable.removeCallback(ss)
      }
      _executeOnceBeforeRender(ss) {
        const ws = () => {
          ss(), setTimeout((() => {
            this.unregisterBeforeRender(ws)
          }))
        };
        this.registerBeforeRender(ws)
      }
      executeOnceBeforeRender(ss, ws) {
        void 0 !== ws ? setTimeout((() => {
          this._executeOnceBeforeRender(ss)
        }), ws) : this._executeOnceBeforeRender(ss)
      }
      addPendingData(ss) {
        this._pendingData.push(ss)
      }
      removePendingData(ss) {
        const ws = this.isLoading,
          Gs = this._pendingData.indexOf(ss); - 1 !== Gs && this._pendingData.splice(Gs, 1), ws && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(ss) {
        -1 === this._isReadyChecks.indexOf(ss) && this._isReadyChecks.push(ss)
      }
      removeIsReadyCheck(ss) {
        const ws = this._isReadyChecks.indexOf(ss); - 1 !== ws && this._isReadyChecks.splice(ws, 1)
      }
      executeWhenReady(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(ss), null === this._executeWhenReadyTimeoutId && this._checkIsReady(ws)
      }
      async whenReadyAsync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((ws => {
          this.executeWhenReady((() => {
            ws()
          }), ss)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = cs.d.Now;
        else if (this.onReadyTimeoutDuration > 0 && cs.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(ss)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(ss)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = cs.d.Now
      }
      getViewMatrix() {
        return this._viewMatrix
      }
      getProjectionMatrix() {
        return this._projectionMatrix
      }
      getInverseProjectionMatrix() {
        return this._inverseProjectionMatrix
      }
      getTransformMatrix() {
        return this._transformMatrix
      }
      setTransformMatrix(ss, ws, Gs, us) {
        this._multiviewSceneUboIsActive = !!(Gs && us && this._multiviewSceneUbo), this._viewUpdateFlag === ss.updateFlag && this._projectionUpdateFlag === ws.updateFlag || (this._viewUpdateFlag = ss.updateFlag, this._projectionUpdateFlag = ws.updateFlag, this._viewMatrix = ss, this._projectionMatrix = ws, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new Zs.d), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? Ns.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Ns.d.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(Gs, us) : this._sceneUbo.useUbo && (this._sceneUbo.kus("viewProjection", this._transformMatrix), this._sceneUbo.kus("view", this._viewMatrix), this._sceneUbo.kus("projection", this._projectionMatrix), this._sceneUbo.kus("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(ss, ws) {
        const Gs = "boolean" === typeof ws ? ws : ws?.trackUBOsInFrame,
          us = new Ps.c(this._engine, void 0, !1, ss ?? "Zq", void 0, Gs);
        return us.addUniform("viewProjection", 16), us.addUniform("view", 16), us.addUniform("projection", 16), us.addUniform("vEyePosition", 4), us.addUniform("inverseProjection", 16), us
      }
      setSceneUniformBuffer(ss) {
        this._sceneUbo = ss, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : Zs.o.ZeroReadOnly
      }
      getUniqueId() {
        return Xs.UniqueId
      }
      xJs(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(ss), ss._resyncLightSources(), ss.parent || ss._addToSceneRootNodes(), ns.b.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(ss)
          })), ws)) {
          const ws = ss.getChildMeshes();
          for (const ss of ws) this.xJs(ss)
        }
      }
      vN(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = this.meshes.indexOf(ss);
        if (-1 !== Gs && (this.meshes.splice(Gs, 1), ss.parent || ss._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(ss), this.onMeshRemovedObservable.notifyObservers(ss), ws) {
          const ws = ss.getChildMeshes();
          for (const ss of ws) this.vN(ss)
        }
        return Gs
      }
      addTransformNode(ss) {
        this._blockEntityCollection || ss.RY() === this && -1 !== ss._indexInSceneTransformNodesArray || (ss._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(ss), ss.parent || ss._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(ss))
      }
      removeTransformNode(ss) {
        const ws = ss._indexInSceneTransformNodesArray;
        if (-1 !== ws) {
          if (ws !== this.transformNodes.length - 1) {
            const ss = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[ws] = ss, ss._indexInSceneTransformNodesArray = ws
          }
          ss._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), ss.parent || ss._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(ss), ws
      }
      removeSkeleton(ss) {
        const ws = this.skeletons.indexOf(ss);
        return -1 !== ws && (this.skeletons.splice(ws, 1), this.onSkeletonRemovedObservable.notifyObservers(ss), this._executeActiveContainerCleanup(this._activeSkeletons)), ws
      }
      removeMorphTargetManager(ss) {
        const ws = this.morphTargetManagers.indexOf(ss);
        return -1 !== ws && this.morphTargetManagers.splice(ws, 1), ws
      }
      removeLight(ss) {
        const ws = this.lights.indexOf(ss);
        if (-1 !== ws) {
          for (const ws of this.meshes) ws._removeLightSource(ss, !1);
          this.lights.splice(ws, 1), this.sortLightsByPriority(), ss.parent || ss._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(ss)
        }
        return ws
      }
      removeCamera(ss) {
        const ws = this.cameras.indexOf(ss);
        if (-1 !== ws && (this.cameras.splice(ws, 1), ss.parent || ss._removeFromSceneRootNodes()), this.activeCameras) {
          const ws = this.activeCameras.indexOf(ss); - 1 !== ws && this.activeCameras.splice(ws, 1)
        }
        return this.activeCamera === ss && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(ss), ws
      }
      removeParticleSystem(ss) {
        const ws = this.xI.indexOf(ss);
        return -1 !== ws && (this.xI.splice(ws, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(ss), ws
      }
      removeAnimation(ss) {
        const ws = this.animations.indexOf(ss);
        return -1 !== ws && this.animations.splice(ws, 1), ws
      }
      stopAnimation(ss, ws, Gs) {}
      removeAnimationGroup(ss) {
        const ws = this.animationGroups.indexOf(ss);
        return -1 !== ws && this.animationGroups.splice(ws, 1), this.onAnimationGroupRemovedObservable.notifyObservers(ss), ws
      }
      removeMultiMaterial(ss) {
        const ws = this.multiMaterials.indexOf(ss);
        return -1 !== ws && this.multiMaterials.splice(ws, 1), this.onMultiMaterialRemovedObservable.notifyObservers(ss), ws
      }
      removeMaterial(ss) {
        const ws = ss._indexInSceneMaterialArray;
        if (-1 !== ws && ws < this.materials.length) {
          if (ws !== this.materials.length - 1) {
            const ss = this.materials[this.materials.length - 1];
            this.materials[ws] = ss, ss._indexInSceneMaterialArray = ws
          }
          ss._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(ss), ws
      }
      removeActionManager(ss) {
        const ws = this.actionManagers.indexOf(ss);
        return -1 !== ws && this.actionManagers.splice(ws, 1), ws
      }
      removeTexture(ss) {
        const ws = this.textures.indexOf(ss);
        return -1 !== ws && this.textures.splice(ws, 1), this.onTextureRemovedObservable.notifyObservers(ss), ws
      }
      removeFrameGraph(ss) {
        const ws = this.frameGraphs.indexOf(ss);
        return -1 !== ws && this.frameGraphs.splice(ws, 1), this.onFrameGraphRemovedObservable.notifyObservers(ss), ws
      }
      removeObjectRenderer(ss) {
        const ws = this.objectRenderers.indexOf(ss);
        return -1 !== ws && this.objectRenderers.splice(ws, 1), this.onObjectRendererRemovedObservable.notifyObservers(ss), ws
      }
      removePostProcess(ss) {
        const ws = this.postProcesses.indexOf(ss);
        return -1 !== ws && this.postProcesses.splice(ws, 1), this.onPostProcessRemovedObservable.notifyObservers(ss), ws
      }
      removeEffectLayer(ss) {
        const ws = this.effectLayers.indexOf(ss);
        return -1 !== ws && this.effectLayers.splice(ws, 1), this.onEffectLayerRemovedObservable.notifyObservers(ss), ws
      }
      addLight(ss) {
        if (!this._blockEntityCollection) {
          this.lights.push(ss), this.sortLightsByPriority(), ss.parent || ss._addToSceneRootNodes();
          for (const ws of this.meshes) - 1 === ws.lightSources.indexOf(ss) && (ws.lightSources.push(ss), ws._resyncLightSources());
          ns.b.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(ss)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(ds.e.CompareLightsPriority)
      }
      addCamera(ss) {
        this._blockEntityCollection || (this.cameras.push(ss), ns.b.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(ss)
        })), ss.parent || ss._addToSceneRootNodes())
      }
      addSkeleton(ss) {
        this._blockEntityCollection || (this.skeletons.push(ss), ns.b.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(ss)
        })))
      }
      addParticleSystem(ss) {
        this._blockEntityCollection || (this.xI.push(ss), ns.b.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(ss)
        })))
      }
      addAnimation(ss) {
        this._blockEntityCollection || this.animations.push(ss)
      }
      addAnimationGroup(ss) {
        this._blockEntityCollection || (this.animationGroups.push(ss), ns.b.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(ss)
        })))
      }
      addMultiMaterial(ss) {
        this._blockEntityCollection || (this.multiMaterials.push(ss), ns.b.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(ss)
        })))
      }
      addMaterial(ss) {
        this._blockEntityCollection || ss.RY() === this && -1 !== ss._indexInSceneMaterialArray || (ss._indexInSceneMaterialArray = this.materials.length, this.materials.push(ss), ns.b.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(ss)
        })))
      }
      addMorphTargetManager(ss) {
        this._blockEntityCollection || this.morphTargetManagers.push(ss)
      }
      addGeometry(ss) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = this.geometries.length), this.geometries.push(ss))
      }
      addActionManager(ss) {
        this.actionManagers.push(ss)
      }
      addTexture(ss) {
        this._blockEntityCollection || (this.textures.push(ss), this.onNewTextureAddedObservable.notifyObservers(ss))
      }
      addFrameGraph(ss) {
        this.frameGraphs.push(ss), ns.b.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(ss)
        }))
      }
      addObjectRenderer(ss) {
        this.objectRenderers.push(ss), ns.b.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(ss)
        }))
      }
      addPostProcess(ss) {
        this._blockEntityCollection || (this.postProcesses.push(ss), ns.b.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(ss)
        })))
      }
      addEffectLayer(ss) {
        this._blockEntityCollection || (this.effectLayers.push(ss), ns.b.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(ss)
        })))
      }
      switchActiveCamera(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = ss, ws && ss.attachControl())
      }
      setActiveCameraById(ss) {
        const ws = this.getCameraById(ss);
        return ws ? (this.activeCamera = ws, ws) : null
      }
      setActiveCameraByName(ss) {
        const ws = this.getCameraByName(ss);
        return ws ? (this.activeCamera = ws, ws) : null
      }
      getAnimationGroupByName(ss) {
        for (let ws = 0; ws < this.animationGroups.length; ws++)
          if (this.animationGroups[ws].name === ss) return this.animationGroups[ws];
        return null
      }
      _getMaterial(ss, ws) {
        for (let Gs = 0; Gs < this.materials.length; Gs++) {
          const ss = this.materials[Gs];
          if (ws(ss)) return ss
        }
        if (ss)
          for (let Gs = 0; Gs < this.multiMaterials.length; Gs++) {
            const ss = this.multiMaterials[Gs];
            if (ws(ss)) return ss
          }
        return null
      }
      getMaterialByUniqueID(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(ss, ws)
      }
      getMaterialByUniqueId(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(ws, (ws => ws.uniqueId === ss))
      }
      getMaterialById(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(ws, (ws => ws.id === ss))
      }
      getMaterialByName(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(ws, (ws => ws.name === ss))
      }
      getLastMaterialById(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let Gs = this.materials.length - 1; Gs >= 0; Gs--)
          if (this.materials[Gs].id === ss) return this.materials[Gs];
        if (ws)
          for (let Gs = this.multiMaterials.length - 1; Gs >= 0; Gs--)
            if (this.multiMaterials[Gs].id === ss) return this.multiMaterials[Gs];
        return null
      }
      getTextureByUniqueId(ss) {
        for (let ws = 0; ws < this.textures.length; ws++)
          if (this.textures[ws].uniqueId === ss) return this.textures[ws];
        return null
      }
      getTextureByName(ss) {
        for (let ws = 0; ws < this.textures.length; ws++)
          if (this.textures[ws].name === ss) return this.textures[ws];
        return null
      }
      getCameraById(ss) {
        for (let ws = 0; ws < this.cameras.length; ws++)
          if (this.cameras[ws].id === ss) return this.cameras[ws];
        return null
      }
      getCameraByUniqueId(ss) {
        for (let ws = 0; ws < this.cameras.length; ws++)
          if (this.cameras[ws].uniqueId === ss) return this.cameras[ws];
        return null
      }
      getCameraByName(ss) {
        for (let ws = 0; ws < this.cameras.length; ws++)
          if (this.cameras[ws].name === ss) return this.cameras[ws];
        return null
      }
      getBoneById(ss) {
        for (let ws = 0; ws < this.skeletons.length; ws++) {
          const Gs = this.skeletons[ws];
          for (let ws = 0; ws < Gs.bones.length; ws++)
            if (Gs.bones[ws].id === ss) return Gs.bones[ws]
        }
        return null
      }
      getBoneByName(ss) {
        for (let ws = 0; ws < this.skeletons.length; ws++) {
          const Gs = this.skeletons[ws];
          for (let ws = 0; ws < Gs.bones.length; ws++)
            if (Gs.bones[ws].name === ss) return Gs.bones[ws]
        }
        return null
      }
      getLightByName(ss) {
        for (let ws = 0; ws < this.lights.length; ws++)
          if (this.lights[ws].name === ss) return this.lights[ws];
        return null
      }
      getLightById(ss) {
        for (let ws = 0; ws < this.lights.length; ws++)
          if (this.lights[ws].id === ss) return this.lights[ws];
        return null
      }
      getLightByUniqueId(ss) {
        for (let ws = 0; ws < this.lights.length; ws++)
          if (this.lights[ws].uniqueId === ss) return this.lights[ws];
        return null
      }
      getParticleSystemById(ss) {
        for (let ws = 0; ws < this.xI.length; ws++)
          if (this.xI[ws].id === ss) return this.xI[ws];
        return null
      }
      getGeometryById(ss) {
        for (let ws = 0; ws < this.geometries.length; ws++)
          if (this.geometries[ws].id === ss) return this.geometries[ws];
        return null
      }
      _getGeometryByUniqueId(ss) {
        if (this._geometriesByUniqueId) {
          const ws = this._geometriesByUniqueId[ss];
          if (void 0 !== ws) return this.geometries[ws]
        } else
          for (let ws = 0; ws < this.geometries.length; ws++)
            if (this.geometries[ws].uniqueId === ss) return this.geometries[ws];
        return null
      }
      getFrameGraphByName(ss) {
        for (let ws = 0; ws < this.frameGraphs.length; ws++)
          if (this.frameGraphs[ws].name === ss) return this.frameGraphs[ws];
        return null
      }
      pushGeometry(ss, ws) {
        return !(!ws && this._getGeometryByUniqueId(ss.uniqueId)) && (this.addGeometry(ss), ns.b.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(ss)
        })), !0)
      }
      removeGeometry(ss) {
        let ws;
        if (this._geometriesByUniqueId) {
          if (ws = this._geometriesByUniqueId[ss.uniqueId], void 0 === ws) return !1
        } else if (ws = this.geometries.indexOf(ss), ws < 0) return !1;
        if (ws !== this.geometries.length - 1) {
          const ss = this.geometries[this.geometries.length - 1];
          ss && (this.geometries[ws] = ss, this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = ws))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(ss), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(ss) {
        for (let ws = 0; ws < this.meshes.length; ws++)
          if (this.meshes[ws].id === ss) return this.meshes[ws];
        return null
      }
      getMeshesById(ss) {
        return this.meshes.filter((function(ws) {
          return ws.id === ss
        }))
      }
      getTransformNodeById(ss) {
        for (let ws = 0; ws < this.transformNodes.length; ws++)
          if (this.transformNodes[ws].id === ss) return this.transformNodes[ws];
        return null
      }
      getTransformNodeByUniqueId(ss) {
        for (let ws = 0; ws < this.transformNodes.length; ws++)
          if (this.transformNodes[ws].uniqueId === ss) return this.transformNodes[ws];
        return null
      }
      getTransformNodesById(ss) {
        return this.transformNodes.filter((function(ws) {
          return ws.id === ss
        }))
      }
      getMeshByUniqueId(ss) {
        for (let ws = 0; ws < this.meshes.length; ws++)
          if (this.meshes[ws].uniqueId === ss) return this.meshes[ws];
        return null
      }
      getLastMeshById(ss) {
        for (let ws = this.meshes.length - 1; ws >= 0; ws--)
          if (this.meshes[ws].id === ss) return this.meshes[ws];
        return null
      }
      getLastTransformNodeById(ss) {
        for (let ws = this.transformNodes.length - 1; ws >= 0; ws--)
          if (this.transformNodes[ws].id === ss) return this.transformNodes[ws];
        return null
      }
      getLastEntryById(ss) {
        let ws;
        for (ws = this.meshes.length - 1; ws >= 0; ws--)
          if (this.meshes[ws].id === ss) return this.meshes[ws];
        for (ws = this.transformNodes.length - 1; ws >= 0; ws--)
          if (this.transformNodes[ws].id === ss) return this.transformNodes[ws];
        for (ws = this.cameras.length - 1; ws >= 0; ws--)
          if (this.cameras[ws].id === ss) return this.cameras[ws];
        for (ws = this.lights.length - 1; ws >= 0; ws--)
          if (this.lights[ws].id === ss) return this.lights[ws];
        for (ws = this.skeletons.length - 1; ws >= 0; ws--) {
          const Gs = this.skeletons[ws];
          for (let ws = Gs.bones.length - 1; ws >= 0; ws--)
            if (Gs.bones[ws].id === ss) return Gs.bones[ws]
        }
        return null
      }
      getNodeById(ss) {
        const ws = this.getMeshById(ss);
        if (ws) return ws;
        const Gs = this.getTransformNodeById(ss);
        if (Gs) return Gs;
        const us = this.getLightById(ss);
        if (us) return us;
        const ns = this.getCameraById(ss);
        if (ns) return ns;
        const cs = this.getBoneById(ss);
        return cs || null
      }
      getNodeByName(ss) {
        const ws = this.getMeshByName(ss);
        if (ws) return ws;
        const Gs = this.getTransformNodeByName(ss);
        if (Gs) return Gs;
        const us = this.getLightByName(ss);
        if (us) return us;
        const ns = this.getCameraByName(ss);
        if (ns) return ns;
        const cs = this.getBoneByName(ss);
        return cs || null
      }
      getMeshByName(ss) {
        for (let ws = 0; ws < this.meshes.length; ws++)
          if (this.meshes[ws].name === ss) return this.meshes[ws];
        return null
      }
      getTransformNodeByName(ss) {
        for (let ws = 0; ws < this.transformNodes.length; ws++)
          if (this.transformNodes[ws].name === ss) return this.transformNodes[ws];
        return null
      }
      getLastSkeletonById(ss) {
        for (let ws = this.skeletons.length - 1; ws >= 0; ws--)
          if (this.skeletons[ws].id === ss) return this.skeletons[ws];
        return null
      }
      getSkeletonByUniqueId(ss) {
        for (let ws = 0; ws < this.skeletons.length; ws++)
          if (this.skeletons[ws].uniqueId === ss) return this.skeletons[ws];
        return null
      }
      getSkeletonById(ss) {
        for (let ws = 0; ws < this.skeletons.length; ws++)
          if (this.skeletons[ws].id === ss) return this.skeletons[ws];
        return null
      }
      getSkeletonByName(ss) {
        for (let ws = 0; ws < this.skeletons.length; ws++)
          if (this.skeletons[ws].name === ss) return this.skeletons[ws];
        return null
      }
      getMorphTargetManagerById(ss) {
        for (let ws = 0; ws < this.morphTargetManagers.length; ws++)
          if (this.morphTargetManagers[ws].uniqueId === ss) return this.morphTargetManagers[ws];
        return null
      }
      getMorphTargetById(ss) {
        for (let ws = 0; ws < this.morphTargetManagers.length; ++ws) {
          const Gs = this.morphTargetManagers[ws];
          for (let ws = 0; ws < Gs.numTargets; ++ws) {
            const us = Gs.getTarget(ws);
            if (us.id === ss) return us
          }
        }
        return null
      }
      getMorphTargetByName(ss) {
        for (let ws = 0; ws < this.morphTargetManagers.length; ++ws) {
          const Gs = this.morphTargetManagers[ws];
          for (let ws = 0; ws < Gs.numTargets; ++ws) {
            const us = Gs.getTarget(ws);
            if (us.name === ss) return us
          }
        }
        return null
      }
      getPostProcessByName(ss) {
        for (let ws = 0; ws < this.postProcesses.length; ++ws) {
          const Gs = this.postProcesses[ws];
          if (Gs.name === ss) return Gs
        }
        return null
      }
      isActiveMesh(ss) {
        return -1 !== this._activeMeshes.indexOf(ss)
      }
      get uid() {
        return this._uid || (this._uid = us.h.RandomId()), this._uid
      }
      addExternalData(ss, ws) {
        return this._externalData || (this._externalData = new bs), this._externalData.add(ss, ws)
      }
      getExternalData(ss) {
        return this._externalData ? this._externalData.get(ss) : null
      }
      getOrAddExternalDataWithFactory(ss, ws) {
        return this._externalData || (this._externalData = new bs), this._externalData.getOrAddWithFactory(ss, ws)
      }
      removeExternalData(ss) {
        return this._externalData.remove(ss)
      }
      _evaluateSubMesh(ss, ws, Gs, us) {
        if (us || ss.isInFrustum(this._frustumPlanes)) {
          for (let us = 0, ns = this._evaluateSubMeshStage; us < ns.length; us++) {
            ns[us].action(ws, ss)
          }
          const Gs = ss.sx();
          null !== Gs && void 0 !== Gs && (Gs.hasRenderTargetTextures && null != Gs.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Gs) && (this._processedMaterials.push(Gs), this._materialsRenderTargets.concatWithNoDuplicate(Gs.getRenderTargetTextures())), this._renderingManager.dispatch(ss, ws, Gs))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(ss) {
        this._preventFreeActiveMeshesAndRenderingGroups !== ss && (ss && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = ss)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let ss = 0; ss < this.activeCameras.length; ss++) {
            const ws = this.activeCameras[ss];
            ws && ws._activeMeshes && ws._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let ss = 0; ss < this.textures.length; ss++) {
            const ws = this.textures[ss];
            ws && ws.renderList && ws.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const Es = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const ss of Es) ss.objectRenderer._freezeActiveMeshes(us);
          return this._freezeActiveMeshesCancel = (0, ns.d)((() => {
            let ss = !0,
              ws = !0;
            for (const Gs of Es) ss && (ss = Gs.objectRenderer._isFrozen), ws && (ws = null !== Gs.objectRenderer._freezeActiveMeshesCancel);
            if (ss) return !0;
            if (!ws) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = cs, this._skipEvaluateActiveMeshesCompletely = ss, ws?.()
          }), ((ss, ws) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), ws) {
              const ws = "Scene: Timeout while waiting for meshes to be frozen.";
              Gs ? Gs(ws) : (uG.c.Error(ws), ss && uG.c.Error(ss))
            } else {
              const ws = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              Gs ? Gs(ws) : (uG.c.Error(ws), ss && (uG.c.Error(ss), ss.stack && uG.c.Error(ss.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = cs, this._skipEvaluateActiveMeshesCompletely = ss, us)
              for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._freeze();
            ws && ws()
          } else Gs && Gs("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let ss = 0; ss < this.meshes.length; ss++) {
          const ws = this.meshes[ss];
          ws._internalAbstractMeshDataInfo && (ws._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const ss = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const ws of ss) ws.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(ss) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => ss.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const ss = this._activeMeshes.length;
            for (let ws = 0; ws < ss; ws++) {
              this._activeMeshes.data[ws].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const ss = this._activeParticleSystems.length;
            for (let ws = 0; ws < ss; ws++) this._activeParticleSystems.data[ws].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let ns = 0, cs = this._beforeEvaluateActiveMeshStage; ns < cs.length; ns++) {
          cs[ns].action()
        }
        const ss = this.getActiveMeshCandidates(),
          ws = ss.length,
          Gs = as.b.Enabled,
          us = this.customLODSelector;
        for (let ns = 0; ns < ws; ns++) {
          const ws = ss.data[ns],
            cs = !us && !ws.kN && !ws._internalMeshDataInfo?._LODLevels.length;
          let Es, Ks;
          if ((cs || (Es = ws._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Es ? Es[1] = -1 : (Es = [ws, -1], ws._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Es))), !ws.isBlocked) && (Gs && this._totalVertices.addCount(ws.getTotalVertices(), !1), ws.isReady() && ws.isEnabled() && !ws.Ro.hasAZeroComponent)) {
            if (ws.computeWorldMatrix(), ws.actionManager && ws.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(ws), cs) Ks = ws;
            else if (Ks = us ? us(ws, this.activeCamera) : ws.getLOD(this.activeCamera), Es[0] = Ks, Es[1] = this._frameId, void 0 === Ks || null === Ks) continue;
            if (Ks !== ws && 0 !== Ks.billboardMode && Ks.computeWorldMatrix(), ws._preActivate(), ws.isVisible && ws.visibility > 0 && 0 !== (ws.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || ws.XP || ws.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(ws), this.activeCamera._activeMeshes.push(ws), Ks !== ws && Ks._activate(this._renderId, !1);
              for (let ss = 0, Gs = this._preActiveMeshStage; ss < Gs.length; ss++) {
                Gs[ss].action(ws)
              }
              ws._activate(this._renderId, !1) && (ws.kN ? ws._internalAbstractMeshDataInfo._actAsRegularMesh && (Ks = ws) : Ks._internalAbstractMeshDataInfo._onlyForInstances = !1, Ks._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(ws, Ks)), ws._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let ss = 0; ss < this.xI.length; ss++) {
            const ws = this.xI[ss];
            if (!ws.isStarted() || !ws.emitter) continue;
            const Gs = ws.emitter;
            Gs.position && !Gs.isEnabled() || (this._activeParticleSystems.push(ws), ws.animate(), this._renderingManager.dispatchParticles(ws))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(ss) {
        this._skeletonsEnabled && ss.skeleton && (this._activeSkeletons.pushNoDuplicate(ss.skeleton) && (ss.skeleton.prepare(), this._activeBones.addCount(ss.skeleton.bones.length, !1)), ss.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(ss) && this.frameGraph && ss.applySkeleton(ss.skeleton))
      }
      _activeMesh(ss, ws) {
        this._prepareSkeleton(ws);
        let Gs = ss.Abs || ss.kN || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || ws.XP;
        if (ws && ws.JI && ws.JI.length > 0) {
          const us = this.getActiveSubMeshCandidates(ws),
            ns = us.length;
          Gs = Gs || 1 === ns;
          for (let cs = 0; cs < ns; cs++) {
            const ns = us.data[cs];
            this._evaluateSubMesh(ns, ws, ss, Gs)
          }
        }
      }
      updateTransformMatrix(ss) {
        const ws = this.activeCamera;
        if (ws)
          if (ws._renderingMultiview) {
            const Gs = ws._rigCameras[0],
              us = ws._rigCameras[1];
            this.setTransformMatrix(Gs.getViewMatrix(), Gs.getProjectionMatrix(ss), us.getViewMatrix(), us.getProjectionMatrix(ss))
          } else this.setTransformMatrix(ws.getViewMatrix(), ws.getProjectionMatrix(ss))
      }
      _bindFrameBuffer(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (ss && ss._multiviewTexture ? ss._multiviewTexture._bindFrameBuffer() : ss && ss.outputRenderTarget ? ss.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), ws && this._clearFrameBuffer(ss)
      }
      _clearFrameBuffer(ss) {
        if (ss && ss._multiviewTexture);
        else if (ss && ss.outputRenderTarget && !ss._renderingMultiview) {
          const ws = ss.outputRenderTarget;
          ws.onClearObservable.hasObservers() ? ws.onClearObservable.notifyObservers(this._engine) : ws.skipInitialClear || ss.isRightCamera || (this.autoClear && this._engine.clear(ws.clearColor || this._clearColor, !ws._cleared, !0, !0), ws._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (ss && ss._skipRendering) return;
        const ns = this._engine;
        if (this._activeCamera = ss, !this.activeCamera) throw new Error("Active camera not set");
        if (ns.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && Gs) {
          let ws = !0;
          ss._renderingMultiview && ss.outputRenderTarget && (ws = ss.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, ss.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), ss._renderingMultiview && ss.outputRenderTarget && (ss.outputRenderTarget.skipInitialClear = ws)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = ss.outputRenderTarget?.renderPassId ?? ss.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let us = 0; us < this._softwareSkinnedMeshes.length; us++) {
          const ss = this._softwareSkinnedMeshes.data[us];
          ss.applySkeleton(ss.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), ss.customRenderTargets && ss.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(ss.customRenderTargets), ws && ws.customRenderTargets && ws.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(ws.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let us = 0, Ks = this._gatherActiveCameraRenderTargetsStage; us < Ks.length; us++) {
          Ks[us].action(this._renderTargets)
        }
        let cs = !1;
        if (this.renderTargetsEnabled) {
          let ss;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            us.h.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const ws = this.getBoundingBoxRenderer?.();
            for (let Gs = 0; Gs < this._renderTargets.length; Gs++) {
              const us = this._renderTargets.data[Gs];
              if (us._shouldRender()) {
                this._renderId++;
                const Gs = us.activeCamera && us.activeCamera !== this.activeCamera;
                ws && !ss && (ss = ws.renderList.length > 0 ? ws.renderList.data.slice() : [], ss.length = ws.renderList.length), us.render(Gs, this.dumpNextRenderTargets), cs = !0
              }
            }
            ws && ss && (ws.renderList.data = ss, ws.renderList.length = ss.length), us.h.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const ws = this.getBoundingBoxRenderer?.();
            ws && !ss && (ss = ws.renderList.length > 0 ? ws.renderList.data.slice() : [], ss.length = ws.renderList.length);
            for (let ss = 0, Gs = this._cameraDrawRenderTargetStage; ss < Gs.length; ss++) {
              cs = Gs[ss].action(this.activeCamera) || cs
            }
            ws && ss && (ws.renderList.data = ss, ws.renderList.length = ss.length)
          }
          this._intermediateRendering = !1
        }
        cs && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || ss._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let us = 0, Ks = this._beforeCameraDrawStage; us < Ks.length; us++) {
          Ks[us].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const Es = ns.snapshotRendering && 1 === ns.snapshotRenderingMode;
        Es && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Es), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let us = 0, Ks = this._afterCameraDrawStage; us < Ks.length; us++) {
          Ks[us].action(this.activeCamera)
        }
        if (this.postProcessManager && !ss._multiviewTexture) {
          const ws = ss.outputRenderTarget ? ss.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(ss.isIntermediate, ws)
        }
        for (let us = 0, Ks = this._afterCameraPostProcessStage; us < Ks.length; us++) {
          Ks[us].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === ss.cameraRigMode || ss._renderingMultiview) return ss._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(ss, void 0, ws), void this.onAfterRenderCameraObservable.notifyObservers(ss);
        if (ss._useMultiviewToSingleView) this._renderMultiviewToSingleView(ss);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(ss);
          for (let ws = 0; ws < ss._rigCameras.length; ws++) this._renderForCamera(ss._rigCameras[ws], ss)
        }
        this._activeCamera = ss, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(ss)
      }
      _checkIntersections() {
        for (let ss = 0; ss < this._meshesForIntersections.length; ss++) {
          const ws = this._meshesForIntersections.data[ss];
          if (ws.actionManager)
            for (let ss = 0; ws.actionManager && ss < ws.actionManager.actions.length; ss++) {
              const Gs = ws.actionManager.actions[ss];
              if (12 === Gs.trigger || 13 === Gs.trigger) {
                const ss = Gs.getTriggerParameter(),
                  us = ss.mesh ? ss.mesh : ss,
                  ns = us.Ybs(ws, ss.usePreciseIntersection),
                  cs = ws._intersectionsInProgress.indexOf(us);
                ns && -1 === cs ? 12 === Gs.trigger ? (Gs._executeCurrent(qs.CreateNew(ws, void 0, us)), ws._intersectionsInProgress.push(us)) : 13 === Gs.trigger && ws._intersectionsInProgress.push(us) : !ns && cs > -1 && (13 === Gs.trigger && Gs._executeCurrent(qs.CreateNew(ws, void 0, us)), ws.actionManager.hasSpecificTrigger(13, (ss => {
                  const ws = ss.mesh ? ss.mesh : ss;
                  return us === ws
                })) && 13 !== Gs.trigger || ws._intersectionsInProgress.splice(cs, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(ss) {}
      _animate(ss) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let ss = Math.max(KG.MinDeltaTime, Math.min(this._engine.getDeltaTime(), KG.MaxDeltaTime)) + this._timeAccumulator;
          const ws = this._engine.getTimeStep(),
            Gs = 1e3 / ws / 1e3;
          let us = 0;
          const ns = this._engine.getLockstepMaxSteps();
          let cs = Math.floor(ss / ws);
          for (cs = Math.min(cs, ns); ss > 0 && us < cs;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = ws * Gs, this._animate(ws), this.onAfterAnimationsObservable.notifyObservers(this), this.N7 && this._advancePhysicsEngineStep(ws), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, us++, ss -= ws;
          this._timeAccumulator = ss < 0 ? 0 : ss
        } else {
          const ss = this.useConstantAnimationDeltaTime ? 16 : Math.max(KG.MinDeltaTime, Math.min(this._engine.getDeltaTime(), KG.MaxDeltaTime));
          this._animationRatio = .06 * ss, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.N7 && this._advancePhysicsEngineStep(ss)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(ss) {
        if (ss?.outputRenderTarget && !ss?.isRigCamera && (ss.outputRenderTarget._cleared = !1), ss?.rigCameras?.length)
          for (let ws = 0; ws < ss.rigCameras.length; ++ws) {
            const Gs = ss.rigCameras[ws].outputRenderTarget;
            Gs && (Gs._cleared = !1)
          }
      }
      resetDrawCache(ss) {
        if (this.meshes)
          for (const ws of this.meshes) ws.resetDrawCache(ss)
      }
      _renderWithFrameGraph() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ws = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, ss)
          for (const Gs of this.cameras)
            if (Gs.update(), 0 !== Gs.cameraRigMode)
              for (let ss = 0; ss < Gs._rigCameras.length; ss++) Gs._rigCameras[ss].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(ws)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(ss) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const ws = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), us.h.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let ss = 0; ss < this._renderTargets.length; ss++) {
            const Gs = this._renderTargets.data[ss],
              us = Gs.activeCamera || ws;
            this._renderRenderTarget(Gs, us, !0, this.dumpNextRenderTargets)
          }
          us.h.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let Gs = 0, us = this._beforeClearStage; Gs < us.length; Gs++) {
          us[Gs].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const ws = this.getActiveMeshCandidates(),
            Gs = ws.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let ss = 0; ss < Gs; ss++) {
                const Gs = ws.data[ss];
                Gs._internalAbstractMeshDataInfo._wasActiveLastFrame && Gs.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const ss = this._activeParticleSystems.length;
              for (let ws = 0; ws < ss; ws++) this._activeParticleSystems.data[ws].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let us = 0; us < Gs; us++) {
              const Gs = ws.data[us];
              Gs._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Gs.isBlocked || (this._totalVertices.addCount(Gs.getTotalVertices(), !1), Gs.isReady() && Gs.isEnabled() && !Gs.Ro.hasAZeroComponent && (Gs.computeWorldMatrix(ss), Gs.actionManager && Gs.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Gs)))
            }
            if (this.particlesEnabled)
              for (let ss = 0; ss < this.xI.length; ss++) {
                const ws = this.xI[ss];
                if (!ws.isStarted() || !ws.emitter) continue;
                const Gs = ws.emitter;
                Gs.position && !Gs.isEnabled() || (this._activeParticleSystems.push(ws), ws.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, ss._shouldRender()) {
          if (this._renderId++, this.activeCamera = ws, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), ss.render(Gs, us)
        }
        this._intermediateRendering = !1
      }
      render() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.IH) return;
        const Gs = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(ss, ws)
        } finally {
          this._renderingMeshEvaluationDepth = Gs
        }
      }
      _renderFrame(ss, ws) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Qs.e.RY = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const Gs of this.activeCameras) this._checkCameraRenderTarget(Gs);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), ws || this.animate();
        for (let Gs = 0, us = this._beforeCameraUpdateStage; Gs < us.length; Gs++) {
          us[Gs].action()
        }
        if (ss)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Gs = 0; Gs < this.activeCameras.length; Gs++) {
              const ss = this.activeCameras[Gs];
              if (ss.update(), 0 !== ss.cameraRigMode)
                for (let ws = 0; ws < ss._rigCameras.length; ws++) ss._rigCameras[ws].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let Gs = 0; Gs < this.activeCamera._rigCameras.length; Gs++) this.activeCamera._rigCameras[Gs].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(ss, ws);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const ss = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            us.h.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let ws = 0; ws < this.customRenderTargets.length; ws++) {
              const Gs = this.customRenderTargets[ws],
                us = Gs.activeCamera || this.activeCamera;
              this._renderRenderTarget(Gs, us, ss !== us, this.dumpNextRenderTargets)
            }
            us.h.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = ss?.renderPassId ?? 0, this.activeCamera = ss, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let ws = 0, Gs = this._beforeClearStage; ws < Gs.length; ws++) {
            Gs[ws].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let ws = 0, Gs = this._gatherRenderTargetsStage; ws < Gs.length; ws++) {
            Gs[ws].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let ws = 0; ws < this.activeCameras.length; ws++) this._processSubCameras(this.activeCameras[ws], ws > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let Gs = 0, us = this._afterRenderStage; Gs < us.length; Gs++) {
          us[Gs].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let ss = 0; ss < this._toBeDisposed.length; ss++) {
            const ws = this._toBeDisposed[ss];
            ws && ws.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let ss = 0; ss < this.materials.length; ss++) this.materials[ss].freeze()
      }
      unfreezeMaterials() {
        for (let ss = 0; ss < this.materials.length; ss++) this.materials[ss].unfreeze()
      }
      dispose() {
        if (this.IH) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, gs.c)(this.stopAllAnimations)) {
          for (const ss of this._activeAnimatables) ss.onAnimationEndObservable.clear(), ss.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const ss = this._activeRequests.slice();
        for (const cs of ss) cs.abort();
        this._activeRequests.length = 0;
        try {
          this.VY.notifyObservers(this)
        } catch (ns) {
          uG.c.Error("An error occurred while calling onDisposeObservable!", ns)
        }
        this.detachControl();
        const ws = this._engine.getInputElement?.();
        if (ws)
          for (let cs = 0; cs < this.cameras.length; cs++) this.cameras[cs].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (ss => ss.dispose(!0))), this._disposeList(this.transformNodes, (ss => ss.dispose(!0)));
        const Gs = this.cameras;
        this._disposeList(Gs), this._disposeList(this.xI), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let us = this._engine.scenes.indexOf(this);
        if (us > -1 && this._engine.scenes.splice(us, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Qs.h)(), ms.c._LastCreatedScene === this) {
          ms.c._LastCreatedScene = null;
          let ss = ms.c.Instances.length - 1;
          for (; ss >= 0;) {
            const ws = ms.c.Instances[ss];
            if (ws.scenes.length > 0) {
              ms.c._LastCreatedScene = ws.scenes[this._engine.scenes.length - 1];
              break
            }
            ss--
          }
        }
        us = this._engine._virtualScenes.indexOf(this), us > -1 && this._engine._virtualScenes.splice(us, 1), this._engine.wipeCaches(!0), this.VY.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(ss, ws) {
        const Gs = ss.slice(0);
        ws = ws ?? (ss => ss.dispose());
        for (const us of Gs) ws(us);
        ss.length = 0
      }
      get IH() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let ss = 0; ss < this.meshes.length; ss++) {
          const ws = this.meshes[ss].geometry;
          ws && ws.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const ss of this.textures) {
          ss._buffer && (ss._buffer = null)
        }
      }
      getWorldExtends(ss) {
        const ws = new Zs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Gs = new Zs.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        ss = ss || (() => !0);
        const us = this.meshes.filter(ss);
        for (const ns of us) {
          if (ns.computeWorldMatrix(!0), !ns.JI || 0 === ns.JI.length || ns.infiniteDistance) continue;
          const ss = ns.P_(),
            us = ss.boundingBox.minimumWorld,
            cs = ss.boundingBox.maximumWorld;
          Zs.o.CheckExtends(us, ws, Gs), Zs.o.CheckExtends(cs, ws, Gs)
        }
        return ws.x === Number.MAX_VALUE ? {
          min: Zs.o.Zero(),
          max: Zs.o.Zero()
        } : {
          min: ws,
          max: Gs
        }
      }
      createPickingRay(ss, ws, Gs, us) {
        throw (0, gs.n)("Ray")
      }
      createPickingRayToRef(ss, ws, Gs, us, ns) {
        throw (0, gs.n)("Ray")
      }
      createPickingRayInCameraSpace(ss, ws, Gs) {
        throw (0, gs.n)("Ray")
      }
      createPickingRayInCameraSpaceToRef(ss, ws, Gs, us) {
        throw (0, gs.n)("Ray")
      }
      IU(ss, ws, Gs, us, ns, cs) {
        const Es = (0, gs.n)("Ray", !0);
        return Es && uG.c.Warn(Es), new xs.b
      }
      pickWithBoundingInfo(ss, ws, Gs, us, ns) {
        const cs = (0, gs.n)("Ray", !0);
        return cs && uG.c.Warn(cs), new xs.b
      }
      pickWithRay(ss, ws, Gs, us) {
        throw (0, gs.n)("Ray")
      }
      multiPick(ss, ws, Gs, us, ns) {
        throw (0, gs.n)("Ray")
      }
      multiPickWithRay(ss, ws, Gs) {
        throw (0, gs.n)("Ray")
      }
      setPointerOverMesh(ss, ws, Gs) {
        this._inputManager.setPointerOverMesh(ss, ws, Gs)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const ss of this.geometries) ss._rebuild();
        for (const ss of this.meshes) ss._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const ss of this._components) ss.rebuild();
        for (const ss of this.xI) ss.rebuild();
        if (this.spriteManagers)
          for (const ss of this.spriteManagers) ss.rebuild()
      }
      _rebuildTextures() {
        for (const ss of this.textures) ss._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(ss, ws, Gs) {
        if (void 0 === ws) return ss;
        const us = [];
        for (const ns in ss) {
          const cs = ss[ns];
          os.c && os.c.MatchesQuery(cs, ws) && (!Gs || Gs(cs)) && us.push(cs)
        }
        return us
      }
      getMeshesByTags(ss, ws) {
        return this._getByTags(this.meshes, ss, ws)
      }
      getCamerasByTags(ss, ws) {
        return this._getByTags(this.cameras, ss, ws)
      }
      getLightsByTags(ss, ws) {
        return this._getByTags(this.lights, ss, ws)
      }
      getMaterialByTags(ss, ws) {
        return this._getByTags(this.materials, ss, ws).concat(this._getByTags(this.multiMaterials, ss, ws))
      }
      getTransformNodesByTags(ss, ws) {
        return this._getByTags(this.transformNodes, ss, ws)
      }
      setRenderingOrder(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ss, ws, Gs, us)
      }
      setRenderingAutoClearDepthStencil(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ss, ws, Gs, us)
      }
      getAutoClearDepthStencilSetup(ss) {
        return this._renderingManager.getAutoClearDepthStencilSetup(ss)
      }
      _forceBlockMaterialDirtyMechanism(ss) {
        this._blockMaterialDirtyMechanism = ss
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(ss) {
        this._blockMaterialDirtyMechanism !== ss && (this._blockMaterialDirtyMechanism = ss, ss || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(ss, ws) {
        if (!this._blockMaterialDirtyMechanism)
          for (const Gs of this.materials) ws && !ws(Gs) || Gs.hcs(ss)
      }
      _loadFile(ss, ws, Gs, us, ns, cs, Es) {
        const Ks = (0, As.n)(ss, ws, Gs, us ? this.offlineProvider : void 0, ns, cs, Es);
        return this._activeRequests.push(Ks), Ks.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), Ks
      }
      async _loadFileAsync(ss, ws, Gs, us, ns) {
        return await new Promise(((cs, Es) => {
          this._loadFile(ss, (ss => {
            cs(ss)
          }), ws, Gs, us, ((ss, ws) => {
            Es(ws)
          }), ns)
        }))
      }
      async _loadDelayedFileAsync(ss, ws, Gs) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const us = `${ss}|${ws?"binary":"string"}`;
        let ns = this._delayedFileRequests.get(us);
        if (!ns) {
          ns = ws ? this._loadFileAsync(ss, void 0, Gs, !0) : this._loadFileAsync(ss, void 0, Gs, !1);
          const cs = ns;
          (async () => {
            try {
              await cs
            } catch {}
            this._delayedFileRequests?.delete(us)
          })(), this._delayedFileRequests.set(us, ns)
        }
        return await ns
      }
      _requestFile(ss, ws, Gs, us, ns, cs, Es) {
        const Ks = (0, As.v)(ss, ws, Gs, us ? this.offlineProvider : void 0, ns, cs, Es);
        return this._activeRequests.push(Ks), Ks.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), Ks
      }
      async _requestFileAsync(ss, ws, Gs, us, ns) {
        return await new Promise(((cs, Es) => {
          this._requestFile(ss, (ss => {
            cs(ss)
          }), ws, Gs, us, (ss => {
            Es(ss)
          }), ns)
        }))
      }
      _readFile(ss, ws, Gs, us, ns) {
        const cs = (0, As.s)(ss, ws, Gs, us, ns);
        return this._activeRequests.push(cs), cs.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), cs
      }
      async _readFileAsync(ss, ws, Gs) {
        return await new Promise(((us, ns) => {
          this._readFile(ss, (ss => {
            us(ss)
          }), ws, Gs, (ss => {
            ns(ss)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, gs.n)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(ss) {
        return this.setActiveCameraById(ss)
      }
      getMaterialByID(ss) {
        return this.getMaterialById(ss)
      }
      getLastMaterialByID(ss) {
        return this.getLastMaterialById(ss)
      }
      getTextureByUniqueID(ss) {
        return this.getTextureByUniqueId(ss)
      }
      getCameraByID(ss) {
        return this.getCameraById(ss)
      }
      getCameraByUniqueID(ss) {
        return this.getCameraByUniqueId(ss)
      }
      getBoneByID(ss) {
        return this.getBoneById(ss)
      }
      getLightByID(ss) {
        return this.getLightById(ss)
      }
      getLightByUniqueID(ss) {
        return this.getLightByUniqueId(ss)
      }
      getParticleSystemByID(ss) {
        return this.getParticleSystemById(ss)
      }
      getGeometryByID(ss) {
        return this.getGeometryById(ss)
      }
      getMeshByID(ss) {
        return this.getMeshById(ss)
      }
      getMeshByUniqueID(ss) {
        return this.getMeshByUniqueId(ss)
      }
      getLastMeshByID(ss) {
        return this.getLastMeshById(ss)
      }
      getMeshesByID(ss) {
        return this.getMeshesById(ss)
      }
      getTransformNodeByID(ss) {
        return this.getTransformNodeById(ss)
      }
      getTransformNodeByUniqueID(ss) {
        return this.getTransformNodeByUniqueId(ss)
      }
      getTransformNodesByID(ss) {
        return this.getTransformNodesById(ss)
      }
      getNodeByID(ss) {
        return this.getNodeById(ss)
      }
      getLastEntryByID(ss) {
        return this.getLastEntryById(ss)
      }
      getLastSkeletonByID(ss) {
        return this.getLastSkeletonById(ss)
      }
    }
    KG.FOGMODE_NONE = 0, KG.FOGMODE_EXP = 1, KG.FOGMODE_EXP2 = 2, KG.FOGMODE_LINEAR = 3, KG.MinDeltaTime = 1, KG.MaxDeltaTime = 1e3, KG._OriginalDefaultMaterialFactory = KG.DefaultMaterialFactory;
    let jG = !1;

    function bG() {
      jG || (jG = !0, (0, nG.c)("BABYLON.Scene", KG))
    }(ww = KG.prototype).sortActiveAnimatables ?? (ww.sortActiveAnimatables = (0, gs.j)("Scene", "sortActiveAnimatables")), (Gw = KG.prototype).beginWeightedAnimation ?? (Gw.beginWeightedAnimation = (0, gs.j)("Scene", "beginWeightedAnimation")), (uw = KG.prototype).beginAnimation ?? (uw.beginAnimation = (0, gs.j)("Scene", "beginAnimation")), (nw = KG.prototype).beginHierarchyAnimation ?? (nw.beginHierarchyAnimation = (0, gs.j)("Scene", "beginHierarchyAnimation")), (Ew = KG.prototype).beginDirectAnimation ?? (Ew.beginDirectAnimation = (0, gs.j)("Scene", "beginDirectAnimation")), (Jw = KG.prototype).beginDirectHierarchyAnimation ?? (Jw.beginDirectHierarchyAnimation = (0, gs.j)("Scene", "beginDirectHierarchyAnimation")), (Kw = KG.prototype).getAnimatableByTarget ?? (Kw.getAnimatableByTarget = (0, gs.j)("Scene", "getAnimatableByTarget")), (jw = KG.prototype).getAllAnimatablesByTarget ?? (jw.getAllAnimatablesByTarget = (0, gs.j)("Scene", "getAllAnimatablesByTarget")), (bw = KG.prototype).stopAllAnimations ?? (bw.stopAllAnimations = (0, gs.j)("Scene", "stopAllAnimations")), (ow = KG.prototype).getSoundByName ?? (ow.getSoundByName = (0, gs.j)("Scene", "getSoundByName")), (Zw = KG.prototype).createOrUpdateSelectionOctree ?? (Zw.createOrUpdateSelectionOctree = (0, gs.j)("Scene", "createOrUpdateSelectionOctree")), (Uw = KG.prototype).createDefaultLight ?? (Uw.createDefaultLight = (0, gs.j)("Scene", "createDefaultLight")), (Pw = KG.prototype).createDefaultCamera ?? (Pw.createDefaultCamera = (0, gs.j)("Scene", "createDefaultCamera")), (xw = KG.prototype).createDefaultCameraOrLight ?? (xw.createDefaultCameraOrLight = (0, gs.j)("Scene", "createDefaultCameraOrLight")), (qw = KG.prototype).createDefaultSkybox ?? (qw.createDefaultSkybox = (0, gs.j)("Scene", "createDefaultSkybox")), (kw = KG.prototype).createDefaultEnvironment ?? (kw.createDefaultEnvironment = (0, gs.j)("Scene", "createDefaultEnvironment")), (Qw = KG.prototype).createDefaultVRExperience ?? (Qw.createDefaultVRExperience = (0, gs.j)("Scene", "createDefaultVRExperience")), (Mw = KG.prototype).createDefaultXRExperienceAsync ?? (Mw.createDefaultXRExperienceAsync = (0, gs.j)("Scene", "createDefaultXRExperienceAsync")), (lw = KG.prototype).getGlowLayerByName ?? (lw.getGlowLayerByName = (0, gs.j)("Scene", "getGlowLayerByName")), (Cw = KG.prototype).getHighlightLayerByName ?? (Cw.getHighlightLayerByName = (0, gs.j)("Scene", "getHighlightLayerByName")), (mw = KG.prototype).getSelectionOutlineLayerByName ?? (mw.getSelectionOutlineLayerByName = (0, gs.j)("Scene", "getSelectionOutlineLayerByName")), (gw = KG.prototype).removeLensFlareSystem ?? (gw.removeLensFlareSystem = (0, gs.j)("Scene", "removeLensFlareSystem")), (rw = KG.prototype).addLensFlareSystem ?? (rw.addLensFlareSystem = (0, gs.j)("Scene", "addLensFlareSystem")), (Dw = KG.prototype).getLensFlareSystemByName ?? (Dw.getLensFlareSystemByName = (0, gs.j)("Scene", "getLensFlareSystemByName")), (yw = KG.prototype).getLensFlareSystemByID ?? (yw.getLensFlareSystemByID = (0, gs.j)("Scene", "getLensFlareSystemByID")), (Fw = KG.prototype).getLensFlareSystemById ?? (Fw.getLensFlareSystemById = (0, gs.j)("Scene", "getLensFlareSystemById")), (zw = KG.prototype).getPhysicsEngine ?? (zw.getPhysicsEngine = (0, gs.j)("Scene", "getPhysicsEngine")), (Ow = KG.prototype).enablePhysics ?? (Ow.enablePhysics = (0, gs.j)("Scene", "enablePhysics")), (Iw = KG.prototype).disablePhysicsEngine ?? (Iw.disablePhysicsEngine = (0, gs.j)("Scene", "disablePhysicsEngine")), (ew = KG.prototype).isPhysicsEnabled ?? (ew.isPhysicsEnabled = (0, gs.j)("Scene", "isPhysicsEnabled")), (Bw = KG.prototype).deleteCompoundImpostor ?? (Bw.deleteCompoundImpostor = (0, gs.j)("Scene", "deleteCompoundImpostor")), (Hw = KG.prototype).removeReflectionProbe ?? (Hw.removeReflectionProbe = (0, gs.j)("Scene", "removeReflectionProbe")), (Tw = KG.prototype).addReflectionProbe ?? (Tw.addReflectionProbe = (0, gs.j)("Scene", "addReflectionProbe")), (hw = KG.prototype).getBoundingBoxRenderer ?? (hw.getBoundingBoxRenderer = (0, gs.j)("Scene", "getBoundingBoxRenderer")), (Sw = KG.prototype).enableDepthRenderer ?? (Sw.enableDepthRenderer = (0, gs.j)("Scene", "enableDepthRenderer")), (tw = KG.prototype).disableDepthRenderer ?? (tw.disableDepthRenderer = (0, gs.j)("Scene", "disableDepthRenderer")), (Rw = KG.prototype).enableFluidRenderer ?? (Rw.enableFluidRenderer = (0, gs.j)("Scene", "enableFluidRenderer")), (Ww = KG.prototype).disableFluidRenderer ?? (Ww.disableFluidRenderer = (0, gs.j)("Scene", "disableFluidRenderer")), (Vw = KG.prototype).enableGeometryBufferRenderer ?? (Vw.enableGeometryBufferRenderer = (0, gs.j)("Scene", "enableGeometryBufferRenderer")), (Lw = KG.prototype).disableGeometryBufferRenderer ?? (Lw.disableGeometryBufferRenderer = (0, gs.j)("Scene", "disableGeometryBufferRenderer")), (pw = KG.prototype).enableIblCdfGenerator ?? (pw.enableIblCdfGenerator = (0, gs.j)("Scene", "enableIblCdfGenerator")), (vw = KG.prototype).disableIblCdfGenerator ?? (vw.disableIblCdfGenerator = (0, gs.j)("Scene", "disableIblCdfGenerator")), (Yw = KG.prototype).getOutlineRenderer ?? (Yw.getOutlineRenderer = (0, gs.j)("Scene", "getOutlineRenderer")), (aw = KG.prototype).enablePrePassRenderer ?? (aw.enablePrePassRenderer = (0, gs.j)("Scene", "enablePrePassRenderer")), (fw = KG.prototype).disablePrePassRenderer ?? (fw.disablePrePassRenderer = (0, gs.j)("Scene", "disablePrePassRenderer")), (Nw = KG.prototype).enableSubSurfaceForPrePass ?? (Nw.enableSubSurfaceForPrePass = (0, gs.j)("Scene", "enableSubSurfaceForPrePass")), (Xw = KG.prototype).disableSubSurfaceForPrePass ?? (Xw.disableSubSurfaceForPrePass = (0, gs.j)("Scene", "disableSubSurfaceForPrePass")), (Aw = KG.prototype).pickSprite ?? (Aw.pickSprite = (0, gs.j)("Scene", "pickSprite")), (dw = KG.prototype).pickSpriteWithRay ?? (dw.pickSpriteWithRay = (0, gs.j)("Scene", "pickSpriteWithRay")), (iw = KG.prototype).multiPickSprite ?? (iw.multiPickSprite = (0, gs.j)("Scene", "multiPickSprite")), (sG = KG.prototype).multiPickSpriteWithRay ?? (sG.multiPickSpriteWithRay = (0, gs.j)("Scene", "multiPickSpriteWithRay")), (wG = KG.prototype).setPointerOverSprite ?? (wG.setPointerOverSprite = (0, gs.j)("Scene", "setPointerOverSprite")), (GG = KG.prototype).getPointerOverSprite ?? (GG.getPointerOverSprite = (0, gs.j)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(KG.prototype, "mainSoundTrack") || Object.defineProperty(KG.prototype, "mainSoundTrack", (0, gs.f)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(KG.prototype, "soundTracks") || Object.defineProperty(KG.prototype, "soundTracks", (0, gs.f)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(KG.prototype, "audioEnabled") || Object.defineProperty(KG.prototype, "audioEnabled", (0, gs.f)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(KG.prototype, "headphone") || Object.defineProperty(KG.prototype, "headphone", (0, gs.f)("Scene", "headphone")), Object.getOwnPropertyDescriptor(KG.prototype, "audioListenerPositionProvider") || Object.defineProperty(KG.prototype, "audioListenerPositionProvider", (0, gs.f)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(KG.prototype, "audioListenerRotationProvider") || Object.defineProperty(KG.prototype, "audioListenerRotationProvider", (0, gs.f)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(KG.prototype, "audioPositioningRefreshRate") || Object.defineProperty(KG.prototype, "audioPositioningRefreshRate", (0, gs.f)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(KG.prototype, "selectionOctree") || Object.defineProperty(KG.prototype, "selectionOctree", (0, gs.f)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(KG.prototype, "debugLayer") || Object.defineProperty(KG.prototype, "debugLayer", (0, gs.f)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(KG.prototype, "gamepadManager") || Object.defineProperty(KG.prototype, "gamepadManager", (0, gs.f)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(KG.prototype, "simplificationQueue") || Object.defineProperty(KG.prototype, "simplificationQueue", (0, gs.f)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(KG.prototype, "onBeforePhysicsObservable") || Object.defineProperty(KG.prototype, "onBeforePhysicsObservable", (0, gs.f)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(KG.prototype, "onAfterPhysicsObservable") || Object.defineProperty(KG.prototype, "onAfterPhysicsObservable", (0, gs.f)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(KG.prototype, "reflectionProbes") || Object.defineProperty(KG.prototype, "reflectionProbes", (0, gs.f)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(KG.prototype, "forceShowBoundingBoxes") || Object.defineProperty(KG.prototype, "forceShowBoundingBoxes", (0, gs.f)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(KG.prototype, "depthPeelingRenderer") || Object.defineProperty(KG.prototype, "depthPeelingRenderer", (0, gs.f)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(KG.prototype, "useOrderIndependentTransparency") || Object.defineProperty(KG.prototype, "useOrderIndependentTransparency", (0, gs.f)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(KG.prototype, "fluidRenderer") || Object.defineProperty(KG.prototype, "fluidRenderer", (0, gs.f)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(KG.prototype, "geometryBufferRenderer") || Object.defineProperty(KG.prototype, "geometryBufferRenderer", (0, gs.f)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(KG.prototype, "iblCdfGenerator") || Object.defineProperty(KG.prototype, "iblCdfGenerator", (0, gs.f)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(KG.prototype, "prePassRenderer") || Object.defineProperty(KG.prototype, "prePassRenderer", (0, gs.f)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(KG.prototype, "subSurfaceConfiguration") || Object.defineProperty(KG.prototype, "subSurfaceConfiguration", (0, gs.f)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(KG.prototype, "spriteManagers") || Object.defineProperty(KG.prototype, "spriteManagers", (0, gs.f)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(KG.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(KG.prototype, "onBeforeSpritesRenderingObservable", (0, gs.f)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(KG.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(KG.prototype, "onAfterSpritesRenderingObservable", (0, gs.f)("Scene", "onAfterSpritesRenderingObservable"))
  },
  44680: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      h: () => ns
    });
    class us {}
    us.NAME_EFFECTLAYER = "EffectLayer", us.NAME_LAYER = "Layer", us.NAME_LENSFLARESYSTEM = "LensFlareSystem", us.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", us.NAME_PARTICLESYSTEM = "ParticleSystem", us.NAME_GAMEPAD = "Gamepad", us.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", us.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", us.NAME_PREPASSRENDERER = "PrePassRenderer", us.NAME_DEPTHRENDERER = "DepthRenderer", us.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", us.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", us.NAME_SPRITE = "Sprite", us.NAME_SUBSURFACE = "SubSurface", us.NAME_OUTLINERENDERER = "Outline", us.NAME_PROCEDURALTEXTURE = "ProceduralTexture", us.NAME_SHADOWGENERATOR = "ShadowGenerator", us.NAME_OCTREE = "bbs", us.NAME_PHYSICSENGINE = "PhysicsEngine", us.NAME_AUDIO = "Audio", us.NAME_FLUIDRENDERER = "FluidRenderer", us.NAME_IBLCDFGENERATOR = "iblCDFGenerator", us.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", us.STEP_ISREADYFORMESH_EFFECTLAYER = 0, us.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, us.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, us.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, us.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, us.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, us.STEP_BEFORECAMERADRAW_PREPASS = 0, us.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, us.STEP_BEFORECAMERADRAW_LAYER = 2, us.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, us.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, us.STEP_BEFORERENDERINGMESH_PREPASS = 0, us.STEP_BEFORERENDERINGMESH_OUTLINE = 1, us.STEP_AFTERRENDERINGMESH_PREPASS = 0, us.STEP_AFTERRENDERINGMESH_OUTLINE = 1, us.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, us.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, us.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, us.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, us.STEP_BEFORECLEAR_PREPASS = 1, us.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, us.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, us.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, us.STEP_AFTERCAMERADRAW_PREPASS = 0, us.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, us.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, us.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, us.STEP_AFTERCAMERADRAW_LAYER = 4, us.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, us.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, us.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, us.STEP_AFTERRENDER_AUDIO = 0, us.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, us.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, us.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, us.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, us.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, us.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, us.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, us.STEP_POINTERMOVE_SPRITE = 0, us.STEP_POINTERDOWN_SPRITE = 0, us.STEP_POINTERUP_SPRITE = 0;
    class ns extends Array {
      constructor(ss) {
        super(...ss)
      }
      static Create() {
        return Object.create(ns.prototype)
      }
      registerStep(ss, ws, Gs) {
        let us, ns = 0;
        for (; ns < this.length; ns++) {
          if (us = this[ns].index, ss < us) break
        }
        this.splice(ns, 0, {
          index: ss,
          component: ws,
          action: Gs.bind(ws)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  44511: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      e: () => Ks,
      f: () => us,
      g: () => ns,
      j: () => cs
    });

    function us(ss, ws, Gs, us, ns, cs) {
      function Es(ss) {
        if (void 0 !== ss && "function" !== typeof ss) throw new TypeError("Function expected");
        return ss
      }
      for (var Ks, bs = us.kind, os = "getter" === bs ? "get" : "setter" === bs ? "set" : "value", Zs = !ws && ss ? us.static ? ss : ss.prototype : null, Us = ws || (Zs ? Object.getOwnPropertyDescriptor(Zs, us.name) : {}), Ps = !1, xs = Gs.length - 1; xs >= 0; xs--) {
        var qs = {};
        for (var ks in us) qs[ks] = "access" === ks ? {} : us[ks];
        for (var ks in us.access) qs.access[ks] = us.access[ks];
        qs.addInitializer = function(ss) {
          if (Ps) throw new TypeError("Cannot add initializers after decoration has completed");
          cs.push(Es(ss || null))
        };
        var Qs = (0, Gs[xs])("accessor" === bs ? {
          get: Us.get,
          set: Us.set
        } : Us[os], qs);
        if ("accessor" === bs) {
          if (void 0 === Qs) continue;
          if (null === Qs || "object" !== typeof Qs) throw new TypeError("Object expected");
          (Ks = Es(Qs.get)) && (Us.get = Ks), (Ks = Es(Qs.set)) && (Us.set = Ks), (Ks = Es(Qs.init)) && ns.unshift(Ks)
        } else(Ks = Es(Qs)) && ("field" === bs ? ns.unshift(Ks) : Us[os] = Ks)
      }
      Zs && Object.defineProperty(Zs, us.name, Us), Ps = !0
    }

    function ns(ss, ws, Gs) {
      for (var us = arguments.length > 2, ns = 0; ns < ws.length; ns++) Gs = us ? ws[ns].call(ss, Gs) : ws[ns].call(ss);
      return us ? Gs : void 0
    }

    function cs(ss, ws, Gs) {
      return "symbol" === typeof ws && (ws = ws.description ? "[".concat(ws.description, "]") : ""), Object.defineProperty(ss, "name", {
        configurable: !0,
        value: Gs ? "".concat(Gs, " ", ws) : ws
      })
    }
    Object.create;
    Object.create;

    function Es(ss, ws, Gs, us) {
      if ("a" === Gs && !us) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof ws ? ss !== ws || !us : !ws.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Gs ? us : "a" === Gs ? us.call(ss) : us ? us.value : ws.get(ss)
    }

    function Ks(ss, ws, Gs, us, ns) {
      if ("m" === us) throw new TypeError("Private method is not writable");
      if ("a" === us && !ns) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof ws ? ss !== ws || !ns : !ws.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === us ? ns.call(ss, Gs) : ns ? ns.value = Gs : ws.set(ss, Gs), Gs
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);