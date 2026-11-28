export const id = 288;
export const ids = [288];
export const modules = {
  42085: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ,
      e: () => tJ,
      g: () => FJ,
      j: () => xJ
    });
    var eJ = cJ(41886),
      sJ = cJ(40256),
      nJ = cJ(42014),
      WJ = cJ(41926);
    class PJ {
      get uH() {
        return this._isDisposed
      }
      constructor(JJ, ZJ, cJ) {
        let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          nJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          PJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          xJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          FJ = arguments.length > 7 ? arguments[7] : void 0,
          iJ = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, WJ.c)(), JJ && JJ.rM ? this._engine = JJ.rM().TC() : this._engine = JJ, this._updatable = cJ, this._instanced = PJ, this._divisor = FJ || 1, this._label = iJ, ZJ instanceof eJ.c ? (this._data = null, this._buffer = ZJ) : (this._data = ZJ, this._buffer = null), this.byteStride = xJ ? sJ : sJ * Float32Array.BYTES_PER_ELEMENT, nJ || this.create()
      }
      createVertexBuffer(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          WJ = arguments.length > 6 ? arguments[6] : void 0;
        const PJ = nJ ? ZJ : ZJ * Float32Array.BYTES_PER_ELEMENT,
          FJ = eJ ? nJ ? eJ : eJ * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new xJ(this._engine, this, JJ, this._updatable, !0, FJ, void 0 === sJ ? this._instanced : sJ, PJ, cJ, void 0, void 0, !0, this._divisor || WJ)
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
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !JJ && this._buffer || (JJ = JJ || this._data, JJ && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, JJ), this._data = JJ) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(JJ, this._label), this._data = JJ) : this._buffer = this._engine.createVertexBuffer(JJ, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.tS > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.tS, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.tS, void 0, this._label));
          sJ.b.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(JJ) {
        this.create(JJ)
      }
      updateDirectly(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, JJ, eJ ? ZJ : ZJ * Float32Array.BYTES_PER_ELEMENT, cJ ? cJ * this.byteStride : void 0), this._data = 0 === ZJ && void 0 === cJ ? JJ : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class xJ {
      get uH() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(JJ) {
        const ZJ = 0 != JJ;
        this._instanceDivisor = JJ, ZJ !== this._instanced && (this._instanced = ZJ, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const JJ = this.getData();
        return JJ ? Array.isArray(JJ) ? JJ.length / (this.byteStride / 4) - this.byteOffset / 4 : (JJ.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(JJ, ZJ, cJ, eJ, sJ, WJ, hJ, SJ, RJ, CJ) {
        let tJ, gJ = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          pJ = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          qJ = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          jJ = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = JJ, "object" === typeof eJ && null !== eJ ? (tJ = eJ.updatable ?? !1, sJ = eJ.postponeInternalCreation, WJ = eJ.stride, hJ = eJ.instanced, SJ = eJ.offset, RJ = eJ.size, CJ = eJ.type, gJ = eJ.normalized ?? !1, pJ = eJ.useBytes ?? !1, qJ = eJ.divisor ?? 1, jJ = eJ.takeBufferOwnership ?? !1, this._label = eJ.label) : tJ = !!eJ, ZJ instanceof PJ ? (this._buffer = ZJ, this._ownsBuffer = jJ) : (this._buffer = new PJ(JJ, ZJ, tJ, WJ, sJ, hJ, pJ, qJ, this._label), this._ownsBuffer = !0), this.uniqueId = xJ._Counter++, this._kind = cJ, void 0 === CJ) {
          const JJ = this.getData();
          this.type = JJ ? iJ(JJ) : xJ.FLOAT
        } else this.type = CJ;
        const IJ = (0, nJ.l)(this.type);
        pJ ? (this._size = RJ || (WJ ? WJ / IJ : FJ(cJ)), this.byteStride = WJ || this._buffer.byteStride || this._size * IJ, this.byteOffset = SJ || 0) : (this._size = RJ || WJ || FJ(cJ), this.byteStride = WJ ? WJ * IJ : this._buffer.byteStride || this._size * IJ, this.byteOffset = (SJ || 0) * IJ), this.normalized = gJ, this._instanced = void 0 !== hJ && hJ, this._instanceDivisor = hJ ? qJ : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(JJ) {
        switch (JJ) {
          case xJ.BYTE:
            return 0;
          case xJ.UNSIGNED_BYTE:
            return 1;
          case xJ.SHORT:
            return 2;
          case xJ.UNSIGNED_SHORT:
            return 3;
          case xJ.INT:
            return 4;
          case xJ.UNSIGNED_INT:
            return 5;
          case xJ.FLOAT:
            return 6;
          case xJ.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${JJ}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (xJ._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(JJ, ZJ) {
        const cJ = this.getData();
        return cJ ? (0, nJ.k)(cJ, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, JJ, ZJ) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, nJ.l)(this.type)
      }
      DcJ() {
        return this.byteOffset / (0, nJ.l)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, nJ.l)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(JJ) {
        this._buffer.create(JJ), this._alignBuffer()
      }
      update(JJ) {
        this._buffer.update(JJ), this._alignBuffer()
      }
      updateDirectly(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(JJ, ZJ, void 0, cJ), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(JJ, ZJ) {
        (0, nJ.g)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, JJ, this.normalized, ((JJ, cJ) => {
          for (let eJ = 0; eJ < this._size; eJ++) ZJ(JJ[eJ], cJ + eJ)
        }))
      }
      _alignBuffer() {}
    }

    function FJ(JJ) {
      switch (JJ) {
        case xJ.UVKind:
        case xJ.UV2Kind:
        case xJ.UV3Kind:
        case xJ.UV4Kind:
        case xJ.UV5Kind:
        case xJ.UV6Kind:
          return 2;
        case xJ.NormalKind:
        case xJ.PositionKind:
          return 3;
        case xJ.ColorKind:
        case xJ.ColorInstanceKind:
        case xJ.MatricesIndicesKind:
        case xJ.MatricesIndicesExtraKind:
        case xJ.MatricesWeightsKind:
        case xJ.MatricesWeightsExtraKind:
        case xJ.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + JJ + "'")
      }
    }

    function iJ(JJ) {
      return JJ instanceof Int8Array ? xJ.BYTE : JJ instanceof Uint8Array ? xJ.UNSIGNED_BYTE : JJ instanceof Int16Array ? xJ.SHORT : JJ instanceof Uint16Array ? xJ.UNSIGNED_SHORT : JJ instanceof Int32Array ? xJ.INT : JJ instanceof Uint32Array ? xJ.UNSIGNED_INT : xJ.FLOAT
    }

    function hJ(JJ) {
      return (0, nJ.l)(JJ)
    }

    function SJ(JJ, ZJ, cJ, eJ, sJ, WJ, PJ, xJ) {
      (0, nJ.g)(JJ, ZJ, cJ, eJ, sJ, WJ, PJ, ((JJ, ZJ) => {
        for (let cJ = 0; cJ < eJ; cJ++) xJ(JJ[cJ], ZJ + cJ)
      }))
    }

    function RJ(JJ, ZJ, cJ, eJ, sJ, WJ, PJ, xJ) {
      return (0, nJ.k)(JJ, ZJ, cJ, eJ, sJ, WJ, PJ, xJ)
    }
    xJ._Counter = 0, xJ.BYTE = 5120, xJ.UNSIGNED_BYTE = 5121, xJ.SHORT = 5122, xJ.UNSIGNED_SHORT = 5123, xJ.INT = 5124, xJ.UNSIGNED_INT = 5125, xJ.FLOAT = 5126, xJ.HALF_FLOAT = 5131, xJ.PositionKind = "position", xJ.NormalKind = "normal", xJ.TangentKind = "tangent", xJ.UVKind = "uv", xJ.UV2Kind = "uv2", xJ.UV3Kind = "uv3", xJ.UV4Kind = "uv4", xJ.UV5Kind = "uv5", xJ.UV6Kind = "uv6", xJ.ColorKind = "color", xJ.ColorInstanceKind = "instanceColor", xJ.MatricesIndicesKind = "matricesIndices", xJ.MatricesWeightsKind = "matricesWeights", xJ.MatricesIndicesExtraKind = "matricesIndicesExtra", xJ.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let CJ = !1;

    function tJ() {
      CJ || (CJ = !0, xJ.DeduceStride = FJ, xJ.GetDataType = iJ, xJ.GetTypeByteLength = hJ, xJ.ForEach = SJ, xJ.GetFloatData = RJ)
    }
  },
  41886: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.tS = 0, this.is32Bits = !1, this.uniqueId = eJ._Counter++
      }
    }
    eJ._Counter = 0
  },
  42083: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(38579),
      sJ = cJ(42085);
    class nJ {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || ZJ && !this.pickedMesh.isVerticesDataPresent(sJ.j.NormalKind)) return null;
        let cJ, nJ = this.pickedMesh.cnJ();
        0 === nJ?.length && (nJ = null);
        const WJ = eJ.k.Jt[0],
          PJ = eJ.k.Jt[1],
          xJ = eJ.k.Jt[2];
        if (ZJ) {
          const JJ = this.pickedMesh.getVerticesData(sJ.j.NormalKind);
          let ZJ = nJ ? eJ.o.FromArrayToRef(JJ, 3 * nJ[3 * this.faceId], WJ) : WJ.VJJ(JJ[3 * this.faceId * 3], JJ[3 * this.faceId * 3 + 1], JJ[3 * this.faceId * 3 + 2]),
            FJ = nJ ? eJ.o.FromArrayToRef(JJ, 3 * nJ[3 * this.faceId + 1], PJ) : PJ.VJJ(JJ[3 * (3 * this.faceId + 1)], JJ[3 * (3 * this.faceId + 1) + 1], JJ[3 * (3 * this.faceId + 1) + 2]),
            iJ = nJ ? eJ.o.FromArrayToRef(JJ, 3 * nJ[3 * this.faceId + 2], xJ) : xJ.VJJ(JJ[3 * (3 * this.faceId + 2)], JJ[3 * (3 * this.faceId + 2) + 1], JJ[3 * (3 * this.faceId + 2) + 2]);
          ZJ = ZJ.scale(this.bu), FJ = FJ.scale(this.bv), iJ = iJ.scale(1 - this.bu - this.bv), cJ = new eJ.o(ZJ.x + FJ.x + iJ.x, ZJ.y + FJ.y + iJ.y, ZJ.z + FJ.z + iJ.z)
        } else {
          const JJ = this.pickedMesh.getVerticesData(sJ.j.PositionKind),
            ZJ = nJ ? eJ.o.FromArrayToRef(JJ, 3 * nJ[3 * this.faceId], WJ) : WJ.VJJ(JJ[3 * this.faceId * 3], JJ[3 * this.faceId * 3 + 1], JJ[3 * this.faceId * 3 + 2]),
            FJ = nJ ? eJ.o.FromArrayToRef(JJ, 3 * nJ[3 * this.faceId + 1], PJ) : PJ.VJJ(JJ[3 * (3 * this.faceId + 1)], JJ[3 * (3 * this.faceId + 1) + 1], JJ[3 * (3 * this.faceId + 1) + 2]),
            iJ = nJ ? eJ.o.FromArrayToRef(JJ, 3 * nJ[3 * this.faceId + 2], xJ) : xJ.VJJ(JJ[3 * (3 * this.faceId + 2)], JJ[3 * (3 * this.faceId + 2) + 1], JJ[3 * (3 * this.faceId + 2) + 2]),
            hJ = ZJ.subtract(FJ),
            SJ = iJ.subtract(FJ);
          cJ = eJ.o.Cross(hJ, SJ)
        }
        const FJ = (JJ, ZJ) => {
          if (-1 !== this.thinInstanceIndex) {
            const cJ = JJ._thinInstanceDataStorage.matrixData,
              sJ = this.thinInstanceIndex << 4;
            if (cJ && cJ.length > sJ) {
              const JJ = eJ.k.Matrix[0];
              eJ.e.FromArrayToRef(cJ, sJ, JJ), eJ.o.TransformNormalToRef(ZJ, JJ, ZJ)
            }
          }
          let cJ = JJ.getWorldMatrix();
          JJ.nonUniformScaling && (eJ.k.Matrix[0].yV(cJ), cJ = eJ.k.Matrix[0], cJ.setTranslationFromFloats(0, 0, 0), cJ.invert(), cJ.transposeToRef(eJ.k.Matrix[1]), cJ = eJ.k.Matrix[1]), eJ.o.TransformNormalToRef(ZJ, cJ, ZJ)
        };
        if (JJ && FJ(this.pickedMesh, cJ), this.ray) {
          const ZJ = eJ.k.Jt[0].yV(cJ);
          JJ || FJ(this.pickedMesh, ZJ), eJ.o.Dot(ZJ, this.ray.direction) > 0 && cJ.negateInPlace()
        }
        return cJ.normalize(), cJ
      }
      getTextureCoordinates() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sJ.j.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(JJ)) return null;
        const ZJ = this.pickedMesh.cnJ();
        if (!ZJ) return null;
        const cJ = this.pickedMesh.getVerticesData(JJ);
        if (!cJ) return null;
        let nJ = eJ.n.FromArray(cJ, 2 * ZJ[3 * this.faceId]),
          WJ = eJ.n.FromArray(cJ, 2 * ZJ[3 * this.faceId + 1]),
          PJ = eJ.n.FromArray(cJ, 2 * ZJ[3 * this.faceId + 2]);
        return nJ = nJ.scale(this.bu), WJ = WJ.scale(this.bv), PJ = PJ.scale(1 - this.bu - this.bv), new eJ.n(nJ.x + WJ.x + PJ.x, nJ.y + WJ.y + PJ.y)
      }
    }
  },
  41926: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(41804);
    let sJ = !1;

    function nJ() {
      sJ || (sJ = !0, eJ.ThinEngine.prototype.updateDynamicIndexBuffer = function(JJ, ZJ) {
        let cJ;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(JJ), cJ = JJ.is32Bits ? ZJ instanceof Uint32Array ? ZJ : new Uint32Array(ZJ) : ZJ instanceof Uint16Array ? ZJ : new Uint16Array(ZJ), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, cJ, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, eJ.ThinEngine.prototype.updateDynamicVertexBuffer = function(JJ, ZJ, cJ, eJ) {
        this.bindArrayBuffer(JJ), void 0 === cJ && (cJ = 0);
        const sJ = ZJ.byteLength || ZJ.length;
        void 0 === eJ || eJ >= sJ && 0 === cJ ? ZJ instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, cJ, new Float32Array(ZJ)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, cJ, ZJ) : ZJ instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, cJ, new Float32Array(ZJ).subarray(0, eJ / 4)) : (ZJ = ArrayBuffer.isView(ZJ) ? new Uint8Array(ZJ.buffer, ZJ.byteOffset, eJ) : new Uint8Array(ZJ, 0, eJ), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, cJ, ZJ)), this._resetVertexBufferBinding()
      })
    }
  },
  41892: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ZJ = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = ZJ, !JJ && (JJ = ZJ.createTexture(), !JJ)) throw new Error("Unable to create webGL texture");
        this.set(JJ)
      }
      setUsage() {}
      set(JJ) {
        this._webGLTexture = JJ
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(JJ) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(JJ)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const JJ of this._MSAARenderBuffers) this._context.deleteRenderbuffer(JJ);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[JJ] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  41858: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => qJ
    });
    var eJ = cJ(38612),
      sJ = cJ(41807),
      nJ = cJ(38604),
      WJ = cJ(40256),
      PJ = cJ(38599),
      xJ = cJ(41866);
    class FJ {
      constructor() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, JJ && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(JJ) {
        this._zOffset !== JJ && (this._zOffset = JJ, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(JJ) {
        this._zOffsetUnits !== JJ && (this._zOffsetUnits = JJ, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(JJ) {
        this._cullFace !== JJ && (this._cullFace = JJ, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(JJ) {
        this._cull !== JJ && (this._cull = JJ, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(JJ) {
        this._depthFunc !== JJ && (this._depthFunc = JJ, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(JJ) {
        this._depthMask !== JJ && (this._depthMask = JJ, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(JJ) {
        this._depthTest !== JJ && (this._depthTest = JJ, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(JJ) {
        this._frontFace !== JJ && (this._frontFace = JJ, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(JJ) {
        this.isDirty && (this._isCullDirty && (this.cull ? JJ.enable(JJ.CULL_FACE) : JJ.disable(JJ.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (JJ.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (JJ.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? JJ.enable(JJ.DEPTH_TEST) : JJ.disable(JJ.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (JJ.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (JJ.enable(JJ.POLYGON_OFFSET_FILL), JJ.polygonOffset(this.zOffset, this.zOffsetUnits)) : JJ.disable(JJ.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (JJ.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class iJ {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(JJ) {
        this._func !== JJ && (this._func = JJ, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(JJ) {
        this._backFunc !== JJ && (this._backFunc = JJ, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(JJ) {
        this._funcRef !== JJ && (this._funcRef = JJ, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(JJ) {
        this._funcMask !== JJ && (this._funcMask = JJ, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(JJ) {
        this._opStencilFail !== JJ && (this._opStencilFail = JJ, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(JJ) {
        this._opDepthFail !== JJ && (this._opDepthFail = JJ, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(JJ) {
        this._opStencilDepthPass !== JJ && (this._opStencilDepthPass = JJ, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(JJ) {
        this._backOpStencilFail !== JJ && (this._backOpStencilFail = JJ, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(JJ) {
        this._backOpDepthFail !== JJ && (this._backOpDepthFail = JJ, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(JJ) {
        this._backOpStencilDepthPass !== JJ && (this._backOpStencilDepthPass = JJ, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(JJ) {
        this._mask !== JJ && (this._mask = JJ, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(JJ) {
        this._enabled !== JJ && (this._enabled = JJ, this._isStencilTestDirty = !0)
      }
      constructor() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, JJ && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(JJ) {
        if (!JJ) return;
        const ZJ = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = ZJ ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = ZJ ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = ZJ ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = ZJ ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = ZJ ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = ZJ ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = ZJ ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = ZJ ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = ZJ ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = ZJ ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = ZJ ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = ZJ ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? JJ.enable(JJ.STENCIL_TEST) : JJ.disable(JJ.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (JJ.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (JJ.stencilFuncSeparate(JJ.FRONT, this.func, this.funcRef, this.funcMask), JJ.stencilFuncSeparate(JJ.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (JJ.stencilOpSeparate(JJ.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), JJ.stencilOpSeparate(JJ.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class hJ {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = hJ.ALWAYS, this.opStencilFail = hJ.KEEP, this.opDepthFail = hJ.KEEP, this.opStencilDepthPass = hJ.REPLACE, this.backFunc = hJ.ALWAYS, this.backOpStencilFail = hJ.KEEP, this.backOpDepthFail = hJ.KEEP, this.backOpStencilDepthPass = hJ.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(JJ) {
        this.func = JJ
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(JJ) {
        this.backFunc = JJ
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(JJ) {
        this.funcRef = JJ
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(JJ) {
        this.funcMask = JJ
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(JJ) {
        this.opStencilFail = JJ
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(JJ) {
        this.opDepthFail = JJ
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(JJ) {
        this.opStencilDepthPass = JJ
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(JJ) {
        this.backOpStencilFail = JJ
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(JJ) {
        this.backOpDepthFail = JJ
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(JJ) {
        this.backOpStencilDepthPass = JJ
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(JJ) {
        this.mask = JJ
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(JJ) {
        this.enabled = JJ
      }
    }
    hJ.ALWAYS = 519, hJ.KEEP = 7680, hJ.REPLACE = 7681;
    var SJ = cJ(41871),
      RJ = cJ(41835),
      CJ = cJ(41796),
      tJ = cJ(41819),
      gJ = cJ(41830);

    function pJ(JJ, ZJ) {
      if (ZJ) {
        const {
          requestAnimationFrame: cJ
        } = ZJ;
        if ("function" === typeof cJ) return cJ(JJ)
      }
      if ((0, tJ.m)()) {
        const {
          requestAnimationFrame: cJ
        } = ZJ || window;
        if ("function" === typeof cJ) return cJ(JJ)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(JJ);
      return setTimeout(JJ, 16)
    }
    class qJ {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(JJ) {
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
      get YeJ() {
        return this._useReverseDepthBuffer
      }
      set YeJ(JJ) {
        JJ !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = JJ, this._depthCullingState.depthFunc = JJ ? 518 : 515)
      }
      setColorWrite(JJ) {
        JJ !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = JJ)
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
      _getGlobalDefines(JJ) {
        if (JJ) return this.isNDCHalfZRange ? JJ.IS_NDC_HALF_ZRANGE = "" : delete JJ.IS_NDC_HALF_ZRANGE, this.YeJ ? JJ.USE_REVERSE_DEPTHBUFFER = "" : delete JJ.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? JJ.USE_EXACT_SRGB_CONVERSIONS = "" : delete JJ.USE_EXACT_SRGB_CONVERSIONS);
        {
          let JJ = "";
          return this.isNDCHalfZRange && (JJ += "#define IS_NDC_HALF_ZRANGE"), this.YeJ && (JJ && (JJ += "\n"), JJ += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (JJ && (JJ += "\n"), JJ += "#define USE_EXACT_SRGB_CONVERSIONS"), JJ
        }
      }
      _rebuildInternalTextures() {
        const JJ = this._internalTexturesCache.slice();
        for (const ZJ of JJ) ZJ._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const JJ = this._renderTargetWrapperCache.slice();
        for (const ZJ of JJ) ZJ.textures?.some((JJ => 15 === JJ.source)) || ZJ._rebuild()
      }
      _rebuildEffects() {
        for (const JJ in this._compiledEffects) {
          const ZJ = this._compiledEffects[JJ];
          ZJ._pipelineContext = null, ZJ._prepareEffect()
        }
        sJ.b.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        WJ.b.Warn(this.name + " context successfully restored."), this.UC.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(JJ) {
        setTimeout((() => {
          this._clearEmptyResources();
          const ZJ = this._depthCullingState.depthTest,
            cJ = this._depthCullingState.depthFunc,
            eJ = this._depthCullingState.depthMask,
            sJ = this._stencilState.stencilTest;
          JJ(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = ZJ, this._depthCullingState.depthFunc = cJ, this._depthCullingState.depthMask = eJ, this._stencilState.stencilTest = sJ, this._flagContextRestored()
        }), 0)
      }
      get uH() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(JJ) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(JJ) {}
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
          const JJ = new Uint8Array(4),
            ZJ = [JJ, JJ, JJ, JJ, JJ, JJ];
          this._emptyCubeTexture = this.createRawCubeTexture(ZJ, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(JJ) {
        this._framebufferDimensionsObject = JJ
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(JJ) {
        if (!JJ) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const ZJ = this._activeRenderLoops.indexOf(JJ);
        ZJ >= 0 && (this._activeRenderLoops.splice(ZJ, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: JJ
            } = this.customAnimationFrameRequester;
            JJ && JJ(this.customAnimationFrameRequester.Zt), delete this.customAnimationFrameRequester.Zt
          }
        } else if (0 !== this._frameHandler) {
          const JJ = this._frameHandler;
          if (this._frameHandler = 0, (0, tJ.m)()) {
            const {
              cancelAnimationFrame: ZJ
            } = this.getHostWindow() || window;
            if ("function" === typeof ZJ) return ZJ(JJ)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(JJ);
          return clearTimeout(JJ)
        }
      }
      uE() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      Kh() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(JJ) {
        this._maxFPS = JJ, void 0 !== JJ && (this._minFrameTime = JJ <= 0 ? Number.MAX_VALUE : 1e3 / JJ)
      }
      _isOverFrameTime(JJ) {
        if (!JJ || void 0 === this._maxFPS) return !1;
        const ZJ = JJ - this._lastFrameTime;
        return this._lastFrameTime = JJ, this._renderAccumulator += ZJ, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(JJ) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(JJ)) {
          let JJ = !0;
          (this.uH || !this.renderEvenInBackground && this._windowIsBackground) && (JJ = !1), JJ && (this.uE(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.Kh())
        }
      }
      _renderLoop(JJ) {
        this._processFrame(JJ), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let JJ = 0; JJ < this._activeRenderLoops.length; JJ++) {
          (0, this._activeRenderLoops[JJ])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(JJ, ZJ) {
        return pJ(JJ, ZJ)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Zt = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.Zt) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(JJ) {
        -1 === this._activeRenderLoops.indexOf(JJ) && (this._activeRenderLoops.push(JJ), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(JJ) {
        this._depthCullingState.depthTest = JJ
      }
      setZOffset(JJ) {
        this._depthCullingState.zOffset = this.YeJ ? -JJ : JJ
      }
      getZOffset() {
        const JJ = this._depthCullingState.zOffset;
        return this.YeJ ? -JJ : JJ
      }
      setZOffsetUnits(JJ) {
        this._depthCullingState.zOffsetUnits = this.YeJ ? -JJ : JJ
      }
      getZOffsetUnits() {
        const JJ = this._depthCullingState.zOffsetUnits;
        return this.YeJ ? -JJ : JJ
      }
      getHostWindow() {
        return (0, tJ.m)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(JJ) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const JJ of this.scenes) JJ._rebuildTextures();
        for (const JJ of this._virtualScenes) JJ._rebuildTextures()
      }
      _releaseRenderTargetWrapper(JJ) {
        const ZJ = this._renderTargetWrapperCache.indexOf(JJ); - 1 !== ZJ && this._renderTargetWrapperCache.splice(ZJ, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(JJ, ZJ, cJ) {
        const eJ = ZJ || this.getRenderWidth(),
          sJ = cJ || this.getRenderHeight(),
          nJ = JJ.x || 0,
          WJ = JJ.y || 0;
        this._cachedViewport = JJ, this._viewport(nJ * eJ, WJ * sJ, eJ * JJ.width, sJ * JJ.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(JJ) {
        return new Path2D(JJ)
      }
      get description() {
        let JJ = this.name + this.version;
        return this._caps.parallelShaderCompile && (JJ += " - Parallel shader compilation"), JJ
      }
      _createTextureBase(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          PJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          xJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          FJ = arguments.length > 7 ? arguments[7] : void 0,
          iJ = arguments.length > 8 ? arguments[8] : void 0,
          hJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          SJ = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          RJ = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          tJ = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          gJ = arguments.length > 13 ? arguments[13] : void 0,
          pJ = arguments.length > 14 ? arguments[14] : void 0,
          jJ = arguments.length > 15 ? arguments[15] : void 0;
        const IJ = "data:" === (JJ = JJ || "").substring(0, 5),
          wJ = "blob:" === JJ.substring(0, 5),
          LJ = IJ && -1 !== JJ.indexOf(";base64,"),
          AJ = SJ || new CJ.d(this, 1);
        AJ !== SJ && (AJ.label = JJ.substring(0, 60));
        const bJ = JJ;
        !this._transformTextureUrl || LJ || SJ || hJ || (JJ = this._transformTextureUrl(JJ)), bJ !== JJ && (AJ._originalUrl = bJ);
        const EJ = JJ.lastIndexOf(".");
        let HJ = tJ || (EJ > -1 ? JJ.substring(EJ).toLowerCase() : "");
        HJ.indexOf("?") > -1 && (HJ = HJ.split("?")[0]);
        const aJ = qJ.GetCompatibleTextureLoader(HJ, gJ);
        eJ && eJ.addPendingData(AJ), AJ.url = JJ, AJ.generateMipMaps = !ZJ, AJ.samplingMode = sJ, AJ.invertY = cJ, AJ._useSRGBBuffer = this._getUseSRGBBuffer(!!jJ, ZJ), this._doNotHandleContextLost || (AJ._buffer = hJ);
        let vJ = null;
        PJ && !SJ && (vJ = AJ.onLoadedObservable.add(PJ)), SJ || this._internalTexturesCache.push(AJ);
        const zJ = (cJ, SJ) => {
          eJ && eJ.removePendingData(AJ), JJ === bJ ? (vJ && AJ.onLoadedObservable.remove(vJ), nJ.d.UseFallbackTexture && JJ !== nJ.d.FallbackTexture && this._createTextureBase(nJ.d.FallbackTexture, ZJ, AJ.invertY, eJ, sJ, null, xJ, FJ, iJ, hJ, AJ), cJ = (cJ || "Unknown error") + (nJ.d.UseFallbackTexture ? " - Fallback texture was used" : ""), AJ.onErrorObservable.notifyObservers({
            message: cJ,
            exception: SJ
          }), xJ && xJ(cJ, SJ)) : (WJ.b.Warn(`Failed to load ${JJ}, falling back to ${bJ}`), this._createTextureBase(bJ, ZJ, AJ.invertY, eJ, sJ, PJ, xJ, FJ, iJ, hJ, AJ, RJ, tJ, gJ, pJ, jJ))
        };
        if (aJ) {
          const ZJ = async JJ => {
            (await aJ).loadData(JJ, AJ, ((JJ, ZJ, cJ, nJ, WJ, PJ) => {
              PJ ? zJ("TextureLoader failed to load data") : FJ(AJ, HJ, eJ, {
                width: JJ,
                height: ZJ
              }, AJ.invertY, !cJ, nJ, (() => (WJ(), !1)), sJ)
            }), pJ)
          };
          if (hJ) {
            const JJ = async JJ => {
              try {
                await ZJ(JJ)
              } catch (cJ) {
                zJ("Failed to parse texture data", cJ)
              }
            };
            hJ instanceof ArrayBuffer ? JJ(new Uint8Array(hJ)) : ArrayBuffer.isView(hJ) ? JJ(hJ) : xJ && xJ("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(JJ, (async JJ => {
            try {
              await ZJ(new Uint8Array(JJ))
            } catch (cJ) {
              zJ("Failed to parse texture data", cJ)
            }
          }), void 0, eJ ? eJ.offlineProvider : void 0, !0, ((JJ, ZJ) => {
            zJ("Unable to load " + (JJ && JJ.responseURL, ZJ))
          }))
        } else {
          const cJ = JJ => {
            wJ && !this._doNotHandleContextLost && (AJ._buffer = JJ), FJ(AJ, HJ, eJ, JJ, AJ.invertY, ZJ, !1, iJ, sJ)
          };
          !IJ || LJ ? hJ && ("string" === typeof hJ.decoding || hJ.close) ? cJ(hJ) : qJ._FileToolsLoadImage(JJ || "", cJ, zJ, eJ ? eJ.offlineProvider : null, gJ, AJ.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof hJ || hJ instanceof ArrayBuffer || ArrayBuffer.isView(hJ) || hJ instanceof Blob ? qJ._FileToolsLoadImage(hJ, cJ, zJ, eJ ? eJ.offlineProvider : null, gJ, AJ.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : hJ && cJ(hJ)
        }
        return AJ
      }
      _rebuildBuffers() {
        for (const JJ of this._uniformBuffers) JJ._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, tJ.e)() ? document : null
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
        for (const JJ in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, JJ) && (this._boundTexturesCache[JJ] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(JJ) {
        this._name = JJ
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
      setHardwareScalingLevel(JJ) {
        this._hardwareScalingLevel = JJ, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(JJ) {
        this._doNotHandleContextLost = JJ
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(JJ, ZJ, cJ) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new FJ, this._stencilStateComposer = new iJ, this._stencilState = new hJ, this._alphaState = new SJ.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new eJ.e, this.onCanvasFocusObservable = new eJ.e, this.onNewSceneAddedObservable = new eJ.e, this.onResizeObservable = new eJ.e, this.onCanvasPointerOutObservable = new eJ.e, this.onEffectErrorObservable = new eJ.e, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new eJ.e, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = JJ => this._renderLoop(JJ), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new eJ.e, this.onAfterShaderCompilationObservable = new eJ.e, this.onBeginFrameObservable = new eJ.e, this.onEndFrameObservable = new eJ.e, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new eJ.e, this.UC = new eJ.e, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.XM = new eJ.e, this.onReleaseEffectsObservable = new eJ.e, nJ.d.Instances.push(this), this.startTime = xJ.b.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, PJ.d.SetMatrixPrecision(!!ZJ.useLargeWorldRendering || !!ZJ.useHighPrecisionMatrix), (0, tJ.i)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), ZJ.antialias = JJ ?? ZJ.antialias, ZJ.deterministicLockstep = ZJ.deterministicLockstep ?? !1, ZJ.lockstepMaxSteps = ZJ.lockstepMaxSteps ?? 4, ZJ.timeStep = ZJ.timeStep ?? 1 / 60, ZJ.stencil = ZJ.stencil ?? !0, this._audioContext = ZJ.audioEngineOptions?.audioContext ?? null, this._audioDestination = ZJ.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = ZJ.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!ZJ.doNotHandleContextLost, this._isStencilEnable = !!ZJ.stencil, this.useExactSrgbConversions = ZJ.useExactSrgbConversions ?? !1, this.canvasTabIndex = ZJ.canvasTabIndex ?? this.canvasTabIndex;
        const sJ = (0, tJ.m)() && window.devicePixelRatio || 1,
          WJ = ZJ.limitDeviceRatio || sJ;
        cJ = cJ || ZJ.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = cJ, this._hardwareScalingLevel = cJ ? 1 / Math.min(WJ, sJ) : 1, this._lastDevicePixelRatio = sJ, this._creationOptions = ZJ
      }
      resize() {
        let JJ, ZJ, cJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const JJ = (0, tJ.m)() && window.devicePixelRatio || 1,
            ZJ = this._lastDevicePixelRatio / JJ;
          this._lastDevicePixelRatio = JJ, this._hardwareScalingLevel *= ZJ
        }
        if ((0, tJ.m)() && (0, tJ.e)())
          if (this._renderingCanvas) {
            const cJ = this._renderingCanvas.getBoundingClientRect?.();
            JJ = this._renderingCanvas.clientWidth || cJ?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, ZJ = this._renderingCanvas.clientHeight || cJ?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else JJ = window.innerWidth, ZJ = window.innerHeight;
        else JJ = this._renderingCanvas ? this._renderingCanvas.width : 100, ZJ = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(JJ / this._hardwareScalingLevel, ZJ / this._hardwareScalingLevel, cJ)
      }
      setSize(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (JJ |= 0, ZJ |= 0, !cJ && this._renderingCanvas.width === JJ && this._renderingCanvas.height === ZJ) return !1;
        if (this._renderingCanvas.width = JJ, this._renderingCanvas.height = ZJ, this.scenes) {
          for (let JJ = 0; JJ < this.scenes.length; JJ++) {
            const ZJ = this.scenes[JJ];
            for (let JJ = 0; JJ < ZJ.cameras.length; JJ++) {
              ZJ.cameras[JJ]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ) {
        throw (0, RJ.h)("engine.rawTexture")
      }
      createRawCubeTexture(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        throw (0, RJ.h)("engine.rawTexture")
      }
      createRawTexture3D(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
        throw (0, RJ.h)("engine.rawTexture")
      }
      createRawTexture2DArray(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ) {
        throw (0, RJ.h)("engine.rawTexture")
      }
      _sharedInit(JJ) {
        this._renderingCanvas = JJ
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const JJ = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== JJ.indexOf("Mobile") || -1 !== JJ.indexOf("Mac") && (0, tJ.e)() && "ontouchend" in document
        }, this._checkForMobile(), (0, tJ.m)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(JJ) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(JJ, !1)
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
      _createImageBitmapFromSource(JJ, ZJ) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(JJ, ZJ) {
        return createImageBitmap(JJ, ZJ)
      }
      resizeImageBitmap(JJ, ZJ, cJ) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(JJ) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(JJ, ZJ) {
        if ("undefined" === typeof document) return new OffscreenCanvas(JJ, ZJ);
        const cJ = document.createElement("canvas");
        return cJ.width = JJ, cJ.height = ZJ, cJ
      }
      createCanvas(JJ, ZJ) {
        return qJ._CreateCanvas(JJ, ZJ)
      }
      static _FileToolsLoadImage(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        if (!gJ.e.loadImage) throw (0, RJ.h)("FileTools");
        return gJ.e.loadImage(JJ, ZJ, cJ, eJ, sJ, nJ, WJ)
      }
      _loadFile(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = (0, gJ.n)(JJ, ZJ, cJ, eJ, sJ, nJ);
        return this._activeRequests.push(WJ), WJ.onCompleteObservable.add((() => {
          const JJ = this._activeRequests.indexOf(WJ); - 1 !== JJ && this._activeRequests.splice(JJ, 1)
        })), WJ
      }
      static _FileToolsLoadFile(JJ, ZJ, cJ, eJ, sJ, nJ) {
        if (gJ.e.loadFile) return gJ.e.loadFile(JJ, ZJ, cJ, eJ, sJ, nJ);
        throw (0, RJ.h)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), sJ.b.ResetCache();
        for (const ZJ of this._activeRequests) ZJ.abort();
        this._boundRenderFunction = null, this.XM.notifyObservers(this), this.XM.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, tJ.m)() && window.removeEventListener("resize", this._checkForMobile);
        const JJ = nJ.d.Instances.indexOf(this);
        JJ >= 0 && nJ.d.Instances.splice(JJ, 1), nJ.d.Instances.length || (nJ.d.OnEnginesDisposedObservable.notifyObservers(this), nJ.d.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(JJ) {
        throw (0, RJ.h)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(JJ, ZJ) {
        for (let cJ = 0; cJ < nJ.d.Instances.length; cJ++) {
          const eJ = nJ.d.Instances[cJ];
          for (let cJ = 0; cJ < eJ.scenes.length; cJ++) eJ.scenes[cJ].markAllMaterialsAsDirty(JJ, ZJ)
        }
      }
      static GetCompatibleTextureLoader(JJ, ZJ) {
        return null
      }
    }
    qJ._RenderPassIdCounter = 0, qJ._RescalePostProcessFactory = null, qJ.CollisionsEpsilon = .001, qJ.QueueNewFrame = pJ
  },
  41811: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? eJ.ShadersRepository : eJ.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? eJ.ShadersStore : eJ.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? eJ.IncludesShadersStore : eJ.IncludesShadersStoreWGSL
      }
    }
    eJ.ShadersRepository = "src/Shaders/", eJ.ShadersStore = {}, eJ.IncludesShadersStore = {}, eJ.ShadersRepositoryWGSL = "src/ShadersWGSL/", eJ.ShadersStoreWGSL = {}, eJ.IncludesShadersStoreWGSL = {}
  },
  41827: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => SJ,
      h: () => jJ,
      k: () => CJ,
      n: () => RJ,
      p: () => tJ,
      s: () => qJ,
      u: () => hJ,
      x: () => FJ,
      y: () => iJ,
      z: () => xJ,
      C: () => PJ
    });
    class eJ {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(JJ) {
        JJ && this.program && JJ(this.program)
      }
      setEngine(JJ) {
        this.engine = JJ
      }
      _fillEffectInformation(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        const xJ = this.engine;
        if (xJ.supportsUniformBuffers)
          for (const iJ in ZJ) JJ.bindUniformBlock(iJ, ZJ[iJ]);
        let FJ;
        for (this.engine.getUniforms(this, cJ).forEach(((JJ, ZJ) => {
            eJ[cJ[ZJ]] = JJ
          })), this._uniforms = eJ, FJ = 0; FJ < sJ.length; FJ++) {
          null == JJ.getUniform(sJ[FJ]) && (sJ.splice(FJ, 1), FJ--)
        }
        sJ.forEach(((JJ, ZJ) => {
          nJ[JJ] = ZJ
        }));
        for (const iJ of xJ.getAttributes(this, WJ)) PJ.push(iJ)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(JJ, ZJ) {
        const cJ = this._valueCache[JJ],
          eJ = ZJ.updateFlag;
        if (void 0 !== cJ && cJ === eJ) return !1;
        const sJ = ZJ.gsJ();
        let nJ = this._matrixValueCache[JJ];
        if (void 0 !== cJ && null !== cJ && void 0 !== nJ) {
          let ZJ = !0;
          for (let JJ = 15; JJ >= 0; JJ--)
            if (nJ[JJ] !== sJ[JJ]) {
              ZJ = !1;
              break
            } if (ZJ) return this._valueCache[JJ] = eJ, !1
        }
        return void 0 === nJ && (nJ = this._matrixValueCache[JJ] = new Float32Array(16)), nJ.set(sJ), this._valueCache[JJ] = eJ, !0
      }
      _cacheFloat2(JJ, ZJ, cJ) {
        let eJ = this._valueCache[JJ];
        if (!eJ || 2 !== eJ.length) return eJ = [ZJ, cJ], this._valueCache[JJ] = eJ, !0;
        let sJ = !1;
        return eJ[0] !== ZJ && (eJ[0] = ZJ, sJ = !0), eJ[1] !== cJ && (eJ[1] = cJ, sJ = !0), sJ
      }
      _cacheFloat3(JJ, ZJ, cJ, eJ) {
        let sJ = this._valueCache[JJ];
        if (!sJ || 3 !== sJ.length) return sJ = [ZJ, cJ, eJ], this._valueCache[JJ] = sJ, !0;
        let nJ = !1;
        return sJ[0] !== ZJ && (sJ[0] = ZJ, nJ = !0), sJ[1] !== cJ && (sJ[1] = cJ, nJ = !0), sJ[2] !== eJ && (sJ[2] = eJ, nJ = !0), nJ
      }
      _cacheFloat4(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = this._valueCache[JJ];
        if (!nJ || 4 !== nJ.length) return nJ = [ZJ, cJ, eJ, sJ], this._valueCache[JJ] = nJ, !0;
        let WJ = !1;
        return nJ[0] !== ZJ && (nJ[0] = ZJ, WJ = !0), nJ[1] !== cJ && (nJ[1] = cJ, WJ = !0), nJ[2] !== eJ && (nJ[2] = eJ, WJ = !0), nJ[3] !== sJ && (nJ[3] = sJ, WJ = !0), WJ
      }
      setInt(JJ, ZJ) {
        const cJ = this._valueCache[JJ];
        void 0 !== cJ && cJ === ZJ || this.engine.setInt(this._uniforms[JJ], ZJ) && (this._valueCache[JJ] = ZJ)
      }
      setInt2(JJ, ZJ, cJ) {
        this._cacheFloat2(JJ, ZJ, cJ) && (this.engine.setInt2(this._uniforms[JJ], ZJ, cJ) || (this._valueCache[JJ] = null))
      }
      setInt3(JJ, ZJ, cJ, eJ) {
        this._cacheFloat3(JJ, ZJ, cJ, eJ) && (this.engine.setInt3(this._uniforms[JJ], ZJ, cJ, eJ) || (this._valueCache[JJ] = null))
      }
      setInt4(JJ, ZJ, cJ, eJ, sJ) {
        this._cacheFloat4(JJ, ZJ, cJ, eJ, sJ) && (this.engine.setInt4(this._uniforms[JJ], ZJ, cJ, eJ, sJ) || (this._valueCache[JJ] = null))
      }
      setIntArray(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setIntArray(this._uniforms[JJ], ZJ)
      }
      setIntArray2(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setIntArray2(this._uniforms[JJ], ZJ)
      }
      setIntArray3(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setIntArray3(this._uniforms[JJ], ZJ)
      }
      setIntArray4(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setIntArray4(this._uniforms[JJ], ZJ)
      }
      setUInt(JJ, ZJ) {
        const cJ = this._valueCache[JJ];
        void 0 !== cJ && cJ === ZJ || this.engine.setUInt(this._uniforms[JJ], ZJ) && (this._valueCache[JJ] = ZJ)
      }
      setUInt2(JJ, ZJ, cJ) {
        this._cacheFloat2(JJ, ZJ, cJ) && (this.engine.setUInt2(this._uniforms[JJ], ZJ, cJ) || (this._valueCache[JJ] = null))
      }
      setUInt3(JJ, ZJ, cJ, eJ) {
        this._cacheFloat3(JJ, ZJ, cJ, eJ) && (this.engine.setUInt3(this._uniforms[JJ], ZJ, cJ, eJ) || (this._valueCache[JJ] = null))
      }
      setUInt4(JJ, ZJ, cJ, eJ, sJ) {
        this._cacheFloat4(JJ, ZJ, cJ, eJ, sJ) && (this.engine.setUInt4(this._uniforms[JJ], ZJ, cJ, eJ, sJ) || (this._valueCache[JJ] = null))
      }
      setUIntArray(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setUIntArray(this._uniforms[JJ], ZJ)
      }
      setUIntArray2(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setUIntArray2(this._uniforms[JJ], ZJ)
      }
      setUIntArray3(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setUIntArray3(this._uniforms[JJ], ZJ)
      }
      setUIntArray4(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setUIntArray4(this._uniforms[JJ], ZJ)
      }
      setArray(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setArray(this._uniforms[JJ], ZJ)
      }
      setArray2(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setArray2(this._uniforms[JJ], ZJ)
      }
      setArray3(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setArray3(this._uniforms[JJ], ZJ)
      }
      setArray4(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setArray4(this._uniforms[JJ], ZJ)
      }
      setMatrices(JJ, ZJ) {
        ZJ && (this._valueCache[JJ] = null, this.engine.setMatrices(this._uniforms[JJ], ZJ))
      }
      setMatrix(JJ, ZJ) {
        this._cacheMatrix(JJ, ZJ) && (this.engine.setMatrices(this._uniforms[JJ], ZJ.gsJ()) || (this._valueCache[JJ] = null))
      }
      setMatrix3x3(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setMatrix3x3(this._uniforms[JJ], ZJ)
      }
      setMatrix2x2(JJ, ZJ) {
        this._valueCache[JJ] = null, this.engine.setMatrix2x2(this._uniforms[JJ], ZJ)
      }
      setFloat(JJ, ZJ) {
        const cJ = this._valueCache[JJ];
        void 0 !== cJ && cJ === ZJ || this.engine.setFloat(this._uniforms[JJ], ZJ) && (this._valueCache[JJ] = ZJ)
      }
      setVector2(JJ, ZJ) {
        this._cacheFloat2(JJ, ZJ.x, ZJ.y) && (this.engine.setFloat2(this._uniforms[JJ], ZJ.x, ZJ.y) || (this._valueCache[JJ] = null))
      }
      setFloat2(JJ, ZJ, cJ) {
        this._cacheFloat2(JJ, ZJ, cJ) && (this.engine.setFloat2(this._uniforms[JJ], ZJ, cJ) || (this._valueCache[JJ] = null))
      }
      setVector3(JJ, ZJ) {
        this._cacheFloat3(JJ, ZJ.x, ZJ.y, ZJ.z) && (this.engine.setFloat3(this._uniforms[JJ], ZJ.x, ZJ.y, ZJ.z) || (this._valueCache[JJ] = null))
      }
      setFloat3(JJ, ZJ, cJ, eJ) {
        this._cacheFloat3(JJ, ZJ, cJ, eJ) && (this.engine.setFloat3(this._uniforms[JJ], ZJ, cJ, eJ) || (this._valueCache[JJ] = null))
      }
      setVector4(JJ, ZJ) {
        this._cacheFloat4(JJ, ZJ.x, ZJ.y, ZJ.z, ZJ.w) && (this.engine.setFloat4(this._uniforms[JJ], ZJ.x, ZJ.y, ZJ.z, ZJ.w) || (this._valueCache[JJ] = null))
      }
      setQuaternion(JJ, ZJ) {
        this._cacheFloat4(JJ, ZJ.x, ZJ.y, ZJ.z, ZJ.w) && (this.engine.setFloat4(this._uniforms[JJ], ZJ.x, ZJ.y, ZJ.z, ZJ.w) || (this._valueCache[JJ] = null))
      }
      setFloat4(JJ, ZJ, cJ, eJ, sJ) {
        this._cacheFloat4(JJ, ZJ, cJ, eJ, sJ) && (this.engine.setFloat4(this._uniforms[JJ], ZJ, cJ, eJ, sJ) || (this._valueCache[JJ] = null))
      }
      setColor3(JJ, ZJ) {
        this._cacheFloat3(JJ, ZJ.r, ZJ.g, ZJ.b) && (this.engine.setFloat3(this._uniforms[JJ], ZJ.r, ZJ.g, ZJ.b) || (this._valueCache[JJ] = null))
      }
      setColor4(JJ, ZJ, cJ) {
        this._cacheFloat4(JJ, ZJ.r, ZJ.g, ZJ.b, cJ) && (this.engine.setFloat4(this._uniforms[JJ], ZJ.r, ZJ.g, ZJ.b, cJ) || (this._valueCache[JJ] = null))
      }
      setDirectColor4(JJ, ZJ) {
        this._cacheFloat4(JJ, ZJ.r, ZJ.g, ZJ.b, ZJ.a) && (this.engine.setFloat4(this._uniforms[JJ], ZJ.r, ZJ.g, ZJ.b, ZJ.a) || (this._valueCache[JJ] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var sJ = cJ(41830);
    const nJ = new WeakMap,
      WJ = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function PJ(JJ) {
      let ZJ = nJ.get(JJ);
      if (!ZJ) {
        if (!JJ) return WJ;
        ZJ = {
          _webGLVersion: JJ.TEXTURE_BINDING_3D ? 2 : 1,
          _context: JJ,
          parallelShaderCompile: JJ.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, nJ.set(JJ, ZJ)
      }
      return ZJ
    }

    function xJ(JJ) {
      nJ.delete(JJ)
    }

    function FJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      const WJ = PJ(eJ);
      nJ || (nJ = WJ._createShaderProgramInjection ?? SJ);
      return nJ(JJ, pJ(ZJ, "vertex", eJ, WJ._contextWasLost), pJ(cJ, "fragment", eJ, WJ._contextWasLost), eJ, sJ, WJ.validateShaderPrograms)
    }

    function iJ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        WJ = arguments.length > 6 ? arguments[6] : void 0;
      const xJ = PJ(sJ);
      WJ || (WJ = xJ._createShaderProgramInjection ?? SJ);
      const FJ = xJ._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return WJ(JJ, gJ(ZJ, "vertex", eJ, FJ, sJ, xJ._contextWasLost), gJ(cJ, "fragment", eJ, FJ, sJ, xJ._contextWasLost), sJ, nJ, xJ.validateShaderPrograms)
    }

    function hJ(JJ, ZJ) {
      const cJ = new eJ,
        sJ = PJ(JJ);
      return sJ.parallelShaderCompile && !sJ.disableParallelShaderCompile && (cJ.isParallelCompiled = !0), cJ.context = sJ._context, cJ
    }

    function SJ(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 5 ? arguments[5] : void 0;
      const nJ = eJ.createProgram();
      if (JJ.program = nJ, !nJ) throw new Error("Unable to create program");
      return eJ.attachShader(nJ, ZJ), eJ.attachShader(nJ, cJ), eJ.linkProgram(nJ), JJ.context = eJ, JJ.vertexShader = ZJ, JJ.fragmentShader = cJ, JJ.isParallelCompiled || CJ(JJ, eJ, sJ), nJ
    }

    function RJ(JJ, ZJ, cJ) {
      const eJ = JJ;
      if (eJ._isDisposed) return !1;
      const sJ = PJ(ZJ);
      return !!(sJ && sJ.parallelShaderCompile && sJ.parallelShaderCompile.COMPLETION_STATUS_KHR && eJ.program && ZJ.getProgramParameter(eJ.program, sJ.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (CJ(eJ, ZJ, cJ), !0)
    }

    function CJ(JJ, ZJ, cJ) {
      const eJ = JJ.context,
        sJ = JJ.vertexShader,
        nJ = JJ.fragmentShader,
        WJ = JJ.program;
      if (!eJ.getProgramParameter(WJ, eJ.LINK_STATUS)) {
        if (!ZJ.getShaderParameter(sJ, ZJ.COMPILE_STATUS)) {
          const cJ = ZJ.getShaderInfoLog(sJ);
          if (cJ) throw JJ.vertexCompilationError = cJ, new Error("VERTEX SHADER " + cJ)
        }
        if (!ZJ.getShaderParameter(nJ, ZJ.COMPILE_STATUS)) {
          const cJ = ZJ.getShaderInfoLog(nJ);
          if (cJ) throw JJ.fragmentCompilationError = cJ, new Error("FRAGMENT SHADER " + cJ)
        }
        const cJ = eJ.getProgramInfoLog(WJ);
        if (cJ) throw JJ.programLinkError = cJ, new Error(cJ)
      }
      if (cJ) {
        eJ.validateProgram(WJ);
        if (!eJ.getProgramParameter(WJ, eJ.VALIDATE_STATUS)) {
          const ZJ = eJ.getProgramInfoLog(WJ);
          if (ZJ) throw JJ.programValidationError = ZJ, new Error(ZJ)
        }
      }
      eJ.deleteShader(sJ), eJ.deleteShader(nJ), JJ.vertexShader = void 0, JJ.fragmentShader = void 0, JJ.onCompiled && (JJ.onCompiled(), JJ.onCompiled = void 0)
    }

    function tJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, xJ, hJ) {
      let SJ = arguments.length > 10 ? arguments[10] : void 0,
        RJ = arguments.length > 11 ? arguments[11] : void 0,
        CJ = arguments.length > 12 ? arguments[12] : void 0;
      const tJ = PJ(JJ.context);
      RJ || (RJ = tJ.createRawShaderProgramInjection ?? FJ), CJ || (CJ = tJ.createShaderProgramInjection ?? iJ);
      const gJ = JJ;
      gJ.program = eJ ? RJ(gJ, ZJ, cJ, gJ.context, hJ) : CJ(gJ, ZJ, cJ, xJ, gJ.context, hJ), gJ.program.__SPECTOR_rebuildProgram = WJ, SJ()
    }

    function gJ(JJ, ZJ, cJ, eJ, nJ, WJ) {
      return pJ((0, sJ.h)(JJ, cJ, eJ), ZJ, nJ, WJ)
    }

    function pJ(JJ, ZJ, cJ, eJ) {
      const sJ = cJ.createShader("vertex" === ZJ ? cJ.VERTEX_SHADER : cJ.FRAGMENT_SHADER);
      if (!sJ) {
        let JJ, sJ = cJ.NO_ERROR;
        for (;
          (JJ = cJ.getError()) !== cJ.NO_ERROR;) sJ = JJ;
        throw new Error(`Something went wrong while creating a gl ${ZJ} shader object. gl error=${sJ}, gl isContextLost=${cJ.isContextLost()}, _contextWasLost=${eJ}`)
      }
      return cJ.shaderSource(sJ, JJ), cJ.compileShader(sJ), sJ
    }

    function qJ(JJ, ZJ) {
      ZJ.useProgram(JJ)
    }

    function jJ(JJ, ZJ) {
      const cJ = JJ;
      if (!cJ.isParallelCompiled) return void ZJ(JJ);
      const eJ = cJ.onCompiled;
      cJ.onCompiled = () => {
        eJ?.(), ZJ(JJ)
      }
    }
  },
  41804: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      ThinEngine: () => wJ
    });
    var eJ = cJ(41807),
      sJ = cJ(41827),
      nJ = cJ(41858),
      WJ = cJ(41874),
      PJ = cJ(40256),
      xJ = cJ(41819);
    class FJ {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(JJ, ZJ, cJ, eJ, sJ) {
        if (sJ.drawBuffersExtensionDisabled) {
          const ZJ = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          JJ = JJ.replace(ZJ, "")
        }
        return JJ
      }
    }
    const iJ = /(flat\s)?\s*varying\s*.*/;
    class hJ {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(JJ) {
        return JJ.replace("attribute", "in")
      }
      varyingCheck(JJ, ZJ) {
        return iJ.test(JJ)
      }
      varyingProcessor(JJ, ZJ) {
        return JJ.replace("varying", ZJ ? "in" : "out")
      }
      postProcessor(JJ, ZJ, cJ) {
        const eJ = -1 !== JJ.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (JJ = (JJ = JJ.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), cJ) {
          const cJ = -1 !== JJ.search(/layout *\(location *= *0\) *out/g),
            sJ = -1 !== ZJ.indexOf("#define DUAL_SOURCE_BLENDING"),
            nJ = sJ ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          sJ && (JJ = "#extension GL_EXT_blend_func_extended : require\n" + JJ), JJ = (JJ = (JJ = (JJ = (JJ = (JJ = (JJ = JJ.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (eJ || cJ ? "" : nJ) + "void main(")
        } else {
          ZJ.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (JJ = "invariant gl_Position;\n" + JJ);
          if (-1 !== ZJ.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + JJ
        }
        return JJ
      }
    }
    var SJ = cJ(41877),
      RJ = cJ(41890),
      CJ = cJ(41892),
      tJ = cJ(41796),
      gJ = cJ(41830),
      pJ = cJ(41813),
      qJ = cJ(41901),
      jJ = cJ(41871);
    class IJ {}
    class wJ extends nJ.c {
      get name() {
        return this._name
      }
      set name(JJ) {
        this._name = JJ
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return eJ.b.ShadersRepository
      }
      static set ShadersRepository(JJ) {
        eJ.b.ShadersRepository = JJ
      }
      get supportsUniformBuffers() {
        return this.Vt > 1 && !this.disableUniformBuffers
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
      constructor(JJ, ZJ, cJ, eJ) {
        if (cJ = cJ || {}, super(ZJ ?? cJ.antialias, cJ, eJ), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !JJ) return;
        let nJ;
        if (JJ.getContext) {
          if (nJ = JJ, void 0 === cJ.preserveDrawingBuffer && (cJ.preserveDrawingBuffer = !1), void 0 === cJ.xrCompatible && (cJ.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const JJ = navigator.userAgent;
            for (const ZJ of wJ.ExceptionList) {
              const eJ = ZJ.key,
                sJ = ZJ.targets;
              if (new RegExp(eJ).test(JJ)) {
                if (ZJ.capture && ZJ.captureConstraint) {
                  const cJ = ZJ.capture,
                    eJ = ZJ.captureConstraint,
                    sJ = new RegExp(cJ).exec(JJ);
                  if (sJ && sJ.length > 0) {
                    if (parseInt(sJ[sJ.length - 1]) >= eJ) continue
                  }
                }
                for (const JJ of sJ) switch (JJ) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    cJ.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, sJ.z)(this._gl)
            } : (this._onContextLost = JJ => {
              JJ.preventDefault(), this._contextWasLost = !0, (0, sJ.z)(this._gl), PJ.b.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, nJ.addEventListener("webglcontextrestored", this._onContextRestored, !1), cJ.powerPreference = cJ.powerPreference || "high-performance"), nJ.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (cJ.xrCompatible = !1), !cJ.disableWebGL2Support) try {
            this._gl = nJ.getContext("webgl2", cJ) || nJ.getContext("experimental-webgl2", cJ), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (iJ) {}
          if (!this._gl) {
            if (!nJ) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = nJ.getContext("webgl", cJ) || nJ.getContext("experimental-webgl", cJ)
            } catch (iJ) {
              throw new Error("WebGL not supported", {
                cause: iJ
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = JJ, nJ = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const ZJ = this._gl.getContextAttributes();
          ZJ && (cJ.stencil = ZJ.stencil)
        }
        this._sharedInit(nJ), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== cJ.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = cJ.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let sJ = 0; sJ < this._caps.maxVertexAttribs; sJ++) this._currentBufferPointers[sJ] = new IJ;
        this._shaderProcessor = this.Vt > 1 ? new hJ : new FJ;
        const WJ = `Babylon.js v${wJ.Version}`;
        PJ.b.Log(WJ + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", WJ);
        const xJ = (0, sJ.C)(this._gl);
        xJ.validateShaderPrograms = this.validateShaderPrograms, xJ.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(JJ) {
        return null
      }
      areAllEffectsReady() {
        for (const JJ in this._compiledEffects) {
          if (!this._compiledEffects[JJ].isReady()) return !1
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
        const JJ = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != JJ && (this._glRenderer = this._gl.getParameter(JJ.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(JJ.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const ZJ = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!ZJ, this._alphaState = new jJ.c(this._caps.blendParametersPerTarget), ZJ && (this._gl.blendEquationSeparateIndexed = ZJ.blendEquationSeparateiOES.bind(ZJ), this._gl.blendEquationIndexed = ZJ.blendEquationiOES.bind(ZJ), this._gl.blendFuncSeparateIndexed = ZJ.blendFuncSeparateiOES.bind(ZJ), this._gl.blendFuncIndexed = ZJ.blendFunciOES.bind(ZJ), this._gl.colorMaskIndexed = ZJ.colorMaskiOES.bind(ZJ), this._gl.disableIndexed = ZJ.disableiOES.bind(ZJ), this._gl.enableIndexed = ZJ.enableiOES.bind(ZJ)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const JJ = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== JJ) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = JJ.drawBuffersWEBGL.bind(JJ), this._caps.maxDrawBuffers = this._gl.getParameter(JJ.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let ZJ = 0; ZJ < 16; ZJ++) this._gl["COLOR_ATTACHMENT" + ZJ + "_WEBGL"] = JJ["COLOR_ATTACHMENT" + ZJ + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const JJ = this._gl.getExtension("WEBGL_depth_texture");
          null != JJ && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = JJ.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const JJ = this._gl.getExtension("OES_vertex_array_object");
          null != JJ && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = JJ.createVertexArrayOES.bind(JJ), this._gl.bindVertexArray = JJ.bindVertexArrayOES.bind(JJ), this._gl.deleteVertexArray = JJ.deleteVertexArrayOES.bind(JJ))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const JJ = this._gl.getExtension("ANGLE_instanced_arrays");
          null != JJ ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = JJ.drawArraysInstancedANGLE.bind(JJ), this._gl.drawElementsInstanced = JJ.drawElementsInstancedANGLE.bind(JJ), this._gl.vertexAttribDivisor = JJ.vertexAttribDivisorANGLE.bind(JJ)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const JJ = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            ZJ = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (JJ && ZJ && (this._caps.highPrecisionShaderSupported = 0 !== JJ.precision && 0 !== ZJ.precision, this._caps.shaderFloatPrecision = Math.min(JJ.precision, ZJ.precision)), !this._shouldUseHighPrecisionShader) {
            const JJ = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              ZJ = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            JJ && ZJ && (this._caps.shaderFloatPrecision = Math.min(JJ.precision, ZJ.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const JJ = this._gl.getExtension("EXT_blend_minmax");
          null != JJ && (this._caps.blendMinMax = !0, this._gl.MAX = JJ.MAX_EXT, this._gl.MIN = JJ.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const JJ = this._gl.getExtension("EXT_sRGB");
            null != JJ && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: JJ.SRGB_EXT,
              SRGB8: JJ.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: JJ.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const JJ = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== JJ && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && JJ)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let cJ = 0; cJ < this._maxSimultaneousTextures; cJ++) this._nextFreeTextureSlots.push(cJ);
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
      get Vt() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const JJ = this._workingCanvas.getContext("2d");
        JJ && (this._workingContext = JJ)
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
        const JJ = this.getGlInfo();
        return JJ && JJ.renderer ? JJ.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const nJ = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = nJ;
        let WJ = 0;
        if (ZJ && JJ) {
          let ZJ = !0;
          if (this._currentRenderTarget) {
            const cJ = this._currentRenderTarget.texture?.format;
            if (void 0 !== cJ && (0, qJ.h)(cJ)) {
              const cJ = this._currentRenderTarget.texture?.type;
              void 0 !== cJ && (0, qJ.k)(cJ) ? (wJ._TempClearColorUint32[0] = 255 * JJ.r, wJ._TempClearColorUint32[1] = 255 * JJ.g, wJ._TempClearColorUint32[2] = 255 * JJ.b, wJ._TempClearColorUint32[3] = 255 * JJ.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, wJ._TempClearColorUint32), ZJ = !1) : (wJ._TempClearColorInt32[0] = 255 * JJ.r, wJ._TempClearColorInt32[1] = 255 * JJ.g, wJ._TempClearColorInt32[2] = 255 * JJ.b, wJ._TempClearColorInt32[3] = 255 * JJ.a, this._gl.clearBufferiv(this._gl.COLOR, 0, wJ._TempClearColorInt32), ZJ = !1)
            }
          }
          ZJ && (this._gl.clearColor(JJ.r, JJ.g, JJ.b, void 0 !== JJ.a ? JJ.a : 1), WJ |= this._gl.COLOR_BUFFER_BIT)
        }
        cJ && (this.YeJ ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), WJ |= this._gl.DEPTH_BUFFER_BIT), eJ && (this._gl.clearStencil(sJ), WJ |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(WJ)
      }
      _clearColorAttachment(JJ, ZJ, cJ, eJ) {
        if ((0, qJ.h)(cJ)) {
          const cJ = (0, qJ.k)(eJ),
            sJ = cJ ? wJ._TempClearColorUint32 : wJ._TempClearColorInt32;
          return sJ[0] = ZJ.r, sJ[1] = ZJ.g, sJ[2] = ZJ.b, sJ[3] = ZJ.a, void(cJ ? this._gl.clearBufferuiv(this._gl.COLOR, JJ, sJ) : this._gl.clearBufferiv(this._gl.COLOR, JJ, sJ))
        }
        wJ._TempClearColorFloat32[0] = ZJ.r, wJ._TempClearColorFloat32[1] = ZJ.g, wJ._TempClearColorFloat32[2] = ZJ.b, wJ._TempClearColorFloat32[3] = ZJ.a, this._gl.clearBufferfv(this._gl.COLOR, JJ, wJ._TempClearColorFloat32)
      }
      _viewport(JJ, ZJ, cJ, eJ) {
        JJ === this._viewportCached.x && ZJ === this._viewportCached.y && cJ === this._viewportCached.z && eJ === this._viewportCached.w || (this._viewportCached.x = JJ, this._viewportCached.y = ZJ, this._viewportCached.z = cJ, this._viewportCached.w = eJ, this._gl.viewport(JJ, ZJ, cJ, eJ))
      }
      Kh() {
        super.Kh(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0,
          sJ = arguments.length > 4 ? arguments[4] : void 0,
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const xJ = JJ;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = JJ, this._integerMRTAttachmentsMask = !JJ.isMulti && JJ.texture && (0, qJ.h)(JJ.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(xJ._framebuffer);
        const FJ = this._gl;
        JJ.isMulti || (JJ.is2DArray || JJ.is3D ? (FJ.framebufferTextureLayer(FJ.FRAMEBUFFER, FJ.COLOR_ATTACHMENT0, JJ.texture._hardwareTexture?.underlyingResource, nJ, WJ), xJ._currentLOD = nJ) : JJ.isCube ? FJ.framebufferTexture2D(FJ.FRAMEBUFFER, FJ.COLOR_ATTACHMENT0, FJ.TEXTURE_CUBE_MAP_POSITIVE_X + ZJ, JJ.texture._hardwareTexture?.underlyingResource, nJ) : xJ._currentLOD !== nJ && (FJ.framebufferTexture2D(FJ.FRAMEBUFFER, FJ.COLOR_ATTACHMENT0, FJ.TEXTURE_2D, JJ.texture._hardwareTexture?.underlyingResource, nJ), xJ._currentLOD = nJ));
        const iJ = JJ._depthStencilTexture;
        if (iJ) {
          JJ.is3D && (JJ.texture.width === iJ.width && JJ.texture.height === iJ.height && JJ.texture.depth === iJ.depth || PJ.b.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const cJ = JJ._depthStencilTextureWithStencil ? FJ.DEPTH_STENCIL_ATTACHMENT : FJ.DEPTH_ATTACHMENT;
          JJ.is2DArray || JJ.is3D ? FJ.framebufferTextureLayer(FJ.FRAMEBUFFER, cJ, iJ._hardwareTexture?.underlyingResource, nJ, WJ) : JJ.isCube ? FJ.framebufferTexture2D(FJ.FRAMEBUFFER, cJ, FJ.TEXTURE_CUBE_MAP_POSITIVE_X + ZJ, iJ._hardwareTexture?.underlyingResource, nJ) : FJ.framebufferTexture2D(FJ.FRAMEBUFFER, cJ, FJ.TEXTURE_2D, iJ._hardwareTexture?.underlyingResource, nJ)
        }
        xJ._MSAAFramebuffer && this._bindUnboundFramebuffer(xJ._MSAAFramebuffer), this._cachedViewport && !sJ ? this.setViewport(this._cachedViewport, cJ, eJ) : (cJ || (cJ = JJ.width, nJ && (cJ /= Math.pow(2, nJ))), eJ || (eJ = JJ.height, nJ && (eJ /= Math.pow(2, nJ))), this._viewport(0, 0, cJ, eJ)), this.wipeCaches()
      }
      setStateCullFaceType(JJ, ZJ) {
        const cJ = this.cullBackFaces ?? JJ ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== cJ || ZJ) && (this._depthCullingState.cullFace = cJ)
      }
      setState(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sJ = arguments.length > 4 ? arguments[4] : void 0,
          nJ = arguments.length > 5 ? arguments[5] : void 0,
          WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== JJ || cJ) && (this._depthCullingState.cull = JJ), this.setStateCullFaceType(sJ, cJ), this.setZOffset(ZJ), this.setZOffsetUnits(WJ);
        const PJ = eJ ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== PJ || cJ) && (this._depthCullingState.frontFace = PJ), this._stencilStateComposer.stencilMaterial = nJ
      }
      _resolveAndGenerateMipMapsFramebuffer(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        JJ.disableAutomaticMSAAResolve || (JJ.isMulti ? this.resolveMultiFramebuffer(JJ) : this.resolveFramebuffer(JJ)), ZJ || (JJ.isMulti ? this.generateMipMapsMultiFramebuffer(JJ) : this.generateMipMapsFramebuffer(JJ))
      }
      _bindUnboundFramebuffer(JJ) {
        this._currentFramebuffer !== JJ && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, JJ), this._currentFramebuffer = JJ)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(JJ) {
        const ZJ = this._getTextureTarget(JJ);
        this._bindTextureDirectly(ZJ, JJ, !0), this._gl.generateMipmap(ZJ), this._bindTextureDirectly(ZJ, null)
      }
      unBindFramebuffer(JJ, ZJ, cJ) {
        const eJ = JJ;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(JJ, ZJ), cJ && (eJ._MSAAFramebuffer && this._bindUnboundFramebuffer(eJ._framebuffer), cJ()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(JJ) {
        JJ.isMulti || !JJ.texture?.generateMipMaps || JJ.isCube || this.generateMipmaps(JJ.texture)
      }
      resolveFramebuffer(JJ) {
        const ZJ = JJ,
          cJ = this._gl;
        if (!ZJ._MSAAFramebuffer || ZJ.isMulti) return;
        let eJ = ZJ.resolveMSAAColors ? cJ.COLOR_BUFFER_BIT : 0;
        eJ |= ZJ._generateDepthBuffer && ZJ.resolveMSAADepth ? cJ.DEPTH_BUFFER_BIT : 0, eJ |= ZJ._generateStencilBuffer && ZJ.resolveMSAAStencil ? cJ.STENCIL_BUFFER_BIT : 0, cJ.bindFramebuffer(cJ.READ_FRAMEBUFFER, ZJ._MSAAFramebuffer), cJ.bindFramebuffer(cJ.DRAW_FRAMEBUFFER, ZJ._framebuffer), cJ.blitFramebuffer(0, 0, JJ.width, JJ.height, 0, 0, JJ.width, JJ.height, eJ, cJ.NEAREST)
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
      createVertexBuffer(JJ, ZJ, cJ) {
        return this._createVertexBuffer(JJ, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(JJ, ZJ) {
        const cJ = this._gl.createBuffer();
        if (!cJ) throw new Error("Unable to create vertex buffer");
        const eJ = new SJ.c(cJ);
        return this.bindArrayBuffer(eJ), "number" !== typeof JJ ? JJ instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(JJ), ZJ), eJ.tS = 4 * JJ.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, JJ, ZJ), eJ.tS = JJ.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(JJ), ZJ), eJ.tS = JJ), this._resetVertexBufferBinding(), eJ.references = 1, eJ
      }
      createDynamicVertexBuffer(JJ, ZJ) {
        return this._createVertexBuffer(JJ, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(JJ, ZJ, cJ) {
        const eJ = this._gl.createBuffer(),
          sJ = new SJ.c(eJ);
        if (!eJ) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(sJ);
        const nJ = this._normalizeIndexData(JJ);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, nJ, ZJ ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), sJ.references = 1, sJ.is32Bits = 4 === nJ.BYTES_PER_ELEMENT, sJ
      }
      _normalizeIndexData(JJ) {
        if (2 === JJ.BYTES_PER_ELEMENT) return JJ;
        if (this._caps.uintIndices) {
          if (JJ instanceof Uint32Array) return JJ;
          for (let ZJ = 0; ZJ < JJ.length; ZJ++)
            if (JJ[ZJ] >= 65535) return new Uint32Array(JJ);
          return new Uint16Array(JJ)
        }
        return new Uint16Array(JJ)
      }
      bindArrayBuffer(JJ) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(JJ, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(JJ, ZJ, cJ) {
        const eJ = JJ.program,
          sJ = this._gl.getUniformBlockIndex(eJ, ZJ);
        this._gl.uniformBlockBinding(eJ, sJ, cJ)
      }
      bindIndexBuffer(JJ) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(JJ, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(JJ, ZJ) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[ZJ] !== JJ) && (this._gl.bindBuffer(ZJ, JJ ? JJ.underlyingResource : null), this._currentBoundBuffer[ZJ] = JJ)
      }
      updateArrayBuffer(JJ) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, JJ)
      }
      _vertexAttribPointer(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        const PJ = this._currentBufferPointers[ZJ];
        if (!PJ) return;
        let xJ = !1;
        PJ.active ? (PJ.buffer !== JJ && (PJ.buffer = JJ, xJ = !0), PJ.size !== cJ && (PJ.size = cJ, xJ = !0), PJ.type !== eJ && (PJ.type = eJ, xJ = !0), PJ.normalized !== sJ && (PJ.normalized = sJ, xJ = !0), PJ.stride !== nJ && (PJ.stride = nJ, xJ = !0), PJ.offset !== WJ && (PJ.offset = WJ, xJ = !0)) : (xJ = !0, PJ.active = !0, PJ.index = ZJ, PJ.size = cJ, PJ.type = eJ, PJ.normalized = sJ, PJ.stride = nJ, PJ.offset = WJ, PJ.buffer = JJ), (xJ || this._vaoRecordInProgress) && (this.bindArrayBuffer(JJ), eJ === this._gl.UNSIGNED_INT || eJ === this._gl.INT ? this._gl.vertexAttribIPointer(ZJ, cJ, eJ, nJ, WJ) : this._gl.vertexAttribPointer(ZJ, cJ, eJ, sJ, nJ, WJ))
      }
      _bindIndexBufferWithCache(JJ) {
        null != JJ && this._cachedIndexBuffer !== JJ && (this._cachedIndexBuffer = JJ, this.bindIndexBuffer(JJ), this._uintIndicesCurrentlySet = JJ.is32Bits)
      }
      _bindVertexBuffersAttributes(JJ, ZJ, cJ) {
        const eJ = ZJ.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let sJ = 0; sJ < eJ.length; sJ++) {
          const nJ = ZJ.getAttributeLocation(sJ);
          if (nJ >= 0) {
            const ZJ = eJ[sJ];
            let WJ = null;
            if (cJ && (WJ = cJ[ZJ]), WJ || (WJ = JJ[ZJ]), !WJ) continue;
            this._gl.enableVertexAttribArray(nJ), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[nJ] = !0);
            const PJ = WJ.getBuffer();
            PJ && (this._vertexAttribPointer(PJ, nJ, WJ.getSize(), WJ.type, WJ.normalized, WJ.byteStride, WJ.byteOffset), WJ.getIsInstanced() && (this._gl.vertexAttribDivisor(nJ, WJ.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(nJ), this._currentInstanceBuffers.push(PJ))))
          }
        }
      }
      recordVertexArrayObject(JJ, ZJ, cJ, eJ) {
        const sJ = this._gl.createVertexArray();
        if (!sJ) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(sJ), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(JJ, cJ, eJ), this.bindIndexBuffer(ZJ), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), sJ
      }
      bindVertexArrayObject(JJ, ZJ) {
        this._cachedVertexArrayObject !== JJ && (this._cachedVertexArrayObject = JJ, this._gl.bindVertexArray(JJ), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != ZJ && ZJ.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(JJ, ZJ, cJ, eJ, sJ) {
        if (this._cachedVertexBuffers !== JJ || this._cachedEffectForVertexBuffers !== sJ) {
          this._cachedVertexBuffers = JJ, this._cachedEffectForVertexBuffers = sJ;
          const ZJ = sJ.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let nJ = 0;
          for (let WJ = 0; WJ < ZJ; WJ++)
            if (WJ < cJ.length) {
              const ZJ = sJ.getAttributeLocation(WJ);
              ZJ >= 0 && (this._gl.enableVertexAttribArray(ZJ), this._vertexAttribArraysEnabled[ZJ] = !0, this._vertexAttribPointer(JJ, ZJ, cJ[WJ], this._gl.FLOAT, !1, eJ, nJ)), nJ += 4 * cJ[WJ]
            }
        }
        this._bindIndexBufferWithCache(ZJ)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(JJ, ZJ, cJ, eJ) {
        this._cachedVertexBuffers === JJ && this._cachedEffectForVertexBuffers === cJ || (this._cachedVertexBuffers = JJ, this._cachedEffectForVertexBuffers = cJ, this._bindVertexBuffersAttributes(JJ, cJ, eJ)), this._bindIndexBufferWithCache(ZJ)
      }
      unbindInstanceAttributes() {
        let JJ;
        for (let ZJ = 0, cJ = this._currentInstanceLocations.length; ZJ < cJ; ZJ++) {
          const cJ = this._currentInstanceBuffers[ZJ];
          JJ != cJ && cJ.references && (JJ = cJ, this.bindArrayBuffer(cJ));
          const eJ = this._currentInstanceLocations[ZJ];
          this._gl.vertexAttribDivisor(eJ, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(JJ) {
        this._gl.deleteVertexArray(JJ)
      }
      _releaseBuffer(JJ) {
        return JJ.references--, 0 === JJ.references && (this._deleteBuffer(JJ), !0)
      }
      _deleteBuffer(JJ) {
        this._gl.deleteBuffer(JJ.underlyingResource)
      }
      updateAndBindInstancesBuffer(JJ, ZJ, cJ) {
        if (this.bindArrayBuffer(JJ), ZJ && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, ZJ), void 0 !== cJ[0].index) this.bindInstancesBuffer(JJ, cJ, !0);
        else
          for (let eJ = 0; eJ < 4; eJ++) {
            const ZJ = cJ[eJ];
            this._vertexAttribArraysEnabled[ZJ] || (this._gl.enableVertexAttribArray(ZJ), this._vertexAttribArraysEnabled[ZJ] = !0), this._vertexAttribPointer(JJ, ZJ, 4, this._gl.FLOAT, !1, 64, 16 * eJ), this._gl.vertexAttribDivisor(ZJ, 1), this._currentInstanceLocations.push(ZJ), this._currentInstanceBuffers.push(JJ)
          }
      }
      bindInstancesBuffer(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(JJ);
        let eJ = 0;
        if (cJ)
          for (let sJ = 0; sJ < ZJ.length; sJ++) {
            eJ += 4 * ZJ[sJ].attributeSize
          }
        for (let sJ = 0; sJ < ZJ.length; sJ++) {
          const cJ = ZJ[sJ];
          void 0 === cJ.index && (cJ.index = this._currentEffect.getAttributeLocationByName(cJ.attributeName)), cJ.index < 0 || (this._vertexAttribArraysEnabled[cJ.index] || (this._gl.enableVertexAttribArray(cJ.index), this._vertexAttribArraysEnabled[cJ.index] = !0), this._vertexAttribPointer(JJ, cJ.index, cJ.attributeSize, cJ.attributeType || this._gl.FLOAT, cJ.normalized || !1, eJ, cJ.offset), this._gl.vertexAttribDivisor(cJ.index, void 0 === cJ.divisor ? 1 : cJ.divisor), this._currentInstanceLocations.push(cJ.index), this._currentInstanceBuffers.push(JJ))
        }
      }
      disableInstanceAttributeByName(JJ) {
        if (!this._currentEffect) return;
        const ZJ = this._currentEffect.getAttributeLocationByName(JJ);
        this.disableInstanceAttribute(ZJ)
      }
      disableInstanceAttribute(JJ) {
        let ZJ, cJ = !1;
        for (; - 1 !== (ZJ = this._currentInstanceLocations.indexOf(JJ));) this._currentInstanceLocations.splice(ZJ, 1), this._currentInstanceBuffers.splice(ZJ, 1), cJ = !0;
        cJ && (this._gl.vertexAttribDivisor(JJ, 0), this.disableAttributeByIndex(JJ))
      }
      disableAttributeByIndex(JJ) {
        this._gl.disableVertexAttribArray(JJ), this._vertexAttribArraysEnabled[JJ] = !1, this._currentBufferPointers[JJ].active = !1
      }
      draw(JJ, ZJ, cJ, eJ) {
        this.drawElementsType(JJ ? 0 : 1, ZJ, cJ, eJ)
      }
      drawPointClouds(JJ, ZJ, cJ) {
        this.drawArraysType(2, JJ, ZJ, cJ)
      }
      drawUnIndexed(JJ, ZJ, cJ, eJ) {
        this.drawArraysType(JJ ? 0 : 1, ZJ, cJ, eJ)
      }
      drawElementsType(JJ, ZJ, cJ, eJ) {
        this.applyStates(), this._reportDrawCall();
        const sJ = this._drawMode(JJ),
          nJ = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          WJ = this._uintIndicesCurrentlySet ? 4 : 2;
        eJ ? this._gl.drawElementsInstanced(sJ, cJ, nJ, ZJ * WJ, eJ) : this._gl.drawElements(sJ, cJ, nJ, ZJ * WJ)
      }
      drawArraysType(JJ, ZJ, cJ, eJ) {
        this.applyStates(), this._reportDrawCall();
        const sJ = this._drawMode(JJ);
        eJ ? this._gl.drawArraysInstanced(sJ, ZJ, cJ, eJ) : this._gl.drawArrays(sJ, ZJ, cJ)
      }
      _drawMode(JJ) {
        switch (JJ) {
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
      _releaseEffect(JJ) {
        this._compiledEffects[JJ._key] && delete this._compiledEffects[JJ._key];
        const ZJ = JJ.getPipelineContext();
        ZJ && this._deletePipelineContext(ZJ)
      }
      _deletePipelineContext(JJ) {
        const ZJ = JJ;
        ZJ && ZJ.program && (ZJ.program.__SPECTOR_rebuildProgram = null, (0, pJ.l)(ZJ), this._gl && (this._currentProgram === ZJ.program && this._setProgram(null), this._gl.deleteProgram(ZJ.program)))
      }
      _getGlobalDefines(JJ) {
        return (0, gJ.l)(JJ, this.isNDCHalfZRange, this.YeJ, this.useExactSrgbConversions)
      }
      createEffect(JJ, ZJ, cJ, nJ, WJ, PJ, xJ, FJ, iJ) {
        let hJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          SJ = arguments.length > 10 ? arguments[10] : void 0;
        const RJ = "string" === typeof JJ ? JJ : JJ.vertexToken || JJ.vertexSource || JJ.vertexElement || JJ.vertex,
          CJ = "string" === typeof JJ ? JJ : JJ.fragmentToken || JJ.fragmentSource || JJ.fragmentElement || JJ.fragment,
          tJ = this._getGlobalDefines(),
          gJ = void 0 !== ZJ.attributes;
        let pJ = WJ ?? ZJ.defines ?? "";
        tJ && (pJ += tJ);
        const qJ = RJ + "+" + CJ + "@" + pJ;
        if (this._compiledEffects[qJ]) {
          const JJ = this._compiledEffects[qJ];
          return xJ && JJ.isReady() && xJ(JJ), JJ._refCount++, JJ
        }
        this._gl && (0, sJ.C)(this._gl);
        const jJ = new eJ.b(JJ, ZJ, gJ ? this : cJ, nJ, this, WJ, PJ, xJ, FJ, iJ, qJ, ZJ.shaderLanguage ?? hJ, ZJ.extraInitializationsAsync ?? SJ);
        return this._compiledEffects[qJ] = jJ, jJ
      }
      _getShaderSource(JJ) {
        return this._gl.getShaderSource(JJ)
      }
      createRawShaderProgram(JJ, ZJ, cJ, eJ) {
        let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const WJ = (0, sJ.C)(this._gl);
        return WJ._contextWasLost = this._contextWasLost, WJ.validateShaderPrograms = this.validateShaderPrograms, (0, sJ.x)(JJ, ZJ, cJ, eJ || this._gl, nJ)
      }
      createShaderProgram(JJ, ZJ, cJ, eJ, nJ) {
        let WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const PJ = (0, sJ.C)(this._gl);
        return PJ._contextWasLost = this._contextWasLost, PJ.validateShaderPrograms = this.validateShaderPrograms, (0, sJ.y)(JJ, ZJ, cJ, eJ, nJ || this._gl, WJ)
      }
      inlineShaderCode(JJ) {
        return JJ
      }
      createPipelineContext(JJ) {
        if (this._gl) {
          (0, sJ.C)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const ZJ = (0, sJ.u)(this._gl, JJ);
        return ZJ.engine = this, ZJ
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(JJ) {
        return (0, sJ.k)(JJ, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(JJ, ZJ, cJ, eJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ) {
        const SJ = (0, sJ.C)(this._gl);
        return SJ._contextWasLost = this._contextWasLost, SJ.validateShaderPrograms = this.validateShaderPrograms, SJ._createShaderProgramInjection = this._createShaderProgram.bind(this), SJ.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), SJ.createShaderProgramInjection = this.createShaderProgram.bind(this), SJ.loadFileInjection = this._loadFile.bind(this), (0, sJ.p)(JJ, ZJ, cJ, eJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ)
      }
      _createShaderProgram(JJ, ZJ, cJ, eJ) {
        let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, sJ.d)(JJ, ZJ, cJ, eJ, nJ)
      }
      _isRenderingStateCompiled(JJ) {
        return !this._isDisposed && (0, sJ.n)(JJ, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(JJ, ZJ) {
        (0, sJ.h)(JJ, ZJ)
      }
      getUniforms(JJ, ZJ) {
        const cJ = new Array,
          eJ = JJ;
        for (let sJ = 0; sJ < ZJ.length; sJ++) cJ.push(this._gl.getUniformLocation(eJ.program, ZJ[sJ]));
        return cJ
      }
      getAttributes(JJ, ZJ) {
        const cJ = [],
          eJ = JJ;
        for (let nJ = 0; nJ < ZJ.length; nJ++) try {
          cJ.push(this._gl.getAttribLocation(eJ.program, ZJ[nJ]))
        } catch (sJ) {
          cJ.push(-1)
        }
        return cJ
      }
      enableEffect(JJ) {
        (JJ = null !== JJ && (0, WJ.d)(JJ) ? JJ.effect : JJ) && JJ !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(JJ), this._currentEffect = JJ, JJ.onBind && JJ.onBind(JJ), JJ._onBindObservable && JJ._onBindObservable.notifyObservers(JJ))
      }
      setInt(JJ, ZJ) {
        return !!JJ && (this._gl.uniform1i(JJ, ZJ), !0)
      }
      setInt2(JJ, ZJ, cJ) {
        return !!JJ && (this._gl.uniform2i(JJ, ZJ, cJ), !0)
      }
      setInt3(JJ, ZJ, cJ, eJ) {
        return !!JJ && (this._gl.uniform3i(JJ, ZJ, cJ, eJ), !0)
      }
      setInt4(JJ, ZJ, cJ, eJ, sJ) {
        return !!JJ && (this._gl.uniform4i(JJ, ZJ, cJ, eJ, sJ), !0)
      }
      setIntArray(JJ, ZJ) {
        return !!JJ && (this._gl.uniform1iv(JJ, ZJ), !0)
      }
      setIntArray2(JJ, ZJ) {
        return !(!JJ || ZJ.length % 2 !== 0) && (this._gl.uniform2iv(JJ, ZJ), !0)
      }
      setIntArray3(JJ, ZJ) {
        return !(!JJ || ZJ.length % 3 !== 0) && (this._gl.uniform3iv(JJ, ZJ), !0)
      }
      setIntArray4(JJ, ZJ) {
        return !(!JJ || ZJ.length % 4 !== 0) && (this._gl.uniform4iv(JJ, ZJ), !0)
      }
      setUInt(JJ, ZJ) {
        return !!JJ && (this._gl.uniform1ui(JJ, ZJ), !0)
      }
      setUInt2(JJ, ZJ, cJ) {
        return !!JJ && (this._gl.uniform2ui(JJ, ZJ, cJ), !0)
      }
      setUInt3(JJ, ZJ, cJ, eJ) {
        return !!JJ && (this._gl.uniform3ui(JJ, ZJ, cJ, eJ), !0)
      }
      setUInt4(JJ, ZJ, cJ, eJ, sJ) {
        return !!JJ && (this._gl.uniform4ui(JJ, ZJ, cJ, eJ, sJ), !0)
      }
      setUIntArray(JJ, ZJ) {
        return !!JJ && (this._gl.uniform1uiv(JJ, ZJ), !0)
      }
      setUIntArray2(JJ, ZJ) {
        return !(!JJ || ZJ.length % 2 !== 0) && (this._gl.uniform2uiv(JJ, ZJ), !0)
      }
      setUIntArray3(JJ, ZJ) {
        return !(!JJ || ZJ.length % 3 !== 0) && (this._gl.uniform3uiv(JJ, ZJ), !0)
      }
      setUIntArray4(JJ, ZJ) {
        return !(!JJ || ZJ.length % 4 !== 0) && (this._gl.uniform4uiv(JJ, ZJ), !0)
      }
      setArray(JJ, ZJ) {
        return !!JJ && (!(ZJ.length < 1) && (this._gl.uniform1fv(JJ, ZJ), !0))
      }
      setArray2(JJ, ZJ) {
        return !(!JJ || ZJ.length % 2 !== 0) && (this._gl.uniform2fv(JJ, ZJ), !0)
      }
      setArray3(JJ, ZJ) {
        return !(!JJ || ZJ.length % 3 !== 0) && (this._gl.uniform3fv(JJ, ZJ), !0)
      }
      setArray4(JJ, ZJ) {
        return !(!JJ || ZJ.length % 4 !== 0) && (this._gl.uniform4fv(JJ, ZJ), !0)
      }
      setMatrices(JJ, ZJ) {
        return !!JJ && (this._gl.uniformMatrix4fv(JJ, !1, ZJ), !0)
      }
      setMatrix3x3(JJ, ZJ) {
        return !!JJ && (this._gl.uniformMatrix3fv(JJ, !1, ZJ), !0)
      }
      setMatrix2x2(JJ, ZJ) {
        return !!JJ && (this._gl.uniformMatrix2fv(JJ, !1, ZJ), !0)
      }
      setFloat(JJ, ZJ) {
        return !!JJ && (this._gl.uniform1f(JJ, ZJ), !0)
      }
      setFloat2(JJ, ZJ, cJ) {
        return !!JJ && (this._gl.uniform2f(JJ, ZJ, cJ), !0)
      }
      setFloat3(JJ, ZJ, cJ, eJ) {
        return !!JJ && (this._gl.uniform3f(JJ, ZJ, cJ, eJ), !0)
      }
      setFloat4(JJ, ZJ, cJ, eJ, sJ) {
        return !!JJ && (this._gl.uniform4f(JJ, ZJ, cJ, eJ, sJ), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const JJ = this._colorWrite;
          this._gl.colorMask(JJ, JJ, JJ, JJ)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(JJ) {
        this.preventCacheWipeBetweenFrames && !JJ || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), JJ && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(JJ, ZJ) {
        const cJ = this._gl;
        let eJ = cJ.NEAREST,
          sJ = cJ.NEAREST,
          nJ = !1;
        switch (JJ) {
          case 11:
            eJ = cJ.LINEAR, sJ = ZJ ? cJ.LINEAR_MIPMAP_NEAREST : cJ.LINEAR;
            break;
          case 3:
            eJ = cJ.LINEAR, nJ = !0, sJ = ZJ ? cJ.LINEAR_MIPMAP_LINEAR : cJ.LINEAR;
            break;
          case 8:
            nJ = !0, eJ = cJ.NEAREST, sJ = ZJ ? cJ.NEAREST_MIPMAP_LINEAR : cJ.NEAREST;
            break;
          case 4:
            eJ = cJ.NEAREST, sJ = ZJ ? cJ.NEAREST_MIPMAP_NEAREST : cJ.NEAREST;
            break;
          case 5:
            eJ = cJ.NEAREST, sJ = ZJ ? cJ.LINEAR_MIPMAP_NEAREST : cJ.LINEAR;
            break;
          case 6:
            nJ = !0, eJ = cJ.NEAREST, sJ = ZJ ? cJ.LINEAR_MIPMAP_LINEAR : cJ.LINEAR;
            break;
          case 7:
            eJ = cJ.NEAREST, sJ = cJ.LINEAR;
            break;
          case 1:
            eJ = cJ.NEAREST, sJ = cJ.NEAREST;
            break;
          case 9:
            eJ = cJ.LINEAR, sJ = ZJ ? cJ.NEAREST_MIPMAP_NEAREST : cJ.NEAREST;
            break;
          case 10:
            nJ = !0, eJ = cJ.LINEAR, sJ = ZJ ? cJ.NEAREST_MIPMAP_LINEAR : cJ.NEAREST;
            break;
          case 2:
            eJ = cJ.LINEAR, sJ = cJ.LINEAR;
            break;
          case 12:
            eJ = cJ.LINEAR, sJ = cJ.NEAREST
        }
        return {
          min: sJ,
          mag: eJ,
          hasMipMaps: nJ
        }
      }
      _createTexture() {
        const JJ = this._gl.createTexture();
        if (!JJ) throw new Error("Unable to create texture");
        return JJ
      }
      _createHardwareTexture() {
        return new CJ.c(this._createTexture(), this._gl)
      }
      _createInternalTexture(JJ, ZJ) {
        let cJ, eJ, sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          nJ = !1,
          WJ = 0,
          xJ = 3,
          FJ = 5,
          iJ = !1,
          hJ = 1,
          SJ = !1,
          RJ = 0,
          CJ = !1;
        void 0 !== ZJ && "object" === typeof ZJ ? (cJ = !!ZJ.generateMipMaps, nJ = !!ZJ.createMipMaps, WJ = void 0 === ZJ.type ? 0 : ZJ.type, xJ = void 0 === ZJ.samplingMode ? 3 : ZJ.samplingMode, FJ = void 0 === ZJ.format ? 5 : ZJ.format, iJ = void 0 !== ZJ.useSRGBBuffer && ZJ.useSRGBBuffer, hJ = ZJ.samples ?? 1, eJ = ZJ.label, SJ = !!ZJ.createMSAATexture, RJ = ZJ.comparisonFunction || 0, CJ = !!ZJ.isCube) : cJ = !!ZJ, iJ && (iJ = this._caps.supportSRGBBuffers && (this.Vt > 1 || this.isWebGPU)), (1 !== WJ || this._caps.textureFloatLinearFiltering) && (2 !== WJ || this._caps.textureHalfFloatLinearFiltering) || (xJ = 1), 1 !== WJ || this._caps.textureFloat || (WJ = 0, PJ.b.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const gJ = (0, qJ.g)(FJ),
          pJ = (0, qJ.c)(FJ),
          jJ = this._gl,
          IJ = new tJ.d(this, sJ),
          wJ = JJ.width || JJ,
          LJ = JJ.height || JJ,
          AJ = JJ.depth || 0,
          bJ = JJ.layers || 0,
          EJ = this._getSamplingParameters(xJ, (cJ || nJ) && !gJ),
          HJ = 0 !== bJ ? jJ.TEXTURE_2D_ARRAY : 0 !== AJ ? jJ.TEXTURE_3D : CJ ? jJ.TEXTURE_CUBE_MAP : jJ.TEXTURE_2D,
          aJ = gJ ? this._getInternalFormatFromDepthTextureFormat(FJ, !0, pJ) : this._getRGBABufferInternalSizedFormat(WJ, FJ, iJ),
          vJ = gJ ? pJ ? jJ.DEPTH_STENCIL : jJ.DEPTH_COMPONENT : this._getInternalFormat(FJ),
          zJ = gJ ? this._getWebGLTextureTypeFromDepthTextureFormat(FJ) : this._getWebGLTextureType(WJ);
        if (this._bindTextureDirectly(HJ, IJ), 0 !== bJ) IJ.is2DArray = !0, jJ.texImage3D(HJ, 0, aJ, wJ, LJ, bJ, 0, vJ, zJ, null);
        else if (0 !== AJ) IJ.is3D = !0, jJ.texImage3D(HJ, 0, aJ, wJ, LJ, AJ, 0, vJ, zJ, null);
        else if (CJ) {
          IJ.isCube = !0;
          for (let JJ = 0; JJ < 6; JJ++) jJ.texImage2D(jJ.TEXTURE_CUBE_MAP_POSITIVE_X + JJ, 0, aJ, wJ, LJ, 0, vJ, zJ, null)
        } else jJ.texImage2D(HJ, 0, aJ, wJ, LJ, 0, vJ, zJ, null);
        if (jJ.texParameteri(HJ, jJ.TEXTURE_MAG_FILTER, EJ.mag), jJ.texParameteri(HJ, jJ.TEXTURE_MIN_FILTER, EJ.min), jJ.texParameteri(HJ, jJ.TEXTURE_WRAP_S, jJ.CLAMP_TO_EDGE), jJ.texParameteri(HJ, jJ.TEXTURE_WRAP_T, jJ.CLAMP_TO_EDGE), gJ && this.Vt > 1 && (0 === RJ ? (jJ.texParameteri(HJ, jJ.TEXTURE_COMPARE_FUNC, 515), jJ.texParameteri(HJ, jJ.TEXTURE_COMPARE_MODE, jJ.NONE)) : (jJ.texParameteri(HJ, jJ.TEXTURE_COMPARE_FUNC, RJ), jJ.texParameteri(HJ, jJ.TEXTURE_COMPARE_MODE, jJ.COMPARE_REF_TO_TEXTURE))), (cJ || nJ) && this._gl.generateMipmap(HJ), this._bindTextureDirectly(HJ, null), IJ._useSRGBBuffer = iJ, IJ.baseWidth = wJ, IJ.baseHeight = LJ, IJ.width = wJ, IJ.height = LJ, IJ.depth = bJ || AJ, IJ.isReady = !0, IJ.samples = hJ, IJ.generateMipMaps = cJ, IJ.samplingMode = xJ, IJ.type = WJ, IJ.format = FJ, IJ.label = eJ, IJ.comparisonFunction = RJ, this._internalTexturesCache.push(IJ), SJ) {
          let JJ;
          if (JJ = (0, qJ.g)(IJ.format) ? this._setupFramebufferDepthAttachments((0, qJ.c)(IJ.format), 19 !== IJ.format, IJ.width, IJ.height, hJ, IJ.format, !0) : this._createRenderBuffer(IJ.width, IJ.height, hJ, -1, this._getRGBABufferInternalSizedFormat(IJ.type, IJ.format, IJ._useSRGBBuffer), -1), !JJ) throw new Error("Unable to create render buffer");
          IJ._autoMSAAManagement = !0;
          let ZJ = IJ._hardwareTexture;
          ZJ || (ZJ = IJ._hardwareTexture = this._createHardwareTexture()), ZJ.addMSAARenderBuffer(JJ)
        }
        return IJ
      }
      _getUseSRGBBuffer(JJ, ZJ) {
        return JJ && this._caps.supportSRGBBuffers && (this.Vt > 1 || ZJ)
      }
      createTexture(JJ, ZJ, cJ, eJ) {
        var sJ = this;
        let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          PJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          xJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          FJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          iJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          hJ = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          SJ = arguments.length > 11 ? arguments[11] : void 0,
          RJ = arguments.length > 12 ? arguments[12] : void 0,
          CJ = arguments.length > 13 ? arguments[13] : void 0,
          gJ = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(JJ, ZJ, cJ, eJ, nJ, WJ, PJ, (function() {
          for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
          return sJ._prepareWebGLTexture(...ZJ, iJ)
        }), ((JJ, ZJ, cJ, sJ, nJ, WJ) => {
          const PJ = this._gl,
            xJ = cJ.width === JJ && cJ.height === ZJ;
          nJ._creationFlags = CJ ?? 0;
          const FJ = this._getTexImageParametersForCreateTexture(nJ.format, nJ._useSRGBBuffer);
          if (xJ) return PJ.texImage2D(PJ.TEXTURE_2D, 0, FJ.internalFormat, FJ.format, FJ.type, cJ), !1;
          const iJ = this._caps.maxTextureSize;
          if (cJ.width > iJ || cJ.height > iJ || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = JJ, this._workingCanvas.height = ZJ, this._workingContext.drawImage(cJ, 0, 0, cJ.width, cJ.height, 0, 0, JJ, ZJ), PJ.texImage2D(PJ.TEXTURE_2D, 0, FJ.internalFormat, FJ.format, FJ.type, this._workingCanvas), nJ.width = JJ, nJ.height = ZJ, !1);
          {
            const JJ = new tJ.d(this, 2);
            this._bindTextureDirectly(PJ.TEXTURE_2D, JJ, !0), PJ.texImage2D(PJ.TEXTURE_2D, 0, FJ.internalFormat, FJ.format, FJ.type, cJ), this._rescaleTexture(JJ, nJ, eJ, FJ.format, (() => {
              this._releaseTexture(JJ), this._bindTextureDirectly(PJ.TEXTURE_2D, nJ, !0), WJ()
            }))
          }
          return !0
        }), xJ, FJ, iJ, hJ, SJ, RJ, gJ)
      }
      _getTexImageParametersForCreateTexture(JJ, ZJ) {
        let cJ, eJ;
        return 1 === this.Vt ? (cJ = this._getInternalFormat(JJ, ZJ), eJ = cJ) : (cJ = this._getInternalFormat(JJ, !1), eJ = this._getRGBABufferInternalSizedFormat(0, JJ, ZJ)), {
          internalFormat: eJ,
          format: cJ,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(JJ, ZJ, cJ, eJ, sJ) {}
      _unpackFlipY(JJ) {
        this._unpackFlipYCached !== JJ && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, JJ ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = JJ))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(JJ) {
        return JJ.isCube ? this._gl.TEXTURE_CUBE_MAP : JJ.is3D ? this._gl.TEXTURE_3D : JJ.is2DArray || JJ.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = this._getTextureTarget(ZJ),
          sJ = this._getSamplingParameters(JJ, ZJ.useMipMaps || cJ);
        this._setTextureParameterInteger(eJ, this._gl.TEXTURE_MAG_FILTER, sJ.mag, ZJ), this._setTextureParameterInteger(eJ, this._gl.TEXTURE_MIN_FILTER, sJ.min), cJ && sJ.hasMipMaps && (ZJ.generateMipMaps = !0, this._gl.generateMipmap(eJ)), this._bindTextureDirectly(eJ, null), ZJ.samplingMode = JJ
      }
      updateTextureDimensions(JJ, ZJ, cJ) {}
      updateTextureWrappingMode(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const sJ = this._getTextureTarget(JJ);
        null !== ZJ && (this._setTextureParameterInteger(sJ, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(ZJ), JJ), JJ._cachedWrapU = ZJ), null !== cJ && (this._setTextureParameterInteger(sJ, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(cJ), JJ), JJ._cachedWrapV = cJ), (JJ.is2DArray || JJ.is3D) && null !== eJ && (this._setTextureParameterInteger(sJ, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(eJ), JJ), JJ._cachedWrapR = eJ), this._bindTextureDirectly(sJ, null)
      }
      _uploadCompressedDataToTextureDirectly(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const PJ = this._gl;
        let xJ = PJ.TEXTURE_2D;
        if (JJ.isCube && (xJ = PJ.TEXTURE_CUBE_MAP_POSITIVE_X + nJ), JJ._useSRGBBuffer) switch (ZJ) {
          case 37492:
          case 36196:
            this._caps.etc2 ? ZJ = PJ.COMPRESSED_SRGB8_ETC2 : JJ._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : JJ._useSRGBBuffer = !1;
            break;
          case 36492:
            ZJ = PJ.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            ZJ = PJ.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? ZJ = PJ.COMPRESSED_SRGB_S3TC_DXT1_EXT : JJ._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? ZJ = PJ.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : JJ._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? ZJ = PJ.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : JJ._useSRGBBuffer = !1;
            break;
          default:
            JJ._useSRGBBuffer = !1
        }
        if (JJ.generateMipMaps) {
          const nJ = JJ._hardwareTexture;
          nJ.memoryAllocated || (PJ.texStorage2D(JJ.isCube ? PJ.TEXTURE_CUBE_MAP : PJ.TEXTURE_2D, Math.floor(Math.log2(Math.max(cJ, eJ))) + 1, ZJ, JJ.width, JJ.height), nJ.memoryAllocated = !0), this._gl.compressedTexSubImage2D(xJ, WJ, 0, 0, cJ, eJ, ZJ, sJ)
        } else this._gl.compressedTexImage2D(xJ, WJ, ZJ, cJ, eJ, 0, sJ)
      }
      _uploadDataToTextureDirectly(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sJ = arguments.length > 4 ? arguments[4] : void 0,
          nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const WJ = this._gl,
          PJ = this._getWebGLTextureType(JJ.type),
          xJ = this._getInternalFormat(JJ.format),
          FJ = void 0 === sJ ? this._getRGBABufferInternalSizedFormat(JJ.type, JJ.format, JJ._useSRGBBuffer) : this._getInternalFormat(sJ, JJ._useSRGBBuffer);
        this._unpackFlipY(JJ.invertY);
        let iJ = WJ.TEXTURE_2D;
        JJ.isCube && (iJ = WJ.TEXTURE_CUBE_MAP_POSITIVE_X + cJ);
        const hJ = Math.round(Math.log(JJ.width) * Math.LOG2E),
          SJ = Math.round(Math.log(JJ.height) * Math.LOG2E),
          RJ = nJ ? JJ.width : Math.pow(2, Math.max(hJ - eJ, 0)),
          CJ = nJ ? JJ.height : Math.pow(2, Math.max(SJ - eJ, 0));
        WJ.texImage2D(iJ, eJ, FJ, RJ, CJ, 0, xJ, PJ, ZJ)
      }
      updateTextureData(JJ, ZJ, cJ, eJ, sJ, nJ) {
        let WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          xJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const FJ = this._gl,
          iJ = this._getWebGLTextureType(JJ.type),
          hJ = this._getInternalFormat(JJ.format);
        this._unpackFlipY(JJ.invertY);
        let SJ = FJ.TEXTURE_2D,
          RJ = FJ.TEXTURE_2D;
        JJ.isCube && (RJ = FJ.TEXTURE_CUBE_MAP_POSITIVE_X + WJ, SJ = FJ.TEXTURE_CUBE_MAP), this._bindTextureDirectly(SJ, JJ, !0), FJ.texSubImage2D(RJ, PJ, cJ, eJ, sJ, nJ, hJ, iJ, ZJ), xJ && this._gl.generateMipmap(RJ), this._bindTextureDirectly(SJ, null)
      }
      _uploadArrayBufferViewToTexture(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sJ = this._gl,
          nJ = JJ.isCube ? sJ.TEXTURE_CUBE_MAP : sJ.TEXTURE_2D;
        this._bindTextureDirectly(nJ, JJ, !0), this._uploadDataToTextureDirectly(JJ, ZJ, cJ, eJ), this._bindTextureDirectly(nJ, null, !0)
      }
      _prepareWebGLTextureContinuation(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = this._gl;
        if (!nJ) return;
        const WJ = this._getSamplingParameters(sJ, !cJ);
        nJ.texParameteri(nJ.TEXTURE_2D, nJ.TEXTURE_MAG_FILTER, WJ.mag), nJ.texParameteri(nJ.TEXTURE_2D, nJ.TEXTURE_MIN_FILTER, WJ.min), cJ || eJ || nJ.generateMipmap(nJ.TEXTURE_2D), this._bindTextureDirectly(nJ.TEXTURE_2D, null), ZJ && ZJ.removePendingData(JJ), JJ.onLoadedObservable.notifyObservers(JJ), JJ.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) {
        const iJ = this.getCaps().maxTextureSize,
          hJ = Math.min(iJ, this.needPOTTextures ? (0, RJ.h)(eJ.width, iJ) : eJ.width),
          SJ = Math.min(iJ, this.needPOTTextures ? (0, RJ.h)(eJ.height, iJ) : eJ.height),
          CJ = this._gl;
        CJ && (JJ._hardwareTexture ? (this._bindTextureDirectly(CJ.TEXTURE_2D, JJ, !0), this._unpackFlipY(void 0 === sJ || !!sJ), JJ.baseWidth = eJ.width, JJ.baseHeight = eJ.height, JJ.width = hJ, JJ.height = SJ, JJ.isReady = !0, JJ.type = -1 !== JJ.type ? JJ.type : 0, JJ.format = -1 !== JJ.format ? JJ.format : FJ ?? (".jpg" !== ZJ || JJ._useSRGBBuffer ? 5 : 4), PJ(hJ, SJ, eJ, ZJ, JJ, (() => {
          this._prepareWebGLTextureContinuation(JJ, cJ, nJ, WJ, xJ)
        })) || this._prepareWebGLTextureContinuation(JJ, cJ, nJ, WJ, xJ)) : cJ && cJ.removePendingData(JJ))
      }
      _getInternalFormatFromDepthTextureFormat(JJ, ZJ, cJ) {
        const eJ = this._gl;
        if (!ZJ) return eJ.STENCIL_INDEX8;
        let sJ = cJ ? eJ.DEPTH_STENCIL : eJ.DEPTH_COMPONENT;
        return this.Vt > 1 ? 15 === JJ ? sJ = eJ.DEPTH_COMPONENT16 : 16 === JJ ? sJ = eJ.DEPTH_COMPONENT24 : 17 === JJ || 13 === JJ ? sJ = cJ ? eJ.DEPTH24_STENCIL8 : eJ.DEPTH_COMPONENT24 : 14 === JJ ? sJ = eJ.DEPTH_COMPONENT32F : 18 === JJ && (sJ = cJ ? eJ.DEPTH32F_STENCIL8 : eJ.DEPTH_COMPONENT32F) : sJ = eJ.DEPTH_COMPONENT16, sJ
      }
      _getWebGLTextureTypeFromDepthTextureFormat(JJ) {
        const ZJ = this._gl;
        let cJ = ZJ.UNSIGNED_INT;
        return 15 === JJ ? cJ = ZJ.UNSIGNED_SHORT : 17 === JJ || 13 === JJ ? cJ = ZJ.UNSIGNED_INT_24_8 : 14 === JJ ? cJ = ZJ.FLOAT : 18 === JJ ? cJ = ZJ.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === JJ && (cJ = ZJ.UNSIGNED_BYTE), cJ
      }
      _setupFramebufferDepthAttachments(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          nJ = arguments.length > 5 ? arguments[5] : void 0,
          WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const PJ = this._gl;
        nJ = nJ ?? (JJ ? 13 : 14);
        const xJ = this._getInternalFormatFromDepthTextureFormat(nJ, ZJ, JJ);
        return JJ && ZJ ? this._createRenderBuffer(cJ, eJ, sJ, PJ.DEPTH_STENCIL, xJ, WJ ? -1 : PJ.DEPTH_STENCIL_ATTACHMENT) : ZJ ? this._createRenderBuffer(cJ, eJ, sJ, xJ, xJ, WJ ? -1 : PJ.DEPTH_ATTACHMENT) : JJ ? this._createRenderBuffer(cJ, eJ, sJ, xJ, xJ, WJ ? -1 : PJ.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(JJ, ZJ, cJ, eJ, sJ, nJ) {
        let WJ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const PJ = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(PJ, JJ, ZJ, cJ, eJ, sJ, nJ, WJ)
      }
      _updateRenderBuffer(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        let PJ = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const xJ = this._gl;
        return xJ.bindRenderbuffer(xJ.RENDERBUFFER, JJ), eJ > 1 && xJ.renderbufferStorageMultisample ? xJ.renderbufferStorageMultisample(xJ.RENDERBUFFER, eJ, nJ, ZJ, cJ) : xJ.renderbufferStorage(xJ.RENDERBUFFER, sJ, ZJ, cJ), -1 !== WJ && xJ.framebufferRenderbuffer(xJ.FRAMEBUFFER, WJ, xJ.RENDERBUFFER, JJ), PJ && xJ.bindRenderbuffer(xJ.RENDERBUFFER, null), JJ
      }
      _releaseTexture(JJ) {
        this._deleteTexture(JJ._hardwareTexture), this.unbindAllTextures();
        const ZJ = this._internalTexturesCache.indexOf(JJ); - 1 !== ZJ && this._internalTexturesCache.splice(ZJ, 1), JJ._lodTextureHigh && JJ._lodTextureHigh.dispose(), JJ._lodTextureMid && JJ._lodTextureMid.dispose(), JJ._lodTextureLow && JJ._lodTextureLow.dispose(), JJ._irradianceTexture && JJ._irradianceTexture.dispose()
      }
      _deleteTexture(JJ) {
        JJ?.release()
      }
      _setProgram(JJ) {
        this._currentProgram !== JJ && ((0, sJ.s)(JJ, this._gl), this._currentProgram = JJ)
      }
      bindSamplers(JJ) {
        const ZJ = JJ.getPipelineContext();
        this._setProgram(ZJ.program);
        const cJ = JJ.getSamplers();
        for (let eJ = 0; eJ < cJ.length; eJ++) {
          const ZJ = JJ.getUniform(cJ[eJ]);
          ZJ && (this._boundUniforms[eJ] = ZJ)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sJ = !1;
        const nJ = ZJ && ZJ._associatedChannel > -1;
        cJ && nJ && (this._activeChannel = ZJ._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== ZJ || eJ) {
          if (this._activateCurrentTexture(), ZJ && ZJ.isMultiview) throw PJ.b.Error(["_bindTextureDirectly called with a multiview texture!", JJ, ZJ]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(JJ, ZJ?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = ZJ, ZJ && (ZJ._associatedChannel = this._activeChannel)
        } else cJ && (sJ = !0, this._activateCurrentTexture());
        return nJ && !cJ && this._bindSamplerUniformToChannel(ZJ._associatedChannel, this._activeChannel), sJ
      }
      _bindTexture(JJ, ZJ, cJ) {
        if (void 0 === JJ) return;
        ZJ && (ZJ._associatedChannel = JJ), this._activeChannel = JJ;
        const eJ = ZJ ? this._getTextureTarget(ZJ) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(eJ, ZJ)
      }
      unbindAllTextures() {
        for (let JJ = 0; JJ < this._maxSimultaneousTextures; JJ++) this._activeChannel = JJ, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Vt > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(JJ, ZJ, cJ, eJ) {
        void 0 !== JJ && (ZJ && (this._boundUniforms[JJ] = ZJ), this._setTexture(JJ, cJ))
      }
      _bindSamplerUniformToChannel(JJ, ZJ) {
        const cJ = this._boundUniforms[JJ];
        cJ && cJ._currentState !== ZJ && (this._gl.uniform1i(cJ, ZJ), cJ._currentState = ZJ)
      }
      _getTextureWrapMode(JJ) {
        switch (JJ) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(JJ, ZJ) {
        let cJ, eJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!ZJ) return null != this._boundTexturesCache[JJ] && (this._activeChannel = JJ, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Vt > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (ZJ.video) {
          this._activeChannel = JJ;
          const cJ = ZJ.getInternalTexture();
          cJ && (cJ._associatedChannel = JJ), ZJ.update()
        } else if (4 === ZJ.delayLoadState) return ZJ.delayLoad(), !1;
        cJ = sJ ? ZJ.depthStencilTexture : ZJ.isReady() ? ZJ.getInternalTexture() : ZJ.isCube ? this.emptyCubeTexture : ZJ.is3D ? this.emptyTexture3D : ZJ.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !eJ && cJ && (cJ._associatedChannel = JJ);
        let nJ = !0;
        this._boundTexturesCache[JJ] === cJ && (eJ || this._bindSamplerUniformToChannel(cJ._associatedChannel, JJ), nJ = !1), this._activeChannel = JJ;
        const WJ = this._getTextureTarget(cJ);
        if (nJ && this._bindTextureDirectly(WJ, cJ, eJ), cJ && !cJ.isMultiview) {
          if (cJ.isCube && cJ._cachedCoordinatesMode !== ZJ.coordinatesMode) {
            cJ._cachedCoordinatesMode = ZJ.coordinatesMode;
            const JJ = 3 !== ZJ.coordinatesMode && 5 !== ZJ.coordinatesMode ? 1 : 0;
            ZJ.wrapU = JJ, ZJ.wrapV = JJ
          }
          cJ._cachedWrapU !== ZJ.wrapU && (cJ._cachedWrapU = ZJ.wrapU, this._setTextureParameterInteger(WJ, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(ZJ.wrapU), cJ)), cJ._cachedWrapV !== ZJ.wrapV && (cJ._cachedWrapV = ZJ.wrapV, this._setTextureParameterInteger(WJ, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(ZJ.wrapV), cJ)), cJ.is3D && cJ._cachedWrapR !== ZJ.wrapR && (cJ._cachedWrapR = ZJ.wrapR, this._setTextureParameterInteger(WJ, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(ZJ.wrapR), cJ)), this._setAnisotropicLevel(WJ, cJ, ZJ.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(JJ, ZJ, cJ, eJ) {
        if (void 0 !== JJ && ZJ) {
          this._textureUnits && this._textureUnits.length === cJ.length || (this._textureUnits = new Int32Array(cJ.length));
          for (let ZJ = 0; ZJ < cJ.length; ZJ++) {
            const eJ = cJ[ZJ].getInternalTexture();
            eJ ? (this._textureUnits[ZJ] = JJ + ZJ, eJ._associatedChannel = JJ + ZJ) : this._textureUnits[ZJ] = -1
          }
          this._gl.uniform1iv(ZJ, this._textureUnits);
          for (let JJ = 0; JJ < cJ.length; JJ++) this._setTexture(this._textureUnits[JJ], cJ[JJ], !0)
        }
      }
      _setAnisotropicLevel(JJ, ZJ, cJ) {
        const eJ = this._caps.textureAnisotropicFilterExtension;
        11 !== ZJ.samplingMode && 3 !== ZJ.samplingMode && 2 !== ZJ.samplingMode && (cJ = 1), eJ && ZJ._cachedAnisotropicFilteringLevel !== cJ && (this._setTextureParameterFloat(JJ, eJ.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(cJ, this._caps.maxAnisotropy), ZJ), ZJ._cachedAnisotropicFilteringLevel = cJ)
      }
      _setTextureParameterFloat(JJ, ZJ, cJ, eJ) {
        this._bindTextureDirectly(JJ, eJ, !0, !0), this._gl.texParameterf(JJ, ZJ, cJ)
      }
      _setTextureParameterInteger(JJ, ZJ, cJ, eJ) {
        eJ && this._bindTextureDirectly(JJ, eJ, !0, !0), this._gl.texParameteri(JJ, ZJ, cJ)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let JJ = 0; JJ < this._caps.maxVertexAttribs; JJ++) this.disableAttributeByIndex(JJ)
        } else
          for (let JJ = 0, ZJ = this._vertexAttribArraysEnabled.length; JJ < ZJ; JJ++) JJ >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[JJ] || this.disableAttributeByIndex(JJ)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, xJ.m)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, sJ.z)(this._gl)
      }
      attachContextLostEvent(JJ) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", JJ, !1)
      }
      attachContextRestoredEvent(JJ) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", JJ, !1)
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
      _canRenderToFramebuffer(JJ) {
        const ZJ = this._gl;
        for (; ZJ.getError() !== ZJ.NO_ERROR;);
        let cJ = !0;
        const eJ = ZJ.createTexture();
        ZJ.bindTexture(ZJ.TEXTURE_2D, eJ), ZJ.texImage2D(ZJ.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(JJ), 1, 1, 0, ZJ.RGBA, this._getWebGLTextureType(JJ), null), ZJ.texParameteri(ZJ.TEXTURE_2D, ZJ.TEXTURE_MIN_FILTER, ZJ.NEAREST), ZJ.texParameteri(ZJ.TEXTURE_2D, ZJ.TEXTURE_MAG_FILTER, ZJ.NEAREST);
        const sJ = ZJ.createFramebuffer();
        ZJ.bindFramebuffer(ZJ.FRAMEBUFFER, sJ), ZJ.framebufferTexture2D(ZJ.FRAMEBUFFER, ZJ.COLOR_ATTACHMENT0, ZJ.TEXTURE_2D, eJ, 0);
        const nJ = ZJ.checkFramebufferStatus(ZJ.FRAMEBUFFER);
        if (cJ = cJ && nJ === ZJ.FRAMEBUFFER_COMPLETE, cJ = cJ && ZJ.getError() === ZJ.NO_ERROR, cJ && (ZJ.clear(ZJ.COLOR_BUFFER_BIT), cJ = cJ && ZJ.getError() === ZJ.NO_ERROR), cJ) {
          ZJ.bindFramebuffer(ZJ.FRAMEBUFFER, null);
          const JJ = ZJ.RGBA,
            eJ = ZJ.UNSIGNED_BYTE,
            sJ = new Uint8Array(4);
          ZJ.readPixels(0, 0, 1, 1, JJ, eJ, sJ), cJ = cJ && ZJ.getError() === ZJ.NO_ERROR
        }
        for (ZJ.deleteTexture(eJ), ZJ.deleteFramebuffer(sJ), ZJ.bindFramebuffer(ZJ.FRAMEBUFFER, null); !cJ && ZJ.getError() !== ZJ.NO_ERROR;);
        return cJ
      }
      _getWebGLTextureType(JJ) {
        if (1 === this._webGLVersion) {
          switch (JJ) {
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
        switch (JJ) {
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
      _getInternalFormat(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = ZJ ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (JJ) {
          case 0:
            cJ = this._gl.ALPHA;
            break;
          case 1:
            cJ = this._gl.LUMINANCE;
            break;
          case 2:
            cJ = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            cJ = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            cJ = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            cJ = ZJ ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            cJ = ZJ ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (JJ) {
          case 8:
            cJ = this._gl.RED_INTEGER;
            break;
          case 9:
            cJ = this._gl.RG_INTEGER;
            break;
          case 10:
            cJ = this._gl.RGB_INTEGER;
            break;
          case 11:
            cJ = this._gl.RGBA_INTEGER
        }
        return cJ
      }
      _getRGBABufferInternalSizedFormat(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== ZJ) switch (ZJ) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return cJ ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (JJ) {
          case 3:
            switch (ZJ) {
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
            switch (ZJ) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return cJ ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return cJ ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (ZJ) {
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
            switch (ZJ) {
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
            switch (ZJ) {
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
            switch (ZJ) {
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
            switch (ZJ) {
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
            switch (ZJ) {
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
            switch (ZJ) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return cJ ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(JJ, ZJ, cJ, eJ) {
        let sJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          nJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const xJ = sJ ? 4 : 3,
          FJ = sJ ? this._gl.RGBA : this._gl.RGB,
          iJ = cJ * eJ * xJ;
        if (WJ) {
          if (WJ.length < iJ) return PJ.b.Error(`Data buffer is too small to store the read pixels (${WJ.length} should be more than ${iJ})`), Promise.resolve(WJ)
        } else WJ = new Uint8Array(iJ);
        return nJ && this.flushFramebuffer(), this._gl.readPixels(JJ, ZJ, cJ, eJ, FJ, this._gl.UNSIGNED_BYTE, WJ), Promise.resolve(WJ)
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
          const JJ = nJ.c._CreateCanvas(1, 1),
            ZJ = JJ.getContext("webgl") || JJ.getContext("experimental-webgl");
          this._IsSupported = null != ZJ && !!globalThis.WebGLRenderingContext
        } catch (JJ) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const JJ = nJ.c._CreateCanvas(1, 1),
            ZJ = JJ.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || JJ.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !ZJ
        } catch (JJ) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    wJ._TempClearColorUint32 = new Uint32Array(4), wJ._TempClearColorInt32 = new Int32Array(4), wJ._TempClearColorFloat32 = new Float32Array(4), wJ.ExceptionList = [{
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
    }], wJ._ConcatenateShader = gJ.h, wJ._IsSupported = null, wJ._HasMajorPerformanceCaveat = null
  },
  42139: (JJ, ZJ, cJ) => {
    var eJ;
    cJ.d(ZJ, {
        e: () => sJ
      }),
      function(JJ) {
        JJ[JJ.PointerMove = 0] = "PointerMove", JJ[JJ.PointerDown = 1] = "PointerDown", JJ[JJ.PointerUp = 2] = "PointerUp"
      }(eJ || (eJ = {}));
    class sJ {}
    sJ.DOM_DELTA_PIXEL = 0, sJ.DOM_DELTA_LINE = 1, sJ.DOM_DELTA_PAGE = 2
  },
  42131: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ,
      g: () => nJ,
      k: () => sJ
    });
    class eJ {}
    eJ.KEYDOWN = 1, eJ.KEYUP = 2;
    class sJ {
      constructor(JJ, ZJ) {
        this.type = JJ, this.event = ZJ
      }
    }
    class nJ extends sJ {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(JJ) {
        this.skipOnKeyboardObservable = JJ
      }
      constructor(JJ, ZJ) {
        super(JJ, ZJ), this.type = JJ, this.event = ZJ, this.skipOnKeyboardObservable = !1
      }
    }
  },
  42123: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      e: () => WJ,
      f: () => PJ
    });
    var eJ = cJ(38579);
    class sJ {}
    sJ.POINTERDOWN = 1, sJ.POINTERUP = 2, sJ.POINTERMOVE = 4, sJ.POINTERWHEEL = 8, sJ.POINTERPICK = 16, sJ.POINTERTAP = 32, sJ.POINTERDOUBLETAP = 64;
    class nJ {
      constructor(JJ, ZJ) {
        this.type = JJ, this.event = ZJ
      }
    }
    class WJ extends nJ {
      constructor(JJ, ZJ, cJ, sJ) {
        super(JJ, ZJ), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new eJ.n(cJ, sJ)
      }
    }
    class PJ extends nJ {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(JJ, ZJ), this._pickInfo = cJ, this._inputManager = eJ
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  42145: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ {
      static CompareLightsPriority(JJ, ZJ) {
        return JJ.shadowEnabled !== ZJ.shadowEnabled ? (ZJ.shadowEnabled ? 1 : 0) - (JJ.shadowEnabled ? 1 : 0) : ZJ.renderPriority - JJ.renderPriority
      }
    }
    eJ.FALLOFF_DEFAULT = 0, eJ.FALLOFF_PHYSICAL = 1, eJ.FALLOFF_GLTF = 2, eJ.FALLOFF_STANDARD = 3, eJ.LIGHTMAP_DEFAULT = 0, eJ.LIGHTMAP_SPECULAR = 1, eJ.LIGHTMAP_SHADOWSONLY = 2, eJ.INTENSITYMODE_AUTOMATIC = 0, eJ.INTENSITYMODE_LUMINOUSPOWER = 1, eJ.INTENSITYMODE_LUMINOUSINTENSITY = 2, eJ.INTENSITYMODE_ILLUMINANCE = 3, eJ.INTENSITYMODE_LUMINANCE = 4, eJ.LIGHTTYPEID_POINTLIGHT = 0, eJ.LIGHTTYPEID_DIRECTIONALLIGHT = 1, eJ.LIGHTTYPEID_SPOTLIGHT = 2, eJ.LIGHTTYPEID_HEMISPHERICLIGHT = 3, eJ.LIGHTTYPEID_RECT_AREALIGHT = 4, eJ.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  41796: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ, sJ = cJ(38612),
      nJ = cJ(41802);
    ! function(JJ) {
      JJ[JJ.Unknown = 0] = "Unknown", JJ[JJ.Url = 1] = "Url", JJ[JJ.Temp = 2] = "Temp", JJ[JJ.Raw = 3] = "Raw", JJ[JJ.Dynamic = 4] = "Dynamic", JJ[JJ.RenderTarget = 5] = "RenderTarget", JJ[JJ.MultiRenderTarget = 6] = "MultiRenderTarget", JJ[JJ.Cube = 7] = "Cube", JJ[JJ.CubeRaw = 8] = "CubeRaw", JJ[JJ.CubePrefiltered = 9] = "CubePrefiltered", JJ[JJ.Raw3D = 10] = "Raw3D", JJ[JJ.Raw2DArray = 11] = "Raw2DArray", JJ[JJ.DepthStencil = 12] = "DepthStencil", JJ[JJ.CubeRawRGBD = 13] = "CubeRawRGBD", JJ[JJ.Depth = 14] = "Depth", JJ[JJ.External = 15] = "External"
    }(eJ || (eJ = {}));
    class WJ extends nJ.c {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(JJ) {
        this._useMipMaps = JJ
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(JJ) {
        this._uniqueId = JJ
      }
      TC() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new sJ.e, this.onErrorObservable = new sJ.e, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = JJ, this._source = ZJ, this._uniqueId = WJ._Counter++, cJ || (this._hardwareTexture = JJ._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, JJ, ZJ, cJ), this.width = JJ, this.height = ZJ, this.depth = cJ, this.baseWidth = JJ, this.baseHeight = ZJ, this.baseDepth = cJ, this._size = JJ * ZJ * cJ
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const JJ = this.onRebuildCallback(this),
            ZJ = ZJ => {
              ZJ._swapAndDie(this, !1), this.isReady = JJ.isReady
            };
          return void(JJ.isAsync ? JJ.proxy.then(ZJ) : ZJ(JJ.proxy))
        }
        let JJ;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(JJ = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (JJ => {
              JJ._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (JJ = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), JJ._swapAndDie(this, !1), this._bufferViewArray)
              for (let JJ = 0; JJ < this._bufferViewArray.length; JJ++) {
                const ZJ = this._bufferViewArray[JJ];
                ZJ && this._engine.updateRawTexture(this, ZJ, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, JJ)
              }
            this.isReady = !0;
            break;
          case 10:
            JJ = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), JJ._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (JJ = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), JJ._swapAndDie(this, !1), this._bufferViewArray)
              for (let JJ = 0; JJ < this._bufferViewArray.length; JJ++) {
                const ZJ = this._bufferViewArray[JJ];
                ZJ && this._engine.updateRawTexture2DArray(this, ZJ, this.format, this.invertY, this._compression, this.type, JJ)
              }
            this.isReady = !0;
            break;
          case 4:
            JJ = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), JJ._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(JJ = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              JJ._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            JJ = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), JJ._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return JJ = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (JJ => {
              JJ && JJ._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(JJ._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(JJ._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), JJ._hardwareTexture = this._hardwareTexture, JJ._setUniqueId(WJ._Counter++), ZJ && (JJ._isRGBD = this._isRGBD), this._lodTextureHigh && (JJ._lodTextureHigh && JJ._lodTextureHigh.dispose(), JJ._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (JJ._lodTextureMid && JJ._lodTextureMid.dispose(), JJ._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (JJ._lodTextureLow && JJ._lodTextureLow.dispose(), JJ._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (JJ._irradianceTexture && JJ._irradianceTexture.dispose(), JJ._irradianceTexture = this._irradianceTexture);
        const cJ = this._engine.getLoadedTexturesCache();
        let eJ = cJ.indexOf(this); - 1 !== eJ && cJ.splice(eJ, 1), eJ = cJ.indexOf(JJ), -1 === eJ && cJ.push(JJ)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    WJ._Counter = 0
  },
  41901: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return 13 === JJ || 14 === JJ || 15 === JJ || 16 === JJ || 17 === JJ || 18 === JJ || 19 === JJ
    }

    function sJ(JJ) {
      return 8 === JJ || 9 === JJ || 10 === JJ || 11 === JJ
    }

    function nJ(JJ) {
      return 0 === JJ || 5 === JJ || 7 === JJ || 11 === JJ
    }

    function WJ(JJ) {
      return 13 === JJ || 17 === JJ || 18 === JJ || 19 === JJ
    }
    cJ.d(ZJ, {
      c: () => WJ,
      g: () => eJ,
      h: () => sJ,
      k: () => nJ
    })
  },
  41802: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(JJ) {
        this._cachedWrapU = JJ
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(JJ) {
        this._cachedWrapV = JJ
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(JJ) {
        this._cachedWrapR = JJ
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(JJ) {
        this._cachedAnisotropicFilteringLevel = JJ
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(JJ) {
        this._comparisonFunction = JJ
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(JJ) {
        this._useMipMaps = JJ
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = JJ, this._cachedWrapV = ZJ, this._cachedWrapR = cJ, this._cachedAnisotropicFilteringLevel = eJ, this.samplingMode = sJ, this._comparisonFunction = nJ, this
      }
      compareSampler(JJ) {
        return this._cachedWrapU === JJ._cachedWrapU && this._cachedWrapV === JJ._cachedWrapV && this._cachedWrapR === JJ._cachedWrapR && this._cachedAnisotropicFilteringLevel === JJ._cachedAnisotropicFilteringLevel && this.samplingMode === JJ.samplingMode && this._comparisonFunction === JJ._comparisonFunction && this._useMipMaps === JJ._useMipMaps
      }
    }
  },
  42069: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      JJ.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  41874: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return void 0 === JJ.getPipelineContext
    }
    cJ.d(ZJ, {
      d: () => eJ
    })
  },
  42286: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ
    });
    var eJ = cJ(41849);
    class sJ {
      static GetEffect(JJ) {
        return void 0 === JJ.getPipelineContext ? JJ.effect : JJ
      }
      constructor(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = JJ.createDrawContext(), ZJ && (this.materialContext = JJ.createMaterialContext())
      }
      setEffect(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        cJ || this.effect === JJ || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = JJ, void 0 !== ZJ && (this.defines = ZJ), cJ && this.drawContext?.reset()
      }
      dispose() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const ZJ = this.effect;
          JJ ? ZJ.dispose() : eJ.c.SetImmediate((() => {
            ZJ.TC().onEndFrameObservable.addOnce((() => {
              ZJ.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  41813: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => hJ,
      g: () => RJ,
      k: () => FJ,
      l: () => iJ
    });
    var eJ = cJ(41819),
      sJ = cJ(41827),
      nJ = cJ(41811),
      WJ = cJ(40256),
      PJ = cJ(41843),
      xJ = cJ(41830);

    function FJ(JJ, ZJ) {
      return (0, sJ.C)(ZJ).cachedPipelines[JJ]
    }

    function iJ(JJ) {
      const ZJ = JJ._name,
        cJ = JJ.context;
      if (ZJ && cJ) {
        const JJ = (0, sJ.C)(cJ),
          eJ = JJ.cachedPipelines[ZJ];
        eJ?.dispose(), delete JJ.cachedPipelines[ZJ]
      }
    }

    function hJ(JJ, ZJ, cJ, sJ, nJ, WJ, xJ) {
      let FJ, iJ;
      const hJ = (0, eJ.m)() ? WJ?.getHostDocument() : null;
      FJ = "string" === typeof ZJ ? ZJ : "string" === typeof ZJ.vertexSource ? "source:" + ZJ.vertexSource : "string" === typeof ZJ.vertexElement ? hJ?.getElementById(ZJ.vertexElement) || ZJ.vertexElement : ZJ.vertex || ZJ, iJ = "string" === typeof ZJ ? ZJ : "string" === typeof ZJ.fragmentSource ? "source:" + ZJ.fragmentSource : "string" === typeof ZJ.fragmentElement ? hJ?.getElementById(ZJ.fragmentElement) || ZJ.fragmentElement : ZJ.fragment || ZJ;
      const RJ = [void 0, void 0],
        CJ = () => {
          if (RJ[0] && RJ[1]) {
            const [eJ, FJ] = RJ;
            (0, PJ.h)(JJ), (0, PJ.n)(eJ, JJ, ((eJ, iJ) => {
              xJ && (xJ._vertexSourceCodeBeforeMigration = iJ), cJ && (eJ = cJ("vertex", eJ)), JJ.isFragment = !0, (0, PJ.n)(FJ, JJ, ((WJ, FJ) => {
                xJ && (xJ._fragmentSourceCodeBeforeMigration = FJ), cJ && (WJ = cJ("fragment", WJ));
                const iJ = (0, PJ.e)(eJ, WJ, JJ);
                JJ = null;
                const hJ = function(JJ, ZJ, cJ, eJ) {
                  if (cJ) {
                    return {
                      vertexSourceCode: (1 === eJ ? "//" : "") + "#define SHADER_NAME vertex:" + (cJ.vertexElement || cJ.vertex || cJ.spectorName || cJ) + "\n" + JJ,
                      fragmentSourceCode: (1 === eJ ? "//" : "") + "#define SHADER_NAME fragment:" + (cJ.fragmentElement || cJ.fragment || cJ.spectorName || cJ) + "\n" + ZJ
                    }
                  }
                  return {
                    vertexSourceCode: JJ,
                    fragmentSourceCode: ZJ
                  }
                }(iJ.vertexCode, iJ.fragmentCode, ZJ, nJ);
                sJ?.(hJ.vertexSourceCode, hJ.fragmentSourceCode)
              }), WJ)
            }), WJ)
          }
        };
      SJ(FJ, "Vertex", "", (JJ => {
        xJ && (xJ._rawVertexSourceCode = JJ), RJ[0] = JJ, CJ()
      }), nJ), SJ(iJ, "Fragment", "Pixel", (JJ => {
        xJ && (xJ._rawFragmentSourceCode = JJ), RJ[1] = JJ, CJ()
      }), nJ)
    }

    function SJ(JJ, ZJ, cJ, sJ, WJ, PJ) {
      if ("undefined" !== typeof HTMLElement && JJ instanceof HTMLElement) {
        return void sJ((0, eJ.c)(JJ))
      }
      if ("source:" === JJ.substring(0, 7)) return void sJ(JJ.substring(7));
      if ("base64:" === JJ.substring(0, 7)) {
        return void sJ(window.atob(JJ.substring(7)))
      }
      const FJ = nJ.c.GetShadersStore(WJ);
      if (FJ[JJ + ZJ + "Shader"]) return void sJ(FJ[JJ + ZJ + "Shader"]);
      if (cJ && FJ[JJ + cJ + "Shader"]) return void sJ(FJ[JJ + cJ + "Shader"]);
      let iJ;
      if (iJ = "." === JJ[0] || "/" === JJ[0] || JJ.indexOf("http") > -1 ? JJ : nJ.c.GetShadersRepository(WJ) + JJ, !(PJ = PJ || xJ.n)) throw new Error("loadFileInjection is not defined");
      PJ(iJ + "." + ZJ.toLowerCase() + ".fx", sJ)
    }
    const RJ = (JJ, ZJ, cJ, eJ) => {
      try {
        const nJ = JJ.context ? (0, sJ.C)(JJ.context) : null;
        nJ && (nJ.disableParallelShaderCompile = JJ.disableParallelCompilation);
        const WJ = JJ.existingPipelineContext || ZJ(JJ.shaderProcessingContext);
        return WJ._name = JJ.name, JJ.name && nJ && (nJ.cachedPipelines[JJ.name] = WJ), cJ(WJ, JJ.vertex, JJ.fragment, !!JJ.createAsRaw, "", "", JJ.rebuildRebind, JJ.defines, JJ.transformFeedbackVaryings, "", (() => {
          eJ(WJ, (() => {
            JJ.onRenderingStateCompiled?.(WJ)
          }))
        })), WJ
      } catch (nJ) {
        throw WJ.b.Error("Error compiling effect"), nJ
      }
    }
  },
  41807: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => xJ
    });
    var eJ = cJ(38612),
      sJ = cJ(40256),
      nJ = cJ(41811),
      WJ = cJ(41813),
      PJ = cJ(41849);
    class xJ {
      static get ShadersRepository() {
        return nJ.c.ShadersRepository
      }
      static set ShadersRepository(JJ) {
        nJ.c.ShadersRepository = JJ
      }
      get uH() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new eJ.e), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(JJ, ZJ, cJ) {
        let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          nJ = arguments.length > 4 ? arguments[4] : void 0,
          PJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          FJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          iJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          hJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          SJ = arguments.length > 9 ? arguments[9] : void 0,
          RJ = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          CJ = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          tJ = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new eJ.e, this.onErrorObservable = new eJ.e, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = JJ, this._key = RJ;
        const gJ = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let pJ;
        if (ZJ.attributes) {
          const JJ = ZJ;
          if (this._engine = cJ, this._attributesNames = JJ.attributes, this._uniformsNames = JJ.uniformsNames.concat(JJ.samplers), this._samplerList = JJ.samplers.slice(), this.defines = JJ.defines, this.onError = JJ.onError, this.onCompiled = JJ.onCompiled, this._fallbacks = JJ.fallbacks, this._indexParameters = JJ.indexParameters, this._transformFeedbackVaryings = JJ.transformFeedbackVaryings || null, this._multiTarget = !!JJ.multiTarget, this._shaderLanguage = JJ.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!JJ.disableParallelShaderCompilation, JJ.uniformBuffersNames) {
            this._uniformBuffersNamesList = JJ.uniformBuffersNames.slice();
            for (let ZJ = 0; ZJ < JJ.uniformBuffersNames.length; ZJ++) this._uniformBuffersNames[JJ.uniformBuffersNames[ZJ]] = ZJ
          }
          this._processFinalCode = JJ.processFinalCode ?? null, this._processCodeAfterIncludes = JJ.processCodeAfterIncludes ?? void 0, tJ = JJ.extraInitializationsAsync, pJ = JJ.existingPipelineContext
        } else this._engine = nJ, this.defines = null == PJ ? "" : PJ, this._uniformsNames = cJ.concat(sJ), this._samplerList = sJ ? sJ.slice() : [], this._attributesNames = ZJ, this._uniformBuffersNamesList = [], this._shaderLanguage = CJ, this.onError = hJ, this.onCompiled = iJ, this._indexParameters = SJ, this._fallbacks = FJ;
        "WEBGL2" === this._engine.shaderPlatformName && (pJ = (0, WJ.k)(gJ, this._engine._gl) ?? pJ), this._attributeLocationByName = {}, this.uniqueId = xJ._UniqueIdSeed++, pJ ? (this._pipelineContext = pJ, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, tJ).catch((JJ => {
          const ZJ = JJ?.message ?? String(JJ),
            cJ = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${ZJ}`);
          JJ && "string" === typeof JJ.stack && (cJ.stack = `${cJ.message}\nCaused by: ${JJ.stack}`), this._processCompilationErrors(cJ)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.uH || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        eJ && await eJ(), this._processingContext = cJ || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const sJ = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: JJ ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: nJ.c.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: nJ.c.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          YeJ: this._engine.YeJ,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, WJ.e)(sJ, this.name, this._processFinalCode, ((JJ, cJ) => {
          this._vertexSourceCode = JJ, this._fragmentSourceCode = cJ, this._prepareEffect(ZJ)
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
        return !!this._engine.uH || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      TC() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(JJ) {
        return this._attributes[JJ]
      }
      getAttributeLocationByName(JJ) {
        return this._attributeLocationByName[JJ]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(JJ) {
        return this._uniformsNames.indexOf(JJ)
      }
      getUniform(JJ) {
        return this._uniforms[JJ]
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
        return await new Promise((JJ => {
          this.executeWhenCompiled(JJ)
        }))
      }
      executeWhenCompiled(JJ) {
        this.isReady() ? JJ(this) : (this.onCompileObservable.add((ZJ => {
          JJ(ZJ)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(JJ) {
        (0, PJ.f)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (ZJ => {
          this._processCompilationErrors(ZJ, JJ)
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
            YeJ: this._engine.YeJ,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(JJ, ZJ, cJ, eJ) {
        this._isReady = !1, this._vertexSourceCodeOverride = JJ, this._fragmentSourceCodeOverride = ZJ, this.onError = (JJ, ZJ) => {
          eJ && eJ(ZJ)
        }, this.onCompiled = () => {
          const JJ = this.TC().scenes;
          if (JJ)
            for (let ZJ = 0; ZJ < JJ.length; ZJ++) JJ[ZJ].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(cJ)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(JJ) {
        if (this._pipelineContext = JJ, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let ZJ = 0; ZJ < this._attributesNames.length; ZJ++) {
            const JJ = this._attributesNames[ZJ];
            this._attributeLocationByName[JJ] = this._attributes[ZJ]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), xJ.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = this._pipelineContext;
        this._isReady = !1;
        try {
          const cJ = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            eJ = cJ ? null : this.defines,
            sJ = cJ ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            nJ = cJ ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            PJ = this._engine;
          this._pipelineContext = (0, WJ.g)({
            existingPipelineContext: JJ ? ZJ : null,
            vertex: sJ,
            fragment: nJ,
            context: "WEBGL2" === PJ.shaderPlatformName || "WEBGL1" === PJ.shaderPlatformName ? PJ._gl : void 0,
            rebuildRebind: (JJ, ZJ, cJ, eJ) => this._rebuildProgram(JJ, ZJ, cJ, eJ),
            defines: eJ,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: cJ,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: cJ => {
              ZJ && !JJ && this._engine._deletePipelineContext(ZJ), cJ && this._onRenderingStateCompiled(cJ)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(ZJ)
        } catch (cJ) {
          this._processCompilationErrors(cJ, ZJ)
        }
      }
      _getShaderCodeAndErrorLine(JJ, ZJ, cJ) {
        const eJ = cJ ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let sJ = null;
        if (ZJ && JJ) {
          const nJ = ZJ.match(eJ);
          if (nJ && 2 === nJ.length) {
            const ZJ = parseInt(nJ[1]),
              eJ = JJ.split("\n", -1);
            eJ.length >= ZJ && (sJ = `Offending line [${ZJ}] in ${cJ?"fragment":"vertex"} code: ${eJ[ZJ-1]}`)
          }
        }
        return [JJ, sJ]
      }
      _processCompilationErrors(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof JJ?.stack ? JJ.stack : JJ?.message ?? String(JJ);
        const cJ = this._attributesNames,
          eJ = this._fallbacks;
        if (sJ.b.Error("Unable to compile effect:"), sJ.b.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), sJ.b.Error(`Attributes: ${cJ.join(" ")}`), sJ.b.Error("Defines:\n" + this.defines), xJ.LogShaderCodeOnCompilationError) {
          let JJ, ZJ = null,
            cJ = null;
          this._pipelineContext?._getVertexShaderCode() && ([JJ, ZJ] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), JJ && (sJ.b.Error("Vertex code:"), sJ.b.Error(JJ))), this._pipelineContext?._getFragmentShaderCode() && ([JJ, cJ] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), JJ && (sJ.b.Error("Fragment code:"), sJ.b.Error(JJ))), ZJ && sJ.b.Error(ZJ), cJ && sJ.b.Error(cJ)
        }
        sJ.b.Error("Error: " + this._compilationError);
        const nJ = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        ZJ && (this._pipelineContext = ZJ, this._isReady = !0, nJ()), eJ ? (this._pipelineContext = null, eJ.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, sJ.b.Error("Trying next fallback."), this.defines = eJ.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, nJ(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, ZJ || nJ())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(JJ, ZJ) {
        this._engine._bindTexture(this._samplers[JJ], ZJ, JJ)
      }
      setTexture(JJ, ZJ) {
        this._engine.setTexture(this._samplers[JJ], this._uniforms[JJ], ZJ, JJ)
      }
      setTextureArray(JJ, ZJ) {
        const cJ = JJ + "Ex";
        if (-1 === this._samplerList.indexOf(cJ + "0")) {
          const eJ = this._samplerList.indexOf(JJ);
          for (let JJ = 1; JJ < ZJ.length; JJ++) {
            const ZJ = cJ + (JJ - 1).toString();
            this._samplerList.splice(eJ + JJ, 0, ZJ)
          }
          let sJ = 0;
          for (const JJ of this._samplerList) this._samplers[JJ] = sJ, sJ += 1
        }
        this._engine.setTextureArray(this._samplers[JJ], this._uniforms[JJ], ZJ, JJ)
      }
      bindUniformBuffer(JJ, ZJ) {
        const cJ = this._uniformBuffersNames[ZJ];
        void 0 === cJ || xJ._BaseCache[cJ] === JJ && this._engine._features.useUBOBindingCache || (xJ._BaseCache[cJ] = JJ, this._engine.bindUniformBufferBase(JJ, cJ, ZJ))
      }
      bindUniformBlock(JJ, ZJ) {
        this._engine.bindUniformBlock(this._pipelineContext, JJ, ZJ)
      }
      setInt(JJ, ZJ) {
        return this._pipelineContext.setInt(JJ, ZJ), this
      }
      setInt2(JJ, ZJ, cJ) {
        return this._pipelineContext.setInt2(JJ, ZJ, cJ), this
      }
      setInt3(JJ, ZJ, cJ, eJ) {
        return this._pipelineContext.setInt3(JJ, ZJ, cJ, eJ), this
      }
      setInt4(JJ, ZJ, cJ, eJ, sJ) {
        return this._pipelineContext.setInt4(JJ, ZJ, cJ, eJ, sJ), this
      }
      setIntArray(JJ, ZJ) {
        return this._pipelineContext.setIntArray(JJ, ZJ), this
      }
      setIntArray2(JJ, ZJ) {
        return this._pipelineContext.setIntArray2(JJ, ZJ), this
      }
      setIntArray3(JJ, ZJ) {
        return this._pipelineContext.setIntArray3(JJ, ZJ), this
      }
      setIntArray4(JJ, ZJ) {
        return this._pipelineContext.setIntArray4(JJ, ZJ), this
      }
      setUInt(JJ, ZJ) {
        return this._pipelineContext.setUInt(JJ, ZJ), this
      }
      setUInt2(JJ, ZJ, cJ) {
        return this._pipelineContext.setUInt2(JJ, ZJ, cJ), this
      }
      setUInt3(JJ, ZJ, cJ, eJ) {
        return this._pipelineContext.setUInt3(JJ, ZJ, cJ, eJ), this
      }
      setUInt4(JJ, ZJ, cJ, eJ, sJ) {
        return this._pipelineContext.setUInt4(JJ, ZJ, cJ, eJ, sJ), this
      }
      setUIntArray(JJ, ZJ) {
        return this._pipelineContext.setUIntArray(JJ, ZJ), this
      }
      setUIntArray2(JJ, ZJ) {
        return this._pipelineContext.setUIntArray2(JJ, ZJ), this
      }
      setUIntArray3(JJ, ZJ) {
        return this._pipelineContext.setUIntArray3(JJ, ZJ), this
      }
      setUIntArray4(JJ, ZJ) {
        return this._pipelineContext.setUIntArray4(JJ, ZJ), this
      }
      setFloatArray(JJ, ZJ) {
        return this._pipelineContext.setArray(JJ, ZJ), this
      }
      setFloatArray2(JJ, ZJ) {
        return this._pipelineContext.setArray2(JJ, ZJ), this
      }
      setFloatArray3(JJ, ZJ) {
        return this._pipelineContext.setArray3(JJ, ZJ), this
      }
      setFloatArray4(JJ, ZJ) {
        return this._pipelineContext.setArray4(JJ, ZJ), this
      }
      setArray(JJ, ZJ) {
        return this._pipelineContext.setArray(JJ, ZJ), this
      }
      setArray2(JJ, ZJ) {
        return this._pipelineContext.setArray2(JJ, ZJ), this
      }
      setArray3(JJ, ZJ) {
        return this._pipelineContext.setArray3(JJ, ZJ), this
      }
      setArray4(JJ, ZJ) {
        return this._pipelineContext.setArray4(JJ, ZJ), this
      }
      setMatrices(JJ, ZJ) {
        return this._pipelineContext.setMatrices(JJ, ZJ), this
      }
      setMatrix(JJ, ZJ) {
        return this._pipelineContext.setMatrix(JJ, ZJ), this
      }
      setMatrix3x3(JJ, ZJ) {
        return this._pipelineContext.setMatrix3x3(JJ, ZJ), this
      }
      setMatrix2x2(JJ, ZJ) {
        return this._pipelineContext.setMatrix2x2(JJ, ZJ), this
      }
      setFloat(JJ, ZJ) {
        return this._pipelineContext.setFloat(JJ, ZJ), this
      }
      setBool(JJ, ZJ) {
        return this._pipelineContext.setInt(JJ, ZJ ? 1 : 0), this
      }
      setVector2(JJ, ZJ) {
        return this._pipelineContext.setVector2(JJ, ZJ), this
      }
      setFloat2(JJ, ZJ, cJ) {
        return this._pipelineContext.setFloat2(JJ, ZJ, cJ), this
      }
      setVector3(JJ, ZJ) {
        return this._pipelineContext.setVector3(JJ, ZJ), this
      }
      setFloat3(JJ, ZJ, cJ, eJ) {
        return this._pipelineContext.setFloat3(JJ, ZJ, cJ, eJ), this
      }
      setVector4(JJ, ZJ) {
        return this._pipelineContext.setVector4(JJ, ZJ), this
      }
      setQuaternion(JJ, ZJ) {
        return this._pipelineContext.setQuaternion(JJ, ZJ), this
      }
      setFloat4(JJ, ZJ, cJ, eJ, sJ) {
        return this._pipelineContext.setFloat4(JJ, ZJ, cJ, eJ, sJ), this
      }
      setColor3(JJ, ZJ) {
        return this._pipelineContext.setColor3(JJ, ZJ), this
      }
      setColor4(JJ, ZJ, cJ) {
        return this._pipelineContext.setColor4(JJ, ZJ, cJ), this
      }
      setDirectColor4(JJ, ZJ) {
        return this._pipelineContext.setDirectColor4(JJ, ZJ), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (xJ.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, WJ.l)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        ZJ && (nJ.c.GetShadersStore(eJ)[`${JJ}PixelShader`] = ZJ), cJ && (nJ.c.GetShadersStore(eJ)[`${JJ}VertexShader`] = cJ)
      }
      static ResetCache() {
        xJ._BaseCache = {}
      }
    }
    xJ.LogShaderCodeOnCompilationError = !0, xJ.PersistentMode = !1, xJ.AutomaticallyClearCodeCache = !1, xJ._UniqueIdSeed = 0, xJ._BaseCache = {}, xJ.ShadersStore = nJ.c.ShadersStore, xJ.IncludesShadersStore = nJ.c.IncludesShadersStore
  },
  42100: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => iJ,
      e: () => AJ,
      h: () => LJ
    });
    var eJ = cJ(41807),
      sJ = cJ(38579),
      nJ = cJ(38618),
      WJ = cJ(42077);
    const PJ = new sJ.e,
      xJ = new sJ.e,
      FJ = new sJ.e,
      iJ = {
        rM: () => {},
        eyeAtCamera: !0
      };

    function hJ(JJ, ZJ, cJ) {
      const eJ = cJ.gsJ(),
        sJ = ZJ.gsJ();
      for (let nJ = 0; nJ < 16; nJ++) eJ[nJ] = sJ[nJ];
      return eJ[12] -= JJ.x, eJ[13] -= JJ.y, eJ[14] -= JJ.z, cJ.markAsUpdated(), cJ
    }

    function SJ(JJ, ZJ, cJ) {
      return (0, nJ.g)(ZJ, xJ), hJ(JJ, xJ, FJ), (0, nJ.g)(FJ, cJ), cJ
    }

    function RJ(JJ, ZJ, cJ) {
      if (!iJ.eyeAtCamera) return SJ(JJ, ZJ, cJ);
      const eJ = cJ.gsJ(),
        sJ = ZJ.gsJ();
      for (let nJ = 0; nJ < 16; nJ++) eJ[nJ] = sJ[nJ];
      return eJ[12] = 0, eJ[13] = 0, eJ[14] = 0, cJ.markAsUpdated(), cJ
    }

    function CJ(JJ, ZJ, cJ, eJ) {
      return (0, nJ.l)(RJ(JJ, ZJ, eJ), cJ, eJ), eJ
    }

    function tJ(JJ, ZJ, cJ, eJ) {
      return (0, nJ.g)(cJ, xJ), (0, nJ.l)(ZJ, xJ, FJ), hJ(JJ, FJ, xJ), RJ(JJ, cJ, FJ), (0, nJ.l)(xJ, FJ, eJ), eJ
    }

    function gJ(JJ, ZJ, cJ, eJ, sJ, WJ) {
      return (0, nJ.g)(cJ, xJ), (0, nJ.l)(ZJ, xJ, FJ), hJ(JJ, FJ, xJ), CJ(JJ, eJ, sJ, FJ), (0, nJ.l)(xJ, FJ, WJ), WJ
    }

    function pJ(JJ, ZJ) {
      const cJ = iJ.rM();
      if (!cJ || PJ === ZJ) return ZJ;
      PJ.updateFlag = ZJ.updateFlag;
      const eJ = cJ.floatingOriginOffset;
      switch (JJ) {
        case "world":
          return hJ(eJ, ZJ, PJ);
        case "view":
          return RJ(eJ, ZJ, PJ);
        case "worldView":
          return tJ(eJ, ZJ, cJ.getViewMatrix(), PJ);
        case "viewProjection":
          return CJ(eJ, cJ.getViewMatrix(), cJ.getProjectionMatrix(), PJ);
        case "worldViewProjection":
          return gJ(eJ, ZJ, cJ.getTransformMatrix(), cJ.getViewMatrix(), cJ.getProjectionMatrix(), PJ);
        default:
          if (JJ.startsWith("u_")) {
            const sJ = JJ.toLowerCase();
            if (sJ.startsWith("u_worldviewprojection")) return gJ(eJ, ZJ, cJ.getTransformMatrix(), cJ.getViewMatrix(), cJ.getProjectionMatrix(), PJ);
            if (sJ.startsWith("u_viewprojection")) return CJ(eJ, cJ.getViewMatrix(), cJ.getProjectionMatrix(), PJ);
            if (sJ.startsWith("u_worldview")) return tJ(eJ, ZJ, cJ.getViewMatrix(), PJ);
            if (sJ.startsWith("u_world")) return hJ(eJ, ZJ, PJ);
            if (sJ.startsWith("u_view")) return RJ(eJ, ZJ, PJ)
          }
          return ZJ
      }
    }
    const qJ = WJ.c,
      jJ = eJ.b,
      IJ = qJ.prototype._updateMatrixForUniform,
      wJ = eJ.b.prototype.setMatrix;

    function LJ() {
      eJ.b.prototype.setMatrix = wJ, jJ._setMatrixOverride = void 0, qJ.prototype._updateMatrixForUniform = IJ, qJ.prototype._updateMatrixForUniformOverride = void 0
    }

    function AJ() {
      jJ.prototype._setMatrixOverride = wJ, jJ.prototype.setMatrix = function(JJ, ZJ) {
        return this._setMatrixOverride(JJ, pJ(JJ, ZJ)), this
      }, qJ.prototype._updateMatrixForUniformOverride = IJ, qJ.prototype._updateMatrixForUniform = function(JJ, ZJ) {
        this._updateMatrixForUniformOverride(JJ, pJ(JJ, ZJ))
      }
    }
  },
  42072: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      e: () => sJ
    });
    var eJ = cJ(42069);

    function sJ(JJ, ZJ) {
      ZJ.WHITEBALANCE && JJ.push("whiteBalanceMatrix"), ZJ.EXPOSURE && JJ.push("exposureLinear"), ZJ.CONTRAST && JJ.push("contrast"), ZJ.COLORGRADING && JJ.push("colorTransformSettings"), (ZJ.VIGNETTE || ZJ.DITHER) && JJ.push("vInverseScreenSize"), ZJ.VIGNETTE && (JJ.push("vignetteSettings1"), JJ.push("vignetteSettings2")), ZJ.COLORCURVES && (0, eJ.c)(JJ), ZJ.DITHER && JJ.push("ditherIntensity")
    }

    function nJ(JJ, ZJ) {
      ZJ.COLORGRADING && JJ.push("txColorTransform")
    }
  },
  42062: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => vJ,
      g: () => VJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(38612),
      WJ = cJ(38702),
      PJ = cJ(38615),
      xJ = cJ(38579);
    const FJ = [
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
      iJ = 1e6 / FJ[FJ.length - 1][0],
      hJ = 150;

    function SJ(JJ, ZJ) {
      const cJ = Number.isNaN(JJ) ? iJ : Math.max(JJ, iJ),
        eJ = (0, PJ.Clamp)(1e6 / cJ, FJ[0][0], FJ[FJ.length - 1][0]);
      let sJ = 0,
        nJ = FJ.length - 1;
      for (; nJ - sJ > 1;) {
        const JJ = sJ + nJ >> 1;
        FJ[JJ][0] <= eJ ? sJ = JJ : nJ = JJ
      }
      const WJ = sJ,
        [SJ, RJ, CJ, tJ] = FJ[WJ],
        [gJ, pJ, qJ, jJ] = FJ[WJ + 1],
        IJ = (eJ - SJ) / (gJ - SJ),
        wJ = xJ.n.Lerp(new xJ.n(RJ, CJ), new xJ.n(pJ, qJ), IJ),
        LJ = xJ.n.Normalize(new xJ.n(1, tJ)),
        AJ = xJ.n.Normalize(new xJ.n(1, jJ)),
        bJ = xJ.n.Normalize(xJ.n.Lerp(LJ, AJ, IJ)),
        EJ = (0, PJ.Clamp)(ZJ, -150, hJ);
      wJ.VsJ(bJ.scale(EJ / 3e3));
      const HJ = 2 * wJ.x - 8 * wJ.y + 4,
        aJ = 3 * wJ.x / HJ,
        vJ = 2 * wJ.y / HJ;
      return new xJ.o(aJ / vJ, 1, (1 - aJ - vJ) / vJ)
    }
    const RJ = xJ.e.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      CJ = xJ.e.Invert(RJ);

    function tJ(JJ, ZJ) {
      const cJ = ZJ > 0 ? JJ / ZJ : 10;
      return (0, PJ.Clamp)(cJ, .1, 10)
    }

    function gJ(JJ, ZJ) {
      const cJ = xJ.o.TransformNormal(JJ, RJ),
        eJ = xJ.o.TransformNormal(ZJ, RJ),
        sJ = xJ.e.FromArray([tJ(eJ.x, cJ.x), 0, 0, 0, 0, tJ(eJ.y, cJ.y), 0, 0, 0, 0, tJ(eJ.z, cJ.z), 0, 0, 0, 0, 1]);
      return RJ.multiply(sJ).multiply(CJ)
    }
    const pJ = new xJ.o(.95047, 1, 1.08883),
      qJ = xJ.e.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(gJ(pJ, SJ(6500, 0))),
      jJ = xJ.e.Invert(qJ),
      IJ = xJ.o.TransformNormal(new xJ.o(1, 1, 1), qJ);
    var wJ = cJ(41968),
      LJ = cJ(42069);
    let AJ = (() => {
      var JJ;
      let ZJ, cJ, nJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ = [],
        pJ = [],
        qJ = [],
        jJ = [],
        IJ = [],
        AJ = [],
        bJ = [],
        EJ = [],
        HJ = [],
        aJ = [],
        vJ = [],
        zJ = [],
        QJ = [],
        VJ = [],
        GJ = [],
        kJ = [],
        dJ = [],
        MJ = [],
        YJ = [],
        uJ = [],
        OJ = [],
        KJ = [],
        lJ = [],
        NJ = [];
      return JJ = class {
        constructor() {
          this._dirty = !0, this._tempColor = new WJ.f(0, 0, 0, 0), this._globalCurve = new WJ.f(0, 0, 0, 0), this._highlightsCurve = new WJ.f(0, 0, 0, 0), this._midtonesCurve = new WJ.f(0, 0, 0, 0), this._shadowsCurve = new WJ.f(0, 0, 0, 0), this._positiveCurve = new WJ.f(0, 0, 0, 0), this._negativeCurve = new WJ.f(0, 0, 0, 0), this._globalHue = (0, eJ.i)(this, gJ, 30), this._globalDensity = ((0, eJ.i)(this, pJ), (0, eJ.i)(this, qJ, 0)), this._globalSaturation = ((0, eJ.i)(this, jJ), (0, eJ.i)(this, IJ, 0)), this._globalExposure = ((0, eJ.i)(this, AJ), (0, eJ.i)(this, bJ, 0)), this._highlightsHue = ((0, eJ.i)(this, EJ), (0, eJ.i)(this, HJ, 30)), this._highlightsDensity = ((0, eJ.i)(this, aJ), (0, eJ.i)(this, vJ, 0)), this._highlightsSaturation = ((0, eJ.i)(this, zJ), (0, eJ.i)(this, QJ, 0)), this._highlightsExposure = ((0, eJ.i)(this, VJ), (0, eJ.i)(this, GJ, 0)), this._midtonesHue = ((0, eJ.i)(this, kJ), (0, eJ.i)(this, dJ, 30)), this._midtonesDensity = ((0, eJ.i)(this, MJ), (0, eJ.i)(this, YJ, 0)), this._midtonesSaturation = ((0, eJ.i)(this, uJ), (0, eJ.i)(this, OJ, 0)), this._midtonesExposure = ((0, eJ.i)(this, KJ), (0, eJ.i)(this, lJ, 0)), this._shadowsHue = ((0, eJ.i)(this, NJ), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(JJ) {
          this._globalHue = JJ, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(JJ) {
          this._globalDensity = JJ, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(JJ) {
          this._globalSaturation = JJ, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(JJ) {
          this._globalExposure = JJ, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(JJ) {
          this._highlightsHue = JJ, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(JJ) {
          this._highlightsDensity = JJ, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(JJ) {
          this._highlightsSaturation = JJ, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(JJ) {
          this._highlightsExposure = JJ, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(JJ) {
          this._midtonesHue = JJ, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(JJ) {
          this._midtonesDensity = JJ, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(JJ) {
          this._midtonesSaturation = JJ, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(JJ) {
          this._midtonesExposure = JJ, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(JJ) {
          this._shadowsHue = JJ, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(JJ) {
          this._shadowsDensity = JJ, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(JJ) {
          this._shadowsSaturation = JJ, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(JJ) {
          this._shadowsExposure = JJ, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(ZJ, cJ, eJ, sJ, nJ) {
          null != ZJ && (ZJ = JJ._Clamp(ZJ, 0, 360), cJ = JJ._Clamp(cJ, -100, 100), eJ = JJ._Clamp(eJ, -100, 100), sJ = JJ._Clamp(sJ, -100, 100), cJ = JJ._ApplyColorGradingSliderNonlinear(cJ), cJ *= .5, sJ = JJ._ApplyColorGradingSliderNonlinear(sJ), cJ < 0 && (cJ *= -1, ZJ = (ZJ + 180) % 360), JJ._FromHSBToRef(ZJ, cJ, 50 + .25 * sJ, nJ), nJ.scaleToRef(2, nJ), nJ.a = 1 + .01 * eJ)
        }
        static _ApplyColorGradingSliderNonlinear(JJ) {
          JJ /= 100;
          let ZJ = Math.abs(JJ);
          return ZJ = Math.pow(ZJ, 2), JJ < 0 && (ZJ *= -1), ZJ *= 100, ZJ
        }
        static _FromHSBToRef(ZJ, cJ, eJ, sJ) {
          let nJ = JJ._Clamp(ZJ, 0, 360);
          const WJ = JJ._Clamp(cJ / 100, 0, 1),
            PJ = JJ._Clamp(eJ / 100, 0, 1);
          if (0 === WJ) sJ.r = PJ, sJ.g = PJ, sJ.b = PJ;
          else {
            nJ /= 60;
            const JJ = Math.floor(nJ),
              ZJ = nJ - JJ,
              cJ = PJ * (1 - WJ),
              eJ = PJ * (1 - WJ * ZJ),
              xJ = PJ * (1 - WJ * (1 - ZJ));
            switch (JJ) {
              case 0:
                sJ.r = PJ, sJ.g = xJ, sJ.b = cJ;
                break;
              case 1:
                sJ.r = eJ, sJ.g = PJ, sJ.b = cJ;
                break;
              case 2:
                sJ.r = cJ, sJ.g = PJ, sJ.b = xJ;
                break;
              case 3:
                sJ.r = cJ, sJ.g = eJ, sJ.b = PJ;
                break;
              case 4:
                sJ.r = xJ, sJ.g = cJ, sJ.b = PJ;
                break;
              default:
                sJ.r = PJ, sJ.g = cJ, sJ.b = eJ
            }
          }
          sJ.a = 1
        }
        static _Clamp(JJ, ZJ, cJ) {
          return Math.min(Math.max(JJ, ZJ), cJ)
        }
        clone() {
          return wJ.e.Clone((() => new JJ), this)
        }
        serialize() {
          return wJ.e.Serialize(this)
        }
        _bind(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), JJ && (JJ.setFloat4(ZJ, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), JJ.setFloat4(cJ, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), JJ.setFloat4(eJ, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const WJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], nJ = [(0, sJ.I)()], PJ = [(0, sJ.I)()], xJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], iJ = [(0, sJ.I)()], hJ = [(0, sJ.I)()], SJ = [(0, sJ.I)()], RJ = [(0, sJ.I)()], CJ = [(0, sJ.I)()], tJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_globalHue" in JJ,
            get: JJ => JJ._globalHue,
            set: (JJ, ZJ) => {
              JJ._globalHue = ZJ
            }
          },
          metadata: WJ
        }, gJ, pJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_globalDensity" in JJ,
            get: JJ => JJ._globalDensity,
            set: (JJ, ZJ) => {
              JJ._globalDensity = ZJ
            }
          },
          metadata: WJ
        }, qJ, jJ), (0, eJ.h)(null, null, nJ, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_globalSaturation" in JJ,
            get: JJ => JJ._globalSaturation,
            set: (JJ, ZJ) => {
              JJ._globalSaturation = ZJ
            }
          },
          metadata: WJ
        }, IJ, AJ), (0, eJ.h)(null, null, PJ, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_globalExposure" in JJ,
            get: JJ => JJ._globalExposure,
            set: (JJ, ZJ) => {
              JJ._globalExposure = ZJ
            }
          },
          metadata: WJ
        }, bJ, EJ), (0, eJ.h)(null, null, xJ, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_highlightsHue" in JJ,
            get: JJ => JJ._highlightsHue,
            set: (JJ, ZJ) => {
              JJ._highlightsHue = ZJ
            }
          },
          metadata: WJ
        }, HJ, aJ), (0, eJ.h)(null, null, FJ, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_highlightsDensity" in JJ,
            get: JJ => JJ._highlightsDensity,
            set: (JJ, ZJ) => {
              JJ._highlightsDensity = ZJ
            }
          },
          metadata: WJ
        }, vJ, zJ), (0, eJ.h)(null, null, iJ, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_highlightsSaturation" in JJ,
            get: JJ => JJ._highlightsSaturation,
            set: (JJ, ZJ) => {
              JJ._highlightsSaturation = ZJ
            }
          },
          metadata: WJ
        }, QJ, VJ), (0, eJ.h)(null, null, hJ, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_highlightsExposure" in JJ,
            get: JJ => JJ._highlightsExposure,
            set: (JJ, ZJ) => {
              JJ._highlightsExposure = ZJ
            }
          },
          metadata: WJ
        }, GJ, kJ), (0, eJ.h)(null, null, SJ, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_midtonesHue" in JJ,
            get: JJ => JJ._midtonesHue,
            set: (JJ, ZJ) => {
              JJ._midtonesHue = ZJ
            }
          },
          metadata: WJ
        }, dJ, MJ), (0, eJ.h)(null, null, RJ, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_midtonesDensity" in JJ,
            get: JJ => JJ._midtonesDensity,
            set: (JJ, ZJ) => {
              JJ._midtonesDensity = ZJ
            }
          },
          metadata: WJ
        }, YJ, uJ), (0, eJ.h)(null, null, CJ, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_midtonesSaturation" in JJ,
            get: JJ => JJ._midtonesSaturation,
            set: (JJ, ZJ) => {
              JJ._midtonesSaturation = ZJ
            }
          },
          metadata: WJ
        }, OJ, KJ), (0, eJ.h)(null, null, tJ, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_midtonesExposure" in JJ,
            get: JJ => JJ._midtonesExposure,
            set: (JJ, ZJ) => {
              JJ._midtonesExposure = ZJ
            }
          },
          metadata: WJ
        }, lJ, NJ), WJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: WJ
        })
      })(), JJ.PrepareUniforms = LJ.c, JJ
    })();

    function bJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      JJ._bind(ZJ, cJ, eJ, sJ)
    }
    var EJ = cJ(41890),
      HJ = cJ(42072),
      aJ = cJ(38627);
    let vJ = (() => {
        var JJ;
        let ZJ, cJ, FJ, RJ, CJ, tJ, pJ, LJ, aJ, vJ, zJ, QJ, VJ, GJ, kJ, dJ, MJ, YJ, uJ, OJ, KJ, lJ, NJ, yJ, DJ, BJ, rJ, mJ, fJ = [],
          XJ = [],
          UJ = [],
          TJ = [],
          oJ = [],
          JZ = [],
          ZZ = [],
          cZ = [],
          eZ = [],
          sZ = [],
          nZ = [],
          WZ = [],
          PZ = [],
          xZ = [],
          FZ = [],
          iZ = [],
          hZ = [],
          SZ = [],
          RZ = [],
          CZ = [],
          tZ = [],
          gZ = [],
          pZ = [],
          qZ = [],
          jZ = [],
          IZ = [],
          wZ = [],
          LZ = [],
          AZ = [],
          bZ = [],
          EZ = [],
          HZ = [],
          aZ = [],
          vZ = [],
          zZ = [],
          QZ = [],
          VZ = [],
          GZ = [],
          kZ = [],
          dZ = [],
          MZ = [],
          YZ = [],
          uZ = [],
          OZ = [],
          KZ = [],
          lZ = [],
          NZ = [],
          yZ = [],
          DZ = [],
          BZ = [],
          rZ = [],
          mZ = [],
          fZ = [],
          XZ = [],
          UZ = [],
          TZ = [];
        return JJ = class {
          constructor() {
            this.colorCurves = (0, eJ.i)(this, fJ, new AJ), this._colorCurvesEnabled = ((0, eJ.i)(this, XJ), (0, eJ.i)(this, UJ, !1)), this._colorGradingTexture = ((0, eJ.i)(this, TJ), (0, eJ.i)(this, oJ, void 0)), this._colorGradingEnabled = ((0, eJ.i)(this, JZ), (0, eJ.i)(this, ZZ, !1)), this._colorGradingWithGreenDepth = ((0, eJ.i)(this, cZ), (0, eJ.i)(this, eZ, !0)), this._colorGradingBGR = ((0, eJ.i)(this, sZ), (0, eJ.i)(this, nZ, !0)), this._exposure = ((0, eJ.i)(this, WZ), (0, eJ.i)(this, PZ, 1)), this._toneMappingEnabled = ((0, eJ.i)(this, xZ), (0, eJ.i)(this, FZ, !1)), this._toneMappingType = ((0, eJ.i)(this, iZ), (0, eJ.i)(this, hZ, JJ.TONEMAPPING_STANDARD)), this._contrast = ((0, eJ.i)(this, SZ), (0, eJ.i)(this, RZ, 1)), this._whiteBalanceEnabled = ((0, eJ.i)(this, CZ), (0, eJ.i)(this, tZ, !1)), this._temperature = ((0, eJ.i)(this, gZ), (0, eJ.i)(this, pZ, 6500)), this._tint = ((0, eJ.i)(this, qZ), (0, eJ.i)(this, jZ, 0)), this._whiteBalanceMatrix = ((0, eJ.i)(this, IZ), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, eJ.i)(this, wZ, 0), this.vignetteCenterX = ((0, eJ.i)(this, LZ), (0, eJ.i)(this, AZ, 0)), this.vignetteCenterY = ((0, eJ.i)(this, bZ), (0, eJ.i)(this, EZ, 0)), this.vignetteWeight = ((0, eJ.i)(this, HZ), (0, eJ.i)(this, aZ, 1.5)), this.vignetteColor = ((0, eJ.i)(this, vZ), (0, eJ.i)(this, zZ, new WJ.f(0, 0, 0, 0))), this.vignetteCameraFov = ((0, eJ.i)(this, QZ), (0, eJ.i)(this, VZ, .5)), this._vignetteBlendMode = ((0, eJ.i)(this, GZ), (0, eJ.i)(this, kZ, JJ.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, eJ.i)(this, dZ), (0, eJ.i)(this, MZ, !1)), this._ditheringEnabled = ((0, eJ.i)(this, YZ), (0, eJ.i)(this, uZ, !1)), this._ditheringIntensity = ((0, eJ.i)(this, OZ), (0, eJ.i)(this, KZ, 1 / 255)), this._skipFinalColorClamp = ((0, eJ.i)(this, lZ), (0, eJ.i)(this, NZ, !1)), this._applyByPostProcess = ((0, eJ.i)(this, yZ), (0, eJ.i)(this, DZ, !1)), this._isEnabled = ((0, eJ.i)(this, BZ), (0, eJ.i)(this, rZ, !0)), this.outputTextureWidth = ((0, eJ.i)(this, mZ), (0, eJ.i)(this, fZ, 0)), this.outputTextureHeight = ((0, eJ.i)(this, XZ), (0, eJ.i)(this, UZ, 0)), this.onUpdateParameters = ((0, eJ.i)(this, TZ), new nJ.e)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(JJ) {
            this._colorCurvesEnabled !== JJ && (this._colorCurvesEnabled = JJ, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(JJ) {
            this._colorGradingTexture !== JJ && (this._colorGradingTexture = JJ, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(JJ) {
            this._colorGradingEnabled !== JJ && (this._colorGradingEnabled = JJ, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(JJ) {
            this._colorGradingWithGreenDepth !== JJ && (this._colorGradingWithGreenDepth = JJ, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(JJ) {
            this._colorGradingBGR !== JJ && (this._colorGradingBGR = JJ, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(JJ) {
            this._exposure !== JJ && (this._exposure = JJ, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(JJ) {
            this._toneMappingEnabled !== JJ && (this._toneMappingEnabled = JJ, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(JJ) {
            this._toneMappingType !== JJ && (this._toneMappingType = JJ, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(JJ) {
            this._contrast !== JJ && (this._contrast = JJ, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(JJ) {
            this._whiteBalanceEnabled !== JJ && (this._whiteBalanceEnabled = JJ, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(JJ) {
            JJ = Number.isNaN(JJ) ? iJ : Math.max(JJ, iJ), this._temperature !== JJ && (this._temperature = JJ, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(JJ) {
            JJ = (0, PJ.Clamp)(JJ, -150, hJ), this._tint !== JJ && (this._tint = JJ, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(JJ, ZJ) {
              const cJ = gJ(SJ(JJ, ZJ), IJ),
                eJ = qJ.multiply(cJ).multiply(jJ);
              return xJ.e.GetAsMatrix3x3(eJ)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(JJ) {
            this.vignetteCenterY = JJ
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(JJ) {
            this.vignetteCenterX = JJ
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(JJ) {
            this._vignetteBlendMode !== JJ && (this._vignetteBlendMode = JJ, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(JJ) {
            this._vignetteEnabled !== JJ && (this._vignetteEnabled = JJ, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(JJ) {
            this._ditheringEnabled !== JJ && (this._ditheringEnabled = JJ, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(JJ) {
            this._ditheringIntensity !== JJ && (this._ditheringIntensity = JJ, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(JJ) {
            this._skipFinalColorClamp !== JJ && (this._skipFinalColorClamp = JJ, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(JJ) {
            this._applyByPostProcess !== JJ && (this._applyByPostProcess = JJ, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(JJ) {
            this._isEnabled !== JJ && (this._isEnabled = JJ, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(ZJ) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return ZJ.WHITEBALANCE = !1, ZJ.VIGNETTE = !1, ZJ.TONEMAPPING = 0, ZJ.CONTRAST = !1, ZJ.EXPOSURE = !1, ZJ.COLORCURVES = !1, ZJ.COLORGRADING = !1, ZJ.COLORGRADING3D = !1, ZJ.DITHER = !1, ZJ.IMAGEPROCESSING = !1, ZJ.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(ZJ.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (ZJ.WHITEBALANCE = this._whiteBalanceEnabled, ZJ.VIGNETTE = this.vignetteEnabled, ZJ.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === JJ._VIGNETTEMODE_MULTIPLY, ZJ.VIGNETTEBLENDMODEOPAQUE = !ZJ.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case JJ.TONEMAPPING_KHR_PBR_NEUTRAL:
                ZJ.TONEMAPPING = 3;
                break;
              case JJ.TONEMAPPING_ACES:
                ZJ.TONEMAPPING = 2;
                break;
              default:
                ZJ.TONEMAPPING = 1
            } else ZJ.TONEMAPPING = 0;
            ZJ.CONTRAST = 1 !== this.contrast, ZJ.EXPOSURE = 1 !== this.exposure, ZJ.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, ZJ.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, ZJ.COLORGRADING ? ZJ.COLORGRADING3D = this.colorGradingTexture.is3D : ZJ.COLORGRADING3D = !1, ZJ.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, ZJ.SAMPLER3DBGRMAP = this.colorGradingBGR, ZJ.DITHER = this._ditheringEnabled, ZJ.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, ZJ.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, ZJ.IMAGEPROCESSING = ZJ.WHITEBALANCE || ZJ.VIGNETTE || !!ZJ.TONEMAPPING || ZJ.CONTRAST || ZJ.EXPOSURE || ZJ.COLORCURVES || ZJ.COLORGRADING || ZJ.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(JJ, ZJ) {
            if (this._whiteBalanceEnabled && JJ.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && bJ(this.colorCurves, JJ), this._vignetteEnabled || this._ditheringEnabled) {
              const cJ = 1 / (this.outputTextureWidth || JJ.TC().getRenderWidth()),
                eJ = 1 / (this.outputTextureHeight || JJ.TC().getRenderHeight());
              if (JJ.setFloat2("vInverseScreenSize", cJ, eJ), this._ditheringEnabled && JJ.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const sJ = null != ZJ ? ZJ : eJ / cJ;
                let nJ = Math.tan(.5 * this.vignetteCameraFov),
                  WJ = nJ * sJ;
                const PJ = Math.sqrt(WJ * nJ);
                WJ = (0, EJ.k)(WJ, PJ, this.vignetteStretch), nJ = (0, EJ.k)(nJ, PJ, this.vignetteStretch), JJ.setFloat4("vignetteSettings1", WJ, nJ, -WJ * this.vignetteCenterX, -nJ * this.vignetteCenterY);
                const xJ = -2 * this.vignetteWeight;
                JJ.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, xJ)
              }
            }
            if (JJ.setFloat("exposureLinear", this.exposure), JJ.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              JJ.setTexture("txColorTransform", this.colorGradingTexture);
              const ZJ = this.colorGradingTexture.getSize().height;
              JJ.setFloat4("colorTransformSettings", (ZJ - 1) / ZJ, .5 / ZJ, ZJ, this.colorGradingTexture.level)
            }
          }
          clone() {
            return wJ.e.Clone((() => new JJ), this)
          }
          serialize() {
            return wJ.e.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ZJ = [(0, sJ.i)()], cJ = [(0, sJ.I)()], FJ = [(0, sJ.A)("colorGradingTexture")], RJ = [(0, sJ.I)()], CJ = [(0, sJ.I)()], tJ = [(0, sJ.I)()], pJ = [(0, sJ.I)()], LJ = [(0, sJ.I)()], aJ = [(0, sJ.I)()], vJ = [(0, sJ.I)()], zJ = [(0, sJ.I)()], QJ = [(0, sJ.I)()], VJ = [(0, sJ.I)()], GJ = [(0, sJ.I)()], kJ = [(0, sJ.I)()], dJ = [(0, sJ.I)()], MJ = [(0, sJ.I)()], YJ = [(0, sJ.n)()], uJ = [(0, sJ.I)()], OJ = [(0, sJ.I)()], KJ = [(0, sJ.I)()], lJ = [(0, sJ.I)()], NJ = [(0, sJ.I)()], yJ = [(0, sJ.I)()], DJ = [(0, sJ.I)()], BJ = [(0, sJ.I)()], rJ = [(0, sJ.I)()], mJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: JJ => "colorCurves" in JJ,
              get: JJ => JJ.colorCurves,
              set: (JJ, ZJ) => {
                JJ.colorCurves = ZJ
              }
            },
            metadata: nJ
          }, fJ, XJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_colorCurvesEnabled" in JJ,
              get: JJ => JJ._colorCurvesEnabled,
              set: (JJ, ZJ) => {
                JJ._colorCurvesEnabled = ZJ
              }
            },
            metadata: nJ
          }, UJ, TJ), (0, eJ.h)(null, null, FJ, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_colorGradingTexture" in JJ,
              get: JJ => JJ._colorGradingTexture,
              set: (JJ, ZJ) => {
                JJ._colorGradingTexture = ZJ
              }
            },
            metadata: nJ
          }, oJ, JZ), (0, eJ.h)(null, null, RJ, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_colorGradingEnabled" in JJ,
              get: JJ => JJ._colorGradingEnabled,
              set: (JJ, ZJ) => {
                JJ._colorGradingEnabled = ZJ
              }
            },
            metadata: nJ
          }, ZZ, cZ), (0, eJ.h)(null, null, CJ, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_colorGradingWithGreenDepth" in JJ,
              get: JJ => JJ._colorGradingWithGreenDepth,
              set: (JJ, ZJ) => {
                JJ._colorGradingWithGreenDepth = ZJ
              }
            },
            metadata: nJ
          }, eZ, sZ), (0, eJ.h)(null, null, tJ, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_colorGradingBGR" in JJ,
              get: JJ => JJ._colorGradingBGR,
              set: (JJ, ZJ) => {
                JJ._colorGradingBGR = ZJ
              }
            },
            metadata: nJ
          }, nZ, WZ), (0, eJ.h)(null, null, pJ, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_exposure" in JJ,
              get: JJ => JJ._exposure,
              set: (JJ, ZJ) => {
                JJ._exposure = ZJ
              }
            },
            metadata: nJ
          }, PZ, xZ), (0, eJ.h)(null, null, LJ, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_toneMappingEnabled" in JJ,
              get: JJ => JJ._toneMappingEnabled,
              set: (JJ, ZJ) => {
                JJ._toneMappingEnabled = ZJ
              }
            },
            metadata: nJ
          }, FZ, iZ), (0, eJ.h)(null, null, aJ, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_toneMappingType" in JJ,
              get: JJ => JJ._toneMappingType,
              set: (JJ, ZJ) => {
                JJ._toneMappingType = ZJ
              }
            },
            metadata: nJ
          }, hZ, SZ), (0, eJ.h)(null, null, vJ, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_contrast" in JJ,
              get: JJ => JJ._contrast,
              set: (JJ, ZJ) => {
                JJ._contrast = ZJ
              }
            },
            metadata: nJ
          }, RZ, CZ), (0, eJ.h)(null, null, zJ, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_whiteBalanceEnabled" in JJ,
              get: JJ => JJ._whiteBalanceEnabled,
              set: (JJ, ZJ) => {
                JJ._whiteBalanceEnabled = ZJ
              }
            },
            metadata: nJ
          }, tZ, gZ), (0, eJ.h)(null, null, QJ, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_temperature" in JJ,
              get: JJ => JJ._temperature,
              set: (JJ, ZJ) => {
                JJ._temperature = ZJ
              }
            },
            metadata: nJ
          }, pZ, qZ), (0, eJ.h)(null, null, VJ, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_tint" in JJ,
              get: JJ => JJ._tint,
              set: (JJ, ZJ) => {
                JJ._tint = ZJ
              }
            },
            metadata: nJ
          }, jZ, IZ), (0, eJ.h)(null, null, GJ, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: JJ => "vignetteStretch" in JJ,
              get: JJ => JJ.vignetteStretch,
              set: (JJ, ZJ) => {
                JJ.vignetteStretch = ZJ
              }
            },
            metadata: nJ
          }, wZ, LZ), (0, eJ.h)(null, null, kJ, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: JJ => "vignetteCenterX" in JJ,
              get: JJ => JJ.vignetteCenterX,
              set: (JJ, ZJ) => {
                JJ.vignetteCenterX = ZJ
              }
            },
            metadata: nJ
          }, AZ, bZ), (0, eJ.h)(null, null, dJ, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: JJ => "vignetteCenterY" in JJ,
              get: JJ => JJ.vignetteCenterY,
              set: (JJ, ZJ) => {
                JJ.vignetteCenterY = ZJ
              }
            },
            metadata: nJ
          }, EZ, HZ), (0, eJ.h)(null, null, MJ, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: JJ => "vignetteWeight" in JJ,
              get: JJ => JJ.vignetteWeight,
              set: (JJ, ZJ) => {
                JJ.vignetteWeight = ZJ
              }
            },
            metadata: nJ
          }, aZ, vZ), (0, eJ.h)(null, null, YJ, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "vignetteColor" in JJ,
              get: JJ => JJ.vignetteColor,
              set: (JJ, ZJ) => {
                JJ.vignetteColor = ZJ
              }
            },
            metadata: nJ
          }, zZ, QZ), (0, eJ.h)(null, null, uJ, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: JJ => "vignetteCameraFov" in JJ,
              get: JJ => JJ.vignetteCameraFov,
              set: (JJ, ZJ) => {
                JJ.vignetteCameraFov = ZJ
              }
            },
            metadata: nJ
          }, VZ, GZ), (0, eJ.h)(null, null, OJ, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_vignetteBlendMode" in JJ,
              get: JJ => JJ._vignetteBlendMode,
              set: (JJ, ZJ) => {
                JJ._vignetteBlendMode = ZJ
              }
            },
            metadata: nJ
          }, kZ, dZ), (0, eJ.h)(null, null, KJ, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_vignetteEnabled" in JJ,
              get: JJ => JJ._vignetteEnabled,
              set: (JJ, ZJ) => {
                JJ._vignetteEnabled = ZJ
              }
            },
            metadata: nJ
          }, MZ, YZ), (0, eJ.h)(null, null, lJ, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_ditheringEnabled" in JJ,
              get: JJ => JJ._ditheringEnabled,
              set: (JJ, ZJ) => {
                JJ._ditheringEnabled = ZJ
              }
            },
            metadata: nJ
          }, uZ, OZ), (0, eJ.h)(null, null, NJ, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_ditheringIntensity" in JJ,
              get: JJ => JJ._ditheringIntensity,
              set: (JJ, ZJ) => {
                JJ._ditheringIntensity = ZJ
              }
            },
            metadata: nJ
          }, KZ, lZ), (0, eJ.h)(null, null, yJ, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_skipFinalColorClamp" in JJ,
              get: JJ => JJ._skipFinalColorClamp,
              set: (JJ, ZJ) => {
                JJ._skipFinalColorClamp = ZJ
              }
            },
            metadata: nJ
          }, NZ, yZ), (0, eJ.h)(null, null, DJ, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_applyByPostProcess" in JJ,
              get: JJ => JJ._applyByPostProcess,
              set: (JJ, ZJ) => {
                JJ._applyByPostProcess = ZJ
              }
            },
            metadata: nJ
          }, DZ, BZ), (0, eJ.h)(null, null, BJ, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_isEnabled" in JJ,
              get: JJ => JJ._isEnabled,
              set: (JJ, ZJ) => {
                JJ._isEnabled = ZJ
              }
            },
            metadata: nJ
          }, rZ, mZ), (0, eJ.h)(null, null, rJ, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: JJ => "outputTextureWidth" in JJ,
              get: JJ => JJ.outputTextureWidth,
              set: (JJ, ZJ) => {
                JJ.outputTextureWidth = ZJ
              }
            },
            metadata: nJ
          }, fZ, XZ), (0, eJ.h)(null, null, mJ, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: JJ => "outputTextureHeight" in JJ,
              get: JJ => JJ.outputTextureHeight,
              set: (JJ, ZJ) => {
                JJ.outputTextureHeight = ZJ
              }
            },
            metadata: nJ
          }, UZ, TZ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nJ
          })
        })(), JJ.TONEMAPPING_STANDARD = 0, JJ.TONEMAPPING_ACES = 1, JJ.TONEMAPPING_KHR_PBR_NEUTRAL = 2, JJ.PrepareUniforms = HJ.e, JJ.PrepareSamplers = HJ.c, JJ._VIGNETTEMODE_MULTIPLY = 0, JJ._VIGNETTEMODE_OPAQUE = 1, JJ
      })(),
      zJ = !1;

    function QJ(JJ) {
      const ZJ = wJ.e.Parse((() => new vJ), JJ, null, null);
      return void 0 !== JJ.vignetteCentreX && (ZJ.vignetteCenterX = JJ.vignetteCentreX), void 0 !== JJ.vignetteCentreY && (ZJ.vignetteCenterY = JJ.vignetteCentreY), ZJ
    }

    function VJ() {
      zJ || (zJ = !0, vJ.Parse = QJ, wJ.e._ImageProcessingConfigurationParser = QJ, (0, aJ.f)("BABYLON.ImageProcessingConfiguration", vJ))
    }
  },
  42077: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(40256),
      sJ = cJ(42042);
    class nJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 ? arguments[3] : void 0,
          sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          nJ = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = JJ, this._noUBO = !JJ.supportsUniformBuffers || sJ, this._dynamic = cJ, this._name = eJ ?? "no-name", this._data = ZJ || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === nJ && this._engine._features.trackUbosInFrame || !0 === nJ) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.pJJ = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.pJJ = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(JJ) {
        let ZJ;
        if (ZJ = JJ <= 2 ? JJ : 4, this._uniformLocationPointer % ZJ !== 0) {
          const JJ = this._uniformLocationPointer;
          this._uniformLocationPointer += ZJ - this._uniformLocationPointer % ZJ;
          const cJ = this._uniformLocationPointer - JJ;
          for (let ZJ = 0; ZJ < cJ; ZJ++) this._data.push(0)
        }
      }
      addUniform(JJ, ZJ) {
        let cJ, eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (eJ > 0 && "number" === typeof ZJ && (this._uniformArraySizes[JJ] = {
            strideSize: ZJ,
            arraySize: eJ
          }), void 0 === this._uniformLocations[JJ] && (this._uniformNames.push(JJ), !this._noUBO)) {
          if (eJ > 0) {
            if (ZJ instanceof Array) throw "addUniform should not be use with Array in UBO: " + JJ;
            if (this._fillAlignment(4), 16 == ZJ) ZJ *= eJ;
            else {
              ZJ = ZJ * eJ + (4 - ZJ) * eJ
            }
            cJ = [];
            for (let JJ = 0; JJ < ZJ; JJ++) cJ.push(0)
          } else {
            if (ZJ instanceof Array) cJ = ZJ, ZJ = cJ.length;
            else {
              cJ = [];
              for (let JJ = 0; JJ < ZJ; JJ++) cJ.push(0)
            }
            this._fillAlignment(ZJ)
          }
          this._uniformSizes[JJ] = ZJ, this._uniformLocations[JJ] = this._uniformLocationPointer, this._uniformLocationPointer += ZJ;
          for (let JJ = 0; JJ < ZJ; JJ++) this._data.push(cJ[JJ]);
          this._needSync = !0
        }
      }
      addMatrix(JJ, ZJ) {
        this.addUniform(JJ, Array.prototype.slice.call(ZJ.gsJ()))
      }
      addFloat2(JJ, ZJ, cJ) {
        const eJ = [ZJ, cJ];
        this.addUniform(JJ, eJ)
      }
      addFloat3(JJ, ZJ, cJ, eJ) {
        const sJ = [ZJ, cJ, eJ];
        this.addUniform(JJ, sJ)
      }
      addColor3(JJ, ZJ) {
        const cJ = [ZJ.r, ZJ.g, ZJ.b];
        this.addUniform(JJ, cJ)
      }
      addColor4(JJ, ZJ, cJ) {
        const eJ = [ZJ.r, ZJ.g, ZJ.b, cJ];
        this.addUniform(JJ, eJ)
      }
      addVector3(JJ, ZJ) {
        const cJ = [ZJ.x, ZJ.y, ZJ.z];
        this.addUniform(JJ, cJ)
      }
      addMatrix3x3(JJ) {
        this.addUniform(JJ, 12)
      }
      addMatrix2x2(JJ) {
        this.addUniform(JJ, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const JJ = [];
        let ZJ = 0;
        for (const cJ in this._uniformLocations)
          if (JJ.push(cJ), 10 === ++ZJ) break;
        return JJ.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const JJ of this._ownerListsBySlot.values()) this._removeOwnerBacklink(JJ);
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
      set name(JJ) {
        this._name = JJ
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(JJ, ZJ) {
        for (let cJ = 0; cJ < JJ.length; ++cJ)
          if (JJ[cJ] !== ZJ[cJ]) return !1;
        return !0
      }
      _copyBuffer(JJ, ZJ) {
        for (let cJ = 0; cJ < JJ.length; ++cJ) ZJ[cJ] = JJ[cJ]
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
      _updateOwnerKeyed(JJ) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let ZJ = this._slotByOwner.get(JJ);
        if (void 0 === ZJ && (ZJ = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(JJ, ZJ), this._ownerCount++, JJ._uniformBuffersWithOwnedSlot || (JJ._uniformBuffersWithOwnedSlot = []), JJ._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(ZJ, JJ._uniformBuffersWithOwnedSlot)), this._slotGeneration[ZJ] === this._dataGeneration) return this._bufferIndex = ZJ, this._buffer = this._buffers[ZJ][0], this.bindUniformBuffer(), this._slotFrameId[ZJ] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const cJ = this._buffers[ZJ][1];
        this._slotFrameId[ZJ] === this._currentFrameId && cJ && !this._buffersEqual(this._bufferData, cJ) && (ZJ = this._takeFreeSlot(!1)), this._bufferIndex = ZJ, this._buffer = this._buffers[ZJ][0], this.bindUniformBuffer();
        const eJ = this._buffers[ZJ][1];
        eJ && this._buffersEqual(this._bufferData, eJ) || (eJ && this._copyBuffer(this._bufferData, eJ), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[ZJ] = this._currentFrameId, this._slotGeneration[ZJ] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(JJ) {
        for (let cJ = 0; cJ < this._freeSlots.length; ++cJ) {
          const ZJ = this._freeSlots[cJ];
          if (this._slotFrameId[ZJ] !== this._currentFrameId) return JJ && (this._freeSlots[cJ] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), ZJ
        }
        this._rebuild();
        const ZJ = this._buffers.length - 1;
        return JJ || this._freeSlots.push(ZJ), ZJ
      }
      _releaseOwnerSlot(JJ) {
        const ZJ = this._slotByOwner?.get(JJ);
        if (void 0 === ZJ) return;
        this._slotByOwner.delete(JJ);
        const cJ = this._ownerListsBySlot.get(ZJ);
        cJ && (this._removeOwnerBacklink(cJ), this._ownerListsBySlot.delete(ZJ)), this._ownerCount--, this._freeSlots.push(ZJ)
      }
      _removeOwnerBacklink(JJ) {
        const ZJ = JJ.indexOf(this); - 1 !== ZJ && (JJ[ZJ] = JJ[JJ.length - 1], JJ.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(JJ, ZJ, cJ) {
        this._checkNewFrame();
        let sJ = this._uniformLocations[JJ];
        if (void 0 === sJ) {
          if (this._buffer) return void eJ.b.Error("Cannot add an uniform after UBO has been created. uniformName=" + JJ);
          this.addUniform(JJ, cJ), sJ = this._uniformLocations[JJ]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let JJ = 0; JJ < cJ; JJ++) this._bufferData[sJ + JJ] = ZJ[JJ];
          this._dataGeneration++
        } else {
          let JJ = !1;
          for (let eJ = 0; eJ < cJ; eJ++)(16 === cJ && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[sJ + eJ] !== Math.fround(ZJ[eJ])) && (JJ = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[sJ + eJ] = ZJ[eJ]);
          this._needSync = this._needSync || JJ, JJ && this._dataGeneration++
        }
      }
      updateUniformArray(JJ, ZJ, cJ) {
        this._checkNewFrame();
        const nJ = this._uniformLocations[JJ];
        if (void 0 === nJ) return void eJ.b.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const WJ = this._uniformArraySizes[JJ];
        if (this._dynamic) {
          for (let JJ = 0; JJ < cJ; JJ++) this._bufferData[nJ + JJ] = ZJ[JJ];
          this._dataGeneration++
        } else {
          let JJ = !1,
            eJ = 0,
            PJ = 0;
          for (let xJ = 0; xJ < cJ; xJ++)
            if (this._bufferData[nJ + 4 * PJ + eJ] !== sJ.h.FloatRound(ZJ[xJ]) && (JJ = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[nJ + 4 * PJ + eJ] = ZJ[xJ]), eJ++, eJ === WJ.strideSize) {
              for (; eJ < 4; eJ++) this._bufferData[nJ + 4 * PJ + eJ] = 0;
              eJ = 0, PJ++
            } this._needSync = this._needSync || JJ, JJ && this._dataGeneration++
        }
      }
      _cacheMatrix(JJ, ZJ) {
        this._checkNewFrame();
        const cJ = this._valueCache[JJ],
          eJ = ZJ.updateFlag;
        return (void 0 === cJ || cJ !== eJ) && (this._valueCache[JJ] = eJ, !0)
      }
      _updateMatrix3x3ForUniform(JJ, ZJ) {
        for (let cJ = 0; cJ < 3; cJ++) nJ._TempBuffer[4 * cJ] = ZJ[3 * cJ], nJ._TempBuffer[4 * cJ + 1] = ZJ[3 * cJ + 1], nJ._TempBuffer[4 * cJ + 2] = ZJ[3 * cJ + 2], nJ._TempBuffer[4 * cJ + 3] = 0;
        this.updateUniform(JJ, nJ._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(JJ, ZJ) {
        this._currentEffect.setMatrix3x3(JJ, ZJ)
      }
      _updateMatrix2x2ForEffect(JJ, ZJ) {
        this._currentEffect.setMatrix2x2(JJ, ZJ)
      }
      _updateMatrix2x2ForUniform(JJ, ZJ) {
        for (let cJ = 0; cJ < 2; cJ++) nJ._TempBuffer[4 * cJ] = ZJ[2 * cJ], nJ._TempBuffer[4 * cJ + 1] = ZJ[2 * cJ + 1], nJ._TempBuffer[4 * cJ + 2] = 0, nJ._TempBuffer[4 * cJ + 3] = 0;
        this.updateUniform(JJ, nJ._TempBuffer, 8)
      }
      _updateFloatForEffect(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(JJ + cJ, ZJ)
      }
      _updateFloatForUniform(JJ, ZJ) {
        nJ._TempBuffer[0] = ZJ, this.updateUniform(JJ, nJ._TempBuffer, 1)
      }
      _updateFloat2ForEffect(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(JJ + eJ, ZJ, cJ)
      }
      _updateFloat2ForUniform(JJ, ZJ, cJ) {
        nJ._TempBuffer[0] = ZJ, nJ._TempBuffer[1] = cJ, this.updateUniform(JJ, nJ._TempBuffer, 2)
      }
      _updateFloat3ForEffect(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(JJ + sJ, ZJ, cJ, eJ)
      }
      _updateFloat3ForUniform(JJ, ZJ, cJ, eJ) {
        nJ._TempBuffer[0] = ZJ, nJ._TempBuffer[1] = cJ, nJ._TempBuffer[2] = eJ, this.updateUniform(JJ, nJ._TempBuffer, 3)
      }
      _updateFloat4ForEffect(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(JJ + nJ, ZJ, cJ, eJ, sJ)
      }
      _updateFloat4ForUniform(JJ, ZJ, cJ, eJ, sJ) {
        nJ._TempBuffer[0] = ZJ, nJ._TempBuffer[1] = cJ, nJ._TempBuffer[2] = eJ, nJ._TempBuffer[3] = sJ, this.updateUniform(JJ, nJ._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[JJ]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(JJ + cJ, ZJ);
            break;
          case 3:
            this._currentEffect.setFloatArray3(JJ + cJ, ZJ);
            break;
          case 4:
            this._currentEffect.setFloatArray4(JJ + cJ, ZJ);
            break;
          default:
            this._currentEffect.setFloatArray(JJ + cJ, ZJ)
        }
      }
      _updateFloatArrayForUniform(JJ, ZJ) {
        this.updateUniformArray(JJ, ZJ, ZJ.length)
      }
      _updateArrayForEffect(JJ, ZJ) {
        this._currentEffect.setArray(JJ, ZJ)
      }
      _updateArrayForUniform(JJ, ZJ) {
        this.updateUniformArray(JJ, ZJ, ZJ.length)
      }
      _updateIntArrayForEffect(JJ, ZJ) {
        this._currentEffect.setIntArray(JJ, ZJ)
      }
      _updateIntArrayForUniform(JJ, ZJ) {
        nJ._TempBufferInt32View.set(ZJ), this.updateUniformArray(JJ, nJ._TempBuffer, ZJ.length)
      }
      _updateUIntArrayForEffect(JJ, ZJ) {
        this._currentEffect.setUIntArray(JJ, ZJ)
      }
      _updateUIntArrayForUniform(JJ, ZJ) {
        nJ._TempBufferUInt32View.set(ZJ), this.updateUniformArray(JJ, nJ._TempBuffer, ZJ.length)
      }
      _updateMatrixForEffect(JJ, ZJ) {
        this._currentEffect.setMatrix(JJ, ZJ)
      }
      _updateMatrixForUniform(JJ, ZJ) {
        this._cacheMatrix(JJ, ZJ) && this.updateUniform(JJ, ZJ.gsJ(), 16)
      }
      _updateMatricesForEffect(JJ, ZJ) {
        this._currentEffect.setMatrices(JJ, ZJ)
      }
      _updateMatricesForUniform(JJ, ZJ) {
        this.updateUniform(JJ, ZJ, ZJ.length)
      }
      _updateVector3ForEffect(JJ, ZJ) {
        this._currentEffect.setVector3(JJ, ZJ)
      }
      _updateVector3ForUniform(JJ, ZJ) {
        nJ._TempBuffer[0] = ZJ.x, nJ._TempBuffer[1] = ZJ.y, nJ._TempBuffer[2] = ZJ.z, this.updateUniform(JJ, nJ._TempBuffer, 3)
      }
      _updateVector4ForEffect(JJ, ZJ) {
        this._currentEffect.setVector4(JJ, ZJ)
      }
      _updateVector4ForUniform(JJ, ZJ) {
        nJ._TempBuffer[0] = ZJ.x, nJ._TempBuffer[1] = ZJ.y, nJ._TempBuffer[2] = ZJ.z, nJ._TempBuffer[3] = ZJ.w, this.updateUniform(JJ, nJ._TempBuffer, 4)
      }
      _updateColor3ForEffect(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(JJ + cJ, ZJ)
      }
      _updateColor3ForUniform(JJ, ZJ) {
        nJ._TempBuffer[0] = ZJ.r, nJ._TempBuffer[1] = ZJ.g, nJ._TempBuffer[2] = ZJ.b, this.updateUniform(JJ, nJ._TempBuffer, 3)
      }
      _updateColor4ForEffect(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(JJ + eJ, ZJ, cJ)
      }
      _updateDirectColor4ForEffect(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(JJ + cJ, ZJ)
      }
      _updateColor4ForUniform(JJ, ZJ, cJ) {
        nJ._TempBuffer[0] = ZJ.r, nJ._TempBuffer[1] = ZJ.g, nJ._TempBuffer[2] = ZJ.b, nJ._TempBuffer[3] = cJ, this.updateUniform(JJ, nJ._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(JJ, ZJ) {
        nJ._TempBuffer[0] = ZJ.r, nJ._TempBuffer[1] = ZJ.g, nJ._TempBuffer[2] = ZJ.b, nJ._TempBuffer[3] = ZJ.a, this.updateUniform(JJ, nJ._TempBuffer, 4)
      }
      _updateIntForEffect(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(JJ + cJ, ZJ)
      }
      _updateIntForUniform(JJ, ZJ) {
        nJ._TempBufferInt32View[0] = ZJ, this.updateUniform(JJ, nJ._TempBuffer, 1)
      }
      _updateInt2ForEffect(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(JJ + eJ, ZJ, cJ)
      }
      _updateInt2ForUniform(JJ, ZJ, cJ) {
        nJ._TempBufferInt32View[0] = ZJ, nJ._TempBufferInt32View[1] = cJ, this.updateUniform(JJ, nJ._TempBuffer, 2)
      }
      _updateInt3ForEffect(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(JJ + sJ, ZJ, cJ, eJ)
      }
      _updateInt3ForUniform(JJ, ZJ, cJ, eJ) {
        nJ._TempBufferInt32View[0] = ZJ, nJ._TempBufferInt32View[1] = cJ, nJ._TempBufferInt32View[2] = eJ, this.updateUniform(JJ, nJ._TempBuffer, 3)
      }
      _updateInt4ForEffect(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(JJ + nJ, ZJ, cJ, eJ, sJ)
      }
      _updateInt4ForUniform(JJ, ZJ, cJ, eJ, sJ) {
        nJ._TempBufferInt32View[0] = ZJ, nJ._TempBufferInt32View[1] = cJ, nJ._TempBufferInt32View[2] = eJ, nJ._TempBufferInt32View[3] = sJ, this.updateUniform(JJ, nJ._TempBuffer, 4)
      }
      _updateUIntForEffect(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(JJ + cJ, ZJ)
      }
      _updateUIntForUniform(JJ, ZJ) {
        nJ._TempBufferUInt32View[0] = ZJ, this.updateUniform(JJ, nJ._TempBuffer, 1)
      }
      _updateUInt2ForEffect(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(JJ + eJ, ZJ, cJ)
      }
      _updateUInt2ForUniform(JJ, ZJ, cJ) {
        nJ._TempBufferUInt32View[0] = ZJ, nJ._TempBufferUInt32View[1] = cJ, this.updateUniform(JJ, nJ._TempBuffer, 2)
      }
      _updateUInt3ForEffect(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(JJ + sJ, ZJ, cJ, eJ)
      }
      _updateUInt3ForUniform(JJ, ZJ, cJ, eJ) {
        nJ._TempBufferUInt32View[0] = ZJ, nJ._TempBufferUInt32View[1] = cJ, nJ._TempBufferUInt32View[2] = eJ, this.updateUniform(JJ, nJ._TempBuffer, 3)
      }
      _updateUInt4ForEffect(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(JJ + nJ, ZJ, cJ, eJ, sJ)
      }
      _updateUInt4ForUniform(JJ, ZJ, cJ, eJ, sJ) {
        nJ._TempBufferUInt32View[0] = ZJ, nJ._TempBufferUInt32View[1] = cJ, nJ._TempBufferUInt32View[2] = eJ, nJ._TempBufferUInt32View[3] = sJ, this.updateUniform(JJ, nJ._TempBuffer, 4)
      }
      setTexture(JJ, ZJ) {
        this._currentEffect.setTexture(JJ, ZJ)
      }
      setTextureArray(JJ, ZJ) {
        this._currentEffect.setTextureArray(JJ, ZJ)
      }
      bindTexture(JJ, ZJ) {
        this._currentEffect._bindTexture(JJ, ZJ)
      }
      updateUniformDirectly(JJ, ZJ) {
        this.updateUniform(JJ, ZJ, ZJ.length), this.update()
      }
      bindToEffect(JJ, ZJ) {
        this._currentEffect = JJ, this._currentEffectName = ZJ
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(JJ) {
        if (!this._buffers) return this._buffer === JJ;
        for (let ZJ = 0; ZJ < this._buffers.length; ++ZJ) {
          if (this._buffers[ZJ][0] === JJ) return this._bufferIndex = ZJ, this._buffer = JJ, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[ZJ][1] && (this._bufferData.set(this._buffers[ZJ][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(JJ) {
        return void 0 !== this._uniformLocations[JJ]
      }
      dispose() {
        if (this._noUBO) return;
        const JJ = this._engine._uniformBuffers,
          ZJ = JJ.indexOf(this);
        if (-1 !== ZJ && (JJ[ZJ] = JJ[JJ.length - 1], JJ.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let JJ = 0; JJ < this._buffers.length; ++JJ) {
            const ZJ = this._buffers[JJ][0];
            this._engine._releaseBuffer(ZJ)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    nJ._MAX_UNIFORM_SIZE = 256, nJ._TempBuffer = new Float32Array(nJ._MAX_UNIFORM_SIZE), nJ._TempBufferInt32View = new Int32Array(nJ._TempBuffer.buffer), nJ._TempBufferUInt32View = new Uint32Array(nJ._TempBuffer.buffer)
  },
  41877: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    var eJ = cJ(41886);
    class sJ extends eJ.c {
      constructor(JJ) {
        super(), this._buffer = JJ
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  41955: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => xJ,
      d: () => FJ
    });
    const eJ = "__bjs_serializable__",
      sJ = new WeakMap;

    function nJ(JJ, ZJ) {
      return Object.prototype.hasOwnProperty.call(JJ, ZJ)
    }
    const WJ = function() {
      let JJ = Symbol.metadata;
      return JJ || (JJ = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: JJ
      })), JJ
    }();

    function PJ(JJ) {
      return "function" === typeof JJ ? JJ : JJ?.constructor
    }

    function xJ(JJ) {
      if (!JJ) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(WJ)}) polyfill must run before decorated classes are evaluated.`);
      return nJ(JJ, eJ) || (JJ[eJ] = {}), JJ[eJ]
    }

    function FJ(JJ) {
      const ZJ = PJ(JJ),
        cJ = ZJ ? ZJ[WJ] : void 0;
      if (!cJ) return {};
      const xJ = sJ.get(cJ);
      if (xJ) return xJ;
      const FJ = {},
        iJ = [];
      let hJ = cJ;
      for (; hJ;) iJ.push(hJ), hJ = Object.getPrototypeOf(hJ);
      for (const sJ of iJ)
        if (nJ(sJ, eJ)) {
          const JJ = sJ[eJ];
          for (const ZJ in JJ) FJ[ZJ] = JJ[ZJ]
        } return sJ.set(cJ, FJ), FJ
    }
  },
  41952: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      A: () => PJ,
      D: () => iJ,
      F: () => hJ,
      I: () => WJ,
      b: () => jJ,
      f: () => nJ,
      g: () => qJ,
      i: () => RJ,
      l: () => xJ,
      n: () => CJ,
      p: () => FJ,
      q: () => gJ,
      u: () => SJ,
      x: () => tJ
    });
    var eJ = cJ(41955);

    function sJ(JJ, ZJ) {
      return (cJ, sJ) => {
        if (!sJ.metadata) return;
        const nJ = String(sJ.name),
          WJ = (0, eJ.b)(sJ.metadata);
        WJ[nJ] || (WJ[nJ] = {
          type: JJ,
          sourceName: ZJ
        })
      }
    }

    function nJ(JJ) {
      return function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (cJ, eJ) => {
          const sJ = ZJ || "_" + String(eJ.name);
          return {
            init(JJ) {
              return void 0 === JJ && sJ in this || (this[sJ] = JJ), JJ
            },
            get() {
              return this[sJ]
            },
            set(ZJ) {
              "function" === typeof this[sJ]?.equals && this[sJ].equals(ZJ) || this[sJ] !== ZJ && (this[sJ] = ZJ, this[JJ]())
            }
          }
        }
      }(JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function WJ(JJ) {
      return sJ(0, JJ)
    }

    function PJ(JJ) {
      return sJ(1, JJ)
    }

    function xJ(JJ) {
      return sJ(2, JJ)
    }

    function FJ(JJ) {
      return sJ(3, JJ)
    }

    function iJ(JJ) {
      return sJ(4, JJ)
    }

    function hJ(JJ) {
      return sJ(5, JJ)
    }

    function SJ(JJ) {
      return sJ(6, JJ)
    }

    function RJ(JJ) {
      return sJ(7, JJ)
    }

    function CJ(JJ) {
      return sJ(8, JJ)
    }

    function tJ(JJ) {
      return sJ(10, JJ)
    }

    function gJ(JJ) {
      return sJ(12, JJ)
    }

    function pJ(JJ, ZJ, cJ) {
      const eJ = String(ZJ.name);
      let sJ = null;
      const nJ = function() {
        if (null === sJ) {
          sJ = JJ, "undefined" !== typeof _native && _native[eJ] && (sJ = cJ(_native[eJ], JJ));
          const WJ = this && (ZJ.static ? this : Object.getPrototypeOf(this));
          WJ?.[eJ] === nJ && (WJ[eJ] = sJ)
        }
        for (var WJ = arguments.length, PJ = new Array(WJ), xJ = 0; xJ < WJ; xJ++) PJ[xJ] = arguments[xJ];
        return sJ.apply(this, PJ)
      };
      return nJ
    }

    function qJ(JJ, ZJ) {
      return pJ(JJ, ZJ, (JJ => JJ))
    }

    function jJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (cJ, eJ) => {
        const sJ = ZJ || "_" + String(eJ.name);
        return {
          get() {
            return this[sJ]?.value
          },
          set(ZJ) {
            "function" === typeof this[sJ]?.value?.equals && this[sJ].value.equals(ZJ) || this[sJ].value !== ZJ && (this[sJ].value = ZJ, this[JJ]())
          }
        }
      }
    }
    qJ.filter = function(JJ) {
      return (ZJ, cJ) => pJ(ZJ, cJ, ((ZJ, cJ) => function() {
        for (var eJ = arguments.length, sJ = new Array(eJ), nJ = 0; nJ < eJ; nJ++) sJ[nJ] = arguments[nJ];
        return JJ(...sJ) ? ZJ(...sJ) : cJ.apply(this, sJ)
      }))
    }
  },
  41968: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ
    });
    var eJ = cJ(41835),
      sJ = cJ(41976),
      nJ = cJ(38702),
      WJ = cJ(38579),
      PJ = cJ(41955);
    const xJ = function(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const nJ = JJ();
      sJ.e && sJ.e.HasTags(ZJ) && sJ.e.AddTagsTo(nJ, sJ.e.GetTags(ZJ, !0));
      const WJ = (0, PJ.d)(nJ),
        xJ = {};
      for (const sJ in WJ) {
        const JJ = WJ[sJ],
          PJ = ZJ[sJ],
          iJ = JJ.type;
        if (void 0 !== PJ && null !== PJ && ("uniqueId" !== sJ || FJ.AllowLoadingUniqueId)) switch (iJ) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof PJ.slice ? nJ[sJ] = PJ.slice() : nJ[sJ] = PJ;
            break;
          case 1:
            eJ.cloneTexturesOnlyOnce && xJ[PJ.uniqueId] ? nJ[sJ] = xJ[PJ.uniqueId] : (nJ[sJ] = cJ || PJ.isRenderTarget ? PJ : PJ.clone(), xJ[PJ.uniqueId] = nJ[sJ]);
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
            nJ[sJ] = cJ ? PJ : PJ.clone()
        }
      }
      return nJ
    };
    class FJ {
      static AppendSerializedAnimations(JJ, ZJ) {
        if (JJ.animations) {
          ZJ.animations = [];
          for (let cJ = 0; cJ < JJ.animations.length; cJ++) {
            const eJ = JJ.animations[cJ];
            ZJ.animations.push(eJ.serialize())
          }
        }
      }
      static Serialize(JJ, ZJ) {
        ZJ || (ZJ = {}), sJ.e && (ZJ.tags = sJ.e.GetTags(JJ));
        const cJ = (0, PJ.d)(JJ);
        for (const eJ in cJ) {
          const sJ = cJ[eJ],
            nJ = sJ.sourceName || eJ,
            WJ = sJ.type,
            PJ = JJ[eJ];
          if (void 0 !== PJ && null !== PJ && ("uniqueId" !== eJ || FJ.AllowLoadingUniqueId)) switch (WJ) {
            case 0:
              Array.isArray(PJ) ? ZJ[nJ] = PJ.slice() : ZJ[nJ] = PJ;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              ZJ[nJ] = PJ.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              ZJ[nJ] = PJ.gsJ();
              break;
            case 6:
            case 11:
              ZJ[nJ] = PJ.id
          }
        }
        return ZJ
      }
      static ParseProperties(JJ, ZJ, cJ, eJ) {
        eJ || (eJ = "");
        const sJ = (0, PJ.d)(ZJ);
        for (const PJ in sJ) {
          const xJ = sJ[PJ],
            iJ = JJ[xJ.sourceName || PJ],
            hJ = xJ.type;
          if (void 0 !== iJ && null !== iJ && ("uniqueId" !== PJ || FJ.AllowLoadingUniqueId)) {
            const JJ = ZJ;
            switch (hJ) {
              case 0:
                JJ[PJ] = iJ;
                break;
              case 1:
                cJ && (JJ[PJ] = FJ._TextureParser(iJ, cJ, eJ));
                break;
              case 2:
                JJ[PJ] = nJ.b.FromArray(iJ);
                break;
              case 3:
                JJ[PJ] = FJ._FresnelParametersParser(iJ);
                break;
              case 4:
                JJ[PJ] = WJ.n.FromArray(iJ);
                break;
              case 5:
                JJ[PJ] = WJ.o.FromArray(iJ);
                break;
              case 6:
                cJ && (JJ[PJ] = cJ.getLastMeshById(iJ));
                break;
              case 7:
                JJ[PJ] = FJ._ColorCurvesParser(iJ);
                break;
              case 8:
                JJ[PJ] = nJ.f.FromArray(iJ);
                break;
              case 9:
                JJ[PJ] = FJ._ImageProcessingConfigurationParser(iJ);
                break;
              case 10:
                JJ[PJ] = WJ.f.FromArray(iJ);
                break;
              case 11:
                cJ && (JJ[PJ] = cJ.getCameraById(iJ));
                break;
              case 12:
                JJ[PJ] = WJ.e.FromArray(iJ);
                break;
              case 13:
                JJ[PJ] = WJ.r.FromArray(iJ)
            }
          }
        }
      }
      static Parse(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const nJ = JJ();
        return sJ.e && sJ.e.AddTagsTo(nJ, ZJ.tags), FJ.ParseProperties(ZJ, nJ, cJ, eJ), nJ
      }
      static Clone(JJ, ZJ) {
        return xJ(JJ, ZJ, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(JJ, ZJ) {
        return xJ(JJ, ZJ, !0)
      }
    }
    FJ.AllowLoadingUniqueId = !1, FJ._ImageProcessingConfigurationParser = JJ => {
      throw (0, eJ.h)("ImageProcessingConfiguration")
    }, FJ._FresnelParametersParser = JJ => {
      throw (0, eJ.h)("FresnelParameters")
    }, FJ._ColorCurvesParser = JJ => {
      throw (0, eJ.h)("ColorCurves")
    }, FJ._TextureParser = (JJ, ZJ, cJ) => {
      throw (0, eJ.h)("Texture")
    }
  },
  41908: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    var eJ = cJ(41866);
    class sJ {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = sJ.Enabled, this._lastSecValueCount++
      }
      addCount(JJ, ZJ) {
        sJ.Enabled && (this._current += JJ, this._hasCurrentValue = !0, ZJ && this._fetchResult())
      }
      beginMonitoring() {
        sJ.Enabled && (this._startMonitoringTime = eJ.b.Now)
      }
      endMonitoring() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!sJ.Enabled) return;
        JJ && this.fetchNewFrame();
        const ZJ = eJ.b.Now;
        this._current = ZJ - this._startMonitoringTime, this._hasCurrentValue = !0, JJ && this._fetchResult()
      }
      Kh() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const JJ = eJ.b.Now;
        JJ - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = JJ, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    sJ.Enabled = !0
  },
  42058: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ,
      e: () => eJ
    });
    class eJ {
      constructor(JJ) {
        this.length = 0, this.data = new Array(JJ), this._id = eJ._GlobalId++
      }
      push(JJ) {
        this.data[this.length++] = JJ, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(JJ) {
        for (let ZJ = 0; ZJ < this.length; ZJ++) JJ(this.data[ZJ])
      }
      sort(JJ) {
        this.data.sort(JJ)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(JJ) {
        if (0 !== JJ.length) {
          this.length + JJ.length > this.data.length && (this.data.length = 2 * (this.length + JJ.length));
          for (let ZJ = 0; ZJ < JJ.length; ZJ++) this.data[this.length++] = (JJ.data || JJ)[ZJ]
        }
      }
      indexOf(JJ) {
        const ZJ = this.data.indexOf(JJ);
        return ZJ >= this.length ? -1 : ZJ
      }
      contains(JJ) {
        return -1 !== this.indexOf(JJ)
      }
    }
    eJ._GlobalId = 0;
    class sJ extends eJ {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(JJ) {
        super.push(JJ), JJ.__smartArrayFlags || (JJ.__smartArrayFlags = {}), JJ.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(JJ) {
        return (!JJ.__smartArrayFlags || JJ.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(JJ), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(JJ) {
        if (0 !== JJ.length) {
          this.length + JJ.length > this.data.length && (this.data.length = 2 * (this.length + JJ.length));
          for (let ZJ = 0; ZJ < JJ.length; ZJ++) {
            const cJ = (JJ.data || JJ)[ZJ];
            this.pushNoDuplicate(cJ)
          }
        }
      }
    }
  },
  41976: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    class eJ {
      static Eval(JJ, ZJ) {
        return "true" === (JJ = JJ.match(/\([^()]*\)/g) ? JJ.replace(/\([^()]*\)/g, (JJ => (JJ = JJ.slice(1, JJ.length - 1), eJ._HandleParenthesisContent(JJ, ZJ)))) : eJ._HandleParenthesisContent(JJ, ZJ)) || "false" !== JJ && eJ.Eval(JJ, ZJ)
      }
      static _HandleParenthesisContent(JJ, ZJ) {
        let cJ;
        ZJ = ZJ || (JJ => "true" === JJ);
        const sJ = JJ.split("||");
        for (const nJ in sJ)
          if (Object.prototype.hasOwnProperty.call(sJ, nJ)) {
            let JJ = eJ._SimplifyNegation(sJ[nJ].trim());
            const WJ = JJ.split("&&");
            if (WJ.length > 1)
              for (let sJ = 0; sJ < WJ.length; ++sJ) {
                const nJ = eJ._SimplifyNegation(WJ[sJ].trim());
                if (cJ = "true" !== nJ && "false" !== nJ ? "!" === nJ[0] ? !ZJ(nJ.substring(1)) : ZJ(nJ) : "true" === nJ, !cJ) {
                  JJ = "false";
                  break
                }
              }
            if (cJ || "true" === JJ) {
              cJ = !0;
              break
            }
            cJ = "true" !== JJ && "false" !== JJ ? "!" === JJ[0] ? !ZJ(JJ.substring(1)) : ZJ(JJ) : "true" === JJ
          } return cJ ? "true" : "false"
      }
      static _SimplifyNegation(JJ) {
        return "!true" === (JJ = (JJ = JJ.replace(/^[\s!]+/, (JJ => (JJ = JJ.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? JJ = "false" : "!false" === JJ && (JJ = "true"), JJ
      }
    }
    class sJ {
      static EnableFor(JJ) {
        JJ._tags = JJ._tags || {}, JJ.hasTags = () => sJ.HasTags(JJ), JJ.addTags = ZJ => sJ.AddTagsTo(JJ, ZJ), JJ.removeTags = ZJ => sJ.RemoveTagsFrom(JJ, ZJ), JJ.matchesTagsQuery = ZJ => sJ.MatchesQuery(JJ, ZJ)
      }
      static DisableFor(JJ) {
        delete JJ._tags, delete JJ.hasTags, delete JJ.addTags, delete JJ.removeTags, delete JJ.matchesTagsQuery
      }
      static HasTags(JJ) {
        if (!JJ._tags) return !1;
        const ZJ = JJ._tags;
        for (const cJ in ZJ)
          if (Object.prototype.hasOwnProperty.call(ZJ, cJ)) return !0;
        return !1
      }
      static GetTags(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!JJ._tags) return null;
        if (ZJ) {
          const ZJ = [];
          for (const cJ in JJ._tags) Object.prototype.hasOwnProperty.call(JJ._tags, cJ) && !0 === JJ._tags[cJ] && ZJ.push(cJ);
          return ZJ.join(" ")
        }
        return JJ._tags
      }
      static AddTagsTo(JJ, ZJ) {
        if (!ZJ) return;
        if ("string" !== typeof ZJ) return;
        const cJ = ZJ.split(" ");
        for (const eJ of cJ) sJ._AddTagTo(JJ, eJ)
      }
      static _AddTagTo(JJ, ZJ) {
        "" !== (ZJ = ZJ.trim()) && "true" !== ZJ && "false" !== ZJ && (ZJ.match(/[\s]/) || ZJ.match(/^([!]|([|]|[&]){2})/) || (sJ.EnableFor(JJ), JJ._tags[ZJ] = !0))
      }
      static RemoveTagsFrom(JJ, ZJ) {
        if (!sJ.HasTags(JJ)) return;
        const cJ = ZJ.split(" ");
        for (const eJ in cJ) sJ._RemoveTagFrom(JJ, cJ[eJ])
      }
      static _RemoveTagFrom(JJ, ZJ) {
        delete JJ._tags[ZJ]
      }
      static MatchesQuery(JJ, ZJ) {
        return void 0 === ZJ || ("" === ZJ ? sJ.HasTags(JJ) : eJ.Eval(ZJ, (ZJ => sJ.HasTags(JJ) && JJ._tags[ZJ])))
      }
    }
  },
  42094: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(42085),
      sJ = cJ(38612);
    class nJ {
      constructor(JJ) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new sJ.e, this._scene = JJ
      }
      _prepareBuffers() {
        if (this._vertexBuffers[eJ.j.PositionKind]) return;
        const JJ = [];
        JJ.push(1, 1), JJ.push(-1, 1), JJ.push(-1, -1), JJ.push(1, -1), this._vertexBuffers[eJ.j.PositionKind] = new eJ.j(this._scene.TC(), JJ, eJ.j.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const JJ = [];
        JJ.push(0), JJ.push(1), JJ.push(2), JJ.push(0), JJ.push(2), JJ.push(3), this._indexBuffer = this._scene.TC().createIndexBuffer(JJ)
      }
      _getActivePostProcesses(JJ) {
        const ZJ = this._activePostProcesses;
        ZJ.length = 0;
        for (let cJ = 0; cJ < JJ.length; cJ++) {
          const eJ = JJ[cJ];
          eJ && ZJ.push(eJ)
        }
        return ZJ
      }
      _rebuild() {
        const JJ = this._vertexBuffers[eJ.j.PositionKind];
        JJ && (JJ._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const cJ = this._scene.activeCamera;
        return !!cJ && (ZJ = ZJ || this._getActivePostProcesses(cJ._postProcesses), !(!ZJ || 0 === ZJ.length || !this._scene.postProcessesEnabled) && (ZJ[0].activate(cJ, JJ, null !== ZJ && void 0 !== ZJ), !0))
      }
      directRender(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : JJ.length;
        const PJ = this._scene.TC();
        for (let xJ = 0; xJ < WJ; xJ++) {
          xJ < JJ.length - 1 ? JJ[xJ + 1].activate(this._scene.activeCamera || this._scene, ZJ?.texture) : (ZJ ? PJ.bindFramebuffer(ZJ, eJ, void 0, void 0, cJ, sJ) : nJ || PJ.restoreDefaultFramebuffer(), PJ._debugInsertMarker?.(`post process ${JJ[xJ].name} output`));
          const WJ = JJ[xJ],
            FJ = WJ.apply();
          FJ && (WJ.onBeforeRenderObservable.notifyObservers(FJ), this._prepareBuffers(), PJ.bindBuffers(this._vertexBuffers, this._indexBuffer, FJ), PJ.drawElementsType(0, 0, 6), WJ.onAfterRenderObservable.notifyObservers(FJ))
        }
        PJ.setDepthBuffer(!0), PJ.setDepthWrite(!0)
      }
      _finalizeFrame(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const nJ = this._scene.activeCamera;
        if (!nJ) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (eJ = eJ || this._getActivePostProcesses(nJ._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const WJ = this._scene.TC();
        for (let PJ = 0, xJ = eJ.length; PJ < xJ; PJ++) {
          const FJ = eJ[PJ];
          if (PJ < xJ - 1 ? FJ._outputTexture = eJ[PJ + 1].activate(nJ, ZJ?.texture) : (ZJ ? (WJ.bindFramebuffer(ZJ, cJ, void 0, void 0, sJ), FJ._outputTexture = ZJ) : (WJ.restoreDefaultFramebuffer(), FJ._outputTexture = null), WJ._debugInsertMarker?.(`post process ${eJ[PJ].name} output`)), JJ) break;
          const iJ = FJ.apply();
          iJ && (FJ.onBeforeRenderObservable.notifyObservers(iJ), this._prepareBuffers(), WJ.bindBuffers(this._vertexBuffers, this._indexBuffer, iJ), WJ.drawElementsType(0, 0, 6), FJ.onAfterRenderObservable.notifyObservers(iJ))
        }
        WJ.setDepthBuffer(!0), WJ.setDepthWrite(!0), WJ.setAlphaMode(0)
      }
      dispose() {
        const JJ = this._vertexBuffers[eJ.j.PositionKind];
        JJ && (JJ.dispose(), this._vertexBuffers[eJ.j.PositionKind] = null), this._indexBuffer && (this._scene.TC()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  42114: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ
    });
    var eJ = cJ(42058),
      sJ = cJ(38579);
    const nJ = [],
      WJ = [];
    let PJ = !1;

    function xJ(JJ, ZJ) {
      for (; JJ.length < ZJ;) JJ.push(void 0)
    }
    class FJ {
      set opaqueSortCompareFn(JJ) {
        this._opaqueSortCompareFn = JJ || FJ.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(JJ) {
        this._alphaTestSortCompareFn = JJ || FJ.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(JJ) {
        this._transparentSortCompareFn = JJ || FJ.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = JJ, this._opaqueSubMeshes = new eJ.e(256), this._transparentSubMeshes = new eJ.e(256), this._alphaTestSubMeshes = new eJ.e(256), this._depthOnlySubMeshes = new eJ.e(256), this._particleSystems = new eJ.e(256), this._spriteManagers = new eJ.e(256), this._empty = !0, this._edgesRenderers = new eJ.d(16), this.disableDepthPrePass = !1, this._scene = ZJ, this.opaqueSortCompareFn = cJ, this.alphaTestSortCompareFn = sJ, this.transparentSortCompareFn = nJ
      }
      render(JJ, ZJ, cJ, eJ) {
        let sJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          nJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WJ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          PJ = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          xJ = arguments.length > 8 ? arguments[8] : void 0;
        if (JJ) return void JJ(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const FJ = this._scene.TC();
        sJ && 0 !== this._depthOnlySubMeshes.length && (FJ.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), FJ.setColorWrite(!0)), nJ && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), WJ && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const iJ = FJ.getStencilBuffer();
        if (FJ.setStencilBuffer(!1), ZJ && this._renderSprites(), cJ && this._renderParticles(eJ), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), PJ && (xJ || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (FJ.setStencilBuffer(iJ), xJ) xJ(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const JJ = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            JJ.length && this._renderTransparent(JJ)
          } else this._renderTransparent(this._transparentSubMeshes);
          FJ.setAlphaMode(0)
        }
        if (FJ.setStencilBuffer(!1), nJ && this._edgesRenderers.length) {
          for (let JJ = 0; JJ < this._edgesRenderers.length; JJ++) this._edgesRenderers.data[JJ].render();
          FJ.setAlphaMode(0)
        }
        FJ.setStencilBuffer(iJ)
      }
      _renderOpaqueSorted(JJ) {
        FJ._RenderSorted(JJ, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(JJ) {
        FJ._RenderSorted(JJ, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(JJ) {
        FJ._RenderSorted(JJ, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(JJ, ZJ, cJ, eJ, nJ) {
        let iJ, hJ = 0;
        const SJ = cJ ? cJ.globalPosition : FJ._ZeroVector;
        if (eJ && ZJ !== FJ.PainterSortCompare)
          for (; hJ < JJ.length; hJ++) iJ = JJ.data[hJ], iJ._alphaIndex = iJ.getMesh().alphaIndex, iJ._distanceToCamera = sJ.o.Distance(iJ.TY().MsJ.centerWorld, SJ);
        const RJ = JJ.length;
        let CJ = JJ.data;
        const tJ = RJ !== CJ.length && !PJ;
        if (tJ) {
          for (PJ = !0, xJ(WJ, RJ), hJ = 0; hJ < RJ; hJ++) WJ[hJ] = CJ[hJ];
          CJ = WJ
        } else RJ !== CJ.length && (CJ = CJ.slice(0, RJ));
        try {
          ZJ && FJ._StableSort(CJ, RJ, ZJ), FJ._DrawSorted(CJ, RJ, eJ, nJ)
        } finally {
          tJ && (WJ.fill(void 0, 0, RJ), PJ = !1)
        }
      }
      static _DrawSorted(JJ, ZJ, cJ, eJ) {
        let sJ;
        const nJ = JJ[0].getMesh().rM();
        for (let WJ = 0; WJ < ZJ; WJ++) {
          if (sJ = JJ[WJ], nJ._activeMeshesFrozenButKeepClipping && !sJ.isInFrustum(nJ._frustumPlanes)) continue;
          let ZJ = !1;
          if (cJ) {
            const JJ = sJ.et();
            if (JJ && JJ.needDepthPrePass && !eJ) {
              ZJ = !0;
              const cJ = JJ.rM().TC();
              cJ.setColorWrite(!1), cJ.setAlphaMode(0), sJ.render(!1), cJ.setColorWrite(!0)
            }
          }
          const PJ = sJ._renderingMesh;
          !ZJ && PJ._renderRunFollower(sJ, cJ) || sJ.render(cJ)
        }
      }
      static _StableSort(JJ, ZJ, cJ) {
        for (let eJ = 0; eJ < ZJ; eJ += 16) {
          const sJ = Math.min(eJ + 16, ZJ);
          for (let ZJ = eJ + 1; ZJ < sJ; ZJ++) {
            const sJ = JJ[ZJ];
            let nJ = eJ,
              WJ = ZJ;
            for (; nJ < WJ;) {
              const ZJ = nJ + WJ >>> 1;
              cJ(sJ, JJ[ZJ]) < 0 ? WJ = ZJ : nJ = ZJ + 1
            }
            for (let cJ = ZJ; cJ > nJ; cJ--) JJ[cJ] = JJ[cJ - 1];
            JJ[nJ] = sJ
          }
        }
        if (!(ZJ <= 16)) {
          xJ(nJ, ZJ);
          try {
            let eJ = JJ,
              sJ = nJ;
            for (let JJ = 16; JJ < ZJ; JJ *= 2) {
              for (let WJ = 0; WJ < ZJ; WJ += 2 * JJ) {
                const nJ = Math.min(WJ + JJ, ZJ),
                  PJ = Math.min(WJ + 2 * JJ, ZJ);
                let xJ = WJ,
                  FJ = nJ,
                  iJ = WJ;
                if (nJ < PJ && cJ(eJ[nJ], eJ[nJ - 1]) < 0)
                  for (; xJ < nJ && FJ < PJ;) sJ[iJ++] = cJ(eJ[FJ], eJ[xJ]) < 0 ? eJ[FJ++] : eJ[xJ++];
                for (; xJ < nJ;) sJ[iJ++] = eJ[xJ++];
                for (; FJ < PJ;) sJ[iJ++] = eJ[FJ++]
              }
              const nJ = sJ;
              sJ = eJ, eJ = nJ
            }
            if (eJ !== JJ)
              for (let cJ = 0; cJ < ZJ; cJ++) JJ[cJ] = eJ[cJ]
          } finally {
            nJ.fill(void 0, 0, ZJ)
          }
        }
      }
      static defaultTransparentSortCompare(JJ, ZJ) {
        return JJ._alphaIndex > ZJ._alphaIndex ? 1 : JJ._alphaIndex < ZJ._alphaIndex ? -1 : FJ.backToFrontSortCompare(JJ, ZJ)
      }
      static backToFrontSortCompare(JJ, ZJ) {
        return JJ._distanceToCamera < ZJ._distanceToCamera ? 1 : JJ._distanceToCamera > ZJ._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(JJ, ZJ) {
        return JJ._distanceToCamera < ZJ._distanceToCamera ? -1 : JJ._distanceToCamera > ZJ._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(JJ, ZJ) {
        const cJ = JJ.getMesh(),
          eJ = ZJ.getMesh();
        return cJ.material && eJ.material ? cJ.material.uniqueId - eJ.material.uniqueId : cJ.uniqueId - eJ.uniqueId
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
      dispatch(JJ, ZJ, cJ) {
        void 0 === ZJ && (ZJ = JJ.getMesh()), void 0 === cJ && (cJ = JJ.et()), null !== cJ && void 0 !== cJ && (cJ.needAlphaBlendingForMesh(ZJ) ? this._transparentSubMeshes.push(JJ) : cJ.needAlphaTestingForMesh(ZJ) ? (cJ.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(JJ), this._alphaTestSubMeshes.push(JJ)) : (cJ.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(JJ), this._opaqueSubMeshes.push(JJ)), ZJ._renderingGroup = this, ZJ._edgesRenderer && ZJ.isEnabled() && ZJ.isVisible && ZJ._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(ZJ._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(JJ) {
        this._spriteManagers.push(JJ), this._empty = !1
      }
      dispatchParticles(JJ) {
        this._particleSystems.push(JJ), this._empty = !1
      }
      _renderParticles(JJ) {
        if (0 === this._particleSystems.length) return;
        const ZJ = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let cJ = 0; cJ < this._particleSystems.length; cJ++) {
          const eJ = this._particleSystems.data[cJ];
          if (0 === (ZJ && ZJ.layerMask & eJ.layerMask)) continue;
          const sJ = eJ.emitter;
          sJ.position && JJ && -1 === JJ.indexOf(sJ) || this._scene._activeParticles.addCount(eJ.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const JJ = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let ZJ = 0; ZJ < this._spriteManagers.length; ZJ++) {
          const cJ = this._spriteManagers.data[ZJ];
          0 !== (JJ && JJ.layerMask & cJ.layerMask) && cJ.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    FJ._ZeroVector = sJ.o.Zero()
  },
  42106: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(42114);
    class sJ {}
    class nJ {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(JJ) {
        this._disableDepthPrePass = JJ;
        for (const ZJ of this._renderingGroups) ZJ.disableDepthPrePass = JJ
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(JJ) {
        JJ !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = JJ, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const JJ of this._scene.meshes)
          if (JJ.TE)
            for (const ZJ of JJ.TE) ZJ._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const JJ of this._scene.spriteManagers) JJ._wasDispatched = !1;
        for (const JJ of this._scene.ZH) JJ._wasDispatched = !1
      }
      constructor(JJ) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new sJ, this._maintainStateBetweenFrames = !1, this._scene = JJ;
        for (let ZJ = nJ.MIN_RENDERINGGROUPS; ZJ < nJ.MAX_RENDERINGGROUPS; ZJ++) this._autoClearDepthStencil[ZJ] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(JJ) {
        const ZJ = JJ || 0;
        return this._prepareRenderingGroup(ZJ), this._renderingGroups[ZJ]
      }
      _clearDepthStencilBuffer() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.TC().clear(null, !1, JJ, ZJ), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(JJ, ZJ, cJ, eJ) {
        let sJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          WJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          PJ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          xJ = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          FJ = arguments.length > 8 ? arguments[8] : void 0,
          iJ = arguments.length > 9 ? arguments[9] : void 0;
        const hJ = this._renderingGroupInfo;
        hJ.hg = this._scene, hJ.camera = this._scene.activeCamera, hJ.renderingManager = this;
        const SJ = iJ ?? this._scene.spriteManagers;
        if (SJ && eJ)
          for (let nJ = 0; nJ < SJ.length; nJ++) {
            const JJ = SJ[nJ];
            this.dispatchSprites(JJ)
          }
        for (let RJ = nJ.MIN_RENDERINGGROUPS; RJ < nJ.MAX_RENDERINGGROUPS; RJ++) {
          this._depthStencilBufferAlreadyCleaned = RJ === nJ.MIN_RENDERINGGROUPS;
          const iJ = this._renderingGroups[RJ];
          if (!iJ || iJ._empty) continue;
          const SJ = 1 << RJ;
          if (hJ.renderingGroupId = RJ, this._scene.onBeforeRenderingGroupObservable.notifyObservers(hJ, SJ), nJ.AUTOCLEAR) {
            const JJ = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(RJ) : this._autoClearDepthStencil[RJ];
            JJ && JJ.autoClear && this._clearDepthStencilBuffer(JJ.depth, JJ.stencil)
          }
          for (let JJ = 0, ZJ = this._scene._beforeRenderingGroupDrawStage; JJ < ZJ.length; JJ++) {
            ZJ[JJ].action(RJ)
          }
          iJ.render(JJ, eJ, cJ, ZJ, sJ, WJ, PJ, xJ, FJ);
          for (let JJ = 0, ZJ = this._scene._afterRenderingGroupDrawStage; JJ < ZJ.length; JJ++) {
            ZJ[JJ].action(RJ)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(hJ, SJ)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let JJ = nJ.MIN_RENDERINGGROUPS; JJ < nJ.MAX_RENDERINGGROUPS; JJ++) {
            const ZJ = this._renderingGroups[JJ];
            ZJ && ZJ.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let JJ = nJ.MIN_RENDERINGGROUPS; JJ < nJ.MAX_RENDERINGGROUPS; JJ++) {
            const ZJ = this._renderingGroups[JJ];
            ZJ && ZJ.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let JJ = nJ.MIN_RENDERINGGROUPS; JJ < nJ.MAX_RENDERINGGROUPS; JJ++) {
          const ZJ = this._renderingGroups[JJ];
          ZJ && ZJ.dispose()
        }
      }
      _prepareRenderingGroup(JJ) {
        void 0 === this._renderingGroups[JJ] && (this._renderingGroups[JJ] = new eJ.c(JJ, this._scene, this._customOpaqueSortCompareFn[JJ], this._customAlphaTestSortCompareFn[JJ], this._customTransparentSortCompareFn[JJ]), this._renderingGroups[JJ].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(JJ) {
        this.maintainStateBetweenFrames && JJ._wasDispatched || (JJ._wasDispatched = !0, this.getRenderingGroup(JJ.renderingGroupId).dispatchSprites(JJ))
      }
      dispatchParticles(JJ) {
        this.maintainStateBetweenFrames && JJ._wasDispatched || (JJ._wasDispatched = !0, this.getRenderingGroup(JJ.renderingGroupId).dispatchParticles(JJ))
      }
      dispatch(JJ, ZJ, cJ) {
        void 0 === ZJ && (ZJ = JJ.getMesh()), this.maintainStateBetweenFrames && JJ._wasDispatched || (JJ._wasDispatched = !0, this.getRenderingGroup(ZJ.renderingGroupId).dispatch(JJ, ZJ, cJ))
      }
      setRenderingOrder(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[JJ] = ZJ, this._customAlphaTestSortCompareFn[JJ] = cJ, this._customTransparentSortCompareFn[JJ] = eJ, this._renderingGroups[JJ]) {
          const ZJ = this._renderingGroups[JJ];
          ZJ.opaqueSortCompareFn = this._customOpaqueSortCompareFn[JJ], ZJ.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[JJ], ZJ.transparentSortCompareFn = this._customTransparentSortCompareFn[JJ]
        }
      }
      setRenderingAutoClearDepthStencil(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[JJ] = {
          autoClear: ZJ,
          depth: cJ,
          stencil: eJ
        }
      }
      getAutoClearDepthStencilSetup(JJ) {
        return this._autoClearDepthStencil[JJ]
      }
    }
    nJ.MAX_RENDERINGGROUPS = 4, nJ.MIN_RENDERINGGROUPS = 0, nJ.AUTOCLEAR = !0
  },
  41871: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      constructor(JJ) {
        this._supportBlendParametersPerTarget = JJ, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(JJ) {
        this.setAlphaBlend(JJ)
      }
      setAlphaBlend(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[ZJ] !== JJ && (JJ ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[ZJ] = JJ, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(JJ, ZJ, cJ, eJ) {
        this._blendConstants[0] === JJ && this._blendConstants[1] === ZJ && this._blendConstants[2] === cJ && this._blendConstants[3] === eJ || (this._blendConstants[0] = JJ, this._blendConstants[1] = ZJ, this._blendConstants[2] = cJ, this._blendConstants[3] = eJ, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(JJ, ZJ, cJ, eJ) {
        const sJ = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[sJ + 0] === JJ && this._blendFunctionParameters[sJ + 1] === ZJ && this._blendFunctionParameters[sJ + 2] === cJ && this._blendFunctionParameters[sJ + 3] === eJ || (this._blendFunctionParameters[sJ + 0] = JJ, this._blendFunctionParameters[sJ + 1] = ZJ, this._blendFunctionParameters[sJ + 2] = cJ, this._blendFunctionParameters[sJ + 3] = eJ, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(JJ, ZJ) {
        const cJ = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[cJ + 0] === JJ && this._blendEquationParameters[cJ + 1] === ZJ || (this._blendEquationParameters[cJ + 0] = JJ, this._blendEquationParameters[cJ + 1] = ZJ, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== ZJ && (this._numTargets = ZJ, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== cJ && (this._blendDisabledTargetsMask = cJ, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (JJ.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === ZJ || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (ZJ > 1 && 0 !== cJ && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & cJ) ? JJ.enable(JJ.BLEND) : JJ.disable(JJ.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (JJ.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (JJ.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const eJ = JJ;
        if (this._isAlphaBlendDirty) {
          for (let sJ = 0; sJ < ZJ; sJ++) {
            const ZJ = sJ < this._numTargetEnabled ? sJ : 0;
            this._alphaBlend[ZJ] && 0 === (cJ & 1 << sJ) ? eJ.enableIndexed(JJ.BLEND, sJ) : eJ.disableIndexed(JJ.BLEND, sJ)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let JJ = 0; JJ < ZJ; JJ++) {
            const ZJ = JJ < this._numTargetEnabled ? 4 * JJ : 0;
            eJ.blendFuncSeparateIndexed(JJ, this._blendFunctionParameters[ZJ + 0], this._blendFunctionParameters[ZJ + 1], this._blendFunctionParameters[ZJ + 2], this._blendFunctionParameters[ZJ + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let JJ = 0; JJ < ZJ; JJ++) {
            const ZJ = JJ < this._numTargetEnabled ? 2 * JJ : 0;
            eJ.blendEquationSeparateIndexed(JJ, this._blendEquationParameters[ZJ + 0], this._blendEquationParameters[ZJ + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(JJ, ZJ) {
        let cJ = 32774;
        switch (JJ) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, ZJ);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, ZJ);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, ZJ);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, ZJ);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, ZJ);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, ZJ);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, ZJ);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, ZJ);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, ZJ);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, ZJ);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, ZJ);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, ZJ);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, ZJ);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, ZJ);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, ZJ);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, ZJ);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, ZJ), cJ = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, ZJ), cJ = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, ZJ);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, ZJ)
        }
        this.setAlphaEquationParameters(cJ, cJ, ZJ)
      }
    }
  },
  42141: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ {}
    eJ._IsPickingAvailable = !1
  },
  42035: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => Pc,
      h: () => nc
    });
    var eJ = cJ(42042),
      sJ = cJ(41849),
      nJ = cJ(41866),
      WJ = cJ(38612),
      PJ = cJ(42058);
    class xJ {
      constructor() {
        this._count = 0, this._data = {}
      }
      yV(JJ) {
        this.clear(), JJ.forEach(((JJ, ZJ) => this.add(JJ, ZJ)))
      }
      get(JJ) {
        const ZJ = this._data[JJ];
        if (void 0 !== ZJ) return ZJ
      }
      getOrAddWithFactory(JJ, ZJ) {
        let cJ = this.get(JJ);
        return void 0 !== cJ || (cJ = ZJ(JJ), cJ && this.add(JJ, cJ)), cJ
      }
      getOrAdd(JJ, ZJ) {
        const cJ = this.get(JJ);
        return void 0 !== cJ ? cJ : (this.add(JJ, ZJ), ZJ)
      }
      contains(JJ) {
        return void 0 !== this._data[JJ]
      }
      add(JJ, ZJ) {
        return void 0 === this._data[JJ] && (this._data[JJ] = ZJ, ++this._count, !0)
      }
      set(JJ, ZJ) {
        return void 0 !== this._data[JJ] && (this._data[JJ] = ZJ, !0)
      }
      getAndRemove(JJ) {
        const ZJ = this.get(JJ);
        return void 0 !== ZJ ? (delete this._data[JJ], --this._count, ZJ) : null
      }
      remove(JJ) {
        return !!this.contains(JJ) && (delete this._data[JJ], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(JJ) {
        for (const ZJ in this._data) {
          JJ(ZJ, this._data[ZJ])
        }
      }
      first(JJ) {
        for (const ZJ in this._data) {
          const cJ = JJ(ZJ, this._data[ZJ]);
          if (cJ) return cJ
        }
        return null
      }
    }
    var FJ = cJ(41976),
      iJ = cJ(38579),
      hJ = cJ(42062),
      SJ = cJ(42077),
      RJ = cJ(42083);
    class CJ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.source = JJ, this.pointerX = ZJ, this.pointerY = cJ, this.meshUnderPointer = eJ, this.sourceEvent = sJ, this.additionalData = nJ
      }
      static CreateNew(JJ, ZJ, cJ) {
        const eJ = JJ.rM();
        return new CJ(JJ, eJ.pointerX, eJ.pointerY, eJ.meshUnderPointer || JJ, ZJ, cJ)
      }
      static CreateNewFromSprite(JJ, ZJ, cJ, eJ) {
        return new CJ(JJ, ZJ.pointerX, ZJ.pointerY, ZJ.meshUnderPointer, cJ, eJ)
      }
      static CreateNewFromScene(JJ, ZJ) {
        return new CJ(null, JJ.pointerX, JJ.pointerY, JJ.meshUnderPointer, ZJ)
      }
      static CreateNewFromPrimitive(JJ, ZJ, cJ, eJ) {
        return new CJ(JJ, ZJ.x, ZJ.y, null, cJ, eJ)
      }
    }
    var tJ = cJ(42094),
      gJ = cJ(42100),
      pJ = cJ(42106),
      qJ = cJ(42117),
      jJ = cJ(41819),
      IJ = cJ(38604),
      wJ = cJ(41835),
      LJ = cJ(42123);
    class AJ {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const JJ in AJ.Triggers)
          if (Object.prototype.hasOwnProperty.call(AJ.Triggers, JJ)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const JJ in AJ.Triggers)
          if (Object.prototype.hasOwnProperty.call(AJ.Triggers, JJ)) {
            const ZJ = parseInt(JJ);
            if (ZJ >= 1 && ZJ <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(JJ) {
        for (const ZJ in AJ.Triggers)
          if (Object.prototype.hasOwnProperty.call(AJ.Triggers, ZJ)) {
            if (parseInt(ZJ) === JJ) return !0
          } return !1
      }
    }
    AJ.Triggers = {};
    var bJ, EJ, HJ, aJ, vJ, zJ, QJ, VJ = cJ(42131);
    ! function(JJ) {
      JJ[JJ.Generic = 0] = "Generic", JJ[JJ.Keyboard = 1] = "Keyboard", JJ[JJ.Mouse = 2] = "Mouse", JJ[JJ.Touch = 3] = "Touch", JJ[JJ.DualShock = 4] = "DualShock", JJ[JJ.Xbox = 5] = "Xbox", JJ[JJ.Switch = 6] = "Switch", JJ[JJ.DualSense = 7] = "DualSense"
    }(bJ || (bJ = {})),
    function(JJ) {
      JJ[JJ.Horizontal = 0] = "Horizontal", JJ[JJ.Vertical = 1] = "Vertical", JJ[JJ.LeftClick = 2] = "LeftClick", JJ[JJ.MiddleClick = 3] = "MiddleClick", JJ[JJ.RightClick = 4] = "RightClick", JJ[JJ.BrowserBack = 5] = "BrowserBack", JJ[JJ.BrowserForward = 6] = "BrowserForward", JJ[JJ.MouseWheelX = 7] = "MouseWheelX", JJ[JJ.MouseWheelY = 8] = "MouseWheelY", JJ[JJ.MouseWheelZ = 9] = "MouseWheelZ", JJ[JJ.Move = 12] = "Move"
    }(EJ || (EJ = {})),
    function(JJ) {
      JJ[JJ.Horizontal = 0] = "Horizontal", JJ[JJ.Vertical = 1] = "Vertical", JJ[JJ.LeftClick = 2] = "LeftClick", JJ[JJ.MiddleClick = 3] = "MiddleClick", JJ[JJ.RightClick = 4] = "RightClick", JJ[JJ.BrowserBack = 5] = "BrowserBack", JJ[JJ.BrowserForward = 6] = "BrowserForward", JJ[JJ.MouseWheelX = 7] = "MouseWheelX", JJ[JJ.MouseWheelY = 8] = "MouseWheelY", JJ[JJ.MouseWheelZ = 9] = "MouseWheelZ", JJ[JJ.DeltaHorizontal = 10] = "DeltaHorizontal", JJ[JJ.DeltaVertical = 11] = "DeltaVertical"
    }(HJ || (HJ = {})),
    function(JJ) {
      JJ[JJ.Cross = 0] = "Cross", JJ[JJ.Circle = 1] = "Circle", JJ[JJ.Square = 2] = "Square", JJ[JJ.Triangle = 3] = "Triangle", JJ[JJ.L1 = 4] = "L1", JJ[JJ.R1 = 5] = "R1", JJ[JJ.L2 = 6] = "L2", JJ[JJ.R2 = 7] = "R2", JJ[JJ.Share = 8] = "Share", JJ[JJ.Options = 9] = "Options", JJ[JJ.L3 = 10] = "L3", JJ[JJ.R3 = 11] = "R3", JJ[JJ.DPadUp = 12] = "DPadUp", JJ[JJ.DPadDown = 13] = "DPadDown", JJ[JJ.DPadLeft = 14] = "DPadLeft", JJ[JJ.DPadRight = 15] = "DPadRight", JJ[JJ.Home = 16] = "Home", JJ[JJ.TouchPad = 17] = "TouchPad", JJ[JJ.LStickXAxis = 18] = "LStickXAxis", JJ[JJ.LStickYAxis = 19] = "LStickYAxis", JJ[JJ.RStickXAxis = 20] = "RStickXAxis", JJ[JJ.RStickYAxis = 21] = "RStickYAxis"
    }(aJ || (aJ = {})),
    function(JJ) {
      JJ[JJ.Cross = 0] = "Cross", JJ[JJ.Circle = 1] = "Circle", JJ[JJ.Square = 2] = "Square", JJ[JJ.Triangle = 3] = "Triangle", JJ[JJ.L1 = 4] = "L1", JJ[JJ.R1 = 5] = "R1", JJ[JJ.L2 = 6] = "L2", JJ[JJ.R2 = 7] = "R2", JJ[JJ.Create = 8] = "Create", JJ[JJ.Options = 9] = "Options", JJ[JJ.L3 = 10] = "L3", JJ[JJ.R3 = 11] = "R3", JJ[JJ.DPadUp = 12] = "DPadUp", JJ[JJ.DPadDown = 13] = "DPadDown", JJ[JJ.DPadLeft = 14] = "DPadLeft", JJ[JJ.DPadRight = 15] = "DPadRight", JJ[JJ.Home = 16] = "Home", JJ[JJ.TouchPad = 17] = "TouchPad", JJ[JJ.LStickXAxis = 18] = "LStickXAxis", JJ[JJ.LStickYAxis = 19] = "LStickYAxis", JJ[JJ.RStickXAxis = 20] = "RStickXAxis", JJ[JJ.RStickYAxis = 21] = "RStickYAxis"
    }(vJ || (vJ = {})),
    function(JJ) {
      JJ[JJ.A = 0] = "A", JJ[JJ.B = 1] = "B", JJ[JJ.X = 2] = "X", JJ[JJ.Y = 3] = "Y", JJ[JJ.LB = 4] = "LB", JJ[JJ.RB = 5] = "RB", JJ[JJ.LT = 6] = "LT", JJ[JJ.RT = 7] = "RT", JJ[JJ.Back = 8] = "Back", JJ[JJ.Start = 9] = "Start", JJ[JJ.LS = 10] = "LS", JJ[JJ.RS = 11] = "RS", JJ[JJ.DPadUp = 12] = "DPadUp", JJ[JJ.DPadDown = 13] = "DPadDown", JJ[JJ.DPadLeft = 14] = "DPadLeft", JJ[JJ.DPadRight = 15] = "DPadRight", JJ[JJ.Home = 16] = "Home", JJ[JJ.LStickXAxis = 17] = "LStickXAxis", JJ[JJ.LStickYAxis = 18] = "LStickYAxis", JJ[JJ.RStickXAxis = 19] = "RStickXAxis", JJ[JJ.RStickYAxis = 20] = "RStickYAxis"
    }(zJ || (zJ = {})),
    function(JJ) {
      JJ[JJ.B = 0] = "B", JJ[JJ.A = 1] = "A", JJ[JJ.Y = 2] = "Y", JJ[JJ.X = 3] = "X", JJ[JJ.L = 4] = "L", JJ[JJ.R = 5] = "R", JJ[JJ.ZL = 6] = "ZL", JJ[JJ.ZR = 7] = "ZR", JJ[JJ.Minus = 8] = "Minus", JJ[JJ.Plus = 9] = "Plus", JJ[JJ.LS = 10] = "LS", JJ[JJ.RS = 11] = "RS", JJ[JJ.DPadUp = 12] = "DPadUp", JJ[JJ.DPadDown = 13] = "DPadDown", JJ[JJ.DPadLeft = 14] = "DPadLeft", JJ[JJ.DPadRight = 15] = "DPadRight", JJ[JJ.Home = 16] = "Home", JJ[JJ.Capture = 17] = "Capture", JJ[JJ.LStickXAxis = 18] = "LStickXAxis", JJ[JJ.LStickYAxis = 19] = "LStickYAxis", JJ[JJ.RStickXAxis = 20] = "RStickXAxis", JJ[JJ.RStickYAxis = 21] = "RStickYAxis"
    }(QJ || (QJ = {}));
    var GJ = cJ(42139);
    class kJ {
      static CreateDeviceEvent(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        switch (JJ) {
          case bJ.Keyboard:
            return this._CreateKeyboardEvent(cJ, eJ, sJ, nJ);
          case bJ.Mouse:
            if (cJ === EJ.MouseWheelX || cJ === EJ.MouseWheelY || cJ === EJ.MouseWheelZ) return this._CreateWheelEvent(JJ, ZJ, cJ, eJ, sJ, nJ);
          case bJ.Touch:
            return this._CreatePointerEvent(JJ, ZJ, cJ, eJ, sJ, nJ, WJ);
          default:
            throw `Unable to generate event for device ${bJ[JJ]}`
        }
      }
      static _CreatePointerEvent(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        const PJ = this._CreateMouseEvent(JJ, ZJ, cJ, eJ, sJ, nJ);
        JJ === bJ.Mouse ? (PJ.deviceType = bJ.Mouse, PJ.pointerId = 1, PJ.pointerType = "mouse") : (PJ.deviceType = bJ.Touch, PJ.pointerId = WJ ?? ZJ, PJ.pointerType = "touch");
        let xJ = 0;
        return xJ += sJ.pollInput(JJ, ZJ, EJ.LeftClick), xJ += 2 * sJ.pollInput(JJ, ZJ, EJ.RightClick), xJ += 4 * sJ.pollInput(JJ, ZJ, EJ.MiddleClick), PJ.buttons = xJ, cJ === EJ.Move ? PJ.type = "pointermove" : cJ >= EJ.LeftClick && cJ <= EJ.RightClick && (PJ.type = 1 === eJ ? "pointerdown" : "pointerup", PJ.button = cJ - 2), PJ
      }
      static _CreateWheelEvent(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = this._CreateMouseEvent(JJ, ZJ, cJ, eJ, sJ, nJ);
        switch (WJ.pointerId = 1, WJ.type = "wheel", WJ.deltaMode = GJ.e.DOM_DELTA_PIXEL, WJ.deltaX = 0, WJ.deltaY = 0, WJ.deltaZ = 0, cJ) {
          case EJ.MouseWheelX:
            WJ.deltaX = eJ;
            break;
          case EJ.MouseWheelY:
            WJ.deltaY = eJ;
            break;
          case EJ.MouseWheelZ:
            WJ.deltaZ = eJ
        }
        return WJ
      }
      static _CreateMouseEvent(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = this._CreateEvent(nJ),
          PJ = sJ.pollInput(JJ, ZJ, EJ.Horizontal),
          xJ = sJ.pollInput(JJ, ZJ, EJ.Vertical);
        return nJ ? (WJ.movementX = 0, WJ.movementY = 0, WJ.offsetX = WJ.movementX - nJ.getBoundingClientRect().x, WJ.offsetY = WJ.movementY - nJ.getBoundingClientRect().y) : (WJ.movementX = sJ.pollInput(JJ, ZJ, 10), WJ.movementY = sJ.pollInput(JJ, ZJ, 11), WJ.offsetX = 0, WJ.offsetY = 0), this._CheckNonCharacterKeys(WJ, sJ), WJ.clientX = PJ, WJ.clientY = xJ, WJ.x = PJ, WJ.y = xJ, WJ.deviceType = JJ, WJ.deviceSlot = ZJ, WJ.inputIndex = cJ, WJ
      }
      static _CreateKeyboardEvent(JJ, ZJ, cJ, eJ) {
        const sJ = this._CreateEvent(eJ);
        return this._CheckNonCharacterKeys(sJ, cJ), sJ.deviceType = bJ.Keyboard, sJ.deviceSlot = 0, sJ.inputIndex = JJ, sJ.type = 1 === ZJ ? "keydown" : "keyup", sJ.key = String.fromCharCode(JJ), sJ.keyCode = JJ, sJ
      }
      static _CheckNonCharacterKeys(JJ, ZJ) {
        const cJ = ZJ.isDeviceAvailable(bJ.Keyboard),
          eJ = cJ && 1 === ZJ.pollInput(bJ.Keyboard, 0, 18),
          sJ = cJ && 1 === ZJ.pollInput(bJ.Keyboard, 0, 17),
          nJ = cJ && (1 === ZJ.pollInput(bJ.Keyboard, 0, 91) || 1 === ZJ.pollInput(bJ.Keyboard, 0, 92) || 1 === ZJ.pollInput(bJ.Keyboard, 0, 93)),
          WJ = cJ && 1 === ZJ.pollInput(bJ.Keyboard, 0, 16);
        JJ.altKey = eJ, JJ.ctrlKey = sJ, JJ.metaKey = nJ, JJ.shiftKey = WJ
      }
      static _CreateEvent(JJ) {
        const ZJ = {
          preventDefault: () => {}
        };
        return ZJ.target = JJ, ZJ
      }
    }
    class dJ {
      constructor(JJ, ZJ, cJ) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(JJ, ZJ, ((JJ, ZJ, eJ, sJ) => {
          const nJ = kJ.CreateDeviceEvent(JJ, ZJ, eJ, sJ, this);
          cJ(JJ, ZJ, nJ)
        })) : this._createDummyNativeInput()
      }
      pollInput(JJ, ZJ, cJ) {
        return this._nativeInput.pollInput(JJ, ZJ, cJ)
      }
      isDeviceAvailable(JJ) {
        return JJ === bJ.Mouse || JJ === bJ.Touch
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
    const MJ = Object.keys(EJ).length / 2;
    class YJ {
      constructor(JJ, ZJ, cJ, sJ) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = eJ.h.IsSafari(), this._usingMacOs = (0, jJ.i)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = JJ => {}, this._keyboardUpEvent = JJ => {}, this._keyboardBlurEvent = JJ => {}, this._pointerMoveEvent = JJ => {}, this._pointerDownEvent = JJ => {}, this._pointerUpEvent = JJ => {}, this._pointerCancelEvent = JJ => {}, this._pointerCancelTouch = JJ => {}, this._pointerLeaveEvent = JJ => {}, this._pointerWheelEvent = JJ => {}, this._pointerBlurEvent = JJ => {}, this._pointerMacOsChromeOutEvent = JJ => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, jJ.i)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, jJ.i)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = JJ => {}, this._gamepadDisconnectedEvent = JJ => {}, this._eventPrefix = eJ.h.GetPointerPrefix(JJ), this._engine = JJ, this._onDeviceConnected = ZJ, this._onDeviceDisconnected = cJ, this._onInputChanged = sJ, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(JJ, ZJ, cJ) {
        const sJ = this._inputs[JJ][ZJ];
        if (!sJ) throw `Unable to find device ${bJ[JJ]}`;
        JJ >= bJ.DualShock && JJ <= bJ.DualSense && this._updateDevice(JJ, ZJ, cJ);
        const nJ = sJ[cJ];
        if (void 0 === nJ) throw `Unable to find input ${cJ} for device ${bJ[JJ]} in slot ${ZJ}`;
        return cJ === EJ.Move && eJ.h.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), nJ
      }
      isDeviceAvailable(JJ) {
        return void 0 !== this._inputs[JJ]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const JJ = this?._engine.getInputElement();
        if (JJ && (!this._eventsAttached || this._elementToAttachTo !== JJ)) {
          if (this._disableEvents(), this._inputs)
            for (const JJ of this._inputs)
              if (JJ)
                for (const ZJ in JJ) {
                  const cJ = JJ[+ZJ];
                  if (cJ)
                    for (let JJ = 0; JJ < cJ.length; JJ++) cJ[JJ] = 0
                }
          this._elementToAttachTo = JJ, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const JJ = navigator.getGamepads();
          for (const ZJ of JJ) ZJ && this._addGamePad(ZJ)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(bJ.Mouse, 0, 0, 0)
      }
      _addGamePad(JJ) {
        const ZJ = this._getGamepadDeviceType(JJ.id),
          cJ = JJ.index;
        this._gamepads = this._gamepads || new Array(JJ.index + 1), this._registerDevice(ZJ, cJ, JJ.buttons.length + JJ.axes.length), this._gamepads[cJ] = ZJ
      }
      _addPointerDevice(JJ, ZJ, cJ, eJ) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(JJ, ZJ, MJ);
        const sJ = this._inputs[JJ][ZJ];
        sJ[0] = cJ, sJ[1] = eJ
      }
      _registerDevice(JJ, ZJ, cJ) {
        if (void 0 === ZJ) throw `Unable to register device ${bJ[JJ]} to undefined slot.`;
        if (this._inputs[JJ] || (this._inputs[JJ] = {}), !this._inputs[JJ][ZJ]) {
          const eJ = new Array(cJ);
          eJ.fill(0), this._inputs[JJ][ZJ] = eJ, this._onDeviceConnected(JJ, ZJ)
        }
      }
      _unregisterDevice(JJ, ZJ) {
        this._inputs[JJ][ZJ] && (delete this._inputs[JJ][ZJ], this._onDeviceDisconnected(JJ, ZJ))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = JJ => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(bJ.Keyboard, 0, 255));
          const ZJ = this._inputs[bJ.Keyboard][0];
          if (ZJ) {
            ZJ[JJ.keyCode] = 1;
            const cJ = JJ;
            cJ.inputIndex = JJ.keyCode, this._usingMacOs && JJ.metaKey && "Meta" !== JJ.key && (this._metaKeys.includes(JJ.keyCode) || this._metaKeys.push(JJ.keyCode)), this._onInputChanged(bJ.Keyboard, 0, cJ)
          }
        }, this._keyboardUpEvent = JJ => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(bJ.Keyboard, 0, 255));
          const ZJ = this._inputs[bJ.Keyboard][0];
          if (ZJ) {
            ZJ[JJ.keyCode] = 0;
            const cJ = JJ;
            if (cJ.inputIndex = JJ.keyCode, this._usingMacOs && "Meta" === JJ.key && this._metaKeys.length > 0) {
              for (const JJ of this._metaKeys) {
                const cJ = kJ.CreateDeviceEvent(bJ.Keyboard, 0, JJ, 0, this, this._elementToAttachTo);
                ZJ[JJ] = 0, this._onInputChanged(bJ.Keyboard, 0, cJ)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(bJ.Keyboard, 0, cJ)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const JJ = this._inputs[bJ.Keyboard][0];
            for (let ZJ = 0; ZJ < JJ.length; ZJ++)
              if (0 !== JJ[ZJ]) {
                JJ[ZJ] = 0;
                const cJ = kJ.CreateDeviceEvent(bJ.Keyboard, 0, ZJ, 0, this, this._elementToAttachTo);
                this._onInputChanged(bJ.Keyboard, 0, cJ)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, jJ.i)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let eJ = 0; eJ < this._maxTouchPoints; eJ++) this._activeTouchIds[eJ] = -1;
        this._pointerMoveEvent = JJ => {
          const ZJ = this._getPointerType(JJ);
          let cJ = ZJ === bJ.Mouse ? 0 : this._activeTouchIds.indexOf(JJ.pointerId);
          if (ZJ === bJ.Touch && -1 === cJ) {
            if (0 === JJ.buttons) return;
            const sJ = this._activeTouchIds.indexOf(-1);
            if (!(sJ >= 0)) return void eJ.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            cJ = sJ, this._activeTouchIds[sJ] = JJ.pointerId, this._onDeviceConnected(ZJ, cJ)
          }
          this._inputs[ZJ] || (this._inputs[ZJ] = {}), this._inputs[ZJ][cJ] || this._addPointerDevice(ZJ, cJ, JJ.clientX, JJ.clientY);
          const sJ = this._inputs[ZJ][cJ];
          if (sJ) {
            const eJ = JJ;
            eJ.inputIndex = EJ.Move, sJ[EJ.Horizontal] = JJ.clientX, sJ[EJ.Vertical] = JJ.clientY, ZJ === bJ.Touch && 0 === sJ[EJ.LeftClick] && (sJ[EJ.LeftClick] = 1), void 0 === JJ.pointerId && (JJ.pointerId = this._mouseId), this._onInputChanged(ZJ, cJ, eJ), this._usingSafari || -1 === JJ.button || (eJ.inputIndex = JJ.button + 2, sJ[JJ.button + 2] = sJ[JJ.button + 2] ? 0 : 1, this._onInputChanged(ZJ, cJ, eJ))
          }
        }, this._pointerDownEvent = JJ => {
          const ZJ = this._getPointerType(JJ);
          let cJ = ZJ === bJ.Mouse ? 0 : JJ.pointerId;
          if (ZJ === bJ.Touch) {
            let ZJ = this._activeTouchIds.indexOf(JJ.pointerId);
            if (-1 === ZJ && (ZJ = this._activeTouchIds.indexOf(-1)), !(ZJ >= 0)) return void eJ.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            cJ = ZJ, this._activeTouchIds[ZJ] = JJ.pointerId
          }
          this._inputs[ZJ] || (this._inputs[ZJ] = {}), this._inputs[ZJ][cJ] ? ZJ === bJ.Touch && this._onDeviceConnected(ZJ, cJ) : this._addPointerDevice(ZJ, cJ, JJ.clientX, JJ.clientY);
          const sJ = this._inputs[ZJ][cJ];
          if (sJ) {
            const eJ = sJ[EJ.Horizontal],
              WJ = sJ[EJ.Vertical];
            if (ZJ === bJ.Mouse) {
              if (void 0 === JJ.pointerId && (JJ.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (nJ) {}
            } else if (JJ.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(JJ.pointerId)
            } catch (nJ) {}
            sJ[EJ.Horizontal] = JJ.clientX, sJ[EJ.Vertical] = JJ.clientY, sJ[JJ.button + 2] = 1;
            const PJ = JJ;
            PJ.inputIndex = JJ.button + 2, this._onInputChanged(ZJ, cJ, PJ), eJ === JJ.clientX && WJ === JJ.clientY || (PJ.inputIndex = EJ.Move, this._onInputChanged(ZJ, cJ, PJ))
          }
        }, this._pointerUpEvent = JJ => {
          const ZJ = this._getPointerType(JJ),
            cJ = ZJ === bJ.Mouse ? 0 : this._activeTouchIds.indexOf(JJ.pointerId);
          if (ZJ === bJ.Touch) {
            if (-1 === cJ) return;
            this._activeTouchIds[cJ] = -1
          }
          const eJ = this._inputs[ZJ]?.[cJ];
          let sJ = JJ.button,
            nJ = eJ && 0 !== eJ[sJ + 2];
          if (!nJ && this._isUsingFirefox && this._usingMacOs && eJ && (sJ = 2 === sJ ? 0 : 2, nJ = 0 !== eJ[sJ + 2]), nJ) {
            const nJ = eJ[EJ.Horizontal],
              WJ = eJ[EJ.Vertical];
            eJ[EJ.Horizontal] = JJ.clientX, eJ[EJ.Vertical] = JJ.clientY, eJ[sJ + 2] = 0;
            const PJ = JJ;
            void 0 === JJ.pointerId && (JJ.pointerId = this._mouseId), nJ === JJ.clientX && WJ === JJ.clientY || (PJ.inputIndex = EJ.Move, this._onInputChanged(ZJ, cJ, PJ)), PJ.inputIndex = sJ + 2, ZJ === bJ.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : JJ.pointerId && this._elementToAttachTo.hasPointerCapture?.(JJ.pointerId) && this._elementToAttachTo.releasePointerCapture(JJ.pointerId), this._onInputChanged(ZJ, cJ, PJ), ZJ === bJ.Touch && this._onDeviceDisconnected(ZJ, cJ)
          }
        }, this._pointerCancelTouch = JJ => {
          const ZJ = this._activeTouchIds.indexOf(JJ);
          if (-1 === ZJ) return;
          this._elementToAttachTo.hasPointerCapture?.(JJ) && this._elementToAttachTo.releasePointerCapture(JJ), this._inputs[bJ.Touch][ZJ][EJ.LeftClick] = 0;
          const cJ = kJ.CreateDeviceEvent(bJ.Touch, ZJ, EJ.LeftClick, 0, this, this._elementToAttachTo, JJ);
          this._onInputChanged(bJ.Touch, ZJ, cJ), this._activeTouchIds[ZJ] = -1, this._onDeviceDisconnected(bJ.Touch, ZJ)
        }, this._pointerCancelEvent = JJ => {
          if ("mouse" === JJ.pointerType) {
            const JJ = this._inputs[bJ.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let ZJ = EJ.LeftClick; ZJ <= EJ.BrowserForward; ZJ++)
              if (1 === JJ[ZJ]) {
                JJ[ZJ] = 0;
                const cJ = kJ.CreateDeviceEvent(bJ.Mouse, 0, ZJ, 0, this, this._elementToAttachTo);
                this._onInputChanged(bJ.Mouse, 0, cJ)
              }
          } else this._pointerCancelTouch(JJ.pointerId)
        }, this._pointerLeaveEvent = JJ => {
          "pen" === JJ.pointerType && this._pointerCancelTouch(JJ.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let JJ = !1;
        const ZJ = function() {};
        try {
          const cJ = Object.defineProperty({}, "passive", {
            get: function() {
              JJ = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", ZJ, cJ), this._elementToAttachTo.removeEventListener("test", ZJ, cJ)
        } catch (cJ) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(bJ.Mouse)) {
            const JJ = this._inputs[bJ.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let ZJ = EJ.LeftClick; ZJ <= EJ.BrowserForward; ZJ++)
              if (1 === JJ[ZJ]) {
                JJ[ZJ] = 0;
                const cJ = kJ.CreateDeviceEvent(bJ.Mouse, 0, ZJ, 0, this, this._elementToAttachTo);
                this._onInputChanged(bJ.Mouse, 0, cJ)
              }
          }
          if (this.isDeviceAvailable(bJ.Touch)) {
            const JJ = this._inputs[bJ.Touch];
            for (let ZJ = 0; ZJ < this._activeTouchIds.length; ZJ++) {
              const cJ = this._activeTouchIds[ZJ];
              if (this._elementToAttachTo.hasPointerCapture?.(cJ) && this._elementToAttachTo.releasePointerCapture(cJ), -1 !== cJ && 1 === JJ[ZJ]?.[EJ.LeftClick]) {
                JJ[ZJ][EJ.LeftClick] = 0;
                const eJ = kJ.CreateDeviceEvent(bJ.Touch, ZJ, EJ.LeftClick, 0, this, this._elementToAttachTo, cJ);
                this._onInputChanged(bJ.Touch, ZJ, eJ), this._activeTouchIds[ZJ] = -1, this._onDeviceDisconnected(bJ.Touch, ZJ)
              }
            }
          }
        }, this._pointerWheelEvent = JJ => {
          const ZJ = bJ.Mouse;
          this._inputs[ZJ] || (this._inputs[ZJ] = []), this._inputs[ZJ][0] || (this._pointerActive = !0, this._registerDevice(ZJ, 0, MJ));
          const cJ = this._inputs[ZJ][0];
          if (cJ) {
            cJ[EJ.MouseWheelX] = JJ.deltaX || 0, cJ[EJ.MouseWheelY] = JJ.deltaY || JJ.wheelDelta || 0, cJ[EJ.MouseWheelZ] = JJ.deltaZ || 0;
            const eJ = JJ;
            void 0 === JJ.pointerId && (JJ.pointerId = this._mouseId), 0 !== cJ[EJ.MouseWheelX] && (eJ.inputIndex = EJ.MouseWheelX, this._onInputChanged(ZJ, 0, eJ)), 0 !== cJ[EJ.MouseWheelY] && (eJ.inputIndex = EJ.MouseWheelY, this._onInputChanged(ZJ, 0, eJ)), 0 !== cJ[EJ.MouseWheelZ] && (eJ.inputIndex = EJ.MouseWheelZ, this._onInputChanged(ZJ, 0, eJ))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = JJ => {
          JJ.buttons > 1 && this._pointerCancelEvent(JJ)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!JJ && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(bJ.Mouse)) {
            const JJ = this._inputs[bJ.Mouse][0];
            JJ[EJ.MouseWheelX] = 0, JJ[EJ.MouseWheelY] = 0, JJ[EJ.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = JJ => {
          this._addGamePad(JJ.gamepad)
        }, this._gamepadDisconnectedEvent = JJ => {
          if (this._gamepads) {
            const ZJ = this._getGamepadDeviceType(JJ.gamepad.id),
              cJ = JJ.gamepad.index;
            this._unregisterDevice(ZJ, cJ), delete this._gamepads[cJ]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(JJ, ZJ, cJ) {
        const eJ = navigator.getGamepads()[ZJ];
        if (eJ && JJ === this._gamepads[ZJ]) {
          const sJ = this._inputs[JJ][ZJ];
          cJ >= eJ.buttons.length ? sJ[cJ] = eJ.axes[cJ - eJ.buttons.length].valueOf() : sJ[cJ] = eJ.buttons[cJ].value
        }
      }
      _getGamepadDeviceType(JJ) {
        return -1 !== JJ.indexOf("054c") ? -1 !== JJ.indexOf("0ce6") ? bJ.DualSense : bJ.DualShock : -1 !== JJ.indexOf("Xbox One") || -1 !== JJ.search("Xbox 360") || -1 !== JJ.search("xinput") || -1 !== JJ.indexOf("045e") && -1 === JJ.indexOf("Surface Dock") ? bJ.Xbox : -1 !== JJ.indexOf("057e") ? bJ.Switch : bJ.Generic
      }
      _getPointerType(JJ) {
        let ZJ = bJ.Mouse;
        return ("touch" === JJ.pointerType || "pen" === JJ.pointerType || JJ.touches) && (ZJ = bJ.Touch), ZJ
      }
    }
    class uJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = ZJ, this.deviceSlot = cJ, this.onInputChangedObservable = new WJ.e, this._deviceInputSystem = JJ
      }
      getInput(JJ) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, JJ)
      }
    }
    class OJ {
      constructor(JJ) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = JJ => {
          for (let ZJ = 0; ZJ < this._devices.length; ZJ++) {
            const cJ = this._devices[ZJ];
            for (const eJ in cJ) {
              const cJ = +eJ;
              JJ._addDevice(new uJ(this._deviceInputSystem, ZJ, cJ))
            }
          }
          this._registeredManagers.push(JJ)
        }, this.unregisterManager = JJ => {
          const ZJ = this._registeredManagers.indexOf(JJ);
          ZJ > -1 && this._registeredManagers.splice(ZJ, 1)
        };
        const ZJ = Object.keys(bJ).length / 2;
        this._devices = new Array(ZJ);
        const cJ = (JJ, ZJ) => {
            this._devices[JJ] || (this._devices[JJ] = new Array), this._devices[JJ][ZJ] || (this._devices[JJ][ZJ] = ZJ);
            for (const cJ of this._registeredManagers) {
              const eJ = new uJ(this._deviceInputSystem, JJ, ZJ);
              cJ._addDevice(eJ)
            }
          },
          eJ = (JJ, ZJ) => {
            this._devices[JJ]?.[ZJ] && delete this._devices[JJ][ZJ];
            for (const cJ of this._registeredManagers) cJ._removeDevice(JJ, ZJ)
          },
          sJ = (JJ, ZJ, cJ) => {
            if (cJ)
              for (const eJ of this._registeredManagers) eJ._onInputChanged(JJ, ZJ, cJ)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new dJ(cJ, eJ, sJ) : this._deviceInputSystem = new YJ(JJ, cJ, eJ, sJ)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class KJ {
      getDeviceSource(JJ, ZJ) {
        if (void 0 === ZJ) {
          if (void 0 === this._firstDevice[JJ]) return null;
          ZJ = this._firstDevice[JJ]
        }
        return this._devices[JJ] && void 0 !== this._devices[JJ][ZJ] ? this._devices[JJ][ZJ] : null
      }
      getDeviceSources(JJ) {
        return this._devices[JJ] ? this._devices[JJ].filter((JJ => !!JJ)) : []
      }
      constructor(JJ) {
        const ZJ = Object.keys(bJ).length / 2;
        this._devices = new Array(ZJ), this._firstDevice = new Array(ZJ), this._engine = JJ, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new OJ(JJ)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new WJ.e((JJ => {
          for (const ZJ of this._devices)
            if (ZJ)
              for (const cJ of ZJ) cJ && this.onDeviceConnectedObservable.notifyObserver(JJ, cJ)
        })), this.onDeviceDisconnectedObservable = new WJ.e, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = JJ.XM.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.XM.remove(this._onDisposeObserver)
      }
      _addDevice(JJ) {
        this._devices[JJ.deviceType] || (this._devices[JJ.deviceType] = []), this._devices[JJ.deviceType][JJ.deviceSlot] || (this._devices[JJ.deviceType][JJ.deviceSlot] = JJ, this._updateFirstDevices(JJ.deviceType)), this.onDeviceConnectedObservable.notifyObservers(JJ)
      }
      _removeDevice(JJ, ZJ) {
        const cJ = this._devices[JJ]?.[ZJ];
        this.onDeviceDisconnectedObservable.notifyObservers(cJ), this._devices[JJ]?.[ZJ] && delete this._devices[JJ][ZJ], this._updateFirstDevices(JJ)
      }
      _onInputChanged(JJ, ZJ, cJ) {
        this._devices[JJ]?.[ZJ]?.onInputChangedObservable.notifyObservers(cJ)
      }
      _updateFirstDevices(JJ) {
        switch (JJ) {
          case bJ.Keyboard:
          case bJ.Mouse:
            this._firstDevice[JJ] = 0;
            break;
          case bJ.Touch:
          case bJ.DualSense:
          case bJ.DualShock:
          case bJ.Xbox:
          case bJ.Switch:
          case bJ.Generic: {
            delete this._firstDevice[JJ];
            const ZJ = this._devices[JJ];
            if (ZJ)
              for (let cJ = 0; cJ < ZJ.length; cJ++)
                if (ZJ[cJ]) {
                  this._firstDevice[JJ] = cJ;
                  break
                } break
          }
        }
      }
    }
    var lJ = cJ(42141);
    class NJ {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get Rx() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(JJ) {
        this._singleClick = JJ
      }
      set Rx(JJ) {
        this._doubleClick = JJ
      }
      set hasSwiped(JJ) {
        this._hasSwiped = JJ
      }
      set ignore(JJ) {
        this._ignore = JJ
      }
    }
    class yJ {
      constructor(JJ) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new iJ.n(0, 0), this._previousStartingPointerPosition = new iJ.n(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = JJ || IJ.d.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(JJ) {
        return this._meshUnderPointerId[JJ] || null
      }
      get unTranslatedPointer() {
        return new iJ.n(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(JJ) {
        this._pointerX = JJ
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(JJ) {
        this._pointerY = JJ
      }
      _updatePointerPosition(JJ) {
        const ZJ = this._scene.TC().getInputElementClientRect();
        ZJ && (this._pointerX = JJ.clientX - ZJ.left, this._pointerY = JJ.clientY - ZJ.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(JJ, ZJ) {
        const cJ = this._scene,
          eJ = cJ.TC(),
          sJ = eJ.getInputElement();
        sJ && (sJ.tabIndex = eJ.canvasTabIndex, cJ.doNotHandleCursors || (sJ.style.cursor = cJ.defaultCursor)), this._setCursorAndPointerOverMesh(JJ, ZJ, cJ);
        for (const PJ of cJ._pointerMoveStage) {
          JJ = JJ || this._pickMove(ZJ);
          const cJ = !!JJ?.pickedMesh;
          JJ = PJ.action(this._unTranslatedPointerX, this._unTranslatedPointerY, JJ, cJ, sJ)
        }
        const nJ = ZJ.inputIndex >= EJ.MouseWheelX && ZJ.inputIndex <= EJ.MouseWheelZ ? LJ.c.POINTERWHEEL : LJ.c.POINTERMOVE;
        let WJ;
        cJ.onPointerMove && (JJ = JJ || this._pickMove(ZJ), cJ.onPointerMove(ZJ, JJ, nJ)), JJ ? (WJ = new LJ.f(nJ, ZJ, JJ), this._setRayOnPointerInfo(JJ, ZJ)) : (WJ = new LJ.f(nJ, ZJ, null, this), this._movePointerInfo = WJ), cJ.onPointerObservable.hasObservers() && cJ.onPointerObservable.notifyObservers(WJ, nJ)
      }
      _setRayOnPointerInfo(JJ, ZJ) {
        const cJ = this._scene;
        JJ && lJ.e._IsPickingAvailable && (JJ.ray || (JJ.ray = cJ.createPickingRay(ZJ.offsetX, ZJ.offsetY, iJ.e.Identity(), cJ.activeCamera)))
      }
      _addCameraPointerObserver(JJ, ZJ) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(JJ, ZJ)
      }
      _removeCameraPointerObserver(JJ) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(JJ)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(JJ, ZJ, cJ) {
        const eJ = this._scene,
          sJ = new LJ.e(cJ, ZJ, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return JJ && (sJ.originalPickingInfo = JJ, sJ.ray = JJ.ray, "xr-near" === ZJ.pointerType && JJ.originMesh && (sJ.nearInteractionPickingInfo = JJ)), eJ.onPrePointerObservable.notifyObservers(sJ, cJ), !!sJ.skipOnPointerObservable
      }
      _pickMove(JJ) {
        const ZJ = this._scene,
          cJ = ZJ.GR(this._unTranslatedPointerX, this._unTranslatedPointerY, ZJ.pointerMovePredicate, ZJ.pointerMoveFastCheck, ZJ.cameraToUseForPointers, ZJ.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(cJ, JJ, ZJ), cJ
      }
      _updateMeshUnderPointer() {
        const JJ = this._scene;
        if (!JJ.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || JJ.skipPointerMovePicking || !JJ.cameraToUseForPointers && !JJ.activeCamera) return;
        this._ensurePointerMovePredicate();
        const ZJ = this._pointerX,
          cJ = this._pointerY,
          eJ = this._unTranslatedPointerX,
          sJ = this._unTranslatedPointerY;
        for (const nJ of this._latestPointerMoveEvents.values()) this._pointerX = nJ.pointerX, this._pointerY = nJ.pointerY, this._unTranslatedPointerX = nJ.unTranslatedPointerX, this._unTranslatedPointerY = nJ.unTranslatedPointerY, this._pickMove(nJ.event);
        this._pointerX = ZJ, this._pointerY = cJ, this._unTranslatedPointerX = eJ, this._unTranslatedPointerY = sJ
      }
      _ensurePointerMovePredicate() {
        const JJ = this._scene;
        JJ.pointerMovePredicate || (JJ.pointerMovePredicate = ZJ => (ZJ._isPointerMovePickable ?? ZJ.Rg) && ZJ.isVisible && ZJ.isReady() && ZJ.isEnabled() && (ZJ.enablePointerMoveEvents || JJ.constantlyUpdateMeshUnderPointer || null !== ZJ._getActionManagerForTrigger()) && (!JJ.cameraToUseForPointers || 0 !== (JJ.cameraToUseForPointers.layerMask & ZJ.layerMask)))
      }
      _setCursorAndPointerOverMesh(JJ, ZJ, cJ) {
        const eJ = cJ.TC().getInputElement();
        if (JJ?.pickedMesh) {
          if (this.setPointerOverMesh(JJ.pickedMesh, ZJ.pointerId, JJ, ZJ), !cJ.doNotHandleCursors && eJ && this._pointerOverMesh) {
            const JJ = this._pointerOverMesh._getActionManagerForTrigger();
            JJ && JJ.hasPointerTriggers && (eJ.style.cursor = JJ.hoverCursor || cJ.hoverCursor)
          }
        } else this.setPointerOverMesh(null, ZJ.pointerId, JJ, ZJ)
      }
      simulatePointerMove(JJ, ZJ) {
        const cJ = new PointerEvent("pointermove", ZJ);
        cJ.inputIndex = EJ.Move, this._checkPrePointerObservable(JJ, cJ, LJ.c.POINTERMOVE) || this._processPointerMove(JJ, cJ)
      }
      simulatePointerDown(JJ, ZJ) {
        const cJ = new PointerEvent("pointerdown", ZJ);
        cJ.inputIndex = cJ.button + 2, this._checkPrePointerObservable(JJ, cJ, LJ.c.POINTERDOWN) || this._processPointerDown(JJ, cJ)
      }
      _processPointerDown(JJ, ZJ) {
        const cJ = this._scene;
        if (JJ?.pickedMesh) {
          this._pickedDownMesh = JJ.pickedMesh;
          const eJ = JJ.pickedMesh._getActionManagerForTrigger();
          if (eJ) {
            if (eJ.hasPickTriggers) switch (eJ.processTrigger(5, new CJ(JJ.pickedMesh, cJ.pointerX, cJ.pointerY, JJ.pickedMesh, ZJ, JJ)), ZJ.button) {
              case 0:
                eJ.processTrigger(2, new CJ(JJ.pickedMesh, cJ.pointerX, cJ.pointerY, JJ.pickedMesh, ZJ, JJ));
                break;
              case 1:
                eJ.processTrigger(4, new CJ(JJ.pickedMesh, cJ.pointerX, cJ.pointerY, JJ.pickedMesh, ZJ, JJ));
                break;
              case 2:
                eJ.processTrigger(3, new CJ(JJ.pickedMesh, cJ.pointerX, cJ.pointerY, JJ.pickedMesh, ZJ, JJ))
            }
            eJ.hasSpecificTrigger(8) && window.setTimeout((() => {
              const JJ = cJ.GR(this._unTranslatedPointerX, this._unTranslatedPointerY, (JJ => JJ.Rg && JJ.isVisible && JJ.isReady() && JJ.actionManager && JJ.actionManager.hasSpecificTrigger(8) && JJ === this._pickedDownMesh), !1, cJ.cameraToUseForPointers);
              JJ?.pickedMesh && eJ && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > yJ.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, eJ.processTrigger(8, CJ.CreateNew(JJ.pickedMesh, ZJ)))
            }), yJ.LongPressDelay)
          }
        } else
          for (const nJ of cJ._pointerDownStage) JJ = nJ.action(this._unTranslatedPointerX, this._unTranslatedPointerY, JJ, ZJ, !1);
        let eJ;
        const sJ = LJ.c.POINTERDOWN;
        JJ ? (cJ.onPointerDown && cJ.onPointerDown(ZJ, JJ, sJ), eJ = new LJ.f(sJ, ZJ, JJ), this._setRayOnPointerInfo(JJ, ZJ)) : eJ = new LJ.f(sJ, ZJ, null, this), cJ.onPointerObservable.hasObservers() && cJ.onPointerObservable.notifyObservers(eJ, sJ)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(JJ, ZJ, cJ) {
        const eJ = new PointerEvent("pointerup", ZJ);
        eJ.inputIndex = EJ.Move;
        const sJ = new NJ;
        cJ ? sJ.Rx = !0 : sJ.singleClick = !0, this._checkPrePointerObservable(JJ, eJ, LJ.c.POINTERUP) || this._processPointerUp(JJ, eJ, sJ)
      }
      _processPointerUp(JJ, ZJ, cJ) {
        const eJ = this._scene;
        if (JJ?.pickedMesh) {
          if (this._pickedUpMesh = JJ.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (eJ.onPointerPick && eJ.onPointerPick(ZJ, JJ), cJ.singleClick && !cJ.ignore && eJ.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const cJ = LJ.c.POINTERPICK,
              sJ = new LJ.f(cJ, ZJ, JJ);
            this._setRayOnPointerInfo(JJ, ZJ), eJ.onPointerObservable.notifyObservers(sJ, cJ)
          }
          const sJ = JJ.pickedMesh._getActionManagerForTrigger();
          if (sJ && !cJ.ignore) {
            sJ.processTrigger(7, CJ.CreateNew(JJ.pickedMesh, ZJ, JJ)), !cJ.hasSwiped && cJ.singleClick && sJ.processTrigger(1, CJ.CreateNew(JJ.pickedMesh, ZJ, JJ));
            const eJ = JJ.pickedMesh._getActionManagerForTrigger(6);
            cJ.Rx && eJ && eJ.processTrigger(6, CJ.CreateNew(JJ.pickedMesh, ZJ, JJ))
          }
        } else if (!cJ.ignore)
          for (const sJ of eJ._pointerUpStage) JJ = sJ.action(this._unTranslatedPointerX, this._unTranslatedPointerY, JJ, ZJ, cJ.Rx);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const JJ = this._pickedDownMesh._getActionManagerForTrigger(16);
          JJ && JJ.processTrigger(16, CJ.CreateNew(this._pickedDownMesh, ZJ))
        }
        if (!cJ.ignore) {
          const sJ = new LJ.f(LJ.c.POINTERUP, ZJ, JJ);
          if (this._setRayOnPointerInfo(JJ, ZJ), eJ.onPointerObservable.notifyObservers(sJ, LJ.c.POINTERUP), eJ.onPointerUp && eJ.onPointerUp(ZJ, JJ, LJ.c.POINTERUP), !cJ.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let sJ = 0;
            if (cJ.singleClick ? sJ = LJ.c.POINTERTAP : cJ.Rx && (sJ = LJ.c.POINTERDOUBLETAP), sJ) {
              const cJ = new LJ.f(sJ, ZJ, JJ);
              eJ.onPointerObservable.hasObservers() && eJ.onPointerObservable.hasSpecificMask(sJ) && eJ.onPointerObservable.notifyObservers(cJ, sJ)
            }
          }
        }
      }
      isPointerCaptured() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[JJ]
      }
      attachControl() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const sJ = this._scene,
          nJ = sJ.TC();
        eJ || (eJ = nJ.getInputElement()), this._alreadyAttached && this.detachControl(), eJ && (this._alreadyAttachedTo = eJ), this._deviceSourceManager = new KJ(nJ), this._initActionManager = JJ => {
          if (!this._meshPickProceed) {
            const ZJ = sJ.skipPointerUpPicking || 0 === sJ._registeredActions && !this._checkForPicking() && !sJ.onPointerUp ? null : sJ.GR(this._unTranslatedPointerX, this._unTranslatedPointerY, sJ.pointerUpPredicate, sJ.pointerUpFastCheck, sJ.cameraToUseForPointers, sJ.pointerUpTrianglePredicate);
            this._currentPickResult = ZJ, ZJ && (JJ = ZJ.hit && ZJ.pickedMesh ? ZJ.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return JJ
        }, this._delayedSimpleClick = (JJ, ZJ, cJ) => {
          if ((Date.now() - this._previousStartingPointerTime > yJ.DoubleClickDelay && !this._doubleClickOccured || JJ !== this._previousButtonPressed) && (this._doubleClickOccured = !1, ZJ.singleClick = !0, ZJ.ignore = !1, this._delayedClicks[JJ])) {
            const ZJ = this._delayedClicks[JJ].evt,
              cJ = LJ.c.POINTERTAP,
              eJ = new LJ.f(cJ, ZJ, this._currentPickResult);
            sJ.onPointerObservable.hasObservers() && sJ.onPointerObservable.hasSpecificMask(cJ) && sJ.onPointerObservable.notifyObservers(eJ, cJ), this._delayedClicks[JJ] = null
          }
        }, this._initClickEvent = (JJ, ZJ, cJ, eJ) => {
          const sJ = new NJ;
          this._currentPickResult = null;
          let nJ = null,
            WJ = JJ.hasSpecificMask(LJ.c.POINTERPICK) || ZJ.hasSpecificMask(LJ.c.POINTERPICK) || JJ.hasSpecificMask(LJ.c.POINTERTAP) || ZJ.hasSpecificMask(LJ.c.POINTERTAP) || JJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP) || ZJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP);
          !WJ && AJ && (nJ = this._initActionManager(nJ, sJ), nJ && (WJ = nJ.hasPickTriggers));
          let PJ = !1;
          if (WJ = WJ && !this._isMultiTouchGesture, WJ) {
            const WJ = cJ.button;
            if (sJ.hasSwiped = this._isPointerSwiping(), !sJ.hasSwiped) {
              let xJ = !yJ.ExclusiveDoubleClickMode;
              if (xJ || (xJ = !JJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP) && !ZJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP), xJ && !AJ.HasSpecificTrigger(6) && (nJ = this._initActionManager(nJ, sJ), nJ && (xJ = !nJ.hasSpecificTrigger(6)))), xJ)(Date.now() - this._previousStartingPointerTime > yJ.DoubleClickDelay || WJ !== this._previousButtonPressed) && (sJ.singleClick = !0, eJ(sJ, this._currentPickResult), PJ = !0);
              else {
                const JJ = {
                  evt: cJ,
                  clickInfo: sJ,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, WJ, sJ, eJ), yJ.DoubleClickDelay)
                };
                this._delayedClicks[WJ] = JJ
              }
              let FJ = JJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP) || ZJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP);
              !FJ && AJ.HasSpecificTrigger(6) && (nJ = this._initActionManager(nJ, sJ), nJ && (FJ = nJ.hasSpecificTrigger(6))), FJ && (WJ === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < yJ.DoubleClickDelay && !this._doubleClickOccured ? (sJ.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = WJ, yJ.ExclusiveDoubleClickMode ? (this._delayedClicks[WJ] && (clearTimeout(this._delayedClicks[WJ]?.timeoutId), this._delayedClicks[WJ] = null), eJ(sJ, this._previousPickResult)) : eJ(sJ, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, sJ.Rx = !0, sJ.ignore = !1, yJ.ExclusiveDoubleClickMode && this._delayedClicks[WJ] && (clearTimeout(this._delayedClicks[WJ]?.timeoutId), this._delayedClicks[WJ] = null), eJ(sJ, this._currentPickResult)), PJ = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = WJ))
            }
          }
          PJ || eJ(sJ, this._currentPickResult)
        }, this._onPointerMove = JJ => {
          if (this._updatePointerPosition(JJ), this._latestPointerMoveEvents.set(JJ.pointerId, {
              event: JJ,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > yJ.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > yJ.DragMovementThreshold), nJ.isPointerLock && nJ._verifyPointerLock(), this._checkPrePointerObservable(null, JJ, JJ.inputIndex >= EJ.MouseWheelX && JJ.inputIndex <= EJ.MouseWheelZ ? LJ.c.POINTERWHEEL : LJ.c.POINTERMOVE)) return;
          if (!sJ.cameraToUseForPointers && !sJ.activeCamera) return;
          if (sJ.skipPointerMovePicking) return void this._processPointerMove(new RJ.b, JJ);
          this._ensurePointerMovePredicate();
          const ZJ = sJ._registeredActions > 0 || sJ.constantlyUpdateMeshUnderPointer ? this._pickMove(JJ) : null;
          this._processPointerMove(ZJ, JJ)
        }, this._onPointerDown = JJ => {
          const ZJ = this._activePointerIds.indexOf(-1);
          if (-1 === ZJ ? this._activePointerIds.push(JJ.pointerId) : this._activePointerIds[ZJ] = JJ.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, yJ.ExclusiveDoubleClickMode)
            for (let eJ = 0; eJ < this._delayedClicks.length; eJ++)
              if (this._delayedClicks[eJ])
                if (JJ.button === eJ) clearTimeout(this._delayedClicks[eJ]?.timeoutId);
                else {
                  const JJ = this._delayedClicks[eJ].clickInfo;
                  this._doubleClickOccured = !1, JJ.singleClick = !0, JJ.ignore = !1;
                  const ZJ = this._delayedClicks[eJ].evt,
                    cJ = LJ.c.POINTERTAP,
                    nJ = new LJ.f(cJ, ZJ, this._currentPickResult);
                  sJ.onPointerObservable.hasObservers() && sJ.onPointerObservable.hasSpecificMask(cJ) && sJ.onPointerObservable.notifyObservers(nJ, cJ), this._delayedClicks[eJ] = null
                } if (this._updatePointerPosition(JJ), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = JJ.button), sJ.preventDefaultOnPointerDown && eJ && (JJ.preventDefault(), eJ.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, JJ, LJ.c.POINTERDOWN)) return;
          if (!sJ.cameraToUseForPointers && !sJ.activeCamera) return;
          let cJ;
          this._pointerCaptures[JJ.pointerId] = !0, sJ.pointerDownPredicate || (sJ.pointerDownPredicate = JJ => JJ.Rg && JJ.isVisible && JJ.isReady() && JJ.isEnabled() && (!sJ.cameraToUseForPointers || 0 !== (sJ.cameraToUseForPointers.layerMask & JJ.layerMask))), this._pickedDownMesh = null, cJ = sJ.skipPointerDownPicking || 0 === sJ._registeredActions && !this._checkForPicking() && !sJ.onPointerDown ? new RJ.b : sJ.GR(this._unTranslatedPointerX, this._unTranslatedPointerY, sJ.pointerDownPredicate, sJ.pointerDownFastCheck, sJ.cameraToUseForPointers, sJ.pointerDownTrianglePredicate), this._processPointerDown(cJ, JJ)
        }, this._onPointerUp = JJ => {
          const ZJ = this._activePointerIds.indexOf(JJ.pointerId); - 1 !== ZJ && (this._activePointerIds[ZJ] = -1, this._activePointerIdsCount--, "touch" === JJ.pointerType && this._latestPointerMoveEvents.delete(JJ.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(JJ), sJ.preventDefaultOnPointerUp && eJ && (JJ.preventDefault(), eJ.focus()), this._initClickEvent(sJ.onPrePointerObservable, sJ.onPointerObservable, JJ, ((ZJ, cJ) => {
            if (sJ.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !ZJ.ignore)) {
              if (this._checkPrePointerObservable(null, JJ, LJ.c.POINTERUP)) return this._swipeButtonPressed === JJ.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === JJ.buttons && (this._pointerCaptures[JJ.pointerId] = !1));
              ZJ.hasSwiped || (ZJ.singleClick && sJ.onPrePointerObservable.hasSpecificMask(LJ.c.POINTERTAP) && this._checkPrePointerObservable(null, JJ, LJ.c.POINTERTAP) && (this._skipPointerTap = !0), ZJ.Rx && sJ.onPrePointerObservable.hasSpecificMask(LJ.c.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, JJ, LJ.c.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[JJ.pointerId] ? (0 === JJ.buttons && (this._pointerCaptures[JJ.pointerId] = !1), (sJ.cameraToUseForPointers || sJ.activeCamera) && (sJ.pointerUpPredicate || (sJ.pointerUpPredicate = JJ => JJ.Rg && JJ.isVisible && JJ.isReady() && JJ.isEnabled() && (!sJ.cameraToUseForPointers || 0 !== (sJ.cameraToUseForPointers.layerMask & JJ.layerMask))), !this._meshPickProceed && (AJ && AJ.HasTriggers || this._checkForPicking() || sJ.onPointerUp) && this._initActionManager(null, ZJ), cJ || (cJ = this._currentPickResult), this._processPointerUp(cJ, JJ, ZJ), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === JJ.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === JJ.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = JJ => {
          const ZJ = VJ.d.KEYDOWN;
          if (sJ.onPreKeyboardObservable.hasObservers()) {
            const cJ = new VJ.g(ZJ, JJ);
            if (sJ.onPreKeyboardObservable.notifyObservers(cJ, ZJ), cJ.skipOnKeyboardObservable) return
          }
          if (sJ.onKeyboardObservable.hasObservers()) {
            const cJ = new VJ.k(ZJ, JJ);
            sJ.onKeyboardObservable.notifyObservers(cJ, ZJ)
          }
          sJ.actionManager && sJ.actionManager.processTrigger(14, CJ.CreateNewFromScene(sJ, JJ))
        }, this._onKeyUp = JJ => {
          const ZJ = VJ.d.KEYUP;
          if (sJ.onPreKeyboardObservable.hasObservers()) {
            const cJ = new VJ.g(ZJ, JJ);
            if (sJ.onPreKeyboardObservable.notifyObservers(cJ, ZJ), cJ.skipOnKeyboardObservable) return
          }
          if (sJ.onKeyboardObservable.hasObservers()) {
            const cJ = new VJ.k(ZJ, JJ);
            sJ.onKeyboardObservable.notifyObservers(cJ, ZJ)
          }
          sJ.actionManager && sJ.actionManager.processTrigger(15, CJ.CreateNewFromScene(sJ, JJ))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((eJ => {
          eJ.deviceType === bJ.Mouse ? eJ.onInputChangedObservable.add((sJ => {
            this._originMouseEvent = sJ, sJ.inputIndex === EJ.LeftClick || sJ.inputIndex === EJ.MiddleClick || sJ.inputIndex === EJ.RightClick || sJ.inputIndex === EJ.BrowserBack || sJ.inputIndex === EJ.BrowserForward ? ZJ && 1 === eJ.getInput(sJ.inputIndex) ? this._onPointerDown(sJ) : JJ && 0 === eJ.getInput(sJ.inputIndex) && this._onPointerUp(sJ) : cJ && (sJ.inputIndex === EJ.Move ? this._onPointerMove(sJ) : sJ.inputIndex !== EJ.MouseWheelX && sJ.inputIndex !== EJ.MouseWheelY && sJ.inputIndex !== EJ.MouseWheelZ || this._onPointerMove(sJ))
          })) : eJ.deviceType === bJ.Touch ? eJ.onInputChangedObservable.add((sJ => {
            sJ.inputIndex === EJ.LeftClick && (ZJ && 1 === eJ.getInput(sJ.inputIndex) ? (this._onPointerDown(sJ), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : JJ && 0 === eJ.getInput(sJ.inputIndex) && (this._onPointerUp(sJ), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), cJ && sJ.inputIndex === EJ.Move && this._onPointerMove(sJ)
          })) : eJ.deviceType === bJ.Keyboard && eJ.onInputChangedObservable.add((JJ => {
            "keydown" === JJ.type ? this._onKeyDown(JJ) : "keyup" === JJ.type && this._onKeyUp(JJ)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[ZJ] === JJ && (!JJ || !JJ._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const sJ = this._meshUnderPointerId[ZJ];
        let nJ;
        sJ && (nJ = sJ._getActionManagerForTrigger(10), nJ && nJ.processTrigger(10, new CJ(sJ, this._pointerX, this._pointerY, JJ, eJ, {
          pointerId: ZJ
        }))), JJ ? (this._meshUnderPointerId[ZJ] = JJ, this._pointerOverMesh = JJ, nJ = JJ._getActionManagerForTrigger(9), nJ && nJ.processTrigger(9, new CJ(JJ, this._pointerX, this._pointerY, JJ, eJ, {
          pointerId: ZJ,
          pickResult: cJ
        }))) : (delete this._meshUnderPointerId[ZJ], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: JJ,
          pointerId: ZJ
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(JJ) {
        this._pointerOverMesh === JJ && (this._pointerOverMesh = null), this._pickedDownMesh === JJ && (this._pickedDownMesh = null), this._pickedUpMesh === JJ && (this._pickedUpMesh = null);
        for (const ZJ in this._meshUnderPointerId) this._meshUnderPointerId[ZJ] === JJ && delete this._meshUnderPointerId[ZJ]
      }
    }
    yJ.DragMovementThreshold = 10, yJ.LongPressDelay = 500, yJ.DoubleClickDelay = 300, yJ.ExclusiveDoubleClickMode = !1;
    var DJ = cJ(41908),
      BJ = cJ(38702),
      rJ = cJ(39259);
    class mJ {
      static get UniqueId() {
        const JJ = this._UniqueIdCounter;
        return this._UniqueIdCounter++, JJ
      }
    }
    mJ._UniqueIdCounter = 1;
    var fJ = cJ(41988),
      XJ = cJ(42145),
      UJ = cJ(38590);
    class TJ {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var oJ, JZ, ZZ, cZ, eZ, sZ, nZ, WZ, PZ, xZ, FZ, iZ, hZ, SZ, RZ, CZ, tZ, gZ, pZ, qZ, jZ, IZ, wZ, LZ, AZ, bZ, EZ, HZ, aZ, vZ, zZ, QZ, VZ, GZ, kZ, dZ, MZ, YZ, uZ, OZ, KZ, lZ, NZ, yZ, DZ, BZ, rZ, mZ, fZ, XZ, UZ, TZ, oZ, Jc = cJ(40256),
      Zc = cJ(38627);
    const cc = new iJ.r,
      ec = new iJ.r;
    var sc;
    ! function(JJ) {
      JJ[JJ.BackwardCompatible = 0] = "BackwardCompatible", JJ[JJ.Intermediate = 1] = "Intermediate", JJ[JJ.Aggressive = 2] = "Aggressive"
    }(sc || (sc = {}));
    class nc {
      static DefaultMaterialFactory(JJ) {
        throw (0, wJ.h)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, wJ.h)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(JJ) {
        JJ !== this._clearColor && (this._clearColor = JJ, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(JJ) {
        if (JJ !== this._performancePriority) {
          switch (this._performancePriority = JJ, JJ) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(JJ)
        }
      }
      set forceWireframe(JJ) {
        this._forceWireframe !== JJ && (this._forceWireframe = JJ, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(JJ) {
        this._skipFrustumClipping !== JJ && (this._skipFrustumClipping = JJ)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(JJ) {
        this._forcePointsCloud !== JJ && (this._forcePointsCloud = JJ, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(JJ) {
        this._environmentTexture !== JJ && (this._environmentTexture = JJ, this.onEnvironmentTextureChangedObservable.notifyObservers(JJ), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let JJ = [];
        JJ = JJ.concat(this.meshes), JJ = JJ.concat(this.lights), JJ = JJ.concat(this.cameras), JJ = JJ.concat(this.transformNodes);
        for (const ZJ of this.skeletons) JJ = JJ.concat(ZJ.bones);
        return JJ
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(JJ) {
        this._animationPropertiesOverride = JJ
      }
      set onDispose(JJ) {
        this._onDisposeObserver && this.XM.remove(this._onDisposeObserver), this._onDisposeObserver = this.XM.add(JJ)
      }
      set beforeRender(JJ) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), JJ && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(JJ))
      }
      set afterRender(JJ) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), JJ && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(JJ))
      }
      set beforeCameraRender(JJ) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(JJ)
      }
      set afterCameraRender(JJ) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(JJ)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(JJ) {
        this._pointerPickingConfiguration.pointerDownPredicate = JJ
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(JJ) {
        this._pointerPickingConfiguration.pointerUpPredicate = JJ
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(JJ) {
        this._pointerPickingConfiguration.pointerMovePredicate = JJ
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(JJ) {
        this._pointerPickingConfiguration.pointerDownFastCheck = JJ
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(JJ) {
        this._pointerPickingConfiguration.pointerUpFastCheck = JJ
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(JJ) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = JJ
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(JJ) {
        this._pointerPickingConfiguration.skipPointerMovePicking = JJ
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(JJ) {
        this._pointerPickingConfiguration.skipPointerDownPicking = JJ
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(JJ) {
        this._pointerPickingConfiguration.skipPointerUpPicking = JJ
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return yJ.DragMovementThreshold
      }
      static set DragMovementThreshold(JJ) {
        yJ.DragMovementThreshold = JJ
      }
      static get LongPressDelay() {
        return yJ.LongPressDelay
      }
      static set LongPressDelay(JJ) {
        yJ.LongPressDelay = JJ
      }
      static get DoubleClickDelay() {
        return yJ.DoubleClickDelay
      }
      static set DoubleClickDelay(JJ) {
        yJ.DoubleClickDelay = JJ
      }
      static get ExclusiveDoubleClickMode() {
        return yJ.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(JJ) {
        yJ.ExclusiveDoubleClickMode = JJ
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? iJ.o.ZeroReadOnly
      }
      bindEyePosition(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = this._eyePosition,
          sJ = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          nJ = this.floatingOriginOffset,
          WJ = cc.set(eJ.x, eJ.y, eJ.z, sJ ? -1 : 1),
          PJ = WJ.subtractFromFloatsToRef(nJ.x, nJ.y, nJ.z, 0, ec);
        return JJ && (cJ ? JJ.setFloat3(ZJ, PJ.x, PJ.y, PJ.z) : JJ.setVector4(ZJ, PJ)), WJ
      }
      finalizeSceneUbo() {
        const JJ = this.getSceneUniformBuffer(),
          ZJ = this.bindEyePosition(null),
          cJ = this.floatingOriginOffset;
        return JJ.updateFloat4("vEyePosition", ZJ.x - cJ.x, ZJ.y - cJ.y, ZJ.z - cJ.z, ZJ.w), JJ.update(), JJ
      }
      set useRightHandedSystem(JJ) {
        this._useRightHandedSystem !== JJ && (this._useRightHandedSystem = JJ, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(JJ) {
        this._currentStepId = JJ
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(JJ) {
        this._fogEnabled !== JJ && (this._fogEnabled = JJ, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(JJ) {
        this._fogMode !== JJ && (this._fogMode = JJ, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(JJ) {
        this._shadowsEnabled !== JJ && (this._shadowsEnabled = JJ, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(JJ) {
        this._lightsEnabled !== JJ && (this._lightsEnabled = JJ, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(JJ) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), JJ && (this._unObserveActiveCameras = (0, UJ.i)(JJ, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = JJ
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(JJ) {
        JJ !== this._activeCamera && (this._activeCamera = JJ, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return nc.DefaultMaterialFactory !== nc._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = nc.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(JJ) {
        this._defaultMaterial = JJ
      }
      set texturesEnabled(JJ) {
        this._texturesEnabled !== JJ && (this._texturesEnabled = JJ, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(JJ) {
        if (this._frameGraph) return this._frameGraph = JJ, void(JJ || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = JJ, JJ && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(JJ) {
        this._skeletonsEnabled !== JJ && (this._skeletonsEnabled = JJ, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = nc.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const JJ of this._transientComponents) JJ.register();
          this._transientComponents.length = 0
        }
      }
      aeJ(JJ) {
        this._components.push(JJ), this._transientComponents.push(JJ);
        const ZJ = JJ;
        ZJ.addFromContainer && ZJ.serialize && this._serializableComponents.push(ZJ)
      }
      _getComponent(JJ) {
        for (const ZJ of this._components)
          if (ZJ.name === JJ) return ZJ;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(JJ, ZJ) {
        this._inputManager = new yJ(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new BJ.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new WJ.e, this.ambientColor = new BJ.b(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new WJ.e, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.ZH = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.XM = new WJ.e, this._onDisposeObserver = null, this.onBeforeRenderObservable = new WJ.e, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new WJ.e, this.onAfterRenderCameraObservable = new WJ.e, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new WJ.e, this.onAfterAnimationsObservable = new WJ.e, this.onBeforeDrawPhaseObservable = new WJ.e, this.onAfterDrawPhaseObservable = new WJ.e, this.onReadyObservable = new WJ.e, this.onBeforeCameraRenderObservable = new WJ.e, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new WJ.e, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new WJ.e, this.onAfterActiveMeshesEvaluationObservable = new WJ.e, this.onBeforeParticlesRenderingObservable = new WJ.e, this.onAfterParticlesRenderingObservable = new WJ.e, this.onDataLoadedObservable = new WJ.e, this.onNewCameraAddedObservable = new WJ.e, this.onCameraRemovedObservable = new WJ.e, this.onNewLightAddedObservable = new WJ.e, this.onLightRemovedObservable = new WJ.e, this.onNewGeometryAddedObservable = new WJ.e, this.onGeometryRemovedObservable = new WJ.e, this.onNewTransformNodeAddedObservable = new WJ.e, this.onTransformNodeRemovedObservable = new WJ.e, this.onNewMeshAddedObservable = new WJ.e, this.onMeshRemovedObservable = new WJ.e, this.onNewSkeletonAddedObservable = new WJ.e, this.onSkeletonRemovedObservable = new WJ.e, this.onNewParticleSystemAddedObservable = new WJ.e, this.onParticleSystemRemovedObservable = new WJ.e, this.onNewAnimationGroupAddedObservable = new WJ.e, this.onAnimationGroupRemovedObservable = new WJ.e, this.onNewMaterialAddedObservable = new WJ.e, this.onNewMultiMaterialAddedObservable = new WJ.e, this.onMaterialRemovedObservable = new WJ.e, this.onMultiMaterialRemovedObservable = new WJ.e, this.onNewTextureAddedObservable = new WJ.e, this.onTextureRemovedObservable = new WJ.e, this.onNewFrameGraphAddedObservable = new WJ.e, this.onFrameGraphRemovedObservable = new WJ.e, this.onNewObjectRendererAddedObservable = new WJ.e, this.onObjectRendererRemovedObservable = new WJ.e, this.onNewPostProcessAddedObservable = new WJ.e, this.onPostProcessRemovedObservable = new WJ.e, this.onNewEffectLayerAddedObservable = new WJ.e, this.onEffectLayerRemovedObservable = new WJ.e, this.onBeforeRenderTargetsRenderObservable = new WJ.e, this.onAfterRenderTargetsRenderObservable = new WJ.e, this.onBeforeStepObservable = new WJ.e, this.onAfterStepObservable = new WJ.e, this.onActiveCameraChanged = new WJ.e, this.onActiveCamerasChanged = new WJ.e, this.onBeforeRenderingGroupObservable = new WJ.e, this.onAfterRenderingGroupObservable = new WJ.e, this.onMeshImportedObservable = new WJ.e, this.onAnimationFileImportedObservable = new WJ.e, this.onEnvironmentTextureChangedObservable = new WJ.e, this.onMeshUnderPointerUpdatedObservable = new WJ.e, this._registeredForLateAnimationBindings = new PJ.d(256), this._pointerPickingConfiguration = new TJ, this.onPrePointerObservable = new WJ.e, this.onPointerObservable = new WJ.e, this.onPreKeyboardObservable = new WJ.e, this.onKeyboardObservable = new WJ.e, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = nc.FOGMODE_NONE, this.fogColor = new BJ.b(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.oN = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new iJ.o(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new PJ.d(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new DJ.c, this._activeIndices = new DJ.c, this._activeParticles = new DJ.c, this._activeBones = new DJ.c, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new PJ.e(256), this._processedMaterials = new PJ.e(256), this._renderTargets = new PJ.d(256), this._materialsRenderTargets = new PJ.d(256), this._activeParticleSystems = new PJ.e(256), this._activeSkeletons = new PJ.d(32), this._softwareSkinnedMeshes = new PJ.d(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = iJ.e.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = qJ.h.Create(), this._beforeClearStage = qJ.h.Create(), this._beforeRenderTargetClearStage = qJ.h.Create(), this._gatherRenderTargetsStage = qJ.h.Create(), this._gatherActiveCameraRenderTargetsStage = qJ.h.Create(), this._isReadyForMeshStage = qJ.h.Create(), this._beforeEvaluateActiveMeshStage = qJ.h.Create(), this._evaluateSubMeshStage = qJ.h.Create(), this._preActiveMeshStage = qJ.h.Create(), this._cameraDrawRenderTargetStage = qJ.h.Create(), this._beforeCameraDrawStage = qJ.h.Create(), this._beforeRenderTargetDrawStage = qJ.h.Create(), this._beforeRenderingGroupDrawStage = qJ.h.Create(), this._beforeRenderingMeshStage = qJ.h.Create(), this._afterRenderingMeshStage = qJ.h.Create(), this._afterRenderingGroupDrawStage = qJ.h.Create(), this._afterCameraDrawStage = qJ.h.Create(), this._afterCameraPostProcessStage = qJ.h.Create(), this._afterRenderTargetDrawStage = qJ.h.Create(), this._afterRenderTargetPostProcessStage = qJ.h.Create(), this._afterRenderStage = qJ.h.Create(), this._pointerMoveStage = qJ.h.Create(), this._pointerDownStage = qJ.h.Create(), this._pointerUpStage = qJ.h.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new WJ.e, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const cJ = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...ZJ
        };
        this.defaultCameraLayerMask = cJ.defaultCameraLayerMask, this.defaultRenderableLayerMask = cJ.defaultRenderableLayerMask, JJ = this._engine = JJ || IJ.d.LastCreatedEngine, cJ.virtual ? JJ._virtualScenes.push(this) : (IJ.d._LastCreatedScene = this, JJ.scenes.push(this)), (JJ.getCreationOptions().useLargeWorldRendering || ZJ?.useFloatingOrigin) && ((0, gJ.e)(), this._floatingOriginScene = this, gJ.d.rM = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new pJ.e(this), tJ.c && (this.postProcessManager = new tJ.c(this)), (0, jJ.m)() && this.attachControl(), this._createUbo(), hJ.e && (this._imageProcessingConfiguration = new hJ.e), this.setDefaultCandidateProviders(), cJ.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = cJ.useMaterialMeshMap, this.useClonedMeshMap = cJ.useClonedMeshMap, ZJ && ZJ.virtual || JJ.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(JJ) {
        return this._defaultSubMeshCandidates.data = JJ.TE, this._defaultSubMeshCandidates.length = JJ.TE.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = JJ => this._getDefaultSubMeshCandidates(JJ), this.getIntersectingSubMeshCandidates = (JJ, ZJ) => this._getDefaultSubMeshCandidates(JJ), this.getCollidingSubMeshCandidates = (JJ, ZJ) => this._getDefaultSubMeshCandidates(JJ)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(JJ) {
        this._inputManager.pointerX = JJ
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(JJ) {
        this._inputManager.pointerY = JJ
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
      isCachedMaterialInvalid(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== ZJ || this._cachedMaterial !== JJ || this._cachedVisibility !== cJ
      }
      TC() {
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
      simulatePointerMove(JJ, ZJ) {
        return this._inputManager.simulatePointerMove(JJ, ZJ), this
      }
      simulatePointerDown(JJ, ZJ) {
        return this._inputManager.simulatePointerDown(JJ, ZJ), this
      }
      simulatePointerUp(JJ, ZJ, cJ) {
        return this._inputManager.simulatePointerUp(JJ, ZJ, cJ), this
      }
      isPointerCaptured() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(JJ)
      }
      attachControl() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(JJ, ZJ, cJ)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let JJ, ZJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const cJ = this.TC(),
          eJ = cJ.currentRenderPassId;
        cJ.currentRenderPassId = this.activeCamera?.renderPassId ?? eJ;
        let sJ = !0;
        for (this._pendingData.length > 0 && (sJ = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && sJ && (sJ = this.depthPeelingRenderer.isReady()), ZJ && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), JJ = 0; JJ < this.meshes.length; JJ++) {
          const eJ = this.meshes[JJ];
          if (!eJ.TE || 0 === eJ.TE.length) continue;
          if (!eJ.isReady(!0)) {
            sJ = !1;
            continue
          }
          const nJ = eJ.hasThinInstances || "InstancedMesh" === eJ.getClassName() || "InstancedLinesMesh" === eJ.getClassName() || cJ.getCaps().instancedArrays && eJ.instances.length > 0;
          for (let JJ = 0, ZJ = this._isReadyForMeshStage; JJ < ZJ.length; JJ++) {
            ZJ[JJ].action(eJ, nJ) || (sJ = !1)
          }
          if (!ZJ) continue;
          const WJ = eJ.material || this.defaultMaterial;
          if (WJ)
            if (WJ._storeEffectOnSubMeshes)
              for (const JJ of eJ.TE) {
                const ZJ = JJ.et();
                ZJ && ZJ.hasRenderTargetTextures && null != ZJ.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(ZJ) && (this._processedMaterials.push(ZJ), this._materialsRenderTargets.concatWithNoDuplicate(ZJ.getRenderTargetTextures()))
              } else WJ.hasRenderTargetTextures && null != WJ.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(WJ) && (this._processedMaterials.push(WJ), this._materialsRenderTargets.concatWithNoDuplicate(WJ.getRenderTargetTextures()))
        }
        if (ZJ) {
          for (JJ = 0; JJ < this._materialsRenderTargets.length; ++JJ) {
            this._materialsRenderTargets.data[JJ].isReadyForRendering() || (sJ = !1)
          }
          for (JJ = 0; JJ < this.customRenderTargets.length; ++JJ) {
            this.customRenderTargets[JJ].isReadyForRendering() || (sJ = !1)
          }
        }
        for (JJ = 0; JJ < this.geometries.length; JJ++) {
          2 === this.geometries[JJ].delayLoadState && (sJ = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const nJ of this.activeCameras) nJ.isReady(!0) || (sJ = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (sJ = !1));
        for (const nJ of this.ZH) nJ.isReady() || (sJ = !1);
        if (this.proceduralTexturesEnabled)
          for (const nJ of this.proceduralTextures) nJ.isReady() || (sJ = !1);
        if (this.layers)
          for (const nJ of this.layers) nJ.isReady() || (sJ = !1);
        if (this.effectLayers)
          for (const nJ of this.effectLayers) nJ.isLayerReady() || (sJ = !1);
        for (const nJ of this._isReadyChecks) nJ.isReady() || (sJ = !1);
        return cJ.areAllEffectsReady() || (sJ = !1), cJ.currentRenderPassId = eJ, sJ
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(JJ) {
        this.onBeforeRenderObservable.add(JJ)
      }
      unregisterBeforeRender(JJ) {
        this.onBeforeRenderObservable.removeCallback(JJ)
      }
      registerAfterRender(JJ) {
        this.onAfterRenderObservable.add(JJ)
      }
      unregisterAfterRender(JJ) {
        this.onAfterRenderObservable.removeCallback(JJ)
      }
      _executeOnceBeforeRender(JJ) {
        const ZJ = () => {
          JJ(), setTimeout((() => {
            this.unregisterBeforeRender(ZJ)
          }))
        };
        this.registerBeforeRender(ZJ)
      }
      executeOnceBeforeRender(JJ, ZJ) {
        void 0 !== ZJ ? setTimeout((() => {
          this._executeOnceBeforeRender(JJ)
        }), ZJ) : this._executeOnceBeforeRender(JJ)
      }
      addPendingData(JJ) {
        this._pendingData.push(JJ)
      }
      removePendingData(JJ) {
        const ZJ = this.isLoading,
          cJ = this._pendingData.indexOf(JJ); - 1 !== cJ && this._pendingData.splice(cJ, 1), ZJ && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(JJ) {
        -1 === this._isReadyChecks.indexOf(JJ) && this._isReadyChecks.push(JJ)
      }
      removeIsReadyCheck(JJ) {
        const ZJ = this._isReadyChecks.indexOf(JJ); - 1 !== ZJ && this._isReadyChecks.splice(ZJ, 1)
      }
      executeWhenReady(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(JJ), null === this._executeWhenReadyTimeoutId && this._checkIsReady(ZJ)
      }
      async whenReadyAsync() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((ZJ => {
          this.executeWhenReady((() => {
            ZJ()
          }), JJ)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = nJ.b.Now;
        else if (this.onReadyTimeoutDuration > 0 && nJ.b.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(JJ)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(JJ)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = nJ.b.Now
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
      setTransformMatrix(JJ, ZJ, cJ, eJ) {
        this._multiviewSceneUboIsActive = !!(cJ && eJ && this._multiviewSceneUbo), this._viewUpdateFlag === JJ.updateFlag && this._projectionUpdateFlag === ZJ.updateFlag || (this._viewUpdateFlag = JJ.updateFlag, this._projectionUpdateFlag = ZJ.updateFlag, this._viewMatrix = JJ, this._projectionMatrix = ZJ, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new iJ.e), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? rJ.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = rJ.e.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(cJ, eJ) : this._sceneUbo.useUbo && (this._sceneUbo.pJJ("viewProjection", this._transformMatrix), this._sceneUbo.pJJ("view", this._viewMatrix), this._sceneUbo.pJJ("projection", this._projectionMatrix), this._sceneUbo.pJJ("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(JJ, ZJ) {
        const cJ = "boolean" === typeof ZJ ? ZJ : ZJ?.trackUBOsInFrame,
          eJ = new SJ.c(this._engine, void 0, !1, JJ ?? "hg", void 0, cJ);
        return eJ.addUniform("viewProjection", 16), eJ.addUniform("view", 16), eJ.addUniform("projection", 16), eJ.addUniform("vEyePosition", 4), eJ.addUniform("inverseProjection", 16), eJ
      }
      setSceneUniformBuffer(JJ) {
        this._sceneUbo = JJ, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : iJ.o.ZeroReadOnly
      }
      getUniqueId() {
        return mJ.UniqueId
      }
      jsJ(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(JJ), JJ._resyncLightSources(), JJ.parent || JJ._addToSceneRootNodes(), sJ.c.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(JJ)
          })), ZJ)) {
          const ZJ = JJ.getChildMeshes();
          for (const JJ of ZJ) this.jsJ(JJ)
        }
      }
      pY(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = this.meshes.indexOf(JJ);
        if (-1 !== cJ && (this.meshes.splice(cJ, 1), JJ.parent || JJ._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(JJ), this.onMeshRemovedObservable.notifyObservers(JJ), ZJ) {
          const ZJ = JJ.getChildMeshes();
          for (const JJ of ZJ) this.pY(JJ)
        }
        return cJ
      }
      addTransformNode(JJ) {
        this._blockEntityCollection || JJ.rM() === this && -1 !== JJ._indexInSceneTransformNodesArray || (JJ._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(JJ), JJ.parent || JJ._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(JJ))
      }
      removeTransformNode(JJ) {
        const ZJ = JJ._indexInSceneTransformNodesArray;
        if (-1 !== ZJ) {
          if (ZJ !== this.transformNodes.length - 1) {
            const JJ = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[ZJ] = JJ, JJ._indexInSceneTransformNodesArray = ZJ
          }
          JJ._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), JJ.parent || JJ._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(JJ), ZJ
      }
      removeSkeleton(JJ) {
        const ZJ = this.skeletons.indexOf(JJ);
        return -1 !== ZJ && (this.skeletons.splice(ZJ, 1), this.onSkeletonRemovedObservable.notifyObservers(JJ), this._executeActiveContainerCleanup(this._activeSkeletons)), ZJ
      }
      removeMorphTargetManager(JJ) {
        const ZJ = this.morphTargetManagers.indexOf(JJ);
        return -1 !== ZJ && this.morphTargetManagers.splice(ZJ, 1), ZJ
      }
      removeLight(JJ) {
        const ZJ = this.lights.indexOf(JJ);
        if (-1 !== ZJ) {
          for (const ZJ of this.meshes) ZJ._removeLightSource(JJ, !1);
          this.lights.splice(ZJ, 1), this.sortLightsByPriority(), JJ.parent || JJ._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(JJ)
        }
        return ZJ
      }
      removeCamera(JJ) {
        const ZJ = this.cameras.indexOf(JJ);
        if (-1 !== ZJ && (this.cameras.splice(ZJ, 1), JJ.parent || JJ._removeFromSceneRootNodes()), this.activeCameras) {
          const ZJ = this.activeCameras.indexOf(JJ); - 1 !== ZJ && this.activeCameras.splice(ZJ, 1)
        }
        return this.activeCamera === JJ && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(JJ), ZJ
      }
      removeParticleSystem(JJ) {
        const ZJ = this.ZH.indexOf(JJ);
        return -1 !== ZJ && (this.ZH.splice(ZJ, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(JJ), ZJ
      }
      removeAnimation(JJ) {
        const ZJ = this.animations.indexOf(JJ);
        return -1 !== ZJ && this.animations.splice(ZJ, 1), ZJ
      }
      stopAnimation(JJ, ZJ, cJ) {}
      removeAnimationGroup(JJ) {
        const ZJ = this.animationGroups.indexOf(JJ);
        return -1 !== ZJ && this.animationGroups.splice(ZJ, 1), this.onAnimationGroupRemovedObservable.notifyObservers(JJ), ZJ
      }
      removeMultiMaterial(JJ) {
        const ZJ = this.multiMaterials.indexOf(JJ);
        return -1 !== ZJ && this.multiMaterials.splice(ZJ, 1), this.onMultiMaterialRemovedObservable.notifyObservers(JJ), ZJ
      }
      removeMaterial(JJ) {
        const ZJ = JJ._indexInSceneMaterialArray;
        if (-1 !== ZJ && ZJ < this.materials.length) {
          if (ZJ !== this.materials.length - 1) {
            const JJ = this.materials[this.materials.length - 1];
            this.materials[ZJ] = JJ, JJ._indexInSceneMaterialArray = ZJ
          }
          JJ._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(JJ), ZJ
      }
      removeActionManager(JJ) {
        const ZJ = this.actionManagers.indexOf(JJ);
        return -1 !== ZJ && this.actionManagers.splice(ZJ, 1), ZJ
      }
      removeTexture(JJ) {
        const ZJ = this.textures.indexOf(JJ);
        return -1 !== ZJ && this.textures.splice(ZJ, 1), this.onTextureRemovedObservable.notifyObservers(JJ), ZJ
      }
      removeFrameGraph(JJ) {
        const ZJ = this.frameGraphs.indexOf(JJ);
        return -1 !== ZJ && this.frameGraphs.splice(ZJ, 1), this.onFrameGraphRemovedObservable.notifyObservers(JJ), ZJ
      }
      removeObjectRenderer(JJ) {
        const ZJ = this.objectRenderers.indexOf(JJ);
        return -1 !== ZJ && this.objectRenderers.splice(ZJ, 1), this.onObjectRendererRemovedObservable.notifyObservers(JJ), ZJ
      }
      removePostProcess(JJ) {
        const ZJ = this.postProcesses.indexOf(JJ);
        return -1 !== ZJ && this.postProcesses.splice(ZJ, 1), this.onPostProcessRemovedObservable.notifyObservers(JJ), ZJ
      }
      removeEffectLayer(JJ) {
        const ZJ = this.effectLayers.indexOf(JJ);
        return -1 !== ZJ && this.effectLayers.splice(ZJ, 1), this.onEffectLayerRemovedObservable.notifyObservers(JJ), ZJ
      }
      addLight(JJ) {
        if (!this._blockEntityCollection) {
          this.lights.push(JJ), this.sortLightsByPriority(), JJ.parent || JJ._addToSceneRootNodes();
          for (const ZJ of this.meshes) - 1 === ZJ.lightSources.indexOf(JJ) && (ZJ.lightSources.push(JJ), ZJ._resyncLightSources());
          sJ.c.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(JJ)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(XJ.e.CompareLightsPriority)
      }
      addCamera(JJ) {
        this._blockEntityCollection || (this.cameras.push(JJ), sJ.c.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(JJ)
        })), JJ.parent || JJ._addToSceneRootNodes())
      }
      addSkeleton(JJ) {
        this._blockEntityCollection || (this.skeletons.push(JJ), sJ.c.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(JJ)
        })))
      }
      addParticleSystem(JJ) {
        this._blockEntityCollection || (this.ZH.push(JJ), sJ.c.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(JJ)
        })))
      }
      addAnimation(JJ) {
        this._blockEntityCollection || this.animations.push(JJ)
      }
      addAnimationGroup(JJ) {
        this._blockEntityCollection || (this.animationGroups.push(JJ), sJ.c.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(JJ)
        })))
      }
      addMultiMaterial(JJ) {
        this._blockEntityCollection || (this.multiMaterials.push(JJ), sJ.c.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(JJ)
        })))
      }
      addMaterial(JJ) {
        this._blockEntityCollection || JJ.rM() === this && -1 !== JJ._indexInSceneMaterialArray || (JJ._indexInSceneMaterialArray = this.materials.length, this.materials.push(JJ), sJ.c.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(JJ)
        })))
      }
      addMorphTargetManager(JJ) {
        this._blockEntityCollection || this.morphTargetManagers.push(JJ)
      }
      addGeometry(JJ) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[JJ.uniqueId] = this.geometries.length), this.geometries.push(JJ))
      }
      addActionManager(JJ) {
        this.actionManagers.push(JJ)
      }
      addTexture(JJ) {
        this._blockEntityCollection || (this.textures.push(JJ), this.onNewTextureAddedObservable.notifyObservers(JJ))
      }
      addFrameGraph(JJ) {
        this.frameGraphs.push(JJ), sJ.c.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(JJ)
        }))
      }
      addObjectRenderer(JJ) {
        this.objectRenderers.push(JJ), sJ.c.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(JJ)
        }))
      }
      addPostProcess(JJ) {
        this._blockEntityCollection || (this.postProcesses.push(JJ), sJ.c.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(JJ)
        })))
      }
      addEffectLayer(JJ) {
        this._blockEntityCollection || (this.effectLayers.push(JJ), sJ.c.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(JJ)
        })))
      }
      switchActiveCamera(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = JJ, ZJ && JJ.attachControl())
      }
      setActiveCameraById(JJ) {
        const ZJ = this.getCameraById(JJ);
        return ZJ ? (this.activeCamera = ZJ, ZJ) : null
      }
      setActiveCameraByName(JJ) {
        const ZJ = this.getCameraByName(JJ);
        return ZJ ? (this.activeCamera = ZJ, ZJ) : null
      }
      getAnimationGroupByName(JJ) {
        for (let ZJ = 0; ZJ < this.animationGroups.length; ZJ++)
          if (this.animationGroups[ZJ].name === JJ) return this.animationGroups[ZJ];
        return null
      }
      _getMaterial(JJ, ZJ) {
        for (let cJ = 0; cJ < this.materials.length; cJ++) {
          const JJ = this.materials[cJ];
          if (ZJ(JJ)) return JJ
        }
        if (JJ)
          for (let cJ = 0; cJ < this.multiMaterials.length; cJ++) {
            const JJ = this.multiMaterials[cJ];
            if (ZJ(JJ)) return JJ
          }
        return null
      }
      getMaterialByUniqueID(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(JJ, ZJ)
      }
      getMaterialByUniqueId(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(ZJ, (ZJ => ZJ.uniqueId === JJ))
      }
      getMaterialById(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(ZJ, (ZJ => ZJ.id === JJ))
      }
      getMaterialByName(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(ZJ, (ZJ => ZJ.name === JJ))
      }
      getLastMaterialById(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let cJ = this.materials.length - 1; cJ >= 0; cJ--)
          if (this.materials[cJ].id === JJ) return this.materials[cJ];
        if (ZJ)
          for (let cJ = this.multiMaterials.length - 1; cJ >= 0; cJ--)
            if (this.multiMaterials[cJ].id === JJ) return this.multiMaterials[cJ];
        return null
      }
      getTextureByUniqueId(JJ) {
        for (let ZJ = 0; ZJ < this.textures.length; ZJ++)
          if (this.textures[ZJ].uniqueId === JJ) return this.textures[ZJ];
        return null
      }
      getTextureByName(JJ) {
        for (let ZJ = 0; ZJ < this.textures.length; ZJ++)
          if (this.textures[ZJ].name === JJ) return this.textures[ZJ];
        return null
      }
      getCameraById(JJ) {
        for (let ZJ = 0; ZJ < this.cameras.length; ZJ++)
          if (this.cameras[ZJ].id === JJ) return this.cameras[ZJ];
        return null
      }
      getCameraByUniqueId(JJ) {
        for (let ZJ = 0; ZJ < this.cameras.length; ZJ++)
          if (this.cameras[ZJ].uniqueId === JJ) return this.cameras[ZJ];
        return null
      }
      getCameraByName(JJ) {
        for (let ZJ = 0; ZJ < this.cameras.length; ZJ++)
          if (this.cameras[ZJ].name === JJ) return this.cameras[ZJ];
        return null
      }
      getBoneById(JJ) {
        for (let ZJ = 0; ZJ < this.skeletons.length; ZJ++) {
          const cJ = this.skeletons[ZJ];
          for (let ZJ = 0; ZJ < cJ.bones.length; ZJ++)
            if (cJ.bones[ZJ].id === JJ) return cJ.bones[ZJ]
        }
        return null
      }
      getBoneByName(JJ) {
        for (let ZJ = 0; ZJ < this.skeletons.length; ZJ++) {
          const cJ = this.skeletons[ZJ];
          for (let ZJ = 0; ZJ < cJ.bones.length; ZJ++)
            if (cJ.bones[ZJ].name === JJ) return cJ.bones[ZJ]
        }
        return null
      }
      getLightByName(JJ) {
        for (let ZJ = 0; ZJ < this.lights.length; ZJ++)
          if (this.lights[ZJ].name === JJ) return this.lights[ZJ];
        return null
      }
      getLightById(JJ) {
        for (let ZJ = 0; ZJ < this.lights.length; ZJ++)
          if (this.lights[ZJ].id === JJ) return this.lights[ZJ];
        return null
      }
      getLightByUniqueId(JJ) {
        for (let ZJ = 0; ZJ < this.lights.length; ZJ++)
          if (this.lights[ZJ].uniqueId === JJ) return this.lights[ZJ];
        return null
      }
      getParticleSystemById(JJ) {
        for (let ZJ = 0; ZJ < this.ZH.length; ZJ++)
          if (this.ZH[ZJ].id === JJ) return this.ZH[ZJ];
        return null
      }
      getGeometryById(JJ) {
        for (let ZJ = 0; ZJ < this.geometries.length; ZJ++)
          if (this.geometries[ZJ].id === JJ) return this.geometries[ZJ];
        return null
      }
      _getGeometryByUniqueId(JJ) {
        if (this._geometriesByUniqueId) {
          const ZJ = this._geometriesByUniqueId[JJ];
          if (void 0 !== ZJ) return this.geometries[ZJ]
        } else
          for (let ZJ = 0; ZJ < this.geometries.length; ZJ++)
            if (this.geometries[ZJ].uniqueId === JJ) return this.geometries[ZJ];
        return null
      }
      getFrameGraphByName(JJ) {
        for (let ZJ = 0; ZJ < this.frameGraphs.length; ZJ++)
          if (this.frameGraphs[ZJ].name === JJ) return this.frameGraphs[ZJ];
        return null
      }
      pushGeometry(JJ, ZJ) {
        return !(!ZJ && this._getGeometryByUniqueId(JJ.uniqueId)) && (this.addGeometry(JJ), sJ.c.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(JJ)
        })), !0)
      }
      removeGeometry(JJ) {
        let ZJ;
        if (this._geometriesByUniqueId) {
          if (ZJ = this._geometriesByUniqueId[JJ.uniqueId], void 0 === ZJ) return !1
        } else if (ZJ = this.geometries.indexOf(JJ), ZJ < 0) return !1;
        if (ZJ !== this.geometries.length - 1) {
          const JJ = this.geometries[this.geometries.length - 1];
          JJ && (this.geometries[ZJ] = JJ, this._geometriesByUniqueId && (this._geometriesByUniqueId[JJ.uniqueId] = ZJ))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[JJ.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(JJ), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(JJ) {
        for (let ZJ = 0; ZJ < this.meshes.length; ZJ++)
          if (this.meshes[ZJ].id === JJ) return this.meshes[ZJ];
        return null
      }
      getMeshesById(JJ) {
        return this.meshes.filter((function(ZJ) {
          return ZJ.id === JJ
        }))
      }
      getTransformNodeById(JJ) {
        for (let ZJ = 0; ZJ < this.transformNodes.length; ZJ++)
          if (this.transformNodes[ZJ].id === JJ) return this.transformNodes[ZJ];
        return null
      }
      getTransformNodeByUniqueId(JJ) {
        for (let ZJ = 0; ZJ < this.transformNodes.length; ZJ++)
          if (this.transformNodes[ZJ].uniqueId === JJ) return this.transformNodes[ZJ];
        return null
      }
      getTransformNodesById(JJ) {
        return this.transformNodes.filter((function(ZJ) {
          return ZJ.id === JJ
        }))
      }
      getMeshByUniqueId(JJ) {
        for (let ZJ = 0; ZJ < this.meshes.length; ZJ++)
          if (this.meshes[ZJ].uniqueId === JJ) return this.meshes[ZJ];
        return null
      }
      getLastMeshById(JJ) {
        for (let ZJ = this.meshes.length - 1; ZJ >= 0; ZJ--)
          if (this.meshes[ZJ].id === JJ) return this.meshes[ZJ];
        return null
      }
      getLastTransformNodeById(JJ) {
        for (let ZJ = this.transformNodes.length - 1; ZJ >= 0; ZJ--)
          if (this.transformNodes[ZJ].id === JJ) return this.transformNodes[ZJ];
        return null
      }
      getLastEntryById(JJ) {
        let ZJ;
        for (ZJ = this.meshes.length - 1; ZJ >= 0; ZJ--)
          if (this.meshes[ZJ].id === JJ) return this.meshes[ZJ];
        for (ZJ = this.transformNodes.length - 1; ZJ >= 0; ZJ--)
          if (this.transformNodes[ZJ].id === JJ) return this.transformNodes[ZJ];
        for (ZJ = this.cameras.length - 1; ZJ >= 0; ZJ--)
          if (this.cameras[ZJ].id === JJ) return this.cameras[ZJ];
        for (ZJ = this.lights.length - 1; ZJ >= 0; ZJ--)
          if (this.lights[ZJ].id === JJ) return this.lights[ZJ];
        for (ZJ = this.skeletons.length - 1; ZJ >= 0; ZJ--) {
          const cJ = this.skeletons[ZJ];
          for (let ZJ = cJ.bones.length - 1; ZJ >= 0; ZJ--)
            if (cJ.bones[ZJ].id === JJ) return cJ.bones[ZJ]
        }
        return null
      }
      getNodeById(JJ) {
        const ZJ = this.getMeshById(JJ);
        if (ZJ) return ZJ;
        const cJ = this.getTransformNodeById(JJ);
        if (cJ) return cJ;
        const eJ = this.getLightById(JJ);
        if (eJ) return eJ;
        const sJ = this.getCameraById(JJ);
        if (sJ) return sJ;
        const nJ = this.getBoneById(JJ);
        return nJ || null
      }
      getNodeByName(JJ) {
        const ZJ = this.getMeshByName(JJ);
        if (ZJ) return ZJ;
        const cJ = this.getTransformNodeByName(JJ);
        if (cJ) return cJ;
        const eJ = this.getLightByName(JJ);
        if (eJ) return eJ;
        const sJ = this.getCameraByName(JJ);
        if (sJ) return sJ;
        const nJ = this.getBoneByName(JJ);
        return nJ || null
      }
      getMeshByName(JJ) {
        for (let ZJ = 0; ZJ < this.meshes.length; ZJ++)
          if (this.meshes[ZJ].name === JJ) return this.meshes[ZJ];
        return null
      }
      getTransformNodeByName(JJ) {
        for (let ZJ = 0; ZJ < this.transformNodes.length; ZJ++)
          if (this.transformNodes[ZJ].name === JJ) return this.transformNodes[ZJ];
        return null
      }
      getLastSkeletonById(JJ) {
        for (let ZJ = this.skeletons.length - 1; ZJ >= 0; ZJ--)
          if (this.skeletons[ZJ].id === JJ) return this.skeletons[ZJ];
        return null
      }
      getSkeletonByUniqueId(JJ) {
        for (let ZJ = 0; ZJ < this.skeletons.length; ZJ++)
          if (this.skeletons[ZJ].uniqueId === JJ) return this.skeletons[ZJ];
        return null
      }
      getSkeletonById(JJ) {
        for (let ZJ = 0; ZJ < this.skeletons.length; ZJ++)
          if (this.skeletons[ZJ].id === JJ) return this.skeletons[ZJ];
        return null
      }
      getSkeletonByName(JJ) {
        for (let ZJ = 0; ZJ < this.skeletons.length; ZJ++)
          if (this.skeletons[ZJ].name === JJ) return this.skeletons[ZJ];
        return null
      }
      getMorphTargetManagerById(JJ) {
        for (let ZJ = 0; ZJ < this.morphTargetManagers.length; ZJ++)
          if (this.morphTargetManagers[ZJ].uniqueId === JJ) return this.morphTargetManagers[ZJ];
        return null
      }
      getMorphTargetById(JJ) {
        for (let ZJ = 0; ZJ < this.morphTargetManagers.length; ++ZJ) {
          const cJ = this.morphTargetManagers[ZJ];
          for (let ZJ = 0; ZJ < cJ.numTargets; ++ZJ) {
            const eJ = cJ.getTarget(ZJ);
            if (eJ.id === JJ) return eJ
          }
        }
        return null
      }
      getMorphTargetByName(JJ) {
        for (let ZJ = 0; ZJ < this.morphTargetManagers.length; ++ZJ) {
          const cJ = this.morphTargetManagers[ZJ];
          for (let ZJ = 0; ZJ < cJ.numTargets; ++ZJ) {
            const eJ = cJ.getTarget(ZJ);
            if (eJ.name === JJ) return eJ
          }
        }
        return null
      }
      getPostProcessByName(JJ) {
        for (let ZJ = 0; ZJ < this.postProcesses.length; ++ZJ) {
          const cJ = this.postProcesses[ZJ];
          if (cJ.name === JJ) return cJ
        }
        return null
      }
      isActiveMesh(JJ) {
        return -1 !== this._activeMeshes.indexOf(JJ)
      }
      get uid() {
        return this._uid || (this._uid = eJ.h.RandomId()), this._uid
      }
      addExternalData(JJ, ZJ) {
        return this._externalData || (this._externalData = new xJ), this._externalData.add(JJ, ZJ)
      }
      getExternalData(JJ) {
        return this._externalData ? this._externalData.get(JJ) : null
      }
      getOrAddExternalDataWithFactory(JJ, ZJ) {
        return this._externalData || (this._externalData = new xJ), this._externalData.getOrAddWithFactory(JJ, ZJ)
      }
      removeExternalData(JJ) {
        return this._externalData.remove(JJ)
      }
      _evaluateSubMesh(JJ, ZJ, cJ, eJ) {
        if (eJ || JJ.isInFrustum(this._frustumPlanes)) {
          for (let eJ = 0, sJ = this._evaluateSubMeshStage; eJ < sJ.length; eJ++) {
            sJ[eJ].action(ZJ, JJ)
          }
          const cJ = JJ.et();
          null !== cJ && void 0 !== cJ && (cJ.hasRenderTargetTextures && null != cJ.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(cJ) && (this._processedMaterials.push(cJ), this._materialsRenderTargets.concatWithNoDuplicate(cJ.getRenderTargetTextures())), this._renderingManager.dispatch(JJ, ZJ, cJ))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(JJ) {
        this._preventFreeActiveMeshesAndRenderingGroups !== JJ && (JJ && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = JJ)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let JJ = 0; JJ < this.activeCameras.length; JJ++) {
            const ZJ = this.activeCameras[JJ];
            ZJ && ZJ._activeMeshes && ZJ._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let JJ = 0; JJ < this.textures.length; JJ++) {
            const ZJ = this.textures[JJ];
            ZJ && ZJ.renderList && ZJ.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          nJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const WJ = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const JJ of WJ) JJ.objectRenderer._freezeActiveMeshes(eJ);
          return this._freezeActiveMeshesCancel = (0, sJ.f)((() => {
            let JJ = !0,
              ZJ = !0;
            for (const cJ of WJ) JJ && (JJ = cJ.objectRenderer._isFrozen), ZJ && (ZJ = null !== cJ.objectRenderer._freezeActiveMeshesCancel);
            if (JJ) return !0;
            if (!ZJ) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = nJ, this._skipEvaluateActiveMeshesCompletely = JJ, ZJ?.()
          }), ((JJ, ZJ) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), ZJ) {
              const ZJ = "Scene: Timeout while waiting for meshes to be frozen.";
              cJ ? cJ(ZJ) : (Jc.b.Error(ZJ), JJ && Jc.b.Error(JJ))
            } else {
              const ZJ = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              cJ ? cJ(ZJ) : (Jc.b.Error(ZJ), JJ && (Jc.b.Error(JJ), JJ.stack && Jc.b.Error(JJ.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = nJ, this._skipEvaluateActiveMeshesCompletely = JJ, eJ)
              for (let JJ = 0; JJ < this._activeMeshes.length; JJ++) this._activeMeshes.data[JJ]._freeze();
            ZJ && ZJ()
          } else cJ && cJ("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let JJ = 0; JJ < this.meshes.length; JJ++) {
          const ZJ = this.meshes[JJ];
          ZJ._internalAbstractMeshDataInfo && (ZJ._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const JJ = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const ZJ of JJ) ZJ.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let JJ = 0; JJ < this._activeMeshes.length; JJ++) this._activeMeshes.data[JJ]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(JJ) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => JJ.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const JJ = this._activeMeshes.length;
            for (let ZJ = 0; ZJ < JJ; ZJ++) {
              this._activeMeshes.data[ZJ].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const JJ = this._activeParticleSystems.length;
            for (let ZJ = 0; ZJ < JJ; ZJ++) this._activeParticleSystems.data[ZJ].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let sJ = 0, nJ = this._beforeEvaluateActiveMeshStage; sJ < nJ.length; sJ++) {
          nJ[sJ].action()
        }
        const JJ = this.getActiveMeshCandidates(),
          ZJ = JJ.length,
          cJ = DJ.c.Enabled,
          eJ = this.customLODSelector;
        for (let sJ = 0; sJ < ZJ; sJ++) {
          const ZJ = JJ.data[sJ],
            nJ = !eJ && !ZJ.JY && !ZJ._internalMeshDataInfo?._LODLevels.length;
          let WJ, PJ;
          if ((nJ || (WJ = ZJ._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), WJ ? WJ[1] = -1 : (WJ = [ZJ, -1], ZJ._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, WJ))), !ZJ.isBlocked) && (cJ && this._totalVertices.addCount(ZJ.getTotalVertices(), !1), ZJ.isReady() && ZJ.isEnabled() && !ZJ.Nh.hasAZeroComponent)) {
            if (ZJ.computeWorldMatrix(), ZJ.actionManager && ZJ.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(ZJ), nJ) PJ = ZJ;
            else if (PJ = eJ ? eJ(ZJ, this.activeCamera) : ZJ.getLOD(this.activeCamera), WJ[0] = PJ, WJ[1] = this._frameId, void 0 === PJ || null === PJ) continue;
            if (PJ !== ZJ && 0 !== PJ.billboardMode && PJ.computeWorldMatrix(), ZJ._preActivate(), ZJ.isVisible && ZJ.visibility > 0 && 0 !== (ZJ.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || ZJ.oC || ZJ.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(ZJ), this.activeCamera._activeMeshes.push(ZJ), PJ !== ZJ && PJ._activate(this._renderId, !1);
              for (let JJ = 0, cJ = this._preActiveMeshStage; JJ < cJ.length; JJ++) {
                cJ[JJ].action(ZJ)
              }
              ZJ._activate(this._renderId, !1) && (ZJ.JY ? ZJ._internalAbstractMeshDataInfo._actAsRegularMesh && (PJ = ZJ) : PJ._internalAbstractMeshDataInfo._onlyForInstances = !1, PJ._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(ZJ, PJ)), ZJ._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let JJ = 0; JJ < this.ZH.length; JJ++) {
            const ZJ = this.ZH[JJ];
            if (!ZJ.isStarted() || !ZJ.emitter) continue;
            const cJ = ZJ.emitter;
            cJ.position && !cJ.isEnabled() || (this._activeParticleSystems.push(ZJ), ZJ.animate(), this._renderingManager.dispatchParticles(ZJ))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(JJ) {
        this._skeletonsEnabled && JJ.skeleton && (this._activeSkeletons.pushNoDuplicate(JJ.skeleton) && (JJ.skeleton.prepare(), this._activeBones.addCount(JJ.skeleton.bones.length, !1)), JJ.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(JJ) && this.frameGraph && JJ.applySkeleton(JJ.skeleton))
      }
      _activeMesh(JJ, ZJ) {
        this._prepareSkeleton(ZJ);
        let cJ = JJ.PnJ || JJ.JY || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || ZJ.oC;
        if (ZJ && ZJ.TE && ZJ.TE.length > 0) {
          const eJ = this.getActiveSubMeshCandidates(ZJ),
            sJ = eJ.length;
          cJ = cJ || 1 === sJ;
          for (let nJ = 0; nJ < sJ; nJ++) {
            const sJ = eJ.data[nJ];
            this._evaluateSubMesh(sJ, ZJ, JJ, cJ)
          }
        }
      }
      updateTransformMatrix(JJ) {
        const ZJ = this.activeCamera;
        if (ZJ)
          if (ZJ._renderingMultiview) {
            const cJ = ZJ._rigCameras[0],
              eJ = ZJ._rigCameras[1];
            this.setTransformMatrix(cJ.getViewMatrix(), cJ.getProjectionMatrix(JJ), eJ.getViewMatrix(), eJ.getProjectionMatrix(JJ))
          } else this.setTransformMatrix(ZJ.getViewMatrix(), ZJ.getProjectionMatrix(JJ))
      }
      _bindFrameBuffer(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (JJ && JJ._multiviewTexture ? JJ._multiviewTexture._bindFrameBuffer() : JJ && JJ.outputRenderTarget ? JJ.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), ZJ && this._clearFrameBuffer(JJ)
      }
      _clearFrameBuffer(JJ) {
        if (JJ && JJ._multiviewTexture);
        else if (JJ && JJ.outputRenderTarget && !JJ._renderingMultiview) {
          const ZJ = JJ.outputRenderTarget;
          ZJ.onClearObservable.hasObservers() ? ZJ.onClearObservable.notifyObservers(this._engine) : ZJ.skipInitialClear || JJ.isRightCamera || (this.autoClear && this._engine.clear(ZJ.clearColor || this._clearColor, !ZJ._cleared, !0, !0), ZJ._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (JJ && JJ._skipRendering) return;
        const sJ = this._engine;
        if (this._activeCamera = JJ, !this.activeCamera) throw new Error("Active camera not set");
        if (sJ.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && cJ) {
          let ZJ = !0;
          JJ._renderingMultiview && JJ.outputRenderTarget && (ZJ = JJ.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, JJ.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), JJ._renderingMultiview && JJ.outputRenderTarget && (JJ.outputRenderTarget.skipInitialClear = ZJ)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = JJ.outputRenderTarget?.renderPassId ?? JJ.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let eJ = 0; eJ < this._softwareSkinnedMeshes.length; eJ++) {
          const JJ = this._softwareSkinnedMeshes.data[eJ];
          JJ.applySkeleton(JJ.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), JJ.customRenderTargets && JJ.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(JJ.customRenderTargets), ZJ && ZJ.customRenderTargets && ZJ.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(ZJ.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let eJ = 0, PJ = this._gatherActiveCameraRenderTargetsStage; eJ < PJ.length; eJ++) {
          PJ[eJ].action(this._renderTargets)
        }
        let nJ = !1;
        if (this.renderTargetsEnabled) {
          let JJ;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            eJ.h.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const ZJ = this.getBoundingBoxRenderer?.();
            for (let cJ = 0; cJ < this._renderTargets.length; cJ++) {
              const eJ = this._renderTargets.data[cJ];
              if (eJ._shouldRender()) {
                this._renderId++;
                const cJ = eJ.activeCamera && eJ.activeCamera !== this.activeCamera;
                ZJ && !JJ && (JJ = ZJ.renderList.length > 0 ? ZJ.renderList.data.slice() : [], JJ.length = ZJ.renderList.length), eJ.render(cJ, this.dumpNextRenderTargets), nJ = !0
              }
            }
            ZJ && JJ && (ZJ.renderList.data = JJ, ZJ.renderList.length = JJ.length), eJ.h.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const ZJ = this.getBoundingBoxRenderer?.();
            ZJ && !JJ && (JJ = ZJ.renderList.length > 0 ? ZJ.renderList.data.slice() : [], JJ.length = ZJ.renderList.length);
            for (let JJ = 0, cJ = this._cameraDrawRenderTargetStage; JJ < cJ.length; JJ++) {
              nJ = cJ[JJ].action(this.activeCamera) || nJ
            }
            ZJ && JJ && (ZJ.renderList.data = JJ, ZJ.renderList.length = JJ.length)
          }
          this._intermediateRendering = !1
        }
        nJ && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || JJ._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let eJ = 0, PJ = this._beforeCameraDrawStage; eJ < PJ.length; eJ++) {
          PJ[eJ].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const WJ = sJ.snapshotRendering && 1 === sJ.snapshotRenderingMode;
        WJ && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !WJ), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let eJ = 0, PJ = this._afterCameraDrawStage; eJ < PJ.length; eJ++) {
          PJ[eJ].action(this.activeCamera)
        }
        if (this.postProcessManager && !JJ._multiviewTexture) {
          const ZJ = JJ.outputRenderTarget ? JJ.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(JJ.isIntermediate, ZJ)
        }
        for (let eJ = 0, PJ = this._afterCameraPostProcessStage; eJ < PJ.length; eJ++) {
          PJ[eJ].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === JJ.cameraRigMode || JJ._renderingMultiview) return JJ._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(JJ, void 0, ZJ), void this.onAfterRenderCameraObservable.notifyObservers(JJ);
        if (JJ._useMultiviewToSingleView) this._renderMultiviewToSingleView(JJ);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(JJ);
          for (let ZJ = 0; ZJ < JJ._rigCameras.length; ZJ++) this._renderForCamera(JJ._rigCameras[ZJ], JJ)
        }
        this._activeCamera = JJ, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(JJ)
      }
      _checkIntersections() {
        for (let JJ = 0; JJ < this._meshesForIntersections.length; JJ++) {
          const ZJ = this._meshesForIntersections.data[JJ];
          if (ZJ.actionManager)
            for (let JJ = 0; ZJ.actionManager && JJ < ZJ.actionManager.actions.length; JJ++) {
              const cJ = ZJ.actionManager.actions[JJ];
              if (12 === cJ.trigger || 13 === cJ.trigger) {
                const JJ = cJ.getTriggerParameter(),
                  eJ = JJ.mesh ? JJ.mesh : JJ,
                  sJ = eJ.osJ(ZJ, JJ.usePreciseIntersection),
                  nJ = ZJ._intersectionsInProgress.indexOf(eJ);
                sJ && -1 === nJ ? 12 === cJ.trigger ? (cJ._executeCurrent(CJ.CreateNew(ZJ, void 0, eJ)), ZJ._intersectionsInProgress.push(eJ)) : 13 === cJ.trigger && ZJ._intersectionsInProgress.push(eJ) : !sJ && nJ > -1 && (13 === cJ.trigger && cJ._executeCurrent(CJ.CreateNew(ZJ, void 0, eJ)), ZJ.actionManager.hasSpecificTrigger(13, (JJ => {
                  const ZJ = JJ.mesh ? JJ.mesh : JJ;
                  return eJ === ZJ
                })) && 13 !== cJ.trigger || ZJ._intersectionsInProgress.splice(nJ, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(JJ) {}
      _animate(JJ) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let JJ = Math.max(nc.MinDeltaTime, Math.min(this._engine.getDeltaTime(), nc.MaxDeltaTime)) + this._timeAccumulator;
          const ZJ = this._engine.getTimeStep(),
            cJ = 1e3 / ZJ / 1e3;
          let eJ = 0;
          const sJ = this._engine.getLockstepMaxSteps();
          let nJ = Math.floor(JJ / ZJ);
          for (nJ = Math.min(nJ, sJ); JJ > 0 && eJ < nJ;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = ZJ * cJ, this._animate(ZJ), this.onAfterAnimationsObservable.notifyObservers(this), this.oN && this._advancePhysicsEngineStep(ZJ), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, eJ++, JJ -= ZJ;
          this._timeAccumulator = JJ < 0 ? 0 : JJ
        } else {
          const JJ = this.useConstantAnimationDeltaTime ? 16 : Math.max(nc.MinDeltaTime, Math.min(this._engine.getDeltaTime(), nc.MaxDeltaTime));
          this._animationRatio = .06 * JJ, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.oN && this._advancePhysicsEngineStep(JJ)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(JJ) {
        if (JJ?.outputRenderTarget && !JJ?.isRigCamera && (JJ.outputRenderTarget._cleared = !1), JJ?.rigCameras?.length)
          for (let ZJ = 0; ZJ < JJ.rigCameras.length; ++ZJ) {
            const cJ = JJ.rigCameras[ZJ].outputRenderTarget;
            cJ && (cJ._cleared = !1)
          }
      }
      resetDrawCache(JJ) {
        if (this.meshes)
          for (const ZJ of this.meshes) ZJ.resetDrawCache(JJ)
      }
      _renderWithFrameGraph() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ZJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, JJ)
          for (const cJ of this.cameras)
            if (cJ.update(), 0 !== cJ.cameraRigMode)
              for (let JJ = 0; JJ < cJ._rigCameras.length; JJ++) cJ._rigCameras[JJ].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(ZJ)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(JJ) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const ZJ = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), eJ.h.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let JJ = 0; JJ < this._renderTargets.length; JJ++) {
            const cJ = this._renderTargets.data[JJ],
              eJ = cJ.activeCamera || ZJ;
            this._renderRenderTarget(cJ, eJ, !0, this.dumpNextRenderTargets)
          }
          eJ.h.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let cJ = 0, eJ = this._beforeClearStage; cJ < eJ.length; cJ++) {
          eJ[cJ].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const ZJ = this.getActiveMeshCandidates(),
            cJ = ZJ.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let JJ = 0; JJ < cJ; JJ++) {
                const cJ = ZJ.data[JJ];
                cJ._internalAbstractMeshDataInfo._wasActiveLastFrame && cJ.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const JJ = this._activeParticleSystems.length;
              for (let ZJ = 0; ZJ < JJ; ZJ++) this._activeParticleSystems.data[ZJ].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let eJ = 0; eJ < cJ; eJ++) {
              const cJ = ZJ.data[eJ];
              cJ._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, cJ.isBlocked || (this._totalVertices.addCount(cJ.getTotalVertices(), !1), cJ.isReady() && cJ.isEnabled() && !cJ.Nh.hasAZeroComponent && (cJ.computeWorldMatrix(JJ), cJ.actionManager && cJ.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(cJ)))
            }
            if (this.particlesEnabled)
              for (let JJ = 0; JJ < this.ZH.length; JJ++) {
                const ZJ = this.ZH[JJ];
                if (!ZJ.isStarted() || !ZJ.emitter) continue;
                const cJ = ZJ.emitter;
                cJ.position && !cJ.isEnabled() || (this._activeParticleSystems.push(ZJ), ZJ.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, JJ._shouldRender()) {
          if (this._renderId++, this.activeCamera = ZJ, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), JJ.render(cJ, eJ)
        }
        this._intermediateRendering = !1
      }
      render() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.uH) return;
        const cJ = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(JJ, ZJ)
        } finally {
          this._renderingMeshEvaluationDepth = cJ
        }
      }
      _renderFrame(JJ, ZJ) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), gJ.d.rM = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const cJ of this.activeCameras) this._checkCameraRenderTarget(cJ);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), ZJ || this.animate();
        for (let cJ = 0, eJ = this._beforeCameraUpdateStage; cJ < eJ.length; cJ++) {
          eJ[cJ].action()
        }
        if (JJ)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let cJ = 0; cJ < this.activeCameras.length; cJ++) {
              const JJ = this.activeCameras[cJ];
              if (JJ.update(), 0 !== JJ.cameraRigMode)
                for (let ZJ = 0; ZJ < JJ._rigCameras.length; ZJ++) JJ._rigCameras[ZJ].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let cJ = 0; cJ < this.activeCamera._rigCameras.length; cJ++) this.activeCamera._rigCameras[cJ].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(JJ, ZJ);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const JJ = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            eJ.h.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let ZJ = 0; ZJ < this.customRenderTargets.length; ZJ++) {
              const cJ = this.customRenderTargets[ZJ],
                eJ = cJ.activeCamera || this.activeCamera;
              this._renderRenderTarget(cJ, eJ, JJ !== eJ, this.dumpNextRenderTargets)
            }
            eJ.h.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = JJ?.renderPassId ?? 0, this.activeCamera = JJ, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let ZJ = 0, cJ = this._beforeClearStage; ZJ < cJ.length; ZJ++) {
            cJ[ZJ].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let ZJ = 0, cJ = this._gatherRenderTargetsStage; ZJ < cJ.length; ZJ++) {
            cJ[ZJ].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let ZJ = 0; ZJ < this.activeCameras.length; ZJ++) this._processSubCameras(this.activeCameras[ZJ], ZJ > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let cJ = 0, eJ = this._afterRenderStage; cJ < eJ.length; cJ++) {
          eJ[cJ].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let JJ = 0; JJ < this._toBeDisposed.length; JJ++) {
            const ZJ = this._toBeDisposed[JJ];
            ZJ && ZJ.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let JJ = 0; JJ < this.materials.length; JJ++) this.materials[JJ].freeze()
      }
      unfreezeMaterials() {
        for (let JJ = 0; JJ < this.materials.length; JJ++) this.materials[JJ].unfreeze()
      }
      dispose() {
        if (this.uH) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, wJ.d)(this.stopAllAnimations)) {
          for (const JJ of this._activeAnimatables) JJ.onAnimationEndObservable.clear(), JJ.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const JJ = this._activeRequests.slice();
        for (const nJ of JJ) nJ.abort();
        this._activeRequests.length = 0;
        try {
          this.XM.notifyObservers(this)
        } catch (sJ) {
          Jc.b.Error("An error occurred while calling onDisposeObservable!", sJ)
        }
        this.detachControl();
        const ZJ = this._engine.getInputElement?.();
        if (ZJ)
          for (let nJ = 0; nJ < this.cameras.length; nJ++) this.cameras[nJ].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (JJ => JJ.dispose(!0))), this._disposeList(this.transformNodes, (JJ => JJ.dispose(!0)));
        const cJ = this.cameras;
        this._disposeList(cJ), this._disposeList(this.ZH), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let eJ = this._engine.scenes.indexOf(this);
        if (eJ > -1 && this._engine.scenes.splice(eJ, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, gJ.h)(), IJ.d._LastCreatedScene === this) {
          IJ.d._LastCreatedScene = null;
          let JJ = IJ.d.Instances.length - 1;
          for (; JJ >= 0;) {
            const ZJ = IJ.d.Instances[JJ];
            if (ZJ.scenes.length > 0) {
              IJ.d._LastCreatedScene = ZJ.scenes[this._engine.scenes.length - 1];
              break
            }
            JJ--
          }
        }
        eJ = this._engine._virtualScenes.indexOf(this), eJ > -1 && this._engine._virtualScenes.splice(eJ, 1), this._engine.wipeCaches(!0), this.XM.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(JJ, ZJ) {
        const cJ = JJ.slice(0);
        ZJ = ZJ ?? (JJ => JJ.dispose());
        for (const eJ of cJ) ZJ(eJ);
        JJ.length = 0
      }
      get uH() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let JJ = 0; JJ < this.meshes.length; JJ++) {
          const ZJ = this.meshes[JJ].geometry;
          ZJ && ZJ.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const JJ of this.textures) {
          JJ._buffer && (JJ._buffer = null)
        }
      }
      getWorldExtends(JJ) {
        const ZJ = new iJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          cJ = new iJ.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        JJ = JJ || (() => !0);
        const eJ = this.meshes.filter(JJ);
        for (const sJ of eJ) {
          if (sJ.computeWorldMatrix(!0), !sJ.TE || 0 === sJ.TE.length || sJ.infiniteDistance) continue;
          const JJ = sJ.TY(),
            eJ = JJ.boundingBox.minimumWorld,
            nJ = JJ.boundingBox.maximumWorld;
          iJ.o.CheckExtends(eJ, ZJ, cJ), iJ.o.CheckExtends(nJ, ZJ, cJ)
        }
        return ZJ.x === Number.MAX_VALUE ? {
          min: iJ.o.Zero(),
          max: iJ.o.Zero()
        } : {
          min: ZJ,
          max: cJ
        }
      }
      createPickingRay(JJ, ZJ, cJ, eJ) {
        throw (0, wJ.h)("Ray")
      }
      createPickingRayToRef(JJ, ZJ, cJ, eJ, sJ) {
        throw (0, wJ.h)("Ray")
      }
      createPickingRayInCameraSpace(JJ, ZJ, cJ) {
        throw (0, wJ.h)("Ray")
      }
      createPickingRayInCameraSpaceToRef(JJ, ZJ, cJ, eJ) {
        throw (0, wJ.h)("Ray")
      }
      GR(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = (0, wJ.h)("Ray", !0);
        return WJ && Jc.b.Warn(WJ), new RJ.b
      }
      pickWithBoundingInfo(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = (0, wJ.h)("Ray", !0);
        return nJ && Jc.b.Warn(nJ), new RJ.b
      }
      pickWithRay(JJ, ZJ, cJ, eJ) {
        throw (0, wJ.h)("Ray")
      }
      multiPick(JJ, ZJ, cJ, eJ, sJ) {
        throw (0, wJ.h)("Ray")
      }
      multiPickWithRay(JJ, ZJ, cJ) {
        throw (0, wJ.h)("Ray")
      }
      setPointerOverMesh(JJ, ZJ, cJ) {
        this._inputManager.setPointerOverMesh(JJ, ZJ, cJ)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const JJ of this.geometries) JJ._rebuild();
        for (const JJ of this.meshes) JJ._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const JJ of this._components) JJ.rebuild();
        for (const JJ of this.ZH) JJ.rebuild();
        if (this.spriteManagers)
          for (const JJ of this.spriteManagers) JJ.rebuild()
      }
      _rebuildTextures() {
        for (const JJ of this.textures) JJ._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(JJ, ZJ, cJ) {
        if (void 0 === ZJ) return JJ;
        const eJ = [];
        for (const sJ in JJ) {
          const nJ = JJ[sJ];
          FJ.e && FJ.e.MatchesQuery(nJ, ZJ) && (!cJ || cJ(nJ)) && eJ.push(nJ)
        }
        return eJ
      }
      getMeshesByTags(JJ, ZJ) {
        return this._getByTags(this.meshes, JJ, ZJ)
      }
      getCamerasByTags(JJ, ZJ) {
        return this._getByTags(this.cameras, JJ, ZJ)
      }
      getLightsByTags(JJ, ZJ) {
        return this._getByTags(this.lights, JJ, ZJ)
      }
      getMaterialByTags(JJ, ZJ) {
        return this._getByTags(this.materials, JJ, ZJ).concat(this._getByTags(this.multiMaterials, JJ, ZJ))
      }
      getTransformNodesByTags(JJ, ZJ) {
        return this._getByTags(this.transformNodes, JJ, ZJ)
      }
      setRenderingOrder(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(JJ, ZJ, cJ, eJ)
      }
      setRenderingAutoClearDepthStencil(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(JJ, ZJ, cJ, eJ)
      }
      getAutoClearDepthStencilSetup(JJ) {
        return this._renderingManager.getAutoClearDepthStencilSetup(JJ)
      }
      _forceBlockMaterialDirtyMechanism(JJ) {
        this._blockMaterialDirtyMechanism = JJ
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(JJ) {
        this._blockMaterialDirtyMechanism !== JJ && (this._blockMaterialDirtyMechanism = JJ, JJ || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(JJ, ZJ) {
        if (!this._blockMaterialDirtyMechanism)
          for (const cJ of this.materials) ZJ && !ZJ(cJ) || cJ.jcJ(JJ)
      }
      _loadFile(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        const PJ = (0, fJ.o)(JJ, ZJ, cJ, eJ ? this.offlineProvider : void 0, sJ, nJ, WJ);
        return this._activeRequests.push(PJ), PJ.onCompleteObservable.add((JJ => {
          this._activeRequests.splice(this._activeRequests.indexOf(JJ), 1)
        })), PJ
      }
      async _loadFileAsync(JJ, ZJ, cJ, eJ, sJ) {
        return await new Promise(((nJ, WJ) => {
          this._loadFile(JJ, (JJ => {
            nJ(JJ)
          }), ZJ, cJ, eJ, ((JJ, ZJ) => {
            WJ(ZJ)
          }), sJ)
        }))
      }
      async _loadDelayedFileAsync(JJ, ZJ, cJ) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const eJ = `${JJ}|${ZJ?"binary":"string"}`;
        let sJ = this._delayedFileRequests.get(eJ);
        if (!sJ) {
          sJ = ZJ ? this._loadFileAsync(JJ, void 0, cJ, !0) : this._loadFileAsync(JJ, void 0, cJ, !1);
          const nJ = sJ;
          (async () => {
            try {
              await nJ
            } catch {}
            this._delayedFileRequests?.delete(eJ)
          })(), this._delayedFileRequests.set(eJ, sJ)
        }
        return await sJ
      }
      _requestFile(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        const PJ = (0, fJ.x)(JJ, ZJ, cJ, eJ ? this.offlineProvider : void 0, sJ, nJ, WJ);
        return this._activeRequests.push(PJ), PJ.onCompleteObservable.add((JJ => {
          this._activeRequests.splice(this._activeRequests.indexOf(JJ), 1)
        })), PJ
      }
      async _requestFileAsync(JJ, ZJ, cJ, eJ, sJ) {
        return await new Promise(((nJ, WJ) => {
          this._requestFile(JJ, (JJ => {
            nJ(JJ)
          }), ZJ, cJ, eJ, (JJ => {
            WJ(JJ)
          }), sJ)
        }))
      }
      _readFile(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = (0, fJ.s)(JJ, ZJ, cJ, eJ, sJ);
        return this._activeRequests.push(nJ), nJ.onCompleteObservable.add((JJ => {
          this._activeRequests.splice(this._activeRequests.indexOf(JJ), 1)
        })), nJ
      }
      async _readFileAsync(JJ, ZJ, cJ) {
        return await new Promise(((eJ, sJ) => {
          this._readFile(JJ, (JJ => {
            eJ(JJ)
          }), ZJ, cJ, (JJ => {
            sJ(JJ)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, wJ.h)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(JJ) {
        return this.setActiveCameraById(JJ)
      }
      getMaterialByID(JJ) {
        return this.getMaterialById(JJ)
      }
      getLastMaterialByID(JJ) {
        return this.getLastMaterialById(JJ)
      }
      getTextureByUniqueID(JJ) {
        return this.getTextureByUniqueId(JJ)
      }
      getCameraByID(JJ) {
        return this.getCameraById(JJ)
      }
      getCameraByUniqueID(JJ) {
        return this.getCameraByUniqueId(JJ)
      }
      getBoneByID(JJ) {
        return this.getBoneById(JJ)
      }
      getLightByID(JJ) {
        return this.getLightById(JJ)
      }
      getLightByUniqueID(JJ) {
        return this.getLightByUniqueId(JJ)
      }
      getParticleSystemByID(JJ) {
        return this.getParticleSystemById(JJ)
      }
      getGeometryByID(JJ) {
        return this.getGeometryById(JJ)
      }
      getMeshByID(JJ) {
        return this.getMeshById(JJ)
      }
      getMeshByUniqueID(JJ) {
        return this.getMeshByUniqueId(JJ)
      }
      getLastMeshByID(JJ) {
        return this.getLastMeshById(JJ)
      }
      getMeshesByID(JJ) {
        return this.getMeshesById(JJ)
      }
      getTransformNodeByID(JJ) {
        return this.getTransformNodeById(JJ)
      }
      getTransformNodeByUniqueID(JJ) {
        return this.getTransformNodeByUniqueId(JJ)
      }
      getTransformNodesByID(JJ) {
        return this.getTransformNodesById(JJ)
      }
      getNodeByID(JJ) {
        return this.getNodeById(JJ)
      }
      getLastEntryByID(JJ) {
        return this.getLastEntryById(JJ)
      }
      getLastSkeletonByID(JJ) {
        return this.getLastSkeletonById(JJ)
      }
    }
    nc.FOGMODE_NONE = 0, nc.FOGMODE_EXP = 1, nc.FOGMODE_EXP2 = 2, nc.FOGMODE_LINEAR = 3, nc.MinDeltaTime = 1, nc.MaxDeltaTime = 1e3, nc._OriginalDefaultMaterialFactory = nc.DefaultMaterialFactory;
    let Wc = !1;

    function Pc() {
      Wc || (Wc = !0, (0, Zc.f)("BABYLON.Scene", nc))
    }(oJ = nc.prototype).sortActiveAnimatables ?? (oJ.sortActiveAnimatables = (0, wJ.g)("Scene", "sortActiveAnimatables")), (JZ = nc.prototype).beginWeightedAnimation ?? (JZ.beginWeightedAnimation = (0, wJ.g)("Scene", "beginWeightedAnimation")), (ZZ = nc.prototype).beginAnimation ?? (ZZ.beginAnimation = (0, wJ.g)("Scene", "beginAnimation")), (cZ = nc.prototype).beginHierarchyAnimation ?? (cZ.beginHierarchyAnimation = (0, wJ.g)("Scene", "beginHierarchyAnimation")), (eZ = nc.prototype).beginDirectAnimation ?? (eZ.beginDirectAnimation = (0, wJ.g)("Scene", "beginDirectAnimation")), (sZ = nc.prototype).beginDirectHierarchyAnimation ?? (sZ.beginDirectHierarchyAnimation = (0, wJ.g)("Scene", "beginDirectHierarchyAnimation")), (nZ = nc.prototype).getAnimatableByTarget ?? (nZ.getAnimatableByTarget = (0, wJ.g)("Scene", "getAnimatableByTarget")), (WZ = nc.prototype).getAllAnimatablesByTarget ?? (WZ.getAllAnimatablesByTarget = (0, wJ.g)("Scene", "getAllAnimatablesByTarget")), (PZ = nc.prototype).stopAllAnimations ?? (PZ.stopAllAnimations = (0, wJ.g)("Scene", "stopAllAnimations")), (xZ = nc.prototype).getSoundByName ?? (xZ.getSoundByName = (0, wJ.g)("Scene", "getSoundByName")), (FZ = nc.prototype).createOrUpdateSelectionOctree ?? (FZ.createOrUpdateSelectionOctree = (0, wJ.g)("Scene", "createOrUpdateSelectionOctree")), (iZ = nc.prototype).createDefaultLight ?? (iZ.createDefaultLight = (0, wJ.g)("Scene", "createDefaultLight")), (hZ = nc.prototype).createDefaultCamera ?? (hZ.createDefaultCamera = (0, wJ.g)("Scene", "createDefaultCamera")), (SZ = nc.prototype).createDefaultCameraOrLight ?? (SZ.createDefaultCameraOrLight = (0, wJ.g)("Scene", "createDefaultCameraOrLight")), (RZ = nc.prototype).createDefaultSkybox ?? (RZ.createDefaultSkybox = (0, wJ.g)("Scene", "createDefaultSkybox")), (CZ = nc.prototype).createDefaultEnvironment ?? (CZ.createDefaultEnvironment = (0, wJ.g)("Scene", "createDefaultEnvironment")), (tZ = nc.prototype).createDefaultVRExperience ?? (tZ.createDefaultVRExperience = (0, wJ.g)("Scene", "createDefaultVRExperience")), (gZ = nc.prototype).createDefaultXRExperienceAsync ?? (gZ.createDefaultXRExperienceAsync = (0, wJ.g)("Scene", "createDefaultXRExperienceAsync")), (pZ = nc.prototype).getGlowLayerByName ?? (pZ.getGlowLayerByName = (0, wJ.g)("Scene", "getGlowLayerByName")), (qZ = nc.prototype).getHighlightLayerByName ?? (qZ.getHighlightLayerByName = (0, wJ.g)("Scene", "getHighlightLayerByName")), (jZ = nc.prototype).getSelectionOutlineLayerByName ?? (jZ.getSelectionOutlineLayerByName = (0, wJ.g)("Scene", "getSelectionOutlineLayerByName")), (IZ = nc.prototype).removeLensFlareSystem ?? (IZ.removeLensFlareSystem = (0, wJ.g)("Scene", "removeLensFlareSystem")), (wZ = nc.prototype).addLensFlareSystem ?? (wZ.addLensFlareSystem = (0, wJ.g)("Scene", "addLensFlareSystem")), (LZ = nc.prototype).getLensFlareSystemByName ?? (LZ.getLensFlareSystemByName = (0, wJ.g)("Scene", "getLensFlareSystemByName")), (AZ = nc.prototype).getLensFlareSystemByID ?? (AZ.getLensFlareSystemByID = (0, wJ.g)("Scene", "getLensFlareSystemByID")), (bZ = nc.prototype).getLensFlareSystemById ?? (bZ.getLensFlareSystemById = (0, wJ.g)("Scene", "getLensFlareSystemById")), (EZ = nc.prototype).getPhysicsEngine ?? (EZ.getPhysicsEngine = (0, wJ.g)("Scene", "getPhysicsEngine")), (HZ = nc.prototype).enablePhysics ?? (HZ.enablePhysics = (0, wJ.g)("Scene", "enablePhysics")), (aZ = nc.prototype).disablePhysicsEngine ?? (aZ.disablePhysicsEngine = (0, wJ.g)("Scene", "disablePhysicsEngine")), (vZ = nc.prototype).isPhysicsEnabled ?? (vZ.isPhysicsEnabled = (0, wJ.g)("Scene", "isPhysicsEnabled")), (zZ = nc.prototype).deleteCompoundImpostor ?? (zZ.deleteCompoundImpostor = (0, wJ.g)("Scene", "deleteCompoundImpostor")), (QZ = nc.prototype).removeReflectionProbe ?? (QZ.removeReflectionProbe = (0, wJ.g)("Scene", "removeReflectionProbe")), (VZ = nc.prototype).addReflectionProbe ?? (VZ.addReflectionProbe = (0, wJ.g)("Scene", "addReflectionProbe")), (GZ = nc.prototype).getBoundingBoxRenderer ?? (GZ.getBoundingBoxRenderer = (0, wJ.g)("Scene", "getBoundingBoxRenderer")), (kZ = nc.prototype).enableDepthRenderer ?? (kZ.enableDepthRenderer = (0, wJ.g)("Scene", "enableDepthRenderer")), (dZ = nc.prototype).disableDepthRenderer ?? (dZ.disableDepthRenderer = (0, wJ.g)("Scene", "disableDepthRenderer")), (MZ = nc.prototype).enableFluidRenderer ?? (MZ.enableFluidRenderer = (0, wJ.g)("Scene", "enableFluidRenderer")), (YZ = nc.prototype).disableFluidRenderer ?? (YZ.disableFluidRenderer = (0, wJ.g)("Scene", "disableFluidRenderer")), (uZ = nc.prototype).enableGeometryBufferRenderer ?? (uZ.enableGeometryBufferRenderer = (0, wJ.g)("Scene", "enableGeometryBufferRenderer")), (OZ = nc.prototype).disableGeometryBufferRenderer ?? (OZ.disableGeometryBufferRenderer = (0, wJ.g)("Scene", "disableGeometryBufferRenderer")), (KZ = nc.prototype).enableIblCdfGenerator ?? (KZ.enableIblCdfGenerator = (0, wJ.g)("Scene", "enableIblCdfGenerator")), (lZ = nc.prototype).disableIblCdfGenerator ?? (lZ.disableIblCdfGenerator = (0, wJ.g)("Scene", "disableIblCdfGenerator")), (NZ = nc.prototype).getOutlineRenderer ?? (NZ.getOutlineRenderer = (0, wJ.g)("Scene", "getOutlineRenderer")), (yZ = nc.prototype).enablePrePassRenderer ?? (yZ.enablePrePassRenderer = (0, wJ.g)("Scene", "enablePrePassRenderer")), (DZ = nc.prototype).disablePrePassRenderer ?? (DZ.disablePrePassRenderer = (0, wJ.g)("Scene", "disablePrePassRenderer")), (BZ = nc.prototype).enableSubSurfaceForPrePass ?? (BZ.enableSubSurfaceForPrePass = (0, wJ.g)("Scene", "enableSubSurfaceForPrePass")), (rZ = nc.prototype).disableSubSurfaceForPrePass ?? (rZ.disableSubSurfaceForPrePass = (0, wJ.g)("Scene", "disableSubSurfaceForPrePass")), (mZ = nc.prototype).pickSprite ?? (mZ.pickSprite = (0, wJ.g)("Scene", "pickSprite")), (fZ = nc.prototype).pickSpriteWithRay ?? (fZ.pickSpriteWithRay = (0, wJ.g)("Scene", "pickSpriteWithRay")), (XZ = nc.prototype).multiPickSprite ?? (XZ.multiPickSprite = (0, wJ.g)("Scene", "multiPickSprite")), (UZ = nc.prototype).multiPickSpriteWithRay ?? (UZ.multiPickSpriteWithRay = (0, wJ.g)("Scene", "multiPickSpriteWithRay")), (TZ = nc.prototype).setPointerOverSprite ?? (TZ.setPointerOverSprite = (0, wJ.g)("Scene", "setPointerOverSprite")), (oZ = nc.prototype).getPointerOverSprite ?? (oZ.getPointerOverSprite = (0, wJ.g)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(nc.prototype, "mainSoundTrack") || Object.defineProperty(nc.prototype, "mainSoundTrack", (0, wJ.f)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(nc.prototype, "soundTracks") || Object.defineProperty(nc.prototype, "soundTracks", (0, wJ.f)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(nc.prototype, "audioEnabled") || Object.defineProperty(nc.prototype, "audioEnabled", (0, wJ.f)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(nc.prototype, "headphone") || Object.defineProperty(nc.prototype, "headphone", (0, wJ.f)("Scene", "headphone")), Object.getOwnPropertyDescriptor(nc.prototype, "audioListenerPositionProvider") || Object.defineProperty(nc.prototype, "audioListenerPositionProvider", (0, wJ.f)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(nc.prototype, "audioListenerRotationProvider") || Object.defineProperty(nc.prototype, "audioListenerRotationProvider", (0, wJ.f)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(nc.prototype, "audioPositioningRefreshRate") || Object.defineProperty(nc.prototype, "audioPositioningRefreshRate", (0, wJ.f)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(nc.prototype, "selectionOctree") || Object.defineProperty(nc.prototype, "selectionOctree", (0, wJ.f)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(nc.prototype, "debugLayer") || Object.defineProperty(nc.prototype, "debugLayer", (0, wJ.f)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(nc.prototype, "gamepadManager") || Object.defineProperty(nc.prototype, "gamepadManager", (0, wJ.f)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(nc.prototype, "simplificationQueue") || Object.defineProperty(nc.prototype, "simplificationQueue", (0, wJ.f)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(nc.prototype, "onBeforePhysicsObservable") || Object.defineProperty(nc.prototype, "onBeforePhysicsObservable", (0, wJ.f)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(nc.prototype, "onAfterPhysicsObservable") || Object.defineProperty(nc.prototype, "onAfterPhysicsObservable", (0, wJ.f)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(nc.prototype, "reflectionProbes") || Object.defineProperty(nc.prototype, "reflectionProbes", (0, wJ.f)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(nc.prototype, "forceShowBoundingBoxes") || Object.defineProperty(nc.prototype, "forceShowBoundingBoxes", (0, wJ.f)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(nc.prototype, "depthPeelingRenderer") || Object.defineProperty(nc.prototype, "depthPeelingRenderer", (0, wJ.f)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(nc.prototype, "useOrderIndependentTransparency") || Object.defineProperty(nc.prototype, "useOrderIndependentTransparency", (0, wJ.f)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(nc.prototype, "fluidRenderer") || Object.defineProperty(nc.prototype, "fluidRenderer", (0, wJ.f)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(nc.prototype, "geometryBufferRenderer") || Object.defineProperty(nc.prototype, "geometryBufferRenderer", (0, wJ.f)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(nc.prototype, "iblCdfGenerator") || Object.defineProperty(nc.prototype, "iblCdfGenerator", (0, wJ.f)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(nc.prototype, "prePassRenderer") || Object.defineProperty(nc.prototype, "prePassRenderer", (0, wJ.f)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(nc.prototype, "subSurfaceConfiguration") || Object.defineProperty(nc.prototype, "subSurfaceConfiguration", (0, wJ.f)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(nc.prototype, "spriteManagers") || Object.defineProperty(nc.prototype, "spriteManagers", (0, wJ.f)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(nc.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(nc.prototype, "onBeforeSpritesRenderingObservable", (0, wJ.f)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(nc.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(nc.prototype, "onAfterSpritesRenderingObservable", (0, wJ.f)("Scene", "onAfterSpritesRenderingObservable"))
  },
  42117: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ,
      h: () => sJ
    });
    class eJ {}
    eJ.NAME_EFFECTLAYER = "EffectLayer", eJ.NAME_LAYER = "Layer", eJ.NAME_LENSFLARESYSTEM = "LensFlareSystem", eJ.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", eJ.NAME_PARTICLESYSTEM = "ParticleSystem", eJ.NAME_GAMEPAD = "Gamepad", eJ.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", eJ.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", eJ.NAME_PREPASSRENDERER = "PrePassRenderer", eJ.NAME_DEPTHRENDERER = "DepthRenderer", eJ.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", eJ.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", eJ.NAME_SPRITE = "Sprite", eJ.NAME_SUBSURFACE = "SubSurface", eJ.NAME_OUTLINERENDERER = "Outline", eJ.NAME_PROCEDURALTEXTURE = "ProceduralTexture", eJ.NAME_SHADOWGENERATOR = "ShadowGenerator", eJ.NAME_OCTREE = "LsJ", eJ.NAME_PHYSICSENGINE = "PhysicsEngine", eJ.NAME_AUDIO = "Audio", eJ.NAME_FLUIDRENDERER = "FluidRenderer", eJ.NAME_IBLCDFGENERATOR = "iblCDFGenerator", eJ.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", eJ.STEP_ISREADYFORMESH_EFFECTLAYER = 0, eJ.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, eJ.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, eJ.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, eJ.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, eJ.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, eJ.STEP_BEFORECAMERADRAW_PREPASS = 0, eJ.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, eJ.STEP_BEFORECAMERADRAW_LAYER = 2, eJ.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, eJ.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, eJ.STEP_BEFORERENDERINGMESH_PREPASS = 0, eJ.STEP_BEFORERENDERINGMESH_OUTLINE = 1, eJ.STEP_AFTERRENDERINGMESH_PREPASS = 0, eJ.STEP_AFTERRENDERINGMESH_OUTLINE = 1, eJ.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, eJ.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, eJ.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, eJ.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, eJ.STEP_BEFORECLEAR_PREPASS = 1, eJ.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, eJ.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, eJ.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, eJ.STEP_AFTERCAMERADRAW_PREPASS = 0, eJ.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, eJ.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, eJ.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, eJ.STEP_AFTERCAMERADRAW_LAYER = 4, eJ.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, eJ.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, eJ.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, eJ.STEP_AFTERRENDER_AUDIO = 0, eJ.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, eJ.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, eJ.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, eJ.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, eJ.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, eJ.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, eJ.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, eJ.STEP_POINTERMOVE_SPRITE = 0, eJ.STEP_POINTERDOWN_SPRITE = 0, eJ.STEP_POINTERUP_SPRITE = 0;
    class sJ extends Array {
      constructor(JJ) {
        super(...JJ)
      }
      static Create() {
        return Object.create(sJ.prototype)
      }
      registerStep(JJ, ZJ, cJ) {
        let eJ, sJ = 0;
        for (; sJ < this.length; sJ++) {
          if (eJ = this[sJ].index, JJ < eJ) break
        }
        this.splice(sJ, 0, {
          index: JJ,
          component: ZJ,
          action: cJ.bind(ZJ)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  41949: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => PJ,
      h: () => eJ,
      i: () => sJ,
      j: () => nJ
    });

    function eJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      function WJ(JJ) {
        if (void 0 !== JJ && "function" !== typeof JJ) throw new TypeError("Function expected");
        return JJ
      }
      for (var PJ, xJ = eJ.kind, FJ = "getter" === xJ ? "get" : "setter" === xJ ? "set" : "value", iJ = !ZJ && JJ ? eJ.static ? JJ : JJ.prototype : null, hJ = ZJ || (iJ ? Object.getOwnPropertyDescriptor(iJ, eJ.name) : {}), SJ = !1, RJ = cJ.length - 1; RJ >= 0; RJ--) {
        var CJ = {};
        for (var tJ in eJ) CJ[tJ] = "access" === tJ ? {} : eJ[tJ];
        for (var tJ in eJ.access) CJ.access[tJ] = eJ.access[tJ];
        CJ.addInitializer = function(JJ) {
          if (SJ) throw new TypeError("Cannot add initializers after decoration has completed");
          nJ.push(WJ(JJ || null))
        };
        var gJ = (0, cJ[RJ])("accessor" === xJ ? {
          get: hJ.get,
          set: hJ.set
        } : hJ[FJ], CJ);
        if ("accessor" === xJ) {
          if (void 0 === gJ) continue;
          if (null === gJ || "object" !== typeof gJ) throw new TypeError("Object expected");
          (PJ = WJ(gJ.get)) && (hJ.get = PJ), (PJ = WJ(gJ.set)) && (hJ.set = PJ), (PJ = WJ(gJ.init)) && sJ.unshift(PJ)
        } else(PJ = WJ(gJ)) && ("field" === xJ ? sJ.unshift(PJ) : hJ[FJ] = PJ)
      }
      iJ && Object.defineProperty(iJ, eJ.name, hJ), SJ = !0
    }

    function sJ(JJ, ZJ, cJ) {
      for (var eJ = arguments.length > 2, sJ = 0; sJ < ZJ.length; sJ++) cJ = eJ ? ZJ[sJ].call(JJ, cJ) : ZJ[sJ].call(JJ);
      return eJ ? cJ : void 0
    }

    function nJ(JJ, ZJ, cJ) {
      return "symbol" === typeof ZJ && (ZJ = ZJ.description ? "[".concat(ZJ.description, "]") : ""), Object.defineProperty(JJ, "name", {
        configurable: !0,
        value: cJ ? "".concat(cJ, " ", ZJ) : ZJ
      })
    }
    Object.create;
    Object.create;

    function WJ(JJ, ZJ, cJ, eJ) {
      if ("a" === cJ && !eJ) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof ZJ ? JJ !== ZJ || !eJ : !ZJ.has(JJ)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === cJ ? eJ : "a" === cJ ? eJ.call(JJ) : eJ ? eJ.value : ZJ.get(JJ)
    }

    function PJ(JJ, ZJ, cJ, eJ, sJ) {
      if ("m" === eJ) throw new TypeError("Private method is not writable");
      if ("a" === eJ && !sJ) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof ZJ ? JJ !== ZJ || !sJ : !ZJ.has(JJ)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === eJ ? sJ.call(JJ, cJ) : sJ ? sJ.value = cJ : ZJ.set(JJ, cJ), cJ
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);