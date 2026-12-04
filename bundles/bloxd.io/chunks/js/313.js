export const id = 313;
export const ids = [313];
export const modules = {
  43680: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      e: () => Os,
      f: () => Fs,
      g: () => vs
    });
    var Ps = qs(43445),
      as = qs(41789),
      Ys = qs(43604),
      bs = qs(43502);
    class gs {
      get WK() {
        return this._isDisposed
      }
      constructor(ss, Ms, qs) {
        let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          vs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Fs = arguments.length > 7 ? arguments[7] : void 0,
          zs = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, bs.e)(), ss && ss.kN ? this._engine = ss.kN().hB() : this._engine = ss, this._updatable = qs, this._instanced = gs, this._divisor = Fs || 1, this._label = zs, Ms instanceof Ps.e ? (this._data = null, this._buffer = Ms) : (this._data = Ms, this._buffer = null), this.byteStride = vs ? as : as * Float32Array.BYTES_PER_ELEMENT, Ys || this.create()
      }
      createVertexBuffer(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          bs = arguments.length > 6 ? arguments[6] : void 0;
        const gs = Ys ? Ms : Ms * Float32Array.BYTES_PER_ELEMENT,
          Fs = Ps ? Ys ? Ps : Ps * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new vs(this._engine, this, ss, this._updatable, !0, Fs, void 0 === as ? this._instanced : as, gs, qs, void 0, void 0, !0, this._divisor || bs)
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
          as.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(ss) {
        this.create(ss)
      }
      updateDirectly(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ss, Ps ? Ms : Ms * Float32Array.BYTES_PER_ELEMENT, qs ? qs * this.byteStride : void 0), this._data = 0 === Ms && void 0 === qs ? ss : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class vs {
      get WK() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(ss) {
        const Ms = 0 != ss;
        this._instanceDivisor = ss, Ms !== this._instanced && (this._instanced = Ms, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const ss = this.getData();
        return ss ? Array.isArray(ss) ? ss.length / (this.byteStride / 4) - this.byteOffset / 4 : (ss.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(ss, Ms, qs, Ps, as, bs, Xs, ds, os, Bs) {
        let Os, is = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Ds = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          ts = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          Gs = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = ss, "object" === typeof Ps && null !== Ps ? (Os = Ps.updatable ?? !1, as = Ps.postponeInternalCreation, bs = Ps.stride, Xs = Ps.instanced, ds = Ps.offset, os = Ps.size, Bs = Ps.type, is = Ps.normalized ?? !1, Ds = Ps.useBytes ?? !1, ts = Ps.divisor ?? 1, Gs = Ps.takeBufferOwnership ?? !1, this._label = Ps.label) : Os = !!Ps, Ms instanceof gs ? (this._buffer = Ms, this._ownsBuffer = Gs) : (this._buffer = new gs(ss, Ms, Os, bs, as, Xs, Ds, ts, this._label), this._ownsBuffer = !0), this.uniqueId = vs._Counter++, this._kind = qs, void 0 === Bs) {
          const ss = this.getData();
          this.type = ss ? zs(ss) : vs.FLOAT
        } else this.type = Bs;
        const Zs = (0, Ys.q)(this.type);
        Ds ? (this._size = os || (bs ? bs / Zs : Fs(qs)), this.byteStride = bs || this._buffer.byteStride || this._size * Zs, this.byteOffset = ds || 0) : (this._size = os || bs || Fs(qs), this.byteStride = bs ? bs * Zs : this._buffer.byteStride || this._size * Zs, this.byteOffset = (ds || 0) * Zs), this.normalized = is, this._instanced = void 0 !== Xs && Xs, this._instanceDivisor = Xs ? ts : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(ss) {
        switch (ss) {
          case vs.BYTE:
            return 0;
          case vs.UNSIGNED_BYTE:
            return 1;
          case vs.SHORT:
            return 2;
          case vs.UNSIGNED_SHORT:
            return 3;
          case vs.INT:
            return 4;
          case vs.UNSIGNED_INT:
            return 5;
          case vs.FLOAT:
            return 6;
          case vs.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${ss}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (vs._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(ss, Ms) {
        const qs = this.getData();
        return qs ? (0, Ys.m)(qs, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ss, Ms) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, Ys.q)(this.type)
      }
      lYs() {
        return this.byteOffset / (0, Ys.q)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Ys.q)(this.type) : this._size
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
      updateDirectly(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(ss, Ms, void 0, qs), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(ss, Ms) {
        (0, Ys.g)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ss, this.normalized, ((ss, qs) => {
          for (let Ps = 0; Ps < this._size; Ps++) Ms(ss[Ps], qs + Ps)
        }))
      }
      _alignBuffer() {}
    }

    function Fs(ss) {
      switch (ss) {
        case vs.UVKind:
        case vs.UV2Kind:
        case vs.UV3Kind:
        case vs.UV4Kind:
        case vs.UV5Kind:
        case vs.UV6Kind:
          return 2;
        case vs.NormalKind:
        case vs.PositionKind:
          return 3;
        case vs.ColorKind:
        case vs.ColorInstanceKind:
        case vs.MatricesIndicesKind:
        case vs.MatricesIndicesExtraKind:
        case vs.MatricesWeightsKind:
        case vs.MatricesWeightsExtraKind:
        case vs.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + ss + "'")
      }
    }

    function zs(ss) {
      return ss instanceof Int8Array ? vs.BYTE : ss instanceof Uint8Array ? vs.UNSIGNED_BYTE : ss instanceof Int16Array ? vs.SHORT : ss instanceof Uint16Array ? vs.UNSIGNED_SHORT : ss instanceof Int32Array ? vs.INT : ss instanceof Uint32Array ? vs.UNSIGNED_INT : vs.FLOAT
    }

    function Xs(ss) {
      return (0, Ys.q)(ss)
    }

    function ds(ss, Ms, qs, Ps, as, bs, gs, vs) {
      (0, Ys.g)(ss, Ms, qs, Ps, as, bs, gs, ((ss, Ms) => {
        for (let qs = 0; qs < Ps; qs++) vs(ss[qs], Ms + qs)
      }))
    }

    function os(ss, Ms, qs, Ps, as, bs, gs, vs) {
      return (0, Ys.m)(ss, Ms, qs, Ps, as, bs, gs, vs)
    }
    vs._Counter = 0, vs.BYTE = 5120, vs.UNSIGNED_BYTE = 5121, vs.SHORT = 5122, vs.UNSIGNED_SHORT = 5123, vs.INT = 5124, vs.UNSIGNED_INT = 5125, vs.FLOAT = 5126, vs.HALF_FLOAT = 5131, vs.PositionKind = "position", vs.NormalKind = "normal", vs.TangentKind = "tangent", vs.UVKind = "uv", vs.UV2Kind = "uv2", vs.UV3Kind = "uv3", vs.UV4Kind = "uv4", vs.UV5Kind = "uv5", vs.UV6Kind = "uv6", vs.ColorKind = "color", vs.ColorInstanceKind = "instanceColor", vs.MatricesIndicesKind = "matricesIndices", vs.MatricesWeightsKind = "matricesWeights", vs.MatricesIndicesExtraKind = "matricesIndicesExtra", vs.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let Bs = !1;

    function Os() {
      Bs || (Bs = !0, vs.DeduceStride = Fs, vs.GetDataType = zs, vs.GetTypeByteLength = Xs, vs.ForEach = ds, vs.GetFloatData = os)
    }
  },
  43445: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = Ps._Counter++
      }
    }
    Ps._Counter = 0
  },
  43677: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(40067),
      as = qs(43680);
    class Ys {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || Ms && !this.pickedMesh.isVerticesDataPresent(as.g.NormalKind)) return null;
        let qs, Ys = this.pickedMesh.Mgs();
        0 === Ys?.length && (Ys = null);
        const bs = Ps.i.uB[0],
          gs = Ps.i.uB[1],
          vs = Ps.i.uB[2];
        if (Ms) {
          const ss = this.pickedMesh.getVerticesData(as.g.NormalKind);
          let Ms = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId], bs) : bs.BPs(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
            Fs = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId + 1], gs) : gs.BPs(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
            zs = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId + 2], vs) : vs.BPs(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]);
          Ms = Ms.scale(this.bu), Fs = Fs.scale(this.bv), zs = zs.scale(1 - this.bu - this.bv), qs = new Ps.l(Ms.x + Fs.x + zs.x, Ms.y + Fs.y + zs.y, Ms.z + Fs.z + zs.z)
        } else {
          const ss = this.pickedMesh.getVerticesData(as.g.PositionKind),
            Ms = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId], bs) : bs.BPs(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
            Fs = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId + 1], gs) : gs.BPs(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
            zs = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId + 2], vs) : vs.BPs(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]),
            Xs = Ms.subtract(Fs),
            ds = zs.subtract(Fs);
          qs = Ps.l.Cross(Xs, ds)
        }
        const Fs = (ss, Ms) => {
          if (-1 !== this.thinInstanceIndex) {
            const qs = ss._thinInstanceDataStorage.matrixData,
              as = this.thinInstanceIndex << 4;
            if (qs && qs.length > as) {
              const ss = Ps.i.Matrix[0];
              Ps.c.FromArrayToRef(qs, as, ss), Ps.l.TransformNormalToRef(Ms, ss, Ms)
            }
          }
          let qs = ss.getWorldMatrix();
          ss.nonUniformScaling && (Ps.i.Matrix[0].uL(qs), qs = Ps.i.Matrix[0], qs.setTranslationFromFloats(0, 0, 0), qs.invert(), qs.transposeToRef(Ps.i.Matrix[1]), qs = Ps.i.Matrix[1]), Ps.l.TransformNormalToRef(Ms, qs, Ms)
        };
        if (ss && Fs(this.pickedMesh, qs), this.ray) {
          const Ms = Ps.i.uB[0].uL(qs);
          ss || Fs(this.pickedMesh, Ms), Ps.l.Dot(Ms, this.ray.direction) > 0 && qs.negateInPlace()
        }
        return qs.normalize(), qs
      }
      getTextureCoordinates() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : as.g.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ss)) return null;
        const Ms = this.pickedMesh.Mgs();
        if (!Ms) return null;
        const qs = this.pickedMesh.getVerticesData(ss);
        if (!qs) return null;
        let Ys = Ps.k.FromArray(qs, 2 * Ms[3 * this.faceId]),
          bs = Ps.k.FromArray(qs, 2 * Ms[3 * this.faceId + 1]),
          gs = Ps.k.FromArray(qs, 2 * Ms[3 * this.faceId + 2]);
        return Ys = Ys.scale(this.bu), bs = bs.scale(this.bv), gs = gs.scale(1 - this.bu - this.bv), new Ps.k(Ys.x + bs.x + gs.x, Ys.y + bs.y + gs.y)
      }
    }
  },
  43502: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(43364);
    let as = !1;

    function Ys() {
      as || (as = !0, Ps.ThinEngine.prototype.updateDynamicIndexBuffer = function(ss, Ms) {
        let qs;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ss), qs = ss.is32Bits ? Ms instanceof Uint32Array ? Ms : new Uint32Array(Ms) : Ms instanceof Uint16Array ? Ms : new Uint16Array(Ms), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, qs, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, Ps.ThinEngine.prototype.updateDynamicVertexBuffer = function(ss, Ms, qs, Ps) {
        this.bindArrayBuffer(ss), void 0 === qs && (qs = 0);
        const as = Ms.byteLength || Ms.length;
        void 0 === Ps || Ps >= as && 0 === qs ? Ms instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, qs, new Float32Array(Ms)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, qs, Ms) : Ms instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, qs, new Float32Array(Ms).subarray(0, Ps / 4)) : (Ms = ArrayBuffer.isView(Ms) ? new Uint8Array(Ms.buffer, Ms.byteOffset, Ps) : new Uint8Array(Ms, 0, Ps), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, qs, Ms)), this._resetVertexBufferBinding()
      })
    }
  },
  43461: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    class Ps {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Ms = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = Ms, !ss && (ss = Ms.createTexture(), !ss)) throw new Error("Unable to create webGL texture");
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
  43425: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => ts
    });
    var Ps = qs(40093),
      as = qs(43372),
      Ys = qs(40091),
      bs = qs(41789),
      gs = qs(40086),
      vs = qs(43434);
    class Fs {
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
    class zs {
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
        const Ms = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = Ms ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = Ms ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = Ms ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = Ms ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = Ms ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = Ms ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = Ms ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = Ms ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = Ms ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = Ms ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = Ms ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = Ms ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? ss.enable(ss.STENCIL_TEST) : ss.disable(ss.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (ss.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (ss.stencilFuncSeparate(ss.FRONT, this.func, this.funcRef, this.funcMask), ss.stencilFuncSeparate(ss.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (ss.stencilOpSeparate(ss.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), ss.stencilOpSeparate(ss.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class Xs {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = Xs.ALWAYS, this.opStencilFail = Xs.KEEP, this.opDepthFail = Xs.KEEP, this.opStencilDepthPass = Xs.REPLACE, this.backFunc = Xs.ALWAYS, this.backOpStencilFail = Xs.KEEP, this.backOpDepthFail = Xs.KEEP, this.backOpStencilDepthPass = Xs.REPLACE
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
    Xs.ALWAYS = 519, Xs.KEEP = 7680, Xs.REPLACE = 7681;
    var ds = qs(43436),
      os = qs(43408),
      Bs = qs(43358),
      Os = qs(43395),
      is = qs(43404);

    function Ds(ss, Ms) {
      if (Ms) {
        const {
          requestAnimationFrame: qs
        } = Ms;
        if ("function" === typeof qs) return qs(ss)
      }
      if ((0, Os.j)()) {
        const {
          requestAnimationFrame: qs
        } = Ms || window;
        if ("function" === typeof qs) return qs(ss)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(ss);
      return setTimeout(ss, 16)
    }
    class ts {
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
      get wbs() {
        return this._useReverseDepthBuffer
      }
      set wbs(ss) {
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
        if (ss) return this.isNDCHalfZRange ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, this.wbs ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SRGB_CONVERSIONS);
        {
          let ss = "";
          return this.isNDCHalfZRange && (ss += "#define IS_NDC_HALF_ZRANGE"), this.wbs && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
        }
      }
      _rebuildInternalTextures() {
        const ss = this._internalTexturesCache.slice();
        for (const Ms of ss) Ms._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const ss = this._renderTargetWrapperCache.slice();
        for (const Ms of ss) Ms.textures?.some((ss => 15 === ss.source)) || Ms._rebuild()
      }
      _rebuildEffects() {
        for (const ss in this._compiledEffects) {
          const Ms = this._compiledEffects[ss];
          Ms._pipelineContext = null, Ms._prepareEffect()
        }
        as.e.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        bs.e.Warn(this.name + " context successfully restored."), this.eB.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(ss) {
        setTimeout((() => {
          this._clearEmptyResources();
          const Ms = this._depthCullingState.depthTest,
            qs = this._depthCullingState.depthFunc,
            Ps = this._depthCullingState.depthMask,
            as = this._stencilState.stencilTest;
          ss(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = Ms, this._depthCullingState.depthFunc = qs, this._depthCullingState.depthMask = Ps, this._stencilState.stencilTest = as, this._flagContextRestored()
        }), 0)
      }
      get WK() {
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
            Ms = [ss, ss, ss, ss, ss, ss];
          this._emptyCubeTexture = this.createRawCubeTexture(Ms, 1, 5, 0, !1, !1, 1)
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
        const Ms = this._activeRenderLoops.indexOf(ss);
        Ms >= 0 && (this._activeRenderLoops.splice(Ms, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: ss
            } = this.customAnimationFrameRequester;
            ss && ss(this.customAnimationFrameRequester.VB), delete this.customAnimationFrameRequester.VB
          }
        } else if (0 !== this._frameHandler) {
          const ss = this._frameHandler;
          if (this._frameHandler = 0, (0, Os.j)()) {
            const {
              cancelAnimationFrame: Ms
            } = this.getHostWindow() || window;
            if ("function" === typeof Ms) return Ms(ss)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(ss);
          return clearTimeout(ss)
        }
      }
      yE() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      dX() {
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
        const Ms = ss - this._lastFrameTime;
        return this._lastFrameTime = ss, this._renderAccumulator += Ms, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(ss) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(ss)) {
          let ss = !0;
          (this.WK || !this.renderEvenInBackground && this._windowIsBackground) && (ss = !1), ss && (this.yE(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.dX())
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
      _queueNewFrame(ss, Ms) {
        return Ds(ss, Ms)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.VB = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.VB) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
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
        this._depthCullingState.zOffset = this.wbs ? -ss : ss
      }
      getZOffset() {
        const ss = this._depthCullingState.zOffset;
        return this.wbs ? -ss : ss
      }
      setZOffsetUnits(ss) {
        this._depthCullingState.zOffsetUnits = this.wbs ? -ss : ss
      }
      getZOffsetUnits() {
        const ss = this._depthCullingState.zOffsetUnits;
        return this.wbs ? -ss : ss
      }
      getHostWindow() {
        return (0, Os.j)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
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
        const Ms = this._renderTargetWrapperCache.indexOf(ss); - 1 !== Ms && this._renderTargetWrapperCache.splice(Ms, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(ss, Ms, qs) {
        const Ps = Ms || this.getRenderWidth(),
          as = qs || this.getRenderHeight(),
          Ys = ss.x || 0,
          bs = ss.y || 0;
        this._cachedViewport = ss, this._viewport(Ys * Ps, bs * as, Ps * ss.width, as * ss.height)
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
      _createTextureBase(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          vs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Fs = arguments.length > 7 ? arguments[7] : void 0,
          zs = arguments.length > 8 ? arguments[8] : void 0,
          Xs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          ds = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          os = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          Os = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          is = arguments.length > 13 ? arguments[13] : void 0,
          Ds = arguments.length > 14 ? arguments[14] : void 0,
          Gs = arguments.length > 15 ? arguments[15] : void 0;
        const Zs = "data:" === (ss = ss || "").substring(0, 5),
          Us = "blob:" === ss.substring(0, 5),
          Qs = Zs && -1 !== ss.indexOf(";base64,"),
          Ws = ds || new Bs.e(this, 1);
        Ws !== ds && (Ws.label = ss.substring(0, 60));
        const Es = ss;
        !this._transformTextureUrl || Qs || ds || Xs || (ss = this._transformTextureUrl(ss)), Es !== ss && (Ws._originalUrl = Es);
        const cs = ss.lastIndexOf(".");
        let Ss = Os || (cs > -1 ? ss.substring(cs).toLowerCase() : "");
        Ss.indexOf("?") > -1 && (Ss = Ss.split("?")[0]);
        const ps = ts.GetCompatibleTextureLoader(Ss, is);
        Ps && Ps.addPendingData(Ws), Ws.url = ss, Ws.generateMipMaps = !Ms, Ws.samplingMode = as, Ws.invertY = qs, Ws._useSRGBBuffer = this._getUseSRGBBuffer(!!Gs, Ms), this._doNotHandleContextLost || (Ws._buffer = Xs);
        let Hs = null;
        gs && !ds && (Hs = Ws.onLoadedObservable.add(gs)), ds || this._internalTexturesCache.push(Ws);
        const Ks = (qs, ds) => {
          Ps && Ps.removePendingData(Ws), ss === Es ? (Hs && Ws.onLoadedObservable.remove(Hs), Ys.d.UseFallbackTexture && ss !== Ys.d.FallbackTexture && this._createTextureBase(Ys.d.FallbackTexture, Ms, Ws.invertY, Ps, as, null, vs, Fs, zs, Xs, Ws), qs = (qs || "Unknown error") + (Ys.d.UseFallbackTexture ? " - Fallback texture was used" : ""), Ws.onErrorObservable.notifyObservers({
            message: qs,
            exception: ds
          }), vs && vs(qs, ds)) : (bs.e.Warn(`Failed to load ${ss}, falling back to ${Es}`), this._createTextureBase(Es, Ms, Ws.invertY, Ps, as, gs, vs, Fs, zs, Xs, Ws, os, Os, is, Ds, Gs))
        };
        if (ps) {
          const Ms = async ss => {
            (await ps).loadData(ss, Ws, ((ss, Ms, qs, Ys, bs, gs) => {
              gs ? Ks("TextureLoader failed to load data") : Fs(Ws, Ss, Ps, {
                width: ss,
                height: Ms
              }, Ws.invertY, !qs, Ys, (() => (bs(), !1)), as)
            }), Ds)
          };
          if (Xs) {
            const ss = async ss => {
              try {
                await Ms(ss)
              } catch (qs) {
                Ks("Failed to parse texture data", qs)
              }
            };
            Xs instanceof ArrayBuffer ? ss(new Uint8Array(Xs)) : ArrayBuffer.isView(Xs) ? ss(Xs) : vs && vs("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(ss, (async ss => {
            try {
              await Ms(new Uint8Array(ss))
            } catch (qs) {
              Ks("Failed to parse texture data", qs)
            }
          }), void 0, Ps ? Ps.offlineProvider : void 0, !0, ((ss, Ms) => {
            Ks("Unable to load " + (ss && ss.responseURL, Ms))
          }))
        } else {
          const qs = ss => {
            Us && !this._doNotHandleContextLost && (Ws._buffer = ss), Fs(Ws, Ss, Ps, ss, Ws.invertY, Ms, !1, zs, as)
          };
          !Zs || Qs ? Xs && ("string" === typeof Xs.decoding || Xs.close) ? qs(Xs) : ts._FileToolsLoadImage(ss || "", qs, Ks, Ps ? Ps.offlineProvider : null, is, Ws.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof Xs || Xs instanceof ArrayBuffer || ArrayBuffer.isView(Xs) || Xs instanceof Blob ? ts._FileToolsLoadImage(Xs, qs, Ks, Ps ? Ps.offlineProvider : null, is, Ws.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : Xs && qs(Xs)
        }
        return Ws
      }
      _rebuildBuffers() {
        for (const ss of this._uniformBuffers) ss._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Os.d)() ? document : null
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
      constructor(ss, Ms, qs) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new Fs, this._stencilStateComposer = new zs, this._stencilState = new Xs, this._alphaState = new ds.d(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new Ps.d, this.onCanvasFocusObservable = new Ps.d, this.onNewSceneAddedObservable = new Ps.d, this.onResizeObservable = new Ps.d, this.onCanvasPointerOutObservable = new Ps.d, this.onEffectErrorObservable = new Ps.d, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new Ps.d, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = ss => this._renderLoop(ss), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new Ps.d, this.onAfterShaderCompilationObservable = new Ps.d, this.onBeginFrameObservable = new Ps.d, this.onEndFrameObservable = new Ps.d, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new Ps.d, this.eB = new Ps.d, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.lN = new Ps.d, this.onReleaseEffectsObservable = new Ps.d, Ys.d.Instances.push(this), this.startTime = vs.b.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, gs.d.SetMatrixPrecision(!!Ms.useLargeWorldRendering || !!Ms.useHighPrecisionMatrix), (0, Os.h)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), Ms.antialias = ss ?? Ms.antialias, Ms.deterministicLockstep = Ms.deterministicLockstep ?? !1, Ms.lockstepMaxSteps = Ms.lockstepMaxSteps ?? 4, Ms.timeStep = Ms.timeStep ?? 1 / 60, Ms.stencil = Ms.stencil ?? !0, this._audioContext = Ms.audioEngineOptions?.audioContext ?? null, this._audioDestination = Ms.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = Ms.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!Ms.doNotHandleContextLost, this._isStencilEnable = !!Ms.stencil, this.useExactSrgbConversions = Ms.useExactSrgbConversions ?? !1, this.canvasTabIndex = Ms.canvasTabIndex ?? this.canvasTabIndex;
        const as = (0, Os.j)() && window.devicePixelRatio || 1,
          bs = Ms.limitDeviceRatio || as;
        qs = qs || Ms.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = qs, this._hardwareScalingLevel = qs ? 1 / Math.min(bs, as) : 1, this._lastDevicePixelRatio = as, this._creationOptions = Ms
      }
      resize() {
        let ss, Ms, qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const ss = (0, Os.j)() && window.devicePixelRatio || 1,
            Ms = this._lastDevicePixelRatio / ss;
          this._lastDevicePixelRatio = ss, this._hardwareScalingLevel *= Ms
        }
        if ((0, Os.j)() && (0, Os.d)())
          if (this._renderingCanvas) {
            const qs = this._renderingCanvas.getBoundingClientRect?.();
            ss = this._renderingCanvas.clientWidth || qs?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, Ms = this._renderingCanvas.clientHeight || qs?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else ss = window.innerWidth, Ms = window.innerHeight;
        else ss = this._renderingCanvas ? this._renderingCanvas.width : 100, Ms = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(ss / this._hardwareScalingLevel, Ms / this._hardwareScalingLevel, qs)
      }
      setSize(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (ss |= 0, Ms |= 0, !qs && this._renderingCanvas.width === ss && this._renderingCanvas.height === Ms) return !1;
        if (this._renderingCanvas.width = ss, this._renderingCanvas.height = Ms, this.scenes) {
          for (let ss = 0; ss < this.scenes.length; ss++) {
            const Ms = this.scenes[ss];
            for (let ss = 0; ss < Ms.cameras.length; ss++) {
              Ms.cameras[ss]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs) {
        throw (0, os.m)("engine.rawTexture")
      }
      createRawCubeTexture(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        throw (0, os.m)("engine.rawTexture")
      }
      createRawTexture3D(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
        throw (0, os.m)("engine.rawTexture")
      }
      createRawTexture2DArray(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs) {
        throw (0, os.m)("engine.rawTexture")
      }
      _sharedInit(ss) {
        this._renderingCanvas = ss
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const ss = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== ss.indexOf("Mobile") || -1 !== ss.indexOf("Mac") && (0, Os.d)() && "ontouchend" in document
        }, this._checkForMobile(), (0, Os.j)() && window.addEventListener("resize", this._checkForMobile))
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
      _createImageBitmapFromSource(ss, Ms) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(ss, Ms) {
        return createImageBitmap(ss, Ms)
      }
      resizeImageBitmap(ss, Ms, qs) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(ss) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(ss, Ms) {
        if ("undefined" === typeof document) return new OffscreenCanvas(ss, Ms);
        const qs = document.createElement("canvas");
        return qs.width = ss, qs.height = Ms, qs
      }
      createCanvas(ss, Ms) {
        return ts._CreateCanvas(ss, Ms)
      }
      static _FileToolsLoadImage(ss, Ms, qs, Ps, as, Ys, bs) {
        if (!is.c.loadImage) throw (0, os.m)("FileTools");
        return is.c.loadImage(ss, Ms, qs, Ps, as, Ys, bs)
      }
      _loadFile(ss, Ms, qs, Ps, as, Ys) {
        const bs = (0, is.i)(ss, Ms, qs, Ps, as, Ys);
        return this._activeRequests.push(bs), bs.onCompleteObservable.add((() => {
          const ss = this._activeRequests.indexOf(bs); - 1 !== ss && this._activeRequests.splice(ss, 1)
        })), bs
      }
      static _FileToolsLoadFile(ss, Ms, qs, Ps, as, Ys) {
        if (is.c.loadFile) return is.c.loadFile(ss, Ms, qs, Ps, as, Ys);
        throw (0, os.m)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), as.e.ResetCache();
        for (const Ms of this._activeRequests) Ms.abort();
        this._boundRenderFunction = null, this.lN.notifyObservers(this), this.lN.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, Os.j)() && window.removeEventListener("resize", this._checkForMobile);
        const ss = Ys.d.Instances.indexOf(this);
        ss >= 0 && Ys.d.Instances.splice(ss, 1), Ys.d.Instances.length || (Ys.d.OnEnginesDisposedObservable.notifyObservers(this), Ys.d.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(ss) {
        throw (0, os.m)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(ss, Ms) {
        for (let qs = 0; qs < Ys.d.Instances.length; qs++) {
          const Ps = Ys.d.Instances[qs];
          for (let qs = 0; qs < Ps.scenes.length; qs++) Ps.scenes[qs].markAllMaterialsAsDirty(ss, Ms)
        }
      }
      static GetCompatibleTextureLoader(ss, Ms) {
        return null
      }
    }
    ts._RenderPassIdCounter = 0, ts._RescalePostProcessFactory = null, ts.CollisionsEpsilon = .001, ts.QueueNewFrame = Ds
  },
  43379: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ps.ShadersRepository : Ps.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ps.ShadersStore : Ps.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ps.IncludesShadersStore : Ps.IncludesShadersStoreWGSL
      }
    }
    Ps.ShadersRepository = "src/Shaders/", Ps.ShadersStore = {}, Ps.IncludesShadersStore = {}, Ps.ShadersRepositoryWGSL = "src/ShadersWGSL/", Ps.ShadersStoreWGSL = {}, Ps.IncludesShadersStoreWGSL = {}
  },
  43402: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds,
      f: () => Gs,
      h: () => Bs,
      k: () => os,
      n: () => Os,
      q: () => ts,
      r: () => Xs,
      u: () => Fs,
      w: () => zs,
      z: () => vs,
      C: () => gs
    });
    class Ps {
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
      _fillEffectInformation(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        const vs = this.engine;
        if (vs.supportsUniformBuffers)
          for (const zs in Ms) ss.bindUniformBlock(zs, Ms[zs]);
        let Fs;
        for (this.engine.getUniforms(this, qs).forEach(((ss, Ms) => {
            Ps[qs[Ms]] = ss
          })), this._uniforms = Ps, Fs = 0; Fs < as.length; Fs++) {
          null == ss.getUniform(as[Fs]) && (as.splice(Fs, 1), Fs--)
        }
        as.forEach(((ss, Ms) => {
          Ys[ss] = Ms
        }));
        for (const zs of vs.getAttributes(this, bs)) gs.push(zs)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(ss, Ms) {
        const qs = this._valueCache[ss],
          Ps = Ms.updateFlag;
        if (void 0 !== qs && qs === Ps) return !1;
        const as = Ms.mbs();
        let Ys = this._matrixValueCache[ss];
        if (void 0 !== qs && null !== qs && void 0 !== Ys) {
          let Ms = !0;
          for (let ss = 15; ss >= 0; ss--)
            if (Ys[ss] !== as[ss]) {
              Ms = !1;
              break
            } if (Ms) return this._valueCache[ss] = Ps, !1
        }
        return void 0 === Ys && (Ys = this._matrixValueCache[ss] = new Float32Array(16)), Ys.set(as), this._valueCache[ss] = Ps, !0
      }
      _cacheFloat2(ss, Ms, qs) {
        let Ps = this._valueCache[ss];
        if (!Ps || 2 !== Ps.length) return Ps = [Ms, qs], this._valueCache[ss] = Ps, !0;
        let as = !1;
        return Ps[0] !== Ms && (Ps[0] = Ms, as = !0), Ps[1] !== qs && (Ps[1] = qs, as = !0), as
      }
      _cacheFloat3(ss, Ms, qs, Ps) {
        let as = this._valueCache[ss];
        if (!as || 3 !== as.length) return as = [Ms, qs, Ps], this._valueCache[ss] = as, !0;
        let Ys = !1;
        return as[0] !== Ms && (as[0] = Ms, Ys = !0), as[1] !== qs && (as[1] = qs, Ys = !0), as[2] !== Ps && (as[2] = Ps, Ys = !0), Ys
      }
      _cacheFloat4(ss, Ms, qs, Ps, as) {
        let Ys = this._valueCache[ss];
        if (!Ys || 4 !== Ys.length) return Ys = [Ms, qs, Ps, as], this._valueCache[ss] = Ys, !0;
        let bs = !1;
        return Ys[0] !== Ms && (Ys[0] = Ms, bs = !0), Ys[1] !== qs && (Ys[1] = qs, bs = !0), Ys[2] !== Ps && (Ys[2] = Ps, bs = !0), Ys[3] !== as && (Ys[3] = as, bs = !0), bs
      }
      setInt(ss, Ms) {
        const qs = this._valueCache[ss];
        void 0 !== qs && qs === Ms || this.engine.setInt(this._uniforms[ss], Ms) && (this._valueCache[ss] = Ms)
      }
      setInt2(ss, Ms, qs) {
        this._cacheFloat2(ss, Ms, qs) && (this.engine.setInt2(this._uniforms[ss], Ms, qs) || (this._valueCache[ss] = null))
      }
      setInt3(ss, Ms, qs, Ps) {
        this._cacheFloat3(ss, Ms, qs, Ps) && (this.engine.setInt3(this._uniforms[ss], Ms, qs, Ps) || (this._valueCache[ss] = null))
      }
      setInt4(ss, Ms, qs, Ps, as) {
        this._cacheFloat4(ss, Ms, qs, Ps, as) && (this.engine.setInt4(this._uniforms[ss], Ms, qs, Ps, as) || (this._valueCache[ss] = null))
      }
      setIntArray(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setIntArray(this._uniforms[ss], Ms)
      }
      setIntArray2(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setIntArray2(this._uniforms[ss], Ms)
      }
      setIntArray3(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setIntArray3(this._uniforms[ss], Ms)
      }
      setIntArray4(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setIntArray4(this._uniforms[ss], Ms)
      }
      setUInt(ss, Ms) {
        const qs = this._valueCache[ss];
        void 0 !== qs && qs === Ms || this.engine.setUInt(this._uniforms[ss], Ms) && (this._valueCache[ss] = Ms)
      }
      setUInt2(ss, Ms, qs) {
        this._cacheFloat2(ss, Ms, qs) && (this.engine.setUInt2(this._uniforms[ss], Ms, qs) || (this._valueCache[ss] = null))
      }
      setUInt3(ss, Ms, qs, Ps) {
        this._cacheFloat3(ss, Ms, qs, Ps) && (this.engine.setUInt3(this._uniforms[ss], Ms, qs, Ps) || (this._valueCache[ss] = null))
      }
      setUInt4(ss, Ms, qs, Ps, as) {
        this._cacheFloat4(ss, Ms, qs, Ps, as) && (this.engine.setUInt4(this._uniforms[ss], Ms, qs, Ps, as) || (this._valueCache[ss] = null))
      }
      setUIntArray(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setUIntArray(this._uniforms[ss], Ms)
      }
      setUIntArray2(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setUIntArray2(this._uniforms[ss], Ms)
      }
      setUIntArray3(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setUIntArray3(this._uniforms[ss], Ms)
      }
      setUIntArray4(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setUIntArray4(this._uniforms[ss], Ms)
      }
      setArray(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setArray(this._uniforms[ss], Ms)
      }
      setArray2(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setArray2(this._uniforms[ss], Ms)
      }
      setArray3(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setArray3(this._uniforms[ss], Ms)
      }
      setArray4(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setArray4(this._uniforms[ss], Ms)
      }
      setMatrices(ss, Ms) {
        Ms && (this._valueCache[ss] = null, this.engine.setMatrices(this._uniforms[ss], Ms))
      }
      setMatrix(ss, Ms) {
        this._cacheMatrix(ss, Ms) && (this.engine.setMatrices(this._uniforms[ss], Ms.mbs()) || (this._valueCache[ss] = null))
      }
      setMatrix3x3(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setMatrix3x3(this._uniforms[ss], Ms)
      }
      setMatrix2x2(ss, Ms) {
        this._valueCache[ss] = null, this.engine.setMatrix2x2(this._uniforms[ss], Ms)
      }
      setFloat(ss, Ms) {
        const qs = this._valueCache[ss];
        void 0 !== qs && qs === Ms || this.engine.setFloat(this._uniforms[ss], Ms) && (this._valueCache[ss] = Ms)
      }
      setVector2(ss, Ms) {
        this._cacheFloat2(ss, Ms.x, Ms.y) && (this.engine.setFloat2(this._uniforms[ss], Ms.x, Ms.y) || (this._valueCache[ss] = null))
      }
      setFloat2(ss, Ms, qs) {
        this._cacheFloat2(ss, Ms, qs) && (this.engine.setFloat2(this._uniforms[ss], Ms, qs) || (this._valueCache[ss] = null))
      }
      setVector3(ss, Ms) {
        this._cacheFloat3(ss, Ms.x, Ms.y, Ms.z) && (this.engine.setFloat3(this._uniforms[ss], Ms.x, Ms.y, Ms.z) || (this._valueCache[ss] = null))
      }
      setFloat3(ss, Ms, qs, Ps) {
        this._cacheFloat3(ss, Ms, qs, Ps) && (this.engine.setFloat3(this._uniforms[ss], Ms, qs, Ps) || (this._valueCache[ss] = null))
      }
      setVector4(ss, Ms) {
        this._cacheFloat4(ss, Ms.x, Ms.y, Ms.z, Ms.w) && (this.engine.setFloat4(this._uniforms[ss], Ms.x, Ms.y, Ms.z, Ms.w) || (this._valueCache[ss] = null))
      }
      setQuaternion(ss, Ms) {
        this._cacheFloat4(ss, Ms.x, Ms.y, Ms.z, Ms.w) && (this.engine.setFloat4(this._uniforms[ss], Ms.x, Ms.y, Ms.z, Ms.w) || (this._valueCache[ss] = null))
      }
      setFloat4(ss, Ms, qs, Ps, as) {
        this._cacheFloat4(ss, Ms, qs, Ps, as) && (this.engine.setFloat4(this._uniforms[ss], Ms, qs, Ps, as) || (this._valueCache[ss] = null))
      }
      setColor3(ss, Ms) {
        this._cacheFloat3(ss, Ms.r, Ms.g, Ms.b) && (this.engine.setFloat3(this._uniforms[ss], Ms.r, Ms.g, Ms.b) || (this._valueCache[ss] = null))
      }
      setColor4(ss, Ms, qs) {
        this._cacheFloat4(ss, Ms.r, Ms.g, Ms.b, qs) && (this.engine.setFloat4(this._uniforms[ss], Ms.r, Ms.g, Ms.b, qs) || (this._valueCache[ss] = null))
      }
      setDirectColor4(ss, Ms) {
        this._cacheFloat4(ss, Ms.r, Ms.g, Ms.b, Ms.a) && (this.engine.setFloat4(this._uniforms[ss], Ms.r, Ms.g, Ms.b, Ms.a) || (this._valueCache[ss] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var as = qs(43404);
    const Ys = new WeakMap,
      bs = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function gs(ss) {
      let Ms = Ys.get(ss);
      if (!Ms) {
        if (!ss) return bs;
        Ms = {
          _webGLVersion: ss.TEXTURE_BINDING_3D ? 2 : 1,
          _context: ss,
          parallelShaderCompile: ss.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, Ys.set(ss, Ms)
      }
      return Ms
    }

    function vs(ss) {
      Ys.delete(ss)
    }

    function Fs(ss, Ms, qs, Ps, as, Ys) {
      const bs = gs(Ps);
      Ys || (Ys = bs._createShaderProgramInjection ?? ds);
      return Ys(ss, Ds(Ms, "vertex", Ps, bs._contextWasLost), Ds(qs, "fragment", Ps, bs._contextWasLost), Ps, as, bs.validateShaderPrograms)
    }

    function zs(ss, Ms, qs, Ps, as) {
      let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bs = arguments.length > 6 ? arguments[6] : void 0;
      const vs = gs(as);
      bs || (bs = vs._createShaderProgramInjection ?? ds);
      const Fs = vs._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return bs(ss, is(Ms, "vertex", Ps, Fs, as, vs._contextWasLost), is(qs, "fragment", Ps, Fs, as, vs._contextWasLost), as, Ys, vs.validateShaderPrograms)
    }

    function Xs(ss, Ms) {
      const qs = new Ps,
        as = gs(ss);
      return as.parallelShaderCompile && !as.disableParallelShaderCompile && (qs.isParallelCompiled = !0), qs.context = as._context, qs
    }

    function ds(ss, Ms, qs, Ps) {
      let as = arguments.length > 5 ? arguments[5] : void 0;
      const Ys = Ps.createProgram();
      if (ss.program = Ys, !Ys) throw new Error("Unable to create program");
      return Ps.attachShader(Ys, Ms), Ps.attachShader(Ys, qs), Ps.linkProgram(Ys), ss.context = Ps, ss.vertexShader = Ms, ss.fragmentShader = qs, ss.isParallelCompiled || Bs(ss, Ps, as), Ys
    }

    function os(ss, Ms, qs) {
      const Ps = ss;
      if (Ps._isDisposed) return !1;
      const as = gs(Ms);
      return !!(as && as.parallelShaderCompile && as.parallelShaderCompile.COMPLETION_STATUS_KHR && Ps.program && Ms.getProgramParameter(Ps.program, as.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (Bs(Ps, Ms, qs), !0)
    }

    function Bs(ss, Ms, qs) {
      const Ps = ss.context,
        as = ss.vertexShader,
        Ys = ss.fragmentShader,
        bs = ss.program;
      if (!Ps.getProgramParameter(bs, Ps.LINK_STATUS)) {
        if (!Ms.getShaderParameter(as, Ms.COMPILE_STATUS)) {
          const qs = Ms.getShaderInfoLog(as);
          if (qs) throw ss.vertexCompilationError = qs, new Error("VERTEX SHADER " + qs)
        }
        if (!Ms.getShaderParameter(Ys, Ms.COMPILE_STATUS)) {
          const qs = Ms.getShaderInfoLog(Ys);
          if (qs) throw ss.fragmentCompilationError = qs, new Error("FRAGMENT SHADER " + qs)
        }
        const qs = Ps.getProgramInfoLog(bs);
        if (qs) throw ss.programLinkError = qs, new Error(qs)
      }
      if (qs) {
        Ps.validateProgram(bs);
        if (!Ps.getProgramParameter(bs, Ps.VALIDATE_STATUS)) {
          const Ms = Ps.getProgramInfoLog(bs);
          if (Ms) throw ss.programValidationError = Ms, new Error(Ms)
        }
      }
      Ps.deleteShader(as), Ps.deleteShader(Ys), ss.vertexShader = void 0, ss.fragmentShader = void 0, ss.onCompiled && (ss.onCompiled(), ss.onCompiled = void 0)
    }

    function Os(ss, Ms, qs, Ps, as, Ys, bs, vs, Xs) {
      let ds = arguments.length > 10 ? arguments[10] : void 0,
        os = arguments.length > 11 ? arguments[11] : void 0,
        Bs = arguments.length > 12 ? arguments[12] : void 0;
      const Os = gs(ss.context);
      os || (os = Os.createRawShaderProgramInjection ?? Fs), Bs || (Bs = Os.createShaderProgramInjection ?? zs);
      const is = ss;
      is.program = Ps ? os(is, Ms, qs, is.context, Xs) : Bs(is, Ms, qs, vs, is.context, Xs), is.program.__SPECTOR_rebuildProgram = bs, ds()
    }

    function is(ss, Ms, qs, Ps, Ys, bs) {
      return Ds((0, as.e)(ss, qs, Ps), Ms, Ys, bs)
    }

    function Ds(ss, Ms, qs, Ps) {
      const as = qs.createShader("vertex" === Ms ? qs.VERTEX_SHADER : qs.FRAGMENT_SHADER);
      if (!as) {
        let ss, as = qs.NO_ERROR;
        for (;
          (ss = qs.getError()) !== qs.NO_ERROR;) as = ss;
        throw new Error(`Something went wrong while creating a gl ${Ms} shader object. gl error=${as}, gl isContextLost=${qs.isContextLost()}, _contextWasLost=${Ps}`)
      }
      return qs.shaderSource(as, ss), qs.compileShader(as), as
    }

    function ts(ss, Ms) {
      Ms.useProgram(ss)
    }

    function Gs(ss, Ms) {
      const qs = ss;
      if (!qs.isParallelCompiled) return void Ms(ss);
      const Ps = qs.onCompiled;
      qs.onCompiled = () => {
        Ps?.(), Ms(ss)
      }
    }
  },
  43364: (ss, Ms, qs) => {
    qs.d(Ms, {
      ThinEngine: () => Us
    });
    var Ps = qs(43372),
      as = qs(43402),
      Ys = qs(43425),
      bs = qs(43440),
      gs = qs(41789),
      vs = qs(43395);
    class Fs {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(ss, Ms, qs, Ps, as) {
        if (as.drawBuffersExtensionDisabled) {
          const Ms = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          ss = ss.replace(Ms, "")
        }
        return ss
      }
    }
    const zs = /(flat\s)?\s*varying\s*.*/;
    class Xs {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(ss) {
        return ss.replace("attribute", "in")
      }
      varyingCheck(ss, Ms) {
        return zs.test(ss)
      }
      varyingProcessor(ss, Ms) {
        return ss.replace("varying", Ms ? "in" : "out")
      }
      postProcessor(ss, Ms, qs) {
        const Ps = -1 !== ss.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (ss = (ss = ss.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), qs) {
          const qs = -1 !== ss.search(/layout *\(location *= *0\) *out/g),
            as = -1 !== Ms.indexOf("#define DUAL_SOURCE_BLENDING"),
            Ys = as ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          as && (ss = "#extension GL_EXT_blend_func_extended : require\n" + ss), ss = (ss = (ss = (ss = (ss = (ss = (ss = ss.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (Ps || qs ? "" : Ys) + "void main(")
        } else {
          Ms.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (ss = "invariant gl_Position;\n" + ss);
          if (-1 !== Ms.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + ss
        }
        return ss
      }
    }
    var ds = qs(43443),
      os = qs(43453),
      Bs = qs(43461),
      Os = qs(43358),
      is = qs(43404),
      Ds = qs(43386),
      ts = qs(43466),
      Gs = qs(43436);
    class Zs {}
    class Us extends Ys.d {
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
        return Ps.e.ShadersRepository
      }
      static set ShadersRepository(ss) {
        Ps.e.ShadersRepository = ss
      }
      get supportsUniformBuffers() {
        return this.tO > 1 && !this.disableUniformBuffers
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
      constructor(ss, Ms, qs, Ps) {
        if (qs = qs || {}, super(Ms ?? qs.antialias, qs, Ps), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !ss) return;
        let Ys;
        if (ss.getContext) {
          if (Ys = ss, void 0 === qs.preserveDrawingBuffer && (qs.preserveDrawingBuffer = !1), void 0 === qs.xrCompatible && (qs.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const ss = navigator.userAgent;
            for (const Ms of Us.ExceptionList) {
              const Ps = Ms.key,
                as = Ms.targets;
              if (new RegExp(Ps).test(ss)) {
                if (Ms.capture && Ms.captureConstraint) {
                  const qs = Ms.capture,
                    Ps = Ms.captureConstraint,
                    as = new RegExp(qs).exec(ss);
                  if (as && as.length > 0) {
                    if (parseInt(as[as.length - 1]) >= Ps) continue
                  }
                }
                for (const ss of as) switch (ss) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    qs.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, as.z)(this._gl)
            } : (this._onContextLost = ss => {
              ss.preventDefault(), this._contextWasLost = !0, (0, as.z)(this._gl), gs.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, Ys.addEventListener("webglcontextrestored", this._onContextRestored, !1), qs.powerPreference = qs.powerPreference || "high-performance"), Ys.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (qs.xrCompatible = !1), !qs.disableWebGL2Support) try {
            this._gl = Ys.getContext("webgl2", qs) || Ys.getContext("experimental-webgl2", qs), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (zs) {}
          if (!this._gl) {
            if (!Ys) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = Ys.getContext("webgl", qs) || Ys.getContext("experimental-webgl", qs)
            } catch (zs) {
              throw new Error("WebGL not supported", {
                cause: zs
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = ss, Ys = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const Ms = this._gl.getContextAttributes();
          Ms && (qs.stencil = Ms.stencil)
        }
        this._sharedInit(Ys), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== qs.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = qs.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let as = 0; as < this._caps.maxVertexAttribs; as++) this._currentBufferPointers[as] = new Zs;
        this._shaderProcessor = this.tO > 1 ? new Xs : new Fs;
        const bs = `Babylon.js v${Us.Version}`;
        gs.e.Log(bs + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", bs);
        const vs = (0, as.C)(this._gl);
        vs.validateShaderPrograms = this.validateShaderPrograms, vs.parallelShaderCompile = this._caps.parallelShaderCompile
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
        const Ms = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!Ms, this._alphaState = new Gs.d(this._caps.blendParametersPerTarget), Ms && (this._gl.blendEquationSeparateIndexed = Ms.blendEquationSeparateiOES.bind(Ms), this._gl.blendEquationIndexed = Ms.blendEquationiOES.bind(Ms), this._gl.blendFuncSeparateIndexed = Ms.blendFuncSeparateiOES.bind(Ms), this._gl.blendFuncIndexed = Ms.blendFunciOES.bind(Ms), this._gl.colorMaskIndexed = Ms.colorMaskiOES.bind(Ms), this._gl.disableIndexed = Ms.disableiOES.bind(Ms), this._gl.enableIndexed = Ms.enableiOES.bind(Ms)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const ss = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== ss) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = ss.drawBuffersWEBGL.bind(ss), this._caps.maxDrawBuffers = this._gl.getParameter(ss.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let Ms = 0; Ms < 16; Ms++) this._gl["COLOR_ATTACHMENT" + Ms + "_WEBGL"] = ss["COLOR_ATTACHMENT" + Ms + "_WEBGL"]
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
            Ms = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (ss && Ms && (this._caps.highPrecisionShaderSupported = 0 !== ss.precision && 0 !== Ms.precision, this._caps.shaderFloatPrecision = Math.min(ss.precision, Ms.precision)), !this._shouldUseHighPrecisionShader) {
            const ss = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              Ms = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            ss && Ms && (this._caps.shaderFloatPrecision = Math.min(ss.precision, Ms.precision))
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
        for (let qs = 0; qs < this._maxSimultaneousTextures; qs++) this._nextFreeTextureSlots.push(qs);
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
      get tO() {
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
      clear(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Ys = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Ys;
        let bs = 0;
        if (Ms && ss) {
          let Ms = !0;
          if (this._currentRenderTarget) {
            const qs = this._currentRenderTarget.texture?.format;
            if (void 0 !== qs && (0, ts.h)(qs)) {
              const qs = this._currentRenderTarget.texture?.type;
              void 0 !== qs && (0, ts.j)(qs) ? (Us._TempClearColorUint32[0] = 255 * ss.r, Us._TempClearColorUint32[1] = 255 * ss.g, Us._TempClearColorUint32[2] = 255 * ss.b, Us._TempClearColorUint32[3] = 255 * ss.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, Us._TempClearColorUint32), Ms = !1) : (Us._TempClearColorInt32[0] = 255 * ss.r, Us._TempClearColorInt32[1] = 255 * ss.g, Us._TempClearColorInt32[2] = 255 * ss.b, Us._TempClearColorInt32[3] = 255 * ss.a, this._gl.clearBufferiv(this._gl.COLOR, 0, Us._TempClearColorInt32), Ms = !1)
            }
          }
          Ms && (this._gl.clearColor(ss.r, ss.g, ss.b, void 0 !== ss.a ? ss.a : 1), bs |= this._gl.COLOR_BUFFER_BIT)
        }
        qs && (this.wbs ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), bs |= this._gl.DEPTH_BUFFER_BIT), Ps && (this._gl.clearStencil(as), bs |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(bs)
      }
      _clearColorAttachment(ss, Ms, qs, Ps) {
        if ((0, ts.h)(qs)) {
          const qs = (0, ts.j)(Ps),
            as = qs ? Us._TempClearColorUint32 : Us._TempClearColorInt32;
          return as[0] = Ms.r, as[1] = Ms.g, as[2] = Ms.b, as[3] = Ms.a, void(qs ? this._gl.clearBufferuiv(this._gl.COLOR, ss, as) : this._gl.clearBufferiv(this._gl.COLOR, ss, as))
        }
        Us._TempClearColorFloat32[0] = Ms.r, Us._TempClearColorFloat32[1] = Ms.g, Us._TempClearColorFloat32[2] = Ms.b, Us._TempClearColorFloat32[3] = Ms.a, this._gl.clearBufferfv(this._gl.COLOR, ss, Us._TempClearColorFloat32)
      }
      _viewport(ss, Ms, qs, Ps) {
        ss === this._viewportCached.x && Ms === this._viewportCached.y && qs === this._viewportCached.z && Ps === this._viewportCached.w || (this._viewportCached.x = ss, this._viewportCached.y = Ms, this._viewportCached.z = qs, this._viewportCached.w = Ps, this._gl.viewport(ss, Ms, qs, Ps))
      }
      dX() {
        super.dX(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0,
          as = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const vs = ss;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ss, this._integerMRTAttachmentsMask = !ss.isMulti && ss.texture && (0, ts.h)(ss.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(vs._framebuffer);
        const Fs = this._gl;
        ss.isMulti || (ss.is2DArray || ss.is3D ? (Fs.framebufferTextureLayer(Fs.FRAMEBUFFER, Fs.COLOR_ATTACHMENT0, ss.texture._hardwareTexture?.underlyingResource, Ys, bs), vs._currentLOD = Ys) : ss.isCube ? Fs.framebufferTexture2D(Fs.FRAMEBUFFER, Fs.COLOR_ATTACHMENT0, Fs.TEXTURE_CUBE_MAP_POSITIVE_X + Ms, ss.texture._hardwareTexture?.underlyingResource, Ys) : vs._currentLOD !== Ys && (Fs.framebufferTexture2D(Fs.FRAMEBUFFER, Fs.COLOR_ATTACHMENT0, Fs.TEXTURE_2D, ss.texture._hardwareTexture?.underlyingResource, Ys), vs._currentLOD = Ys));
        const zs = ss._depthStencilTexture;
        if (zs) {
          ss.is3D && (ss.texture.width === zs.width && ss.texture.height === zs.height && ss.texture.depth === zs.depth || gs.e.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const qs = ss._depthStencilTextureWithStencil ? Fs.DEPTH_STENCIL_ATTACHMENT : Fs.DEPTH_ATTACHMENT;
          ss.is2DArray || ss.is3D ? Fs.framebufferTextureLayer(Fs.FRAMEBUFFER, qs, zs._hardwareTexture?.underlyingResource, Ys, bs) : ss.isCube ? Fs.framebufferTexture2D(Fs.FRAMEBUFFER, qs, Fs.TEXTURE_CUBE_MAP_POSITIVE_X + Ms, zs._hardwareTexture?.underlyingResource, Ys) : Fs.framebufferTexture2D(Fs.FRAMEBUFFER, qs, Fs.TEXTURE_2D, zs._hardwareTexture?.underlyingResource, Ys)
        }
        vs._MSAAFramebuffer && this._bindUnboundFramebuffer(vs._MSAAFramebuffer), this._cachedViewport && !as ? this.setViewport(this._cachedViewport, qs, Ps) : (qs || (qs = ss.width, Ys && (qs /= Math.pow(2, Ys))), Ps || (Ps = ss.height, Ys && (Ps /= Math.pow(2, Ys))), this._viewport(0, 0, qs, Ps)), this.wipeCaches()
      }
      setStateCullFaceType(ss, Ms) {
        const qs = this.cullBackFaces ?? ss ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== qs || Ms) && (this._depthCullingState.cullFace = qs)
      }
      setState(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          as = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 ? arguments[5] : void 0,
          bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== ss || qs) && (this._depthCullingState.cull = ss), this.setStateCullFaceType(as, qs), this.setZOffset(Ms), this.setZOffsetUnits(bs);
        const gs = Ps ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== gs || qs) && (this._depthCullingState.frontFace = gs), this._stencilStateComposer.stencilMaterial = Ys
      }
      _resolveAndGenerateMipMapsFramebuffer(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss.disableAutomaticMSAAResolve || (ss.isMulti ? this.resolveMultiFramebuffer(ss) : this.resolveFramebuffer(ss)), Ms || (ss.isMulti ? this.generateMipMapsMultiFramebuffer(ss) : this.generateMipMapsFramebuffer(ss))
      }
      _bindUnboundFramebuffer(ss) {
        this._currentFramebuffer !== ss && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, ss), this._currentFramebuffer = ss)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(ss) {
        const Ms = this._getTextureTarget(ss);
        this._bindTextureDirectly(Ms, ss, !0), this._gl.generateMipmap(Ms), this._bindTextureDirectly(Ms, null)
      }
      unBindFramebuffer(ss, Ms, qs) {
        const Ps = ss;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(ss, Ms), qs && (Ps._MSAAFramebuffer && this._bindUnboundFramebuffer(Ps._framebuffer), qs()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(ss) {
        ss.isMulti || !ss.texture?.generateMipMaps || ss.isCube || this.generateMipmaps(ss.texture)
      }
      resolveFramebuffer(ss) {
        const Ms = ss,
          qs = this._gl;
        if (!Ms._MSAAFramebuffer || Ms.isMulti) return;
        let Ps = Ms.resolveMSAAColors ? qs.COLOR_BUFFER_BIT : 0;
        Ps |= Ms._generateDepthBuffer && Ms.resolveMSAADepth ? qs.DEPTH_BUFFER_BIT : 0, Ps |= Ms._generateStencilBuffer && Ms.resolveMSAAStencil ? qs.STENCIL_BUFFER_BIT : 0, qs.bindFramebuffer(qs.READ_FRAMEBUFFER, Ms._MSAAFramebuffer), qs.bindFramebuffer(qs.DRAW_FRAMEBUFFER, Ms._framebuffer), qs.blitFramebuffer(0, 0, ss.width, ss.height, 0, 0, ss.width, ss.height, Ps, qs.NEAREST)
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
      createVertexBuffer(ss, Ms, qs) {
        return this._createVertexBuffer(ss, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(ss, Ms) {
        const qs = this._gl.createBuffer();
        if (!qs) throw new Error("Unable to create vertex buffer");
        const Ps = new ds.d(qs);
        return this.bindArrayBuffer(Ps), "number" !== typeof ss ? ss instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(ss), Ms), Ps.capacity = 4 * ss.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, Ms), Ps.capacity = ss.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(ss), Ms), Ps.capacity = ss), this._resetVertexBufferBinding(), Ps.references = 1, Ps
      }
      createDynamicVertexBuffer(ss, Ms) {
        return this._createVertexBuffer(ss, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(ss, Ms, qs) {
        const Ps = this._gl.createBuffer(),
          as = new ds.d(Ps);
        if (!Ps) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(as);
        const Ys = this._normalizeIndexData(ss);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Ys, Ms ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), as.references = 1, as.is32Bits = 4 === Ys.BYTES_PER_ELEMENT, as
      }
      _normalizeIndexData(ss) {
        if (2 === ss.BYTES_PER_ELEMENT) return ss;
        if (this._caps.uintIndices) {
          if (ss instanceof Uint32Array) return ss;
          for (let Ms = 0; Ms < ss.length; Ms++)
            if (ss[Ms] >= 65535) return new Uint32Array(ss);
          return new Uint16Array(ss)
        }
        return new Uint16Array(ss)
      }
      bindArrayBuffer(ss) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ss, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(ss, Ms, qs) {
        const Ps = ss.program,
          as = this._gl.getUniformBlockIndex(Ps, Ms);
        this._gl.uniformBlockBinding(Ps, as, qs)
      }
      bindIndexBuffer(ss) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ss, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(ss, Ms) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[Ms] !== ss) && (this._gl.bindBuffer(Ms, ss ? ss.underlyingResource : null), this._currentBoundBuffer[Ms] = ss)
      }
      updateArrayBuffer(ss) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, ss)
      }
      _vertexAttribPointer(ss, Ms, qs, Ps, as, Ys, bs) {
        const gs = this._currentBufferPointers[Ms];
        if (!gs) return;
        let vs = !1;
        gs.active ? (gs.buffer !== ss && (gs.buffer = ss, vs = !0), gs.size !== qs && (gs.size = qs, vs = !0), gs.type !== Ps && (gs.type = Ps, vs = !0), gs.normalized !== as && (gs.normalized = as, vs = !0), gs.stride !== Ys && (gs.stride = Ys, vs = !0), gs.offset !== bs && (gs.offset = bs, vs = !0)) : (vs = !0, gs.active = !0, gs.index = Ms, gs.size = qs, gs.type = Ps, gs.normalized = as, gs.stride = Ys, gs.offset = bs, gs.buffer = ss), (vs || this._vaoRecordInProgress) && (this.bindArrayBuffer(ss), Ps === this._gl.UNSIGNED_INT || Ps === this._gl.INT ? this._gl.vertexAttribIPointer(Ms, qs, Ps, Ys, bs) : this._gl.vertexAttribPointer(Ms, qs, Ps, as, Ys, bs))
      }
      _bindIndexBufferWithCache(ss) {
        null != ss && this._cachedIndexBuffer !== ss && (this._cachedIndexBuffer = ss, this.bindIndexBuffer(ss), this._uintIndicesCurrentlySet = ss.is32Bits)
      }
      _bindVertexBuffersAttributes(ss, Ms, qs) {
        const Ps = Ms.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let as = 0; as < Ps.length; as++) {
          const Ys = Ms.getAttributeLocation(as);
          if (Ys >= 0) {
            const Ms = Ps[as];
            let bs = null;
            if (qs && (bs = qs[Ms]), bs || (bs = ss[Ms]), !bs) continue;
            this._gl.enableVertexAttribArray(Ys), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[Ys] = !0);
            const gs = bs.getBuffer();
            gs && (this._vertexAttribPointer(gs, Ys, bs.getSize(), bs.type, bs.normalized, bs.byteStride, bs.byteOffset), bs.getIsInstanced() && (this._gl.vertexAttribDivisor(Ys, bs.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(Ys), this._currentInstanceBuffers.push(gs))))
          }
        }
      }
      recordVertexArrayObject(ss, Ms, qs, Ps) {
        const as = this._gl.createVertexArray();
        if (!as) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(as), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(ss, qs, Ps), this.bindIndexBuffer(Ms), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), as
      }
      bindVertexArrayObject(ss, Ms) {
        this._cachedVertexArrayObject !== ss && (this._cachedVertexArrayObject = ss, this._gl.bindVertexArray(ss), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != Ms && Ms.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(ss, Ms, qs, Ps, as) {
        if (this._cachedVertexBuffers !== ss || this._cachedEffectForVertexBuffers !== as) {
          this._cachedVertexBuffers = ss, this._cachedEffectForVertexBuffers = as;
          const Ms = as.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let Ys = 0;
          for (let bs = 0; bs < Ms; bs++)
            if (bs < qs.length) {
              const Ms = as.getAttributeLocation(bs);
              Ms >= 0 && (this._gl.enableVertexAttribArray(Ms), this._vertexAttribArraysEnabled[Ms] = !0, this._vertexAttribPointer(ss, Ms, qs[bs], this._gl.FLOAT, !1, Ps, Ys)), Ys += 4 * qs[bs]
            }
        }
        this._bindIndexBufferWithCache(Ms)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(ss, Ms, qs, Ps) {
        this._cachedVertexBuffers === ss && this._cachedEffectForVertexBuffers === qs || (this._cachedVertexBuffers = ss, this._cachedEffectForVertexBuffers = qs, this._bindVertexBuffersAttributes(ss, qs, Ps)), this._bindIndexBufferWithCache(Ms)
      }
      unbindInstanceAttributes() {
        let ss;
        for (let Ms = 0, qs = this._currentInstanceLocations.length; Ms < qs; Ms++) {
          const qs = this._currentInstanceBuffers[Ms];
          ss != qs && qs.references && (ss = qs, this.bindArrayBuffer(qs));
          const Ps = this._currentInstanceLocations[Ms];
          this._gl.vertexAttribDivisor(Ps, 0)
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
      updateAndBindInstancesBuffer(ss, Ms, qs) {
        if (this.bindArrayBuffer(ss), Ms && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Ms), void 0 !== qs[0].index) this.bindInstancesBuffer(ss, qs, !0);
        else
          for (let Ps = 0; Ps < 4; Ps++) {
            const Ms = qs[Ps];
            this._vertexAttribArraysEnabled[Ms] || (this._gl.enableVertexAttribArray(Ms), this._vertexAttribArraysEnabled[Ms] = !0), this._vertexAttribPointer(ss, Ms, 4, this._gl.FLOAT, !1, 64, 16 * Ps), this._gl.vertexAttribDivisor(Ms, 1), this._currentInstanceLocations.push(Ms), this._currentInstanceBuffers.push(ss)
          }
      }
      bindInstancesBuffer(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(ss);
        let Ps = 0;
        if (qs)
          for (let as = 0; as < Ms.length; as++) {
            Ps += 4 * Ms[as].attributeSize
          }
        for (let as = 0; as < Ms.length; as++) {
          const qs = Ms[as];
          void 0 === qs.index && (qs.index = this._currentEffect.getAttributeLocationByName(qs.attributeName)), qs.index < 0 || (this._vertexAttribArraysEnabled[qs.index] || (this._gl.enableVertexAttribArray(qs.index), this._vertexAttribArraysEnabled[qs.index] = !0), this._vertexAttribPointer(ss, qs.index, qs.attributeSize, qs.attributeType || this._gl.FLOAT, qs.normalized || !1, Ps, qs.offset), this._gl.vertexAttribDivisor(qs.index, void 0 === qs.divisor ? 1 : qs.divisor), this._currentInstanceLocations.push(qs.index), this._currentInstanceBuffers.push(ss))
        }
      }
      disableInstanceAttributeByName(ss) {
        if (!this._currentEffect) return;
        const Ms = this._currentEffect.getAttributeLocationByName(ss);
        this.disableInstanceAttribute(Ms)
      }
      disableInstanceAttribute(ss) {
        let Ms, qs = !1;
        for (; - 1 !== (Ms = this._currentInstanceLocations.indexOf(ss));) this._currentInstanceLocations.splice(Ms, 1), this._currentInstanceBuffers.splice(Ms, 1), qs = !0;
        qs && (this._gl.vertexAttribDivisor(ss, 0), this.disableAttributeByIndex(ss))
      }
      disableAttributeByIndex(ss) {
        this._gl.disableVertexAttribArray(ss), this._vertexAttribArraysEnabled[ss] = !1, this._currentBufferPointers[ss].active = !1
      }
      draw(ss, Ms, qs, Ps) {
        this.drawElementsType(ss ? 0 : 1, Ms, qs, Ps)
      }
      drawPointClouds(ss, Ms, qs) {
        this.drawArraysType(2, ss, Ms, qs)
      }
      drawUnIndexed(ss, Ms, qs, Ps) {
        this.drawArraysType(ss ? 0 : 1, Ms, qs, Ps)
      }
      drawElementsType(ss, Ms, qs, Ps) {
        this.applyStates(), this._reportDrawCall();
        const as = this._drawMode(ss),
          Ys = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          bs = this._uintIndicesCurrentlySet ? 4 : 2;
        Ps ? this._gl.drawElementsInstanced(as, qs, Ys, Ms * bs, Ps) : this._gl.drawElements(as, qs, Ys, Ms * bs)
      }
      drawArraysType(ss, Ms, qs, Ps) {
        this.applyStates(), this._reportDrawCall();
        const as = this._drawMode(ss);
        Ps ? this._gl.drawArraysInstanced(as, Ms, qs, Ps) : this._gl.drawArrays(as, Ms, qs)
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
        const Ms = ss.getPipelineContext();
        Ms && this._deletePipelineContext(Ms)
      }
      _deletePipelineContext(ss) {
        const Ms = ss;
        Ms && Ms.program && (Ms.program.__SPECTOR_rebuildProgram = null, (0, Ds.j)(Ms), this._gl && (this._currentProgram === Ms.program && this._setProgram(null), this._gl.deleteProgram(Ms.program)))
      }
      _getGlobalDefines(ss) {
        return (0, is.f)(ss, this.isNDCHalfZRange, this.wbs, this.useExactSrgbConversions)
      }
      createEffect(ss, Ms, qs, Ys, bs, gs, vs, Fs, zs) {
        let Xs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          ds = arguments.length > 10 ? arguments[10] : void 0;
        const os = "string" === typeof ss ? ss : ss.vertexToken || ss.vertexSource || ss.vertexElement || ss.vertex,
          Bs = "string" === typeof ss ? ss : ss.fragmentToken || ss.fragmentSource || ss.fragmentElement || ss.fragment,
          Os = this._getGlobalDefines(),
          is = void 0 !== Ms.attributes;
        let Ds = bs ?? Ms.defines ?? "";
        Os && (Ds += Os);
        const ts = os + "+" + Bs + "@" + Ds;
        if (this._compiledEffects[ts]) {
          const ss = this._compiledEffects[ts];
          return vs && ss.isReady() && vs(ss), ss._refCount++, ss
        }
        this._gl && (0, as.C)(this._gl);
        const Gs = new Ps.e(ss, Ms, is ? this : qs, Ys, this, bs, gs, vs, Fs, zs, ts, Ms.shaderLanguage ?? Xs, Ms.extraInitializationsAsync ?? ds);
        return this._compiledEffects[ts] = Gs, Gs
      }
      _getShaderSource(ss) {
        return this._gl.getShaderSource(ss)
      }
      createRawShaderProgram(ss, Ms, qs, Ps) {
        let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const bs = (0, as.C)(this._gl);
        return bs._contextWasLost = this._contextWasLost, bs.validateShaderPrograms = this.validateShaderPrograms, (0, as.u)(ss, Ms, qs, Ps || this._gl, Ys)
      }
      createShaderProgram(ss, Ms, qs, Ps, Ys) {
        let bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const gs = (0, as.C)(this._gl);
        return gs._contextWasLost = this._contextWasLost, gs.validateShaderPrograms = this.validateShaderPrograms, (0, as.w)(ss, Ms, qs, Ps, Ys || this._gl, bs)
      }
      inlineShaderCode(ss) {
        return ss
      }
      createPipelineContext(ss) {
        if (this._gl) {
          (0, as.C)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const Ms = (0, as.r)(this._gl, ss);
        return Ms.engine = this, Ms
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(ss) {
        return (0, as.h)(ss, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(ss, Ms, qs, Ps, Ys, bs, gs, vs, Fs, zs, Xs) {
        const ds = (0, as.C)(this._gl);
        return ds._contextWasLost = this._contextWasLost, ds.validateShaderPrograms = this.validateShaderPrograms, ds._createShaderProgramInjection = this._createShaderProgram.bind(this), ds.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), ds.createShaderProgramInjection = this.createShaderProgram.bind(this), ds.loadFileInjection = this._loadFile.bind(this), (0, as.n)(ss, Ms, qs, Ps, Ys, bs, gs, vs, Fs, zs, Xs)
      }
      _createShaderProgram(ss, Ms, qs, Ps) {
        let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, as.b)(ss, Ms, qs, Ps, Ys)
      }
      _isRenderingStateCompiled(ss) {
        return !this._isDisposed && (0, as.k)(ss, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(ss, Ms) {
        (0, as.f)(ss, Ms)
      }
      getUniforms(ss, Ms) {
        const qs = new Array,
          Ps = ss;
        for (let as = 0; as < Ms.length; as++) qs.push(this._gl.getUniformLocation(Ps.program, Ms[as]));
        return qs
      }
      getAttributes(ss, Ms) {
        const qs = [],
          Ps = ss;
        for (let Ys = 0; Ys < Ms.length; Ys++) try {
          qs.push(this._gl.getAttribLocation(Ps.program, Ms[Ys]))
        } catch (as) {
          qs.push(-1)
        }
        return qs
      }
      enableEffect(ss) {
        (ss = null !== ss && (0, bs.d)(ss) ? ss.effect : ss) && ss !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(ss), this._currentEffect = ss, ss.onBind && ss.onBind(ss), ss._onBindObservable && ss._onBindObservable.notifyObservers(ss))
      }
      setInt(ss, Ms) {
        return !!ss && (this._gl.uniform1i(ss, Ms), !0)
      }
      setInt2(ss, Ms, qs) {
        return !!ss && (this._gl.uniform2i(ss, Ms, qs), !0)
      }
      setInt3(ss, Ms, qs, Ps) {
        return !!ss && (this._gl.uniform3i(ss, Ms, qs, Ps), !0)
      }
      setInt4(ss, Ms, qs, Ps, as) {
        return !!ss && (this._gl.uniform4i(ss, Ms, qs, Ps, as), !0)
      }
      setIntArray(ss, Ms) {
        return !!ss && (this._gl.uniform1iv(ss, Ms), !0)
      }
      setIntArray2(ss, Ms) {
        return !(!ss || Ms.length % 2 !== 0) && (this._gl.uniform2iv(ss, Ms), !0)
      }
      setIntArray3(ss, Ms) {
        return !(!ss || Ms.length % 3 !== 0) && (this._gl.uniform3iv(ss, Ms), !0)
      }
      setIntArray4(ss, Ms) {
        return !(!ss || Ms.length % 4 !== 0) && (this._gl.uniform4iv(ss, Ms), !0)
      }
      setUInt(ss, Ms) {
        return !!ss && (this._gl.uniform1ui(ss, Ms), !0)
      }
      setUInt2(ss, Ms, qs) {
        return !!ss && (this._gl.uniform2ui(ss, Ms, qs), !0)
      }
      setUInt3(ss, Ms, qs, Ps) {
        return !!ss && (this._gl.uniform3ui(ss, Ms, qs, Ps), !0)
      }
      setUInt4(ss, Ms, qs, Ps, as) {
        return !!ss && (this._gl.uniform4ui(ss, Ms, qs, Ps, as), !0)
      }
      setUIntArray(ss, Ms) {
        return !!ss && (this._gl.uniform1uiv(ss, Ms), !0)
      }
      setUIntArray2(ss, Ms) {
        return !(!ss || Ms.length % 2 !== 0) && (this._gl.uniform2uiv(ss, Ms), !0)
      }
      setUIntArray3(ss, Ms) {
        return !(!ss || Ms.length % 3 !== 0) && (this._gl.uniform3uiv(ss, Ms), !0)
      }
      setUIntArray4(ss, Ms) {
        return !(!ss || Ms.length % 4 !== 0) && (this._gl.uniform4uiv(ss, Ms), !0)
      }
      setArray(ss, Ms) {
        return !!ss && (!(Ms.length < 1) && (this._gl.uniform1fv(ss, Ms), !0))
      }
      setArray2(ss, Ms) {
        return !(!ss || Ms.length % 2 !== 0) && (this._gl.uniform2fv(ss, Ms), !0)
      }
      setArray3(ss, Ms) {
        return !(!ss || Ms.length % 3 !== 0) && (this._gl.uniform3fv(ss, Ms), !0)
      }
      setArray4(ss, Ms) {
        return !(!ss || Ms.length % 4 !== 0) && (this._gl.uniform4fv(ss, Ms), !0)
      }
      setMatrices(ss, Ms) {
        return !!ss && (this._gl.uniformMatrix4fv(ss, !1, Ms), !0)
      }
      setMatrix3x3(ss, Ms) {
        return !!ss && (this._gl.uniformMatrix3fv(ss, !1, Ms), !0)
      }
      setMatrix2x2(ss, Ms) {
        return !!ss && (this._gl.uniformMatrix2fv(ss, !1, Ms), !0)
      }
      setFloat(ss, Ms) {
        return !!ss && (this._gl.uniform1f(ss, Ms), !0)
      }
      setFloat2(ss, Ms, qs) {
        return !!ss && (this._gl.uniform2f(ss, Ms, qs), !0)
      }
      setFloat3(ss, Ms, qs, Ps) {
        return !!ss && (this._gl.uniform3f(ss, Ms, qs, Ps), !0)
      }
      setFloat4(ss, Ms, qs, Ps, as) {
        return !!ss && (this._gl.uniform4f(ss, Ms, qs, Ps, as), !0)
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
      _getSamplingParameters(ss, Ms) {
        const qs = this._gl;
        let Ps = qs.NEAREST,
          as = qs.NEAREST,
          Ys = !1;
        switch (ss) {
          case 11:
            Ps = qs.LINEAR, as = Ms ? qs.LINEAR_MIPMAP_NEAREST : qs.LINEAR;
            break;
          case 3:
            Ps = qs.LINEAR, Ys = !0, as = Ms ? qs.LINEAR_MIPMAP_LINEAR : qs.LINEAR;
            break;
          case 8:
            Ys = !0, Ps = qs.NEAREST, as = Ms ? qs.NEAREST_MIPMAP_LINEAR : qs.NEAREST;
            break;
          case 4:
            Ps = qs.NEAREST, as = Ms ? qs.NEAREST_MIPMAP_NEAREST : qs.NEAREST;
            break;
          case 5:
            Ps = qs.NEAREST, as = Ms ? qs.LINEAR_MIPMAP_NEAREST : qs.LINEAR;
            break;
          case 6:
            Ys = !0, Ps = qs.NEAREST, as = Ms ? qs.LINEAR_MIPMAP_LINEAR : qs.LINEAR;
            break;
          case 7:
            Ps = qs.NEAREST, as = qs.LINEAR;
            break;
          case 1:
            Ps = qs.NEAREST, as = qs.NEAREST;
            break;
          case 9:
            Ps = qs.LINEAR, as = Ms ? qs.NEAREST_MIPMAP_NEAREST : qs.NEAREST;
            break;
          case 10:
            Ys = !0, Ps = qs.LINEAR, as = Ms ? qs.NEAREST_MIPMAP_LINEAR : qs.NEAREST;
            break;
          case 2:
            Ps = qs.LINEAR, as = qs.LINEAR;
            break;
          case 12:
            Ps = qs.LINEAR, as = qs.NEAREST
        }
        return {
          min: as,
          mag: Ps,
          hasMipMaps: Ys
        }
      }
      _createTexture() {
        const ss = this._gl.createTexture();
        if (!ss) throw new Error("Unable to create texture");
        return ss
      }
      _createHardwareTexture() {
        return new Bs.d(this._createTexture(), this._gl)
      }
      _createInternalTexture(ss, Ms) {
        let qs, Ps, as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ys = !1,
          bs = 0,
          vs = 3,
          Fs = 5,
          zs = !1,
          Xs = 1,
          ds = !1,
          os = 0,
          Bs = !1;
        void 0 !== Ms && "object" === typeof Ms ? (qs = !!Ms.generateMipMaps, Ys = !!Ms.createMipMaps, bs = void 0 === Ms.type ? 0 : Ms.type, vs = void 0 === Ms.samplingMode ? 3 : Ms.samplingMode, Fs = void 0 === Ms.format ? 5 : Ms.format, zs = void 0 !== Ms.useSRGBBuffer && Ms.useSRGBBuffer, Xs = Ms.samples ?? 1, Ps = Ms.label, ds = !!Ms.createMSAATexture, os = Ms.comparisonFunction || 0, Bs = !!Ms.isCube) : qs = !!Ms, zs && (zs = this._caps.supportSRGBBuffers && (this.tO > 1 || this.isWebGPU)), (1 !== bs || this._caps.textureFloatLinearFiltering) && (2 !== bs || this._caps.textureHalfFloatLinearFiltering) || (vs = 1), 1 !== bs || this._caps.textureFloat || (bs = 0, gs.e.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const is = (0, ts.e)(Fs),
          Ds = (0, ts.b)(Fs),
          Gs = this._gl,
          Zs = new Os.e(this, as),
          Us = ss.width || ss,
          Qs = ss.height || ss,
          Ws = ss.depth || 0,
          Es = ss.layers || 0,
          cs = this._getSamplingParameters(vs, (qs || Ys) && !is),
          Ss = 0 !== Es ? Gs.TEXTURE_2D_ARRAY : 0 !== Ws ? Gs.TEXTURE_3D : Bs ? Gs.TEXTURE_CUBE_MAP : Gs.TEXTURE_2D,
          ps = is ? this._getInternalFormatFromDepthTextureFormat(Fs, !0, Ds) : this._getRGBABufferInternalSizedFormat(bs, Fs, zs),
          Hs = is ? Ds ? Gs.DEPTH_STENCIL : Gs.DEPTH_COMPONENT : this._getInternalFormat(Fs),
          Ks = is ? this._getWebGLTextureTypeFromDepthTextureFormat(Fs) : this._getWebGLTextureType(bs);
        if (this._bindTextureDirectly(Ss, Zs), 0 !== Es) Zs.is2DArray = !0, Gs.texImage3D(Ss, 0, ps, Us, Qs, Es, 0, Hs, Ks, null);
        else if (0 !== Ws) Zs.is3D = !0, Gs.texImage3D(Ss, 0, ps, Us, Qs, Ws, 0, Hs, Ks, null);
        else if (Bs) {
          Zs.isCube = !0;
          for (let ss = 0; ss < 6; ss++) Gs.texImage2D(Gs.TEXTURE_CUBE_MAP_POSITIVE_X + ss, 0, ps, Us, Qs, 0, Hs, Ks, null)
        } else Gs.texImage2D(Ss, 0, ps, Us, Qs, 0, Hs, Ks, null);
        if (Gs.texParameteri(Ss, Gs.TEXTURE_MAG_FILTER, cs.mag), Gs.texParameteri(Ss, Gs.TEXTURE_MIN_FILTER, cs.min), Gs.texParameteri(Ss, Gs.TEXTURE_WRAP_S, Gs.CLAMP_TO_EDGE), Gs.texParameteri(Ss, Gs.TEXTURE_WRAP_T, Gs.CLAMP_TO_EDGE), is && this.tO > 1 && (0 === os ? (Gs.texParameteri(Ss, Gs.TEXTURE_COMPARE_FUNC, 515), Gs.texParameteri(Ss, Gs.TEXTURE_COMPARE_MODE, Gs.NONE)) : (Gs.texParameteri(Ss, Gs.TEXTURE_COMPARE_FUNC, os), Gs.texParameteri(Ss, Gs.TEXTURE_COMPARE_MODE, Gs.COMPARE_REF_TO_TEXTURE))), (qs || Ys) && this._gl.generateMipmap(Ss), this._bindTextureDirectly(Ss, null), Zs._useSRGBBuffer = zs, Zs.baseWidth = Us, Zs.baseHeight = Qs, Zs.width = Us, Zs.height = Qs, Zs.depth = Es || Ws, Zs.isReady = !0, Zs.samples = Xs, Zs.generateMipMaps = qs, Zs.samplingMode = vs, Zs.type = bs, Zs.format = Fs, Zs.label = Ps, Zs.comparisonFunction = os, this._internalTexturesCache.push(Zs), ds) {
          let ss;
          if (ss = (0, ts.e)(Zs.format) ? this._setupFramebufferDepthAttachments((0, ts.b)(Zs.format), 19 !== Zs.format, Zs.width, Zs.height, Xs, Zs.format, !0) : this._createRenderBuffer(Zs.width, Zs.height, Xs, -1, this._getRGBABufferInternalSizedFormat(Zs.type, Zs.format, Zs._useSRGBBuffer), -1), !ss) throw new Error("Unable to create render buffer");
          Zs._autoMSAAManagement = !0;
          let Ms = Zs._hardwareTexture;
          Ms || (Ms = Zs._hardwareTexture = this._createHardwareTexture()), Ms.addMSAARenderBuffer(ss)
        }
        return Zs
      }
      _getUseSRGBBuffer(ss, Ms) {
        return ss && this._caps.supportSRGBBuffers && (this.tO > 1 || Ms)
      }
      createTexture(ss, Ms, qs, Ps) {
        var as = this;
        let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          gs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          vs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Fs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          zs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Xs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          ds = arguments.length > 11 ? arguments[11] : void 0,
          os = arguments.length > 12 ? arguments[12] : void 0,
          Bs = arguments.length > 13 ? arguments[13] : void 0,
          is = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(ss, Ms, qs, Ps, Ys, bs, gs, (function() {
          for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
          return as._prepareWebGLTexture(...Ms, zs)
        }), ((ss, Ms, qs, as, Ys, bs) => {
          const gs = this._gl,
            vs = qs.width === ss && qs.height === Ms;
          Ys._creationFlags = Bs ?? 0;
          const Fs = this._getTexImageParametersForCreateTexture(Ys.format, Ys._useSRGBBuffer);
          if (vs) return gs.texImage2D(gs.TEXTURE_2D, 0, Fs.internalFormat, Fs.format, Fs.type, qs), !1;
          const zs = this._caps.maxTextureSize;
          if (qs.width > zs || qs.height > zs || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = ss, this._workingCanvas.height = Ms, this._workingContext.drawImage(qs, 0, 0, qs.width, qs.height, 0, 0, ss, Ms), gs.texImage2D(gs.TEXTURE_2D, 0, Fs.internalFormat, Fs.format, Fs.type, this._workingCanvas), Ys.width = ss, Ys.height = Ms, !1);
          {
            const ss = new Os.e(this, 2);
            this._bindTextureDirectly(gs.TEXTURE_2D, ss, !0), gs.texImage2D(gs.TEXTURE_2D, 0, Fs.internalFormat, Fs.format, Fs.type, qs), this._rescaleTexture(ss, Ys, Ps, Fs.format, (() => {
              this._releaseTexture(ss), this._bindTextureDirectly(gs.TEXTURE_2D, Ys, !0), bs()
            }))
          }
          return !0
        }), vs, Fs, zs, Xs, ds, os, is)
      }
      _getTexImageParametersForCreateTexture(ss, Ms) {
        let qs, Ps;
        return 1 === this.tO ? (qs = this._getInternalFormat(ss, Ms), Ps = qs) : (qs = this._getInternalFormat(ss, !1), Ps = this._getRGBABufferInternalSizedFormat(0, ss, Ms)), {
          internalFormat: Ps,
          format: qs,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(ss, Ms, qs, Ps, as) {}
      _unpackFlipY(ss) {
        this._unpackFlipYCached !== ss && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, ss ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = ss))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(ss) {
        return ss.isCube ? this._gl.TEXTURE_CUBE_MAP : ss.is3D ? this._gl.TEXTURE_3D : ss.is2DArray || ss.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = this._getTextureTarget(Ms),
          as = this._getSamplingParameters(ss, Ms.useMipMaps || qs);
        this._setTextureParameterInteger(Ps, this._gl.TEXTURE_MAG_FILTER, as.mag, Ms), this._setTextureParameterInteger(Ps, this._gl.TEXTURE_MIN_FILTER, as.min), qs && as.hasMipMaps && (Ms.generateMipMaps = !0, this._gl.generateMipmap(Ps)), this._bindTextureDirectly(Ps, null), Ms.samplingMode = ss
      }
      updateTextureDimensions(ss, Ms, qs) {}
      updateTextureWrappingMode(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const as = this._getTextureTarget(ss);
        null !== Ms && (this._setTextureParameterInteger(as, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Ms), ss), ss._cachedWrapU = Ms), null !== qs && (this._setTextureParameterInteger(as, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(qs), ss), ss._cachedWrapV = qs), (ss.is2DArray || ss.is3D) && null !== Ps && (this._setTextureParameterInteger(as, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Ps), ss), ss._cachedWrapR = Ps), this._bindTextureDirectly(as, null)
      }
      _uploadCompressedDataToTextureDirectly(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const gs = this._gl;
        let vs = gs.TEXTURE_2D;
        if (ss.isCube && (vs = gs.TEXTURE_CUBE_MAP_POSITIVE_X + Ys), ss._useSRGBBuffer) switch (Ms) {
          case 37492:
          case 36196:
            this._caps.etc2 ? Ms = gs.COMPRESSED_SRGB8_ETC2 : ss._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? Ms = gs.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : ss._useSRGBBuffer = !1;
            break;
          case 36492:
            Ms = gs.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            Ms = gs.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? Ms = gs.COMPRESSED_SRGB_S3TC_DXT1_EXT : ss._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? Ms = gs.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : ss._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? Ms = gs.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : ss._useSRGBBuffer = !1;
            break;
          default:
            ss._useSRGBBuffer = !1
        }
        if (ss.generateMipMaps) {
          const Ys = ss._hardwareTexture;
          Ys.memoryAllocated || (gs.texStorage2D(ss.isCube ? gs.TEXTURE_CUBE_MAP : gs.TEXTURE_2D, Math.floor(Math.log2(Math.max(qs, Ps))) + 1, Ms, ss.width, ss.height), Ys.memoryAllocated = !0), this._gl.compressedTexSubImage2D(vs, bs, 0, 0, qs, Ps, Ms, as)
        } else this._gl.compressedTexImage2D(vs, bs, Ms, qs, Ps, 0, as)
      }
      _uploadDataToTextureDirectly(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          as = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const bs = this._gl,
          gs = this._getWebGLTextureType(ss.type),
          vs = this._getInternalFormat(ss.format),
          Fs = void 0 === as ? this._getRGBABufferInternalSizedFormat(ss.type, ss.format, ss._useSRGBBuffer) : this._getInternalFormat(as, ss._useSRGBBuffer);
        this._unpackFlipY(ss.invertY);
        let zs = bs.TEXTURE_2D;
        ss.isCube && (zs = bs.TEXTURE_CUBE_MAP_POSITIVE_X + qs);
        const Xs = Math.round(Math.log(ss.width) * Math.LOG2E),
          ds = Math.round(Math.log(ss.height) * Math.LOG2E),
          os = Ys ? ss.width : Math.pow(2, Math.max(Xs - Ps, 0)),
          Bs = Ys ? ss.height : Math.pow(2, Math.max(ds - Ps, 0));
        bs.texImage2D(zs, Ps, Fs, os, Bs, 0, vs, gs, Ms)
      }
      updateTextureData(ss, Ms, qs, Ps, as, Ys) {
        let bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          vs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Fs = this._gl,
          zs = this._getWebGLTextureType(ss.type),
          Xs = this._getInternalFormat(ss.format);
        this._unpackFlipY(ss.invertY);
        let ds = Fs.TEXTURE_2D,
          os = Fs.TEXTURE_2D;
        ss.isCube && (os = Fs.TEXTURE_CUBE_MAP_POSITIVE_X + bs, ds = Fs.TEXTURE_CUBE_MAP), this._bindTextureDirectly(ds, ss, !0), Fs.texSubImage2D(os, gs, qs, Ps, as, Ys, Xs, zs, Ms), vs && this._gl.generateMipmap(os), this._bindTextureDirectly(ds, null)
      }
      _uploadArrayBufferViewToTexture(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const as = this._gl,
          Ys = ss.isCube ? as.TEXTURE_CUBE_MAP : as.TEXTURE_2D;
        this._bindTextureDirectly(Ys, ss, !0), this._uploadDataToTextureDirectly(ss, Ms, qs, Ps), this._bindTextureDirectly(Ys, null, !0)
      }
      _prepareWebGLTextureContinuation(ss, Ms, qs, Ps, as) {
        const Ys = this._gl;
        if (!Ys) return;
        const bs = this._getSamplingParameters(as, !qs);
        Ys.texParameteri(Ys.TEXTURE_2D, Ys.TEXTURE_MAG_FILTER, bs.mag), Ys.texParameteri(Ys.TEXTURE_2D, Ys.TEXTURE_MIN_FILTER, bs.min), qs || Ps || Ys.generateMipmap(Ys.TEXTURE_2D), this._bindTextureDirectly(Ys.TEXTURE_2D, null), Ms && Ms.removePendingData(ss), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
        const zs = this.getCaps().maxTextureSize,
          Xs = Math.min(zs, this.needPOTTextures ? (0, os.e)(Ps.width, zs) : Ps.width),
          ds = Math.min(zs, this.needPOTTextures ? (0, os.e)(Ps.height, zs) : Ps.height),
          Bs = this._gl;
        Bs && (ss._hardwareTexture ? (this._bindTextureDirectly(Bs.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === as || !!as), ss.baseWidth = Ps.width, ss.baseHeight = Ps.height, ss.width = Xs, ss.height = ds, ss.isReady = !0, ss.type = -1 !== ss.type ? ss.type : 0, ss.format = -1 !== ss.format ? ss.format : Fs ?? (".jpg" !== Ms || ss._useSRGBBuffer ? 5 : 4), gs(Xs, ds, Ps, Ms, ss, (() => {
          this._prepareWebGLTextureContinuation(ss, qs, Ys, bs, vs)
        })) || this._prepareWebGLTextureContinuation(ss, qs, Ys, bs, vs)) : qs && qs.removePendingData(ss))
      }
      _getInternalFormatFromDepthTextureFormat(ss, Ms, qs) {
        const Ps = this._gl;
        if (!Ms) return Ps.STENCIL_INDEX8;
        let as = qs ? Ps.DEPTH_STENCIL : Ps.DEPTH_COMPONENT;
        return this.tO > 1 ? 15 === ss ? as = Ps.DEPTH_COMPONENT16 : 16 === ss ? as = Ps.DEPTH_COMPONENT24 : 17 === ss || 13 === ss ? as = qs ? Ps.DEPTH24_STENCIL8 : Ps.DEPTH_COMPONENT24 : 14 === ss ? as = Ps.DEPTH_COMPONENT32F : 18 === ss && (as = qs ? Ps.DEPTH32F_STENCIL8 : Ps.DEPTH_COMPONENT32F) : as = Ps.DEPTH_COMPONENT16, as
      }
      _getWebGLTextureTypeFromDepthTextureFormat(ss) {
        const Ms = this._gl;
        let qs = Ms.UNSIGNED_INT;
        return 15 === ss ? qs = Ms.UNSIGNED_SHORT : 17 === ss || 13 === ss ? qs = Ms.UNSIGNED_INT_24_8 : 14 === ss ? qs = Ms.FLOAT : 18 === ss ? qs = Ms.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === ss && (qs = Ms.UNSIGNED_BYTE), qs
      }
      _setupFramebufferDepthAttachments(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Ys = arguments.length > 5 ? arguments[5] : void 0,
          bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const gs = this._gl;
        Ys = Ys ?? (ss ? 13 : 14);
        const vs = this._getInternalFormatFromDepthTextureFormat(Ys, Ms, ss);
        return ss && Ms ? this._createRenderBuffer(qs, Ps, as, gs.DEPTH_STENCIL, vs, bs ? -1 : gs.DEPTH_STENCIL_ATTACHMENT) : Ms ? this._createRenderBuffer(qs, Ps, as, vs, vs, bs ? -1 : gs.DEPTH_ATTACHMENT) : ss ? this._createRenderBuffer(qs, Ps, as, vs, vs, bs ? -1 : gs.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(ss, Ms, qs, Ps, as, Ys) {
        let bs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const gs = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(gs, ss, Ms, qs, Ps, as, Ys, bs)
      }
      _updateRenderBuffer(ss, Ms, qs, Ps, as, Ys, bs) {
        let gs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const vs = this._gl;
        return vs.bindRenderbuffer(vs.RENDERBUFFER, ss), Ps > 1 && vs.renderbufferStorageMultisample ? vs.renderbufferStorageMultisample(vs.RENDERBUFFER, Ps, Ys, Ms, qs) : vs.renderbufferStorage(vs.RENDERBUFFER, as, Ms, qs), -1 !== bs && vs.framebufferRenderbuffer(vs.FRAMEBUFFER, bs, vs.RENDERBUFFER, ss), gs && vs.bindRenderbuffer(vs.RENDERBUFFER, null), ss
      }
      _releaseTexture(ss) {
        this._deleteTexture(ss._hardwareTexture), this.unbindAllTextures();
        const Ms = this._internalTexturesCache.indexOf(ss); - 1 !== Ms && this._internalTexturesCache.splice(Ms, 1), ss._lodTextureHigh && ss._lodTextureHigh.dispose(), ss._lodTextureMid && ss._lodTextureMid.dispose(), ss._lodTextureLow && ss._lodTextureLow.dispose(), ss._irradianceTexture && ss._irradianceTexture.dispose()
      }
      _deleteTexture(ss) {
        ss?.release()
      }
      _setProgram(ss) {
        this._currentProgram !== ss && ((0, as.q)(ss, this._gl), this._currentProgram = ss)
      }
      bindSamplers(ss) {
        const Ms = ss.getPipelineContext();
        this._setProgram(Ms.program);
        const qs = ss.getSamplers();
        for (let Ps = 0; Ps < qs.length; Ps++) {
          const Ms = ss.getUniform(qs[Ps]);
          Ms && (this._boundUniforms[Ps] = Ms)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          as = !1;
        const Ys = Ms && Ms._associatedChannel > -1;
        qs && Ys && (this._activeChannel = Ms._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== Ms || Ps) {
          if (this._activateCurrentTexture(), Ms && Ms.isMultiview) throw gs.e.Error(["_bindTextureDirectly called with a multiview texture!", ss, Ms]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(ss, Ms?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = Ms, Ms && (Ms._associatedChannel = this._activeChannel)
        } else qs && (as = !0, this._activateCurrentTexture());
        return Ys && !qs && this._bindSamplerUniformToChannel(Ms._associatedChannel, this._activeChannel), as
      }
      _bindTexture(ss, Ms, qs) {
        if (void 0 === ss) return;
        Ms && (Ms._associatedChannel = ss), this._activeChannel = ss;
        const Ps = Ms ? this._getTextureTarget(Ms) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(Ps, Ms)
      }
      unbindAllTextures() {
        for (let ss = 0; ss < this._maxSimultaneousTextures; ss++) this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.tO > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(ss, Ms, qs, Ps) {
        void 0 !== ss && (Ms && (this._boundUniforms[ss] = Ms), this._setTexture(ss, qs))
      }
      _bindSamplerUniformToChannel(ss, Ms) {
        const qs = this._boundUniforms[ss];
        qs && qs._currentState !== Ms && (this._gl.uniform1i(qs, Ms), qs._currentState = Ms)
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
      _setTexture(ss, Ms) {
        let qs, Ps = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Ms) return null != this._boundTexturesCache[ss] && (this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.tO > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (Ms.video) {
          this._activeChannel = ss;
          const qs = Ms.getInternalTexture();
          qs && (qs._associatedChannel = ss), Ms.update()
        } else if (4 === Ms.delayLoadState) return Ms.delayLoad(), !1;
        qs = as ? Ms.depthStencilTexture : Ms.isReady() ? Ms.getInternalTexture() : Ms.isCube ? this.emptyCubeTexture : Ms.is3D ? this.emptyTexture3D : Ms.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !Ps && qs && (qs._associatedChannel = ss);
        let Ys = !0;
        this._boundTexturesCache[ss] === qs && (Ps || this._bindSamplerUniformToChannel(qs._associatedChannel, ss), Ys = !1), this._activeChannel = ss;
        const bs = this._getTextureTarget(qs);
        if (Ys && this._bindTextureDirectly(bs, qs, Ps), qs && !qs.isMultiview) {
          if (qs.isCube && qs._cachedCoordinatesMode !== Ms.coordinatesMode) {
            qs._cachedCoordinatesMode = Ms.coordinatesMode;
            const ss = 3 !== Ms.coordinatesMode && 5 !== Ms.coordinatesMode ? 1 : 0;
            Ms.wrapU = ss, Ms.wrapV = ss
          }
          qs._cachedWrapU !== Ms.wrapU && (qs._cachedWrapU = Ms.wrapU, this._setTextureParameterInteger(bs, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Ms.wrapU), qs)), qs._cachedWrapV !== Ms.wrapV && (qs._cachedWrapV = Ms.wrapV, this._setTextureParameterInteger(bs, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Ms.wrapV), qs)), qs.is3D && qs._cachedWrapR !== Ms.wrapR && (qs._cachedWrapR = Ms.wrapR, this._setTextureParameterInteger(bs, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Ms.wrapR), qs)), this._setAnisotropicLevel(bs, qs, Ms.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(ss, Ms, qs, Ps) {
        if (void 0 !== ss && Ms) {
          this._textureUnits && this._textureUnits.length === qs.length || (this._textureUnits = new Int32Array(qs.length));
          for (let Ms = 0; Ms < qs.length; Ms++) {
            const Ps = qs[Ms].getInternalTexture();
            Ps ? (this._textureUnits[Ms] = ss + Ms, Ps._associatedChannel = ss + Ms) : this._textureUnits[Ms] = -1
          }
          this._gl.uniform1iv(Ms, this._textureUnits);
          for (let ss = 0; ss < qs.length; ss++) this._setTexture(this._textureUnits[ss], qs[ss], !0)
        }
      }
      _setAnisotropicLevel(ss, Ms, qs) {
        const Ps = this._caps.textureAnisotropicFilterExtension;
        11 !== Ms.samplingMode && 3 !== Ms.samplingMode && 2 !== Ms.samplingMode && (qs = 1), Ps && Ms._cachedAnisotropicFilteringLevel !== qs && (this._setTextureParameterFloat(ss, Ps.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(qs, this._caps.maxAnisotropy), Ms), Ms._cachedAnisotropicFilteringLevel = qs)
      }
      _setTextureParameterFloat(ss, Ms, qs, Ps) {
        this._bindTextureDirectly(ss, Ps, !0, !0), this._gl.texParameterf(ss, Ms, qs)
      }
      _setTextureParameterInteger(ss, Ms, qs, Ps) {
        Ps && this._bindTextureDirectly(ss, Ps, !0, !0), this._gl.texParameteri(ss, Ms, qs)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let ss = 0; ss < this._caps.maxVertexAttribs; ss++) this.disableAttributeByIndex(ss)
        } else
          for (let ss = 0, Ms = this._vertexAttribArraysEnabled.length; ss < Ms; ss++) ss >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[ss] || this.disableAttributeByIndex(ss)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, vs.j)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, as.z)(this._gl)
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
        const Ms = this._gl;
        for (; Ms.getError() !== Ms.NO_ERROR;);
        let qs = !0;
        const Ps = Ms.createTexture();
        Ms.bindTexture(Ms.TEXTURE_2D, Ps), Ms.texImage2D(Ms.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(ss), 1, 1, 0, Ms.RGBA, this._getWebGLTextureType(ss), null), Ms.texParameteri(Ms.TEXTURE_2D, Ms.TEXTURE_MIN_FILTER, Ms.NEAREST), Ms.texParameteri(Ms.TEXTURE_2D, Ms.TEXTURE_MAG_FILTER, Ms.NEAREST);
        const as = Ms.createFramebuffer();
        Ms.bindFramebuffer(Ms.FRAMEBUFFER, as), Ms.framebufferTexture2D(Ms.FRAMEBUFFER, Ms.COLOR_ATTACHMENT0, Ms.TEXTURE_2D, Ps, 0);
        const Ys = Ms.checkFramebufferStatus(Ms.FRAMEBUFFER);
        if (qs = qs && Ys === Ms.FRAMEBUFFER_COMPLETE, qs = qs && Ms.getError() === Ms.NO_ERROR, qs && (Ms.clear(Ms.COLOR_BUFFER_BIT), qs = qs && Ms.getError() === Ms.NO_ERROR), qs) {
          Ms.bindFramebuffer(Ms.FRAMEBUFFER, null);
          const ss = Ms.RGBA,
            Ps = Ms.UNSIGNED_BYTE,
            as = new Uint8Array(4);
          Ms.readPixels(0, 0, 1, 1, ss, Ps, as), qs = qs && Ms.getError() === Ms.NO_ERROR
        }
        for (Ms.deleteTexture(Ps), Ms.deleteFramebuffer(as), Ms.bindFramebuffer(Ms.FRAMEBUFFER, null); !qs && Ms.getError() !== Ms.NO_ERROR;);
        return qs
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = Ms ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (ss) {
          case 0:
            qs = this._gl.ALPHA;
            break;
          case 1:
            qs = this._gl.LUMINANCE;
            break;
          case 2:
            qs = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            qs = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            qs = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            qs = Ms ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            qs = Ms ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (ss) {
          case 8:
            qs = this._gl.RED_INTEGER;
            break;
          case 9:
            qs = this._gl.RG_INTEGER;
            break;
          case 10:
            qs = this._gl.RGB_INTEGER;
            break;
          case 11:
            qs = this._gl.RGBA_INTEGER
        }
        return qs
      }
      _getRGBABufferInternalSizedFormat(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== Ms) switch (Ms) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return qs ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (ss) {
          case 3:
            switch (Ms) {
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
            switch (Ms) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return qs ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return qs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (Ms) {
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
            switch (Ms) {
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
            switch (Ms) {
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
            switch (Ms) {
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
            switch (Ms) {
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
            switch (Ms) {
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
            switch (Ms) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return qs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(ss, Ms, qs, Ps) {
        let as = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const vs = as ? 4 : 3,
          Fs = as ? this._gl.RGBA : this._gl.RGB,
          zs = qs * Ps * vs;
        if (bs) {
          if (bs.length < zs) return gs.e.Error(`Data buffer is too small to store the read pixels (${bs.length} should be more than ${zs})`), Promise.resolve(bs)
        } else bs = new Uint8Array(zs);
        return Ys && this.flushFramebuffer(), this._gl.readPixels(ss, Ms, qs, Ps, Fs, this._gl.UNSIGNED_BYTE, bs), Promise.resolve(bs)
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
          const ss = Ys.d._CreateCanvas(1, 1),
            Ms = ss.getContext("webgl") || ss.getContext("experimental-webgl");
          this._IsSupported = null != Ms && !!globalThis.WebGLRenderingContext
        } catch (ss) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const ss = Ys.d._CreateCanvas(1, 1),
            Ms = ss.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || ss.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !Ms
        } catch (ss) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    Us._TempClearColorUint32 = new Uint32Array(4), Us._TempClearColorInt32 = new Int32Array(4), Us._TempClearColorFloat32 = new Float32Array(4), Us.ExceptionList = [{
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
    }], Us._ConcatenateShader = is.e, Us._IsSupported = null, Us._HasMajorPerformanceCaveat = null
  },
  43726: (ss, Ms, qs) => {
    var Ps;
    qs.d(Ms, {
        d: () => as
      }),
      function(ss) {
        ss[ss.PointerMove = 0] = "PointerMove", ss[ss.PointerDown = 1] = "PointerDown", ss[ss.PointerUp = 2] = "PointerUp"
      }(Ps || (Ps = {}));
    class as {}
    as.DOM_DELTA_PIXEL = 0, as.DOM_DELTA_LINE = 1, as.DOM_DELTA_PAGE = 2
  },
  43723: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      e: () => Ys,
      g: () => as
    });
    class Ps {}
    Ps.KEYDOWN = 1, Ps.KEYUP = 2;
    class as {
      constructor(ss, Ms) {
        this.type = ss, this.event = Ms
      }
    }
    class Ys extends as {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(ss) {
        this.skipOnKeyboardObservable = ss
      }
      constructor(ss, Ms) {
        super(ss, Ms), this.type = ss, this.event = Ms, this.skipOnKeyboardObservable = !1
      }
    }
  },
  43720: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      i: () => bs,
      l: () => gs
    });
    var Ps = qs(40067);
    class as {}
    as.POINTERDOWN = 1, as.POINTERUP = 2, as.POINTERMOVE = 4, as.POINTERWHEEL = 8, as.POINTERPICK = 16, as.POINTERTAP = 32, as.POINTERDOUBLETAP = 64;
    class Ys {
      constructor(ss, Ms) {
        this.type = ss, this.event = Ms
      }
    }
    class bs extends Ys {
      constructor(ss, Ms, qs, as) {
        super(ss, Ms), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new Ps.k(qs, as)
      }
    }
    class gs extends Ys {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(ss, Ms), this._pickInfo = qs, this._inputManager = Ps
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  43736: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    class Ps {
      static CompareLightsPriority(ss, Ms) {
        return ss.shadowEnabled !== Ms.shadowEnabled ? (Ms.shadowEnabled ? 1 : 0) - (ss.shadowEnabled ? 1 : 0) : Ms.renderPriority - ss.renderPriority
      }
    }
    Ps.FALLOFF_DEFAULT = 0, Ps.FALLOFF_PHYSICAL = 1, Ps.FALLOFF_GLTF = 2, Ps.FALLOFF_STANDARD = 3, Ps.LIGHTMAP_DEFAULT = 0, Ps.LIGHTMAP_SPECULAR = 1, Ps.LIGHTMAP_SHADOWSONLY = 2, Ps.INTENSITYMODE_AUTOMATIC = 0, Ps.INTENSITYMODE_LUMINOUSPOWER = 1, Ps.INTENSITYMODE_LUMINOUSINTENSITY = 2, Ps.INTENSITYMODE_ILLUMINANCE = 3, Ps.INTENSITYMODE_LUMINANCE = 4, Ps.LIGHTTYPEID_POINTLIGHT = 0, Ps.LIGHTTYPEID_DIRECTIONALLIGHT = 1, Ps.LIGHTTYPEID_SPOTLIGHT = 2, Ps.LIGHTTYPEID_HEMISPHERICLIGHT = 3, Ps.LIGHTTYPEID_RECT_AREALIGHT = 4, Ps.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  43358: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs
    });
    var Ps, as = qs(40093),
      Ys = qs(43360);
    ! function(ss) {
      ss[ss.Unknown = 0] = "Unknown", ss[ss.Url = 1] = "Url", ss[ss.Temp = 2] = "Temp", ss[ss.Raw = 3] = "Raw", ss[ss.Dynamic = 4] = "Dynamic", ss[ss.RenderTarget = 5] = "RenderTarget", ss[ss.MultiRenderTarget = 6] = "MultiRenderTarget", ss[ss.Cube = 7] = "Cube", ss[ss.CubeRaw = 8] = "CubeRaw", ss[ss.CubePrefiltered = 9] = "CubePrefiltered", ss[ss.Raw3D = 10] = "Raw3D", ss[ss.Raw2DArray = 11] = "Raw2DArray", ss[ss.DepthStencil = 12] = "DepthStencil", ss[ss.CubeRawRGBD = 13] = "CubeRawRGBD", ss[ss.Depth = 14] = "Depth", ss[ss.External = 15] = "External"
    }(Ps || (Ps = {}));
    class bs extends Ys.b {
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
      hB() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new as.d, this.onErrorObservable = new as.d, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = ss, this._source = Ms, this._uniqueId = bs._Counter++, qs || (this._hardwareTexture = ss._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, ss, Ms, qs), this.width = ss, this.height = Ms, this.depth = qs, this.baseWidth = ss, this.baseHeight = Ms, this.baseDepth = qs, this._size = ss * Ms * qs
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const ss = this.onRebuildCallback(this),
            Ms = Ms => {
              Ms._swapAndDie(this, !1), this.isReady = ss.isReady
            };
          return void(ss.isAsync ? ss.proxy.then(Ms) : Ms(ss.proxy))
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
                const Ms = this._bufferViewArray[ss];
                Ms && this._engine.updateRawTexture(this, Ms, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, ss)
              }
            this.isReady = !0;
            break;
          case 10:
            ss = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), ss._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (ss = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), ss._swapAndDie(this, !1), this._bufferViewArray)
              for (let ss = 0; ss < this._bufferViewArray.length; ss++) {
                const Ms = this._bufferViewArray[ss];
                Ms && this._engine.updateRawTexture2DArray(this, Ms, this.format, this.invertY, this._compression, this.type, ss)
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
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(ss._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), ss._hardwareTexture = this._hardwareTexture, ss._setUniqueId(bs._Counter++), Ms && (ss._isRGBD = this._isRGBD), this._lodTextureHigh && (ss._lodTextureHigh && ss._lodTextureHigh.dispose(), ss._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (ss._lodTextureMid && ss._lodTextureMid.dispose(), ss._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (ss._lodTextureLow && ss._lodTextureLow.dispose(), ss._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (ss._irradianceTexture && ss._irradianceTexture.dispose(), ss._irradianceTexture = this._irradianceTexture);
        const qs = this._engine.getLoadedTexturesCache();
        let Ps = qs.indexOf(this); - 1 !== Ps && qs.splice(Ps, 1), Ps = qs.indexOf(ss), -1 === Ps && qs.push(ss)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    bs._Counter = 0
  },
  43466: (ss, Ms, qs) => {
    function Ps(ss) {
      return 13 === ss || 14 === ss || 15 === ss || 16 === ss || 17 === ss || 18 === ss || 19 === ss
    }

    function as(ss) {
      return 8 === ss || 9 === ss || 10 === ss || 11 === ss
    }

    function Ys(ss) {
      return 0 === ss || 5 === ss || 7 === ss || 11 === ss
    }

    function bs(ss) {
      return 13 === ss || 17 === ss || 18 === ss || 19 === ss
    }
    qs.d(Ms, {
      b: () => bs,
      e: () => Ps,
      h: () => as,
      j: () => Ys
    })
  },
  43360: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    class Ps {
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
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = ss, this._cachedWrapV = Ms, this._cachedWrapR = qs, this._cachedAnisotropicFilteringLevel = Ps, this.samplingMode = as, this._comparisonFunction = Ys, this
      }
      compareSampler(ss) {
        return this._cachedWrapU === ss._cachedWrapU && this._cachedWrapV === ss._cachedWrapV && this._cachedWrapR === ss._cachedWrapR && this._cachedAnisotropicFilteringLevel === ss._cachedAnisotropicFilteringLevel && this.samplingMode === ss.samplingMode && this._comparisonFunction === ss._comparisonFunction && this._useMipMaps === ss._useMipMaps
      }
    }
  },
  43660: (ss, Ms, qs) => {
    function Ps(ss) {
      ss.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  43440: (ss, Ms, qs) => {
    function Ps(ss) {
      return void 0 === ss.getPipelineContext
    }
    qs.d(Ms, {
      d: () => Ps
    })
  },
  43863: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    var Ps = qs(43419);
    class as {
      static GetEffect(ss) {
        return void 0 === ss.getPipelineContext ? ss.effect : ss
      }
      constructor(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = ss.createDrawContext(), Ms && (this.materialContext = ss.createMaterialContext())
      }
      setEffect(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        qs || this.effect === ss || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = ss, void 0 !== Ms && (this.defines = Ms), qs && this.drawContext?.reset()
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const Ms = this.effect;
          ss ? Ms.dispose() : Ps.c.SetImmediate((() => {
            Ms.hB().onEndFrameObservable.addOnce((() => {
              Ms.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  43386: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Xs,
      f: () => os,
      i: () => Fs,
      j: () => zs
    });
    var Ps = qs(43395),
      as = qs(43402),
      Ys = qs(43379),
      bs = qs(41789),
      gs = qs(43413),
      vs = qs(43404);

    function Fs(ss, Ms) {
      return (0, as.C)(Ms).cachedPipelines[ss]
    }

    function zs(ss) {
      const Ms = ss._name,
        qs = ss.context;
      if (Ms && qs) {
        const ss = (0, as.C)(qs),
          Ps = ss.cachedPipelines[Ms];
        Ps?.dispose(), delete ss.cachedPipelines[Ms]
      }
    }

    function Xs(ss, Ms, qs, as, Ys, bs, vs) {
      let Fs, zs;
      const Xs = (0, Ps.j)() ? bs?.getHostDocument() : null;
      Fs = "string" === typeof Ms ? Ms : "string" === typeof Ms.vertexSource ? "source:" + Ms.vertexSource : "string" === typeof Ms.vertexElement ? Xs?.getElementById(Ms.vertexElement) || Ms.vertexElement : Ms.vertex || Ms, zs = "string" === typeof Ms ? Ms : "string" === typeof Ms.fragmentSource ? "source:" + Ms.fragmentSource : "string" === typeof Ms.fragmentElement ? Xs?.getElementById(Ms.fragmentElement) || Ms.fragmentElement : Ms.fragment || Ms;
      const os = [void 0, void 0],
        Bs = () => {
          if (os[0] && os[1]) {
            const [Ps, Fs] = os;
            (0, gs.f)(ss), (0, gs.k)(Ps, ss, ((Ps, zs) => {
              vs && (vs._vertexSourceCodeBeforeMigration = zs), qs && (Ps = qs("vertex", Ps)), ss.isFragment = !0, (0, gs.k)(Fs, ss, ((bs, Fs) => {
                vs && (vs._fragmentSourceCodeBeforeMigration = Fs), qs && (bs = qs("fragment", bs));
                const zs = (0, gs.e)(Ps, bs, ss);
                ss = null;
                const Xs = function(ss, Ms, qs, Ps) {
                  if (qs) {
                    return {
                      vertexSourceCode: (1 === Ps ? "//" : "") + "#define SHADER_NAME vertex:" + (qs.vertexElement || qs.vertex || qs.spectorName || qs) + "\n" + ss,
                      fragmentSourceCode: (1 === Ps ? "//" : "") + "#define SHADER_NAME fragment:" + (qs.fragmentElement || qs.fragment || qs.spectorName || qs) + "\n" + Ms
                    }
                  }
                  return {
                    vertexSourceCode: ss,
                    fragmentSourceCode: Ms
                  }
                }(zs.vertexCode, zs.fragmentCode, Ms, Ys);
                as?.(Xs.vertexSourceCode, Xs.fragmentSourceCode)
              }), bs)
            }), bs)
          }
        };
      ds(Fs, "Vertex", "", (ss => {
        vs && (vs._rawVertexSourceCode = ss), os[0] = ss, Bs()
      }), Ys), ds(zs, "Fragment", "Pixel", (ss => {
        vs && (vs._rawFragmentSourceCode = ss), os[1] = ss, Bs()
      }), Ys)
    }

    function ds(ss, Ms, qs, as, bs, gs) {
      if ("undefined" !== typeof HTMLElement && ss instanceof HTMLElement) {
        return void as((0, Ps.b)(ss))
      }
      if ("source:" === ss.substring(0, 7)) return void as(ss.substring(7));
      if ("base64:" === ss.substring(0, 7)) {
        return void as(window.atob(ss.substring(7)))
      }
      const Fs = Ys.e.GetShadersStore(bs);
      if (Fs[ss + Ms + "Shader"]) return void as(Fs[ss + Ms + "Shader"]);
      if (qs && Fs[ss + qs + "Shader"]) return void as(Fs[ss + qs + "Shader"]);
      let zs;
      if (zs = "." === ss[0] || "/" === ss[0] || ss.indexOf("http") > -1 ? ss : Ys.e.GetShadersRepository(bs) + ss, !(gs = gs || vs.i)) throw new Error("loadFileInjection is not defined");
      gs(zs + "." + Ms.toLowerCase() + ".fx", as)
    }
    const os = (ss, Ms, qs, Ps) => {
      try {
        const Ys = ss.context ? (0, as.C)(ss.context) : null;
        Ys && (Ys.disableParallelShaderCompile = ss.disableParallelCompilation);
        const bs = ss.existingPipelineContext || Ms(ss.shaderProcessingContext);
        return bs._name = ss.name, ss.name && Ys && (Ys.cachedPipelines[ss.name] = bs), qs(bs, ss.vertex, ss.fragment, !!ss.createAsRaw, "", "", ss.rebuildRebind, ss.defines, ss.transformFeedbackVaryings, "", (() => {
          Ps(bs, (() => {
            ss.onRenderingStateCompiled?.(bs)
          }))
        })), bs
      } catch (Ys) {
        throw bs.e.Error("Error compiling effect"), Ys
      }
    }
  },
  43372: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs
    });
    var Ps = qs(40093),
      as = qs(41789),
      Ys = qs(43379),
      bs = qs(43386),
      gs = qs(43419);
    class vs {
      static get ShadersRepository() {
        return Ys.e.ShadersRepository
      }
      static set ShadersRepository(ss) {
        Ys.e.ShadersRepository = ss
      }
      get WK() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new Ps.d), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ss, Ms, qs) {
        let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ys = arguments.length > 4 ? arguments[4] : void 0,
          gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Fs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          zs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Xs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          ds = arguments.length > 9 ? arguments[9] : void 0,
          os = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          Bs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          Os = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new Ps.d, this.onErrorObservable = new Ps.d, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = ss, this._key = os;
        const is = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let Ds;
        if (Ms.attributes) {
          const ss = Ms;
          if (this._engine = qs, this._attributesNames = ss.attributes, this._uniformsNames = ss.uniformsNames.concat(ss.samplers), this._samplerList = ss.samplers.slice(), this.defines = ss.defines, this.onError = ss.onError, this.onCompiled = ss.onCompiled, this._fallbacks = ss.fallbacks, this._indexParameters = ss.indexParameters, this._transformFeedbackVaryings = ss.transformFeedbackVaryings || null, this._multiTarget = !!ss.multiTarget, this._shaderLanguage = ss.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!ss.disableParallelShaderCompilation, ss.uniformBuffersNames) {
            this._uniformBuffersNamesList = ss.uniformBuffersNames.slice();
            for (let Ms = 0; Ms < ss.uniformBuffersNames.length; Ms++) this._uniformBuffersNames[ss.uniformBuffersNames[Ms]] = Ms
          }
          this._processFinalCode = ss.processFinalCode ?? null, this._processCodeAfterIncludes = ss.processCodeAfterIncludes ?? void 0, Os = ss.extraInitializationsAsync, Ds = ss.existingPipelineContext
        } else this._engine = Ys, this.defines = null == gs ? "" : gs, this._uniformsNames = qs.concat(as), this._samplerList = as ? as.slice() : [], this._attributesNames = Ms, this._uniformBuffersNamesList = [], this._shaderLanguage = Bs, this.onError = Xs, this.onCompiled = zs, this._indexParameters = ds, this._fallbacks = Fs;
        "WEBGL2" === this._engine.shaderPlatformName && (Ds = (0, bs.i)(is, this._engine._gl) ?? Ds), this._attributeLocationByName = {}, this.uniqueId = vs._UniqueIdSeed++, Ds ? (this._pipelineContext = Ds, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, Os).catch((ss => {
          const Ms = ss?.message ?? String(ss),
            qs = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Ms}`);
          ss && "string" === typeof ss.stack && (qs.stack = `${qs.message}\nCaused by: ${ss.stack}`), this._processCompilationErrors(qs)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.WK || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        Ps && await Ps(), this._processingContext = qs || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const as = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: ss ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: Ys.e.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: Ys.e.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          wbs: this._engine.wbs,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, bs.b)(as, this.name, this._processFinalCode, ((ss, qs) => {
          this._vertexSourceCode = ss, this._fragmentSourceCode = qs, this._prepareEffect(Ms)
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
        return !!this._engine.WK || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      hB() {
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
        this.isReady() ? ss(this) : (this.onCompileObservable.add((Ms => {
          ss(Ms)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(ss) {
        (0, gs.g)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (Ms => {
          this._processCompilationErrors(Ms, ss)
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
            wbs: this._engine.wbs,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(ss, Ms, qs, Ps) {
        this._isReady = !1, this._vertexSourceCodeOverride = ss, this._fragmentSourceCodeOverride = Ms, this.onError = (ss, Ms) => {
          Ps && Ps(Ms)
        }, this.onCompiled = () => {
          const ss = this.hB().scenes;
          if (ss)
            for (let Ms = 0; Ms < ss.length; Ms++) ss[Ms].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(qs)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(ss) {
        if (this._pipelineContext = ss, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let Ms = 0; Ms < this._attributesNames.length; Ms++) {
            const ss = this._attributesNames[Ms];
            this._attributeLocationByName[ss] = this._attributes[Ms]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), vs.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = this._pipelineContext;
        this._isReady = !1;
        try {
          const qs = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            Ps = qs ? null : this.defines,
            as = qs ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            Ys = qs ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            gs = this._engine;
          this._pipelineContext = (0, bs.f)({
            existingPipelineContext: ss ? Ms : null,
            vertex: as,
            fragment: Ys,
            context: "WEBGL2" === gs.shaderPlatformName || "WEBGL1" === gs.shaderPlatformName ? gs._gl : void 0,
            rebuildRebind: (ss, Ms, qs, Ps) => this._rebuildProgram(ss, Ms, qs, Ps),
            defines: Ps,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: qs,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: qs => {
              Ms && !ss && this._engine._deletePipelineContext(Ms), qs && this._onRenderingStateCompiled(qs)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(Ms)
        } catch (qs) {
          this._processCompilationErrors(qs, Ms)
        }
      }
      _getShaderCodeAndErrorLine(ss, Ms, qs) {
        const Ps = qs ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let as = null;
        if (Ms && ss) {
          const Ys = Ms.match(Ps);
          if (Ys && 2 === Ys.length) {
            const Ms = parseInt(Ys[1]),
              Ps = ss.split("\n", -1);
            Ps.length >= Ms && (as = `Offending line [${Ms}] in ${qs?"fragment":"vertex"} code: ${Ps[Ms-1]}`)
          }
        }
        return [ss, as]
      }
      _processCompilationErrors(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof ss?.stack ? ss.stack : ss?.message ?? String(ss);
        const qs = this._attributesNames,
          Ps = this._fallbacks;
        if (as.e.Error("Unable to compile effect:"), as.e.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), as.e.Error(`Attributes: ${qs.join(" ")}`), as.e.Error("Defines:\n" + this.defines), vs.LogShaderCodeOnCompilationError) {
          let ss, Ms = null,
            qs = null;
          this._pipelineContext?._getVertexShaderCode() && ([ss, Ms] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), ss && (as.e.Error("Vertex code:"), as.e.Error(ss))), this._pipelineContext?._getFragmentShaderCode() && ([ss, qs] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), ss && (as.e.Error("Fragment code:"), as.e.Error(ss))), Ms && as.e.Error(Ms), qs && as.e.Error(qs)
        }
        as.e.Error("Error: " + this._compilationError);
        const Ys = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        Ms && (this._pipelineContext = Ms, this._isReady = !0, Ys()), Ps ? (this._pipelineContext = null, Ps.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, as.e.Error("Trying next fallback."), this.defines = Ps.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, Ys(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, Ms || Ys())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(ss, Ms) {
        this._engine._bindTexture(this._samplers[ss], Ms, ss)
      }
      setTexture(ss, Ms) {
        this._engine.setTexture(this._samplers[ss], this._uniforms[ss], Ms, ss)
      }
      setTextureArray(ss, Ms) {
        const qs = ss + "Ex";
        if (-1 === this._samplerList.indexOf(qs + "0")) {
          const Ps = this._samplerList.indexOf(ss);
          for (let ss = 1; ss < Ms.length; ss++) {
            const Ms = qs + (ss - 1).toString();
            this._samplerList.splice(Ps + ss, 0, Ms)
          }
          let as = 0;
          for (const ss of this._samplerList) this._samplers[ss] = as, as += 1
        }
        this._engine.setTextureArray(this._samplers[ss], this._uniforms[ss], Ms, ss)
      }
      bindUniformBuffer(ss, Ms) {
        const qs = this._uniformBuffersNames[Ms];
        void 0 === qs || vs._BaseCache[qs] === ss && this._engine._features.useUBOBindingCache || (vs._BaseCache[qs] = ss, this._engine.bindUniformBufferBase(ss, qs, Ms))
      }
      bindUniformBlock(ss, Ms) {
        this._engine.bindUniformBlock(this._pipelineContext, ss, Ms)
      }
      setInt(ss, Ms) {
        return this._pipelineContext.setInt(ss, Ms), this
      }
      setInt2(ss, Ms, qs) {
        return this._pipelineContext.setInt2(ss, Ms, qs), this
      }
      setInt3(ss, Ms, qs, Ps) {
        return this._pipelineContext.setInt3(ss, Ms, qs, Ps), this
      }
      setInt4(ss, Ms, qs, Ps, as) {
        return this._pipelineContext.setInt4(ss, Ms, qs, Ps, as), this
      }
      setIntArray(ss, Ms) {
        return this._pipelineContext.setIntArray(ss, Ms), this
      }
      setIntArray2(ss, Ms) {
        return this._pipelineContext.setIntArray2(ss, Ms), this
      }
      setIntArray3(ss, Ms) {
        return this._pipelineContext.setIntArray3(ss, Ms), this
      }
      setIntArray4(ss, Ms) {
        return this._pipelineContext.setIntArray4(ss, Ms), this
      }
      setUInt(ss, Ms) {
        return this._pipelineContext.setUInt(ss, Ms), this
      }
      setUInt2(ss, Ms, qs) {
        return this._pipelineContext.setUInt2(ss, Ms, qs), this
      }
      setUInt3(ss, Ms, qs, Ps) {
        return this._pipelineContext.setUInt3(ss, Ms, qs, Ps), this
      }
      setUInt4(ss, Ms, qs, Ps, as) {
        return this._pipelineContext.setUInt4(ss, Ms, qs, Ps, as), this
      }
      setUIntArray(ss, Ms) {
        return this._pipelineContext.setUIntArray(ss, Ms), this
      }
      setUIntArray2(ss, Ms) {
        return this._pipelineContext.setUIntArray2(ss, Ms), this
      }
      setUIntArray3(ss, Ms) {
        return this._pipelineContext.setUIntArray3(ss, Ms), this
      }
      setUIntArray4(ss, Ms) {
        return this._pipelineContext.setUIntArray4(ss, Ms), this
      }
      setFloatArray(ss, Ms) {
        return this._pipelineContext.setArray(ss, Ms), this
      }
      setFloatArray2(ss, Ms) {
        return this._pipelineContext.setArray2(ss, Ms), this
      }
      setFloatArray3(ss, Ms) {
        return this._pipelineContext.setArray3(ss, Ms), this
      }
      setFloatArray4(ss, Ms) {
        return this._pipelineContext.setArray4(ss, Ms), this
      }
      setArray(ss, Ms) {
        return this._pipelineContext.setArray(ss, Ms), this
      }
      setArray2(ss, Ms) {
        return this._pipelineContext.setArray2(ss, Ms), this
      }
      setArray3(ss, Ms) {
        return this._pipelineContext.setArray3(ss, Ms), this
      }
      setArray4(ss, Ms) {
        return this._pipelineContext.setArray4(ss, Ms), this
      }
      setMatrices(ss, Ms) {
        return this._pipelineContext.setMatrices(ss, Ms), this
      }
      setMatrix(ss, Ms) {
        return this._pipelineContext.setMatrix(ss, Ms), this
      }
      setMatrix3x3(ss, Ms) {
        return this._pipelineContext.setMatrix3x3(ss, Ms), this
      }
      setMatrix2x2(ss, Ms) {
        return this._pipelineContext.setMatrix2x2(ss, Ms), this
      }
      setFloat(ss, Ms) {
        return this._pipelineContext.setFloat(ss, Ms), this
      }
      setBool(ss, Ms) {
        return this._pipelineContext.setInt(ss, Ms ? 1 : 0), this
      }
      setVector2(ss, Ms) {
        return this._pipelineContext.setVector2(ss, Ms), this
      }
      setFloat2(ss, Ms, qs) {
        return this._pipelineContext.setFloat2(ss, Ms, qs), this
      }
      setVector3(ss, Ms) {
        return this._pipelineContext.setVector3(ss, Ms), this
      }
      setFloat3(ss, Ms, qs, Ps) {
        return this._pipelineContext.setFloat3(ss, Ms, qs, Ps), this
      }
      setVector4(ss, Ms) {
        return this._pipelineContext.setVector4(ss, Ms), this
      }
      setQuaternion(ss, Ms) {
        return this._pipelineContext.setQuaternion(ss, Ms), this
      }
      setFloat4(ss, Ms, qs, Ps, as) {
        return this._pipelineContext.setFloat4(ss, Ms, qs, Ps, as), this
      }
      setColor3(ss, Ms) {
        return this._pipelineContext.setColor3(ss, Ms), this
      }
      setColor4(ss, Ms, qs) {
        return this._pipelineContext.setColor4(ss, Ms, qs), this
      }
      setDirectColor4(ss, Ms) {
        return this._pipelineContext.setDirectColor4(ss, Ms), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (vs.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, bs.j)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        Ms && (Ys.e.GetShadersStore(Ps)[`${ss}PixelShader`] = Ms), qs && (Ys.e.GetShadersStore(Ps)[`${ss}VertexShader`] = qs)
      }
      static ResetCache() {
        vs._BaseCache = {}
      }
    }
    vs.LogShaderCodeOnCompilationError = !0, vs.PersistentMode = !1, vs.AutomaticallyClearCodeCache = !1, vs._UniqueIdSeed = 0, vs._BaseCache = {}, vs.ShadersStore = Ys.e.ShadersStore, vs.IncludesShadersStore = Ys.e.IncludesShadersStore
  },
  43693: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => zs,
      c: () => Ws,
      d: () => Qs
    });
    var Ps = qs(43372),
      as = qs(40067),
      Ys = qs(40110),
      bs = qs(43671);
    const gs = new as.c,
      vs = new as.c,
      Fs = new as.c,
      zs = {
        kN: () => {},
        eyeAtCamera: !0
      };

    function Xs(ss, Ms, qs) {
      const Ps = qs.mbs(),
        as = Ms.mbs();
      for (let Ys = 0; Ys < 16; Ys++) Ps[Ys] = as[Ys];
      return Ps[12] -= ss.x, Ps[13] -= ss.y, Ps[14] -= ss.z, qs.markAsUpdated(), qs
    }

    function ds(ss, Ms, qs) {
      return (0, Ys.i)(Ms, vs), Xs(ss, vs, Fs), (0, Ys.i)(Fs, qs), qs
    }

    function os(ss, Ms, qs) {
      if (!zs.eyeAtCamera) return ds(ss, Ms, qs);
      const Ps = qs.mbs(),
        as = Ms.mbs();
      for (let Ys = 0; Ys < 16; Ys++) Ps[Ys] = as[Ys];
      return Ps[12] = 0, Ps[13] = 0, Ps[14] = 0, qs.markAsUpdated(), qs
    }

    function Bs(ss, Ms, qs, Ps) {
      return (0, Ys.q)(os(ss, Ms, Ps), qs, Ps), Ps
    }

    function Os(ss, Ms, qs, Ps) {
      return (0, Ys.i)(qs, vs), (0, Ys.q)(Ms, vs, Fs), Xs(ss, Fs, vs), os(ss, qs, Fs), (0, Ys.q)(vs, Fs, Ps), Ps
    }

    function is(ss, Ms, qs, Ps, as, bs) {
      return (0, Ys.i)(qs, vs), (0, Ys.q)(Ms, vs, Fs), Xs(ss, Fs, vs), Bs(ss, Ps, as, Fs), (0, Ys.q)(vs, Fs, bs), bs
    }

    function Ds(ss, Ms) {
      const qs = zs.kN();
      if (!qs || gs === Ms) return Ms;
      gs.updateFlag = Ms.updateFlag;
      const Ps = qs.floatingOriginOffset;
      switch (ss) {
        case "world":
          return Xs(Ps, Ms, gs);
        case "view":
          return os(Ps, Ms, gs);
        case "worldView":
          return Os(Ps, Ms, qs.getViewMatrix(), gs);
        case "viewProjection":
          return Bs(Ps, qs.getViewMatrix(), qs.getProjectionMatrix(), gs);
        case "worldViewProjection":
          return is(Ps, Ms, qs.getTransformMatrix(), qs.getViewMatrix(), qs.getProjectionMatrix(), gs);
        default:
          if (ss.startsWith("u_")) {
            const as = ss.toLowerCase();
            if (as.startsWith("u_worldviewprojection")) return is(Ps, Ms, qs.getTransformMatrix(), qs.getViewMatrix(), qs.getProjectionMatrix(), gs);
            if (as.startsWith("u_viewprojection")) return Bs(Ps, qs.getViewMatrix(), qs.getProjectionMatrix(), gs);
            if (as.startsWith("u_worldview")) return Os(Ps, Ms, qs.getViewMatrix(), gs);
            if (as.startsWith("u_world")) return Xs(Ps, Ms, gs);
            if (as.startsWith("u_view")) return os(Ps, Ms, gs)
          }
          return Ms
      }
    }
    const ts = bs.c,
      Gs = Ps.e,
      Zs = ts.prototype._updateMatrixForUniform,
      Us = Ps.e.prototype.setMatrix;

    function Qs() {
      Ps.e.prototype.setMatrix = Us, Gs._setMatrixOverride = void 0, ts.prototype._updateMatrixForUniform = Zs, ts.prototype._updateMatrixForUniformOverride = void 0
    }

    function Ws() {
      Gs.prototype._setMatrixOverride = Us, Gs.prototype.setMatrix = function(ss, Ms) {
        return this._setMatrixOverride(ss, Ds(ss, Ms)), this
      }, ts.prototype._updateMatrixForUniformOverride = Zs, ts.prototype._updateMatrixForUniform = function(ss, Ms) {
        this._updateMatrixForUniformOverride(ss, Ds(ss, Ms))
      }
    }
  },
  43663: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      h: () => as
    });
    var Ps = qs(43660);

    function as(ss, Ms) {
      Ms.WHITEBALANCE && ss.push("whiteBalanceMatrix"), Ms.EXPOSURE && ss.push("exposureLinear"), Ms.CONTRAST && ss.push("contrast"), Ms.COLORGRADING && ss.push("colorTransformSettings"), (Ms.VIGNETTE || Ms.DITHER) && ss.push("vInverseScreenSize"), Ms.VIGNETTE && (ss.push("vignetteSettings1"), ss.push("vignetteSettings2")), Ms.COLORCURVES && (0, Ps.b)(ss), Ms.DITHER && ss.push("ditherIntensity")
    }

    function Ys(ss, Ms) {
      Ms.COLORGRADING && ss.push("txColorTransform")
    }
  },
  43652: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Hs,
      d: () => Is
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(40093),
      bs = qs(40196),
      gs = qs(40101),
      vs = qs(40067);
    const Fs = [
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
      zs = 1e6 / Fs[Fs.length - 1][0],
      Xs = 150;

    function ds(ss, Ms) {
      const qs = Number.isNaN(ss) ? zs : Math.max(ss, zs),
        Ps = (0, gs.Clamp)(1e6 / qs, Fs[0][0], Fs[Fs.length - 1][0]);
      let as = 0,
        Ys = Fs.length - 1;
      for (; Ys - as > 1;) {
        const ss = as + Ys >> 1;
        Fs[ss][0] <= Ps ? as = ss : Ys = ss
      }
      const bs = as,
        [ds, os, Bs, Os] = Fs[bs],
        [is, Ds, ts, Gs] = Fs[bs + 1],
        Zs = (Ps - ds) / (is - ds),
        Us = vs.k.Lerp(new vs.k(os, Bs), new vs.k(Ds, ts), Zs),
        Qs = vs.k.Normalize(new vs.k(1, Os)),
        Ws = vs.k.Normalize(new vs.k(1, Gs)),
        Es = vs.k.Normalize(vs.k.Lerp(Qs, Ws, Zs)),
        cs = (0, gs.Clamp)(Ms, -150, Xs);
      Us.Mzs(Es.scale(cs / 3e3));
      const Ss = 2 * Us.x - 8 * Us.y + 4,
        ps = 3 * Us.x / Ss,
        Hs = 2 * Us.y / Ss;
      return new vs.l(ps / Hs, 1, (1 - ps - Hs) / Hs)
    }
    const os = vs.c.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      Bs = vs.c.Invert(os);

    function Os(ss, Ms) {
      const qs = Ms > 0 ? ss / Ms : 10;
      return (0, gs.Clamp)(qs, .1, 10)
    }

    function is(ss, Ms) {
      const qs = vs.l.TransformNormal(ss, os),
        Ps = vs.l.TransformNormal(Ms, os),
        as = vs.c.FromArray([Os(Ps.x, qs.x), 0, 0, 0, 0, Os(Ps.y, qs.y), 0, 0, 0, 0, Os(Ps.z, qs.z), 0, 0, 0, 0, 1]);
      return os.multiply(as).multiply(Bs)
    }
    const Ds = new vs.l(.95047, 1, 1.08883),
      ts = vs.c.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(is(Ds, ds(6500, 0))),
      Gs = vs.c.Invert(ts),
      Zs = vs.l.TransformNormal(new vs.l(1, 1, 1), ts);
    var Us = qs(43552),
      Qs = qs(43660);
    let Ws = (() => {
      var ss;
      let Ms, qs, Ys, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is = [],
        Ds = [],
        ts = [],
        Gs = [],
        Zs = [],
        Ws = [],
        Es = [],
        cs = [],
        Ss = [],
        ps = [],
        Hs = [],
        Ks = [],
        ns = [],
        Is = [],
        ks = [],
        xs = [],
        Ls = [],
        Ts = [],
        ls = [],
        As = [],
        fs = [],
        Rs = [],
        ys = [],
        Cs = [];
      return ss = class {
        constructor() {
          this._dirty = !0, this._tempColor = new bs.f(0, 0, 0, 0), this._globalCurve = new bs.f(0, 0, 0, 0), this._highlightsCurve = new bs.f(0, 0, 0, 0), this._midtonesCurve = new bs.f(0, 0, 0, 0), this._shadowsCurve = new bs.f(0, 0, 0, 0), this._positiveCurve = new bs.f(0, 0, 0, 0), this._negativeCurve = new bs.f(0, 0, 0, 0), this._globalHue = (0, Ps.m)(this, is, 30), this._globalDensity = ((0, Ps.m)(this, Ds), (0, Ps.m)(this, ts, 0)), this._globalSaturation = ((0, Ps.m)(this, Gs), (0, Ps.m)(this, Zs, 0)), this._globalExposure = ((0, Ps.m)(this, Ws), (0, Ps.m)(this, Es, 0)), this._highlightsHue = ((0, Ps.m)(this, cs), (0, Ps.m)(this, Ss, 30)), this._highlightsDensity = ((0, Ps.m)(this, ps), (0, Ps.m)(this, Hs, 0)), this._highlightsSaturation = ((0, Ps.m)(this, Ks), (0, Ps.m)(this, ns, 0)), this._highlightsExposure = ((0, Ps.m)(this, Is), (0, Ps.m)(this, ks, 0)), this._midtonesHue = ((0, Ps.m)(this, xs), (0, Ps.m)(this, Ls, 30)), this._midtonesDensity = ((0, Ps.m)(this, Ts), (0, Ps.m)(this, ls, 0)), this._midtonesSaturation = ((0, Ps.m)(this, As), (0, Ps.m)(this, fs, 0)), this._midtonesExposure = ((0, Ps.m)(this, Rs), (0, Ps.m)(this, ys, 0)), this._shadowsHue = ((0, Ps.m)(this, Cs), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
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
        _getColorGradingDataToRef(Ms, qs, Ps, as, Ys) {
          null != Ms && (Ms = ss._Clamp(Ms, 0, 360), qs = ss._Clamp(qs, -100, 100), Ps = ss._Clamp(Ps, -100, 100), as = ss._Clamp(as, -100, 100), qs = ss._ApplyColorGradingSliderNonlinear(qs), qs *= .5, as = ss._ApplyColorGradingSliderNonlinear(as), qs < 0 && (qs *= -1, Ms = (Ms + 180) % 360), ss._FromHSBToRef(Ms, qs, 50 + .25 * as, Ys), Ys.scaleToRef(2, Ys), Ys.a = 1 + .01 * Ps)
        }
        static _ApplyColorGradingSliderNonlinear(ss) {
          ss /= 100;
          let Ms = Math.abs(ss);
          return Ms = Math.pow(Ms, 2), ss < 0 && (Ms *= -1), Ms *= 100, Ms
        }
        static _FromHSBToRef(Ms, qs, Ps, as) {
          let Ys = ss._Clamp(Ms, 0, 360);
          const bs = ss._Clamp(qs / 100, 0, 1),
            gs = ss._Clamp(Ps / 100, 0, 1);
          if (0 === bs) as.r = gs, as.g = gs, as.b = gs;
          else {
            Ys /= 60;
            const ss = Math.floor(Ys),
              Ms = Ys - ss,
              qs = gs * (1 - bs),
              Ps = gs * (1 - bs * Ms),
              vs = gs * (1 - bs * (1 - Ms));
            switch (ss) {
              case 0:
                as.r = gs, as.g = vs, as.b = qs;
                break;
              case 1:
                as.r = Ps, as.g = gs, as.b = qs;
                break;
              case 2:
                as.r = qs, as.g = gs, as.b = vs;
                break;
              case 3:
                as.r = qs, as.g = Ps, as.b = gs;
                break;
              case 4:
                as.r = vs, as.g = qs, as.b = gs;
                break;
              default:
                as.r = gs, as.g = qs, as.b = Ps
            }
          }
          as.a = 1
        }
        static _Clamp(ss, Ms, qs) {
          return Math.min(Math.max(ss, Ms), qs)
        }
        clone() {
          return Us.e.Clone((() => new ss), this)
        }
        serialize() {
          return Us.e.Serialize(this)
        }
        _bind(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), ss && (ss.setFloat4(Ms, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), ss.setFloat4(qs, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), ss.setFloat4(Ps, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [(0, as.M)()], qs = [(0, as.M)()], Ys = [(0, as.M)()], gs = [(0, as.M)()], vs = [(0, as.M)()], Fs = [(0, as.M)()], zs = [(0, as.M)()], Xs = [(0, as.M)()], ds = [(0, as.M)()], os = [(0, as.M)()], Bs = [(0, as.M)()], Os = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalHue" in ss,
            get: ss => ss._globalHue,
            set: (ss, Ms) => {
              ss._globalHue = Ms
            }
          },
          metadata: bs
        }, is, Ds), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalDensity" in ss,
            get: ss => ss._globalDensity,
            set: (ss, Ms) => {
              ss._globalDensity = Ms
            }
          },
          metadata: bs
        }, ts, Gs), (0, Ps.i)(null, null, Ys, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalSaturation" in ss,
            get: ss => ss._globalSaturation,
            set: (ss, Ms) => {
              ss._globalSaturation = Ms
            }
          },
          metadata: bs
        }, Zs, Ws), (0, Ps.i)(null, null, gs, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalExposure" in ss,
            get: ss => ss._globalExposure,
            set: (ss, Ms) => {
              ss._globalExposure = Ms
            }
          },
          metadata: bs
        }, Es, cs), (0, Ps.i)(null, null, vs, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsHue" in ss,
            get: ss => ss._highlightsHue,
            set: (ss, Ms) => {
              ss._highlightsHue = Ms
            }
          },
          metadata: bs
        }, Ss, ps), (0, Ps.i)(null, null, Fs, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsDensity" in ss,
            get: ss => ss._highlightsDensity,
            set: (ss, Ms) => {
              ss._highlightsDensity = Ms
            }
          },
          metadata: bs
        }, Hs, Ks), (0, Ps.i)(null, null, zs, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsSaturation" in ss,
            get: ss => ss._highlightsSaturation,
            set: (ss, Ms) => {
              ss._highlightsSaturation = Ms
            }
          },
          metadata: bs
        }, ns, Is), (0, Ps.i)(null, null, Xs, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsExposure" in ss,
            get: ss => ss._highlightsExposure,
            set: (ss, Ms) => {
              ss._highlightsExposure = Ms
            }
          },
          metadata: bs
        }, ks, xs), (0, Ps.i)(null, null, ds, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesHue" in ss,
            get: ss => ss._midtonesHue,
            set: (ss, Ms) => {
              ss._midtonesHue = Ms
            }
          },
          metadata: bs
        }, Ls, Ts), (0, Ps.i)(null, null, os, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesDensity" in ss,
            get: ss => ss._midtonesDensity,
            set: (ss, Ms) => {
              ss._midtonesDensity = Ms
            }
          },
          metadata: bs
        }, ls, As), (0, Ps.i)(null, null, Bs, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesSaturation" in ss,
            get: ss => ss._midtonesSaturation,
            set: (ss, Ms) => {
              ss._midtonesSaturation = Ms
            }
          },
          metadata: bs
        }, fs, Rs), (0, Ps.i)(null, null, Os, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesExposure" in ss,
            get: ss => ss._midtonesExposure,
            set: (ss, Ms) => {
              ss._midtonesExposure = Ms
            }
          },
          metadata: bs
        }, ys, Cs), bs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bs
        })
      })(), ss.PrepareUniforms = Qs.b, ss
    })();

    function Es(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      ss._bind(Ms, qs, Ps, as)
    }
    var cs = qs(43453),
      Ss = qs(43663),
      ps = qs(40115);
    let Hs = (() => {
        var ss;
        let Ms, qs, Fs, os, Bs, Os, Ds, Qs, ps, Hs, Ks, ns, Is, ks, xs, Ls, Ts, ls, As, fs, Rs, ys, Cs, es, hs, Ns, us, Vs, ws = [],
          rs = [],
          ms = [],
          sM = [],
          MM = [],
          qM = [],
          PM = [],
          aM = [],
          YM = [],
          bM = [],
          gM = [],
          vM = [],
          FM = [],
          zM = [],
          XM = [],
          dM = [],
          oM = [],
          BM = [],
          OM = [],
          JM = [],
          iM = [],
          DM = [],
          tM = [],
          GM = [],
          ZM = [],
          UM = [],
          QM = [],
          WM = [],
          EM = [],
          cM = [],
          SM = [],
          pM = [],
          HM = [],
          KM = [],
          nM = [],
          IM = [],
          kM = [],
          xM = [],
          LM = [],
          TM = [],
          lM = [],
          AM = [],
          fM = [],
          RM = [],
          yM = [],
          CM = [],
          eM = [],
          hM = [],
          NM = [],
          uM = [],
          VM = [],
          wM = [],
          rM = [],
          jM = [],
          mM = [],
          sq = [];
        return ss = class {
          constructor() {
            this.colorCurves = (0, Ps.m)(this, ws, new Ws), this._colorCurvesEnabled = ((0, Ps.m)(this, rs), (0, Ps.m)(this, ms, !1)), this._colorGradingTexture = ((0, Ps.m)(this, sM), (0, Ps.m)(this, MM, void 0)), this._colorGradingEnabled = ((0, Ps.m)(this, qM), (0, Ps.m)(this, PM, !1)), this._colorGradingWithGreenDepth = ((0, Ps.m)(this, aM), (0, Ps.m)(this, YM, !0)), this._colorGradingBGR = ((0, Ps.m)(this, bM), (0, Ps.m)(this, gM, !0)), this._exposure = ((0, Ps.m)(this, vM), (0, Ps.m)(this, FM, 1)), this._toneMappingEnabled = ((0, Ps.m)(this, zM), (0, Ps.m)(this, XM, !1)), this._toneMappingType = ((0, Ps.m)(this, dM), (0, Ps.m)(this, oM, ss.TONEMAPPING_STANDARD)), this._contrast = ((0, Ps.m)(this, BM), (0, Ps.m)(this, OM, 1)), this._whiteBalanceEnabled = ((0, Ps.m)(this, JM), (0, Ps.m)(this, iM, !1)), this._temperature = ((0, Ps.m)(this, DM), (0, Ps.m)(this, tM, 6500)), this._tint = ((0, Ps.m)(this, GM), (0, Ps.m)(this, ZM, 0)), this._whiteBalanceMatrix = ((0, Ps.m)(this, UM), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, Ps.m)(this, QM, 0), this.vignetteCenterX = ((0, Ps.m)(this, WM), (0, Ps.m)(this, EM, 0)), this.vignetteCenterY = ((0, Ps.m)(this, cM), (0, Ps.m)(this, SM, 0)), this.vignetteWeight = ((0, Ps.m)(this, pM), (0, Ps.m)(this, HM, 1.5)), this.vignetteColor = ((0, Ps.m)(this, KM), (0, Ps.m)(this, nM, new bs.f(0, 0, 0, 0))), this.vignetteCameraFov = ((0, Ps.m)(this, IM), (0, Ps.m)(this, kM, .5)), this._vignetteBlendMode = ((0, Ps.m)(this, xM), (0, Ps.m)(this, LM, ss.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, Ps.m)(this, TM), (0, Ps.m)(this, lM, !1)), this._ditheringEnabled = ((0, Ps.m)(this, AM), (0, Ps.m)(this, fM, !1)), this._ditheringIntensity = ((0, Ps.m)(this, RM), (0, Ps.m)(this, yM, 1 / 255)), this._skipFinalColorClamp = ((0, Ps.m)(this, CM), (0, Ps.m)(this, eM, !1)), this._applyByPostProcess = ((0, Ps.m)(this, hM), (0, Ps.m)(this, NM, !1)), this._isEnabled = ((0, Ps.m)(this, uM), (0, Ps.m)(this, VM, !0)), this.outputTextureWidth = ((0, Ps.m)(this, wM), (0, Ps.m)(this, rM, 0)), this.outputTextureHeight = ((0, Ps.m)(this, jM), (0, Ps.m)(this, mM, 0)), this.onUpdateParameters = ((0, Ps.m)(this, sq), new Ys.d)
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
            ss = Number.isNaN(ss) ? zs : Math.max(ss, zs), this._temperature !== ss && (this._temperature = ss, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(ss) {
            ss = (0, gs.Clamp)(ss, -150, Xs), this._tint !== ss && (this._tint = ss, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(ss, Ms) {
              const qs = is(ds(ss, Ms), Zs),
                Ps = ts.multiply(qs).multiply(Gs);
              return vs.c.GetAsMatrix3x3(Ps)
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
          prepareDefines(Ms) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return Ms.WHITEBALANCE = !1, Ms.VIGNETTE = !1, Ms.TONEMAPPING = 0, Ms.CONTRAST = !1, Ms.EXPOSURE = !1, Ms.COLORCURVES = !1, Ms.COLORGRADING = !1, Ms.COLORGRADING3D = !1, Ms.DITHER = !1, Ms.IMAGEPROCESSING = !1, Ms.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(Ms.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (Ms.WHITEBALANCE = this._whiteBalanceEnabled, Ms.VIGNETTE = this.vignetteEnabled, Ms.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === ss._VIGNETTEMODE_MULTIPLY, Ms.VIGNETTEBLENDMODEOPAQUE = !Ms.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case ss.TONEMAPPING_KHR_PBR_NEUTRAL:
                Ms.TONEMAPPING = 3;
                break;
              case ss.TONEMAPPING_ACES:
                Ms.TONEMAPPING = 2;
                break;
              default:
                Ms.TONEMAPPING = 1
            } else Ms.TONEMAPPING = 0;
            Ms.CONTRAST = 1 !== this.contrast, Ms.EXPOSURE = 1 !== this.exposure, Ms.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, Ms.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, Ms.COLORGRADING ? Ms.COLORGRADING3D = this.colorGradingTexture.is3D : Ms.COLORGRADING3D = !1, Ms.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, Ms.SAMPLER3DBGRMAP = this.colorGradingBGR, Ms.DITHER = this._ditheringEnabled, Ms.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, Ms.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, Ms.IMAGEPROCESSING = Ms.WHITEBALANCE || Ms.VIGNETTE || !!Ms.TONEMAPPING || Ms.CONTRAST || Ms.EXPOSURE || Ms.COLORCURVES || Ms.COLORGRADING || Ms.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(ss, Ms) {
            if (this._whiteBalanceEnabled && ss.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && Es(this.colorCurves, ss), this._vignetteEnabled || this._ditheringEnabled) {
              const qs = 1 / (this.outputTextureWidth || ss.hB().getRenderWidth()),
                Ps = 1 / (this.outputTextureHeight || ss.hB().getRenderHeight());
              if (ss.setFloat2("vInverseScreenSize", qs, Ps), this._ditheringEnabled && ss.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const as = null != Ms ? Ms : Ps / qs;
                let Ys = Math.tan(.5 * this.vignetteCameraFov),
                  bs = Ys * as;
                const gs = Math.sqrt(bs * Ys);
                bs = (0, cs.g)(bs, gs, this.vignetteStretch), Ys = (0, cs.g)(Ys, gs, this.vignetteStretch), ss.setFloat4("vignetteSettings1", bs, Ys, -bs * this.vignetteCenterX, -Ys * this.vignetteCenterY);
                const vs = -2 * this.vignetteWeight;
                ss.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, vs)
              }
            }
            if (ss.setFloat("exposureLinear", this.exposure), ss.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              ss.setTexture("txColorTransform", this.colorGradingTexture);
              const Ms = this.colorGradingTexture.getSize().height;
              ss.setFloat4("colorTransformSettings", (Ms - 1) / Ms, .5 / Ms, Ms, this.colorGradingTexture.level)
            }
          }
          clone() {
            return Us.e.Clone((() => new ss), this)
          }
          serialize() {
            return Us.e.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Ms = [(0, as.n)()], qs = [(0, as.M)()], Fs = [(0, as.G)("colorGradingTexture")], os = [(0, as.M)()], Bs = [(0, as.M)()], Os = [(0, as.M)()], Ds = [(0, as.M)()], Qs = [(0, as.M)()], ps = [(0, as.M)()], Hs = [(0, as.M)()], Ks = [(0, as.M)()], ns = [(0, as.M)()], Is = [(0, as.M)()], ks = [(0, as.M)()], xs = [(0, as.M)()], Ls = [(0, as.M)()], Ts = [(0, as.M)()], ls = [(0, as.s)()], As = [(0, as.M)()], fs = [(0, as.M)()], Rs = [(0, as.M)()], ys = [(0, as.M)()], Cs = [(0, as.M)()], es = [(0, as.M)()], hs = [(0, as.M)()], Ns = [(0, as.M)()], us = [(0, as.M)()], Vs = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: ss => "colorCurves" in ss,
              get: ss => ss.colorCurves,
              set: (ss, Ms) => {
                ss.colorCurves = Ms
              }
            },
            metadata: Ys
          }, ws, rs), (0, Ps.i)(null, null, qs, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorCurvesEnabled" in ss,
              get: ss => ss._colorCurvesEnabled,
              set: (ss, Ms) => {
                ss._colorCurvesEnabled = Ms
              }
            },
            metadata: Ys
          }, ms, sM), (0, Ps.i)(null, null, Fs, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingTexture" in ss,
              get: ss => ss._colorGradingTexture,
              set: (ss, Ms) => {
                ss._colorGradingTexture = Ms
              }
            },
            metadata: Ys
          }, MM, qM), (0, Ps.i)(null, null, os, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingEnabled" in ss,
              get: ss => ss._colorGradingEnabled,
              set: (ss, Ms) => {
                ss._colorGradingEnabled = Ms
              }
            },
            metadata: Ys
          }, PM, aM), (0, Ps.i)(null, null, Bs, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingWithGreenDepth" in ss,
              get: ss => ss._colorGradingWithGreenDepth,
              set: (ss, Ms) => {
                ss._colorGradingWithGreenDepth = Ms
              }
            },
            metadata: Ys
          }, YM, bM), (0, Ps.i)(null, null, Os, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingBGR" in ss,
              get: ss => ss._colorGradingBGR,
              set: (ss, Ms) => {
                ss._colorGradingBGR = Ms
              }
            },
            metadata: Ys
          }, gM, vM), (0, Ps.i)(null, null, Ds, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: ss => "_exposure" in ss,
              get: ss => ss._exposure,
              set: (ss, Ms) => {
                ss._exposure = Ms
              }
            },
            metadata: Ys
          }, FM, zM), (0, Ps.i)(null, null, Qs, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_toneMappingEnabled" in ss,
              get: ss => ss._toneMappingEnabled,
              set: (ss, Ms) => {
                ss._toneMappingEnabled = Ms
              }
            },
            metadata: Ys
          }, XM, dM), (0, Ps.i)(null, null, ps, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: ss => "_toneMappingType" in ss,
              get: ss => ss._toneMappingType,
              set: (ss, Ms) => {
                ss._toneMappingType = Ms
              }
            },
            metadata: Ys
          }, oM, BM), (0, Ps.i)(null, null, Hs, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: ss => "_contrast" in ss,
              get: ss => ss._contrast,
              set: (ss, Ms) => {
                ss._contrast = Ms
              }
            },
            metadata: Ys
          }, OM, JM), (0, Ps.i)(null, null, Ks, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_whiteBalanceEnabled" in ss,
              get: ss => ss._whiteBalanceEnabled,
              set: (ss, Ms) => {
                ss._whiteBalanceEnabled = Ms
              }
            },
            metadata: Ys
          }, iM, DM), (0, Ps.i)(null, null, ns, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: ss => "_temperature" in ss,
              get: ss => ss._temperature,
              set: (ss, Ms) => {
                ss._temperature = Ms
              }
            },
            metadata: Ys
          }, tM, GM), (0, Ps.i)(null, null, Is, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: ss => "_tint" in ss,
              get: ss => ss._tint,
              set: (ss, Ms) => {
                ss._tint = Ms
              }
            },
            metadata: Ys
          }, ZM, UM), (0, Ps.i)(null, null, ks, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteStretch" in ss,
              get: ss => ss.vignetteStretch,
              set: (ss, Ms) => {
                ss.vignetteStretch = Ms
              }
            },
            metadata: Ys
          }, QM, WM), (0, Ps.i)(null, null, xs, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCenterX" in ss,
              get: ss => ss.vignetteCenterX,
              set: (ss, Ms) => {
                ss.vignetteCenterX = Ms
              }
            },
            metadata: Ys
          }, EM, cM), (0, Ps.i)(null, null, Ls, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCenterY" in ss,
              get: ss => ss.vignetteCenterY,
              set: (ss, Ms) => {
                ss.vignetteCenterY = Ms
              }
            },
            metadata: Ys
          }, SM, pM), (0, Ps.i)(null, null, Ts, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteWeight" in ss,
              get: ss => ss.vignetteWeight,
              set: (ss, Ms) => {
                ss.vignetteWeight = Ms
              }
            },
            metadata: Ys
          }, HM, KM), (0, Ps.i)(null, null, ls, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteColor" in ss,
              get: ss => ss.vignetteColor,
              set: (ss, Ms) => {
                ss.vignetteColor = Ms
              }
            },
            metadata: Ys
          }, nM, IM), (0, Ps.i)(null, null, As, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCameraFov" in ss,
              get: ss => ss.vignetteCameraFov,
              set: (ss, Ms) => {
                ss.vignetteCameraFov = Ms
              }
            },
            metadata: Ys
          }, kM, xM), (0, Ps.i)(null, null, fs, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "_vignetteBlendMode" in ss,
              get: ss => ss._vignetteBlendMode,
              set: (ss, Ms) => {
                ss._vignetteBlendMode = Ms
              }
            },
            metadata: Ys
          }, LM, TM), (0, Ps.i)(null, null, Rs, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_vignetteEnabled" in ss,
              get: ss => ss._vignetteEnabled,
              set: (ss, Ms) => {
                ss._vignetteEnabled = Ms
              }
            },
            metadata: Ys
          }, lM, AM), (0, Ps.i)(null, null, ys, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ditheringEnabled" in ss,
              get: ss => ss._ditheringEnabled,
              set: (ss, Ms) => {
                ss._ditheringEnabled = Ms
              }
            },
            metadata: Ys
          }, fM, RM), (0, Ps.i)(null, null, Cs, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ditheringIntensity" in ss,
              get: ss => ss._ditheringIntensity,
              set: (ss, Ms) => {
                ss._ditheringIntensity = Ms
              }
            },
            metadata: Ys
          }, yM, CM), (0, Ps.i)(null, null, es, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: ss => "_skipFinalColorClamp" in ss,
              get: ss => ss._skipFinalColorClamp,
              set: (ss, Ms) => {
                ss._skipFinalColorClamp = Ms
              }
            },
            metadata: Ys
          }, eM, hM), (0, Ps.i)(null, null, hs, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: ss => "_applyByPostProcess" in ss,
              get: ss => ss._applyByPostProcess,
              set: (ss, Ms) => {
                ss._applyByPostProcess = Ms
              }
            },
            metadata: Ys
          }, NM, uM), (0, Ps.i)(null, null, Ns, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_isEnabled" in ss,
              get: ss => ss._isEnabled,
              set: (ss, Ms) => {
                ss._isEnabled = Ms
              }
            },
            metadata: Ys
          }, VM, wM), (0, Ps.i)(null, null, us, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: ss => "outputTextureWidth" in ss,
              get: ss => ss.outputTextureWidth,
              set: (ss, Ms) => {
                ss.outputTextureWidth = Ms
              }
            },
            metadata: Ys
          }, rM, jM), (0, Ps.i)(null, null, Vs, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "outputTextureHeight" in ss,
              get: ss => ss.outputTextureHeight,
              set: (ss, Ms) => {
                ss.outputTextureHeight = Ms
              }
            },
            metadata: Ys
          }, mM, sq), Ys && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ys
          })
        })(), ss.TONEMAPPING_STANDARD = 0, ss.TONEMAPPING_ACES = 1, ss.TONEMAPPING_KHR_PBR_NEUTRAL = 2, ss.PrepareUniforms = Ss.h, ss.PrepareSamplers = Ss.e, ss._VIGNETTEMODE_MULTIPLY = 0, ss._VIGNETTEMODE_OPAQUE = 1, ss
      })(),
      Ks = !1;

    function ns(ss) {
      const Ms = Us.e.Parse((() => new Hs), ss, null, null);
      return void 0 !== ss.vignetteCentreX && (Ms.vignetteCenterX = ss.vignetteCentreX), void 0 !== ss.vignetteCentreY && (Ms.vignetteCenterY = ss.vignetteCentreY), Ms
    }

    function Is() {
      Ks || (Ks = !0, Hs.Parse = ns, Us.e._ImageProcessingConfigurationParser = ns, (0, ps.e)("BABYLON.ImageProcessingConfiguration", Hs))
    }
  },
  43671: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys
    });
    var Ps = qs(41789),
      as = qs(43637);
    class Ys {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 ? arguments[3] : void 0,
          as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ys = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = ss, this._noUBO = !ss.supportsUniformBuffers || as, this._dynamic = qs, this._name = Ps ?? "no-name", this._data = Ms || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === Ys && this._engine._features.trackUbosInFrame || !0 === Ys) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.jqs = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.jqs = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
        let Ms;
        if (Ms = ss <= 2 ? ss : 4, this._uniformLocationPointer % Ms !== 0) {
          const ss = this._uniformLocationPointer;
          this._uniformLocationPointer += Ms - this._uniformLocationPointer % Ms;
          const qs = this._uniformLocationPointer - ss;
          for (let Ms = 0; Ms < qs; Ms++) this._data.push(0)
        }
      }
      addUniform(ss, Ms) {
        let qs, Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (Ps > 0 && "number" === typeof Ms && (this._uniformArraySizes[ss] = {
            strideSize: Ms,
            arraySize: Ps
          }), void 0 === this._uniformLocations[ss] && (this._uniformNames.push(ss), !this._noUBO)) {
          if (Ps > 0) {
            if (Ms instanceof Array) throw "addUniform should not be use with Array in UBO: " + ss;
            if (this._fillAlignment(4), 16 == Ms) Ms *= Ps;
            else {
              Ms = Ms * Ps + (4 - Ms) * Ps
            }
            qs = [];
            for (let ss = 0; ss < Ms; ss++) qs.push(0)
          } else {
            if (Ms instanceof Array) qs = Ms, Ms = qs.length;
            else {
              qs = [];
              for (let ss = 0; ss < Ms; ss++) qs.push(0)
            }
            this._fillAlignment(Ms)
          }
          this._uniformSizes[ss] = Ms, this._uniformLocations[ss] = this._uniformLocationPointer, this._uniformLocationPointer += Ms;
          for (let ss = 0; ss < Ms; ss++) this._data.push(qs[ss]);
          this._needSync = !0
        }
      }
      addMatrix(ss, Ms) {
        this.addUniform(ss, Array.prototype.slice.call(Ms.mbs()))
      }
      addFloat2(ss, Ms, qs) {
        const Ps = [Ms, qs];
        this.addUniform(ss, Ps)
      }
      addFloat3(ss, Ms, qs, Ps) {
        const as = [Ms, qs, Ps];
        this.addUniform(ss, as)
      }
      addColor3(ss, Ms) {
        const qs = [Ms.r, Ms.g, Ms.b];
        this.addUniform(ss, qs)
      }
      addColor4(ss, Ms, qs) {
        const Ps = [Ms.r, Ms.g, Ms.b, qs];
        this.addUniform(ss, Ps)
      }
      addVector3(ss, Ms) {
        const qs = [Ms.x, Ms.y, Ms.z];
        this.addUniform(ss, qs)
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
        let Ms = 0;
        for (const qs in this._uniformLocations)
          if (ss.push(qs), 10 === ++Ms) break;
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
      _buffersEqual(ss, Ms) {
        for (let qs = 0; qs < ss.length; ++qs)
          if (ss[qs] !== Ms[qs]) return !1;
        return !0
      }
      _copyBuffer(ss, Ms) {
        for (let qs = 0; qs < ss.length; ++qs) Ms[qs] = ss[qs]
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
        let Ms = this._slotByOwner.get(ss);
        if (void 0 === Ms && (Ms = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(ss, Ms), this._ownerCount++, ss._uniformBuffersWithOwnedSlot || (ss._uniformBuffersWithOwnedSlot = []), ss._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(Ms, ss._uniformBuffersWithOwnedSlot)), this._slotGeneration[Ms] === this._dataGeneration) return this._bufferIndex = Ms, this._buffer = this._buffers[Ms][0], this.bindUniformBuffer(), this._slotFrameId[Ms] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const qs = this._buffers[Ms][1];
        this._slotFrameId[Ms] === this._currentFrameId && qs && !this._buffersEqual(this._bufferData, qs) && (Ms = this._takeFreeSlot(!1)), this._bufferIndex = Ms, this._buffer = this._buffers[Ms][0], this.bindUniformBuffer();
        const Ps = this._buffers[Ms][1];
        Ps && this._buffersEqual(this._bufferData, Ps) || (Ps && this._copyBuffer(this._bufferData, Ps), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[Ms] = this._currentFrameId, this._slotGeneration[Ms] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(ss) {
        for (let qs = 0; qs < this._freeSlots.length; ++qs) {
          const Ms = this._freeSlots[qs];
          if (this._slotFrameId[Ms] !== this._currentFrameId) return ss && (this._freeSlots[qs] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), Ms
        }
        this._rebuild();
        const Ms = this._buffers.length - 1;
        return ss || this._freeSlots.push(Ms), Ms
      }
      _releaseOwnerSlot(ss) {
        const Ms = this._slotByOwner?.get(ss);
        if (void 0 === Ms) return;
        this._slotByOwner.delete(ss);
        const qs = this._ownerListsBySlot.get(Ms);
        qs && (this._removeOwnerBacklink(qs), this._ownerListsBySlot.delete(Ms)), this._ownerCount--, this._freeSlots.push(Ms)
      }
      _removeOwnerBacklink(ss) {
        const Ms = ss.indexOf(this); - 1 !== Ms && (ss[Ms] = ss[ss.length - 1], ss.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(ss, Ms, qs) {
        this._checkNewFrame();
        let as = this._uniformLocations[ss];
        if (void 0 === as) {
          if (this._buffer) return void Ps.e.Error("Cannot add an uniform after UBO has been created. uniformName=" + ss);
          this.addUniform(ss, qs), as = this._uniformLocations[ss]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let ss = 0; ss < qs; ss++) this._bufferData[as + ss] = Ms[ss];
          this._dataGeneration++
        } else {
          let ss = !1;
          for (let Ps = 0; Ps < qs; Ps++)(16 === qs && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[as + Ps] !== Math.fround(Ms[Ps])) && (ss = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[as + Ps] = Ms[Ps]);
          this._needSync = this._needSync || ss, ss && this._dataGeneration++
        }
      }
      updateUniformArray(ss, Ms, qs) {
        this._checkNewFrame();
        const Ys = this._uniformLocations[ss];
        if (void 0 === Ys) return void Ps.e.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const bs = this._uniformArraySizes[ss];
        if (this._dynamic) {
          for (let ss = 0; ss < qs; ss++) this._bufferData[Ys + ss] = Ms[ss];
          this._dataGeneration++
        } else {
          let ss = !1,
            Ps = 0,
            gs = 0;
          for (let vs = 0; vs < qs; vs++)
            if (this._bufferData[Ys + 4 * gs + Ps] !== as.j.FloatRound(Ms[vs]) && (ss = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Ys + 4 * gs + Ps] = Ms[vs]), Ps++, Ps === bs.strideSize) {
              for (; Ps < 4; Ps++) this._bufferData[Ys + 4 * gs + Ps] = 0;
              Ps = 0, gs++
            } this._needSync = this._needSync || ss, ss && this._dataGeneration++
        }
      }
      _cacheMatrix(ss, Ms) {
        this._checkNewFrame();
        const qs = this._valueCache[ss],
          Ps = Ms.updateFlag;
        return (void 0 === qs || qs !== Ps) && (this._valueCache[ss] = Ps, !0)
      }
      _updateMatrix3x3ForUniform(ss, Ms) {
        for (let qs = 0; qs < 3; qs++) Ys._TempBuffer[4 * qs] = Ms[3 * qs], Ys._TempBuffer[4 * qs + 1] = Ms[3 * qs + 1], Ys._TempBuffer[4 * qs + 2] = Ms[3 * qs + 2], Ys._TempBuffer[4 * qs + 3] = 0;
        this.updateUniform(ss, Ys._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(ss, Ms) {
        this._currentEffect.setMatrix3x3(ss, Ms)
      }
      _updateMatrix2x2ForEffect(ss, Ms) {
        this._currentEffect.setMatrix2x2(ss, Ms)
      }
      _updateMatrix2x2ForUniform(ss, Ms) {
        for (let qs = 0; qs < 2; qs++) Ys._TempBuffer[4 * qs] = Ms[2 * qs], Ys._TempBuffer[4 * qs + 1] = Ms[2 * qs + 1], Ys._TempBuffer[4 * qs + 2] = 0, Ys._TempBuffer[4 * qs + 3] = 0;
        this.updateUniform(ss, Ys._TempBuffer, 8)
      }
      _updateFloatForEffect(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(ss + qs, Ms)
      }
      _updateFloatForUniform(ss, Ms) {
        Ys._TempBuffer[0] = Ms, this.updateUniform(ss, Ys._TempBuffer, 1)
      }
      _updateFloat2ForEffect(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(ss + Ps, Ms, qs)
      }
      _updateFloat2ForUniform(ss, Ms, qs) {
        Ys._TempBuffer[0] = Ms, Ys._TempBuffer[1] = qs, this.updateUniform(ss, Ys._TempBuffer, 2)
      }
      _updateFloat3ForEffect(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(ss + as, Ms, qs, Ps)
      }
      _updateFloat3ForUniform(ss, Ms, qs, Ps) {
        Ys._TempBuffer[0] = Ms, Ys._TempBuffer[1] = qs, Ys._TempBuffer[2] = Ps, this.updateUniform(ss, Ys._TempBuffer, 3)
      }
      _updateFloat4ForEffect(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(ss + Ys, Ms, qs, Ps, as)
      }
      _updateFloat4ForUniform(ss, Ms, qs, Ps, as) {
        Ys._TempBuffer[0] = Ms, Ys._TempBuffer[1] = qs, Ys._TempBuffer[2] = Ps, Ys._TempBuffer[3] = as, this.updateUniform(ss, Ys._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[ss]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(ss + qs, Ms);
            break;
          case 3:
            this._currentEffect.setFloatArray3(ss + qs, Ms);
            break;
          case 4:
            this._currentEffect.setFloatArray4(ss + qs, Ms);
            break;
          default:
            this._currentEffect.setFloatArray(ss + qs, Ms)
        }
      }
      _updateFloatArrayForUniform(ss, Ms) {
        this.updateUniformArray(ss, Ms, Ms.length)
      }
      _updateArrayForEffect(ss, Ms) {
        this._currentEffect.setArray(ss, Ms)
      }
      _updateArrayForUniform(ss, Ms) {
        this.updateUniformArray(ss, Ms, Ms.length)
      }
      _updateIntArrayForEffect(ss, Ms) {
        this._currentEffect.setIntArray(ss, Ms)
      }
      _updateIntArrayForUniform(ss, Ms) {
        Ys._TempBufferInt32View.set(Ms), this.updateUniformArray(ss, Ys._TempBuffer, Ms.length)
      }
      _updateUIntArrayForEffect(ss, Ms) {
        this._currentEffect.setUIntArray(ss, Ms)
      }
      _updateUIntArrayForUniform(ss, Ms) {
        Ys._TempBufferUInt32View.set(Ms), this.updateUniformArray(ss, Ys._TempBuffer, Ms.length)
      }
      _updateMatrixForEffect(ss, Ms) {
        this._currentEffect.setMatrix(ss, Ms)
      }
      _updateMatrixForUniform(ss, Ms) {
        this._cacheMatrix(ss, Ms) && this.updateUniform(ss, Ms.mbs(), 16)
      }
      _updateMatricesForEffect(ss, Ms) {
        this._currentEffect.setMatrices(ss, Ms)
      }
      _updateMatricesForUniform(ss, Ms) {
        this.updateUniform(ss, Ms, Ms.length)
      }
      _updateVector3ForEffect(ss, Ms) {
        this._currentEffect.setVector3(ss, Ms)
      }
      _updateVector3ForUniform(ss, Ms) {
        Ys._TempBuffer[0] = Ms.x, Ys._TempBuffer[1] = Ms.y, Ys._TempBuffer[2] = Ms.z, this.updateUniform(ss, Ys._TempBuffer, 3)
      }
      _updateVector4ForEffect(ss, Ms) {
        this._currentEffect.setVector4(ss, Ms)
      }
      _updateVector4ForUniform(ss, Ms) {
        Ys._TempBuffer[0] = Ms.x, Ys._TempBuffer[1] = Ms.y, Ys._TempBuffer[2] = Ms.z, Ys._TempBuffer[3] = Ms.w, this.updateUniform(ss, Ys._TempBuffer, 4)
      }
      _updateColor3ForEffect(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(ss + qs, Ms)
      }
      _updateColor3ForUniform(ss, Ms) {
        Ys._TempBuffer[0] = Ms.r, Ys._TempBuffer[1] = Ms.g, Ys._TempBuffer[2] = Ms.b, this.updateUniform(ss, Ys._TempBuffer, 3)
      }
      _updateColor4ForEffect(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(ss + Ps, Ms, qs)
      }
      _updateDirectColor4ForEffect(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(ss + qs, Ms)
      }
      _updateColor4ForUniform(ss, Ms, qs) {
        Ys._TempBuffer[0] = Ms.r, Ys._TempBuffer[1] = Ms.g, Ys._TempBuffer[2] = Ms.b, Ys._TempBuffer[3] = qs, this.updateUniform(ss, Ys._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(ss, Ms) {
        Ys._TempBuffer[0] = Ms.r, Ys._TempBuffer[1] = Ms.g, Ys._TempBuffer[2] = Ms.b, Ys._TempBuffer[3] = Ms.a, this.updateUniform(ss, Ys._TempBuffer, 4)
      }
      _updateIntForEffect(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(ss + qs, Ms)
      }
      _updateIntForUniform(ss, Ms) {
        Ys._TempBufferInt32View[0] = Ms, this.updateUniform(ss, Ys._TempBuffer, 1)
      }
      _updateInt2ForEffect(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(ss + Ps, Ms, qs)
      }
      _updateInt2ForUniform(ss, Ms, qs) {
        Ys._TempBufferInt32View[0] = Ms, Ys._TempBufferInt32View[1] = qs, this.updateUniform(ss, Ys._TempBuffer, 2)
      }
      _updateInt3ForEffect(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(ss + as, Ms, qs, Ps)
      }
      _updateInt3ForUniform(ss, Ms, qs, Ps) {
        Ys._TempBufferInt32View[0] = Ms, Ys._TempBufferInt32View[1] = qs, Ys._TempBufferInt32View[2] = Ps, this.updateUniform(ss, Ys._TempBuffer, 3)
      }
      _updateInt4ForEffect(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(ss + Ys, Ms, qs, Ps, as)
      }
      _updateInt4ForUniform(ss, Ms, qs, Ps, as) {
        Ys._TempBufferInt32View[0] = Ms, Ys._TempBufferInt32View[1] = qs, Ys._TempBufferInt32View[2] = Ps, Ys._TempBufferInt32View[3] = as, this.updateUniform(ss, Ys._TempBuffer, 4)
      }
      _updateUIntForEffect(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(ss + qs, Ms)
      }
      _updateUIntForUniform(ss, Ms) {
        Ys._TempBufferUInt32View[0] = Ms, this.updateUniform(ss, Ys._TempBuffer, 1)
      }
      _updateUInt2ForEffect(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(ss + Ps, Ms, qs)
      }
      _updateUInt2ForUniform(ss, Ms, qs) {
        Ys._TempBufferUInt32View[0] = Ms, Ys._TempBufferUInt32View[1] = qs, this.updateUniform(ss, Ys._TempBuffer, 2)
      }
      _updateUInt3ForEffect(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(ss + as, Ms, qs, Ps)
      }
      _updateUInt3ForUniform(ss, Ms, qs, Ps) {
        Ys._TempBufferUInt32View[0] = Ms, Ys._TempBufferUInt32View[1] = qs, Ys._TempBufferUInt32View[2] = Ps, this.updateUniform(ss, Ys._TempBuffer, 3)
      }
      _updateUInt4ForEffect(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(ss + Ys, Ms, qs, Ps, as)
      }
      _updateUInt4ForUniform(ss, Ms, qs, Ps, as) {
        Ys._TempBufferUInt32View[0] = Ms, Ys._TempBufferUInt32View[1] = qs, Ys._TempBufferUInt32View[2] = Ps, Ys._TempBufferUInt32View[3] = as, this.updateUniform(ss, Ys._TempBuffer, 4)
      }
      setTexture(ss, Ms) {
        this._currentEffect.setTexture(ss, Ms)
      }
      setTextureArray(ss, Ms) {
        this._currentEffect.setTextureArray(ss, Ms)
      }
      bindTexture(ss, Ms) {
        this._currentEffect._bindTexture(ss, Ms)
      }
      updateUniformDirectly(ss, Ms) {
        this.updateUniform(ss, Ms, Ms.length), this.update()
      }
      bindToEffect(ss, Ms) {
        this._currentEffect = ss, this._currentEffectName = Ms
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(ss) {
        if (!this._buffers) return this._buffer === ss;
        for (let Ms = 0; Ms < this._buffers.length; ++Ms) {
          if (this._buffers[Ms][0] === ss) return this._bufferIndex = Ms, this._buffer = ss, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[Ms][1] && (this._bufferData.set(this._buffers[Ms][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(ss) {
        return void 0 !== this._uniformLocations[ss]
      }
      dispose() {
        if (this._noUBO) return;
        const ss = this._engine._uniformBuffers,
          Ms = ss.indexOf(this);
        if (-1 !== Ms && (ss[Ms] = ss[ss.length - 1], ss.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let ss = 0; ss < this._buffers.length; ++ss) {
            const Ms = this._buffers[ss][0];
            this._engine._releaseBuffer(Ms)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    Ys._MAX_UNIFORM_SIZE = 256, Ys._TempBuffer = new Float32Array(Ys._MAX_UNIFORM_SIZE), Ys._TempBufferInt32View = new Int32Array(Ys._TempBuffer.buffer), Ys._TempBufferUInt32View = new Uint32Array(Ys._TempBuffer.buffer)
  },
  43443: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(43445);
    class as extends Ps.e {
      constructor(ss) {
        super(), this._buffer = ss
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  43535: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs,
      h: () => Fs
    });
    const Ps = "__bjs_serializable__",
      as = new WeakMap;

    function Ys(ss, Ms) {
      return Object.prototype.hasOwnProperty.call(ss, Ms)
    }
    const bs = function() {
      let ss = Symbol.metadata;
      return ss || (ss = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: ss
      })), ss
    }();

    function gs(ss) {
      return "function" === typeof ss ? ss : ss?.constructor
    }

    function vs(ss) {
      if (!ss) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(bs)}) polyfill must run before decorated classes are evaluated.`);
      return Ys(ss, Ps) || (ss[Ps] = {}), ss[Ps]
    }

    function Fs(ss) {
      const Ms = gs(ss),
        qs = Ms ? Ms[bs] : void 0;
      if (!qs) return {};
      const vs = as.get(qs);
      if (vs) return vs;
      const Fs = {},
        zs = [];
      let Xs = qs;
      for (; Xs;) zs.push(Xs), Xs = Object.getPrototypeOf(Xs);
      for (const as of zs)
        if (Ys(as, Ps)) {
          const ss = as[Ps];
          for (const Ms in ss) Fs[Ms] = ss[Ms]
        } return as.set(qs, Fs), Fs
    }
  },
  43533: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => ds,
      E: () => Os,
      G: () => gs,
      I: () => zs,
      L: () => Xs,
      M: () => bs,
      c: () => Gs,
      g: () => Ys,
      k: () => ts,
      n: () => os,
      o: () => vs,
      s: () => Bs,
      v: () => Fs,
      y: () => is
    });
    var Ps = qs(43535);

    function as(ss, Ms) {
      return (qs, as) => {
        if (!as.metadata) return;
        const Ys = String(as.name),
          bs = (0, Ps.e)(as.metadata);
        bs[Ys] || (bs[Ys] = {
          type: ss,
          sourceName: Ms
        })
      }
    }

    function Ys(ss) {
      return function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (qs, Ps) => {
          const as = Ms || "_" + String(Ps.name);
          return {
            init(ss) {
              return void 0 === ss && as in this || (this[as] = ss), ss
            },
            get() {
              return this[as]
            },
            set(Ms) {
              "function" === typeof this[as]?.equals && this[as].equals(Ms) || this[as] !== Ms && (this[as] = Ms, this[ss]())
            }
          }
        }
      }(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function bs(ss) {
      return as(0, ss)
    }

    function gs(ss) {
      return as(1, ss)
    }

    function vs(ss) {
      return as(2, ss)
    }

    function Fs(ss) {
      return as(3, ss)
    }

    function zs(ss) {
      return as(4, ss)
    }

    function Xs(ss) {
      return as(5, ss)
    }

    function ds(ss) {
      return as(6, ss)
    }

    function os(ss) {
      return as(7, ss)
    }

    function Bs(ss) {
      return as(8, ss)
    }

    function Os(ss) {
      return as(10, ss)
    }

    function is(ss) {
      return as(12, ss)
    }

    function Ds(ss, Ms, qs) {
      const Ps = String(Ms.name);
      let as = null;
      const Ys = function() {
        if (null === as) {
          as = ss, "undefined" !== typeof _native && _native[Ps] && (as = qs(_native[Ps], ss));
          const bs = this && (Ms.static ? this : Object.getPrototypeOf(this));
          bs?.[Ps] === Ys && (bs[Ps] = as)
        }
        for (var bs = arguments.length, gs = new Array(bs), vs = 0; vs < bs; vs++) gs[vs] = arguments[vs];
        return as.apply(this, gs)
      };
      return Ys
    }

    function ts(ss, Ms) {
      return Ds(ss, Ms, (ss => ss))
    }

    function Gs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (qs, Ps) => {
        const as = Ms || "_" + String(Ps.name);
        return {
          get() {
            return this[as]?.value
          },
          set(Ms) {
            "function" === typeof this[as]?.value?.equals && this[as].value.equals(Ms) || this[as].value !== Ms && (this[as].value = Ms, this[ss]())
          }
        }
      }
    }
    ts.filter = function(ss) {
      return (Ms, qs) => Ds(Ms, qs, ((Ms, qs) => function() {
        for (var Ps = arguments.length, as = new Array(Ps), Ys = 0; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
        return ss(...as) ? Ms(...as) : qs.apply(this, as)
      }))
    }
  },
  43552: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs
    });
    var Ps = qs(43408),
      as = qs(43561),
      Ys = qs(40196),
      bs = qs(40067),
      gs = qs(43535);
    const vs = function(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ys = ss();
      as.d && as.d.HasTags(Ms) && as.d.AddTagsTo(Ys, as.d.GetTags(Ms, !0));
      const bs = (0, gs.h)(Ys),
        vs = {};
      for (const as in bs) {
        const ss = bs[as],
          gs = Ms[as],
          zs = ss.type;
        if (void 0 !== gs && null !== gs && ("uniqueId" !== as || Fs.AllowLoadingUniqueId)) switch (zs) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof gs.slice ? Ys[as] = gs.slice() : Ys[as] = gs;
            break;
          case 1:
            Ps.cloneTexturesOnlyOnce && vs[gs.uniqueId] ? Ys[as] = vs[gs.uniqueId] : (Ys[as] = qs || gs.isRenderTarget ? gs : gs.clone(), vs[gs.uniqueId] = Ys[as]);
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
            Ys[as] = qs ? gs : gs.clone()
        }
      }
      return Ys
    };
    class Fs {
      static AppendSerializedAnimations(ss, Ms) {
        if (ss.animations) {
          Ms.animations = [];
          for (let qs = 0; qs < ss.animations.length; qs++) {
            const Ps = ss.animations[qs];
            Ms.animations.push(Ps.serialize())
          }
        }
      }
      static Serialize(ss, Ms) {
        Ms || (Ms = {}), as.d && (Ms.tags = as.d.GetTags(ss));
        const qs = (0, gs.h)(ss);
        for (const Ps in qs) {
          const as = qs[Ps],
            Ys = as.sourceName || Ps,
            bs = as.type,
            gs = ss[Ps];
          if (void 0 !== gs && null !== gs && ("uniqueId" !== Ps || Fs.AllowLoadingUniqueId)) switch (bs) {
            case 0:
              Array.isArray(gs) ? Ms[Ys] = gs.slice() : Ms[Ys] = gs;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              Ms[Ys] = gs.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              Ms[Ys] = gs.mbs();
              break;
            case 6:
            case 11:
              Ms[Ys] = gs.id
          }
        }
        return Ms
      }
      static ParseProperties(ss, Ms, qs, Ps) {
        Ps || (Ps = "");
        const as = (0, gs.h)(Ms);
        for (const gs in as) {
          const vs = as[gs],
            zs = ss[vs.sourceName || gs],
            Xs = vs.type;
          if (void 0 !== zs && null !== zs && ("uniqueId" !== gs || Fs.AllowLoadingUniqueId)) {
            const ss = Ms;
            switch (Xs) {
              case 0:
                ss[gs] = zs;
                break;
              case 1:
                qs && (ss[gs] = Fs._TextureParser(zs, qs, Ps));
                break;
              case 2:
                ss[gs] = Ys.c.FromArray(zs);
                break;
              case 3:
                ss[gs] = Fs._FresnelParametersParser(zs);
                break;
              case 4:
                ss[gs] = bs.k.FromArray(zs);
                break;
              case 5:
                ss[gs] = bs.l.FromArray(zs);
                break;
              case 6:
                qs && (ss[gs] = qs.getLastMeshById(zs));
                break;
              case 7:
                ss[gs] = Fs._ColorCurvesParser(zs);
                break;
              case 8:
                ss[gs] = Ys.f.FromArray(zs);
                break;
              case 9:
                ss[gs] = Fs._ImageProcessingConfigurationParser(zs);
                break;
              case 10:
                ss[gs] = bs.f.FromArray(zs);
                break;
              case 11:
                qs && (ss[gs] = qs.getCameraById(zs));
                break;
              case 12:
                ss[gs] = bs.c.FromArray(zs);
                break;
              case 13:
                ss[gs] = bs.o.FromArray(zs)
            }
          }
        }
      }
      static Parse(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Ys = ss();
        return as.d && as.d.AddTagsTo(Ys, Ms.tags), Fs.ParseProperties(Ms, Ys, qs, Ps), Ys
      }
      static Clone(ss, Ms) {
        return vs(ss, Ms, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(ss, Ms) {
        return vs(ss, Ms, !0)
      }
    }
    Fs.AllowLoadingUniqueId = !1, Fs._ImageProcessingConfigurationParser = ss => {
      throw (0, Ps.m)("ImageProcessingConfiguration")
    }, Fs._FresnelParametersParser = ss => {
      throw (0, Ps.m)("FresnelParameters")
    }, Fs._ColorCurvesParser = ss => {
      throw (0, Ps.m)("ColorCurves")
    }, Fs._TextureParser = (ss, Ms, qs) => {
      throw (0, Ps.m)("Texture")
    }
  },
  43473: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(43434);
    class as {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = as.Enabled, this._lastSecValueCount++
      }
      addCount(ss, Ms) {
        as.Enabled && (this._current += ss, this._hasCurrentValue = !0, Ms && this._fetchResult())
      }
      beginMonitoring() {
        as.Enabled && (this._startMonitoringTime = Ps.b.Now)
      }
      endMonitoring() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!as.Enabled) return;
        ss && this.fetchNewFrame();
        const Ms = Ps.b.Now;
        this._current = Ms - this._startMonitoringTime, this._hasCurrentValue = !0, ss && this._fetchResult()
      }
      dX() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const ss = Ps.b.Now;
        ss - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = ss, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    as.Enabled = !0
  },
  43646: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      e: () => Ps
    });
    class Ps {
      constructor(ss) {
        this.length = 0, this.data = new Array(ss), this._id = Ps._GlobalId++
      }
      push(ss) {
        this.data[this.length++] = ss, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(ss) {
        for (let Ms = 0; Ms < this.length; Ms++) ss(this.data[Ms])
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
          for (let Ms = 0; Ms < ss.length; Ms++) this.data[this.length++] = (ss.data || ss)[Ms]
        }
      }
      indexOf(ss) {
        const Ms = this.data.indexOf(ss);
        return Ms >= this.length ? -1 : Ms
      }
      contains(ss) {
        return -1 !== this.indexOf(ss)
      }
    }
    Ps._GlobalId = 0;
    class as extends Ps {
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
          for (let Ms = 0; Ms < ss.length; Ms++) {
            const qs = (ss.data || ss)[Ms];
            this.pushNoDuplicate(qs)
          }
        }
      }
    }
  },
  43561: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    class Ps {
      static Eval(ss, Ms) {
        return "true" === (ss = ss.match(/\([^()]*\)/g) ? ss.replace(/\([^()]*\)/g, (ss => (ss = ss.slice(1, ss.length - 1), Ps._HandleParenthesisContent(ss, Ms)))) : Ps._HandleParenthesisContent(ss, Ms)) || "false" !== ss && Ps.Eval(ss, Ms)
      }
      static _HandleParenthesisContent(ss, Ms) {
        let qs;
        Ms = Ms || (ss => "true" === ss);
        const as = ss.split("||");
        for (const Ys in as)
          if (Object.prototype.hasOwnProperty.call(as, Ys)) {
            let ss = Ps._SimplifyNegation(as[Ys].trim());
            const bs = ss.split("&&");
            if (bs.length > 1)
              for (let as = 0; as < bs.length; ++as) {
                const Ys = Ps._SimplifyNegation(bs[as].trim());
                if (qs = "true" !== Ys && "false" !== Ys ? "!" === Ys[0] ? !Ms(Ys.substring(1)) : Ms(Ys) : "true" === Ys, !qs) {
                  ss = "false";
                  break
                }
              }
            if (qs || "true" === ss) {
              qs = !0;
              break
            }
            qs = "true" !== ss && "false" !== ss ? "!" === ss[0] ? !Ms(ss.substring(1)) : Ms(ss) : "true" === ss
          } return qs ? "true" : "false"
      }
      static _SimplifyNegation(ss) {
        return "!true" === (ss = (ss = ss.replace(/^[\s!]+/, (ss => (ss = ss.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? ss = "false" : "!false" === ss && (ss = "true"), ss
      }
    }
    class as {
      static EnableFor(ss) {
        ss._tags = ss._tags || {}, ss.hasTags = () => as.HasTags(ss), ss.addTags = Ms => as.AddTagsTo(ss, Ms), ss.removeTags = Ms => as.RemoveTagsFrom(ss, Ms), ss.matchesTagsQuery = Ms => as.MatchesQuery(ss, Ms)
      }
      static DisableFor(ss) {
        delete ss._tags, delete ss.hasTags, delete ss.addTags, delete ss.removeTags, delete ss.matchesTagsQuery
      }
      static HasTags(ss) {
        if (!ss._tags) return !1;
        const Ms = ss._tags;
        for (const qs in Ms)
          if (Object.prototype.hasOwnProperty.call(Ms, qs)) return !0;
        return !1
      }
      static GetTags(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss._tags) return null;
        if (Ms) {
          const Ms = [];
          for (const qs in ss._tags) Object.prototype.hasOwnProperty.call(ss._tags, qs) && !0 === ss._tags[qs] && Ms.push(qs);
          return Ms.join(" ")
        }
        return ss._tags
      }
      static AddTagsTo(ss, Ms) {
        if (!Ms) return;
        if ("string" !== typeof Ms) return;
        const qs = Ms.split(" ");
        for (const Ps of qs) as._AddTagTo(ss, Ps)
      }
      static _AddTagTo(ss, Ms) {
        "" !== (Ms = Ms.trim()) && "true" !== Ms && "false" !== Ms && (Ms.match(/[\s]/) || Ms.match(/^([!]|([|]|[&]){2})/) || (as.EnableFor(ss), ss._tags[Ms] = !0))
      }
      static RemoveTagsFrom(ss, Ms) {
        if (!as.HasTags(ss)) return;
        const qs = Ms.split(" ");
        for (const Ps in qs) as._RemoveTagFrom(ss, qs[Ps])
      }
      static _RemoveTagFrom(ss, Ms) {
        delete ss._tags[Ms]
      }
      static MatchesQuery(ss, Ms) {
        return void 0 === Ms || ("" === Ms ? as.HasTags(ss) : Ps.Eval(Ms, (Ms => as.HasTags(ss) && ss._tags[Ms])))
      }
    }
  },
  43686: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(43680),
      as = qs(40093);
    class Ys {
      constructor(ss) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new as.d, this._scene = ss
      }
      _prepareBuffers() {
        if (this._vertexBuffers[Ps.g.PositionKind]) return;
        const ss = [];
        ss.push(1, 1), ss.push(-1, 1), ss.push(-1, -1), ss.push(1, -1), this._vertexBuffers[Ps.g.PositionKind] = new Ps.g(this._scene.hB(), ss, Ps.g.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const ss = [];
        ss.push(0), ss.push(1), ss.push(2), ss.push(0), ss.push(2), ss.push(3), this._indexBuffer = this._scene.hB().createIndexBuffer(ss)
      }
      _getActivePostProcesses(ss) {
        const Ms = this._activePostProcesses;
        Ms.length = 0;
        for (let qs = 0; qs < ss.length; qs++) {
          const Ps = ss[qs];
          Ps && Ms.push(Ps)
        }
        return Ms
      }
      _rebuild() {
        const ss = this._vertexBuffers[Ps.g.PositionKind];
        ss && (ss._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const qs = this._scene.activeCamera;
        return !!qs && (Ms = Ms || this._getActivePostProcesses(qs._postProcesses), !(!Ms || 0 === Ms.length || !this._scene.postProcessesEnabled) && (Ms[0].activate(qs, ss, null !== Ms && void 0 !== Ms), !0))
      }
      directRender(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ss.length;
        const gs = this._scene.hB();
        for (let vs = 0; vs < bs; vs++) {
          vs < ss.length - 1 ? ss[vs + 1].activate(this._scene.activeCamera || this._scene, Ms?.texture) : (Ms ? gs.bindFramebuffer(Ms, Ps, void 0, void 0, qs, as) : Ys || gs.restoreDefaultFramebuffer(), gs._debugInsertMarker?.(`post process ${ss[vs].name} output`));
          const bs = ss[vs],
            Fs = bs.apply();
          Fs && (bs.onBeforeRenderObservable.notifyObservers(Fs), this._prepareBuffers(), gs.bindBuffers(this._vertexBuffers, this._indexBuffer, Fs), gs.drawElementsType(0, 0, 6), bs.onAfterRenderObservable.notifyObservers(Fs))
        }
        gs.setDepthBuffer(!0), gs.setDepthWrite(!0)
      }
      _finalizeFrame(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ys = this._scene.activeCamera;
        if (!Ys) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (Ps = Ps || this._getActivePostProcesses(Ys._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const bs = this._scene.hB();
        for (let gs = 0, vs = Ps.length; gs < vs; gs++) {
          const Fs = Ps[gs];
          if (gs < vs - 1 ? Fs._outputTexture = Ps[gs + 1].activate(Ys, Ms?.texture) : (Ms ? (bs.bindFramebuffer(Ms, qs, void 0, void 0, as), Fs._outputTexture = Ms) : (bs.restoreDefaultFramebuffer(), Fs._outputTexture = null), bs._debugInsertMarker?.(`post process ${Ps[gs].name} output`)), ss) break;
          const zs = Fs.apply();
          zs && (Fs.onBeforeRenderObservable.notifyObservers(zs), this._prepareBuffers(), bs.bindBuffers(this._vertexBuffers, this._indexBuffer, zs), bs.drawElementsType(0, 0, 6), Fs.onAfterRenderObservable.notifyObservers(zs))
        }
        bs.setDepthBuffer(!0), bs.setDepthWrite(!0), bs.setAlphaMode(0)
      }
      dispose() {
        const ss = this._vertexBuffers[Ps.g.PositionKind];
        ss && (ss.dispose(), this._vertexBuffers[Ps.g.PositionKind] = null), this._indexBuffer && (this._scene.hB()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  43705: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs
    });
    var Ps = qs(43646),
      as = qs(40067);
    const Ys = [],
      bs = [];
    let gs = !1;

    function vs(ss, Ms) {
      for (; ss.length < Ms;) ss.push(void 0)
    }
    class Fs {
      set opaqueSortCompareFn(ss) {
        this._opaqueSortCompareFn = ss || Fs.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(ss) {
        this._alphaTestSortCompareFn = ss || Fs.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(ss) {
        this._transparentSortCompareFn = ss || Fs.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = ss, this._opaqueSubMeshes = new Ps.e(256), this._transparentSubMeshes = new Ps.e(256), this._alphaTestSubMeshes = new Ps.e(256), this._depthOnlySubMeshes = new Ps.e(256), this._particleSystems = new Ps.e(256), this._spriteManagers = new Ps.e(256), this._empty = !0, this._edgesRenderers = new Ps.b(16), this.disableDepthPrePass = !1, this._scene = Ms, this.opaqueSortCompareFn = qs, this.alphaTestSortCompareFn = as, this.transparentSortCompareFn = Ys
      }
      render(ss, Ms, qs, Ps) {
        let as = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          gs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          vs = arguments.length > 8 ? arguments[8] : void 0;
        if (ss) return void ss(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const Fs = this._scene.hB();
        as && 0 !== this._depthOnlySubMeshes.length && (Fs.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), Fs.setColorWrite(!0)), Ys && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), bs && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const zs = Fs.getStencilBuffer();
        if (Fs.setStencilBuffer(!1), Ms && this._renderSprites(), qs && this._renderParticles(Ps), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), gs && (vs || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (Fs.setStencilBuffer(zs), vs) vs(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const ss = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            ss.length && this._renderTransparent(ss)
          } else this._renderTransparent(this._transparentSubMeshes);
          Fs.setAlphaMode(0)
        }
        if (Fs.setStencilBuffer(!1), Ys && this._edgesRenderers.length) {
          for (let ss = 0; ss < this._edgesRenderers.length; ss++) this._edgesRenderers.data[ss].render();
          Fs.setAlphaMode(0)
        }
        Fs.setStencilBuffer(zs)
      }
      _renderOpaqueSorted(ss) {
        Fs._RenderSorted(ss, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(ss) {
        Fs._RenderSorted(ss, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(ss) {
        Fs._RenderSorted(ss, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(ss, Ms, qs, Ps, Ys) {
        let zs, Xs = 0;
        const ds = qs ? qs.globalPosition : Fs._ZeroVector;
        if (Ps && Ms !== Fs.PainterSortCompare)
          for (; Xs < ss.length; Xs++) zs = ss.data[Xs], zs._alphaIndex = zs.getMesh().alphaIndex, zs._distanceToCamera = as.l.Distance(zs.mw().Yzs.centerWorld, ds);
        const os = ss.length;
        let Bs = ss.data;
        const Os = os !== Bs.length && !gs;
        if (Os) {
          for (gs = !0, vs(bs, os), Xs = 0; Xs < os; Xs++) bs[Xs] = Bs[Xs];
          Bs = bs
        } else os !== Bs.length && (Bs = Bs.slice(0, os));
        try {
          Ms && Fs._StableSort(Bs, os, Ms), Fs._DrawSorted(Bs, os, Ps, Ys)
        } finally {
          Os && (bs.fill(void 0, 0, os), gs = !1)
        }
      }
      static _DrawSorted(ss, Ms, qs, Ps) {
        let as;
        const Ys = ss[0].getMesh().kN();
        for (let bs = 0; bs < Ms; bs++) {
          if (as = ss[bs], Ys._activeMeshesFrozenButKeepClipping && !as.isInFrustum(Ys._frustumPlanes)) continue;
          let Ms = !1;
          if (qs) {
            const ss = as.rB();
            if (ss && ss.needDepthPrePass && !Ps) {
              Ms = !0;
              const qs = ss.kN().hB();
              qs.setColorWrite(!1), qs.setAlphaMode(0), as.render(!1), qs.setColorWrite(!0)
            }
          }
          const gs = as._renderingMesh;
          !Ms && gs._renderRunFollower(as, qs) || as.render(qs)
        }
      }
      static _StableSort(ss, Ms, qs) {
        for (let Ps = 0; Ps < Ms; Ps += 16) {
          const as = Math.min(Ps + 16, Ms);
          for (let Ms = Ps + 1; Ms < as; Ms++) {
            const as = ss[Ms];
            let Ys = Ps,
              bs = Ms;
            for (; Ys < bs;) {
              const Ms = Ys + bs >>> 1;
              qs(as, ss[Ms]) < 0 ? bs = Ms : Ys = Ms + 1
            }
            for (let qs = Ms; qs > Ys; qs--) ss[qs] = ss[qs - 1];
            ss[Ys] = as
          }
        }
        if (!(Ms <= 16)) {
          vs(Ys, Ms);
          try {
            let Ps = ss,
              as = Ys;
            for (let ss = 16; ss < Ms; ss *= 2) {
              for (let bs = 0; bs < Ms; bs += 2 * ss) {
                const Ys = Math.min(bs + ss, Ms),
                  gs = Math.min(bs + 2 * ss, Ms);
                let vs = bs,
                  Fs = Ys,
                  zs = bs;
                if (Ys < gs && qs(Ps[Ys], Ps[Ys - 1]) < 0)
                  for (; vs < Ys && Fs < gs;) as[zs++] = qs(Ps[Fs], Ps[vs]) < 0 ? Ps[Fs++] : Ps[vs++];
                for (; vs < Ys;) as[zs++] = Ps[vs++];
                for (; Fs < gs;) as[zs++] = Ps[Fs++]
              }
              const Ys = as;
              as = Ps, Ps = Ys
            }
            if (Ps !== ss)
              for (let qs = 0; qs < Ms; qs++) ss[qs] = Ps[qs]
          } finally {
            Ys.fill(void 0, 0, Ms)
          }
        }
      }
      static defaultTransparentSortCompare(ss, Ms) {
        return ss._alphaIndex > Ms._alphaIndex ? 1 : ss._alphaIndex < Ms._alphaIndex ? -1 : Fs.backToFrontSortCompare(ss, Ms)
      }
      static backToFrontSortCompare(ss, Ms) {
        return ss._distanceToCamera < Ms._distanceToCamera ? 1 : ss._distanceToCamera > Ms._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(ss, Ms) {
        return ss._distanceToCamera < Ms._distanceToCamera ? -1 : ss._distanceToCamera > Ms._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(ss, Ms) {
        const qs = ss.getMesh(),
          Ps = Ms.getMesh();
        return qs.material && Ps.material ? qs.material.uniqueId - Ps.material.uniqueId : qs.uniqueId - Ps.uniqueId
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
      dispatch(ss, Ms, qs) {
        void 0 === Ms && (Ms = ss.getMesh()), void 0 === qs && (qs = ss.rB()), null !== qs && void 0 !== qs && (qs.needAlphaBlendingForMesh(Ms) ? this._transparentSubMeshes.push(ss) : qs.needAlphaTestingForMesh(Ms) ? (qs.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ss), this._alphaTestSubMeshes.push(ss)) : (qs.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ss), this._opaqueSubMeshes.push(ss)), Ms._renderingGroup = this, Ms._edgesRenderer && Ms.isEnabled() && Ms.isVisible && Ms._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(Ms._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(ss) {
        this._spriteManagers.push(ss), this._empty = !1
      }
      dispatchParticles(ss) {
        this._particleSystems.push(ss), this._empty = !1
      }
      _renderParticles(ss) {
        if (0 === this._particleSystems.length) return;
        const Ms = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let qs = 0; qs < this._particleSystems.length; qs++) {
          const Ps = this._particleSystems.data[qs];
          if (0 === (Ms && Ms.layerMask & Ps.layerMask)) continue;
          const as = Ps.emitter;
          as.position && ss && -1 === ss.indexOf(as) || this._scene._activeParticles.addCount(Ps.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const ss = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let Ms = 0; Ms < this._spriteManagers.length; Ms++) {
          const qs = this._spriteManagers.data[Ms];
          0 !== (ss && ss.layerMask & qs.layerMask) && qs.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    Fs._ZeroVector = as.l.Zero()
  },
  43696: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys
    });
    var Ps = qs(43705);
    class as {}
    class Ys {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ss) {
        this._disableDepthPrePass = ss;
        for (const Ms of this._renderingGroups) Ms.disableDepthPrePass = ss
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(ss) {
        ss !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = ss, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const ss of this._scene.meshes)
          if (ss.iH)
            for (const Ms of ss.iH) Ms._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const ss of this._scene.spriteManagers) ss._wasDispatched = !1;
        for (const ss of this._scene.DH) ss._wasDispatched = !1
      }
      constructor(ss) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new as, this._maintainStateBetweenFrames = !1, this._scene = ss;
        for (let Ms = Ys.MIN_RENDERINGGROUPS; Ms < Ys.MAX_RENDERINGGROUPS; Ms++) this._autoClearDepthStencil[Ms] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(ss) {
        const Ms = ss || 0;
        return this._prepareRenderingGroup(Ms), this._renderingGroups[Ms]
      }
      _clearDepthStencilBuffer() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.hB().clear(null, !1, ss, Ms), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(ss, Ms, qs, Ps) {
        let as = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          bs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          gs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          vs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Fs = arguments.length > 8 ? arguments[8] : void 0,
          zs = arguments.length > 9 ? arguments[9] : void 0;
        const Xs = this._renderingGroupInfo;
        Xs.mO = this._scene, Xs.camera = this._scene.activeCamera, Xs.renderingManager = this;
        const ds = zs ?? this._scene.spriteManagers;
        if (ds && Ps)
          for (let Ys = 0; Ys < ds.length; Ys++) {
            const ss = ds[Ys];
            this.dispatchSprites(ss)
          }
        for (let os = Ys.MIN_RENDERINGGROUPS; os < Ys.MAX_RENDERINGGROUPS; os++) {
          this._depthStencilBufferAlreadyCleaned = os === Ys.MIN_RENDERINGGROUPS;
          const zs = this._renderingGroups[os];
          if (!zs || zs._empty) continue;
          const ds = 1 << os;
          if (Xs.renderingGroupId = os, this._scene.onBeforeRenderingGroupObservable.notifyObservers(Xs, ds), Ys.AUTOCLEAR) {
            const ss = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(os) : this._autoClearDepthStencil[os];
            ss && ss.autoClear && this._clearDepthStencilBuffer(ss.depth, ss.stencil)
          }
          for (let ss = 0, Ms = this._scene._beforeRenderingGroupDrawStage; ss < Ms.length; ss++) {
            Ms[ss].action(os)
          }
          zs.render(ss, Ps, qs, Ms, as, bs, gs, vs, Fs);
          for (let ss = 0, Ms = this._scene._afterRenderingGroupDrawStage; ss < Ms.length; ss++) {
            Ms[ss].action(os)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(Xs, ds)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let ss = Ys.MIN_RENDERINGGROUPS; ss < Ys.MAX_RENDERINGGROUPS; ss++) {
            const Ms = this._renderingGroups[ss];
            Ms && Ms.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let ss = Ys.MIN_RENDERINGGROUPS; ss < Ys.MAX_RENDERINGGROUPS; ss++) {
            const Ms = this._renderingGroups[ss];
            Ms && Ms.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let ss = Ys.MIN_RENDERINGGROUPS; ss < Ys.MAX_RENDERINGGROUPS; ss++) {
          const Ms = this._renderingGroups[ss];
          Ms && Ms.dispose()
        }
      }
      _prepareRenderingGroup(ss) {
        void 0 === this._renderingGroups[ss] && (this._renderingGroups[ss] = new Ps.e(ss, this._scene, this._customOpaqueSortCompareFn[ss], this._customAlphaTestSortCompareFn[ss], this._customTransparentSortCompareFn[ss]), this._renderingGroups[ss].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(ss) {
        this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ss.renderingGroupId).dispatchSprites(ss))
      }
      dispatchParticles(ss) {
        this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ss.renderingGroupId).dispatchParticles(ss))
      }
      dispatch(ss, Ms, qs) {
        void 0 === Ms && (Ms = ss.getMesh()), this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(Ms.renderingGroupId).dispatch(ss, Ms, qs))
      }
      setRenderingOrder(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[ss] = Ms, this._customAlphaTestSortCompareFn[ss] = qs, this._customTransparentSortCompareFn[ss] = Ps, this._renderingGroups[ss]) {
          const Ms = this._renderingGroups[ss];
          Ms.opaqueSortCompareFn = this._customOpaqueSortCompareFn[ss], Ms.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[ss], Ms.transparentSortCompareFn = this._customTransparentSortCompareFn[ss]
        }
      }
      setRenderingAutoClearDepthStencil(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[ss] = {
          autoClear: Ms,
          depth: qs,
          stencil: Ps
        }
      }
      getAutoClearDepthStencilSetup(ss) {
        return this._autoClearDepthStencil[ss]
      }
    }
    Ys.MAX_RENDERINGGROUPS = 4, Ys.MIN_RENDERINGGROUPS = 0, Ys.AUTOCLEAR = !0
  },
  43436: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    class Ps {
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[Ms] !== ss && (ss ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[Ms] = ss, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(ss, Ms, qs, Ps) {
        this._blendConstants[0] === ss && this._blendConstants[1] === Ms && this._blendConstants[2] === qs && this._blendConstants[3] === Ps || (this._blendConstants[0] = ss, this._blendConstants[1] = Ms, this._blendConstants[2] = qs, this._blendConstants[3] = Ps, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(ss, Ms, qs, Ps) {
        const as = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[as + 0] === ss && this._blendFunctionParameters[as + 1] === Ms && this._blendFunctionParameters[as + 2] === qs && this._blendFunctionParameters[as + 3] === Ps || (this._blendFunctionParameters[as + 0] = ss, this._blendFunctionParameters[as + 1] = Ms, this._blendFunctionParameters[as + 2] = qs, this._blendFunctionParameters[as + 3] = Ps, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(ss, Ms) {
        const qs = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[qs + 0] === ss && this._blendEquationParameters[qs + 1] === Ms || (this._blendEquationParameters[qs + 0] = ss, this._blendEquationParameters[qs + 1] = Ms, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== Ms && (this._numTargets = Ms, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== qs && (this._blendDisabledTargetsMask = qs, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (ss.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === Ms || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (Ms > 1 && 0 !== qs && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & qs) ? ss.enable(ss.BLEND) : ss.disable(ss.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (ss.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (ss.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const Ps = ss;
        if (this._isAlphaBlendDirty) {
          for (let as = 0; as < Ms; as++) {
            const Ms = as < this._numTargetEnabled ? as : 0;
            this._alphaBlend[Ms] && 0 === (qs & 1 << as) ? Ps.enableIndexed(ss.BLEND, as) : Ps.disableIndexed(ss.BLEND, as)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let ss = 0; ss < Ms; ss++) {
            const Ms = ss < this._numTargetEnabled ? 4 * ss : 0;
            Ps.blendFuncSeparateIndexed(ss, this._blendFunctionParameters[Ms + 0], this._blendFunctionParameters[Ms + 1], this._blendFunctionParameters[Ms + 2], this._blendFunctionParameters[Ms + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let ss = 0; ss < Ms; ss++) {
            const Ms = ss < this._numTargetEnabled ? 2 * ss : 0;
            Ps.blendEquationSeparateIndexed(ss, this._blendEquationParameters[Ms + 0], this._blendEquationParameters[Ms + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(ss, Ms) {
        let qs = 32774;
        switch (ss) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Ms);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Ms);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, Ms);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, Ms);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, Ms);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, Ms);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, Ms);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, Ms);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, Ms);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, Ms);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Ms);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, Ms);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, Ms);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, Ms);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, Ms);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, Ms);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Ms), qs = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Ms), qs = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, Ms);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, Ms)
        }
        this.setAlphaEquationParameters(qs, qs, Ms)
      }
    }
  },
  43734: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    class Ps {}
    Ps._IsPickingAvailable = !1
  },
  43633: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fq,
      g: () => gq
    });
    var Ps = qs(43637),
      as = qs(43419),
      Ys = qs(43434),
      bs = qs(40093),
      gs = qs(43646);
    class vs {
      constructor() {
        this._count = 0, this._data = {}
      }
      uL(ss) {
        this.clear(), ss.forEach(((ss, Ms) => this.add(ss, Ms)))
      }
      get(ss) {
        const Ms = this._data[ss];
        if (void 0 !== Ms) return Ms
      }
      getOrAddWithFactory(ss, Ms) {
        let qs = this.get(ss);
        return void 0 !== qs || (qs = Ms(ss), qs && this.add(ss, qs)), qs
      }
      getOrAdd(ss, Ms) {
        const qs = this.get(ss);
        return void 0 !== qs ? qs : (this.add(ss, Ms), Ms)
      }
      contains(ss) {
        return void 0 !== this._data[ss]
      }
      add(ss, Ms) {
        return void 0 === this._data[ss] && (this._data[ss] = Ms, ++this._count, !0)
      }
      set(ss, Ms) {
        return void 0 !== this._data[ss] && (this._data[ss] = Ms, !0)
      }
      getAndRemove(ss) {
        const Ms = this.get(ss);
        return void 0 !== Ms ? (delete this._data[ss], --this._count, Ms) : null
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
        for (const Ms in this._data) {
          ss(Ms, this._data[Ms])
        }
      }
      first(ss) {
        for (const Ms in this._data) {
          const qs = ss(Ms, this._data[Ms]);
          if (qs) return qs
        }
        return null
      }
    }
    var Fs = qs(43561),
      zs = qs(40067),
      Xs = qs(43652),
      ds = qs(43671),
      os = qs(43677);
    class Bs {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        this.source = ss, this.pointerX = Ms, this.pointerY = qs, this.meshUnderPointer = Ps, this.sourceEvent = as, this.additionalData = Ys
      }
      static CreateNew(ss, Ms, qs) {
        const Ps = ss.kN();
        return new Bs(ss, Ps.pointerX, Ps.pointerY, Ps.meshUnderPointer || ss, Ms, qs)
      }
      static CreateNewFromSprite(ss, Ms, qs, Ps) {
        return new Bs(ss, Ms.pointerX, Ms.pointerY, Ms.meshUnderPointer, qs, Ps)
      }
      static CreateNewFromScene(ss, Ms) {
        return new Bs(null, ss.pointerX, ss.pointerY, ss.meshUnderPointer, Ms)
      }
      static CreateNewFromPrimitive(ss, Ms, qs, Ps) {
        return new Bs(ss, Ms.x, Ms.y, null, qs, Ps)
      }
    }
    var Os = qs(43686),
      is = qs(43693),
      Ds = qs(43696),
      ts = qs(43711),
      Gs = qs(43395),
      Zs = qs(40091),
      Us = qs(43408),
      Qs = qs(43720);
    class Ws {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const ss in Ws.Triggers)
          if (Object.prototype.hasOwnProperty.call(Ws.Triggers, ss)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const ss in Ws.Triggers)
          if (Object.prototype.hasOwnProperty.call(Ws.Triggers, ss)) {
            const Ms = parseInt(ss);
            if (Ms >= 1 && Ms <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(ss) {
        for (const Ms in Ws.Triggers)
          if (Object.prototype.hasOwnProperty.call(Ws.Triggers, Ms)) {
            if (parseInt(Ms) === ss) return !0
          } return !1
      }
    }
    Ws.Triggers = {};
    var Es, cs, Ss, ps, Hs, Ks, ns, Is = qs(43723);
    ! function(ss) {
      ss[ss.Generic = 0] = "Generic", ss[ss.Keyboard = 1] = "Keyboard", ss[ss.Mouse = 2] = "Mouse", ss[ss.Touch = 3] = "Touch", ss[ss.DualShock = 4] = "DualShock", ss[ss.Xbox = 5] = "Xbox", ss[ss.Switch = 6] = "Switch", ss[ss.DualSense = 7] = "DualSense"
    }(Es || (Es = {})),
    function(ss) {
      ss[ss.Horizontal = 0] = "Horizontal", ss[ss.Vertical = 1] = "Vertical", ss[ss.LeftClick = 2] = "LeftClick", ss[ss.MiddleClick = 3] = "MiddleClick", ss[ss.RightClick = 4] = "RightClick", ss[ss.BrowserBack = 5] = "BrowserBack", ss[ss.BrowserForward = 6] = "BrowserForward", ss[ss.MouseWheelX = 7] = "MouseWheelX", ss[ss.MouseWheelY = 8] = "MouseWheelY", ss[ss.MouseWheelZ = 9] = "MouseWheelZ", ss[ss.Move = 12] = "Move"
    }(cs || (cs = {})),
    function(ss) {
      ss[ss.Horizontal = 0] = "Horizontal", ss[ss.Vertical = 1] = "Vertical", ss[ss.LeftClick = 2] = "LeftClick", ss[ss.MiddleClick = 3] = "MiddleClick", ss[ss.RightClick = 4] = "RightClick", ss[ss.BrowserBack = 5] = "BrowserBack", ss[ss.BrowserForward = 6] = "BrowserForward", ss[ss.MouseWheelX = 7] = "MouseWheelX", ss[ss.MouseWheelY = 8] = "MouseWheelY", ss[ss.MouseWheelZ = 9] = "MouseWheelZ", ss[ss.DeltaHorizontal = 10] = "DeltaHorizontal", ss[ss.DeltaVertical = 11] = "DeltaVertical"
    }(Ss || (Ss = {})),
    function(ss) {
      ss[ss.Cross = 0] = "Cross", ss[ss.Circle = 1] = "Circle", ss[ss.Square = 2] = "Square", ss[ss.Triangle = 3] = "Triangle", ss[ss.L1 = 4] = "L1", ss[ss.R1 = 5] = "R1", ss[ss.L2 = 6] = "L2", ss[ss.R2 = 7] = "R2", ss[ss.Share = 8] = "Share", ss[ss.Options = 9] = "Options", ss[ss.L3 = 10] = "L3", ss[ss.R3 = 11] = "R3", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.TouchPad = 17] = "TouchPad", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(ps || (ps = {})),
    function(ss) {
      ss[ss.Cross = 0] = "Cross", ss[ss.Circle = 1] = "Circle", ss[ss.Square = 2] = "Square", ss[ss.Triangle = 3] = "Triangle", ss[ss.L1 = 4] = "L1", ss[ss.R1 = 5] = "R1", ss[ss.L2 = 6] = "L2", ss[ss.R2 = 7] = "R2", ss[ss.Create = 8] = "Create", ss[ss.Options = 9] = "Options", ss[ss.L3 = 10] = "L3", ss[ss.R3 = 11] = "R3", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.TouchPad = 17] = "TouchPad", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(Hs || (Hs = {})),
    function(ss) {
      ss[ss.A = 0] = "A", ss[ss.B = 1] = "B", ss[ss.X = 2] = "X", ss[ss.Y = 3] = "Y", ss[ss.LB = 4] = "LB", ss[ss.RB = 5] = "RB", ss[ss.LT = 6] = "LT", ss[ss.RT = 7] = "RT", ss[ss.Back = 8] = "Back", ss[ss.Start = 9] = "Start", ss[ss.LS = 10] = "LS", ss[ss.RS = 11] = "RS", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.LStickXAxis = 17] = "LStickXAxis", ss[ss.LStickYAxis = 18] = "LStickYAxis", ss[ss.RStickXAxis = 19] = "RStickXAxis", ss[ss.RStickYAxis = 20] = "RStickYAxis"
    }(Ks || (Ks = {})),
    function(ss) {
      ss[ss.B = 0] = "B", ss[ss.A = 1] = "A", ss[ss.Y = 2] = "Y", ss[ss.X = 3] = "X", ss[ss.L = 4] = "L", ss[ss.R = 5] = "R", ss[ss.ZL = 6] = "ZL", ss[ss.ZR = 7] = "ZR", ss[ss.Minus = 8] = "Minus", ss[ss.Plus = 9] = "Plus", ss[ss.LS = 10] = "LS", ss[ss.RS = 11] = "RS", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.Capture = 17] = "Capture", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(ns || (ns = {}));
    var ks = qs(43726);
    class xs {
      static CreateDeviceEvent(ss, Ms, qs, Ps, as, Ys, bs) {
        switch (ss) {
          case Es.Keyboard:
            return this._CreateKeyboardEvent(qs, Ps, as, Ys);
          case Es.Mouse:
            if (qs === cs.MouseWheelX || qs === cs.MouseWheelY || qs === cs.MouseWheelZ) return this._CreateWheelEvent(ss, Ms, qs, Ps, as, Ys);
          case Es.Touch:
            return this._CreatePointerEvent(ss, Ms, qs, Ps, as, Ys, bs);
          default:
            throw `Unable to generate event for device ${Es[ss]}`
        }
      }
      static _CreatePointerEvent(ss, Ms, qs, Ps, as, Ys, bs) {
        const gs = this._CreateMouseEvent(ss, Ms, qs, Ps, as, Ys);
        ss === Es.Mouse ? (gs.deviceType = Es.Mouse, gs.pointerId = 1, gs.pointerType = "mouse") : (gs.deviceType = Es.Touch, gs.pointerId = bs ?? Ms, gs.pointerType = "touch");
        let vs = 0;
        return vs += as.pollInput(ss, Ms, cs.LeftClick), vs += 2 * as.pollInput(ss, Ms, cs.RightClick), vs += 4 * as.pollInput(ss, Ms, cs.MiddleClick), gs.buttons = vs, qs === cs.Move ? gs.type = "pointermove" : qs >= cs.LeftClick && qs <= cs.RightClick && (gs.type = 1 === Ps ? "pointerdown" : "pointerup", gs.button = qs - 2), gs
      }
      static _CreateWheelEvent(ss, Ms, qs, Ps, as, Ys) {
        const bs = this._CreateMouseEvent(ss, Ms, qs, Ps, as, Ys);
        switch (bs.pointerId = 1, bs.type = "wheel", bs.deltaMode = ks.d.DOM_DELTA_PIXEL, bs.deltaX = 0, bs.deltaY = 0, bs.deltaZ = 0, qs) {
          case cs.MouseWheelX:
            bs.deltaX = Ps;
            break;
          case cs.MouseWheelY:
            bs.deltaY = Ps;
            break;
          case cs.MouseWheelZ:
            bs.deltaZ = Ps
        }
        return bs
      }
      static _CreateMouseEvent(ss, Ms, qs, Ps, as, Ys) {
        const bs = this._CreateEvent(Ys),
          gs = as.pollInput(ss, Ms, cs.Horizontal),
          vs = as.pollInput(ss, Ms, cs.Vertical);
        return Ys ? (bs.movementX = 0, bs.movementY = 0, bs.offsetX = bs.movementX - Ys.getBoundingClientRect().x, bs.offsetY = bs.movementY - Ys.getBoundingClientRect().y) : (bs.movementX = as.pollInput(ss, Ms, 10), bs.movementY = as.pollInput(ss, Ms, 11), bs.offsetX = 0, bs.offsetY = 0), this._CheckNonCharacterKeys(bs, as), bs.clientX = gs, bs.clientY = vs, bs.x = gs, bs.y = vs, bs.deviceType = ss, bs.deviceSlot = Ms, bs.inputIndex = qs, bs
      }
      static _CreateKeyboardEvent(ss, Ms, qs, Ps) {
        const as = this._CreateEvent(Ps);
        return this._CheckNonCharacterKeys(as, qs), as.deviceType = Es.Keyboard, as.deviceSlot = 0, as.inputIndex = ss, as.type = 1 === Ms ? "keydown" : "keyup", as.key = String.fromCharCode(ss), as.keyCode = ss, as
      }
      static _CheckNonCharacterKeys(ss, Ms) {
        const qs = Ms.isDeviceAvailable(Es.Keyboard),
          Ps = qs && 1 === Ms.pollInput(Es.Keyboard, 0, 18),
          as = qs && 1 === Ms.pollInput(Es.Keyboard, 0, 17),
          Ys = qs && (1 === Ms.pollInput(Es.Keyboard, 0, 91) || 1 === Ms.pollInput(Es.Keyboard, 0, 92) || 1 === Ms.pollInput(Es.Keyboard, 0, 93)),
          bs = qs && 1 === Ms.pollInput(Es.Keyboard, 0, 16);
        ss.altKey = Ps, ss.ctrlKey = as, ss.metaKey = Ys, ss.shiftKey = bs
      }
      static _CreateEvent(ss) {
        const Ms = {
          preventDefault: () => {}
        };
        return Ms.target = ss, Ms
      }
    }
    class Ls {
      constructor(ss, Ms, qs) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(ss, Ms, ((ss, Ms, Ps, as) => {
          const Ys = xs.CreateDeviceEvent(ss, Ms, Ps, as, this);
          qs(ss, Ms, Ys)
        })) : this._createDummyNativeInput()
      }
      pollInput(ss, Ms, qs) {
        return this._nativeInput.pollInput(ss, Ms, qs)
      }
      isDeviceAvailable(ss) {
        return ss === Es.Mouse || ss === Es.Touch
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
    const Ts = Object.keys(cs).length / 2;
    class ls {
      constructor(ss, Ms, qs, as) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = Ps.j.IsSafari(), this._usingMacOs = (0, Gs.h)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = ss => {}, this._keyboardUpEvent = ss => {}, this._keyboardBlurEvent = ss => {}, this._pointerMoveEvent = ss => {}, this._pointerDownEvent = ss => {}, this._pointerUpEvent = ss => {}, this._pointerCancelEvent = ss => {}, this._pointerCancelTouch = ss => {}, this._pointerLeaveEvent = ss => {}, this._pointerWheelEvent = ss => {}, this._pointerBlurEvent = ss => {}, this._pointerMacOsChromeOutEvent = ss => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, Gs.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, Gs.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = ss => {}, this._gamepadDisconnectedEvent = ss => {}, this._eventPrefix = Ps.j.GetPointerPrefix(ss), this._engine = ss, this._onDeviceConnected = Ms, this._onDeviceDisconnected = qs, this._onInputChanged = as, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(ss, Ms, qs) {
        const as = this._inputs[ss][Ms];
        if (!as) throw `Unable to find device ${Es[ss]}`;
        ss >= Es.DualShock && ss <= Es.DualSense && this._updateDevice(ss, Ms, qs);
        const Ys = as[qs];
        if (void 0 === Ys) throw `Unable to find input ${qs} for device ${Es[ss]} in slot ${Ms}`;
        return qs === cs.Move && Ps.j.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Ys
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
                for (const Ms in ss) {
                  const qs = ss[+Ms];
                  if (qs)
                    for (let ss = 0; ss < qs.length; ss++) qs[ss] = 0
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
          for (const Ms of ss) Ms && this._addGamePad(Ms)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(Es.Mouse, 0, 0, 0)
      }
      _addGamePad(ss) {
        const Ms = this._getGamepadDeviceType(ss.id),
          qs = ss.index;
        this._gamepads = this._gamepads || new Array(ss.index + 1), this._registerDevice(Ms, qs, ss.buttons.length + ss.axes.length), this._gamepads[qs] = Ms
      }
      _addPointerDevice(ss, Ms, qs, Ps) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(ss, Ms, Ts);
        const as = this._inputs[ss][Ms];
        as[0] = qs, as[1] = Ps
      }
      _registerDevice(ss, Ms, qs) {
        if (void 0 === Ms) throw `Unable to register device ${Es[ss]} to undefined slot.`;
        if (this._inputs[ss] || (this._inputs[ss] = {}), !this._inputs[ss][Ms]) {
          const Ps = new Array(qs);
          Ps.fill(0), this._inputs[ss][Ms] = Ps, this._onDeviceConnected(ss, Ms)
        }
      }
      _unregisterDevice(ss, Ms) {
        this._inputs[ss][Ms] && (delete this._inputs[ss][Ms], this._onDeviceDisconnected(ss, Ms))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = ss => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Es.Keyboard, 0, 255));
          const Ms = this._inputs[Es.Keyboard][0];
          if (Ms) {
            Ms[ss.keyCode] = 1;
            const qs = ss;
            qs.inputIndex = ss.keyCode, this._usingMacOs && ss.metaKey && "Meta" !== ss.key && (this._metaKeys.includes(ss.keyCode) || this._metaKeys.push(ss.keyCode)), this._onInputChanged(Es.Keyboard, 0, qs)
          }
        }, this._keyboardUpEvent = ss => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Es.Keyboard, 0, 255));
          const Ms = this._inputs[Es.Keyboard][0];
          if (Ms) {
            Ms[ss.keyCode] = 0;
            const qs = ss;
            if (qs.inputIndex = ss.keyCode, this._usingMacOs && "Meta" === ss.key && this._metaKeys.length > 0) {
              for (const ss of this._metaKeys) {
                const qs = xs.CreateDeviceEvent(Es.Keyboard, 0, ss, 0, this, this._elementToAttachTo);
                Ms[ss] = 0, this._onInputChanged(Es.Keyboard, 0, qs)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(Es.Keyboard, 0, qs)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const ss = this._inputs[Es.Keyboard][0];
            for (let Ms = 0; Ms < ss.length; Ms++)
              if (0 !== ss[Ms]) {
                ss[Ms] = 0;
                const qs = xs.CreateDeviceEvent(Es.Keyboard, 0, Ms, 0, this, this._elementToAttachTo);
                this._onInputChanged(Es.Keyboard, 0, qs)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, Gs.h)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let Ps = 0; Ps < this._maxTouchPoints; Ps++) this._activeTouchIds[Ps] = -1;
        this._pointerMoveEvent = ss => {
          const Ms = this._getPointerType(ss);
          let qs = Ms === Es.Mouse ? 0 : this._activeTouchIds.indexOf(ss.pointerId);
          if (Ms === Es.Touch && -1 === qs) {
            if (0 === ss.buttons) return;
            const as = this._activeTouchIds.indexOf(-1);
            if (!(as >= 0)) return void Ps.j.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            qs = as, this._activeTouchIds[as] = ss.pointerId, this._onDeviceConnected(Ms, qs)
          }
          this._inputs[Ms] || (this._inputs[Ms] = {}), this._inputs[Ms][qs] || this._addPointerDevice(Ms, qs, ss.clientX, ss.clientY);
          const as = this._inputs[Ms][qs];
          if (as) {
            const Ps = ss;
            Ps.inputIndex = cs.Move, as[cs.Horizontal] = ss.clientX, as[cs.Vertical] = ss.clientY, Ms === Es.Touch && 0 === as[cs.LeftClick] && (as[cs.LeftClick] = 1), void 0 === ss.pointerId && (ss.pointerId = this._mouseId), this._onInputChanged(Ms, qs, Ps), this._usingSafari || -1 === ss.button || (Ps.inputIndex = ss.button + 2, as[ss.button + 2] = as[ss.button + 2] ? 0 : 1, this._onInputChanged(Ms, qs, Ps))
          }
        }, this._pointerDownEvent = ss => {
          const Ms = this._getPointerType(ss);
          let qs = Ms === Es.Mouse ? 0 : ss.pointerId;
          if (Ms === Es.Touch) {
            let Ms = this._activeTouchIds.indexOf(ss.pointerId);
            if (-1 === Ms && (Ms = this._activeTouchIds.indexOf(-1)), !(Ms >= 0)) return void Ps.j.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            qs = Ms, this._activeTouchIds[Ms] = ss.pointerId
          }
          this._inputs[Ms] || (this._inputs[Ms] = {}), this._inputs[Ms][qs] ? Ms === Es.Touch && this._onDeviceConnected(Ms, qs) : this._addPointerDevice(Ms, qs, ss.clientX, ss.clientY);
          const as = this._inputs[Ms][qs];
          if (as) {
            const Ps = as[cs.Horizontal],
              bs = as[cs.Vertical];
            if (Ms === Es.Mouse) {
              if (void 0 === ss.pointerId && (ss.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (Ys) {}
            } else if (ss.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(ss.pointerId)
            } catch (Ys) {}
            as[cs.Horizontal] = ss.clientX, as[cs.Vertical] = ss.clientY, as[ss.button + 2] = 1;
            const gs = ss;
            gs.inputIndex = ss.button + 2, this._onInputChanged(Ms, qs, gs), Ps === ss.clientX && bs === ss.clientY || (gs.inputIndex = cs.Move, this._onInputChanged(Ms, qs, gs))
          }
        }, this._pointerUpEvent = ss => {
          const Ms = this._getPointerType(ss),
            qs = Ms === Es.Mouse ? 0 : this._activeTouchIds.indexOf(ss.pointerId);
          if (Ms === Es.Touch) {
            if (-1 === qs) return;
            this._activeTouchIds[qs] = -1
          }
          const Ps = this._inputs[Ms]?.[qs];
          let as = ss.button,
            Ys = Ps && 0 !== Ps[as + 2];
          if (!Ys && this._isUsingFirefox && this._usingMacOs && Ps && (as = 2 === as ? 0 : 2, Ys = 0 !== Ps[as + 2]), Ys) {
            const Ys = Ps[cs.Horizontal],
              bs = Ps[cs.Vertical];
            Ps[cs.Horizontal] = ss.clientX, Ps[cs.Vertical] = ss.clientY, Ps[as + 2] = 0;
            const gs = ss;
            void 0 === ss.pointerId && (ss.pointerId = this._mouseId), Ys === ss.clientX && bs === ss.clientY || (gs.inputIndex = cs.Move, this._onInputChanged(Ms, qs, gs)), gs.inputIndex = as + 2, Ms === Es.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : ss.pointerId && this._elementToAttachTo.hasPointerCapture?.(ss.pointerId) && this._elementToAttachTo.releasePointerCapture(ss.pointerId), this._onInputChanged(Ms, qs, gs), Ms === Es.Touch && this._onDeviceDisconnected(Ms, qs)
          }
        }, this._pointerCancelTouch = ss => {
          const Ms = this._activeTouchIds.indexOf(ss);
          if (-1 === Ms) return;
          this._elementToAttachTo.hasPointerCapture?.(ss) && this._elementToAttachTo.releasePointerCapture(ss), this._inputs[Es.Touch][Ms][cs.LeftClick] = 0;
          const qs = xs.CreateDeviceEvent(Es.Touch, Ms, cs.LeftClick, 0, this, this._elementToAttachTo, ss);
          this._onInputChanged(Es.Touch, Ms, qs), this._activeTouchIds[Ms] = -1, this._onDeviceDisconnected(Es.Touch, Ms)
        }, this._pointerCancelEvent = ss => {
          if ("mouse" === ss.pointerType) {
            const ss = this._inputs[Es.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Ms = cs.LeftClick; Ms <= cs.BrowserForward; Ms++)
              if (1 === ss[Ms]) {
                ss[Ms] = 0;
                const qs = xs.CreateDeviceEvent(Es.Mouse, 0, Ms, 0, this, this._elementToAttachTo);
                this._onInputChanged(Es.Mouse, 0, qs)
              }
          } else this._pointerCancelTouch(ss.pointerId)
        }, this._pointerLeaveEvent = ss => {
          "pen" === ss.pointerType && this._pointerCancelTouch(ss.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let ss = !1;
        const Ms = function() {};
        try {
          const qs = Object.defineProperty({}, "passive", {
            get: function() {
              ss = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", Ms, qs), this._elementToAttachTo.removeEventListener("test", Ms, qs)
        } catch (qs) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(Es.Mouse)) {
            const ss = this._inputs[Es.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Ms = cs.LeftClick; Ms <= cs.BrowserForward; Ms++)
              if (1 === ss[Ms]) {
                ss[Ms] = 0;
                const qs = xs.CreateDeviceEvent(Es.Mouse, 0, Ms, 0, this, this._elementToAttachTo);
                this._onInputChanged(Es.Mouse, 0, qs)
              }
          }
          if (this.isDeviceAvailable(Es.Touch)) {
            const ss = this._inputs[Es.Touch];
            for (let Ms = 0; Ms < this._activeTouchIds.length; Ms++) {
              const qs = this._activeTouchIds[Ms];
              if (this._elementToAttachTo.hasPointerCapture?.(qs) && this._elementToAttachTo.releasePointerCapture(qs), -1 !== qs && 1 === ss[Ms]?.[cs.LeftClick]) {
                ss[Ms][cs.LeftClick] = 0;
                const Ps = xs.CreateDeviceEvent(Es.Touch, Ms, cs.LeftClick, 0, this, this._elementToAttachTo, qs);
                this._onInputChanged(Es.Touch, Ms, Ps), this._activeTouchIds[Ms] = -1, this._onDeviceDisconnected(Es.Touch, Ms)
              }
            }
          }
        }, this._pointerWheelEvent = ss => {
          const Ms = Es.Mouse;
          this._inputs[Ms] || (this._inputs[Ms] = []), this._inputs[Ms][0] || (this._pointerActive = !0, this._registerDevice(Ms, 0, Ts));
          const qs = this._inputs[Ms][0];
          if (qs) {
            qs[cs.MouseWheelX] = ss.deltaX || 0, qs[cs.MouseWheelY] = ss.deltaY || ss.wheelDelta || 0, qs[cs.MouseWheelZ] = ss.deltaZ || 0;
            const Ps = ss;
            void 0 === ss.pointerId && (ss.pointerId = this._mouseId), 0 !== qs[cs.MouseWheelX] && (Ps.inputIndex = cs.MouseWheelX, this._onInputChanged(Ms, 0, Ps)), 0 !== qs[cs.MouseWheelY] && (Ps.inputIndex = cs.MouseWheelY, this._onInputChanged(Ms, 0, Ps)), 0 !== qs[cs.MouseWheelZ] && (Ps.inputIndex = cs.MouseWheelZ, this._onInputChanged(Ms, 0, Ps))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = ss => {
          ss.buttons > 1 && this._pointerCancelEvent(ss)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!ss && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(Es.Mouse)) {
            const ss = this._inputs[Es.Mouse][0];
            ss[cs.MouseWheelX] = 0, ss[cs.MouseWheelY] = 0, ss[cs.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = ss => {
          this._addGamePad(ss.gamepad)
        }, this._gamepadDisconnectedEvent = ss => {
          if (this._gamepads) {
            const Ms = this._getGamepadDeviceType(ss.gamepad.id),
              qs = ss.gamepad.index;
            this._unregisterDevice(Ms, qs), delete this._gamepads[qs]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(ss, Ms, qs) {
        const Ps = navigator.getGamepads()[Ms];
        if (Ps && ss === this._gamepads[Ms]) {
          const as = this._inputs[ss][Ms];
          qs >= Ps.buttons.length ? as[qs] = Ps.axes[qs - Ps.buttons.length].valueOf() : as[qs] = Ps.buttons[qs].value
        }
      }
      _getGamepadDeviceType(ss) {
        return -1 !== ss.indexOf("054c") ? -1 !== ss.indexOf("0ce6") ? Es.DualSense : Es.DualShock : -1 !== ss.indexOf("Xbox One") || -1 !== ss.search("Xbox 360") || -1 !== ss.search("xinput") || -1 !== ss.indexOf("045e") && -1 === ss.indexOf("Surface Dock") ? Es.Xbox : -1 !== ss.indexOf("057e") ? Es.Switch : Es.Generic
      }
      _getPointerType(ss) {
        let Ms = Es.Mouse;
        return ("touch" === ss.pointerType || "pen" === ss.pointerType || ss.touches) && (Ms = Es.Touch), Ms
      }
    }
    class As {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = Ms, this.deviceSlot = qs, this.onInputChangedObservable = new bs.d, this._deviceInputSystem = ss
      }
      getInput(ss) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, ss)
      }
    }
    class fs {
      constructor(ss) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = ss => {
          for (let Ms = 0; Ms < this._devices.length; Ms++) {
            const qs = this._devices[Ms];
            for (const Ps in qs) {
              const qs = +Ps;
              ss._addDevice(new As(this._deviceInputSystem, Ms, qs))
            }
          }
          this._registeredManagers.push(ss)
        }, this.unregisterManager = ss => {
          const Ms = this._registeredManagers.indexOf(ss);
          Ms > -1 && this._registeredManagers.splice(Ms, 1)
        };
        const Ms = Object.keys(Es).length / 2;
        this._devices = new Array(Ms);
        const qs = (ss, Ms) => {
            this._devices[ss] || (this._devices[ss] = new Array), this._devices[ss][Ms] || (this._devices[ss][Ms] = Ms);
            for (const qs of this._registeredManagers) {
              const Ps = new As(this._deviceInputSystem, ss, Ms);
              qs._addDevice(Ps)
            }
          },
          Ps = (ss, Ms) => {
            this._devices[ss]?.[Ms] && delete this._devices[ss][Ms];
            for (const qs of this._registeredManagers) qs._removeDevice(ss, Ms)
          },
          as = (ss, Ms, qs) => {
            if (qs)
              for (const Ps of this._registeredManagers) Ps._onInputChanged(ss, Ms, qs)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new Ls(qs, Ps, as) : this._deviceInputSystem = new ls(ss, qs, Ps, as)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class Rs {
      getDeviceSource(ss, Ms) {
        if (void 0 === Ms) {
          if (void 0 === this._firstDevice[ss]) return null;
          Ms = this._firstDevice[ss]
        }
        return this._devices[ss] && void 0 !== this._devices[ss][Ms] ? this._devices[ss][Ms] : null
      }
      getDeviceSources(ss) {
        return this._devices[ss] ? this._devices[ss].filter((ss => !!ss)) : []
      }
      constructor(ss) {
        const Ms = Object.keys(Es).length / 2;
        this._devices = new Array(Ms), this._firstDevice = new Array(Ms), this._engine = ss, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new fs(ss)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new bs.d((ss => {
          for (const Ms of this._devices)
            if (Ms)
              for (const qs of Ms) qs && this.onDeviceConnectedObservable.notifyObserver(ss, qs)
        })), this.onDeviceDisconnectedObservable = new bs.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = ss.lN.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.lN.remove(this._onDisposeObserver)
      }
      _addDevice(ss) {
        this._devices[ss.deviceType] || (this._devices[ss.deviceType] = []), this._devices[ss.deviceType][ss.deviceSlot] || (this._devices[ss.deviceType][ss.deviceSlot] = ss, this._updateFirstDevices(ss.deviceType)), this.onDeviceConnectedObservable.notifyObservers(ss)
      }
      _removeDevice(ss, Ms) {
        const qs = this._devices[ss]?.[Ms];
        this.onDeviceDisconnectedObservable.notifyObservers(qs), this._devices[ss]?.[Ms] && delete this._devices[ss][Ms], this._updateFirstDevices(ss)
      }
      _onInputChanged(ss, Ms, qs) {
        this._devices[ss]?.[Ms]?.onInputChangedObservable.notifyObservers(qs)
      }
      _updateFirstDevices(ss) {
        switch (ss) {
          case Es.Keyboard:
          case Es.Mouse:
            this._firstDevice[ss] = 0;
            break;
          case Es.Touch:
          case Es.DualSense:
          case Es.DualShock:
          case Es.Xbox:
          case Es.Switch:
          case Es.Generic: {
            delete this._firstDevice[ss];
            const Ms = this._devices[ss];
            if (Ms)
              for (let qs = 0; qs < Ms.length; qs++)
                if (Ms[qs]) {
                  this._firstDevice[ss] = qs;
                  break
                } break
          }
        }
      }
    }
    var ys = qs(43734);
    class Cs {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get kz() {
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
      set kz(ss) {
        this._doubleClick = ss
      }
      set hasSwiped(ss) {
        this._hasSwiped = ss
      }
      set ignore(ss) {
        this._ignore = ss
      }
    }
    class es {
      constructor(ss) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new zs.k(0, 0), this._previousStartingPointerPosition = new zs.k(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = ss || Zs.d.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(ss) {
        return this._meshUnderPointerId[ss] || null
      }
      get unTranslatedPointer() {
        return new zs.k(this._unTranslatedPointerX, this._unTranslatedPointerY)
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
        const Ms = this._scene.hB().getInputElementClientRect();
        Ms && (this._pointerX = ss.clientX - Ms.left, this._pointerY = ss.clientY - Ms.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(ss, Ms) {
        const qs = this._scene,
          Ps = qs.hB(),
          as = Ps.getInputElement();
        as && (as.tabIndex = Ps.canvasTabIndex, qs.doNotHandleCursors || (as.style.cursor = qs.defaultCursor)), this._setCursorAndPointerOverMesh(ss, Ms, qs);
        for (const gs of qs._pointerMoveStage) {
          ss = ss || this._pickMove(Ms);
          const qs = !!ss?.pickedMesh;
          ss = gs.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, qs, as)
        }
        const Ys = Ms.inputIndex >= cs.MouseWheelX && Ms.inputIndex <= cs.MouseWheelZ ? Qs.e.POINTERWHEEL : Qs.e.POINTERMOVE;
        let bs;
        qs.onPointerMove && (ss = ss || this._pickMove(Ms), qs.onPointerMove(Ms, ss, Ys)), ss ? (bs = new Qs.l(Ys, Ms, ss), this._setRayOnPointerInfo(ss, Ms)) : (bs = new Qs.l(Ys, Ms, null, this), this._movePointerInfo = bs), qs.onPointerObservable.hasObservers() && qs.onPointerObservable.notifyObservers(bs, Ys)
      }
      _setRayOnPointerInfo(ss, Ms) {
        const qs = this._scene;
        ss && ys.d._IsPickingAvailable && (ss.ray || (ss.ray = qs.createPickingRay(Ms.offsetX, Ms.offsetY, zs.c.Identity(), qs.activeCamera)))
      }
      _addCameraPointerObserver(ss, Ms) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(ss, Ms)
      }
      _removeCameraPointerObserver(ss) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(ss)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(ss, Ms, qs) {
        const Ps = this._scene,
          as = new Qs.i(qs, Ms, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return ss && (as.originalPickingInfo = ss, as.ray = ss.ray, "xr-near" === Ms.pointerType && ss.originMesh && (as.nearInteractionPickingInfo = ss)), Ps.onPrePointerObservable.notifyObservers(as, qs), !!as.skipOnPointerObservable
      }
      _pickMove(ss) {
        const Ms = this._scene,
          qs = Ms.Jo(this._unTranslatedPointerX, this._unTranslatedPointerY, Ms.pointerMovePredicate, Ms.pointerMoveFastCheck, Ms.cameraToUseForPointers, Ms.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(qs, ss, Ms), qs
      }
      _updateMeshUnderPointer() {
        const ss = this._scene;
        if (!ss.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || ss.skipPointerMovePicking || !ss.cameraToUseForPointers && !ss.activeCamera) return;
        this._ensurePointerMovePredicate();
        const Ms = this._pointerX,
          qs = this._pointerY,
          Ps = this._unTranslatedPointerX,
          as = this._unTranslatedPointerY;
        for (const Ys of this._latestPointerMoveEvents.values()) this._pointerX = Ys.pointerX, this._pointerY = Ys.pointerY, this._unTranslatedPointerX = Ys.unTranslatedPointerX, this._unTranslatedPointerY = Ys.unTranslatedPointerY, this._pickMove(Ys.event);
        this._pointerX = Ms, this._pointerY = qs, this._unTranslatedPointerX = Ps, this._unTranslatedPointerY = as
      }
      _ensurePointerMovePredicate() {
        const ss = this._scene;
        ss.pointerMovePredicate || (ss.pointerMovePredicate = Ms => (Ms._isPointerMovePickable ?? Ms.MJ) && Ms.isVisible && Ms.isReady() && Ms.isEnabled() && (Ms.enablePointerMoveEvents || ss.constantlyUpdateMeshUnderPointer || null !== Ms._getActionManagerForTrigger()) && (!ss.cameraToUseForPointers || 0 !== (ss.cameraToUseForPointers.layerMask & Ms.layerMask)))
      }
      _setCursorAndPointerOverMesh(ss, Ms, qs) {
        const Ps = qs.hB().getInputElement();
        if (ss?.pickedMesh) {
          if (this.setPointerOverMesh(ss.pickedMesh, Ms.pointerId, ss, Ms), !qs.doNotHandleCursors && Ps && this._pointerOverMesh) {
            const ss = this._pointerOverMesh._getActionManagerForTrigger();
            ss && ss.hasPointerTriggers && (Ps.style.cursor = ss.hoverCursor || qs.hoverCursor)
          }
        } else this.setPointerOverMesh(null, Ms.pointerId, ss, Ms)
      }
      simulatePointerMove(ss, Ms) {
        const qs = new PointerEvent("pointermove", Ms);
        qs.inputIndex = cs.Move, this._checkPrePointerObservable(ss, qs, Qs.e.POINTERMOVE) || this._processPointerMove(ss, qs)
      }
      simulatePointerDown(ss, Ms) {
        const qs = new PointerEvent("pointerdown", Ms);
        qs.inputIndex = qs.button + 2, this._checkPrePointerObservable(ss, qs, Qs.e.POINTERDOWN) || this._processPointerDown(ss, qs)
      }
      _processPointerDown(ss, Ms) {
        const qs = this._scene;
        if (ss?.pickedMesh) {
          this._pickedDownMesh = ss.pickedMesh;
          const Ps = ss.pickedMesh._getActionManagerForTrigger();
          if (Ps) {
            if (Ps.hasPickTriggers) switch (Ps.processTrigger(5, new Bs(ss.pickedMesh, qs.pointerX, qs.pointerY, ss.pickedMesh, Ms, ss)), Ms.button) {
              case 0:
                Ps.processTrigger(2, new Bs(ss.pickedMesh, qs.pointerX, qs.pointerY, ss.pickedMesh, Ms, ss));
                break;
              case 1:
                Ps.processTrigger(4, new Bs(ss.pickedMesh, qs.pointerX, qs.pointerY, ss.pickedMesh, Ms, ss));
                break;
              case 2:
                Ps.processTrigger(3, new Bs(ss.pickedMesh, qs.pointerX, qs.pointerY, ss.pickedMesh, Ms, ss))
            }
            Ps.hasSpecificTrigger(8) && window.setTimeout((() => {
              const ss = qs.Jo(this._unTranslatedPointerX, this._unTranslatedPointerY, (ss => ss.MJ && ss.isVisible && ss.isReady() && ss.actionManager && ss.actionManager.hasSpecificTrigger(8) && ss === this._pickedDownMesh), !1, qs.cameraToUseForPointers);
              ss?.pickedMesh && Ps && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > es.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, Ps.processTrigger(8, Bs.CreateNew(ss.pickedMesh, Ms)))
            }), es.LongPressDelay)
          }
        } else
          for (const Ys of qs._pointerDownStage) ss = Ys.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, Ms, !1);
        let Ps;
        const as = Qs.e.POINTERDOWN;
        ss ? (qs.onPointerDown && qs.onPointerDown(Ms, ss, as), Ps = new Qs.l(as, Ms, ss), this._setRayOnPointerInfo(ss, Ms)) : Ps = new Qs.l(as, Ms, null, this), qs.onPointerObservable.hasObservers() && qs.onPointerObservable.notifyObservers(Ps, as)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(ss, Ms, qs) {
        const Ps = new PointerEvent("pointerup", Ms);
        Ps.inputIndex = cs.Move;
        const as = new Cs;
        qs ? as.kz = !0 : as.singleClick = !0, this._checkPrePointerObservable(ss, Ps, Qs.e.POINTERUP) || this._processPointerUp(ss, Ps, as)
      }
      _processPointerUp(ss, Ms, qs) {
        const Ps = this._scene;
        if (ss?.pickedMesh) {
          if (this._pickedUpMesh = ss.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (Ps.onPointerPick && Ps.onPointerPick(Ms, ss), qs.singleClick && !qs.ignore && Ps.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const qs = Qs.e.POINTERPICK,
              as = new Qs.l(qs, Ms, ss);
            this._setRayOnPointerInfo(ss, Ms), Ps.onPointerObservable.notifyObservers(as, qs)
          }
          const as = ss.pickedMesh._getActionManagerForTrigger();
          if (as && !qs.ignore) {
            as.processTrigger(7, Bs.CreateNew(ss.pickedMesh, Ms, ss)), !qs.hasSwiped && qs.singleClick && as.processTrigger(1, Bs.CreateNew(ss.pickedMesh, Ms, ss));
            const Ps = ss.pickedMesh._getActionManagerForTrigger(6);
            qs.kz && Ps && Ps.processTrigger(6, Bs.CreateNew(ss.pickedMesh, Ms, ss))
          }
        } else if (!qs.ignore)
          for (const as of Ps._pointerUpStage) ss = as.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, Ms, qs.kz);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const ss = this._pickedDownMesh._getActionManagerForTrigger(16);
          ss && ss.processTrigger(16, Bs.CreateNew(this._pickedDownMesh, Ms))
        }
        if (!qs.ignore) {
          const as = new Qs.l(Qs.e.POINTERUP, Ms, ss);
          if (this._setRayOnPointerInfo(ss, Ms), Ps.onPointerObservable.notifyObservers(as, Qs.e.POINTERUP), Ps.onPointerUp && Ps.onPointerUp(Ms, ss, Qs.e.POINTERUP), !qs.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let as = 0;
            if (qs.singleClick ? as = Qs.e.POINTERTAP : qs.kz && (as = Qs.e.POINTERDOUBLETAP), as) {
              const qs = new Qs.l(as, Ms, ss);
              Ps.onPointerObservable.hasObservers() && Ps.onPointerObservable.hasSpecificMask(as) && Ps.onPointerObservable.notifyObservers(qs, as)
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
          Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const as = this._scene,
          Ys = as.hB();
        Ps || (Ps = Ys.getInputElement()), this._alreadyAttached && this.detachControl(), Ps && (this._alreadyAttachedTo = Ps), this._deviceSourceManager = new Rs(Ys), this._initActionManager = ss => {
          if (!this._meshPickProceed) {
            const Ms = as.skipPointerUpPicking || 0 === as._registeredActions && !this._checkForPicking() && !as.onPointerUp ? null : as.Jo(this._unTranslatedPointerX, this._unTranslatedPointerY, as.pointerUpPredicate, as.pointerUpFastCheck, as.cameraToUseForPointers, as.pointerUpTrianglePredicate);
            this._currentPickResult = Ms, Ms && (ss = Ms.hit && Ms.pickedMesh ? Ms.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return ss
        }, this._delayedSimpleClick = (ss, Ms, qs) => {
          if ((Date.now() - this._previousStartingPointerTime > es.DoubleClickDelay && !this._doubleClickOccured || ss !== this._previousButtonPressed) && (this._doubleClickOccured = !1, Ms.singleClick = !0, Ms.ignore = !1, this._delayedClicks[ss])) {
            const Ms = this._delayedClicks[ss].evt,
              qs = Qs.e.POINTERTAP,
              Ps = new Qs.l(qs, Ms, this._currentPickResult);
            as.onPointerObservable.hasObservers() && as.onPointerObservable.hasSpecificMask(qs) && as.onPointerObservable.notifyObservers(Ps, qs), this._delayedClicks[ss] = null
          }
        }, this._initClickEvent = (ss, Ms, qs, Ps) => {
          const as = new Cs;
          this._currentPickResult = null;
          let Ys = null,
            bs = ss.hasSpecificMask(Qs.e.POINTERPICK) || Ms.hasSpecificMask(Qs.e.POINTERPICK) || ss.hasSpecificMask(Qs.e.POINTERTAP) || Ms.hasSpecificMask(Qs.e.POINTERTAP) || ss.hasSpecificMask(Qs.e.POINTERDOUBLETAP) || Ms.hasSpecificMask(Qs.e.POINTERDOUBLETAP);
          !bs && Ws && (Ys = this._initActionManager(Ys, as), Ys && (bs = Ys.hasPickTriggers));
          let gs = !1;
          if (bs = bs && !this._isMultiTouchGesture, bs) {
            const bs = qs.button;
            if (as.hasSwiped = this._isPointerSwiping(), !as.hasSwiped) {
              let vs = !es.ExclusiveDoubleClickMode;
              if (vs || (vs = !ss.hasSpecificMask(Qs.e.POINTERDOUBLETAP) && !Ms.hasSpecificMask(Qs.e.POINTERDOUBLETAP), vs && !Ws.HasSpecificTrigger(6) && (Ys = this._initActionManager(Ys, as), Ys && (vs = !Ys.hasSpecificTrigger(6)))), vs)(Date.now() - this._previousStartingPointerTime > es.DoubleClickDelay || bs !== this._previousButtonPressed) && (as.singleClick = !0, Ps(as, this._currentPickResult), gs = !0);
              else {
                const ss = {
                  evt: qs,
                  clickInfo: as,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, bs, as, Ps), es.DoubleClickDelay)
                };
                this._delayedClicks[bs] = ss
              }
              let Fs = ss.hasSpecificMask(Qs.e.POINTERDOUBLETAP) || Ms.hasSpecificMask(Qs.e.POINTERDOUBLETAP);
              !Fs && Ws.HasSpecificTrigger(6) && (Ys = this._initActionManager(Ys, as), Ys && (Fs = Ys.hasSpecificTrigger(6))), Fs && (bs === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < es.DoubleClickDelay && !this._doubleClickOccured ? (as.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = bs, es.ExclusiveDoubleClickMode ? (this._delayedClicks[bs] && (clearTimeout(this._delayedClicks[bs]?.timeoutId), this._delayedClicks[bs] = null), Ps(as, this._previousPickResult)) : Ps(as, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, as.kz = !0, as.ignore = !1, es.ExclusiveDoubleClickMode && this._delayedClicks[bs] && (clearTimeout(this._delayedClicks[bs]?.timeoutId), this._delayedClicks[bs] = null), Ps(as, this._currentPickResult)), gs = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = bs))
            }
          }
          gs || Ps(as, this._currentPickResult)
        }, this._onPointerMove = ss => {
          if (this._updatePointerPosition(ss), this._latestPointerMoveEvents.set(ss.pointerId, {
              event: ss,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > es.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > es.DragMovementThreshold), Ys.isPointerLock && Ys._verifyPointerLock(), this._checkPrePointerObservable(null, ss, ss.inputIndex >= cs.MouseWheelX && ss.inputIndex <= cs.MouseWheelZ ? Qs.e.POINTERWHEEL : Qs.e.POINTERMOVE)) return;
          if (!as.cameraToUseForPointers && !as.activeCamera) return;
          if (as.skipPointerMovePicking) return void this._processPointerMove(new os.b, ss);
          this._ensurePointerMovePredicate();
          const Ms = as._registeredActions > 0 || as.constantlyUpdateMeshUnderPointer ? this._pickMove(ss) : null;
          this._processPointerMove(Ms, ss)
        }, this._onPointerDown = ss => {
          const Ms = this._activePointerIds.indexOf(-1);
          if (-1 === Ms ? this._activePointerIds.push(ss.pointerId) : this._activePointerIds[Ms] = ss.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, es.ExclusiveDoubleClickMode)
            for (let Ps = 0; Ps < this._delayedClicks.length; Ps++)
              if (this._delayedClicks[Ps])
                if (ss.button === Ps) clearTimeout(this._delayedClicks[Ps]?.timeoutId);
                else {
                  const ss = this._delayedClicks[Ps].clickInfo;
                  this._doubleClickOccured = !1, ss.singleClick = !0, ss.ignore = !1;
                  const Ms = this._delayedClicks[Ps].evt,
                    qs = Qs.e.POINTERTAP,
                    Ys = new Qs.l(qs, Ms, this._currentPickResult);
                  as.onPointerObservable.hasObservers() && as.onPointerObservable.hasSpecificMask(qs) && as.onPointerObservable.notifyObservers(Ys, qs), this._delayedClicks[Ps] = null
                } if (this._updatePointerPosition(ss), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = ss.button), as.preventDefaultOnPointerDown && Ps && (ss.preventDefault(), Ps.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, ss, Qs.e.POINTERDOWN)) return;
          if (!as.cameraToUseForPointers && !as.activeCamera) return;
          let qs;
          this._pointerCaptures[ss.pointerId] = !0, as.pointerDownPredicate || (as.pointerDownPredicate = ss => ss.MJ && ss.isVisible && ss.isReady() && ss.isEnabled() && (!as.cameraToUseForPointers || 0 !== (as.cameraToUseForPointers.layerMask & ss.layerMask))), this._pickedDownMesh = null, qs = as.skipPointerDownPicking || 0 === as._registeredActions && !this._checkForPicking() && !as.onPointerDown ? new os.b : as.Jo(this._unTranslatedPointerX, this._unTranslatedPointerY, as.pointerDownPredicate, as.pointerDownFastCheck, as.cameraToUseForPointers, as.pointerDownTrianglePredicate), this._processPointerDown(qs, ss)
        }, this._onPointerUp = ss => {
          const Ms = this._activePointerIds.indexOf(ss.pointerId); - 1 !== Ms && (this._activePointerIds[Ms] = -1, this._activePointerIdsCount--, "touch" === ss.pointerType && this._latestPointerMoveEvents.delete(ss.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(ss), as.preventDefaultOnPointerUp && Ps && (ss.preventDefault(), Ps.focus()), this._initClickEvent(as.onPrePointerObservable, as.onPointerObservable, ss, ((Ms, qs) => {
            if (as.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !Ms.ignore)) {
              if (this._checkPrePointerObservable(null, ss, Qs.e.POINTERUP)) return this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === ss.buttons && (this._pointerCaptures[ss.pointerId] = !1));
              Ms.hasSwiped || (Ms.singleClick && as.onPrePointerObservable.hasSpecificMask(Qs.e.POINTERTAP) && this._checkPrePointerObservable(null, ss, Qs.e.POINTERTAP) && (this._skipPointerTap = !0), Ms.kz && as.onPrePointerObservable.hasSpecificMask(Qs.e.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, ss, Qs.e.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[ss.pointerId] ? (0 === ss.buttons && (this._pointerCaptures[ss.pointerId] = !1), (as.cameraToUseForPointers || as.activeCamera) && (as.pointerUpPredicate || (as.pointerUpPredicate = ss => ss.MJ && ss.isVisible && ss.isReady() && ss.isEnabled() && (!as.cameraToUseForPointers || 0 !== (as.cameraToUseForPointers.layerMask & ss.layerMask))), !this._meshPickProceed && (Ws && Ws.HasTriggers || this._checkForPicking() || as.onPointerUp) && this._initActionManager(null, Ms), qs || (qs = this._currentPickResult), this._processPointerUp(qs, ss, Ms), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = ss => {
          const Ms = Is.b.KEYDOWN;
          if (as.onPreKeyboardObservable.hasObservers()) {
            const qs = new Is.e(Ms, ss);
            if (as.onPreKeyboardObservable.notifyObservers(qs, Ms), qs.skipOnKeyboardObservable) return
          }
          if (as.onKeyboardObservable.hasObservers()) {
            const qs = new Is.g(Ms, ss);
            as.onKeyboardObservable.notifyObservers(qs, Ms)
          }
          as.actionManager && as.actionManager.processTrigger(14, Bs.CreateNewFromScene(as, ss))
        }, this._onKeyUp = ss => {
          const Ms = Is.b.KEYUP;
          if (as.onPreKeyboardObservable.hasObservers()) {
            const qs = new Is.e(Ms, ss);
            if (as.onPreKeyboardObservable.notifyObservers(qs, Ms), qs.skipOnKeyboardObservable) return
          }
          if (as.onKeyboardObservable.hasObservers()) {
            const qs = new Is.g(Ms, ss);
            as.onKeyboardObservable.notifyObservers(qs, Ms)
          }
          as.actionManager && as.actionManager.processTrigger(15, Bs.CreateNewFromScene(as, ss))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((Ps => {
          Ps.deviceType === Es.Mouse ? Ps.onInputChangedObservable.add((as => {
            this._originMouseEvent = as, as.inputIndex === cs.LeftClick || as.inputIndex === cs.MiddleClick || as.inputIndex === cs.RightClick || as.inputIndex === cs.BrowserBack || as.inputIndex === cs.BrowserForward ? Ms && 1 === Ps.getInput(as.inputIndex) ? this._onPointerDown(as) : ss && 0 === Ps.getInput(as.inputIndex) && this._onPointerUp(as) : qs && (as.inputIndex === cs.Move ? this._onPointerMove(as) : as.inputIndex !== cs.MouseWheelX && as.inputIndex !== cs.MouseWheelY && as.inputIndex !== cs.MouseWheelZ || this._onPointerMove(as))
          })) : Ps.deviceType === Es.Touch ? Ps.onInputChangedObservable.add((as => {
            as.inputIndex === cs.LeftClick && (Ms && 1 === Ps.getInput(as.inputIndex) ? (this._onPointerDown(as), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : ss && 0 === Ps.getInput(as.inputIndex) && (this._onPointerUp(as), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), qs && as.inputIndex === cs.Move && this._onPointerMove(as)
          })) : Ps.deviceType === Es.Keyboard && Ps.onInputChangedObservable.add((ss => {
            "keydown" === ss.type ? this._onKeyDown(ss) : "keyup" === ss.type && this._onKeyUp(ss)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[Ms] === ss && (!ss || !ss._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const as = this._meshUnderPointerId[Ms];
        let Ys;
        as && (Ys = as._getActionManagerForTrigger(10), Ys && Ys.processTrigger(10, new Bs(as, this._pointerX, this._pointerY, ss, Ps, {
          pointerId: Ms
        }))), ss ? (this._meshUnderPointerId[Ms] = ss, this._pointerOverMesh = ss, Ys = ss._getActionManagerForTrigger(9), Ys && Ys.processTrigger(9, new Bs(ss, this._pointerX, this._pointerY, ss, Ps, {
          pointerId: Ms,
          pickResult: qs
        }))) : (delete this._meshUnderPointerId[Ms], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: ss,
          pointerId: Ms
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(ss) {
        this._pointerOverMesh === ss && (this._pointerOverMesh = null), this._pickedDownMesh === ss && (this._pickedDownMesh = null), this._pickedUpMesh === ss && (this._pickedUpMesh = null);
        for (const Ms in this._meshUnderPointerId) this._meshUnderPointerId[Ms] === ss && delete this._meshUnderPointerId[Ms]
      }
    }
    es.DragMovementThreshold = 10, es.LongPressDelay = 500, es.DoubleClickDelay = 300, es.ExclusiveDoubleClickMode = !1;
    var hs = qs(43473),
      Ns = qs(40196),
      us = qs(40801);
    class Vs {
      static get UniqueId() {
        const ss = this._UniqueIdCounter;
        return this._UniqueIdCounter++, ss
      }
    }
    Vs._UniqueIdCounter = 1;
    var ws = qs(43580),
      rs = qs(43736),
      ms = qs(40078);
    class sM {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var MM, qM, PM, aM, YM, bM, gM, vM, FM, zM, XM, dM, oM, BM, OM, JM, iM, DM, tM, GM, ZM, UM, QM, WM, EM, cM, SM, pM, HM, KM, nM, IM, kM, xM, LM, TM, lM, AM, fM, RM, yM, CM, eM, hM, NM, uM, VM, wM, rM, jM, mM, sq, Mq, qq = qs(41789),
      Pq = qs(40115);
    const aq = new zs.o,
      Yq = new zs.o;
    var bq;
    ! function(ss) {
      ss[ss.BackwardCompatible = 0] = "BackwardCompatible", ss[ss.Intermediate = 1] = "Intermediate", ss[ss.Aggressive = 2] = "Aggressive"
    }(bq || (bq = {}));
    class gq {
      static DefaultMaterialFactory(ss) {
        throw (0, Us.m)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, Us.m)("DefaultCollisionCoordinator")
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
        for (const Ms of this.skeletons) ss = ss.concat(Ms.bones);
        return ss
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(ss) {
        this._animationPropertiesOverride = ss
      }
      set onDispose(ss) {
        this._onDisposeObserver && this.lN.remove(this._onDisposeObserver), this._onDisposeObserver = this.lN.add(ss)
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
        return es.DragMovementThreshold
      }
      static set DragMovementThreshold(ss) {
        es.DragMovementThreshold = ss
      }
      static get LongPressDelay() {
        return es.LongPressDelay
      }
      static set LongPressDelay(ss) {
        es.LongPressDelay = ss
      }
      static get DoubleClickDelay() {
        return es.DoubleClickDelay
      }
      static set DoubleClickDelay(ss) {
        es.DoubleClickDelay = ss
      }
      static get ExclusiveDoubleClickMode() {
        return es.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(ss) {
        es.ExclusiveDoubleClickMode = ss
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? zs.l.ZeroReadOnly
      }
      bindEyePosition(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = this._eyePosition,
          as = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          Ys = this.floatingOriginOffset,
          bs = aq.set(Ps.x, Ps.y, Ps.z, as ? -1 : 1),
          gs = bs.subtractFromFloatsToRef(Ys.x, Ys.y, Ys.z, 0, Yq);
        return ss && (qs ? ss.setFloat3(Ms, gs.x, gs.y, gs.z) : ss.setVector4(Ms, gs)), bs
      }
      finalizeSceneUbo() {
        const ss = this.getSceneUniformBuffer(),
          Ms = this.bindEyePosition(null),
          qs = this.floatingOriginOffset;
        return ss.updateFloat4("vEyePosition", Ms.x - qs.x, Ms.y - qs.y, Ms.z - qs.z, Ms.w), ss.update(), ss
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
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), ss && (this._unObserveActiveCameras = (0, ms.g)(ss, (() => {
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
        return gq.DefaultMaterialFactory !== gq._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = gq.DefaultMaterialFactory(this)), this._defaultMaterial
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
        return this._collisionCoordinator || (this._collisionCoordinator = gq.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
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
      Ebs(ss) {
        this._components.push(ss), this._transientComponents.push(ss);
        const Ms = ss;
        Ms.addFromContainer && Ms.serialize && this._serializableComponents.push(Ms)
      }
      _getComponent(ss) {
        for (const Ms of this._components)
          if (Ms.name === ss) return Ms;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(ss, Ms) {
        this._inputManager = new es(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Ns.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new bs.d, this.ambientColor = new Ns.c(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new bs.d, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.DH = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.lN = new bs.d, this._onDisposeObserver = null, this.onBeforeRenderObservable = new bs.d, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new bs.d, this.onAfterRenderCameraObservable = new bs.d, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new bs.d, this.onAfterAnimationsObservable = new bs.d, this.onBeforeDrawPhaseObservable = new bs.d, this.onAfterDrawPhaseObservable = new bs.d, this.onReadyObservable = new bs.d, this.onBeforeCameraRenderObservable = new bs.d, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new bs.d, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new bs.d, this.onAfterActiveMeshesEvaluationObservable = new bs.d, this.onBeforeParticlesRenderingObservable = new bs.d, this.onAfterParticlesRenderingObservable = new bs.d, this.onDataLoadedObservable = new bs.d, this.onNewCameraAddedObservable = new bs.d, this.onCameraRemovedObservable = new bs.d, this.onNewLightAddedObservable = new bs.d, this.onLightRemovedObservable = new bs.d, this.onNewGeometryAddedObservable = new bs.d, this.onGeometryRemovedObservable = new bs.d, this.onNewTransformNodeAddedObservable = new bs.d, this.onTransformNodeRemovedObservable = new bs.d, this.onNewMeshAddedObservable = new bs.d, this.onMeshRemovedObservable = new bs.d, this.onNewSkeletonAddedObservable = new bs.d, this.onSkeletonRemovedObservable = new bs.d, this.onNewParticleSystemAddedObservable = new bs.d, this.onParticleSystemRemovedObservable = new bs.d, this.onNewAnimationGroupAddedObservable = new bs.d, this.onAnimationGroupRemovedObservable = new bs.d, this.onNewMaterialAddedObservable = new bs.d, this.onNewMultiMaterialAddedObservable = new bs.d, this.onMaterialRemovedObservable = new bs.d, this.onMultiMaterialRemovedObservable = new bs.d, this.onNewTextureAddedObservable = new bs.d, this.onTextureRemovedObservable = new bs.d, this.onNewFrameGraphAddedObservable = new bs.d, this.onFrameGraphRemovedObservable = new bs.d, this.onNewObjectRendererAddedObservable = new bs.d, this.onObjectRendererRemovedObservable = new bs.d, this.onNewPostProcessAddedObservable = new bs.d, this.onPostProcessRemovedObservable = new bs.d, this.onNewEffectLayerAddedObservable = new bs.d, this.onEffectLayerRemovedObservable = new bs.d, this.onBeforeRenderTargetsRenderObservable = new bs.d, this.onAfterRenderTargetsRenderObservable = new bs.d, this.onBeforeStepObservable = new bs.d, this.onAfterStepObservable = new bs.d, this.onActiveCameraChanged = new bs.d, this.onActiveCamerasChanged = new bs.d, this.onBeforeRenderingGroupObservable = new bs.d, this.onAfterRenderingGroupObservable = new bs.d, this.onMeshImportedObservable = new bs.d, this.onAnimationFileImportedObservable = new bs.d, this.onEnvironmentTextureChangedObservable = new bs.d, this.onMeshUnderPointerUpdatedObservable = new bs.d, this._registeredForLateAnimationBindings = new gs.b(256), this._pointerPickingConfiguration = new sM, this.onPrePointerObservable = new bs.d, this.onPointerObservable = new bs.d, this.onPreKeyboardObservable = new bs.d, this.onKeyboardObservable = new bs.d, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = gq.FOGMODE_NONE, this.fogColor = new Ns.c(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.Q_ = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new zs.l(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new gs.b(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new hs.d, this._activeIndices = new hs.d, this._activeParticles = new hs.d, this._activeBones = new hs.d, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new gs.e(256), this._processedMaterials = new gs.e(256), this._renderTargets = new gs.b(256), this._materialsRenderTargets = new gs.b(256), this._activeParticleSystems = new gs.e(256), this._activeSkeletons = new gs.b(32), this._softwareSkinnedMeshes = new gs.b(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = zs.c.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = ts.g.Create(), this._beforeClearStage = ts.g.Create(), this._beforeRenderTargetClearStage = ts.g.Create(), this._gatherRenderTargetsStage = ts.g.Create(), this._gatherActiveCameraRenderTargetsStage = ts.g.Create(), this._isReadyForMeshStage = ts.g.Create(), this._beforeEvaluateActiveMeshStage = ts.g.Create(), this._evaluateSubMeshStage = ts.g.Create(), this._preActiveMeshStage = ts.g.Create(), this._cameraDrawRenderTargetStage = ts.g.Create(), this._beforeCameraDrawStage = ts.g.Create(), this._beforeRenderTargetDrawStage = ts.g.Create(), this._beforeRenderingGroupDrawStage = ts.g.Create(), this._beforeRenderingMeshStage = ts.g.Create(), this._afterRenderingMeshStage = ts.g.Create(), this._afterRenderingGroupDrawStage = ts.g.Create(), this._afterCameraDrawStage = ts.g.Create(), this._afterCameraPostProcessStage = ts.g.Create(), this._afterRenderTargetDrawStage = ts.g.Create(), this._afterRenderTargetPostProcessStage = ts.g.Create(), this._afterRenderStage = ts.g.Create(), this._pointerMoveStage = ts.g.Create(), this._pointerDownStage = ts.g.Create(), this._pointerUpStage = ts.g.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new bs.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const qs = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...Ms
        };
        this.defaultCameraLayerMask = qs.defaultCameraLayerMask, this.defaultRenderableLayerMask = qs.defaultRenderableLayerMask, ss = this._engine = ss || Zs.d.LastCreatedEngine, qs.virtual ? ss._virtualScenes.push(this) : (Zs.d._LastCreatedScene = this, ss.scenes.push(this)), (ss.getCreationOptions().useLargeWorldRendering || Ms?.useFloatingOrigin) && ((0, is.c)(), this._floatingOriginScene = this, is.b.kN = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new Ds.c(this), Os.e && (this.postProcessManager = new Os.e(this)), (0, Gs.j)() && this.attachControl(), this._createUbo(), Xs.b && (this._imageProcessingConfiguration = new Xs.b), this.setDefaultCandidateProviders(), qs.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = qs.useMaterialMeshMap, this.useClonedMeshMap = qs.useClonedMeshMap, Ms && Ms.virtual || ss.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(ss) {
        return this._defaultSubMeshCandidates.data = ss.iH, this._defaultSubMeshCandidates.length = ss.iH.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = ss => this._getDefaultSubMeshCandidates(ss), this.getIntersectingSubMeshCandidates = (ss, Ms) => this._getDefaultSubMeshCandidates(ss), this.getCollidingSubMeshCandidates = (ss, Ms) => this._getDefaultSubMeshCandidates(ss)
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
      isCachedMaterialInvalid(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== Ms || this._cachedMaterial !== ss || this._cachedVisibility !== qs
      }
      hB() {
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
      simulatePointerMove(ss, Ms) {
        return this._inputManager.simulatePointerMove(ss, Ms), this
      }
      simulatePointerDown(ss, Ms) {
        return this._inputManager.simulatePointerDown(ss, Ms), this
      }
      simulatePointerUp(ss, Ms, qs) {
        return this._inputManager.simulatePointerUp(ss, Ms, qs), this
      }
      isPointerCaptured() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(ss)
      }
      attachControl() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(ss, Ms, qs)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let ss, Ms = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const qs = this.hB(),
          Ps = qs.currentRenderPassId;
        qs.currentRenderPassId = this.activeCamera?.renderPassId ?? Ps;
        let as = !0;
        for (this._pendingData.length > 0 && (as = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && as && (as = this.depthPeelingRenderer.isReady()), Ms && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), ss = 0; ss < this.meshes.length; ss++) {
          const Ps = this.meshes[ss];
          if (!Ps.iH || 0 === Ps.iH.length) continue;
          if (!Ps.isReady(!0)) {
            as = !1;
            continue
          }
          const Ys = Ps.hasThinInstances || "InstancedMesh" === Ps.getClassName() || "InstancedLinesMesh" === Ps.getClassName() || qs.getCaps().instancedArrays && Ps.instances.length > 0;
          for (let ss = 0, Ms = this._isReadyForMeshStage; ss < Ms.length; ss++) {
            Ms[ss].action(Ps, Ys) || (as = !1)
          }
          if (!Ms) continue;
          const bs = Ps.material || this.defaultMaterial;
          if (bs)
            if (bs._storeEffectOnSubMeshes)
              for (const ss of Ps.iH) {
                const Ms = ss.rB();
                Ms && Ms.hasRenderTargetTextures && null != Ms.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Ms) && (this._processedMaterials.push(Ms), this._materialsRenderTargets.concatWithNoDuplicate(Ms.getRenderTargetTextures()))
              } else bs.hasRenderTargetTextures && null != bs.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(bs) && (this._processedMaterials.push(bs), this._materialsRenderTargets.concatWithNoDuplicate(bs.getRenderTargetTextures()))
        }
        if (Ms) {
          for (ss = 0; ss < this._materialsRenderTargets.length; ++ss) {
            this._materialsRenderTargets.data[ss].isReadyForRendering() || (as = !1)
          }
          for (ss = 0; ss < this.customRenderTargets.length; ++ss) {
            this.customRenderTargets[ss].isReadyForRendering() || (as = !1)
          }
        }
        for (ss = 0; ss < this.geometries.length; ss++) {
          2 === this.geometries[ss].delayLoadState && (as = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const Ys of this.activeCameras) Ys.isReady(!0) || (as = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (as = !1));
        for (const Ys of this.DH) Ys.isReady() || (as = !1);
        if (this.proceduralTexturesEnabled)
          for (const Ys of this.proceduralTextures) Ys.isReady() || (as = !1);
        if (this.layers)
          for (const Ys of this.layers) Ys.isReady() || (as = !1);
        if (this.effectLayers)
          for (const Ys of this.effectLayers) Ys.isLayerReady() || (as = !1);
        for (const Ys of this._isReadyChecks) Ys.isReady() || (as = !1);
        return qs.areAllEffectsReady() || (as = !1), qs.currentRenderPassId = Ps, as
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
        const Ms = () => {
          ss(), setTimeout((() => {
            this.unregisterBeforeRender(Ms)
          }))
        };
        this.registerBeforeRender(Ms)
      }
      executeOnceBeforeRender(ss, Ms) {
        void 0 !== Ms ? setTimeout((() => {
          this._executeOnceBeforeRender(ss)
        }), Ms) : this._executeOnceBeforeRender(ss)
      }
      addPendingData(ss) {
        this._pendingData.push(ss)
      }
      removePendingData(ss) {
        const Ms = this.isLoading,
          qs = this._pendingData.indexOf(ss); - 1 !== qs && this._pendingData.splice(qs, 1), Ms && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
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
        const Ms = this._isReadyChecks.indexOf(ss); - 1 !== Ms && this._isReadyChecks.splice(Ms, 1)
      }
      executeWhenReady(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(ss), null === this._executeWhenReadyTimeoutId && this._checkIsReady(Ms)
      }
      async whenReadyAsync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((Ms => {
          this.executeWhenReady((() => {
            Ms()
          }), ss)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Ys.b.Now;
        else if (this.onReadyTimeoutDuration > 0 && Ys.b.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(ss)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(ss)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = Ys.b.Now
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
      setTransformMatrix(ss, Ms, qs, Ps) {
        this._multiviewSceneUboIsActive = !!(qs && Ps && this._multiviewSceneUbo), this._viewUpdateFlag === ss.updateFlag && this._projectionUpdateFlag === Ms.updateFlag || (this._viewUpdateFlag = ss.updateFlag, this._projectionUpdateFlag = Ms.updateFlag, this._viewMatrix = ss, this._projectionMatrix = Ms, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new zs.c), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? us.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = us.d.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(qs, Ps) : this._sceneUbo.useUbo && (this._sceneUbo.jqs("viewProjection", this._transformMatrix), this._sceneUbo.jqs("view", this._viewMatrix), this._sceneUbo.jqs("projection", this._projectionMatrix), this._sceneUbo.jqs("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(ss, Ms) {
        const qs = "boolean" === typeof Ms ? Ms : Ms?.trackUBOsInFrame,
          Ps = new ds.c(this._engine, void 0, !1, ss ?? "mO", void 0, qs);
        return Ps.addUniform("viewProjection", 16), Ps.addUniform("view", 16), Ps.addUniform("projection", 16), Ps.addUniform("vEyePosition", 4), Ps.addUniform("inverseProjection", 16), Ps
      }
      setSceneUniformBuffer(ss) {
        this._sceneUbo = ss, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : zs.l.ZeroReadOnly
      }
      getUniqueId() {
        return Vs.UniqueId
      }
      Vbs(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(ss), ss._resyncLightSources(), ss.parent || ss._addToSceneRootNodes(), as.c.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(ss)
          })), Ms)) {
          const Ms = ss.getChildMeshes();
          for (const ss of Ms) this.Vbs(ss)
        }
      }
      tV(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = this.meshes.indexOf(ss);
        if (-1 !== qs && (this.meshes.splice(qs, 1), ss.parent || ss._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(ss), this.onMeshRemovedObservable.notifyObservers(ss), Ms) {
          const Ms = ss.getChildMeshes();
          for (const ss of Ms) this.tV(ss)
        }
        return qs
      }
      addTransformNode(ss) {
        this._blockEntityCollection || ss.kN() === this && -1 !== ss._indexInSceneTransformNodesArray || (ss._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(ss), ss.parent || ss._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(ss))
      }
      removeTransformNode(ss) {
        const Ms = ss._indexInSceneTransformNodesArray;
        if (-1 !== Ms) {
          if (Ms !== this.transformNodes.length - 1) {
            const ss = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[Ms] = ss, ss._indexInSceneTransformNodesArray = Ms
          }
          ss._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), ss.parent || ss._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(ss), Ms
      }
      removeSkeleton(ss) {
        const Ms = this.skeletons.indexOf(ss);
        return -1 !== Ms && (this.skeletons.splice(Ms, 1), this.onSkeletonRemovedObservable.notifyObservers(ss), this._executeActiveContainerCleanup(this._activeSkeletons)), Ms
      }
      removeMorphTargetManager(ss) {
        const Ms = this.morphTargetManagers.indexOf(ss);
        return -1 !== Ms && this.morphTargetManagers.splice(Ms, 1), Ms
      }
      removeLight(ss) {
        const Ms = this.lights.indexOf(ss);
        if (-1 !== Ms) {
          for (const Ms of this.meshes) Ms._removeLightSource(ss, !1);
          this.lights.splice(Ms, 1), this.sortLightsByPriority(), ss.parent || ss._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(ss)
        }
        return Ms
      }
      removeCamera(ss) {
        const Ms = this.cameras.indexOf(ss);
        if (-1 !== Ms && (this.cameras.splice(Ms, 1), ss.parent || ss._removeFromSceneRootNodes()), this.activeCameras) {
          const Ms = this.activeCameras.indexOf(ss); - 1 !== Ms && this.activeCameras.splice(Ms, 1)
        }
        return this.activeCamera === ss && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(ss), Ms
      }
      removeParticleSystem(ss) {
        const Ms = this.DH.indexOf(ss);
        return -1 !== Ms && (this.DH.splice(Ms, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(ss), Ms
      }
      removeAnimation(ss) {
        const Ms = this.animations.indexOf(ss);
        return -1 !== Ms && this.animations.splice(Ms, 1), Ms
      }
      stopAnimation(ss, Ms, qs) {}
      removeAnimationGroup(ss) {
        const Ms = this.animationGroups.indexOf(ss);
        return -1 !== Ms && this.animationGroups.splice(Ms, 1), this.onAnimationGroupRemovedObservable.notifyObservers(ss), Ms
      }
      removeMultiMaterial(ss) {
        const Ms = this.multiMaterials.indexOf(ss);
        return -1 !== Ms && this.multiMaterials.splice(Ms, 1), this.onMultiMaterialRemovedObservable.notifyObservers(ss), Ms
      }
      removeMaterial(ss) {
        const Ms = ss._indexInSceneMaterialArray;
        if (-1 !== Ms && Ms < this.materials.length) {
          if (Ms !== this.materials.length - 1) {
            const ss = this.materials[this.materials.length - 1];
            this.materials[Ms] = ss, ss._indexInSceneMaterialArray = Ms
          }
          ss._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(ss), Ms
      }
      removeActionManager(ss) {
        const Ms = this.actionManagers.indexOf(ss);
        return -1 !== Ms && this.actionManagers.splice(Ms, 1), Ms
      }
      removeTexture(ss) {
        const Ms = this.textures.indexOf(ss);
        return -1 !== Ms && this.textures.splice(Ms, 1), this.onTextureRemovedObservable.notifyObservers(ss), Ms
      }
      removeFrameGraph(ss) {
        const Ms = this.frameGraphs.indexOf(ss);
        return -1 !== Ms && this.frameGraphs.splice(Ms, 1), this.onFrameGraphRemovedObservable.notifyObservers(ss), Ms
      }
      removeObjectRenderer(ss) {
        const Ms = this.objectRenderers.indexOf(ss);
        return -1 !== Ms && this.objectRenderers.splice(Ms, 1), this.onObjectRendererRemovedObservable.notifyObservers(ss), Ms
      }
      removePostProcess(ss) {
        const Ms = this.postProcesses.indexOf(ss);
        return -1 !== Ms && this.postProcesses.splice(Ms, 1), this.onPostProcessRemovedObservable.notifyObservers(ss), Ms
      }
      removeEffectLayer(ss) {
        const Ms = this.effectLayers.indexOf(ss);
        return -1 !== Ms && this.effectLayers.splice(Ms, 1), this.onEffectLayerRemovedObservable.notifyObservers(ss), Ms
      }
      addLight(ss) {
        if (!this._blockEntityCollection) {
          this.lights.push(ss), this.sortLightsByPriority(), ss.parent || ss._addToSceneRootNodes();
          for (const Ms of this.meshes) - 1 === Ms.lightSources.indexOf(ss) && (Ms.lightSources.push(ss), Ms._resyncLightSources());
          as.c.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(ss)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(rs.c.CompareLightsPriority)
      }
      addCamera(ss) {
        this._blockEntityCollection || (this.cameras.push(ss), as.c.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(ss)
        })), ss.parent || ss._addToSceneRootNodes())
      }
      addSkeleton(ss) {
        this._blockEntityCollection || (this.skeletons.push(ss), as.c.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(ss)
        })))
      }
      addParticleSystem(ss) {
        this._blockEntityCollection || (this.DH.push(ss), as.c.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(ss)
        })))
      }
      addAnimation(ss) {
        this._blockEntityCollection || this.animations.push(ss)
      }
      addAnimationGroup(ss) {
        this._blockEntityCollection || (this.animationGroups.push(ss), as.c.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(ss)
        })))
      }
      addMultiMaterial(ss) {
        this._blockEntityCollection || (this.multiMaterials.push(ss), as.c.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(ss)
        })))
      }
      addMaterial(ss) {
        this._blockEntityCollection || ss.kN() === this && -1 !== ss._indexInSceneMaterialArray || (ss._indexInSceneMaterialArray = this.materials.length, this.materials.push(ss), as.c.SetImmediate((() => {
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
        this.frameGraphs.push(ss), as.c.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(ss)
        }))
      }
      addObjectRenderer(ss) {
        this.objectRenderers.push(ss), as.c.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(ss)
        }))
      }
      addPostProcess(ss) {
        this._blockEntityCollection || (this.postProcesses.push(ss), as.c.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(ss)
        })))
      }
      addEffectLayer(ss) {
        this._blockEntityCollection || (this.effectLayers.push(ss), as.c.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(ss)
        })))
      }
      switchActiveCamera(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = ss, Ms && ss.attachControl())
      }
      setActiveCameraById(ss) {
        const Ms = this.getCameraById(ss);
        return Ms ? (this.activeCamera = Ms, Ms) : null
      }
      setActiveCameraByName(ss) {
        const Ms = this.getCameraByName(ss);
        return Ms ? (this.activeCamera = Ms, Ms) : null
      }
      getAnimationGroupByName(ss) {
        for (let Ms = 0; Ms < this.animationGroups.length; Ms++)
          if (this.animationGroups[Ms].name === ss) return this.animationGroups[Ms];
        return null
      }
      _getMaterial(ss, Ms) {
        for (let qs = 0; qs < this.materials.length; qs++) {
          const ss = this.materials[qs];
          if (Ms(ss)) return ss
        }
        if (ss)
          for (let qs = 0; qs < this.multiMaterials.length; qs++) {
            const ss = this.multiMaterials[qs];
            if (Ms(ss)) return ss
          }
        return null
      }
      getMaterialByUniqueID(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(ss, Ms)
      }
      getMaterialByUniqueId(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Ms, (Ms => Ms.uniqueId === ss))
      }
      getMaterialById(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Ms, (Ms => Ms.id === ss))
      }
      getMaterialByName(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Ms, (Ms => Ms.name === ss))
      }
      getLastMaterialById(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let qs = this.materials.length - 1; qs >= 0; qs--)
          if (this.materials[qs].id === ss) return this.materials[qs];
        if (Ms)
          for (let qs = this.multiMaterials.length - 1; qs >= 0; qs--)
            if (this.multiMaterials[qs].id === ss) return this.multiMaterials[qs];
        return null
      }
      getTextureByUniqueId(ss) {
        for (let Ms = 0; Ms < this.textures.length; Ms++)
          if (this.textures[Ms].uniqueId === ss) return this.textures[Ms];
        return null
      }
      getTextureByName(ss) {
        for (let Ms = 0; Ms < this.textures.length; Ms++)
          if (this.textures[Ms].name === ss) return this.textures[Ms];
        return null
      }
      getCameraById(ss) {
        for (let Ms = 0; Ms < this.cameras.length; Ms++)
          if (this.cameras[Ms].id === ss) return this.cameras[Ms];
        return null
      }
      getCameraByUniqueId(ss) {
        for (let Ms = 0; Ms < this.cameras.length; Ms++)
          if (this.cameras[Ms].uniqueId === ss) return this.cameras[Ms];
        return null
      }
      getCameraByName(ss) {
        for (let Ms = 0; Ms < this.cameras.length; Ms++)
          if (this.cameras[Ms].name === ss) return this.cameras[Ms];
        return null
      }
      getBoneById(ss) {
        for (let Ms = 0; Ms < this.skeletons.length; Ms++) {
          const qs = this.skeletons[Ms];
          for (let Ms = 0; Ms < qs.bones.length; Ms++)
            if (qs.bones[Ms].id === ss) return qs.bones[Ms]
        }
        return null
      }
      getBoneByName(ss) {
        for (let Ms = 0; Ms < this.skeletons.length; Ms++) {
          const qs = this.skeletons[Ms];
          for (let Ms = 0; Ms < qs.bones.length; Ms++)
            if (qs.bones[Ms].name === ss) return qs.bones[Ms]
        }
        return null
      }
      getLightByName(ss) {
        for (let Ms = 0; Ms < this.lights.length; Ms++)
          if (this.lights[Ms].name === ss) return this.lights[Ms];
        return null
      }
      getLightById(ss) {
        for (let Ms = 0; Ms < this.lights.length; Ms++)
          if (this.lights[Ms].id === ss) return this.lights[Ms];
        return null
      }
      getLightByUniqueId(ss) {
        for (let Ms = 0; Ms < this.lights.length; Ms++)
          if (this.lights[Ms].uniqueId === ss) return this.lights[Ms];
        return null
      }
      getParticleSystemById(ss) {
        for (let Ms = 0; Ms < this.DH.length; Ms++)
          if (this.DH[Ms].id === ss) return this.DH[Ms];
        return null
      }
      getGeometryById(ss) {
        for (let Ms = 0; Ms < this.geometries.length; Ms++)
          if (this.geometries[Ms].id === ss) return this.geometries[Ms];
        return null
      }
      _getGeometryByUniqueId(ss) {
        if (this._geometriesByUniqueId) {
          const Ms = this._geometriesByUniqueId[ss];
          if (void 0 !== Ms) return this.geometries[Ms]
        } else
          for (let Ms = 0; Ms < this.geometries.length; Ms++)
            if (this.geometries[Ms].uniqueId === ss) return this.geometries[Ms];
        return null
      }
      getFrameGraphByName(ss) {
        for (let Ms = 0; Ms < this.frameGraphs.length; Ms++)
          if (this.frameGraphs[Ms].name === ss) return this.frameGraphs[Ms];
        return null
      }
      pushGeometry(ss, Ms) {
        return !(!Ms && this._getGeometryByUniqueId(ss.uniqueId)) && (this.addGeometry(ss), as.c.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(ss)
        })), !0)
      }
      removeGeometry(ss) {
        let Ms;
        if (this._geometriesByUniqueId) {
          if (Ms = this._geometriesByUniqueId[ss.uniqueId], void 0 === Ms) return !1
        } else if (Ms = this.geometries.indexOf(ss), Ms < 0) return !1;
        if (Ms !== this.geometries.length - 1) {
          const ss = this.geometries[this.geometries.length - 1];
          ss && (this.geometries[Ms] = ss, this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = Ms))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(ss), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(ss) {
        for (let Ms = 0; Ms < this.meshes.length; Ms++)
          if (this.meshes[Ms].id === ss) return this.meshes[Ms];
        return null
      }
      getMeshesById(ss) {
        return this.meshes.filter((function(Ms) {
          return Ms.id === ss
        }))
      }
      getTransformNodeById(ss) {
        for (let Ms = 0; Ms < this.transformNodes.length; Ms++)
          if (this.transformNodes[Ms].id === ss) return this.transformNodes[Ms];
        return null
      }
      getTransformNodeByUniqueId(ss) {
        for (let Ms = 0; Ms < this.transformNodes.length; Ms++)
          if (this.transformNodes[Ms].uniqueId === ss) return this.transformNodes[Ms];
        return null
      }
      getTransformNodesById(ss) {
        return this.transformNodes.filter((function(Ms) {
          return Ms.id === ss
        }))
      }
      getMeshByUniqueId(ss) {
        for (let Ms = 0; Ms < this.meshes.length; Ms++)
          if (this.meshes[Ms].uniqueId === ss) return this.meshes[Ms];
        return null
      }
      getLastMeshById(ss) {
        for (let Ms = this.meshes.length - 1; Ms >= 0; Ms--)
          if (this.meshes[Ms].id === ss) return this.meshes[Ms];
        return null
      }
      getLastTransformNodeById(ss) {
        for (let Ms = this.transformNodes.length - 1; Ms >= 0; Ms--)
          if (this.transformNodes[Ms].id === ss) return this.transformNodes[Ms];
        return null
      }
      getLastEntryById(ss) {
        let Ms;
        for (Ms = this.meshes.length - 1; Ms >= 0; Ms--)
          if (this.meshes[Ms].id === ss) return this.meshes[Ms];
        for (Ms = this.transformNodes.length - 1; Ms >= 0; Ms--)
          if (this.transformNodes[Ms].id === ss) return this.transformNodes[Ms];
        for (Ms = this.cameras.length - 1; Ms >= 0; Ms--)
          if (this.cameras[Ms].id === ss) return this.cameras[Ms];
        for (Ms = this.lights.length - 1; Ms >= 0; Ms--)
          if (this.lights[Ms].id === ss) return this.lights[Ms];
        for (Ms = this.skeletons.length - 1; Ms >= 0; Ms--) {
          const qs = this.skeletons[Ms];
          for (let Ms = qs.bones.length - 1; Ms >= 0; Ms--)
            if (qs.bones[Ms].id === ss) return qs.bones[Ms]
        }
        return null
      }
      getNodeById(ss) {
        const Ms = this.getMeshById(ss);
        if (Ms) return Ms;
        const qs = this.getTransformNodeById(ss);
        if (qs) return qs;
        const Ps = this.getLightById(ss);
        if (Ps) return Ps;
        const as = this.getCameraById(ss);
        if (as) return as;
        const Ys = this.getBoneById(ss);
        return Ys || null
      }
      getNodeByName(ss) {
        const Ms = this.getMeshByName(ss);
        if (Ms) return Ms;
        const qs = this.getTransformNodeByName(ss);
        if (qs) return qs;
        const Ps = this.getLightByName(ss);
        if (Ps) return Ps;
        const as = this.getCameraByName(ss);
        if (as) return as;
        const Ys = this.getBoneByName(ss);
        return Ys || null
      }
      getMeshByName(ss) {
        for (let Ms = 0; Ms < this.meshes.length; Ms++)
          if (this.meshes[Ms].name === ss) return this.meshes[Ms];
        return null
      }
      getTransformNodeByName(ss) {
        for (let Ms = 0; Ms < this.transformNodes.length; Ms++)
          if (this.transformNodes[Ms].name === ss) return this.transformNodes[Ms];
        return null
      }
      getLastSkeletonById(ss) {
        for (let Ms = this.skeletons.length - 1; Ms >= 0; Ms--)
          if (this.skeletons[Ms].id === ss) return this.skeletons[Ms];
        return null
      }
      getSkeletonByUniqueId(ss) {
        for (let Ms = 0; Ms < this.skeletons.length; Ms++)
          if (this.skeletons[Ms].uniqueId === ss) return this.skeletons[Ms];
        return null
      }
      getSkeletonById(ss) {
        for (let Ms = 0; Ms < this.skeletons.length; Ms++)
          if (this.skeletons[Ms].id === ss) return this.skeletons[Ms];
        return null
      }
      getSkeletonByName(ss) {
        for (let Ms = 0; Ms < this.skeletons.length; Ms++)
          if (this.skeletons[Ms].name === ss) return this.skeletons[Ms];
        return null
      }
      getMorphTargetManagerById(ss) {
        for (let Ms = 0; Ms < this.morphTargetManagers.length; Ms++)
          if (this.morphTargetManagers[Ms].uniqueId === ss) return this.morphTargetManagers[Ms];
        return null
      }
      getMorphTargetById(ss) {
        for (let Ms = 0; Ms < this.morphTargetManagers.length; ++Ms) {
          const qs = this.morphTargetManagers[Ms];
          for (let Ms = 0; Ms < qs.numTargets; ++Ms) {
            const Ps = qs.getTarget(Ms);
            if (Ps.id === ss) return Ps
          }
        }
        return null
      }
      getMorphTargetByName(ss) {
        for (let Ms = 0; Ms < this.morphTargetManagers.length; ++Ms) {
          const qs = this.morphTargetManagers[Ms];
          for (let Ms = 0; Ms < qs.numTargets; ++Ms) {
            const Ps = qs.getTarget(Ms);
            if (Ps.name === ss) return Ps
          }
        }
        return null
      }
      getPostProcessByName(ss) {
        for (let Ms = 0; Ms < this.postProcesses.length; ++Ms) {
          const qs = this.postProcesses[Ms];
          if (qs.name === ss) return qs
        }
        return null
      }
      isActiveMesh(ss) {
        return -1 !== this._activeMeshes.indexOf(ss)
      }
      get uid() {
        return this._uid || (this._uid = Ps.j.RandomId()), this._uid
      }
      addExternalData(ss, Ms) {
        return this._externalData || (this._externalData = new vs), this._externalData.add(ss, Ms)
      }
      getExternalData(ss) {
        return this._externalData ? this._externalData.get(ss) : null
      }
      getOrAddExternalDataWithFactory(ss, Ms) {
        return this._externalData || (this._externalData = new vs), this._externalData.getOrAddWithFactory(ss, Ms)
      }
      removeExternalData(ss) {
        return this._externalData.remove(ss)
      }
      _evaluateSubMesh(ss, Ms, qs, Ps) {
        if (Ps || ss.isInFrustum(this._frustumPlanes)) {
          for (let Ps = 0, as = this._evaluateSubMeshStage; Ps < as.length; Ps++) {
            as[Ps].action(Ms, ss)
          }
          const qs = ss.rB();
          null !== qs && void 0 !== qs && (qs.hasRenderTargetTextures && null != qs.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(qs) && (this._processedMaterials.push(qs), this._materialsRenderTargets.concatWithNoDuplicate(qs.getRenderTargetTextures())), this._renderingManager.dispatch(ss, Ms, qs))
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
            const Ms = this.activeCameras[ss];
            Ms && Ms._activeMeshes && Ms._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let ss = 0; ss < this.textures.length; ss++) {
            const Ms = this.textures[ss];
            Ms && Ms.renderList && Ms.freeRenderingGroups()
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
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const bs = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const ss of bs) ss.objectRenderer._freezeActiveMeshes(Ps);
          return this._freezeActiveMeshesCancel = (0, as.g)((() => {
            let ss = !0,
              Ms = !0;
            for (const qs of bs) ss && (ss = qs.objectRenderer._isFrozen), Ms && (Ms = null !== qs.objectRenderer._freezeActiveMeshesCancel);
            if (ss) return !0;
            if (!Ms) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Ys, this._skipEvaluateActiveMeshesCompletely = ss, Ms?.()
          }), ((ss, Ms) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), Ms) {
              const Ms = "Scene: Timeout while waiting for meshes to be frozen.";
              qs ? qs(Ms) : (qq.e.Error(Ms), ss && qq.e.Error(ss))
            } else {
              const Ms = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              qs ? qs(Ms) : (qq.e.Error(Ms), ss && (qq.e.Error(ss), ss.stack && qq.e.Error(ss.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Ys, this._skipEvaluateActiveMeshesCompletely = ss, Ps)
              for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._freeze();
            Ms && Ms()
          } else qs && qs("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let ss = 0; ss < this.meshes.length; ss++) {
          const Ms = this.meshes[ss];
          Ms._internalAbstractMeshDataInfo && (Ms._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const ss = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const Ms of ss) Ms.objectRenderer._unfreezeActiveMeshes()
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
            for (let Ms = 0; Ms < ss; Ms++) {
              this._activeMeshes.data[Ms].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const ss = this._activeParticleSystems.length;
            for (let Ms = 0; Ms < ss; Ms++) this._activeParticleSystems.data[Ms].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let as = 0, Ys = this._beforeEvaluateActiveMeshStage; as < Ys.length; as++) {
          Ys[as].action()
        }
        const ss = this.getActiveMeshCandidates(),
          Ms = ss.length,
          qs = hs.d.Enabled,
          Ps = this.customLODSelector;
        for (let as = 0; as < Ms; as++) {
          const Ms = ss.data[as],
            Ys = !Ps && !Ms.yN && !Ms._internalMeshDataInfo?._LODLevels.length;
          let bs, gs;
          if ((Ys || (bs = Ms._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), bs ? bs[1] = -1 : (bs = [Ms, -1], Ms._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, bs))), !Ms.isBlocked) && (qs && this._totalVertices.addCount(Ms.getTotalVertices(), !1), Ms.isReady() && Ms.isEnabled() && !Ms.oX.hasAZeroComponent)) {
            if (Ms.computeWorldMatrix(), Ms.actionManager && Ms.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Ms), Ys) gs = Ms;
            else if (gs = Ps ? Ps(Ms, this.activeCamera) : Ms.getLOD(this.activeCamera), bs[0] = gs, bs[1] = this._frameId, void 0 === gs || null === gs) continue;
            if (gs !== Ms && 0 !== gs.billboardMode && gs.computeWorldMatrix(), Ms._preActivate(), Ms.isVisible && Ms.visibility > 0 && 0 !== (Ms.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Ms.NB || Ms.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(Ms), this.activeCamera._activeMeshes.push(Ms), gs !== Ms && gs._activate(this._renderId, !1);
              for (let ss = 0, qs = this._preActiveMeshStage; ss < qs.length; ss++) {
                qs[ss].action(Ms)
              }
              Ms._activate(this._renderId, !1) && (Ms.yN ? Ms._internalAbstractMeshDataInfo._actAsRegularMesh && (gs = Ms) : gs._internalAbstractMeshDataInfo._onlyForInstances = !1, gs._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(Ms, gs)), Ms._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let ss = 0; ss < this.DH.length; ss++) {
            const Ms = this.DH[ss];
            if (!Ms.isStarted() || !Ms.emitter) continue;
            const qs = Ms.emitter;
            qs.position && !qs.isEnabled() || (this._activeParticleSystems.push(Ms), Ms.animate(), this._renderingManager.dispatchParticles(Ms))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(ss) {
        this._skeletonsEnabled && ss.skeleton && (this._activeSkeletons.pushNoDuplicate(ss.skeleton) && (ss.skeleton.prepare(), this._activeBones.addCount(ss.skeleton.bones.length, !1)), ss.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(ss) && this.frameGraph && ss.applySkeleton(ss.skeleton))
      }
      _activeMesh(ss, Ms) {
        this._prepareSkeleton(Ms);
        let qs = ss.czs || ss.yN || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Ms.NB;
        if (Ms && Ms.iH && Ms.iH.length > 0) {
          const Ps = this.getActiveSubMeshCandidates(Ms),
            as = Ps.length;
          qs = qs || 1 === as;
          for (let Ys = 0; Ys < as; Ys++) {
            const as = Ps.data[Ys];
            this._evaluateSubMesh(as, Ms, ss, qs)
          }
        }
      }
      updateTransformMatrix(ss) {
        const Ms = this.activeCamera;
        if (Ms)
          if (Ms._renderingMultiview) {
            const qs = Ms._rigCameras[0],
              Ps = Ms._rigCameras[1];
            this.setTransformMatrix(qs.getViewMatrix(), qs.getProjectionMatrix(ss), Ps.getViewMatrix(), Ps.getProjectionMatrix(ss))
          } else this.setTransformMatrix(Ms.getViewMatrix(), Ms.getProjectionMatrix(ss))
      }
      _bindFrameBuffer(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (ss && ss._multiviewTexture ? ss._multiviewTexture._bindFrameBuffer() : ss && ss.outputRenderTarget ? ss.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), Ms && this._clearFrameBuffer(ss)
      }
      _clearFrameBuffer(ss) {
        if (ss && ss._multiviewTexture);
        else if (ss && ss.outputRenderTarget && !ss._renderingMultiview) {
          const Ms = ss.outputRenderTarget;
          Ms.onClearObservable.hasObservers() ? Ms.onClearObservable.notifyObservers(this._engine) : Ms.skipInitialClear || ss.isRightCamera || (this.autoClear && this._engine.clear(Ms.clearColor || this._clearColor, !Ms._cleared, !0, !0), Ms._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (ss && ss._skipRendering) return;
        const as = this._engine;
        if (this._activeCamera = ss, !this.activeCamera) throw new Error("Active camera not set");
        if (as.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && qs) {
          let Ms = !0;
          ss._renderingMultiview && ss.outputRenderTarget && (Ms = ss.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, ss.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), ss._renderingMultiview && ss.outputRenderTarget && (ss.outputRenderTarget.skipInitialClear = Ms)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = ss.outputRenderTarget?.renderPassId ?? ss.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let Ps = 0; Ps < this._softwareSkinnedMeshes.length; Ps++) {
          const ss = this._softwareSkinnedMeshes.data[Ps];
          ss.applySkeleton(ss.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), ss.customRenderTargets && ss.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(ss.customRenderTargets), Ms && Ms.customRenderTargets && Ms.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(Ms.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let Ps = 0, gs = this._gatherActiveCameraRenderTargetsStage; Ps < gs.length; Ps++) {
          gs[Ps].action(this._renderTargets)
        }
        let Ys = !1;
        if (this.renderTargetsEnabled) {
          let ss;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            Ps.j.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const Ms = this.getBoundingBoxRenderer?.();
            for (let qs = 0; qs < this._renderTargets.length; qs++) {
              const Ps = this._renderTargets.data[qs];
              if (Ps._shouldRender()) {
                this._renderId++;
                const qs = Ps.activeCamera && Ps.activeCamera !== this.activeCamera;
                Ms && !ss && (ss = Ms.renderList.length > 0 ? Ms.renderList.data.slice() : [], ss.length = Ms.renderList.length), Ps.render(qs, this.dumpNextRenderTargets), Ys = !0
              }
            }
            Ms && ss && (Ms.renderList.data = ss, Ms.renderList.length = ss.length), Ps.j.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const Ms = this.getBoundingBoxRenderer?.();
            Ms && !ss && (ss = Ms.renderList.length > 0 ? Ms.renderList.data.slice() : [], ss.length = Ms.renderList.length);
            for (let ss = 0, qs = this._cameraDrawRenderTargetStage; ss < qs.length; ss++) {
              Ys = qs[ss].action(this.activeCamera) || Ys
            }
            Ms && ss && (Ms.renderList.data = ss, Ms.renderList.length = ss.length)
          }
          this._intermediateRendering = !1
        }
        Ys && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || ss._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let Ps = 0, gs = this._beforeCameraDrawStage; Ps < gs.length; Ps++) {
          gs[Ps].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const bs = as.snapshotRendering && 1 === as.snapshotRenderingMode;
        bs && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !bs), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let Ps = 0, gs = this._afterCameraDrawStage; Ps < gs.length; Ps++) {
          gs[Ps].action(this.activeCamera)
        }
        if (this.postProcessManager && !ss._multiviewTexture) {
          const Ms = ss.outputRenderTarget ? ss.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(ss.isIntermediate, Ms)
        }
        for (let Ps = 0, gs = this._afterCameraPostProcessStage; Ps < gs.length; Ps++) {
          gs[Ps].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === ss.cameraRigMode || ss._renderingMultiview) return ss._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(ss, void 0, Ms), void this.onAfterRenderCameraObservable.notifyObservers(ss);
        if (ss._useMultiviewToSingleView) this._renderMultiviewToSingleView(ss);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(ss);
          for (let Ms = 0; Ms < ss._rigCameras.length; Ms++) this._renderForCamera(ss._rigCameras[Ms], ss)
        }
        this._activeCamera = ss, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(ss)
      }
      _checkIntersections() {
        for (let ss = 0; ss < this._meshesForIntersections.length; ss++) {
          const Ms = this._meshesForIntersections.data[ss];
          if (Ms.actionManager)
            for (let ss = 0; Ms.actionManager && ss < Ms.actionManager.actions.length; ss++) {
              const qs = Ms.actionManager.actions[ss];
              if (12 === qs.trigger || 13 === qs.trigger) {
                const ss = qs.getTriggerParameter(),
                  Ps = ss.mesh ? ss.mesh : ss,
                  as = Ps.Uzs(Ms, ss.usePreciseIntersection),
                  Ys = Ms._intersectionsInProgress.indexOf(Ps);
                as && -1 === Ys ? 12 === qs.trigger ? (qs._executeCurrent(Bs.CreateNew(Ms, void 0, Ps)), Ms._intersectionsInProgress.push(Ps)) : 13 === qs.trigger && Ms._intersectionsInProgress.push(Ps) : !as && Ys > -1 && (13 === qs.trigger && qs._executeCurrent(Bs.CreateNew(Ms, void 0, Ps)), Ms.actionManager.hasSpecificTrigger(13, (ss => {
                  const Ms = ss.mesh ? ss.mesh : ss;
                  return Ps === Ms
                })) && 13 !== qs.trigger || Ms._intersectionsInProgress.splice(Ys, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(ss) {}
      _animate(ss) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let ss = Math.max(gq.MinDeltaTime, Math.min(this._engine.getDeltaTime(), gq.MaxDeltaTime)) + this._timeAccumulator;
          const Ms = this._engine.getTimeStep(),
            qs = 1e3 / Ms / 1e3;
          let Ps = 0;
          const as = this._engine.getLockstepMaxSteps();
          let Ys = Math.floor(ss / Ms);
          for (Ys = Math.min(Ys, as); ss > 0 && Ps < Ys;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Ms * qs, this._animate(Ms), this.onAfterAnimationsObservable.notifyObservers(this), this.Q_ && this._advancePhysicsEngineStep(Ms), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, Ps++, ss -= Ms;
          this._timeAccumulator = ss < 0 ? 0 : ss
        } else {
          const ss = this.useConstantAnimationDeltaTime ? 16 : Math.max(gq.MinDeltaTime, Math.min(this._engine.getDeltaTime(), gq.MaxDeltaTime));
          this._animationRatio = .06 * ss, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Q_ && this._advancePhysicsEngineStep(ss)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(ss) {
        if (ss?.outputRenderTarget && !ss?.isRigCamera && (ss.outputRenderTarget._cleared = !1), ss?.rigCameras?.length)
          for (let Ms = 0; Ms < ss.rigCameras.length; ++Ms) {
            const qs = ss.rigCameras[Ms].outputRenderTarget;
            qs && (qs._cleared = !1)
          }
      }
      resetDrawCache(ss) {
        if (this.meshes)
          for (const Ms of this.meshes) Ms.resetDrawCache(ss)
      }
      _renderWithFrameGraph() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Ms = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, ss)
          for (const qs of this.cameras)
            if (qs.update(), 0 !== qs.cameraRigMode)
              for (let ss = 0; ss < qs._rigCameras.length; ss++) qs._rigCameras[ss].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(Ms)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(ss) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const Ms = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Ps.j.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let ss = 0; ss < this._renderTargets.length; ss++) {
            const qs = this._renderTargets.data[ss],
              Ps = qs.activeCamera || Ms;
            this._renderRenderTarget(qs, Ps, !0, this.dumpNextRenderTargets)
          }
          Ps.j.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let qs = 0, Ps = this._beforeClearStage; qs < Ps.length; qs++) {
          Ps[qs].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const Ms = this.getActiveMeshCandidates(),
            qs = Ms.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let ss = 0; ss < qs; ss++) {
                const qs = Ms.data[ss];
                qs._internalAbstractMeshDataInfo._wasActiveLastFrame && qs.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const ss = this._activeParticleSystems.length;
              for (let Ms = 0; Ms < ss; Ms++) this._activeParticleSystems.data[Ms].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let Ps = 0; Ps < qs; Ps++) {
              const qs = Ms.data[Ps];
              qs._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, qs.isBlocked || (this._totalVertices.addCount(qs.getTotalVertices(), !1), qs.isReady() && qs.isEnabled() && !qs.oX.hasAZeroComponent && (qs.computeWorldMatrix(ss), qs.actionManager && qs.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(qs)))
            }
            if (this.particlesEnabled)
              for (let ss = 0; ss < this.DH.length; ss++) {
                const Ms = this.DH[ss];
                if (!Ms.isStarted() || !Ms.emitter) continue;
                const qs = Ms.emitter;
                qs.position && !qs.isEnabled() || (this._activeParticleSystems.push(Ms), Ms.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, ss._shouldRender()) {
          if (this._renderId++, this.activeCamera = Ms, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), ss.render(qs, Ps)
        }
        this._intermediateRendering = !1
      }
      render() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.WK) return;
        const qs = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(ss, Ms)
        } finally {
          this._renderingMeshEvaluationDepth = qs
        }
      }
      _renderFrame(ss, Ms) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), is.b.kN = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const qs of this.activeCameras) this._checkCameraRenderTarget(qs);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), Ms || this.animate();
        for (let qs = 0, Ps = this._beforeCameraUpdateStage; qs < Ps.length; qs++) {
          Ps[qs].action()
        }
        if (ss)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let qs = 0; qs < this.activeCameras.length; qs++) {
              const ss = this.activeCameras[qs];
              if (ss.update(), 0 !== ss.cameraRigMode)
                for (let Ms = 0; Ms < ss._rigCameras.length; Ms++) ss._rigCameras[Ms].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let qs = 0; qs < this.activeCamera._rigCameras.length; qs++) this.activeCamera._rigCameras[qs].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(ss, Ms);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const ss = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            Ps.j.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let Ms = 0; Ms < this.customRenderTargets.length; Ms++) {
              const qs = this.customRenderTargets[Ms],
                Ps = qs.activeCamera || this.activeCamera;
              this._renderRenderTarget(qs, Ps, ss !== Ps, this.dumpNextRenderTargets)
            }
            Ps.j.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = ss?.renderPassId ?? 0, this.activeCamera = ss, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let Ms = 0, qs = this._beforeClearStage; Ms < qs.length; Ms++) {
            qs[Ms].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let Ms = 0, qs = this._gatherRenderTargetsStage; Ms < qs.length; Ms++) {
            qs[Ms].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Ms = 0; Ms < this.activeCameras.length; Ms++) this._processSubCameras(this.activeCameras[Ms], Ms > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let qs = 0, Ps = this._afterRenderStage; qs < Ps.length; qs++) {
          Ps[qs].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let ss = 0; ss < this._toBeDisposed.length; ss++) {
            const Ms = this._toBeDisposed[ss];
            Ms && Ms.dispose()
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
        if (this.WK) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, Us.e)(this.stopAllAnimations)) {
          for (const ss of this._activeAnimatables) ss.onAnimationEndObservable.clear(), ss.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const ss = this._activeRequests.slice();
        for (const Ys of ss) Ys.abort();
        this._activeRequests.length = 0;
        try {
          this.lN.notifyObservers(this)
        } catch (as) {
          qq.e.Error("An error occurred while calling onDisposeObservable!", as)
        }
        this.detachControl();
        const Ms = this._engine.getInputElement?.();
        if (Ms)
          for (let Ys = 0; Ys < this.cameras.length; Ys++) this.cameras[Ys].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (ss => ss.dispose(!0))), this._disposeList(this.transformNodes, (ss => ss.dispose(!0)));
        const qs = this.cameras;
        this._disposeList(qs), this._disposeList(this.DH), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let Ps = this._engine.scenes.indexOf(this);
        if (Ps > -1 && this._engine.scenes.splice(Ps, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, is.d)(), Zs.d._LastCreatedScene === this) {
          Zs.d._LastCreatedScene = null;
          let ss = Zs.d.Instances.length - 1;
          for (; ss >= 0;) {
            const Ms = Zs.d.Instances[ss];
            if (Ms.scenes.length > 0) {
              Zs.d._LastCreatedScene = Ms.scenes[this._engine.scenes.length - 1];
              break
            }
            ss--
          }
        }
        Ps = this._engine._virtualScenes.indexOf(this), Ps > -1 && this._engine._virtualScenes.splice(Ps, 1), this._engine.wipeCaches(!0), this.lN.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(ss, Ms) {
        const qs = ss.slice(0);
        Ms = Ms ?? (ss => ss.dispose());
        for (const Ps of qs) Ms(Ps);
        ss.length = 0
      }
      get WK() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let ss = 0; ss < this.meshes.length; ss++) {
          const Ms = this.meshes[ss].geometry;
          Ms && Ms.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const ss of this.textures) {
          ss._buffer && (ss._buffer = null)
        }
      }
      getWorldExtends(ss) {
        const Ms = new zs.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          qs = new zs.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        ss = ss || (() => !0);
        const Ps = this.meshes.filter(ss);
        for (const as of Ps) {
          if (as.computeWorldMatrix(!0), !as.iH || 0 === as.iH.length || as.infiniteDistance) continue;
          const ss = as.mw(),
            Ps = ss.boundingBox.minimumWorld,
            Ys = ss.boundingBox.maximumWorld;
          zs.l.CheckExtends(Ps, Ms, qs), zs.l.CheckExtends(Ys, Ms, qs)
        }
        return Ms.x === Number.MAX_VALUE ? {
          min: zs.l.Zero(),
          max: zs.l.Zero()
        } : {
          min: Ms,
          max: qs
        }
      }
      createPickingRay(ss, Ms, qs, Ps) {
        throw (0, Us.m)("Ray")
      }
      createPickingRayToRef(ss, Ms, qs, Ps, as) {
        throw (0, Us.m)("Ray")
      }
      createPickingRayInCameraSpace(ss, Ms, qs) {
        throw (0, Us.m)("Ray")
      }
      createPickingRayInCameraSpaceToRef(ss, Ms, qs, Ps) {
        throw (0, Us.m)("Ray")
      }
      Jo(ss, Ms, qs, Ps, as, Ys) {
        const bs = (0, Us.m)("Ray", !0);
        return bs && qq.e.Warn(bs), new os.b
      }
      pickWithBoundingInfo(ss, Ms, qs, Ps, as) {
        const Ys = (0, Us.m)("Ray", !0);
        return Ys && qq.e.Warn(Ys), new os.b
      }
      pickWithRay(ss, Ms, qs, Ps) {
        throw (0, Us.m)("Ray")
      }
      multiPick(ss, Ms, qs, Ps, as) {
        throw (0, Us.m)("Ray")
      }
      multiPickWithRay(ss, Ms, qs) {
        throw (0, Us.m)("Ray")
      }
      setPointerOverMesh(ss, Ms, qs) {
        this._inputManager.setPointerOverMesh(ss, Ms, qs)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const ss of this.geometries) ss._rebuild();
        for (const ss of this.meshes) ss._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const ss of this._components) ss.rebuild();
        for (const ss of this.DH) ss.rebuild();
        if (this.spriteManagers)
          for (const ss of this.spriteManagers) ss.rebuild()
      }
      _rebuildTextures() {
        for (const ss of this.textures) ss._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(ss, Ms, qs) {
        if (void 0 === Ms) return ss;
        const Ps = [];
        for (const as in ss) {
          const Ys = ss[as];
          Fs.d && Fs.d.MatchesQuery(Ys, Ms) && (!qs || qs(Ys)) && Ps.push(Ys)
        }
        return Ps
      }
      getMeshesByTags(ss, Ms) {
        return this._getByTags(this.meshes, ss, Ms)
      }
      getCamerasByTags(ss, Ms) {
        return this._getByTags(this.cameras, ss, Ms)
      }
      getLightsByTags(ss, Ms) {
        return this._getByTags(this.lights, ss, Ms)
      }
      getMaterialByTags(ss, Ms) {
        return this._getByTags(this.materials, ss, Ms).concat(this._getByTags(this.multiMaterials, ss, Ms))
      }
      getTransformNodesByTags(ss, Ms) {
        return this._getByTags(this.transformNodes, ss, Ms)
      }
      setRenderingOrder(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ss, Ms, qs, Ps)
      }
      setRenderingAutoClearDepthStencil(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ss, Ms, qs, Ps)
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
      markAllMaterialsAsDirty(ss, Ms) {
        if (!this._blockMaterialDirtyMechanism)
          for (const qs of this.materials) Ms && !Ms(qs) || qs.dYs(ss)
      }
      _loadFile(ss, Ms, qs, Ps, as, Ys, bs) {
        const gs = (0, ws.n)(ss, Ms, qs, Ps ? this.offlineProvider : void 0, as, Ys, bs);
        return this._activeRequests.push(gs), gs.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), gs
      }
      async _loadFileAsync(ss, Ms, qs, Ps, as) {
        return await new Promise(((Ys, bs) => {
          this._loadFile(ss, (ss => {
            Ys(ss)
          }), Ms, qs, Ps, ((ss, Ms) => {
            bs(Ms)
          }), as)
        }))
      }
      async _loadDelayedFileAsync(ss, Ms, qs) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const Ps = `${ss}|${Ms?"binary":"string"}`;
        let as = this._delayedFileRequests.get(Ps);
        if (!as) {
          as = Ms ? this._loadFileAsync(ss, void 0, qs, !0) : this._loadFileAsync(ss, void 0, qs, !1);
          const Ys = as;
          (async () => {
            try {
              await Ys
            } catch {}
            this._delayedFileRequests?.delete(Ps)
          })(), this._delayedFileRequests.set(Ps, as)
        }
        return await as
      }
      _requestFile(ss, Ms, qs, Ps, as, Ys, bs) {
        const gs = (0, ws.x)(ss, Ms, qs, Ps ? this.offlineProvider : void 0, as, Ys, bs);
        return this._activeRequests.push(gs), gs.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), gs
      }
      async _requestFileAsync(ss, Ms, qs, Ps, as) {
        return await new Promise(((Ys, bs) => {
          this._requestFile(ss, (ss => {
            Ys(ss)
          }), Ms, qs, Ps, (ss => {
            bs(ss)
          }), as)
        }))
      }
      _readFile(ss, Ms, qs, Ps, as) {
        const Ys = (0, ws.s)(ss, Ms, qs, Ps, as);
        return this._activeRequests.push(Ys), Ys.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), Ys
      }
      async _readFileAsync(ss, Ms, qs) {
        return await new Promise(((Ps, as) => {
          this._readFile(ss, (ss => {
            Ps(ss)
          }), Ms, qs, (ss => {
            as(ss)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, Us.m)("performanceViewerSceneExtension")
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
    gq.FOGMODE_NONE = 0, gq.FOGMODE_EXP = 1, gq.FOGMODE_EXP2 = 2, gq.FOGMODE_LINEAR = 3, gq.MinDeltaTime = 1, gq.MaxDeltaTime = 1e3, gq._OriginalDefaultMaterialFactory = gq.DefaultMaterialFactory;
    let vq = !1;

    function Fq() {
      vq || (vq = !0, (0, Pq.e)("BABYLON.Scene", gq))
    }(MM = gq.prototype).sortActiveAnimatables ?? (MM.sortActiveAnimatables = (0, Us.k)("Scene", "sortActiveAnimatables")), (qM = gq.prototype).beginWeightedAnimation ?? (qM.beginWeightedAnimation = (0, Us.k)("Scene", "beginWeightedAnimation")), (PM = gq.prototype).beginAnimation ?? (PM.beginAnimation = (0, Us.k)("Scene", "beginAnimation")), (aM = gq.prototype).beginHierarchyAnimation ?? (aM.beginHierarchyAnimation = (0, Us.k)("Scene", "beginHierarchyAnimation")), (YM = gq.prototype).beginDirectAnimation ?? (YM.beginDirectAnimation = (0, Us.k)("Scene", "beginDirectAnimation")), (bM = gq.prototype).beginDirectHierarchyAnimation ?? (bM.beginDirectHierarchyAnimation = (0, Us.k)("Scene", "beginDirectHierarchyAnimation")), (gM = gq.prototype).getAnimatableByTarget ?? (gM.getAnimatableByTarget = (0, Us.k)("Scene", "getAnimatableByTarget")), (vM = gq.prototype).getAllAnimatablesByTarget ?? (vM.getAllAnimatablesByTarget = (0, Us.k)("Scene", "getAllAnimatablesByTarget")), (FM = gq.prototype).stopAllAnimations ?? (FM.stopAllAnimations = (0, Us.k)("Scene", "stopAllAnimations")), (zM = gq.prototype).getSoundByName ?? (zM.getSoundByName = (0, Us.k)("Scene", "getSoundByName")), (XM = gq.prototype).createOrUpdateSelectionOctree ?? (XM.createOrUpdateSelectionOctree = (0, Us.k)("Scene", "createOrUpdateSelectionOctree")), (dM = gq.prototype).createDefaultLight ?? (dM.createDefaultLight = (0, Us.k)("Scene", "createDefaultLight")), (oM = gq.prototype).createDefaultCamera ?? (oM.createDefaultCamera = (0, Us.k)("Scene", "createDefaultCamera")), (BM = gq.prototype).createDefaultCameraOrLight ?? (BM.createDefaultCameraOrLight = (0, Us.k)("Scene", "createDefaultCameraOrLight")), (OM = gq.prototype).createDefaultSkybox ?? (OM.createDefaultSkybox = (0, Us.k)("Scene", "createDefaultSkybox")), (JM = gq.prototype).createDefaultEnvironment ?? (JM.createDefaultEnvironment = (0, Us.k)("Scene", "createDefaultEnvironment")), (iM = gq.prototype).createDefaultVRExperience ?? (iM.createDefaultVRExperience = (0, Us.k)("Scene", "createDefaultVRExperience")), (DM = gq.prototype).createDefaultXRExperienceAsync ?? (DM.createDefaultXRExperienceAsync = (0, Us.k)("Scene", "createDefaultXRExperienceAsync")), (tM = gq.prototype).getGlowLayerByName ?? (tM.getGlowLayerByName = (0, Us.k)("Scene", "getGlowLayerByName")), (GM = gq.prototype).getHighlightLayerByName ?? (GM.getHighlightLayerByName = (0, Us.k)("Scene", "getHighlightLayerByName")), (ZM = gq.prototype).getSelectionOutlineLayerByName ?? (ZM.getSelectionOutlineLayerByName = (0, Us.k)("Scene", "getSelectionOutlineLayerByName")), (UM = gq.prototype).removeLensFlareSystem ?? (UM.removeLensFlareSystem = (0, Us.k)("Scene", "removeLensFlareSystem")), (QM = gq.prototype).addLensFlareSystem ?? (QM.addLensFlareSystem = (0, Us.k)("Scene", "addLensFlareSystem")), (WM = gq.prototype).getLensFlareSystemByName ?? (WM.getLensFlareSystemByName = (0, Us.k)("Scene", "getLensFlareSystemByName")), (EM = gq.prototype).getLensFlareSystemByID ?? (EM.getLensFlareSystemByID = (0, Us.k)("Scene", "getLensFlareSystemByID")), (cM = gq.prototype).getLensFlareSystemById ?? (cM.getLensFlareSystemById = (0, Us.k)("Scene", "getLensFlareSystemById")), (SM = gq.prototype).getPhysicsEngine ?? (SM.getPhysicsEngine = (0, Us.k)("Scene", "getPhysicsEngine")), (pM = gq.prototype).enablePhysics ?? (pM.enablePhysics = (0, Us.k)("Scene", "enablePhysics")), (HM = gq.prototype).disablePhysicsEngine ?? (HM.disablePhysicsEngine = (0, Us.k)("Scene", "disablePhysicsEngine")), (KM = gq.prototype).isPhysicsEnabled ?? (KM.isPhysicsEnabled = (0, Us.k)("Scene", "isPhysicsEnabled")), (nM = gq.prototype).deleteCompoundImpostor ?? (nM.deleteCompoundImpostor = (0, Us.k)("Scene", "deleteCompoundImpostor")), (IM = gq.prototype).removeReflectionProbe ?? (IM.removeReflectionProbe = (0, Us.k)("Scene", "removeReflectionProbe")), (kM = gq.prototype).addReflectionProbe ?? (kM.addReflectionProbe = (0, Us.k)("Scene", "addReflectionProbe")), (xM = gq.prototype).getBoundingBoxRenderer ?? (xM.getBoundingBoxRenderer = (0, Us.k)("Scene", "getBoundingBoxRenderer")), (LM = gq.prototype).enableDepthRenderer ?? (LM.enableDepthRenderer = (0, Us.k)("Scene", "enableDepthRenderer")), (TM = gq.prototype).disableDepthRenderer ?? (TM.disableDepthRenderer = (0, Us.k)("Scene", "disableDepthRenderer")), (lM = gq.prototype).enableFluidRenderer ?? (lM.enableFluidRenderer = (0, Us.k)("Scene", "enableFluidRenderer")), (AM = gq.prototype).disableFluidRenderer ?? (AM.disableFluidRenderer = (0, Us.k)("Scene", "disableFluidRenderer")), (fM = gq.prototype).enableGeometryBufferRenderer ?? (fM.enableGeometryBufferRenderer = (0, Us.k)("Scene", "enableGeometryBufferRenderer")), (RM = gq.prototype).disableGeometryBufferRenderer ?? (RM.disableGeometryBufferRenderer = (0, Us.k)("Scene", "disableGeometryBufferRenderer")), (yM = gq.prototype).enableIblCdfGenerator ?? (yM.enableIblCdfGenerator = (0, Us.k)("Scene", "enableIblCdfGenerator")), (CM = gq.prototype).disableIblCdfGenerator ?? (CM.disableIblCdfGenerator = (0, Us.k)("Scene", "disableIblCdfGenerator")), (eM = gq.prototype).getOutlineRenderer ?? (eM.getOutlineRenderer = (0, Us.k)("Scene", "getOutlineRenderer")), (hM = gq.prototype).enablePrePassRenderer ?? (hM.enablePrePassRenderer = (0, Us.k)("Scene", "enablePrePassRenderer")), (NM = gq.prototype).disablePrePassRenderer ?? (NM.disablePrePassRenderer = (0, Us.k)("Scene", "disablePrePassRenderer")), (uM = gq.prototype).enableSubSurfaceForPrePass ?? (uM.enableSubSurfaceForPrePass = (0, Us.k)("Scene", "enableSubSurfaceForPrePass")), (VM = gq.prototype).disableSubSurfaceForPrePass ?? (VM.disableSubSurfaceForPrePass = (0, Us.k)("Scene", "disableSubSurfaceForPrePass")), (wM = gq.prototype).pickSprite ?? (wM.pickSprite = (0, Us.k)("Scene", "pickSprite")), (rM = gq.prototype).pickSpriteWithRay ?? (rM.pickSpriteWithRay = (0, Us.k)("Scene", "pickSpriteWithRay")), (jM = gq.prototype).multiPickSprite ?? (jM.multiPickSprite = (0, Us.k)("Scene", "multiPickSprite")), (mM = gq.prototype).multiPickSpriteWithRay ?? (mM.multiPickSpriteWithRay = (0, Us.k)("Scene", "multiPickSpriteWithRay")), (sq = gq.prototype).setPointerOverSprite ?? (sq.setPointerOverSprite = (0, Us.k)("Scene", "setPointerOverSprite")), (Mq = gq.prototype).getPointerOverSprite ?? (Mq.getPointerOverSprite = (0, Us.k)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(gq.prototype, "mainSoundTrack") || Object.defineProperty(gq.prototype, "mainSoundTrack", (0, Us.g)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(gq.prototype, "soundTracks") || Object.defineProperty(gq.prototype, "soundTracks", (0, Us.g)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(gq.prototype, "audioEnabled") || Object.defineProperty(gq.prototype, "audioEnabled", (0, Us.g)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(gq.prototype, "headphone") || Object.defineProperty(gq.prototype, "headphone", (0, Us.g)("Scene", "headphone")), Object.getOwnPropertyDescriptor(gq.prototype, "audioListenerPositionProvider") || Object.defineProperty(gq.prototype, "audioListenerPositionProvider", (0, Us.g)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(gq.prototype, "audioListenerRotationProvider") || Object.defineProperty(gq.prototype, "audioListenerRotationProvider", (0, Us.g)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(gq.prototype, "audioPositioningRefreshRate") || Object.defineProperty(gq.prototype, "audioPositioningRefreshRate", (0, Us.g)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(gq.prototype, "selectionOctree") || Object.defineProperty(gq.prototype, "selectionOctree", (0, Us.g)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(gq.prototype, "debugLayer") || Object.defineProperty(gq.prototype, "debugLayer", (0, Us.g)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(gq.prototype, "gamepadManager") || Object.defineProperty(gq.prototype, "gamepadManager", (0, Us.g)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(gq.prototype, "simplificationQueue") || Object.defineProperty(gq.prototype, "simplificationQueue", (0, Us.g)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(gq.prototype, "onBeforePhysicsObservable") || Object.defineProperty(gq.prototype, "onBeforePhysicsObservable", (0, Us.g)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(gq.prototype, "onAfterPhysicsObservable") || Object.defineProperty(gq.prototype, "onAfterPhysicsObservable", (0, Us.g)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(gq.prototype, "reflectionProbes") || Object.defineProperty(gq.prototype, "reflectionProbes", (0, Us.g)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(gq.prototype, "forceShowBoundingBoxes") || Object.defineProperty(gq.prototype, "forceShowBoundingBoxes", (0, Us.g)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(gq.prototype, "depthPeelingRenderer") || Object.defineProperty(gq.prototype, "depthPeelingRenderer", (0, Us.g)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(gq.prototype, "useOrderIndependentTransparency") || Object.defineProperty(gq.prototype, "useOrderIndependentTransparency", (0, Us.g)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(gq.prototype, "fluidRenderer") || Object.defineProperty(gq.prototype, "fluidRenderer", (0, Us.g)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(gq.prototype, "geometryBufferRenderer") || Object.defineProperty(gq.prototype, "geometryBufferRenderer", (0, Us.g)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(gq.prototype, "iblCdfGenerator") || Object.defineProperty(gq.prototype, "iblCdfGenerator", (0, Us.g)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(gq.prototype, "prePassRenderer") || Object.defineProperty(gq.prototype, "prePassRenderer", (0, Us.g)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(gq.prototype, "subSurfaceConfiguration") || Object.defineProperty(gq.prototype, "subSurfaceConfiguration", (0, Us.g)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(gq.prototype, "spriteManagers") || Object.defineProperty(gq.prototype, "spriteManagers", (0, Us.g)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(gq.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(gq.prototype, "onBeforeSpritesRenderingObservable", (0, Us.g)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(gq.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(gq.prototype, "onAfterSpritesRenderingObservable", (0, Us.g)("Scene", "onAfterSpritesRenderingObservable"))
  },
  43711: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps,
      g: () => as
    });
    class Ps {}
    Ps.NAME_EFFECTLAYER = "EffectLayer", Ps.NAME_LAYER = "Layer", Ps.NAME_LENSFLARESYSTEM = "LensFlareSystem", Ps.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Ps.NAME_PARTICLESYSTEM = "ParticleSystem", Ps.NAME_GAMEPAD = "Gamepad", Ps.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", Ps.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", Ps.NAME_PREPASSRENDERER = "PrePassRenderer", Ps.NAME_DEPTHRENDERER = "DepthRenderer", Ps.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", Ps.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", Ps.NAME_SPRITE = "Sprite", Ps.NAME_SUBSURFACE = "SubSurface", Ps.NAME_OUTLINERENDERER = "Outline", Ps.NAME_PROCEDURALTEXTURE = "ProceduralTexture", Ps.NAME_SHADOWGENERATOR = "ShadowGenerator", Ps.NAME_OCTREE = "hFs", Ps.NAME_PHYSICSENGINE = "PhysicsEngine", Ps.NAME_AUDIO = "Audio", Ps.NAME_FLUIDRENDERER = "FluidRenderer", Ps.NAME_IBLCDFGENERATOR = "iblCDFGenerator", Ps.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", Ps.STEP_ISREADYFORMESH_EFFECTLAYER = 0, Ps.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, Ps.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, Ps.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, Ps.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, Ps.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, Ps.STEP_BEFORECAMERADRAW_PREPASS = 0, Ps.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, Ps.STEP_BEFORECAMERADRAW_LAYER = 2, Ps.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, Ps.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, Ps.STEP_BEFORERENDERINGMESH_PREPASS = 0, Ps.STEP_BEFORERENDERINGMESH_OUTLINE = 1, Ps.STEP_AFTERRENDERINGMESH_PREPASS = 0, Ps.STEP_AFTERRENDERINGMESH_OUTLINE = 1, Ps.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, Ps.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, Ps.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, Ps.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, Ps.STEP_BEFORECLEAR_PREPASS = 1, Ps.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, Ps.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, Ps.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, Ps.STEP_AFTERCAMERADRAW_PREPASS = 0, Ps.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, Ps.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, Ps.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, Ps.STEP_AFTERCAMERADRAW_LAYER = 4, Ps.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, Ps.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, Ps.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, Ps.STEP_AFTERRENDER_AUDIO = 0, Ps.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, Ps.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, Ps.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, Ps.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, Ps.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, Ps.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, Ps.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, Ps.STEP_POINTERMOVE_SPRITE = 0, Ps.STEP_POINTERDOWN_SPRITE = 0, Ps.STEP_POINTERUP_SPRITE = 0;
    class as extends Array {
      constructor(ss) {
        super(...ss)
      }
      static Create() {
        return Object.create(as.prototype)
      }
      registerStep(ss, Ms, qs) {
        let Ps, as = 0;
        for (; as < this.length; as++) {
          if (Ps = this[as].index, ss < Ps) break
        }
        this.splice(as, 0, {
          index: ss,
          component: Ms,
          action: qs.bind(Ms)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  43529: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      f: () => gs,
      i: () => Ps,
      m: () => as,
      q: () => Ys
    });

    function Ps(ss, Ms, qs, Ps, as, Ys) {
      function bs(ss) {
        if (void 0 !== ss && "function" !== typeof ss) throw new TypeError("Function expected");
        return ss
      }
      for (var gs, vs = Ps.kind, Fs = "getter" === vs ? "get" : "setter" === vs ? "set" : "value", zs = !Ms && ss ? Ps.static ? ss : ss.prototype : null, Xs = Ms || (zs ? Object.getOwnPropertyDescriptor(zs, Ps.name) : {}), ds = !1, os = qs.length - 1; os >= 0; os--) {
        var Bs = {};
        for (var Os in Ps) Bs[Os] = "access" === Os ? {} : Ps[Os];
        for (var Os in Ps.access) Bs.access[Os] = Ps.access[Os];
        Bs.addInitializer = function(ss) {
          if (ds) throw new TypeError("Cannot add initializers after decoration has completed");
          Ys.push(bs(ss || null))
        };
        var is = (0, qs[os])("accessor" === vs ? {
          get: Xs.get,
          set: Xs.set
        } : Xs[Fs], Bs);
        if ("accessor" === vs) {
          if (void 0 === is) continue;
          if (null === is || "object" !== typeof is) throw new TypeError("Object expected");
          (gs = bs(is.get)) && (Xs.get = gs), (gs = bs(is.set)) && (Xs.set = gs), (gs = bs(is.init)) && as.unshift(gs)
        } else(gs = bs(is)) && ("field" === vs ? as.unshift(gs) : Xs[Fs] = gs)
      }
      zs && Object.defineProperty(zs, Ps.name, Xs), ds = !0
    }

    function as(ss, Ms, qs) {
      for (var Ps = arguments.length > 2, as = 0; as < Ms.length; as++) qs = Ps ? Ms[as].call(ss, qs) : Ms[as].call(ss);
      return Ps ? qs : void 0
    }

    function Ys(ss, Ms, qs) {
      return "symbol" === typeof Ms && (Ms = Ms.description ? "[".concat(Ms.description, "]") : ""), Object.defineProperty(ss, "name", {
        configurable: !0,
        value: qs ? "".concat(qs, " ", Ms) : Ms
      })
    }
    Object.create;
    Object.create;

    function bs(ss, Ms, qs, Ps) {
      if ("a" === qs && !Ps) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Ms ? ss !== Ms || !Ps : !Ms.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === qs ? Ps : "a" === qs ? Ps.call(ss) : Ps ? Ps.value : Ms.get(ss)
    }

    function gs(ss, Ms, qs, Ps, as) {
      if ("m" === Ps) throw new TypeError("Private method is not writable");
      if ("a" === Ps && !as) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Ms ? ss !== Ms || !as : !Ms.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Ps ? as.call(ss, qs) : as ? as.value = qs : Ms.set(ss, qs), qs
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);