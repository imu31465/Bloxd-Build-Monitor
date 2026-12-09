export const id = 326;
export const ids = [326];
export const modules = {
  44980: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      e: () => ft,
      i: () => et,
      l: () => Gt
    });
    var Lt = ht(44768),
      Rt = ht(42964),
      At = ht(44897),
      bt = ht(44804);
    class Ut {
      get mF() {
        return this._isDisposed
      }
      constructor(tt, pt, ht) {
        let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ut = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Gt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          et = arguments.length > 7 ? arguments[7] : void 0,
          kt = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, bt.c)(), tt && tt.bJ ? this._engine = tt.bJ().Vr() : this._engine = tt, this._updatable = ht, this._instanced = Ut, this._divisor = et || 1, this._label = kt, pt instanceof Lt.d ? (this._data = null, this._buffer = pt) : (this._data = pt, this._buffer = null), this.byteStride = Gt ? Rt : Rt * Float32Array.BYTES_PER_ELEMENT, At || this.create()
      }
      createVertexBuffer(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          bt = arguments.length > 6 ? arguments[6] : void 0;
        const Ut = At ? pt : pt * Float32Array.BYTES_PER_ELEMENT,
          et = Lt ? At ? Lt : Lt * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new Gt(this._engine, this, tt, this._updatable, !0, et, void 0 === Rt ? this._instanced : Rt, Ut, ht, void 0, void 0, !0, this._divisor || bt)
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !tt && this._buffer || (tt = tt || this._data, tt && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, tt), this._data = tt) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(tt, this._label), this._data = tt) : this._buffer = this._engine.createVertexBuffer(tt, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
          Rt.c.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(tt) {
        this.create(tt)
      }
      updateDirectly(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, tt, Lt ? pt : pt * Float32Array.BYTES_PER_ELEMENT, ht ? ht * this.byteStride : void 0), this._data = 0 === pt && void 0 === ht ? tt : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class Gt {
      get mF() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(tt) {
        const pt = 0 != tt;
        this._instanceDivisor = tt, pt !== this._instanced && (this._instanced = pt, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const tt = this.getData();
        return tt ? Array.isArray(tt) ? tt.length / (this.byteStride / 4) - this.byteOffset / 4 : (tt.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(tt, pt, ht, Lt, Rt, bt, mt, Tt, Ot, rt) {
        let ft, Kt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          it = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          qt = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          ot = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = tt, "object" === typeof Lt && null !== Lt ? (ft = Lt.updatable ?? !1, Rt = Lt.postponeInternalCreation, bt = Lt.stride, mt = Lt.instanced, Tt = Lt.offset, Ot = Lt.size, rt = Lt.type, Kt = Lt.normalized ?? !1, it = Lt.useBytes ?? !1, qt = Lt.divisor ?? 1, ot = Lt.takeBufferOwnership ?? !1, this._label = Lt.label) : ft = !!Lt, pt instanceof Ut ? (this._buffer = pt, this._ownsBuffer = ot) : (this._buffer = new Ut(tt, pt, ft, bt, Rt, mt, it, qt, this._label), this._ownsBuffer = !0), this.uniqueId = Gt._Counter++, this._kind = ht, void 0 === rt) {
          const tt = this.getData();
          this.type = tt ? kt(tt) : Gt.FLOAT
        } else this.type = rt;
        const It = (0, At.p)(this.type);
        it ? (this._size = Ot || (bt ? bt / It : et(ht)), this.byteStride = bt || this._buffer.byteStride || this._size * It, this.byteOffset = Tt || 0) : (this._size = Ot || bt || et(ht), this.byteStride = bt ? bt * It : this._buffer.byteStride || this._size * It, this.byteOffset = (Tt || 0) * It), this.normalized = Kt, this._instanced = void 0 !== mt && mt, this._instanceDivisor = mt ? qt : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(tt) {
        switch (tt) {
          case Gt.BYTE:
            return 0;
          case Gt.UNSIGNED_BYTE:
            return 1;
          case Gt.SHORT:
            return 2;
          case Gt.UNSIGNED_SHORT:
            return 3;
          case Gt.INT:
            return 4;
          case Gt.UNSIGNED_INT:
            return 5;
          case Gt.FLOAT:
            return 6;
          case Gt.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${tt}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (Gt._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(tt, pt) {
        const ht = this.getData();
        return ht ? (0, At.m)(ht, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, tt, pt) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, At.p)(this.type)
      }
      vAt() {
        return this.byteOffset / (0, At.p)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, At.p)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(tt) {
        this._buffer.create(tt), this._alignBuffer()
      }
      update(tt) {
        this._buffer.update(tt), this._alignBuffer()
      }
      updateDirectly(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(tt, pt, void 0, ht), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(tt, pt) {
        (0, At.i)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, tt, this.normalized, ((tt, ht) => {
          for (let Lt = 0; Lt < this._size; Lt++) pt(tt[Lt], ht + Lt)
        }))
      }
      _alignBuffer() {}
    }

    function et(tt) {
      switch (tt) {
        case Gt.UVKind:
        case Gt.UV2Kind:
        case Gt.UV3Kind:
        case Gt.UV4Kind:
        case Gt.UV5Kind:
        case Gt.UV6Kind:
          return 2;
        case Gt.NormalKind:
        case Gt.PositionKind:
          return 3;
        case Gt.ColorKind:
        case Gt.ColorInstanceKind:
        case Gt.MatricesIndicesKind:
        case Gt.MatricesIndicesExtraKind:
        case Gt.MatricesWeightsKind:
        case Gt.MatricesWeightsExtraKind:
        case Gt.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + tt + "'")
      }
    }

    function kt(tt) {
      return tt instanceof Int8Array ? Gt.BYTE : tt instanceof Uint8Array ? Gt.UNSIGNED_BYTE : tt instanceof Int16Array ? Gt.SHORT : tt instanceof Uint16Array ? Gt.UNSIGNED_SHORT : tt instanceof Int32Array ? Gt.INT : tt instanceof Uint32Array ? Gt.UNSIGNED_INT : Gt.FLOAT
    }

    function mt(tt) {
      return (0, At.p)(tt)
    }

    function Tt(tt, pt, ht, Lt, Rt, bt, Ut, Gt) {
      (0, At.i)(tt, pt, ht, Lt, Rt, bt, Ut, ((tt, pt) => {
        for (let ht = 0; ht < Lt; ht++) Gt(tt[ht], pt + ht)
      }))
    }

    function Ot(tt, pt, ht, Lt, Rt, bt, Ut, Gt) {
      return (0, At.m)(tt, pt, ht, Lt, Rt, bt, Ut, Gt)
    }
    Gt._Counter = 0, Gt.BYTE = 5120, Gt.UNSIGNED_BYTE = 5121, Gt.SHORT = 5122, Gt.UNSIGNED_SHORT = 5123, Gt.INT = 5124, Gt.UNSIGNED_INT = 5125, Gt.FLOAT = 5126, Gt.HALF_FLOAT = 5131, Gt.PositionKind = "position", Gt.NormalKind = "normal", Gt.TangentKind = "tangent", Gt.UVKind = "uv", Gt.UV2Kind = "uv2", Gt.UV3Kind = "uv3", Gt.UV4Kind = "uv4", Gt.UV5Kind = "uv5", Gt.UV6Kind = "uv6", Gt.ColorKind = "color", Gt.ColorInstanceKind = "instanceColor", Gt.MatricesIndicesKind = "matricesIndices", Gt.MatricesWeightsKind = "matricesWeights", Gt.MatricesIndicesExtraKind = "matricesIndicesExtra", Gt.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let rt = !1;

    function ft() {
      rt || (rt = !0, Gt.DeduceStride = et, Gt.GetDataType = kt, Gt.GetTypeByteLength = mt, Gt.ForEach = Tt, Gt.GetFloatData = Ot)
    }
  },
  44768: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = Lt._Counter++
      }
    }
    Lt._Counter = 0
  },
  44971: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(41225),
      Rt = ht(44980);
    class At {
      constructor() {
        this.hit = !1, this.LO = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || pt && !this.pickedMesh.isVerticesDataPresent(Rt.l.NormalKind)) return null;
        let ht, At = this.pickedMesh.UUt();
        0 === At?.length && (At = null);
        const bt = Lt.n.ar[0],
          Ut = Lt.n.ar[1],
          Gt = Lt.n.ar[2];
        if (pt) {
          const tt = this.pickedMesh.getVerticesData(Rt.l.NormalKind);
          let pt = At ? Lt.s.FromArrayToRef(tt, 3 * At[3 * this.faceId], bt) : bt.MLt(tt[3 * this.faceId * 3], tt[3 * this.faceId * 3 + 1], tt[3 * this.faceId * 3 + 2]),
            et = At ? Lt.s.FromArrayToRef(tt, 3 * At[3 * this.faceId + 1], Ut) : Ut.MLt(tt[3 * (3 * this.faceId + 1)], tt[3 * (3 * this.faceId + 1) + 1], tt[3 * (3 * this.faceId + 1) + 2]),
            kt = At ? Lt.s.FromArrayToRef(tt, 3 * At[3 * this.faceId + 2], Gt) : Gt.MLt(tt[3 * (3 * this.faceId + 2)], tt[3 * (3 * this.faceId + 2) + 1], tt[3 * (3 * this.faceId + 2) + 2]);
          pt = pt.scale(this.bu), et = et.scale(this.bv), kt = kt.scale(1 - this.bu - this.bv), ht = new Lt.s(pt.x + et.x + kt.x, pt.y + et.y + kt.y, pt.z + et.z + kt.z)
        } else {
          const tt = this.pickedMesh.getVerticesData(Rt.l.PositionKind),
            pt = At ? Lt.s.FromArrayToRef(tt, 3 * At[3 * this.faceId], bt) : bt.MLt(tt[3 * this.faceId * 3], tt[3 * this.faceId * 3 + 1], tt[3 * this.faceId * 3 + 2]),
            et = At ? Lt.s.FromArrayToRef(tt, 3 * At[3 * this.faceId + 1], Ut) : Ut.MLt(tt[3 * (3 * this.faceId + 1)], tt[3 * (3 * this.faceId + 1) + 1], tt[3 * (3 * this.faceId + 1) + 2]),
            kt = At ? Lt.s.FromArrayToRef(tt, 3 * At[3 * this.faceId + 2], Gt) : Gt.MLt(tt[3 * (3 * this.faceId + 2)], tt[3 * (3 * this.faceId + 2) + 1], tt[3 * (3 * this.faceId + 2) + 2]),
            mt = pt.subtract(et),
            Tt = kt.subtract(et);
          ht = Lt.s.Cross(mt, Tt)
        }
        const et = (tt, pt) => {
          if (-1 !== this.thinInstanceIndex) {
            const ht = tt._thinInstanceDataStorage.matrixData,
              Rt = this.thinInstanceIndex << 4;
            if (ht && ht.length > Rt) {
              const tt = Lt.n.Matrix[0];
              Lt.c.FromArrayToRef(ht, Rt, tt), Lt.s.TransformNormalToRef(pt, tt, pt)
            }
          }
          let ht = tt.getWorldMatrix();
          tt.nonUniformScaling && (Lt.n.Matrix[0].Jw(ht), ht = Lt.n.Matrix[0], ht.setTranslationFromFloats(0, 0, 0), ht.invert(), ht.transposeToRef(Lt.n.Matrix[1]), ht = Lt.n.Matrix[1]), Lt.s.TransformNormalToRef(pt, ht, pt)
        };
        if (tt && et(this.pickedMesh, ht), this.ray) {
          const pt = Lt.n.ar[0].Jw(ht);
          tt || et(this.pickedMesh, pt), Lt.s.Dot(pt, this.ray.direction) > 0 && ht.negateInPlace()
        }
        return ht.normalize(), ht
      }
      getTextureCoordinates() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rt.l.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(tt)) return null;
        const pt = this.pickedMesh.UUt();
        if (!pt) return null;
        const ht = this.pickedMesh.getVerticesData(tt);
        if (!ht) return null;
        let At = Lt.p.FromArray(ht, 2 * pt[3 * this.faceId]),
          bt = Lt.p.FromArray(ht, 2 * pt[3 * this.faceId + 1]),
          Ut = Lt.p.FromArray(ht, 2 * pt[3 * this.faceId + 2]);
        return At = At.scale(this.bu), bt = bt.scale(this.bv), Ut = Ut.scale(1 - this.bu - this.bv), new Lt.p(At.x + bt.x + Ut.x, At.y + bt.y + Ut.y)
      }
    }
  },
  44804: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(44689);
    let Rt = !1;

    function At() {
      Rt || (Rt = !0, Lt.ThinEngine.prototype.updateDynamicIndexBuffer = function(tt, pt) {
        let ht;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(tt), ht = tt.is32Bits ? pt instanceof Uint32Array ? pt : new Uint32Array(pt) : pt instanceof Uint16Array ? pt : new Uint16Array(pt), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, ht, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, Lt.ThinEngine.prototype.updateDynamicVertexBuffer = function(tt, pt, ht, Lt) {
        this.bindArrayBuffer(tt), void 0 === ht && (ht = 0);
        const Rt = pt.byteLength || pt.length;
        void 0 === Lt || Lt >= Rt && 0 === ht ? pt instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, ht, new Float32Array(pt)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, ht, pt) : pt instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, ht, new Float32Array(pt).subarray(0, Lt / 4)) : (pt = ArrayBuffer.isView(pt) ? new Uint8Array(pt.buffer, pt.byteOffset, Lt) : new Uint8Array(pt, 0, Lt), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, ht, pt)), this._resetVertexBufferBinding()
      })
    }
  },
  44773: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    class Lt {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          pt = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = pt, !tt && (tt = pt.createTexture(), !tt)) throw new Error("Unable to create webGL texture");
        this.set(tt)
      }
      setUsage() {}
      set(tt) {
        this._webGLTexture = tt
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(tt) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(tt)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const tt of this._MSAARenderBuffers) this._context.deleteRenderbuffer(tt);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[tt] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  44738: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => qt
    });
    var Lt = ht(41258),
      Rt = ht(44692),
      At = ht(41251),
      bt = ht(42964),
      Ut = ht(41246),
      Gt = ht(44747);
    class et {
      constructor() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, tt && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(tt) {
        this._zOffset !== tt && (this._zOffset = tt, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(tt) {
        this._zOffsetUnits !== tt && (this._zOffsetUnits = tt, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(tt) {
        this._cullFace !== tt && (this._cullFace = tt, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(tt) {
        this._cull !== tt && (this._cull = tt, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(tt) {
        this._depthFunc !== tt && (this._depthFunc = tt, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(tt) {
        this._depthMask !== tt && (this._depthMask = tt, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(tt) {
        this._depthTest !== tt && (this._depthTest = tt, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(tt) {
        this._frontFace !== tt && (this._frontFace = tt, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(tt) {
        this.isDirty && (this._isCullDirty && (this.cull ? tt.enable(tt.CULL_FACE) : tt.disable(tt.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (tt.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (tt.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? tt.enable(tt.DEPTH_TEST) : tt.disable(tt.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (tt.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (tt.enable(tt.POLYGON_OFFSET_FILL), tt.polygonOffset(this.zOffset, this.zOffsetUnits)) : tt.disable(tt.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (tt.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class kt {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(tt) {
        this._func !== tt && (this._func = tt, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(tt) {
        this._backFunc !== tt && (this._backFunc = tt, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(tt) {
        this._funcRef !== tt && (this._funcRef = tt, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(tt) {
        this._funcMask !== tt && (this._funcMask = tt, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(tt) {
        this._opStencilFail !== tt && (this._opStencilFail = tt, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(tt) {
        this._opDepthFail !== tt && (this._opDepthFail = tt, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(tt) {
        this._opStencilDepthPass !== tt && (this._opStencilDepthPass = tt, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(tt) {
        this._backOpStencilFail !== tt && (this._backOpStencilFail = tt, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(tt) {
        this._backOpDepthFail !== tt && (this._backOpDepthFail = tt, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(tt) {
        this._backOpStencilDepthPass !== tt && (this._backOpStencilDepthPass = tt, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(tt) {
        this._mask !== tt && (this._mask = tt, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(tt) {
        this._enabled !== tt && (this._enabled = tt, this._isStencilTestDirty = !0)
      }
      constructor() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, tt && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(tt) {
        if (!tt) return;
        const pt = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = pt ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = pt ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = pt ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = pt ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = pt ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = pt ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = pt ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = pt ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = pt ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = pt ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = pt ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = pt ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? tt.enable(tt.STENCIL_TEST) : tt.disable(tt.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (tt.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (tt.stencilFuncSeparate(tt.FRONT, this.func, this.funcRef, this.funcMask), tt.stencilFuncSeparate(tt.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (tt.stencilOpSeparate(tt.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), tt.stencilOpSeparate(tt.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class mt {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = mt.ALWAYS, this.opStencilFail = mt.KEEP, this.opDepthFail = mt.KEEP, this.opStencilDepthPass = mt.REPLACE, this.backFunc = mt.ALWAYS, this.backOpStencilFail = mt.KEEP, this.backOpDepthFail = mt.KEEP, this.backOpStencilDepthPass = mt.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(tt) {
        this.func = tt
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(tt) {
        this.backFunc = tt
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(tt) {
        this.funcRef = tt
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(tt) {
        this.funcMask = tt
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(tt) {
        this.opStencilFail = tt
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(tt) {
        this.opDepthFail = tt
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(tt) {
        this.opStencilDepthPass = tt
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(tt) {
        this.backOpStencilFail = tt
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(tt) {
        this.backOpDepthFail = tt
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(tt) {
        this.backOpStencilDepthPass = tt
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(tt) {
        this.mask = tt
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(tt) {
        this.enabled = tt
      }
    }
    mt.ALWAYS = 519, mt.KEEP = 7680, mt.REPLACE = 7681;
    var Tt = ht(44750),
      Ot = ht(44716),
      rt = ht(44681),
      ft = ht(44708),
      Kt = ht(44714);

    function it(tt, pt) {
      if (pt) {
        const {
          requestAnimationFrame: ht
        } = pt;
        if ("function" === typeof ht) return ht(tt)
      }
      if ((0, ft.l)()) {
        const {
          requestAnimationFrame: ht
        } = pt || window;
        if ("function" === typeof ht) return ht(tt)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(tt);
      return setTimeout(tt, 16)
    }
    class qt {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(tt) {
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
      get RUt() {
        return this._useReverseDepthBuffer
      }
      set RUt(tt) {
        tt !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = tt, this._depthCullingState.depthFunc = tt ? 518 : 515)
      }
      setColorWrite(tt) {
        tt !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = tt)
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
      _getGlobalDefines(tt) {
        if (tt) return this.isNDCHalfZRange ? tt.IS_NDC_HALF_ZRANGE = "" : delete tt.IS_NDC_HALF_ZRANGE, this.RUt ? tt.USE_REVERSE_DEPTHBUFFER = "" : delete tt.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? tt.USE_EXACT_SRGB_CONVERSIONS = "" : delete tt.USE_EXACT_SRGB_CONVERSIONS);
        {
          let tt = "";
          return this.isNDCHalfZRange && (tt += "#define IS_NDC_HALF_ZRANGE"), this.RUt && (tt && (tt += "\n"), tt += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (tt && (tt += "\n"), tt += "#define USE_EXACT_SRGB_CONVERSIONS"), tt
        }
      }
      _rebuildInternalTextures() {
        const tt = this._internalTexturesCache.slice();
        for (const pt of tt) pt._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const tt = this._renderTargetWrapperCache.slice();
        for (const pt of tt) pt.textures?.some((tt => 15 === tt.source)) || pt._rebuild()
      }
      _rebuildEffects() {
        for (const tt in this._compiledEffects) {
          const pt = this._compiledEffects[tt];
          pt._pipelineContext = null, pt._prepareEffect()
        }
        Rt.b.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        bt.c.Warn(this.name + " context successfully restored."), this.Hr.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(tt) {
        setTimeout((() => {
          this._clearEmptyResources();
          const pt = this._depthCullingState.depthTest,
            ht = this._depthCullingState.depthFunc,
            Lt = this._depthCullingState.depthMask,
            Rt = this._stencilState.stencilTest;
          tt(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = pt, this._depthCullingState.depthFunc = ht, this._depthCullingState.depthMask = Lt, this._stencilState.stencilTest = Rt, this._flagContextRestored()
        }), 0)
      }
      get mF() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(tt) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(tt) {}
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
          const tt = new Uint8Array(4),
            pt = [tt, tt, tt, tt, tt, tt];
          this._emptyCubeTexture = this.createRawCubeTexture(pt, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(tt) {
        this._framebufferDimensionsObject = tt
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(tt) {
        if (!tt) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const pt = this._activeRenderLoops.indexOf(tt);
        pt >= 0 && (this._activeRenderLoops.splice(pt, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: tt
            } = this.customAnimationFrameRequester;
            tt && tt(this.customAnimationFrameRequester.Er), delete this.customAnimationFrameRequester.Er
          }
        } else if (0 !== this._frameHandler) {
          const tt = this._frameHandler;
          if (this._frameHandler = 0, (0, ft.l)()) {
            const {
              cancelAnimationFrame: pt
            } = this.getHostWindow() || window;
            if ("function" === typeof pt) return pt(tt)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(tt);
          return clearTimeout(tt)
        }
      }
      gC() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      Xm() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(tt) {
        this._maxFPS = tt, void 0 !== tt && (this._minFrameTime = tt <= 0 ? Number.MAX_VALUE : 1e3 / tt)
      }
      _isOverFrameTime(tt) {
        if (!tt || void 0 === this._maxFPS) return !1;
        const pt = tt - this._lastFrameTime;
        return this._lastFrameTime = tt, this._renderAccumulator += pt, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(tt) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(tt)) {
          let tt = !0;
          (this.mF || !this.renderEvenInBackground && this._windowIsBackground) && (tt = !1), tt && (this.gC(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.Xm())
        }
      }
      _renderLoop(tt) {
        this._processFrame(tt), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let tt = 0; tt < this._activeRenderLoops.length; tt++) {
          (0, this._activeRenderLoops[tt])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(tt, pt) {
        return it(tt, pt)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Er = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.Er) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(tt) {
        -1 === this._activeRenderLoops.indexOf(tt) && (this._activeRenderLoops.push(tt), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(tt) {
        this._depthCullingState.depthTest = tt
      }
      setZOffset(tt) {
        this._depthCullingState.zOffset = this.RUt ? -tt : tt
      }
      getZOffset() {
        const tt = this._depthCullingState.zOffset;
        return this.RUt ? -tt : tt
      }
      setZOffsetUnits(tt) {
        this._depthCullingState.zOffsetUnits = this.RUt ? -tt : tt
      }
      getZOffsetUnits() {
        const tt = this._depthCullingState.zOffsetUnits;
        return this.RUt ? -tt : tt
      }
      getHostWindow() {
        return (0, ft.l)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(tt) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const tt of this.scenes) tt._rebuildTextures();
        for (const tt of this._virtualScenes) tt._rebuildTextures()
      }
      _releaseRenderTargetWrapper(tt) {
        const pt = this._renderTargetWrapperCache.indexOf(tt); - 1 !== pt && this._renderTargetWrapperCache.splice(pt, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(tt, pt, ht) {
        const Lt = pt || this.getRenderWidth(),
          Rt = ht || this.getRenderHeight(),
          At = tt.x || 0,
          bt = tt.y || 0;
        this._cachedViewport = tt, this._viewport(At * Lt, bt * Rt, Lt * tt.width, Rt * tt.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(tt) {
        return new Path2D(tt)
      }
      get description() {
        let tt = this.name + this.version;
        return this._caps.parallelShaderCompile && (tt += " - Parallel shader compilation"), tt
      }
      _createTextureBase(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ut = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Gt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          et = arguments.length > 7 ? arguments[7] : void 0,
          kt = arguments.length > 8 ? arguments[8] : void 0,
          mt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Tt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          Ot = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          ft = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          Kt = arguments.length > 13 ? arguments[13] : void 0,
          it = arguments.length > 14 ? arguments[14] : void 0,
          ot = arguments.length > 15 ? arguments[15] : void 0;
        const It = "data:" === (tt = tt || "").substring(0, 5),
          Qt = "blob:" === tt.substring(0, 5),
          Yt = It && -1 !== tt.indexOf(";base64,"),
          Bt = Tt || new rt.d(this, 1);
        Bt !== Tt && (Bt.label = tt.substring(0, 60));
        const Dt = tt;
        !this._transformTextureUrl || Yt || Tt || mt || (tt = this._transformTextureUrl(tt)), Dt !== tt && (Bt._originalUrl = Dt);
        const Mt = tt.lastIndexOf(".");
        let Ct = ft || (Mt > -1 ? tt.substring(Mt).toLowerCase() : "");
        Ct.indexOf("?") > -1 && (Ct = Ct.split("?")[0]);
        const jt = qt.GetCompatibleTextureLoader(Ct, Kt);
        Lt && Lt.addPendingData(Bt), Bt.url = tt, Bt.generateMipMaps = !pt, Bt.samplingMode = Rt, Bt.invertY = ht, Bt._useSRGBBuffer = this._getUseSRGBBuffer(!!ot, pt), this._doNotHandleContextLost || (Bt._buffer = mt);
        let lt = null;
        Ut && !Tt && (lt = Bt.onLoadedObservable.add(Ut)), Tt || this._internalTexturesCache.push(Bt);
        const Xt = (ht, Tt) => {
          Lt && Lt.removePendingData(Bt), tt === Dt ? (lt && Bt.onLoadedObservable.remove(lt), At.d.UseFallbackTexture && tt !== At.d.FallbackTexture && this._createTextureBase(At.d.FallbackTexture, pt, Bt.invertY, Lt, Rt, null, Gt, et, kt, mt, Bt), ht = (ht || "Unknown error") + (At.d.UseFallbackTexture ? " - Fallback texture was used" : ""), Bt.onErrorObservable.notifyObservers({
            message: ht,
            exception: Tt
          }), Gt && Gt(ht, Tt)) : (bt.c.Warn(`Failed to load ${tt}, falling back to ${Dt}`), this._createTextureBase(Dt, pt, Bt.invertY, Lt, Rt, Ut, Gt, et, kt, mt, Bt, Ot, ft, Kt, it, ot))
        };
        if (jt) {
          const pt = async tt => {
            (await jt).loadData(tt, Bt, ((tt, pt, ht, At, bt, Ut) => {
              Ut ? Xt("TextureLoader failed to load data") : et(Bt, Ct, Lt, {
                width: tt,
                height: pt
              }, Bt.invertY, !ht, At, (() => (bt(), !1)), Rt)
            }), it)
          };
          if (mt) {
            const tt = async tt => {
              try {
                await pt(tt)
              } catch (ht) {
                Xt("Failed to parse texture data", ht)
              }
            };
            mt instanceof ArrayBuffer ? tt(new Uint8Array(mt)) : ArrayBuffer.isView(mt) ? tt(mt) : Gt && Gt("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(tt, (async tt => {
            try {
              await pt(new Uint8Array(tt))
            } catch (ht) {
              Xt("Failed to parse texture data", ht)
            }
          }), void 0, Lt ? Lt.offlineProvider : void 0, !0, ((tt, pt) => {
            Xt("Unable to load " + (tt && tt.responseURL, pt))
          }))
        } else {
          const ht = tt => {
            Qt && !this._doNotHandleContextLost && (Bt._buffer = tt), et(Bt, Ct, Lt, tt, Bt.invertY, pt, !1, kt, Rt)
          };
          !It || Yt ? mt && ("string" === typeof mt.decoding || mt.close) ? ht(mt) : qt._FileToolsLoadImage(tt || "", ht, Xt, Lt ? Lt.offlineProvider : null, Kt, Bt.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof mt || mt instanceof ArrayBuffer || ArrayBuffer.isView(mt) || mt instanceof Blob ? qt._FileToolsLoadImage(mt, ht, Xt, Lt ? Lt.offlineProvider : null, Kt, Bt.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : mt && ht(mt)
        }
        return Bt
      }
      _rebuildBuffers() {
        for (const tt of this._uniformBuffers) tt._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, ft.g)() ? document : null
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
        for (const tt in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, tt) && (this._boundTexturesCache[tt] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(tt) {
        this._name = tt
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
      setHardwareScalingLevel(tt) {
        this._hardwareScalingLevel = tt, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(tt) {
        this._doNotHandleContextLost = tt
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(tt, pt, ht) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new et, this._stencilStateComposer = new kt, this._stencilState = new mt, this._alphaState = new Tt.b(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new Lt.c, this.onCanvasFocusObservable = new Lt.c, this.onNewSceneAddedObservable = new Lt.c, this.onResizeObservable = new Lt.c, this.onCanvasPointerOutObservable = new Lt.c, this.onEffectErrorObservable = new Lt.c, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new Lt.c, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = tt => this._renderLoop(tt), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new Lt.c, this.onAfterShaderCompilationObservable = new Lt.c, this.onBeginFrameObservable = new Lt.c, this.onEndFrameObservable = new Lt.c, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new Lt.c, this.Hr = new Lt.c, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.iJ = new Lt.c, this.onReleaseEffectsObservable = new Lt.c, At.d.Instances.push(this), this.startTime = Gt.b.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, Ut.d.SetMatrixPrecision(!!pt.useLargeWorldRendering || !!pt.useHighPrecisionMatrix), (0, ft.j)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), pt.antialias = tt ?? pt.antialias, pt.deterministicLockstep = pt.deterministicLockstep ?? !1, pt.lockstepMaxSteps = pt.lockstepMaxSteps ?? 4, pt.timeStep = pt.timeStep ?? 1 / 60, pt.stencil = pt.stencil ?? !0, this._audioContext = pt.audioEngineOptions?.audioContext ?? null, this._audioDestination = pt.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = pt.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!pt.doNotHandleContextLost, this._isStencilEnable = !!pt.stencil, this.useExactSrgbConversions = pt.useExactSrgbConversions ?? !1, this.canvasTabIndex = pt.canvasTabIndex ?? this.canvasTabIndex;
        const Rt = (0, ft.l)() && window.devicePixelRatio || 1,
          bt = pt.limitDeviceRatio || Rt;
        ht = ht || pt.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = ht, this._hardwareScalingLevel = ht ? 1 / Math.min(bt, Rt) : 1, this._lastDevicePixelRatio = Rt, this._creationOptions = pt
      }
      resize() {
        let tt, pt, ht = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const tt = (0, ft.l)() && window.devicePixelRatio || 1,
            pt = this._lastDevicePixelRatio / tt;
          this._lastDevicePixelRatio = tt, this._hardwareScalingLevel *= pt
        }
        if ((0, ft.l)() && (0, ft.g)())
          if (this._renderingCanvas) {
            const ht = this._renderingCanvas.getBoundingClientRect?.();
            tt = this._renderingCanvas.clientWidth || ht?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, pt = this._renderingCanvas.clientHeight || ht?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else tt = window.innerWidth, pt = window.innerHeight;
        else tt = this._renderingCanvas ? this._renderingCanvas.width : 100, pt = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(tt / this._hardwareScalingLevel, pt / this._hardwareScalingLevel, ht)
      }
      setSize(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (tt |= 0, pt |= 0, !ht && this._renderingCanvas.width === tt && this._renderingCanvas.height === pt) return !1;
        if (this._renderingCanvas.width = tt, this._renderingCanvas.height = pt, this.scenes) {
          for (let tt = 0; tt < this.scenes.length; tt++) {
            const pt = this.scenes[tt];
            for (let tt = 0; tt < pt.cameras.length; tt++) {
              pt.cameras[tt]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt) {
        throw (0, Ot.k)("engine.rawTexture")
      }
      createRawCubeTexture(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        throw (0, Ot.k)("engine.rawTexture")
      }
      createRawTexture3D(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
        throw (0, Ot.k)("engine.rawTexture")
      }
      createRawTexture2DArray(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt) {
        throw (0, Ot.k)("engine.rawTexture")
      }
      _sharedInit(tt) {
        this._renderingCanvas = tt
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const tt = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== tt.indexOf("Mobile") || -1 !== tt.indexOf("Mac") && (0, ft.g)() && "ontouchend" in document
        }, this._checkForMobile(), (0, ft.l)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(tt) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(tt, !1)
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
      _createImageBitmapFromSource(tt, pt) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(tt, pt) {
        return createImageBitmap(tt, pt)
      }
      resizeImageBitmap(tt, pt, ht) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(tt) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(tt, pt) {
        if ("undefined" === typeof document) return new OffscreenCanvas(tt, pt);
        const ht = document.createElement("canvas");
        return ht.width = tt, ht.height = pt, ht
      }
      createCanvas(tt, pt) {
        return qt._CreateCanvas(tt, pt)
      }
      static _FileToolsLoadImage(tt, pt, ht, Lt, Rt, At, bt) {
        if (!Kt.c.loadImage) throw (0, Ot.k)("FileTools");
        return Kt.c.loadImage(tt, pt, ht, Lt, Rt, At, bt)
      }
      _loadFile(tt, pt, ht, Lt, Rt, At) {
        const bt = (0, Kt.h)(tt, pt, ht, Lt, Rt, At);
        return this._activeRequests.push(bt), bt.onCompleteObservable.add((() => {
          const tt = this._activeRequests.indexOf(bt); - 1 !== tt && this._activeRequests.splice(tt, 1)
        })), bt
      }
      static _FileToolsLoadFile(tt, pt, ht, Lt, Rt, At) {
        if (Kt.c.loadFile) return Kt.c.loadFile(tt, pt, ht, Lt, Rt, At);
        throw (0, Ot.k)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), Rt.b.ResetCache();
        for (const pt of this._activeRequests) pt.abort();
        this._boundRenderFunction = null, this.iJ.notifyObservers(this), this.iJ.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, ft.l)() && window.removeEventListener("resize", this._checkForMobile);
        const tt = At.d.Instances.indexOf(this);
        tt >= 0 && At.d.Instances.splice(tt, 1), At.d.Instances.length || (At.d.OnEnginesDisposedObservable.notifyObservers(this), At.d.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(tt) {
        throw (0, Ot.k)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(tt, pt) {
        for (let ht = 0; ht < At.d.Instances.length; ht++) {
          const Lt = At.d.Instances[ht];
          for (let ht = 0; ht < Lt.scenes.length; ht++) Lt.scenes[ht].markAllMaterialsAsDirty(tt, pt)
        }
      }
      static GetCompatibleTextureLoader(tt, pt) {
        return null
      }
    }
    qt._RenderPassIdCounter = 0, qt._RescalePostProcessFactory = null, qt.CollisionsEpsilon = .001, qt.QueueNewFrame = it
  },
  44701: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersRepository : Lt.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersStore : Lt.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.IncludesShadersStore : Lt.IncludesShadersStoreWGSL
      }
    }
    Lt.ShadersRepository = "src/Shaders/", Lt.ShadersStore = {}, Lt.IncludesShadersStore = {}, Lt.ShadersRepositoryWGSL = "src/ShadersWGSL/", Lt.ShadersStoreWGSL = {}, Lt.IncludesShadersStoreWGSL = {}
  },
  44710: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt,
      f: () => ot,
      j: () => rt,
      l: () => Ot,
      o: () => ft,
      p: () => qt,
      r: () => mt,
      u: () => et,
      v: () => kt,
      x: () => Gt,
      y: () => Ut
    });
    class Lt {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(tt) {
        tt && this.program && tt(this.program)
      }
      setEngine(tt) {
        this.engine = tt
      }
      _fillEffectInformation(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        const Gt = this.engine;
        if (Gt.supportsUniformBuffers)
          for (const kt in pt) tt.bindUniformBlock(kt, pt[kt]);
        let et;
        for (this.engine.getUniforms(this, ht).forEach(((tt, pt) => {
            Lt[ht[pt]] = tt
          })), this._uniforms = Lt, et = 0; et < Rt.length; et++) {
          null == tt.getUniform(Rt[et]) && (Rt.splice(et, 1), et--)
        }
        Rt.forEach(((tt, pt) => {
          At[tt] = pt
        }));
        for (const kt of Gt.getAttributes(this, bt)) Ut.push(kt)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(tt, pt) {
        const ht = this._valueCache[tt],
          Lt = pt.updateFlag;
        if (void 0 !== ht && ht === Lt) return !1;
        const Rt = pt.bUt();
        let At = this._matrixValueCache[tt];
        if (void 0 !== ht && null !== ht && void 0 !== At) {
          let pt = !0;
          for (let tt = 15; tt >= 0; tt--)
            if (At[tt] !== Rt[tt]) {
              pt = !1;
              break
            } if (pt) return this._valueCache[tt] = Lt, !1
        }
        return void 0 === At && (At = this._matrixValueCache[tt] = new Float32Array(16)), At.set(Rt), this._valueCache[tt] = Lt, !0
      }
      _cacheFloat2(tt, pt, ht) {
        let Lt = this._valueCache[tt];
        if (!Lt || 2 !== Lt.length) return Lt = [pt, ht], this._valueCache[tt] = Lt, !0;
        let Rt = !1;
        return Lt[0] !== pt && (Lt[0] = pt, Rt = !0), Lt[1] !== ht && (Lt[1] = ht, Rt = !0), Rt
      }
      _cacheFloat3(tt, pt, ht, Lt) {
        let Rt = this._valueCache[tt];
        if (!Rt || 3 !== Rt.length) return Rt = [pt, ht, Lt], this._valueCache[tt] = Rt, !0;
        let At = !1;
        return Rt[0] !== pt && (Rt[0] = pt, At = !0), Rt[1] !== ht && (Rt[1] = ht, At = !0), Rt[2] !== Lt && (Rt[2] = Lt, At = !0), At
      }
      _cacheFloat4(tt, pt, ht, Lt, Rt) {
        let At = this._valueCache[tt];
        if (!At || 4 !== At.length) return At = [pt, ht, Lt, Rt], this._valueCache[tt] = At, !0;
        let bt = !1;
        return At[0] !== pt && (At[0] = pt, bt = !0), At[1] !== ht && (At[1] = ht, bt = !0), At[2] !== Lt && (At[2] = Lt, bt = !0), At[3] !== Rt && (At[3] = Rt, bt = !0), bt
      }
      setInt(tt, pt) {
        const ht = this._valueCache[tt];
        void 0 !== ht && ht === pt || this.engine.setInt(this._uniforms[tt], pt) && (this._valueCache[tt] = pt)
      }
      setInt2(tt, pt, ht) {
        this._cacheFloat2(tt, pt, ht) && (this.engine.setInt2(this._uniforms[tt], pt, ht) || (this._valueCache[tt] = null))
      }
      setInt3(tt, pt, ht, Lt) {
        this._cacheFloat3(tt, pt, ht, Lt) && (this.engine.setInt3(this._uniforms[tt], pt, ht, Lt) || (this._valueCache[tt] = null))
      }
      setInt4(tt, pt, ht, Lt, Rt) {
        this._cacheFloat4(tt, pt, ht, Lt, Rt) && (this.engine.setInt4(this._uniforms[tt], pt, ht, Lt, Rt) || (this._valueCache[tt] = null))
      }
      setIntArray(tt, pt) {
        this._valueCache[tt] = null, this.engine.setIntArray(this._uniforms[tt], pt)
      }
      setIntArray2(tt, pt) {
        this._valueCache[tt] = null, this.engine.setIntArray2(this._uniforms[tt], pt)
      }
      setIntArray3(tt, pt) {
        this._valueCache[tt] = null, this.engine.setIntArray3(this._uniforms[tt], pt)
      }
      setIntArray4(tt, pt) {
        this._valueCache[tt] = null, this.engine.setIntArray4(this._uniforms[tt], pt)
      }
      setUInt(tt, pt) {
        const ht = this._valueCache[tt];
        void 0 !== ht && ht === pt || this.engine.setUInt(this._uniforms[tt], pt) && (this._valueCache[tt] = pt)
      }
      setUInt2(tt, pt, ht) {
        this._cacheFloat2(tt, pt, ht) && (this.engine.setUInt2(this._uniforms[tt], pt, ht) || (this._valueCache[tt] = null))
      }
      setUInt3(tt, pt, ht, Lt) {
        this._cacheFloat3(tt, pt, ht, Lt) && (this.engine.setUInt3(this._uniforms[tt], pt, ht, Lt) || (this._valueCache[tt] = null))
      }
      setUInt4(tt, pt, ht, Lt, Rt) {
        this._cacheFloat4(tt, pt, ht, Lt, Rt) && (this.engine.setUInt4(this._uniforms[tt], pt, ht, Lt, Rt) || (this._valueCache[tt] = null))
      }
      setUIntArray(tt, pt) {
        this._valueCache[tt] = null, this.engine.setUIntArray(this._uniforms[tt], pt)
      }
      setUIntArray2(tt, pt) {
        this._valueCache[tt] = null, this.engine.setUIntArray2(this._uniforms[tt], pt)
      }
      setUIntArray3(tt, pt) {
        this._valueCache[tt] = null, this.engine.setUIntArray3(this._uniforms[tt], pt)
      }
      setUIntArray4(tt, pt) {
        this._valueCache[tt] = null, this.engine.setUIntArray4(this._uniforms[tt], pt)
      }
      setArray(tt, pt) {
        this._valueCache[tt] = null, this.engine.setArray(this._uniforms[tt], pt)
      }
      setArray2(tt, pt) {
        this._valueCache[tt] = null, this.engine.setArray2(this._uniforms[tt], pt)
      }
      setArray3(tt, pt) {
        this._valueCache[tt] = null, this.engine.setArray3(this._uniforms[tt], pt)
      }
      setArray4(tt, pt) {
        this._valueCache[tt] = null, this.engine.setArray4(this._uniforms[tt], pt)
      }
      setMatrices(tt, pt) {
        pt && (this._valueCache[tt] = null, this.engine.setMatrices(this._uniforms[tt], pt))
      }
      setMatrix(tt, pt) {
        this._cacheMatrix(tt, pt) && (this.engine.setMatrices(this._uniforms[tt], pt.bUt()) || (this._valueCache[tt] = null))
      }
      setMatrix3x3(tt, pt) {
        this._valueCache[tt] = null, this.engine.setMatrix3x3(this._uniforms[tt], pt)
      }
      setMatrix2x2(tt, pt) {
        this._valueCache[tt] = null, this.engine.setMatrix2x2(this._uniforms[tt], pt)
      }
      setFloat(tt, pt) {
        const ht = this._valueCache[tt];
        void 0 !== ht && ht === pt || this.engine.setFloat(this._uniforms[tt], pt) && (this._valueCache[tt] = pt)
      }
      setVector2(tt, pt) {
        this._cacheFloat2(tt, pt.x, pt.y) && (this.engine.setFloat2(this._uniforms[tt], pt.x, pt.y) || (this._valueCache[tt] = null))
      }
      setFloat2(tt, pt, ht) {
        this._cacheFloat2(tt, pt, ht) && (this.engine.setFloat2(this._uniforms[tt], pt, ht) || (this._valueCache[tt] = null))
      }
      setVector3(tt, pt) {
        this._cacheFloat3(tt, pt.x, pt.y, pt.z) && (this.engine.setFloat3(this._uniforms[tt], pt.x, pt.y, pt.z) || (this._valueCache[tt] = null))
      }
      setFloat3(tt, pt, ht, Lt) {
        this._cacheFloat3(tt, pt, ht, Lt) && (this.engine.setFloat3(this._uniforms[tt], pt, ht, Lt) || (this._valueCache[tt] = null))
      }
      setVector4(tt, pt) {
        this._cacheFloat4(tt, pt.x, pt.y, pt.z, pt.w) && (this.engine.setFloat4(this._uniforms[tt], pt.x, pt.y, pt.z, pt.w) || (this._valueCache[tt] = null))
      }
      setQuaternion(tt, pt) {
        this._cacheFloat4(tt, pt.x, pt.y, pt.z, pt.w) && (this.engine.setFloat4(this._uniforms[tt], pt.x, pt.y, pt.z, pt.w) || (this._valueCache[tt] = null))
      }
      setFloat4(tt, pt, ht, Lt, Rt) {
        this._cacheFloat4(tt, pt, ht, Lt, Rt) && (this.engine.setFloat4(this._uniforms[tt], pt, ht, Lt, Rt) || (this._valueCache[tt] = null))
      }
      setColor3(tt, pt) {
        this._cacheFloat3(tt, pt.r, pt.g, pt.b) && (this.engine.setFloat3(this._uniforms[tt], pt.r, pt.g, pt.b) || (this._valueCache[tt] = null))
      }
      setColor4(tt, pt, ht) {
        this._cacheFloat4(tt, pt.r, pt.g, pt.b, ht) && (this.engine.setFloat4(this._uniforms[tt], pt.r, pt.g, pt.b, ht) || (this._valueCache[tt] = null))
      }
      setDirectColor4(tt, pt) {
        this._cacheFloat4(tt, pt.r, pt.g, pt.b, pt.a) && (this.engine.setFloat4(this._uniforms[tt], pt.r, pt.g, pt.b, pt.a) || (this._valueCache[tt] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var Rt = ht(44714);
    const At = new WeakMap,
      bt = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function Ut(tt) {
      let pt = At.get(tt);
      if (!pt) {
        if (!tt) return bt;
        pt = {
          _webGLVersion: tt.TEXTURE_BINDING_3D ? 2 : 1,
          _context: tt,
          parallelShaderCompile: tt.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, At.set(tt, pt)
      }
      return pt
    }

    function Gt(tt) {
      At.delete(tt)
    }

    function et(tt, pt, ht, Lt, Rt, At) {
      const bt = Ut(Lt);
      At || (At = bt._createShaderProgramInjection ?? Tt);
      return At(tt, it(pt, "vertex", Lt, bt._contextWasLost), it(ht, "fragment", Lt, bt._contextWasLost), Lt, Rt, bt.validateShaderPrograms)
    }

    function kt(tt, pt, ht, Lt, Rt) {
      let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bt = arguments.length > 6 ? arguments[6] : void 0;
      const Gt = Ut(Rt);
      bt || (bt = Gt._createShaderProgramInjection ?? Tt);
      const et = Gt._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return bt(tt, Kt(pt, "vertex", Lt, et, Rt, Gt._contextWasLost), Kt(ht, "fragment", Lt, et, Rt, Gt._contextWasLost), Rt, At, Gt.validateShaderPrograms)
    }

    function mt(tt, pt) {
      const ht = new Lt,
        Rt = Ut(tt);
      return Rt.parallelShaderCompile && !Rt.disableParallelShaderCompile && (ht.isParallelCompiled = !0), ht.context = Rt._context, ht
    }

    function Tt(tt, pt, ht, Lt) {
      let Rt = arguments.length > 5 ? arguments[5] : void 0;
      const At = Lt.createProgram();
      if (tt.program = At, !At) throw new Error("Unable to create program");
      return Lt.attachShader(At, pt), Lt.attachShader(At, ht), Lt.linkProgram(At), tt.context = Lt, tt.vertexShader = pt, tt.fragmentShader = ht, tt.isParallelCompiled || rt(tt, Lt, Rt), At
    }

    function Ot(tt, pt, ht) {
      const Lt = tt;
      if (Lt._isDisposed) return !1;
      const Rt = Ut(pt);
      return !!(Rt && Rt.parallelShaderCompile && Rt.parallelShaderCompile.COMPLETION_STATUS_KHR && Lt.program && pt.getProgramParameter(Lt.program, Rt.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (rt(Lt, pt, ht), !0)
    }

    function rt(tt, pt, ht) {
      const Lt = tt.context,
        Rt = tt.vertexShader,
        At = tt.fragmentShader,
        bt = tt.program;
      if (!Lt.getProgramParameter(bt, Lt.LINK_STATUS)) {
        if (!pt.getShaderParameter(Rt, pt.COMPILE_STATUS)) {
          const ht = pt.getShaderInfoLog(Rt);
          if (ht) throw tt.vertexCompilationError = ht, new Error("VERTEX SHADER " + ht)
        }
        if (!pt.getShaderParameter(At, pt.COMPILE_STATUS)) {
          const ht = pt.getShaderInfoLog(At);
          if (ht) throw tt.fragmentCompilationError = ht, new Error("FRAGMENT SHADER " + ht)
        }
        const ht = Lt.getProgramInfoLog(bt);
        if (ht) throw tt.programLinkError = ht, new Error(ht)
      }
      if (ht) {
        Lt.validateProgram(bt);
        if (!Lt.getProgramParameter(bt, Lt.VALIDATE_STATUS)) {
          const pt = Lt.getProgramInfoLog(bt);
          if (pt) throw tt.programValidationError = pt, new Error(pt)
        }
      }
      Lt.deleteShader(Rt), Lt.deleteShader(At), tt.vertexShader = void 0, tt.fragmentShader = void 0, tt.onCompiled && (tt.onCompiled(), tt.onCompiled = void 0)
    }

    function ft(tt, pt, ht, Lt, Rt, At, bt, Gt, mt) {
      let Tt = arguments.length > 10 ? arguments[10] : void 0,
        Ot = arguments.length > 11 ? arguments[11] : void 0,
        rt = arguments.length > 12 ? arguments[12] : void 0;
      const ft = Ut(tt.context);
      Ot || (Ot = ft.createRawShaderProgramInjection ?? et), rt || (rt = ft.createShaderProgramInjection ?? kt);
      const Kt = tt;
      Kt.program = Lt ? Ot(Kt, pt, ht, Kt.context, mt) : rt(Kt, pt, ht, Gt, Kt.context, mt), Kt.program.__SPECTOR_rebuildProgram = bt, Tt()
    }

    function Kt(tt, pt, ht, Lt, At, bt) {
      return it((0, Rt.e)(tt, ht, Lt), pt, At, bt)
    }

    function it(tt, pt, ht, Lt) {
      const Rt = ht.createShader("vertex" === pt ? ht.VERTEX_SHADER : ht.FRAGMENT_SHADER);
      if (!Rt) {
        let tt, Rt = ht.NO_ERROR;
        for (;
          (tt = ht.getError()) !== ht.NO_ERROR;) Rt = tt;
        throw new Error(`Something went wrong while creating a gl ${pt} shader object. gl error=${Rt}, gl isContextLost=${ht.isContextLost()}, _contextWasLost=${Lt}`)
      }
      return ht.shaderSource(Rt, tt), ht.compileShader(Rt), Rt
    }

    function qt(tt, pt) {
      pt.useProgram(tt)
    }

    function ot(tt, pt) {
      const ht = tt;
      if (!ht.isParallelCompiled) return void pt(tt);
      const Lt = ht.onCompiled;
      ht.onCompiled = () => {
        Lt?.(), pt(tt)
      }
    }
  },
  44689: (tt, pt, ht) => {
    ht.d(pt, {
      ThinEngine: () => Qt
    });
    var Lt = ht(44692),
      Rt = ht(44710),
      At = ht(44738),
      bt = ht(44753),
      Ut = ht(42964),
      Gt = ht(44708);
    class et {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(tt, pt, ht, Lt, Rt) {
        if (Rt.drawBuffersExtensionDisabled) {
          const pt = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          tt = tt.replace(pt, "")
        }
        return tt
      }
    }
    const kt = /(flat\s)?\s*varying\s*.*/;
    class mt {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(tt) {
        return tt.replace("attribute", "in")
      }
      varyingCheck(tt, pt) {
        return kt.test(tt)
      }
      varyingProcessor(tt, pt) {
        return tt.replace("varying", pt ? "in" : "out")
      }
      postProcessor(tt, pt, ht) {
        const Lt = -1 !== tt.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (tt = (tt = tt.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), ht) {
          const ht = -1 !== tt.search(/layout *\(location *= *0\) *out/g),
            Rt = -1 !== pt.indexOf("#define DUAL_SOURCE_BLENDING"),
            At = Rt ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          Rt && (tt = "#extension GL_EXT_blend_func_extended : require\n" + tt), tt = (tt = (tt = (tt = (tt = (tt = (tt = tt.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (Lt || ht ? "" : At) + "void main(")
        } else {
          pt.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (tt = "invariant gl_Position;\n" + tt);
          if (-1 !== pt.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + tt
        }
        return tt
      }
    }
    var Tt = ht(44762),
      Ot = ht(44771),
      rt = ht(44773),
      ft = ht(44681),
      Kt = ht(44714),
      it = ht(44704),
      qt = ht(44782),
      ot = ht(44750);
    class It {}
    class Qt extends At.b {
      get name() {
        return this._name
      }
      set name(tt) {
        this._name = tt
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return Lt.b.ShadersRepository
      }
      static set ShadersRepository(tt) {
        Lt.b.ShadersRepository = tt
      }
      get supportsUniformBuffers() {
        return this.Mf > 1 && !this.disableUniformBuffers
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
      constructor(tt, pt, ht, Lt) {
        if (ht = ht || {}, super(pt ?? ht.antialias, ht, Lt), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !tt) return;
        let At;
        if (tt.getContext) {
          if (At = tt, void 0 === ht.preserveDrawingBuffer && (ht.preserveDrawingBuffer = !1), void 0 === ht.xrCompatible && (ht.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const tt = navigator.userAgent;
            for (const pt of Qt.ExceptionList) {
              const Lt = pt.key,
                Rt = pt.targets;
              if (new RegExp(Lt).test(tt)) {
                if (pt.capture && pt.captureConstraint) {
                  const ht = pt.capture,
                    Lt = pt.captureConstraint,
                    Rt = new RegExp(ht).exec(tt);
                  if (Rt && Rt.length > 0) {
                    if (parseInt(Rt[Rt.length - 1]) >= Lt) continue
                  }
                }
                for (const tt of Rt) switch (tt) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    ht.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, Rt.x)(this._gl)
            } : (this._onContextLost = tt => {
              tt.preventDefault(), this._contextWasLost = !0, (0, Rt.x)(this._gl), Ut.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, At.addEventListener("webglcontextrestored", this._onContextRestored, !1), ht.powerPreference = ht.powerPreference || "high-performance"), At.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (ht.xrCompatible = !1), !ht.disableWebGL2Support) try {
            this._gl = At.getContext("webgl2", ht) || At.getContext("experimental-webgl2", ht), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (kt) {}
          if (!this._gl) {
            if (!At) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = At.getContext("webgl", ht) || At.getContext("experimental-webgl", ht)
            } catch (kt) {
              throw new Error("WebGL not supported", {
                cause: kt
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = tt, At = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const pt = this._gl.getContextAttributes();
          pt && (ht.stencil = pt.stencil)
        }
        this._sharedInit(At), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== ht.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = ht.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let Rt = 0; Rt < this._caps.maxVertexAttribs; Rt++) this._currentBufferPointers[Rt] = new It;
        this._shaderProcessor = this.Mf > 1 ? new mt : new et;
        const bt = `Babylon.js v${Qt.Version}`;
        Ut.c.Log(bt + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", bt);
        const Gt = (0, Rt.y)(this._gl);
        Gt.validateShaderPrograms = this.validateShaderPrograms, Gt.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(tt) {
        return null
      }
      areAllEffectsReady() {
        for (const tt in this._compiledEffects) {
          if (!this._compiledEffects[tt].isReady()) return !1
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
        const tt = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != tt && (this._glRenderer = this._gl.getParameter(tt.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(tt.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const pt = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!pt, this._alphaState = new ot.b(this._caps.blendParametersPerTarget), pt && (this._gl.blendEquationSeparateIndexed = pt.blendEquationSeparateiOES.bind(pt), this._gl.blendEquationIndexed = pt.blendEquationiOES.bind(pt), this._gl.blendFuncSeparateIndexed = pt.blendFuncSeparateiOES.bind(pt), this._gl.blendFuncIndexed = pt.blendFunciOES.bind(pt), this._gl.colorMaskIndexed = pt.colorMaskiOES.bind(pt), this._gl.disableIndexed = pt.disableiOES.bind(pt), this._gl.enableIndexed = pt.enableiOES.bind(pt)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const tt = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== tt) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = tt.drawBuffersWEBGL.bind(tt), this._caps.maxDrawBuffers = this._gl.getParameter(tt.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let pt = 0; pt < 16; pt++) this._gl["COLOR_ATTACHMENT" + pt + "_WEBGL"] = tt["COLOR_ATTACHMENT" + pt + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const tt = this._gl.getExtension("WEBGL_depth_texture");
          null != tt && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = tt.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const tt = this._gl.getExtension("OES_vertex_array_object");
          null != tt && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = tt.createVertexArrayOES.bind(tt), this._gl.bindVertexArray = tt.bindVertexArrayOES.bind(tt), this._gl.deleteVertexArray = tt.deleteVertexArrayOES.bind(tt))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const tt = this._gl.getExtension("ANGLE_instanced_arrays");
          null != tt ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = tt.drawArraysInstancedANGLE.bind(tt), this._gl.drawElementsInstanced = tt.drawElementsInstancedANGLE.bind(tt), this._gl.vertexAttribDivisor = tt.vertexAttribDivisorANGLE.bind(tt)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const tt = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            pt = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (tt && pt && (this._caps.highPrecisionShaderSupported = 0 !== tt.precision && 0 !== pt.precision, this._caps.shaderFloatPrecision = Math.min(tt.precision, pt.precision)), !this._shouldUseHighPrecisionShader) {
            const tt = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              pt = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            tt && pt && (this._caps.shaderFloatPrecision = Math.min(tt.precision, pt.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const tt = this._gl.getExtension("EXT_blend_minmax");
          null != tt && (this._caps.blendMinMax = !0, this._gl.MAX = tt.MAX_EXT, this._gl.MIN = tt.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const tt = this._gl.getExtension("EXT_sRGB");
            null != tt && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: tt.SRGB_EXT,
              SRGB8: tt.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: tt.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const tt = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== tt && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && tt)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let ht = 0; ht < this._maxSimultaneousTextures; ht++) this._nextFreeTextureSlots.push(ht);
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
      get Mf() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const tt = this._workingCanvas.getContext("2d");
        tt && (this._workingContext = tt)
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
        const tt = this.getGlInfo();
        return tt && tt.renderer ? tt.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const At = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = At;
        let bt = 0;
        if (pt && tt) {
          let pt = !0;
          if (this._currentRenderTarget) {
            const ht = this._currentRenderTarget.texture?.format;
            if (void 0 !== ht && (0, qt.g)(ht)) {
              const ht = this._currentRenderTarget.texture?.type;
              void 0 !== ht && (0, qt.h)(ht) ? (Qt._TempClearColorUint32[0] = 255 * tt.r, Qt._TempClearColorUint32[1] = 255 * tt.g, Qt._TempClearColorUint32[2] = 255 * tt.b, Qt._TempClearColorUint32[3] = 255 * tt.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, Qt._TempClearColorUint32), pt = !1) : (Qt._TempClearColorInt32[0] = 255 * tt.r, Qt._TempClearColorInt32[1] = 255 * tt.g, Qt._TempClearColorInt32[2] = 255 * tt.b, Qt._TempClearColorInt32[3] = 255 * tt.a, this._gl.clearBufferiv(this._gl.COLOR, 0, Qt._TempClearColorInt32), pt = !1)
            }
          }
          pt && (this._gl.clearColor(tt.r, tt.g, tt.b, void 0 !== tt.a ? tt.a : 1), bt |= this._gl.COLOR_BUFFER_BIT)
        }
        ht && (this.RUt ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), bt |= this._gl.DEPTH_BUFFER_BIT), Lt && (this._gl.clearStencil(Rt), bt |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(bt)
      }
      _clearColorAttachment(tt, pt, ht, Lt) {
        if ((0, qt.g)(ht)) {
          const ht = (0, qt.h)(Lt),
            Rt = ht ? Qt._TempClearColorUint32 : Qt._TempClearColorInt32;
          return Rt[0] = pt.r, Rt[1] = pt.g, Rt[2] = pt.b, Rt[3] = pt.a, void(ht ? this._gl.clearBufferuiv(this._gl.COLOR, tt, Rt) : this._gl.clearBufferiv(this._gl.COLOR, tt, Rt))
        }
        Qt._TempClearColorFloat32[0] = pt.r, Qt._TempClearColorFloat32[1] = pt.g, Qt._TempClearColorFloat32[2] = pt.b, Qt._TempClearColorFloat32[3] = pt.a, this._gl.clearBufferfv(this._gl.COLOR, tt, Qt._TempClearColorFloat32)
      }
      _viewport(tt, pt, ht, Lt) {
        tt === this._viewportCached.x && pt === this._viewportCached.y && ht === this._viewportCached.z && Lt === this._viewportCached.w || (this._viewportCached.x = tt, this._viewportCached.y = pt, this._viewportCached.z = ht, this._viewportCached.w = Lt, this._gl.viewport(tt, pt, ht, Lt))
      }
      Xm() {
        super.Xm(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0,
          Rt = arguments.length > 4 ? arguments[4] : void 0,
          At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Gt = tt;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = tt, this._integerMRTAttachmentsMask = !tt.isMulti && tt.texture && (0, qt.g)(tt.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(Gt._framebuffer);
        const et = this._gl;
        tt.isMulti || (tt.is2DArray || tt.is3D ? (et.framebufferTextureLayer(et.FRAMEBUFFER, et.COLOR_ATTACHMENT0, tt.texture._hardwareTexture?.underlyingResource, At, bt), Gt._currentLOD = At) : tt.isCube ? et.framebufferTexture2D(et.FRAMEBUFFER, et.COLOR_ATTACHMENT0, et.TEXTURE_CUBE_MAP_POSITIVE_X + pt, tt.texture._hardwareTexture?.underlyingResource, At) : Gt._currentLOD !== At && (et.framebufferTexture2D(et.FRAMEBUFFER, et.COLOR_ATTACHMENT0, et.TEXTURE_2D, tt.texture._hardwareTexture?.underlyingResource, At), Gt._currentLOD = At));
        const kt = tt._depthStencilTexture;
        if (kt) {
          tt.is3D && (tt.texture.width === kt.width && tt.texture.height === kt.height && tt.texture.depth === kt.depth || Ut.c.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const ht = tt._depthStencilTextureWithStencil ? et.DEPTH_STENCIL_ATTACHMENT : et.DEPTH_ATTACHMENT;
          tt.is2DArray || tt.is3D ? et.framebufferTextureLayer(et.FRAMEBUFFER, ht, kt._hardwareTexture?.underlyingResource, At, bt) : tt.isCube ? et.framebufferTexture2D(et.FRAMEBUFFER, ht, et.TEXTURE_CUBE_MAP_POSITIVE_X + pt, kt._hardwareTexture?.underlyingResource, At) : et.framebufferTexture2D(et.FRAMEBUFFER, ht, et.TEXTURE_2D, kt._hardwareTexture?.underlyingResource, At)
        }
        Gt._MSAAFramebuffer && this._bindUnboundFramebuffer(Gt._MSAAFramebuffer), this._cachedViewport && !Rt ? this.setViewport(this._cachedViewport, ht, Lt) : (ht || (ht = tt.width, At && (ht /= Math.pow(2, At))), Lt || (Lt = tt.height, At && (Lt /= Math.pow(2, At))), this._viewport(0, 0, ht, Lt)), this.wipeCaches()
      }
      setStateCullFaceType(tt, pt) {
        const ht = this.cullBackFaces ?? tt ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== ht || pt) && (this._depthCullingState.cullFace = ht)
      }
      setState(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Rt = arguments.length > 4 ? arguments[4] : void 0,
          At = arguments.length > 5 ? arguments[5] : void 0,
          bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== tt || ht) && (this._depthCullingState.cull = tt), this.setStateCullFaceType(Rt, ht), this.setZOffset(pt), this.setZOffsetUnits(bt);
        const Ut = Lt ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== Ut || ht) && (this._depthCullingState.frontFace = Ut), this._stencilStateComposer.stencilMaterial = At
      }
      _resolveAndGenerateMipMapsFramebuffer(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        tt.disableAutomaticMSAAResolve || (tt.isMulti ? this.resolveMultiFramebuffer(tt) : this.resolveFramebuffer(tt)), pt || (tt.isMulti ? this.generateMipMapsMultiFramebuffer(tt) : this.generateMipMapsFramebuffer(tt))
      }
      _bindUnboundFramebuffer(tt) {
        this._currentFramebuffer !== tt && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, tt), this._currentFramebuffer = tt)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(tt) {
        const pt = this._getTextureTarget(tt);
        this._bindTextureDirectly(pt, tt, !0), this._gl.generateMipmap(pt), this._bindTextureDirectly(pt, null)
      }
      unBindFramebuffer(tt, pt, ht) {
        const Lt = tt;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(tt, pt), ht && (Lt._MSAAFramebuffer && this._bindUnboundFramebuffer(Lt._framebuffer), ht()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(tt) {
        tt.isMulti || !tt.texture?.generateMipMaps || tt.isCube || this.generateMipmaps(tt.texture)
      }
      resolveFramebuffer(tt) {
        const pt = tt,
          ht = this._gl;
        if (!pt._MSAAFramebuffer || pt.isMulti) return;
        let Lt = pt.resolveMSAAColors ? ht.COLOR_BUFFER_BIT : 0;
        Lt |= pt._generateDepthBuffer && pt.resolveMSAADepth ? ht.DEPTH_BUFFER_BIT : 0, Lt |= pt._generateStencilBuffer && pt.resolveMSAAStencil ? ht.STENCIL_BUFFER_BIT : 0, ht.bindFramebuffer(ht.READ_FRAMEBUFFER, pt._MSAAFramebuffer), ht.bindFramebuffer(ht.DRAW_FRAMEBUFFER, pt._framebuffer), ht.blitFramebuffer(0, 0, tt.width, tt.height, 0, 0, tt.width, tt.height, Lt, ht.NEAREST)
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
      createVertexBuffer(tt, pt, ht) {
        return this._createVertexBuffer(tt, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(tt, pt) {
        const ht = this._gl.createBuffer();
        if (!ht) throw new Error("Unable to create vertex buffer");
        const Lt = new Tt.c(ht);
        return this.bindArrayBuffer(Lt), "number" !== typeof tt ? tt instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(tt), pt), Lt.capacity = 4 * tt.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, tt, pt), Lt.capacity = tt.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(tt), pt), Lt.capacity = tt), this._resetVertexBufferBinding(), Lt.references = 1, Lt
      }
      createDynamicVertexBuffer(tt, pt) {
        return this._createVertexBuffer(tt, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(tt, pt, ht) {
        const Lt = this._gl.createBuffer(),
          Rt = new Tt.c(Lt);
        if (!Lt) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(Rt);
        const At = this._normalizeIndexData(tt);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, At, pt ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), Rt.references = 1, Rt.is32Bits = 4 === At.BYTES_PER_ELEMENT, Rt
      }
      _normalizeIndexData(tt) {
        if (2 === tt.BYTES_PER_ELEMENT) return tt;
        if (this._caps.uintIndices) {
          if (tt instanceof Uint32Array) return tt;
          for (let pt = 0; pt < tt.length; pt++)
            if (tt[pt] >= 65535) return new Uint32Array(tt);
          return new Uint16Array(tt)
        }
        return new Uint16Array(tt)
      }
      bindArrayBuffer(tt) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(tt, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(tt, pt, ht) {
        const Lt = tt.program,
          Rt = this._gl.getUniformBlockIndex(Lt, pt);
        this._gl.uniformBlockBinding(Lt, Rt, ht)
      }
      bindIndexBuffer(tt) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(tt, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(tt, pt) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[pt] !== tt) && (this._gl.bindBuffer(pt, tt ? tt.underlyingResource : null), this._currentBoundBuffer[pt] = tt)
      }
      updateArrayBuffer(tt) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, tt)
      }
      _vertexAttribPointer(tt, pt, ht, Lt, Rt, At, bt) {
        const Ut = this._currentBufferPointers[pt];
        if (!Ut) return;
        let Gt = !1;
        Ut.active ? (Ut.buffer !== tt && (Ut.buffer = tt, Gt = !0), Ut.size !== ht && (Ut.size = ht, Gt = !0), Ut.type !== Lt && (Ut.type = Lt, Gt = !0), Ut.normalized !== Rt && (Ut.normalized = Rt, Gt = !0), Ut.stride !== At && (Ut.stride = At, Gt = !0), Ut.offset !== bt && (Ut.offset = bt, Gt = !0)) : (Gt = !0, Ut.active = !0, Ut.index = pt, Ut.size = ht, Ut.type = Lt, Ut.normalized = Rt, Ut.stride = At, Ut.offset = bt, Ut.buffer = tt), (Gt || this._vaoRecordInProgress) && (this.bindArrayBuffer(tt), Lt === this._gl.UNSIGNED_INT || Lt === this._gl.INT ? this._gl.vertexAttribIPointer(pt, ht, Lt, At, bt) : this._gl.vertexAttribPointer(pt, ht, Lt, Rt, At, bt))
      }
      _bindIndexBufferWithCache(tt) {
        null != tt && this._cachedIndexBuffer !== tt && (this._cachedIndexBuffer = tt, this.bindIndexBuffer(tt), this._uintIndicesCurrentlySet = tt.is32Bits)
      }
      _bindVertexBuffersAttributes(tt, pt, ht) {
        const Lt = pt.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let Rt = 0; Rt < Lt.length; Rt++) {
          const At = pt.getAttributeLocation(Rt);
          if (At >= 0) {
            const pt = Lt[Rt];
            let bt = null;
            if (ht && (bt = ht[pt]), bt || (bt = tt[pt]), !bt) continue;
            this._gl.enableVertexAttribArray(At), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[At] = !0);
            const Ut = bt.getBuffer();
            Ut && (this._vertexAttribPointer(Ut, At, bt.getSize(), bt.type, bt.normalized, bt.byteStride, bt.byteOffset), bt.getIsInstanced() && (this._gl.vertexAttribDivisor(At, bt.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(At), this._currentInstanceBuffers.push(Ut))))
          }
        }
      }
      recordVertexArrayObject(tt, pt, ht, Lt) {
        const Rt = this._gl.createVertexArray();
        if (!Rt) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(Rt), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(tt, ht, Lt), this.bindIndexBuffer(pt), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), Rt
      }
      bindVertexArrayObject(tt, pt) {
        this._cachedVertexArrayObject !== tt && (this._cachedVertexArrayObject = tt, this._gl.bindVertexArray(tt), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != pt && pt.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(tt, pt, ht, Lt, Rt) {
        if (this._cachedVertexBuffers !== tt || this._cachedEffectForVertexBuffers !== Rt) {
          this._cachedVertexBuffers = tt, this._cachedEffectForVertexBuffers = Rt;
          const pt = Rt.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let At = 0;
          for (let bt = 0; bt < pt; bt++)
            if (bt < ht.length) {
              const pt = Rt.getAttributeLocation(bt);
              pt >= 0 && (this._gl.enableVertexAttribArray(pt), this._vertexAttribArraysEnabled[pt] = !0, this._vertexAttribPointer(tt, pt, ht[bt], this._gl.FLOAT, !1, Lt, At)), At += 4 * ht[bt]
            }
        }
        this._bindIndexBufferWithCache(pt)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(tt, pt, ht, Lt) {
        this._cachedVertexBuffers === tt && this._cachedEffectForVertexBuffers === ht || (this._cachedVertexBuffers = tt, this._cachedEffectForVertexBuffers = ht, this._bindVertexBuffersAttributes(tt, ht, Lt)), this._bindIndexBufferWithCache(pt)
      }
      unbindInstanceAttributes() {
        let tt;
        for (let pt = 0, ht = this._currentInstanceLocations.length; pt < ht; pt++) {
          const ht = this._currentInstanceBuffers[pt];
          tt != ht && ht.references && (tt = ht, this.bindArrayBuffer(ht));
          const Lt = this._currentInstanceLocations[pt];
          this._gl.vertexAttribDivisor(Lt, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(tt) {
        this._gl.deleteVertexArray(tt)
      }
      _releaseBuffer(tt) {
        return tt.references--, 0 === tt.references && (this._deleteBuffer(tt), !0)
      }
      _deleteBuffer(tt) {
        this._gl.deleteBuffer(tt.underlyingResource)
      }
      updateAndBindInstancesBuffer(tt, pt, ht) {
        if (this.bindArrayBuffer(tt), pt && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, pt), void 0 !== ht[0].index) this.bindInstancesBuffer(tt, ht, !0);
        else
          for (let Lt = 0; Lt < 4; Lt++) {
            const pt = ht[Lt];
            this._vertexAttribArraysEnabled[pt] || (this._gl.enableVertexAttribArray(pt), this._vertexAttribArraysEnabled[pt] = !0), this._vertexAttribPointer(tt, pt, 4, this._gl.FLOAT, !1, 64, 16 * Lt), this._gl.vertexAttribDivisor(pt, 1), this._currentInstanceLocations.push(pt), this._currentInstanceBuffers.push(tt)
          }
      }
      bindInstancesBuffer(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(tt);
        let Lt = 0;
        if (ht)
          for (let Rt = 0; Rt < pt.length; Rt++) {
            Lt += 4 * pt[Rt].attributeSize
          }
        for (let Rt = 0; Rt < pt.length; Rt++) {
          const ht = pt[Rt];
          void 0 === ht.index && (ht.index = this._currentEffect.getAttributeLocationByName(ht.attributeName)), ht.index < 0 || (this._vertexAttribArraysEnabled[ht.index] || (this._gl.enableVertexAttribArray(ht.index), this._vertexAttribArraysEnabled[ht.index] = !0), this._vertexAttribPointer(tt, ht.index, ht.attributeSize, ht.attributeType || this._gl.FLOAT, ht.normalized || !1, Lt, ht.offset), this._gl.vertexAttribDivisor(ht.index, void 0 === ht.divisor ? 1 : ht.divisor), this._currentInstanceLocations.push(ht.index), this._currentInstanceBuffers.push(tt))
        }
      }
      disableInstanceAttributeByName(tt) {
        if (!this._currentEffect) return;
        const pt = this._currentEffect.getAttributeLocationByName(tt);
        this.disableInstanceAttribute(pt)
      }
      disableInstanceAttribute(tt) {
        let pt, ht = !1;
        for (; - 1 !== (pt = this._currentInstanceLocations.indexOf(tt));) this._currentInstanceLocations.splice(pt, 1), this._currentInstanceBuffers.splice(pt, 1), ht = !0;
        ht && (this._gl.vertexAttribDivisor(tt, 0), this.disableAttributeByIndex(tt))
      }
      disableAttributeByIndex(tt) {
        this._gl.disableVertexAttribArray(tt), this._vertexAttribArraysEnabled[tt] = !1, this._currentBufferPointers[tt].active = !1
      }
      draw(tt, pt, ht, Lt) {
        this.drawElementsType(tt ? 0 : 1, pt, ht, Lt)
      }
      drawPointClouds(tt, pt, ht) {
        this.drawArraysType(2, tt, pt, ht)
      }
      drawUnIndexed(tt, pt, ht, Lt) {
        this.drawArraysType(tt ? 0 : 1, pt, ht, Lt)
      }
      drawElementsType(tt, pt, ht, Lt) {
        this.applyStates(), this._reportDrawCall();
        const Rt = this._drawMode(tt),
          At = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          bt = this._uintIndicesCurrentlySet ? 4 : 2;
        Lt ? this._gl.drawElementsInstanced(Rt, ht, At, pt * bt, Lt) : this._gl.drawElements(Rt, ht, At, pt * bt)
      }
      drawArraysType(tt, pt, ht, Lt) {
        this.applyStates(), this._reportDrawCall();
        const Rt = this._drawMode(tt);
        Lt ? this._gl.drawArraysInstanced(Rt, pt, ht, Lt) : this._gl.drawArrays(Rt, pt, ht)
      }
      _drawMode(tt) {
        switch (tt) {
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
      _releaseEffect(tt) {
        this._compiledEffects[tt._key] && delete this._compiledEffects[tt._key];
        const pt = tt.getPipelineContext();
        pt && this._deletePipelineContext(pt)
      }
      _deletePipelineContext(tt) {
        const pt = tt;
        pt && pt.program && (pt.program.__SPECTOR_rebuildProgram = null, (0, it.g)(pt), this._gl && (this._currentProgram === pt.program && this._setProgram(null), this._gl.deleteProgram(pt.program)))
      }
      _getGlobalDefines(tt) {
        return (0, Kt.f)(tt, this.isNDCHalfZRange, this.RUt, this.useExactSrgbConversions)
      }
      createEffect(tt, pt, ht, At, bt, Ut, Gt, et, kt) {
        let mt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Tt = arguments.length > 10 ? arguments[10] : void 0;
        const Ot = "string" === typeof tt ? tt : tt.vertexToken || tt.vertexSource || tt.vertexElement || tt.vertex,
          rt = "string" === typeof tt ? tt : tt.fragmentToken || tt.fragmentSource || tt.fragmentElement || tt.fragment,
          ft = this._getGlobalDefines(),
          Kt = void 0 !== pt.attributes;
        let it = bt ?? pt.defines ?? "";
        ft && (it += ft);
        const qt = Ot + "+" + rt + "@" + it;
        if (this._compiledEffects[qt]) {
          const tt = this._compiledEffects[qt];
          return Gt && tt.isReady() && Gt(tt), tt._refCount++, tt
        }
        this._gl && (0, Rt.y)(this._gl);
        const ot = new Lt.b(tt, pt, Kt ? this : ht, At, this, bt, Ut, Gt, et, kt, qt, pt.shaderLanguage ?? mt, pt.extraInitializationsAsync ?? Tt);
        return this._compiledEffects[qt] = ot, ot
      }
      _getShaderSource(tt) {
        return this._gl.getShaderSource(tt)
      }
      createRawShaderProgram(tt, pt, ht, Lt) {
        let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const bt = (0, Rt.y)(this._gl);
        return bt._contextWasLost = this._contextWasLost, bt.validateShaderPrograms = this.validateShaderPrograms, (0, Rt.u)(tt, pt, ht, Lt || this._gl, At)
      }
      createShaderProgram(tt, pt, ht, Lt, At) {
        let bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const Ut = (0, Rt.y)(this._gl);
        return Ut._contextWasLost = this._contextWasLost, Ut.validateShaderPrograms = this.validateShaderPrograms, (0, Rt.v)(tt, pt, ht, Lt, At || this._gl, bt)
      }
      inlineShaderCode(tt) {
        return tt
      }
      createPipelineContext(tt) {
        if (this._gl) {
          (0, Rt.y)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const pt = (0, Rt.r)(this._gl, tt);
        return pt.engine = this, pt
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(tt) {
        return (0, Rt.j)(tt, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(tt, pt, ht, Lt, At, bt, Ut, Gt, et, kt, mt) {
        const Tt = (0, Rt.y)(this._gl);
        return Tt._contextWasLost = this._contextWasLost, Tt.validateShaderPrograms = this.validateShaderPrograms, Tt._createShaderProgramInjection = this._createShaderProgram.bind(this), Tt.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), Tt.createShaderProgramInjection = this.createShaderProgram.bind(this), Tt.loadFileInjection = this._loadFile.bind(this), (0, Rt.o)(tt, pt, ht, Lt, At, bt, Ut, Gt, et, kt, mt)
      }
      _createShaderProgram(tt, pt, ht, Lt) {
        let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, Rt.b)(tt, pt, ht, Lt, At)
      }
      _isRenderingStateCompiled(tt) {
        return !this._isDisposed && (0, Rt.l)(tt, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(tt, pt) {
        (0, Rt.f)(tt, pt)
      }
      getUniforms(tt, pt) {
        const ht = new Array,
          Lt = tt;
        for (let Rt = 0; Rt < pt.length; Rt++) ht.push(this._gl.getUniformLocation(Lt.program, pt[Rt]));
        return ht
      }
      getAttributes(tt, pt) {
        const ht = [],
          Lt = tt;
        for (let At = 0; At < pt.length; At++) try {
          ht.push(this._gl.getAttribLocation(Lt.program, pt[At]))
        } catch (Rt) {
          ht.push(-1)
        }
        return ht
      }
      enableEffect(tt) {
        (tt = null !== tt && (0, bt.b)(tt) ? tt.effect : tt) && tt !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(tt), this._currentEffect = tt, tt.onBind && tt.onBind(tt), tt._onBindObservable && tt._onBindObservable.notifyObservers(tt))
      }
      setInt(tt, pt) {
        return !!tt && (this._gl.uniform1i(tt, pt), !0)
      }
      setInt2(tt, pt, ht) {
        return !!tt && (this._gl.uniform2i(tt, pt, ht), !0)
      }
      setInt3(tt, pt, ht, Lt) {
        return !!tt && (this._gl.uniform3i(tt, pt, ht, Lt), !0)
      }
      setInt4(tt, pt, ht, Lt, Rt) {
        return !!tt && (this._gl.uniform4i(tt, pt, ht, Lt, Rt), !0)
      }
      setIntArray(tt, pt) {
        return !!tt && (this._gl.uniform1iv(tt, pt), !0)
      }
      setIntArray2(tt, pt) {
        return !(!tt || pt.length % 2 !== 0) && (this._gl.uniform2iv(tt, pt), !0)
      }
      setIntArray3(tt, pt) {
        return !(!tt || pt.length % 3 !== 0) && (this._gl.uniform3iv(tt, pt), !0)
      }
      setIntArray4(tt, pt) {
        return !(!tt || pt.length % 4 !== 0) && (this._gl.uniform4iv(tt, pt), !0)
      }
      setUInt(tt, pt) {
        return !!tt && (this._gl.uniform1ui(tt, pt), !0)
      }
      setUInt2(tt, pt, ht) {
        return !!tt && (this._gl.uniform2ui(tt, pt, ht), !0)
      }
      setUInt3(tt, pt, ht, Lt) {
        return !!tt && (this._gl.uniform3ui(tt, pt, ht, Lt), !0)
      }
      setUInt4(tt, pt, ht, Lt, Rt) {
        return !!tt && (this._gl.uniform4ui(tt, pt, ht, Lt, Rt), !0)
      }
      setUIntArray(tt, pt) {
        return !!tt && (this._gl.uniform1uiv(tt, pt), !0)
      }
      setUIntArray2(tt, pt) {
        return !(!tt || pt.length % 2 !== 0) && (this._gl.uniform2uiv(tt, pt), !0)
      }
      setUIntArray3(tt, pt) {
        return !(!tt || pt.length % 3 !== 0) && (this._gl.uniform3uiv(tt, pt), !0)
      }
      setUIntArray4(tt, pt) {
        return !(!tt || pt.length % 4 !== 0) && (this._gl.uniform4uiv(tt, pt), !0)
      }
      setArray(tt, pt) {
        return !!tt && (!(pt.length < 1) && (this._gl.uniform1fv(tt, pt), !0))
      }
      setArray2(tt, pt) {
        return !(!tt || pt.length % 2 !== 0) && (this._gl.uniform2fv(tt, pt), !0)
      }
      setArray3(tt, pt) {
        return !(!tt || pt.length % 3 !== 0) && (this._gl.uniform3fv(tt, pt), !0)
      }
      setArray4(tt, pt) {
        return !(!tt || pt.length % 4 !== 0) && (this._gl.uniform4fv(tt, pt), !0)
      }
      setMatrices(tt, pt) {
        return !!tt && (this._gl.uniformMatrix4fv(tt, !1, pt), !0)
      }
      setMatrix3x3(tt, pt) {
        return !!tt && (this._gl.uniformMatrix3fv(tt, !1, pt), !0)
      }
      setMatrix2x2(tt, pt) {
        return !!tt && (this._gl.uniformMatrix2fv(tt, !1, pt), !0)
      }
      setFloat(tt, pt) {
        return !!tt && (this._gl.uniform1f(tt, pt), !0)
      }
      setFloat2(tt, pt, ht) {
        return !!tt && (this._gl.uniform2f(tt, pt, ht), !0)
      }
      setFloat3(tt, pt, ht, Lt) {
        return !!tt && (this._gl.uniform3f(tt, pt, ht, Lt), !0)
      }
      setFloat4(tt, pt, ht, Lt, Rt) {
        return !!tt && (this._gl.uniform4f(tt, pt, ht, Lt, Rt), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const tt = this._colorWrite;
          this._gl.colorMask(tt, tt, tt, tt)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(tt) {
        this.preventCacheWipeBetweenFrames && !tt || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), tt && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(tt, pt) {
        const ht = this._gl;
        let Lt = ht.NEAREST,
          Rt = ht.NEAREST,
          At = !1;
        switch (tt) {
          case 11:
            Lt = ht.LINEAR, Rt = pt ? ht.LINEAR_MIPMAP_NEAREST : ht.LINEAR;
            break;
          case 3:
            Lt = ht.LINEAR, At = !0, Rt = pt ? ht.LINEAR_MIPMAP_LINEAR : ht.LINEAR;
            break;
          case 8:
            At = !0, Lt = ht.NEAREST, Rt = pt ? ht.NEAREST_MIPMAP_LINEAR : ht.NEAREST;
            break;
          case 4:
            Lt = ht.NEAREST, Rt = pt ? ht.NEAREST_MIPMAP_NEAREST : ht.NEAREST;
            break;
          case 5:
            Lt = ht.NEAREST, Rt = pt ? ht.LINEAR_MIPMAP_NEAREST : ht.LINEAR;
            break;
          case 6:
            At = !0, Lt = ht.NEAREST, Rt = pt ? ht.LINEAR_MIPMAP_LINEAR : ht.LINEAR;
            break;
          case 7:
            Lt = ht.NEAREST, Rt = ht.LINEAR;
            break;
          case 1:
            Lt = ht.NEAREST, Rt = ht.NEAREST;
            break;
          case 9:
            Lt = ht.LINEAR, Rt = pt ? ht.NEAREST_MIPMAP_NEAREST : ht.NEAREST;
            break;
          case 10:
            At = !0, Lt = ht.LINEAR, Rt = pt ? ht.NEAREST_MIPMAP_LINEAR : ht.NEAREST;
            break;
          case 2:
            Lt = ht.LINEAR, Rt = ht.LINEAR;
            break;
          case 12:
            Lt = ht.LINEAR, Rt = ht.NEAREST
        }
        return {
          min: Rt,
          mag: Lt,
          hasMipMaps: At
        }
      }
      _createTexture() {
        const tt = this._gl.createTexture();
        if (!tt) throw new Error("Unable to create texture");
        return tt
      }
      _createHardwareTexture() {
        return new rt.b(this._createTexture(), this._gl)
      }
      _createInternalTexture(tt, pt) {
        let ht, Lt, Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          At = !1,
          bt = 0,
          Gt = 3,
          et = 5,
          kt = !1,
          mt = 1,
          Tt = !1,
          Ot = 0,
          rt = !1;
        void 0 !== pt && "object" === typeof pt ? (ht = !!pt.generateMipMaps, At = !!pt.createMipMaps, bt = void 0 === pt.type ? 0 : pt.type, Gt = void 0 === pt.samplingMode ? 3 : pt.samplingMode, et = void 0 === pt.format ? 5 : pt.format, kt = void 0 !== pt.useSRGBBuffer && pt.useSRGBBuffer, mt = pt.samples ?? 1, Lt = pt.label, Tt = !!pt.createMSAATexture, Ot = pt.comparisonFunction || 0, rt = !!pt.isCube) : ht = !!pt, kt && (kt = this._caps.supportSRGBBuffers && (this.Mf > 1 || this.isWebGPU)), (1 !== bt || this._caps.textureFloatLinearFiltering) && (2 !== bt || this._caps.textureHalfFloatLinearFiltering) || (Gt = 1), 1 !== bt || this._caps.textureFloat || (bt = 0, Ut.c.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const Kt = (0, qt.d)(et),
          it = (0, qt.b)(et),
          ot = this._gl,
          It = new ft.d(this, Rt),
          Qt = tt.width || tt,
          Yt = tt.height || tt,
          Bt = tt.depth || 0,
          Dt = tt.layers || 0,
          Mt = this._getSamplingParameters(Gt, (ht || At) && !Kt),
          Ct = 0 !== Dt ? ot.TEXTURE_2D_ARRAY : 0 !== Bt ? ot.TEXTURE_3D : rt ? ot.TEXTURE_CUBE_MAP : ot.TEXTURE_2D,
          jt = Kt ? this._getInternalFormatFromDepthTextureFormat(et, !0, it) : this._getRGBABufferInternalSizedFormat(bt, et, kt),
          lt = Kt ? it ? ot.DEPTH_STENCIL : ot.DEPTH_COMPONENT : this._getInternalFormat(et),
          Xt = Kt ? this._getWebGLTextureTypeFromDepthTextureFormat(et) : this._getWebGLTextureType(bt);
        if (this._bindTextureDirectly(Ct, It), 0 !== Dt) It.is2DArray = !0, ot.texImage3D(Ct, 0, jt, Qt, Yt, Dt, 0, lt, Xt, null);
        else if (0 !== Bt) It.is3D = !0, ot.texImage3D(Ct, 0, jt, Qt, Yt, Bt, 0, lt, Xt, null);
        else if (rt) {
          It.isCube = !0;
          for (let tt = 0; tt < 6; tt++) ot.texImage2D(ot.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, jt, Qt, Yt, 0, lt, Xt, null)
        } else ot.texImage2D(Ct, 0, jt, Qt, Yt, 0, lt, Xt, null);
        if (ot.texParameteri(Ct, ot.TEXTURE_MAG_FILTER, Mt.mag), ot.texParameteri(Ct, ot.TEXTURE_MIN_FILTER, Mt.min), ot.texParameteri(Ct, ot.TEXTURE_WRAP_S, ot.CLAMP_TO_EDGE), ot.texParameteri(Ct, ot.TEXTURE_WRAP_T, ot.CLAMP_TO_EDGE), Kt && this.Mf > 1 && (0 === Ot ? (ot.texParameteri(Ct, ot.TEXTURE_COMPARE_FUNC, 515), ot.texParameteri(Ct, ot.TEXTURE_COMPARE_MODE, ot.NONE)) : (ot.texParameteri(Ct, ot.TEXTURE_COMPARE_FUNC, Ot), ot.texParameteri(Ct, ot.TEXTURE_COMPARE_MODE, ot.COMPARE_REF_TO_TEXTURE))), (ht || At) && this._gl.generateMipmap(Ct), this._bindTextureDirectly(Ct, null), It._useSRGBBuffer = kt, It.baseWidth = Qt, It.baseHeight = Yt, It.width = Qt, It.height = Yt, It.depth = Dt || Bt, It.isReady = !0, It.samples = mt, It.generateMipMaps = ht, It.samplingMode = Gt, It.type = bt, It.format = et, It.label = Lt, It.comparisonFunction = Ot, this._internalTexturesCache.push(It), Tt) {
          let tt;
          if (tt = (0, qt.d)(It.format) ? this._setupFramebufferDepthAttachments((0, qt.b)(It.format), 19 !== It.format, It.width, It.height, mt, It.format, !0) : this._createRenderBuffer(It.width, It.height, mt, -1, this._getRGBABufferInternalSizedFormat(It.type, It.format, It._useSRGBBuffer), -1), !tt) throw new Error("Unable to create render buffer");
          It._autoMSAAManagement = !0;
          let pt = It._hardwareTexture;
          pt || (pt = It._hardwareTexture = this._createHardwareTexture()), pt.addMSAARenderBuffer(tt)
        }
        return It
      }
      _getUseSRGBBuffer(tt, pt) {
        return tt && this._caps.supportSRGBBuffers && (this.Mf > 1 || pt)
      }
      createTexture(tt, pt, ht, Lt) {
        var Rt = this;
        let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ut = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Gt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          et = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          kt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          mt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          Tt = arguments.length > 11 ? arguments[11] : void 0,
          Ot = arguments.length > 12 ? arguments[12] : void 0,
          rt = arguments.length > 13 ? arguments[13] : void 0,
          Kt = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(tt, pt, ht, Lt, At, bt, Ut, (function() {
          for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
          return Rt._prepareWebGLTexture(...pt, kt)
        }), ((tt, pt, ht, Rt, At, bt) => {
          const Ut = this._gl,
            Gt = ht.width === tt && ht.height === pt;
          At._creationFlags = rt ?? 0;
          const et = this._getTexImageParametersForCreateTexture(At.format, At._useSRGBBuffer);
          if (Gt) return Ut.texImage2D(Ut.TEXTURE_2D, 0, et.internalFormat, et.format, et.type, ht), !1;
          const kt = this._caps.maxTextureSize;
          if (ht.width > kt || ht.height > kt || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = tt, this._workingCanvas.height = pt, this._workingContext.drawImage(ht, 0, 0, ht.width, ht.height, 0, 0, tt, pt), Ut.texImage2D(Ut.TEXTURE_2D, 0, et.internalFormat, et.format, et.type, this._workingCanvas), At.width = tt, At.height = pt, !1);
          {
            const tt = new ft.d(this, 2);
            this._bindTextureDirectly(Ut.TEXTURE_2D, tt, !0), Ut.texImage2D(Ut.TEXTURE_2D, 0, et.internalFormat, et.format, et.type, ht), this._rescaleTexture(tt, At, Lt, et.format, (() => {
              this._releaseTexture(tt), this._bindTextureDirectly(Ut.TEXTURE_2D, At, !0), bt()
            }))
          }
          return !0
        }), Gt, et, kt, mt, Tt, Ot, Kt)
      }
      _getTexImageParametersForCreateTexture(tt, pt) {
        let ht, Lt;
        return 1 === this.Mf ? (ht = this._getInternalFormat(tt, pt), Lt = ht) : (ht = this._getInternalFormat(tt, !1), Lt = this._getRGBABufferInternalSizedFormat(0, tt, pt)), {
          internalFormat: Lt,
          format: ht,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(tt, pt, ht, Lt, Rt) {}
      _unpackFlipY(tt) {
        this._unpackFlipYCached !== tt && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, tt ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = tt))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(tt) {
        return tt.isCube ? this._gl.TEXTURE_CUBE_MAP : tt.is3D ? this._gl.TEXTURE_3D : tt.is2DArray || tt.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = this._getTextureTarget(pt),
          Rt = this._getSamplingParameters(tt, pt.useMipMaps || ht);
        this._setTextureParameterInteger(Lt, this._gl.TEXTURE_MAG_FILTER, Rt.mag, pt), this._setTextureParameterInteger(Lt, this._gl.TEXTURE_MIN_FILTER, Rt.min), ht && Rt.hasMipMaps && (pt.generateMipMaps = !0, this._gl.generateMipmap(Lt)), this._bindTextureDirectly(Lt, null), pt.samplingMode = tt
      }
      updateTextureDimensions(tt, pt, ht) {}
      updateTextureWrappingMode(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Rt = this._getTextureTarget(tt);
        null !== pt && (this._setTextureParameterInteger(Rt, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(pt), tt), tt._cachedWrapU = pt), null !== ht && (this._setTextureParameterInteger(Rt, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(ht), tt), tt._cachedWrapV = ht), (tt.is2DArray || tt.is3D) && null !== Lt && (this._setTextureParameterInteger(Rt, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Lt), tt), tt._cachedWrapR = Lt), this._bindTextureDirectly(Rt, null)
      }
      _uploadCompressedDataToTextureDirectly(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Ut = this._gl;
        let Gt = Ut.TEXTURE_2D;
        if (tt.isCube && (Gt = Ut.TEXTURE_CUBE_MAP_POSITIVE_X + At), tt._useSRGBBuffer) switch (pt) {
          case 37492:
          case 36196:
            this._caps.etc2 ? pt = Ut.COMPRESSED_SRGB8_ETC2 : tt._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? pt = Ut.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : tt._useSRGBBuffer = !1;
            break;
          case 36492:
            pt = Ut.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            pt = Ut.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? pt = Ut.COMPRESSED_SRGB_S3TC_DXT1_EXT : tt._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? pt = Ut.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : tt._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? pt = Ut.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : tt._useSRGBBuffer = !1;
            break;
          default:
            tt._useSRGBBuffer = !1
        }
        if (tt.generateMipMaps) {
          const At = tt._hardwareTexture;
          At.memoryAllocated || (Ut.texStorage2D(tt.isCube ? Ut.TEXTURE_CUBE_MAP : Ut.TEXTURE_2D, Math.floor(Math.log2(Math.max(ht, Lt))) + 1, pt, tt.width, tt.height), At.memoryAllocated = !0), this._gl.compressedTexSubImage2D(Gt, bt, 0, 0, ht, Lt, pt, Rt)
        } else this._gl.compressedTexImage2D(Gt, bt, pt, ht, Lt, 0, Rt)
      }
      _uploadDataToTextureDirectly(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Rt = arguments.length > 4 ? arguments[4] : void 0,
          At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const bt = this._gl,
          Ut = this._getWebGLTextureType(tt.type),
          Gt = this._getInternalFormat(tt.format),
          et = void 0 === Rt ? this._getRGBABufferInternalSizedFormat(tt.type, tt.format, tt._useSRGBBuffer) : this._getInternalFormat(Rt, tt._useSRGBBuffer);
        this._unpackFlipY(tt.invertY);
        let kt = bt.TEXTURE_2D;
        tt.isCube && (kt = bt.TEXTURE_CUBE_MAP_POSITIVE_X + ht);
        const mt = Math.round(Math.log(tt.width) * Math.LOG2E),
          Tt = Math.round(Math.log(tt.height) * Math.LOG2E),
          Ot = At ? tt.width : Math.pow(2, Math.max(mt - Lt, 0)),
          rt = At ? tt.height : Math.pow(2, Math.max(Tt - Lt, 0));
        bt.texImage2D(kt, Lt, et, Ot, rt, 0, Gt, Ut, pt)
      }
      updateTextureData(tt, pt, ht, Lt, Rt, At) {
        let bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Gt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const et = this._gl,
          kt = this._getWebGLTextureType(tt.type),
          mt = this._getInternalFormat(tt.format);
        this._unpackFlipY(tt.invertY);
        let Tt = et.TEXTURE_2D,
          Ot = et.TEXTURE_2D;
        tt.isCube && (Ot = et.TEXTURE_CUBE_MAP_POSITIVE_X + bt, Tt = et.TEXTURE_CUBE_MAP), this._bindTextureDirectly(Tt, tt, !0), et.texSubImage2D(Ot, Ut, ht, Lt, Rt, At, mt, kt, pt), Gt && this._gl.generateMipmap(Ot), this._bindTextureDirectly(Tt, null)
      }
      _uploadArrayBufferViewToTexture(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Rt = this._gl,
          At = tt.isCube ? Rt.TEXTURE_CUBE_MAP : Rt.TEXTURE_2D;
        this._bindTextureDirectly(At, tt, !0), this._uploadDataToTextureDirectly(tt, pt, ht, Lt), this._bindTextureDirectly(At, null, !0)
      }
      _prepareWebGLTextureContinuation(tt, pt, ht, Lt, Rt) {
        const At = this._gl;
        if (!At) return;
        const bt = this._getSamplingParameters(Rt, !ht);
        At.texParameteri(At.TEXTURE_2D, At.TEXTURE_MAG_FILTER, bt.mag), At.texParameteri(At.TEXTURE_2D, At.TEXTURE_MIN_FILTER, bt.min), ht || Lt || At.generateMipmap(At.TEXTURE_2D), this._bindTextureDirectly(At.TEXTURE_2D, null), pt && pt.removePendingData(tt), tt.onLoadedObservable.notifyObservers(tt), tt.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
        const kt = this.getCaps().maxTextureSize,
          mt = Math.min(kt, this.needPOTTextures ? (0, Ot.f)(Lt.width, kt) : Lt.width),
          Tt = Math.min(kt, this.needPOTTextures ? (0, Ot.f)(Lt.height, kt) : Lt.height),
          rt = this._gl;
        rt && (tt._hardwareTexture ? (this._bindTextureDirectly(rt.TEXTURE_2D, tt, !0), this._unpackFlipY(void 0 === Rt || !!Rt), tt.baseWidth = Lt.width, tt.baseHeight = Lt.height, tt.width = mt, tt.height = Tt, tt.isReady = !0, tt.type = -1 !== tt.type ? tt.type : 0, tt.format = -1 !== tt.format ? tt.format : et ?? (".jpg" !== pt || tt._useSRGBBuffer ? 5 : 4), Ut(mt, Tt, Lt, pt, tt, (() => {
          this._prepareWebGLTextureContinuation(tt, ht, At, bt, Gt)
        })) || this._prepareWebGLTextureContinuation(tt, ht, At, bt, Gt)) : ht && ht.removePendingData(tt))
      }
      _getInternalFormatFromDepthTextureFormat(tt, pt, ht) {
        const Lt = this._gl;
        if (!pt) return Lt.STENCIL_INDEX8;
        let Rt = ht ? Lt.DEPTH_STENCIL : Lt.DEPTH_COMPONENT;
        return this.Mf > 1 ? 15 === tt ? Rt = Lt.DEPTH_COMPONENT16 : 16 === tt ? Rt = Lt.DEPTH_COMPONENT24 : 17 === tt || 13 === tt ? Rt = ht ? Lt.DEPTH24_STENCIL8 : Lt.DEPTH_COMPONENT24 : 14 === tt ? Rt = Lt.DEPTH_COMPONENT32F : 18 === tt && (Rt = ht ? Lt.DEPTH32F_STENCIL8 : Lt.DEPTH_COMPONENT32F) : Rt = Lt.DEPTH_COMPONENT16, Rt
      }
      _getWebGLTextureTypeFromDepthTextureFormat(tt) {
        const pt = this._gl;
        let ht = pt.UNSIGNED_INT;
        return 15 === tt ? ht = pt.UNSIGNED_SHORT : 17 === tt || 13 === tt ? ht = pt.UNSIGNED_INT_24_8 : 14 === tt ? ht = pt.FLOAT : 18 === tt ? ht = pt.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === tt && (ht = pt.UNSIGNED_BYTE), ht
      }
      _setupFramebufferDepthAttachments(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          At = arguments.length > 5 ? arguments[5] : void 0,
          bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Ut = this._gl;
        At = At ?? (tt ? 13 : 14);
        const Gt = this._getInternalFormatFromDepthTextureFormat(At, pt, tt);
        return tt && pt ? this._createRenderBuffer(ht, Lt, Rt, Ut.DEPTH_STENCIL, Gt, bt ? -1 : Ut.DEPTH_STENCIL_ATTACHMENT) : pt ? this._createRenderBuffer(ht, Lt, Rt, Gt, Gt, bt ? -1 : Ut.DEPTH_ATTACHMENT) : tt ? this._createRenderBuffer(ht, Lt, Rt, Gt, Gt, bt ? -1 : Ut.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(tt, pt, ht, Lt, Rt, At) {
        let bt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const Ut = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(Ut, tt, pt, ht, Lt, Rt, At, bt)
      }
      _updateRenderBuffer(tt, pt, ht, Lt, Rt, At, bt) {
        let Ut = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const Gt = this._gl;
        return Gt.bindRenderbuffer(Gt.RENDERBUFFER, tt), Lt > 1 && Gt.renderbufferStorageMultisample ? Gt.renderbufferStorageMultisample(Gt.RENDERBUFFER, Lt, At, pt, ht) : Gt.renderbufferStorage(Gt.RENDERBUFFER, Rt, pt, ht), -1 !== bt && Gt.framebufferRenderbuffer(Gt.FRAMEBUFFER, bt, Gt.RENDERBUFFER, tt), Ut && Gt.bindRenderbuffer(Gt.RENDERBUFFER, null), tt
      }
      _releaseTexture(tt) {
        this._deleteTexture(tt._hardwareTexture), this.unbindAllTextures();
        const pt = this._internalTexturesCache.indexOf(tt); - 1 !== pt && this._internalTexturesCache.splice(pt, 1), tt._lodTextureHigh && tt._lodTextureHigh.dispose(), tt._lodTextureMid && tt._lodTextureMid.dispose(), tt._lodTextureLow && tt._lodTextureLow.dispose(), tt._irradianceTexture && tt._irradianceTexture.dispose()
      }
      _deleteTexture(tt) {
        tt?.release()
      }
      _setProgram(tt) {
        this._currentProgram !== tt && ((0, Rt.p)(tt, this._gl), this._currentProgram = tt)
      }
      bindSamplers(tt) {
        const pt = tt.getPipelineContext();
        this._setProgram(pt.program);
        const ht = tt.getSamplers();
        for (let Lt = 0; Lt < ht.length; Lt++) {
          const pt = tt.getUniform(ht[Lt]);
          pt && (this._boundUniforms[Lt] = pt)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Rt = !1;
        const At = pt && pt._associatedChannel > -1;
        ht && At && (this._activeChannel = pt._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== pt || Lt) {
          if (this._activateCurrentTexture(), pt && pt.isMultiview) throw Ut.c.Error(["_bindTextureDirectly called with a multiview texture!", tt, pt]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(tt, pt?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = pt, pt && (pt._associatedChannel = this._activeChannel)
        } else ht && (Rt = !0, this._activateCurrentTexture());
        return At && !ht && this._bindSamplerUniformToChannel(pt._associatedChannel, this._activeChannel), Rt
      }
      _bindTexture(tt, pt, ht) {
        if (void 0 === tt) return;
        pt && (pt._associatedChannel = tt), this._activeChannel = tt;
        const Lt = pt ? this._getTextureTarget(pt) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(Lt, pt)
      }
      unbindAllTextures() {
        for (let tt = 0; tt < this._maxSimultaneousTextures; tt++) this._activeChannel = tt, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Mf > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(tt, pt, ht, Lt) {
        void 0 !== tt && (pt && (this._boundUniforms[tt] = pt), this._setTexture(tt, ht))
      }
      _bindSamplerUniformToChannel(tt, pt) {
        const ht = this._boundUniforms[tt];
        ht && ht._currentState !== pt && (this._gl.uniform1i(ht, pt), ht._currentState = pt)
      }
      _getTextureWrapMode(tt) {
        switch (tt) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(tt, pt) {
        let ht, Lt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!pt) return null != this._boundTexturesCache[tt] && (this._activeChannel = tt, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Mf > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (pt.video) {
          this._activeChannel = tt;
          const ht = pt.getInternalTexture();
          ht && (ht._associatedChannel = tt), pt.update()
        } else if (4 === pt.delayLoadState) return pt.delayLoad(), !1;
        ht = Rt ? pt.depthStencilTexture : pt.isReady() ? pt.getInternalTexture() : pt.isCube ? this.emptyCubeTexture : pt.is3D ? this.emptyTexture3D : pt.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !Lt && ht && (ht._associatedChannel = tt);
        let At = !0;
        this._boundTexturesCache[tt] === ht && (Lt || this._bindSamplerUniformToChannel(ht._associatedChannel, tt), At = !1), this._activeChannel = tt;
        const bt = this._getTextureTarget(ht);
        if (At && this._bindTextureDirectly(bt, ht, Lt), ht && !ht.isMultiview) {
          if (ht.isCube && ht._cachedCoordinatesMode !== pt.coordinatesMode) {
            ht._cachedCoordinatesMode = pt.coordinatesMode;
            const tt = 3 !== pt.coordinatesMode && 5 !== pt.coordinatesMode ? 1 : 0;
            pt.wrapU = tt, pt.wrapV = tt
          }
          ht._cachedWrapU !== pt.wrapU && (ht._cachedWrapU = pt.wrapU, this._setTextureParameterInteger(bt, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(pt.wrapU), ht)), ht._cachedWrapV !== pt.wrapV && (ht._cachedWrapV = pt.wrapV, this._setTextureParameterInteger(bt, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(pt.wrapV), ht)), ht.is3D && ht._cachedWrapR !== pt.wrapR && (ht._cachedWrapR = pt.wrapR, this._setTextureParameterInteger(bt, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(pt.wrapR), ht)), this._setAnisotropicLevel(bt, ht, pt.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(tt, pt, ht, Lt) {
        if (void 0 !== tt && pt) {
          this._textureUnits && this._textureUnits.length === ht.length || (this._textureUnits = new Int32Array(ht.length));
          for (let pt = 0; pt < ht.length; pt++) {
            const Lt = ht[pt].getInternalTexture();
            Lt ? (this._textureUnits[pt] = tt + pt, Lt._associatedChannel = tt + pt) : this._textureUnits[pt] = -1
          }
          this._gl.uniform1iv(pt, this._textureUnits);
          for (let tt = 0; tt < ht.length; tt++) this._setTexture(this._textureUnits[tt], ht[tt], !0)
        }
      }
      _setAnisotropicLevel(tt, pt, ht) {
        const Lt = this._caps.textureAnisotropicFilterExtension;
        11 !== pt.samplingMode && 3 !== pt.samplingMode && 2 !== pt.samplingMode && (ht = 1), Lt && pt._cachedAnisotropicFilteringLevel !== ht && (this._setTextureParameterFloat(tt, Lt.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(ht, this._caps.maxAnisotropy), pt), pt._cachedAnisotropicFilteringLevel = ht)
      }
      _setTextureParameterFloat(tt, pt, ht, Lt) {
        this._bindTextureDirectly(tt, Lt, !0, !0), this._gl.texParameterf(tt, pt, ht)
      }
      _setTextureParameterInteger(tt, pt, ht, Lt) {
        Lt && this._bindTextureDirectly(tt, Lt, !0, !0), this._gl.texParameteri(tt, pt, ht)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let tt = 0; tt < this._caps.maxVertexAttribs; tt++) this.disableAttributeByIndex(tt)
        } else
          for (let tt = 0, pt = this._vertexAttribArraysEnabled.length; tt < pt; tt++) tt >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[tt] || this.disableAttributeByIndex(tt)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, Gt.l)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, Rt.x)(this._gl)
      }
      attachContextLostEvent(tt) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", tt, !1)
      }
      attachContextRestoredEvent(tt) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", tt, !1)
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
      _canRenderToFramebuffer(tt) {
        const pt = this._gl;
        for (; pt.getError() !== pt.NO_ERROR;);
        let ht = !0;
        const Lt = pt.createTexture();
        pt.bindTexture(pt.TEXTURE_2D, Lt), pt.texImage2D(pt.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(tt), 1, 1, 0, pt.RGBA, this._getWebGLTextureType(tt), null), pt.texParameteri(pt.TEXTURE_2D, pt.TEXTURE_MIN_FILTER, pt.NEAREST), pt.texParameteri(pt.TEXTURE_2D, pt.TEXTURE_MAG_FILTER, pt.NEAREST);
        const Rt = pt.createFramebuffer();
        pt.bindFramebuffer(pt.FRAMEBUFFER, Rt), pt.framebufferTexture2D(pt.FRAMEBUFFER, pt.COLOR_ATTACHMENT0, pt.TEXTURE_2D, Lt, 0);
        const At = pt.checkFramebufferStatus(pt.FRAMEBUFFER);
        if (ht = ht && At === pt.FRAMEBUFFER_COMPLETE, ht = ht && pt.getError() === pt.NO_ERROR, ht && (pt.clear(pt.COLOR_BUFFER_BIT), ht = ht && pt.getError() === pt.NO_ERROR), ht) {
          pt.bindFramebuffer(pt.FRAMEBUFFER, null);
          const tt = pt.RGBA,
            Lt = pt.UNSIGNED_BYTE,
            Rt = new Uint8Array(4);
          pt.readPixels(0, 0, 1, 1, tt, Lt, Rt), ht = ht && pt.getError() === pt.NO_ERROR
        }
        for (pt.deleteTexture(Lt), pt.deleteFramebuffer(Rt), pt.bindFramebuffer(pt.FRAMEBUFFER, null); !ht && pt.getError() !== pt.NO_ERROR;);
        return ht
      }
      _getWebGLTextureType(tt) {
        if (1 === this._webGLVersion) {
          switch (tt) {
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
        switch (tt) {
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
      _getInternalFormat(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = pt ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (tt) {
          case 0:
            ht = this._gl.ALPHA;
            break;
          case 1:
            ht = this._gl.LUMINANCE;
            break;
          case 2:
            ht = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            ht = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            ht = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            ht = pt ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            ht = pt ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (tt) {
          case 8:
            ht = this._gl.RED_INTEGER;
            break;
          case 9:
            ht = this._gl.RG_INTEGER;
            break;
          case 10:
            ht = this._gl.RGB_INTEGER;
            break;
          case 11:
            ht = this._gl.RGBA_INTEGER
        }
        return ht
      }
      _getRGBABufferInternalSizedFormat(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== pt) switch (pt) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return ht ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (tt) {
          case 3:
            switch (pt) {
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
            switch (pt) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return ht ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return ht ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (pt) {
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
            switch (pt) {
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
            switch (pt) {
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
            switch (pt) {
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
            switch (pt) {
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
            switch (pt) {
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
            switch (pt) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return ht ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(tt, pt, ht, Lt) {
        let Rt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const Gt = Rt ? 4 : 3,
          et = Rt ? this._gl.RGBA : this._gl.RGB,
          kt = ht * Lt * Gt;
        if (bt) {
          if (bt.length < kt) return Ut.c.Error(`Data buffer is too small to store the read pixels (${bt.length} should be more than ${kt})`), Promise.resolve(bt)
        } else bt = new Uint8Array(kt);
        return At && this.flushFramebuffer(), this._gl.readPixels(tt, pt, ht, Lt, et, this._gl.UNSIGNED_BYTE, bt), Promise.resolve(bt)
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
          const tt = At.b._CreateCanvas(1, 1),
            pt = tt.getContext("webgl") || tt.getContext("experimental-webgl");
          this._IsSupported = null != pt && !!globalThis.WebGLRenderingContext
        } catch (tt) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const tt = At.b._CreateCanvas(1, 1),
            pt = tt.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || tt.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !pt
        } catch (tt) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    Qt._TempClearColorUint32 = new Uint32Array(4), Qt._TempClearColorInt32 = new Int32Array(4), Qt._TempClearColorFloat32 = new Float32Array(4), Qt.ExceptionList = [{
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
    }], Qt._ConcatenateShader = Kt.e, Qt._IsSupported = null, Qt._HasMajorPerformanceCaveat = null
  },
  45023: (tt, pt, ht) => {
    var Lt;
    ht.d(pt, {
        c: () => Rt
      }),
      function(tt) {
        tt[tt.PointerMove = 0] = "PointerMove", tt[tt.PointerDown = 1] = "PointerDown", tt[tt.PointerUp = 2] = "PointerUp"
      }(Lt || (Lt = {}));
    class Rt {}
    Rt.DOM_DELTA_PIXEL = 0, Rt.DOM_DELTA_LINE = 1, Rt.DOM_DELTA_PAGE = 2
  },
  45017: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      e: () => At,
      f: () => Rt
    });
    class Lt {}
    Lt.KEYDOWN = 1, Lt.KEYUP = 2;
    class Rt {
      constructor(tt, pt) {
        this.type = tt, this.event = pt
      }
    }
    class At extends Rt {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(tt) {
        this.skipOnKeyboardObservable = tt
      }
      constructor(tt, pt) {
        super(tt, pt), this.type = tt, this.event = pt, this.skipOnKeyboardObservable = !1
      }
    }
  },
  45013: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      d: () => bt,
      f: () => Ut
    });
    var Lt = ht(41225);
    class Rt {}
    Rt.POINTERDOWN = 1, Rt.POINTERUP = 2, Rt.POINTERMOVE = 4, Rt.POINTERWHEEL = 8, Rt.POINTERPICK = 16, Rt.POINTERTAP = 32, Rt.POINTERDOUBLETAP = 64;
    class At {
      constructor(tt, pt) {
        this.type = tt, this.event = pt
      }
    }
    class bt extends At {
      constructor(tt, pt, ht, Rt) {
        super(tt, pt), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new Lt.p(ht, Rt)
      }
    }
    class Ut extends At {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(tt, pt), this._pickInfo = ht, this._inputManager = Lt
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  45031: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    class Lt {
      static CompareLightsPriority(tt, pt) {
        return tt.shadowEnabled !== pt.shadowEnabled ? (pt.shadowEnabled ? 1 : 0) - (tt.shadowEnabled ? 1 : 0) : pt.renderPriority - tt.renderPriority
      }
    }
    Lt.FALLOFF_DEFAULT = 0, Lt.FALLOFF_PHYSICAL = 1, Lt.FALLOFF_GLTF = 2, Lt.FALLOFF_STANDARD = 3, Lt.LIGHTMAP_DEFAULT = 0, Lt.LIGHTMAP_SPECULAR = 1, Lt.LIGHTMAP_SHADOWSONLY = 2, Lt.INTENSITYMODE_AUTOMATIC = 0, Lt.INTENSITYMODE_LUMINOUSPOWER = 1, Lt.INTENSITYMODE_LUMINOUSINTENSITY = 2, Lt.INTENSITYMODE_ILLUMINANCE = 3, Lt.INTENSITYMODE_LUMINANCE = 4, Lt.LIGHTTYPEID_POINTLIGHT = 0, Lt.LIGHTTYPEID_DIRECTIONALLIGHT = 1, Lt.LIGHTTYPEID_SPOTLIGHT = 2, Lt.LIGHTTYPEID_HEMISPHERICLIGHT = 3, Lt.LIGHTTYPEID_RECT_AREALIGHT = 4, Lt.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  44681: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt
    });
    var Lt, Rt = ht(41258),
      At = ht(44684);
    ! function(tt) {
      tt[tt.Unknown = 0] = "Unknown", tt[tt.Url = 1] = "Url", tt[tt.Temp = 2] = "Temp", tt[tt.Raw = 3] = "Raw", tt[tt.Dynamic = 4] = "Dynamic", tt[tt.RenderTarget = 5] = "RenderTarget", tt[tt.MultiRenderTarget = 6] = "MultiRenderTarget", tt[tt.Cube = 7] = "Cube", tt[tt.CubeRaw = 8] = "CubeRaw", tt[tt.CubePrefiltered = 9] = "CubePrefiltered", tt[tt.Raw3D = 10] = "Raw3D", tt[tt.Raw2DArray = 11] = "Raw2DArray", tt[tt.DepthStencil = 12] = "DepthStencil", tt[tt.CubeRawRGBD = 13] = "CubeRawRGBD", tt[tt.Depth = 14] = "Depth", tt[tt.External = 15] = "External"
    }(Lt || (Lt = {}));
    class bt extends At.b {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(tt) {
        this._useMipMaps = tt
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(tt) {
        this._uniqueId = tt
      }
      Vr() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new Rt.c, this.onErrorObservable = new Rt.c, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = tt, this._source = pt, this._uniqueId = bt._Counter++, ht || (this._hardwareTexture = tt._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, tt, pt, ht), this.width = tt, this.height = pt, this.depth = ht, this.baseWidth = tt, this.baseHeight = pt, this.baseDepth = ht, this._size = tt * pt * ht
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const tt = this.onRebuildCallback(this),
            pt = pt => {
              pt._swapAndDie(this, !1), this.isReady = tt.isReady
            };
          return void(tt.isAsync ? tt.proxy.then(pt) : pt(tt.proxy))
        }
        let tt;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(tt = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (tt => {
              tt._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (tt = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), tt._swapAndDie(this, !1), this._bufferViewArray)
              for (let tt = 0; tt < this._bufferViewArray.length; tt++) {
                const pt = this._bufferViewArray[tt];
                pt && this._engine.updateRawTexture(this, pt, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, tt)
              }
            this.isReady = !0;
            break;
          case 10:
            tt = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), tt._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (tt = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), tt._swapAndDie(this, !1), this._bufferViewArray)
              for (let tt = 0; tt < this._bufferViewArray.length; tt++) {
                const pt = this._bufferViewArray[tt];
                pt && this._engine.updateRawTexture2DArray(this, pt, this.format, this.invertY, this._compression, this.type, tt)
              }
            this.isReady = !0;
            break;
          case 4:
            tt = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), tt._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(tt = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              tt._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            tt = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), tt._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return tt = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (tt => {
              tt && tt._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(tt._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(tt._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), tt._hardwareTexture = this._hardwareTexture, tt._setUniqueId(bt._Counter++), pt && (tt._isRGBD = this._isRGBD), this._lodTextureHigh && (tt._lodTextureHigh && tt._lodTextureHigh.dispose(), tt._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (tt._lodTextureMid && tt._lodTextureMid.dispose(), tt._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (tt._lodTextureLow && tt._lodTextureLow.dispose(), tt._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (tt._irradianceTexture && tt._irradianceTexture.dispose(), tt._irradianceTexture = this._irradianceTexture);
        const ht = this._engine.getLoadedTexturesCache();
        let Lt = ht.indexOf(this); - 1 !== Lt && ht.splice(Lt, 1), Lt = ht.indexOf(tt), -1 === Lt && ht.push(tt)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    bt._Counter = 0
  },
  44782: (tt, pt, ht) => {
    function Lt(tt) {
      return 13 === tt || 14 === tt || 15 === tt || 16 === tt || 17 === tt || 18 === tt || 19 === tt
    }

    function Rt(tt) {
      return 8 === tt || 9 === tt || 10 === tt || 11 === tt
    }

    function At(tt) {
      return 0 === tt || 5 === tt || 7 === tt || 11 === tt
    }

    function bt(tt) {
      return 13 === tt || 17 === tt || 18 === tt || 19 === tt
    }
    ht.d(pt, {
      b: () => bt,
      d: () => Lt,
      g: () => Rt,
      h: () => At
    })
  },
  44684: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    class Lt {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(tt) {
        this._cachedWrapU = tt
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(tt) {
        this._cachedWrapV = tt
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(tt) {
        this._cachedWrapR = tt
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(tt) {
        this._cachedAnisotropicFilteringLevel = tt
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(tt) {
        this._comparisonFunction = tt
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(tt) {
        this._useMipMaps = tt
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = tt, this._cachedWrapV = pt, this._cachedWrapR = ht, this._cachedAnisotropicFilteringLevel = Lt, this.samplingMode = Rt, this._comparisonFunction = At, this
      }
      compareSampler(tt) {
        return this._cachedWrapU === tt._cachedWrapU && this._cachedWrapV === tt._cachedWrapV && this._cachedWrapR === tt._cachedWrapR && this._cachedAnisotropicFilteringLevel === tt._cachedAnisotropicFilteringLevel && this.samplingMode === tt.samplingMode && this._comparisonFunction === tt._comparisonFunction && this._useMipMaps === tt._useMipMaps
      }
    }
  },
  44953: (tt, pt, ht) => {
    function Lt(tt) {
      tt.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  44753: (tt, pt, ht) => {
    function Lt(tt) {
      return void 0 === tt.getPipelineContext
    }
    ht.d(pt, {
      b: () => Lt
    })
  },
  45161: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(44734);
    class Rt {
      static GetEffect(tt) {
        return void 0 === tt.getPipelineContext ? tt.effect : tt
      }
      constructor(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = tt.createDrawContext(), pt && (this.materialContext = tt.createMaterialContext())
      }
      setEffect(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        ht || this.effect === tt || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = tt, void 0 !== pt && (this.defines = pt), ht && this.drawContext?.reset()
      }
      dispose() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const pt = this.effect;
          tt ? pt.dispose() : Lt.d.SetImmediate((() => {
            pt.Vr().onEndFrameObservable.addOnce((() => {
              pt.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  44704: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => mt,
      e: () => Ot,
      f: () => et,
      g: () => kt
    });
    var Lt = ht(44708),
      Rt = ht(44710),
      At = ht(44701),
      bt = ht(42964),
      Ut = ht(44725),
      Gt = ht(44714);

    function et(tt, pt) {
      return (0, Rt.y)(pt).cachedPipelines[tt]
    }

    function kt(tt) {
      const pt = tt._name,
        ht = tt.context;
      if (pt && ht) {
        const tt = (0, Rt.y)(ht),
          Lt = tt.cachedPipelines[pt];
        Lt?.dispose(), delete tt.cachedPipelines[pt]
      }
    }

    function mt(tt, pt, ht, Rt, At, bt, Gt) {
      let et, kt;
      const mt = (0, Lt.l)() ? bt?.getHostDocument() : null;
      et = "string" === typeof pt ? pt : "string" === typeof pt.vertexSource ? "source:" + pt.vertexSource : "string" === typeof pt.vertexElement ? mt?.getElementById(pt.vertexElement) || pt.vertexElement : pt.vertex || pt, kt = "string" === typeof pt ? pt : "string" === typeof pt.fragmentSource ? "source:" + pt.fragmentSource : "string" === typeof pt.fragmentElement ? mt?.getElementById(pt.fragmentElement) || pt.fragmentElement : pt.fragment || pt;
      const Ot = [void 0, void 0],
        rt = () => {
          if (Ot[0] && Ot[1]) {
            const [Lt, et] = Ot;
            (0, Ut.d)(tt), (0, Ut.l)(Lt, tt, ((Lt, kt) => {
              Gt && (Gt._vertexSourceCodeBeforeMigration = kt), ht && (Lt = ht("vertex", Lt)), tt.isFragment = !0, (0, Ut.l)(et, tt, ((bt, et) => {
                Gt && (Gt._fragmentSourceCodeBeforeMigration = et), ht && (bt = ht("fragment", bt));
                const kt = (0, Ut.c)(Lt, bt, tt);
                tt = null;
                const mt = function(tt, pt, ht, Lt) {
                  if (ht) {
                    return {
                      vertexSourceCode: (1 === Lt ? "//" : "") + "#define SHADER_NAME vertex:" + (ht.vertexElement || ht.vertex || ht.spectorName || ht) + "\n" + tt,
                      fragmentSourceCode: (1 === Lt ? "//" : "") + "#define SHADER_NAME fragment:" + (ht.fragmentElement || ht.fragment || ht.spectorName || ht) + "\n" + pt
                    }
                  }
                  return {
                    vertexSourceCode: tt,
                    fragmentSourceCode: pt
                  }
                }(kt.vertexCode, kt.fragmentCode, pt, At);
                Rt?.(mt.vertexSourceCode, mt.fragmentSourceCode)
              }), bt)
            }), bt)
          }
        };
      Tt(et, "Vertex", "", (tt => {
        Gt && (Gt._rawVertexSourceCode = tt), Ot[0] = tt, rt()
      }), At), Tt(kt, "Fragment", "Pixel", (tt => {
        Gt && (Gt._rawFragmentSourceCode = tt), Ot[1] = tt, rt()
      }), At)
    }

    function Tt(tt, pt, ht, Rt, bt, Ut) {
      if ("undefined" !== typeof HTMLElement && tt instanceof HTMLElement) {
        return void Rt((0, Lt.e)(tt))
      }
      if ("source:" === tt.substring(0, 7)) return void Rt(tt.substring(7));
      if ("base64:" === tt.substring(0, 7)) {
        return void Rt(window.atob(tt.substring(7)))
      }
      const et = At.d.GetShadersStore(bt);
      if (et[tt + pt + "Shader"]) return void Rt(et[tt + pt + "Shader"]);
      if (ht && et[tt + ht + "Shader"]) return void Rt(et[tt + ht + "Shader"]);
      let kt;
      if (kt = "." === tt[0] || "/" === tt[0] || tt.indexOf("http") > -1 ? tt : At.d.GetShadersRepository(bt) + tt, !(Ut = Ut || Gt.h)) throw new Error("loadFileInjection is not defined");
      Ut(kt + "." + pt.toLowerCase() + ".fx", Rt)
    }
    const Ot = (tt, pt, ht, Lt) => {
      try {
        const At = tt.context ? (0, Rt.y)(tt.context) : null;
        At && (At.disableParallelShaderCompile = tt.disableParallelCompilation);
        const bt = tt.existingPipelineContext || pt(tt.shaderProcessingContext);
        return bt._name = tt.name, tt.name && At && (At.cachedPipelines[tt.name] = bt), ht(bt, tt.vertex, tt.fragment, !!tt.createAsRaw, "", "", tt.rebuildRebind, tt.defines, tt.transformFeedbackVaryings, "", (() => {
          Lt(bt, (() => {
            tt.onRenderingStateCompiled?.(bt)
          }))
        })), bt
      } catch (At) {
        throw bt.c.Error("Error compiling effect"), At
      }
    }
  },
  44692: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt
    });
    var Lt = ht(41258),
      Rt = ht(42964),
      At = ht(44701),
      bt = ht(44704),
      Ut = ht(44734);
    class Gt {
      static get ShadersRepository() {
        return At.d.ShadersRepository
      }
      static set ShadersRepository(tt) {
        At.d.ShadersRepository = tt
      }
      get mF() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new Lt.c), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(tt, pt, ht) {
        let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          At = arguments.length > 4 ? arguments[4] : void 0,
          Ut = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          et = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          kt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          mt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Tt = arguments.length > 9 ? arguments[9] : void 0,
          Ot = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          rt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          ft = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new Lt.c, this.onErrorObservable = new Lt.c, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = tt, this._key = Ot;
        const Kt = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let it;
        if (pt.attributes) {
          const tt = pt;
          if (this._engine = ht, this._attributesNames = tt.attributes, this._uniformsNames = tt.uniformsNames.concat(tt.samplers), this._samplerList = tt.samplers.slice(), this.defines = tt.defines, this.onError = tt.onError, this.onCompiled = tt.onCompiled, this._fallbacks = tt.fallbacks, this._indexParameters = tt.indexParameters, this._transformFeedbackVaryings = tt.transformFeedbackVaryings || null, this._multiTarget = !!tt.multiTarget, this._shaderLanguage = tt.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!tt.disableParallelShaderCompilation, tt.uniformBuffersNames) {
            this._uniformBuffersNamesList = tt.uniformBuffersNames.slice();
            for (let pt = 0; pt < tt.uniformBuffersNames.length; pt++) this._uniformBuffersNames[tt.uniformBuffersNames[pt]] = pt
          }
          this._processFinalCode = tt.processFinalCode ?? null, this._processCodeAfterIncludes = tt.processCodeAfterIncludes ?? void 0, ft = tt.extraInitializationsAsync, it = tt.existingPipelineContext
        } else this._engine = At, this.defines = null == Ut ? "" : Ut, this._uniformsNames = ht.concat(Rt), this._samplerList = Rt ? Rt.slice() : [], this._attributesNames = pt, this._uniformBuffersNamesList = [], this._shaderLanguage = rt, this.onError = mt, this.onCompiled = kt, this._indexParameters = Tt, this._fallbacks = et;
        "WEBGL2" === this._engine.shaderPlatformName && (it = (0, bt.f)(Kt, this._engine._gl) ?? it), this._attributeLocationByName = {}, this.uniqueId = Gt._UniqueIdSeed++, it ? (this._pipelineContext = it, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, ft).catch((tt => {
          const pt = tt?.message ?? String(tt),
            ht = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${pt}`);
          tt && "string" === typeof tt.stack && (ht.stack = `${ht.message}\nCaused by: ${tt.stack}`), this._processCompilationErrors(ht)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.mF || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        Lt && await Lt(), this._processingContext = ht || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const Rt = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: tt ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: At.d.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: At.d.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          RUt: this._engine.RUt,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, bt.c)(Rt, this.name, this._processFinalCode, ((tt, ht) => {
          this._vertexSourceCode = tt, this._fragmentSourceCode = ht, this._prepareEffect(pt)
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
        return !!this._engine.mF || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      Vr() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(tt) {
        return this._attributes[tt]
      }
      getAttributeLocationByName(tt) {
        return this._attributeLocationByName[tt]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(tt) {
        return this._uniformsNames.indexOf(tt)
      }
      getUniform(tt) {
        return this._uniforms[tt]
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
        return await new Promise((tt => {
          this.executeWhenCompiled(tt)
        }))
      }
      executeWhenCompiled(tt) {
        this.isReady() ? tt(this) : (this.onCompileObservable.add((pt => {
          tt(pt)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(tt) {
        (0, Ut.e)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (pt => {
          this._processCompilationErrors(pt, tt)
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
            RUt: this._engine.RUt,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(tt, pt, ht, Lt) {
        this._isReady = !1, this._vertexSourceCodeOverride = tt, this._fragmentSourceCodeOverride = pt, this.onError = (tt, pt) => {
          Lt && Lt(pt)
        }, this.onCompiled = () => {
          const tt = this.Vr().scenes;
          if (tt)
            for (let pt = 0; pt < tt.length; pt++) tt[pt].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(ht)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(tt) {
        if (this._pipelineContext = tt, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let pt = 0; pt < this._attributesNames.length; pt++) {
            const tt = this._attributesNames[pt];
            this._attributeLocationByName[tt] = this._attributes[pt]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), Gt.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = this._pipelineContext;
        this._isReady = !1;
        try {
          const ht = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            Lt = ht ? null : this.defines,
            Rt = ht ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            At = ht ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            Ut = this._engine;
          this._pipelineContext = (0, bt.e)({
            existingPipelineContext: tt ? pt : null,
            vertex: Rt,
            fragment: At,
            context: "WEBGL2" === Ut.shaderPlatformName || "WEBGL1" === Ut.shaderPlatformName ? Ut._gl : void 0,
            rebuildRebind: (tt, pt, ht, Lt) => this._rebuildProgram(tt, pt, ht, Lt),
            defines: Lt,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: ht,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: ht => {
              pt && !tt && this._engine._deletePipelineContext(pt), ht && this._onRenderingStateCompiled(ht)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(pt)
        } catch (ht) {
          this._processCompilationErrors(ht, pt)
        }
      }
      _getShaderCodeAndErrorLine(tt, pt, ht) {
        const Lt = ht ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let Rt = null;
        if (pt && tt) {
          const At = pt.match(Lt);
          if (At && 2 === At.length) {
            const pt = parseInt(At[1]),
              Lt = tt.split("\n", -1);
            Lt.length >= pt && (Rt = `Offending line [${pt}] in ${ht?"fragment":"vertex"} code: ${Lt[pt-1]}`)
          }
        }
        return [tt, Rt]
      }
      _processCompilationErrors(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof tt?.stack ? tt.stack : tt?.message ?? String(tt);
        const ht = this._attributesNames,
          Lt = this._fallbacks;
        if (Rt.c.Error("Unable to compile effect:"), Rt.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), Rt.c.Error(`Attributes: ${ht.join(" ")}`), Rt.c.Error("Defines:\n" + this.defines), Gt.LogShaderCodeOnCompilationError) {
          let tt, pt = null,
            ht = null;
          this._pipelineContext?._getVertexShaderCode() && ([tt, pt] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), tt && (Rt.c.Error("Vertex code:"), Rt.c.Error(tt))), this._pipelineContext?._getFragmentShaderCode() && ([tt, ht] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), tt && (Rt.c.Error("Fragment code:"), Rt.c.Error(tt))), pt && Rt.c.Error(pt), ht && Rt.c.Error(ht)
        }
        Rt.c.Error("Error: " + this._compilationError);
        const At = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        pt && (this._pipelineContext = pt, this._isReady = !0, At()), Lt ? (this._pipelineContext = null, Lt.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, Rt.c.Error("Trying next fallback."), this.defines = Lt.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, At(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, pt || At())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(tt, pt) {
        this._engine._bindTexture(this._samplers[tt], pt, tt)
      }
      setTexture(tt, pt) {
        this._engine.setTexture(this._samplers[tt], this._uniforms[tt], pt, tt)
      }
      setTextureArray(tt, pt) {
        const ht = tt + "Ex";
        if (-1 === this._samplerList.indexOf(ht + "0")) {
          const Lt = this._samplerList.indexOf(tt);
          for (let tt = 1; tt < pt.length; tt++) {
            const pt = ht + (tt - 1).toString();
            this._samplerList.splice(Lt + tt, 0, pt)
          }
          let Rt = 0;
          for (const tt of this._samplerList) this._samplers[tt] = Rt, Rt += 1
        }
        this._engine.setTextureArray(this._samplers[tt], this._uniforms[tt], pt, tt)
      }
      bindUniformBuffer(tt, pt) {
        const ht = this._uniformBuffersNames[pt];
        void 0 === ht || Gt._BaseCache[ht] === tt && this._engine._features.useUBOBindingCache || (Gt._BaseCache[ht] = tt, this._engine.bindUniformBufferBase(tt, ht, pt))
      }
      bindUniformBlock(tt, pt) {
        this._engine.bindUniformBlock(this._pipelineContext, tt, pt)
      }
      setInt(tt, pt) {
        return this._pipelineContext.setInt(tt, pt), this
      }
      setInt2(tt, pt, ht) {
        return this._pipelineContext.setInt2(tt, pt, ht), this
      }
      setInt3(tt, pt, ht, Lt) {
        return this._pipelineContext.setInt3(tt, pt, ht, Lt), this
      }
      setInt4(tt, pt, ht, Lt, Rt) {
        return this._pipelineContext.setInt4(tt, pt, ht, Lt, Rt), this
      }
      setIntArray(tt, pt) {
        return this._pipelineContext.setIntArray(tt, pt), this
      }
      setIntArray2(tt, pt) {
        return this._pipelineContext.setIntArray2(tt, pt), this
      }
      setIntArray3(tt, pt) {
        return this._pipelineContext.setIntArray3(tt, pt), this
      }
      setIntArray4(tt, pt) {
        return this._pipelineContext.setIntArray4(tt, pt), this
      }
      setUInt(tt, pt) {
        return this._pipelineContext.setUInt(tt, pt), this
      }
      setUInt2(tt, pt, ht) {
        return this._pipelineContext.setUInt2(tt, pt, ht), this
      }
      setUInt3(tt, pt, ht, Lt) {
        return this._pipelineContext.setUInt3(tt, pt, ht, Lt), this
      }
      setUInt4(tt, pt, ht, Lt, Rt) {
        return this._pipelineContext.setUInt4(tt, pt, ht, Lt, Rt), this
      }
      setUIntArray(tt, pt) {
        return this._pipelineContext.setUIntArray(tt, pt), this
      }
      setUIntArray2(tt, pt) {
        return this._pipelineContext.setUIntArray2(tt, pt), this
      }
      setUIntArray3(tt, pt) {
        return this._pipelineContext.setUIntArray3(tt, pt), this
      }
      setUIntArray4(tt, pt) {
        return this._pipelineContext.setUIntArray4(tt, pt), this
      }
      setFloatArray(tt, pt) {
        return this._pipelineContext.setArray(tt, pt), this
      }
      setFloatArray2(tt, pt) {
        return this._pipelineContext.setArray2(tt, pt), this
      }
      setFloatArray3(tt, pt) {
        return this._pipelineContext.setArray3(tt, pt), this
      }
      setFloatArray4(tt, pt) {
        return this._pipelineContext.setArray4(tt, pt), this
      }
      setArray(tt, pt) {
        return this._pipelineContext.setArray(tt, pt), this
      }
      setArray2(tt, pt) {
        return this._pipelineContext.setArray2(tt, pt), this
      }
      setArray3(tt, pt) {
        return this._pipelineContext.setArray3(tt, pt), this
      }
      setArray4(tt, pt) {
        return this._pipelineContext.setArray4(tt, pt), this
      }
      setMatrices(tt, pt) {
        return this._pipelineContext.setMatrices(tt, pt), this
      }
      setMatrix(tt, pt) {
        return this._pipelineContext.setMatrix(tt, pt), this
      }
      setMatrix3x3(tt, pt) {
        return this._pipelineContext.setMatrix3x3(tt, pt), this
      }
      setMatrix2x2(tt, pt) {
        return this._pipelineContext.setMatrix2x2(tt, pt), this
      }
      setFloat(tt, pt) {
        return this._pipelineContext.setFloat(tt, pt), this
      }
      setBool(tt, pt) {
        return this._pipelineContext.setInt(tt, pt ? 1 : 0), this
      }
      setVector2(tt, pt) {
        return this._pipelineContext.setVector2(tt, pt), this
      }
      setFloat2(tt, pt, ht) {
        return this._pipelineContext.setFloat2(tt, pt, ht), this
      }
      setVector3(tt, pt) {
        return this._pipelineContext.setVector3(tt, pt), this
      }
      setFloat3(tt, pt, ht, Lt) {
        return this._pipelineContext.setFloat3(tt, pt, ht, Lt), this
      }
      setVector4(tt, pt) {
        return this._pipelineContext.setVector4(tt, pt), this
      }
      setQuaternion(tt, pt) {
        return this._pipelineContext.setQuaternion(tt, pt), this
      }
      setFloat4(tt, pt, ht, Lt, Rt) {
        return this._pipelineContext.setFloat4(tt, pt, ht, Lt, Rt), this
      }
      setColor3(tt, pt) {
        return this._pipelineContext.setColor3(tt, pt), this
      }
      setColor4(tt, pt, ht) {
        return this._pipelineContext.setColor4(tt, pt, ht), this
      }
      setDirectColor4(tt, pt) {
        return this._pipelineContext.setDirectColor4(tt, pt), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (Gt.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, bt.g)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        pt && (At.d.GetShadersStore(Lt)[`${tt}PixelShader`] = pt), ht && (At.d.GetShadersStore(Lt)[`${tt}VertexShader`] = ht)
      }
      static ResetCache() {
        Gt._BaseCache = {}
      }
    }
    Gt.LogShaderCodeOnCompilationError = !0, Gt.PersistentMode = !1, Gt.AutomaticallyClearCodeCache = !1, Gt._UniqueIdSeed = 0, Gt._BaseCache = {}, Gt.ShadersStore = At.d.ShadersStore, Gt.IncludesShadersStore = At.d.IncludesShadersStore
  },
  44990: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt,
      f: () => Bt,
      i: () => Yt
    });
    var Lt = ht(44692),
      Rt = ht(41225),
      At = ht(41274),
      bt = ht(44968);
    const Ut = new Rt.c,
      Gt = new Rt.c,
      et = new Rt.c,
      kt = {
        bJ: () => {},
        eyeAtCamera: !0
      };

    function mt(tt, pt, ht) {
      const Lt = ht.bUt(),
        Rt = pt.bUt();
      for (let At = 0; At < 16; At++) Lt[At] = Rt[At];
      return Lt[12] -= tt.x, Lt[13] -= tt.y, Lt[14] -= tt.z, ht.markAsUpdated(), ht
    }

    function Tt(tt, pt, ht) {
      return (0, At.i)(pt, Gt), mt(tt, Gt, et), (0, At.i)(et, ht), ht
    }

    function Ot(tt, pt, ht) {
      if (!kt.eyeAtCamera) return Tt(tt, pt, ht);
      const Lt = ht.bUt(),
        Rt = pt.bUt();
      for (let At = 0; At < 16; At++) Lt[At] = Rt[At];
      return Lt[12] = 0, Lt[13] = 0, Lt[14] = 0, ht.markAsUpdated(), ht
    }

    function rt(tt, pt, ht, Lt) {
      return (0, At.t)(Ot(tt, pt, Lt), ht, Lt), Lt
    }

    function ft(tt, pt, ht, Lt) {
      return (0, At.i)(ht, Gt), (0, At.t)(pt, Gt, et), mt(tt, et, Gt), Ot(tt, ht, et), (0, At.t)(Gt, et, Lt), Lt
    }

    function Kt(tt, pt, ht, Lt, Rt, bt) {
      return (0, At.i)(ht, Gt), (0, At.t)(pt, Gt, et), mt(tt, et, Gt), rt(tt, Lt, Rt, et), (0, At.t)(Gt, et, bt), bt
    }

    function it(tt, pt) {
      const ht = kt.bJ();
      if (!ht || Ut === pt) return pt;
      Ut.updateFlag = pt.updateFlag;
      const Lt = ht.floatingOriginOffset;
      switch (tt) {
        case "world":
          return mt(Lt, pt, Ut);
        case "view":
          return Ot(Lt, pt, Ut);
        case "worldView":
          return ft(Lt, pt, ht.getViewMatrix(), Ut);
        case "viewProjection":
          return rt(Lt, ht.getViewMatrix(), ht.getProjectionMatrix(), Ut);
        case "worldViewProjection":
          return Kt(Lt, pt, ht.getTransformMatrix(), ht.getViewMatrix(), ht.getProjectionMatrix(), Ut);
        default:
          if (tt.startsWith("u_")) {
            const Rt = tt.toLowerCase();
            if (Rt.startsWith("u_worldviewprojection")) return Kt(Lt, pt, ht.getTransformMatrix(), ht.getViewMatrix(), ht.getProjectionMatrix(), Ut);
            if (Rt.startsWith("u_viewprojection")) return rt(Lt, ht.getViewMatrix(), ht.getProjectionMatrix(), Ut);
            if (Rt.startsWith("u_worldview")) return ft(Lt, pt, ht.getViewMatrix(), Ut);
            if (Rt.startsWith("u_world")) return mt(Lt, pt, Ut);
            if (Rt.startsWith("u_view")) return Ot(Lt, pt, Ut)
          }
          return pt
      }
    }
    const qt = bt.e,
      ot = Lt.b,
      It = qt.prototype._updateMatrixForUniform,
      Qt = Lt.b.prototype.setMatrix;

    function Yt() {
      Lt.b.prototype.setMatrix = Qt, ot._setMatrixOverride = void 0, qt.prototype._updateMatrixForUniform = It, qt.prototype._updateMatrixForUniformOverride = void 0
    }

    function Bt() {
      ot.prototype._setMatrixOverride = Qt, ot.prototype.setMatrix = function(tt, pt) {
        return this._setMatrixOverride(tt, it(tt, pt)), this
      }, qt.prototype._updateMatrixForUniformOverride = It, qt.prototype._updateMatrixForUniform = function(tt, pt) {
        this._updateMatrixForUniformOverride(tt, it(tt, pt))
      }
    }
  },
  44960: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      d: () => Rt
    });
    var Lt = ht(44953);

    function Rt(tt, pt) {
      pt.WHITEBALANCE && tt.push("whiteBalanceMatrix"), pt.EXPOSURE && tt.push("exposureLinear"), pt.CONTRAST && tt.push("contrast"), pt.COLORGRADING && tt.push("colorTransformSettings"), (pt.VIGNETTE || pt.DITHER) && tt.push("vInverseScreenSize"), pt.VIGNETTE && (tt.push("vignetteSettings1"), tt.push("vignetteSettings2")), pt.COLORCURVES && (0, Lt.d)(tt), pt.DITHER && tt.push("ditherIntensity")
    }

    function At(tt, pt) {
      pt.COLORGRADING && tt.push("txColorTransform")
    }
  },
  44946: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => lt,
      g: () => dt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(41258),
      bt = ht(41329),
      Ut = ht(41267),
      Gt = ht(41225);
    const et = [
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
      kt = 1e6 / et[et.length - 1][0],
      mt = 150;

    function Tt(tt, pt) {
      const ht = Number.isNaN(tt) ? kt : Math.max(tt, kt),
        Lt = (0, Ut.Clamp)(1e6 / ht, et[0][0], et[et.length - 1][0]);
      let Rt = 0,
        At = et.length - 1;
      for (; At - Rt > 1;) {
        const tt = Rt + At >> 1;
        et[tt][0] <= Lt ? Rt = tt : At = tt
      }
      const bt = Rt,
        [Tt, Ot, rt, ft] = et[bt],
        [Kt, it, qt, ot] = et[bt + 1],
        It = (Lt - Tt) / (Kt - Tt),
        Qt = Gt.p.Lerp(new Gt.p(Ot, rt), new Gt.p(it, qt), It),
        Yt = Gt.p.Normalize(new Gt.p(1, ft)),
        Bt = Gt.p.Normalize(new Gt.p(1, ot)),
        Dt = Gt.p.Normalize(Gt.p.Lerp(Yt, Bt, It)),
        Mt = (0, Ut.Clamp)(pt, -150, mt);
      Qt.Ikt(Dt.scale(Mt / 3e3));
      const Ct = 2 * Qt.x - 8 * Qt.y + 4,
        jt = 3 * Qt.x / Ct,
        lt = 2 * Qt.y / Ct;
      return new Gt.s(jt / lt, 1, (1 - jt - lt) / lt)
    }
    const Ot = Gt.c.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      rt = Gt.c.Invert(Ot);

    function ft(tt, pt) {
      const ht = pt > 0 ? tt / pt : 10;
      return (0, Ut.Clamp)(ht, .1, 10)
    }

    function Kt(tt, pt) {
      const ht = Gt.s.TransformNormal(tt, Ot),
        Lt = Gt.s.TransformNormal(pt, Ot),
        Rt = Gt.c.FromArray([ft(Lt.x, ht.x), 0, 0, 0, 0, ft(Lt.y, ht.y), 0, 0, 0, 0, ft(Lt.z, ht.z), 0, 0, 0, 0, 1]);
      return Ot.multiply(Rt).multiply(rt)
    }
    const it = new Gt.s(.95047, 1, 1.08883),
      qt = Gt.c.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Kt(it, Tt(6500, 0))),
      ot = Gt.c.Invert(qt),
      It = Gt.s.TransformNormal(new Gt.s(1, 1, 1), qt);
    var Qt = ht(44854),
      Yt = ht(44953);
    let Bt = (() => {
      var tt;
      let pt, ht, At, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt = [],
        it = [],
        qt = [],
        ot = [],
        It = [],
        Bt = [],
        Dt = [],
        Mt = [],
        Ct = [],
        jt = [],
        lt = [],
        Xt = [],
        st = [],
        dt = [],
        Wt = [],
        ut = [],
        Pt = [],
        gt = [],
        Ft = [],
        nt = [],
        vt = [],
        Zt = [],
        yt = [],
        Nt = [];
      return tt = class {
        constructor() {
          this._dirty = !0, this._tempColor = new bt.e(0, 0, 0, 0), this._globalCurve = new bt.e(0, 0, 0, 0), this._highlightsCurve = new bt.e(0, 0, 0, 0), this._midtonesCurve = new bt.e(0, 0, 0, 0), this._shadowsCurve = new bt.e(0, 0, 0, 0), this._positiveCurve = new bt.e(0, 0, 0, 0), this._negativeCurve = new bt.e(0, 0, 0, 0), this._globalHue = (0, Lt.l)(this, Kt, 30), this._globalDensity = ((0, Lt.l)(this, it), (0, Lt.l)(this, qt, 0)), this._globalSaturation = ((0, Lt.l)(this, ot), (0, Lt.l)(this, It, 0)), this._globalExposure = ((0, Lt.l)(this, Bt), (0, Lt.l)(this, Dt, 0)), this._highlightsHue = ((0, Lt.l)(this, Mt), (0, Lt.l)(this, Ct, 30)), this._highlightsDensity = ((0, Lt.l)(this, jt), (0, Lt.l)(this, lt, 0)), this._highlightsSaturation = ((0, Lt.l)(this, Xt), (0, Lt.l)(this, st, 0)), this._highlightsExposure = ((0, Lt.l)(this, dt), (0, Lt.l)(this, Wt, 0)), this._midtonesHue = ((0, Lt.l)(this, ut), (0, Lt.l)(this, Pt, 30)), this._midtonesDensity = ((0, Lt.l)(this, gt), (0, Lt.l)(this, Ft, 0)), this._midtonesSaturation = ((0, Lt.l)(this, nt), (0, Lt.l)(this, vt, 0)), this._midtonesExposure = ((0, Lt.l)(this, Zt), (0, Lt.l)(this, yt, 0)), this._shadowsHue = ((0, Lt.l)(this, Nt), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(tt) {
          this._globalHue = tt, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(tt) {
          this._globalDensity = tt, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(tt) {
          this._globalSaturation = tt, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(tt) {
          this._globalExposure = tt, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(tt) {
          this._highlightsHue = tt, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(tt) {
          this._highlightsDensity = tt, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(tt) {
          this._highlightsSaturation = tt, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(tt) {
          this._highlightsExposure = tt, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(tt) {
          this._midtonesHue = tt, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(tt) {
          this._midtonesDensity = tt, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(tt) {
          this._midtonesSaturation = tt, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(tt) {
          this._midtonesExposure = tt, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(tt) {
          this._shadowsHue = tt, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(tt) {
          this._shadowsDensity = tt, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(tt) {
          this._shadowsSaturation = tt, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(tt) {
          this._shadowsExposure = tt, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(pt, ht, Lt, Rt, At) {
          null != pt && (pt = tt._Clamp(pt, 0, 360), ht = tt._Clamp(ht, -100, 100), Lt = tt._Clamp(Lt, -100, 100), Rt = tt._Clamp(Rt, -100, 100), ht = tt._ApplyColorGradingSliderNonlinear(ht), ht *= .5, Rt = tt._ApplyColorGradingSliderNonlinear(Rt), ht < 0 && (ht *= -1, pt = (pt + 180) % 360), tt._FromHSBToRef(pt, ht, 50 + .25 * Rt, At), At.scaleToRef(2, At), At.a = 1 + .01 * Lt)
        }
        static _ApplyColorGradingSliderNonlinear(tt) {
          tt /= 100;
          let pt = Math.abs(tt);
          return pt = Math.pow(pt, 2), tt < 0 && (pt *= -1), pt *= 100, pt
        }
        static _FromHSBToRef(pt, ht, Lt, Rt) {
          let At = tt._Clamp(pt, 0, 360);
          const bt = tt._Clamp(ht / 100, 0, 1),
            Ut = tt._Clamp(Lt / 100, 0, 1);
          if (0 === bt) Rt.r = Ut, Rt.g = Ut, Rt.b = Ut;
          else {
            At /= 60;
            const tt = Math.floor(At),
              pt = At - tt,
              ht = Ut * (1 - bt),
              Lt = Ut * (1 - bt * pt),
              Gt = Ut * (1 - bt * (1 - pt));
            switch (tt) {
              case 0:
                Rt.r = Ut, Rt.g = Gt, Rt.b = ht;
                break;
              case 1:
                Rt.r = Lt, Rt.g = Ut, Rt.b = ht;
                break;
              case 2:
                Rt.r = ht, Rt.g = Ut, Rt.b = Gt;
                break;
              case 3:
                Rt.r = ht, Rt.g = Lt, Rt.b = Ut;
                break;
              case 4:
                Rt.r = Gt, Rt.g = ht, Rt.b = Ut;
                break;
              default:
                Rt.r = Ut, Rt.g = ht, Rt.b = Lt
            }
          }
          Rt.a = 1
        }
        static _Clamp(tt, pt, ht) {
          return Math.min(Math.max(tt, pt), ht)
        }
        clone() {
          return Qt.d.Clone((() => new tt), this)
        }
        serialize() {
          return Qt.d.Serialize(this)
        }
        _bind(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), tt && (tt.setFloat4(pt, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), tt.setFloat4(ht, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), tt.setFloat4(Lt, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], Ut = [(0, Rt.I)()], Gt = [(0, Rt.I)()], et = [(0, Rt.I)()], kt = [(0, Rt.I)()], mt = [(0, Rt.I)()], Tt = [(0, Rt.I)()], Ot = [(0, Rt.I)()], rt = [(0, Rt.I)()], ft = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: tt => "_globalHue" in tt,
            get: tt => tt._globalHue,
            set: (tt, pt) => {
              tt._globalHue = pt
            }
          },
          metadata: bt
        }, Kt, it), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "_globalDensity" in tt,
            get: tt => tt._globalDensity,
            set: (tt, pt) => {
              tt._globalDensity = pt
            }
          },
          metadata: bt
        }, qt, ot), (0, Lt.h)(null, null, At, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: tt => "_globalSaturation" in tt,
            get: tt => tt._globalSaturation,
            set: (tt, pt) => {
              tt._globalSaturation = pt
            }
          },
          metadata: bt
        }, It, Bt), (0, Lt.h)(null, null, Ut, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: tt => "_globalExposure" in tt,
            get: tt => tt._globalExposure,
            set: (tt, pt) => {
              tt._globalExposure = pt
            }
          },
          metadata: bt
        }, Dt, Mt), (0, Lt.h)(null, null, Gt, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: tt => "_highlightsHue" in tt,
            get: tt => tt._highlightsHue,
            set: (tt, pt) => {
              tt._highlightsHue = pt
            }
          },
          metadata: bt
        }, Ct, jt), (0, Lt.h)(null, null, et, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "_highlightsDensity" in tt,
            get: tt => tt._highlightsDensity,
            set: (tt, pt) => {
              tt._highlightsDensity = pt
            }
          },
          metadata: bt
        }, lt, Xt), (0, Lt.h)(null, null, kt, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: tt => "_highlightsSaturation" in tt,
            get: tt => tt._highlightsSaturation,
            set: (tt, pt) => {
              tt._highlightsSaturation = pt
            }
          },
          metadata: bt
        }, st, dt), (0, Lt.h)(null, null, mt, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: tt => "_highlightsExposure" in tt,
            get: tt => tt._highlightsExposure,
            set: (tt, pt) => {
              tt._highlightsExposure = pt
            }
          },
          metadata: bt
        }, Wt, ut), (0, Lt.h)(null, null, Tt, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: tt => "_midtonesHue" in tt,
            get: tt => tt._midtonesHue,
            set: (tt, pt) => {
              tt._midtonesHue = pt
            }
          },
          metadata: bt
        }, Pt, gt), (0, Lt.h)(null, null, Ot, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "_midtonesDensity" in tt,
            get: tt => tt._midtonesDensity,
            set: (tt, pt) => {
              tt._midtonesDensity = pt
            }
          },
          metadata: bt
        }, Ft, nt), (0, Lt.h)(null, null, rt, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: tt => "_midtonesSaturation" in tt,
            get: tt => tt._midtonesSaturation,
            set: (tt, pt) => {
              tt._midtonesSaturation = pt
            }
          },
          metadata: bt
        }, vt, Zt), (0, Lt.h)(null, null, ft, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: tt => "_midtonesExposure" in tt,
            get: tt => tt._midtonesExposure,
            set: (tt, pt) => {
              tt._midtonesExposure = pt
            }
          },
          metadata: bt
        }, yt, Nt), bt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bt
        })
      })(), tt.PrepareUniforms = Yt.d, tt
    })();

    function Dt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      tt._bind(pt, ht, Lt, Rt)
    }
    var Mt = ht(44771),
      Ct = ht(44960),
      jt = ht(41278);
    let lt = (() => {
        var tt;
        let pt, ht, et, Ot, rt, ft, it, Yt, jt, lt, Xt, st, dt, Wt, ut, Pt, gt, Ft, nt, vt, Zt, yt, Nt, wt, xt, Ht, Vt, ct, zt = [],
          Et = [],
          St = [],
          Jt = [],
          tp = [],
          pp = [],
          hp = [],
          Lp = [],
          Rp = [],
          Ap = [],
          bp = [],
          Up = [],
          Gp = [],
          ep = [],
          kp = [],
          mp = [],
          Tp = [],
          Op = [],
          rp = [],
          fp = [],
          Kp = [],
          ip = [],
          qp = [],
          op = [],
          Ip = [],
          Qp = [],
          Yp = [],
          Bp = [],
          Dp = [],
          Mp = [],
          Cp = [],
          jp = [],
          lp = [],
          Xp = [],
          sp = [],
          dp = [],
          Wp = [],
          Pp = [],
          gp = [],
          Fp = [],
          np = [],
          vp = [],
          Zp = [],
          yp = [],
          Np = [],
          wp = [],
          xp = [],
          Hp = [],
          Vp = [],
          cp = [],
          zp = [],
          ap = [],
          Ep = [],
          Sp = [],
          Jp = [],
          th = [];
        return tt = class {
          constructor() {
            this.colorCurves = (0, Lt.l)(this, zt, new Bt), this._colorCurvesEnabled = ((0, Lt.l)(this, Et), (0, Lt.l)(this, St, !1)), this._colorGradingTexture = ((0, Lt.l)(this, Jt), (0, Lt.l)(this, tp, void 0)), this._colorGradingEnabled = ((0, Lt.l)(this, pp), (0, Lt.l)(this, hp, !1)), this._colorGradingWithGreenDepth = ((0, Lt.l)(this, Lp), (0, Lt.l)(this, Rp, !0)), this._colorGradingBGR = ((0, Lt.l)(this, Ap), (0, Lt.l)(this, bp, !0)), this._exposure = ((0, Lt.l)(this, Up), (0, Lt.l)(this, Gp, 1)), this._toneMappingEnabled = ((0, Lt.l)(this, ep), (0, Lt.l)(this, kp, !1)), this._toneMappingType = ((0, Lt.l)(this, mp), (0, Lt.l)(this, Tp, tt.TONEMAPPING_STANDARD)), this._contrast = ((0, Lt.l)(this, Op), (0, Lt.l)(this, rp, 1)), this._whiteBalanceEnabled = ((0, Lt.l)(this, fp), (0, Lt.l)(this, Kp, !1)), this._temperature = ((0, Lt.l)(this, ip), (0, Lt.l)(this, qp, 6500)), this._tint = ((0, Lt.l)(this, op), (0, Lt.l)(this, Ip, 0)), this._whiteBalanceMatrix = ((0, Lt.l)(this, Qp), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, Lt.l)(this, Yp, 0), this.vignetteCenterX = ((0, Lt.l)(this, Bp), (0, Lt.l)(this, Dp, 0)), this.vignetteCenterY = ((0, Lt.l)(this, Mp), (0, Lt.l)(this, Cp, 0)), this.vignetteWeight = ((0, Lt.l)(this, jp), (0, Lt.l)(this, lp, 1.5)), this.vignetteColor = ((0, Lt.l)(this, Xp), (0, Lt.l)(this, sp, new bt.e(0, 0, 0, 0))), this.vignetteCameraFov = ((0, Lt.l)(this, dp), (0, Lt.l)(this, Wp, .5)), this._vignetteBlendMode = ((0, Lt.l)(this, Pp), (0, Lt.l)(this, gp, tt.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, Lt.l)(this, Fp), (0, Lt.l)(this, np, !1)), this._ditheringEnabled = ((0, Lt.l)(this, vp), (0, Lt.l)(this, Zp, !1)), this._ditheringIntensity = ((0, Lt.l)(this, yp), (0, Lt.l)(this, Np, 1 / 255)), this._skipFinalColorClamp = ((0, Lt.l)(this, wp), (0, Lt.l)(this, xp, !1)), this._applyByPostProcess = ((0, Lt.l)(this, Hp), (0, Lt.l)(this, Vp, !1)), this._isEnabled = ((0, Lt.l)(this, cp), (0, Lt.l)(this, zp, !0)), this.outputTextureWidth = ((0, Lt.l)(this, ap), (0, Lt.l)(this, Ep, 0)), this.outputTextureHeight = ((0, Lt.l)(this, Sp), (0, Lt.l)(this, Jp, 0)), this.onUpdateParameters = ((0, Lt.l)(this, th), new At.c)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(tt) {
            this._colorCurvesEnabled !== tt && (this._colorCurvesEnabled = tt, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(tt) {
            this._colorGradingTexture !== tt && (this._colorGradingTexture = tt, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(tt) {
            this._colorGradingEnabled !== tt && (this._colorGradingEnabled = tt, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(tt) {
            this._colorGradingWithGreenDepth !== tt && (this._colorGradingWithGreenDepth = tt, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(tt) {
            this._colorGradingBGR !== tt && (this._colorGradingBGR = tt, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(tt) {
            this._exposure !== tt && (this._exposure = tt, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(tt) {
            this._toneMappingEnabled !== tt && (this._toneMappingEnabled = tt, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(tt) {
            this._toneMappingType !== tt && (this._toneMappingType = tt, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(tt) {
            this._contrast !== tt && (this._contrast = tt, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(tt) {
            this._whiteBalanceEnabled !== tt && (this._whiteBalanceEnabled = tt, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(tt) {
            tt = Number.isNaN(tt) ? kt : Math.max(tt, kt), this._temperature !== tt && (this._temperature = tt, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(tt) {
            tt = (0, Ut.Clamp)(tt, -150, mt), this._tint !== tt && (this._tint = tt, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(tt, pt) {
              const ht = Kt(Tt(tt, pt), It),
                Lt = qt.multiply(ht).multiply(ot);
              return Gt.c.GetAsMatrix3x3(Lt)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(tt) {
            this.vignetteCenterY = tt
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(tt) {
            this.vignetteCenterX = tt
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(tt) {
            this._vignetteBlendMode !== tt && (this._vignetteBlendMode = tt, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(tt) {
            this._vignetteEnabled !== tt && (this._vignetteEnabled = tt, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(tt) {
            this._ditheringEnabled !== tt && (this._ditheringEnabled = tt, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(tt) {
            this._ditheringIntensity !== tt && (this._ditheringIntensity = tt, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(tt) {
            this._skipFinalColorClamp !== tt && (this._skipFinalColorClamp = tt, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(tt) {
            this._applyByPostProcess !== tt && (this._applyByPostProcess = tt, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(tt) {
            this._isEnabled !== tt && (this._isEnabled = tt, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(pt) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return pt.WHITEBALANCE = !1, pt.VIGNETTE = !1, pt.TONEMAPPING = 0, pt.CONTRAST = !1, pt.EXPOSURE = !1, pt.COLORCURVES = !1, pt.COLORGRADING = !1, pt.COLORGRADING3D = !1, pt.DITHER = !1, pt.IMAGEPROCESSING = !1, pt.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(pt.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (pt.WHITEBALANCE = this._whiteBalanceEnabled, pt.VIGNETTE = this.vignetteEnabled, pt.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === tt._VIGNETTEMODE_MULTIPLY, pt.VIGNETTEBLENDMODEOPAQUE = !pt.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case tt.TONEMAPPING_KHR_PBR_NEUTRAL:
                pt.TONEMAPPING = 3;
                break;
              case tt.TONEMAPPING_ACES:
                pt.TONEMAPPING = 2;
                break;
              default:
                pt.TONEMAPPING = 1
            } else pt.TONEMAPPING = 0;
            pt.CONTRAST = 1 !== this.contrast, pt.EXPOSURE = 1 !== this.exposure, pt.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, pt.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, pt.COLORGRADING ? pt.COLORGRADING3D = this.colorGradingTexture.is3D : pt.COLORGRADING3D = !1, pt.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, pt.SAMPLER3DBGRMAP = this.colorGradingBGR, pt.DITHER = this._ditheringEnabled, pt.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, pt.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, pt.IMAGEPROCESSING = pt.WHITEBALANCE || pt.VIGNETTE || !!pt.TONEMAPPING || pt.CONTRAST || pt.EXPOSURE || pt.COLORCURVES || pt.COLORGRADING || pt.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(tt, pt) {
            if (this._whiteBalanceEnabled && tt.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && Dt(this.colorCurves, tt), this._vignetteEnabled || this._ditheringEnabled) {
              const ht = 1 / (this.outputTextureWidth || tt.Vr().getRenderWidth()),
                Lt = 1 / (this.outputTextureHeight || tt.Vr().getRenderHeight());
              if (tt.setFloat2("vInverseScreenSize", ht, Lt), this._ditheringEnabled && tt.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const Rt = null != pt ? pt : Lt / ht;
                let At = Math.tan(.5 * this.vignetteCameraFov),
                  bt = At * Rt;
                const Ut = Math.sqrt(bt * At);
                bt = (0, Mt.n)(bt, Ut, this.vignetteStretch), At = (0, Mt.n)(At, Ut, this.vignetteStretch), tt.setFloat4("vignetteSettings1", bt, At, -bt * this.vignetteCenterX, -At * this.vignetteCenterY);
                const Gt = -2 * this.vignetteWeight;
                tt.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, Gt)
              }
            }
            if (tt.setFloat("exposureLinear", this.exposure), tt.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              tt.setTexture("txColorTransform", this.colorGradingTexture);
              const pt = this.colorGradingTexture.getSize().height;
              tt.setFloat4("colorTransformSettings", (pt - 1) / pt, .5 / pt, pt, this.colorGradingTexture.level)
            }
          }
          clone() {
            return Qt.d.Clone((() => new tt), this)
          }
          serialize() {
            return Qt.d.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pt = [(0, Rt.k)()], ht = [(0, Rt.I)()], et = [(0, Rt.A)("colorGradingTexture")], Ot = [(0, Rt.I)()], rt = [(0, Rt.I)()], ft = [(0, Rt.I)()], it = [(0, Rt.I)()], Yt = [(0, Rt.I)()], jt = [(0, Rt.I)()], lt = [(0, Rt.I)()], Xt = [(0, Rt.I)()], st = [(0, Rt.I)()], dt = [(0, Rt.I)()], Wt = [(0, Rt.I)()], ut = [(0, Rt.I)()], Pt = [(0, Rt.I)()], gt = [(0, Rt.I)()], Ft = [(0, Rt.n)()], nt = [(0, Rt.I)()], vt = [(0, Rt.I)()], Zt = [(0, Rt.I)()], yt = [(0, Rt.I)()], Nt = [(0, Rt.I)()], wt = [(0, Rt.I)()], xt = [(0, Rt.I)()], Ht = [(0, Rt.I)()], Vt = [(0, Rt.I)()], ct = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: tt => "colorCurves" in tt,
              get: tt => tt.colorCurves,
              set: (tt, pt) => {
                tt.colorCurves = pt
              }
            },
            metadata: At
          }, zt, Et), (0, Lt.h)(null, null, ht, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_colorCurvesEnabled" in tt,
              get: tt => tt._colorCurvesEnabled,
              set: (tt, pt) => {
                tt._colorCurvesEnabled = pt
              }
            },
            metadata: At
          }, St, Jt), (0, Lt.h)(null, null, et, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "_colorGradingTexture" in tt,
              get: tt => tt._colorGradingTexture,
              set: (tt, pt) => {
                tt._colorGradingTexture = pt
              }
            },
            metadata: At
          }, tp, pp), (0, Lt.h)(null, null, Ot, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_colorGradingEnabled" in tt,
              get: tt => tt._colorGradingEnabled,
              set: (tt, pt) => {
                tt._colorGradingEnabled = pt
              }
            },
            metadata: At
          }, hp, Lp), (0, Lt.h)(null, null, rt, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: tt => "_colorGradingWithGreenDepth" in tt,
              get: tt => tt._colorGradingWithGreenDepth,
              set: (tt, pt) => {
                tt._colorGradingWithGreenDepth = pt
              }
            },
            metadata: At
          }, Rp, Ap), (0, Lt.h)(null, null, ft, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: tt => "_colorGradingBGR" in tt,
              get: tt => tt._colorGradingBGR,
              set: (tt, pt) => {
                tt._colorGradingBGR = pt
              }
            },
            metadata: At
          }, bp, Up), (0, Lt.h)(null, null, it, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: tt => "_exposure" in tt,
              get: tt => tt._exposure,
              set: (tt, pt) => {
                tt._exposure = pt
              }
            },
            metadata: At
          }, Gp, ep), (0, Lt.h)(null, null, Yt, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_toneMappingEnabled" in tt,
              get: tt => tt._toneMappingEnabled,
              set: (tt, pt) => {
                tt._toneMappingEnabled = pt
              }
            },
            metadata: At
          }, kp, mp), (0, Lt.h)(null, null, jt, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: tt => "_toneMappingType" in tt,
              get: tt => tt._toneMappingType,
              set: (tt, pt) => {
                tt._toneMappingType = pt
              }
            },
            metadata: At
          }, Tp, Op), (0, Lt.h)(null, null, lt, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: tt => "_contrast" in tt,
              get: tt => tt._contrast,
              set: (tt, pt) => {
                tt._contrast = pt
              }
            },
            metadata: At
          }, rp, fp), (0, Lt.h)(null, null, Xt, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_whiteBalanceEnabled" in tt,
              get: tt => tt._whiteBalanceEnabled,
              set: (tt, pt) => {
                tt._whiteBalanceEnabled = pt
              }
            },
            metadata: At
          }, Kp, ip), (0, Lt.h)(null, null, st, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: tt => "_temperature" in tt,
              get: tt => tt._temperature,
              set: (tt, pt) => {
                tt._temperature = pt
              }
            },
            metadata: At
          }, qp, op), (0, Lt.h)(null, null, dt, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: tt => "_tint" in tt,
              get: tt => tt._tint,
              set: (tt, pt) => {
                tt._tint = pt
              }
            },
            metadata: At
          }, Ip, Qp), (0, Lt.h)(null, null, Wt, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteStretch" in tt,
              get: tt => tt.vignetteStretch,
              set: (tt, pt) => {
                tt.vignetteStretch = pt
              }
            },
            metadata: At
          }, Yp, Bp), (0, Lt.h)(null, null, ut, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteCenterX" in tt,
              get: tt => tt.vignetteCenterX,
              set: (tt, pt) => {
                tt.vignetteCenterX = pt
              }
            },
            metadata: At
          }, Dp, Mp), (0, Lt.h)(null, null, Pt, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteCenterY" in tt,
              get: tt => tt.vignetteCenterY,
              set: (tt, pt) => {
                tt.vignetteCenterY = pt
              }
            },
            metadata: At
          }, Cp, jp), (0, Lt.h)(null, null, gt, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteWeight" in tt,
              get: tt => tt.vignetteWeight,
              set: (tt, pt) => {
                tt.vignetteWeight = pt
              }
            },
            metadata: At
          }, lp, Xp), (0, Lt.h)(null, null, Ft, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteColor" in tt,
              get: tt => tt.vignetteColor,
              set: (tt, pt) => {
                tt.vignetteColor = pt
              }
            },
            metadata: At
          }, sp, dp), (0, Lt.h)(null, null, nt, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: tt => "vignetteCameraFov" in tt,
              get: tt => tt.vignetteCameraFov,
              set: (tt, pt) => {
                tt.vignetteCameraFov = pt
              }
            },
            metadata: At
          }, Wp, Pp), (0, Lt.h)(null, null, vt, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "_vignetteBlendMode" in tt,
              get: tt => tt._vignetteBlendMode,
              set: (tt, pt) => {
                tt._vignetteBlendMode = pt
              }
            },
            metadata: At
          }, gp, Fp), (0, Lt.h)(null, null, Zt, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_vignetteEnabled" in tt,
              get: tt => tt._vignetteEnabled,
              set: (tt, pt) => {
                tt._vignetteEnabled = pt
              }
            },
            metadata: At
          }, np, vp), (0, Lt.h)(null, null, yt, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_ditheringEnabled" in tt,
              get: tt => tt._ditheringEnabled,
              set: (tt, pt) => {
                tt._ditheringEnabled = pt
              }
            },
            metadata: At
          }, Zp, yp), (0, Lt.h)(null, null, Nt, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: tt => "_ditheringIntensity" in tt,
              get: tt => tt._ditheringIntensity,
              set: (tt, pt) => {
                tt._ditheringIntensity = pt
              }
            },
            metadata: At
          }, Np, wp), (0, Lt.h)(null, null, wt, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: tt => "_skipFinalColorClamp" in tt,
              get: tt => tt._skipFinalColorClamp,
              set: (tt, pt) => {
                tt._skipFinalColorClamp = pt
              }
            },
            metadata: At
          }, xp, Hp), (0, Lt.h)(null, null, xt, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: tt => "_applyByPostProcess" in tt,
              get: tt => tt._applyByPostProcess,
              set: (tt, pt) => {
                tt._applyByPostProcess = pt
              }
            },
            metadata: At
          }, Vp, cp), (0, Lt.h)(null, null, Ht, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: tt => "_isEnabled" in tt,
              get: tt => tt._isEnabled,
              set: (tt, pt) => {
                tt._isEnabled = pt
              }
            },
            metadata: At
          }, zp, ap), (0, Lt.h)(null, null, Vt, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: tt => "outputTextureWidth" in tt,
              get: tt => tt.outputTextureWidth,
              set: (tt, pt) => {
                tt.outputTextureWidth = pt
              }
            },
            metadata: At
          }, Ep, Sp), (0, Lt.h)(null, null, ct, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "outputTextureHeight" in tt,
              get: tt => tt.outputTextureHeight,
              set: (tt, pt) => {
                tt.outputTextureHeight = pt
              }
            },
            metadata: At
          }, Jp, th), At && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: At
          })
        })(), tt.TONEMAPPING_STANDARD = 0, tt.TONEMAPPING_ACES = 1, tt.TONEMAPPING_KHR_PBR_NEUTRAL = 2, tt.PrepareUniforms = Ct.d, tt.PrepareSamplers = Ct.c, tt._VIGNETTEMODE_MULTIPLY = 0, tt._VIGNETTEMODE_OPAQUE = 1, tt
      })(),
      Xt = !1;

    function st(tt) {
      const pt = Qt.d.Parse((() => new lt), tt, null, null);
      return void 0 !== tt.vignetteCentreX && (pt.vignetteCenterX = tt.vignetteCentreX), void 0 !== tt.vignetteCentreY && (pt.vignetteCenterY = tt.vignetteCentreY), pt
    }

    function dt() {
      Xt || (Xt = !0, lt.Parse = st, Qt.d._ImageProcessingConfigurationParser = st, (0, jt.e)("BABYLON.ImageProcessingConfiguration", lt))
    }
  },
  44968: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    var Lt = ht(42964),
      Rt = ht(44928);
    class At {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 ? arguments[3] : void 0,
          Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          At = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = tt, this._noUBO = !tt.supportsUniformBuffers || Rt, this._dynamic = ht, this._name = Lt ?? "no-name", this._data = pt || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === At && this._engine._features.trackUbosInFrame || !0 === At) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.kLt = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.kLt = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(tt) {
        let pt;
        if (pt = tt <= 2 ? tt : 4, this._uniformLocationPointer % pt !== 0) {
          const tt = this._uniformLocationPointer;
          this._uniformLocationPointer += pt - this._uniformLocationPointer % pt;
          const ht = this._uniformLocationPointer - tt;
          for (let pt = 0; pt < ht; pt++) this._data.push(0)
        }
      }
      addUniform(tt, pt) {
        let ht, Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (Lt > 0 && "number" === typeof pt && (this._uniformArraySizes[tt] = {
            strideSize: pt,
            arraySize: Lt
          }), void 0 === this._uniformLocations[tt] && (this._uniformNames.push(tt), !this._noUBO)) {
          if (Lt > 0) {
            if (pt instanceof Array) throw "addUniform should not be use with Array in UBO: " + tt;
            if (this._fillAlignment(4), 16 == pt) pt *= Lt;
            else {
              pt = pt * Lt + (4 - pt) * Lt
            }
            ht = [];
            for (let tt = 0; tt < pt; tt++) ht.push(0)
          } else {
            if (pt instanceof Array) ht = pt, pt = ht.length;
            else {
              ht = [];
              for (let tt = 0; tt < pt; tt++) ht.push(0)
            }
            this._fillAlignment(pt)
          }
          this._uniformSizes[tt] = pt, this._uniformLocations[tt] = this._uniformLocationPointer, this._uniformLocationPointer += pt;
          for (let tt = 0; tt < pt; tt++) this._data.push(ht[tt]);
          this._needSync = !0
        }
      }
      addMatrix(tt, pt) {
        this.addUniform(tt, Array.prototype.slice.call(pt.bUt()))
      }
      addFloat2(tt, pt, ht) {
        const Lt = [pt, ht];
        this.addUniform(tt, Lt)
      }
      addFloat3(tt, pt, ht, Lt) {
        const Rt = [pt, ht, Lt];
        this.addUniform(tt, Rt)
      }
      addColor3(tt, pt) {
        const ht = [pt.r, pt.g, pt.b];
        this.addUniform(tt, ht)
      }
      addColor4(tt, pt, ht) {
        const Lt = [pt.r, pt.g, pt.b, ht];
        this.addUniform(tt, Lt)
      }
      addVector3(tt, pt) {
        const ht = [pt.x, pt.y, pt.z];
        this.addUniform(tt, ht)
      }
      addMatrix3x3(tt) {
        this.addUniform(tt, 12)
      }
      addMatrix2x2(tt) {
        this.addUniform(tt, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const tt = [];
        let pt = 0;
        for (const ht in this._uniformLocations)
          if (tt.push(ht), 10 === ++pt) break;
        return tt.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const tt of this._ownerListsBySlot.values()) this._removeOwnerBacklink(tt);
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
      set name(tt) {
        this._name = tt
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(tt, pt) {
        for (let ht = 0; ht < tt.length; ++ht)
          if (tt[ht] !== pt[ht]) return !1;
        return !0
      }
      _copyBuffer(tt, pt) {
        for (let ht = 0; ht < tt.length; ++ht) pt[ht] = tt[ht]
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
      _updateOwnerKeyed(tt) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let pt = this._slotByOwner.get(tt);
        if (void 0 === pt && (pt = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(tt, pt), this._ownerCount++, tt._uniformBuffersWithOwnedSlot || (tt._uniformBuffersWithOwnedSlot = []), tt._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(pt, tt._uniformBuffersWithOwnedSlot)), this._slotGeneration[pt] === this._dataGeneration) return this._bufferIndex = pt, this._buffer = this._buffers[pt][0], this.bindUniformBuffer(), this._slotFrameId[pt] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const ht = this._buffers[pt][1];
        this._slotFrameId[pt] === this._currentFrameId && ht && !this._buffersEqual(this._bufferData, ht) && (pt = this._takeFreeSlot(!1)), this._bufferIndex = pt, this._buffer = this._buffers[pt][0], this.bindUniformBuffer();
        const Lt = this._buffers[pt][1];
        Lt && this._buffersEqual(this._bufferData, Lt) || (Lt && this._copyBuffer(this._bufferData, Lt), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[pt] = this._currentFrameId, this._slotGeneration[pt] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(tt) {
        for (let ht = 0; ht < this._freeSlots.length; ++ht) {
          const pt = this._freeSlots[ht];
          if (this._slotFrameId[pt] !== this._currentFrameId) return tt && (this._freeSlots[ht] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), pt
        }
        this._rebuild();
        const pt = this._buffers.length - 1;
        return tt || this._freeSlots.push(pt), pt
      }
      _releaseOwnerSlot(tt) {
        const pt = this._slotByOwner?.get(tt);
        if (void 0 === pt) return;
        this._slotByOwner.delete(tt);
        const ht = this._ownerListsBySlot.get(pt);
        ht && (this._removeOwnerBacklink(ht), this._ownerListsBySlot.delete(pt)), this._ownerCount--, this._freeSlots.push(pt)
      }
      _removeOwnerBacklink(tt) {
        const pt = tt.indexOf(this); - 1 !== pt && (tt[pt] = tt[tt.length - 1], tt.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(tt, pt, ht) {
        this._checkNewFrame();
        let Rt = this._uniformLocations[tt];
        if (void 0 === Rt) {
          if (this._buffer) return void Lt.c.Error("Cannot add an uniform after UBO has been created. uniformName=" + tt);
          this.addUniform(tt, ht), Rt = this._uniformLocations[tt]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let tt = 0; tt < ht; tt++) this._bufferData[Rt + tt] = pt[tt];
          this._dataGeneration++
        } else {
          let tt = !1;
          for (let Lt = 0; Lt < ht; Lt++)(16 === ht && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[Rt + Lt] !== Math.fround(pt[Lt])) && (tt = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Rt + Lt] = pt[Lt]);
          this._needSync = this._needSync || tt, tt && this._dataGeneration++
        }
      }
      updateUniformArray(tt, pt, ht) {
        this._checkNewFrame();
        const At = this._uniformLocations[tt];
        if (void 0 === At) return void Lt.c.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const bt = this._uniformArraySizes[tt];
        if (this._dynamic) {
          for (let tt = 0; tt < ht; tt++) this._bufferData[At + tt] = pt[tt];
          this._dataGeneration++
        } else {
          let tt = !1,
            Lt = 0,
            Ut = 0;
          for (let Gt = 0; Gt < ht; Gt++)
            if (this._bufferData[At + 4 * Ut + Lt] !== Rt.j.FloatRound(pt[Gt]) && (tt = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[At + 4 * Ut + Lt] = pt[Gt]), Lt++, Lt === bt.strideSize) {
              for (; Lt < 4; Lt++) this._bufferData[At + 4 * Ut + Lt] = 0;
              Lt = 0, Ut++
            } this._needSync = this._needSync || tt, tt && this._dataGeneration++
        }
      }
      _cacheMatrix(tt, pt) {
        this._checkNewFrame();
        const ht = this._valueCache[tt],
          Lt = pt.updateFlag;
        return (void 0 === ht || ht !== Lt) && (this._valueCache[tt] = Lt, !0)
      }
      _updateMatrix3x3ForUniform(tt, pt) {
        for (let ht = 0; ht < 3; ht++) At._TempBuffer[4 * ht] = pt[3 * ht], At._TempBuffer[4 * ht + 1] = pt[3 * ht + 1], At._TempBuffer[4 * ht + 2] = pt[3 * ht + 2], At._TempBuffer[4 * ht + 3] = 0;
        this.updateUniform(tt, At._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(tt, pt) {
        this._currentEffect.setMatrix3x3(tt, pt)
      }
      _updateMatrix2x2ForEffect(tt, pt) {
        this._currentEffect.setMatrix2x2(tt, pt)
      }
      _updateMatrix2x2ForUniform(tt, pt) {
        for (let ht = 0; ht < 2; ht++) At._TempBuffer[4 * ht] = pt[2 * ht], At._TempBuffer[4 * ht + 1] = pt[2 * ht + 1], At._TempBuffer[4 * ht + 2] = 0, At._TempBuffer[4 * ht + 3] = 0;
        this.updateUniform(tt, At._TempBuffer, 8)
      }
      _updateFloatForEffect(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(tt + ht, pt)
      }
      _updateFloatForUniform(tt, pt) {
        At._TempBuffer[0] = pt, this.updateUniform(tt, At._TempBuffer, 1)
      }
      _updateFloat2ForEffect(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(tt + Lt, pt, ht)
      }
      _updateFloat2ForUniform(tt, pt, ht) {
        At._TempBuffer[0] = pt, At._TempBuffer[1] = ht, this.updateUniform(tt, At._TempBuffer, 2)
      }
      _updateFloat3ForEffect(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(tt + Rt, pt, ht, Lt)
      }
      _updateFloat3ForUniform(tt, pt, ht, Lt) {
        At._TempBuffer[0] = pt, At._TempBuffer[1] = ht, At._TempBuffer[2] = Lt, this.updateUniform(tt, At._TempBuffer, 3)
      }
      _updateFloat4ForEffect(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(tt + At, pt, ht, Lt, Rt)
      }
      _updateFloat4ForUniform(tt, pt, ht, Lt, Rt) {
        At._TempBuffer[0] = pt, At._TempBuffer[1] = ht, At._TempBuffer[2] = Lt, At._TempBuffer[3] = Rt, this.updateUniform(tt, At._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[tt]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(tt + ht, pt);
            break;
          case 3:
            this._currentEffect.setFloatArray3(tt + ht, pt);
            break;
          case 4:
            this._currentEffect.setFloatArray4(tt + ht, pt);
            break;
          default:
            this._currentEffect.setFloatArray(tt + ht, pt)
        }
      }
      _updateFloatArrayForUniform(tt, pt) {
        this.updateUniformArray(tt, pt, pt.length)
      }
      _updateArrayForEffect(tt, pt) {
        this._currentEffect.setArray(tt, pt)
      }
      _updateArrayForUniform(tt, pt) {
        this.updateUniformArray(tt, pt, pt.length)
      }
      _updateIntArrayForEffect(tt, pt) {
        this._currentEffect.setIntArray(tt, pt)
      }
      _updateIntArrayForUniform(tt, pt) {
        At._TempBufferInt32View.set(pt), this.updateUniformArray(tt, At._TempBuffer, pt.length)
      }
      _updateUIntArrayForEffect(tt, pt) {
        this._currentEffect.setUIntArray(tt, pt)
      }
      _updateUIntArrayForUniform(tt, pt) {
        At._TempBufferUInt32View.set(pt), this.updateUniformArray(tt, At._TempBuffer, pt.length)
      }
      _updateMatrixForEffect(tt, pt) {
        this._currentEffect.setMatrix(tt, pt)
      }
      _updateMatrixForUniform(tt, pt) {
        this._cacheMatrix(tt, pt) && this.updateUniform(tt, pt.bUt(), 16)
      }
      _updateMatricesForEffect(tt, pt) {
        this._currentEffect.setMatrices(tt, pt)
      }
      _updateMatricesForUniform(tt, pt) {
        this.updateUniform(tt, pt, pt.length)
      }
      _updateVector3ForEffect(tt, pt) {
        this._currentEffect.setVector3(tt, pt)
      }
      _updateVector3ForUniform(tt, pt) {
        At._TempBuffer[0] = pt.x, At._TempBuffer[1] = pt.y, At._TempBuffer[2] = pt.z, this.updateUniform(tt, At._TempBuffer, 3)
      }
      _updateVector4ForEffect(tt, pt) {
        this._currentEffect.setVector4(tt, pt)
      }
      _updateVector4ForUniform(tt, pt) {
        At._TempBuffer[0] = pt.x, At._TempBuffer[1] = pt.y, At._TempBuffer[2] = pt.z, At._TempBuffer[3] = pt.w, this.updateUniform(tt, At._TempBuffer, 4)
      }
      _updateColor3ForEffect(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(tt + ht, pt)
      }
      _updateColor3ForUniform(tt, pt) {
        At._TempBuffer[0] = pt.r, At._TempBuffer[1] = pt.g, At._TempBuffer[2] = pt.b, this.updateUniform(tt, At._TempBuffer, 3)
      }
      _updateColor4ForEffect(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(tt + Lt, pt, ht)
      }
      _updateDirectColor4ForEffect(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(tt + ht, pt)
      }
      _updateColor4ForUniform(tt, pt, ht) {
        At._TempBuffer[0] = pt.r, At._TempBuffer[1] = pt.g, At._TempBuffer[2] = pt.b, At._TempBuffer[3] = ht, this.updateUniform(tt, At._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(tt, pt) {
        At._TempBuffer[0] = pt.r, At._TempBuffer[1] = pt.g, At._TempBuffer[2] = pt.b, At._TempBuffer[3] = pt.a, this.updateUniform(tt, At._TempBuffer, 4)
      }
      _updateIntForEffect(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(tt + ht, pt)
      }
      _updateIntForUniform(tt, pt) {
        At._TempBufferInt32View[0] = pt, this.updateUniform(tt, At._TempBuffer, 1)
      }
      _updateInt2ForEffect(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(tt + Lt, pt, ht)
      }
      _updateInt2ForUniform(tt, pt, ht) {
        At._TempBufferInt32View[0] = pt, At._TempBufferInt32View[1] = ht, this.updateUniform(tt, At._TempBuffer, 2)
      }
      _updateInt3ForEffect(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(tt + Rt, pt, ht, Lt)
      }
      _updateInt3ForUniform(tt, pt, ht, Lt) {
        At._TempBufferInt32View[0] = pt, At._TempBufferInt32View[1] = ht, At._TempBufferInt32View[2] = Lt, this.updateUniform(tt, At._TempBuffer, 3)
      }
      _updateInt4ForEffect(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(tt + At, pt, ht, Lt, Rt)
      }
      _updateInt4ForUniform(tt, pt, ht, Lt, Rt) {
        At._TempBufferInt32View[0] = pt, At._TempBufferInt32View[1] = ht, At._TempBufferInt32View[2] = Lt, At._TempBufferInt32View[3] = Rt, this.updateUniform(tt, At._TempBuffer, 4)
      }
      _updateUIntForEffect(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(tt + ht, pt)
      }
      _updateUIntForUniform(tt, pt) {
        At._TempBufferUInt32View[0] = pt, this.updateUniform(tt, At._TempBuffer, 1)
      }
      _updateUInt2ForEffect(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(tt + Lt, pt, ht)
      }
      _updateUInt2ForUniform(tt, pt, ht) {
        At._TempBufferUInt32View[0] = pt, At._TempBufferUInt32View[1] = ht, this.updateUniform(tt, At._TempBuffer, 2)
      }
      _updateUInt3ForEffect(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(tt + Rt, pt, ht, Lt)
      }
      _updateUInt3ForUniform(tt, pt, ht, Lt) {
        At._TempBufferUInt32View[0] = pt, At._TempBufferUInt32View[1] = ht, At._TempBufferUInt32View[2] = Lt, this.updateUniform(tt, At._TempBuffer, 3)
      }
      _updateUInt4ForEffect(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(tt + At, pt, ht, Lt, Rt)
      }
      _updateUInt4ForUniform(tt, pt, ht, Lt, Rt) {
        At._TempBufferUInt32View[0] = pt, At._TempBufferUInt32View[1] = ht, At._TempBufferUInt32View[2] = Lt, At._TempBufferUInt32View[3] = Rt, this.updateUniform(tt, At._TempBuffer, 4)
      }
      setTexture(tt, pt) {
        this._currentEffect.setTexture(tt, pt)
      }
      setTextureArray(tt, pt) {
        this._currentEffect.setTextureArray(tt, pt)
      }
      bindTexture(tt, pt) {
        this._currentEffect._bindTexture(tt, pt)
      }
      updateUniformDirectly(tt, pt) {
        this.updateUniform(tt, pt, pt.length), this.update()
      }
      bindToEffect(tt, pt) {
        this._currentEffect = tt, this._currentEffectName = pt
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(tt) {
        if (!this._buffers) return this._buffer === tt;
        for (let pt = 0; pt < this._buffers.length; ++pt) {
          if (this._buffers[pt][0] === tt) return this._bufferIndex = pt, this._buffer = tt, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[pt][1] && (this._bufferData.set(this._buffers[pt][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(tt) {
        return void 0 !== this._uniformLocations[tt]
      }
      dispose() {
        if (this._noUBO) return;
        const tt = this._engine._uniformBuffers,
          pt = tt.indexOf(this);
        if (-1 !== pt && (tt[pt] = tt[tt.length - 1], tt.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let tt = 0; tt < this._buffers.length; ++tt) {
            const pt = this._buffers[tt][0];
            this._engine._releaseBuffer(pt)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    At._MAX_UNIFORM_SIZE = 256, At._TempBuffer = new Float32Array(At._MAX_UNIFORM_SIZE), At._TempBufferInt32View = new Int32Array(At._TempBuffer.buffer), At._TempBufferUInt32View = new Uint32Array(At._TempBuffer.buffer)
  },
  44762: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(44768);
    class Rt extends Lt.d {
      constructor(tt) {
        super(), this._buffer = tt
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  44840: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      f: () => et
    });
    const Lt = "__bjs_serializable__",
      Rt = new WeakMap;

    function At(tt, pt) {
      return Object.prototype.hasOwnProperty.call(tt, pt)
    }
    const bt = function() {
      let tt = Symbol.metadata;
      return tt || (tt = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: tt
      })), tt
    }();

    function Ut(tt) {
      return "function" === typeof tt ? tt : tt?.constructor
    }

    function Gt(tt) {
      if (!tt) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(bt)}) polyfill must run before decorated classes are evaluated.`);
      return At(tt, Lt) || (tt[Lt] = {}), tt[Lt]
    }

    function et(tt) {
      const pt = Ut(tt),
        ht = pt ? pt[bt] : void 0;
      if (!ht) return {};
      const Gt = Rt.get(ht);
      if (Gt) return Gt;
      const et = {},
        kt = [];
      let mt = ht;
      for (; mt;) kt.push(mt), mt = Object.getPrototypeOf(mt);
      for (const Rt of kt)
        if (At(Rt, Lt)) {
          const tt = Rt[Lt];
          for (const pt in tt) et[pt] = tt[pt]
        } return Rt.set(ht, et), et
    }
  },
  44835: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => Ut,
      D: () => kt,
      H: () => mt,
      I: () => bt,
      d: () => ot,
      g: () => At,
      j: () => qt,
      k: () => Ot,
      m: () => Gt,
      n: () => rt,
      p: () => et,
      q: () => Kt,
      u: () => Tt,
      y: () => ft
    });
    var Lt = ht(44840);

    function Rt(tt, pt) {
      return (ht, Rt) => {
        if (!Rt.metadata) return;
        const At = String(Rt.name),
          bt = (0, Lt.b)(Rt.metadata);
        bt[At] || (bt[At] = {
          type: tt,
          sourceName: pt
        })
      }
    }

    function At(tt) {
      return function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (ht, Lt) => {
          const Rt = pt || "_" + String(Lt.name);
          return {
            init(tt) {
              return void 0 === tt && Rt in this || (this[Rt] = tt), tt
            },
            get() {
              return this[Rt]
            },
            set(pt) {
              "function" === typeof this[Rt]?.equals && this[Rt].equals(pt) || this[Rt] !== pt && (this[Rt] = pt, this[tt]())
            }
          }
        }
      }(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function bt(tt) {
      return Rt(0, tt)
    }

    function Ut(tt) {
      return Rt(1, tt)
    }

    function Gt(tt) {
      return Rt(2, tt)
    }

    function et(tt) {
      return Rt(3, tt)
    }

    function kt(tt) {
      return Rt(4, tt)
    }

    function mt(tt) {
      return Rt(5, tt)
    }

    function Tt(tt) {
      return Rt(6, tt)
    }

    function Ot(tt) {
      return Rt(7, tt)
    }

    function rt(tt) {
      return Rt(8, tt)
    }

    function ft(tt) {
      return Rt(10, tt)
    }

    function Kt(tt) {
      return Rt(12, tt)
    }

    function it(tt, pt, ht) {
      const Lt = String(pt.name);
      let Rt = null;
      const At = function() {
        if (null === Rt) {
          Rt = tt, "undefined" !== typeof _native && _native[Lt] && (Rt = ht(_native[Lt], tt));
          const bt = this && (pt.static ? this : Object.getPrototypeOf(this));
          bt?.[Lt] === At && (bt[Lt] = Rt)
        }
        for (var bt = arguments.length, Ut = new Array(bt), Gt = 0; Gt < bt; Gt++) Ut[Gt] = arguments[Gt];
        return Rt.apply(this, Ut)
      };
      return At
    }

    function qt(tt, pt) {
      return it(tt, pt, (tt => tt))
    }

    function ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (ht, Lt) => {
        const Rt = pt || "_" + String(Lt.name);
        return {
          get() {
            return this[Rt]?.value
          },
          set(pt) {
            "function" === typeof this[Rt]?.value?.equals && this[Rt].value.equals(pt) || this[Rt].value !== pt && (this[Rt].value = pt, this[tt]())
          }
        }
      }
    }
    qt.filter = function(tt) {
      return (pt, ht) => it(pt, ht, ((pt, ht) => function() {
        for (var Lt = arguments.length, Rt = new Array(Lt), At = 0; At < Lt; At++) Rt[At] = arguments[At];
        return tt(...Rt) ? pt(...Rt) : ht.apply(this, Rt)
      }))
    }
  },
  44854: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et
    });
    var Lt = ht(44716),
      Rt = ht(44863),
      At = ht(41329),
      bt = ht(41225),
      Ut = ht(44840);
    const Gt = function(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const At = tt();
      Rt.d && Rt.d.HasTags(pt) && Rt.d.AddTagsTo(At, Rt.d.GetTags(pt, !0));
      const bt = (0, Ut.f)(At),
        Gt = {};
      for (const Rt in bt) {
        const tt = bt[Rt],
          Ut = pt[Rt],
          kt = tt.type;
        if (void 0 !== Ut && null !== Ut && ("uniqueId" !== Rt || et.AllowLoadingUniqueId)) switch (kt) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof Ut.slice ? At[Rt] = Ut.slice() : At[Rt] = Ut;
            break;
          case 1:
            Lt.cloneTexturesOnlyOnce && Gt[Ut.uniqueId] ? At[Rt] = Gt[Ut.uniqueId] : (At[Rt] = ht || Ut.isRenderTarget ? Ut : Ut.clone(), Gt[Ut.uniqueId] = At[Rt]);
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
            At[Rt] = ht ? Ut : Ut.clone()
        }
      }
      return At
    };
    class et {
      static AppendSerializedAnimations(tt, pt) {
        if (tt.animations) {
          pt.animations = [];
          for (let ht = 0; ht < tt.animations.length; ht++) {
            const Lt = tt.animations[ht];
            pt.animations.push(Lt.serialize())
          }
        }
      }
      static Serialize(tt, pt) {
        pt || (pt = {}), Rt.d && (pt.tags = Rt.d.GetTags(tt));
        const ht = (0, Ut.f)(tt);
        for (const Lt in ht) {
          const Rt = ht[Lt],
            At = Rt.sourceName || Lt,
            bt = Rt.type,
            Ut = tt[Lt];
          if (void 0 !== Ut && null !== Ut && ("uniqueId" !== Lt || et.AllowLoadingUniqueId)) switch (bt) {
            case 0:
              Array.isArray(Ut) ? pt[At] = Ut.slice() : pt[At] = Ut;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              pt[At] = Ut.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              pt[At] = Ut.bUt();
              break;
            case 6:
            case 11:
              pt[At] = Ut.id
          }
        }
        return pt
      }
      static ParseProperties(tt, pt, ht, Lt) {
        Lt || (Lt = "");
        const Rt = (0, Ut.f)(pt);
        for (const Ut in Rt) {
          const Gt = Rt[Ut],
            kt = tt[Gt.sourceName || Ut],
            mt = Gt.type;
          if (void 0 !== kt && null !== kt && ("uniqueId" !== Ut || et.AllowLoadingUniqueId)) {
            const tt = pt;
            switch (mt) {
              case 0:
                tt[Ut] = kt;
                break;
              case 1:
                ht && (tt[Ut] = et._TextureParser(kt, ht, Lt));
                break;
              case 2:
                tt[Ut] = At.c.FromArray(kt);
                break;
              case 3:
                tt[Ut] = et._FresnelParametersParser(kt);
                break;
              case 4:
                tt[Ut] = bt.p.FromArray(kt);
                break;
              case 5:
                tt[Ut] = bt.s.FromArray(kt);
                break;
              case 6:
                ht && (tt[Ut] = ht.getLastMeshById(kt));
                break;
              case 7:
                tt[Ut] = et._ColorCurvesParser(kt);
                break;
              case 8:
                tt[Ut] = At.e.FromArray(kt);
                break;
              case 9:
                tt[Ut] = et._ImageProcessingConfigurationParser(kt);
                break;
              case 10:
                tt[Ut] = bt.g.FromArray(kt);
                break;
              case 11:
                ht && (tt[Ut] = ht.getCameraById(kt));
                break;
              case 12:
                tt[Ut] = bt.c.FromArray(kt);
                break;
              case 13:
                tt[Ut] = bt.w.FromArray(kt)
            }
          }
        }
      }
      static Parse(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const At = tt();
        return Rt.d && Rt.d.AddTagsTo(At, pt.tags), et.ParseProperties(pt, At, ht, Lt), At
      }
      static Clone(tt, pt) {
        return Gt(tt, pt, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(tt, pt) {
        return Gt(tt, pt, !0)
      }
    }
    et.AllowLoadingUniqueId = !1, et._ImageProcessingConfigurationParser = tt => {
      throw (0, Lt.k)("ImageProcessingConfiguration")
    }, et._FresnelParametersParser = tt => {
      throw (0, Lt.k)("FresnelParameters")
    }, et._ColorCurvesParser = tt => {
      throw (0, Lt.k)("ColorCurves")
    }, et._TextureParser = (tt, pt, ht) => {
      throw (0, Lt.k)("Texture")
    }
  },
  44788: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(44747);
    class Rt {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = Rt.Enabled, this._lastSecValueCount++
      }
      addCount(tt, pt) {
        Rt.Enabled && (this._current += tt, this._hasCurrentValue = !0, pt && this._fetchResult())
      }
      beginMonitoring() {
        Rt.Enabled && (this._startMonitoringTime = Lt.b.Now)
      }
      endMonitoring() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!Rt.Enabled) return;
        tt && this.fetchNewFrame();
        const pt = Lt.b.Now;
        this._current = pt - this._startMonitoringTime, this._hasCurrentValue = !0, tt && this._fetchResult()
      }
      Xm() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const tt = Lt.b.Now;
        tt - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = tt, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    Rt.Enabled = !0
  },
  44943: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt,
      f: () => Lt
    });
    class Lt {
      constructor(tt) {
        this.length = 0, this.data = new Array(tt), this._id = Lt._GlobalId++
      }
      push(tt) {
        this.data[this.length++] = tt, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(tt) {
        for (let pt = 0; pt < this.length; pt++) tt(this.data[pt])
      }
      sort(tt) {
        this.data.sort(tt)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(tt) {
        if (0 !== tt.length) {
          this.length + tt.length > this.data.length && (this.data.length = 2 * (this.length + tt.length));
          for (let pt = 0; pt < tt.length; pt++) this.data[this.length++] = (tt.data || tt)[pt]
        }
      }
      indexOf(tt) {
        const pt = this.data.indexOf(tt);
        return pt >= this.length ? -1 : pt
      }
      contains(tt) {
        return -1 !== this.indexOf(tt)
      }
    }
    Lt._GlobalId = 0;
    class Rt extends Lt {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(tt) {
        super.push(tt), tt.__smartArrayFlags || (tt.__smartArrayFlags = {}), tt.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(tt) {
        return (!tt.__smartArrayFlags || tt.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(tt), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(tt) {
        if (0 !== tt.length) {
          this.length + tt.length > this.data.length && (this.data.length = 2 * (this.length + tt.length));
          for (let pt = 0; pt < tt.length; pt++) {
            const ht = (tt.data || tt)[pt];
            this.pushNoDuplicate(ht)
          }
        }
      }
    }
  },
  44863: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    class Lt {
      static Eval(tt, pt) {
        return "true" === (tt = tt.match(/\([^()]*\)/g) ? tt.replace(/\([^()]*\)/g, (tt => (tt = tt.slice(1, tt.length - 1), Lt._HandleParenthesisContent(tt, pt)))) : Lt._HandleParenthesisContent(tt, pt)) || "false" !== tt && Lt.Eval(tt, pt)
      }
      static _HandleParenthesisContent(tt, pt) {
        let ht;
        pt = pt || (tt => "true" === tt);
        const Rt = tt.split("||");
        for (const At in Rt)
          if (Object.prototype.hasOwnProperty.call(Rt, At)) {
            let tt = Lt._SimplifyNegation(Rt[At].trim());
            const bt = tt.split("&&");
            if (bt.length > 1)
              for (let Rt = 0; Rt < bt.length; ++Rt) {
                const At = Lt._SimplifyNegation(bt[Rt].trim());
                if (ht = "true" !== At && "false" !== At ? "!" === At[0] ? !pt(At.substring(1)) : pt(At) : "true" === At, !ht) {
                  tt = "false";
                  break
                }
              }
            if (ht || "true" === tt) {
              ht = !0;
              break
            }
            ht = "true" !== tt && "false" !== tt ? "!" === tt[0] ? !pt(tt.substring(1)) : pt(tt) : "true" === tt
          } return ht ? "true" : "false"
      }
      static _SimplifyNegation(tt) {
        return "!true" === (tt = (tt = tt.replace(/^[\s!]+/, (tt => (tt = tt.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? tt = "false" : "!false" === tt && (tt = "true"), tt
      }
    }
    class Rt {
      static EnableFor(tt) {
        tt._tags = tt._tags || {}, tt.hasTags = () => Rt.HasTags(tt), tt.addTags = pt => Rt.AddTagsTo(tt, pt), tt.removeTags = pt => Rt.RemoveTagsFrom(tt, pt), tt.matchesTagsQuery = pt => Rt.MatchesQuery(tt, pt)
      }
      static DisableFor(tt) {
        delete tt._tags, delete tt.hasTags, delete tt.addTags, delete tt.removeTags, delete tt.matchesTagsQuery
      }
      static HasTags(tt) {
        if (!tt._tags) return !1;
        const pt = tt._tags;
        for (const ht in pt)
          if (Object.prototype.hasOwnProperty.call(pt, ht)) return !0;
        return !1
      }
      static GetTags(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!tt._tags) return null;
        if (pt) {
          const pt = [];
          for (const ht in tt._tags) Object.prototype.hasOwnProperty.call(tt._tags, ht) && !0 === tt._tags[ht] && pt.push(ht);
          return pt.join(" ")
        }
        return tt._tags
      }
      static AddTagsTo(tt, pt) {
        if (!pt) return;
        if ("string" !== typeof pt) return;
        const ht = pt.split(" ");
        for (const Lt of ht) Rt._AddTagTo(tt, Lt)
      }
      static _AddTagTo(tt, pt) {
        "" !== (pt = pt.trim()) && "true" !== pt && "false" !== pt && (pt.match(/[\s]/) || pt.match(/^([!]|([|]|[&]){2})/) || (Rt.EnableFor(tt), tt._tags[pt] = !0))
      }
      static RemoveTagsFrom(tt, pt) {
        if (!Rt.HasTags(tt)) return;
        const ht = pt.split(" ");
        for (const Lt in ht) Rt._RemoveTagFrom(tt, ht[Lt])
      }
      static _RemoveTagFrom(tt, pt) {
        delete tt._tags[pt]
      }
      static MatchesQuery(tt, pt) {
        return void 0 === pt || ("" === pt ? Rt.HasTags(tt) : Lt.Eval(pt, (pt => Rt.HasTags(tt) && tt._tags[pt])))
      }
    }
  },
  44987: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(44980),
      Rt = ht(41258);
    class At {
      constructor(tt) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new Rt.c, this._scene = tt
      }
      _prepareBuffers() {
        if (this._vertexBuffers[Lt.l.PositionKind]) return;
        const tt = [];
        tt.push(1, 1), tt.push(-1, 1), tt.push(-1, -1), tt.push(1, -1), this._vertexBuffers[Lt.l.PositionKind] = new Lt.l(this._scene.Vr(), tt, Lt.l.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const tt = [];
        tt.push(0), tt.push(1), tt.push(2), tt.push(0), tt.push(2), tt.push(3), this._indexBuffer = this._scene.Vr().createIndexBuffer(tt)
      }
      _getActivePostProcesses(tt) {
        const pt = this._activePostProcesses;
        pt.length = 0;
        for (let ht = 0; ht < tt.length; ht++) {
          const Lt = tt[ht];
          Lt && pt.push(Lt)
        }
        return pt
      }
      _rebuild() {
        const tt = this._vertexBuffers[Lt.l.PositionKind];
        tt && (tt._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ht = this._scene.activeCamera;
        return !!ht && (pt = pt || this._getActivePostProcesses(ht._postProcesses), !(!pt || 0 === pt.length || !this._scene.postProcessesEnabled) && (pt[0].activate(ht, tt, null !== pt && void 0 !== pt), !0))
      }
      directRender(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : tt.length;
        const Ut = this._scene.Vr();
        for (let Gt = 0; Gt < bt; Gt++) {
          Gt < tt.length - 1 ? tt[Gt + 1].activate(this._scene.activeCamera || this._scene, pt?.texture) : (pt ? Ut.bindFramebuffer(pt, Lt, void 0, void 0, ht, Rt) : At || Ut.restoreDefaultFramebuffer(), Ut._debugInsertMarker?.(`post process ${tt[Gt].name} output`));
          const bt = tt[Gt],
            et = bt.apply();
          et && (bt.onBeforeRenderObservable.notifyObservers(et), this._prepareBuffers(), Ut.bindBuffers(this._vertexBuffers, this._indexBuffer, et), Ut.drawElementsType(0, 0, 6), bt.onAfterRenderObservable.notifyObservers(et))
        }
        Ut.setDepthBuffer(!0), Ut.setDepthWrite(!0)
      }
      _finalizeFrame(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const At = this._scene.activeCamera;
        if (!At) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (Lt = Lt || this._getActivePostProcesses(At._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const bt = this._scene.Vr();
        for (let Ut = 0, Gt = Lt.length; Ut < Gt; Ut++) {
          const et = Lt[Ut];
          if (Ut < Gt - 1 ? et._outputTexture = Lt[Ut + 1].activate(At, pt?.texture) : (pt ? (bt.bindFramebuffer(pt, ht, void 0, void 0, Rt), et._outputTexture = pt) : (bt.restoreDefaultFramebuffer(), et._outputTexture = null), bt._debugInsertMarker?.(`post process ${Lt[Ut].name} output`)), tt) break;
          const kt = et.apply();
          kt && (et.onBeforeRenderObservable.notifyObservers(kt), this._prepareBuffers(), bt.bindBuffers(this._vertexBuffers, this._indexBuffer, kt), bt.drawElementsType(0, 0, 6), et.onAfterRenderObservable.notifyObservers(kt))
        }
        bt.setDepthBuffer(!0), bt.setDepthWrite(!0), bt.setAlphaMode(0)
      }
      dispose() {
        const tt = this._vertexBuffers[Lt.l.PositionKind];
        tt && (tt.dispose(), this._vertexBuffers[Lt.l.PositionKind] = null), this._indexBuffer && (this._scene.Vr()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  44997: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et
    });
    var Lt = ht(44943),
      Rt = ht(41225);
    const At = [],
      bt = [];
    let Ut = !1;

    function Gt(tt, pt) {
      for (; tt.length < pt;) tt.push(void 0)
    }
    class et {
      set opaqueSortCompareFn(tt) {
        this._opaqueSortCompareFn = tt || et.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(tt) {
        this._alphaTestSortCompareFn = tt || et.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(tt) {
        this._transparentSortCompareFn = tt || et.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = tt, this._opaqueSubMeshes = new Lt.f(256), this._transparentSubMeshes = new Lt.f(256), this._alphaTestSubMeshes = new Lt.f(256), this._depthOnlySubMeshes = new Lt.f(256), this._particleSystems = new Lt.f(256), this._spriteManagers = new Lt.f(256), this._empty = !0, this._edgesRenderers = new Lt.e(16), this.disableDepthPrePass = !1, this._scene = pt, this.opaqueSortCompareFn = ht, this.alphaTestSortCompareFn = Rt, this.transparentSortCompareFn = At
      }
      render(tt, pt, ht, Lt) {
        let Rt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Ut = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Gt = arguments.length > 8 ? arguments[8] : void 0;
        if (tt) return void tt(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const et = this._scene.Vr();
        Rt && 0 !== this._depthOnlySubMeshes.length && (et.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), et.setColorWrite(!0)), At && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), bt && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const kt = et.getStencilBuffer();
        if (et.setStencilBuffer(!1), pt && this._renderSprites(), ht && this._renderParticles(Lt), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), Ut && (Gt || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (et.setStencilBuffer(kt), Gt) Gt(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const tt = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            tt.length && this._renderTransparent(tt)
          } else this._renderTransparent(this._transparentSubMeshes);
          et.setAlphaMode(0)
        }
        if (et.setStencilBuffer(!1), At && this._edgesRenderers.length) {
          for (let tt = 0; tt < this._edgesRenderers.length; tt++) this._edgesRenderers.data[tt].render();
          et.setAlphaMode(0)
        }
        et.setStencilBuffer(kt)
      }
      _renderOpaqueSorted(tt) {
        et._RenderSorted(tt, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(tt) {
        et._RenderSorted(tt, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(tt) {
        et._RenderSorted(tt, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(tt, pt, ht, Lt, At) {
        let kt, mt = 0;
        const Tt = ht ? ht.globalPosition : et._ZeroVector;
        if (Lt && pt !== et.PainterSortCompare)
          for (; mt < tt.length; mt++) kt = tt.data[mt], kt._alphaIndex = kt.getMesh().alphaIndex, kt._distanceToCamera = Rt.s.Distance(kt.I6().Dkt.centerWorld, Tt);
        const Ot = tt.length;
        let rt = tt.data;
        const ft = Ot !== rt.length && !Ut;
        if (ft) {
          for (Ut = !0, Gt(bt, Ot), mt = 0; mt < Ot; mt++) bt[mt] = rt[mt];
          rt = bt
        } else Ot !== rt.length && (rt = rt.slice(0, Ot));
        try {
          pt && et._StableSort(rt, Ot, pt), et._DrawSorted(rt, Ot, Lt, At)
        } finally {
          ft && (bt.fill(void 0, 0, Ot), Ut = !1)
        }
      }
      static _DrawSorted(tt, pt, ht, Lt) {
        let Rt;
        const At = tt[0].getMesh().bJ();
        for (let bt = 0; bt < pt; bt++) {
          if (Rt = tt[bt], At._activeMeshesFrozenButKeepClipping && !Rt.isInFrustum(At._frustumPlanes)) continue;
          let pt = !1;
          if (ht) {
            const tt = Rt.Jr();
            if (tt && tt.needDepthPrePass && !Lt) {
              pt = !0;
              const ht = tt.bJ().Vr();
              ht.setColorWrite(!1), ht.setAlphaMode(0), Rt.render(!1), ht.setColorWrite(!0)
            }
          }
          const Ut = Rt._renderingMesh;
          !pt && Ut._renderRunFollower(Rt, ht) || Rt.render(ht)
        }
      }
      static _StableSort(tt, pt, ht) {
        for (let Lt = 0; Lt < pt; Lt += 16) {
          const Rt = Math.min(Lt + 16, pt);
          for (let pt = Lt + 1; pt < Rt; pt++) {
            const Rt = tt[pt];
            let At = Lt,
              bt = pt;
            for (; At < bt;) {
              const pt = At + bt >>> 1;
              ht(Rt, tt[pt]) < 0 ? bt = pt : At = pt + 1
            }
            for (let ht = pt; ht > At; ht--) tt[ht] = tt[ht - 1];
            tt[At] = Rt
          }
        }
        if (!(pt <= 16)) {
          Gt(At, pt);
          try {
            let Lt = tt,
              Rt = At;
            for (let tt = 16; tt < pt; tt *= 2) {
              for (let bt = 0; bt < pt; bt += 2 * tt) {
                const At = Math.min(bt + tt, pt),
                  Ut = Math.min(bt + 2 * tt, pt);
                let Gt = bt,
                  et = At,
                  kt = bt;
                if (At < Ut && ht(Lt[At], Lt[At - 1]) < 0)
                  for (; Gt < At && et < Ut;) Rt[kt++] = ht(Lt[et], Lt[Gt]) < 0 ? Lt[et++] : Lt[Gt++];
                for (; Gt < At;) Rt[kt++] = Lt[Gt++];
                for (; et < Ut;) Rt[kt++] = Lt[et++]
              }
              const At = Rt;
              Rt = Lt, Lt = At
            }
            if (Lt !== tt)
              for (let ht = 0; ht < pt; ht++) tt[ht] = Lt[ht]
          } finally {
            At.fill(void 0, 0, pt)
          }
        }
      }
      static defaultTransparentSortCompare(tt, pt) {
        return tt._alphaIndex > pt._alphaIndex ? 1 : tt._alphaIndex < pt._alphaIndex ? -1 : et.backToFrontSortCompare(tt, pt)
      }
      static backToFrontSortCompare(tt, pt) {
        return tt._distanceToCamera < pt._distanceToCamera ? 1 : tt._distanceToCamera > pt._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(tt, pt) {
        return tt._distanceToCamera < pt._distanceToCamera ? -1 : tt._distanceToCamera > pt._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(tt, pt) {
        const ht = tt.getMesh(),
          Lt = pt.getMesh();
        return ht.material && Lt.material ? ht.material.uniqueId - Lt.material.uniqueId : ht.uniqueId - Lt.uniqueId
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
      dispatch(tt, pt, ht) {
        void 0 === pt && (pt = tt.getMesh()), void 0 === ht && (ht = tt.Jr()), null !== ht && void 0 !== ht && (ht.needAlphaBlendingForMesh(pt) ? this._transparentSubMeshes.push(tt) : ht.needAlphaTestingForMesh(pt) ? (ht.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(tt), this._alphaTestSubMeshes.push(tt)) : (ht.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(tt), this._opaqueSubMeshes.push(tt)), pt._renderingGroup = this, pt._edgesRenderer && pt.isEnabled() && pt.isVisible && pt._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(pt._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(tt) {
        this._spriteManagers.push(tt), this._empty = !1
      }
      dispatchParticles(tt) {
        this._particleSystems.push(tt), this._empty = !1
      }
      _renderParticles(tt) {
        if (0 === this._particleSystems.length) return;
        const pt = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let ht = 0; ht < this._particleSystems.length; ht++) {
          const Lt = this._particleSystems.data[ht];
          if (0 === (pt && pt.layerMask & Lt.layerMask)) continue;
          const Rt = Lt.emitter;
          Rt.position && tt && -1 === tt.indexOf(Rt) || this._scene._activeParticles.addCount(Lt.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const tt = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let pt = 0; pt < this._spriteManagers.length; pt++) {
          const ht = this._spriteManagers.data[pt];
          0 !== (tt && tt.layerMask & ht.layerMask) && ht.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    et._ZeroVector = Rt.s.Zero()
  },
  44993: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(44997);
    class Rt {}
    class At {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(tt) {
        this._disableDepthPrePass = tt;
        for (const pt of this._renderingGroups) pt.disableDepthPrePass = tt
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(tt) {
        tt !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = tt, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const tt of this._scene.meshes)
          if (tt.FX)
            for (const pt of tt.FX) pt._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const tt of this._scene.spriteManagers) tt._wasDispatched = !1;
        for (const tt of this._scene.eW) tt._wasDispatched = !1
      }
      constructor(tt) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new Rt, this._maintainStateBetweenFrames = !1, this._scene = tt;
        for (let pt = At.MIN_RENDERINGGROUPS; pt < At.MAX_RENDERINGGROUPS; pt++) this._autoClearDepthStencil[pt] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(tt) {
        const pt = tt || 0;
        return this._prepareRenderingGroup(pt), this._renderingGroups[pt]
      }
      _clearDepthStencilBuffer() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.Vr().clear(null, !1, tt, pt), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(tt, pt, ht, Lt) {
        let Rt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ut = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Gt = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          et = arguments.length > 8 ? arguments[8] : void 0,
          kt = arguments.length > 9 ? arguments[9] : void 0;
        const mt = this._renderingGroupInfo;
        mt.bK = this._scene, mt.camera = this._scene.activeCamera, mt.renderingManager = this;
        const Tt = kt ?? this._scene.spriteManagers;
        if (Tt && Lt)
          for (let At = 0; At < Tt.length; At++) {
            const tt = Tt[At];
            this.dispatchSprites(tt)
          }
        for (let Ot = At.MIN_RENDERINGGROUPS; Ot < At.MAX_RENDERINGGROUPS; Ot++) {
          this._depthStencilBufferAlreadyCleaned = Ot === At.MIN_RENDERINGGROUPS;
          const kt = this._renderingGroups[Ot];
          if (!kt || kt._empty) continue;
          const Tt = 1 << Ot;
          if (mt.renderingGroupId = Ot, this._scene.onBeforeRenderingGroupObservable.notifyObservers(mt, Tt), At.AUTOCLEAR) {
            const tt = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(Ot) : this._autoClearDepthStencil[Ot];
            tt && tt.autoClear && this._clearDepthStencilBuffer(tt.depth, tt.stencil)
          }
          for (let tt = 0, pt = this._scene._beforeRenderingGroupDrawStage; tt < pt.length; tt++) {
            pt[tt].action(Ot)
          }
          kt.render(tt, Lt, ht, pt, Rt, bt, Ut, Gt, et);
          for (let tt = 0, pt = this._scene._afterRenderingGroupDrawStage; tt < pt.length; tt++) {
            pt[tt].action(Ot)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(mt, Tt)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let tt = At.MIN_RENDERINGGROUPS; tt < At.MAX_RENDERINGGROUPS; tt++) {
            const pt = this._renderingGroups[tt];
            pt && pt.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let tt = At.MIN_RENDERINGGROUPS; tt < At.MAX_RENDERINGGROUPS; tt++) {
            const pt = this._renderingGroups[tt];
            pt && pt.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let tt = At.MIN_RENDERINGGROUPS; tt < At.MAX_RENDERINGGROUPS; tt++) {
          const pt = this._renderingGroups[tt];
          pt && pt.dispose()
        }
      }
      _prepareRenderingGroup(tt) {
        void 0 === this._renderingGroups[tt] && (this._renderingGroups[tt] = new Lt.e(tt, this._scene, this._customOpaqueSortCompareFn[tt], this._customAlphaTestSortCompareFn[tt], this._customTransparentSortCompareFn[tt]), this._renderingGroups[tt].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(tt) {
        this.maintainStateBetweenFrames && tt._wasDispatched || (tt._wasDispatched = !0, this.getRenderingGroup(tt.renderingGroupId).dispatchSprites(tt))
      }
      dispatchParticles(tt) {
        this.maintainStateBetweenFrames && tt._wasDispatched || (tt._wasDispatched = !0, this.getRenderingGroup(tt.renderingGroupId).dispatchParticles(tt))
      }
      dispatch(tt, pt, ht) {
        void 0 === pt && (pt = tt.getMesh()), this.maintainStateBetweenFrames && tt._wasDispatched || (tt._wasDispatched = !0, this.getRenderingGroup(pt.renderingGroupId).dispatch(tt, pt, ht))
      }
      setRenderingOrder(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[tt] = pt, this._customAlphaTestSortCompareFn[tt] = ht, this._customTransparentSortCompareFn[tt] = Lt, this._renderingGroups[tt]) {
          const pt = this._renderingGroups[tt];
          pt.opaqueSortCompareFn = this._customOpaqueSortCompareFn[tt], pt.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[tt], pt.transparentSortCompareFn = this._customTransparentSortCompareFn[tt]
        }
      }
      setRenderingAutoClearDepthStencil(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[tt] = {
          autoClear: pt,
          depth: ht,
          stencil: Lt
        }
      }
      getAutoClearDepthStencilSetup(tt) {
        return this._autoClearDepthStencil[tt]
      }
    }
    At.MAX_RENDERINGGROUPS = 4, At.MIN_RENDERINGGROUPS = 0, At.AUTOCLEAR = !0
  },
  44750: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    class Lt {
      constructor(tt) {
        this._supportBlendParametersPerTarget = tt, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(tt) {
        this.setAlphaBlend(tt)
      }
      setAlphaBlend(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[pt] !== tt && (tt ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[pt] = tt, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(tt, pt, ht, Lt) {
        this._blendConstants[0] === tt && this._blendConstants[1] === pt && this._blendConstants[2] === ht && this._blendConstants[3] === Lt || (this._blendConstants[0] = tt, this._blendConstants[1] = pt, this._blendConstants[2] = ht, this._blendConstants[3] = Lt, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(tt, pt, ht, Lt) {
        const Rt = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[Rt + 0] === tt && this._blendFunctionParameters[Rt + 1] === pt && this._blendFunctionParameters[Rt + 2] === ht && this._blendFunctionParameters[Rt + 3] === Lt || (this._blendFunctionParameters[Rt + 0] = tt, this._blendFunctionParameters[Rt + 1] = pt, this._blendFunctionParameters[Rt + 2] = ht, this._blendFunctionParameters[Rt + 3] = Lt, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(tt, pt) {
        const ht = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[ht + 0] === tt && this._blendEquationParameters[ht + 1] === pt || (this._blendEquationParameters[ht + 0] = tt, this._blendEquationParameters[ht + 1] = pt, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== pt && (this._numTargets = pt, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== ht && (this._blendDisabledTargetsMask = ht, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (tt.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === pt || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (pt > 1 && 0 !== ht && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & ht) ? tt.enable(tt.BLEND) : tt.disable(tt.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (tt.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (tt.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const Lt = tt;
        if (this._isAlphaBlendDirty) {
          for (let Rt = 0; Rt < pt; Rt++) {
            const pt = Rt < this._numTargetEnabled ? Rt : 0;
            this._alphaBlend[pt] && 0 === (ht & 1 << Rt) ? Lt.enableIndexed(tt.BLEND, Rt) : Lt.disableIndexed(tt.BLEND, Rt)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let tt = 0; tt < pt; tt++) {
            const pt = tt < this._numTargetEnabled ? 4 * tt : 0;
            Lt.blendFuncSeparateIndexed(tt, this._blendFunctionParameters[pt + 0], this._blendFunctionParameters[pt + 1], this._blendFunctionParameters[pt + 2], this._blendFunctionParameters[pt + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let tt = 0; tt < pt; tt++) {
            const pt = tt < this._numTargetEnabled ? 2 * tt : 0;
            Lt.blendEquationSeparateIndexed(tt, this._blendEquationParameters[pt + 0], this._blendEquationParameters[pt + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(tt, pt) {
        let ht = 32774;
        switch (tt) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, pt);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, pt);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, pt);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, pt);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, pt);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, pt);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, pt);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, pt);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, pt);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, pt);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, pt);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, pt);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, pt);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, pt);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, pt);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, pt);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, pt), ht = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, pt), ht = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, pt);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, pt)
        }
        this.setAlphaEquationParameters(ht, ht, pt)
      }
    }
  },
  45026: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    class Lt {}
    Lt._IsPickingAvailable = !1
  },
  44923: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => eh,
      g: () => Uh
    });
    var Lt = ht(44928),
      Rt = ht(44734),
      At = ht(44747),
      bt = ht(41258),
      Ut = ht(44943);
    class Gt {
      constructor() {
        this._count = 0, this._data = {}
      }
      Jw(tt) {
        this.clear(), tt.forEach(((tt, pt) => this.add(tt, pt)))
      }
      get(tt) {
        const pt = this._data[tt];
        if (void 0 !== pt) return pt
      }
      getOrAddWithFactory(tt, pt) {
        let ht = this.get(tt);
        return void 0 !== ht || (ht = pt(tt), ht && this.add(tt, ht)), ht
      }
      getOrAdd(tt, pt) {
        const ht = this.get(tt);
        return void 0 !== ht ? ht : (this.add(tt, pt), pt)
      }
      contains(tt) {
        return void 0 !== this._data[tt]
      }
      add(tt, pt) {
        return void 0 === this._data[tt] && (this._data[tt] = pt, ++this._count, !0)
      }
      set(tt, pt) {
        return void 0 !== this._data[tt] && (this._data[tt] = pt, !0)
      }
      getAndRemove(tt) {
        const pt = this.get(tt);
        return void 0 !== pt ? (delete this._data[tt], --this._count, pt) : null
      }
      remove(tt) {
        return !!this.contains(tt) && (delete this._data[tt], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(tt) {
        for (const pt in this._data) {
          tt(pt, this._data[pt])
        }
      }
      first(tt) {
        for (const pt in this._data) {
          const ht = tt(pt, this._data[pt]);
          if (ht) return ht
        }
        return null
      }
    }
    var et = ht(44863),
      kt = ht(41225),
      mt = ht(44946),
      Tt = ht(44968),
      Ot = ht(44971);
    class rt {
      constructor(tt, pt, ht, Lt, Rt, At) {
        this.source = tt, this.pointerX = pt, this.pointerY = ht, this.meshUnderPointer = Lt, this.sourceEvent = Rt, this.additionalData = At
      }
      static CreateNew(tt, pt, ht) {
        const Lt = tt.bJ();
        return new rt(tt, Lt.pointerX, Lt.pointerY, Lt.meshUnderPointer || tt, pt, ht)
      }
      static CreateNewFromSprite(tt, pt, ht, Lt) {
        return new rt(tt, pt.pointerX, pt.pointerY, pt.meshUnderPointer, ht, Lt)
      }
      static CreateNewFromScene(tt, pt) {
        return new rt(null, tt.pointerX, tt.pointerY, tt.meshUnderPointer, pt)
      }
      static CreateNewFromPrimitive(tt, pt, ht, Lt) {
        return new rt(tt, pt.x, pt.y, null, ht, Lt)
      }
    }
    var ft = ht(44987),
      Kt = ht(44990),
      it = ht(44993),
      qt = ht(45004),
      ot = ht(44708),
      It = ht(41251),
      Qt = ht(44716),
      Yt = ht(45013);
    class Bt {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const tt in Bt.Triggers)
          if (Object.prototype.hasOwnProperty.call(Bt.Triggers, tt)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const tt in Bt.Triggers)
          if (Object.prototype.hasOwnProperty.call(Bt.Triggers, tt)) {
            const pt = parseInt(tt);
            if (pt >= 1 && pt <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(tt) {
        for (const pt in Bt.Triggers)
          if (Object.prototype.hasOwnProperty.call(Bt.Triggers, pt)) {
            if (parseInt(pt) === tt) return !0
          } return !1
      }
    }
    Bt.Triggers = {};
    var Dt, Mt, Ct, jt, lt, Xt, st, dt = ht(45017);
    ! function(tt) {
      tt[tt.Generic = 0] = "Generic", tt[tt.Keyboard = 1] = "Keyboard", tt[tt.Mouse = 2] = "Mouse", tt[tt.Touch = 3] = "Touch", tt[tt.DualShock = 4] = "DualShock", tt[tt.Xbox = 5] = "Xbox", tt[tt.Switch = 6] = "Switch", tt[tt.DualSense = 7] = "DualSense"
    }(Dt || (Dt = {})),
    function(tt) {
      tt[tt.Horizontal = 0] = "Horizontal", tt[tt.Vertical = 1] = "Vertical", tt[tt.LeftClick = 2] = "LeftClick", tt[tt.MiddleClick = 3] = "MiddleClick", tt[tt.RightClick = 4] = "RightClick", tt[tt.BrowserBack = 5] = "BrowserBack", tt[tt.BrowserForward = 6] = "BrowserForward", tt[tt.MouseWheelX = 7] = "MouseWheelX", tt[tt.MouseWheelY = 8] = "MouseWheelY", tt[tt.MouseWheelZ = 9] = "MouseWheelZ", tt[tt.Move = 12] = "Move"
    }(Mt || (Mt = {})),
    function(tt) {
      tt[tt.Horizontal = 0] = "Horizontal", tt[tt.Vertical = 1] = "Vertical", tt[tt.LeftClick = 2] = "LeftClick", tt[tt.MiddleClick = 3] = "MiddleClick", tt[tt.RightClick = 4] = "RightClick", tt[tt.BrowserBack = 5] = "BrowserBack", tt[tt.BrowserForward = 6] = "BrowserForward", tt[tt.MouseWheelX = 7] = "MouseWheelX", tt[tt.MouseWheelY = 8] = "MouseWheelY", tt[tt.MouseWheelZ = 9] = "MouseWheelZ", tt[tt.DeltaHorizontal = 10] = "DeltaHorizontal", tt[tt.DeltaVertical = 11] = "DeltaVertical"
    }(Ct || (Ct = {})),
    function(tt) {
      tt[tt.Cross = 0] = "Cross", tt[tt.Circle = 1] = "Circle", tt[tt.Square = 2] = "Square", tt[tt.Triangle = 3] = "Triangle", tt[tt.L1 = 4] = "L1", tt[tt.R1 = 5] = "R1", tt[tt.L2 = 6] = "L2", tt[tt.R2 = 7] = "R2", tt[tt.Share = 8] = "Share", tt[tt.Options = 9] = "Options", tt[tt.L3 = 10] = "L3", tt[tt.R3 = 11] = "R3", tt[tt.DPadUp = 12] = "DPadUp", tt[tt.DPadDown = 13] = "DPadDown", tt[tt.DPadLeft = 14] = "DPadLeft", tt[tt.DPadRight = 15] = "DPadRight", tt[tt.Home = 16] = "Home", tt[tt.TouchPad = 17] = "TouchPad", tt[tt.LStickXAxis = 18] = "LStickXAxis", tt[tt.LStickYAxis = 19] = "LStickYAxis", tt[tt.RStickXAxis = 20] = "RStickXAxis", tt[tt.RStickYAxis = 21] = "RStickYAxis"
    }(jt || (jt = {})),
    function(tt) {
      tt[tt.Cross = 0] = "Cross", tt[tt.Circle = 1] = "Circle", tt[tt.Square = 2] = "Square", tt[tt.Triangle = 3] = "Triangle", tt[tt.L1 = 4] = "L1", tt[tt.R1 = 5] = "R1", tt[tt.L2 = 6] = "L2", tt[tt.R2 = 7] = "R2", tt[tt.Create = 8] = "Create", tt[tt.Options = 9] = "Options", tt[tt.L3 = 10] = "L3", tt[tt.R3 = 11] = "R3", tt[tt.DPadUp = 12] = "DPadUp", tt[tt.DPadDown = 13] = "DPadDown", tt[tt.DPadLeft = 14] = "DPadLeft", tt[tt.DPadRight = 15] = "DPadRight", tt[tt.Home = 16] = "Home", tt[tt.TouchPad = 17] = "TouchPad", tt[tt.LStickXAxis = 18] = "LStickXAxis", tt[tt.LStickYAxis = 19] = "LStickYAxis", tt[tt.RStickXAxis = 20] = "RStickXAxis", tt[tt.RStickYAxis = 21] = "RStickYAxis"
    }(lt || (lt = {})),
    function(tt) {
      tt[tt.A = 0] = "A", tt[tt.B = 1] = "B", tt[tt.X = 2] = "X", tt[tt.Y = 3] = "Y", tt[tt.LB = 4] = "LB", tt[tt.RB = 5] = "RB", tt[tt.LT = 6] = "LT", tt[tt.RT = 7] = "RT", tt[tt.Back = 8] = "Back", tt[tt.Start = 9] = "Start", tt[tt.LS = 10] = "LS", tt[tt.RS = 11] = "RS", tt[tt.DPadUp = 12] = "DPadUp", tt[tt.DPadDown = 13] = "DPadDown", tt[tt.DPadLeft = 14] = "DPadLeft", tt[tt.DPadRight = 15] = "DPadRight", tt[tt.Home = 16] = "Home", tt[tt.LStickXAxis = 17] = "LStickXAxis", tt[tt.LStickYAxis = 18] = "LStickYAxis", tt[tt.RStickXAxis = 19] = "RStickXAxis", tt[tt.RStickYAxis = 20] = "RStickYAxis"
    }(Xt || (Xt = {})),
    function(tt) {
      tt[tt.B = 0] = "B", tt[tt.A = 1] = "A", tt[tt.Y = 2] = "Y", tt[tt.X = 3] = "X", tt[tt.L = 4] = "L", tt[tt.R = 5] = "R", tt[tt.ZL = 6] = "ZL", tt[tt.ZR = 7] = "ZR", tt[tt.Minus = 8] = "Minus", tt[tt.Plus = 9] = "Plus", tt[tt.LS = 10] = "LS", tt[tt.RS = 11] = "RS", tt[tt.DPadUp = 12] = "DPadUp", tt[tt.DPadDown = 13] = "DPadDown", tt[tt.DPadLeft = 14] = "DPadLeft", tt[tt.DPadRight = 15] = "DPadRight", tt[tt.Home = 16] = "Home", tt[tt.Capture = 17] = "Capture", tt[tt.LStickXAxis = 18] = "LStickXAxis", tt[tt.LStickYAxis = 19] = "LStickYAxis", tt[tt.RStickXAxis = 20] = "RStickXAxis", tt[tt.RStickYAxis = 21] = "RStickYAxis"
    }(st || (st = {}));
    var Wt = ht(45023);
    class ut {
      static CreateDeviceEvent(tt, pt, ht, Lt, Rt, At, bt) {
        switch (tt) {
          case Dt.Keyboard:
            return this._CreateKeyboardEvent(ht, Lt, Rt, At);
          case Dt.Mouse:
            if (ht === Mt.MouseWheelX || ht === Mt.MouseWheelY || ht === Mt.MouseWheelZ) return this._CreateWheelEvent(tt, pt, ht, Lt, Rt, At);
          case Dt.Touch:
            return this._CreatePointerEvent(tt, pt, ht, Lt, Rt, At, bt);
          default:
            throw `Unable to generate event for device ${Dt[tt]}`
        }
      }
      static _CreatePointerEvent(tt, pt, ht, Lt, Rt, At, bt) {
        const Ut = this._CreateMouseEvent(tt, pt, ht, Lt, Rt, At);
        tt === Dt.Mouse ? (Ut.deviceType = Dt.Mouse, Ut.pointerId = 1, Ut.pointerType = "mouse") : (Ut.deviceType = Dt.Touch, Ut.pointerId = bt ?? pt, Ut.pointerType = "touch");
        let Gt = 0;
        return Gt += Rt.pollInput(tt, pt, Mt.LeftClick), Gt += 2 * Rt.pollInput(tt, pt, Mt.RightClick), Gt += 4 * Rt.pollInput(tt, pt, Mt.MiddleClick), Ut.buttons = Gt, ht === Mt.Move ? Ut.type = "pointermove" : ht >= Mt.LeftClick && ht <= Mt.RightClick && (Ut.type = 1 === Lt ? "pointerdown" : "pointerup", Ut.button = ht - 2), Ut
      }
      static _CreateWheelEvent(tt, pt, ht, Lt, Rt, At) {
        const bt = this._CreateMouseEvent(tt, pt, ht, Lt, Rt, At);
        switch (bt.pointerId = 1, bt.type = "wheel", bt.deltaMode = Wt.c.DOM_DELTA_PIXEL, bt.deltaX = 0, bt.deltaY = 0, bt.deltaZ = 0, ht) {
          case Mt.MouseWheelX:
            bt.deltaX = Lt;
            break;
          case Mt.MouseWheelY:
            bt.deltaY = Lt;
            break;
          case Mt.MouseWheelZ:
            bt.deltaZ = Lt
        }
        return bt
      }
      static _CreateMouseEvent(tt, pt, ht, Lt, Rt, At) {
        const bt = this._CreateEvent(At),
          Ut = Rt.pollInput(tt, pt, Mt.Horizontal),
          Gt = Rt.pollInput(tt, pt, Mt.Vertical);
        return At ? (bt.movementX = 0, bt.movementY = 0, bt.offsetX = bt.movementX - At.getBoundingClientRect().x, bt.offsetY = bt.movementY - At.getBoundingClientRect().y) : (bt.movementX = Rt.pollInput(tt, pt, 10), bt.movementY = Rt.pollInput(tt, pt, 11), bt.offsetX = 0, bt.offsetY = 0), this._CheckNonCharacterKeys(bt, Rt), bt.clientX = Ut, bt.clientY = Gt, bt.x = Ut, bt.y = Gt, bt.deviceType = tt, bt.deviceSlot = pt, bt.inputIndex = ht, bt
      }
      static _CreateKeyboardEvent(tt, pt, ht, Lt) {
        const Rt = this._CreateEvent(Lt);
        return this._CheckNonCharacterKeys(Rt, ht), Rt.deviceType = Dt.Keyboard, Rt.deviceSlot = 0, Rt.inputIndex = tt, Rt.type = 1 === pt ? "keydown" : "keyup", Rt.key = String.fromCharCode(tt), Rt.keyCode = tt, Rt
      }
      static _CheckNonCharacterKeys(tt, pt) {
        const ht = pt.isDeviceAvailable(Dt.Keyboard),
          Lt = ht && 1 === pt.pollInput(Dt.Keyboard, 0, 18),
          Rt = ht && 1 === pt.pollInput(Dt.Keyboard, 0, 17),
          At = ht && (1 === pt.pollInput(Dt.Keyboard, 0, 91) || 1 === pt.pollInput(Dt.Keyboard, 0, 92) || 1 === pt.pollInput(Dt.Keyboard, 0, 93)),
          bt = ht && 1 === pt.pollInput(Dt.Keyboard, 0, 16);
        tt.altKey = Lt, tt.ctrlKey = Rt, tt.metaKey = At, tt.shiftKey = bt
      }
      static _CreateEvent(tt) {
        const pt = {
          preventDefault: () => {}
        };
        return pt.target = tt, pt
      }
    }
    class Pt {
      constructor(tt, pt, ht) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(tt, pt, ((tt, pt, Lt, Rt) => {
          const At = ut.CreateDeviceEvent(tt, pt, Lt, Rt, this);
          ht(tt, pt, At)
        })) : this._createDummyNativeInput()
      }
      pollInput(tt, pt, ht) {
        return this._nativeInput.pollInput(tt, pt, ht)
      }
      isDeviceAvailable(tt) {
        return tt === Dt.Mouse || tt === Dt.Touch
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
    const gt = Object.keys(Mt).length / 2;
    class Ft {
      constructor(tt, pt, ht, Rt) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = Lt.j.IsSafari(), this._usingMacOs = (0, ot.j)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = tt => {}, this._keyboardUpEvent = tt => {}, this._keyboardBlurEvent = tt => {}, this._pointerMoveEvent = tt => {}, this._pointerDownEvent = tt => {}, this._pointerUpEvent = tt => {}, this._pointerCancelEvent = tt => {}, this._pointerCancelTouch = tt => {}, this._pointerLeaveEvent = tt => {}, this._pointerWheelEvent = tt => {}, this._pointerBlurEvent = tt => {}, this._pointerMacOsChromeOutEvent = tt => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, ot.j)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, ot.j)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = tt => {}, this._gamepadDisconnectedEvent = tt => {}, this._eventPrefix = Lt.j.GetPointerPrefix(tt), this._engine = tt, this._onDeviceConnected = pt, this._onDeviceDisconnected = ht, this._onInputChanged = Rt, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(tt, pt, ht) {
        const Rt = this._inputs[tt][pt];
        if (!Rt) throw `Unable to find device ${Dt[tt]}`;
        tt >= Dt.DualShock && tt <= Dt.DualSense && this._updateDevice(tt, pt, ht);
        const At = Rt[ht];
        if (void 0 === At) throw `Unable to find input ${ht} for device ${Dt[tt]} in slot ${pt}`;
        return ht === Mt.Move && Lt.j.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), At
      }
      isDeviceAvailable(tt) {
        return void 0 !== this._inputs[tt]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const tt = this?._engine.getInputElement();
        if (tt && (!this._eventsAttached || this._elementToAttachTo !== tt)) {
          if (this._disableEvents(), this._inputs)
            for (const tt of this._inputs)
              if (tt)
                for (const pt in tt) {
                  const ht = tt[+pt];
                  if (ht)
                    for (let tt = 0; tt < ht.length; tt++) ht[tt] = 0
                }
          this._elementToAttachTo = tt, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const tt = navigator.getGamepads();
          for (const pt of tt) pt && this._addGamePad(pt)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(Dt.Mouse, 0, 0, 0)
      }
      _addGamePad(tt) {
        const pt = this._getGamepadDeviceType(tt.id),
          ht = tt.index;
        this._gamepads = this._gamepads || new Array(tt.index + 1), this._registerDevice(pt, ht, tt.buttons.length + tt.axes.length), this._gamepads[ht] = pt
      }
      _addPointerDevice(tt, pt, ht, Lt) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(tt, pt, gt);
        const Rt = this._inputs[tt][pt];
        Rt[0] = ht, Rt[1] = Lt
      }
      _registerDevice(tt, pt, ht) {
        if (void 0 === pt) throw `Unable to register device ${Dt[tt]} to undefined slot.`;
        if (this._inputs[tt] || (this._inputs[tt] = {}), !this._inputs[tt][pt]) {
          const Lt = new Array(ht);
          Lt.fill(0), this._inputs[tt][pt] = Lt, this._onDeviceConnected(tt, pt)
        }
      }
      _unregisterDevice(tt, pt) {
        this._inputs[tt][pt] && (delete this._inputs[tt][pt], this._onDeviceDisconnected(tt, pt))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = tt => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Dt.Keyboard, 0, 255));
          const pt = this._inputs[Dt.Keyboard][0];
          if (pt) {
            pt[tt.keyCode] = 1;
            const ht = tt;
            ht.inputIndex = tt.keyCode, this._usingMacOs && tt.metaKey && "Meta" !== tt.key && (this._metaKeys.includes(tt.keyCode) || this._metaKeys.push(tt.keyCode)), this._onInputChanged(Dt.Keyboard, 0, ht)
          }
        }, this._keyboardUpEvent = tt => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Dt.Keyboard, 0, 255));
          const pt = this._inputs[Dt.Keyboard][0];
          if (pt) {
            pt[tt.keyCode] = 0;
            const ht = tt;
            if (ht.inputIndex = tt.keyCode, this._usingMacOs && "Meta" === tt.key && this._metaKeys.length > 0) {
              for (const tt of this._metaKeys) {
                const ht = ut.CreateDeviceEvent(Dt.Keyboard, 0, tt, 0, this, this._elementToAttachTo);
                pt[tt] = 0, this._onInputChanged(Dt.Keyboard, 0, ht)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(Dt.Keyboard, 0, ht)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const tt = this._inputs[Dt.Keyboard][0];
            for (let pt = 0; pt < tt.length; pt++)
              if (0 !== tt[pt]) {
                tt[pt] = 0;
                const ht = ut.CreateDeviceEvent(Dt.Keyboard, 0, pt, 0, this, this._elementToAttachTo);
                this._onInputChanged(Dt.Keyboard, 0, ht)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, ot.j)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let Lt = 0; Lt < this._maxTouchPoints; Lt++) this._activeTouchIds[Lt] = -1;
        this._pointerMoveEvent = tt => {
          const pt = this._getPointerType(tt);
          let ht = pt === Dt.Mouse ? 0 : this._activeTouchIds.indexOf(tt.pointerId);
          if (pt === Dt.Touch && -1 === ht) {
            if (0 === tt.buttons) return;
            const Rt = this._activeTouchIds.indexOf(-1);
            if (!(Rt >= 0)) return void Lt.j.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            ht = Rt, this._activeTouchIds[Rt] = tt.pointerId, this._onDeviceConnected(pt, ht)
          }
          this._inputs[pt] || (this._inputs[pt] = {}), this._inputs[pt][ht] || this._addPointerDevice(pt, ht, tt.clientX, tt.clientY);
          const Rt = this._inputs[pt][ht];
          if (Rt) {
            const Lt = tt;
            Lt.inputIndex = Mt.Move, Rt[Mt.Horizontal] = tt.clientX, Rt[Mt.Vertical] = tt.clientY, pt === Dt.Touch && 0 === Rt[Mt.LeftClick] && (Rt[Mt.LeftClick] = 1), void 0 === tt.pointerId && (tt.pointerId = this._mouseId), this._onInputChanged(pt, ht, Lt), this._usingSafari || -1 === tt.button || (Lt.inputIndex = tt.button + 2, Rt[tt.button + 2] = Rt[tt.button + 2] ? 0 : 1, this._onInputChanged(pt, ht, Lt))
          }
        }, this._pointerDownEvent = tt => {
          const pt = this._getPointerType(tt);
          let ht = pt === Dt.Mouse ? 0 : tt.pointerId;
          if (pt === Dt.Touch) {
            let pt = this._activeTouchIds.indexOf(tt.pointerId);
            if (-1 === pt && (pt = this._activeTouchIds.indexOf(-1)), !(pt >= 0)) return void Lt.j.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            ht = pt, this._activeTouchIds[pt] = tt.pointerId
          }
          this._inputs[pt] || (this._inputs[pt] = {}), this._inputs[pt][ht] ? pt === Dt.Touch && this._onDeviceConnected(pt, ht) : this._addPointerDevice(pt, ht, tt.clientX, tt.clientY);
          const Rt = this._inputs[pt][ht];
          if (Rt) {
            const Lt = Rt[Mt.Horizontal],
              bt = Rt[Mt.Vertical];
            if (pt === Dt.Mouse) {
              if (void 0 === tt.pointerId && (tt.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (At) {}
            } else if (tt.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(tt.pointerId)
            } catch (At) {}
            Rt[Mt.Horizontal] = tt.clientX, Rt[Mt.Vertical] = tt.clientY, Rt[tt.button + 2] = 1;
            const Ut = tt;
            Ut.inputIndex = tt.button + 2, this._onInputChanged(pt, ht, Ut), Lt === tt.clientX && bt === tt.clientY || (Ut.inputIndex = Mt.Move, this._onInputChanged(pt, ht, Ut))
          }
        }, this._pointerUpEvent = tt => {
          const pt = this._getPointerType(tt),
            ht = pt === Dt.Mouse ? 0 : this._activeTouchIds.indexOf(tt.pointerId);
          if (pt === Dt.Touch) {
            if (-1 === ht) return;
            this._activeTouchIds[ht] = -1
          }
          const Lt = this._inputs[pt]?.[ht];
          let Rt = tt.button,
            At = Lt && 0 !== Lt[Rt + 2];
          if (!At && this._isUsingFirefox && this._usingMacOs && Lt && (Rt = 2 === Rt ? 0 : 2, At = 0 !== Lt[Rt + 2]), At) {
            const At = Lt[Mt.Horizontal],
              bt = Lt[Mt.Vertical];
            Lt[Mt.Horizontal] = tt.clientX, Lt[Mt.Vertical] = tt.clientY, Lt[Rt + 2] = 0;
            const Ut = tt;
            void 0 === tt.pointerId && (tt.pointerId = this._mouseId), At === tt.clientX && bt === tt.clientY || (Ut.inputIndex = Mt.Move, this._onInputChanged(pt, ht, Ut)), Ut.inputIndex = Rt + 2, pt === Dt.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : tt.pointerId && this._elementToAttachTo.hasPointerCapture?.(tt.pointerId) && this._elementToAttachTo.releasePointerCapture(tt.pointerId), this._onInputChanged(pt, ht, Ut), pt === Dt.Touch && this._onDeviceDisconnected(pt, ht)
          }
        }, this._pointerCancelTouch = tt => {
          const pt = this._activeTouchIds.indexOf(tt);
          if (-1 === pt) return;
          this._elementToAttachTo.hasPointerCapture?.(tt) && this._elementToAttachTo.releasePointerCapture(tt), this._inputs[Dt.Touch][pt][Mt.LeftClick] = 0;
          const ht = ut.CreateDeviceEvent(Dt.Touch, pt, Mt.LeftClick, 0, this, this._elementToAttachTo, tt);
          this._onInputChanged(Dt.Touch, pt, ht), this._activeTouchIds[pt] = -1, this._onDeviceDisconnected(Dt.Touch, pt)
        }, this._pointerCancelEvent = tt => {
          if ("mouse" === tt.pointerType) {
            const tt = this._inputs[Dt.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let pt = Mt.LeftClick; pt <= Mt.BrowserForward; pt++)
              if (1 === tt[pt]) {
                tt[pt] = 0;
                const ht = ut.CreateDeviceEvent(Dt.Mouse, 0, pt, 0, this, this._elementToAttachTo);
                this._onInputChanged(Dt.Mouse, 0, ht)
              }
          } else this._pointerCancelTouch(tt.pointerId)
        }, this._pointerLeaveEvent = tt => {
          "pen" === tt.pointerType && this._pointerCancelTouch(tt.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let tt = !1;
        const pt = function() {};
        try {
          const ht = Object.defineProperty({}, "passive", {
            get: function() {
              tt = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", pt, ht), this._elementToAttachTo.removeEventListener("test", pt, ht)
        } catch (ht) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(Dt.Mouse)) {
            const tt = this._inputs[Dt.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let pt = Mt.LeftClick; pt <= Mt.BrowserForward; pt++)
              if (1 === tt[pt]) {
                tt[pt] = 0;
                const ht = ut.CreateDeviceEvent(Dt.Mouse, 0, pt, 0, this, this._elementToAttachTo);
                this._onInputChanged(Dt.Mouse, 0, ht)
              }
          }
          if (this.isDeviceAvailable(Dt.Touch)) {
            const tt = this._inputs[Dt.Touch];
            for (let pt = 0; pt < this._activeTouchIds.length; pt++) {
              const ht = this._activeTouchIds[pt];
              if (this._elementToAttachTo.hasPointerCapture?.(ht) && this._elementToAttachTo.releasePointerCapture(ht), -1 !== ht && 1 === tt[pt]?.[Mt.LeftClick]) {
                tt[pt][Mt.LeftClick] = 0;
                const Lt = ut.CreateDeviceEvent(Dt.Touch, pt, Mt.LeftClick, 0, this, this._elementToAttachTo, ht);
                this._onInputChanged(Dt.Touch, pt, Lt), this._activeTouchIds[pt] = -1, this._onDeviceDisconnected(Dt.Touch, pt)
              }
            }
          }
        }, this._pointerWheelEvent = tt => {
          const pt = Dt.Mouse;
          this._inputs[pt] || (this._inputs[pt] = []), this._inputs[pt][0] || (this._pointerActive = !0, this._registerDevice(pt, 0, gt));
          const ht = this._inputs[pt][0];
          if (ht) {
            ht[Mt.MouseWheelX] = tt.deltaX || 0, ht[Mt.MouseWheelY] = tt.deltaY || tt.wheelDelta || 0, ht[Mt.MouseWheelZ] = tt.deltaZ || 0;
            const Lt = tt;
            void 0 === tt.pointerId && (tt.pointerId = this._mouseId), 0 !== ht[Mt.MouseWheelX] && (Lt.inputIndex = Mt.MouseWheelX, this._onInputChanged(pt, 0, Lt)), 0 !== ht[Mt.MouseWheelY] && (Lt.inputIndex = Mt.MouseWheelY, this._onInputChanged(pt, 0, Lt)), 0 !== ht[Mt.MouseWheelZ] && (Lt.inputIndex = Mt.MouseWheelZ, this._onInputChanged(pt, 0, Lt))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = tt => {
          tt.buttons > 1 && this._pointerCancelEvent(tt)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!tt && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(Dt.Mouse)) {
            const tt = this._inputs[Dt.Mouse][0];
            tt[Mt.MouseWheelX] = 0, tt[Mt.MouseWheelY] = 0, tt[Mt.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = tt => {
          this._addGamePad(tt.gamepad)
        }, this._gamepadDisconnectedEvent = tt => {
          if (this._gamepads) {
            const pt = this._getGamepadDeviceType(tt.gamepad.id),
              ht = tt.gamepad.index;
            this._unregisterDevice(pt, ht), delete this._gamepads[ht]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(tt, pt, ht) {
        const Lt = navigator.getGamepads()[pt];
        if (Lt && tt === this._gamepads[pt]) {
          const Rt = this._inputs[tt][pt];
          ht >= Lt.buttons.length ? Rt[ht] = Lt.axes[ht - Lt.buttons.length].valueOf() : Rt[ht] = Lt.buttons[ht].value
        }
      }
      _getGamepadDeviceType(tt) {
        return -1 !== tt.indexOf("054c") ? -1 !== tt.indexOf("0ce6") ? Dt.DualSense : Dt.DualShock : -1 !== tt.indexOf("Xbox One") || -1 !== tt.search("Xbox 360") || -1 !== tt.search("xinput") || -1 !== tt.indexOf("045e") && -1 === tt.indexOf("Surface Dock") ? Dt.Xbox : -1 !== tt.indexOf("057e") ? Dt.Switch : Dt.Generic
      }
      _getPointerType(tt) {
        let pt = Dt.Mouse;
        return ("touch" === tt.pointerType || "pen" === tt.pointerType || tt.touches) && (pt = Dt.Touch), pt
      }
    }
    class nt {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = pt, this.deviceSlot = ht, this.onInputChangedObservable = new bt.c, this._deviceInputSystem = tt
      }
      getInput(tt) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, tt)
      }
    }
    class vt {
      constructor(tt) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = tt => {
          for (let pt = 0; pt < this._devices.length; pt++) {
            const ht = this._devices[pt];
            for (const Lt in ht) {
              const ht = +Lt;
              tt._addDevice(new nt(this._deviceInputSystem, pt, ht))
            }
          }
          this._registeredManagers.push(tt)
        }, this.unregisterManager = tt => {
          const pt = this._registeredManagers.indexOf(tt);
          pt > -1 && this._registeredManagers.splice(pt, 1)
        };
        const pt = Object.keys(Dt).length / 2;
        this._devices = new Array(pt);
        const ht = (tt, pt) => {
            this._devices[tt] || (this._devices[tt] = new Array), this._devices[tt][pt] || (this._devices[tt][pt] = pt);
            for (const ht of this._registeredManagers) {
              const Lt = new nt(this._deviceInputSystem, tt, pt);
              ht._addDevice(Lt)
            }
          },
          Lt = (tt, pt) => {
            this._devices[tt]?.[pt] && delete this._devices[tt][pt];
            for (const ht of this._registeredManagers) ht._removeDevice(tt, pt)
          },
          Rt = (tt, pt, ht) => {
            if (ht)
              for (const Lt of this._registeredManagers) Lt._onInputChanged(tt, pt, ht)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new Pt(ht, Lt, Rt) : this._deviceInputSystem = new Ft(tt, ht, Lt, Rt)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class Zt {
      getDeviceSource(tt, pt) {
        if (void 0 === pt) {
          if (void 0 === this._firstDevice[tt]) return null;
          pt = this._firstDevice[tt]
        }
        return this._devices[tt] && void 0 !== this._devices[tt][pt] ? this._devices[tt][pt] : null
      }
      getDeviceSources(tt) {
        return this._devices[tt] ? this._devices[tt].filter((tt => !!tt)) : []
      }
      constructor(tt) {
        const pt = Object.keys(Dt).length / 2;
        this._devices = new Array(pt), this._firstDevice = new Array(pt), this._engine = tt, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new vt(tt)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new bt.c((tt => {
          for (const pt of this._devices)
            if (pt)
              for (const ht of pt) ht && this.onDeviceConnectedObservable.notifyObserver(tt, ht)
        })), this.onDeviceDisconnectedObservable = new bt.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = tt.iJ.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.iJ.remove(this._onDisposeObserver)
      }
      _addDevice(tt) {
        this._devices[tt.deviceType] || (this._devices[tt.deviceType] = []), this._devices[tt.deviceType][tt.deviceSlot] || (this._devices[tt.deviceType][tt.deviceSlot] = tt, this._updateFirstDevices(tt.deviceType)), this.onDeviceConnectedObservable.notifyObservers(tt)
      }
      _removeDevice(tt, pt) {
        const ht = this._devices[tt]?.[pt];
        this.onDeviceDisconnectedObservable.notifyObservers(ht), this._devices[tt]?.[pt] && delete this._devices[tt][pt], this._updateFirstDevices(tt)
      }
      _onInputChanged(tt, pt, ht) {
        this._devices[tt]?.[pt]?.onInputChangedObservable.notifyObservers(ht)
      }
      _updateFirstDevices(tt) {
        switch (tt) {
          case Dt.Keyboard:
          case Dt.Mouse:
            this._firstDevice[tt] = 0;
            break;
          case Dt.Touch:
          case Dt.DualSense:
          case Dt.DualShock:
          case Dt.Xbox:
          case Dt.Switch:
          case Dt.Generic: {
            delete this._firstDevice[tt];
            const pt = this._devices[tt];
            if (pt)
              for (let ht = 0; ht < pt.length; ht++)
                if (pt[ht]) {
                  this._firstDevice[tt] = ht;
                  break
                } break
          }
        }
      }
    }
    var yt = ht(45026);
    class Nt {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get Kb() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(tt) {
        this._singleClick = tt
      }
      set Kb(tt) {
        this._doubleClick = tt
      }
      set hasSwiped(tt) {
        this._hasSwiped = tt
      }
      set ignore(tt) {
        this._ignore = tt
      }
    }
    class wt {
      constructor(tt) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new kt.p(0, 0), this._previousStartingPointerPosition = new kt.p(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = tt || It.d.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(tt) {
        return this._meshUnderPointerId[tt] || null
      }
      get unTranslatedPointer() {
        return new kt.p(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(tt) {
        this._pointerX = tt
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(tt) {
        this._pointerY = tt
      }
      _updatePointerPosition(tt) {
        const pt = this._scene.Vr().getInputElementClientRect();
        pt && (this._pointerX = tt.clientX - pt.left, this._pointerY = tt.clientY - pt.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(tt, pt) {
        const ht = this._scene,
          Lt = ht.Vr(),
          Rt = Lt.getInputElement();
        Rt && (Rt.tabIndex = Lt.canvasTabIndex, ht.doNotHandleCursors || (Rt.style.cursor = ht.defaultCursor)), this._setCursorAndPointerOverMesh(tt, pt, ht);
        for (const Ut of ht._pointerMoveStage) {
          tt = tt || this._pickMove(pt);
          const ht = !!tt?.pickedMesh;
          tt = Ut.action(this._unTranslatedPointerX, this._unTranslatedPointerY, tt, ht, Rt)
        }
        const At = pt.inputIndex >= Mt.MouseWheelX && pt.inputIndex <= Mt.MouseWheelZ ? Yt.b.POINTERWHEEL : Yt.b.POINTERMOVE;
        let bt;
        ht.onPointerMove && (tt = tt || this._pickMove(pt), ht.onPointerMove(pt, tt, At)), tt ? (bt = new Yt.f(At, pt, tt), this._setRayOnPointerInfo(tt, pt)) : (bt = new Yt.f(At, pt, null, this), this._movePointerInfo = bt), ht.onPointerObservable.hasObservers() && ht.onPointerObservable.notifyObservers(bt, At)
      }
      _setRayOnPointerInfo(tt, pt) {
        const ht = this._scene;
        tt && yt.c._IsPickingAvailable && (tt.ray || (tt.ray = ht.createPickingRay(pt.offsetX, pt.offsetY, kt.c.Identity(), ht.activeCamera)))
      }
      _addCameraPointerObserver(tt, pt) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(tt, pt)
      }
      _removeCameraPointerObserver(tt) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(tt)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(tt, pt, ht) {
        const Lt = this._scene,
          Rt = new Yt.d(ht, pt, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return tt && (Rt.originalPickingInfo = tt, Rt.ray = tt.ray, "xr-near" === pt.pointerType && tt.originMesh && (Rt.nearInteractionPickingInfo = tt)), Lt.onPrePointerObservable.notifyObservers(Rt, ht), !!Rt.skipOnPointerObservable
      }
      _pickMove(tt) {
        const pt = this._scene,
          ht = pt.BO(this._unTranslatedPointerX, this._unTranslatedPointerY, pt.pointerMovePredicate, pt.pointerMoveFastCheck, pt.cameraToUseForPointers, pt.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(ht, tt, pt), ht
      }
      _updateMeshUnderPointer() {
        const tt = this._scene;
        if (!tt.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || tt.skipPointerMovePicking || !tt.cameraToUseForPointers && !tt.activeCamera) return;
        this._ensurePointerMovePredicate();
        const pt = this._pointerX,
          ht = this._pointerY,
          Lt = this._unTranslatedPointerX,
          Rt = this._unTranslatedPointerY;
        for (const At of this._latestPointerMoveEvents.values()) this._pointerX = At.pointerX, this._pointerY = At.pointerY, this._unTranslatedPointerX = At.unTranslatedPointerX, this._unTranslatedPointerY = At.unTranslatedPointerY, this._pickMove(At.event);
        this._pointerX = pt, this._pointerY = ht, this._unTranslatedPointerX = Lt, this._unTranslatedPointerY = Rt
      }
      _ensurePointerMovePredicate() {
        const tt = this._scene;
        tt.pointerMovePredicate || (tt.pointerMovePredicate = pt => (pt._isPointerMovePickable ?? pt.GK) && pt.isVisible && pt.isReady() && pt.isEnabled() && (pt.enablePointerMoveEvents || tt.constantlyUpdateMeshUnderPointer || null !== pt._getActionManagerForTrigger()) && (!tt.cameraToUseForPointers || 0 !== (tt.cameraToUseForPointers.layerMask & pt.layerMask)))
      }
      _setCursorAndPointerOverMesh(tt, pt, ht) {
        const Lt = ht.Vr().getInputElement();
        if (tt?.pickedMesh) {
          if (this.setPointerOverMesh(tt.pickedMesh, pt.pointerId, tt, pt), !ht.doNotHandleCursors && Lt && this._pointerOverMesh) {
            const tt = this._pointerOverMesh._getActionManagerForTrigger();
            tt && tt.hasPointerTriggers && (Lt.style.cursor = tt.hoverCursor || ht.hoverCursor)
          }
        } else this.setPointerOverMesh(null, pt.pointerId, tt, pt)
      }
      simulatePointerMove(tt, pt) {
        const ht = new PointerEvent("pointermove", pt);
        ht.inputIndex = Mt.Move, this._checkPrePointerObservable(tt, ht, Yt.b.POINTERMOVE) || this._processPointerMove(tt, ht)
      }
      simulatePointerDown(tt, pt) {
        const ht = new PointerEvent("pointerdown", pt);
        ht.inputIndex = ht.button + 2, this._checkPrePointerObservable(tt, ht, Yt.b.POINTERDOWN) || this._processPointerDown(tt, ht)
      }
      _processPointerDown(tt, pt) {
        const ht = this._scene;
        if (tt?.pickedMesh) {
          this._pickedDownMesh = tt.pickedMesh;
          const Lt = tt.pickedMesh._getActionManagerForTrigger();
          if (Lt) {
            if (Lt.hasPickTriggers) switch (Lt.processTrigger(5, new rt(tt.pickedMesh, ht.pointerX, ht.pointerY, tt.pickedMesh, pt, tt)), pt.button) {
              case 0:
                Lt.processTrigger(2, new rt(tt.pickedMesh, ht.pointerX, ht.pointerY, tt.pickedMesh, pt, tt));
                break;
              case 1:
                Lt.processTrigger(4, new rt(tt.pickedMesh, ht.pointerX, ht.pointerY, tt.pickedMesh, pt, tt));
                break;
              case 2:
                Lt.processTrigger(3, new rt(tt.pickedMesh, ht.pointerX, ht.pointerY, tt.pickedMesh, pt, tt))
            }
            Lt.hasSpecificTrigger(8) && window.setTimeout((() => {
              const tt = ht.BO(this._unTranslatedPointerX, this._unTranslatedPointerY, (tt => tt.GK && tt.isVisible && tt.isReady() && tt.actionManager && tt.actionManager.hasSpecificTrigger(8) && tt === this._pickedDownMesh), !1, ht.cameraToUseForPointers);
              tt?.pickedMesh && Lt && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > wt.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, Lt.processTrigger(8, rt.CreateNew(tt.pickedMesh, pt)))
            }), wt.LongPressDelay)
          }
        } else
          for (const At of ht._pointerDownStage) tt = At.action(this._unTranslatedPointerX, this._unTranslatedPointerY, tt, pt, !1);
        let Lt;
        const Rt = Yt.b.POINTERDOWN;
        tt ? (ht.onPointerDown && ht.onPointerDown(pt, tt, Rt), Lt = new Yt.f(Rt, pt, tt), this._setRayOnPointerInfo(tt, pt)) : Lt = new Yt.f(Rt, pt, null, this), ht.onPointerObservable.hasObservers() && ht.onPointerObservable.notifyObservers(Lt, Rt)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(tt, pt, ht) {
        const Lt = new PointerEvent("pointerup", pt);
        Lt.inputIndex = Mt.Move;
        const Rt = new Nt;
        ht ? Rt.Kb = !0 : Rt.singleClick = !0, this._checkPrePointerObservable(tt, Lt, Yt.b.POINTERUP) || this._processPointerUp(tt, Lt, Rt)
      }
      _processPointerUp(tt, pt, ht) {
        const Lt = this._scene;
        if (tt?.pickedMesh) {
          if (this._pickedUpMesh = tt.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (Lt.onPointerPick && Lt.onPointerPick(pt, tt), ht.singleClick && !ht.ignore && Lt.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const ht = Yt.b.POINTERPICK,
              Rt = new Yt.f(ht, pt, tt);
            this._setRayOnPointerInfo(tt, pt), Lt.onPointerObservable.notifyObservers(Rt, ht)
          }
          const Rt = tt.pickedMesh._getActionManagerForTrigger();
          if (Rt && !ht.ignore) {
            Rt.processTrigger(7, rt.CreateNew(tt.pickedMesh, pt, tt)), !ht.hasSwiped && ht.singleClick && Rt.processTrigger(1, rt.CreateNew(tt.pickedMesh, pt, tt));
            const Lt = tt.pickedMesh._getActionManagerForTrigger(6);
            ht.Kb && Lt && Lt.processTrigger(6, rt.CreateNew(tt.pickedMesh, pt, tt))
          }
        } else if (!ht.ignore)
          for (const Rt of Lt._pointerUpStage) tt = Rt.action(this._unTranslatedPointerX, this._unTranslatedPointerY, tt, pt, ht.Kb);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const tt = this._pickedDownMesh._getActionManagerForTrigger(16);
          tt && tt.processTrigger(16, rt.CreateNew(this._pickedDownMesh, pt))
        }
        if (!ht.ignore) {
          const Rt = new Yt.f(Yt.b.POINTERUP, pt, tt);
          if (this._setRayOnPointerInfo(tt, pt), Lt.onPointerObservable.notifyObservers(Rt, Yt.b.POINTERUP), Lt.onPointerUp && Lt.onPointerUp(pt, tt, Yt.b.POINTERUP), !ht.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let Rt = 0;
            if (ht.singleClick ? Rt = Yt.b.POINTERTAP : ht.Kb && (Rt = Yt.b.POINTERDOUBLETAP), Rt) {
              const ht = new Yt.f(Rt, pt, tt);
              Lt.onPointerObservable.hasObservers() && Lt.onPointerObservable.hasSpecificMask(Rt) && Lt.onPointerObservable.notifyObservers(ht, Rt)
            }
          }
        }
      }
      isPointerCaptured() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[tt]
      }
      attachControl() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Rt = this._scene,
          At = Rt.Vr();
        Lt || (Lt = At.getInputElement()), this._alreadyAttached && this.detachControl(), Lt && (this._alreadyAttachedTo = Lt), this._deviceSourceManager = new Zt(At), this._initActionManager = tt => {
          if (!this._meshPickProceed) {
            const pt = Rt.skipPointerUpPicking || 0 === Rt._registeredActions && !this._checkForPicking() && !Rt.onPointerUp ? null : Rt.BO(this._unTranslatedPointerX, this._unTranslatedPointerY, Rt.pointerUpPredicate, Rt.pointerUpFastCheck, Rt.cameraToUseForPointers, Rt.pointerUpTrianglePredicate);
            this._currentPickResult = pt, pt && (tt = pt.hit && pt.pickedMesh ? pt.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return tt
        }, this._delayedSimpleClick = (tt, pt, ht) => {
          if ((Date.now() - this._previousStartingPointerTime > wt.DoubleClickDelay && !this._doubleClickOccured || tt !== this._previousButtonPressed) && (this._doubleClickOccured = !1, pt.singleClick = !0, pt.ignore = !1, this._delayedClicks[tt])) {
            const pt = this._delayedClicks[tt].evt,
              ht = Yt.b.POINTERTAP,
              Lt = new Yt.f(ht, pt, this._currentPickResult);
            Rt.onPointerObservable.hasObservers() && Rt.onPointerObservable.hasSpecificMask(ht) && Rt.onPointerObservable.notifyObservers(Lt, ht), this._delayedClicks[tt] = null
          }
        }, this._initClickEvent = (tt, pt, ht, Lt) => {
          const Rt = new Nt;
          this._currentPickResult = null;
          let At = null,
            bt = tt.hasSpecificMask(Yt.b.POINTERPICK) || pt.hasSpecificMask(Yt.b.POINTERPICK) || tt.hasSpecificMask(Yt.b.POINTERTAP) || pt.hasSpecificMask(Yt.b.POINTERTAP) || tt.hasSpecificMask(Yt.b.POINTERDOUBLETAP) || pt.hasSpecificMask(Yt.b.POINTERDOUBLETAP);
          !bt && Bt && (At = this._initActionManager(At, Rt), At && (bt = At.hasPickTriggers));
          let Ut = !1;
          if (bt = bt && !this._isMultiTouchGesture, bt) {
            const bt = ht.button;
            if (Rt.hasSwiped = this._isPointerSwiping(), !Rt.hasSwiped) {
              let Gt = !wt.ExclusiveDoubleClickMode;
              if (Gt || (Gt = !tt.hasSpecificMask(Yt.b.POINTERDOUBLETAP) && !pt.hasSpecificMask(Yt.b.POINTERDOUBLETAP), Gt && !Bt.HasSpecificTrigger(6) && (At = this._initActionManager(At, Rt), At && (Gt = !At.hasSpecificTrigger(6)))), Gt)(Date.now() - this._previousStartingPointerTime > wt.DoubleClickDelay || bt !== this._previousButtonPressed) && (Rt.singleClick = !0, Lt(Rt, this._currentPickResult), Ut = !0);
              else {
                const tt = {
                  evt: ht,
                  clickInfo: Rt,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, bt, Rt, Lt), wt.DoubleClickDelay)
                };
                this._delayedClicks[bt] = tt
              }
              let et = tt.hasSpecificMask(Yt.b.POINTERDOUBLETAP) || pt.hasSpecificMask(Yt.b.POINTERDOUBLETAP);
              !et && Bt.HasSpecificTrigger(6) && (At = this._initActionManager(At, Rt), At && (et = At.hasSpecificTrigger(6))), et && (bt === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < wt.DoubleClickDelay && !this._doubleClickOccured ? (Rt.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = bt, wt.ExclusiveDoubleClickMode ? (this._delayedClicks[bt] && (clearTimeout(this._delayedClicks[bt]?.timeoutId), this._delayedClicks[bt] = null), Lt(Rt, this._previousPickResult)) : Lt(Rt, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, Rt.Kb = !0, Rt.ignore = !1, wt.ExclusiveDoubleClickMode && this._delayedClicks[bt] && (clearTimeout(this._delayedClicks[bt]?.timeoutId), this._delayedClicks[bt] = null), Lt(Rt, this._currentPickResult)), Ut = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = bt))
            }
          }
          Ut || Lt(Rt, this._currentPickResult)
        }, this._onPointerMove = tt => {
          if (this._updatePointerPosition(tt), this._latestPointerMoveEvents.set(tt.pointerId, {
              event: tt,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > wt.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > wt.DragMovementThreshold), At.isPointerLock && At._verifyPointerLock(), this._checkPrePointerObservable(null, tt, tt.inputIndex >= Mt.MouseWheelX && tt.inputIndex <= Mt.MouseWheelZ ? Yt.b.POINTERWHEEL : Yt.b.POINTERMOVE)) return;
          if (!Rt.cameraToUseForPointers && !Rt.activeCamera) return;
          if (Rt.skipPointerMovePicking) return void this._processPointerMove(new Ot.c, tt);
          this._ensurePointerMovePredicate();
          const pt = Rt._registeredActions > 0 || Rt.constantlyUpdateMeshUnderPointer ? this._pickMove(tt) : null;
          this._processPointerMove(pt, tt)
        }, this._onPointerDown = tt => {
          const pt = this._activePointerIds.indexOf(-1);
          if (-1 === pt ? this._activePointerIds.push(tt.pointerId) : this._activePointerIds[pt] = tt.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, wt.ExclusiveDoubleClickMode)
            for (let Lt = 0; Lt < this._delayedClicks.length; Lt++)
              if (this._delayedClicks[Lt])
                if (tt.button === Lt) clearTimeout(this._delayedClicks[Lt]?.timeoutId);
                else {
                  const tt = this._delayedClicks[Lt].clickInfo;
                  this._doubleClickOccured = !1, tt.singleClick = !0, tt.ignore = !1;
                  const pt = this._delayedClicks[Lt].evt,
                    ht = Yt.b.POINTERTAP,
                    At = new Yt.f(ht, pt, this._currentPickResult);
                  Rt.onPointerObservable.hasObservers() && Rt.onPointerObservable.hasSpecificMask(ht) && Rt.onPointerObservable.notifyObservers(At, ht), this._delayedClicks[Lt] = null
                } if (this._updatePointerPosition(tt), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = tt.button), Rt.preventDefaultOnPointerDown && Lt && (tt.preventDefault(), Lt.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, tt, Yt.b.POINTERDOWN)) return;
          if (!Rt.cameraToUseForPointers && !Rt.activeCamera) return;
          let ht;
          this._pointerCaptures[tt.pointerId] = !0, Rt.pointerDownPredicate || (Rt.pointerDownPredicate = tt => tt.GK && tt.isVisible && tt.isReady() && tt.isEnabled() && (!Rt.cameraToUseForPointers || 0 !== (Rt.cameraToUseForPointers.layerMask & tt.layerMask))), this._pickedDownMesh = null, ht = Rt.skipPointerDownPicking || 0 === Rt._registeredActions && !this._checkForPicking() && !Rt.onPointerDown ? new Ot.c : Rt.BO(this._unTranslatedPointerX, this._unTranslatedPointerY, Rt.pointerDownPredicate, Rt.pointerDownFastCheck, Rt.cameraToUseForPointers, Rt.pointerDownTrianglePredicate), this._processPointerDown(ht, tt)
        }, this._onPointerUp = tt => {
          const pt = this._activePointerIds.indexOf(tt.pointerId); - 1 !== pt && (this._activePointerIds[pt] = -1, this._activePointerIdsCount--, "touch" === tt.pointerType && this._latestPointerMoveEvents.delete(tt.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(tt), Rt.preventDefaultOnPointerUp && Lt && (tt.preventDefault(), Lt.focus()), this._initClickEvent(Rt.onPrePointerObservable, Rt.onPointerObservable, tt, ((pt, ht) => {
            if (Rt.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !pt.ignore)) {
              if (this._checkPrePointerObservable(null, tt, Yt.b.POINTERUP)) return this._swipeButtonPressed === tt.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === tt.buttons && (this._pointerCaptures[tt.pointerId] = !1));
              pt.hasSwiped || (pt.singleClick && Rt.onPrePointerObservable.hasSpecificMask(Yt.b.POINTERTAP) && this._checkPrePointerObservable(null, tt, Yt.b.POINTERTAP) && (this._skipPointerTap = !0), pt.Kb && Rt.onPrePointerObservable.hasSpecificMask(Yt.b.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, tt, Yt.b.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[tt.pointerId] ? (0 === tt.buttons && (this._pointerCaptures[tt.pointerId] = !1), (Rt.cameraToUseForPointers || Rt.activeCamera) && (Rt.pointerUpPredicate || (Rt.pointerUpPredicate = tt => tt.GK && tt.isVisible && tt.isReady() && tt.isEnabled() && (!Rt.cameraToUseForPointers || 0 !== (Rt.cameraToUseForPointers.layerMask & tt.layerMask))), !this._meshPickProceed && (Bt && Bt.HasTriggers || this._checkForPicking() || Rt.onPointerUp) && this._initActionManager(null, pt), ht || (ht = this._currentPickResult), this._processPointerUp(ht, tt, pt), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === tt.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === tt.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = tt => {
          const pt = dt.d.KEYDOWN;
          if (Rt.onPreKeyboardObservable.hasObservers()) {
            const ht = new dt.e(pt, tt);
            if (Rt.onPreKeyboardObservable.notifyObservers(ht, pt), ht.skipOnKeyboardObservable) return
          }
          if (Rt.onKeyboardObservable.hasObservers()) {
            const ht = new dt.f(pt, tt);
            Rt.onKeyboardObservable.notifyObservers(ht, pt)
          }
          Rt.actionManager && Rt.actionManager.processTrigger(14, rt.CreateNewFromScene(Rt, tt))
        }, this._onKeyUp = tt => {
          const pt = dt.d.KEYUP;
          if (Rt.onPreKeyboardObservable.hasObservers()) {
            const ht = new dt.e(pt, tt);
            if (Rt.onPreKeyboardObservable.notifyObservers(ht, pt), ht.skipOnKeyboardObservable) return
          }
          if (Rt.onKeyboardObservable.hasObservers()) {
            const ht = new dt.f(pt, tt);
            Rt.onKeyboardObservable.notifyObservers(ht, pt)
          }
          Rt.actionManager && Rt.actionManager.processTrigger(15, rt.CreateNewFromScene(Rt, tt))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((Lt => {
          Lt.deviceType === Dt.Mouse ? Lt.onInputChangedObservable.add((Rt => {
            this._originMouseEvent = Rt, Rt.inputIndex === Mt.LeftClick || Rt.inputIndex === Mt.MiddleClick || Rt.inputIndex === Mt.RightClick || Rt.inputIndex === Mt.BrowserBack || Rt.inputIndex === Mt.BrowserForward ? pt && 1 === Lt.getInput(Rt.inputIndex) ? this._onPointerDown(Rt) : tt && 0 === Lt.getInput(Rt.inputIndex) && this._onPointerUp(Rt) : ht && (Rt.inputIndex === Mt.Move ? this._onPointerMove(Rt) : Rt.inputIndex !== Mt.MouseWheelX && Rt.inputIndex !== Mt.MouseWheelY && Rt.inputIndex !== Mt.MouseWheelZ || this._onPointerMove(Rt))
          })) : Lt.deviceType === Dt.Touch ? Lt.onInputChangedObservable.add((Rt => {
            Rt.inputIndex === Mt.LeftClick && (pt && 1 === Lt.getInput(Rt.inputIndex) ? (this._onPointerDown(Rt), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : tt && 0 === Lt.getInput(Rt.inputIndex) && (this._onPointerUp(Rt), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), ht && Rt.inputIndex === Mt.Move && this._onPointerMove(Rt)
          })) : Lt.deviceType === Dt.Keyboard && Lt.onInputChangedObservable.add((tt => {
            "keydown" === tt.type ? this._onKeyDown(tt) : "keyup" === tt.type && this._onKeyUp(tt)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[pt] === tt && (!tt || !tt._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const Rt = this._meshUnderPointerId[pt];
        let At;
        Rt && (At = Rt._getActionManagerForTrigger(10), At && At.processTrigger(10, new rt(Rt, this._pointerX, this._pointerY, tt, Lt, {
          pointerId: pt
        }))), tt ? (this._meshUnderPointerId[pt] = tt, this._pointerOverMesh = tt, At = tt._getActionManagerForTrigger(9), At && At.processTrigger(9, new rt(tt, this._pointerX, this._pointerY, tt, Lt, {
          pointerId: pt,
          pickResult: ht
        }))) : (delete this._meshUnderPointerId[pt], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: tt,
          pointerId: pt
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(tt) {
        this._pointerOverMesh === tt && (this._pointerOverMesh = null), this._pickedDownMesh === tt && (this._pickedDownMesh = null), this._pickedUpMesh === tt && (this._pickedUpMesh = null);
        for (const pt in this._meshUnderPointerId) this._meshUnderPointerId[pt] === tt && delete this._meshUnderPointerId[pt]
      }
    }
    wt.DragMovementThreshold = 10, wt.LongPressDelay = 500, wt.DoubleClickDelay = 300, wt.ExclusiveDoubleClickMode = !1;
    var xt = ht(44788),
      Ht = ht(41329),
      Vt = ht(41955);
    class ct {
      static get UniqueId() {
        const tt = this._UniqueIdCounter;
        return this._UniqueIdCounter++, tt
      }
    }
    ct._UniqueIdCounter = 1;
    var zt = ht(44872),
      Et = ht(45031),
      St = ht(41239);
    class Jt {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var tp, pp, hp, Lp, Rp, Ap, bp, Up, Gp, ep, kp, mp, Tp, Op, rp, fp, Kp, ip, qp, op, Ip, Qp, Yp, Bp, Dp, Mp, Cp, jp, lp, Xp, sp, dp, Wp, Pp, gp, Fp, np, vp, Zp, yp, Np, wp, xp, Hp, Vp, cp, zp, ap, Ep, Sp, Jp, th, ph, hh = ht(42964),
      Lh = ht(41278);
    const Rh = new kt.w,
      Ah = new kt.w;
    var bh;
    ! function(tt) {
      tt[tt.BackwardCompatible = 0] = "BackwardCompatible", tt[tt.Intermediate = 1] = "Intermediate", tt[tt.Aggressive = 2] = "Aggressive"
    }(bh || (bh = {}));
    class Uh {
      static DefaultMaterialFactory(tt) {
        throw (0, Qt.k)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, Qt.k)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(tt) {
        tt !== this._clearColor && (this._clearColor = tt, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(tt) {
        if (tt !== this._performancePriority) {
          switch (this._performancePriority = tt, tt) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(tt)
        }
      }
      set forceWireframe(tt) {
        this._forceWireframe !== tt && (this._forceWireframe = tt, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(tt) {
        this._skipFrustumClipping !== tt && (this._skipFrustumClipping = tt)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(tt) {
        this._forcePointsCloud !== tt && (this._forcePointsCloud = tt, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(tt) {
        this._environmentTexture !== tt && (this._environmentTexture = tt, this.onEnvironmentTextureChangedObservable.notifyObservers(tt), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let tt = [];
        tt = tt.concat(this.meshes), tt = tt.concat(this.lights), tt = tt.concat(this.cameras), tt = tt.concat(this.transformNodes);
        for (const pt of this.skeletons) tt = tt.concat(pt.bones);
        return tt
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(tt) {
        this._animationPropertiesOverride = tt
      }
      set onDispose(tt) {
        this._onDisposeObserver && this.iJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.iJ.add(tt)
      }
      set beforeRender(tt) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), tt && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(tt))
      }
      set afterRender(tt) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), tt && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(tt))
      }
      set beforeCameraRender(tt) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(tt)
      }
      set afterCameraRender(tt) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(tt)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(tt) {
        this._pointerPickingConfiguration.pointerDownPredicate = tt
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(tt) {
        this._pointerPickingConfiguration.pointerUpPredicate = tt
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(tt) {
        this._pointerPickingConfiguration.pointerMovePredicate = tt
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(tt) {
        this._pointerPickingConfiguration.pointerDownFastCheck = tt
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(tt) {
        this._pointerPickingConfiguration.pointerUpFastCheck = tt
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(tt) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = tt
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(tt) {
        this._pointerPickingConfiguration.skipPointerMovePicking = tt
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(tt) {
        this._pointerPickingConfiguration.skipPointerDownPicking = tt
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(tt) {
        this._pointerPickingConfiguration.skipPointerUpPicking = tt
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return wt.DragMovementThreshold
      }
      static set DragMovementThreshold(tt) {
        wt.DragMovementThreshold = tt
      }
      static get LongPressDelay() {
        return wt.LongPressDelay
      }
      static set LongPressDelay(tt) {
        wt.LongPressDelay = tt
      }
      static get DoubleClickDelay() {
        return wt.DoubleClickDelay
      }
      static set DoubleClickDelay(tt) {
        wt.DoubleClickDelay = tt
      }
      static get ExclusiveDoubleClickMode() {
        return wt.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(tt) {
        wt.ExclusiveDoubleClickMode = tt
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? kt.s.ZeroReadOnly
      }
      bindEyePosition(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = this._eyePosition,
          Rt = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          At = this.floatingOriginOffset,
          bt = Rh.set(Lt.x, Lt.y, Lt.z, Rt ? -1 : 1),
          Ut = bt.subtractFromFloatsToRef(At.x, At.y, At.z, 0, Ah);
        return tt && (ht ? tt.setFloat3(pt, Ut.x, Ut.y, Ut.z) : tt.setVector4(pt, Ut)), bt
      }
      finalizeSceneUbo() {
        const tt = this.getSceneUniformBuffer(),
          pt = this.bindEyePosition(null),
          ht = this.floatingOriginOffset;
        return tt.updateFloat4("vEyePosition", pt.x - ht.x, pt.y - ht.y, pt.z - ht.z, pt.w), tt.update(), tt
      }
      set useRightHandedSystem(tt) {
        this._useRightHandedSystem !== tt && (this._useRightHandedSystem = tt, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(tt) {
        this._currentStepId = tt
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(tt) {
        this._fogEnabled !== tt && (this._fogEnabled = tt, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(tt) {
        this._fogMode !== tt && (this._fogMode = tt, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(tt) {
        this._shadowsEnabled !== tt && (this._shadowsEnabled = tt, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(tt) {
        this._lightsEnabled !== tt && (this._lightsEnabled = tt, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(tt) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), tt && (this._unObserveActiveCameras = (0, St.g)(tt, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = tt
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(tt) {
        tt !== this._activeCamera && (this._activeCamera = tt, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return Uh.DefaultMaterialFactory !== Uh._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = Uh.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(tt) {
        this._defaultMaterial = tt
      }
      set texturesEnabled(tt) {
        this._texturesEnabled !== tt && (this._texturesEnabled = tt, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(tt) {
        if (this._frameGraph) return this._frameGraph = tt, void(tt || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = tt, tt && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(tt) {
        this._skeletonsEnabled !== tt && (this._skeletonsEnabled = tt, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = Uh.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const tt of this._transientComponents) tt.register();
          this._transientComponents.length = 0
        }
      }
      sbt(tt) {
        this._components.push(tt), this._transientComponents.push(tt);
        const pt = tt;
        pt.addFromContainer && pt.serialize && this._serializableComponents.push(pt)
      }
      _getComponent(tt) {
        for (const pt of this._components)
          if (pt.name === tt) return pt;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(tt, pt) {
        this._inputManager = new wt(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Ht.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new bt.c, this.ambientColor = new Ht.c(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new bt.c, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.eW = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.iJ = new bt.c, this._onDisposeObserver = null, this.onBeforeRenderObservable = new bt.c, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new bt.c, this.onAfterRenderCameraObservable = new bt.c, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new bt.c, this.onAfterAnimationsObservable = new bt.c, this.onBeforeDrawPhaseObservable = new bt.c, this.onAfterDrawPhaseObservable = new bt.c, this.onReadyObservable = new bt.c, this.onBeforeCameraRenderObservable = new bt.c, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new bt.c, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new bt.c, this.onAfterActiveMeshesEvaluationObservable = new bt.c, this.onBeforeParticlesRenderingObservable = new bt.c, this.onAfterParticlesRenderingObservable = new bt.c, this.onDataLoadedObservable = new bt.c, this.onNewCameraAddedObservable = new bt.c, this.onCameraRemovedObservable = new bt.c, this.onNewLightAddedObservable = new bt.c, this.onLightRemovedObservable = new bt.c, this.onNewGeometryAddedObservable = new bt.c, this.onGeometryRemovedObservable = new bt.c, this.onNewTransformNodeAddedObservable = new bt.c, this.onTransformNodeRemovedObservable = new bt.c, this.onNewMeshAddedObservable = new bt.c, this.onMeshRemovedObservable = new bt.c, this.onNewSkeletonAddedObservable = new bt.c, this.onSkeletonRemovedObservable = new bt.c, this.onNewParticleSystemAddedObservable = new bt.c, this.onParticleSystemRemovedObservable = new bt.c, this.onNewAnimationGroupAddedObservable = new bt.c, this.onAnimationGroupRemovedObservable = new bt.c, this.onNewMaterialAddedObservable = new bt.c, this.onNewMultiMaterialAddedObservable = new bt.c, this.onMaterialRemovedObservable = new bt.c, this.onMultiMaterialRemovedObservable = new bt.c, this.onNewTextureAddedObservable = new bt.c, this.onTextureRemovedObservable = new bt.c, this.onNewFrameGraphAddedObservable = new bt.c, this.onFrameGraphRemovedObservable = new bt.c, this.onNewObjectRendererAddedObservable = new bt.c, this.onObjectRendererRemovedObservable = new bt.c, this.onNewPostProcessAddedObservable = new bt.c, this.onPostProcessRemovedObservable = new bt.c, this.onNewEffectLayerAddedObservable = new bt.c, this.onEffectLayerRemovedObservable = new bt.c, this.onBeforeRenderTargetsRenderObservable = new bt.c, this.onAfterRenderTargetsRenderObservable = new bt.c, this.onBeforeStepObservable = new bt.c, this.onAfterStepObservable = new bt.c, this.onActiveCameraChanged = new bt.c, this.onActiveCamerasChanged = new bt.c, this.onBeforeRenderingGroupObservable = new bt.c, this.onAfterRenderingGroupObservable = new bt.c, this.onMeshImportedObservable = new bt.c, this.onAnimationFileImportedObservable = new bt.c, this.onEnvironmentTextureChangedObservable = new bt.c, this.onMeshUnderPointerUpdatedObservable = new bt.c, this._registeredForLateAnimationBindings = new Ut.e(256), this._pointerPickingConfiguration = new Jt, this.onPrePointerObservable = new bt.c, this.onPointerObservable = new bt.c, this.onPreKeyboardObservable = new bt.c, this.onKeyboardObservable = new bt.c, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = Uh.FOGMODE_NONE, this.fogColor = new Ht.c(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.F_ = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new kt.s(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new Ut.e(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new xt.b, this._activeIndices = new xt.b, this._activeParticles = new xt.b, this._activeBones = new xt.b, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new Ut.f(256), this._processedMaterials = new Ut.f(256), this._renderTargets = new Ut.e(256), this._materialsRenderTargets = new Ut.e(256), this._activeParticleSystems = new Ut.f(256), this._activeSkeletons = new Ut.e(32), this._softwareSkinnedMeshes = new Ut.e(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = kt.c.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = qt.h.Create(), this._beforeClearStage = qt.h.Create(), this._beforeRenderTargetClearStage = qt.h.Create(), this._gatherRenderTargetsStage = qt.h.Create(), this._gatherActiveCameraRenderTargetsStage = qt.h.Create(), this._isReadyForMeshStage = qt.h.Create(), this._beforeEvaluateActiveMeshStage = qt.h.Create(), this._evaluateSubMeshStage = qt.h.Create(), this._preActiveMeshStage = qt.h.Create(), this._cameraDrawRenderTargetStage = qt.h.Create(), this._beforeCameraDrawStage = qt.h.Create(), this._beforeRenderTargetDrawStage = qt.h.Create(), this._beforeRenderingGroupDrawStage = qt.h.Create(), this._beforeRenderingMeshStage = qt.h.Create(), this._afterRenderingMeshStage = qt.h.Create(), this._afterRenderingGroupDrawStage = qt.h.Create(), this._afterCameraDrawStage = qt.h.Create(), this._afterCameraPostProcessStage = qt.h.Create(), this._afterRenderTargetDrawStage = qt.h.Create(), this._afterRenderTargetPostProcessStage = qt.h.Create(), this._afterRenderStage = qt.h.Create(), this._pointerMoveStage = qt.h.Create(), this._pointerDownStage = qt.h.Create(), this._pointerUpStage = qt.h.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new bt.c, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const ht = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...pt
        };
        this.defaultCameraLayerMask = ht.defaultCameraLayerMask, this.defaultRenderableLayerMask = ht.defaultRenderableLayerMask, tt = this._engine = tt || It.d.LastCreatedEngine, ht.virtual ? tt._virtualScenes.push(this) : (It.d._LastCreatedScene = this, tt.scenes.push(this)), (tt.getCreationOptions().useLargeWorldRendering || pt?.useFloatingOrigin) && ((0, Kt.f)(), this._floatingOriginScene = this, Kt.d.bJ = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new it.b(this), ft.c && (this.postProcessManager = new ft.c(this)), (0, ot.l)() && this.attachControl(), this._createUbo(), mt.c && (this._imageProcessingConfiguration = new mt.c), this.setDefaultCandidateProviders(), ht.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = ht.useMaterialMeshMap, this.useClonedMeshMap = ht.useClonedMeshMap, pt && pt.virtual || tt.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(tt) {
        return this._defaultSubMeshCandidates.data = tt.FX, this._defaultSubMeshCandidates.length = tt.FX.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = tt => this._getDefaultSubMeshCandidates(tt), this.getIntersectingSubMeshCandidates = (tt, pt) => this._getDefaultSubMeshCandidates(tt), this.getCollidingSubMeshCandidates = (tt, pt) => this._getDefaultSubMeshCandidates(tt)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(tt) {
        this._inputManager.pointerX = tt
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(tt) {
        this._inputManager.pointerY = tt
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
      isCachedMaterialInvalid(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== pt || this._cachedMaterial !== tt || this._cachedVisibility !== ht
      }
      Vr() {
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
      simulatePointerMove(tt, pt) {
        return this._inputManager.simulatePointerMove(tt, pt), this
      }
      simulatePointerDown(tt, pt) {
        return this._inputManager.simulatePointerDown(tt, pt), this
      }
      simulatePointerUp(tt, pt, ht) {
        return this._inputManager.simulatePointerUp(tt, pt, ht), this
      }
      isPointerCaptured() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(tt)
      }
      attachControl() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(tt, pt, ht)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let tt, pt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const ht = this.Vr(),
          Lt = ht.currentRenderPassId;
        ht.currentRenderPassId = this.activeCamera?.renderPassId ?? Lt;
        let Rt = !0;
        for (this._pendingData.length > 0 && (Rt = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && Rt && (Rt = this.depthPeelingRenderer.isReady()), pt && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), tt = 0; tt < this.meshes.length; tt++) {
          const Lt = this.meshes[tt];
          if (!Lt.FX || 0 === Lt.FX.length) continue;
          if (!Lt.isReady(!0)) {
            Rt = !1;
            continue
          }
          const At = Lt.hasThinInstances || "InstancedMesh" === Lt.getClassName() || "InstancedLinesMesh" === Lt.getClassName() || ht.getCaps().instancedArrays && Lt.instances.length > 0;
          for (let tt = 0, pt = this._isReadyForMeshStage; tt < pt.length; tt++) {
            pt[tt].action(Lt, At) || (Rt = !1)
          }
          if (!pt) continue;
          const bt = Lt.material || this.defaultMaterial;
          if (bt)
            if (bt._storeEffectOnSubMeshes)
              for (const tt of Lt.FX) {
                const pt = tt.Jr();
                pt && pt.hasRenderTargetTextures && null != pt.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(pt) && (this._processedMaterials.push(pt), this._materialsRenderTargets.concatWithNoDuplicate(pt.getRenderTargetTextures()))
              } else bt.hasRenderTargetTextures && null != bt.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(bt) && (this._processedMaterials.push(bt), this._materialsRenderTargets.concatWithNoDuplicate(bt.getRenderTargetTextures()))
        }
        if (pt) {
          for (tt = 0; tt < this._materialsRenderTargets.length; ++tt) {
            this._materialsRenderTargets.data[tt].isReadyForRendering() || (Rt = !1)
          }
          for (tt = 0; tt < this.customRenderTargets.length; ++tt) {
            this.customRenderTargets[tt].isReadyForRendering() || (Rt = !1)
          }
        }
        for (tt = 0; tt < this.geometries.length; tt++) {
          2 === this.geometries[tt].delayLoadState && (Rt = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const At of this.activeCameras) At.isReady(!0) || (Rt = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (Rt = !1));
        for (const At of this.eW) At.isReady() || (Rt = !1);
        if (this.proceduralTexturesEnabled)
          for (const At of this.proceduralTextures) At.isReady() || (Rt = !1);
        if (this.layers)
          for (const At of this.layers) At.isReady() || (Rt = !1);
        if (this.effectLayers)
          for (const At of this.effectLayers) At.isLayerReady() || (Rt = !1);
        for (const At of this._isReadyChecks) At.isReady() || (Rt = !1);
        return ht.areAllEffectsReady() || (Rt = !1), ht.currentRenderPassId = Lt, Rt
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(tt) {
        this.onBeforeRenderObservable.add(tt)
      }
      unregisterBeforeRender(tt) {
        this.onBeforeRenderObservable.removeCallback(tt)
      }
      registerAfterRender(tt) {
        this.onAfterRenderObservable.add(tt)
      }
      unregisterAfterRender(tt) {
        this.onAfterRenderObservable.removeCallback(tt)
      }
      _executeOnceBeforeRender(tt) {
        const pt = () => {
          tt(), setTimeout((() => {
            this.unregisterBeforeRender(pt)
          }))
        };
        this.registerBeforeRender(pt)
      }
      executeOnceBeforeRender(tt, pt) {
        void 0 !== pt ? setTimeout((() => {
          this._executeOnceBeforeRender(tt)
        }), pt) : this._executeOnceBeforeRender(tt)
      }
      addPendingData(tt) {
        this._pendingData.push(tt)
      }
      removePendingData(tt) {
        const pt = this.isLoading,
          ht = this._pendingData.indexOf(tt); - 1 !== ht && this._pendingData.splice(ht, 1), pt && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(tt) {
        -1 === this._isReadyChecks.indexOf(tt) && this._isReadyChecks.push(tt)
      }
      removeIsReadyCheck(tt) {
        const pt = this._isReadyChecks.indexOf(tt); - 1 !== pt && this._isReadyChecks.splice(pt, 1)
      }
      executeWhenReady(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(tt), null === this._executeWhenReadyTimeoutId && this._checkIsReady(pt)
      }
      async whenReadyAsync() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((pt => {
          this.executeWhenReady((() => {
            pt()
          }), tt)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = At.b.Now;
        else if (this.onReadyTimeoutDuration > 0 && At.b.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(tt)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(tt)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = At.b.Now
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
      setTransformMatrix(tt, pt, ht, Lt) {
        this._multiviewSceneUboIsActive = !!(ht && Lt && this._multiviewSceneUbo), this._viewUpdateFlag === tt.updateFlag && this._projectionUpdateFlag === pt.updateFlag || (this._viewUpdateFlag = tt.updateFlag, this._projectionUpdateFlag = pt.updateFlag, this._viewMatrix = tt, this._projectionMatrix = pt, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new kt.c), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? Vt.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Vt.c.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(ht, Lt) : this._sceneUbo.useUbo && (this._sceneUbo.kLt("viewProjection", this._transformMatrix), this._sceneUbo.kLt("view", this._viewMatrix), this._sceneUbo.kLt("projection", this._projectionMatrix), this._sceneUbo.kLt("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(tt, pt) {
        const ht = "boolean" === typeof pt ? pt : pt?.trackUBOsInFrame,
          Lt = new Tt.e(this._engine, void 0, !1, tt ?? "bK", void 0, ht);
        return Lt.addUniform("viewProjection", 16), Lt.addUniform("view", 16), Lt.addUniform("projection", 16), Lt.addUniform("vEyePosition", 4), Lt.addUniform("inverseProjection", 16), Lt
      }
      setSceneUniformBuffer(tt) {
        this._sceneUbo = tt, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : kt.s.ZeroReadOnly
      }
      getUniqueId() {
        return ct.UniqueId
      }
      LUt(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(tt), tt._resyncLightSources(), tt.parent || tt._addToSceneRootNodes(), Rt.d.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(tt)
          })), pt)) {
          const pt = tt.getChildMeshes();
          for (const tt of pt) this.LUt(tt)
        }
      }
      xJ(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = this.meshes.indexOf(tt);
        if (-1 !== ht && (this.meshes.splice(ht, 1), tt.parent || tt._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(tt), this.onMeshRemovedObservable.notifyObservers(tt), pt) {
          const pt = tt.getChildMeshes();
          for (const tt of pt) this.xJ(tt)
        }
        return ht
      }
      addTransformNode(tt) {
        this._blockEntityCollection || tt.bJ() === this && -1 !== tt._indexInSceneTransformNodesArray || (tt._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(tt), tt.parent || tt._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(tt))
      }
      removeTransformNode(tt) {
        const pt = tt._indexInSceneTransformNodesArray;
        if (-1 !== pt) {
          if (pt !== this.transformNodes.length - 1) {
            const tt = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[pt] = tt, tt._indexInSceneTransformNodesArray = pt
          }
          tt._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), tt.parent || tt._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(tt), pt
      }
      removeSkeleton(tt) {
        const pt = this.skeletons.indexOf(tt);
        return -1 !== pt && (this.skeletons.splice(pt, 1), this.onSkeletonRemovedObservable.notifyObservers(tt), this._executeActiveContainerCleanup(this._activeSkeletons)), pt
      }
      removeMorphTargetManager(tt) {
        const pt = this.morphTargetManagers.indexOf(tt);
        return -1 !== pt && this.morphTargetManagers.splice(pt, 1), pt
      }
      removeLight(tt) {
        const pt = this.lights.indexOf(tt);
        if (-1 !== pt) {
          for (const pt of this.meshes) pt._removeLightSource(tt, !1);
          this.lights.splice(pt, 1), this.sortLightsByPriority(), tt.parent || tt._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(tt)
        }
        return pt
      }
      removeCamera(tt) {
        const pt = this.cameras.indexOf(tt);
        if (-1 !== pt && (this.cameras.splice(pt, 1), tt.parent || tt._removeFromSceneRootNodes()), this.activeCameras) {
          const pt = this.activeCameras.indexOf(tt); - 1 !== pt && this.activeCameras.splice(pt, 1)
        }
        return this.activeCamera === tt && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(tt), pt
      }
      removeParticleSystem(tt) {
        const pt = this.eW.indexOf(tt);
        return -1 !== pt && (this.eW.splice(pt, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(tt), pt
      }
      removeAnimation(tt) {
        const pt = this.animations.indexOf(tt);
        return -1 !== pt && this.animations.splice(pt, 1), pt
      }
      stopAnimation(tt, pt, ht) {}
      removeAnimationGroup(tt) {
        const pt = this.animationGroups.indexOf(tt);
        return -1 !== pt && this.animationGroups.splice(pt, 1), this.onAnimationGroupRemovedObservable.notifyObservers(tt), pt
      }
      removeMultiMaterial(tt) {
        const pt = this.multiMaterials.indexOf(tt);
        return -1 !== pt && this.multiMaterials.splice(pt, 1), this.onMultiMaterialRemovedObservable.notifyObservers(tt), pt
      }
      removeMaterial(tt) {
        const pt = tt._indexInSceneMaterialArray;
        if (-1 !== pt && pt < this.materials.length) {
          if (pt !== this.materials.length - 1) {
            const tt = this.materials[this.materials.length - 1];
            this.materials[pt] = tt, tt._indexInSceneMaterialArray = pt
          }
          tt._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(tt), pt
      }
      removeActionManager(tt) {
        const pt = this.actionManagers.indexOf(tt);
        return -1 !== pt && this.actionManagers.splice(pt, 1), pt
      }
      removeTexture(tt) {
        const pt = this.textures.indexOf(tt);
        return -1 !== pt && this.textures.splice(pt, 1), this.onTextureRemovedObservable.notifyObservers(tt), pt
      }
      removeFrameGraph(tt) {
        const pt = this.frameGraphs.indexOf(tt);
        return -1 !== pt && this.frameGraphs.splice(pt, 1), this.onFrameGraphRemovedObservable.notifyObservers(tt), pt
      }
      removeObjectRenderer(tt) {
        const pt = this.objectRenderers.indexOf(tt);
        return -1 !== pt && this.objectRenderers.splice(pt, 1), this.onObjectRendererRemovedObservable.notifyObservers(tt), pt
      }
      removePostProcess(tt) {
        const pt = this.postProcesses.indexOf(tt);
        return -1 !== pt && this.postProcesses.splice(pt, 1), this.onPostProcessRemovedObservable.notifyObservers(tt), pt
      }
      removeEffectLayer(tt) {
        const pt = this.effectLayers.indexOf(tt);
        return -1 !== pt && this.effectLayers.splice(pt, 1), this.onEffectLayerRemovedObservable.notifyObservers(tt), pt
      }
      addLight(tt) {
        if (!this._blockEntityCollection) {
          this.lights.push(tt), this.sortLightsByPriority(), tt.parent || tt._addToSceneRootNodes();
          for (const pt of this.meshes) - 1 === pt.lightSources.indexOf(tt) && (pt.lightSources.push(tt), pt._resyncLightSources());
          Rt.d.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(tt)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(Et.b.CompareLightsPriority)
      }
      addCamera(tt) {
        this._blockEntityCollection || (this.cameras.push(tt), Rt.d.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(tt)
        })), tt.parent || tt._addToSceneRootNodes())
      }
      addSkeleton(tt) {
        this._blockEntityCollection || (this.skeletons.push(tt), Rt.d.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(tt)
        })))
      }
      addParticleSystem(tt) {
        this._blockEntityCollection || (this.eW.push(tt), Rt.d.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(tt)
        })))
      }
      addAnimation(tt) {
        this._blockEntityCollection || this.animations.push(tt)
      }
      addAnimationGroup(tt) {
        this._blockEntityCollection || (this.animationGroups.push(tt), Rt.d.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(tt)
        })))
      }
      addMultiMaterial(tt) {
        this._blockEntityCollection || (this.multiMaterials.push(tt), Rt.d.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(tt)
        })))
      }
      addMaterial(tt) {
        this._blockEntityCollection || tt.bJ() === this && -1 !== tt._indexInSceneMaterialArray || (tt._indexInSceneMaterialArray = this.materials.length, this.materials.push(tt), Rt.d.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(tt)
        })))
      }
      addMorphTargetManager(tt) {
        this._blockEntityCollection || this.morphTargetManagers.push(tt)
      }
      addGeometry(tt) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[tt.uniqueId] = this.geometries.length), this.geometries.push(tt))
      }
      addActionManager(tt) {
        this.actionManagers.push(tt)
      }
      addTexture(tt) {
        this._blockEntityCollection || (this.textures.push(tt), this.onNewTextureAddedObservable.notifyObservers(tt))
      }
      addFrameGraph(tt) {
        this.frameGraphs.push(tt), Rt.d.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(tt)
        }))
      }
      addObjectRenderer(tt) {
        this.objectRenderers.push(tt), Rt.d.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(tt)
        }))
      }
      addPostProcess(tt) {
        this._blockEntityCollection || (this.postProcesses.push(tt), Rt.d.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(tt)
        })))
      }
      addEffectLayer(tt) {
        this._blockEntityCollection || (this.effectLayers.push(tt), Rt.d.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(tt)
        })))
      }
      switchActiveCamera(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = tt, pt && tt.attachControl())
      }
      setActiveCameraById(tt) {
        const pt = this.getCameraById(tt);
        return pt ? (this.activeCamera = pt, pt) : null
      }
      setActiveCameraByName(tt) {
        const pt = this.getCameraByName(tt);
        return pt ? (this.activeCamera = pt, pt) : null
      }
      getAnimationGroupByName(tt) {
        for (let pt = 0; pt < this.animationGroups.length; pt++)
          if (this.animationGroups[pt].name === tt) return this.animationGroups[pt];
        return null
      }
      _getMaterial(tt, pt) {
        for (let ht = 0; ht < this.materials.length; ht++) {
          const tt = this.materials[ht];
          if (pt(tt)) return tt
        }
        if (tt)
          for (let ht = 0; ht < this.multiMaterials.length; ht++) {
            const tt = this.multiMaterials[ht];
            if (pt(tt)) return tt
          }
        return null
      }
      getMaterialByUniqueID(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(tt, pt)
      }
      getMaterialByUniqueId(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(pt, (pt => pt.uniqueId === tt))
      }
      getMaterialById(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(pt, (pt => pt.id === tt))
      }
      getMaterialByName(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(pt, (pt => pt.name === tt))
      }
      getLastMaterialById(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let ht = this.materials.length - 1; ht >= 0; ht--)
          if (this.materials[ht].id === tt) return this.materials[ht];
        if (pt)
          for (let ht = this.multiMaterials.length - 1; ht >= 0; ht--)
            if (this.multiMaterials[ht].id === tt) return this.multiMaterials[ht];
        return null
      }
      getTextureByUniqueId(tt) {
        for (let pt = 0; pt < this.textures.length; pt++)
          if (this.textures[pt].uniqueId === tt) return this.textures[pt];
        return null
      }
      getTextureByName(tt) {
        for (let pt = 0; pt < this.textures.length; pt++)
          if (this.textures[pt].name === tt) return this.textures[pt];
        return null
      }
      getCameraById(tt) {
        for (let pt = 0; pt < this.cameras.length; pt++)
          if (this.cameras[pt].id === tt) return this.cameras[pt];
        return null
      }
      getCameraByUniqueId(tt) {
        for (let pt = 0; pt < this.cameras.length; pt++)
          if (this.cameras[pt].uniqueId === tt) return this.cameras[pt];
        return null
      }
      getCameraByName(tt) {
        for (let pt = 0; pt < this.cameras.length; pt++)
          if (this.cameras[pt].name === tt) return this.cameras[pt];
        return null
      }
      getBoneById(tt) {
        for (let pt = 0; pt < this.skeletons.length; pt++) {
          const ht = this.skeletons[pt];
          for (let pt = 0; pt < ht.bones.length; pt++)
            if (ht.bones[pt].id === tt) return ht.bones[pt]
        }
        return null
      }
      getBoneByName(tt) {
        for (let pt = 0; pt < this.skeletons.length; pt++) {
          const ht = this.skeletons[pt];
          for (let pt = 0; pt < ht.bones.length; pt++)
            if (ht.bones[pt].name === tt) return ht.bones[pt]
        }
        return null
      }
      getLightByName(tt) {
        for (let pt = 0; pt < this.lights.length; pt++)
          if (this.lights[pt].name === tt) return this.lights[pt];
        return null
      }
      getLightById(tt) {
        for (let pt = 0; pt < this.lights.length; pt++)
          if (this.lights[pt].id === tt) return this.lights[pt];
        return null
      }
      getLightByUniqueId(tt) {
        for (let pt = 0; pt < this.lights.length; pt++)
          if (this.lights[pt].uniqueId === tt) return this.lights[pt];
        return null
      }
      getParticleSystemById(tt) {
        for (let pt = 0; pt < this.eW.length; pt++)
          if (this.eW[pt].id === tt) return this.eW[pt];
        return null
      }
      getGeometryById(tt) {
        for (let pt = 0; pt < this.geometries.length; pt++)
          if (this.geometries[pt].id === tt) return this.geometries[pt];
        return null
      }
      _getGeometryByUniqueId(tt) {
        if (this._geometriesByUniqueId) {
          const pt = this._geometriesByUniqueId[tt];
          if (void 0 !== pt) return this.geometries[pt]
        } else
          for (let pt = 0; pt < this.geometries.length; pt++)
            if (this.geometries[pt].uniqueId === tt) return this.geometries[pt];
        return null
      }
      getFrameGraphByName(tt) {
        for (let pt = 0; pt < this.frameGraphs.length; pt++)
          if (this.frameGraphs[pt].name === tt) return this.frameGraphs[pt];
        return null
      }
      pushGeometry(tt, pt) {
        return !(!pt && this._getGeometryByUniqueId(tt.uniqueId)) && (this.addGeometry(tt), Rt.d.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(tt)
        })), !0)
      }
      removeGeometry(tt) {
        let pt;
        if (this._geometriesByUniqueId) {
          if (pt = this._geometriesByUniqueId[tt.uniqueId], void 0 === pt) return !1
        } else if (pt = this.geometries.indexOf(tt), pt < 0) return !1;
        if (pt !== this.geometries.length - 1) {
          const tt = this.geometries[this.geometries.length - 1];
          tt && (this.geometries[pt] = tt, this._geometriesByUniqueId && (this._geometriesByUniqueId[tt.uniqueId] = pt))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[tt.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(tt), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(tt) {
        for (let pt = 0; pt < this.meshes.length; pt++)
          if (this.meshes[pt].id === tt) return this.meshes[pt];
        return null
      }
      getMeshesById(tt) {
        return this.meshes.filter((function(pt) {
          return pt.id === tt
        }))
      }
      getTransformNodeById(tt) {
        for (let pt = 0; pt < this.transformNodes.length; pt++)
          if (this.transformNodes[pt].id === tt) return this.transformNodes[pt];
        return null
      }
      getTransformNodeByUniqueId(tt) {
        for (let pt = 0; pt < this.transformNodes.length; pt++)
          if (this.transformNodes[pt].uniqueId === tt) return this.transformNodes[pt];
        return null
      }
      getTransformNodesById(tt) {
        return this.transformNodes.filter((function(pt) {
          return pt.id === tt
        }))
      }
      getMeshByUniqueId(tt) {
        for (let pt = 0; pt < this.meshes.length; pt++)
          if (this.meshes[pt].uniqueId === tt) return this.meshes[pt];
        return null
      }
      getLastMeshById(tt) {
        for (let pt = this.meshes.length - 1; pt >= 0; pt--)
          if (this.meshes[pt].id === tt) return this.meshes[pt];
        return null
      }
      getLastTransformNodeById(tt) {
        for (let pt = this.transformNodes.length - 1; pt >= 0; pt--)
          if (this.transformNodes[pt].id === tt) return this.transformNodes[pt];
        return null
      }
      getLastEntryById(tt) {
        let pt;
        for (pt = this.meshes.length - 1; pt >= 0; pt--)
          if (this.meshes[pt].id === tt) return this.meshes[pt];
        for (pt = this.transformNodes.length - 1; pt >= 0; pt--)
          if (this.transformNodes[pt].id === tt) return this.transformNodes[pt];
        for (pt = this.cameras.length - 1; pt >= 0; pt--)
          if (this.cameras[pt].id === tt) return this.cameras[pt];
        for (pt = this.lights.length - 1; pt >= 0; pt--)
          if (this.lights[pt].id === tt) return this.lights[pt];
        for (pt = this.skeletons.length - 1; pt >= 0; pt--) {
          const ht = this.skeletons[pt];
          for (let pt = ht.bones.length - 1; pt >= 0; pt--)
            if (ht.bones[pt].id === tt) return ht.bones[pt]
        }
        return null
      }
      getNodeById(tt) {
        const pt = this.getMeshById(tt);
        if (pt) return pt;
        const ht = this.getTransformNodeById(tt);
        if (ht) return ht;
        const Lt = this.getLightById(tt);
        if (Lt) return Lt;
        const Rt = this.getCameraById(tt);
        if (Rt) return Rt;
        const At = this.getBoneById(tt);
        return At || null
      }
      getNodeByName(tt) {
        const pt = this.getMeshByName(tt);
        if (pt) return pt;
        const ht = this.getTransformNodeByName(tt);
        if (ht) return ht;
        const Lt = this.getLightByName(tt);
        if (Lt) return Lt;
        const Rt = this.getCameraByName(tt);
        if (Rt) return Rt;
        const At = this.getBoneByName(tt);
        return At || null
      }
      getMeshByName(tt) {
        for (let pt = 0; pt < this.meshes.length; pt++)
          if (this.meshes[pt].name === tt) return this.meshes[pt];
        return null
      }
      getTransformNodeByName(tt) {
        for (let pt = 0; pt < this.transformNodes.length; pt++)
          if (this.transformNodes[pt].name === tt) return this.transformNodes[pt];
        return null
      }
      getLastSkeletonById(tt) {
        for (let pt = this.skeletons.length - 1; pt >= 0; pt--)
          if (this.skeletons[pt].id === tt) return this.skeletons[pt];
        return null
      }
      getSkeletonByUniqueId(tt) {
        for (let pt = 0; pt < this.skeletons.length; pt++)
          if (this.skeletons[pt].uniqueId === tt) return this.skeletons[pt];
        return null
      }
      getSkeletonById(tt) {
        for (let pt = 0; pt < this.skeletons.length; pt++)
          if (this.skeletons[pt].id === tt) return this.skeletons[pt];
        return null
      }
      getSkeletonByName(tt) {
        for (let pt = 0; pt < this.skeletons.length; pt++)
          if (this.skeletons[pt].name === tt) return this.skeletons[pt];
        return null
      }
      getMorphTargetManagerById(tt) {
        for (let pt = 0; pt < this.morphTargetManagers.length; pt++)
          if (this.morphTargetManagers[pt].uniqueId === tt) return this.morphTargetManagers[pt];
        return null
      }
      getMorphTargetById(tt) {
        for (let pt = 0; pt < this.morphTargetManagers.length; ++pt) {
          const ht = this.morphTargetManagers[pt];
          for (let pt = 0; pt < ht.numTargets; ++pt) {
            const Lt = ht.getTarget(pt);
            if (Lt.id === tt) return Lt
          }
        }
        return null
      }
      getMorphTargetByName(tt) {
        for (let pt = 0; pt < this.morphTargetManagers.length; ++pt) {
          const ht = this.morphTargetManagers[pt];
          for (let pt = 0; pt < ht.numTargets; ++pt) {
            const Lt = ht.getTarget(pt);
            if (Lt.name === tt) return Lt
          }
        }
        return null
      }
      getPostProcessByName(tt) {
        for (let pt = 0; pt < this.postProcesses.length; ++pt) {
          const ht = this.postProcesses[pt];
          if (ht.name === tt) return ht
        }
        return null
      }
      isActiveMesh(tt) {
        return -1 !== this._activeMeshes.indexOf(tt)
      }
      get uid() {
        return this._uid || (this._uid = Lt.j.RandomId()), this._uid
      }
      addExternalData(tt, pt) {
        return this._externalData || (this._externalData = new Gt), this._externalData.add(tt, pt)
      }
      getExternalData(tt) {
        return this._externalData ? this._externalData.get(tt) : null
      }
      getOrAddExternalDataWithFactory(tt, pt) {
        return this._externalData || (this._externalData = new Gt), this._externalData.getOrAddWithFactory(tt, pt)
      }
      removeExternalData(tt) {
        return this._externalData.remove(tt)
      }
      _evaluateSubMesh(tt, pt, ht, Lt) {
        if (Lt || tt.isInFrustum(this._frustumPlanes)) {
          for (let Lt = 0, Rt = this._evaluateSubMeshStage; Lt < Rt.length; Lt++) {
            Rt[Lt].action(pt, tt)
          }
          const ht = tt.Jr();
          null !== ht && void 0 !== ht && (ht.hasRenderTargetTextures && null != ht.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(ht) && (this._processedMaterials.push(ht), this._materialsRenderTargets.concatWithNoDuplicate(ht.getRenderTargetTextures())), this._renderingManager.dispatch(tt, pt, ht))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(tt) {
        this._preventFreeActiveMeshesAndRenderingGroups !== tt && (tt && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = tt)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let tt = 0; tt < this.activeCameras.length; tt++) {
            const pt = this.activeCameras[tt];
            pt && pt._activeMeshes && pt._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let tt = 0; tt < this.textures.length; tt++) {
            const pt = this.textures[tt];
            pt && pt.renderList && pt.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const bt = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const tt of bt) tt.objectRenderer._freezeActiveMeshes(Lt);
          return this._freezeActiveMeshesCancel = (0, Rt.e)((() => {
            let tt = !0,
              pt = !0;
            for (const ht of bt) tt && (tt = ht.objectRenderer._isFrozen), pt && (pt = null !== ht.objectRenderer._freezeActiveMeshesCancel);
            if (tt) return !0;
            if (!pt) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = At, this._skipEvaluateActiveMeshesCompletely = tt, pt?.()
          }), ((tt, pt) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), pt) {
              const pt = "Scene: Timeout while waiting for meshes to be frozen.";
              ht ? ht(pt) : (hh.c.Error(pt), tt && hh.c.Error(tt))
            } else {
              const pt = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              ht ? ht(pt) : (hh.c.Error(pt), tt && (hh.c.Error(tt), tt.stack && hh.c.Error(tt.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = At, this._skipEvaluateActiveMeshesCompletely = tt, Lt)
              for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._freeze();
            pt && pt()
          } else ht && ht("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let tt = 0; tt < this.meshes.length; tt++) {
          const pt = this.meshes[tt];
          pt._internalAbstractMeshDataInfo && (pt._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const tt = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const pt of tt) pt.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(tt) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => tt.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const tt = this._activeMeshes.length;
            for (let pt = 0; pt < tt; pt++) {
              this._activeMeshes.data[pt].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const tt = this._activeParticleSystems.length;
            for (let pt = 0; pt < tt; pt++) this._activeParticleSystems.data[pt].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let Rt = 0, At = this._beforeEvaluateActiveMeshStage; Rt < At.length; Rt++) {
          At[Rt].action()
        }
        const tt = this.getActiveMeshCandidates(),
          pt = tt.length,
          ht = xt.b.Enabled,
          Lt = this.customLODSelector;
        for (let Rt = 0; Rt < pt; Rt++) {
          const pt = tt.data[Rt],
            At = !Lt && !pt.qJ && !pt._internalMeshDataInfo?._LODLevels.length;
          let bt, Ut;
          if ((At || (bt = pt._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), bt ? bt[1] = -1 : (bt = [pt, -1], pt._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, bt))), !pt.isBlocked) && (ht && this._totalVertices.addCount(pt.getTotalVertices(), !1), pt.isReady() && pt.isEnabled() && !pt.sm.hasAZeroComponent)) {
            if (pt.computeWorldMatrix(), pt.actionManager && pt.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(pt), At) Ut = pt;
            else if (Ut = Lt ? Lt(pt, this.activeCamera) : pt.getLOD(this.activeCamera), bt[0] = Ut, bt[1] = this._frameId, void 0 === Ut || null === Ut) continue;
            if (Ut !== pt && 0 !== Ut.billboardMode && Ut.computeWorldMatrix(), pt._preActivate(), pt.isVisible && pt.visibility > 0 && 0 !== (pt.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || pt.zr || pt.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(pt), this.activeCamera._activeMeshes.push(pt), Ut !== pt && Ut._activate(this._renderId, !1);
              for (let tt = 0, ht = this._preActiveMeshStage; tt < ht.length; tt++) {
                ht[tt].action(pt)
              }
              pt._activate(this._renderId, !1) && (pt.qJ ? pt._internalAbstractMeshDataInfo._actAsRegularMesh && (Ut = pt) : Ut._internalAbstractMeshDataInfo._onlyForInstances = !1, Ut._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(pt, Ut)), pt._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let tt = 0; tt < this.eW.length; tt++) {
            const pt = this.eW[tt];
            if (!pt.isStarted() || !pt.emitter) continue;
            const ht = pt.emitter;
            ht.position && !ht.isEnabled() || (this._activeParticleSystems.push(pt), pt.animate(), this._renderingManager.dispatchParticles(pt))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(tt) {
        this._skeletonsEnabled && tt.skeleton && (this._activeSkeletons.pushNoDuplicate(tt.skeleton) && (tt.skeleton.prepare(), this._activeBones.addCount(tt.skeleton.bones.length, !1)), tt.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(tt) && this.frameGraph && tt.applySkeleton(tt.skeleton))
      }
      _activeMesh(tt, pt) {
        this._prepareSkeleton(pt);
        let ht = tt.Vkt || tt.qJ || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || pt.zr;
        if (pt && pt.FX && pt.FX.length > 0) {
          const Lt = this.getActiveSubMeshCandidates(pt),
            Rt = Lt.length;
          ht = ht || 1 === Rt;
          for (let At = 0; At < Rt; At++) {
            const Rt = Lt.data[At];
            this._evaluateSubMesh(Rt, pt, tt, ht)
          }
        }
      }
      updateTransformMatrix(tt) {
        const pt = this.activeCamera;
        if (pt)
          if (pt._renderingMultiview) {
            const ht = pt._rigCameras[0],
              Lt = pt._rigCameras[1];
            this.setTransformMatrix(ht.getViewMatrix(), ht.getProjectionMatrix(tt), Lt.getViewMatrix(), Lt.getProjectionMatrix(tt))
          } else this.setTransformMatrix(pt.getViewMatrix(), pt.getProjectionMatrix(tt))
      }
      _bindFrameBuffer(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (tt && tt._multiviewTexture ? tt._multiviewTexture._bindFrameBuffer() : tt && tt.outputRenderTarget ? tt.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), pt && this._clearFrameBuffer(tt)
      }
      _clearFrameBuffer(tt) {
        if (tt && tt._multiviewTexture);
        else if (tt && tt.outputRenderTarget && !tt._renderingMultiview) {
          const pt = tt.outputRenderTarget;
          pt.onClearObservable.hasObservers() ? pt.onClearObservable.notifyObservers(this._engine) : pt.skipInitialClear || tt.isRightCamera || (this.autoClear && this._engine.clear(pt.clearColor || this._clearColor, !pt._cleared, !0, !0), pt._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (tt && tt._skipRendering) return;
        const Rt = this._engine;
        if (this._activeCamera = tt, !this.activeCamera) throw new Error("Active camera not set");
        if (Rt.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && ht) {
          let pt = !0;
          tt._renderingMultiview && tt.outputRenderTarget && (pt = tt.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, tt.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), tt._renderingMultiview && tt.outputRenderTarget && (tt.outputRenderTarget.skipInitialClear = pt)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = tt.outputRenderTarget?.renderPassId ?? tt.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let Lt = 0; Lt < this._softwareSkinnedMeshes.length; Lt++) {
          const tt = this._softwareSkinnedMeshes.data[Lt];
          tt.applySkeleton(tt.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), tt.customRenderTargets && tt.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(tt.customRenderTargets), pt && pt.customRenderTargets && pt.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(pt.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let Lt = 0, Ut = this._gatherActiveCameraRenderTargetsStage; Lt < Ut.length; Lt++) {
          Ut[Lt].action(this._renderTargets)
        }
        let At = !1;
        if (this.renderTargetsEnabled) {
          let tt;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            Lt.j.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const pt = this.getBoundingBoxRenderer?.();
            for (let ht = 0; ht < this._renderTargets.length; ht++) {
              const Lt = this._renderTargets.data[ht];
              if (Lt._shouldRender()) {
                this._renderId++;
                const ht = Lt.activeCamera && Lt.activeCamera !== this.activeCamera;
                pt && !tt && (tt = pt.renderList.length > 0 ? pt.renderList.data.slice() : [], tt.length = pt.renderList.length), Lt.render(ht, this.dumpNextRenderTargets), At = !0
              }
            }
            pt && tt && (pt.renderList.data = tt, pt.renderList.length = tt.length), Lt.j.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const pt = this.getBoundingBoxRenderer?.();
            pt && !tt && (tt = pt.renderList.length > 0 ? pt.renderList.data.slice() : [], tt.length = pt.renderList.length);
            for (let tt = 0, ht = this._cameraDrawRenderTargetStage; tt < ht.length; tt++) {
              At = ht[tt].action(this.activeCamera) || At
            }
            pt && tt && (pt.renderList.data = tt, pt.renderList.length = tt.length)
          }
          this._intermediateRendering = !1
        }
        At && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || tt._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let Lt = 0, Ut = this._beforeCameraDrawStage; Lt < Ut.length; Lt++) {
          Ut[Lt].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const bt = Rt.snapshotRendering && 1 === Rt.snapshotRenderingMode;
        bt && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !bt), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let Lt = 0, Ut = this._afterCameraDrawStage; Lt < Ut.length; Lt++) {
          Ut[Lt].action(this.activeCamera)
        }
        if (this.postProcessManager && !tt._multiviewTexture) {
          const pt = tt.outputRenderTarget ? tt.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(tt.isIntermediate, pt)
        }
        for (let Lt = 0, Ut = this._afterCameraPostProcessStage; Lt < Ut.length; Lt++) {
          Ut[Lt].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === tt.cameraRigMode || tt._renderingMultiview) return tt._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(tt, void 0, pt), void this.onAfterRenderCameraObservable.notifyObservers(tt);
        if (tt._useMultiviewToSingleView) this._renderMultiviewToSingleView(tt);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(tt);
          for (let pt = 0; pt < tt._rigCameras.length; pt++) this._renderForCamera(tt._rigCameras[pt], tt)
        }
        this._activeCamera = tt, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(tt)
      }
      _checkIntersections() {
        for (let tt = 0; tt < this._meshesForIntersections.length; tt++) {
          const pt = this._meshesForIntersections.data[tt];
          if (pt.actionManager)
            for (let tt = 0; pt.actionManager && tt < pt.actionManager.actions.length; tt++) {
              const ht = pt.actionManager.actions[tt];
              if (12 === ht.trigger || 13 === ht.trigger) {
                const tt = ht.getTriggerParameter(),
                  Lt = tt.mesh ? tt.mesh : tt,
                  Rt = Lt.Nkt(pt, tt.usePreciseIntersection),
                  At = pt._intersectionsInProgress.indexOf(Lt);
                Rt && -1 === At ? 12 === ht.trigger ? (ht._executeCurrent(rt.CreateNew(pt, void 0, Lt)), pt._intersectionsInProgress.push(Lt)) : 13 === ht.trigger && pt._intersectionsInProgress.push(Lt) : !Rt && At > -1 && (13 === ht.trigger && ht._executeCurrent(rt.CreateNew(pt, void 0, Lt)), pt.actionManager.hasSpecificTrigger(13, (tt => {
                  const pt = tt.mesh ? tt.mesh : tt;
                  return Lt === pt
                })) && 13 !== ht.trigger || pt._intersectionsInProgress.splice(At, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(tt) {}
      _animate(tt) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let tt = Math.max(Uh.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Uh.MaxDeltaTime)) + this._timeAccumulator;
          const pt = this._engine.getTimeStep(),
            ht = 1e3 / pt / 1e3;
          let Lt = 0;
          const Rt = this._engine.getLockstepMaxSteps();
          let At = Math.floor(tt / pt);
          for (At = Math.min(At, Rt); tt > 0 && Lt < At;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = pt * ht, this._animate(pt), this.onAfterAnimationsObservable.notifyObservers(this), this.F_ && this._advancePhysicsEngineStep(pt), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, Lt++, tt -= pt;
          this._timeAccumulator = tt < 0 ? 0 : tt
        } else {
          const tt = this.useConstantAnimationDeltaTime ? 16 : Math.max(Uh.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Uh.MaxDeltaTime));
          this._animationRatio = .06 * tt, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.F_ && this._advancePhysicsEngineStep(tt)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(tt) {
        if (tt?.outputRenderTarget && !tt?.isRigCamera && (tt.outputRenderTarget._cleared = !1), tt?.rigCameras?.length)
          for (let pt = 0; pt < tt.rigCameras.length; ++pt) {
            const ht = tt.rigCameras[pt].outputRenderTarget;
            ht && (ht._cleared = !1)
          }
      }
      resetDrawCache(tt) {
        if (this.meshes)
          for (const pt of this.meshes) pt.resetDrawCache(tt)
      }
      _renderWithFrameGraph() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          pt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, tt)
          for (const ht of this.cameras)
            if (ht.update(), 0 !== ht.cameraRigMode)
              for (let tt = 0; tt < ht._rigCameras.length; tt++) ht._rigCameras[tt].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(pt)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(tt) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const pt = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Lt.j.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let tt = 0; tt < this._renderTargets.length; tt++) {
            const ht = this._renderTargets.data[tt],
              Lt = ht.activeCamera || pt;
            this._renderRenderTarget(ht, Lt, !0, this.dumpNextRenderTargets)
          }
          Lt.j.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let ht = 0, Lt = this._beforeClearStage; ht < Lt.length; ht++) {
          Lt[ht].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const pt = this.getActiveMeshCandidates(),
            ht = pt.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let tt = 0; tt < ht; tt++) {
                const ht = pt.data[tt];
                ht._internalAbstractMeshDataInfo._wasActiveLastFrame && ht.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const tt = this._activeParticleSystems.length;
              for (let pt = 0; pt < tt; pt++) this._activeParticleSystems.data[pt].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let Lt = 0; Lt < ht; Lt++) {
              const ht = pt.data[Lt];
              ht._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, ht.isBlocked || (this._totalVertices.addCount(ht.getTotalVertices(), !1), ht.isReady() && ht.isEnabled() && !ht.sm.hasAZeroComponent && (ht.computeWorldMatrix(tt), ht.actionManager && ht.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(ht)))
            }
            if (this.particlesEnabled)
              for (let tt = 0; tt < this.eW.length; tt++) {
                const pt = this.eW[tt];
                if (!pt.isStarted() || !pt.emitter) continue;
                const ht = pt.emitter;
                ht.position && !ht.isEnabled() || (this._activeParticleSystems.push(pt), pt.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, tt._shouldRender()) {
          if (this._renderId++, this.activeCamera = pt, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), tt.render(ht, Lt)
        }
        this._intermediateRendering = !1
      }
      render() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.mF) return;
        const ht = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(tt, pt)
        } finally {
          this._renderingMeshEvaluationDepth = ht
        }
      }
      _renderFrame(tt, pt) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Kt.d.bJ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const ht of this.activeCameras) this._checkCameraRenderTarget(ht);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), pt || this.animate();
        for (let ht = 0, Lt = this._beforeCameraUpdateStage; ht < Lt.length; ht++) {
          Lt[ht].action()
        }
        if (tt)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let ht = 0; ht < this.activeCameras.length; ht++) {
              const tt = this.activeCameras[ht];
              if (tt.update(), 0 !== tt.cameraRigMode)
                for (let pt = 0; pt < tt._rigCameras.length; pt++) tt._rigCameras[pt].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let ht = 0; ht < this.activeCamera._rigCameras.length; ht++) this.activeCamera._rigCameras[ht].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(tt, pt);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const tt = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            Lt.j.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let pt = 0; pt < this.customRenderTargets.length; pt++) {
              const ht = this.customRenderTargets[pt],
                Lt = ht.activeCamera || this.activeCamera;
              this._renderRenderTarget(ht, Lt, tt !== Lt, this.dumpNextRenderTargets)
            }
            Lt.j.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = tt?.renderPassId ?? 0, this.activeCamera = tt, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let pt = 0, ht = this._beforeClearStage; pt < ht.length; pt++) {
            ht[pt].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let pt = 0, ht = this._gatherRenderTargetsStage; pt < ht.length; pt++) {
            ht[pt].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let pt = 0; pt < this.activeCameras.length; pt++) this._processSubCameras(this.activeCameras[pt], pt > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let ht = 0, Lt = this._afterRenderStage; ht < Lt.length; ht++) {
          Lt[ht].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let tt = 0; tt < this._toBeDisposed.length; tt++) {
            const pt = this._toBeDisposed[tt];
            pt && pt.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let tt = 0; tt < this.materials.length; tt++) this.materials[tt].freeze()
      }
      unfreezeMaterials() {
        for (let tt = 0; tt < this.materials.length; tt++) this.materials[tt].unfreeze()
      }
      dispose() {
        if (this.mF) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, Qt.c)(this.stopAllAnimations)) {
          for (const tt of this._activeAnimatables) tt.onAnimationEndObservable.clear(), tt.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const tt = this._activeRequests.slice();
        for (const At of tt) At.abort();
        this._activeRequests.length = 0;
        try {
          this.iJ.notifyObservers(this)
        } catch (Rt) {
          hh.c.Error("An error occurred while calling onDisposeObservable!", Rt)
        }
        this.detachControl();
        const pt = this._engine.getInputElement?.();
        if (pt)
          for (let At = 0; At < this.cameras.length; At++) this.cameras[At].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (tt => tt.dispose(!0))), this._disposeList(this.transformNodes, (tt => tt.dispose(!0)));
        const ht = this.cameras;
        this._disposeList(ht), this._disposeList(this.eW), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let Lt = this._engine.scenes.indexOf(this);
        if (Lt > -1 && this._engine.scenes.splice(Lt, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Kt.i)(), It.d._LastCreatedScene === this) {
          It.d._LastCreatedScene = null;
          let tt = It.d.Instances.length - 1;
          for (; tt >= 0;) {
            const pt = It.d.Instances[tt];
            if (pt.scenes.length > 0) {
              It.d._LastCreatedScene = pt.scenes[this._engine.scenes.length - 1];
              break
            }
            tt--
          }
        }
        Lt = this._engine._virtualScenes.indexOf(this), Lt > -1 && this._engine._virtualScenes.splice(Lt, 1), this._engine.wipeCaches(!0), this.iJ.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(tt, pt) {
        const ht = tt.slice(0);
        pt = pt ?? (tt => tt.dispose());
        for (const Lt of ht) pt(Lt);
        tt.length = 0
      }
      get mF() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let tt = 0; tt < this.meshes.length; tt++) {
          const pt = this.meshes[tt].geometry;
          pt && pt.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const tt of this.textures) {
          tt._buffer && (tt._buffer = null)
        }
      }
      getWorldExtends(tt) {
        const pt = new kt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          ht = new kt.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        tt = tt || (() => !0);
        const Lt = this.meshes.filter(tt);
        for (const Rt of Lt) {
          if (Rt.computeWorldMatrix(!0), !Rt.FX || 0 === Rt.FX.length || Rt.infiniteDistance) continue;
          const tt = Rt.I6(),
            Lt = tt.boundingBox.minimumWorld,
            At = tt.boundingBox.maximumWorld;
          kt.s.CheckExtends(Lt, pt, ht), kt.s.CheckExtends(At, pt, ht)
        }
        return pt.x === Number.MAX_VALUE ? {
          min: kt.s.Zero(),
          max: kt.s.Zero()
        } : {
          min: pt,
          max: ht
        }
      }
      createPickingRay(tt, pt, ht, Lt) {
        throw (0, Qt.k)("Ray")
      }
      createPickingRayToRef(tt, pt, ht, Lt, Rt) {
        throw (0, Qt.k)("Ray")
      }
      createPickingRayInCameraSpace(tt, pt, ht) {
        throw (0, Qt.k)("Ray")
      }
      createPickingRayInCameraSpaceToRef(tt, pt, ht, Lt) {
        throw (0, Qt.k)("Ray")
      }
      BO(tt, pt, ht, Lt, Rt, At) {
        const bt = (0, Qt.k)("Ray", !0);
        return bt && hh.c.Warn(bt), new Ot.c
      }
      pickWithBoundingInfo(tt, pt, ht, Lt, Rt) {
        const At = (0, Qt.k)("Ray", !0);
        return At && hh.c.Warn(At), new Ot.c
      }
      pickWithRay(tt, pt, ht, Lt) {
        throw (0, Qt.k)("Ray")
      }
      multiPick(tt, pt, ht, Lt, Rt) {
        throw (0, Qt.k)("Ray")
      }
      multiPickWithRay(tt, pt, ht) {
        throw (0, Qt.k)("Ray")
      }
      setPointerOverMesh(tt, pt, ht) {
        this._inputManager.setPointerOverMesh(tt, pt, ht)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const tt of this.geometries) tt._rebuild();
        for (const tt of this.meshes) tt._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const tt of this._components) tt.rebuild();
        for (const tt of this.eW) tt.rebuild();
        if (this.spriteManagers)
          for (const tt of this.spriteManagers) tt.rebuild()
      }
      _rebuildTextures() {
        for (const tt of this.textures) tt._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(tt, pt, ht) {
        if (void 0 === pt) return tt;
        const Lt = [];
        for (const Rt in tt) {
          const At = tt[Rt];
          et.d && et.d.MatchesQuery(At, pt) && (!ht || ht(At)) && Lt.push(At)
        }
        return Lt
      }
      getMeshesByTags(tt, pt) {
        return this._getByTags(this.meshes, tt, pt)
      }
      getCamerasByTags(tt, pt) {
        return this._getByTags(this.cameras, tt, pt)
      }
      getLightsByTags(tt, pt) {
        return this._getByTags(this.lights, tt, pt)
      }
      getMaterialByTags(tt, pt) {
        return this._getByTags(this.materials, tt, pt).concat(this._getByTags(this.multiMaterials, tt, pt))
      }
      getTransformNodesByTags(tt, pt) {
        return this._getByTags(this.transformNodes, tt, pt)
      }
      setRenderingOrder(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(tt, pt, ht, Lt)
      }
      setRenderingAutoClearDepthStencil(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(tt, pt, ht, Lt)
      }
      getAutoClearDepthStencilSetup(tt) {
        return this._renderingManager.getAutoClearDepthStencilSetup(tt)
      }
      _forceBlockMaterialDirtyMechanism(tt) {
        this._blockMaterialDirtyMechanism = tt
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(tt) {
        this._blockMaterialDirtyMechanism !== tt && (this._blockMaterialDirtyMechanism = tt, tt || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(tt, pt) {
        if (!this._blockMaterialDirtyMechanism)
          for (const ht of this.materials) pt && !pt(ht) || ht.TAt(tt)
      }
      _loadFile(tt, pt, ht, Lt, Rt, At, bt) {
        const Ut = (0, zt.s)(tt, pt, ht, Lt ? this.offlineProvider : void 0, Rt, At, bt);
        return this._activeRequests.push(Ut), Ut.onCompleteObservable.add((tt => {
          this._activeRequests.splice(this._activeRequests.indexOf(tt), 1)
        })), Ut
      }
      async _loadFileAsync(tt, pt, ht, Lt, Rt) {
        return await new Promise(((At, bt) => {
          this._loadFile(tt, (tt => {
            At(tt)
          }), pt, ht, Lt, ((tt, pt) => {
            bt(pt)
          }), Rt)
        }))
      }
      async _loadDelayedFileAsync(tt, pt, ht) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const Lt = `${tt}|${pt?"binary":"string"}`;
        let Rt = this._delayedFileRequests.get(Lt);
        if (!Rt) {
          Rt = pt ? this._loadFileAsync(tt, void 0, ht, !0) : this._loadFileAsync(tt, void 0, ht, !1);
          const At = Rt;
          (async () => {
            try {
              await At
            } catch {}
            this._delayedFileRequests?.delete(Lt)
          })(), this._delayedFileRequests.set(Lt, Rt)
        }
        return await Rt
      }
      _requestFile(tt, pt, ht, Lt, Rt, At, bt) {
        const Ut = (0, zt.D)(tt, pt, ht, Lt ? this.offlineProvider : void 0, Rt, At, bt);
        return this._activeRequests.push(Ut), Ut.onCompleteObservable.add((tt => {
          this._activeRequests.splice(this._activeRequests.indexOf(tt), 1)
        })), Ut
      }
      async _requestFileAsync(tt, pt, ht, Lt, Rt) {
        return await new Promise(((At, bt) => {
          this._requestFile(tt, (tt => {
            At(tt)
          }), pt, ht, Lt, (tt => {
            bt(tt)
          }), Rt)
        }))
      }
      _readFile(tt, pt, ht, Lt, Rt) {
        const At = (0, zt.x)(tt, pt, ht, Lt, Rt);
        return this._activeRequests.push(At), At.onCompleteObservable.add((tt => {
          this._activeRequests.splice(this._activeRequests.indexOf(tt), 1)
        })), At
      }
      async _readFileAsync(tt, pt, ht) {
        return await new Promise(((Lt, Rt) => {
          this._readFile(tt, (tt => {
            Lt(tt)
          }), pt, ht, (tt => {
            Rt(tt)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, Qt.k)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(tt) {
        return this.setActiveCameraById(tt)
      }
      getMaterialByID(tt) {
        return this.getMaterialById(tt)
      }
      getLastMaterialByID(tt) {
        return this.getLastMaterialById(tt)
      }
      getTextureByUniqueID(tt) {
        return this.getTextureByUniqueId(tt)
      }
      getCameraByID(tt) {
        return this.getCameraById(tt)
      }
      getCameraByUniqueID(tt) {
        return this.getCameraByUniqueId(tt)
      }
      getBoneByID(tt) {
        return this.getBoneById(tt)
      }
      getLightByID(tt) {
        return this.getLightById(tt)
      }
      getLightByUniqueID(tt) {
        return this.getLightByUniqueId(tt)
      }
      getParticleSystemByID(tt) {
        return this.getParticleSystemById(tt)
      }
      getGeometryByID(tt) {
        return this.getGeometryById(tt)
      }
      getMeshByID(tt) {
        return this.getMeshById(tt)
      }
      getMeshByUniqueID(tt) {
        return this.getMeshByUniqueId(tt)
      }
      getLastMeshByID(tt) {
        return this.getLastMeshById(tt)
      }
      getMeshesByID(tt) {
        return this.getMeshesById(tt)
      }
      getTransformNodeByID(tt) {
        return this.getTransformNodeById(tt)
      }
      getTransformNodeByUniqueID(tt) {
        return this.getTransformNodeByUniqueId(tt)
      }
      getTransformNodesByID(tt) {
        return this.getTransformNodesById(tt)
      }
      getNodeByID(tt) {
        return this.getNodeById(tt)
      }
      getLastEntryByID(tt) {
        return this.getLastEntryById(tt)
      }
      getLastSkeletonByID(tt) {
        return this.getLastSkeletonById(tt)
      }
    }
    Uh.FOGMODE_NONE = 0, Uh.FOGMODE_EXP = 1, Uh.FOGMODE_EXP2 = 2, Uh.FOGMODE_LINEAR = 3, Uh.MinDeltaTime = 1, Uh.MaxDeltaTime = 1e3, Uh._OriginalDefaultMaterialFactory = Uh.DefaultMaterialFactory;
    let Gh = !1;

    function eh() {
      Gh || (Gh = !0, (0, Lh.e)("BABYLON.Scene", Uh))
    }(tp = Uh.prototype).sortActiveAnimatables ?? (tp.sortActiveAnimatables = (0, Qt.j)("Scene", "sortActiveAnimatables")), (pp = Uh.prototype).beginWeightedAnimation ?? (pp.beginWeightedAnimation = (0, Qt.j)("Scene", "beginWeightedAnimation")), (hp = Uh.prototype).beginAnimation ?? (hp.beginAnimation = (0, Qt.j)("Scene", "beginAnimation")), (Lp = Uh.prototype).beginHierarchyAnimation ?? (Lp.beginHierarchyAnimation = (0, Qt.j)("Scene", "beginHierarchyAnimation")), (Rp = Uh.prototype).beginDirectAnimation ?? (Rp.beginDirectAnimation = (0, Qt.j)("Scene", "beginDirectAnimation")), (Ap = Uh.prototype).beginDirectHierarchyAnimation ?? (Ap.beginDirectHierarchyAnimation = (0, Qt.j)("Scene", "beginDirectHierarchyAnimation")), (bp = Uh.prototype).getAnimatableByTarget ?? (bp.getAnimatableByTarget = (0, Qt.j)("Scene", "getAnimatableByTarget")), (Up = Uh.prototype).getAllAnimatablesByTarget ?? (Up.getAllAnimatablesByTarget = (0, Qt.j)("Scene", "getAllAnimatablesByTarget")), (Gp = Uh.prototype).stopAllAnimations ?? (Gp.stopAllAnimations = (0, Qt.j)("Scene", "stopAllAnimations")), (ep = Uh.prototype).getSoundByName ?? (ep.getSoundByName = (0, Qt.j)("Scene", "getSoundByName")), (kp = Uh.prototype).createOrUpdateSelectionOctree ?? (kp.createOrUpdateSelectionOctree = (0, Qt.j)("Scene", "createOrUpdateSelectionOctree")), (mp = Uh.prototype).createDefaultLight ?? (mp.createDefaultLight = (0, Qt.j)("Scene", "createDefaultLight")), (Tp = Uh.prototype).createDefaultCamera ?? (Tp.createDefaultCamera = (0, Qt.j)("Scene", "createDefaultCamera")), (Op = Uh.prototype).createDefaultCameraOrLight ?? (Op.createDefaultCameraOrLight = (0, Qt.j)("Scene", "createDefaultCameraOrLight")), (rp = Uh.prototype).createDefaultSkybox ?? (rp.createDefaultSkybox = (0, Qt.j)("Scene", "createDefaultSkybox")), (fp = Uh.prototype).createDefaultEnvironment ?? (fp.createDefaultEnvironment = (0, Qt.j)("Scene", "createDefaultEnvironment")), (Kp = Uh.prototype).createDefaultVRExperience ?? (Kp.createDefaultVRExperience = (0, Qt.j)("Scene", "createDefaultVRExperience")), (ip = Uh.prototype).createDefaultXRExperienceAsync ?? (ip.createDefaultXRExperienceAsync = (0, Qt.j)("Scene", "createDefaultXRExperienceAsync")), (qp = Uh.prototype).getGlowLayerByName ?? (qp.getGlowLayerByName = (0, Qt.j)("Scene", "getGlowLayerByName")), (op = Uh.prototype).getHighlightLayerByName ?? (op.getHighlightLayerByName = (0, Qt.j)("Scene", "getHighlightLayerByName")), (Ip = Uh.prototype).getSelectionOutlineLayerByName ?? (Ip.getSelectionOutlineLayerByName = (0, Qt.j)("Scene", "getSelectionOutlineLayerByName")), (Qp = Uh.prototype).removeLensFlareSystem ?? (Qp.removeLensFlareSystem = (0, Qt.j)("Scene", "removeLensFlareSystem")), (Yp = Uh.prototype).addLensFlareSystem ?? (Yp.addLensFlareSystem = (0, Qt.j)("Scene", "addLensFlareSystem")), (Bp = Uh.prototype).getLensFlareSystemByName ?? (Bp.getLensFlareSystemByName = (0, Qt.j)("Scene", "getLensFlareSystemByName")), (Dp = Uh.prototype).getLensFlareSystemByID ?? (Dp.getLensFlareSystemByID = (0, Qt.j)("Scene", "getLensFlareSystemByID")), (Mp = Uh.prototype).getLensFlareSystemById ?? (Mp.getLensFlareSystemById = (0, Qt.j)("Scene", "getLensFlareSystemById")), (Cp = Uh.prototype).getPhysicsEngine ?? (Cp.getPhysicsEngine = (0, Qt.j)("Scene", "getPhysicsEngine")), (jp = Uh.prototype).enablePhysics ?? (jp.enablePhysics = (0, Qt.j)("Scene", "enablePhysics")), (lp = Uh.prototype).disablePhysicsEngine ?? (lp.disablePhysicsEngine = (0, Qt.j)("Scene", "disablePhysicsEngine")), (Xp = Uh.prototype).isPhysicsEnabled ?? (Xp.isPhysicsEnabled = (0, Qt.j)("Scene", "isPhysicsEnabled")), (sp = Uh.prototype).deleteCompoundImpostor ?? (sp.deleteCompoundImpostor = (0, Qt.j)("Scene", "deleteCompoundImpostor")), (dp = Uh.prototype).removeReflectionProbe ?? (dp.removeReflectionProbe = (0, Qt.j)("Scene", "removeReflectionProbe")), (Wp = Uh.prototype).addReflectionProbe ?? (Wp.addReflectionProbe = (0, Qt.j)("Scene", "addReflectionProbe")), (Pp = Uh.prototype).getBoundingBoxRenderer ?? (Pp.getBoundingBoxRenderer = (0, Qt.j)("Scene", "getBoundingBoxRenderer")), (gp = Uh.prototype).enableDepthRenderer ?? (gp.enableDepthRenderer = (0, Qt.j)("Scene", "enableDepthRenderer")), (Fp = Uh.prototype).disableDepthRenderer ?? (Fp.disableDepthRenderer = (0, Qt.j)("Scene", "disableDepthRenderer")), (np = Uh.prototype).enableFluidRenderer ?? (np.enableFluidRenderer = (0, Qt.j)("Scene", "enableFluidRenderer")), (vp = Uh.prototype).disableFluidRenderer ?? (vp.disableFluidRenderer = (0, Qt.j)("Scene", "disableFluidRenderer")), (Zp = Uh.prototype).enableGeometryBufferRenderer ?? (Zp.enableGeometryBufferRenderer = (0, Qt.j)("Scene", "enableGeometryBufferRenderer")), (yp = Uh.prototype).disableGeometryBufferRenderer ?? (yp.disableGeometryBufferRenderer = (0, Qt.j)("Scene", "disableGeometryBufferRenderer")), (Np = Uh.prototype).enableIblCdfGenerator ?? (Np.enableIblCdfGenerator = (0, Qt.j)("Scene", "enableIblCdfGenerator")), (wp = Uh.prototype).disableIblCdfGenerator ?? (wp.disableIblCdfGenerator = (0, Qt.j)("Scene", "disableIblCdfGenerator")), (xp = Uh.prototype).getOutlineRenderer ?? (xp.getOutlineRenderer = (0, Qt.j)("Scene", "getOutlineRenderer")), (Hp = Uh.prototype).enablePrePassRenderer ?? (Hp.enablePrePassRenderer = (0, Qt.j)("Scene", "enablePrePassRenderer")), (Vp = Uh.prototype).disablePrePassRenderer ?? (Vp.disablePrePassRenderer = (0, Qt.j)("Scene", "disablePrePassRenderer")), (cp = Uh.prototype).enableSubSurfaceForPrePass ?? (cp.enableSubSurfaceForPrePass = (0, Qt.j)("Scene", "enableSubSurfaceForPrePass")), (zp = Uh.prototype).disableSubSurfaceForPrePass ?? (zp.disableSubSurfaceForPrePass = (0, Qt.j)("Scene", "disableSubSurfaceForPrePass")), (ap = Uh.prototype).pickSprite ?? (ap.pickSprite = (0, Qt.j)("Scene", "pickSprite")), (Ep = Uh.prototype).pickSpriteWithRay ?? (Ep.pickSpriteWithRay = (0, Qt.j)("Scene", "pickSpriteWithRay")), (Sp = Uh.prototype).multiPickSprite ?? (Sp.multiPickSprite = (0, Qt.j)("Scene", "multiPickSprite")), (Jp = Uh.prototype).multiPickSpriteWithRay ?? (Jp.multiPickSpriteWithRay = (0, Qt.j)("Scene", "multiPickSpriteWithRay")), (th = Uh.prototype).setPointerOverSprite ?? (th.setPointerOverSprite = (0, Qt.j)("Scene", "setPointerOverSprite")), (ph = Uh.prototype).getPointerOverSprite ?? (ph.getPointerOverSprite = (0, Qt.j)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(Uh.prototype, "mainSoundTrack") || Object.defineProperty(Uh.prototype, "mainSoundTrack", (0, Qt.g)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(Uh.prototype, "soundTracks") || Object.defineProperty(Uh.prototype, "soundTracks", (0, Qt.g)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(Uh.prototype, "audioEnabled") || Object.defineProperty(Uh.prototype, "audioEnabled", (0, Qt.g)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(Uh.prototype, "headphone") || Object.defineProperty(Uh.prototype, "headphone", (0, Qt.g)("Scene", "headphone")), Object.getOwnPropertyDescriptor(Uh.prototype, "audioListenerPositionProvider") || Object.defineProperty(Uh.prototype, "audioListenerPositionProvider", (0, Qt.g)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(Uh.prototype, "audioListenerRotationProvider") || Object.defineProperty(Uh.prototype, "audioListenerRotationProvider", (0, Qt.g)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(Uh.prototype, "audioPositioningRefreshRate") || Object.defineProperty(Uh.prototype, "audioPositioningRefreshRate", (0, Qt.g)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(Uh.prototype, "selectionOctree") || Object.defineProperty(Uh.prototype, "selectionOctree", (0, Qt.g)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(Uh.prototype, "debugLayer") || Object.defineProperty(Uh.prototype, "debugLayer", (0, Qt.g)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(Uh.prototype, "gamepadManager") || Object.defineProperty(Uh.prototype, "gamepadManager", (0, Qt.g)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(Uh.prototype, "simplificationQueue") || Object.defineProperty(Uh.prototype, "simplificationQueue", (0, Qt.g)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(Uh.prototype, "onBeforePhysicsObservable") || Object.defineProperty(Uh.prototype, "onBeforePhysicsObservable", (0, Qt.g)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(Uh.prototype, "onAfterPhysicsObservable") || Object.defineProperty(Uh.prototype, "onAfterPhysicsObservable", (0, Qt.g)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(Uh.prototype, "reflectionProbes") || Object.defineProperty(Uh.prototype, "reflectionProbes", (0, Qt.g)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(Uh.prototype, "forceShowBoundingBoxes") || Object.defineProperty(Uh.prototype, "forceShowBoundingBoxes", (0, Qt.g)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(Uh.prototype, "depthPeelingRenderer") || Object.defineProperty(Uh.prototype, "depthPeelingRenderer", (0, Qt.g)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(Uh.prototype, "useOrderIndependentTransparency") || Object.defineProperty(Uh.prototype, "useOrderIndependentTransparency", (0, Qt.g)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(Uh.prototype, "fluidRenderer") || Object.defineProperty(Uh.prototype, "fluidRenderer", (0, Qt.g)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(Uh.prototype, "geometryBufferRenderer") || Object.defineProperty(Uh.prototype, "geometryBufferRenderer", (0, Qt.g)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(Uh.prototype, "iblCdfGenerator") || Object.defineProperty(Uh.prototype, "iblCdfGenerator", (0, Qt.g)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(Uh.prototype, "prePassRenderer") || Object.defineProperty(Uh.prototype, "prePassRenderer", (0, Qt.g)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(Uh.prototype, "subSurfaceConfiguration") || Object.defineProperty(Uh.prototype, "subSurfaceConfiguration", (0, Qt.g)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(Uh.prototype, "spriteManagers") || Object.defineProperty(Uh.prototype, "spriteManagers", (0, Qt.g)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(Uh.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(Uh.prototype, "onBeforeSpritesRenderingObservable", (0, Qt.g)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(Uh.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(Uh.prototype, "onAfterSpritesRenderingObservable", (0, Qt.g)("Scene", "onAfterSpritesRenderingObservable"))
  },
  45004: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      h: () => Rt
    });
    class Lt {}
    Lt.NAME_EFFECTLAYER = "EffectLayer", Lt.NAME_LAYER = "Layer", Lt.NAME_LENSFLARESYSTEM = "LensFlareSystem", Lt.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Lt.NAME_PARTICLESYSTEM = "ParticleSystem", Lt.NAME_GAMEPAD = "Gamepad", Lt.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", Lt.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", Lt.NAME_PREPASSRENDERER = "PrePassRenderer", Lt.NAME_DEPTHRENDERER = "DepthRenderer", Lt.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", Lt.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", Lt.NAME_SPRITE = "Sprite", Lt.NAME_SUBSURFACE = "SubSurface", Lt.NAME_OUTLINERENDERER = "Outline", Lt.NAME_PROCEDURALTEXTURE = "ProceduralTexture", Lt.NAME_SHADOWGENERATOR = "ShadowGenerator", Lt.NAME_OCTREE = "mkt", Lt.NAME_PHYSICSENGINE = "PhysicsEngine", Lt.NAME_AUDIO = "Audio", Lt.NAME_FLUIDRENDERER = "FluidRenderer", Lt.NAME_IBLCDFGENERATOR = "iblCDFGenerator", Lt.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", Lt.STEP_ISREADYFORMESH_EFFECTLAYER = 0, Lt.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, Lt.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, Lt.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, Lt.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, Lt.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, Lt.STEP_BEFORECAMERADRAW_PREPASS = 0, Lt.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, Lt.STEP_BEFORECAMERADRAW_LAYER = 2, Lt.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, Lt.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, Lt.STEP_BEFORERENDERINGMESH_PREPASS = 0, Lt.STEP_BEFORERENDERINGMESH_OUTLINE = 1, Lt.STEP_AFTERRENDERINGMESH_PREPASS = 0, Lt.STEP_AFTERRENDERINGMESH_OUTLINE = 1, Lt.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, Lt.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, Lt.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, Lt.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, Lt.STEP_BEFORECLEAR_PREPASS = 1, Lt.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, Lt.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, Lt.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, Lt.STEP_AFTERCAMERADRAW_PREPASS = 0, Lt.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, Lt.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, Lt.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, Lt.STEP_AFTERCAMERADRAW_LAYER = 4, Lt.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, Lt.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, Lt.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, Lt.STEP_AFTERRENDER_AUDIO = 0, Lt.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, Lt.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, Lt.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, Lt.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, Lt.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, Lt.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, Lt.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, Lt.STEP_POINTERMOVE_SPRITE = 0, Lt.STEP_POINTERDOWN_SPRITE = 0, Lt.STEP_POINTERUP_SPRITE = 0;
    class Rt extends Array {
      constructor(tt) {
        super(...tt)
      }
      static Create() {
        return Object.create(Rt.prototype)
      }
      registerStep(tt, pt, ht) {
        let Lt, Rt = 0;
        for (; Rt < this.length; Rt++) {
          if (Lt = this[Rt].index, tt < Lt) break
        }
        this.splice(Rt, 0, {
          index: tt,
          component: pt,
          action: ht.bind(pt)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  44827: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      e: () => Ut,
      h: () => Lt,
      l: () => Rt,
      n: () => At
    });

    function Lt(tt, pt, ht, Lt, Rt, At) {
      function bt(tt) {
        if (void 0 !== tt && "function" !== typeof tt) throw new TypeError("Function expected");
        return tt
      }
      for (var Ut, Gt = Lt.kind, et = "getter" === Gt ? "get" : "setter" === Gt ? "set" : "value", kt = !pt && tt ? Lt.static ? tt : tt.prototype : null, mt = pt || (kt ? Object.getOwnPropertyDescriptor(kt, Lt.name) : {}), Tt = !1, Ot = ht.length - 1; Ot >= 0; Ot--) {
        var rt = {};
        for (var ft in Lt) rt[ft] = "access" === ft ? {} : Lt[ft];
        for (var ft in Lt.access) rt.access[ft] = Lt.access[ft];
        rt.addInitializer = function(tt) {
          if (Tt) throw new TypeError("Cannot add initializers after decoration has completed");
          At.push(bt(tt || null))
        };
        var Kt = (0, ht[Ot])("accessor" === Gt ? {
          get: mt.get,
          set: mt.set
        } : mt[et], rt);
        if ("accessor" === Gt) {
          if (void 0 === Kt) continue;
          if (null === Kt || "object" !== typeof Kt) throw new TypeError("Object expected");
          (Ut = bt(Kt.get)) && (mt.get = Ut), (Ut = bt(Kt.set)) && (mt.set = Ut), (Ut = bt(Kt.init)) && Rt.unshift(Ut)
        } else(Ut = bt(Kt)) && ("field" === Gt ? Rt.unshift(Ut) : mt[et] = Ut)
      }
      kt && Object.defineProperty(kt, Lt.name, mt), Tt = !0
    }

    function Rt(tt, pt, ht) {
      for (var Lt = arguments.length > 2, Rt = 0; Rt < pt.length; Rt++) ht = Lt ? pt[Rt].call(tt, ht) : pt[Rt].call(tt);
      return Lt ? ht : void 0
    }

    function At(tt, pt, ht) {
      return "symbol" === typeof pt && (pt = pt.description ? "[".concat(pt.description, "]") : ""), Object.defineProperty(tt, "name", {
        configurable: !0,
        value: ht ? "".concat(ht, " ", pt) : pt
      })
    }
    Object.create;
    Object.create;

    function bt(tt, pt, ht, Lt) {
      if ("a" === ht && !Lt) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof pt ? tt !== pt || !Lt : !pt.has(tt)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === ht ? Lt : "a" === ht ? Lt.call(tt) : Lt ? Lt.value : pt.get(tt)
    }

    function Ut(tt, pt, ht, Lt, Rt) {
      if ("m" === Lt) throw new TypeError("Private method is not writable");
      if ("a" === Lt && !Rt) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof pt ? tt !== pt || !Rt : !pt.has(tt)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Lt ? Rt.call(tt, ht) : Rt ? Rt.value = ht : pt.set(tt, ht), ht
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);