export const id = 303;
export const ids = [303];
export const modules = {
  43483: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => TV,
      g: () => jV,
      k: () => gV
    });
    var tV = PV(43267),
      pV = PV(41666),
      fV = PV(43405),
      IV = PV(43305);
    class SV {
      get WK() {
        return this._isDisposed
      }
      constructor(VV, XV, PV) {
        let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          SV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          gV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          jV = arguments.length > 7 ? arguments[7] : void 0,
          ZV = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, IV.d)(), VV && VV.xJ ? this._engine = VV.xJ().QL() : this._engine = VV, this._updatable = PV, this._instanced = SV, this._divisor = jV || 1, this._label = ZV, XV instanceof tV.b ? (this._data = null, this._buffer = XV) : (this._data = XV, this._buffer = null), this.byteStride = gV ? pV : pV * Float32Array.BYTES_PER_ELEMENT, fV || this.create()
      }
      createVertexBuffer(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          IV = arguments.length > 6 ? arguments[6] : void 0;
        const SV = fV ? XV : XV * Float32Array.BYTES_PER_ELEMENT,
          jV = tV ? fV ? tV : tV * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new gV(this._engine, this, VV, this._updatable, !0, jV, void 0 === pV ? this._instanced : pV, SV, PV, void 0, void 0, !0, this._divisor || IV)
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
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !VV && this._buffer || (VV = VV || this._data, VV && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, VV), this._data = VV) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(VV, this._label), this._data = VV) : this._buffer = this._engine.createVertexBuffer(VV, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.yc > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.yc, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.yc, void 0, this._label));
          pV.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(VV) {
        this.create(VV)
      }
      updateDirectly(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, VV, tV ? XV : XV * Float32Array.BYTES_PER_ELEMENT, PV ? PV * this.byteStride : void 0), this._data = 0 === XV && void 0 === PV ? VV : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class gV {
      get WK() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(VV) {
        const XV = 0 != VV;
        this._instanceDivisor = VV, XV !== this._instanced && (this._instanced = XV, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const VV = this.getData();
        return VV ? Array.isArray(VV) ? VV.length / (this.byteStride / 4) - this.byteOffset / 4 : (VV.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(VV, XV, PV, tV, pV, IV, cV, bV, kV, LV) {
        let TV, wV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          nV = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          eV = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          sV = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = VV, "object" === typeof tV && null !== tV ? (TV = tV.updatable ?? !1, pV = tV.postponeInternalCreation, IV = tV.stride, cV = tV.instanced, bV = tV.offset, kV = tV.size, LV = tV.type, wV = tV.normalized ?? !1, nV = tV.useBytes ?? !1, eV = tV.divisor ?? 1, sV = tV.takeBufferOwnership ?? !1, this._label = tV.label) : TV = !!tV, XV instanceof SV ? (this._buffer = XV, this._ownsBuffer = sV) : (this._buffer = new SV(VV, XV, TV, IV, pV, cV, nV, eV, this._label), this._ownsBuffer = !0), this.uniqueId = gV._Counter++, this._kind = PV, void 0 === LV) {
          const VV = this.getData();
          this.type = VV ? ZV(VV) : gV.FLOAT
        } else this.type = LV;
        const YV = (0, fV.q)(this.type);
        nV ? (this._size = kV || (IV ? IV / YV : jV(PV)), this.byteStride = IV || this._buffer.byteStride || this._size * YV, this.byteOffset = bV || 0) : (this._size = kV || IV || jV(PV), this.byteStride = IV ? IV * YV : this._buffer.byteStride || this._size * YV, this.byteOffset = (bV || 0) * YV), this.normalized = wV, this._instanced = void 0 !== cV && cV, this._instanceDivisor = cV ? eV : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(VV) {
        switch (VV) {
          case gV.BYTE:
            return 0;
          case gV.UNSIGNED_BYTE:
            return 1;
          case gV.SHORT:
            return 2;
          case gV.UNSIGNED_SHORT:
            return 3;
          case gV.INT:
            return 4;
          case gV.UNSIGNED_INT:
            return 5;
          case gV.FLOAT:
            return 6;
          case gV.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${VV}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (gV._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(VV, XV) {
        const PV = this.getData();
        return PV ? (0, fV.n)(PV, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, VV, XV) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, fV.q)(this.type)
      }
      spV() {
        return this.byteOffset / (0, fV.q)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, fV.q)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(VV) {
        this._buffer.create(VV), this._alignBuffer()
      }
      update(VV) {
        this._buffer.update(VV), this._alignBuffer()
      }
      updateDirectly(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(VV, XV, void 0, PV), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(VV, XV) {
        (0, fV.g)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, VV, this.normalized, ((VV, PV) => {
          for (let tV = 0; tV < this._size; tV++) XV(VV[tV], PV + tV)
        }))
      }
      _alignBuffer() {}
    }

    function jV(VV) {
      switch (VV) {
        case gV.UVKind:
        case gV.UV2Kind:
        case gV.UV3Kind:
        case gV.UV4Kind:
        case gV.UV5Kind:
        case gV.UV6Kind:
          return 2;
        case gV.NormalKind:
        case gV.PositionKind:
          return 3;
        case gV.ColorKind:
        case gV.ColorInstanceKind:
        case gV.MatricesIndicesKind:
        case gV.MatricesIndicesExtraKind:
        case gV.MatricesWeightsKind:
        case gV.MatricesWeightsExtraKind:
        case gV.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + VV + "'")
      }
    }

    function ZV(VV) {
      return VV instanceof Int8Array ? gV.BYTE : VV instanceof Uint8Array ? gV.UNSIGNED_BYTE : VV instanceof Int16Array ? gV.SHORT : VV instanceof Uint16Array ? gV.UNSIGNED_SHORT : VV instanceof Int32Array ? gV.INT : VV instanceof Uint32Array ? gV.UNSIGNED_INT : gV.FLOAT
    }

    function cV(VV) {
      return (0, fV.q)(VV)
    }

    function bV(VV, XV, PV, tV, pV, IV, SV, gV) {
      (0, fV.g)(VV, XV, PV, tV, pV, IV, SV, ((VV, XV) => {
        for (let PV = 0; PV < tV; PV++) gV(VV[PV], XV + PV)
      }))
    }

    function kV(VV, XV, PV, tV, pV, IV, SV, gV) {
      return (0, fV.n)(VV, XV, PV, tV, pV, IV, SV, gV)
    }
    gV._Counter = 0, gV.BYTE = 5120, gV.UNSIGNED_BYTE = 5121, gV.SHORT = 5122, gV.UNSIGNED_SHORT = 5123, gV.INT = 5124, gV.UNSIGNED_INT = 5125, gV.FLOAT = 5126, gV.HALF_FLOAT = 5131, gV.PositionKind = "position", gV.NormalKind = "normal", gV.TangentKind = "tangent", gV.UVKind = "uv", gV.UV2Kind = "uv2", gV.UV3Kind = "uv3", gV.UV4Kind = "uv4", gV.UV5Kind = "uv5", gV.UV6Kind = "uv6", gV.ColorKind = "color", gV.ColorInstanceKind = "instanceColor", gV.MatricesIndicesKind = "matricesIndices", gV.MatricesWeightsKind = "matricesWeights", gV.MatricesIndicesExtraKind = "matricesIndicesExtra", gV.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let LV = !1;

    function TV() {
      LV || (LV = !0, gV.DeduceStride = jV, gV.GetDataType = ZV, gV.GetTypeByteLength = cV, gV.ForEach = bV, gV.GetFloatData = kV)
    }
  },
  43267: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    class tV {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.yc = 0, this.is32Bits = !1, this.uniqueId = tV._Counter++
      }
    }
    tV._Counter = 0
  },
  43476: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(39969),
      pV = PV(43483);
    class fV {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || XV && !this.pickedMesh.isVerticesDataPresent(pV.k.NormalKind)) return null;
        let PV, fV = this.pickedMesh.EfV();
        0 === fV?.length && (fV = null);
        const IV = tV.l.hL[0],
          SV = tV.l.hL[1],
          gV = tV.l.hL[2];
        if (XV) {
          const VV = this.pickedMesh.getVerticesData(pV.k.NormalKind);
          let XV = fV ? tV.o.FromArrayToRef(VV, 3 * fV[3 * this.faceId], IV) : IV.IPV(VV[3 * this.faceId * 3], VV[3 * this.faceId * 3 + 1], VV[3 * this.faceId * 3 + 2]),
            jV = fV ? tV.o.FromArrayToRef(VV, 3 * fV[3 * this.faceId + 1], SV) : SV.IPV(VV[3 * (3 * this.faceId + 1)], VV[3 * (3 * this.faceId + 1) + 1], VV[3 * (3 * this.faceId + 1) + 2]),
            ZV = fV ? tV.o.FromArrayToRef(VV, 3 * fV[3 * this.faceId + 2], gV) : gV.IPV(VV[3 * (3 * this.faceId + 2)], VV[3 * (3 * this.faceId + 2) + 1], VV[3 * (3 * this.faceId + 2) + 2]);
          XV = XV.scale(this.bu), jV = jV.scale(this.bv), ZV = ZV.scale(1 - this.bu - this.bv), PV = new tV.o(XV.x + jV.x + ZV.x, XV.y + jV.y + ZV.y, XV.z + jV.z + ZV.z)
        } else {
          const VV = this.pickedMesh.getVerticesData(pV.k.PositionKind),
            XV = fV ? tV.o.FromArrayToRef(VV, 3 * fV[3 * this.faceId], IV) : IV.IPV(VV[3 * this.faceId * 3], VV[3 * this.faceId * 3 + 1], VV[3 * this.faceId * 3 + 2]),
            jV = fV ? tV.o.FromArrayToRef(VV, 3 * fV[3 * this.faceId + 1], SV) : SV.IPV(VV[3 * (3 * this.faceId + 1)], VV[3 * (3 * this.faceId + 1) + 1], VV[3 * (3 * this.faceId + 1) + 2]),
            ZV = fV ? tV.o.FromArrayToRef(VV, 3 * fV[3 * this.faceId + 2], gV) : gV.IPV(VV[3 * (3 * this.faceId + 2)], VV[3 * (3 * this.faceId + 2) + 1], VV[3 * (3 * this.faceId + 2) + 2]),
            cV = XV.subtract(jV),
            bV = ZV.subtract(jV);
          PV = tV.o.Cross(cV, bV)
        }
        const jV = (VV, XV) => {
          if (-1 !== this.thinInstanceIndex) {
            const PV = VV._thinInstanceDataStorage.matrixData,
              pV = this.thinInstanceIndex << 4;
            if (PV && PV.length > pV) {
              const VV = tV.l.Matrix[0];
              tV.b.FromArrayToRef(PV, pV, VV), tV.o.TransformNormalToRef(XV, VV, XV)
            }
          }
          let PV = VV.getWorldMatrix();
          VV.nonUniformScaling && (tV.l.Matrix[0].oB(PV), PV = tV.l.Matrix[0], PV.setTranslationFromFloats(0, 0, 0), PV.invert(), PV.transposeToRef(tV.l.Matrix[1]), PV = tV.l.Matrix[1]), tV.o.TransformNormalToRef(XV, PV, XV)
        };
        if (VV && jV(this.pickedMesh, PV), this.ray) {
          const XV = tV.l.hL[0].oB(PV);
          VV || jV(this.pickedMesh, XV), tV.o.Dot(XV, this.ray.direction) > 0 && PV.negateInPlace()
        }
        return PV.normalize(), PV
      }
      getTextureCoordinates() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pV.k.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(VV)) return null;
        const XV = this.pickedMesh.EfV();
        if (!XV) return null;
        const PV = this.pickedMesh.getVerticesData(VV);
        if (!PV) return null;
        let fV = tV.n.FromArray(PV, 2 * XV[3 * this.faceId]),
          IV = tV.n.FromArray(PV, 2 * XV[3 * this.faceId + 1]),
          SV = tV.n.FromArray(PV, 2 * XV[3 * this.faceId + 2]);
        return fV = fV.scale(this.bu), IV = IV.scale(this.bv), SV = SV.scale(1 - this.bu - this.bv), new tV.n(fV.x + IV.x + SV.x, fV.y + IV.y + SV.y)
      }
    }
  },
  43305: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(43178);
    let pV = !1;

    function fV() {
      pV || (pV = !0, tV.ThinEngine.prototype.updateDynamicIndexBuffer = function(VV, XV) {
        let PV;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(VV), PV = VV.is32Bits ? XV instanceof Uint32Array ? XV : new Uint32Array(XV) : XV instanceof Uint16Array ? XV : new Uint16Array(XV), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, PV, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, tV.ThinEngine.prototype.updateDynamicVertexBuffer = function(VV, XV, PV, tV) {
        this.bindArrayBuffer(VV), void 0 === PV && (PV = 0);
        const pV = XV.byteLength || XV.length;
        void 0 === tV || tV >= pV && 0 === PV ? XV instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, PV, new Float32Array(XV)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, PV, XV) : XV instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, PV, new Float32Array(XV).subarray(0, tV / 4)) : (XV = ArrayBuffer.isView(XV) ? new Uint8Array(XV.buffer, XV.byteOffset, tV) : new Uint8Array(XV, 0, tV), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, PV, XV)), this._resetVertexBufferBinding()
      })
    }
  },
  43280: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    class tV {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          XV = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = XV, !VV && (VV = XV.createTexture(), !VV)) throw new Error("Unable to create webGL texture");
        this.set(VV)
      }
      setUsage() {}
      set(VV) {
        this._webGLTexture = VV
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(VV) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(VV)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const VV of this._MSAARenderBuffers) this._context.deleteRenderbuffer(VV);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[VV] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  43238: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => eV
    });
    var tV = PV(39997),
      pV = PV(43181),
      fV = PV(39991),
      IV = PV(41666),
      SV = PV(39985),
      gV = PV(43247);
    class jV {
      constructor() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, VV && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(VV) {
        this._zOffset !== VV && (this._zOffset = VV, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(VV) {
        this._zOffsetUnits !== VV && (this._zOffsetUnits = VV, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(VV) {
        this._cullFace !== VV && (this._cullFace = VV, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(VV) {
        this._cull !== VV && (this._cull = VV, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(VV) {
        this._depthFunc !== VV && (this._depthFunc = VV, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(VV) {
        this._depthMask !== VV && (this._depthMask = VV, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(VV) {
        this._depthTest !== VV && (this._depthTest = VV, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(VV) {
        this._frontFace !== VV && (this._frontFace = VV, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(VV) {
        this.isDirty && (this._isCullDirty && (this.cull ? VV.enable(VV.CULL_FACE) : VV.disable(VV.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (VV.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (VV.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? VV.enable(VV.DEPTH_TEST) : VV.disable(VV.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (VV.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (VV.enable(VV.POLYGON_OFFSET_FILL), VV.polygonOffset(this.zOffset, this.zOffsetUnits)) : VV.disable(VV.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (VV.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class ZV {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(VV) {
        this._func !== VV && (this._func = VV, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(VV) {
        this._backFunc !== VV && (this._backFunc = VV, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(VV) {
        this._funcRef !== VV && (this._funcRef = VV, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(VV) {
        this._funcMask !== VV && (this._funcMask = VV, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(VV) {
        this._opStencilFail !== VV && (this._opStencilFail = VV, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(VV) {
        this._opDepthFail !== VV && (this._opDepthFail = VV, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(VV) {
        this._opStencilDepthPass !== VV && (this._opStencilDepthPass = VV, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(VV) {
        this._backOpStencilFail !== VV && (this._backOpStencilFail = VV, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(VV) {
        this._backOpDepthFail !== VV && (this._backOpDepthFail = VV, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(VV) {
        this._backOpStencilDepthPass !== VV && (this._backOpStencilDepthPass = VV, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(VV) {
        this._mask !== VV && (this._mask = VV, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(VV) {
        this._enabled !== VV && (this._enabled = VV, this._isStencilTestDirty = !0)
      }
      constructor() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, VV && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(VV) {
        if (!VV) return;
        const XV = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = XV ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = XV ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = XV ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = XV ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = XV ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = XV ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = XV ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = XV ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = XV ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = XV ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = XV ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = XV ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? VV.enable(VV.STENCIL_TEST) : VV.disable(VV.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (VV.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (VV.stencilFuncSeparate(VV.FRONT, this.func, this.funcRef, this.funcMask), VV.stencilFuncSeparate(VV.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (VV.stencilOpSeparate(VV.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), VV.stencilOpSeparate(VV.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class cV {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = cV.ALWAYS, this.opStencilFail = cV.KEEP, this.opDepthFail = cV.KEEP, this.opStencilDepthPass = cV.REPLACE, this.backFunc = cV.ALWAYS, this.backOpStencilFail = cV.KEEP, this.backOpDepthFail = cV.KEEP, this.backOpStencilDepthPass = cV.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(VV) {
        this.func = VV
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(VV) {
        this.backFunc = VV
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(VV) {
        this.funcRef = VV
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(VV) {
        this.funcMask = VV
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(VV) {
        this.opStencilFail = VV
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(VV) {
        this.opDepthFail = VV
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(VV) {
        this.opStencilDepthPass = VV
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(VV) {
        this.backOpStencilFail = VV
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(VV) {
        this.backOpDepthFail = VV
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(VV) {
        this.backOpStencilDepthPass = VV
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(VV) {
        this.mask = VV
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(VV) {
        this.enabled = VV
      }
    }
    cV.ALWAYS = 519, cV.KEEP = 7680, cV.REPLACE = 7681;
    var bV = PV(43249),
      kV = PV(43221),
      LV = PV(43171),
      TV = PV(43203),
      wV = PV(43212);

    function nV(VV, XV) {
      if (XV) {
        const {
          requestAnimationFrame: PV
        } = XV;
        if ("function" === typeof PV) return PV(VV)
      }
      if ((0, TV.k)()) {
        const {
          requestAnimationFrame: PV
        } = XV || window;
        if ("function" === typeof PV) return PV(VV)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(VV);
      return setTimeout(VV, 16)
    }
    class eV {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(VV) {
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
      get UfV() {
        return this._useReverseDepthBuffer
      }
      set UfV(VV) {
        VV !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = VV, this._depthCullingState.depthFunc = VV ? 518 : 515)
      }
      setColorWrite(VV) {
        VV !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = VV)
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
      _getGlobalDefines(VV) {
        if (VV) return this.isNDCHalfZRange ? VV.IS_NDC_HALF_ZRANGE = "" : delete VV.IS_NDC_HALF_ZRANGE, this.UfV ? VV.USE_REVERSE_DEPTHBUFFER = "" : delete VV.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? VV.USE_EXACT_SRGB_CONVERSIONS = "" : delete VV.USE_EXACT_SRGB_CONVERSIONS);
        {
          let VV = "";
          return this.isNDCHalfZRange && (VV += "#define IS_NDC_HALF_ZRANGE"), this.UfV && (VV && (VV += "\n"), VV += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (VV && (VV += "\n"), VV += "#define USE_EXACT_SRGB_CONVERSIONS"), VV
        }
      }
      _rebuildInternalTextures() {
        const VV = this._internalTexturesCache.slice();
        for (const XV of VV) XV._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const VV = this._renderTargetWrapperCache.slice();
        for (const XV of VV) XV.textures?.some((VV => 15 === VV.source)) || XV._rebuild()
      }
      _rebuildEffects() {
        for (const VV in this._compiledEffects) {
          const XV = this._compiledEffects[VV];
          XV._pipelineContext = null, XV._prepareEffect()
        }
        pV.c.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        IV.d.Warn(this.name + " context successfully restored."), this.BL.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(VV) {
        setTimeout((() => {
          this._clearEmptyResources();
          const XV = this._depthCullingState.depthTest,
            PV = this._depthCullingState.depthFunc,
            tV = this._depthCullingState.depthMask,
            pV = this._stencilState.stencilTest;
          VV(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = XV, this._depthCullingState.depthFunc = PV, this._depthCullingState.depthMask = tV, this._stencilState.stencilTest = pV, this._flagContextRestored()
        }), 0)
      }
      get WK() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(VV) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(VV) {}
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
          const VV = new Uint8Array(4),
            XV = [VV, VV, VV, VV, VV, VV];
          this._emptyCubeTexture = this.createRawCubeTexture(XV, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(VV) {
        this._framebufferDimensionsObject = VV
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(VV) {
        if (!VV) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const XV = this._activeRenderLoops.indexOf(VV);
        XV >= 0 && (this._activeRenderLoops.splice(XV, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: VV
            } = this.customAnimationFrameRequester;
            VV && VV(this.customAnimationFrameRequester.qL), delete this.customAnimationFrameRequester.qL
          }
        } else if (0 !== this._frameHandler) {
          const VV = this._frameHandler;
          if (this._frameHandler = 0, (0, TV.k)()) {
            const {
              cancelAnimationFrame: XV
            } = this.getHostWindow() || window;
            if ("function" === typeof XV) return XV(VV)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(VV);
          return clearTimeout(VV)
        }
      }
      LO() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      lc() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(VV) {
        this._maxFPS = VV, void 0 !== VV && (this._minFrameTime = VV <= 0 ? Number.MAX_VALUE : 1e3 / VV)
      }
      _isOverFrameTime(VV) {
        if (!VV || void 0 === this._maxFPS) return !1;
        const XV = VV - this._lastFrameTime;
        return this._lastFrameTime = VV, this._renderAccumulator += XV, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(VV) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(VV)) {
          let VV = !0;
          (this.WK || !this.renderEvenInBackground && this._windowIsBackground) && (VV = !1), VV && (this.LO(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.lc())
        }
      }
      _renderLoop(VV) {
        this._processFrame(VV), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let VV = 0; VV < this._activeRenderLoops.length; VV++) {
          (0, this._activeRenderLoops[VV])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(VV, XV) {
        return nV(VV, XV)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.qL = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.qL) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(VV) {
        -1 === this._activeRenderLoops.indexOf(VV) && (this._activeRenderLoops.push(VV), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(VV) {
        this._depthCullingState.depthTest = VV
      }
      setZOffset(VV) {
        this._depthCullingState.zOffset = this.UfV ? -VV : VV
      }
      getZOffset() {
        const VV = this._depthCullingState.zOffset;
        return this.UfV ? -VV : VV
      }
      setZOffsetUnits(VV) {
        this._depthCullingState.zOffsetUnits = this.UfV ? -VV : VV
      }
      getZOffsetUnits() {
        const VV = this._depthCullingState.zOffsetUnits;
        return this.UfV ? -VV : VV
      }
      getHostWindow() {
        return (0, TV.k)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(VV) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const VV of this.scenes) VV._rebuildTextures();
        for (const VV of this._virtualScenes) VV._rebuildTextures()
      }
      _releaseRenderTargetWrapper(VV) {
        const XV = this._renderTargetWrapperCache.indexOf(VV); - 1 !== XV && this._renderTargetWrapperCache.splice(XV, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(VV, XV, PV) {
        const tV = XV || this.getRenderWidth(),
          pV = PV || this.getRenderHeight(),
          fV = VV.x || 0,
          IV = VV.y || 0;
        this._cachedViewport = VV, this._viewport(fV * tV, IV * pV, tV * VV.width, pV * VV.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(VV) {
        return new Path2D(VV)
      }
      get description() {
        let VV = this.name + this.version;
        return this._caps.parallelShaderCompile && (VV += " - Parallel shader compilation"), VV
      }
      _createTextureBase(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          SV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          gV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          jV = arguments.length > 7 ? arguments[7] : void 0,
          ZV = arguments.length > 8 ? arguments[8] : void 0,
          cV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          bV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          kV = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          TV = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          wV = arguments.length > 13 ? arguments[13] : void 0,
          nV = arguments.length > 14 ? arguments[14] : void 0,
          sV = arguments.length > 15 ? arguments[15] : void 0;
        const YV = "data:" === (VV = VV || "").substring(0, 5),
          UV = "blob:" === VV.substring(0, 5),
          CV = YV && -1 !== VV.indexOf(";base64,"),
          lV = bV || new LV.e(this, 1);
        lV !== bV && (lV.label = VV.substring(0, 60));
        const EV = VV;
        !this._transformTextureUrl || CV || bV || cV || (VV = this._transformTextureUrl(VV)), EV !== VV && (lV._originalUrl = EV);
        const OV = VV.lastIndexOf(".");
        let FV = TV || (OV > -1 ? VV.substring(OV).toLowerCase() : "");
        FV.indexOf("?") > -1 && (FV = FV.split("?")[0]);
        const KV = eV.GetCompatibleTextureLoader(FV, wV);
        tV && tV.addPendingData(lV), lV.url = VV, lV.generateMipMaps = !XV, lV.samplingMode = pV, lV.invertY = PV, lV._useSRGBBuffer = this._getUseSRGBBuffer(!!sV, XV), this._doNotHandleContextLost || (lV._buffer = cV);
        let rV = null;
        SV && !bV && (rV = lV.onLoadedObservable.add(SV)), bV || this._internalTexturesCache.push(lV);
        const WV = (PV, bV) => {
          tV && tV.removePendingData(lV), VV === EV ? (rV && lV.onLoadedObservable.remove(rV), fV.c.UseFallbackTexture && VV !== fV.c.FallbackTexture && this._createTextureBase(fV.c.FallbackTexture, XV, lV.invertY, tV, pV, null, gV, jV, ZV, cV, lV), PV = (PV || "Unknown error") + (fV.c.UseFallbackTexture ? " - Fallback texture was used" : ""), lV.onErrorObservable.notifyObservers({
            message: PV,
            exception: bV
          }), gV && gV(PV, bV)) : (IV.d.Warn(`Failed to load ${VV}, falling back to ${EV}`), this._createTextureBase(EV, XV, lV.invertY, tV, pV, SV, gV, jV, ZV, cV, lV, kV, TV, wV, nV, sV))
        };
        if (KV) {
          const XV = async VV => {
            (await KV).loadData(VV, lV, ((VV, XV, PV, fV, IV, SV) => {
              SV ? WV("TextureLoader failed to load data") : jV(lV, FV, tV, {
                width: VV,
                height: XV
              }, lV.invertY, !PV, fV, (() => (IV(), !1)), pV)
            }), nV)
          };
          if (cV) {
            const VV = async VV => {
              try {
                await XV(VV)
              } catch (PV) {
                WV("Failed to parse texture data", PV)
              }
            };
            cV instanceof ArrayBuffer ? VV(new Uint8Array(cV)) : ArrayBuffer.isView(cV) ? VV(cV) : gV && gV("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(VV, (async VV => {
            try {
              await XV(new Uint8Array(VV))
            } catch (PV) {
              WV("Failed to parse texture data", PV)
            }
          }), void 0, tV ? tV.offlineProvider : void 0, !0, ((VV, XV) => {
            WV("Unable to load " + (VV && VV.responseURL, XV))
          }))
        } else {
          const PV = VV => {
            UV && !this._doNotHandleContextLost && (lV._buffer = VV), jV(lV, FV, tV, VV, lV.invertY, XV, !1, ZV, pV)
          };
          !YV || CV ? cV && ("string" === typeof cV.decoding || cV.close) ? PV(cV) : eV._FileToolsLoadImage(VV || "", PV, WV, tV ? tV.offlineProvider : null, wV, lV.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof cV || cV instanceof ArrayBuffer || ArrayBuffer.isView(cV) || cV instanceof Blob ? eV._FileToolsLoadImage(cV, PV, WV, tV ? tV.offlineProvider : null, wV, lV.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : cV && PV(cV)
        }
        return lV
      }
      _rebuildBuffers() {
        for (const VV of this._uniformBuffers) VV._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, TV.f)() ? document : null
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
        for (const VV in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, VV) && (this._boundTexturesCache[VV] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(VV) {
        this._name = VV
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
      setHardwareScalingLevel(VV) {
        this._hardwareScalingLevel = VV, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(VV) {
        this._doNotHandleContextLost = VV
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(VV, XV, PV) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new jV, this._stencilStateComposer = new ZV, this._stencilState = new cV, this._alphaState = new bV.d(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new tV.b, this.onCanvasFocusObservable = new tV.b, this.onNewSceneAddedObservable = new tV.b, this.onResizeObservable = new tV.b, this.onCanvasPointerOutObservable = new tV.b, this.onEffectErrorObservable = new tV.b, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new tV.b, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = VV => this._renderLoop(VV), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new tV.b, this.onAfterShaderCompilationObservable = new tV.b, this.onBeginFrameObservable = new tV.b, this.onEndFrameObservable = new tV.b, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new tV.b, this.BL = new tV.b, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.HJ = new tV.b, this.onReleaseEffectsObservable = new tV.b, fV.c.Instances.push(this), this.startTime = gV.d.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, SV.c.SetMatrixPrecision(!!XV.useLargeWorldRendering || !!XV.useHighPrecisionMatrix), (0, TV.h)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), XV.antialias = VV ?? XV.antialias, XV.deterministicLockstep = XV.deterministicLockstep ?? !1, XV.lockstepMaxSteps = XV.lockstepMaxSteps ?? 4, XV.timeStep = XV.timeStep ?? 1 / 60, XV.stencil = XV.stencil ?? !0, this._audioContext = XV.audioEngineOptions?.audioContext ?? null, this._audioDestination = XV.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = XV.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!XV.doNotHandleContextLost, this._isStencilEnable = !!XV.stencil, this.useExactSrgbConversions = XV.useExactSrgbConversions ?? !1, this.canvasTabIndex = XV.canvasTabIndex ?? this.canvasTabIndex;
        const pV = (0, TV.k)() && window.devicePixelRatio || 1,
          IV = XV.limitDeviceRatio || pV;
        PV = PV || XV.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = PV, this._hardwareScalingLevel = PV ? 1 / Math.min(IV, pV) : 1, this._lastDevicePixelRatio = pV, this._creationOptions = XV
      }
      resize() {
        let VV, XV, PV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const VV = (0, TV.k)() && window.devicePixelRatio || 1,
            XV = this._lastDevicePixelRatio / VV;
          this._lastDevicePixelRatio = VV, this._hardwareScalingLevel *= XV
        }
        if ((0, TV.k)() && (0, TV.f)())
          if (this._renderingCanvas) {
            const PV = this._renderingCanvas.getBoundingClientRect?.();
            VV = this._renderingCanvas.clientWidth || PV?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, XV = this._renderingCanvas.clientHeight || PV?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else VV = window.innerWidth, XV = window.innerHeight;
        else VV = this._renderingCanvas ? this._renderingCanvas.width : 100, XV = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(VV / this._hardwareScalingLevel, XV / this._hardwareScalingLevel, PV)
      }
      setSize(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (VV |= 0, XV |= 0, !PV && this._renderingCanvas.width === VV && this._renderingCanvas.height === XV) return !1;
        if (this._renderingCanvas.width = VV, this._renderingCanvas.height = XV, this.scenes) {
          for (let VV = 0; VV < this.scenes.length; VV++) {
            const XV = this.scenes[VV];
            for (let VV = 0; VV < XV.cameras.length; VV++) {
              XV.cameras[VV]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV) {
        throw (0, kV.l)("engine.rawTexture")
      }
      createRawCubeTexture(VV, XV, PV, tV, pV, fV, IV, SV) {
        throw (0, kV.l)("engine.rawTexture")
      }
      createRawTexture3D(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
        throw (0, kV.l)("engine.rawTexture")
      }
      createRawTexture2DArray(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV) {
        throw (0, kV.l)("engine.rawTexture")
      }
      _sharedInit(VV) {
        this._renderingCanvas = VV
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const VV = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== VV.indexOf("Mobile") || -1 !== VV.indexOf("Mac") && (0, TV.f)() && "ontouchend" in document
        }, this._checkForMobile(), (0, TV.k)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(VV) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(VV, !1)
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
      _createImageBitmapFromSource(VV, XV) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(VV, XV) {
        return createImageBitmap(VV, XV)
      }
      resizeImageBitmap(VV, XV, PV) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(VV) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(VV, XV) {
        if ("undefined" === typeof document) return new OffscreenCanvas(VV, XV);
        const PV = document.createElement("canvas");
        return PV.width = VV, PV.height = XV, PV
      }
      createCanvas(VV, XV) {
        return eV._CreateCanvas(VV, XV)
      }
      static _FileToolsLoadImage(VV, XV, PV, tV, pV, fV, IV) {
        if (!wV.d.loadImage) throw (0, kV.l)("FileTools");
        return wV.d.loadImage(VV, XV, PV, tV, pV, fV, IV)
      }
      _loadFile(VV, XV, PV, tV, pV, fV) {
        const IV = (0, wV.j)(VV, XV, PV, tV, pV, fV);
        return this._activeRequests.push(IV), IV.onCompleteObservable.add((() => {
          const VV = this._activeRequests.indexOf(IV); - 1 !== VV && this._activeRequests.splice(VV, 1)
        })), IV
      }
      static _FileToolsLoadFile(VV, XV, PV, tV, pV, fV) {
        if (wV.d.loadFile) return wV.d.loadFile(VV, XV, PV, tV, pV, fV);
        throw (0, kV.l)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), pV.c.ResetCache();
        for (const XV of this._activeRequests) XV.abort();
        this._boundRenderFunction = null, this.HJ.notifyObservers(this), this.HJ.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, TV.k)() && window.removeEventListener("resize", this._checkForMobile);
        const VV = fV.c.Instances.indexOf(this);
        VV >= 0 && fV.c.Instances.splice(VV, 1), fV.c.Instances.length || (fV.c.OnEnginesDisposedObservable.notifyObservers(this), fV.c.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(VV) {
        throw (0, kV.l)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(VV, XV) {
        for (let PV = 0; PV < fV.c.Instances.length; PV++) {
          const tV = fV.c.Instances[PV];
          for (let PV = 0; PV < tV.scenes.length; PV++) tV.scenes[PV].markAllMaterialsAsDirty(VV, XV)
        }
      }
      static GetCompatibleTextureLoader(VV, XV) {
        return null
      }
    }
    eV._RenderPassIdCounter = 0, eV._RescalePostProcessFactory = null, eV.CollisionsEpsilon = .001, eV.QueueNewFrame = nV
  },
  43189: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersRepository : tV.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersStore : tV.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.IncludesShadersStore : tV.IncludesShadersStoreWGSL
      }
    }
    tV.ShadersRepository = "src/Shaders/", tV.ShadersStore = {}, tV.IncludesShadersStore = {}, tV.ShadersRepositoryWGSL = "src/ShadersWGSL/", tV.ShadersStoreWGSL = {}, tV.IncludesShadersStoreWGSL = {}
  },
  43209: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      i: () => sV,
      l: () => LV,
      n: () => kV,
      p: () => TV,
      t: () => eV,
      w: () => cV,
      y: () => jV,
      C: () => ZV,
      E: () => gV,
      F: () => SV
    });
    class tV {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(VV) {
        VV && this.program && VV(this.program)
      }
      setEngine(VV) {
        this.engine = VV
      }
      _fillEffectInformation(VV, XV, PV, tV, pV, fV, IV, SV) {
        const gV = this.engine;
        if (gV.supportsUniformBuffers)
          for (const ZV in XV) VV.bindUniformBlock(ZV, XV[ZV]);
        let jV;
        for (this.engine.getUniforms(this, PV).forEach(((VV, XV) => {
            tV[PV[XV]] = VV
          })), this._uniforms = tV, jV = 0; jV < pV.length; jV++) {
          null == VV.getUniform(pV[jV]) && (pV.splice(jV, 1), jV--)
        }
        pV.forEach(((VV, XV) => {
          fV[VV] = XV
        }));
        for (const ZV of gV.getAttributes(this, IV)) SV.push(ZV)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(VV, XV) {
        const PV = this._valueCache[VV],
          tV = XV.updateFlag;
        if (void 0 !== PV && PV === tV) return !1;
        const pV = XV.lfV();
        let fV = this._matrixValueCache[VV];
        if (void 0 !== PV && null !== PV && void 0 !== fV) {
          let XV = !0;
          for (let VV = 15; VV >= 0; VV--)
            if (fV[VV] !== pV[VV]) {
              XV = !1;
              break
            } if (XV) return this._valueCache[VV] = tV, !1
        }
        return void 0 === fV && (fV = this._matrixValueCache[VV] = new Float32Array(16)), fV.set(pV), this._valueCache[VV] = tV, !0
      }
      _cacheFloat2(VV, XV, PV) {
        let tV = this._valueCache[VV];
        if (!tV || 2 !== tV.length) return tV = [XV, PV], this._valueCache[VV] = tV, !0;
        let pV = !1;
        return tV[0] !== XV && (tV[0] = XV, pV = !0), tV[1] !== PV && (tV[1] = PV, pV = !0), pV
      }
      _cacheFloat3(VV, XV, PV, tV) {
        let pV = this._valueCache[VV];
        if (!pV || 3 !== pV.length) return pV = [XV, PV, tV], this._valueCache[VV] = pV, !0;
        let fV = !1;
        return pV[0] !== XV && (pV[0] = XV, fV = !0), pV[1] !== PV && (pV[1] = PV, fV = !0), pV[2] !== tV && (pV[2] = tV, fV = !0), fV
      }
      _cacheFloat4(VV, XV, PV, tV, pV) {
        let fV = this._valueCache[VV];
        if (!fV || 4 !== fV.length) return fV = [XV, PV, tV, pV], this._valueCache[VV] = fV, !0;
        let IV = !1;
        return fV[0] !== XV && (fV[0] = XV, IV = !0), fV[1] !== PV && (fV[1] = PV, IV = !0), fV[2] !== tV && (fV[2] = tV, IV = !0), fV[3] !== pV && (fV[3] = pV, IV = !0), IV
      }
      setInt(VV, XV) {
        const PV = this._valueCache[VV];
        void 0 !== PV && PV === XV || this.engine.setInt(this._uniforms[VV], XV) && (this._valueCache[VV] = XV)
      }
      setInt2(VV, XV, PV) {
        this._cacheFloat2(VV, XV, PV) && (this.engine.setInt2(this._uniforms[VV], XV, PV) || (this._valueCache[VV] = null))
      }
      setInt3(VV, XV, PV, tV) {
        this._cacheFloat3(VV, XV, PV, tV) && (this.engine.setInt3(this._uniforms[VV], XV, PV, tV) || (this._valueCache[VV] = null))
      }
      setInt4(VV, XV, PV, tV, pV) {
        this._cacheFloat4(VV, XV, PV, tV, pV) && (this.engine.setInt4(this._uniforms[VV], XV, PV, tV, pV) || (this._valueCache[VV] = null))
      }
      setIntArray(VV, XV) {
        this._valueCache[VV] = null, this.engine.setIntArray(this._uniforms[VV], XV)
      }
      setIntArray2(VV, XV) {
        this._valueCache[VV] = null, this.engine.setIntArray2(this._uniforms[VV], XV)
      }
      setIntArray3(VV, XV) {
        this._valueCache[VV] = null, this.engine.setIntArray3(this._uniforms[VV], XV)
      }
      setIntArray4(VV, XV) {
        this._valueCache[VV] = null, this.engine.setIntArray4(this._uniforms[VV], XV)
      }
      setUInt(VV, XV) {
        const PV = this._valueCache[VV];
        void 0 !== PV && PV === XV || this.engine.setUInt(this._uniforms[VV], XV) && (this._valueCache[VV] = XV)
      }
      setUInt2(VV, XV, PV) {
        this._cacheFloat2(VV, XV, PV) && (this.engine.setUInt2(this._uniforms[VV], XV, PV) || (this._valueCache[VV] = null))
      }
      setUInt3(VV, XV, PV, tV) {
        this._cacheFloat3(VV, XV, PV, tV) && (this.engine.setUInt3(this._uniforms[VV], XV, PV, tV) || (this._valueCache[VV] = null))
      }
      setUInt4(VV, XV, PV, tV, pV) {
        this._cacheFloat4(VV, XV, PV, tV, pV) && (this.engine.setUInt4(this._uniforms[VV], XV, PV, tV, pV) || (this._valueCache[VV] = null))
      }
      setUIntArray(VV, XV) {
        this._valueCache[VV] = null, this.engine.setUIntArray(this._uniforms[VV], XV)
      }
      setUIntArray2(VV, XV) {
        this._valueCache[VV] = null, this.engine.setUIntArray2(this._uniforms[VV], XV)
      }
      setUIntArray3(VV, XV) {
        this._valueCache[VV] = null, this.engine.setUIntArray3(this._uniforms[VV], XV)
      }
      setUIntArray4(VV, XV) {
        this._valueCache[VV] = null, this.engine.setUIntArray4(this._uniforms[VV], XV)
      }
      setArray(VV, XV) {
        this._valueCache[VV] = null, this.engine.setArray(this._uniforms[VV], XV)
      }
      setArray2(VV, XV) {
        this._valueCache[VV] = null, this.engine.setArray2(this._uniforms[VV], XV)
      }
      setArray3(VV, XV) {
        this._valueCache[VV] = null, this.engine.setArray3(this._uniforms[VV], XV)
      }
      setArray4(VV, XV) {
        this._valueCache[VV] = null, this.engine.setArray4(this._uniforms[VV], XV)
      }
      setMatrices(VV, XV) {
        XV && (this._valueCache[VV] = null, this.engine.setMatrices(this._uniforms[VV], XV))
      }
      setMatrix(VV, XV) {
        this._cacheMatrix(VV, XV) && (this.engine.setMatrices(this._uniforms[VV], XV.lfV()) || (this._valueCache[VV] = null))
      }
      setMatrix3x3(VV, XV) {
        this._valueCache[VV] = null, this.engine.setMatrix3x3(this._uniforms[VV], XV)
      }
      setMatrix2x2(VV, XV) {
        this._valueCache[VV] = null, this.engine.setMatrix2x2(this._uniforms[VV], XV)
      }
      setFloat(VV, XV) {
        const PV = this._valueCache[VV];
        void 0 !== PV && PV === XV || this.engine.setFloat(this._uniforms[VV], XV) && (this._valueCache[VV] = XV)
      }
      setVector2(VV, XV) {
        this._cacheFloat2(VV, XV.x, XV.y) && (this.engine.setFloat2(this._uniforms[VV], XV.x, XV.y) || (this._valueCache[VV] = null))
      }
      setFloat2(VV, XV, PV) {
        this._cacheFloat2(VV, XV, PV) && (this.engine.setFloat2(this._uniforms[VV], XV, PV) || (this._valueCache[VV] = null))
      }
      setVector3(VV, XV) {
        this._cacheFloat3(VV, XV.x, XV.y, XV.z) && (this.engine.setFloat3(this._uniforms[VV], XV.x, XV.y, XV.z) || (this._valueCache[VV] = null))
      }
      setFloat3(VV, XV, PV, tV) {
        this._cacheFloat3(VV, XV, PV, tV) && (this.engine.setFloat3(this._uniforms[VV], XV, PV, tV) || (this._valueCache[VV] = null))
      }
      setVector4(VV, XV) {
        this._cacheFloat4(VV, XV.x, XV.y, XV.z, XV.w) && (this.engine.setFloat4(this._uniforms[VV], XV.x, XV.y, XV.z, XV.w) || (this._valueCache[VV] = null))
      }
      setQuaternion(VV, XV) {
        this._cacheFloat4(VV, XV.x, XV.y, XV.z, XV.w) && (this.engine.setFloat4(this._uniforms[VV], XV.x, XV.y, XV.z, XV.w) || (this._valueCache[VV] = null))
      }
      setFloat4(VV, XV, PV, tV, pV) {
        this._cacheFloat4(VV, XV, PV, tV, pV) && (this.engine.setFloat4(this._uniforms[VV], XV, PV, tV, pV) || (this._valueCache[VV] = null))
      }
      setColor3(VV, XV) {
        this._cacheFloat3(VV, XV.r, XV.g, XV.b) && (this.engine.setFloat3(this._uniforms[VV], XV.r, XV.g, XV.b) || (this._valueCache[VV] = null))
      }
      setColor4(VV, XV, PV) {
        this._cacheFloat4(VV, XV.r, XV.g, XV.b, PV) && (this.engine.setFloat4(this._uniforms[VV], XV.r, XV.g, XV.b, PV) || (this._valueCache[VV] = null))
      }
      setDirectColor4(VV, XV) {
        this._cacheFloat4(VV, XV.r, XV.g, XV.b, XV.a) && (this.engine.setFloat4(this._uniforms[VV], XV.r, XV.g, XV.b, XV.a) || (this._valueCache[VV] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var pV = PV(43212);
    const fV = new WeakMap,
      IV = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function SV(VV) {
      let XV = fV.get(VV);
      if (!XV) {
        if (!VV) return IV;
        XV = {
          _webGLVersion: VV.TEXTURE_BINDING_3D ? 2 : 1,
          _context: VV,
          parallelShaderCompile: VV.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, fV.set(VV, XV)
      }
      return XV
    }

    function gV(VV) {
      fV.delete(VV)
    }

    function jV(VV, XV, PV, tV, pV, fV) {
      const IV = SV(tV);
      fV || (fV = IV._createShaderProgramInjection ?? bV);
      return fV(VV, nV(XV, "vertex", tV, IV._contextWasLost), nV(PV, "fragment", tV, IV._contextWasLost), tV, pV, IV.validateShaderPrograms)
    }

    function ZV(VV, XV, PV, tV, pV) {
      let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        IV = arguments.length > 6 ? arguments[6] : void 0;
      const gV = SV(pV);
      IV || (IV = gV._createShaderProgramInjection ?? bV);
      const jV = gV._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return IV(VV, wV(XV, "vertex", tV, jV, pV, gV._contextWasLost), wV(PV, "fragment", tV, jV, pV, gV._contextWasLost), pV, fV, gV.validateShaderPrograms)
    }

    function cV(VV, XV) {
      const PV = new tV,
        pV = SV(VV);
      return pV.parallelShaderCompile && !pV.disableParallelShaderCompile && (PV.isParallelCompiled = !0), PV.context = pV._context, PV
    }

    function bV(VV, XV, PV, tV) {
      let pV = arguments.length > 5 ? arguments[5] : void 0;
      const fV = tV.createProgram();
      if (VV.program = fV, !fV) throw new Error("Unable to create program");
      return tV.attachShader(fV, XV), tV.attachShader(fV, PV), tV.linkProgram(fV), VV.context = tV, VV.vertexShader = XV, VV.fragmentShader = PV, VV.isParallelCompiled || LV(VV, tV, pV), fV
    }

    function kV(VV, XV, PV) {
      const tV = VV;
      if (tV._isDisposed) return !1;
      const pV = SV(XV);
      return !!(pV && pV.parallelShaderCompile && pV.parallelShaderCompile.COMPLETION_STATUS_KHR && tV.program && XV.getProgramParameter(tV.program, pV.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (LV(tV, XV, PV), !0)
    }

    function LV(VV, XV, PV) {
      const tV = VV.context,
        pV = VV.vertexShader,
        fV = VV.fragmentShader,
        IV = VV.program;
      if (!tV.getProgramParameter(IV, tV.LINK_STATUS)) {
        if (!XV.getShaderParameter(pV, XV.COMPILE_STATUS)) {
          const PV = XV.getShaderInfoLog(pV);
          if (PV) throw VV.vertexCompilationError = PV, new Error("VERTEX SHADER " + PV)
        }
        if (!XV.getShaderParameter(fV, XV.COMPILE_STATUS)) {
          const PV = XV.getShaderInfoLog(fV);
          if (PV) throw VV.fragmentCompilationError = PV, new Error("FRAGMENT SHADER " + PV)
        }
        const PV = tV.getProgramInfoLog(IV);
        if (PV) throw VV.programLinkError = PV, new Error(PV)
      }
      if (PV) {
        tV.validateProgram(IV);
        if (!tV.getProgramParameter(IV, tV.VALIDATE_STATUS)) {
          const XV = tV.getProgramInfoLog(IV);
          if (XV) throw VV.programValidationError = XV, new Error(XV)
        }
      }
      tV.deleteShader(pV), tV.deleteShader(fV), VV.vertexShader = void 0, VV.fragmentShader = void 0, VV.onCompiled && (VV.onCompiled(), VV.onCompiled = void 0)
    }

    function TV(VV, XV, PV, tV, pV, fV, IV, gV, cV) {
      let bV = arguments.length > 10 ? arguments[10] : void 0,
        kV = arguments.length > 11 ? arguments[11] : void 0,
        LV = arguments.length > 12 ? arguments[12] : void 0;
      const TV = SV(VV.context);
      kV || (kV = TV.createRawShaderProgramInjection ?? jV), LV || (LV = TV.createShaderProgramInjection ?? ZV);
      const wV = VV;
      wV.program = tV ? kV(wV, XV, PV, wV.context, cV) : LV(wV, XV, PV, gV, wV.context, cV), wV.program.__SPECTOR_rebuildProgram = IV, bV()
    }

    function wV(VV, XV, PV, tV, fV, IV) {
      return nV((0, pV.e)(VV, PV, tV), XV, fV, IV)
    }

    function nV(VV, XV, PV, tV) {
      const pV = PV.createShader("vertex" === XV ? PV.VERTEX_SHADER : PV.FRAGMENT_SHADER);
      if (!pV) {
        let VV, pV = PV.NO_ERROR;
        for (;
          (VV = PV.getError()) !== PV.NO_ERROR;) pV = VV;
        throw new Error(`Something went wrong while creating a gl ${XV} shader object. gl error=${pV}, gl isContextLost=${PV.isContextLost()}, _contextWasLost=${tV}`)
      }
      return PV.shaderSource(pV, VV), PV.compileShader(pV), pV
    }

    function eV(VV, XV) {
      XV.useProgram(VV)
    }

    function sV(VV, XV) {
      const PV = VV;
      if (!PV.isParallelCompiled) return void XV(VV);
      const tV = PV.onCompiled;
      PV.onCompiled = () => {
        tV?.(), XV(VV)
      }
    }
  },
  43178: (VV, XV, PV) => {
    PV.d(XV, {
      ThinEngine: () => UV
    });
    var tV = PV(43181),
      pV = PV(43209),
      fV = PV(43238),
      IV = PV(43257),
      SV = PV(41666),
      gV = PV(43203);
    class jV {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(VV, XV, PV, tV, pV) {
        if (pV.drawBuffersExtensionDisabled) {
          const XV = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          VV = VV.replace(XV, "")
        }
        return VV
      }
    }
    const ZV = /(flat\s)?\s*varying\s*.*/;
    class cV {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(VV) {
        return VV.replace("attribute", "in")
      }
      varyingCheck(VV, XV) {
        return ZV.test(VV)
      }
      varyingProcessor(VV, XV) {
        return VV.replace("varying", XV ? "in" : "out")
      }
      postProcessor(VV, XV, PV) {
        const tV = -1 !== VV.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (VV = (VV = VV.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), PV) {
          const PV = -1 !== VV.search(/layout *\(location *= *0\) *out/g),
            pV = -1 !== XV.indexOf("#define DUAL_SOURCE_BLENDING"),
            fV = pV ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          pV && (VV = "#extension GL_EXT_blend_func_extended : require\n" + VV), VV = (VV = (VV = (VV = (VV = (VV = (VV = VV.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (tV || PV ? "" : fV) + "void main(")
        } else {
          XV.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (VV = "invariant gl_Position;\n" + VV);
          if (-1 !== XV.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + VV
        }
        return VV
      }
    }
    var bV = PV(43260),
      kV = PV(43274),
      LV = PV(43280),
      TV = PV(43171),
      wV = PV(43212),
      nV = PV(43195),
      eV = PV(43282),
      sV = PV(43249);
    class YV {}
    class UV extends fV.d {
      get name() {
        return this._name
      }
      set name(VV) {
        this._name = VV
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return tV.c.ShadersRepository
      }
      static set ShadersRepository(VV) {
        tV.c.ShadersRepository = VV
      }
      get supportsUniformBuffers() {
        return this.LT > 1 && !this.disableUniformBuffers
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
      constructor(VV, XV, PV, tV) {
        if (PV = PV || {}, super(XV ?? PV.antialias, PV, tV), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !VV) return;
        let fV;
        if (VV.getContext) {
          if (fV = VV, void 0 === PV.preserveDrawingBuffer && (PV.preserveDrawingBuffer = !1), void 0 === PV.xrCompatible && (PV.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const VV = navigator.userAgent;
            for (const XV of UV.ExceptionList) {
              const tV = XV.key,
                pV = XV.targets;
              if (new RegExp(tV).test(VV)) {
                if (XV.capture && XV.captureConstraint) {
                  const PV = XV.capture,
                    tV = XV.captureConstraint,
                    pV = new RegExp(PV).exec(VV);
                  if (pV && pV.length > 0) {
                    if (parseInt(pV[pV.length - 1]) >= tV) continue
                  }
                }
                for (const VV of pV) switch (VV) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    PV.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, pV.E)(this._gl)
            } : (this._onContextLost = VV => {
              VV.preventDefault(), this._contextWasLost = !0, (0, pV.E)(this._gl), SV.d.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, fV.addEventListener("webglcontextrestored", this._onContextRestored, !1), PV.powerPreference = PV.powerPreference || "high-performance"), fV.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (PV.xrCompatible = !1), !PV.disableWebGL2Support) try {
            this._gl = fV.getContext("webgl2", PV) || fV.getContext("experimental-webgl2", PV), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (ZV) {}
          if (!this._gl) {
            if (!fV) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = fV.getContext("webgl", PV) || fV.getContext("experimental-webgl", PV)
            } catch (ZV) {
              throw new Error("WebGL not supported", {
                cause: ZV
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = VV, fV = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const XV = this._gl.getContextAttributes();
          XV && (PV.stencil = XV.stencil)
        }
        this._sharedInit(fV), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== PV.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = PV.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let pV = 0; pV < this._caps.maxVertexAttribs; pV++) this._currentBufferPointers[pV] = new YV;
        this._shaderProcessor = this.LT > 1 ? new cV : new jV;
        const IV = `Babylon.js v${UV.Version}`;
        SV.d.Log(IV + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", IV);
        const gV = (0, pV.F)(this._gl);
        gV.validateShaderPrograms = this.validateShaderPrograms, gV.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(VV) {
        return null
      }
      areAllEffectsReady() {
        for (const VV in this._compiledEffects) {
          if (!this._compiledEffects[VV].isReady()) return !1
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
        const VV = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != VV && (this._glRenderer = this._gl.getParameter(VV.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(VV.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const XV = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!XV, this._alphaState = new sV.d(this._caps.blendParametersPerTarget), XV && (this._gl.blendEquationSeparateIndexed = XV.blendEquationSeparateiOES.bind(XV), this._gl.blendEquationIndexed = XV.blendEquationiOES.bind(XV), this._gl.blendFuncSeparateIndexed = XV.blendFuncSeparateiOES.bind(XV), this._gl.blendFuncIndexed = XV.blendFunciOES.bind(XV), this._gl.colorMaskIndexed = XV.colorMaskiOES.bind(XV), this._gl.disableIndexed = XV.disableiOES.bind(XV), this._gl.enableIndexed = XV.enableiOES.bind(XV)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const VV = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== VV) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = VV.drawBuffersWEBGL.bind(VV), this._caps.maxDrawBuffers = this._gl.getParameter(VV.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let XV = 0; XV < 16; XV++) this._gl["COLOR_ATTACHMENT" + XV + "_WEBGL"] = VV["COLOR_ATTACHMENT" + XV + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const VV = this._gl.getExtension("WEBGL_depth_texture");
          null != VV && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = VV.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const VV = this._gl.getExtension("OES_vertex_array_object");
          null != VV && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = VV.createVertexArrayOES.bind(VV), this._gl.bindVertexArray = VV.bindVertexArrayOES.bind(VV), this._gl.deleteVertexArray = VV.deleteVertexArrayOES.bind(VV))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const VV = this._gl.getExtension("ANGLE_instanced_arrays");
          null != VV ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = VV.drawArraysInstancedANGLE.bind(VV), this._gl.drawElementsInstanced = VV.drawElementsInstancedANGLE.bind(VV), this._gl.vertexAttribDivisor = VV.vertexAttribDivisorANGLE.bind(VV)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const VV = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            XV = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (VV && XV && (this._caps.highPrecisionShaderSupported = 0 !== VV.precision && 0 !== XV.precision, this._caps.shaderFloatPrecision = Math.min(VV.precision, XV.precision)), !this._shouldUseHighPrecisionShader) {
            const VV = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              XV = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            VV && XV && (this._caps.shaderFloatPrecision = Math.min(VV.precision, XV.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const VV = this._gl.getExtension("EXT_blend_minmax");
          null != VV && (this._caps.blendMinMax = !0, this._gl.MAX = VV.MAX_EXT, this._gl.MIN = VV.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const VV = this._gl.getExtension("EXT_sRGB");
            null != VV && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: VV.SRGB_EXT,
              SRGB8: VV.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: VV.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const VV = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== VV && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && VV)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let PV = 0; PV < this._maxSimultaneousTextures; PV++) this._nextFreeTextureSlots.push(PV);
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
      get LT() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const VV = this._workingCanvas.getContext("2d");
        VV && (this._workingContext = VV)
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
        const VV = this.getGlInfo();
        return VV && VV.renderer ? VV.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const fV = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = fV;
        let IV = 0;
        if (XV && VV) {
          let XV = !0;
          if (this._currentRenderTarget) {
            const PV = this._currentRenderTarget.texture?.format;
            if (void 0 !== PV && (0, eV.j)(PV)) {
              const PV = this._currentRenderTarget.texture?.type;
              void 0 !== PV && (0, eV.m)(PV) ? (UV._TempClearColorUint32[0] = 255 * VV.r, UV._TempClearColorUint32[1] = 255 * VV.g, UV._TempClearColorUint32[2] = 255 * VV.b, UV._TempClearColorUint32[3] = 255 * VV.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, UV._TempClearColorUint32), XV = !1) : (UV._TempClearColorInt32[0] = 255 * VV.r, UV._TempClearColorInt32[1] = 255 * VV.g, UV._TempClearColorInt32[2] = 255 * VV.b, UV._TempClearColorInt32[3] = 255 * VV.a, this._gl.clearBufferiv(this._gl.COLOR, 0, UV._TempClearColorInt32), XV = !1)
            }
          }
          XV && (this._gl.clearColor(VV.r, VV.g, VV.b, void 0 !== VV.a ? VV.a : 1), IV |= this._gl.COLOR_BUFFER_BIT)
        }
        PV && (this.UfV ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), IV |= this._gl.DEPTH_BUFFER_BIT), tV && (this._gl.clearStencil(pV), IV |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(IV)
      }
      _clearColorAttachment(VV, XV, PV, tV) {
        if ((0, eV.j)(PV)) {
          const PV = (0, eV.m)(tV),
            pV = PV ? UV._TempClearColorUint32 : UV._TempClearColorInt32;
          return pV[0] = XV.r, pV[1] = XV.g, pV[2] = XV.b, pV[3] = XV.a, void(PV ? this._gl.clearBufferuiv(this._gl.COLOR, VV, pV) : this._gl.clearBufferiv(this._gl.COLOR, VV, pV))
        }
        UV._TempClearColorFloat32[0] = XV.r, UV._TempClearColorFloat32[1] = XV.g, UV._TempClearColorFloat32[2] = XV.b, UV._TempClearColorFloat32[3] = XV.a, this._gl.clearBufferfv(this._gl.COLOR, VV, UV._TempClearColorFloat32)
      }
      _viewport(VV, XV, PV, tV) {
        VV === this._viewportCached.x && XV === this._viewportCached.y && PV === this._viewportCached.z && tV === this._viewportCached.w || (this._viewportCached.x = VV, this._viewportCached.y = XV, this._viewportCached.z = PV, this._viewportCached.w = tV, this._gl.viewport(VV, XV, PV, tV))
      }
      lc() {
        super.lc(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 ? arguments[3] : void 0,
          pV = arguments.length > 4 ? arguments[4] : void 0,
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const gV = VV;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = VV, this._integerMRTAttachmentsMask = !VV.isMulti && VV.texture && (0, eV.j)(VV.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(gV._framebuffer);
        const jV = this._gl;
        VV.isMulti || (VV.is2DArray || VV.is3D ? (jV.framebufferTextureLayer(jV.FRAMEBUFFER, jV.COLOR_ATTACHMENT0, VV.texture._hardwareTexture?.underlyingResource, fV, IV), gV._currentLOD = fV) : VV.isCube ? jV.framebufferTexture2D(jV.FRAMEBUFFER, jV.COLOR_ATTACHMENT0, jV.TEXTURE_CUBE_MAP_POSITIVE_X + XV, VV.texture._hardwareTexture?.underlyingResource, fV) : gV._currentLOD !== fV && (jV.framebufferTexture2D(jV.FRAMEBUFFER, jV.COLOR_ATTACHMENT0, jV.TEXTURE_2D, VV.texture._hardwareTexture?.underlyingResource, fV), gV._currentLOD = fV));
        const ZV = VV._depthStencilTexture;
        if (ZV) {
          VV.is3D && (VV.texture.width === ZV.width && VV.texture.height === ZV.height && VV.texture.depth === ZV.depth || SV.d.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const PV = VV._depthStencilTextureWithStencil ? jV.DEPTH_STENCIL_ATTACHMENT : jV.DEPTH_ATTACHMENT;
          VV.is2DArray || VV.is3D ? jV.framebufferTextureLayer(jV.FRAMEBUFFER, PV, ZV._hardwareTexture?.underlyingResource, fV, IV) : VV.isCube ? jV.framebufferTexture2D(jV.FRAMEBUFFER, PV, jV.TEXTURE_CUBE_MAP_POSITIVE_X + XV, ZV._hardwareTexture?.underlyingResource, fV) : jV.framebufferTexture2D(jV.FRAMEBUFFER, PV, jV.TEXTURE_2D, ZV._hardwareTexture?.underlyingResource, fV)
        }
        gV._MSAAFramebuffer && this._bindUnboundFramebuffer(gV._MSAAFramebuffer), this._cachedViewport && !pV ? this.setViewport(this._cachedViewport, PV, tV) : (PV || (PV = VV.width, fV && (PV /= Math.pow(2, fV))), tV || (tV = VV.height, fV && (tV /= Math.pow(2, fV))), this._viewport(0, 0, PV, tV)), this.wipeCaches()
      }
      setStateCullFaceType(VV, XV) {
        const PV = this.cullBackFaces ?? VV ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== PV || XV) && (this._depthCullingState.cullFace = PV)
      }
      setState(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          pV = arguments.length > 4 ? arguments[4] : void 0,
          fV = arguments.length > 5 ? arguments[5] : void 0,
          IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== VV || PV) && (this._depthCullingState.cull = VV), this.setStateCullFaceType(pV, PV), this.setZOffset(XV), this.setZOffsetUnits(IV);
        const SV = tV ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== SV || PV) && (this._depthCullingState.frontFace = SV), this._stencilStateComposer.stencilMaterial = fV
      }
      _resolveAndGenerateMipMapsFramebuffer(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        VV.disableAutomaticMSAAResolve || (VV.isMulti ? this.resolveMultiFramebuffer(VV) : this.resolveFramebuffer(VV)), XV || (VV.isMulti ? this.generateMipMapsMultiFramebuffer(VV) : this.generateMipMapsFramebuffer(VV))
      }
      _bindUnboundFramebuffer(VV) {
        this._currentFramebuffer !== VV && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, VV), this._currentFramebuffer = VV)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(VV) {
        const XV = this._getTextureTarget(VV);
        this._bindTextureDirectly(XV, VV, !0), this._gl.generateMipmap(XV), this._bindTextureDirectly(XV, null)
      }
      unBindFramebuffer(VV, XV, PV) {
        const tV = VV;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(VV, XV), PV && (tV._MSAAFramebuffer && this._bindUnboundFramebuffer(tV._framebuffer), PV()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(VV) {
        VV.isMulti || !VV.texture?.generateMipMaps || VV.isCube || this.generateMipmaps(VV.texture)
      }
      resolveFramebuffer(VV) {
        const XV = VV,
          PV = this._gl;
        if (!XV._MSAAFramebuffer || XV.isMulti) return;
        let tV = XV.resolveMSAAColors ? PV.COLOR_BUFFER_BIT : 0;
        tV |= XV._generateDepthBuffer && XV.resolveMSAADepth ? PV.DEPTH_BUFFER_BIT : 0, tV |= XV._generateStencilBuffer && XV.resolveMSAAStencil ? PV.STENCIL_BUFFER_BIT : 0, PV.bindFramebuffer(PV.READ_FRAMEBUFFER, XV._MSAAFramebuffer), PV.bindFramebuffer(PV.DRAW_FRAMEBUFFER, XV._framebuffer), PV.blitFramebuffer(0, 0, VV.width, VV.height, 0, 0, VV.width, VV.height, tV, PV.NEAREST)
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
      createVertexBuffer(VV, XV, PV) {
        return this._createVertexBuffer(VV, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(VV, XV) {
        const PV = this._gl.createBuffer();
        if (!PV) throw new Error("Unable to create vertex buffer");
        const tV = new bV.c(PV);
        return this.bindArrayBuffer(tV), "number" !== typeof VV ? VV instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(VV), XV), tV.yc = 4 * VV.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, VV, XV), tV.yc = VV.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(VV), XV), tV.yc = VV), this._resetVertexBufferBinding(), tV.references = 1, tV
      }
      createDynamicVertexBuffer(VV, XV) {
        return this._createVertexBuffer(VV, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(VV, XV, PV) {
        const tV = this._gl.createBuffer(),
          pV = new bV.c(tV);
        if (!tV) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(pV);
        const fV = this._normalizeIndexData(VV);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, fV, XV ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), pV.references = 1, pV.is32Bits = 4 === fV.BYTES_PER_ELEMENT, pV
      }
      _normalizeIndexData(VV) {
        if (2 === VV.BYTES_PER_ELEMENT) return VV;
        if (this._caps.uintIndices) {
          if (VV instanceof Uint32Array) return VV;
          for (let XV = 0; XV < VV.length; XV++)
            if (VV[XV] >= 65535) return new Uint32Array(VV);
          return new Uint16Array(VV)
        }
        return new Uint16Array(VV)
      }
      bindArrayBuffer(VV) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(VV, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(VV, XV, PV) {
        const tV = VV.program,
          pV = this._gl.getUniformBlockIndex(tV, XV);
        this._gl.uniformBlockBinding(tV, pV, PV)
      }
      bindIndexBuffer(VV) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(VV, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(VV, XV) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[XV] !== VV) && (this._gl.bindBuffer(XV, VV ? VV.underlyingResource : null), this._currentBoundBuffer[XV] = VV)
      }
      updateArrayBuffer(VV) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, VV)
      }
      _vertexAttribPointer(VV, XV, PV, tV, pV, fV, IV) {
        const SV = this._currentBufferPointers[XV];
        if (!SV) return;
        let gV = !1;
        SV.active ? (SV.buffer !== VV && (SV.buffer = VV, gV = !0), SV.size !== PV && (SV.size = PV, gV = !0), SV.type !== tV && (SV.type = tV, gV = !0), SV.normalized !== pV && (SV.normalized = pV, gV = !0), SV.stride !== fV && (SV.stride = fV, gV = !0), SV.offset !== IV && (SV.offset = IV, gV = !0)) : (gV = !0, SV.active = !0, SV.index = XV, SV.size = PV, SV.type = tV, SV.normalized = pV, SV.stride = fV, SV.offset = IV, SV.buffer = VV), (gV || this._vaoRecordInProgress) && (this.bindArrayBuffer(VV), tV === this._gl.UNSIGNED_INT || tV === this._gl.INT ? this._gl.vertexAttribIPointer(XV, PV, tV, fV, IV) : this._gl.vertexAttribPointer(XV, PV, tV, pV, fV, IV))
      }
      _bindIndexBufferWithCache(VV) {
        null != VV && this._cachedIndexBuffer !== VV && (this._cachedIndexBuffer = VV, this.bindIndexBuffer(VV), this._uintIndicesCurrentlySet = VV.is32Bits)
      }
      _bindVertexBuffersAttributes(VV, XV, PV) {
        const tV = XV.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let pV = 0; pV < tV.length; pV++) {
          const fV = XV.getAttributeLocation(pV);
          if (fV >= 0) {
            const XV = tV[pV];
            let IV = null;
            if (PV && (IV = PV[XV]), IV || (IV = VV[XV]), !IV) continue;
            this._gl.enableVertexAttribArray(fV), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[fV] = !0);
            const SV = IV.getBuffer();
            SV && (this._vertexAttribPointer(SV, fV, IV.getSize(), IV.type, IV.normalized, IV.byteStride, IV.byteOffset), IV.getIsInstanced() && (this._gl.vertexAttribDivisor(fV, IV.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(fV), this._currentInstanceBuffers.push(SV))))
          }
        }
      }
      recordVertexArrayObject(VV, XV, PV, tV) {
        const pV = this._gl.createVertexArray();
        if (!pV) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(pV), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(VV, PV, tV), this.bindIndexBuffer(XV), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), pV
      }
      bindVertexArrayObject(VV, XV) {
        this._cachedVertexArrayObject !== VV && (this._cachedVertexArrayObject = VV, this._gl.bindVertexArray(VV), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != XV && XV.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(VV, XV, PV, tV, pV) {
        if (this._cachedVertexBuffers !== VV || this._cachedEffectForVertexBuffers !== pV) {
          this._cachedVertexBuffers = VV, this._cachedEffectForVertexBuffers = pV;
          const XV = pV.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let fV = 0;
          for (let IV = 0; IV < XV; IV++)
            if (IV < PV.length) {
              const XV = pV.getAttributeLocation(IV);
              XV >= 0 && (this._gl.enableVertexAttribArray(XV), this._vertexAttribArraysEnabled[XV] = !0, this._vertexAttribPointer(VV, XV, PV[IV], this._gl.FLOAT, !1, tV, fV)), fV += 4 * PV[IV]
            }
        }
        this._bindIndexBufferWithCache(XV)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(VV, XV, PV, tV) {
        this._cachedVertexBuffers === VV && this._cachedEffectForVertexBuffers === PV || (this._cachedVertexBuffers = VV, this._cachedEffectForVertexBuffers = PV, this._bindVertexBuffersAttributes(VV, PV, tV)), this._bindIndexBufferWithCache(XV)
      }
      unbindInstanceAttributes() {
        let VV;
        for (let XV = 0, PV = this._currentInstanceLocations.length; XV < PV; XV++) {
          const PV = this._currentInstanceBuffers[XV];
          VV != PV && PV.references && (VV = PV, this.bindArrayBuffer(PV));
          const tV = this._currentInstanceLocations[XV];
          this._gl.vertexAttribDivisor(tV, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(VV) {
        this._gl.deleteVertexArray(VV)
      }
      _releaseBuffer(VV) {
        return VV.references--, 0 === VV.references && (this._deleteBuffer(VV), !0)
      }
      _deleteBuffer(VV) {
        this._gl.deleteBuffer(VV.underlyingResource)
      }
      updateAndBindInstancesBuffer(VV, XV, PV) {
        if (this.bindArrayBuffer(VV), XV && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, XV), void 0 !== PV[0].index) this.bindInstancesBuffer(VV, PV, !0);
        else
          for (let tV = 0; tV < 4; tV++) {
            const XV = PV[tV];
            this._vertexAttribArraysEnabled[XV] || (this._gl.enableVertexAttribArray(XV), this._vertexAttribArraysEnabled[XV] = !0), this._vertexAttribPointer(VV, XV, 4, this._gl.FLOAT, !1, 64, 16 * tV), this._gl.vertexAttribDivisor(XV, 1), this._currentInstanceLocations.push(XV), this._currentInstanceBuffers.push(VV)
          }
      }
      bindInstancesBuffer(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(VV);
        let tV = 0;
        if (PV)
          for (let pV = 0; pV < XV.length; pV++) {
            tV += 4 * XV[pV].attributeSize
          }
        for (let pV = 0; pV < XV.length; pV++) {
          const PV = XV[pV];
          void 0 === PV.index && (PV.index = this._currentEffect.getAttributeLocationByName(PV.attributeName)), PV.index < 0 || (this._vertexAttribArraysEnabled[PV.index] || (this._gl.enableVertexAttribArray(PV.index), this._vertexAttribArraysEnabled[PV.index] = !0), this._vertexAttribPointer(VV, PV.index, PV.attributeSize, PV.attributeType || this._gl.FLOAT, PV.normalized || !1, tV, PV.offset), this._gl.vertexAttribDivisor(PV.index, void 0 === PV.divisor ? 1 : PV.divisor), this._currentInstanceLocations.push(PV.index), this._currentInstanceBuffers.push(VV))
        }
      }
      disableInstanceAttributeByName(VV) {
        if (!this._currentEffect) return;
        const XV = this._currentEffect.getAttributeLocationByName(VV);
        this.disableInstanceAttribute(XV)
      }
      disableInstanceAttribute(VV) {
        let XV, PV = !1;
        for (; - 1 !== (XV = this._currentInstanceLocations.indexOf(VV));) this._currentInstanceLocations.splice(XV, 1), this._currentInstanceBuffers.splice(XV, 1), PV = !0;
        PV && (this._gl.vertexAttribDivisor(VV, 0), this.disableAttributeByIndex(VV))
      }
      disableAttributeByIndex(VV) {
        this._gl.disableVertexAttribArray(VV), this._vertexAttribArraysEnabled[VV] = !1, this._currentBufferPointers[VV].active = !1
      }
      draw(VV, XV, PV, tV) {
        this.drawElementsType(VV ? 0 : 1, XV, PV, tV)
      }
      drawPointClouds(VV, XV, PV) {
        this.drawArraysType(2, VV, XV, PV)
      }
      drawUnIndexed(VV, XV, PV, tV) {
        this.drawArraysType(VV ? 0 : 1, XV, PV, tV)
      }
      drawElementsType(VV, XV, PV, tV) {
        this.applyStates(), this._reportDrawCall();
        const pV = this._drawMode(VV),
          fV = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          IV = this._uintIndicesCurrentlySet ? 4 : 2;
        tV ? this._gl.drawElementsInstanced(pV, PV, fV, XV * IV, tV) : this._gl.drawElements(pV, PV, fV, XV * IV)
      }
      drawArraysType(VV, XV, PV, tV) {
        this.applyStates(), this._reportDrawCall();
        const pV = this._drawMode(VV);
        tV ? this._gl.drawArraysInstanced(pV, XV, PV, tV) : this._gl.drawArrays(pV, XV, PV)
      }
      _drawMode(VV) {
        switch (VV) {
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
      _releaseEffect(VV) {
        this._compiledEffects[VV._key] && delete this._compiledEffects[VV._key];
        const XV = VV.getPipelineContext();
        XV && this._deletePipelineContext(XV)
      }
      _deletePipelineContext(VV) {
        const XV = VV;
        XV && XV.program && (XV.program.__SPECTOR_rebuildProgram = null, (0, nV.i)(XV), this._gl && (this._currentProgram === XV.program && this._setProgram(null), this._gl.deleteProgram(XV.program)))
      }
      _getGlobalDefines(VV) {
        return (0, wV.f)(VV, this.isNDCHalfZRange, this.UfV, this.useExactSrgbConversions)
      }
      createEffect(VV, XV, PV, fV, IV, SV, gV, jV, ZV) {
        let cV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          bV = arguments.length > 10 ? arguments[10] : void 0;
        const kV = "string" === typeof VV ? VV : VV.vertexToken || VV.vertexSource || VV.vertexElement || VV.vertex,
          LV = "string" === typeof VV ? VV : VV.fragmentToken || VV.fragmentSource || VV.fragmentElement || VV.fragment,
          TV = this._getGlobalDefines(),
          wV = void 0 !== XV.attributes;
        let nV = IV ?? XV.defines ?? "";
        TV && (nV += TV);
        const eV = kV + "+" + LV + "@" + nV;
        if (this._compiledEffects[eV]) {
          const VV = this._compiledEffects[eV];
          return gV && VV.isReady() && gV(VV), VV._refCount++, VV
        }
        this._gl && (0, pV.F)(this._gl);
        const sV = new tV.c(VV, XV, wV ? this : PV, fV, this, IV, SV, gV, jV, ZV, eV, XV.shaderLanguage ?? cV, XV.extraInitializationsAsync ?? bV);
        return this._compiledEffects[eV] = sV, sV
      }
      _getShaderSource(VV) {
        return this._gl.getShaderSource(VV)
      }
      createRawShaderProgram(VV, XV, PV, tV) {
        let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const IV = (0, pV.F)(this._gl);
        return IV._contextWasLost = this._contextWasLost, IV.validateShaderPrograms = this.validateShaderPrograms, (0, pV.y)(VV, XV, PV, tV || this._gl, fV)
      }
      createShaderProgram(VV, XV, PV, tV, fV) {
        let IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const SV = (0, pV.F)(this._gl);
        return SV._contextWasLost = this._contextWasLost, SV.validateShaderPrograms = this.validateShaderPrograms, (0, pV.C)(VV, XV, PV, tV, fV || this._gl, IV)
      }
      inlineShaderCode(VV) {
        return VV
      }
      createPipelineContext(VV) {
        if (this._gl) {
          (0, pV.F)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const XV = (0, pV.w)(this._gl, VV);
        return XV.engine = this, XV
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(VV) {
        return (0, pV.l)(VV, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(VV, XV, PV, tV, fV, IV, SV, gV, jV, ZV, cV) {
        const bV = (0, pV.F)(this._gl);
        return bV._contextWasLost = this._contextWasLost, bV.validateShaderPrograms = this.validateShaderPrograms, bV._createShaderProgramInjection = this._createShaderProgram.bind(this), bV.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), bV.createShaderProgramInjection = this.createShaderProgram.bind(this), bV.loadFileInjection = this._loadFile.bind(this), (0, pV.p)(VV, XV, PV, tV, fV, IV, SV, gV, jV, ZV, cV)
      }
      _createShaderProgram(VV, XV, PV, tV) {
        let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, pV.e)(VV, XV, PV, tV, fV)
      }
      _isRenderingStateCompiled(VV) {
        return !this._isDisposed && (0, pV.n)(VV, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(VV, XV) {
        (0, pV.i)(VV, XV)
      }
      getUniforms(VV, XV) {
        const PV = new Array,
          tV = VV;
        for (let pV = 0; pV < XV.length; pV++) PV.push(this._gl.getUniformLocation(tV.program, XV[pV]));
        return PV
      }
      getAttributes(VV, XV) {
        const PV = [],
          tV = VV;
        for (let fV = 0; fV < XV.length; fV++) try {
          PV.push(this._gl.getAttribLocation(tV.program, XV[fV]))
        } catch (pV) {
          PV.push(-1)
        }
        return PV
      }
      enableEffect(VV) {
        (VV = null !== VV && (0, IV.e)(VV) ? VV.effect : VV) && VV !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(VV), this._currentEffect = VV, VV.onBind && VV.onBind(VV), VV._onBindObservable && VV._onBindObservable.notifyObservers(VV))
      }
      setInt(VV, XV) {
        return !!VV && (this._gl.uniform1i(VV, XV), !0)
      }
      setInt2(VV, XV, PV) {
        return !!VV && (this._gl.uniform2i(VV, XV, PV), !0)
      }
      setInt3(VV, XV, PV, tV) {
        return !!VV && (this._gl.uniform3i(VV, XV, PV, tV), !0)
      }
      setInt4(VV, XV, PV, tV, pV) {
        return !!VV && (this._gl.uniform4i(VV, XV, PV, tV, pV), !0)
      }
      setIntArray(VV, XV) {
        return !!VV && (this._gl.uniform1iv(VV, XV), !0)
      }
      setIntArray2(VV, XV) {
        return !(!VV || XV.length % 2 !== 0) && (this._gl.uniform2iv(VV, XV), !0)
      }
      setIntArray3(VV, XV) {
        return !(!VV || XV.length % 3 !== 0) && (this._gl.uniform3iv(VV, XV), !0)
      }
      setIntArray4(VV, XV) {
        return !(!VV || XV.length % 4 !== 0) && (this._gl.uniform4iv(VV, XV), !0)
      }
      setUInt(VV, XV) {
        return !!VV && (this._gl.uniform1ui(VV, XV), !0)
      }
      setUInt2(VV, XV, PV) {
        return !!VV && (this._gl.uniform2ui(VV, XV, PV), !0)
      }
      setUInt3(VV, XV, PV, tV) {
        return !!VV && (this._gl.uniform3ui(VV, XV, PV, tV), !0)
      }
      setUInt4(VV, XV, PV, tV, pV) {
        return !!VV && (this._gl.uniform4ui(VV, XV, PV, tV, pV), !0)
      }
      setUIntArray(VV, XV) {
        return !!VV && (this._gl.uniform1uiv(VV, XV), !0)
      }
      setUIntArray2(VV, XV) {
        return !(!VV || XV.length % 2 !== 0) && (this._gl.uniform2uiv(VV, XV), !0)
      }
      setUIntArray3(VV, XV) {
        return !(!VV || XV.length % 3 !== 0) && (this._gl.uniform3uiv(VV, XV), !0)
      }
      setUIntArray4(VV, XV) {
        return !(!VV || XV.length % 4 !== 0) && (this._gl.uniform4uiv(VV, XV), !0)
      }
      setArray(VV, XV) {
        return !!VV && (!(XV.length < 1) && (this._gl.uniform1fv(VV, XV), !0))
      }
      setArray2(VV, XV) {
        return !(!VV || XV.length % 2 !== 0) && (this._gl.uniform2fv(VV, XV), !0)
      }
      setArray3(VV, XV) {
        return !(!VV || XV.length % 3 !== 0) && (this._gl.uniform3fv(VV, XV), !0)
      }
      setArray4(VV, XV) {
        return !(!VV || XV.length % 4 !== 0) && (this._gl.uniform4fv(VV, XV), !0)
      }
      setMatrices(VV, XV) {
        return !!VV && (this._gl.uniformMatrix4fv(VV, !1, XV), !0)
      }
      setMatrix3x3(VV, XV) {
        return !!VV && (this._gl.uniformMatrix3fv(VV, !1, XV), !0)
      }
      setMatrix2x2(VV, XV) {
        return !!VV && (this._gl.uniformMatrix2fv(VV, !1, XV), !0)
      }
      setFloat(VV, XV) {
        return !!VV && (this._gl.uniform1f(VV, XV), !0)
      }
      setFloat2(VV, XV, PV) {
        return !!VV && (this._gl.uniform2f(VV, XV, PV), !0)
      }
      setFloat3(VV, XV, PV, tV) {
        return !!VV && (this._gl.uniform3f(VV, XV, PV, tV), !0)
      }
      setFloat4(VV, XV, PV, tV, pV) {
        return !!VV && (this._gl.uniform4f(VV, XV, PV, tV, pV), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const VV = this._colorWrite;
          this._gl.colorMask(VV, VV, VV, VV)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(VV) {
        this.preventCacheWipeBetweenFrames && !VV || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), VV && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(VV, XV) {
        const PV = this._gl;
        let tV = PV.NEAREST,
          pV = PV.NEAREST,
          fV = !1;
        switch (VV) {
          case 11:
            tV = PV.LINEAR, pV = XV ? PV.LINEAR_MIPMAP_NEAREST : PV.LINEAR;
            break;
          case 3:
            tV = PV.LINEAR, fV = !0, pV = XV ? PV.LINEAR_MIPMAP_LINEAR : PV.LINEAR;
            break;
          case 8:
            fV = !0, tV = PV.NEAREST, pV = XV ? PV.NEAREST_MIPMAP_LINEAR : PV.NEAREST;
            break;
          case 4:
            tV = PV.NEAREST, pV = XV ? PV.NEAREST_MIPMAP_NEAREST : PV.NEAREST;
            break;
          case 5:
            tV = PV.NEAREST, pV = XV ? PV.LINEAR_MIPMAP_NEAREST : PV.LINEAR;
            break;
          case 6:
            fV = !0, tV = PV.NEAREST, pV = XV ? PV.LINEAR_MIPMAP_LINEAR : PV.LINEAR;
            break;
          case 7:
            tV = PV.NEAREST, pV = PV.LINEAR;
            break;
          case 1:
            tV = PV.NEAREST, pV = PV.NEAREST;
            break;
          case 9:
            tV = PV.LINEAR, pV = XV ? PV.NEAREST_MIPMAP_NEAREST : PV.NEAREST;
            break;
          case 10:
            fV = !0, tV = PV.LINEAR, pV = XV ? PV.NEAREST_MIPMAP_LINEAR : PV.NEAREST;
            break;
          case 2:
            tV = PV.LINEAR, pV = PV.LINEAR;
            break;
          case 12:
            tV = PV.LINEAR, pV = PV.NEAREST
        }
        return {
          min: pV,
          mag: tV,
          hasMipMaps: fV
        }
      }
      _createTexture() {
        const VV = this._gl.createTexture();
        if (!VV) throw new Error("Unable to create texture");
        return VV
      }
      _createHardwareTexture() {
        return new LV.e(this._createTexture(), this._gl)
      }
      _createInternalTexture(VV, XV) {
        let PV, tV, pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fV = !1,
          IV = 0,
          gV = 3,
          jV = 5,
          ZV = !1,
          cV = 1,
          bV = !1,
          kV = 0,
          LV = !1;
        void 0 !== XV && "object" === typeof XV ? (PV = !!XV.generateMipMaps, fV = !!XV.createMipMaps, IV = void 0 === XV.type ? 0 : XV.type, gV = void 0 === XV.samplingMode ? 3 : XV.samplingMode, jV = void 0 === XV.format ? 5 : XV.format, ZV = void 0 !== XV.useSRGBBuffer && XV.useSRGBBuffer, cV = XV.samples ?? 1, tV = XV.label, bV = !!XV.createMSAATexture, kV = XV.comparisonFunction || 0, LV = !!XV.isCube) : PV = !!XV, ZV && (ZV = this._caps.supportSRGBBuffers && (this.LT > 1 || this.isWebGPU)), (1 !== IV || this._caps.textureFloatLinearFiltering) && (2 !== IV || this._caps.textureHalfFloatLinearFiltering) || (gV = 1), 1 !== IV || this._caps.textureFloat || (IV = 0, SV.d.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const wV = (0, eV.g)(jV),
          nV = (0, eV.d)(jV),
          sV = this._gl,
          YV = new TV.e(this, pV),
          UV = VV.width || VV,
          CV = VV.height || VV,
          lV = VV.depth || 0,
          EV = VV.layers || 0,
          OV = this._getSamplingParameters(gV, (PV || fV) && !wV),
          FV = 0 !== EV ? sV.TEXTURE_2D_ARRAY : 0 !== lV ? sV.TEXTURE_3D : LV ? sV.TEXTURE_CUBE_MAP : sV.TEXTURE_2D,
          KV = wV ? this._getInternalFormatFromDepthTextureFormat(jV, !0, nV) : this._getRGBABufferInternalSizedFormat(IV, jV, ZV),
          rV = wV ? nV ? sV.DEPTH_STENCIL : sV.DEPTH_COMPONENT : this._getInternalFormat(jV),
          WV = wV ? this._getWebGLTextureTypeFromDepthTextureFormat(jV) : this._getWebGLTextureType(IV);
        if (this._bindTextureDirectly(FV, YV), 0 !== EV) YV.is2DArray = !0, sV.texImage3D(FV, 0, KV, UV, CV, EV, 0, rV, WV, null);
        else if (0 !== lV) YV.is3D = !0, sV.texImage3D(FV, 0, KV, UV, CV, lV, 0, rV, WV, null);
        else if (LV) {
          YV.isCube = !0;
          for (let VV = 0; VV < 6; VV++) sV.texImage2D(sV.TEXTURE_CUBE_MAP_POSITIVE_X + VV, 0, KV, UV, CV, 0, rV, WV, null)
        } else sV.texImage2D(FV, 0, KV, UV, CV, 0, rV, WV, null);
        if (sV.texParameteri(FV, sV.TEXTURE_MAG_FILTER, OV.mag), sV.texParameteri(FV, sV.TEXTURE_MIN_FILTER, OV.min), sV.texParameteri(FV, sV.TEXTURE_WRAP_S, sV.CLAMP_TO_EDGE), sV.texParameteri(FV, sV.TEXTURE_WRAP_T, sV.CLAMP_TO_EDGE), wV && this.LT > 1 && (0 === kV ? (sV.texParameteri(FV, sV.TEXTURE_COMPARE_FUNC, 515), sV.texParameteri(FV, sV.TEXTURE_COMPARE_MODE, sV.NONE)) : (sV.texParameteri(FV, sV.TEXTURE_COMPARE_FUNC, kV), sV.texParameteri(FV, sV.TEXTURE_COMPARE_MODE, sV.COMPARE_REF_TO_TEXTURE))), (PV || fV) && this._gl.generateMipmap(FV), this._bindTextureDirectly(FV, null), YV._useSRGBBuffer = ZV, YV.baseWidth = UV, YV.baseHeight = CV, YV.width = UV, YV.height = CV, YV.depth = EV || lV, YV.isReady = !0, YV.samples = cV, YV.generateMipMaps = PV, YV.samplingMode = gV, YV.type = IV, YV.format = jV, YV.label = tV, YV.comparisonFunction = kV, this._internalTexturesCache.push(YV), bV) {
          let VV;
          if (VV = (0, eV.g)(YV.format) ? this._setupFramebufferDepthAttachments((0, eV.d)(YV.format), 19 !== YV.format, YV.width, YV.height, cV, YV.format, !0) : this._createRenderBuffer(YV.width, YV.height, cV, -1, this._getRGBABufferInternalSizedFormat(YV.type, YV.format, YV._useSRGBBuffer), -1), !VV) throw new Error("Unable to create render buffer");
          YV._autoMSAAManagement = !0;
          let XV = YV._hardwareTexture;
          XV || (XV = YV._hardwareTexture = this._createHardwareTexture()), XV.addMSAARenderBuffer(VV)
        }
        return YV
      }
      _getUseSRGBBuffer(VV, XV) {
        return VV && this._caps.supportSRGBBuffers && (this.LT > 1 || XV)
      }
      createTexture(VV, XV, PV, tV) {
        var pV = this;
        let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          SV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          gV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          jV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          ZV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          cV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          bV = arguments.length > 11 ? arguments[11] : void 0,
          kV = arguments.length > 12 ? arguments[12] : void 0,
          LV = arguments.length > 13 ? arguments[13] : void 0,
          wV = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(VV, XV, PV, tV, fV, IV, SV, (function() {
          for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
          return pV._prepareWebGLTexture(...XV, ZV)
        }), ((VV, XV, PV, pV, fV, IV) => {
          const SV = this._gl,
            gV = PV.width === VV && PV.height === XV;
          fV._creationFlags = LV ?? 0;
          const jV = this._getTexImageParametersForCreateTexture(fV.format, fV._useSRGBBuffer);
          if (gV) return SV.texImage2D(SV.TEXTURE_2D, 0, jV.internalFormat, jV.format, jV.type, PV), !1;
          const ZV = this._caps.maxTextureSize;
          if (PV.width > ZV || PV.height > ZV || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = VV, this._workingCanvas.height = XV, this._workingContext.drawImage(PV, 0, 0, PV.width, PV.height, 0, 0, VV, XV), SV.texImage2D(SV.TEXTURE_2D, 0, jV.internalFormat, jV.format, jV.type, this._workingCanvas), fV.width = VV, fV.height = XV, !1);
          {
            const VV = new TV.e(this, 2);
            this._bindTextureDirectly(SV.TEXTURE_2D, VV, !0), SV.texImage2D(SV.TEXTURE_2D, 0, jV.internalFormat, jV.format, jV.type, PV), this._rescaleTexture(VV, fV, tV, jV.format, (() => {
              this._releaseTexture(VV), this._bindTextureDirectly(SV.TEXTURE_2D, fV, !0), IV()
            }))
          }
          return !0
        }), gV, jV, ZV, cV, bV, kV, wV)
      }
      _getTexImageParametersForCreateTexture(VV, XV) {
        let PV, tV;
        return 1 === this.LT ? (PV = this._getInternalFormat(VV, XV), tV = PV) : (PV = this._getInternalFormat(VV, !1), tV = this._getRGBABufferInternalSizedFormat(0, VV, XV)), {
          internalFormat: tV,
          format: PV,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(VV, XV, PV, tV, pV) {}
      _unpackFlipY(VV) {
        this._unpackFlipYCached !== VV && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, VV ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = VV))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(VV) {
        return VV.isCube ? this._gl.TEXTURE_CUBE_MAP : VV.is3D ? this._gl.TEXTURE_3D : VV.is2DArray || VV.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = this._getTextureTarget(XV),
          pV = this._getSamplingParameters(VV, XV.useMipMaps || PV);
        this._setTextureParameterInteger(tV, this._gl.TEXTURE_MAG_FILTER, pV.mag, XV), this._setTextureParameterInteger(tV, this._gl.TEXTURE_MIN_FILTER, pV.min), PV && pV.hasMipMaps && (XV.generateMipMaps = !0, this._gl.generateMipmap(tV)), this._bindTextureDirectly(tV, null), XV.samplingMode = VV
      }
      updateTextureDimensions(VV, XV, PV) {}
      updateTextureWrappingMode(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const pV = this._getTextureTarget(VV);
        null !== XV && (this._setTextureParameterInteger(pV, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(XV), VV), VV._cachedWrapU = XV), null !== PV && (this._setTextureParameterInteger(pV, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(PV), VV), VV._cachedWrapV = PV), (VV.is2DArray || VV.is3D) && null !== tV && (this._setTextureParameterInteger(pV, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(tV), VV), VV._cachedWrapR = tV), this._bindTextureDirectly(pV, null)
      }
      _uploadCompressedDataToTextureDirectly(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const SV = this._gl;
        let gV = SV.TEXTURE_2D;
        if (VV.isCube && (gV = SV.TEXTURE_CUBE_MAP_POSITIVE_X + fV), VV._useSRGBBuffer) switch (XV) {
          case 37492:
          case 36196:
            this._caps.etc2 ? XV = SV.COMPRESSED_SRGB8_ETC2 : VV._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? XV = SV.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : VV._useSRGBBuffer = !1;
            break;
          case 36492:
            XV = SV.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            XV = SV.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? XV = SV.COMPRESSED_SRGB_S3TC_DXT1_EXT : VV._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? XV = SV.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : VV._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? XV = SV.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : VV._useSRGBBuffer = !1;
            break;
          default:
            VV._useSRGBBuffer = !1
        }
        if (VV.generateMipMaps) {
          const fV = VV._hardwareTexture;
          fV.memoryAllocated || (SV.texStorage2D(VV.isCube ? SV.TEXTURE_CUBE_MAP : SV.TEXTURE_2D, Math.floor(Math.log2(Math.max(PV, tV))) + 1, XV, VV.width, VV.height), fV.memoryAllocated = !0), this._gl.compressedTexSubImage2D(gV, IV, 0, 0, PV, tV, XV, pV)
        } else this._gl.compressedTexImage2D(gV, IV, XV, PV, tV, 0, pV)
      }
      _uploadDataToTextureDirectly(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          pV = arguments.length > 4 ? arguments[4] : void 0,
          fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const IV = this._gl,
          SV = this._getWebGLTextureType(VV.type),
          gV = this._getInternalFormat(VV.format),
          jV = void 0 === pV ? this._getRGBABufferInternalSizedFormat(VV.type, VV.format, VV._useSRGBBuffer) : this._getInternalFormat(pV, VV._useSRGBBuffer);
        this._unpackFlipY(VV.invertY);
        let ZV = IV.TEXTURE_2D;
        VV.isCube && (ZV = IV.TEXTURE_CUBE_MAP_POSITIVE_X + PV);
        const cV = Math.round(Math.log(VV.width) * Math.LOG2E),
          bV = Math.round(Math.log(VV.height) * Math.LOG2E),
          kV = fV ? VV.width : Math.pow(2, Math.max(cV - tV, 0)),
          LV = fV ? VV.height : Math.pow(2, Math.max(bV - tV, 0));
        IV.texImage2D(ZV, tV, jV, kV, LV, 0, gV, SV, XV)
      }
      updateTextureData(VV, XV, PV, tV, pV, fV) {
        let IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const jV = this._gl,
          ZV = this._getWebGLTextureType(VV.type),
          cV = this._getInternalFormat(VV.format);
        this._unpackFlipY(VV.invertY);
        let bV = jV.TEXTURE_2D,
          kV = jV.TEXTURE_2D;
        VV.isCube && (kV = jV.TEXTURE_CUBE_MAP_POSITIVE_X + IV, bV = jV.TEXTURE_CUBE_MAP), this._bindTextureDirectly(bV, VV, !0), jV.texSubImage2D(kV, SV, PV, tV, pV, fV, cV, ZV, XV), gV && this._gl.generateMipmap(kV), this._bindTextureDirectly(bV, null)
      }
      _uploadArrayBufferViewToTexture(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const pV = this._gl,
          fV = VV.isCube ? pV.TEXTURE_CUBE_MAP : pV.TEXTURE_2D;
        this._bindTextureDirectly(fV, VV, !0), this._uploadDataToTextureDirectly(VV, XV, PV, tV), this._bindTextureDirectly(fV, null, !0)
      }
      _prepareWebGLTextureContinuation(VV, XV, PV, tV, pV) {
        const fV = this._gl;
        if (!fV) return;
        const IV = this._getSamplingParameters(pV, !PV);
        fV.texParameteri(fV.TEXTURE_2D, fV.TEXTURE_MAG_FILTER, IV.mag), fV.texParameteri(fV.TEXTURE_2D, fV.TEXTURE_MIN_FILTER, IV.min), PV || tV || fV.generateMipmap(fV.TEXTURE_2D), this._bindTextureDirectly(fV.TEXTURE_2D, null), XV && XV.removePendingData(VV), VV.onLoadedObservable.notifyObservers(VV), VV.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
        const ZV = this.getCaps().maxTextureSize,
          cV = Math.min(ZV, this.needPOTTextures ? (0, kV.c)(tV.width, ZV) : tV.width),
          bV = Math.min(ZV, this.needPOTTextures ? (0, kV.c)(tV.height, ZV) : tV.height),
          LV = this._gl;
        LV && (VV._hardwareTexture ? (this._bindTextureDirectly(LV.TEXTURE_2D, VV, !0), this._unpackFlipY(void 0 === pV || !!pV), VV.baseWidth = tV.width, VV.baseHeight = tV.height, VV.width = cV, VV.height = bV, VV.isReady = !0, VV.type = -1 !== VV.type ? VV.type : 0, VV.format = -1 !== VV.format ? VV.format : jV ?? (".jpg" !== XV || VV._useSRGBBuffer ? 5 : 4), SV(cV, bV, tV, XV, VV, (() => {
          this._prepareWebGLTextureContinuation(VV, PV, fV, IV, gV)
        })) || this._prepareWebGLTextureContinuation(VV, PV, fV, IV, gV)) : PV && PV.removePendingData(VV))
      }
      _getInternalFormatFromDepthTextureFormat(VV, XV, PV) {
        const tV = this._gl;
        if (!XV) return tV.STENCIL_INDEX8;
        let pV = PV ? tV.DEPTH_STENCIL : tV.DEPTH_COMPONENT;
        return this.LT > 1 ? 15 === VV ? pV = tV.DEPTH_COMPONENT16 : 16 === VV ? pV = tV.DEPTH_COMPONENT24 : 17 === VV || 13 === VV ? pV = PV ? tV.DEPTH24_STENCIL8 : tV.DEPTH_COMPONENT24 : 14 === VV ? pV = tV.DEPTH_COMPONENT32F : 18 === VV && (pV = PV ? tV.DEPTH32F_STENCIL8 : tV.DEPTH_COMPONENT32F) : pV = tV.DEPTH_COMPONENT16, pV
      }
      _getWebGLTextureTypeFromDepthTextureFormat(VV) {
        const XV = this._gl;
        let PV = XV.UNSIGNED_INT;
        return 15 === VV ? PV = XV.UNSIGNED_SHORT : 17 === VV || 13 === VV ? PV = XV.UNSIGNED_INT_24_8 : 14 === VV ? PV = XV.FLOAT : 18 === VV ? PV = XV.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === VV && (PV = XV.UNSIGNED_BYTE), PV
      }
      _setupFramebufferDepthAttachments(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          fV = arguments.length > 5 ? arguments[5] : void 0,
          IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const SV = this._gl;
        fV = fV ?? (VV ? 13 : 14);
        const gV = this._getInternalFormatFromDepthTextureFormat(fV, XV, VV);
        return VV && XV ? this._createRenderBuffer(PV, tV, pV, SV.DEPTH_STENCIL, gV, IV ? -1 : SV.DEPTH_STENCIL_ATTACHMENT) : XV ? this._createRenderBuffer(PV, tV, pV, gV, gV, IV ? -1 : SV.DEPTH_ATTACHMENT) : VV ? this._createRenderBuffer(PV, tV, pV, gV, gV, IV ? -1 : SV.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(VV, XV, PV, tV, pV, fV) {
        let IV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const SV = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(SV, VV, XV, PV, tV, pV, fV, IV)
      }
      _updateRenderBuffer(VV, XV, PV, tV, pV, fV, IV) {
        let SV = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const gV = this._gl;
        return gV.bindRenderbuffer(gV.RENDERBUFFER, VV), tV > 1 && gV.renderbufferStorageMultisample ? gV.renderbufferStorageMultisample(gV.RENDERBUFFER, tV, fV, XV, PV) : gV.renderbufferStorage(gV.RENDERBUFFER, pV, XV, PV), -1 !== IV && gV.framebufferRenderbuffer(gV.FRAMEBUFFER, IV, gV.RENDERBUFFER, VV), SV && gV.bindRenderbuffer(gV.RENDERBUFFER, null), VV
      }
      _releaseTexture(VV) {
        this._deleteTexture(VV._hardwareTexture), this.unbindAllTextures();
        const XV = this._internalTexturesCache.indexOf(VV); - 1 !== XV && this._internalTexturesCache.splice(XV, 1), VV._lodTextureHigh && VV._lodTextureHigh.dispose(), VV._lodTextureMid && VV._lodTextureMid.dispose(), VV._lodTextureLow && VV._lodTextureLow.dispose(), VV._irradianceTexture && VV._irradianceTexture.dispose()
      }
      _deleteTexture(VV) {
        VV?.release()
      }
      _setProgram(VV) {
        this._currentProgram !== VV && ((0, pV.t)(VV, this._gl), this._currentProgram = VV)
      }
      bindSamplers(VV) {
        const XV = VV.getPipelineContext();
        this._setProgram(XV.program);
        const PV = VV.getSamplers();
        for (let tV = 0; tV < PV.length; tV++) {
          const XV = VV.getUniform(PV[tV]);
          XV && (this._boundUniforms[tV] = XV)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          pV = !1;
        const fV = XV && XV._associatedChannel > -1;
        PV && fV && (this._activeChannel = XV._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== XV || tV) {
          if (this._activateCurrentTexture(), XV && XV.isMultiview) throw SV.d.Error(["_bindTextureDirectly called with a multiview texture!", VV, XV]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(VV, XV?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = XV, XV && (XV._associatedChannel = this._activeChannel)
        } else PV && (pV = !0, this._activateCurrentTexture());
        return fV && !PV && this._bindSamplerUniformToChannel(XV._associatedChannel, this._activeChannel), pV
      }
      _bindTexture(VV, XV, PV) {
        if (void 0 === VV) return;
        XV && (XV._associatedChannel = VV), this._activeChannel = VV;
        const tV = XV ? this._getTextureTarget(XV) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(tV, XV)
      }
      unbindAllTextures() {
        for (let VV = 0; VV < this._maxSimultaneousTextures; VV++) this._activeChannel = VV, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.LT > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(VV, XV, PV, tV) {
        void 0 !== VV && (XV && (this._boundUniforms[VV] = XV), this._setTexture(VV, PV))
      }
      _bindSamplerUniformToChannel(VV, XV) {
        const PV = this._boundUniforms[VV];
        PV && PV._currentState !== XV && (this._gl.uniform1i(PV, XV), PV._currentState = XV)
      }
      _getTextureWrapMode(VV) {
        switch (VV) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(VV, XV) {
        let PV, tV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!XV) return null != this._boundTexturesCache[VV] && (this._activeChannel = VV, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.LT > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (XV.video) {
          this._activeChannel = VV;
          const PV = XV.getInternalTexture();
          PV && (PV._associatedChannel = VV), XV.update()
        } else if (4 === XV.delayLoadState) return XV.delayLoad(), !1;
        PV = pV ? XV.depthStencilTexture : XV.isReady() ? XV.getInternalTexture() : XV.isCube ? this.emptyCubeTexture : XV.is3D ? this.emptyTexture3D : XV.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !tV && PV && (PV._associatedChannel = VV);
        let fV = !0;
        this._boundTexturesCache[VV] === PV && (tV || this._bindSamplerUniformToChannel(PV._associatedChannel, VV), fV = !1), this._activeChannel = VV;
        const IV = this._getTextureTarget(PV);
        if (fV && this._bindTextureDirectly(IV, PV, tV), PV && !PV.isMultiview) {
          if (PV.isCube && PV._cachedCoordinatesMode !== XV.coordinatesMode) {
            PV._cachedCoordinatesMode = XV.coordinatesMode;
            const VV = 3 !== XV.coordinatesMode && 5 !== XV.coordinatesMode ? 1 : 0;
            XV.wrapU = VV, XV.wrapV = VV
          }
          PV._cachedWrapU !== XV.wrapU && (PV._cachedWrapU = XV.wrapU, this._setTextureParameterInteger(IV, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(XV.wrapU), PV)), PV._cachedWrapV !== XV.wrapV && (PV._cachedWrapV = XV.wrapV, this._setTextureParameterInteger(IV, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(XV.wrapV), PV)), PV.is3D && PV._cachedWrapR !== XV.wrapR && (PV._cachedWrapR = XV.wrapR, this._setTextureParameterInteger(IV, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(XV.wrapR), PV)), this._setAnisotropicLevel(IV, PV, XV.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(VV, XV, PV, tV) {
        if (void 0 !== VV && XV) {
          this._textureUnits && this._textureUnits.length === PV.length || (this._textureUnits = new Int32Array(PV.length));
          for (let XV = 0; XV < PV.length; XV++) {
            const tV = PV[XV].getInternalTexture();
            tV ? (this._textureUnits[XV] = VV + XV, tV._associatedChannel = VV + XV) : this._textureUnits[XV] = -1
          }
          this._gl.uniform1iv(XV, this._textureUnits);
          for (let VV = 0; VV < PV.length; VV++) this._setTexture(this._textureUnits[VV], PV[VV], !0)
        }
      }
      _setAnisotropicLevel(VV, XV, PV) {
        const tV = this._caps.textureAnisotropicFilterExtension;
        11 !== XV.samplingMode && 3 !== XV.samplingMode && 2 !== XV.samplingMode && (PV = 1), tV && XV._cachedAnisotropicFilteringLevel !== PV && (this._setTextureParameterFloat(VV, tV.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(PV, this._caps.maxAnisotropy), XV), XV._cachedAnisotropicFilteringLevel = PV)
      }
      _setTextureParameterFloat(VV, XV, PV, tV) {
        this._bindTextureDirectly(VV, tV, !0, !0), this._gl.texParameterf(VV, XV, PV)
      }
      _setTextureParameterInteger(VV, XV, PV, tV) {
        tV && this._bindTextureDirectly(VV, tV, !0, !0), this._gl.texParameteri(VV, XV, PV)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let VV = 0; VV < this._caps.maxVertexAttribs; VV++) this.disableAttributeByIndex(VV)
        } else
          for (let VV = 0, XV = this._vertexAttribArraysEnabled.length; VV < XV; VV++) VV >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[VV] || this.disableAttributeByIndex(VV)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, gV.k)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, pV.E)(this._gl)
      }
      attachContextLostEvent(VV) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", VV, !1)
      }
      attachContextRestoredEvent(VV) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", VV, !1)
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
      _canRenderToFramebuffer(VV) {
        const XV = this._gl;
        for (; XV.getError() !== XV.NO_ERROR;);
        let PV = !0;
        const tV = XV.createTexture();
        XV.bindTexture(XV.TEXTURE_2D, tV), XV.texImage2D(XV.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(VV), 1, 1, 0, XV.RGBA, this._getWebGLTextureType(VV), null), XV.texParameteri(XV.TEXTURE_2D, XV.TEXTURE_MIN_FILTER, XV.NEAREST), XV.texParameteri(XV.TEXTURE_2D, XV.TEXTURE_MAG_FILTER, XV.NEAREST);
        const pV = XV.createFramebuffer();
        XV.bindFramebuffer(XV.FRAMEBUFFER, pV), XV.framebufferTexture2D(XV.FRAMEBUFFER, XV.COLOR_ATTACHMENT0, XV.TEXTURE_2D, tV, 0);
        const fV = XV.checkFramebufferStatus(XV.FRAMEBUFFER);
        if (PV = PV && fV === XV.FRAMEBUFFER_COMPLETE, PV = PV && XV.getError() === XV.NO_ERROR, PV && (XV.clear(XV.COLOR_BUFFER_BIT), PV = PV && XV.getError() === XV.NO_ERROR), PV) {
          XV.bindFramebuffer(XV.FRAMEBUFFER, null);
          const VV = XV.RGBA,
            tV = XV.UNSIGNED_BYTE,
            pV = new Uint8Array(4);
          XV.readPixels(0, 0, 1, 1, VV, tV, pV), PV = PV && XV.getError() === XV.NO_ERROR
        }
        for (XV.deleteTexture(tV), XV.deleteFramebuffer(pV), XV.bindFramebuffer(XV.FRAMEBUFFER, null); !PV && XV.getError() !== XV.NO_ERROR;);
        return PV
      }
      _getWebGLTextureType(VV) {
        if (1 === this._webGLVersion) {
          switch (VV) {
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
        switch (VV) {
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
      _getInternalFormat(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = XV ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (VV) {
          case 0:
            PV = this._gl.ALPHA;
            break;
          case 1:
            PV = this._gl.LUMINANCE;
            break;
          case 2:
            PV = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            PV = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            PV = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            PV = XV ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            PV = XV ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (VV) {
          case 8:
            PV = this._gl.RED_INTEGER;
            break;
          case 9:
            PV = this._gl.RG_INTEGER;
            break;
          case 10:
            PV = this._gl.RGB_INTEGER;
            break;
          case 11:
            PV = this._gl.RGBA_INTEGER
        }
        return PV
      }
      _getRGBABufferInternalSizedFormat(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== XV) switch (XV) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return PV ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (VV) {
          case 3:
            switch (XV) {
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
            switch (XV) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return PV ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return PV ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (XV) {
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
            switch (XV) {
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
            switch (XV) {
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
            switch (XV) {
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
            switch (XV) {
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
            switch (XV) {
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
            switch (XV) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return PV ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(VV, XV, PV, tV) {
        let pV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const gV = pV ? 4 : 3,
          jV = pV ? this._gl.RGBA : this._gl.RGB,
          ZV = PV * tV * gV;
        if (IV) {
          if (IV.length < ZV) return SV.d.Error(`Data buffer is too small to store the read pixels (${IV.length} should be more than ${ZV})`), Promise.resolve(IV)
        } else IV = new Uint8Array(ZV);
        return fV && this.flushFramebuffer(), this._gl.readPixels(VV, XV, PV, tV, jV, this._gl.UNSIGNED_BYTE, IV), Promise.resolve(IV)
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
          const VV = fV.d._CreateCanvas(1, 1),
            XV = VV.getContext("webgl") || VV.getContext("experimental-webgl");
          this._IsSupported = null != XV && !!globalThis.WebGLRenderingContext
        } catch (VV) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const VV = fV.d._CreateCanvas(1, 1),
            XV = VV.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || VV.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !XV
        } catch (VV) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    UV._TempClearColorUint32 = new Uint32Array(4), UV._TempClearColorInt32 = new Int32Array(4), UV._TempClearColorFloat32 = new Float32Array(4), UV.ExceptionList = [{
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
    }], UV._ConcatenateShader = wV.e, UV._IsSupported = null, UV._HasMajorPerformanceCaveat = null
  },
  43520: (VV, XV, PV) => {
    var tV;
    PV.d(XV, {
        b: () => pV
      }),
      function(VV) {
        VV[VV.PointerMove = 0] = "PointerMove", VV[VV.PointerDown = 1] = "PointerDown", VV[VV.PointerUp = 2] = "PointerUp"
      }(tV || (tV = {}));
    class pV {}
    pV.DOM_DELTA_PIXEL = 0, pV.DOM_DELTA_LINE = 1, pV.DOM_DELTA_PAGE = 2
  },
  43512: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV,
      g: () => fV,
      i: () => pV
    });
    class tV {}
    tV.KEYDOWN = 1, tV.KEYUP = 2;
    class pV {
      constructor(VV, XV) {
        this.type = VV, this.event = XV
      }
    }
    class fV extends pV {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(VV) {
        this.skipOnKeyboardObservable = VV
      }
      constructor(VV, XV) {
        super(VV, XV), this.type = VV, this.event = XV, this.skipOnKeyboardObservable = !1
      }
    }
  },
  43506: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      f: () => IV,
      h: () => SV
    });
    var tV = PV(39969);
    class pV {}
    pV.POINTERDOWN = 1, pV.POINTERUP = 2, pV.POINTERMOVE = 4, pV.POINTERWHEEL = 8, pV.POINTERPICK = 16, pV.POINTERTAP = 32, pV.POINTERDOUBLETAP = 64;
    class fV {
      constructor(VV, XV) {
        this.type = VV, this.event = XV
      }
    }
    class IV extends fV {
      constructor(VV, XV, PV, pV) {
        super(VV, XV), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new tV.n(PV, pV)
      }
    }
    class SV extends fV {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(VV, XV), this._pickInfo = PV, this._inputManager = tV
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  43531: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    class tV {
      static CompareLightsPriority(VV, XV) {
        return VV.shadowEnabled !== XV.shadowEnabled ? (XV.shadowEnabled ? 1 : 0) - (VV.shadowEnabled ? 1 : 0) : XV.renderPriority - VV.renderPriority
      }
    }
    tV.FALLOFF_DEFAULT = 0, tV.FALLOFF_PHYSICAL = 1, tV.FALLOFF_GLTF = 2, tV.FALLOFF_STANDARD = 3, tV.LIGHTMAP_DEFAULT = 0, tV.LIGHTMAP_SPECULAR = 1, tV.LIGHTMAP_SHADOWSONLY = 2, tV.INTENSITYMODE_AUTOMATIC = 0, tV.INTENSITYMODE_LUMINOUSPOWER = 1, tV.INTENSITYMODE_LUMINOUSINTENSITY = 2, tV.INTENSITYMODE_ILLUMINANCE = 3, tV.INTENSITYMODE_LUMINANCE = 4, tV.LIGHTTYPEID_POINTLIGHT = 0, tV.LIGHTTYPEID_DIRECTIONALLIGHT = 1, tV.LIGHTTYPEID_SPOTLIGHT = 2, tV.LIGHTTYPEID_HEMISPHERICLIGHT = 3, tV.LIGHTTYPEID_RECT_AREALIGHT = 4, tV.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  43171: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV, pV = PV(39997),
      fV = PV(43176);
    ! function(VV) {
      VV[VV.Unknown = 0] = "Unknown", VV[VV.Url = 1] = "Url", VV[VV.Temp = 2] = "Temp", VV[VV.Raw = 3] = "Raw", VV[VV.Dynamic = 4] = "Dynamic", VV[VV.RenderTarget = 5] = "RenderTarget", VV[VV.MultiRenderTarget = 6] = "MultiRenderTarget", VV[VV.Cube = 7] = "Cube", VV[VV.CubeRaw = 8] = "CubeRaw", VV[VV.CubePrefiltered = 9] = "CubePrefiltered", VV[VV.Raw3D = 10] = "Raw3D", VV[VV.Raw2DArray = 11] = "Raw2DArray", VV[VV.DepthStencil = 12] = "DepthStencil", VV[VV.CubeRawRGBD = 13] = "CubeRawRGBD", VV[VV.Depth = 14] = "Depth", VV[VV.External = 15] = "External"
    }(tV || (tV = {}));
    class IV extends fV.b {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(VV) {
        this._useMipMaps = VV
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(VV) {
        this._uniqueId = VV
      }
      QL() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new pV.b, this.onErrorObservable = new pV.b, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = VV, this._source = XV, this._uniqueId = IV._Counter++, PV || (this._hardwareTexture = VV._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, VV, XV, PV), this.width = VV, this.height = XV, this.depth = PV, this.baseWidth = VV, this.baseHeight = XV, this.baseDepth = PV, this._size = VV * XV * PV
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const VV = this.onRebuildCallback(this),
            XV = XV => {
              XV._swapAndDie(this, !1), this.isReady = VV.isReady
            };
          return void(VV.isAsync ? VV.proxy.then(XV) : XV(VV.proxy))
        }
        let VV;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(VV = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (VV => {
              VV._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (VV = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), VV._swapAndDie(this, !1), this._bufferViewArray)
              for (let VV = 0; VV < this._bufferViewArray.length; VV++) {
                const XV = this._bufferViewArray[VV];
                XV && this._engine.updateRawTexture(this, XV, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, VV)
              }
            this.isReady = !0;
            break;
          case 10:
            VV = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), VV._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (VV = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), VV._swapAndDie(this, !1), this._bufferViewArray)
              for (let VV = 0; VV < this._bufferViewArray.length; VV++) {
                const XV = this._bufferViewArray[VV];
                XV && this._engine.updateRawTexture2DArray(this, XV, this.format, this.invertY, this._compression, this.type, VV)
              }
            this.isReady = !0;
            break;
          case 4:
            VV = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), VV._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(VV = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              VV._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            VV = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), VV._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return VV = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (VV => {
              VV && VV._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(VV._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(VV._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), VV._hardwareTexture = this._hardwareTexture, VV._setUniqueId(IV._Counter++), XV && (VV._isRGBD = this._isRGBD), this._lodTextureHigh && (VV._lodTextureHigh && VV._lodTextureHigh.dispose(), VV._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (VV._lodTextureMid && VV._lodTextureMid.dispose(), VV._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (VV._lodTextureLow && VV._lodTextureLow.dispose(), VV._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (VV._irradianceTexture && VV._irradianceTexture.dispose(), VV._irradianceTexture = this._irradianceTexture);
        const PV = this._engine.getLoadedTexturesCache();
        let tV = PV.indexOf(this); - 1 !== tV && PV.splice(tV, 1), tV = PV.indexOf(VV), -1 === tV && PV.push(VV)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    IV._Counter = 0
  },
  43282: (VV, XV, PV) => {
    function tV(VV) {
      return 13 === VV || 14 === VV || 15 === VV || 16 === VV || 17 === VV || 18 === VV || 19 === VV
    }

    function pV(VV) {
      return 8 === VV || 9 === VV || 10 === VV || 11 === VV
    }

    function fV(VV) {
      return 0 === VV || 5 === VV || 7 === VV || 11 === VV
    }

    function IV(VV) {
      return 13 === VV || 17 === VV || 18 === VV || 19 === VV
    }
    PV.d(XV, {
      d: () => IV,
      g: () => tV,
      j: () => pV,
      m: () => fV
    })
  },
  43176: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    class tV {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(VV) {
        this._cachedWrapU = VV
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(VV) {
        this._cachedWrapV = VV
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(VV) {
        this._cachedWrapR = VV
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(VV) {
        this._cachedAnisotropicFilteringLevel = VV
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(VV) {
        this._comparisonFunction = VV
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(VV) {
        this._useMipMaps = VV
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = VV, this._cachedWrapV = XV, this._cachedWrapR = PV, this._cachedAnisotropicFilteringLevel = tV, this.samplingMode = pV, this._comparisonFunction = fV, this
      }
      compareSampler(VV) {
        return this._cachedWrapU === VV._cachedWrapU && this._cachedWrapV === VV._cachedWrapV && this._cachedWrapR === VV._cachedWrapR && this._cachedAnisotropicFilteringLevel === VV._cachedAnisotropicFilteringLevel && this.samplingMode === VV.samplingMode && this._comparisonFunction === VV._comparisonFunction && this._useMipMaps === VV._useMipMaps
      }
    }
  },
  43462: (VV, XV, PV) => {
    function tV(VV) {
      VV.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    PV.d(XV, {
      c: () => tV
    })
  },
  43257: (VV, XV, PV) => {
    function tV(VV) {
      return void 0 === VV.getPipelineContext
    }
    PV.d(XV, {
      e: () => tV
    })
  },
  43645: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV
    });
    var tV = PV(43232);
    class pV {
      static GetEffect(VV) {
        return void 0 === VV.getPipelineContext ? VV.effect : VV
      }
      constructor(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = VV.createDrawContext(), XV && (this.materialContext = VV.createMaterialContext())
      }
      setEffect(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        PV || this.effect === VV || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = VV, void 0 !== XV && (this.defines = XV), PV && this.drawContext?.reset()
      }
      dispose() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const XV = this.effect;
          VV ? XV.dispose() : tV.b.SetImmediate((() => {
            XV.QL().onEndFrameObservable.addOnce((() => {
              XV.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  43195: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV,
      g: () => kV,
      h: () => jV,
      i: () => ZV
    });
    var tV = PV(43203),
      pV = PV(43209),
      fV = PV(43189),
      IV = PV(41666),
      SV = PV(43224),
      gV = PV(43212);

    function jV(VV, XV) {
      return (0, pV.F)(XV).cachedPipelines[VV]
    }

    function ZV(VV) {
      const XV = VV._name,
        PV = VV.context;
      if (XV && PV) {
        const VV = (0, pV.F)(PV),
          tV = VV.cachedPipelines[XV];
        tV?.dispose(), delete VV.cachedPipelines[XV]
      }
    }

    function cV(VV, XV, PV, pV, fV, IV, gV) {
      let jV, ZV;
      const cV = (0, tV.k)() ? IV?.getHostDocument() : null;
      jV = "string" === typeof XV ? XV : "string" === typeof XV.vertexSource ? "source:" + XV.vertexSource : "string" === typeof XV.vertexElement ? cV?.getElementById(XV.vertexElement) || XV.vertexElement : XV.vertex || XV, ZV = "string" === typeof XV ? XV : "string" === typeof XV.fragmentSource ? "source:" + XV.fragmentSource : "string" === typeof XV.fragmentElement ? cV?.getElementById(XV.fragmentElement) || XV.fragmentElement : XV.fragment || XV;
      const kV = [void 0, void 0],
        LV = () => {
          if (kV[0] && kV[1]) {
            const [tV, jV] = kV;
            (0, SV.f)(VV), (0, SV.j)(tV, VV, ((tV, ZV) => {
              gV && (gV._vertexSourceCodeBeforeMigration = ZV), PV && (tV = PV("vertex", tV)), VV.isFragment = !0, (0, SV.j)(jV, VV, ((IV, jV) => {
                gV && (gV._fragmentSourceCodeBeforeMigration = jV), PV && (IV = PV("fragment", IV));
                const ZV = (0, SV.b)(tV, IV, VV);
                VV = null;
                const cV = function(VV, XV, PV, tV) {
                  if (PV) {
                    return {
                      vertexSourceCode: (1 === tV ? "//" : "") + "#define SHADER_NAME vertex:" + (PV.vertexElement || PV.vertex || PV.spectorName || PV) + "\n" + VV,
                      fragmentSourceCode: (1 === tV ? "//" : "") + "#define SHADER_NAME fragment:" + (PV.fragmentElement || PV.fragment || PV.spectorName || PV) + "\n" + XV
                    }
                  }
                  return {
                    vertexSourceCode: VV,
                    fragmentSourceCode: XV
                  }
                }(ZV.vertexCode, ZV.fragmentCode, XV, fV);
                pV?.(cV.vertexSourceCode, cV.fragmentSourceCode)
              }), IV)
            }), IV)
          }
        };
      bV(jV, "Vertex", "", (VV => {
        gV && (gV._rawVertexSourceCode = VV), kV[0] = VV, LV()
      }), fV), bV(ZV, "Fragment", "Pixel", (VV => {
        gV && (gV._rawFragmentSourceCode = VV), kV[1] = VV, LV()
      }), fV)
    }

    function bV(VV, XV, PV, pV, IV, SV) {
      if ("undefined" !== typeof HTMLElement && VV instanceof HTMLElement) {
        return void pV((0, tV.d)(VV))
      }
      if ("source:" === VV.substring(0, 7)) return void pV(VV.substring(7));
      if ("base64:" === VV.substring(0, 7)) {
        return void pV(window.atob(VV.substring(7)))
      }
      const jV = fV.d.GetShadersStore(IV);
      if (jV[VV + XV + "Shader"]) return void pV(jV[VV + XV + "Shader"]);
      if (PV && jV[VV + PV + "Shader"]) return void pV(jV[VV + PV + "Shader"]);
      let ZV;
      if (ZV = "." === VV[0] || "/" === VV[0] || VV.indexOf("http") > -1 ? VV : fV.d.GetShadersRepository(IV) + VV, !(SV = SV || gV.j)) throw new Error("loadFileInjection is not defined");
      SV(ZV + "." + XV.toLowerCase() + ".fx", pV)
    }
    const kV = (VV, XV, PV, tV) => {
      try {
        const fV = VV.context ? (0, pV.F)(VV.context) : null;
        fV && (fV.disableParallelShaderCompile = VV.disableParallelCompilation);
        const IV = VV.existingPipelineContext || XV(VV.shaderProcessingContext);
        return IV._name = VV.name, VV.name && fV && (fV.cachedPipelines[VV.name] = IV), PV(IV, VV.vertex, VV.fragment, !!VV.createAsRaw, "", "", VV.rebuildRebind, VV.defines, VV.transformFeedbackVaryings, "", (() => {
          tV(IV, (() => {
            VV.onRenderingStateCompiled?.(IV)
          }))
        })), IV
      } catch (fV) {
        throw IV.d.Error("Error compiling effect"), fV
      }
    }
  },
  43181: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV
    });
    var tV = PV(39997),
      pV = PV(41666),
      fV = PV(43189),
      IV = PV(43195),
      SV = PV(43232);
    class gV {
      static get ShadersRepository() {
        return fV.d.ShadersRepository
      }
      static set ShadersRepository(VV) {
        fV.d.ShadersRepository = VV
      }
      get WK() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new tV.b), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(VV, XV, PV) {
        let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fV = arguments.length > 4 ? arguments[4] : void 0,
          SV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          jV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          ZV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          cV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          bV = arguments.length > 9 ? arguments[9] : void 0,
          kV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          LV = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          TV = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new tV.b, this.onErrorObservable = new tV.b, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = VV, this._key = kV;
        const wV = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let nV;
        if (XV.attributes) {
          const VV = XV;
          if (this._engine = PV, this._attributesNames = VV.attributes, this._uniformsNames = VV.uniformsNames.concat(VV.samplers), this._samplerList = VV.samplers.slice(), this.defines = VV.defines, this.onError = VV.onError, this.onCompiled = VV.onCompiled, this._fallbacks = VV.fallbacks, this._indexParameters = VV.indexParameters, this._transformFeedbackVaryings = VV.transformFeedbackVaryings || null, this._multiTarget = !!VV.multiTarget, this._shaderLanguage = VV.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!VV.disableParallelShaderCompilation, VV.uniformBuffersNames) {
            this._uniformBuffersNamesList = VV.uniformBuffersNames.slice();
            for (let XV = 0; XV < VV.uniformBuffersNames.length; XV++) this._uniformBuffersNames[VV.uniformBuffersNames[XV]] = XV
          }
          this._processFinalCode = VV.processFinalCode ?? null, this._processCodeAfterIncludes = VV.processCodeAfterIncludes ?? void 0, TV = VV.extraInitializationsAsync, nV = VV.existingPipelineContext
        } else this._engine = fV, this.defines = null == SV ? "" : SV, this._uniformsNames = PV.concat(pV), this._samplerList = pV ? pV.slice() : [], this._attributesNames = XV, this._uniformBuffersNamesList = [], this._shaderLanguage = LV, this.onError = cV, this.onCompiled = ZV, this._indexParameters = bV, this._fallbacks = jV;
        "WEBGL2" === this._engine.shaderPlatformName && (nV = (0, IV.h)(wV, this._engine._gl) ?? nV), this._attributeLocationByName = {}, this.uniqueId = gV._UniqueIdSeed++, nV ? (this._pipelineContext = nV, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, TV).catch((VV => {
          const XV = VV?.message ?? String(VV),
            PV = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${XV}`);
          VV && "string" === typeof VV.stack && (PV.stack = `${PV.message}\nCaused by: ${VV.stack}`), this._processCompilationErrors(PV)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.WK || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tV = arguments.length > 3 ? arguments[3] : void 0;
        tV && await tV(), this._processingContext = PV || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const pV = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: VV ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: fV.d.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: fV.d.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          UfV: this._engine.UfV,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, IV.d)(pV, this.name, this._processFinalCode, ((VV, PV) => {
          this._vertexSourceCode = VV, this._fragmentSourceCode = PV, this._prepareEffect(XV)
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
      QL() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(VV) {
        return this._attributes[VV]
      }
      getAttributeLocationByName(VV) {
        return this._attributeLocationByName[VV]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(VV) {
        return this._uniformsNames.indexOf(VV)
      }
      getUniform(VV) {
        return this._uniforms[VV]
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
        return await new Promise((VV => {
          this.executeWhenCompiled(VV)
        }))
      }
      executeWhenCompiled(VV) {
        this.isReady() ? VV(this) : (this.onCompileObservable.add((XV => {
          VV(XV)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(VV) {
        (0, SV.f)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (XV => {
          this._processCompilationErrors(XV, VV)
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
            UfV: this._engine.UfV,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(VV, XV, PV, tV) {
        this._isReady = !1, this._vertexSourceCodeOverride = VV, this._fragmentSourceCodeOverride = XV, this.onError = (VV, XV) => {
          tV && tV(XV)
        }, this.onCompiled = () => {
          const VV = this.QL().scenes;
          if (VV)
            for (let XV = 0; XV < VV.length; XV++) VV[XV].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(PV)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(VV) {
        if (this._pipelineContext = VV, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let XV = 0; XV < this._attributesNames.length; XV++) {
            const VV = this._attributesNames[XV];
            this._attributeLocationByName[VV] = this._attributes[XV]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), gV.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = this._pipelineContext;
        this._isReady = !1;
        try {
          const PV = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            tV = PV ? null : this.defines,
            pV = PV ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            fV = PV ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            SV = this._engine;
          this._pipelineContext = (0, IV.g)({
            existingPipelineContext: VV ? XV : null,
            vertex: pV,
            fragment: fV,
            context: "WEBGL2" === SV.shaderPlatformName || "WEBGL1" === SV.shaderPlatformName ? SV._gl : void 0,
            rebuildRebind: (VV, XV, PV, tV) => this._rebuildProgram(VV, XV, PV, tV),
            defines: tV,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: PV,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: PV => {
              XV && !VV && this._engine._deletePipelineContext(XV), PV && this._onRenderingStateCompiled(PV)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(XV)
        } catch (PV) {
          this._processCompilationErrors(PV, XV)
        }
      }
      _getShaderCodeAndErrorLine(VV, XV, PV) {
        const tV = PV ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let pV = null;
        if (XV && VV) {
          const fV = XV.match(tV);
          if (fV && 2 === fV.length) {
            const XV = parseInt(fV[1]),
              tV = VV.split("\n", -1);
            tV.length >= XV && (pV = `Offending line [${XV}] in ${PV?"fragment":"vertex"} code: ${tV[XV-1]}`)
          }
        }
        return [VV, pV]
      }
      _processCompilationErrors(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof VV?.stack ? VV.stack : VV?.message ?? String(VV);
        const PV = this._attributesNames,
          tV = this._fallbacks;
        if (pV.d.Error("Unable to compile effect:"), pV.d.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), pV.d.Error(`Attributes: ${PV.join(" ")}`), pV.d.Error("Defines:\n" + this.defines), gV.LogShaderCodeOnCompilationError) {
          let VV, XV = null,
            PV = null;
          this._pipelineContext?._getVertexShaderCode() && ([VV, XV] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), VV && (pV.d.Error("Vertex code:"), pV.d.Error(VV))), this._pipelineContext?._getFragmentShaderCode() && ([VV, PV] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), VV && (pV.d.Error("Fragment code:"), pV.d.Error(VV))), XV && pV.d.Error(XV), PV && pV.d.Error(PV)
        }
        pV.d.Error("Error: " + this._compilationError);
        const fV = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        XV && (this._pipelineContext = XV, this._isReady = !0, fV()), tV ? (this._pipelineContext = null, tV.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, pV.d.Error("Trying next fallback."), this.defines = tV.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, fV(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, XV || fV())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(VV, XV) {
        this._engine._bindTexture(this._samplers[VV], XV, VV)
      }
      setTexture(VV, XV) {
        this._engine.setTexture(this._samplers[VV], this._uniforms[VV], XV, VV)
      }
      setTextureArray(VV, XV) {
        const PV = VV + "Ex";
        if (-1 === this._samplerList.indexOf(PV + "0")) {
          const tV = this._samplerList.indexOf(VV);
          for (let VV = 1; VV < XV.length; VV++) {
            const XV = PV + (VV - 1).toString();
            this._samplerList.splice(tV + VV, 0, XV)
          }
          let pV = 0;
          for (const VV of this._samplerList) this._samplers[VV] = pV, pV += 1
        }
        this._engine.setTextureArray(this._samplers[VV], this._uniforms[VV], XV, VV)
      }
      bindUniformBuffer(VV, XV) {
        const PV = this._uniformBuffersNames[XV];
        void 0 === PV || gV._BaseCache[PV] === VV && this._engine._features.useUBOBindingCache || (gV._BaseCache[PV] = VV, this._engine.bindUniformBufferBase(VV, PV, XV))
      }
      bindUniformBlock(VV, XV) {
        this._engine.bindUniformBlock(this._pipelineContext, VV, XV)
      }
      setInt(VV, XV) {
        return this._pipelineContext.setInt(VV, XV), this
      }
      setInt2(VV, XV, PV) {
        return this._pipelineContext.setInt2(VV, XV, PV), this
      }
      setInt3(VV, XV, PV, tV) {
        return this._pipelineContext.setInt3(VV, XV, PV, tV), this
      }
      setInt4(VV, XV, PV, tV, pV) {
        return this._pipelineContext.setInt4(VV, XV, PV, tV, pV), this
      }
      setIntArray(VV, XV) {
        return this._pipelineContext.setIntArray(VV, XV), this
      }
      setIntArray2(VV, XV) {
        return this._pipelineContext.setIntArray2(VV, XV), this
      }
      setIntArray3(VV, XV) {
        return this._pipelineContext.setIntArray3(VV, XV), this
      }
      setIntArray4(VV, XV) {
        return this._pipelineContext.setIntArray4(VV, XV), this
      }
      setUInt(VV, XV) {
        return this._pipelineContext.setUInt(VV, XV), this
      }
      setUInt2(VV, XV, PV) {
        return this._pipelineContext.setUInt2(VV, XV, PV), this
      }
      setUInt3(VV, XV, PV, tV) {
        return this._pipelineContext.setUInt3(VV, XV, PV, tV), this
      }
      setUInt4(VV, XV, PV, tV, pV) {
        return this._pipelineContext.setUInt4(VV, XV, PV, tV, pV), this
      }
      setUIntArray(VV, XV) {
        return this._pipelineContext.setUIntArray(VV, XV), this
      }
      setUIntArray2(VV, XV) {
        return this._pipelineContext.setUIntArray2(VV, XV), this
      }
      setUIntArray3(VV, XV) {
        return this._pipelineContext.setUIntArray3(VV, XV), this
      }
      setUIntArray4(VV, XV) {
        return this._pipelineContext.setUIntArray4(VV, XV), this
      }
      setFloatArray(VV, XV) {
        return this._pipelineContext.setArray(VV, XV), this
      }
      setFloatArray2(VV, XV) {
        return this._pipelineContext.setArray2(VV, XV), this
      }
      setFloatArray3(VV, XV) {
        return this._pipelineContext.setArray3(VV, XV), this
      }
      setFloatArray4(VV, XV) {
        return this._pipelineContext.setArray4(VV, XV), this
      }
      setArray(VV, XV) {
        return this._pipelineContext.setArray(VV, XV), this
      }
      setArray2(VV, XV) {
        return this._pipelineContext.setArray2(VV, XV), this
      }
      setArray3(VV, XV) {
        return this._pipelineContext.setArray3(VV, XV), this
      }
      setArray4(VV, XV) {
        return this._pipelineContext.setArray4(VV, XV), this
      }
      setMatrices(VV, XV) {
        return this._pipelineContext.setMatrices(VV, XV), this
      }
      setMatrix(VV, XV) {
        return this._pipelineContext.setMatrix(VV, XV), this
      }
      setMatrix3x3(VV, XV) {
        return this._pipelineContext.setMatrix3x3(VV, XV), this
      }
      setMatrix2x2(VV, XV) {
        return this._pipelineContext.setMatrix2x2(VV, XV), this
      }
      setFloat(VV, XV) {
        return this._pipelineContext.setFloat(VV, XV), this
      }
      setBool(VV, XV) {
        return this._pipelineContext.setInt(VV, XV ? 1 : 0), this
      }
      setVector2(VV, XV) {
        return this._pipelineContext.setVector2(VV, XV), this
      }
      setFloat2(VV, XV, PV) {
        return this._pipelineContext.setFloat2(VV, XV, PV), this
      }
      setVector3(VV, XV) {
        return this._pipelineContext.setVector3(VV, XV), this
      }
      setFloat3(VV, XV, PV, tV) {
        return this._pipelineContext.setFloat3(VV, XV, PV, tV), this
      }
      setVector4(VV, XV) {
        return this._pipelineContext.setVector4(VV, XV), this
      }
      setQuaternion(VV, XV) {
        return this._pipelineContext.setQuaternion(VV, XV), this
      }
      setFloat4(VV, XV, PV, tV, pV) {
        return this._pipelineContext.setFloat4(VV, XV, PV, tV, pV), this
      }
      setColor3(VV, XV) {
        return this._pipelineContext.setColor3(VV, XV), this
      }
      setColor4(VV, XV, PV) {
        return this._pipelineContext.setColor4(VV, XV, PV), this
      }
      setDirectColor4(VV, XV) {
        return this._pipelineContext.setDirectColor4(VV, XV), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (gV.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, IV.i)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        XV && (fV.d.GetShadersStore(tV)[`${VV}PixelShader`] = XV), PV && (fV.d.GetShadersStore(tV)[`${VV}VertexShader`] = PV)
      }
      static ResetCache() {
        gV._BaseCache = {}
      }
    }
    gV.LogShaderCodeOnCompilationError = !0, gV.PersistentMode = !1, gV.AutomaticallyClearCodeCache = !1, gV._UniqueIdSeed = 0, gV._BaseCache = {}, gV.ShadersStore = fV.d.ShadersStore, gV.IncludesShadersStore = fV.d.IncludesShadersStore
  },
  43492: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      e: () => lV,
      g: () => CV
    });
    var tV = PV(43181),
      pV = PV(39969),
      fV = PV(40008),
      IV = PV(43472);
    const SV = new pV.b,
      gV = new pV.b,
      jV = new pV.b,
      ZV = {
        xJ: () => {},
        eyeAtCamera: !0
      };

    function cV(VV, XV, PV) {
      const tV = PV.lfV(),
        pV = XV.lfV();
      for (let fV = 0; fV < 16; fV++) tV[fV] = pV[fV];
      return tV[12] -= VV.x, tV[13] -= VV.y, tV[14] -= VV.z, PV.markAsUpdated(), PV
    }

    function bV(VV, XV, PV) {
      return (0, fV.k)(XV, gV), cV(VV, gV, jV), (0, fV.k)(jV, PV), PV
    }

    function kV(VV, XV, PV) {
      if (!ZV.eyeAtCamera) return bV(VV, XV, PV);
      const tV = PV.lfV(),
        pV = XV.lfV();
      for (let fV = 0; fV < 16; fV++) tV[fV] = pV[fV];
      return tV[12] = 0, tV[13] = 0, tV[14] = 0, PV.markAsUpdated(), PV
    }

    function LV(VV, XV, PV, tV) {
      return (0, fV.s)(kV(VV, XV, tV), PV, tV), tV
    }

    function TV(VV, XV, PV, tV) {
      return (0, fV.k)(PV, gV), (0, fV.s)(XV, gV, jV), cV(VV, jV, gV), kV(VV, PV, jV), (0, fV.s)(gV, jV, tV), tV
    }

    function wV(VV, XV, PV, tV, pV, IV) {
      return (0, fV.k)(PV, gV), (0, fV.s)(XV, gV, jV), cV(VV, jV, gV), LV(VV, tV, pV, jV), (0, fV.s)(gV, jV, IV), IV
    }

    function nV(VV, XV) {
      const PV = ZV.xJ();
      if (!PV || SV === XV) return XV;
      SV.updateFlag = XV.updateFlag;
      const tV = PV.floatingOriginOffset;
      switch (VV) {
        case "world":
          return cV(tV, XV, SV);
        case "view":
          return kV(tV, XV, SV);
        case "worldView":
          return TV(tV, XV, PV.getViewMatrix(), SV);
        case "viewProjection":
          return LV(tV, PV.getViewMatrix(), PV.getProjectionMatrix(), SV);
        case "worldViewProjection":
          return wV(tV, XV, PV.getTransformMatrix(), PV.getViewMatrix(), PV.getProjectionMatrix(), SV);
        default:
          if (VV.startsWith("u_")) {
            const pV = VV.toLowerCase();
            if (pV.startsWith("u_worldviewprojection")) return wV(tV, XV, PV.getTransformMatrix(), PV.getViewMatrix(), PV.getProjectionMatrix(), SV);
            if (pV.startsWith("u_viewprojection")) return LV(tV, PV.getViewMatrix(), PV.getProjectionMatrix(), SV);
            if (pV.startsWith("u_worldview")) return TV(tV, XV, PV.getViewMatrix(), SV);
            if (pV.startsWith("u_world")) return cV(tV, XV, SV);
            if (pV.startsWith("u_view")) return kV(tV, XV, SV)
          }
          return XV
      }
    }
    const eV = IV.e,
      sV = tV.c,
      YV = eV.prototype._updateMatrixForUniform,
      UV = tV.c.prototype.setMatrix;

    function CV() {
      tV.c.prototype.setMatrix = UV, sV._setMatrixOverride = void 0, eV.prototype._updateMatrixForUniform = YV, eV.prototype._updateMatrixForUniformOverride = void 0
    }

    function lV() {
      sV.prototype._setMatrixOverride = UV, sV.prototype.setMatrix = function(VV, XV) {
        return this._setMatrixOverride(VV, nV(VV, XV)), this
      }, eV.prototype._updateMatrixForUniformOverride = YV, eV.prototype._updateMatrixForUniform = function(VV, XV) {
        this._updateMatrixForUniformOverride(VV, nV(VV, XV))
      }
    }
  },
  43465: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      d: () => pV
    });
    var tV = PV(43462);

    function pV(VV, XV) {
      XV.WHITEBALANCE && VV.push("whiteBalanceMatrix"), XV.EXPOSURE && VV.push("exposureLinear"), XV.CONTRAST && VV.push("contrast"), XV.COLORGRADING && VV.push("colorTransformSettings"), (XV.VIGNETTE || XV.DITHER) && VV.push("vInverseScreenSize"), XV.VIGNETTE && (VV.push("vignetteSettings1"), VV.push("vignetteSettings2")), XV.COLORCURVES && (0, tV.c)(VV), XV.DITHER && VV.push("ditherIntensity")
    }

    function fV(VV, XV) {
      XV.COLORGRADING && VV.push("txColorTransform")
    }
  },
  43455: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => rV,
      h: () => aV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(39997),
      IV = PV(40089),
      SV = PV(40003),
      gV = PV(39969);
    const jV = [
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
      ZV = 1e6 / jV[jV.length - 1][0],
      cV = 150;

    function bV(VV, XV) {
      const PV = Number.isNaN(VV) ? ZV : Math.max(VV, ZV),
        tV = (0, SV.Clamp)(1e6 / PV, jV[0][0], jV[jV.length - 1][0]);
      let pV = 0,
        fV = jV.length - 1;
      for (; fV - pV > 1;) {
        const VV = pV + fV >> 1;
        jV[VV][0] <= tV ? pV = VV : fV = VV
      }
      const IV = pV,
        [bV, kV, LV, TV] = jV[IV],
        [wV, nV, eV, sV] = jV[IV + 1],
        YV = (tV - bV) / (wV - bV),
        UV = gV.n.Lerp(new gV.n(kV, LV), new gV.n(nV, eV), YV),
        CV = gV.n.Normalize(new gV.n(1, TV)),
        lV = gV.n.Normalize(new gV.n(1, sV)),
        EV = gV.n.Normalize(gV.n.Lerp(CV, lV, YV)),
        OV = (0, SV.Clamp)(XV, -150, cV);
      UV.UgV(EV.scale(OV / 3e3));
      const FV = 2 * UV.x - 8 * UV.y + 4,
        KV = 3 * UV.x / FV,
        rV = 2 * UV.y / FV;
      return new gV.o(KV / rV, 1, (1 - KV - rV) / rV)
    }
    const kV = gV.b.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      LV = gV.b.Invert(kV);

    function TV(VV, XV) {
      const PV = XV > 0 ? VV / XV : 10;
      return (0, SV.Clamp)(PV, .1, 10)
    }

    function wV(VV, XV) {
      const PV = gV.o.TransformNormal(VV, kV),
        tV = gV.o.TransformNormal(XV, kV),
        pV = gV.b.FromArray([TV(tV.x, PV.x), 0, 0, 0, 0, TV(tV.y, PV.y), 0, 0, 0, 0, TV(tV.z, PV.z), 0, 0, 0, 0, 1]);
      return kV.multiply(pV).multiply(LV)
    }
    const nV = new gV.o(.95047, 1, 1.08883),
      eV = gV.b.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(wV(nV, bV(6500, 0))),
      sV = gV.b.Invert(eV),
      YV = gV.o.TransformNormal(new gV.o(1, 1, 1), eV);
    var UV = PV(43358),
      CV = PV(43462);
    let lV = (() => {
      var VV;
      let XV, PV, fV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV = [],
        nV = [],
        eV = [],
        sV = [],
        YV = [],
        lV = [],
        EV = [],
        OV = [],
        FV = [],
        KV = [],
        rV = [],
        WV = [],
        dV = [],
        aV = [],
        iV = [],
        zV = [],
        uV = [],
        vV = [],
        DV = [],
        BV = [],
        QV = [],
        oV = [],
        hV = [],
        qV = [];
      return VV = class {
        constructor() {
          this._dirty = !0, this._tempColor = new IV.e(0, 0, 0, 0), this._globalCurve = new IV.e(0, 0, 0, 0), this._highlightsCurve = new IV.e(0, 0, 0, 0), this._midtonesCurve = new IV.e(0, 0, 0, 0), this._shadowsCurve = new IV.e(0, 0, 0, 0), this._positiveCurve = new IV.e(0, 0, 0, 0), this._negativeCurve = new IV.e(0, 0, 0, 0), this._globalHue = (0, tV.k)(this, wV, 30), this._globalDensity = ((0, tV.k)(this, nV), (0, tV.k)(this, eV, 0)), this._globalSaturation = ((0, tV.k)(this, sV), (0, tV.k)(this, YV, 0)), this._globalExposure = ((0, tV.k)(this, lV), (0, tV.k)(this, EV, 0)), this._highlightsHue = ((0, tV.k)(this, OV), (0, tV.k)(this, FV, 30)), this._highlightsDensity = ((0, tV.k)(this, KV), (0, tV.k)(this, rV, 0)), this._highlightsSaturation = ((0, tV.k)(this, WV), (0, tV.k)(this, dV, 0)), this._highlightsExposure = ((0, tV.k)(this, aV), (0, tV.k)(this, iV, 0)), this._midtonesHue = ((0, tV.k)(this, zV), (0, tV.k)(this, uV, 30)), this._midtonesDensity = ((0, tV.k)(this, vV), (0, tV.k)(this, DV, 0)), this._midtonesSaturation = ((0, tV.k)(this, BV), (0, tV.k)(this, QV, 0)), this._midtonesExposure = ((0, tV.k)(this, oV), (0, tV.k)(this, hV, 0)), this._shadowsHue = ((0, tV.k)(this, qV), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(VV) {
          this._globalHue = VV, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(VV) {
          this._globalDensity = VV, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(VV) {
          this._globalSaturation = VV, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(VV) {
          this._globalExposure = VV, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(VV) {
          this._highlightsHue = VV, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(VV) {
          this._highlightsDensity = VV, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(VV) {
          this._highlightsSaturation = VV, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(VV) {
          this._highlightsExposure = VV, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(VV) {
          this._midtonesHue = VV, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(VV) {
          this._midtonesDensity = VV, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(VV) {
          this._midtonesSaturation = VV, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(VV) {
          this._midtonesExposure = VV, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(VV) {
          this._shadowsHue = VV, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(VV) {
          this._shadowsDensity = VV, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(VV) {
          this._shadowsSaturation = VV, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(VV) {
          this._shadowsExposure = VV, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(XV, PV, tV, pV, fV) {
          null != XV && (XV = VV._Clamp(XV, 0, 360), PV = VV._Clamp(PV, -100, 100), tV = VV._Clamp(tV, -100, 100), pV = VV._Clamp(pV, -100, 100), PV = VV._ApplyColorGradingSliderNonlinear(PV), PV *= .5, pV = VV._ApplyColorGradingSliderNonlinear(pV), PV < 0 && (PV *= -1, XV = (XV + 180) % 360), VV._FromHSBToRef(XV, PV, 50 + .25 * pV, fV), fV.scaleToRef(2, fV), fV.a = 1 + .01 * tV)
        }
        static _ApplyColorGradingSliderNonlinear(VV) {
          VV /= 100;
          let XV = Math.abs(VV);
          return XV = Math.pow(XV, 2), VV < 0 && (XV *= -1), XV *= 100, XV
        }
        static _FromHSBToRef(XV, PV, tV, pV) {
          let fV = VV._Clamp(XV, 0, 360);
          const IV = VV._Clamp(PV / 100, 0, 1),
            SV = VV._Clamp(tV / 100, 0, 1);
          if (0 === IV) pV.r = SV, pV.g = SV, pV.b = SV;
          else {
            fV /= 60;
            const VV = Math.floor(fV),
              XV = fV - VV,
              PV = SV * (1 - IV),
              tV = SV * (1 - IV * XV),
              gV = SV * (1 - IV * (1 - XV));
            switch (VV) {
              case 0:
                pV.r = SV, pV.g = gV, pV.b = PV;
                break;
              case 1:
                pV.r = tV, pV.g = SV, pV.b = PV;
                break;
              case 2:
                pV.r = PV, pV.g = SV, pV.b = gV;
                break;
              case 3:
                pV.r = PV, pV.g = tV, pV.b = SV;
                break;
              case 4:
                pV.r = gV, pV.g = PV, pV.b = SV;
                break;
              default:
                pV.r = SV, pV.g = PV, pV.b = tV
            }
          }
          pV.a = 1
        }
        static _Clamp(VV, XV, PV) {
          return Math.min(Math.max(VV, XV), PV)
        }
        clone() {
          return UV.b.Clone((() => new VV), this)
        }
        serialize() {
          return UV.b.Serialize(this)
        }
        _bind(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), VV && (VV.setFloat4(XV, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), VV.setFloat4(PV, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), VV.setFloat4(tV, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const IV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], jV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.K)()], bV = [(0, pV.K)()], kV = [(0, pV.K)()], LV = [(0, pV.K)()], TV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: VV => "_globalHue" in VV,
            get: VV => VV._globalHue,
            set: (VV, XV) => {
              VV._globalHue = XV
            }
          },
          metadata: IV
        }, wV, nV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "_globalDensity" in VV,
            get: VV => VV._globalDensity,
            set: (VV, XV) => {
              VV._globalDensity = XV
            }
          },
          metadata: IV
        }, eV, sV), (0, tV.j)(null, null, fV, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: VV => "_globalSaturation" in VV,
            get: VV => VV._globalSaturation,
            set: (VV, XV) => {
              VV._globalSaturation = XV
            }
          },
          metadata: IV
        }, YV, lV), (0, tV.j)(null, null, SV, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: VV => "_globalExposure" in VV,
            get: VV => VV._globalExposure,
            set: (VV, XV) => {
              VV._globalExposure = XV
            }
          },
          metadata: IV
        }, EV, OV), (0, tV.j)(null, null, gV, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: VV => "_highlightsHue" in VV,
            get: VV => VV._highlightsHue,
            set: (VV, XV) => {
              VV._highlightsHue = XV
            }
          },
          metadata: IV
        }, FV, KV), (0, tV.j)(null, null, jV, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "_highlightsDensity" in VV,
            get: VV => VV._highlightsDensity,
            set: (VV, XV) => {
              VV._highlightsDensity = XV
            }
          },
          metadata: IV
        }, rV, WV), (0, tV.j)(null, null, ZV, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: VV => "_highlightsSaturation" in VV,
            get: VV => VV._highlightsSaturation,
            set: (VV, XV) => {
              VV._highlightsSaturation = XV
            }
          },
          metadata: IV
        }, dV, aV), (0, tV.j)(null, null, cV, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: VV => "_highlightsExposure" in VV,
            get: VV => VV._highlightsExposure,
            set: (VV, XV) => {
              VV._highlightsExposure = XV
            }
          },
          metadata: IV
        }, iV, zV), (0, tV.j)(null, null, bV, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: VV => "_midtonesHue" in VV,
            get: VV => VV._midtonesHue,
            set: (VV, XV) => {
              VV._midtonesHue = XV
            }
          },
          metadata: IV
        }, uV, vV), (0, tV.j)(null, null, kV, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "_midtonesDensity" in VV,
            get: VV => VV._midtonesDensity,
            set: (VV, XV) => {
              VV._midtonesDensity = XV
            }
          },
          metadata: IV
        }, DV, BV), (0, tV.j)(null, null, LV, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: VV => "_midtonesSaturation" in VV,
            get: VV => VV._midtonesSaturation,
            set: (VV, XV) => {
              VV._midtonesSaturation = XV
            }
          },
          metadata: IV
        }, QV, oV), (0, tV.j)(null, null, TV, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: VV => "_midtonesExposure" in VV,
            get: VV => VV._midtonesExposure,
            set: (VV, XV) => {
              VV._midtonesExposure = XV
            }
          },
          metadata: IV
        }, hV, qV), IV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: IV
        })
      })(), VV.PrepareUniforms = CV.c, VV
    })();

    function EV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      VV._bind(XV, PV, tV, pV)
    }
    var OV = PV(43274),
      FV = PV(43465),
      KV = PV(40011);
    let rV = (() => {
        var VV;
        let XV, PV, jV, kV, LV, TV, nV, CV, KV, rV, WV, dV, aV, iV, zV, uV, vV, DV, BV, QV, oV, hV, qV, GV, JV, NV, RV, MV, AV = [],
          yV = [],
          xV = [],
          HV = [],
          mV = [],
          VX = [],
          XX = [],
          PX = [],
          tX = [],
          pX = [],
          fX = [],
          IX = [],
          SX = [],
          gX = [],
          jX = [],
          ZX = [],
          cX = [],
          bX = [],
          kX = [],
          LX = [],
          TX = [],
          wX = [],
          nX = [],
          eX = [],
          sX = [],
          YX = [],
          UX = [],
          CX = [],
          lX = [],
          EX = [],
          OX = [],
          FX = [],
          KX = [],
          rX = [],
          WX = [],
          dX = [],
          aX = [],
          iX = [],
          zX = [],
          uX = [],
          vX = [],
          DX = [],
          BX = [],
          QX = [],
          oX = [],
          hX = [],
          qX = [],
          GX = [],
          JX = [],
          NX = [],
          RX = [],
          MX = [],
          AX = [],
          yX = [],
          xX = [],
          HX = [];
        return VV = class {
          constructor() {
            this.colorCurves = (0, tV.k)(this, AV, new lV), this._colorCurvesEnabled = ((0, tV.k)(this, yV), (0, tV.k)(this, xV, !1)), this._colorGradingTexture = ((0, tV.k)(this, HV), (0, tV.k)(this, mV, void 0)), this._colorGradingEnabled = ((0, tV.k)(this, VX), (0, tV.k)(this, XX, !1)), this._colorGradingWithGreenDepth = ((0, tV.k)(this, PX), (0, tV.k)(this, tX, !0)), this._colorGradingBGR = ((0, tV.k)(this, pX), (0, tV.k)(this, fX, !0)), this._exposure = ((0, tV.k)(this, IX), (0, tV.k)(this, SX, 1)), this._toneMappingEnabled = ((0, tV.k)(this, gX), (0, tV.k)(this, jX, !1)), this._toneMappingType = ((0, tV.k)(this, ZX), (0, tV.k)(this, cX, VV.TONEMAPPING_STANDARD)), this._contrast = ((0, tV.k)(this, bX), (0, tV.k)(this, kX, 1)), this._whiteBalanceEnabled = ((0, tV.k)(this, LX), (0, tV.k)(this, TX, !1)), this._temperature = ((0, tV.k)(this, wX), (0, tV.k)(this, nX, 6500)), this._tint = ((0, tV.k)(this, eX), (0, tV.k)(this, sX, 0)), this._whiteBalanceMatrix = ((0, tV.k)(this, YX), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, tV.k)(this, UX, 0), this.vignetteCenterX = ((0, tV.k)(this, CX), (0, tV.k)(this, lX, 0)), this.vignetteCenterY = ((0, tV.k)(this, EX), (0, tV.k)(this, OX, 0)), this.vignetteWeight = ((0, tV.k)(this, FX), (0, tV.k)(this, KX, 1.5)), this.vignetteColor = ((0, tV.k)(this, rX), (0, tV.k)(this, WX, new IV.e(0, 0, 0, 0))), this.vignetteCameraFov = ((0, tV.k)(this, dX), (0, tV.k)(this, aX, .5)), this._vignetteBlendMode = ((0, tV.k)(this, iX), (0, tV.k)(this, zX, VV.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, tV.k)(this, uX), (0, tV.k)(this, vX, !1)), this._ditheringEnabled = ((0, tV.k)(this, DX), (0, tV.k)(this, BX, !1)), this._ditheringIntensity = ((0, tV.k)(this, QX), (0, tV.k)(this, oX, 1 / 255)), this._skipFinalColorClamp = ((0, tV.k)(this, hX), (0, tV.k)(this, qX, !1)), this._applyByPostProcess = ((0, tV.k)(this, GX), (0, tV.k)(this, JX, !1)), this._isEnabled = ((0, tV.k)(this, NX), (0, tV.k)(this, RX, !0)), this.outputTextureWidth = ((0, tV.k)(this, MX), (0, tV.k)(this, AX, 0)), this.outputTextureHeight = ((0, tV.k)(this, yX), (0, tV.k)(this, xX, 0)), this.onUpdateParameters = ((0, tV.k)(this, HX), new fV.b)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(VV) {
            this._colorCurvesEnabled !== VV && (this._colorCurvesEnabled = VV, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(VV) {
            this._colorGradingTexture !== VV && (this._colorGradingTexture = VV, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(VV) {
            this._colorGradingEnabled !== VV && (this._colorGradingEnabled = VV, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(VV) {
            this._colorGradingWithGreenDepth !== VV && (this._colorGradingWithGreenDepth = VV, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(VV) {
            this._colorGradingBGR !== VV && (this._colorGradingBGR = VV, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(VV) {
            this._exposure !== VV && (this._exposure = VV, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(VV) {
            this._toneMappingEnabled !== VV && (this._toneMappingEnabled = VV, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(VV) {
            this._toneMappingType !== VV && (this._toneMappingType = VV, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(VV) {
            this._contrast !== VV && (this._contrast = VV, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(VV) {
            this._whiteBalanceEnabled !== VV && (this._whiteBalanceEnabled = VV, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(VV) {
            VV = Number.isNaN(VV) ? ZV : Math.max(VV, ZV), this._temperature !== VV && (this._temperature = VV, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(VV) {
            VV = (0, SV.Clamp)(VV, -150, cV), this._tint !== VV && (this._tint = VV, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(VV, XV) {
              const PV = wV(bV(VV, XV), YV),
                tV = eV.multiply(PV).multiply(sV);
              return gV.b.GetAsMatrix3x3(tV)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(VV) {
            this.vignetteCenterY = VV
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(VV) {
            this.vignetteCenterX = VV
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(VV) {
            this._vignetteBlendMode !== VV && (this._vignetteBlendMode = VV, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(VV) {
            this._vignetteEnabled !== VV && (this._vignetteEnabled = VV, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(VV) {
            this._ditheringEnabled !== VV && (this._ditheringEnabled = VV, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(VV) {
            this._ditheringIntensity !== VV && (this._ditheringIntensity = VV, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(VV) {
            this._skipFinalColorClamp !== VV && (this._skipFinalColorClamp = VV, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(VV) {
            this._applyByPostProcess !== VV && (this._applyByPostProcess = VV, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(VV) {
            this._isEnabled !== VV && (this._isEnabled = VV, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(XV) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return XV.WHITEBALANCE = !1, XV.VIGNETTE = !1, XV.TONEMAPPING = 0, XV.CONTRAST = !1, XV.EXPOSURE = !1, XV.COLORCURVES = !1, XV.COLORGRADING = !1, XV.COLORGRADING3D = !1, XV.DITHER = !1, XV.IMAGEPROCESSING = !1, XV.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(XV.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (XV.WHITEBALANCE = this._whiteBalanceEnabled, XV.VIGNETTE = this.vignetteEnabled, XV.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === VV._VIGNETTEMODE_MULTIPLY, XV.VIGNETTEBLENDMODEOPAQUE = !XV.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case VV.TONEMAPPING_KHR_PBR_NEUTRAL:
                XV.TONEMAPPING = 3;
                break;
              case VV.TONEMAPPING_ACES:
                XV.TONEMAPPING = 2;
                break;
              default:
                XV.TONEMAPPING = 1
            } else XV.TONEMAPPING = 0;
            XV.CONTRAST = 1 !== this.contrast, XV.EXPOSURE = 1 !== this.exposure, XV.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, XV.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, XV.COLORGRADING ? XV.COLORGRADING3D = this.colorGradingTexture.is3D : XV.COLORGRADING3D = !1, XV.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, XV.SAMPLER3DBGRMAP = this.colorGradingBGR, XV.DITHER = this._ditheringEnabled, XV.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, XV.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, XV.IMAGEPROCESSING = XV.WHITEBALANCE || XV.VIGNETTE || !!XV.TONEMAPPING || XV.CONTRAST || XV.EXPOSURE || XV.COLORCURVES || XV.COLORGRADING || XV.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(VV, XV) {
            if (this._whiteBalanceEnabled && VV.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && EV(this.colorCurves, VV), this._vignetteEnabled || this._ditheringEnabled) {
              const PV = 1 / (this.outputTextureWidth || VV.QL().getRenderWidth()),
                tV = 1 / (this.outputTextureHeight || VV.QL().getRenderHeight());
              if (VV.setFloat2("vInverseScreenSize", PV, tV), this._ditheringEnabled && VV.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const pV = null != XV ? XV : tV / PV;
                let fV = Math.tan(.5 * this.vignetteCameraFov),
                  IV = fV * pV;
                const SV = Math.sqrt(IV * fV);
                IV = (0, OV.f)(IV, SV, this.vignetteStretch), fV = (0, OV.f)(fV, SV, this.vignetteStretch), VV.setFloat4("vignetteSettings1", IV, fV, -IV * this.vignetteCenterX, -fV * this.vignetteCenterY);
                const gV = -2 * this.vignetteWeight;
                VV.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, gV)
              }
            }
            if (VV.setFloat("exposureLinear", this.exposure), VV.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              VV.setTexture("txColorTransform", this.colorGradingTexture);
              const XV = this.colorGradingTexture.getSize().height;
              VV.setFloat4("colorTransformSettings", (XV - 1) / XV, .5 / XV, XV, this.colorGradingTexture.level)
            }
          }
          clone() {
            return UV.b.Clone((() => new VV), this)
          }
          serialize() {
            return UV.b.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          XV = [(0, pV.l)()], PV = [(0, pV.K)()], jV = [(0, pV.C)("colorGradingTexture")], kV = [(0, pV.K)()], LV = [(0, pV.K)()], TV = [(0, pV.K)()], nV = [(0, pV.K)()], CV = [(0, pV.K)()], KV = [(0, pV.K)()], rV = [(0, pV.K)()], WV = [(0, pV.K)()], dV = [(0, pV.K)()], aV = [(0, pV.K)()], iV = [(0, pV.K)()], zV = [(0, pV.K)()], uV = [(0, pV.K)()], vV = [(0, pV.K)()], DV = [(0, pV.r)()], BV = [(0, pV.K)()], QV = [(0, pV.K)()], oV = [(0, pV.K)()], hV = [(0, pV.K)()], qV = [(0, pV.K)()], GV = [(0, pV.K)()], JV = [(0, pV.K)()], NV = [(0, pV.K)()], RV = [(0, pV.K)()], MV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: VV => "colorCurves" in VV,
              get: VV => VV.colorCurves,
              set: (VV, XV) => {
                VV.colorCurves = XV
              }
            },
            metadata: fV
          }, AV, yV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: VV => "_colorCurvesEnabled" in VV,
              get: VV => VV._colorCurvesEnabled,
              set: (VV, XV) => {
                VV._colorCurvesEnabled = XV
              }
            },
            metadata: fV
          }, xV, HV), (0, tV.j)(null, null, jV, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "_colorGradingTexture" in VV,
              get: VV => VV._colorGradingTexture,
              set: (VV, XV) => {
                VV._colorGradingTexture = XV
              }
            },
            metadata: fV
          }, mV, VX), (0, tV.j)(null, null, kV, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: VV => "_colorGradingEnabled" in VV,
              get: VV => VV._colorGradingEnabled,
              set: (VV, XV) => {
                VV._colorGradingEnabled = XV
              }
            },
            metadata: fV
          }, XX, PX), (0, tV.j)(null, null, LV, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: VV => "_colorGradingWithGreenDepth" in VV,
              get: VV => VV._colorGradingWithGreenDepth,
              set: (VV, XV) => {
                VV._colorGradingWithGreenDepth = XV
              }
            },
            metadata: fV
          }, tX, pX), (0, tV.j)(null, null, TV, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: VV => "_colorGradingBGR" in VV,
              get: VV => VV._colorGradingBGR,
              set: (VV, XV) => {
                VV._colorGradingBGR = XV
              }
            },
            metadata: fV
          }, fX, IX), (0, tV.j)(null, null, nV, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: VV => "_exposure" in VV,
              get: VV => VV._exposure,
              set: (VV, XV) => {
                VV._exposure = XV
              }
            },
            metadata: fV
          }, SX, gX), (0, tV.j)(null, null, CV, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: VV => "_toneMappingEnabled" in VV,
              get: VV => VV._toneMappingEnabled,
              set: (VV, XV) => {
                VV._toneMappingEnabled = XV
              }
            },
            metadata: fV
          }, jX, ZX), (0, tV.j)(null, null, KV, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: VV => "_toneMappingType" in VV,
              get: VV => VV._toneMappingType,
              set: (VV, XV) => {
                VV._toneMappingType = XV
              }
            },
            metadata: fV
          }, cX, bX), (0, tV.j)(null, null, rV, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: VV => "_contrast" in VV,
              get: VV => VV._contrast,
              set: (VV, XV) => {
                VV._contrast = XV
              }
            },
            metadata: fV
          }, kX, LX), (0, tV.j)(null, null, WV, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: VV => "_whiteBalanceEnabled" in VV,
              get: VV => VV._whiteBalanceEnabled,
              set: (VV, XV) => {
                VV._whiteBalanceEnabled = XV
              }
            },
            metadata: fV
          }, TX, wX), (0, tV.j)(null, null, dV, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: VV => "_temperature" in VV,
              get: VV => VV._temperature,
              set: (VV, XV) => {
                VV._temperature = XV
              }
            },
            metadata: fV
          }, nX, eX), (0, tV.j)(null, null, aV, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: VV => "_tint" in VV,
              get: VV => VV._tint,
              set: (VV, XV) => {
                VV._tint = XV
              }
            },
            metadata: fV
          }, sX, YX), (0, tV.j)(null, null, iV, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: VV => "vignetteStretch" in VV,
              get: VV => VV.vignetteStretch,
              set: (VV, XV) => {
                VV.vignetteStretch = XV
              }
            },
            metadata: fV
          }, UX, CX), (0, tV.j)(null, null, zV, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: VV => "vignetteCenterX" in VV,
              get: VV => VV.vignetteCenterX,
              set: (VV, XV) => {
                VV.vignetteCenterX = XV
              }
            },
            metadata: fV
          }, lX, EX), (0, tV.j)(null, null, uV, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: VV => "vignetteCenterY" in VV,
              get: VV => VV.vignetteCenterY,
              set: (VV, XV) => {
                VV.vignetteCenterY = XV
              }
            },
            metadata: fV
          }, OX, FX), (0, tV.j)(null, null, vV, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: VV => "vignetteWeight" in VV,
              get: VV => VV.vignetteWeight,
              set: (VV, XV) => {
                VV.vignetteWeight = XV
              }
            },
            metadata: fV
          }, KX, rX), (0, tV.j)(null, null, DV, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "vignetteColor" in VV,
              get: VV => VV.vignetteColor,
              set: (VV, XV) => {
                VV.vignetteColor = XV
              }
            },
            metadata: fV
          }, WX, dX), (0, tV.j)(null, null, BV, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: VV => "vignetteCameraFov" in VV,
              get: VV => VV.vignetteCameraFov,
              set: (VV, XV) => {
                VV.vignetteCameraFov = XV
              }
            },
            metadata: fV
          }, aX, iX), (0, tV.j)(null, null, QV, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "_vignetteBlendMode" in VV,
              get: VV => VV._vignetteBlendMode,
              set: (VV, XV) => {
                VV._vignetteBlendMode = XV
              }
            },
            metadata: fV
          }, zX, uX), (0, tV.j)(null, null, oV, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: VV => "_vignetteEnabled" in VV,
              get: VV => VV._vignetteEnabled,
              set: (VV, XV) => {
                VV._vignetteEnabled = XV
              }
            },
            metadata: fV
          }, vX, DX), (0, tV.j)(null, null, hV, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: VV => "_ditheringEnabled" in VV,
              get: VV => VV._ditheringEnabled,
              set: (VV, XV) => {
                VV._ditheringEnabled = XV
              }
            },
            metadata: fV
          }, BX, QX), (0, tV.j)(null, null, qV, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: VV => "_ditheringIntensity" in VV,
              get: VV => VV._ditheringIntensity,
              set: (VV, XV) => {
                VV._ditheringIntensity = XV
              }
            },
            metadata: fV
          }, oX, hX), (0, tV.j)(null, null, GV, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: VV => "_skipFinalColorClamp" in VV,
              get: VV => VV._skipFinalColorClamp,
              set: (VV, XV) => {
                VV._skipFinalColorClamp = XV
              }
            },
            metadata: fV
          }, qX, GX), (0, tV.j)(null, null, JV, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: VV => "_applyByPostProcess" in VV,
              get: VV => VV._applyByPostProcess,
              set: (VV, XV) => {
                VV._applyByPostProcess = XV
              }
            },
            metadata: fV
          }, JX, NX), (0, tV.j)(null, null, NV, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: VV => "_isEnabled" in VV,
              get: VV => VV._isEnabled,
              set: (VV, XV) => {
                VV._isEnabled = XV
              }
            },
            metadata: fV
          }, RX, MX), (0, tV.j)(null, null, RV, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: VV => "outputTextureWidth" in VV,
              get: VV => VV.outputTextureWidth,
              set: (VV, XV) => {
                VV.outputTextureWidth = XV
              }
            },
            metadata: fV
          }, AX, yX), (0, tV.j)(null, null, MV, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: VV => "outputTextureHeight" in VV,
              get: VV => VV.outputTextureHeight,
              set: (VV, XV) => {
                VV.outputTextureHeight = XV
              }
            },
            metadata: fV
          }, xX, HX), fV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fV
          })
        })(), VV.TONEMAPPING_STANDARD = 0, VV.TONEMAPPING_ACES = 1, VV.TONEMAPPING_KHR_PBR_NEUTRAL = 2, VV.PrepareUniforms = FV.d, VV.PrepareSamplers = FV.c, VV._VIGNETTEMODE_MULTIPLY = 0, VV._VIGNETTEMODE_OPAQUE = 1, VV
      })(),
      WV = !1;

    function dV(VV) {
      const XV = UV.b.Parse((() => new rV), VV, null, null);
      return void 0 !== VV.vignetteCentreX && (XV.vignetteCenterX = VV.vignetteCentreX), void 0 !== VV.vignetteCentreY && (XV.vignetteCenterY = VV.vignetteCentreY), XV
    }

    function aV() {
      WV || (WV = !0, rV.Parse = dV, UV.b._ImageProcessingConfigurationParser = dV, (0, KV.g)("BABYLON.ImageProcessingConfiguration", rV))
    }
  },
  43472: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV
    });
    var tV = PV(41666),
      pV = PV(43439);
    class fV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 ? arguments[3] : void 0,
          pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          fV = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = VV, this._noUBO = !VV.supportsUniformBuffers || pV, this._dynamic = PV, this._name = tV ?? "no-name", this._data = XV || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === fV && this._engine._features.trackUbosInFrame || !0 === fV) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.JXV = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.JXV = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(VV) {
        let XV;
        if (XV = VV <= 2 ? VV : 4, this._uniformLocationPointer % XV !== 0) {
          const VV = this._uniformLocationPointer;
          this._uniformLocationPointer += XV - this._uniformLocationPointer % XV;
          const PV = this._uniformLocationPointer - VV;
          for (let XV = 0; XV < PV; XV++) this._data.push(0)
        }
      }
      addUniform(VV, XV) {
        let PV, tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (tV > 0 && "number" === typeof XV && (this._uniformArraySizes[VV] = {
            strideSize: XV,
            arraySize: tV
          }), void 0 === this._uniformLocations[VV] && (this._uniformNames.push(VV), !this._noUBO)) {
          if (tV > 0) {
            if (XV instanceof Array) throw "addUniform should not be use with Array in UBO: " + VV;
            if (this._fillAlignment(4), 16 == XV) XV *= tV;
            else {
              XV = XV * tV + (4 - XV) * tV
            }
            PV = [];
            for (let VV = 0; VV < XV; VV++) PV.push(0)
          } else {
            if (XV instanceof Array) PV = XV, XV = PV.length;
            else {
              PV = [];
              for (let VV = 0; VV < XV; VV++) PV.push(0)
            }
            this._fillAlignment(XV)
          }
          this._uniformSizes[VV] = XV, this._uniformLocations[VV] = this._uniformLocationPointer, this._uniformLocationPointer += XV;
          for (let VV = 0; VV < XV; VV++) this._data.push(PV[VV]);
          this._needSync = !0
        }
      }
      addMatrix(VV, XV) {
        this.addUniform(VV, Array.prototype.slice.call(XV.lfV()))
      }
      addFloat2(VV, XV, PV) {
        const tV = [XV, PV];
        this.addUniform(VV, tV)
      }
      addFloat3(VV, XV, PV, tV) {
        const pV = [XV, PV, tV];
        this.addUniform(VV, pV)
      }
      addColor3(VV, XV) {
        const PV = [XV.r, XV.g, XV.b];
        this.addUniform(VV, PV)
      }
      addColor4(VV, XV, PV) {
        const tV = [XV.r, XV.g, XV.b, PV];
        this.addUniform(VV, tV)
      }
      addVector3(VV, XV) {
        const PV = [XV.x, XV.y, XV.z];
        this.addUniform(VV, PV)
      }
      addMatrix3x3(VV) {
        this.addUniform(VV, 12)
      }
      addMatrix2x2(VV) {
        this.addUniform(VV, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const VV = [];
        let XV = 0;
        for (const PV in this._uniformLocations)
          if (VV.push(PV), 10 === ++XV) break;
        return VV.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const VV of this._ownerListsBySlot.values()) this._removeOwnerBacklink(VV);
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
      set name(VV) {
        this._name = VV
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(VV, XV) {
        for (let PV = 0; PV < VV.length; ++PV)
          if (VV[PV] !== XV[PV]) return !1;
        return !0
      }
      _copyBuffer(VV, XV) {
        for (let PV = 0; PV < VV.length; ++PV) XV[PV] = VV[PV]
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
      _updateOwnerKeyed(VV) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let XV = this._slotByOwner.get(VV);
        if (void 0 === XV && (XV = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(VV, XV), this._ownerCount++, VV._uniformBuffersWithOwnedSlot || (VV._uniformBuffersWithOwnedSlot = []), VV._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(XV, VV._uniformBuffersWithOwnedSlot)), this._slotGeneration[XV] === this._dataGeneration) return this._bufferIndex = XV, this._buffer = this._buffers[XV][0], this.bindUniformBuffer(), this._slotFrameId[XV] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const PV = this._buffers[XV][1];
        this._slotFrameId[XV] === this._currentFrameId && PV && !this._buffersEqual(this._bufferData, PV) && (XV = this._takeFreeSlot(!1)), this._bufferIndex = XV, this._buffer = this._buffers[XV][0], this.bindUniformBuffer();
        const tV = this._buffers[XV][1];
        tV && this._buffersEqual(this._bufferData, tV) || (tV && this._copyBuffer(this._bufferData, tV), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[XV] = this._currentFrameId, this._slotGeneration[XV] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(VV) {
        for (let PV = 0; PV < this._freeSlots.length; ++PV) {
          const XV = this._freeSlots[PV];
          if (this._slotFrameId[XV] !== this._currentFrameId) return VV && (this._freeSlots[PV] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), XV
        }
        this._rebuild();
        const XV = this._buffers.length - 1;
        return VV || this._freeSlots.push(XV), XV
      }
      _releaseOwnerSlot(VV) {
        const XV = this._slotByOwner?.get(VV);
        if (void 0 === XV) return;
        this._slotByOwner.delete(VV);
        const PV = this._ownerListsBySlot.get(XV);
        PV && (this._removeOwnerBacklink(PV), this._ownerListsBySlot.delete(XV)), this._ownerCount--, this._freeSlots.push(XV)
      }
      _removeOwnerBacklink(VV) {
        const XV = VV.indexOf(this); - 1 !== XV && (VV[XV] = VV[VV.length - 1], VV.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(VV, XV, PV) {
        this._checkNewFrame();
        let pV = this._uniformLocations[VV];
        if (void 0 === pV) {
          if (this._buffer) return void tV.d.Error("Cannot add an uniform after UBO has been created. uniformName=" + VV);
          this.addUniform(VV, PV), pV = this._uniformLocations[VV]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let VV = 0; VV < PV; VV++) this._bufferData[pV + VV] = XV[VV];
          this._dataGeneration++
        } else {
          let VV = !1;
          for (let tV = 0; tV < PV; tV++)(16 === PV && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[pV + tV] !== Math.fround(XV[tV])) && (VV = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[pV + tV] = XV[tV]);
          this._needSync = this._needSync || VV, VV && this._dataGeneration++
        }
      }
      updateUniformArray(VV, XV, PV) {
        this._checkNewFrame();
        const fV = this._uniformLocations[VV];
        if (void 0 === fV) return void tV.d.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const IV = this._uniformArraySizes[VV];
        if (this._dynamic) {
          for (let VV = 0; VV < PV; VV++) this._bufferData[fV + VV] = XV[VV];
          this._dataGeneration++
        } else {
          let VV = !1,
            tV = 0,
            SV = 0;
          for (let gV = 0; gV < PV; gV++)
            if (this._bufferData[fV + 4 * SV + tV] !== pV.i.FloatRound(XV[gV]) && (VV = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[fV + 4 * SV + tV] = XV[gV]), tV++, tV === IV.strideSize) {
              for (; tV < 4; tV++) this._bufferData[fV + 4 * SV + tV] = 0;
              tV = 0, SV++
            } this._needSync = this._needSync || VV, VV && this._dataGeneration++
        }
      }
      _cacheMatrix(VV, XV) {
        this._checkNewFrame();
        const PV = this._valueCache[VV],
          tV = XV.updateFlag;
        return (void 0 === PV || PV !== tV) && (this._valueCache[VV] = tV, !0)
      }
      _updateMatrix3x3ForUniform(VV, XV) {
        for (let PV = 0; PV < 3; PV++) fV._TempBuffer[4 * PV] = XV[3 * PV], fV._TempBuffer[4 * PV + 1] = XV[3 * PV + 1], fV._TempBuffer[4 * PV + 2] = XV[3 * PV + 2], fV._TempBuffer[4 * PV + 3] = 0;
        this.updateUniform(VV, fV._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(VV, XV) {
        this._currentEffect.setMatrix3x3(VV, XV)
      }
      _updateMatrix2x2ForEffect(VV, XV) {
        this._currentEffect.setMatrix2x2(VV, XV)
      }
      _updateMatrix2x2ForUniform(VV, XV) {
        for (let PV = 0; PV < 2; PV++) fV._TempBuffer[4 * PV] = XV[2 * PV], fV._TempBuffer[4 * PV + 1] = XV[2 * PV + 1], fV._TempBuffer[4 * PV + 2] = 0, fV._TempBuffer[4 * PV + 3] = 0;
        this.updateUniform(VV, fV._TempBuffer, 8)
      }
      _updateFloatForEffect(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(VV + PV, XV)
      }
      _updateFloatForUniform(VV, XV) {
        fV._TempBuffer[0] = XV, this.updateUniform(VV, fV._TempBuffer, 1)
      }
      _updateFloat2ForEffect(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(VV + tV, XV, PV)
      }
      _updateFloat2ForUniform(VV, XV, PV) {
        fV._TempBuffer[0] = XV, fV._TempBuffer[1] = PV, this.updateUniform(VV, fV._TempBuffer, 2)
      }
      _updateFloat3ForEffect(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(VV + pV, XV, PV, tV)
      }
      _updateFloat3ForUniform(VV, XV, PV, tV) {
        fV._TempBuffer[0] = XV, fV._TempBuffer[1] = PV, fV._TempBuffer[2] = tV, this.updateUniform(VV, fV._TempBuffer, 3)
      }
      _updateFloat4ForEffect(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(VV + fV, XV, PV, tV, pV)
      }
      _updateFloat4ForUniform(VV, XV, PV, tV, pV) {
        fV._TempBuffer[0] = XV, fV._TempBuffer[1] = PV, fV._TempBuffer[2] = tV, fV._TempBuffer[3] = pV, this.updateUniform(VV, fV._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[VV]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(VV + PV, XV);
            break;
          case 3:
            this._currentEffect.setFloatArray3(VV + PV, XV);
            break;
          case 4:
            this._currentEffect.setFloatArray4(VV + PV, XV);
            break;
          default:
            this._currentEffect.setFloatArray(VV + PV, XV)
        }
      }
      _updateFloatArrayForUniform(VV, XV) {
        this.updateUniformArray(VV, XV, XV.length)
      }
      _updateArrayForEffect(VV, XV) {
        this._currentEffect.setArray(VV, XV)
      }
      _updateArrayForUniform(VV, XV) {
        this.updateUniformArray(VV, XV, XV.length)
      }
      _updateIntArrayForEffect(VV, XV) {
        this._currentEffect.setIntArray(VV, XV)
      }
      _updateIntArrayForUniform(VV, XV) {
        fV._TempBufferInt32View.set(XV), this.updateUniformArray(VV, fV._TempBuffer, XV.length)
      }
      _updateUIntArrayForEffect(VV, XV) {
        this._currentEffect.setUIntArray(VV, XV)
      }
      _updateUIntArrayForUniform(VV, XV) {
        fV._TempBufferUInt32View.set(XV), this.updateUniformArray(VV, fV._TempBuffer, XV.length)
      }
      _updateMatrixForEffect(VV, XV) {
        this._currentEffect.setMatrix(VV, XV)
      }
      _updateMatrixForUniform(VV, XV) {
        this._cacheMatrix(VV, XV) && this.updateUniform(VV, XV.lfV(), 16)
      }
      _updateMatricesForEffect(VV, XV) {
        this._currentEffect.setMatrices(VV, XV)
      }
      _updateMatricesForUniform(VV, XV) {
        this.updateUniform(VV, XV, XV.length)
      }
      _updateVector3ForEffect(VV, XV) {
        this._currentEffect.setVector3(VV, XV)
      }
      _updateVector3ForUniform(VV, XV) {
        fV._TempBuffer[0] = XV.x, fV._TempBuffer[1] = XV.y, fV._TempBuffer[2] = XV.z, this.updateUniform(VV, fV._TempBuffer, 3)
      }
      _updateVector4ForEffect(VV, XV) {
        this._currentEffect.setVector4(VV, XV)
      }
      _updateVector4ForUniform(VV, XV) {
        fV._TempBuffer[0] = XV.x, fV._TempBuffer[1] = XV.y, fV._TempBuffer[2] = XV.z, fV._TempBuffer[3] = XV.w, this.updateUniform(VV, fV._TempBuffer, 4)
      }
      _updateColor3ForEffect(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(VV + PV, XV)
      }
      _updateColor3ForUniform(VV, XV) {
        fV._TempBuffer[0] = XV.r, fV._TempBuffer[1] = XV.g, fV._TempBuffer[2] = XV.b, this.updateUniform(VV, fV._TempBuffer, 3)
      }
      _updateColor4ForEffect(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(VV + tV, XV, PV)
      }
      _updateDirectColor4ForEffect(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(VV + PV, XV)
      }
      _updateColor4ForUniform(VV, XV, PV) {
        fV._TempBuffer[0] = XV.r, fV._TempBuffer[1] = XV.g, fV._TempBuffer[2] = XV.b, fV._TempBuffer[3] = PV, this.updateUniform(VV, fV._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(VV, XV) {
        fV._TempBuffer[0] = XV.r, fV._TempBuffer[1] = XV.g, fV._TempBuffer[2] = XV.b, fV._TempBuffer[3] = XV.a, this.updateUniform(VV, fV._TempBuffer, 4)
      }
      _updateIntForEffect(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(VV + PV, XV)
      }
      _updateIntForUniform(VV, XV) {
        fV._TempBufferInt32View[0] = XV, this.updateUniform(VV, fV._TempBuffer, 1)
      }
      _updateInt2ForEffect(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(VV + tV, XV, PV)
      }
      _updateInt2ForUniform(VV, XV, PV) {
        fV._TempBufferInt32View[0] = XV, fV._TempBufferInt32View[1] = PV, this.updateUniform(VV, fV._TempBuffer, 2)
      }
      _updateInt3ForEffect(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(VV + pV, XV, PV, tV)
      }
      _updateInt3ForUniform(VV, XV, PV, tV) {
        fV._TempBufferInt32View[0] = XV, fV._TempBufferInt32View[1] = PV, fV._TempBufferInt32View[2] = tV, this.updateUniform(VV, fV._TempBuffer, 3)
      }
      _updateInt4ForEffect(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(VV + fV, XV, PV, tV, pV)
      }
      _updateInt4ForUniform(VV, XV, PV, tV, pV) {
        fV._TempBufferInt32View[0] = XV, fV._TempBufferInt32View[1] = PV, fV._TempBufferInt32View[2] = tV, fV._TempBufferInt32View[3] = pV, this.updateUniform(VV, fV._TempBuffer, 4)
      }
      _updateUIntForEffect(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(VV + PV, XV)
      }
      _updateUIntForUniform(VV, XV) {
        fV._TempBufferUInt32View[0] = XV, this.updateUniform(VV, fV._TempBuffer, 1)
      }
      _updateUInt2ForEffect(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(VV + tV, XV, PV)
      }
      _updateUInt2ForUniform(VV, XV, PV) {
        fV._TempBufferUInt32View[0] = XV, fV._TempBufferUInt32View[1] = PV, this.updateUniform(VV, fV._TempBuffer, 2)
      }
      _updateUInt3ForEffect(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(VV + pV, XV, PV, tV)
      }
      _updateUInt3ForUniform(VV, XV, PV, tV) {
        fV._TempBufferUInt32View[0] = XV, fV._TempBufferUInt32View[1] = PV, fV._TempBufferUInt32View[2] = tV, this.updateUniform(VV, fV._TempBuffer, 3)
      }
      _updateUInt4ForEffect(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(VV + fV, XV, PV, tV, pV)
      }
      _updateUInt4ForUniform(VV, XV, PV, tV, pV) {
        fV._TempBufferUInt32View[0] = XV, fV._TempBufferUInt32View[1] = PV, fV._TempBufferUInt32View[2] = tV, fV._TempBufferUInt32View[3] = pV, this.updateUniform(VV, fV._TempBuffer, 4)
      }
      setTexture(VV, XV) {
        this._currentEffect.setTexture(VV, XV)
      }
      setTextureArray(VV, XV) {
        this._currentEffect.setTextureArray(VV, XV)
      }
      bindTexture(VV, XV) {
        this._currentEffect._bindTexture(VV, XV)
      }
      updateUniformDirectly(VV, XV) {
        this.updateUniform(VV, XV, XV.length), this.update()
      }
      bindToEffect(VV, XV) {
        this._currentEffect = VV, this._currentEffectName = XV
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(VV) {
        if (!this._buffers) return this._buffer === VV;
        for (let XV = 0; XV < this._buffers.length; ++XV) {
          if (this._buffers[XV][0] === VV) return this._bufferIndex = XV, this._buffer = VV, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[XV][1] && (this._bufferData.set(this._buffers[XV][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(VV) {
        return void 0 !== this._uniformLocations[VV]
      }
      dispose() {
        if (this._noUBO) return;
        const VV = this._engine._uniformBuffers,
          XV = VV.indexOf(this);
        if (-1 !== XV && (VV[XV] = VV[VV.length - 1], VV.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let VV = 0; VV < this._buffers.length; ++VV) {
            const XV = this._buffers[VV][0];
            this._engine._releaseBuffer(XV)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    fV._MAX_UNIFORM_SIZE = 256, fV._TempBuffer = new Float32Array(fV._MAX_UNIFORM_SIZE), fV._TempBufferInt32View = new Int32Array(fV._TempBuffer.buffer), fV._TempBufferUInt32View = new Uint32Array(fV._TempBuffer.buffer)
  },
  43260: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV
    });
    var tV = PV(43267);
    class pV extends tV.b {
      constructor(VV) {
        super(), this._buffer = VV
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  43346: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV,
      i: () => jV
    });
    const tV = "__bjs_serializable__",
      pV = new WeakMap;

    function fV(VV, XV) {
      return Object.prototype.hasOwnProperty.call(VV, XV)
    }
    const IV = function() {
      let VV = Symbol.metadata;
      return VV || (VV = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: VV
      })), VV
    }();

    function SV(VV) {
      return "function" === typeof VV ? VV : VV?.constructor
    }

    function gV(VV) {
      if (!VV) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(IV)}) polyfill must run before decorated classes are evaluated.`);
      return fV(VV, tV) || (VV[tV] = {}), VV[tV]
    }

    function jV(VV) {
      const XV = SV(VV),
        PV = XV ? XV[IV] : void 0;
      if (!PV) return {};
      const gV = pV.get(PV);
      if (gV) return gV;
      const jV = {},
        ZV = [];
      let cV = PV;
      for (; cV;) ZV.push(cV), cV = Object.getPrototypeOf(cV);
      for (const pV of ZV)
        if (fV(pV, tV)) {
          const VV = pV[tV];
          for (const XV in VV) jV[XV] = VV[XV]
        } return pV.set(PV, jV), jV
    }
  },
  43343: (VV, XV, PV) => {
    PV.d(XV, {
      B: () => TV,
      C: () => SV,
      D: () => ZV,
      G: () => cV,
      K: () => IV,
      d: () => sV,
      g: () => fV,
      j: () => eV,
      l: () => kV,
      n: () => gV,
      r: () => LV,
      t: () => jV,
      v: () => wV,
      z: () => bV
    });
    var tV = PV(43346);

    function pV(VV, XV) {
      return (PV, pV) => {
        if (!pV.metadata) return;
        const fV = String(pV.name),
          IV = (0, tV.e)(pV.metadata);
        IV[fV] || (IV[fV] = {
          type: VV,
          sourceName: XV
        })
      }
    }

    function fV(VV) {
      return function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (PV, tV) => {
          const pV = XV || "_" + String(tV.name);
          return {
            init(VV) {
              return void 0 === VV && pV in this || (this[pV] = VV), VV
            },
            get() {
              return this[pV]
            },
            set(XV) {
              "function" === typeof this[pV]?.equals && this[pV].equals(XV) || this[pV] !== XV && (this[pV] = XV, this[VV]())
            }
          }
        }
      }(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function IV(VV) {
      return pV(0, VV)
    }

    function SV(VV) {
      return pV(1, VV)
    }

    function gV(VV) {
      return pV(2, VV)
    }

    function jV(VV) {
      return pV(3, VV)
    }

    function ZV(VV) {
      return pV(4, VV)
    }

    function cV(VV) {
      return pV(5, VV)
    }

    function bV(VV) {
      return pV(6, VV)
    }

    function kV(VV) {
      return pV(7, VV)
    }

    function LV(VV) {
      return pV(8, VV)
    }

    function TV(VV) {
      return pV(10, VV)
    }

    function wV(VV) {
      return pV(12, VV)
    }

    function nV(VV, XV, PV) {
      const tV = String(XV.name);
      let pV = null;
      const fV = function() {
        if (null === pV) {
          pV = VV, "undefined" !== typeof _native && _native[tV] && (pV = PV(_native[tV], VV));
          const IV = this && (XV.static ? this : Object.getPrototypeOf(this));
          IV?.[tV] === fV && (IV[tV] = pV)
        }
        for (var IV = arguments.length, SV = new Array(IV), gV = 0; gV < IV; gV++) SV[gV] = arguments[gV];
        return pV.apply(this, SV)
      };
      return fV
    }

    function eV(VV, XV) {
      return nV(VV, XV, (VV => VV))
    }

    function sV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (PV, tV) => {
        const pV = XV || "_" + String(tV.name);
        return {
          get() {
            return this[pV]?.value
          },
          set(XV) {
            "function" === typeof this[pV]?.value?.equals && this[pV].value.equals(XV) || this[pV].value !== XV && (this[pV].value = XV, this[VV]())
          }
        }
      }
    }
    eV.filter = function(VV) {
      return (XV, PV) => nV(XV, PV, ((XV, PV) => function() {
        for (var tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
        return VV(...pV) ? XV(...pV) : PV.apply(this, pV)
      }))
    }
  },
  43358: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => jV
    });
    var tV = PV(43221),
      pV = PV(43363),
      fV = PV(40089),
      IV = PV(39969),
      SV = PV(43346);
    const gV = function(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const fV = VV();
      pV.b && pV.b.HasTags(XV) && pV.b.AddTagsTo(fV, pV.b.GetTags(XV, !0));
      const IV = (0, SV.i)(fV),
        gV = {};
      for (const pV in IV) {
        const VV = IV[pV],
          SV = XV[pV],
          ZV = VV.type;
        if (void 0 !== SV && null !== SV && ("uniqueId" !== pV || jV.AllowLoadingUniqueId)) switch (ZV) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof SV.slice ? fV[pV] = SV.slice() : fV[pV] = SV;
            break;
          case 1:
            tV.cloneTexturesOnlyOnce && gV[SV.uniqueId] ? fV[pV] = gV[SV.uniqueId] : (fV[pV] = PV || SV.isRenderTarget ? SV : SV.clone(), gV[SV.uniqueId] = fV[pV]);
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
            fV[pV] = PV ? SV : SV.clone()
        }
      }
      return fV
    };
    class jV {
      static AppendSerializedAnimations(VV, XV) {
        if (VV.animations) {
          XV.animations = [];
          for (let PV = 0; PV < VV.animations.length; PV++) {
            const tV = VV.animations[PV];
            XV.animations.push(tV.serialize())
          }
        }
      }
      static Serialize(VV, XV) {
        XV || (XV = {}), pV.b && (XV.tags = pV.b.GetTags(VV));
        const PV = (0, SV.i)(VV);
        for (const tV in PV) {
          const pV = PV[tV],
            fV = pV.sourceName || tV,
            IV = pV.type,
            SV = VV[tV];
          if (void 0 !== SV && null !== SV && ("uniqueId" !== tV || jV.AllowLoadingUniqueId)) switch (IV) {
            case 0:
              Array.isArray(SV) ? XV[fV] = SV.slice() : XV[fV] = SV;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              XV[fV] = SV.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              XV[fV] = SV.lfV();
              break;
            case 6:
            case 11:
              XV[fV] = SV.id
          }
        }
        return XV
      }
      static ParseProperties(VV, XV, PV, tV) {
        tV || (tV = "");
        const pV = (0, SV.i)(XV);
        for (const SV in pV) {
          const gV = pV[SV],
            ZV = VV[gV.sourceName || SV],
            cV = gV.type;
          if (void 0 !== ZV && null !== ZV && ("uniqueId" !== SV || jV.AllowLoadingUniqueId)) {
            const VV = XV;
            switch (cV) {
              case 0:
                VV[SV] = ZV;
                break;
              case 1:
                PV && (VV[SV] = jV._TextureParser(ZV, PV, tV));
                break;
              case 2:
                VV[SV] = fV.d.FromArray(ZV);
                break;
              case 3:
                VV[SV] = jV._FresnelParametersParser(ZV);
                break;
              case 4:
                VV[SV] = IV.n.FromArray(ZV);
                break;
              case 5:
                VV[SV] = IV.o.FromArray(ZV);
                break;
              case 6:
                PV && (VV[SV] = PV.getLastMeshById(ZV));
                break;
              case 7:
                VV[SV] = jV._ColorCurvesParser(ZV);
                break;
              case 8:
                VV[SV] = fV.e.FromArray(ZV);
                break;
              case 9:
                VV[SV] = jV._ImageProcessingConfigurationParser(ZV);
                break;
              case 10:
                VV[SV] = IV.f.FromArray(ZV);
                break;
              case 11:
                PV && (VV[SV] = PV.getCameraById(ZV));
                break;
              case 12:
                VV[SV] = IV.b.FromArray(ZV);
                break;
              case 13:
                VV[SV] = IV.r.FromArray(ZV)
            }
          }
        }
      }
      static Parse(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const fV = VV();
        return pV.b && pV.b.AddTagsTo(fV, XV.tags), jV.ParseProperties(XV, fV, PV, tV), fV
      }
      static Clone(VV, XV) {
        return gV(VV, XV, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(VV, XV) {
        return gV(VV, XV, !0)
      }
    }
    jV.AllowLoadingUniqueId = !1, jV._ImageProcessingConfigurationParser = VV => {
      throw (0, tV.l)("ImageProcessingConfiguration")
    }, jV._FresnelParametersParser = VV => {
      throw (0, tV.l)("FresnelParameters")
    }, jV._ColorCurvesParser = VV => {
      throw (0, tV.l)("ColorCurves")
    }, jV._TextureParser = (VV, XV, PV) => {
      throw (0, tV.l)("Texture")
    }
  },
  43289: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(43247);
    class pV {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = pV.Enabled, this._lastSecValueCount++
      }
      addCount(VV, XV) {
        pV.Enabled && (this._current += VV, this._hasCurrentValue = !0, XV && this._fetchResult())
      }
      beginMonitoring() {
        pV.Enabled && (this._startMonitoringTime = tV.d.Now)
      }
      endMonitoring() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!pV.Enabled) return;
        VV && this.fetchNewFrame();
        const XV = tV.d.Now;
        this._current = XV - this._startMonitoringTime, this._hasCurrentValue = !0, VV && this._fetchResult()
      }
      lc() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const VV = tV.d.Now;
        VV - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = VV, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    pV.Enabled = !0
  },
  43448: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      f: () => tV
    });
    class tV {
      constructor(VV) {
        this.length = 0, this.data = new Array(VV), this._id = tV._GlobalId++
      }
      push(VV) {
        this.data[this.length++] = VV, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(VV) {
        for (let XV = 0; XV < this.length; XV++) VV(this.data[XV])
      }
      sort(VV) {
        this.data.sort(VV)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(VV) {
        if (0 !== VV.length) {
          this.length + VV.length > this.data.length && (this.data.length = 2 * (this.length + VV.length));
          for (let XV = 0; XV < VV.length; XV++) this.data[this.length++] = (VV.data || VV)[XV]
        }
      }
      indexOf(VV) {
        const XV = this.data.indexOf(VV);
        return XV >= this.length ? -1 : XV
      }
      contains(VV) {
        return -1 !== this.indexOf(VV)
      }
    }
    tV._GlobalId = 0;
    class pV extends tV {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(VV) {
        super.push(VV), VV.__smartArrayFlags || (VV.__smartArrayFlags = {}), VV.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(VV) {
        return (!VV.__smartArrayFlags || VV.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(VV), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(VV) {
        if (0 !== VV.length) {
          this.length + VV.length > this.data.length && (this.data.length = 2 * (this.length + VV.length));
          for (let XV = 0; XV < VV.length; XV++) {
            const PV = (VV.data || VV)[XV];
            this.pushNoDuplicate(PV)
          }
        }
      }
    }
  },
  43363: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    class tV {
      static Eval(VV, XV) {
        return "true" === (VV = VV.match(/\([^()]*\)/g) ? VV.replace(/\([^()]*\)/g, (VV => (VV = VV.slice(1, VV.length - 1), tV._HandleParenthesisContent(VV, XV)))) : tV._HandleParenthesisContent(VV, XV)) || "false" !== VV && tV.Eval(VV, XV)
      }
      static _HandleParenthesisContent(VV, XV) {
        let PV;
        XV = XV || (VV => "true" === VV);
        const pV = VV.split("||");
        for (const fV in pV)
          if (Object.prototype.hasOwnProperty.call(pV, fV)) {
            let VV = tV._SimplifyNegation(pV[fV].trim());
            const IV = VV.split("&&");
            if (IV.length > 1)
              for (let pV = 0; pV < IV.length; ++pV) {
                const fV = tV._SimplifyNegation(IV[pV].trim());
                if (PV = "true" !== fV && "false" !== fV ? "!" === fV[0] ? !XV(fV.substring(1)) : XV(fV) : "true" === fV, !PV) {
                  VV = "false";
                  break
                }
              }
            if (PV || "true" === VV) {
              PV = !0;
              break
            }
            PV = "true" !== VV && "false" !== VV ? "!" === VV[0] ? !XV(VV.substring(1)) : XV(VV) : "true" === VV
          } return PV ? "true" : "false"
      }
      static _SimplifyNegation(VV) {
        return "!true" === (VV = (VV = VV.replace(/^[\s!]+/, (VV => (VV = VV.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? VV = "false" : "!false" === VV && (VV = "true"), VV
      }
    }
    class pV {
      static EnableFor(VV) {
        VV._tags = VV._tags || {}, VV.hasTags = () => pV.HasTags(VV), VV.addTags = XV => pV.AddTagsTo(VV, XV), VV.removeTags = XV => pV.RemoveTagsFrom(VV, XV), VV.matchesTagsQuery = XV => pV.MatchesQuery(VV, XV)
      }
      static DisableFor(VV) {
        delete VV._tags, delete VV.hasTags, delete VV.addTags, delete VV.removeTags, delete VV.matchesTagsQuery
      }
      static HasTags(VV) {
        if (!VV._tags) return !1;
        const XV = VV._tags;
        for (const PV in XV)
          if (Object.prototype.hasOwnProperty.call(XV, PV)) return !0;
        return !1
      }
      static GetTags(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!VV._tags) return null;
        if (XV) {
          const XV = [];
          for (const PV in VV._tags) Object.prototype.hasOwnProperty.call(VV._tags, PV) && !0 === VV._tags[PV] && XV.push(PV);
          return XV.join(" ")
        }
        return VV._tags
      }
      static AddTagsTo(VV, XV) {
        if (!XV) return;
        if ("string" !== typeof XV) return;
        const PV = XV.split(" ");
        for (const tV of PV) pV._AddTagTo(VV, tV)
      }
      static _AddTagTo(VV, XV) {
        "" !== (XV = XV.trim()) && "true" !== XV && "false" !== XV && (XV.match(/[\s]/) || XV.match(/^([!]|([|]|[&]){2})/) || (pV.EnableFor(VV), VV._tags[XV] = !0))
      }
      static RemoveTagsFrom(VV, XV) {
        if (!pV.HasTags(VV)) return;
        const PV = XV.split(" ");
        for (const tV in PV) pV._RemoveTagFrom(VV, PV[tV])
      }
      static _RemoveTagFrom(VV, XV) {
        delete VV._tags[XV]
      }
      static MatchesQuery(VV, XV) {
        return void 0 === XV || ("" === XV ? pV.HasTags(VV) : tV.Eval(XV, (XV => pV.HasTags(VV) && VV._tags[XV])))
      }
    }
  },
  43486: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(43483),
      pV = PV(39997);
    class fV {
      constructor(VV) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new pV.b, this._scene = VV
      }
      _prepareBuffers() {
        if (this._vertexBuffers[tV.k.PositionKind]) return;
        const VV = [];
        VV.push(1, 1), VV.push(-1, 1), VV.push(-1, -1), VV.push(1, -1), this._vertexBuffers[tV.k.PositionKind] = new tV.k(this._scene.QL(), VV, tV.k.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const VV = [];
        VV.push(0), VV.push(1), VV.push(2), VV.push(0), VV.push(2), VV.push(3), this._indexBuffer = this._scene.QL().createIndexBuffer(VV)
      }
      _getActivePostProcesses(VV) {
        const XV = this._activePostProcesses;
        XV.length = 0;
        for (let PV = 0; PV < VV.length; PV++) {
          const tV = VV[PV];
          tV && XV.push(tV)
        }
        return XV
      }
      _rebuild() {
        const VV = this._vertexBuffers[tV.k.PositionKind];
        VV && (VV._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const PV = this._scene.activeCamera;
        return !!PV && (XV = XV || this._getActivePostProcesses(PV._postProcesses), !(!XV || 0 === XV.length || !this._scene.postProcessesEnabled) && (XV[0].activate(PV, VV, null !== XV && void 0 !== XV), !0))
      }
      directRender(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : VV.length;
        const SV = this._scene.QL();
        for (let gV = 0; gV < IV; gV++) {
          gV < VV.length - 1 ? VV[gV + 1].activate(this._scene.activeCamera || this._scene, XV?.texture) : (XV ? SV.bindFramebuffer(XV, tV, void 0, void 0, PV, pV) : fV || SV.restoreDefaultFramebuffer(), SV._debugInsertMarker?.(`post process ${VV[gV].name} output`));
          const IV = VV[gV],
            jV = IV.apply();
          jV && (IV.onBeforeRenderObservable.notifyObservers(jV), this._prepareBuffers(), SV.bindBuffers(this._vertexBuffers, this._indexBuffer, jV), SV.drawElementsType(0, 0, 6), IV.onAfterRenderObservable.notifyObservers(jV))
        }
        SV.setDepthBuffer(!0), SV.setDepthWrite(!0)
      }
      _finalizeFrame(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const fV = this._scene.activeCamera;
        if (!fV) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (tV = tV || this._getActivePostProcesses(fV._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const IV = this._scene.QL();
        for (let SV = 0, gV = tV.length; SV < gV; SV++) {
          const jV = tV[SV];
          if (SV < gV - 1 ? jV._outputTexture = tV[SV + 1].activate(fV, XV?.texture) : (XV ? (IV.bindFramebuffer(XV, PV, void 0, void 0, pV), jV._outputTexture = XV) : (IV.restoreDefaultFramebuffer(), jV._outputTexture = null), IV._debugInsertMarker?.(`post process ${tV[SV].name} output`)), VV) break;
          const ZV = jV.apply();
          ZV && (jV.onBeforeRenderObservable.notifyObservers(ZV), this._prepareBuffers(), IV.bindBuffers(this._vertexBuffers, this._indexBuffer, ZV), IV.drawElementsType(0, 0, 6), jV.onAfterRenderObservable.notifyObservers(ZV))
        }
        IV.setDepthBuffer(!0), IV.setDepthWrite(!0), IV.setAlphaMode(0)
      }
      dispose() {
        const VV = this._vertexBuffers[tV.k.PositionKind];
        VV && (VV.dispose(), this._vertexBuffers[tV.k.PositionKind] = null), this._indexBuffer && (this._scene.QL()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  43499: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV
    });
    var tV = PV(43448),
      pV = PV(39969);
    const fV = [],
      IV = [];
    let SV = !1;

    function gV(VV, XV) {
      for (; VV.length < XV;) VV.push(void 0)
    }
    class jV {
      set opaqueSortCompareFn(VV) {
        this._opaqueSortCompareFn = VV || jV.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(VV) {
        this._alphaTestSortCompareFn = VV || jV.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(VV) {
        this._transparentSortCompareFn = VV || jV.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = VV, this._opaqueSubMeshes = new tV.f(256), this._transparentSubMeshes = new tV.f(256), this._alphaTestSubMeshes = new tV.f(256), this._depthOnlySubMeshes = new tV.f(256), this._particleSystems = new tV.f(256), this._spriteManagers = new tV.f(256), this._empty = !0, this._edgesRenderers = new tV.c(16), this.disableDepthPrePass = !1, this._scene = XV, this.opaqueSortCompareFn = PV, this.alphaTestSortCompareFn = pV, this.transparentSortCompareFn = fV
      }
      render(VV, XV, PV, tV) {
        let pV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          IV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          SV = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          gV = arguments.length > 8 ? arguments[8] : void 0;
        if (VV) return void VV(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const jV = this._scene.QL();
        pV && 0 !== this._depthOnlySubMeshes.length && (jV.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), jV.setColorWrite(!0)), fV && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), IV && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const ZV = jV.getStencilBuffer();
        if (jV.setStencilBuffer(!1), XV && this._renderSprites(), PV && this._renderParticles(tV), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), SV && (gV || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (jV.setStencilBuffer(ZV), gV) gV(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const VV = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            VV.length && this._renderTransparent(VV)
          } else this._renderTransparent(this._transparentSubMeshes);
          jV.setAlphaMode(0)
        }
        if (jV.setStencilBuffer(!1), fV && this._edgesRenderers.length) {
          for (let VV = 0; VV < this._edgesRenderers.length; VV++) this._edgesRenderers.data[VV].render();
          jV.setAlphaMode(0)
        }
        jV.setStencilBuffer(ZV)
      }
      _renderOpaqueSorted(VV) {
        jV._RenderSorted(VV, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(VV) {
        jV._RenderSorted(VV, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(VV) {
        jV._RenderSorted(VV, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(VV, XV, PV, tV, fV) {
        let ZV, cV = 0;
        const bV = PV ? PV.globalPosition : jV._ZeroVector;
        if (tV && XV !== jV.PainterSortCompare)
          for (; cV < VV.length; cV++) ZV = VV.data[cV], ZV._alphaIndex = ZV.getMesh().alphaIndex, ZV._distanceToCamera = pV.o.Distance(ZV.oR().OgV.centerWorld, bV);
        const kV = VV.length;
        let LV = VV.data;
        const TV = kV !== LV.length && !SV;
        if (TV) {
          for (SV = !0, gV(IV, kV), cV = 0; cV < kV; cV++) IV[cV] = LV[cV];
          LV = IV
        } else kV !== LV.length && (LV = LV.slice(0, kV));
        try {
          XV && jV._StableSort(LV, kV, XV), jV._DrawSorted(LV, kV, tV, fV)
        } finally {
          TV && (IV.fill(void 0, 0, kV), SV = !1)
        }
      }
      static _DrawSorted(VV, XV, PV, tV) {
        let pV;
        const fV = VV[0].getMesh().xJ();
        for (let IV = 0; IV < XV; IV++) {
          if (pV = VV[IV], fV._activeMeshesFrozenButKeepClipping && !pV.isInFrustum(fV._frustumPlanes)) continue;
          let XV = !1;
          if (PV) {
            const VV = pV.NL();
            if (VV && VV.needDepthPrePass && !tV) {
              XV = !0;
              const PV = VV.xJ().QL();
              PV.setColorWrite(!1), PV.setAlphaMode(0), pV.render(!1), PV.setColorWrite(!0)
            }
          }
          const SV = pV._renderingMesh;
          !XV && SV._renderRunFollower(pV, PV) || pV.render(PV)
        }
      }
      static _StableSort(VV, XV, PV) {
        for (let tV = 0; tV < XV; tV += 16) {
          const pV = Math.min(tV + 16, XV);
          for (let XV = tV + 1; XV < pV; XV++) {
            const pV = VV[XV];
            let fV = tV,
              IV = XV;
            for (; fV < IV;) {
              const XV = fV + IV >>> 1;
              PV(pV, VV[XV]) < 0 ? IV = XV : fV = XV + 1
            }
            for (let PV = XV; PV > fV; PV--) VV[PV] = VV[PV - 1];
            VV[fV] = pV
          }
        }
        if (!(XV <= 16)) {
          gV(fV, XV);
          try {
            let tV = VV,
              pV = fV;
            for (let VV = 16; VV < XV; VV *= 2) {
              for (let IV = 0; IV < XV; IV += 2 * VV) {
                const fV = Math.min(IV + VV, XV),
                  SV = Math.min(IV + 2 * VV, XV);
                let gV = IV,
                  jV = fV,
                  ZV = IV;
                if (fV < SV && PV(tV[fV], tV[fV - 1]) < 0)
                  for (; gV < fV && jV < SV;) pV[ZV++] = PV(tV[jV], tV[gV]) < 0 ? tV[jV++] : tV[gV++];
                for (; gV < fV;) pV[ZV++] = tV[gV++];
                for (; jV < SV;) pV[ZV++] = tV[jV++]
              }
              const fV = pV;
              pV = tV, tV = fV
            }
            if (tV !== VV)
              for (let PV = 0; PV < XV; PV++) VV[PV] = tV[PV]
          } finally {
            fV.fill(void 0, 0, XV)
          }
        }
      }
      static defaultTransparentSortCompare(VV, XV) {
        return VV._alphaIndex > XV._alphaIndex ? 1 : VV._alphaIndex < XV._alphaIndex ? -1 : jV.backToFrontSortCompare(VV, XV)
      }
      static backToFrontSortCompare(VV, XV) {
        return VV._distanceToCamera < XV._distanceToCamera ? 1 : VV._distanceToCamera > XV._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(VV, XV) {
        return VV._distanceToCamera < XV._distanceToCamera ? -1 : VV._distanceToCamera > XV._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(VV, XV) {
        const PV = VV.getMesh(),
          tV = XV.getMesh();
        return PV.material && tV.material ? PV.material.uniqueId - tV.material.uniqueId : PV.uniqueId - tV.uniqueId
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
      dispatch(VV, XV, PV) {
        void 0 === XV && (XV = VV.getMesh()), void 0 === PV && (PV = VV.NL()), null !== PV && void 0 !== PV && (PV.needAlphaBlendingForMesh(XV) ? this._transparentSubMeshes.push(VV) : PV.needAlphaTestingForMesh(XV) ? (PV.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(VV), this._alphaTestSubMeshes.push(VV)) : (PV.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(VV), this._opaqueSubMeshes.push(VV)), XV._renderingGroup = this, XV._edgesRenderer && XV.isEnabled() && XV.isVisible && XV._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(XV._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(VV) {
        this._spriteManagers.push(VV), this._empty = !1
      }
      dispatchParticles(VV) {
        this._particleSystems.push(VV), this._empty = !1
      }
      _renderParticles(VV) {
        if (0 === this._particleSystems.length) return;
        const XV = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let PV = 0; PV < this._particleSystems.length; PV++) {
          const tV = this._particleSystems.data[PV];
          if (0 === (XV && XV.layerMask & tV.layerMask)) continue;
          const pV = tV.emitter;
          pV.position && VV && -1 === VV.indexOf(pV) || this._scene._activeParticles.addCount(tV.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const VV = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let XV = 0; XV < this._spriteManagers.length; XV++) {
          const PV = this._spriteManagers.data[XV];
          0 !== (VV && VV.layerMask & PV.layerMask) && PV.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    jV._ZeroVector = pV.o.Zero()
  },
  43496: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    var tV = PV(43499);
    class pV {}
    class fV {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(VV) {
        this._disableDepthPrePass = VV;
        for (const XV of this._renderingGroups) XV.disableDepthPrePass = VV
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(VV) {
        VV !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = VV, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const VV of this._scene.meshes)
          if (VV.YF)
            for (const XV of VV.YF) XV._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const VV of this._scene.spriteManagers) VV._wasDispatched = !1;
        for (const VV of this._scene.uF) VV._wasDispatched = !1
      }
      constructor(VV) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new pV, this._maintainStateBetweenFrames = !1, this._scene = VV;
        for (let XV = fV.MIN_RENDERINGGROUPS; XV < fV.MAX_RENDERINGGROUPS; XV++) this._autoClearDepthStencil[XV] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(VV) {
        const XV = VV || 0;
        return this._prepareRenderingGroup(XV), this._renderingGroups[XV]
      }
      _clearDepthStencilBuffer() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.QL().clear(null, !1, VV, XV), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(VV, XV, PV, tV) {
        let pV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          IV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          SV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          gV = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          jV = arguments.length > 8 ? arguments[8] : void 0,
          ZV = arguments.length > 9 ? arguments[9] : void 0;
        const cV = this._renderingGroupInfo;
        cV.RT = this._scene, cV.camera = this._scene.activeCamera, cV.renderingManager = this;
        const bV = ZV ?? this._scene.spriteManagers;
        if (bV && tV)
          for (let fV = 0; fV < bV.length; fV++) {
            const VV = bV[fV];
            this.dispatchSprites(VV)
          }
        for (let kV = fV.MIN_RENDERINGGROUPS; kV < fV.MAX_RENDERINGGROUPS; kV++) {
          this._depthStencilBufferAlreadyCleaned = kV === fV.MIN_RENDERINGGROUPS;
          const ZV = this._renderingGroups[kV];
          if (!ZV || ZV._empty) continue;
          const bV = 1 << kV;
          if (cV.renderingGroupId = kV, this._scene.onBeforeRenderingGroupObservable.notifyObservers(cV, bV), fV.AUTOCLEAR) {
            const VV = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(kV) : this._autoClearDepthStencil[kV];
            VV && VV.autoClear && this._clearDepthStencilBuffer(VV.depth, VV.stencil)
          }
          for (let VV = 0, XV = this._scene._beforeRenderingGroupDrawStage; VV < XV.length; VV++) {
            XV[VV].action(kV)
          }
          ZV.render(VV, tV, PV, XV, pV, IV, SV, gV, jV);
          for (let VV = 0, XV = this._scene._afterRenderingGroupDrawStage; VV < XV.length; VV++) {
            XV[VV].action(kV)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(cV, bV)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let VV = fV.MIN_RENDERINGGROUPS; VV < fV.MAX_RENDERINGGROUPS; VV++) {
            const XV = this._renderingGroups[VV];
            XV && XV.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let VV = fV.MIN_RENDERINGGROUPS; VV < fV.MAX_RENDERINGGROUPS; VV++) {
            const XV = this._renderingGroups[VV];
            XV && XV.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let VV = fV.MIN_RENDERINGGROUPS; VV < fV.MAX_RENDERINGGROUPS; VV++) {
          const XV = this._renderingGroups[VV];
          XV && XV.dispose()
        }
      }
      _prepareRenderingGroup(VV) {
        void 0 === this._renderingGroups[VV] && (this._renderingGroups[VV] = new tV.c(VV, this._scene, this._customOpaqueSortCompareFn[VV], this._customAlphaTestSortCompareFn[VV], this._customTransparentSortCompareFn[VV]), this._renderingGroups[VV].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(VV) {
        this.maintainStateBetweenFrames && VV._wasDispatched || (VV._wasDispatched = !0, this.getRenderingGroup(VV.renderingGroupId).dispatchSprites(VV))
      }
      dispatchParticles(VV) {
        this.maintainStateBetweenFrames && VV._wasDispatched || (VV._wasDispatched = !0, this.getRenderingGroup(VV.renderingGroupId).dispatchParticles(VV))
      }
      dispatch(VV, XV, PV) {
        void 0 === XV && (XV = VV.getMesh()), this.maintainStateBetweenFrames && VV._wasDispatched || (VV._wasDispatched = !0, this.getRenderingGroup(XV.renderingGroupId).dispatch(VV, XV, PV))
      }
      setRenderingOrder(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[VV] = XV, this._customAlphaTestSortCompareFn[VV] = PV, this._customTransparentSortCompareFn[VV] = tV, this._renderingGroups[VV]) {
          const XV = this._renderingGroups[VV];
          XV.opaqueSortCompareFn = this._customOpaqueSortCompareFn[VV], XV.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[VV], XV.transparentSortCompareFn = this._customTransparentSortCompareFn[VV]
        }
      }
      setRenderingAutoClearDepthStencil(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[VV] = {
          autoClear: XV,
          depth: PV,
          stencil: tV
        }
      }
      getAutoClearDepthStencilSetup(VV) {
        return this._autoClearDepthStencil[VV]
      }
    }
    fV.MAX_RENDERINGGROUPS = 4, fV.MIN_RENDERINGGROUPS = 0, fV.AUTOCLEAR = !0
  },
  43249: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      constructor(VV) {
        this._supportBlendParametersPerTarget = VV, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(VV) {
        this.setAlphaBlend(VV)
      }
      setAlphaBlend(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[XV] !== VV && (VV ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[XV] = VV, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(VV, XV, PV, tV) {
        this._blendConstants[0] === VV && this._blendConstants[1] === XV && this._blendConstants[2] === PV && this._blendConstants[3] === tV || (this._blendConstants[0] = VV, this._blendConstants[1] = XV, this._blendConstants[2] = PV, this._blendConstants[3] = tV, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(VV, XV, PV, tV) {
        const pV = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[pV + 0] === VV && this._blendFunctionParameters[pV + 1] === XV && this._blendFunctionParameters[pV + 2] === PV && this._blendFunctionParameters[pV + 3] === tV || (this._blendFunctionParameters[pV + 0] = VV, this._blendFunctionParameters[pV + 1] = XV, this._blendFunctionParameters[pV + 2] = PV, this._blendFunctionParameters[pV + 3] = tV, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(VV, XV) {
        const PV = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[PV + 0] === VV && this._blendEquationParameters[PV + 1] === XV || (this._blendEquationParameters[PV + 0] = VV, this._blendEquationParameters[PV + 1] = XV, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== XV && (this._numTargets = XV, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== PV && (this._blendDisabledTargetsMask = PV, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (VV.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === XV || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (XV > 1 && 0 !== PV && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & PV) ? VV.enable(VV.BLEND) : VV.disable(VV.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (VV.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (VV.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const tV = VV;
        if (this._isAlphaBlendDirty) {
          for (let pV = 0; pV < XV; pV++) {
            const XV = pV < this._numTargetEnabled ? pV : 0;
            this._alphaBlend[XV] && 0 === (PV & 1 << pV) ? tV.enableIndexed(VV.BLEND, pV) : tV.disableIndexed(VV.BLEND, pV)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let VV = 0; VV < XV; VV++) {
            const XV = VV < this._numTargetEnabled ? 4 * VV : 0;
            tV.blendFuncSeparateIndexed(VV, this._blendFunctionParameters[XV + 0], this._blendFunctionParameters[XV + 1], this._blendFunctionParameters[XV + 2], this._blendFunctionParameters[XV + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let VV = 0; VV < XV; VV++) {
            const XV = VV < this._numTargetEnabled ? 2 * VV : 0;
            tV.blendEquationSeparateIndexed(VV, this._blendEquationParameters[XV + 0], this._blendEquationParameters[XV + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(VV, XV) {
        let PV = 32774;
        switch (VV) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, XV);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, XV);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, XV);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, XV);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, XV);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, XV);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, XV);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, XV);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, XV);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, XV);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, XV);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, XV);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, XV);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, XV);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, XV);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, XV);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, XV), PV = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, XV), PV = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, XV);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, XV)
        }
        this.setAlphaEquationParameters(PV, PV, XV)
      }
    }
  },
  43522: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    class tV {}
    tV._IsPickingAvailable = !1
  },
  43431: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SP,
      f: () => fP
    });
    var tV = PV(43439),
      pV = PV(43232),
      fV = PV(43247),
      IV = PV(39997),
      SV = PV(43448);
    class gV {
      constructor() {
        this._count = 0, this._data = {}
      }
      oB(VV) {
        this.clear(), VV.forEach(((VV, XV) => this.add(VV, XV)))
      }
      get(VV) {
        const XV = this._data[VV];
        if (void 0 !== XV) return XV
      }
      getOrAddWithFactory(VV, XV) {
        let PV = this.get(VV);
        return void 0 !== PV || (PV = XV(VV), PV && this.add(VV, PV)), PV
      }
      getOrAdd(VV, XV) {
        const PV = this.get(VV);
        return void 0 !== PV ? PV : (this.add(VV, XV), XV)
      }
      contains(VV) {
        return void 0 !== this._data[VV]
      }
      add(VV, XV) {
        return void 0 === this._data[VV] && (this._data[VV] = XV, ++this._count, !0)
      }
      set(VV, XV) {
        return void 0 !== this._data[VV] && (this._data[VV] = XV, !0)
      }
      getAndRemove(VV) {
        const XV = this.get(VV);
        return void 0 !== XV ? (delete this._data[VV], --this._count, XV) : null
      }
      remove(VV) {
        return !!this.contains(VV) && (delete this._data[VV], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(VV) {
        for (const XV in this._data) {
          VV(XV, this._data[XV])
        }
      }
      first(VV) {
        for (const XV in this._data) {
          const PV = VV(XV, this._data[XV]);
          if (PV) return PV
        }
        return null
      }
    }
    var jV = PV(43363),
      ZV = PV(39969),
      cV = PV(43455),
      bV = PV(43472),
      kV = PV(43476);
    class LV {
      constructor(VV, XV, PV, tV, pV, fV) {
        this.source = VV, this.pointerX = XV, this.pointerY = PV, this.meshUnderPointer = tV, this.sourceEvent = pV, this.additionalData = fV
      }
      static CreateNew(VV, XV, PV) {
        const tV = VV.xJ();
        return new LV(VV, tV.pointerX, tV.pointerY, tV.meshUnderPointer || VV, XV, PV)
      }
      static CreateNewFromSprite(VV, XV, PV, tV) {
        return new LV(VV, XV.pointerX, XV.pointerY, XV.meshUnderPointer, PV, tV)
      }
      static CreateNewFromScene(VV, XV) {
        return new LV(null, VV.pointerX, VV.pointerY, VV.meshUnderPointer, XV)
      }
      static CreateNewFromPrimitive(VV, XV, PV, tV) {
        return new LV(VV, XV.x, XV.y, null, PV, tV)
      }
    }
    var TV = PV(43486),
      wV = PV(43492),
      nV = PV(43496),
      eV = PV(43501),
      sV = PV(43203),
      YV = PV(39991),
      UV = PV(43221),
      CV = PV(43506);
    class lV {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const VV in lV.Triggers)
          if (Object.prototype.hasOwnProperty.call(lV.Triggers, VV)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const VV in lV.Triggers)
          if (Object.prototype.hasOwnProperty.call(lV.Triggers, VV)) {
            const XV = parseInt(VV);
            if (XV >= 1 && XV <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(VV) {
        for (const XV in lV.Triggers)
          if (Object.prototype.hasOwnProperty.call(lV.Triggers, XV)) {
            if (parseInt(XV) === VV) return !0
          } return !1
      }
    }
    lV.Triggers = {};
    var EV, OV, FV, KV, rV, WV, dV, aV = PV(43512);
    ! function(VV) {
      VV[VV.Generic = 0] = "Generic", VV[VV.Keyboard = 1] = "Keyboard", VV[VV.Mouse = 2] = "Mouse", VV[VV.Touch = 3] = "Touch", VV[VV.DualShock = 4] = "DualShock", VV[VV.Xbox = 5] = "Xbox", VV[VV.Switch = 6] = "Switch", VV[VV.DualSense = 7] = "DualSense"
    }(EV || (EV = {})),
    function(VV) {
      VV[VV.Horizontal = 0] = "Horizontal", VV[VV.Vertical = 1] = "Vertical", VV[VV.LeftClick = 2] = "LeftClick", VV[VV.MiddleClick = 3] = "MiddleClick", VV[VV.RightClick = 4] = "RightClick", VV[VV.BrowserBack = 5] = "BrowserBack", VV[VV.BrowserForward = 6] = "BrowserForward", VV[VV.MouseWheelX = 7] = "MouseWheelX", VV[VV.MouseWheelY = 8] = "MouseWheelY", VV[VV.MouseWheelZ = 9] = "MouseWheelZ", VV[VV.Move = 12] = "Move"
    }(OV || (OV = {})),
    function(VV) {
      VV[VV.Horizontal = 0] = "Horizontal", VV[VV.Vertical = 1] = "Vertical", VV[VV.LeftClick = 2] = "LeftClick", VV[VV.MiddleClick = 3] = "MiddleClick", VV[VV.RightClick = 4] = "RightClick", VV[VV.BrowserBack = 5] = "BrowserBack", VV[VV.BrowserForward = 6] = "BrowserForward", VV[VV.MouseWheelX = 7] = "MouseWheelX", VV[VV.MouseWheelY = 8] = "MouseWheelY", VV[VV.MouseWheelZ = 9] = "MouseWheelZ", VV[VV.DeltaHorizontal = 10] = "DeltaHorizontal", VV[VV.DeltaVertical = 11] = "DeltaVertical"
    }(FV || (FV = {})),
    function(VV) {
      VV[VV.Cross = 0] = "Cross", VV[VV.Circle = 1] = "Circle", VV[VV.Square = 2] = "Square", VV[VV.Triangle = 3] = "Triangle", VV[VV.L1 = 4] = "L1", VV[VV.R1 = 5] = "R1", VV[VV.L2 = 6] = "L2", VV[VV.R2 = 7] = "R2", VV[VV.Share = 8] = "Share", VV[VV.Options = 9] = "Options", VV[VV.L3 = 10] = "L3", VV[VV.R3 = 11] = "R3", VV[VV.DPadUp = 12] = "DPadUp", VV[VV.DPadDown = 13] = "DPadDown", VV[VV.DPadLeft = 14] = "DPadLeft", VV[VV.DPadRight = 15] = "DPadRight", VV[VV.Home = 16] = "Home", VV[VV.TouchPad = 17] = "TouchPad", VV[VV.LStickXAxis = 18] = "LStickXAxis", VV[VV.LStickYAxis = 19] = "LStickYAxis", VV[VV.RStickXAxis = 20] = "RStickXAxis", VV[VV.RStickYAxis = 21] = "RStickYAxis"
    }(KV || (KV = {})),
    function(VV) {
      VV[VV.Cross = 0] = "Cross", VV[VV.Circle = 1] = "Circle", VV[VV.Square = 2] = "Square", VV[VV.Triangle = 3] = "Triangle", VV[VV.L1 = 4] = "L1", VV[VV.R1 = 5] = "R1", VV[VV.L2 = 6] = "L2", VV[VV.R2 = 7] = "R2", VV[VV.Create = 8] = "Create", VV[VV.Options = 9] = "Options", VV[VV.L3 = 10] = "L3", VV[VV.R3 = 11] = "R3", VV[VV.DPadUp = 12] = "DPadUp", VV[VV.DPadDown = 13] = "DPadDown", VV[VV.DPadLeft = 14] = "DPadLeft", VV[VV.DPadRight = 15] = "DPadRight", VV[VV.Home = 16] = "Home", VV[VV.TouchPad = 17] = "TouchPad", VV[VV.LStickXAxis = 18] = "LStickXAxis", VV[VV.LStickYAxis = 19] = "LStickYAxis", VV[VV.RStickXAxis = 20] = "RStickXAxis", VV[VV.RStickYAxis = 21] = "RStickYAxis"
    }(rV || (rV = {})),
    function(VV) {
      VV[VV.A = 0] = "A", VV[VV.B = 1] = "B", VV[VV.X = 2] = "X", VV[VV.Y = 3] = "Y", VV[VV.LB = 4] = "LB", VV[VV.RB = 5] = "RB", VV[VV.LT = 6] = "LT", VV[VV.RT = 7] = "RT", VV[VV.Back = 8] = "Back", VV[VV.Start = 9] = "Start", VV[VV.LS = 10] = "LS", VV[VV.RS = 11] = "RS", VV[VV.DPadUp = 12] = "DPadUp", VV[VV.DPadDown = 13] = "DPadDown", VV[VV.DPadLeft = 14] = "DPadLeft", VV[VV.DPadRight = 15] = "DPadRight", VV[VV.Home = 16] = "Home", VV[VV.LStickXAxis = 17] = "LStickXAxis", VV[VV.LStickYAxis = 18] = "LStickYAxis", VV[VV.RStickXAxis = 19] = "RStickXAxis", VV[VV.RStickYAxis = 20] = "RStickYAxis"
    }(WV || (WV = {})),
    function(VV) {
      VV[VV.B = 0] = "B", VV[VV.A = 1] = "A", VV[VV.Y = 2] = "Y", VV[VV.X = 3] = "X", VV[VV.L = 4] = "L", VV[VV.R = 5] = "R", VV[VV.ZL = 6] = "ZL", VV[VV.ZR = 7] = "ZR", VV[VV.Minus = 8] = "Minus", VV[VV.Plus = 9] = "Plus", VV[VV.LS = 10] = "LS", VV[VV.RS = 11] = "RS", VV[VV.DPadUp = 12] = "DPadUp", VV[VV.DPadDown = 13] = "DPadDown", VV[VV.DPadLeft = 14] = "DPadLeft", VV[VV.DPadRight = 15] = "DPadRight", VV[VV.Home = 16] = "Home", VV[VV.Capture = 17] = "Capture", VV[VV.LStickXAxis = 18] = "LStickXAxis", VV[VV.LStickYAxis = 19] = "LStickYAxis", VV[VV.RStickXAxis = 20] = "RStickXAxis", VV[VV.RStickYAxis = 21] = "RStickYAxis"
    }(dV || (dV = {}));
    var iV = PV(43520);
    class zV {
      static CreateDeviceEvent(VV, XV, PV, tV, pV, fV, IV) {
        switch (VV) {
          case EV.Keyboard:
            return this._CreateKeyboardEvent(PV, tV, pV, fV);
          case EV.Mouse:
            if (PV === OV.MouseWheelX || PV === OV.MouseWheelY || PV === OV.MouseWheelZ) return this._CreateWheelEvent(VV, XV, PV, tV, pV, fV);
          case EV.Touch:
            return this._CreatePointerEvent(VV, XV, PV, tV, pV, fV, IV);
          default:
            throw `Unable to generate event for device ${EV[VV]}`
        }
      }
      static _CreatePointerEvent(VV, XV, PV, tV, pV, fV, IV) {
        const SV = this._CreateMouseEvent(VV, XV, PV, tV, pV, fV);
        VV === EV.Mouse ? (SV.deviceType = EV.Mouse, SV.pointerId = 1, SV.pointerType = "mouse") : (SV.deviceType = EV.Touch, SV.pointerId = IV ?? XV, SV.pointerType = "touch");
        let gV = 0;
        return gV += pV.pollInput(VV, XV, OV.LeftClick), gV += 2 * pV.pollInput(VV, XV, OV.RightClick), gV += 4 * pV.pollInput(VV, XV, OV.MiddleClick), SV.buttons = gV, PV === OV.Move ? SV.type = "pointermove" : PV >= OV.LeftClick && PV <= OV.RightClick && (SV.type = 1 === tV ? "pointerdown" : "pointerup", SV.button = PV - 2), SV
      }
      static _CreateWheelEvent(VV, XV, PV, tV, pV, fV) {
        const IV = this._CreateMouseEvent(VV, XV, PV, tV, pV, fV);
        switch (IV.pointerId = 1, IV.type = "wheel", IV.deltaMode = iV.b.DOM_DELTA_PIXEL, IV.deltaX = 0, IV.deltaY = 0, IV.deltaZ = 0, PV) {
          case OV.MouseWheelX:
            IV.deltaX = tV;
            break;
          case OV.MouseWheelY:
            IV.deltaY = tV;
            break;
          case OV.MouseWheelZ:
            IV.deltaZ = tV
        }
        return IV
      }
      static _CreateMouseEvent(VV, XV, PV, tV, pV, fV) {
        const IV = this._CreateEvent(fV),
          SV = pV.pollInput(VV, XV, OV.Horizontal),
          gV = pV.pollInput(VV, XV, OV.Vertical);
        return fV ? (IV.movementX = 0, IV.movementY = 0, IV.offsetX = IV.movementX - fV.getBoundingClientRect().x, IV.offsetY = IV.movementY - fV.getBoundingClientRect().y) : (IV.movementX = pV.pollInput(VV, XV, 10), IV.movementY = pV.pollInput(VV, XV, 11), IV.offsetX = 0, IV.offsetY = 0), this._CheckNonCharacterKeys(IV, pV), IV.clientX = SV, IV.clientY = gV, IV.x = SV, IV.y = gV, IV.deviceType = VV, IV.deviceSlot = XV, IV.inputIndex = PV, IV
      }
      static _CreateKeyboardEvent(VV, XV, PV, tV) {
        const pV = this._CreateEvent(tV);
        return this._CheckNonCharacterKeys(pV, PV), pV.deviceType = EV.Keyboard, pV.deviceSlot = 0, pV.inputIndex = VV, pV.type = 1 === XV ? "keydown" : "keyup", pV.key = String.fromCharCode(VV), pV.keyCode = VV, pV
      }
      static _CheckNonCharacterKeys(VV, XV) {
        const PV = XV.isDeviceAvailable(EV.Keyboard),
          tV = PV && 1 === XV.pollInput(EV.Keyboard, 0, 18),
          pV = PV && 1 === XV.pollInput(EV.Keyboard, 0, 17),
          fV = PV && (1 === XV.pollInput(EV.Keyboard, 0, 91) || 1 === XV.pollInput(EV.Keyboard, 0, 92) || 1 === XV.pollInput(EV.Keyboard, 0, 93)),
          IV = PV && 1 === XV.pollInput(EV.Keyboard, 0, 16);
        VV.altKey = tV, VV.ctrlKey = pV, VV.metaKey = fV, VV.shiftKey = IV
      }
      static _CreateEvent(VV) {
        const XV = {
          preventDefault: () => {}
        };
        return XV.target = VV, XV
      }
    }
    class uV {
      constructor(VV, XV, PV) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(VV, XV, ((VV, XV, tV, pV) => {
          const fV = zV.CreateDeviceEvent(VV, XV, tV, pV, this);
          PV(VV, XV, fV)
        })) : this._createDummyNativeInput()
      }
      pollInput(VV, XV, PV) {
        return this._nativeInput.pollInput(VV, XV, PV)
      }
      isDeviceAvailable(VV) {
        return VV === EV.Mouse || VV === EV.Touch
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
    const vV = Object.keys(OV).length / 2;
    class DV {
      constructor(VV, XV, PV, pV) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = tV.i.IsSafari(), this._usingMacOs = (0, sV.h)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = VV => {}, this._keyboardUpEvent = VV => {}, this._keyboardBlurEvent = VV => {}, this._pointerMoveEvent = VV => {}, this._pointerDownEvent = VV => {}, this._pointerUpEvent = VV => {}, this._pointerCancelEvent = VV => {}, this._pointerCancelTouch = VV => {}, this._pointerLeaveEvent = VV => {}, this._pointerWheelEvent = VV => {}, this._pointerBlurEvent = VV => {}, this._pointerMacOsChromeOutEvent = VV => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, sV.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, sV.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = VV => {}, this._gamepadDisconnectedEvent = VV => {}, this._eventPrefix = tV.i.GetPointerPrefix(VV), this._engine = VV, this._onDeviceConnected = XV, this._onDeviceDisconnected = PV, this._onInputChanged = pV, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(VV, XV, PV) {
        const pV = this._inputs[VV][XV];
        if (!pV) throw `Unable to find device ${EV[VV]}`;
        VV >= EV.DualShock && VV <= EV.DualSense && this._updateDevice(VV, XV, PV);
        const fV = pV[PV];
        if (void 0 === fV) throw `Unable to find input ${PV} for device ${EV[VV]} in slot ${XV}`;
        return PV === OV.Move && tV.i.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), fV
      }
      isDeviceAvailable(VV) {
        return void 0 !== this._inputs[VV]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const VV = this?._engine.getInputElement();
        if (VV && (!this._eventsAttached || this._elementToAttachTo !== VV)) {
          if (this._disableEvents(), this._inputs)
            for (const VV of this._inputs)
              if (VV)
                for (const XV in VV) {
                  const PV = VV[+XV];
                  if (PV)
                    for (let VV = 0; VV < PV.length; VV++) PV[VV] = 0
                }
          this._elementToAttachTo = VV, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const VV = navigator.getGamepads();
          for (const XV of VV) XV && this._addGamePad(XV)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(EV.Mouse, 0, 0, 0)
      }
      _addGamePad(VV) {
        const XV = this._getGamepadDeviceType(VV.id),
          PV = VV.index;
        this._gamepads = this._gamepads || new Array(VV.index + 1), this._registerDevice(XV, PV, VV.buttons.length + VV.axes.length), this._gamepads[PV] = XV
      }
      _addPointerDevice(VV, XV, PV, tV) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(VV, XV, vV);
        const pV = this._inputs[VV][XV];
        pV[0] = PV, pV[1] = tV
      }
      _registerDevice(VV, XV, PV) {
        if (void 0 === XV) throw `Unable to register device ${EV[VV]} to undefined slot.`;
        if (this._inputs[VV] || (this._inputs[VV] = {}), !this._inputs[VV][XV]) {
          const tV = new Array(PV);
          tV.fill(0), this._inputs[VV][XV] = tV, this._onDeviceConnected(VV, XV)
        }
      }
      _unregisterDevice(VV, XV) {
        this._inputs[VV][XV] && (delete this._inputs[VV][XV], this._onDeviceDisconnected(VV, XV))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = VV => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(EV.Keyboard, 0, 255));
          const XV = this._inputs[EV.Keyboard][0];
          if (XV) {
            XV[VV.keyCode] = 1;
            const PV = VV;
            PV.inputIndex = VV.keyCode, this._usingMacOs && VV.metaKey && "Meta" !== VV.key && (this._metaKeys.includes(VV.keyCode) || this._metaKeys.push(VV.keyCode)), this._onInputChanged(EV.Keyboard, 0, PV)
          }
        }, this._keyboardUpEvent = VV => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(EV.Keyboard, 0, 255));
          const XV = this._inputs[EV.Keyboard][0];
          if (XV) {
            XV[VV.keyCode] = 0;
            const PV = VV;
            if (PV.inputIndex = VV.keyCode, this._usingMacOs && "Meta" === VV.key && this._metaKeys.length > 0) {
              for (const VV of this._metaKeys) {
                const PV = zV.CreateDeviceEvent(EV.Keyboard, 0, VV, 0, this, this._elementToAttachTo);
                XV[VV] = 0, this._onInputChanged(EV.Keyboard, 0, PV)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(EV.Keyboard, 0, PV)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const VV = this._inputs[EV.Keyboard][0];
            for (let XV = 0; XV < VV.length; XV++)
              if (0 !== VV[XV]) {
                VV[XV] = 0;
                const PV = zV.CreateDeviceEvent(EV.Keyboard, 0, XV, 0, this, this._elementToAttachTo);
                this._onInputChanged(EV.Keyboard, 0, PV)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, sV.h)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let tV = 0; tV < this._maxTouchPoints; tV++) this._activeTouchIds[tV] = -1;
        this._pointerMoveEvent = VV => {
          const XV = this._getPointerType(VV);
          let PV = XV === EV.Mouse ? 0 : this._activeTouchIds.indexOf(VV.pointerId);
          if (XV === EV.Touch && -1 === PV) {
            if (0 === VV.buttons) return;
            const pV = this._activeTouchIds.indexOf(-1);
            if (!(pV >= 0)) return void tV.i.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            PV = pV, this._activeTouchIds[pV] = VV.pointerId, this._onDeviceConnected(XV, PV)
          }
          this._inputs[XV] || (this._inputs[XV] = {}), this._inputs[XV][PV] || this._addPointerDevice(XV, PV, VV.clientX, VV.clientY);
          const pV = this._inputs[XV][PV];
          if (pV) {
            const tV = VV;
            tV.inputIndex = OV.Move, pV[OV.Horizontal] = VV.clientX, pV[OV.Vertical] = VV.clientY, XV === EV.Touch && 0 === pV[OV.LeftClick] && (pV[OV.LeftClick] = 1), void 0 === VV.pointerId && (VV.pointerId = this._mouseId), this._onInputChanged(XV, PV, tV), this._usingSafari || -1 === VV.button || (tV.inputIndex = VV.button + 2, pV[VV.button + 2] = pV[VV.button + 2] ? 0 : 1, this._onInputChanged(XV, PV, tV))
          }
        }, this._pointerDownEvent = VV => {
          const XV = this._getPointerType(VV);
          let PV = XV === EV.Mouse ? 0 : VV.pointerId;
          if (XV === EV.Touch) {
            let XV = this._activeTouchIds.indexOf(VV.pointerId);
            if (-1 === XV && (XV = this._activeTouchIds.indexOf(-1)), !(XV >= 0)) return void tV.i.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            PV = XV, this._activeTouchIds[XV] = VV.pointerId
          }
          this._inputs[XV] || (this._inputs[XV] = {}), this._inputs[XV][PV] ? XV === EV.Touch && this._onDeviceConnected(XV, PV) : this._addPointerDevice(XV, PV, VV.clientX, VV.clientY);
          const pV = this._inputs[XV][PV];
          if (pV) {
            const tV = pV[OV.Horizontal],
              IV = pV[OV.Vertical];
            if (XV === EV.Mouse) {
              if (void 0 === VV.pointerId && (VV.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (fV) {}
            } else if (VV.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(VV.pointerId)
            } catch (fV) {}
            pV[OV.Horizontal] = VV.clientX, pV[OV.Vertical] = VV.clientY, pV[VV.button + 2] = 1;
            const SV = VV;
            SV.inputIndex = VV.button + 2, this._onInputChanged(XV, PV, SV), tV === VV.clientX && IV === VV.clientY || (SV.inputIndex = OV.Move, this._onInputChanged(XV, PV, SV))
          }
        }, this._pointerUpEvent = VV => {
          const XV = this._getPointerType(VV),
            PV = XV === EV.Mouse ? 0 : this._activeTouchIds.indexOf(VV.pointerId);
          if (XV === EV.Touch) {
            if (-1 === PV) return;
            this._activeTouchIds[PV] = -1
          }
          const tV = this._inputs[XV]?.[PV];
          let pV = VV.button,
            fV = tV && 0 !== tV[pV + 2];
          if (!fV && this._isUsingFirefox && this._usingMacOs && tV && (pV = 2 === pV ? 0 : 2, fV = 0 !== tV[pV + 2]), fV) {
            const fV = tV[OV.Horizontal],
              IV = tV[OV.Vertical];
            tV[OV.Horizontal] = VV.clientX, tV[OV.Vertical] = VV.clientY, tV[pV + 2] = 0;
            const SV = VV;
            void 0 === VV.pointerId && (VV.pointerId = this._mouseId), fV === VV.clientX && IV === VV.clientY || (SV.inputIndex = OV.Move, this._onInputChanged(XV, PV, SV)), SV.inputIndex = pV + 2, XV === EV.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : VV.pointerId && this._elementToAttachTo.hasPointerCapture?.(VV.pointerId) && this._elementToAttachTo.releasePointerCapture(VV.pointerId), this._onInputChanged(XV, PV, SV), XV === EV.Touch && this._onDeviceDisconnected(XV, PV)
          }
        }, this._pointerCancelTouch = VV => {
          const XV = this._activeTouchIds.indexOf(VV);
          if (-1 === XV) return;
          this._elementToAttachTo.hasPointerCapture?.(VV) && this._elementToAttachTo.releasePointerCapture(VV), this._inputs[EV.Touch][XV][OV.LeftClick] = 0;
          const PV = zV.CreateDeviceEvent(EV.Touch, XV, OV.LeftClick, 0, this, this._elementToAttachTo, VV);
          this._onInputChanged(EV.Touch, XV, PV), this._activeTouchIds[XV] = -1, this._onDeviceDisconnected(EV.Touch, XV)
        }, this._pointerCancelEvent = VV => {
          if ("mouse" === VV.pointerType) {
            const VV = this._inputs[EV.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let XV = OV.LeftClick; XV <= OV.BrowserForward; XV++)
              if (1 === VV[XV]) {
                VV[XV] = 0;
                const PV = zV.CreateDeviceEvent(EV.Mouse, 0, XV, 0, this, this._elementToAttachTo);
                this._onInputChanged(EV.Mouse, 0, PV)
              }
          } else this._pointerCancelTouch(VV.pointerId)
        }, this._pointerLeaveEvent = VV => {
          "pen" === VV.pointerType && this._pointerCancelTouch(VV.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let VV = !1;
        const XV = function() {};
        try {
          const PV = Object.defineProperty({}, "passive", {
            get: function() {
              VV = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", XV, PV), this._elementToAttachTo.removeEventListener("test", XV, PV)
        } catch (PV) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(EV.Mouse)) {
            const VV = this._inputs[EV.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let XV = OV.LeftClick; XV <= OV.BrowserForward; XV++)
              if (1 === VV[XV]) {
                VV[XV] = 0;
                const PV = zV.CreateDeviceEvent(EV.Mouse, 0, XV, 0, this, this._elementToAttachTo);
                this._onInputChanged(EV.Mouse, 0, PV)
              }
          }
          if (this.isDeviceAvailable(EV.Touch)) {
            const VV = this._inputs[EV.Touch];
            for (let XV = 0; XV < this._activeTouchIds.length; XV++) {
              const PV = this._activeTouchIds[XV];
              if (this._elementToAttachTo.hasPointerCapture?.(PV) && this._elementToAttachTo.releasePointerCapture(PV), -1 !== PV && 1 === VV[XV]?.[OV.LeftClick]) {
                VV[XV][OV.LeftClick] = 0;
                const tV = zV.CreateDeviceEvent(EV.Touch, XV, OV.LeftClick, 0, this, this._elementToAttachTo, PV);
                this._onInputChanged(EV.Touch, XV, tV), this._activeTouchIds[XV] = -1, this._onDeviceDisconnected(EV.Touch, XV)
              }
            }
          }
        }, this._pointerWheelEvent = VV => {
          const XV = EV.Mouse;
          this._inputs[XV] || (this._inputs[XV] = []), this._inputs[XV][0] || (this._pointerActive = !0, this._registerDevice(XV, 0, vV));
          const PV = this._inputs[XV][0];
          if (PV) {
            PV[OV.MouseWheelX] = VV.deltaX || 0, PV[OV.MouseWheelY] = VV.deltaY || VV.wheelDelta || 0, PV[OV.MouseWheelZ] = VV.deltaZ || 0;
            const tV = VV;
            void 0 === VV.pointerId && (VV.pointerId = this._mouseId), 0 !== PV[OV.MouseWheelX] && (tV.inputIndex = OV.MouseWheelX, this._onInputChanged(XV, 0, tV)), 0 !== PV[OV.MouseWheelY] && (tV.inputIndex = OV.MouseWheelY, this._onInputChanged(XV, 0, tV)), 0 !== PV[OV.MouseWheelZ] && (tV.inputIndex = OV.MouseWheelZ, this._onInputChanged(XV, 0, tV))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = VV => {
          VV.buttons > 1 && this._pointerCancelEvent(VV)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!VV && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(EV.Mouse)) {
            const VV = this._inputs[EV.Mouse][0];
            VV[OV.MouseWheelX] = 0, VV[OV.MouseWheelY] = 0, VV[OV.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = VV => {
          this._addGamePad(VV.gamepad)
        }, this._gamepadDisconnectedEvent = VV => {
          if (this._gamepads) {
            const XV = this._getGamepadDeviceType(VV.gamepad.id),
              PV = VV.gamepad.index;
            this._unregisterDevice(XV, PV), delete this._gamepads[PV]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(VV, XV, PV) {
        const tV = navigator.getGamepads()[XV];
        if (tV && VV === this._gamepads[XV]) {
          const pV = this._inputs[VV][XV];
          PV >= tV.buttons.length ? pV[PV] = tV.axes[PV - tV.buttons.length].valueOf() : pV[PV] = tV.buttons[PV].value
        }
      }
      _getGamepadDeviceType(VV) {
        return -1 !== VV.indexOf("054c") ? -1 !== VV.indexOf("0ce6") ? EV.DualSense : EV.DualShock : -1 !== VV.indexOf("Xbox One") || -1 !== VV.search("Xbox 360") || -1 !== VV.search("xinput") || -1 !== VV.indexOf("045e") && -1 === VV.indexOf("Surface Dock") ? EV.Xbox : -1 !== VV.indexOf("057e") ? EV.Switch : EV.Generic
      }
      _getPointerType(VV) {
        let XV = EV.Mouse;
        return ("touch" === VV.pointerType || "pen" === VV.pointerType || VV.touches) && (XV = EV.Touch), XV
      }
    }
    class BV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = XV, this.deviceSlot = PV, this.onInputChangedObservable = new IV.b, this._deviceInputSystem = VV
      }
      getInput(VV) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, VV)
      }
    }
    class QV {
      constructor(VV) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = VV => {
          for (let XV = 0; XV < this._devices.length; XV++) {
            const PV = this._devices[XV];
            for (const tV in PV) {
              const PV = +tV;
              VV._addDevice(new BV(this._deviceInputSystem, XV, PV))
            }
          }
          this._registeredManagers.push(VV)
        }, this.unregisterManager = VV => {
          const XV = this._registeredManagers.indexOf(VV);
          XV > -1 && this._registeredManagers.splice(XV, 1)
        };
        const XV = Object.keys(EV).length / 2;
        this._devices = new Array(XV);
        const PV = (VV, XV) => {
            this._devices[VV] || (this._devices[VV] = new Array), this._devices[VV][XV] || (this._devices[VV][XV] = XV);
            for (const PV of this._registeredManagers) {
              const tV = new BV(this._deviceInputSystem, VV, XV);
              PV._addDevice(tV)
            }
          },
          tV = (VV, XV) => {
            this._devices[VV]?.[XV] && delete this._devices[VV][XV];
            for (const PV of this._registeredManagers) PV._removeDevice(VV, XV)
          },
          pV = (VV, XV, PV) => {
            if (PV)
              for (const tV of this._registeredManagers) tV._onInputChanged(VV, XV, PV)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new uV(PV, tV, pV) : this._deviceInputSystem = new DV(VV, PV, tV, pV)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class oV {
      getDeviceSource(VV, XV) {
        if (void 0 === XV) {
          if (void 0 === this._firstDevice[VV]) return null;
          XV = this._firstDevice[VV]
        }
        return this._devices[VV] && void 0 !== this._devices[VV][XV] ? this._devices[VV][XV] : null
      }
      getDeviceSources(VV) {
        return this._devices[VV] ? this._devices[VV].filter((VV => !!VV)) : []
      }
      constructor(VV) {
        const XV = Object.keys(EV).length / 2;
        this._devices = new Array(XV), this._firstDevice = new Array(XV), this._engine = VV, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new QV(VV)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new IV.b((VV => {
          for (const XV of this._devices)
            if (XV)
              for (const PV of XV) PV && this.onDeviceConnectedObservable.notifyObserver(VV, PV)
        })), this.onDeviceDisconnectedObservable = new IV.b, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = VV.HJ.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.HJ.remove(this._onDisposeObserver)
      }
      _addDevice(VV) {
        this._devices[VV.deviceType] || (this._devices[VV.deviceType] = []), this._devices[VV.deviceType][VV.deviceSlot] || (this._devices[VV.deviceType][VV.deviceSlot] = VV, this._updateFirstDevices(VV.deviceType)), this.onDeviceConnectedObservable.notifyObservers(VV)
      }
      _removeDevice(VV, XV) {
        const PV = this._devices[VV]?.[XV];
        this.onDeviceDisconnectedObservable.notifyObservers(PV), this._devices[VV]?.[XV] && delete this._devices[VV][XV], this._updateFirstDevices(VV)
      }
      _onInputChanged(VV, XV, PV) {
        this._devices[VV]?.[XV]?.onInputChangedObservable.notifyObservers(PV)
      }
      _updateFirstDevices(VV) {
        switch (VV) {
          case EV.Keyboard:
          case EV.Mouse:
            this._firstDevice[VV] = 0;
            break;
          case EV.Touch:
          case EV.DualSense:
          case EV.DualShock:
          case EV.Xbox:
          case EV.Switch:
          case EV.Generic: {
            delete this._firstDevice[VV];
            const XV = this._devices[VV];
            if (XV)
              for (let PV = 0; PV < XV.length; PV++)
                if (XV[PV]) {
                  this._firstDevice[VV] = PV;
                  break
                } break
          }
        }
      }
    }
    var hV = PV(43522);
    class qV {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get wS() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(VV) {
        this._singleClick = VV
      }
      set wS(VV) {
        this._doubleClick = VV
      }
      set hasSwiped(VV) {
        this._hasSwiped = VV
      }
      set ignore(VV) {
        this._ignore = VV
      }
    }
    class GV {
      constructor(VV) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new ZV.n(0, 0), this._previousStartingPointerPosition = new ZV.n(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = VV || YV.c.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(VV) {
        return this._meshUnderPointerId[VV] || null
      }
      get unTranslatedPointer() {
        return new ZV.n(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(VV) {
        this._pointerX = VV
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(VV) {
        this._pointerY = VV
      }
      _updatePointerPosition(VV) {
        const XV = this._scene.QL().getInputElementClientRect();
        XV && (this._pointerX = VV.clientX - XV.left, this._pointerY = VV.clientY - XV.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(VV, XV) {
        const PV = this._scene,
          tV = PV.QL(),
          pV = tV.getInputElement();
        pV && (pV.tabIndex = tV.canvasTabIndex, PV.doNotHandleCursors || (pV.style.cursor = PV.defaultCursor)), this._setCursorAndPointerOverMesh(VV, XV, PV);
        for (const SV of PV._pointerMoveStage) {
          VV = VV || this._pickMove(XV);
          const PV = !!VV?.pickedMesh;
          VV = SV.action(this._unTranslatedPointerX, this._unTranslatedPointerY, VV, PV, pV)
        }
        const fV = XV.inputIndex >= OV.MouseWheelX && XV.inputIndex <= OV.MouseWheelZ ? CV.e.POINTERWHEEL : CV.e.POINTERMOVE;
        let IV;
        PV.onPointerMove && (VV = VV || this._pickMove(XV), PV.onPointerMove(XV, VV, fV)), VV ? (IV = new CV.h(fV, XV, VV), this._setRayOnPointerInfo(VV, XV)) : (IV = new CV.h(fV, XV, null, this), this._movePointerInfo = IV), PV.onPointerObservable.hasObservers() && PV.onPointerObservable.notifyObservers(IV, fV)
      }
      _setRayOnPointerInfo(VV, XV) {
        const PV = this._scene;
        VV && hV.c._IsPickingAvailable && (VV.ray || (VV.ray = PV.createPickingRay(XV.offsetX, XV.offsetY, ZV.b.Identity(), PV.activeCamera)))
      }
      _addCameraPointerObserver(VV, XV) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(VV, XV)
      }
      _removeCameraPointerObserver(VV) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(VV)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(VV, XV, PV) {
        const tV = this._scene,
          pV = new CV.f(PV, XV, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return VV && (pV.originalPickingInfo = VV, pV.ray = VV.ray, "xr-near" === XV.pointerType && VV.originMesh && (pV.nearInteractionPickingInfo = VV)), tV.onPrePointerObservable.notifyObservers(pV, PV), !!pV.skipOnPointerObservable
      }
      _pickMove(VV) {
        const XV = this._scene,
          PV = XV.sk(this._unTranslatedPointerX, this._unTranslatedPointerY, XV.pointerMovePredicate, XV.pointerMoveFastCheck, XV.cameraToUseForPointers, XV.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(PV, VV, XV), PV
      }
      _updateMeshUnderPointer() {
        const VV = this._scene;
        if (!VV.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || VV.skipPointerMovePicking || !VV.cameraToUseForPointers && !VV.activeCamera) return;
        this._ensurePointerMovePredicate();
        const XV = this._pointerX,
          PV = this._pointerY,
          tV = this._unTranslatedPointerX,
          pV = this._unTranslatedPointerY;
        for (const fV of this._latestPointerMoveEvents.values()) this._pointerX = fV.pointerX, this._pointerY = fV.pointerY, this._unTranslatedPointerX = fV.unTranslatedPointerX, this._unTranslatedPointerY = fV.unTranslatedPointerY, this._pickMove(fV.event);
        this._pointerX = XV, this._pointerY = PV, this._unTranslatedPointerX = tV, this._unTranslatedPointerY = pV
      }
      _ensurePointerMovePredicate() {
        const VV = this._scene;
        VV.pointerMovePredicate || (VV.pointerMovePredicate = XV => (XV._isPointerMovePickable ?? XV.AT) && XV.isVisible && XV.isReady() && XV.isEnabled() && (XV.enablePointerMoveEvents || VV.constantlyUpdateMeshUnderPointer || null !== XV._getActionManagerForTrigger()) && (!VV.cameraToUseForPointers || 0 !== (VV.cameraToUseForPointers.layerMask & XV.layerMask)))
      }
      _setCursorAndPointerOverMesh(VV, XV, PV) {
        const tV = PV.QL().getInputElement();
        if (VV?.pickedMesh) {
          if (this.setPointerOverMesh(VV.pickedMesh, XV.pointerId, VV, XV), !PV.doNotHandleCursors && tV && this._pointerOverMesh) {
            const VV = this._pointerOverMesh._getActionManagerForTrigger();
            VV && VV.hasPointerTriggers && (tV.style.cursor = VV.hoverCursor || PV.hoverCursor)
          }
        } else this.setPointerOverMesh(null, XV.pointerId, VV, XV)
      }
      simulatePointerMove(VV, XV) {
        const PV = new PointerEvent("pointermove", XV);
        PV.inputIndex = OV.Move, this._checkPrePointerObservable(VV, PV, CV.e.POINTERMOVE) || this._processPointerMove(VV, PV)
      }
      simulatePointerDown(VV, XV) {
        const PV = new PointerEvent("pointerdown", XV);
        PV.inputIndex = PV.button + 2, this._checkPrePointerObservable(VV, PV, CV.e.POINTERDOWN) || this._processPointerDown(VV, PV)
      }
      _processPointerDown(VV, XV) {
        const PV = this._scene;
        if (VV?.pickedMesh) {
          this._pickedDownMesh = VV.pickedMesh;
          const tV = VV.pickedMesh._getActionManagerForTrigger();
          if (tV) {
            if (tV.hasPickTriggers) switch (tV.processTrigger(5, new LV(VV.pickedMesh, PV.pointerX, PV.pointerY, VV.pickedMesh, XV, VV)), XV.button) {
              case 0:
                tV.processTrigger(2, new LV(VV.pickedMesh, PV.pointerX, PV.pointerY, VV.pickedMesh, XV, VV));
                break;
              case 1:
                tV.processTrigger(4, new LV(VV.pickedMesh, PV.pointerX, PV.pointerY, VV.pickedMesh, XV, VV));
                break;
              case 2:
                tV.processTrigger(3, new LV(VV.pickedMesh, PV.pointerX, PV.pointerY, VV.pickedMesh, XV, VV))
            }
            tV.hasSpecificTrigger(8) && window.setTimeout((() => {
              const VV = PV.sk(this._unTranslatedPointerX, this._unTranslatedPointerY, (VV => VV.AT && VV.isVisible && VV.isReady() && VV.actionManager && VV.actionManager.hasSpecificTrigger(8) && VV === this._pickedDownMesh), !1, PV.cameraToUseForPointers);
              VV?.pickedMesh && tV && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > GV.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, tV.processTrigger(8, LV.CreateNew(VV.pickedMesh, XV)))
            }), GV.LongPressDelay)
          }
        } else
          for (const fV of PV._pointerDownStage) VV = fV.action(this._unTranslatedPointerX, this._unTranslatedPointerY, VV, XV, !1);
        let tV;
        const pV = CV.e.POINTERDOWN;
        VV ? (PV.onPointerDown && PV.onPointerDown(XV, VV, pV), tV = new CV.h(pV, XV, VV), this._setRayOnPointerInfo(VV, XV)) : tV = new CV.h(pV, XV, null, this), PV.onPointerObservable.hasObservers() && PV.onPointerObservable.notifyObservers(tV, pV)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(VV, XV, PV) {
        const tV = new PointerEvent("pointerup", XV);
        tV.inputIndex = OV.Move;
        const pV = new qV;
        PV ? pV.wS = !0 : pV.singleClick = !0, this._checkPrePointerObservable(VV, tV, CV.e.POINTERUP) || this._processPointerUp(VV, tV, pV)
      }
      _processPointerUp(VV, XV, PV) {
        const tV = this._scene;
        if (VV?.pickedMesh) {
          if (this._pickedUpMesh = VV.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (tV.onPointerPick && tV.onPointerPick(XV, VV), PV.singleClick && !PV.ignore && tV.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const PV = CV.e.POINTERPICK,
              pV = new CV.h(PV, XV, VV);
            this._setRayOnPointerInfo(VV, XV), tV.onPointerObservable.notifyObservers(pV, PV)
          }
          const pV = VV.pickedMesh._getActionManagerForTrigger();
          if (pV && !PV.ignore) {
            pV.processTrigger(7, LV.CreateNew(VV.pickedMesh, XV, VV)), !PV.hasSwiped && PV.singleClick && pV.processTrigger(1, LV.CreateNew(VV.pickedMesh, XV, VV));
            const tV = VV.pickedMesh._getActionManagerForTrigger(6);
            PV.wS && tV && tV.processTrigger(6, LV.CreateNew(VV.pickedMesh, XV, VV))
          }
        } else if (!PV.ignore)
          for (const pV of tV._pointerUpStage) VV = pV.action(this._unTranslatedPointerX, this._unTranslatedPointerY, VV, XV, PV.wS);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const VV = this._pickedDownMesh._getActionManagerForTrigger(16);
          VV && VV.processTrigger(16, LV.CreateNew(this._pickedDownMesh, XV))
        }
        if (!PV.ignore) {
          const pV = new CV.h(CV.e.POINTERUP, XV, VV);
          if (this._setRayOnPointerInfo(VV, XV), tV.onPointerObservable.notifyObservers(pV, CV.e.POINTERUP), tV.onPointerUp && tV.onPointerUp(XV, VV, CV.e.POINTERUP), !PV.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let pV = 0;
            if (PV.singleClick ? pV = CV.e.POINTERTAP : PV.wS && (pV = CV.e.POINTERDOUBLETAP), pV) {
              const PV = new CV.h(pV, XV, VV);
              tV.onPointerObservable.hasObservers() && tV.onPointerObservable.hasSpecificMask(pV) && tV.onPointerObservable.notifyObservers(PV, pV)
            }
          }
        }
      }
      isPointerCaptured() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[VV]
      }
      attachControl() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const pV = this._scene,
          fV = pV.QL();
        tV || (tV = fV.getInputElement()), this._alreadyAttached && this.detachControl(), tV && (this._alreadyAttachedTo = tV), this._deviceSourceManager = new oV(fV), this._initActionManager = VV => {
          if (!this._meshPickProceed) {
            const XV = pV.skipPointerUpPicking || 0 === pV._registeredActions && !this._checkForPicking() && !pV.onPointerUp ? null : pV.sk(this._unTranslatedPointerX, this._unTranslatedPointerY, pV.pointerUpPredicate, pV.pointerUpFastCheck, pV.cameraToUseForPointers, pV.pointerUpTrianglePredicate);
            this._currentPickResult = XV, XV && (VV = XV.hit && XV.pickedMesh ? XV.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return VV
        }, this._delayedSimpleClick = (VV, XV, PV) => {
          if ((Date.now() - this._previousStartingPointerTime > GV.DoubleClickDelay && !this._doubleClickOccured || VV !== this._previousButtonPressed) && (this._doubleClickOccured = !1, XV.singleClick = !0, XV.ignore = !1, this._delayedClicks[VV])) {
            const XV = this._delayedClicks[VV].evt,
              PV = CV.e.POINTERTAP,
              tV = new CV.h(PV, XV, this._currentPickResult);
            pV.onPointerObservable.hasObservers() && pV.onPointerObservable.hasSpecificMask(PV) && pV.onPointerObservable.notifyObservers(tV, PV), this._delayedClicks[VV] = null
          }
        }, this._initClickEvent = (VV, XV, PV, tV) => {
          const pV = new qV;
          this._currentPickResult = null;
          let fV = null,
            IV = VV.hasSpecificMask(CV.e.POINTERPICK) || XV.hasSpecificMask(CV.e.POINTERPICK) || VV.hasSpecificMask(CV.e.POINTERTAP) || XV.hasSpecificMask(CV.e.POINTERTAP) || VV.hasSpecificMask(CV.e.POINTERDOUBLETAP) || XV.hasSpecificMask(CV.e.POINTERDOUBLETAP);
          !IV && lV && (fV = this._initActionManager(fV, pV), fV && (IV = fV.hasPickTriggers));
          let SV = !1;
          if (IV = IV && !this._isMultiTouchGesture, IV) {
            const IV = PV.button;
            if (pV.hasSwiped = this._isPointerSwiping(), !pV.hasSwiped) {
              let gV = !GV.ExclusiveDoubleClickMode;
              if (gV || (gV = !VV.hasSpecificMask(CV.e.POINTERDOUBLETAP) && !XV.hasSpecificMask(CV.e.POINTERDOUBLETAP), gV && !lV.HasSpecificTrigger(6) && (fV = this._initActionManager(fV, pV), fV && (gV = !fV.hasSpecificTrigger(6)))), gV)(Date.now() - this._previousStartingPointerTime > GV.DoubleClickDelay || IV !== this._previousButtonPressed) && (pV.singleClick = !0, tV(pV, this._currentPickResult), SV = !0);
              else {
                const VV = {
                  evt: PV,
                  clickInfo: pV,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, IV, pV, tV), GV.DoubleClickDelay)
                };
                this._delayedClicks[IV] = VV
              }
              let jV = VV.hasSpecificMask(CV.e.POINTERDOUBLETAP) || XV.hasSpecificMask(CV.e.POINTERDOUBLETAP);
              !jV && lV.HasSpecificTrigger(6) && (fV = this._initActionManager(fV, pV), fV && (jV = fV.hasSpecificTrigger(6))), jV && (IV === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < GV.DoubleClickDelay && !this._doubleClickOccured ? (pV.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = IV, GV.ExclusiveDoubleClickMode ? (this._delayedClicks[IV] && (clearTimeout(this._delayedClicks[IV]?.timeoutId), this._delayedClicks[IV] = null), tV(pV, this._previousPickResult)) : tV(pV, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, pV.wS = !0, pV.ignore = !1, GV.ExclusiveDoubleClickMode && this._delayedClicks[IV] && (clearTimeout(this._delayedClicks[IV]?.timeoutId), this._delayedClicks[IV] = null), tV(pV, this._currentPickResult)), SV = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = IV))
            }
          }
          SV || tV(pV, this._currentPickResult)
        }, this._onPointerMove = VV => {
          if (this._updatePointerPosition(VV), this._latestPointerMoveEvents.set(VV.pointerId, {
              event: VV,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > GV.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > GV.DragMovementThreshold), fV.isPointerLock && fV._verifyPointerLock(), this._checkPrePointerObservable(null, VV, VV.inputIndex >= OV.MouseWheelX && VV.inputIndex <= OV.MouseWheelZ ? CV.e.POINTERWHEEL : CV.e.POINTERMOVE)) return;
          if (!pV.cameraToUseForPointers && !pV.activeCamera) return;
          if (pV.skipPointerMovePicking) return void this._processPointerMove(new kV.d, VV);
          this._ensurePointerMovePredicate();
          const XV = pV._registeredActions > 0 || pV.constantlyUpdateMeshUnderPointer ? this._pickMove(VV) : null;
          this._processPointerMove(XV, VV)
        }, this._onPointerDown = VV => {
          const XV = this._activePointerIds.indexOf(-1);
          if (-1 === XV ? this._activePointerIds.push(VV.pointerId) : this._activePointerIds[XV] = VV.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, GV.ExclusiveDoubleClickMode)
            for (let tV = 0; tV < this._delayedClicks.length; tV++)
              if (this._delayedClicks[tV])
                if (VV.button === tV) clearTimeout(this._delayedClicks[tV]?.timeoutId);
                else {
                  const VV = this._delayedClicks[tV].clickInfo;
                  this._doubleClickOccured = !1, VV.singleClick = !0, VV.ignore = !1;
                  const XV = this._delayedClicks[tV].evt,
                    PV = CV.e.POINTERTAP,
                    fV = new CV.h(PV, XV, this._currentPickResult);
                  pV.onPointerObservable.hasObservers() && pV.onPointerObservable.hasSpecificMask(PV) && pV.onPointerObservable.notifyObservers(fV, PV), this._delayedClicks[tV] = null
                } if (this._updatePointerPosition(VV), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = VV.button), pV.preventDefaultOnPointerDown && tV && (VV.preventDefault(), tV.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, VV, CV.e.POINTERDOWN)) return;
          if (!pV.cameraToUseForPointers && !pV.activeCamera) return;
          let PV;
          this._pointerCaptures[VV.pointerId] = !0, pV.pointerDownPredicate || (pV.pointerDownPredicate = VV => VV.AT && VV.isVisible && VV.isReady() && VV.isEnabled() && (!pV.cameraToUseForPointers || 0 !== (pV.cameraToUseForPointers.layerMask & VV.layerMask))), this._pickedDownMesh = null, PV = pV.skipPointerDownPicking || 0 === pV._registeredActions && !this._checkForPicking() && !pV.onPointerDown ? new kV.d : pV.sk(this._unTranslatedPointerX, this._unTranslatedPointerY, pV.pointerDownPredicate, pV.pointerDownFastCheck, pV.cameraToUseForPointers, pV.pointerDownTrianglePredicate), this._processPointerDown(PV, VV)
        }, this._onPointerUp = VV => {
          const XV = this._activePointerIds.indexOf(VV.pointerId); - 1 !== XV && (this._activePointerIds[XV] = -1, this._activePointerIdsCount--, "touch" === VV.pointerType && this._latestPointerMoveEvents.delete(VV.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(VV), pV.preventDefaultOnPointerUp && tV && (VV.preventDefault(), tV.focus()), this._initClickEvent(pV.onPrePointerObservable, pV.onPointerObservable, VV, ((XV, PV) => {
            if (pV.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !XV.ignore)) {
              if (this._checkPrePointerObservable(null, VV, CV.e.POINTERUP)) return this._swipeButtonPressed === VV.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === VV.buttons && (this._pointerCaptures[VV.pointerId] = !1));
              XV.hasSwiped || (XV.singleClick && pV.onPrePointerObservable.hasSpecificMask(CV.e.POINTERTAP) && this._checkPrePointerObservable(null, VV, CV.e.POINTERTAP) && (this._skipPointerTap = !0), XV.wS && pV.onPrePointerObservable.hasSpecificMask(CV.e.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, VV, CV.e.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[VV.pointerId] ? (0 === VV.buttons && (this._pointerCaptures[VV.pointerId] = !1), (pV.cameraToUseForPointers || pV.activeCamera) && (pV.pointerUpPredicate || (pV.pointerUpPredicate = VV => VV.AT && VV.isVisible && VV.isReady() && VV.isEnabled() && (!pV.cameraToUseForPointers || 0 !== (pV.cameraToUseForPointers.layerMask & VV.layerMask))), !this._meshPickProceed && (lV && lV.HasTriggers || this._checkForPicking() || pV.onPointerUp) && this._initActionManager(null, XV), PV || (PV = this._currentPickResult), this._processPointerUp(PV, VV, XV), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === VV.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === VV.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = VV => {
          const XV = aV.e.KEYDOWN;
          if (pV.onPreKeyboardObservable.hasObservers()) {
            const PV = new aV.g(XV, VV);
            if (pV.onPreKeyboardObservable.notifyObservers(PV, XV), PV.skipOnKeyboardObservable) return
          }
          if (pV.onKeyboardObservable.hasObservers()) {
            const PV = new aV.i(XV, VV);
            pV.onKeyboardObservable.notifyObservers(PV, XV)
          }
          pV.actionManager && pV.actionManager.processTrigger(14, LV.CreateNewFromScene(pV, VV))
        }, this._onKeyUp = VV => {
          const XV = aV.e.KEYUP;
          if (pV.onPreKeyboardObservable.hasObservers()) {
            const PV = new aV.g(XV, VV);
            if (pV.onPreKeyboardObservable.notifyObservers(PV, XV), PV.skipOnKeyboardObservable) return
          }
          if (pV.onKeyboardObservable.hasObservers()) {
            const PV = new aV.i(XV, VV);
            pV.onKeyboardObservable.notifyObservers(PV, XV)
          }
          pV.actionManager && pV.actionManager.processTrigger(15, LV.CreateNewFromScene(pV, VV))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((tV => {
          tV.deviceType === EV.Mouse ? tV.onInputChangedObservable.add((pV => {
            this._originMouseEvent = pV, pV.inputIndex === OV.LeftClick || pV.inputIndex === OV.MiddleClick || pV.inputIndex === OV.RightClick || pV.inputIndex === OV.BrowserBack || pV.inputIndex === OV.BrowserForward ? XV && 1 === tV.getInput(pV.inputIndex) ? this._onPointerDown(pV) : VV && 0 === tV.getInput(pV.inputIndex) && this._onPointerUp(pV) : PV && (pV.inputIndex === OV.Move ? this._onPointerMove(pV) : pV.inputIndex !== OV.MouseWheelX && pV.inputIndex !== OV.MouseWheelY && pV.inputIndex !== OV.MouseWheelZ || this._onPointerMove(pV))
          })) : tV.deviceType === EV.Touch ? tV.onInputChangedObservable.add((pV => {
            pV.inputIndex === OV.LeftClick && (XV && 1 === tV.getInput(pV.inputIndex) ? (this._onPointerDown(pV), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : VV && 0 === tV.getInput(pV.inputIndex) && (this._onPointerUp(pV), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), PV && pV.inputIndex === OV.Move && this._onPointerMove(pV)
          })) : tV.deviceType === EV.Keyboard && tV.onInputChangedObservable.add((VV => {
            "keydown" === VV.type ? this._onKeyDown(VV) : "keyup" === VV.type && this._onKeyUp(VV)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[XV] === VV && (!VV || !VV._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const pV = this._meshUnderPointerId[XV];
        let fV;
        pV && (fV = pV._getActionManagerForTrigger(10), fV && fV.processTrigger(10, new LV(pV, this._pointerX, this._pointerY, VV, tV, {
          pointerId: XV
        }))), VV ? (this._meshUnderPointerId[XV] = VV, this._pointerOverMesh = VV, fV = VV._getActionManagerForTrigger(9), fV && fV.processTrigger(9, new LV(VV, this._pointerX, this._pointerY, VV, tV, {
          pointerId: XV,
          pickResult: PV
        }))) : (delete this._meshUnderPointerId[XV], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: VV,
          pointerId: XV
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(VV) {
        this._pointerOverMesh === VV && (this._pointerOverMesh = null), this._pickedDownMesh === VV && (this._pickedDownMesh = null), this._pickedUpMesh === VV && (this._pickedUpMesh = null);
        for (const XV in this._meshUnderPointerId) this._meshUnderPointerId[XV] === VV && delete this._meshUnderPointerId[XV]
      }
    }
    GV.DragMovementThreshold = 10, GV.LongPressDelay = 500, GV.DoubleClickDelay = 300, GV.ExclusiveDoubleClickMode = !1;
    var JV = PV(43289),
      NV = PV(40089),
      RV = PV(40643);
    class MV {
      static get UniqueId() {
        const VV = this._UniqueIdCounter;
        return this._UniqueIdCounter++, VV
      }
    }
    MV._UniqueIdCounter = 1;
    var AV = PV(43377),
      yV = PV(43531),
      xV = PV(39982);
    class HV {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var mV, VX, XX, PX, tX, pX, fX, IX, SX, gX, jX, ZX, cX, bX, kX, LX, TX, wX, nX, eX, sX, YX, UX, CX, lX, EX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX, QX, oX, hX, qX, GX, JX, NX, RX, MX, AX, yX, xX, HX, mX, VP = PV(41666),
      XP = PV(40011);
    const PP = new ZV.r,
      tP = new ZV.r;
    var pP;
    ! function(VV) {
      VV[VV.BackwardCompatible = 0] = "BackwardCompatible", VV[VV.Intermediate = 1] = "Intermediate", VV[VV.Aggressive = 2] = "Aggressive"
    }(pP || (pP = {}));
    class fP {
      static DefaultMaterialFactory(VV) {
        throw (0, UV.l)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, UV.l)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(VV) {
        VV !== this._clearColor && (this._clearColor = VV, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(VV) {
        if (VV !== this._performancePriority) {
          switch (this._performancePriority = VV, VV) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(VV)
        }
      }
      set forceWireframe(VV) {
        this._forceWireframe !== VV && (this._forceWireframe = VV, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(VV) {
        this._skipFrustumClipping !== VV && (this._skipFrustumClipping = VV)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(VV) {
        this._forcePointsCloud !== VV && (this._forcePointsCloud = VV, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(VV) {
        this._environmentTexture !== VV && (this._environmentTexture = VV, this.onEnvironmentTextureChangedObservable.notifyObservers(VV), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let VV = [];
        VV = VV.concat(this.meshes), VV = VV.concat(this.lights), VV = VV.concat(this.cameras), VV = VV.concat(this.transformNodes);
        for (const XV of this.skeletons) VV = VV.concat(XV.bones);
        return VV
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(VV) {
        this._animationPropertiesOverride = VV
      }
      set onDispose(VV) {
        this._onDisposeObserver && this.HJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.HJ.add(VV)
      }
      set beforeRender(VV) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), VV && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(VV))
      }
      set afterRender(VV) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), VV && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(VV))
      }
      set beforeCameraRender(VV) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(VV)
      }
      set afterCameraRender(VV) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(VV)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(VV) {
        this._pointerPickingConfiguration.pointerDownPredicate = VV
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(VV) {
        this._pointerPickingConfiguration.pointerUpPredicate = VV
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(VV) {
        this._pointerPickingConfiguration.pointerMovePredicate = VV
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(VV) {
        this._pointerPickingConfiguration.pointerDownFastCheck = VV
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(VV) {
        this._pointerPickingConfiguration.pointerUpFastCheck = VV
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(VV) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = VV
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(VV) {
        this._pointerPickingConfiguration.skipPointerMovePicking = VV
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(VV) {
        this._pointerPickingConfiguration.skipPointerDownPicking = VV
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(VV) {
        this._pointerPickingConfiguration.skipPointerUpPicking = VV
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return GV.DragMovementThreshold
      }
      static set DragMovementThreshold(VV) {
        GV.DragMovementThreshold = VV
      }
      static get LongPressDelay() {
        return GV.LongPressDelay
      }
      static set LongPressDelay(VV) {
        GV.LongPressDelay = VV
      }
      static get DoubleClickDelay() {
        return GV.DoubleClickDelay
      }
      static set DoubleClickDelay(VV) {
        GV.DoubleClickDelay = VV
      }
      static get ExclusiveDoubleClickMode() {
        return GV.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(VV) {
        GV.ExclusiveDoubleClickMode = VV
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? ZV.o.ZeroReadOnly
      }
      bindEyePosition(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = this._eyePosition,
          pV = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          fV = this.floatingOriginOffset,
          IV = PP.set(tV.x, tV.y, tV.z, pV ? -1 : 1),
          SV = IV.subtractFromFloatsToRef(fV.x, fV.y, fV.z, 0, tP);
        return VV && (PV ? VV.setFloat3(XV, SV.x, SV.y, SV.z) : VV.setVector4(XV, SV)), IV
      }
      finalizeSceneUbo() {
        const VV = this.getSceneUniformBuffer(),
          XV = this.bindEyePosition(null),
          PV = this.floatingOriginOffset;
        return VV.updateFloat4("vEyePosition", XV.x - PV.x, XV.y - PV.y, XV.z - PV.z, XV.w), VV.update(), VV
      }
      set useRightHandedSystem(VV) {
        this._useRightHandedSystem !== VV && (this._useRightHandedSystem = VV, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(VV) {
        this._currentStepId = VV
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(VV) {
        this._fogEnabled !== VV && (this._fogEnabled = VV, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(VV) {
        this._fogMode !== VV && (this._fogMode = VV, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(VV) {
        this._shadowsEnabled !== VV && (this._shadowsEnabled = VV, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(VV) {
        this._lightsEnabled !== VV && (this._lightsEnabled = VV, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(VV) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), VV && (this._unObserveActiveCameras = (0, xV.h)(VV, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = VV
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(VV) {
        VV !== this._activeCamera && (this._activeCamera = VV, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return fP.DefaultMaterialFactory !== fP._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = fP.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(VV) {
        this._defaultMaterial = VV
      }
      set texturesEnabled(VV) {
        this._texturesEnabled !== VV && (this._texturesEnabled = VV, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(VV) {
        if (this._frameGraph) return this._frameGraph = VV, void(VV || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = VV, VV && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(VV) {
        this._skeletonsEnabled !== VV && (this._skeletonsEnabled = VV, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = fP.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const VV of this._transientComponents) VV.register();
          this._transientComponents.length = 0
        }
      }
      PfV(VV) {
        this._components.push(VV), this._transientComponents.push(VV);
        const XV = VV;
        XV.addFromContainer && XV.serialize && this._serializableComponents.push(XV)
      }
      _getComponent(VV) {
        for (const XV of this._components)
          if (XV.name === VV) return XV;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(VV, XV) {
        this._inputManager = new GV(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new NV.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new IV.b, this.ambientColor = new NV.d(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new IV.b, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.uF = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.HJ = new IV.b, this._onDisposeObserver = null, this.onBeforeRenderObservable = new IV.b, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new IV.b, this.onAfterRenderCameraObservable = new IV.b, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new IV.b, this.onAfterAnimationsObservable = new IV.b, this.onBeforeDrawPhaseObservable = new IV.b, this.onAfterDrawPhaseObservable = new IV.b, this.onReadyObservable = new IV.b, this.onBeforeCameraRenderObservable = new IV.b, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new IV.b, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new IV.b, this.onAfterActiveMeshesEvaluationObservable = new IV.b, this.onBeforeParticlesRenderingObservable = new IV.b, this.onAfterParticlesRenderingObservable = new IV.b, this.onDataLoadedObservable = new IV.b, this.onNewCameraAddedObservable = new IV.b, this.onCameraRemovedObservable = new IV.b, this.onNewLightAddedObservable = new IV.b, this.onLightRemovedObservable = new IV.b, this.onNewGeometryAddedObservable = new IV.b, this.onGeometryRemovedObservable = new IV.b, this.onNewTransformNodeAddedObservable = new IV.b, this.onTransformNodeRemovedObservable = new IV.b, this.onNewMeshAddedObservable = new IV.b, this.onMeshRemovedObservable = new IV.b, this.onNewSkeletonAddedObservable = new IV.b, this.onSkeletonRemovedObservable = new IV.b, this.onNewParticleSystemAddedObservable = new IV.b, this.onParticleSystemRemovedObservable = new IV.b, this.onNewAnimationGroupAddedObservable = new IV.b, this.onAnimationGroupRemovedObservable = new IV.b, this.onNewMaterialAddedObservable = new IV.b, this.onNewMultiMaterialAddedObservable = new IV.b, this.onMaterialRemovedObservable = new IV.b, this.onMultiMaterialRemovedObservable = new IV.b, this.onNewTextureAddedObservable = new IV.b, this.onTextureRemovedObservable = new IV.b, this.onNewFrameGraphAddedObservable = new IV.b, this.onFrameGraphRemovedObservable = new IV.b, this.onNewObjectRendererAddedObservable = new IV.b, this.onObjectRendererRemovedObservable = new IV.b, this.onNewPostProcessAddedObservable = new IV.b, this.onPostProcessRemovedObservable = new IV.b, this.onNewEffectLayerAddedObservable = new IV.b, this.onEffectLayerRemovedObservable = new IV.b, this.onBeforeRenderTargetsRenderObservable = new IV.b, this.onAfterRenderTargetsRenderObservable = new IV.b, this.onBeforeStepObservable = new IV.b, this.onAfterStepObservable = new IV.b, this.onActiveCameraChanged = new IV.b, this.onActiveCamerasChanged = new IV.b, this.onBeforeRenderingGroupObservable = new IV.b, this.onAfterRenderingGroupObservable = new IV.b, this.onMeshImportedObservable = new IV.b, this.onAnimationFileImportedObservable = new IV.b, this.onEnvironmentTextureChangedObservable = new IV.b, this.onMeshUnderPointerUpdatedObservable = new IV.b, this._registeredForLateAnimationBindings = new SV.c(256), this._pointerPickingConfiguration = new HV, this.onPrePointerObservable = new IV.b, this.onPointerObservable = new IV.b, this.onPreKeyboardObservable = new IV.b, this.onKeyboardObservable = new IV.b, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = fP.FOGMODE_NONE, this.fogColor = new NV.d(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.WH = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new ZV.o(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new SV.c(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new JV.d, this._activeIndices = new JV.d, this._activeParticles = new JV.d, this._activeBones = new JV.d, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new SV.f(256), this._processedMaterials = new SV.f(256), this._renderTargets = new SV.c(256), this._materialsRenderTargets = new SV.c(256), this._activeParticleSystems = new SV.f(256), this._activeSkeletons = new SV.c(32), this._softwareSkinnedMeshes = new SV.c(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = ZV.b.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = eV.f.Create(), this._beforeClearStage = eV.f.Create(), this._beforeRenderTargetClearStage = eV.f.Create(), this._gatherRenderTargetsStage = eV.f.Create(), this._gatherActiveCameraRenderTargetsStage = eV.f.Create(), this._isReadyForMeshStage = eV.f.Create(), this._beforeEvaluateActiveMeshStage = eV.f.Create(), this._evaluateSubMeshStage = eV.f.Create(), this._preActiveMeshStage = eV.f.Create(), this._cameraDrawRenderTargetStage = eV.f.Create(), this._beforeCameraDrawStage = eV.f.Create(), this._beforeRenderTargetDrawStage = eV.f.Create(), this._beforeRenderingGroupDrawStage = eV.f.Create(), this._beforeRenderingMeshStage = eV.f.Create(), this._afterRenderingMeshStage = eV.f.Create(), this._afterRenderingGroupDrawStage = eV.f.Create(), this._afterCameraDrawStage = eV.f.Create(), this._afterCameraPostProcessStage = eV.f.Create(), this._afterRenderTargetDrawStage = eV.f.Create(), this._afterRenderTargetPostProcessStage = eV.f.Create(), this._afterRenderStage = eV.f.Create(), this._pointerMoveStage = eV.f.Create(), this._pointerDownStage = eV.f.Create(), this._pointerUpStage = eV.f.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new IV.b, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const PV = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...XV
        };
        this.defaultCameraLayerMask = PV.defaultCameraLayerMask, this.defaultRenderableLayerMask = PV.defaultRenderableLayerMask, VV = this._engine = VV || YV.c.LastCreatedEngine, PV.virtual ? VV._virtualScenes.push(this) : (YV.c._LastCreatedScene = this, VV.scenes.push(this)), (VV.getCreationOptions().useLargeWorldRendering || XV?.useFloatingOrigin) && ((0, wV.e)(), this._floatingOriginScene = this, wV.b.xJ = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new nV.c(this), TV.d && (this.postProcessManager = new TV.d(this)), (0, sV.k)() && this.attachControl(), this._createUbo(), cV.d && (this._imageProcessingConfiguration = new cV.d), this.setDefaultCandidateProviders(), PV.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = PV.useMaterialMeshMap, this.useClonedMeshMap = PV.useClonedMeshMap, XV && XV.virtual || VV.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(VV) {
        return this._defaultSubMeshCandidates.data = VV.YF, this._defaultSubMeshCandidates.length = VV.YF.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = VV => this._getDefaultSubMeshCandidates(VV), this.getIntersectingSubMeshCandidates = (VV, XV) => this._getDefaultSubMeshCandidates(VV), this.getCollidingSubMeshCandidates = (VV, XV) => this._getDefaultSubMeshCandidates(VV)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(VV) {
        this._inputManager.pointerX = VV
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(VV) {
        this._inputManager.pointerY = VV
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
      isCachedMaterialInvalid(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== XV || this._cachedMaterial !== VV || this._cachedVisibility !== PV
      }
      QL() {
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
      simulatePointerMove(VV, XV) {
        return this._inputManager.simulatePointerMove(VV, XV), this
      }
      simulatePointerDown(VV, XV) {
        return this._inputManager.simulatePointerDown(VV, XV), this
      }
      simulatePointerUp(VV, XV, PV) {
        return this._inputManager.simulatePointerUp(VV, XV, PV), this
      }
      isPointerCaptured() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(VV)
      }
      attachControl() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(VV, XV, PV)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let VV, XV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const PV = this.QL(),
          tV = PV.currentRenderPassId;
        PV.currentRenderPassId = this.activeCamera?.renderPassId ?? tV;
        let pV = !0;
        for (this._pendingData.length > 0 && (pV = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && pV && (pV = this.depthPeelingRenderer.isReady()), XV && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), VV = 0; VV < this.meshes.length; VV++) {
          const tV = this.meshes[VV];
          if (!tV.YF || 0 === tV.YF.length) continue;
          if (!tV.isReady(!0)) {
            pV = !1;
            continue
          }
          const fV = tV.hasThinInstances || "InstancedMesh" === tV.getClassName() || "InstancedLinesMesh" === tV.getClassName() || PV.getCaps().instancedArrays && tV.instances.length > 0;
          for (let VV = 0, XV = this._isReadyForMeshStage; VV < XV.length; VV++) {
            XV[VV].action(tV, fV) || (pV = !1)
          }
          if (!XV) continue;
          const IV = tV.material || this.defaultMaterial;
          if (IV)
            if (IV._storeEffectOnSubMeshes)
              for (const VV of tV.YF) {
                const XV = VV.NL();
                XV && XV.hasRenderTargetTextures && null != XV.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(XV) && (this._processedMaterials.push(XV), this._materialsRenderTargets.concatWithNoDuplicate(XV.getRenderTargetTextures()))
              } else IV.hasRenderTargetTextures && null != IV.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(IV) && (this._processedMaterials.push(IV), this._materialsRenderTargets.concatWithNoDuplicate(IV.getRenderTargetTextures()))
        }
        if (XV) {
          for (VV = 0; VV < this._materialsRenderTargets.length; ++VV) {
            this._materialsRenderTargets.data[VV].isReadyForRendering() || (pV = !1)
          }
          for (VV = 0; VV < this.customRenderTargets.length; ++VV) {
            this.customRenderTargets[VV].isReadyForRendering() || (pV = !1)
          }
        }
        for (VV = 0; VV < this.geometries.length; VV++) {
          2 === this.geometries[VV].delayLoadState && (pV = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const fV of this.activeCameras) fV.isReady(!0) || (pV = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (pV = !1));
        for (const fV of this.uF) fV.isReady() || (pV = !1);
        if (this.proceduralTexturesEnabled)
          for (const fV of this.proceduralTextures) fV.isReady() || (pV = !1);
        if (this.layers)
          for (const fV of this.layers) fV.isReady() || (pV = !1);
        if (this.effectLayers)
          for (const fV of this.effectLayers) fV.isLayerReady() || (pV = !1);
        for (const fV of this._isReadyChecks) fV.isReady() || (pV = !1);
        return PV.areAllEffectsReady() || (pV = !1), PV.currentRenderPassId = tV, pV
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(VV) {
        this.onBeforeRenderObservable.add(VV)
      }
      unregisterBeforeRender(VV) {
        this.onBeforeRenderObservable.removeCallback(VV)
      }
      registerAfterRender(VV) {
        this.onAfterRenderObservable.add(VV)
      }
      unregisterAfterRender(VV) {
        this.onAfterRenderObservable.removeCallback(VV)
      }
      _executeOnceBeforeRender(VV) {
        const XV = () => {
          VV(), setTimeout((() => {
            this.unregisterBeforeRender(XV)
          }))
        };
        this.registerBeforeRender(XV)
      }
      executeOnceBeforeRender(VV, XV) {
        void 0 !== XV ? setTimeout((() => {
          this._executeOnceBeforeRender(VV)
        }), XV) : this._executeOnceBeforeRender(VV)
      }
      addPendingData(VV) {
        this._pendingData.push(VV)
      }
      removePendingData(VV) {
        const XV = this.isLoading,
          PV = this._pendingData.indexOf(VV); - 1 !== PV && this._pendingData.splice(PV, 1), XV && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(VV) {
        -1 === this._isReadyChecks.indexOf(VV) && this._isReadyChecks.push(VV)
      }
      removeIsReadyCheck(VV) {
        const XV = this._isReadyChecks.indexOf(VV); - 1 !== XV && this._isReadyChecks.splice(XV, 1)
      }
      executeWhenReady(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(VV), null === this._executeWhenReadyTimeoutId && this._checkIsReady(XV)
      }
      async whenReadyAsync() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((XV => {
          this.executeWhenReady((() => {
            XV()
          }), VV)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = fV.d.Now;
        else if (this.onReadyTimeoutDuration > 0 && fV.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(VV)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(VV)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = fV.d.Now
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
      setTransformMatrix(VV, XV, PV, tV) {
        this._multiviewSceneUboIsActive = !!(PV && tV && this._multiviewSceneUbo), this._viewUpdateFlag === VV.updateFlag && this._projectionUpdateFlag === XV.updateFlag || (this._viewUpdateFlag = VV.updateFlag, this._projectionUpdateFlag = XV.updateFlag, this._viewMatrix = VV, this._projectionMatrix = XV, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new ZV.b), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? RV.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = RV.d.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(PV, tV) : this._sceneUbo.useUbo && (this._sceneUbo.JXV("viewProjection", this._transformMatrix), this._sceneUbo.JXV("view", this._viewMatrix), this._sceneUbo.JXV("projection", this._projectionMatrix), this._sceneUbo.JXV("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(VV, XV) {
        const PV = "boolean" === typeof XV ? XV : XV?.trackUBOsInFrame,
          tV = new bV.e(this._engine, void 0, !1, VV ?? "RT", void 0, PV);
        return tV.addUniform("viewProjection", 16), tV.addUniform("view", 16), tV.addUniform("projection", 16), tV.addUniform("vEyePosition", 4), tV.addUniform("inverseProjection", 16), tV
      }
      setSceneUniformBuffer(VV) {
        this._sceneUbo = VV, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : ZV.o.ZeroReadOnly
      }
      getUniqueId() {
        return MV.UniqueId
      }
      YfV(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(VV), VV._resyncLightSources(), VV.parent || VV._addToSceneRootNodes(), pV.b.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(VV)
          })), XV)) {
          const XV = VV.getChildMeshes();
          for (const VV of XV) this.YfV(VV)
        }
      }
      iN(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = this.meshes.indexOf(VV);
        if (-1 !== PV && (this.meshes.splice(PV, 1), VV.parent || VV._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(VV), this.onMeshRemovedObservable.notifyObservers(VV), XV) {
          const XV = VV.getChildMeshes();
          for (const VV of XV) this.iN(VV)
        }
        return PV
      }
      addTransformNode(VV) {
        this._blockEntityCollection || VV.xJ() === this && -1 !== VV._indexInSceneTransformNodesArray || (VV._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(VV), VV.parent || VV._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(VV))
      }
      removeTransformNode(VV) {
        const XV = VV._indexInSceneTransformNodesArray;
        if (-1 !== XV) {
          if (XV !== this.transformNodes.length - 1) {
            const VV = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[XV] = VV, VV._indexInSceneTransformNodesArray = XV
          }
          VV._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), VV.parent || VV._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(VV), XV
      }
      removeSkeleton(VV) {
        const XV = this.skeletons.indexOf(VV);
        return -1 !== XV && (this.skeletons.splice(XV, 1), this.onSkeletonRemovedObservable.notifyObservers(VV), this._executeActiveContainerCleanup(this._activeSkeletons)), XV
      }
      removeMorphTargetManager(VV) {
        const XV = this.morphTargetManagers.indexOf(VV);
        return -1 !== XV && this.morphTargetManagers.splice(XV, 1), XV
      }
      removeLight(VV) {
        const XV = this.lights.indexOf(VV);
        if (-1 !== XV) {
          for (const XV of this.meshes) XV._removeLightSource(VV, !1);
          this.lights.splice(XV, 1), this.sortLightsByPriority(), VV.parent || VV._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(VV)
        }
        return XV
      }
      removeCamera(VV) {
        const XV = this.cameras.indexOf(VV);
        if (-1 !== XV && (this.cameras.splice(XV, 1), VV.parent || VV._removeFromSceneRootNodes()), this.activeCameras) {
          const XV = this.activeCameras.indexOf(VV); - 1 !== XV && this.activeCameras.splice(XV, 1)
        }
        return this.activeCamera === VV && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(VV), XV
      }
      removeParticleSystem(VV) {
        const XV = this.uF.indexOf(VV);
        return -1 !== XV && (this.uF.splice(XV, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(VV), XV
      }
      removeAnimation(VV) {
        const XV = this.animations.indexOf(VV);
        return -1 !== XV && this.animations.splice(XV, 1), XV
      }
      stopAnimation(VV, XV, PV) {}
      removeAnimationGroup(VV) {
        const XV = this.animationGroups.indexOf(VV);
        return -1 !== XV && this.animationGroups.splice(XV, 1), this.onAnimationGroupRemovedObservable.notifyObservers(VV), XV
      }
      removeMultiMaterial(VV) {
        const XV = this.multiMaterials.indexOf(VV);
        return -1 !== XV && this.multiMaterials.splice(XV, 1), this.onMultiMaterialRemovedObservable.notifyObservers(VV), XV
      }
      removeMaterial(VV) {
        const XV = VV._indexInSceneMaterialArray;
        if (-1 !== XV && XV < this.materials.length) {
          if (XV !== this.materials.length - 1) {
            const VV = this.materials[this.materials.length - 1];
            this.materials[XV] = VV, VV._indexInSceneMaterialArray = XV
          }
          VV._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(VV), XV
      }
      removeActionManager(VV) {
        const XV = this.actionManagers.indexOf(VV);
        return -1 !== XV && this.actionManagers.splice(XV, 1), XV
      }
      removeTexture(VV) {
        const XV = this.textures.indexOf(VV);
        return -1 !== XV && this.textures.splice(XV, 1), this.onTextureRemovedObservable.notifyObservers(VV), XV
      }
      removeFrameGraph(VV) {
        const XV = this.frameGraphs.indexOf(VV);
        return -1 !== XV && this.frameGraphs.splice(XV, 1), this.onFrameGraphRemovedObservable.notifyObservers(VV), XV
      }
      removeObjectRenderer(VV) {
        const XV = this.objectRenderers.indexOf(VV);
        return -1 !== XV && this.objectRenderers.splice(XV, 1), this.onObjectRendererRemovedObservable.notifyObservers(VV), XV
      }
      removePostProcess(VV) {
        const XV = this.postProcesses.indexOf(VV);
        return -1 !== XV && this.postProcesses.splice(XV, 1), this.onPostProcessRemovedObservable.notifyObservers(VV), XV
      }
      removeEffectLayer(VV) {
        const XV = this.effectLayers.indexOf(VV);
        return -1 !== XV && this.effectLayers.splice(XV, 1), this.onEffectLayerRemovedObservable.notifyObservers(VV), XV
      }
      addLight(VV) {
        if (!this._blockEntityCollection) {
          this.lights.push(VV), this.sortLightsByPriority(), VV.parent || VV._addToSceneRootNodes();
          for (const XV of this.meshes) - 1 === XV.lightSources.indexOf(VV) && (XV.lightSources.push(VV), XV._resyncLightSources());
          pV.b.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(VV)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(yV.c.CompareLightsPriority)
      }
      addCamera(VV) {
        this._blockEntityCollection || (this.cameras.push(VV), pV.b.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(VV)
        })), VV.parent || VV._addToSceneRootNodes())
      }
      addSkeleton(VV) {
        this._blockEntityCollection || (this.skeletons.push(VV), pV.b.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(VV)
        })))
      }
      addParticleSystem(VV) {
        this._blockEntityCollection || (this.uF.push(VV), pV.b.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(VV)
        })))
      }
      addAnimation(VV) {
        this._blockEntityCollection || this.animations.push(VV)
      }
      addAnimationGroup(VV) {
        this._blockEntityCollection || (this.animationGroups.push(VV), pV.b.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(VV)
        })))
      }
      addMultiMaterial(VV) {
        this._blockEntityCollection || (this.multiMaterials.push(VV), pV.b.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(VV)
        })))
      }
      addMaterial(VV) {
        this._blockEntityCollection || VV.xJ() === this && -1 !== VV._indexInSceneMaterialArray || (VV._indexInSceneMaterialArray = this.materials.length, this.materials.push(VV), pV.b.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(VV)
        })))
      }
      addMorphTargetManager(VV) {
        this._blockEntityCollection || this.morphTargetManagers.push(VV)
      }
      addGeometry(VV) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[VV.uniqueId] = this.geometries.length), this.geometries.push(VV))
      }
      addActionManager(VV) {
        this.actionManagers.push(VV)
      }
      addTexture(VV) {
        this._blockEntityCollection || (this.textures.push(VV), this.onNewTextureAddedObservable.notifyObservers(VV))
      }
      addFrameGraph(VV) {
        this.frameGraphs.push(VV), pV.b.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(VV)
        }))
      }
      addObjectRenderer(VV) {
        this.objectRenderers.push(VV), pV.b.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(VV)
        }))
      }
      addPostProcess(VV) {
        this._blockEntityCollection || (this.postProcesses.push(VV), pV.b.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(VV)
        })))
      }
      addEffectLayer(VV) {
        this._blockEntityCollection || (this.effectLayers.push(VV), pV.b.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(VV)
        })))
      }
      switchActiveCamera(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = VV, XV && VV.attachControl())
      }
      setActiveCameraById(VV) {
        const XV = this.getCameraById(VV);
        return XV ? (this.activeCamera = XV, XV) : null
      }
      setActiveCameraByName(VV) {
        const XV = this.getCameraByName(VV);
        return XV ? (this.activeCamera = XV, XV) : null
      }
      getAnimationGroupByName(VV) {
        for (let XV = 0; XV < this.animationGroups.length; XV++)
          if (this.animationGroups[XV].name === VV) return this.animationGroups[XV];
        return null
      }
      _getMaterial(VV, XV) {
        for (let PV = 0; PV < this.materials.length; PV++) {
          const VV = this.materials[PV];
          if (XV(VV)) return VV
        }
        if (VV)
          for (let PV = 0; PV < this.multiMaterials.length; PV++) {
            const VV = this.multiMaterials[PV];
            if (XV(VV)) return VV
          }
        return null
      }
      getMaterialByUniqueID(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(VV, XV)
      }
      getMaterialByUniqueId(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(XV, (XV => XV.uniqueId === VV))
      }
      getMaterialById(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(XV, (XV => XV.id === VV))
      }
      getMaterialByName(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(XV, (XV => XV.name === VV))
      }
      getLastMaterialById(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let PV = this.materials.length - 1; PV >= 0; PV--)
          if (this.materials[PV].id === VV) return this.materials[PV];
        if (XV)
          for (let PV = this.multiMaterials.length - 1; PV >= 0; PV--)
            if (this.multiMaterials[PV].id === VV) return this.multiMaterials[PV];
        return null
      }
      getTextureByUniqueId(VV) {
        for (let XV = 0; XV < this.textures.length; XV++)
          if (this.textures[XV].uniqueId === VV) return this.textures[XV];
        return null
      }
      getTextureByName(VV) {
        for (let XV = 0; XV < this.textures.length; XV++)
          if (this.textures[XV].name === VV) return this.textures[XV];
        return null
      }
      getCameraById(VV) {
        for (let XV = 0; XV < this.cameras.length; XV++)
          if (this.cameras[XV].id === VV) return this.cameras[XV];
        return null
      }
      getCameraByUniqueId(VV) {
        for (let XV = 0; XV < this.cameras.length; XV++)
          if (this.cameras[XV].uniqueId === VV) return this.cameras[XV];
        return null
      }
      getCameraByName(VV) {
        for (let XV = 0; XV < this.cameras.length; XV++)
          if (this.cameras[XV].name === VV) return this.cameras[XV];
        return null
      }
      getBoneById(VV) {
        for (let XV = 0; XV < this.skeletons.length; XV++) {
          const PV = this.skeletons[XV];
          for (let XV = 0; XV < PV.bones.length; XV++)
            if (PV.bones[XV].id === VV) return PV.bones[XV]
        }
        return null
      }
      getBoneByName(VV) {
        for (let XV = 0; XV < this.skeletons.length; XV++) {
          const PV = this.skeletons[XV];
          for (let XV = 0; XV < PV.bones.length; XV++)
            if (PV.bones[XV].name === VV) return PV.bones[XV]
        }
        return null
      }
      getLightByName(VV) {
        for (let XV = 0; XV < this.lights.length; XV++)
          if (this.lights[XV].name === VV) return this.lights[XV];
        return null
      }
      getLightById(VV) {
        for (let XV = 0; XV < this.lights.length; XV++)
          if (this.lights[XV].id === VV) return this.lights[XV];
        return null
      }
      getLightByUniqueId(VV) {
        for (let XV = 0; XV < this.lights.length; XV++)
          if (this.lights[XV].uniqueId === VV) return this.lights[XV];
        return null
      }
      getParticleSystemById(VV) {
        for (let XV = 0; XV < this.uF.length; XV++)
          if (this.uF[XV].id === VV) return this.uF[XV];
        return null
      }
      getGeometryById(VV) {
        for (let XV = 0; XV < this.geometries.length; XV++)
          if (this.geometries[XV].id === VV) return this.geometries[XV];
        return null
      }
      _getGeometryByUniqueId(VV) {
        if (this._geometriesByUniqueId) {
          const XV = this._geometriesByUniqueId[VV];
          if (void 0 !== XV) return this.geometries[XV]
        } else
          for (let XV = 0; XV < this.geometries.length; XV++)
            if (this.geometries[XV].uniqueId === VV) return this.geometries[XV];
        return null
      }
      getFrameGraphByName(VV) {
        for (let XV = 0; XV < this.frameGraphs.length; XV++)
          if (this.frameGraphs[XV].name === VV) return this.frameGraphs[XV];
        return null
      }
      pushGeometry(VV, XV) {
        return !(!XV && this._getGeometryByUniqueId(VV.uniqueId)) && (this.addGeometry(VV), pV.b.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(VV)
        })), !0)
      }
      removeGeometry(VV) {
        let XV;
        if (this._geometriesByUniqueId) {
          if (XV = this._geometriesByUniqueId[VV.uniqueId], void 0 === XV) return !1
        } else if (XV = this.geometries.indexOf(VV), XV < 0) return !1;
        if (XV !== this.geometries.length - 1) {
          const VV = this.geometries[this.geometries.length - 1];
          VV && (this.geometries[XV] = VV, this._geometriesByUniqueId && (this._geometriesByUniqueId[VV.uniqueId] = XV))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[VV.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(VV), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(VV) {
        for (let XV = 0; XV < this.meshes.length; XV++)
          if (this.meshes[XV].id === VV) return this.meshes[XV];
        return null
      }
      getMeshesById(VV) {
        return this.meshes.filter((function(XV) {
          return XV.id === VV
        }))
      }
      getTransformNodeById(VV) {
        for (let XV = 0; XV < this.transformNodes.length; XV++)
          if (this.transformNodes[XV].id === VV) return this.transformNodes[XV];
        return null
      }
      getTransformNodeByUniqueId(VV) {
        for (let XV = 0; XV < this.transformNodes.length; XV++)
          if (this.transformNodes[XV].uniqueId === VV) return this.transformNodes[XV];
        return null
      }
      getTransformNodesById(VV) {
        return this.transformNodes.filter((function(XV) {
          return XV.id === VV
        }))
      }
      getMeshByUniqueId(VV) {
        for (let XV = 0; XV < this.meshes.length; XV++)
          if (this.meshes[XV].uniqueId === VV) return this.meshes[XV];
        return null
      }
      getLastMeshById(VV) {
        for (let XV = this.meshes.length - 1; XV >= 0; XV--)
          if (this.meshes[XV].id === VV) return this.meshes[XV];
        return null
      }
      getLastTransformNodeById(VV) {
        for (let XV = this.transformNodes.length - 1; XV >= 0; XV--)
          if (this.transformNodes[XV].id === VV) return this.transformNodes[XV];
        return null
      }
      getLastEntryById(VV) {
        let XV;
        for (XV = this.meshes.length - 1; XV >= 0; XV--)
          if (this.meshes[XV].id === VV) return this.meshes[XV];
        for (XV = this.transformNodes.length - 1; XV >= 0; XV--)
          if (this.transformNodes[XV].id === VV) return this.transformNodes[XV];
        for (XV = this.cameras.length - 1; XV >= 0; XV--)
          if (this.cameras[XV].id === VV) return this.cameras[XV];
        for (XV = this.lights.length - 1; XV >= 0; XV--)
          if (this.lights[XV].id === VV) return this.lights[XV];
        for (XV = this.skeletons.length - 1; XV >= 0; XV--) {
          const PV = this.skeletons[XV];
          for (let XV = PV.bones.length - 1; XV >= 0; XV--)
            if (PV.bones[XV].id === VV) return PV.bones[XV]
        }
        return null
      }
      getNodeById(VV) {
        const XV = this.getMeshById(VV);
        if (XV) return XV;
        const PV = this.getTransformNodeById(VV);
        if (PV) return PV;
        const tV = this.getLightById(VV);
        if (tV) return tV;
        const pV = this.getCameraById(VV);
        if (pV) return pV;
        const fV = this.getBoneById(VV);
        return fV || null
      }
      getNodeByName(VV) {
        const XV = this.getMeshByName(VV);
        if (XV) return XV;
        const PV = this.getTransformNodeByName(VV);
        if (PV) return PV;
        const tV = this.getLightByName(VV);
        if (tV) return tV;
        const pV = this.getCameraByName(VV);
        if (pV) return pV;
        const fV = this.getBoneByName(VV);
        return fV || null
      }
      getMeshByName(VV) {
        for (let XV = 0; XV < this.meshes.length; XV++)
          if (this.meshes[XV].name === VV) return this.meshes[XV];
        return null
      }
      getTransformNodeByName(VV) {
        for (let XV = 0; XV < this.transformNodes.length; XV++)
          if (this.transformNodes[XV].name === VV) return this.transformNodes[XV];
        return null
      }
      getLastSkeletonById(VV) {
        for (let XV = this.skeletons.length - 1; XV >= 0; XV--)
          if (this.skeletons[XV].id === VV) return this.skeletons[XV];
        return null
      }
      getSkeletonByUniqueId(VV) {
        for (let XV = 0; XV < this.skeletons.length; XV++)
          if (this.skeletons[XV].uniqueId === VV) return this.skeletons[XV];
        return null
      }
      getSkeletonById(VV) {
        for (let XV = 0; XV < this.skeletons.length; XV++)
          if (this.skeletons[XV].id === VV) return this.skeletons[XV];
        return null
      }
      getSkeletonByName(VV) {
        for (let XV = 0; XV < this.skeletons.length; XV++)
          if (this.skeletons[XV].name === VV) return this.skeletons[XV];
        return null
      }
      getMorphTargetManagerById(VV) {
        for (let XV = 0; XV < this.morphTargetManagers.length; XV++)
          if (this.morphTargetManagers[XV].uniqueId === VV) return this.morphTargetManagers[XV];
        return null
      }
      getMorphTargetById(VV) {
        for (let XV = 0; XV < this.morphTargetManagers.length; ++XV) {
          const PV = this.morphTargetManagers[XV];
          for (let XV = 0; XV < PV.numTargets; ++XV) {
            const tV = PV.getTarget(XV);
            if (tV.id === VV) return tV
          }
        }
        return null
      }
      getMorphTargetByName(VV) {
        for (let XV = 0; XV < this.morphTargetManagers.length; ++XV) {
          const PV = this.morphTargetManagers[XV];
          for (let XV = 0; XV < PV.numTargets; ++XV) {
            const tV = PV.getTarget(XV);
            if (tV.name === VV) return tV
          }
        }
        return null
      }
      getPostProcessByName(VV) {
        for (let XV = 0; XV < this.postProcesses.length; ++XV) {
          const PV = this.postProcesses[XV];
          if (PV.name === VV) return PV
        }
        return null
      }
      isActiveMesh(VV) {
        return -1 !== this._activeMeshes.indexOf(VV)
      }
      get uid() {
        return this._uid || (this._uid = tV.i.RandomId()), this._uid
      }
      addExternalData(VV, XV) {
        return this._externalData || (this._externalData = new gV), this._externalData.add(VV, XV)
      }
      getExternalData(VV) {
        return this._externalData ? this._externalData.get(VV) : null
      }
      getOrAddExternalDataWithFactory(VV, XV) {
        return this._externalData || (this._externalData = new gV), this._externalData.getOrAddWithFactory(VV, XV)
      }
      removeExternalData(VV) {
        return this._externalData.remove(VV)
      }
      _evaluateSubMesh(VV, XV, PV, tV) {
        if (tV || VV.isInFrustum(this._frustumPlanes)) {
          for (let tV = 0, pV = this._evaluateSubMeshStage; tV < pV.length; tV++) {
            pV[tV].action(XV, VV)
          }
          const PV = VV.NL();
          null !== PV && void 0 !== PV && (PV.hasRenderTargetTextures && null != PV.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(PV) && (this._processedMaterials.push(PV), this._materialsRenderTargets.concatWithNoDuplicate(PV.getRenderTargetTextures())), this._renderingManager.dispatch(VV, XV, PV))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(VV) {
        this._preventFreeActiveMeshesAndRenderingGroups !== VV && (VV && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = VV)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let VV = 0; VV < this.activeCameras.length; VV++) {
            const XV = this.activeCameras[VV];
            XV && XV._activeMeshes && XV._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let VV = 0; VV < this.textures.length; VV++) {
            const XV = this.textures[VV];
            XV && XV.renderList && XV.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const IV = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const VV of IV) VV.objectRenderer._freezeActiveMeshes(tV);
          return this._freezeActiveMeshesCancel = (0, pV.f)((() => {
            let VV = !0,
              XV = !0;
            for (const PV of IV) VV && (VV = PV.objectRenderer._isFrozen), XV && (XV = null !== PV.objectRenderer._freezeActiveMeshesCancel);
            if (VV) return !0;
            if (!XV) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = fV, this._skipEvaluateActiveMeshesCompletely = VV, XV?.()
          }), ((VV, XV) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), XV) {
              const XV = "Scene: Timeout while waiting for meshes to be frozen.";
              PV ? PV(XV) : (VP.d.Error(XV), VV && VP.d.Error(VV))
            } else {
              const XV = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              PV ? PV(XV) : (VP.d.Error(XV), VV && (VP.d.Error(VV), VV.stack && VP.d.Error(VV.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = fV, this._skipEvaluateActiveMeshesCompletely = VV, tV)
              for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._freeze();
            XV && XV()
          } else PV && PV("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let VV = 0; VV < this.meshes.length; VV++) {
          const XV = this.meshes[VV];
          XV._internalAbstractMeshDataInfo && (XV._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const VV = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const XV of VV) XV.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(VV) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => VV.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const VV = this._activeMeshes.length;
            for (let XV = 0; XV < VV; XV++) {
              this._activeMeshes.data[XV].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const VV = this._activeParticleSystems.length;
            for (let XV = 0; XV < VV; XV++) this._activeParticleSystems.data[XV].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let pV = 0, fV = this._beforeEvaluateActiveMeshStage; pV < fV.length; pV++) {
          fV[pV].action()
        }
        const VV = this.getActiveMeshCandidates(),
          XV = VV.length,
          PV = JV.d.Enabled,
          tV = this.customLODSelector;
        for (let pV = 0; pV < XV; pV++) {
          const XV = VV.data[pV],
            fV = !tV && !XV.mJ && !XV._internalMeshDataInfo?._LODLevels.length;
          let IV, SV;
          if ((fV || (IV = XV._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), IV ? IV[1] = -1 : (IV = [XV, -1], XV._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, IV))), !XV.isBlocked) && (PV && this._totalVertices.addCount(XV.getTotalVertices(), !1), XV.isReady() && XV.isEnabled() && !XV.Ec.hasAZeroComponent)) {
            if (XV.computeWorldMatrix(), XV.actionManager && XV.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(XV), fV) SV = XV;
            else if (SV = tV ? tV(XV, this.activeCamera) : XV.getLOD(this.activeCamera), IV[0] = SV, IV[1] = this._frameId, void 0 === SV || null === SV) continue;
            if (SV !== XV && 0 !== SV.billboardMode && SV.computeWorldMatrix(), XV._preActivate(), XV.isVisible && XV.visibility > 0 && 0 !== (XV.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || XV.oL || XV.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(XV), this.activeCamera._activeMeshes.push(XV), SV !== XV && SV._activate(this._renderId, !1);
              for (let VV = 0, PV = this._preActiveMeshStage; VV < PV.length; VV++) {
                PV[VV].action(XV)
              }
              XV._activate(this._renderId, !1) && (XV.mJ ? XV._internalAbstractMeshDataInfo._actAsRegularMesh && (SV = XV) : SV._internalAbstractMeshDataInfo._onlyForInstances = !1, SV._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(XV, SV)), XV._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let VV = 0; VV < this.uF.length; VV++) {
            const XV = this.uF[VV];
            if (!XV.isStarted() || !XV.emitter) continue;
            const PV = XV.emitter;
            PV.position && !PV.isEnabled() || (this._activeParticleSystems.push(XV), XV.animate(), this._renderingManager.dispatchParticles(XV))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(VV) {
        this._skeletonsEnabled && VV.skeleton && (this._activeSkeletons.pushNoDuplicate(VV.skeleton) && (VV.skeleton.prepare(), this._activeBones.addCount(VV.skeleton.bones.length, !1)), VV.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(VV) && this.frameGraph && VV.applySkeleton(VV.skeleton))
      }
      _activeMesh(VV, XV) {
        this._prepareSkeleton(XV);
        let PV = VV.NgV || VV.mJ || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || XV.oL;
        if (XV && XV.YF && XV.YF.length > 0) {
          const tV = this.getActiveSubMeshCandidates(XV),
            pV = tV.length;
          PV = PV || 1 === pV;
          for (let fV = 0; fV < pV; fV++) {
            const pV = tV.data[fV];
            this._evaluateSubMesh(pV, XV, VV, PV)
          }
        }
      }
      updateTransformMatrix(VV) {
        const XV = this.activeCamera;
        if (XV)
          if (XV._renderingMultiview) {
            const PV = XV._rigCameras[0],
              tV = XV._rigCameras[1];
            this.setTransformMatrix(PV.getViewMatrix(), PV.getProjectionMatrix(VV), tV.getViewMatrix(), tV.getProjectionMatrix(VV))
          } else this.setTransformMatrix(XV.getViewMatrix(), XV.getProjectionMatrix(VV))
      }
      _bindFrameBuffer(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (VV && VV._multiviewTexture ? VV._multiviewTexture._bindFrameBuffer() : VV && VV.outputRenderTarget ? VV.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), XV && this._clearFrameBuffer(VV)
      }
      _clearFrameBuffer(VV) {
        if (VV && VV._multiviewTexture);
        else if (VV && VV.outputRenderTarget && !VV._renderingMultiview) {
          const XV = VV.outputRenderTarget;
          XV.onClearObservable.hasObservers() ? XV.onClearObservable.notifyObservers(this._engine) : XV.skipInitialClear || VV.isRightCamera || (this.autoClear && this._engine.clear(XV.clearColor || this._clearColor, !XV._cleared, !0, !0), XV._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (VV && VV._skipRendering) return;
        const pV = this._engine;
        if (this._activeCamera = VV, !this.activeCamera) throw new Error("Active camera not set");
        if (pV.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && PV) {
          let XV = !0;
          VV._renderingMultiview && VV.outputRenderTarget && (XV = VV.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, VV.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), VV._renderingMultiview && VV.outputRenderTarget && (VV.outputRenderTarget.skipInitialClear = XV)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = VV.outputRenderTarget?.renderPassId ?? VV.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let tV = 0; tV < this._softwareSkinnedMeshes.length; tV++) {
          const VV = this._softwareSkinnedMeshes.data[tV];
          VV.applySkeleton(VV.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), VV.customRenderTargets && VV.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(VV.customRenderTargets), XV && XV.customRenderTargets && XV.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(XV.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let tV = 0, SV = this._gatherActiveCameraRenderTargetsStage; tV < SV.length; tV++) {
          SV[tV].action(this._renderTargets)
        }
        let fV = !1;
        if (this.renderTargetsEnabled) {
          let VV;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            tV.i.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const XV = this.getBoundingBoxRenderer?.();
            for (let PV = 0; PV < this._renderTargets.length; PV++) {
              const tV = this._renderTargets.data[PV];
              if (tV._shouldRender()) {
                this._renderId++;
                const PV = tV.activeCamera && tV.activeCamera !== this.activeCamera;
                XV && !VV && (VV = XV.renderList.length > 0 ? XV.renderList.data.slice() : [], VV.length = XV.renderList.length), tV.render(PV, this.dumpNextRenderTargets), fV = !0
              }
            }
            XV && VV && (XV.renderList.data = VV, XV.renderList.length = VV.length), tV.i.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const XV = this.getBoundingBoxRenderer?.();
            XV && !VV && (VV = XV.renderList.length > 0 ? XV.renderList.data.slice() : [], VV.length = XV.renderList.length);
            for (let VV = 0, PV = this._cameraDrawRenderTargetStage; VV < PV.length; VV++) {
              fV = PV[VV].action(this.activeCamera) || fV
            }
            XV && VV && (XV.renderList.data = VV, XV.renderList.length = VV.length)
          }
          this._intermediateRendering = !1
        }
        fV && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || VV._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let tV = 0, SV = this._beforeCameraDrawStage; tV < SV.length; tV++) {
          SV[tV].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const IV = pV.snapshotRendering && 1 === pV.snapshotRenderingMode;
        IV && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !IV), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let tV = 0, SV = this._afterCameraDrawStage; tV < SV.length; tV++) {
          SV[tV].action(this.activeCamera)
        }
        if (this.postProcessManager && !VV._multiviewTexture) {
          const XV = VV.outputRenderTarget ? VV.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(VV.isIntermediate, XV)
        }
        for (let tV = 0, SV = this._afterCameraPostProcessStage; tV < SV.length; tV++) {
          SV[tV].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === VV.cameraRigMode || VV._renderingMultiview) return VV._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(VV, void 0, XV), void this.onAfterRenderCameraObservable.notifyObservers(VV);
        if (VV._useMultiviewToSingleView) this._renderMultiviewToSingleView(VV);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(VV);
          for (let XV = 0; XV < VV._rigCameras.length; XV++) this._renderForCamera(VV._rigCameras[XV], VV)
        }
        this._activeCamera = VV, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(VV)
      }
      _checkIntersections() {
        for (let VV = 0; VV < this._meshesForIntersections.length; VV++) {
          const XV = this._meshesForIntersections.data[VV];
          if (XV.actionManager)
            for (let VV = 0; XV.actionManager && VV < XV.actionManager.actions.length; VV++) {
              const PV = XV.actionManager.actions[VV];
              if (12 === PV.trigger || 13 === PV.trigger) {
                const VV = PV.getTriggerParameter(),
                  tV = VV.mesh ? VV.mesh : VV,
                  pV = tV.hgV(XV, VV.usePreciseIntersection),
                  fV = XV._intersectionsInProgress.indexOf(tV);
                pV && -1 === fV ? 12 === PV.trigger ? (PV._executeCurrent(LV.CreateNew(XV, void 0, tV)), XV._intersectionsInProgress.push(tV)) : 13 === PV.trigger && XV._intersectionsInProgress.push(tV) : !pV && fV > -1 && (13 === PV.trigger && PV._executeCurrent(LV.CreateNew(XV, void 0, tV)), XV.actionManager.hasSpecificTrigger(13, (VV => {
                  const XV = VV.mesh ? VV.mesh : VV;
                  return tV === XV
                })) && 13 !== PV.trigger || XV._intersectionsInProgress.splice(fV, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(VV) {}
      _animate(VV) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let VV = Math.max(fP.MinDeltaTime, Math.min(this._engine.getDeltaTime(), fP.MaxDeltaTime)) + this._timeAccumulator;
          const XV = this._engine.getTimeStep(),
            PV = 1e3 / XV / 1e3;
          let tV = 0;
          const pV = this._engine.getLockstepMaxSteps();
          let fV = Math.floor(VV / XV);
          for (fV = Math.min(fV, pV); VV > 0 && tV < fV;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = XV * PV, this._animate(XV), this.onAfterAnimationsObservable.notifyObservers(this), this.WH && this._advancePhysicsEngineStep(XV), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, tV++, VV -= XV;
          this._timeAccumulator = VV < 0 ? 0 : VV
        } else {
          const VV = this.useConstantAnimationDeltaTime ? 16 : Math.max(fP.MinDeltaTime, Math.min(this._engine.getDeltaTime(), fP.MaxDeltaTime));
          this._animationRatio = .06 * VV, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.WH && this._advancePhysicsEngineStep(VV)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(VV) {
        if (VV?.outputRenderTarget && !VV?.isRigCamera && (VV.outputRenderTarget._cleared = !1), VV?.rigCameras?.length)
          for (let XV = 0; XV < VV.rigCameras.length; ++XV) {
            const PV = VV.rigCameras[XV].outputRenderTarget;
            PV && (PV._cleared = !1)
          }
      }
      resetDrawCache(VV) {
        if (this.meshes)
          for (const XV of this.meshes) XV.resetDrawCache(VV)
      }
      _renderWithFrameGraph() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          XV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, VV)
          for (const PV of this.cameras)
            if (PV.update(), 0 !== PV.cameraRigMode)
              for (let VV = 0; VV < PV._rigCameras.length; VV++) PV._rigCameras[VV].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(XV)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(VV) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const XV = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), tV.i.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let VV = 0; VV < this._renderTargets.length; VV++) {
            const PV = this._renderTargets.data[VV],
              tV = PV.activeCamera || XV;
            this._renderRenderTarget(PV, tV, !0, this.dumpNextRenderTargets)
          }
          tV.i.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let PV = 0, tV = this._beforeClearStage; PV < tV.length; PV++) {
          tV[PV].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const XV = this.getActiveMeshCandidates(),
            PV = XV.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let VV = 0; VV < PV; VV++) {
                const PV = XV.data[VV];
                PV._internalAbstractMeshDataInfo._wasActiveLastFrame && PV.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const VV = this._activeParticleSystems.length;
              for (let XV = 0; XV < VV; XV++) this._activeParticleSystems.data[XV].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let tV = 0; tV < PV; tV++) {
              const PV = XV.data[tV];
              PV._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, PV.isBlocked || (this._totalVertices.addCount(PV.getTotalVertices(), !1), PV.isReady() && PV.isEnabled() && !PV.Ec.hasAZeroComponent && (PV.computeWorldMatrix(VV), PV.actionManager && PV.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(PV)))
            }
            if (this.particlesEnabled)
              for (let VV = 0; VV < this.uF.length; VV++) {
                const XV = this.uF[VV];
                if (!XV.isStarted() || !XV.emitter) continue;
                const PV = XV.emitter;
                PV.position && !PV.isEnabled() || (this._activeParticleSystems.push(XV), XV.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, VV._shouldRender()) {
          if (this._renderId++, this.activeCamera = XV, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), VV.render(PV, tV)
        }
        this._intermediateRendering = !1
      }
      render() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.WK) return;
        const PV = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(VV, XV)
        } finally {
          this._renderingMeshEvaluationDepth = PV
        }
      }
      _renderFrame(VV, XV) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), wV.b.xJ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const PV of this.activeCameras) this._checkCameraRenderTarget(PV);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), XV || this.animate();
        for (let PV = 0, tV = this._beforeCameraUpdateStage; PV < tV.length; PV++) {
          tV[PV].action()
        }
        if (VV)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let PV = 0; PV < this.activeCameras.length; PV++) {
              const VV = this.activeCameras[PV];
              if (VV.update(), 0 !== VV.cameraRigMode)
                for (let XV = 0; XV < VV._rigCameras.length; XV++) VV._rigCameras[XV].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let PV = 0; PV < this.activeCamera._rigCameras.length; PV++) this.activeCamera._rigCameras[PV].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(VV, XV);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const VV = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            tV.i.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let XV = 0; XV < this.customRenderTargets.length; XV++) {
              const PV = this.customRenderTargets[XV],
                tV = PV.activeCamera || this.activeCamera;
              this._renderRenderTarget(PV, tV, VV !== tV, this.dumpNextRenderTargets)
            }
            tV.i.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = VV?.renderPassId ?? 0, this.activeCamera = VV, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let XV = 0, PV = this._beforeClearStage; XV < PV.length; XV++) {
            PV[XV].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let XV = 0, PV = this._gatherRenderTargetsStage; XV < PV.length; XV++) {
            PV[XV].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let XV = 0; XV < this.activeCameras.length; XV++) this._processSubCameras(this.activeCameras[XV], XV > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let PV = 0, tV = this._afterRenderStage; PV < tV.length; PV++) {
          tV[PV].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let VV = 0; VV < this._toBeDisposed.length; VV++) {
            const XV = this._toBeDisposed[VV];
            XV && XV.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let VV = 0; VV < this.materials.length; VV++) this.materials[VV].freeze()
      }
      unfreezeMaterials() {
        for (let VV = 0; VV < this.materials.length; VV++) this.materials[VV].unfreeze()
      }
      dispose() {
        if (this.WK) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, UV.d)(this.stopAllAnimations)) {
          for (const VV of this._activeAnimatables) VV.onAnimationEndObservable.clear(), VV.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const VV = this._activeRequests.slice();
        for (const fV of VV) fV.abort();
        this._activeRequests.length = 0;
        try {
          this.HJ.notifyObservers(this)
        } catch (pV) {
          VP.d.Error("An error occurred while calling onDisposeObservable!", pV)
        }
        this.detachControl();
        const XV = this._engine.getInputElement?.();
        if (XV)
          for (let fV = 0; fV < this.cameras.length; fV++) this.cameras[fV].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (VV => VV.dispose(!0))), this._disposeList(this.transformNodes, (VV => VV.dispose(!0)));
        const PV = this.cameras;
        this._disposeList(PV), this._disposeList(this.uF), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let tV = this._engine.scenes.indexOf(this);
        if (tV > -1 && this._engine.scenes.splice(tV, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, wV.g)(), YV.c._LastCreatedScene === this) {
          YV.c._LastCreatedScene = null;
          let VV = YV.c.Instances.length - 1;
          for (; VV >= 0;) {
            const XV = YV.c.Instances[VV];
            if (XV.scenes.length > 0) {
              YV.c._LastCreatedScene = XV.scenes[this._engine.scenes.length - 1];
              break
            }
            VV--
          }
        }
        tV = this._engine._virtualScenes.indexOf(this), tV > -1 && this._engine._virtualScenes.splice(tV, 1), this._engine.wipeCaches(!0), this.HJ.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(VV, XV) {
        const PV = VV.slice(0);
        XV = XV ?? (VV => VV.dispose());
        for (const tV of PV) XV(tV);
        VV.length = 0
      }
      get WK() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let VV = 0; VV < this.meshes.length; VV++) {
          const XV = this.meshes[VV].geometry;
          XV && XV.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const VV of this.textures) {
          VV._buffer && (VV._buffer = null)
        }
      }
      getWorldExtends(VV) {
        const XV = new ZV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          PV = new ZV.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        VV = VV || (() => !0);
        const tV = this.meshes.filter(VV);
        for (const pV of tV) {
          if (pV.computeWorldMatrix(!0), !pV.YF || 0 === pV.YF.length || pV.infiniteDistance) continue;
          const VV = pV.oR(),
            tV = VV.boundingBox.minimumWorld,
            fV = VV.boundingBox.maximumWorld;
          ZV.o.CheckExtends(tV, XV, PV), ZV.o.CheckExtends(fV, XV, PV)
        }
        return XV.x === Number.MAX_VALUE ? {
          min: ZV.o.Zero(),
          max: ZV.o.Zero()
        } : {
          min: XV,
          max: PV
        }
      }
      createPickingRay(VV, XV, PV, tV) {
        throw (0, UV.l)("Ray")
      }
      createPickingRayToRef(VV, XV, PV, tV, pV) {
        throw (0, UV.l)("Ray")
      }
      createPickingRayInCameraSpace(VV, XV, PV) {
        throw (0, UV.l)("Ray")
      }
      createPickingRayInCameraSpaceToRef(VV, XV, PV, tV) {
        throw (0, UV.l)("Ray")
      }
      sk(VV, XV, PV, tV, pV, fV) {
        const IV = (0, UV.l)("Ray", !0);
        return IV && VP.d.Warn(IV), new kV.d
      }
      pickWithBoundingInfo(VV, XV, PV, tV, pV) {
        const fV = (0, UV.l)("Ray", !0);
        return fV && VP.d.Warn(fV), new kV.d
      }
      pickWithRay(VV, XV, PV, tV) {
        throw (0, UV.l)("Ray")
      }
      multiPick(VV, XV, PV, tV, pV) {
        throw (0, UV.l)("Ray")
      }
      multiPickWithRay(VV, XV, PV) {
        throw (0, UV.l)("Ray")
      }
      setPointerOverMesh(VV, XV, PV) {
        this._inputManager.setPointerOverMesh(VV, XV, PV)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const VV of this.geometries) VV._rebuild();
        for (const VV of this.meshes) VV._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const VV of this._components) VV.rebuild();
        for (const VV of this.uF) VV.rebuild();
        if (this.spriteManagers)
          for (const VV of this.spriteManagers) VV.rebuild()
      }
      _rebuildTextures() {
        for (const VV of this.textures) VV._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(VV, XV, PV) {
        if (void 0 === XV) return VV;
        const tV = [];
        for (const pV in VV) {
          const fV = VV[pV];
          jV.b && jV.b.MatchesQuery(fV, XV) && (!PV || PV(fV)) && tV.push(fV)
        }
        return tV
      }
      getMeshesByTags(VV, XV) {
        return this._getByTags(this.meshes, VV, XV)
      }
      getCamerasByTags(VV, XV) {
        return this._getByTags(this.cameras, VV, XV)
      }
      getLightsByTags(VV, XV) {
        return this._getByTags(this.lights, VV, XV)
      }
      getMaterialByTags(VV, XV) {
        return this._getByTags(this.materials, VV, XV).concat(this._getByTags(this.multiMaterials, VV, XV))
      }
      getTransformNodesByTags(VV, XV) {
        return this._getByTags(this.transformNodes, VV, XV)
      }
      setRenderingOrder(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(VV, XV, PV, tV)
      }
      setRenderingAutoClearDepthStencil(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(VV, XV, PV, tV)
      }
      getAutoClearDepthStencilSetup(VV) {
        return this._renderingManager.getAutoClearDepthStencilSetup(VV)
      }
      _forceBlockMaterialDirtyMechanism(VV) {
        this._blockMaterialDirtyMechanism = VV
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(VV) {
        this._blockMaterialDirtyMechanism !== VV && (this._blockMaterialDirtyMechanism = VV, VV || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(VV, XV) {
        if (!this._blockMaterialDirtyMechanism)
          for (const PV of this.materials) XV && !XV(PV) || PV.NtV(VV)
      }
      _loadFile(VV, XV, PV, tV, pV, fV, IV) {
        const SV = (0, AV.n)(VV, XV, PV, tV ? this.offlineProvider : void 0, pV, fV, IV);
        return this._activeRequests.push(SV), SV.onCompleteObservable.add((VV => {
          this._activeRequests.splice(this._activeRequests.indexOf(VV), 1)
        })), SV
      }
      async _loadFileAsync(VV, XV, PV, tV, pV) {
        return await new Promise(((fV, IV) => {
          this._loadFile(VV, (VV => {
            fV(VV)
          }), XV, PV, tV, ((VV, XV) => {
            IV(XV)
          }), pV)
        }))
      }
      async _loadDelayedFileAsync(VV, XV, PV) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const tV = `${VV}|${XV?"binary":"string"}`;
        let pV = this._delayedFileRequests.get(tV);
        if (!pV) {
          pV = XV ? this._loadFileAsync(VV, void 0, PV, !0) : this._loadFileAsync(VV, void 0, PV, !1);
          const fV = pV;
          (async () => {
            try {
              await fV
            } catch {}
            this._delayedFileRequests?.delete(tV)
          })(), this._delayedFileRequests.set(tV, pV)
        }
        return await pV
      }
      _requestFile(VV, XV, PV, tV, pV, fV, IV) {
        const SV = (0, AV.u)(VV, XV, PV, tV ? this.offlineProvider : void 0, pV, fV, IV);
        return this._activeRequests.push(SV), SV.onCompleteObservable.add((VV => {
          this._activeRequests.splice(this._activeRequests.indexOf(VV), 1)
        })), SV
      }
      async _requestFileAsync(VV, XV, PV, tV, pV) {
        return await new Promise(((fV, IV) => {
          this._requestFile(VV, (VV => {
            fV(VV)
          }), XV, PV, tV, (VV => {
            IV(VV)
          }), pV)
        }))
      }
      _readFile(VV, XV, PV, tV, pV) {
        const fV = (0, AV.p)(VV, XV, PV, tV, pV);
        return this._activeRequests.push(fV), fV.onCompleteObservable.add((VV => {
          this._activeRequests.splice(this._activeRequests.indexOf(VV), 1)
        })), fV
      }
      async _readFileAsync(VV, XV, PV) {
        return await new Promise(((tV, pV) => {
          this._readFile(VV, (VV => {
            tV(VV)
          }), XV, PV, (VV => {
            pV(VV)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, UV.l)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(VV) {
        return this.setActiveCameraById(VV)
      }
      getMaterialByID(VV) {
        return this.getMaterialById(VV)
      }
      getLastMaterialByID(VV) {
        return this.getLastMaterialById(VV)
      }
      getTextureByUniqueID(VV) {
        return this.getTextureByUniqueId(VV)
      }
      getCameraByID(VV) {
        return this.getCameraById(VV)
      }
      getCameraByUniqueID(VV) {
        return this.getCameraByUniqueId(VV)
      }
      getBoneByID(VV) {
        return this.getBoneById(VV)
      }
      getLightByID(VV) {
        return this.getLightById(VV)
      }
      getLightByUniqueID(VV) {
        return this.getLightByUniqueId(VV)
      }
      getParticleSystemByID(VV) {
        return this.getParticleSystemById(VV)
      }
      getGeometryByID(VV) {
        return this.getGeometryById(VV)
      }
      getMeshByID(VV) {
        return this.getMeshById(VV)
      }
      getMeshByUniqueID(VV) {
        return this.getMeshByUniqueId(VV)
      }
      getLastMeshByID(VV) {
        return this.getLastMeshById(VV)
      }
      getMeshesByID(VV) {
        return this.getMeshesById(VV)
      }
      getTransformNodeByID(VV) {
        return this.getTransformNodeById(VV)
      }
      getTransformNodeByUniqueID(VV) {
        return this.getTransformNodeByUniqueId(VV)
      }
      getTransformNodesByID(VV) {
        return this.getTransformNodesById(VV)
      }
      getNodeByID(VV) {
        return this.getNodeById(VV)
      }
      getLastEntryByID(VV) {
        return this.getLastEntryById(VV)
      }
      getLastSkeletonByID(VV) {
        return this.getLastSkeletonById(VV)
      }
    }
    fP.FOGMODE_NONE = 0, fP.FOGMODE_EXP = 1, fP.FOGMODE_EXP2 = 2, fP.FOGMODE_LINEAR = 3, fP.MinDeltaTime = 1, fP.MaxDeltaTime = 1e3, fP._OriginalDefaultMaterialFactory = fP.DefaultMaterialFactory;
    let IP = !1;

    function SP() {
      IP || (IP = !0, (0, XP.g)("BABYLON.Scene", fP))
    }(mV = fP.prototype).sortActiveAnimatables ?? (mV.sortActiveAnimatables = (0, UV.j)("Scene", "sortActiveAnimatables")), (VX = fP.prototype).beginWeightedAnimation ?? (VX.beginWeightedAnimation = (0, UV.j)("Scene", "beginWeightedAnimation")), (XX = fP.prototype).beginAnimation ?? (XX.beginAnimation = (0, UV.j)("Scene", "beginAnimation")), (PX = fP.prototype).beginHierarchyAnimation ?? (PX.beginHierarchyAnimation = (0, UV.j)("Scene", "beginHierarchyAnimation")), (tX = fP.prototype).beginDirectAnimation ?? (tX.beginDirectAnimation = (0, UV.j)("Scene", "beginDirectAnimation")), (pX = fP.prototype).beginDirectHierarchyAnimation ?? (pX.beginDirectHierarchyAnimation = (0, UV.j)("Scene", "beginDirectHierarchyAnimation")), (fX = fP.prototype).getAnimatableByTarget ?? (fX.getAnimatableByTarget = (0, UV.j)("Scene", "getAnimatableByTarget")), (IX = fP.prototype).getAllAnimatablesByTarget ?? (IX.getAllAnimatablesByTarget = (0, UV.j)("Scene", "getAllAnimatablesByTarget")), (SX = fP.prototype).stopAllAnimations ?? (SX.stopAllAnimations = (0, UV.j)("Scene", "stopAllAnimations")), (gX = fP.prototype).getSoundByName ?? (gX.getSoundByName = (0, UV.j)("Scene", "getSoundByName")), (jX = fP.prototype).createOrUpdateSelectionOctree ?? (jX.createOrUpdateSelectionOctree = (0, UV.j)("Scene", "createOrUpdateSelectionOctree")), (ZX = fP.prototype).createDefaultLight ?? (ZX.createDefaultLight = (0, UV.j)("Scene", "createDefaultLight")), (cX = fP.prototype).createDefaultCamera ?? (cX.createDefaultCamera = (0, UV.j)("Scene", "createDefaultCamera")), (bX = fP.prototype).createDefaultCameraOrLight ?? (bX.createDefaultCameraOrLight = (0, UV.j)("Scene", "createDefaultCameraOrLight")), (kX = fP.prototype).createDefaultSkybox ?? (kX.createDefaultSkybox = (0, UV.j)("Scene", "createDefaultSkybox")), (LX = fP.prototype).createDefaultEnvironment ?? (LX.createDefaultEnvironment = (0, UV.j)("Scene", "createDefaultEnvironment")), (TX = fP.prototype).createDefaultVRExperience ?? (TX.createDefaultVRExperience = (0, UV.j)("Scene", "createDefaultVRExperience")), (wX = fP.prototype).createDefaultXRExperienceAsync ?? (wX.createDefaultXRExperienceAsync = (0, UV.j)("Scene", "createDefaultXRExperienceAsync")), (nX = fP.prototype).getGlowLayerByName ?? (nX.getGlowLayerByName = (0, UV.j)("Scene", "getGlowLayerByName")), (eX = fP.prototype).getHighlightLayerByName ?? (eX.getHighlightLayerByName = (0, UV.j)("Scene", "getHighlightLayerByName")), (sX = fP.prototype).getSelectionOutlineLayerByName ?? (sX.getSelectionOutlineLayerByName = (0, UV.j)("Scene", "getSelectionOutlineLayerByName")), (YX = fP.prototype).removeLensFlareSystem ?? (YX.removeLensFlareSystem = (0, UV.j)("Scene", "removeLensFlareSystem")), (UX = fP.prototype).addLensFlareSystem ?? (UX.addLensFlareSystem = (0, UV.j)("Scene", "addLensFlareSystem")), (CX = fP.prototype).getLensFlareSystemByName ?? (CX.getLensFlareSystemByName = (0, UV.j)("Scene", "getLensFlareSystemByName")), (lX = fP.prototype).getLensFlareSystemByID ?? (lX.getLensFlareSystemByID = (0, UV.j)("Scene", "getLensFlareSystemByID")), (EX = fP.prototype).getLensFlareSystemById ?? (EX.getLensFlareSystemById = (0, UV.j)("Scene", "getLensFlareSystemById")), (OX = fP.prototype).getPhysicsEngine ?? (OX.getPhysicsEngine = (0, UV.j)("Scene", "getPhysicsEngine")), (FX = fP.prototype).enablePhysics ?? (FX.enablePhysics = (0, UV.j)("Scene", "enablePhysics")), (KX = fP.prototype).disablePhysicsEngine ?? (KX.disablePhysicsEngine = (0, UV.j)("Scene", "disablePhysicsEngine")), (rX = fP.prototype).isPhysicsEnabled ?? (rX.isPhysicsEnabled = (0, UV.j)("Scene", "isPhysicsEnabled")), (WX = fP.prototype).deleteCompoundImpostor ?? (WX.deleteCompoundImpostor = (0, UV.j)("Scene", "deleteCompoundImpostor")), (dX = fP.prototype).removeReflectionProbe ?? (dX.removeReflectionProbe = (0, UV.j)("Scene", "removeReflectionProbe")), (aX = fP.prototype).addReflectionProbe ?? (aX.addReflectionProbe = (0, UV.j)("Scene", "addReflectionProbe")), (iX = fP.prototype).getBoundingBoxRenderer ?? (iX.getBoundingBoxRenderer = (0, UV.j)("Scene", "getBoundingBoxRenderer")), (zX = fP.prototype).enableDepthRenderer ?? (zX.enableDepthRenderer = (0, UV.j)("Scene", "enableDepthRenderer")), (uX = fP.prototype).disableDepthRenderer ?? (uX.disableDepthRenderer = (0, UV.j)("Scene", "disableDepthRenderer")), (vX = fP.prototype).enableFluidRenderer ?? (vX.enableFluidRenderer = (0, UV.j)("Scene", "enableFluidRenderer")), (DX = fP.prototype).disableFluidRenderer ?? (DX.disableFluidRenderer = (0, UV.j)("Scene", "disableFluidRenderer")), (BX = fP.prototype).enableGeometryBufferRenderer ?? (BX.enableGeometryBufferRenderer = (0, UV.j)("Scene", "enableGeometryBufferRenderer")), (QX = fP.prototype).disableGeometryBufferRenderer ?? (QX.disableGeometryBufferRenderer = (0, UV.j)("Scene", "disableGeometryBufferRenderer")), (oX = fP.prototype).enableIblCdfGenerator ?? (oX.enableIblCdfGenerator = (0, UV.j)("Scene", "enableIblCdfGenerator")), (hX = fP.prototype).disableIblCdfGenerator ?? (hX.disableIblCdfGenerator = (0, UV.j)("Scene", "disableIblCdfGenerator")), (qX = fP.prototype).getOutlineRenderer ?? (qX.getOutlineRenderer = (0, UV.j)("Scene", "getOutlineRenderer")), (GX = fP.prototype).enablePrePassRenderer ?? (GX.enablePrePassRenderer = (0, UV.j)("Scene", "enablePrePassRenderer")), (JX = fP.prototype).disablePrePassRenderer ?? (JX.disablePrePassRenderer = (0, UV.j)("Scene", "disablePrePassRenderer")), (NX = fP.prototype).enableSubSurfaceForPrePass ?? (NX.enableSubSurfaceForPrePass = (0, UV.j)("Scene", "enableSubSurfaceForPrePass")), (RX = fP.prototype).disableSubSurfaceForPrePass ?? (RX.disableSubSurfaceForPrePass = (0, UV.j)("Scene", "disableSubSurfaceForPrePass")), (MX = fP.prototype).pickSprite ?? (MX.pickSprite = (0, UV.j)("Scene", "pickSprite")), (AX = fP.prototype).pickSpriteWithRay ?? (AX.pickSpriteWithRay = (0, UV.j)("Scene", "pickSpriteWithRay")), (yX = fP.prototype).multiPickSprite ?? (yX.multiPickSprite = (0, UV.j)("Scene", "multiPickSprite")), (xX = fP.prototype).multiPickSpriteWithRay ?? (xX.multiPickSpriteWithRay = (0, UV.j)("Scene", "multiPickSpriteWithRay")), (HX = fP.prototype).setPointerOverSprite ?? (HX.setPointerOverSprite = (0, UV.j)("Scene", "setPointerOverSprite")), (mX = fP.prototype).getPointerOverSprite ?? (mX.getPointerOverSprite = (0, UV.j)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(fP.prototype, "mainSoundTrack") || Object.defineProperty(fP.prototype, "mainSoundTrack", (0, UV.g)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(fP.prototype, "soundTracks") || Object.defineProperty(fP.prototype, "soundTracks", (0, UV.g)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(fP.prototype, "audioEnabled") || Object.defineProperty(fP.prototype, "audioEnabled", (0, UV.g)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(fP.prototype, "headphone") || Object.defineProperty(fP.prototype, "headphone", (0, UV.g)("Scene", "headphone")), Object.getOwnPropertyDescriptor(fP.prototype, "audioListenerPositionProvider") || Object.defineProperty(fP.prototype, "audioListenerPositionProvider", (0, UV.g)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(fP.prototype, "audioListenerRotationProvider") || Object.defineProperty(fP.prototype, "audioListenerRotationProvider", (0, UV.g)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(fP.prototype, "audioPositioningRefreshRate") || Object.defineProperty(fP.prototype, "audioPositioningRefreshRate", (0, UV.g)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(fP.prototype, "selectionOctree") || Object.defineProperty(fP.prototype, "selectionOctree", (0, UV.g)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(fP.prototype, "debugLayer") || Object.defineProperty(fP.prototype, "debugLayer", (0, UV.g)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(fP.prototype, "gamepadManager") || Object.defineProperty(fP.prototype, "gamepadManager", (0, UV.g)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(fP.prototype, "simplificationQueue") || Object.defineProperty(fP.prototype, "simplificationQueue", (0, UV.g)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(fP.prototype, "onBeforePhysicsObservable") || Object.defineProperty(fP.prototype, "onBeforePhysicsObservable", (0, UV.g)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(fP.prototype, "onAfterPhysicsObservable") || Object.defineProperty(fP.prototype, "onAfterPhysicsObservable", (0, UV.g)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(fP.prototype, "reflectionProbes") || Object.defineProperty(fP.prototype, "reflectionProbes", (0, UV.g)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(fP.prototype, "forceShowBoundingBoxes") || Object.defineProperty(fP.prototype, "forceShowBoundingBoxes", (0, UV.g)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(fP.prototype, "depthPeelingRenderer") || Object.defineProperty(fP.prototype, "depthPeelingRenderer", (0, UV.g)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(fP.prototype, "useOrderIndependentTransparency") || Object.defineProperty(fP.prototype, "useOrderIndependentTransparency", (0, UV.g)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(fP.prototype, "fluidRenderer") || Object.defineProperty(fP.prototype, "fluidRenderer", (0, UV.g)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(fP.prototype, "geometryBufferRenderer") || Object.defineProperty(fP.prototype, "geometryBufferRenderer", (0, UV.g)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(fP.prototype, "iblCdfGenerator") || Object.defineProperty(fP.prototype, "iblCdfGenerator", (0, UV.g)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(fP.prototype, "prePassRenderer") || Object.defineProperty(fP.prototype, "prePassRenderer", (0, UV.g)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(fP.prototype, "subSurfaceConfiguration") || Object.defineProperty(fP.prototype, "subSurfaceConfiguration", (0, UV.g)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(fP.prototype, "spriteManagers") || Object.defineProperty(fP.prototype, "spriteManagers", (0, UV.g)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(fP.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(fP.prototype, "onBeforeSpritesRenderingObservable", (0, UV.g)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(fP.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(fP.prototype, "onAfterSpritesRenderingObservable", (0, UV.g)("Scene", "onAfterSpritesRenderingObservable"))
  },
  43501: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV,
      f: () => pV
    });
    class tV {}
    tV.NAME_EFFECTLAYER = "EffectLayer", tV.NAME_LAYER = "Layer", tV.NAME_LENSFLARESYSTEM = "LensFlareSystem", tV.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", tV.NAME_PARTICLESYSTEM = "ParticleSystem", tV.NAME_GAMEPAD = "Gamepad", tV.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", tV.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", tV.NAME_PREPASSRENDERER = "PrePassRenderer", tV.NAME_DEPTHRENDERER = "DepthRenderer", tV.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", tV.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", tV.NAME_SPRITE = "Sprite", tV.NAME_SUBSURFACE = "SubSurface", tV.NAME_OUTLINERENDERER = "Outline", tV.NAME_PROCEDURALTEXTURE = "ProceduralTexture", tV.NAME_SHADOWGENERATOR = "ShadowGenerator", tV.NAME_OCTREE = "bgV", tV.NAME_PHYSICSENGINE = "PhysicsEngine", tV.NAME_AUDIO = "Audio", tV.NAME_FLUIDRENDERER = "FluidRenderer", tV.NAME_IBLCDFGENERATOR = "iblCDFGenerator", tV.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", tV.STEP_ISREADYFORMESH_EFFECTLAYER = 0, tV.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, tV.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, tV.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, tV.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, tV.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, tV.STEP_BEFORECAMERADRAW_PREPASS = 0, tV.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, tV.STEP_BEFORECAMERADRAW_LAYER = 2, tV.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, tV.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, tV.STEP_BEFORERENDERINGMESH_PREPASS = 0, tV.STEP_BEFORERENDERINGMESH_OUTLINE = 1, tV.STEP_AFTERRENDERINGMESH_PREPASS = 0, tV.STEP_AFTERRENDERINGMESH_OUTLINE = 1, tV.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, tV.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, tV.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, tV.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, tV.STEP_BEFORECLEAR_PREPASS = 1, tV.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, tV.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, tV.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, tV.STEP_AFTERCAMERADRAW_PREPASS = 0, tV.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, tV.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, tV.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, tV.STEP_AFTERCAMERADRAW_LAYER = 4, tV.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, tV.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, tV.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, tV.STEP_AFTERRENDER_AUDIO = 0, tV.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, tV.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, tV.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, tV.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, tV.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, tV.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, tV.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, tV.STEP_POINTERMOVE_SPRITE = 0, tV.STEP_POINTERDOWN_SPRITE = 0, tV.STEP_POINTERUP_SPRITE = 0;
    class pV extends Array {
      constructor(VV) {
        super(...VV)
      }
      static Create() {
        return Object.create(pV.prototype)
      }
      registerStep(VV, XV, PV) {
        let tV, pV = 0;
        for (; pV < this.length; pV++) {
          if (tV = this[pV].index, VV < tV) break
        }
        this.splice(pV, 0, {
          index: VV,
          component: XV,
          action: PV.bind(XV)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  43335: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      g: () => SV,
      j: () => tV,
      k: () => pV,
      m: () => fV
    });

    function tV(VV, XV, PV, tV, pV, fV) {
      function IV(VV) {
        if (void 0 !== VV && "function" !== typeof VV) throw new TypeError("Function expected");
        return VV
      }
      for (var SV, gV = tV.kind, jV = "getter" === gV ? "get" : "setter" === gV ? "set" : "value", ZV = !XV && VV ? tV.static ? VV : VV.prototype : null, cV = XV || (ZV ? Object.getOwnPropertyDescriptor(ZV, tV.name) : {}), bV = !1, kV = PV.length - 1; kV >= 0; kV--) {
        var LV = {};
        for (var TV in tV) LV[TV] = "access" === TV ? {} : tV[TV];
        for (var TV in tV.access) LV.access[TV] = tV.access[TV];
        LV.addInitializer = function(VV) {
          if (bV) throw new TypeError("Cannot add initializers after decoration has completed");
          fV.push(IV(VV || null))
        };
        var wV = (0, PV[kV])("accessor" === gV ? {
          get: cV.get,
          set: cV.set
        } : cV[jV], LV);
        if ("accessor" === gV) {
          if (void 0 === wV) continue;
          if (null === wV || "object" !== typeof wV) throw new TypeError("Object expected");
          (SV = IV(wV.get)) && (cV.get = SV), (SV = IV(wV.set)) && (cV.set = SV), (SV = IV(wV.init)) && pV.unshift(SV)
        } else(SV = IV(wV)) && ("field" === gV ? pV.unshift(SV) : cV[jV] = SV)
      }
      ZV && Object.defineProperty(ZV, tV.name, cV), bV = !0
    }

    function pV(VV, XV, PV) {
      for (var tV = arguments.length > 2, pV = 0; pV < XV.length; pV++) PV = tV ? XV[pV].call(VV, PV) : XV[pV].call(VV);
      return tV ? PV : void 0
    }

    function fV(VV, XV, PV) {
      return "symbol" === typeof XV && (XV = XV.description ? "[".concat(XV.description, "]") : ""), Object.defineProperty(VV, "name", {
        configurable: !0,
        value: PV ? "".concat(PV, " ", XV) : XV
      })
    }
    Object.create;
    Object.create;

    function IV(VV, XV, PV, tV) {
      if ("a" === PV && !tV) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof XV ? VV !== XV || !tV : !XV.has(VV)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === PV ? tV : "a" === PV ? tV.call(VV) : tV ? tV.value : XV.get(VV)
    }

    function SV(VV, XV, PV, tV, pV) {
      if ("m" === tV) throw new TypeError("Private method is not writable");
      if ("a" === tV && !pV) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof XV ? VV !== XV || !pV : !XV.has(VV)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === tV ? pV.call(VV, PV) : pV ? pV.value = PV : XV.set(VV, PV), PV
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);