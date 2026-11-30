export const id = 294;
export const ids = [294];
export const modules = {
  42704: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => KC,
      e: () => rC,
      i: () => vC,
      l: () => LC
    });
    var oC = lC(42452),
      aC = lC(40814),
      PC = lC(42614),
      AC = lC(42496);
    class KC {
      get jT() {
        return this._isDisposed
      }
      constructor(CC, DC, lC) {
        let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          KC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          LC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          vC = arguments.length > 7 ? arguments[7] : void 0,
          bC = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, AC.d)(), CC && CC.YV ? this._engine = CC.YV().eQ() : this._engine = CC, this._updatable = lC, this._instanced = KC, this._divisor = vC || 1, this._label = bC, DC instanceof oC.d ? (this._data = null, this._buffer = DC) : (this._data = DC, this._buffer = null), this.byteStride = LC ? aC : aC * Float32Array.BYTES_PER_ELEMENT, PC || this.create()
      }
      createVertexBuffer(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          AC = arguments.length > 6 ? arguments[6] : void 0;
        const KC = PC ? DC : DC * Float32Array.BYTES_PER_ELEMENT,
          vC = oC ? PC ? oC : oC * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new LC(this._engine, this, CC, this._updatable, !0, vC, void 0 === aC ? this._instanced : aC, KC, lC, void 0, void 0, !0, this._divisor || AC)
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
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !CC && this._buffer || (CC = CC || this._data, CC && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, CC), this._data = CC) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(CC, this._label), this._data = CC) : this._buffer = this._engine.createVertexBuffer(CC, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.mc > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.mc, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.mc, void 0, this._label));
          aC.c.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(CC) {
        this.create(CC)
      }
      updateDirectly(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, CC, oC ? DC : DC * Float32Array.BYTES_PER_ELEMENT, lC ? lC * this.byteStride : void 0), this._data = 0 === DC && void 0 === lC ? CC : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class LC {
      get jT() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(CC) {
        const DC = 0 != CC;
        this._instanceDivisor = CC, DC !== this._instanced && (this._instanced = DC, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const CC = this.getData();
        return CC ? Array.isArray(CC) ? CC.length / (this.byteStride / 4) - this.byteOffset / 4 : (CC.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(CC, DC, lC, oC, aC, AC, cC, hC, kC, QC) {
        let rC, yC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          iC = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          XC = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          RC = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = CC, "object" === typeof oC && null !== oC ? (rC = oC.updatable ?? !1, aC = oC.postponeInternalCreation, AC = oC.stride, cC = oC.instanced, hC = oC.offset, kC = oC.size, QC = oC.type, yC = oC.normalized ?? !1, iC = oC.useBytes ?? !1, XC = oC.divisor ?? 1, RC = oC.takeBufferOwnership ?? !1, this._label = oC.label) : rC = !!oC, DC instanceof KC ? (this._buffer = DC, this._ownsBuffer = RC) : (this._buffer = new KC(CC, DC, rC, AC, aC, cC, iC, XC, this._label), this._ownsBuffer = !0), this.uniqueId = LC._Counter++, this._kind = lC, void 0 === QC) {
          const CC = this.getData();
          this.type = CC ? bC(CC) : LC.FLOAT
        } else this.type = QC;
        const EC = (0, PC.o)(this.type);
        iC ? (this._size = kC || (AC ? AC / EC : vC(lC)), this.byteStride = AC || this._buffer.byteStride || this._size * EC, this.byteOffset = hC || 0) : (this._size = kC || AC || vC(lC), this.byteStride = AC ? AC * EC : this._buffer.byteStride || this._size * EC, this.byteOffset = (hC || 0) * EC), this.normalized = yC, this._instanced = void 0 !== cC && cC, this._instanceDivisor = cC ? XC : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(CC) {
        switch (CC) {
          case LC.BYTE:
            return 0;
          case LC.UNSIGNED_BYTE:
            return 1;
          case LC.SHORT:
            return 2;
          case LC.UNSIGNED_SHORT:
            return 3;
          case LC.INT:
            return 4;
          case LC.UNSIGNED_INT:
            return 5;
          case LC.FLOAT:
            return 6;
          case LC.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${CC}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (LC._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(CC, DC) {
        const lC = this.getData();
        return lC ? (0, PC.m)(lC, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, CC, DC) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, PC.o)(this.type)
      }
      WoC() {
        return this.byteOffset / (0, PC.o)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, PC.o)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(CC) {
        this._buffer.create(CC), this._alignBuffer()
      }
      update(CC) {
        this._buffer.update(CC), this._alignBuffer()
      }
      updateDirectly(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(CC, DC, void 0, lC), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(CC, DC) {
        (0, PC.f)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, CC, this.normalized, ((CC, lC) => {
          for (let oC = 0; oC < this._size; oC++) DC(CC[oC], lC + oC)
        }))
      }
      _alignBuffer() {}
    }

    function vC(CC) {
      switch (CC) {
        case LC.UVKind:
        case LC.UV2Kind:
        case LC.UV3Kind:
        case LC.UV4Kind:
        case LC.UV5Kind:
        case LC.UV6Kind:
          return 2;
        case LC.NormalKind:
        case LC.PositionKind:
          return 3;
        case LC.ColorKind:
        case LC.ColorInstanceKind:
        case LC.MatricesIndicesKind:
        case LC.MatricesIndicesExtraKind:
        case LC.MatricesWeightsKind:
        case LC.MatricesWeightsExtraKind:
        case LC.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + CC + "'")
      }
    }

    function bC(CC) {
      return CC instanceof Int8Array ? LC.BYTE : CC instanceof Uint8Array ? LC.UNSIGNED_BYTE : CC instanceof Int16Array ? LC.SHORT : CC instanceof Uint16Array ? LC.UNSIGNED_SHORT : CC instanceof Int32Array ? LC.INT : CC instanceof Uint32Array ? LC.UNSIGNED_INT : LC.FLOAT
    }

    function cC(CC) {
      return (0, PC.o)(CC)
    }

    function hC(CC, DC, lC, oC, aC, AC, KC, LC) {
      (0, PC.f)(CC, DC, lC, oC, aC, AC, KC, ((CC, DC) => {
        for (let lC = 0; lC < oC; lC++) LC(CC[lC], DC + lC)
      }))
    }

    function kC(CC, DC, lC, oC, aC, AC, KC, LC) {
      return (0, PC.m)(CC, DC, lC, oC, aC, AC, KC, LC)
    }
    LC._Counter = 0, LC.BYTE = 5120, LC.UNSIGNED_BYTE = 5121, LC.SHORT = 5122, LC.UNSIGNED_SHORT = 5123, LC.INT = 5124, LC.UNSIGNED_INT = 5125, LC.FLOAT = 5126, LC.HALF_FLOAT = 5131, LC.PositionKind = "position", LC.NormalKind = "normal", LC.TangentKind = "tangent", LC.UVKind = "uv", LC.UV2Kind = "uv2", LC.UV3Kind = "uv3", LC.UV4Kind = "uv4", LC.UV5Kind = "uv5", LC.UV6Kind = "uv6", LC.ColorKind = "color", LC.ColorInstanceKind = "instanceColor", LC.MatricesIndicesKind = "matricesIndices", LC.MatricesWeightsKind = "matricesWeights", LC.MatricesIndicesExtraKind = "matricesIndicesExtra", LC.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let QC = !1;

    function rC() {
      QC || (QC = !0, LC.DeduceStride = vC, LC.GetDataType = bC, LC.GetTypeByteLength = cC, LC.ForEach = hC, LC.GetFloatData = kC)
    }
  },
  42452: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.mc = 0, this.is32Bits = !1, this.uniqueId = oC._Counter++
      }
    }
    oC._Counter = 0
  },
  42701: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC
    });
    var oC = lC(39144),
      aC = lC(42704);
    class PC {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || DC && !this.pickedMesh.isVerticesDataPresent(aC.l.NormalKind)) return null;
        let lC, PC = this.pickedMesh.VaC();
        0 === PC?.length && (PC = null);
        const AC = oC.g.tQ[0],
          KC = oC.g.tQ[1],
          LC = oC.g.tQ[2];
        if (DC) {
          const CC = this.pickedMesh.getVerticesData(aC.l.NormalKind);
          let DC = PC ? oC.k.FromArrayToRef(CC, 3 * PC[3 * this.faceId], AC) : AC.ZDC(CC[3 * this.faceId * 3], CC[3 * this.faceId * 3 + 1], CC[3 * this.faceId * 3 + 2]),
            vC = PC ? oC.k.FromArrayToRef(CC, 3 * PC[3 * this.faceId + 1], KC) : KC.ZDC(CC[3 * (3 * this.faceId + 1)], CC[3 * (3 * this.faceId + 1) + 1], CC[3 * (3 * this.faceId + 1) + 2]),
            bC = PC ? oC.k.FromArrayToRef(CC, 3 * PC[3 * this.faceId + 2], LC) : LC.ZDC(CC[3 * (3 * this.faceId + 2)], CC[3 * (3 * this.faceId + 2) + 1], CC[3 * (3 * this.faceId + 2) + 2]);
          DC = DC.scale(this.bu), vC = vC.scale(this.bv), bC = bC.scale(1 - this.bu - this.bv), lC = new oC.k(DC.x + vC.x + bC.x, DC.y + vC.y + bC.y, DC.z + vC.z + bC.z)
        } else {
          const CC = this.pickedMesh.getVerticesData(aC.l.PositionKind),
            DC = PC ? oC.k.FromArrayToRef(CC, 3 * PC[3 * this.faceId], AC) : AC.ZDC(CC[3 * this.faceId * 3], CC[3 * this.faceId * 3 + 1], CC[3 * this.faceId * 3 + 2]),
            vC = PC ? oC.k.FromArrayToRef(CC, 3 * PC[3 * this.faceId + 1], KC) : KC.ZDC(CC[3 * (3 * this.faceId + 1)], CC[3 * (3 * this.faceId + 1) + 1], CC[3 * (3 * this.faceId + 1) + 2]),
            bC = PC ? oC.k.FromArrayToRef(CC, 3 * PC[3 * this.faceId + 2], LC) : LC.ZDC(CC[3 * (3 * this.faceId + 2)], CC[3 * (3 * this.faceId + 2) + 1], CC[3 * (3 * this.faceId + 2) + 2]),
            cC = DC.subtract(vC),
            hC = bC.subtract(vC);
          lC = oC.k.Cross(cC, hC)
        }
        const vC = (CC, DC) => {
          if (-1 !== this.thinInstanceIndex) {
            const lC = CC._thinInstanceDataStorage.matrixData,
              aC = this.thinInstanceIndex << 4;
            if (lC && lC.length > aC) {
              const CC = oC.g.Matrix[0];
              oC.d.FromArrayToRef(lC, aC, CC), oC.k.TransformNormalToRef(DC, CC, DC)
            }
          }
          let lC = CC.getWorldMatrix();
          CC.nonUniformScaling && (oC.g.Matrix[0].mF(lC), lC = oC.g.Matrix[0], lC.setTranslationFromFloats(0, 0, 0), lC.invert(), lC.transposeToRef(oC.g.Matrix[1]), lC = oC.g.Matrix[1]), oC.k.TransformNormalToRef(DC, lC, DC)
        };
        if (CC && vC(this.pickedMesh, lC), this.ray) {
          const DC = oC.g.tQ[0].mF(lC);
          CC || vC(this.pickedMesh, DC), oC.k.Dot(DC, this.ray.direction) > 0 && lC.negateInPlace()
        }
        return lC.normalize(), lC
      }
      getTextureCoordinates() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aC.l.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(CC)) return null;
        const DC = this.pickedMesh.VaC();
        if (!DC) return null;
        const lC = this.pickedMesh.getVerticesData(CC);
        if (!lC) return null;
        let PC = oC.i.FromArray(lC, 2 * DC[3 * this.faceId]),
          AC = oC.i.FromArray(lC, 2 * DC[3 * this.faceId + 1]),
          KC = oC.i.FromArray(lC, 2 * DC[3 * this.faceId + 2]);
        return PC = PC.scale(this.bu), AC = AC.scale(this.bv), KC = KC.scale(1 - this.bu - this.bv), new oC.i(PC.x + AC.x + KC.x, PC.y + AC.y + KC.y)
      }
    }
  },
  42496: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC
    });
    var oC = lC(42366);
    let aC = !1;

    function PC() {
      aC || (aC = !0, oC.ThinEngine.prototype.updateDynamicIndexBuffer = function(CC, DC) {
        let lC;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(CC), lC = CC.is32Bits ? DC instanceof Uint32Array ? DC : new Uint32Array(DC) : DC instanceof Uint16Array ? DC : new Uint16Array(DC), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, lC, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, oC.ThinEngine.prototype.updateDynamicVertexBuffer = function(CC, DC, lC, oC) {
        this.bindArrayBuffer(CC), void 0 === lC && (lC = 0);
        const aC = DC.byteLength || DC.length;
        void 0 === oC || oC >= aC && 0 === lC ? DC instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, lC, new Float32Array(DC)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, lC, DC) : DC instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, lC, new Float32Array(DC).subarray(0, oC / 4)) : (DC = ArrayBuffer.isView(DC) ? new Uint8Array(DC.buffer, DC.byteOffset, oC) : new Uint8Array(DC, 0, oC), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, lC, DC)), this._resetVertexBufferBinding()
      })
    }
  },
  42461: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DC = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = DC, !CC && (CC = DC.createTexture(), !CC)) throw new Error("Unable to create webGL texture");
        this.set(CC)
      }
      setUsage() {}
      set(CC) {
        this._webGLTexture = CC
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(CC) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(CC)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const CC of this._MSAARenderBuffers) this._context.deleteRenderbuffer(CC);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[CC] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  42421: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => XC
    });
    var oC = lC(39174),
      aC = lC(42373),
      PC = lC(39165),
      AC = lC(40814),
      KC = lC(39157),
      LC = lC(42430);
    class vC {
      constructor() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, CC && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(CC) {
        this._zOffset !== CC && (this._zOffset = CC, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(CC) {
        this._zOffsetUnits !== CC && (this._zOffsetUnits = CC, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(CC) {
        this._cullFace !== CC && (this._cullFace = CC, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(CC) {
        this._cull !== CC && (this._cull = CC, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(CC) {
        this._depthFunc !== CC && (this._depthFunc = CC, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(CC) {
        this._depthMask !== CC && (this._depthMask = CC, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(CC) {
        this._depthTest !== CC && (this._depthTest = CC, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(CC) {
        this._frontFace !== CC && (this._frontFace = CC, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(CC) {
        this.isDirty && (this._isCullDirty && (this.cull ? CC.enable(CC.CULL_FACE) : CC.disable(CC.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (CC.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (CC.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? CC.enable(CC.DEPTH_TEST) : CC.disable(CC.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (CC.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (CC.enable(CC.POLYGON_OFFSET_FILL), CC.polygonOffset(this.zOffset, this.zOffsetUnits)) : CC.disable(CC.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (CC.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class bC {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(CC) {
        this._func !== CC && (this._func = CC, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(CC) {
        this._backFunc !== CC && (this._backFunc = CC, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(CC) {
        this._funcRef !== CC && (this._funcRef = CC, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(CC) {
        this._funcMask !== CC && (this._funcMask = CC, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(CC) {
        this._opStencilFail !== CC && (this._opStencilFail = CC, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(CC) {
        this._opDepthFail !== CC && (this._opDepthFail = CC, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(CC) {
        this._opStencilDepthPass !== CC && (this._opStencilDepthPass = CC, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(CC) {
        this._backOpStencilFail !== CC && (this._backOpStencilFail = CC, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(CC) {
        this._backOpDepthFail !== CC && (this._backOpDepthFail = CC, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(CC) {
        this._backOpStencilDepthPass !== CC && (this._backOpStencilDepthPass = CC, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(CC) {
        this._mask !== CC && (this._mask = CC, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(CC) {
        this._enabled !== CC && (this._enabled = CC, this._isStencilTestDirty = !0)
      }
      constructor() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, CC && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(CC) {
        if (!CC) return;
        const DC = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = DC ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = DC ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = DC ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = DC ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = DC ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = DC ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = DC ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = DC ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = DC ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = DC ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = DC ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = DC ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? CC.enable(CC.STENCIL_TEST) : CC.disable(CC.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (CC.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (CC.stencilFuncSeparate(CC.FRONT, this.func, this.funcRef, this.funcMask), CC.stencilFuncSeparate(CC.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (CC.stencilOpSeparate(CC.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), CC.stencilOpSeparate(CC.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class cC {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = cC.ALWAYS, this.opStencilFail = cC.KEEP, this.opDepthFail = cC.KEEP, this.opStencilDepthPass = cC.REPLACE, this.backFunc = cC.ALWAYS, this.backOpStencilFail = cC.KEEP, this.backOpDepthFail = cC.KEEP, this.backOpStencilDepthPass = cC.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(CC) {
        this.func = CC
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(CC) {
        this.backFunc = CC
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(CC) {
        this.funcRef = CC
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(CC) {
        this.funcMask = CC
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(CC) {
        this.opStencilFail = CC
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(CC) {
        this.opDepthFail = CC
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(CC) {
        this.opStencilDepthPass = CC
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(CC) {
        this.backOpStencilFail = CC
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(CC) {
        this.backOpDepthFail = CC
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(CC) {
        this.backOpStencilDepthPass = CC
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(CC) {
        this.mask = CC
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(CC) {
        this.enabled = CC
      }
    }
    cC.ALWAYS = 519, cC.KEEP = 7680, cC.REPLACE = 7681;
    var hC = lC(42436),
      kC = lC(42405),
      QC = lC(42360),
      rC = lC(42389),
      yC = lC(42401);

    function iC(CC, DC) {
      if (DC) {
        const {
          requestAnimationFrame: lC
        } = DC;
        if ("function" === typeof lC) return lC(CC)
      }
      if ((0, rC.l)()) {
        const {
          requestAnimationFrame: lC
        } = DC || window;
        if ("function" === typeof lC) return lC(CC)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(CC);
      return setTimeout(CC, 16)
    }
    class XC {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(CC) {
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
      get FaC() {
        return this._useReverseDepthBuffer
      }
      set FaC(CC) {
        CC !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = CC, this._depthCullingState.depthFunc = CC ? 518 : 515)
      }
      setColorWrite(CC) {
        CC !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = CC)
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
      _getGlobalDefines(CC) {
        if (CC) return this.isNDCHalfZRange ? CC.IS_NDC_HALF_ZRANGE = "" : delete CC.IS_NDC_HALF_ZRANGE, this.FaC ? CC.USE_REVERSE_DEPTHBUFFER = "" : delete CC.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? CC.USE_EXACT_SRGB_CONVERSIONS = "" : delete CC.USE_EXACT_SRGB_CONVERSIONS);
        {
          let CC = "";
          return this.isNDCHalfZRange && (CC += "#define IS_NDC_HALF_ZRANGE"), this.FaC && (CC && (CC += "\n"), CC += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (CC && (CC += "\n"), CC += "#define USE_EXACT_SRGB_CONVERSIONS"), CC
        }
      }
      _rebuildInternalTextures() {
        const CC = this._internalTexturesCache.slice();
        for (const DC of CC) DC._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const CC = this._renderTargetWrapperCache.slice();
        for (const DC of CC) DC.textures?.some((CC => 15 === CC.source)) || DC._rebuild()
      }
      _rebuildEffects() {
        for (const CC in this._compiledEffects) {
          const DC = this._compiledEffects[CC];
          DC._pipelineContext = null, DC._prepareEffect()
        }
        aC.e.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        AC.c.Warn(this.name + " context successfully restored."), this.IQ.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(CC) {
        setTimeout((() => {
          this._clearEmptyResources();
          const DC = this._depthCullingState.depthTest,
            lC = this._depthCullingState.depthFunc,
            oC = this._depthCullingState.depthMask,
            aC = this._stencilState.stencilTest;
          CC(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = DC, this._depthCullingState.depthFunc = lC, this._depthCullingState.depthMask = oC, this._stencilState.stencilTest = aC, this._flagContextRestored()
        }), 0)
      }
      get jT() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(CC) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(CC) {}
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
          const CC = new Uint8Array(4),
            DC = [CC, CC, CC, CC, CC, CC];
          this._emptyCubeTexture = this.createRawCubeTexture(DC, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(CC) {
        this._framebufferDimensionsObject = CC
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(CC) {
        if (!CC) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const DC = this._activeRenderLoops.indexOf(CC);
        DC >= 0 && (this._activeRenderLoops.splice(DC, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: CC
            } = this.customAnimationFrameRequester;
            CC && CC(this.customAnimationFrameRequester.FQ), delete this.customAnimationFrameRequester.FQ
          }
        } else if (0 !== this._frameHandler) {
          const CC = this._frameHandler;
          if (this._frameHandler = 0, (0, rC.l)()) {
            const {
              cancelAnimationFrame: DC
            } = this.getHostWindow() || window;
            if ("function" === typeof DC) return DC(CC)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(CC);
          return clearTimeout(CC)
        }
      }
      uZ() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      Ec() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(CC) {
        this._maxFPS = CC, void 0 !== CC && (this._minFrameTime = CC <= 0 ? Number.MAX_VALUE : 1e3 / CC)
      }
      _isOverFrameTime(CC) {
        if (!CC || void 0 === this._maxFPS) return !1;
        const DC = CC - this._lastFrameTime;
        return this._lastFrameTime = CC, this._renderAccumulator += DC, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(CC) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(CC)) {
          let CC = !0;
          (this.jT || !this.renderEvenInBackground && this._windowIsBackground) && (CC = !1), CC && (this.uZ(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.Ec())
        }
      }
      _renderLoop(CC) {
        this._processFrame(CC), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let CC = 0; CC < this._activeRenderLoops.length; CC++) {
          (0, this._activeRenderLoops[CC])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(CC, DC) {
        return iC(CC, DC)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.FQ = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.FQ) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(CC) {
        -1 === this._activeRenderLoops.indexOf(CC) && (this._activeRenderLoops.push(CC), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(CC) {
        this._depthCullingState.depthTest = CC
      }
      setZOffset(CC) {
        this._depthCullingState.zOffset = this.FaC ? -CC : CC
      }
      getZOffset() {
        const CC = this._depthCullingState.zOffset;
        return this.FaC ? -CC : CC
      }
      setZOffsetUnits(CC) {
        this._depthCullingState.zOffsetUnits = this.FaC ? -CC : CC
      }
      getZOffsetUnits() {
        const CC = this._depthCullingState.zOffsetUnits;
        return this.FaC ? -CC : CC
      }
      getHostWindow() {
        return (0, rC.l)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(CC) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const CC of this.scenes) CC._rebuildTextures();
        for (const CC of this._virtualScenes) CC._rebuildTextures()
      }
      _releaseRenderTargetWrapper(CC) {
        const DC = this._renderTargetWrapperCache.indexOf(CC); - 1 !== DC && this._renderTargetWrapperCache.splice(DC, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(CC, DC, lC) {
        const oC = DC || this.getRenderWidth(),
          aC = lC || this.getRenderHeight(),
          PC = CC.x || 0,
          AC = CC.y || 0;
        this._cachedViewport = CC, this._viewport(PC * oC, AC * aC, oC * CC.width, aC * CC.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(CC) {
        return new Path2D(CC)
      }
      get description() {
        let CC = this.name + this.version;
        return this._caps.parallelShaderCompile && (CC += " - Parallel shader compilation"), CC
      }
      _createTextureBase(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          KC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          LC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          vC = arguments.length > 7 ? arguments[7] : void 0,
          bC = arguments.length > 8 ? arguments[8] : void 0,
          cC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          hC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          kC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          rC = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          yC = arguments.length > 13 ? arguments[13] : void 0,
          iC = arguments.length > 14 ? arguments[14] : void 0,
          RC = arguments.length > 15 ? arguments[15] : void 0;
        const EC = "data:" === (CC = CC || "").substring(0, 5),
          xC = "blob:" === CC.substring(0, 5),
          nC = EC && -1 !== CC.indexOf(";base64,"),
          wC = hC || new QC.c(this, 1);
        wC !== hC && (wC.label = CC.substring(0, 60));
        const uC = CC;
        !this._transformTextureUrl || nC || hC || cC || (CC = this._transformTextureUrl(CC)), uC !== CC && (wC._originalUrl = uC);
        const jC = CC.lastIndexOf(".");
        let SC = rC || (jC > -1 ? CC.substring(jC).toLowerCase() : "");
        SC.indexOf("?") > -1 && (SC = SC.split("?")[0]);
        const BC = XC.GetCompatibleTextureLoader(SC, yC);
        oC && oC.addPendingData(wC), wC.url = CC, wC.generateMipMaps = !DC, wC.samplingMode = aC, wC.invertY = lC, wC._useSRGBBuffer = this._getUseSRGBBuffer(!!RC, DC), this._doNotHandleContextLost || (wC._buffer = cC);
        let sC = null;
        KC && !hC && (sC = wC.onLoadedObservable.add(KC)), hC || this._internalTexturesCache.push(wC);
        const ZC = (lC, hC) => {
          oC && oC.removePendingData(wC), CC === uC ? (sC && wC.onLoadedObservable.remove(sC), PC.b.UseFallbackTexture && CC !== PC.b.FallbackTexture && this._createTextureBase(PC.b.FallbackTexture, DC, wC.invertY, oC, aC, null, LC, vC, bC, cC, wC), lC = (lC || "Unknown error") + (PC.b.UseFallbackTexture ? " - Fallback texture was used" : ""), wC.onErrorObservable.notifyObservers({
            message: lC,
            exception: hC
          }), LC && LC(lC, hC)) : (AC.c.Warn(`Failed to load ${CC}, falling back to ${uC}`), this._createTextureBase(uC, DC, wC.invertY, oC, aC, KC, LC, vC, bC, cC, wC, kC, rC, yC, iC, RC))
        };
        if (BC) {
          const DC = async CC => {
            (await BC).loadData(CC, wC, ((CC, DC, lC, PC, AC, KC) => {
              KC ? ZC("TextureLoader failed to load data") : vC(wC, SC, oC, {
                width: CC,
                height: DC
              }, wC.invertY, !lC, PC, (() => (AC(), !1)), aC)
            }), iC)
          };
          if (cC) {
            const CC = async CC => {
              try {
                await DC(CC)
              } catch (lC) {
                ZC("Failed to parse texture data", lC)
              }
            };
            cC instanceof ArrayBuffer ? CC(new Uint8Array(cC)) : ArrayBuffer.isView(cC) ? CC(cC) : LC && LC("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(CC, (async CC => {
            try {
              await DC(new Uint8Array(CC))
            } catch (lC) {
              ZC("Failed to parse texture data", lC)
            }
          }), void 0, oC ? oC.offlineProvider : void 0, !0, ((CC, DC) => {
            ZC("Unable to load " + (CC && CC.responseURL, DC))
          }))
        } else {
          const lC = CC => {
            xC && !this._doNotHandleContextLost && (wC._buffer = CC), vC(wC, SC, oC, CC, wC.invertY, DC, !1, bC, aC)
          };
          !EC || nC ? cC && ("string" === typeof cC.decoding || cC.close) ? lC(cC) : XC._FileToolsLoadImage(CC || "", lC, ZC, oC ? oC.offlineProvider : null, yC, wC.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof cC || cC instanceof ArrayBuffer || ArrayBuffer.isView(cC) || cC instanceof Blob ? XC._FileToolsLoadImage(cC, lC, ZC, oC ? oC.offlineProvider : null, yC, wC.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : cC && lC(cC)
        }
        return wC
      }
      _rebuildBuffers() {
        for (const CC of this._uniformBuffers) CC._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, rC.f)() ? document : null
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
        for (const CC in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, CC) && (this._boundTexturesCache[CC] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(CC) {
        this._name = CC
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
      setHardwareScalingLevel(CC) {
        this._hardwareScalingLevel = CC, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(CC) {
        this._doNotHandleContextLost = CC
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(CC, DC, lC) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new vC, this._stencilStateComposer = new bC, this._stencilState = new cC, this._alphaState = new hC.d(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new oC.c, this.onCanvasFocusObservable = new oC.c, this.onNewSceneAddedObservable = new oC.c, this.onResizeObservable = new oC.c, this.onCanvasPointerOutObservable = new oC.c, this.onEffectErrorObservable = new oC.c, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new oC.c, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = CC => this._renderLoop(CC), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new oC.c, this.onAfterShaderCompilationObservable = new oC.c, this.onBeginFrameObservable = new oC.c, this.onEndFrameObservable = new oC.c, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new oC.c, this.IQ = new oC.c, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.DH = new oC.c, this.onReleaseEffectsObservable = new oC.c, PC.b.Instances.push(this), this.startTime = LC.c.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, KC.d.SetMatrixPrecision(!!DC.useLargeWorldRendering || !!DC.useHighPrecisionMatrix), (0, rC.i)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), DC.antialias = CC ?? DC.antialias, DC.deterministicLockstep = DC.deterministicLockstep ?? !1, DC.lockstepMaxSteps = DC.lockstepMaxSteps ?? 4, DC.timeStep = DC.timeStep ?? 1 / 60, DC.stencil = DC.stencil ?? !0, this._audioContext = DC.audioEngineOptions?.audioContext ?? null, this._audioDestination = DC.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = DC.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!DC.doNotHandleContextLost, this._isStencilEnable = !!DC.stencil, this.useExactSrgbConversions = DC.useExactSrgbConversions ?? !1, this.canvasTabIndex = DC.canvasTabIndex ?? this.canvasTabIndex;
        const aC = (0, rC.l)() && window.devicePixelRatio || 1,
          AC = DC.limitDeviceRatio || aC;
        lC = lC || DC.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = lC, this._hardwareScalingLevel = lC ? 1 / Math.min(AC, aC) : 1, this._lastDevicePixelRatio = aC, this._creationOptions = DC
      }
      resize() {
        let CC, DC, lC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const CC = (0, rC.l)() && window.devicePixelRatio || 1,
            DC = this._lastDevicePixelRatio / CC;
          this._lastDevicePixelRatio = CC, this._hardwareScalingLevel *= DC
        }
        if ((0, rC.l)() && (0, rC.f)())
          if (this._renderingCanvas) {
            const lC = this._renderingCanvas.getBoundingClientRect?.();
            CC = this._renderingCanvas.clientWidth || lC?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, DC = this._renderingCanvas.clientHeight || lC?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else CC = window.innerWidth, DC = window.innerHeight;
        else CC = this._renderingCanvas ? this._renderingCanvas.width : 100, DC = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(CC / this._hardwareScalingLevel, DC / this._hardwareScalingLevel, lC)
      }
      setSize(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (CC |= 0, DC |= 0, !lC && this._renderingCanvas.width === CC && this._renderingCanvas.height === DC) return !1;
        if (this._renderingCanvas.width = CC, this._renderingCanvas.height = DC, this.scenes) {
          for (let CC = 0; CC < this.scenes.length; CC++) {
            const DC = this.scenes[CC];
            for (let CC = 0; CC < DC.cameras.length; CC++) {
              DC.cameras[CC]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC) {
        throw (0, kC.l)("engine.rawTexture")
      }
      createRawCubeTexture(CC, DC, lC, oC, aC, PC, AC, KC) {
        throw (0, kC.l)("engine.rawTexture")
      }
      createRawTexture3D(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
        throw (0, kC.l)("engine.rawTexture")
      }
      createRawTexture2DArray(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC) {
        throw (0, kC.l)("engine.rawTexture")
      }
      _sharedInit(CC) {
        this._renderingCanvas = CC
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const CC = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== CC.indexOf("Mobile") || -1 !== CC.indexOf("Mac") && (0, rC.f)() && "ontouchend" in document
        }, this._checkForMobile(), (0, rC.l)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(CC) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(CC, !1)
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
      _createImageBitmapFromSource(CC, DC) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(CC, DC) {
        return createImageBitmap(CC, DC)
      }
      resizeImageBitmap(CC, DC, lC) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(CC) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(CC, DC) {
        if ("undefined" === typeof document) return new OffscreenCanvas(CC, DC);
        const lC = document.createElement("canvas");
        return lC.width = CC, lC.height = DC, lC
      }
      createCanvas(CC, DC) {
        return XC._CreateCanvas(CC, DC)
      }
      static _FileToolsLoadImage(CC, DC, lC, oC, aC, PC, AC) {
        if (!yC.e.loadImage) throw (0, kC.l)("FileTools");
        return yC.e.loadImage(CC, DC, lC, oC, aC, PC, AC)
      }
      _loadFile(CC, DC, lC, oC, aC, PC) {
        const AC = (0, yC.n)(CC, DC, lC, oC, aC, PC);
        return this._activeRequests.push(AC), AC.onCompleteObservable.add((() => {
          const CC = this._activeRequests.indexOf(AC); - 1 !== CC && this._activeRequests.splice(CC, 1)
        })), AC
      }
      static _FileToolsLoadFile(CC, DC, lC, oC, aC, PC) {
        if (yC.e.loadFile) return yC.e.loadFile(CC, DC, lC, oC, aC, PC);
        throw (0, kC.l)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), aC.e.ResetCache();
        for (const DC of this._activeRequests) DC.abort();
        this._boundRenderFunction = null, this.DH.notifyObservers(this), this.DH.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, rC.l)() && window.removeEventListener("resize", this._checkForMobile);
        const CC = PC.b.Instances.indexOf(this);
        CC >= 0 && PC.b.Instances.splice(CC, 1), PC.b.Instances.length || (PC.b.OnEnginesDisposedObservable.notifyObservers(this), PC.b.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(CC) {
        throw (0, kC.l)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(CC, DC) {
        for (let lC = 0; lC < PC.b.Instances.length; lC++) {
          const oC = PC.b.Instances[lC];
          for (let lC = 0; lC < oC.scenes.length; lC++) oC.scenes[lC].markAllMaterialsAsDirty(CC, DC)
        }
      }
      static GetCompatibleTextureLoader(CC, DC) {
        return null
      }
    }
    XC._RenderPassIdCounter = 0, XC._RescalePostProcessFactory = null, XC.CollisionsEpsilon = .001, XC.QueueNewFrame = iC
  },
  42376: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersRepository : oC.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersStore : oC.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.IncludesShadersStore : oC.IncludesShadersStoreWGSL
      }
    }
    oC.ShadersRepository = "src/Shaders/", oC.ShadersStore = {}, oC.IncludesShadersStore = {}, oC.ShadersRepositoryWGSL = "src/ShadersWGSL/", oC.ShadersStoreWGSL = {}, oC.IncludesShadersStoreWGSL = {}
  },
  42396: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => hC,
      e: () => RC,
      g: () => QC,
      j: () => kC,
      l: () => rC,
      m: () => XC,
      o: () => cC,
      p: () => vC,
      t: () => bC,
      v: () => LC,
      y: () => KC
    });
    class oC {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(CC) {
        CC && this.program && CC(this.program)
      }
      setEngine(CC) {
        this.engine = CC
      }
      _fillEffectInformation(CC, DC, lC, oC, aC, PC, AC, KC) {
        const LC = this.engine;
        if (LC.supportsUniformBuffers)
          for (const bC in DC) CC.bindUniformBlock(bC, DC[bC]);
        let vC;
        for (this.engine.getUniforms(this, lC).forEach(((CC, DC) => {
            oC[lC[DC]] = CC
          })), this._uniforms = oC, vC = 0; vC < aC.length; vC++) {
          null == CC.getUniform(aC[vC]) && (aC.splice(vC, 1), vC--)
        }
        aC.forEach(((CC, DC) => {
          PC[CC] = DC
        }));
        for (const bC of LC.getAttributes(this, AC)) KC.push(bC)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(CC, DC) {
        const lC = this._valueCache[CC],
          oC = DC.updateFlag;
        if (void 0 !== lC && lC === oC) return !1;
        const aC = DC.OaC();
        let PC = this._matrixValueCache[CC];
        if (void 0 !== lC && null !== lC && void 0 !== PC) {
          let DC = !0;
          for (let CC = 15; CC >= 0; CC--)
            if (PC[CC] !== aC[CC]) {
              DC = !1;
              break
            } if (DC) return this._valueCache[CC] = oC, !1
        }
        return void 0 === PC && (PC = this._matrixValueCache[CC] = new Float32Array(16)), PC.set(aC), this._valueCache[CC] = oC, !0
      }
      _cacheFloat2(CC, DC, lC) {
        let oC = this._valueCache[CC];
        if (!oC || 2 !== oC.length) return oC = [DC, lC], this._valueCache[CC] = oC, !0;
        let aC = !1;
        return oC[0] !== DC && (oC[0] = DC, aC = !0), oC[1] !== lC && (oC[1] = lC, aC = !0), aC
      }
      _cacheFloat3(CC, DC, lC, oC) {
        let aC = this._valueCache[CC];
        if (!aC || 3 !== aC.length) return aC = [DC, lC, oC], this._valueCache[CC] = aC, !0;
        let PC = !1;
        return aC[0] !== DC && (aC[0] = DC, PC = !0), aC[1] !== lC && (aC[1] = lC, PC = !0), aC[2] !== oC && (aC[2] = oC, PC = !0), PC
      }
      _cacheFloat4(CC, DC, lC, oC, aC) {
        let PC = this._valueCache[CC];
        if (!PC || 4 !== PC.length) return PC = [DC, lC, oC, aC], this._valueCache[CC] = PC, !0;
        let AC = !1;
        return PC[0] !== DC && (PC[0] = DC, AC = !0), PC[1] !== lC && (PC[1] = lC, AC = !0), PC[2] !== oC && (PC[2] = oC, AC = !0), PC[3] !== aC && (PC[3] = aC, AC = !0), AC
      }
      setInt(CC, DC) {
        const lC = this._valueCache[CC];
        void 0 !== lC && lC === DC || this.engine.setInt(this._uniforms[CC], DC) && (this._valueCache[CC] = DC)
      }
      setInt2(CC, DC, lC) {
        this._cacheFloat2(CC, DC, lC) && (this.engine.setInt2(this._uniforms[CC], DC, lC) || (this._valueCache[CC] = null))
      }
      setInt3(CC, DC, lC, oC) {
        this._cacheFloat3(CC, DC, lC, oC) && (this.engine.setInt3(this._uniforms[CC], DC, lC, oC) || (this._valueCache[CC] = null))
      }
      setInt4(CC, DC, lC, oC, aC) {
        this._cacheFloat4(CC, DC, lC, oC, aC) && (this.engine.setInt4(this._uniforms[CC], DC, lC, oC, aC) || (this._valueCache[CC] = null))
      }
      setIntArray(CC, DC) {
        this._valueCache[CC] = null, this.engine.setIntArray(this._uniforms[CC], DC)
      }
      setIntArray2(CC, DC) {
        this._valueCache[CC] = null, this.engine.setIntArray2(this._uniforms[CC], DC)
      }
      setIntArray3(CC, DC) {
        this._valueCache[CC] = null, this.engine.setIntArray3(this._uniforms[CC], DC)
      }
      setIntArray4(CC, DC) {
        this._valueCache[CC] = null, this.engine.setIntArray4(this._uniforms[CC], DC)
      }
      setUInt(CC, DC) {
        const lC = this._valueCache[CC];
        void 0 !== lC && lC === DC || this.engine.setUInt(this._uniforms[CC], DC) && (this._valueCache[CC] = DC)
      }
      setUInt2(CC, DC, lC) {
        this._cacheFloat2(CC, DC, lC) && (this.engine.setUInt2(this._uniforms[CC], DC, lC) || (this._valueCache[CC] = null))
      }
      setUInt3(CC, DC, lC, oC) {
        this._cacheFloat3(CC, DC, lC, oC) && (this.engine.setUInt3(this._uniforms[CC], DC, lC, oC) || (this._valueCache[CC] = null))
      }
      setUInt4(CC, DC, lC, oC, aC) {
        this._cacheFloat4(CC, DC, lC, oC, aC) && (this.engine.setUInt4(this._uniforms[CC], DC, lC, oC, aC) || (this._valueCache[CC] = null))
      }
      setUIntArray(CC, DC) {
        this._valueCache[CC] = null, this.engine.setUIntArray(this._uniforms[CC], DC)
      }
      setUIntArray2(CC, DC) {
        this._valueCache[CC] = null, this.engine.setUIntArray2(this._uniforms[CC], DC)
      }
      setUIntArray3(CC, DC) {
        this._valueCache[CC] = null, this.engine.setUIntArray3(this._uniforms[CC], DC)
      }
      setUIntArray4(CC, DC) {
        this._valueCache[CC] = null, this.engine.setUIntArray4(this._uniforms[CC], DC)
      }
      setArray(CC, DC) {
        this._valueCache[CC] = null, this.engine.setArray(this._uniforms[CC], DC)
      }
      setArray2(CC, DC) {
        this._valueCache[CC] = null, this.engine.setArray2(this._uniforms[CC], DC)
      }
      setArray3(CC, DC) {
        this._valueCache[CC] = null, this.engine.setArray3(this._uniforms[CC], DC)
      }
      setArray4(CC, DC) {
        this._valueCache[CC] = null, this.engine.setArray4(this._uniforms[CC], DC)
      }
      setMatrices(CC, DC) {
        DC && (this._valueCache[CC] = null, this.engine.setMatrices(this._uniforms[CC], DC))
      }
      setMatrix(CC, DC) {
        this._cacheMatrix(CC, DC) && (this.engine.setMatrices(this._uniforms[CC], DC.OaC()) || (this._valueCache[CC] = null))
      }
      setMatrix3x3(CC, DC) {
        this._valueCache[CC] = null, this.engine.setMatrix3x3(this._uniforms[CC], DC)
      }
      setMatrix2x2(CC, DC) {
        this._valueCache[CC] = null, this.engine.setMatrix2x2(this._uniforms[CC], DC)
      }
      setFloat(CC, DC) {
        const lC = this._valueCache[CC];
        void 0 !== lC && lC === DC || this.engine.setFloat(this._uniforms[CC], DC) && (this._valueCache[CC] = DC)
      }
      setVector2(CC, DC) {
        this._cacheFloat2(CC, DC.x, DC.y) && (this.engine.setFloat2(this._uniforms[CC], DC.x, DC.y) || (this._valueCache[CC] = null))
      }
      setFloat2(CC, DC, lC) {
        this._cacheFloat2(CC, DC, lC) && (this.engine.setFloat2(this._uniforms[CC], DC, lC) || (this._valueCache[CC] = null))
      }
      setVector3(CC, DC) {
        this._cacheFloat3(CC, DC.x, DC.y, DC.z) && (this.engine.setFloat3(this._uniforms[CC], DC.x, DC.y, DC.z) || (this._valueCache[CC] = null))
      }
      setFloat3(CC, DC, lC, oC) {
        this._cacheFloat3(CC, DC, lC, oC) && (this.engine.setFloat3(this._uniforms[CC], DC, lC, oC) || (this._valueCache[CC] = null))
      }
      setVector4(CC, DC) {
        this._cacheFloat4(CC, DC.x, DC.y, DC.z, DC.w) && (this.engine.setFloat4(this._uniforms[CC], DC.x, DC.y, DC.z, DC.w) || (this._valueCache[CC] = null))
      }
      setQuaternion(CC, DC) {
        this._cacheFloat4(CC, DC.x, DC.y, DC.z, DC.w) && (this.engine.setFloat4(this._uniforms[CC], DC.x, DC.y, DC.z, DC.w) || (this._valueCache[CC] = null))
      }
      setFloat4(CC, DC, lC, oC, aC) {
        this._cacheFloat4(CC, DC, lC, oC, aC) && (this.engine.setFloat4(this._uniforms[CC], DC, lC, oC, aC) || (this._valueCache[CC] = null))
      }
      setColor3(CC, DC) {
        this._cacheFloat3(CC, DC.r, DC.g, DC.b) && (this.engine.setFloat3(this._uniforms[CC], DC.r, DC.g, DC.b) || (this._valueCache[CC] = null))
      }
      setColor4(CC, DC, lC) {
        this._cacheFloat4(CC, DC.r, DC.g, DC.b, lC) && (this.engine.setFloat4(this._uniforms[CC], DC.r, DC.g, DC.b, lC) || (this._valueCache[CC] = null))
      }
      setDirectColor4(CC, DC) {
        this._cacheFloat4(CC, DC.r, DC.g, DC.b, DC.a) && (this.engine.setFloat4(this._uniforms[CC], DC.r, DC.g, DC.b, DC.a) || (this._valueCache[CC] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var aC = lC(42401);
    const PC = new WeakMap,
      AC = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function KC(CC) {
      let DC = PC.get(CC);
      if (!DC) {
        if (!CC) return AC;
        DC = {
          _webGLVersion: CC.TEXTURE_BINDING_3D ? 2 : 1,
          _context: CC,
          parallelShaderCompile: CC.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, PC.set(CC, DC)
      }
      return DC
    }

    function LC(CC) {
      PC.delete(CC)
    }

    function vC(CC, DC, lC, oC, aC, PC) {
      const AC = KC(oC);
      PC || (PC = AC._createShaderProgramInjection ?? hC);
      return PC(CC, iC(DC, "vertex", oC, AC._contextWasLost), iC(lC, "fragment", oC, AC._contextWasLost), oC, aC, AC.validateShaderPrograms)
    }

    function bC(CC, DC, lC, oC, aC) {
      let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        AC = arguments.length > 6 ? arguments[6] : void 0;
      const LC = KC(aC);
      AC || (AC = LC._createShaderProgramInjection ?? hC);
      const vC = LC._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return AC(CC, yC(DC, "vertex", oC, vC, aC, LC._contextWasLost), yC(lC, "fragment", oC, vC, aC, LC._contextWasLost), aC, PC, LC.validateShaderPrograms)
    }

    function cC(CC, DC) {
      const lC = new oC,
        aC = KC(CC);
      return aC.parallelShaderCompile && !aC.disableParallelShaderCompile && (lC.isParallelCompiled = !0), lC.context = aC._context, lC
    }

    function hC(CC, DC, lC, oC) {
      let aC = arguments.length > 5 ? arguments[5] : void 0;
      const PC = oC.createProgram();
      if (CC.program = PC, !PC) throw new Error("Unable to create program");
      return oC.attachShader(PC, DC), oC.attachShader(PC, lC), oC.linkProgram(PC), CC.context = oC, CC.vertexShader = DC, CC.fragmentShader = lC, CC.isParallelCompiled || QC(CC, oC, aC), PC
    }

    function kC(CC, DC, lC) {
      const oC = CC;
      if (oC._isDisposed) return !1;
      const aC = KC(DC);
      return !!(aC && aC.parallelShaderCompile && aC.parallelShaderCompile.COMPLETION_STATUS_KHR && oC.program && DC.getProgramParameter(oC.program, aC.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (QC(oC, DC, lC), !0)
    }

    function QC(CC, DC, lC) {
      const oC = CC.context,
        aC = CC.vertexShader,
        PC = CC.fragmentShader,
        AC = CC.program;
      if (!oC.getProgramParameter(AC, oC.LINK_STATUS)) {
        if (!DC.getShaderParameter(aC, DC.COMPILE_STATUS)) {
          const lC = DC.getShaderInfoLog(aC);
          if (lC) throw CC.vertexCompilationError = lC, new Error("VERTEX SHADER " + lC)
        }
        if (!DC.getShaderParameter(PC, DC.COMPILE_STATUS)) {
          const lC = DC.getShaderInfoLog(PC);
          if (lC) throw CC.fragmentCompilationError = lC, new Error("FRAGMENT SHADER " + lC)
        }
        const lC = oC.getProgramInfoLog(AC);
        if (lC) throw CC.programLinkError = lC, new Error(lC)
      }
      if (lC) {
        oC.validateProgram(AC);
        if (!oC.getProgramParameter(AC, oC.VALIDATE_STATUS)) {
          const DC = oC.getProgramInfoLog(AC);
          if (DC) throw CC.programValidationError = DC, new Error(DC)
        }
      }
      oC.deleteShader(aC), oC.deleteShader(PC), CC.vertexShader = void 0, CC.fragmentShader = void 0, CC.onCompiled && (CC.onCompiled(), CC.onCompiled = void 0)
    }

    function rC(CC, DC, lC, oC, aC, PC, AC, LC, cC) {
      let hC = arguments.length > 10 ? arguments[10] : void 0,
        kC = arguments.length > 11 ? arguments[11] : void 0,
        QC = arguments.length > 12 ? arguments[12] : void 0;
      const rC = KC(CC.context);
      kC || (kC = rC.createRawShaderProgramInjection ?? vC), QC || (QC = rC.createShaderProgramInjection ?? bC);
      const yC = CC;
      yC.program = oC ? kC(yC, DC, lC, yC.context, cC) : QC(yC, DC, lC, LC, yC.context, cC), yC.program.__SPECTOR_rebuildProgram = AC, hC()
    }

    function yC(CC, DC, lC, oC, PC, AC) {
      return iC((0, aC.i)(CC, lC, oC), DC, PC, AC)
    }

    function iC(CC, DC, lC, oC) {
      const aC = lC.createShader("vertex" === DC ? lC.VERTEX_SHADER : lC.FRAGMENT_SHADER);
      if (!aC) {
        let CC, aC = lC.NO_ERROR;
        for (;
          (CC = lC.getError()) !== lC.NO_ERROR;) aC = CC;
        throw new Error(`Something went wrong while creating a gl ${DC} shader object. gl error=${aC}, gl isContextLost=${lC.isContextLost()}, _contextWasLost=${oC}`)
      }
      return lC.shaderSource(aC, CC), lC.compileShader(aC), aC
    }

    function XC(CC, DC) {
      DC.useProgram(CC)
    }

    function RC(CC, DC) {
      const lC = CC;
      if (!lC.isParallelCompiled) return void DC(CC);
      const oC = lC.onCompiled;
      lC.onCompiled = () => {
        oC?.(), DC(CC)
      }
    }
  },
  42366: (CC, DC, lC) => {
    lC.d(DC, {
      ThinEngine: () => xC
    });
    var oC = lC(42373),
      aC = lC(42396),
      PC = lC(42421),
      AC = lC(42438),
      KC = lC(40814),
      LC = lC(42389);
    class vC {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(CC, DC, lC, oC, aC) {
        if (aC.drawBuffersExtensionDisabled) {
          const DC = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          CC = CC.replace(DC, "")
        }
        return CC
      }
    }
    const bC = /(flat\s)?\s*varying\s*.*/;
    class cC {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(CC) {
        return CC.replace("attribute", "in")
      }
      varyingCheck(CC, DC) {
        return bC.test(CC)
      }
      varyingProcessor(CC, DC) {
        return CC.replace("varying", DC ? "in" : "out")
      }
      postProcessor(CC, DC, lC) {
        const oC = -1 !== CC.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (CC = (CC = CC.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), lC) {
          const lC = -1 !== CC.search(/layout *\(location *= *0\) *out/g),
            aC = -1 !== DC.indexOf("#define DUAL_SOURCE_BLENDING"),
            PC = aC ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          aC && (CC = "#extension GL_EXT_blend_func_extended : require\n" + CC), CC = (CC = (CC = (CC = (CC = (CC = (CC = CC.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (oC || lC ? "" : PC) + "void main(")
        } else {
          DC.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (CC = "invariant gl_Position;\n" + CC);
          if (-1 !== DC.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + CC
        }
        return CC
      }
    }
    var hC = lC(42444),
      kC = lC(42459),
      QC = lC(42461),
      rC = lC(42360),
      yC = lC(42401),
      iC = lC(42385),
      XC = lC(42466),
      RC = lC(42436);
    class EC {}
    class xC extends PC.c {
      get name() {
        return this._name
      }
      set name(CC) {
        this._name = CC
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return oC.e.ShadersRepository
      }
      static set ShadersRepository(CC) {
        oC.e.ShadersRepository = CC
      }
      get supportsUniformBuffers() {
        return this.hr > 1 && !this.disableUniformBuffers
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
      constructor(CC, DC, lC, oC) {
        if (lC = lC || {}, super(DC ?? lC.antialias, lC, oC), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !CC) return;
        let PC;
        if (CC.getContext) {
          if (PC = CC, void 0 === lC.preserveDrawingBuffer && (lC.preserveDrawingBuffer = !1), void 0 === lC.xrCompatible && (lC.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const CC = navigator.userAgent;
            for (const DC of xC.ExceptionList) {
              const oC = DC.key,
                aC = DC.targets;
              if (new RegExp(oC).test(CC)) {
                if (DC.capture && DC.captureConstraint) {
                  const lC = DC.capture,
                    oC = DC.captureConstraint,
                    aC = new RegExp(lC).exec(CC);
                  if (aC && aC.length > 0) {
                    if (parseInt(aC[aC.length - 1]) >= oC) continue
                  }
                }
                for (const CC of aC) switch (CC) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    lC.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, aC.v)(this._gl)
            } : (this._onContextLost = CC => {
              CC.preventDefault(), this._contextWasLost = !0, (0, aC.v)(this._gl), KC.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, PC.addEventListener("webglcontextrestored", this._onContextRestored, !1), lC.powerPreference = lC.powerPreference || "high-performance"), PC.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (lC.xrCompatible = !1), !lC.disableWebGL2Support) try {
            this._gl = PC.getContext("webgl2", lC) || PC.getContext("experimental-webgl2", lC), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (bC) {}
          if (!this._gl) {
            if (!PC) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = PC.getContext("webgl", lC) || PC.getContext("experimental-webgl", lC)
            } catch (bC) {
              throw new Error("WebGL not supported", {
                cause: bC
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = CC, PC = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const DC = this._gl.getContextAttributes();
          DC && (lC.stencil = DC.stencil)
        }
        this._sharedInit(PC), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== lC.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = lC.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let aC = 0; aC < this._caps.maxVertexAttribs; aC++) this._currentBufferPointers[aC] = new EC;
        this._shaderProcessor = this.hr > 1 ? new cC : new vC;
        const AC = `Babylon.js v${xC.Version}`;
        KC.c.Log(AC + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", AC);
        const LC = (0, aC.y)(this._gl);
        LC.validateShaderPrograms = this.validateShaderPrograms, LC.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(CC) {
        return null
      }
      areAllEffectsReady() {
        for (const CC in this._compiledEffects) {
          if (!this._compiledEffects[CC].isReady()) return !1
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
        const CC = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != CC && (this._glRenderer = this._gl.getParameter(CC.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(CC.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const DC = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!DC, this._alphaState = new RC.d(this._caps.blendParametersPerTarget), DC && (this._gl.blendEquationSeparateIndexed = DC.blendEquationSeparateiOES.bind(DC), this._gl.blendEquationIndexed = DC.blendEquationiOES.bind(DC), this._gl.blendFuncSeparateIndexed = DC.blendFuncSeparateiOES.bind(DC), this._gl.blendFuncIndexed = DC.blendFunciOES.bind(DC), this._gl.colorMaskIndexed = DC.colorMaskiOES.bind(DC), this._gl.disableIndexed = DC.disableiOES.bind(DC), this._gl.enableIndexed = DC.enableiOES.bind(DC)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const CC = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== CC) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = CC.drawBuffersWEBGL.bind(CC), this._caps.maxDrawBuffers = this._gl.getParameter(CC.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let DC = 0; DC < 16; DC++) this._gl["COLOR_ATTACHMENT" + DC + "_WEBGL"] = CC["COLOR_ATTACHMENT" + DC + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const CC = this._gl.getExtension("WEBGL_depth_texture");
          null != CC && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = CC.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const CC = this._gl.getExtension("OES_vertex_array_object");
          null != CC && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = CC.createVertexArrayOES.bind(CC), this._gl.bindVertexArray = CC.bindVertexArrayOES.bind(CC), this._gl.deleteVertexArray = CC.deleteVertexArrayOES.bind(CC))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const CC = this._gl.getExtension("ANGLE_instanced_arrays");
          null != CC ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = CC.drawArraysInstancedANGLE.bind(CC), this._gl.drawElementsInstanced = CC.drawElementsInstancedANGLE.bind(CC), this._gl.vertexAttribDivisor = CC.vertexAttribDivisorANGLE.bind(CC)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const CC = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            DC = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (CC && DC && (this._caps.highPrecisionShaderSupported = 0 !== CC.precision && 0 !== DC.precision, this._caps.shaderFloatPrecision = Math.min(CC.precision, DC.precision)), !this._shouldUseHighPrecisionShader) {
            const CC = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              DC = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            CC && DC && (this._caps.shaderFloatPrecision = Math.min(CC.precision, DC.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const CC = this._gl.getExtension("EXT_blend_minmax");
          null != CC && (this._caps.blendMinMax = !0, this._gl.MAX = CC.MAX_EXT, this._gl.MIN = CC.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const CC = this._gl.getExtension("EXT_sRGB");
            null != CC && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: CC.SRGB_EXT,
              SRGB8: CC.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: CC.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const CC = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== CC && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && CC)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let lC = 0; lC < this._maxSimultaneousTextures; lC++) this._nextFreeTextureSlots.push(lC);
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
      get hr() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const CC = this._workingCanvas.getContext("2d");
        CC && (this._workingContext = CC)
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
        const CC = this.getGlInfo();
        return CC && CC.renderer ? CC.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const PC = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = PC;
        let AC = 0;
        if (DC && CC) {
          let DC = !0;
          if (this._currentRenderTarget) {
            const lC = this._currentRenderTarget.texture?.format;
            if (void 0 !== lC && (0, XC.j)(lC)) {
              const lC = this._currentRenderTarget.texture?.type;
              void 0 !== lC && (0, XC.l)(lC) ? (xC._TempClearColorUint32[0] = 255 * CC.r, xC._TempClearColorUint32[1] = 255 * CC.g, xC._TempClearColorUint32[2] = 255 * CC.b, xC._TempClearColorUint32[3] = 255 * CC.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, xC._TempClearColorUint32), DC = !1) : (xC._TempClearColorInt32[0] = 255 * CC.r, xC._TempClearColorInt32[1] = 255 * CC.g, xC._TempClearColorInt32[2] = 255 * CC.b, xC._TempClearColorInt32[3] = 255 * CC.a, this._gl.clearBufferiv(this._gl.COLOR, 0, xC._TempClearColorInt32), DC = !1)
            }
          }
          DC && (this._gl.clearColor(CC.r, CC.g, CC.b, void 0 !== CC.a ? CC.a : 1), AC |= this._gl.COLOR_BUFFER_BIT)
        }
        lC && (this.FaC ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), AC |= this._gl.DEPTH_BUFFER_BIT), oC && (this._gl.clearStencil(aC), AC |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(AC)
      }
      _clearColorAttachment(CC, DC, lC, oC) {
        if ((0, XC.j)(lC)) {
          const lC = (0, XC.l)(oC),
            aC = lC ? xC._TempClearColorUint32 : xC._TempClearColorInt32;
          return aC[0] = DC.r, aC[1] = DC.g, aC[2] = DC.b, aC[3] = DC.a, void(lC ? this._gl.clearBufferuiv(this._gl.COLOR, CC, aC) : this._gl.clearBufferiv(this._gl.COLOR, CC, aC))
        }
        xC._TempClearColorFloat32[0] = DC.r, xC._TempClearColorFloat32[1] = DC.g, xC._TempClearColorFloat32[2] = DC.b, xC._TempClearColorFloat32[3] = DC.a, this._gl.clearBufferfv(this._gl.COLOR, CC, xC._TempClearColorFloat32)
      }
      _viewport(CC, DC, lC, oC) {
        CC === this._viewportCached.x && DC === this._viewportCached.y && lC === this._viewportCached.z && oC === this._viewportCached.w || (this._viewportCached.x = CC, this._viewportCached.y = DC, this._viewportCached.z = lC, this._viewportCached.w = oC, this._gl.viewport(CC, DC, lC, oC))
      }
      Ec() {
        super.Ec(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 ? arguments[3] : void 0,
          aC = arguments.length > 4 ? arguments[4] : void 0,
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const LC = CC;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = CC, this._integerMRTAttachmentsMask = !CC.isMulti && CC.texture && (0, XC.j)(CC.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(LC._framebuffer);
        const vC = this._gl;
        CC.isMulti || (CC.is2DArray || CC.is3D ? (vC.framebufferTextureLayer(vC.FRAMEBUFFER, vC.COLOR_ATTACHMENT0, CC.texture._hardwareTexture?.underlyingResource, PC, AC), LC._currentLOD = PC) : CC.isCube ? vC.framebufferTexture2D(vC.FRAMEBUFFER, vC.COLOR_ATTACHMENT0, vC.TEXTURE_CUBE_MAP_POSITIVE_X + DC, CC.texture._hardwareTexture?.underlyingResource, PC) : LC._currentLOD !== PC && (vC.framebufferTexture2D(vC.FRAMEBUFFER, vC.COLOR_ATTACHMENT0, vC.TEXTURE_2D, CC.texture._hardwareTexture?.underlyingResource, PC), LC._currentLOD = PC));
        const bC = CC._depthStencilTexture;
        if (bC) {
          CC.is3D && (CC.texture.width === bC.width && CC.texture.height === bC.height && CC.texture.depth === bC.depth || KC.c.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const lC = CC._depthStencilTextureWithStencil ? vC.DEPTH_STENCIL_ATTACHMENT : vC.DEPTH_ATTACHMENT;
          CC.is2DArray || CC.is3D ? vC.framebufferTextureLayer(vC.FRAMEBUFFER, lC, bC._hardwareTexture?.underlyingResource, PC, AC) : CC.isCube ? vC.framebufferTexture2D(vC.FRAMEBUFFER, lC, vC.TEXTURE_CUBE_MAP_POSITIVE_X + DC, bC._hardwareTexture?.underlyingResource, PC) : vC.framebufferTexture2D(vC.FRAMEBUFFER, lC, vC.TEXTURE_2D, bC._hardwareTexture?.underlyingResource, PC)
        }
        LC._MSAAFramebuffer && this._bindUnboundFramebuffer(LC._MSAAFramebuffer), this._cachedViewport && !aC ? this.setViewport(this._cachedViewport, lC, oC) : (lC || (lC = CC.width, PC && (lC /= Math.pow(2, PC))), oC || (oC = CC.height, PC && (oC /= Math.pow(2, PC))), this._viewport(0, 0, lC, oC)), this.wipeCaches()
      }
      setStateCullFaceType(CC, DC) {
        const lC = this.cullBackFaces ?? CC ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== lC || DC) && (this._depthCullingState.cullFace = lC)
      }
      setState(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aC = arguments.length > 4 ? arguments[4] : void 0,
          PC = arguments.length > 5 ? arguments[5] : void 0,
          AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== CC || lC) && (this._depthCullingState.cull = CC), this.setStateCullFaceType(aC, lC), this.setZOffset(DC), this.setZOffsetUnits(AC);
        const KC = oC ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== KC || lC) && (this._depthCullingState.frontFace = KC), this._stencilStateComposer.stencilMaterial = PC
      }
      _resolveAndGenerateMipMapsFramebuffer(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        CC.disableAutomaticMSAAResolve || (CC.isMulti ? this.resolveMultiFramebuffer(CC) : this.resolveFramebuffer(CC)), DC || (CC.isMulti ? this.generateMipMapsMultiFramebuffer(CC) : this.generateMipMapsFramebuffer(CC))
      }
      _bindUnboundFramebuffer(CC) {
        this._currentFramebuffer !== CC && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, CC), this._currentFramebuffer = CC)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(CC) {
        const DC = this._getTextureTarget(CC);
        this._bindTextureDirectly(DC, CC, !0), this._gl.generateMipmap(DC), this._bindTextureDirectly(DC, null)
      }
      unBindFramebuffer(CC, DC, lC) {
        const oC = CC;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(CC, DC), lC && (oC._MSAAFramebuffer && this._bindUnboundFramebuffer(oC._framebuffer), lC()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(CC) {
        CC.isMulti || !CC.texture?.generateMipMaps || CC.isCube || this.generateMipmaps(CC.texture)
      }
      resolveFramebuffer(CC) {
        const DC = CC,
          lC = this._gl;
        if (!DC._MSAAFramebuffer || DC.isMulti) return;
        let oC = DC.resolveMSAAColors ? lC.COLOR_BUFFER_BIT : 0;
        oC |= DC._generateDepthBuffer && DC.resolveMSAADepth ? lC.DEPTH_BUFFER_BIT : 0, oC |= DC._generateStencilBuffer && DC.resolveMSAAStencil ? lC.STENCIL_BUFFER_BIT : 0, lC.bindFramebuffer(lC.READ_FRAMEBUFFER, DC._MSAAFramebuffer), lC.bindFramebuffer(lC.DRAW_FRAMEBUFFER, DC._framebuffer), lC.blitFramebuffer(0, 0, CC.width, CC.height, 0, 0, CC.width, CC.height, oC, lC.NEAREST)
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
      createVertexBuffer(CC, DC, lC) {
        return this._createVertexBuffer(CC, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(CC, DC) {
        const lC = this._gl.createBuffer();
        if (!lC) throw new Error("Unable to create vertex buffer");
        const oC = new hC.e(lC);
        return this.bindArrayBuffer(oC), "number" !== typeof CC ? CC instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(CC), DC), oC.mc = 4 * CC.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, CC, DC), oC.mc = CC.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(CC), DC), oC.mc = CC), this._resetVertexBufferBinding(), oC.references = 1, oC
      }
      createDynamicVertexBuffer(CC, DC) {
        return this._createVertexBuffer(CC, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(CC, DC, lC) {
        const oC = this._gl.createBuffer(),
          aC = new hC.e(oC);
        if (!oC) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(aC);
        const PC = this._normalizeIndexData(CC);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, PC, DC ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), aC.references = 1, aC.is32Bits = 4 === PC.BYTES_PER_ELEMENT, aC
      }
      _normalizeIndexData(CC) {
        if (2 === CC.BYTES_PER_ELEMENT) return CC;
        if (this._caps.uintIndices) {
          if (CC instanceof Uint32Array) return CC;
          for (let DC = 0; DC < CC.length; DC++)
            if (CC[DC] >= 65535) return new Uint32Array(CC);
          return new Uint16Array(CC)
        }
        return new Uint16Array(CC)
      }
      bindArrayBuffer(CC) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(CC, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(CC, DC, lC) {
        const oC = CC.program,
          aC = this._gl.getUniformBlockIndex(oC, DC);
        this._gl.uniformBlockBinding(oC, aC, lC)
      }
      bindIndexBuffer(CC) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(CC, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(CC, DC) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[DC] !== CC) && (this._gl.bindBuffer(DC, CC ? CC.underlyingResource : null), this._currentBoundBuffer[DC] = CC)
      }
      updateArrayBuffer(CC) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, CC)
      }
      _vertexAttribPointer(CC, DC, lC, oC, aC, PC, AC) {
        const KC = this._currentBufferPointers[DC];
        if (!KC) return;
        let LC = !1;
        KC.active ? (KC.buffer !== CC && (KC.buffer = CC, LC = !0), KC.size !== lC && (KC.size = lC, LC = !0), KC.type !== oC && (KC.type = oC, LC = !0), KC.normalized !== aC && (KC.normalized = aC, LC = !0), KC.stride !== PC && (KC.stride = PC, LC = !0), KC.offset !== AC && (KC.offset = AC, LC = !0)) : (LC = !0, KC.active = !0, KC.index = DC, KC.size = lC, KC.type = oC, KC.normalized = aC, KC.stride = PC, KC.offset = AC, KC.buffer = CC), (LC || this._vaoRecordInProgress) && (this.bindArrayBuffer(CC), oC === this._gl.UNSIGNED_INT || oC === this._gl.INT ? this._gl.vertexAttribIPointer(DC, lC, oC, PC, AC) : this._gl.vertexAttribPointer(DC, lC, oC, aC, PC, AC))
      }
      _bindIndexBufferWithCache(CC) {
        null != CC && this._cachedIndexBuffer !== CC && (this._cachedIndexBuffer = CC, this.bindIndexBuffer(CC), this._uintIndicesCurrentlySet = CC.is32Bits)
      }
      _bindVertexBuffersAttributes(CC, DC, lC) {
        const oC = DC.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let aC = 0; aC < oC.length; aC++) {
          const PC = DC.getAttributeLocation(aC);
          if (PC >= 0) {
            const DC = oC[aC];
            let AC = null;
            if (lC && (AC = lC[DC]), AC || (AC = CC[DC]), !AC) continue;
            this._gl.enableVertexAttribArray(PC), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[PC] = !0);
            const KC = AC.getBuffer();
            KC && (this._vertexAttribPointer(KC, PC, AC.getSize(), AC.type, AC.normalized, AC.byteStride, AC.byteOffset), AC.getIsInstanced() && (this._gl.vertexAttribDivisor(PC, AC.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(PC), this._currentInstanceBuffers.push(KC))))
          }
        }
      }
      recordVertexArrayObject(CC, DC, lC, oC) {
        const aC = this._gl.createVertexArray();
        if (!aC) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(aC), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(CC, lC, oC), this.bindIndexBuffer(DC), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), aC
      }
      bindVertexArrayObject(CC, DC) {
        this._cachedVertexArrayObject !== CC && (this._cachedVertexArrayObject = CC, this._gl.bindVertexArray(CC), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != DC && DC.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(CC, DC, lC, oC, aC) {
        if (this._cachedVertexBuffers !== CC || this._cachedEffectForVertexBuffers !== aC) {
          this._cachedVertexBuffers = CC, this._cachedEffectForVertexBuffers = aC;
          const DC = aC.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let PC = 0;
          for (let AC = 0; AC < DC; AC++)
            if (AC < lC.length) {
              const DC = aC.getAttributeLocation(AC);
              DC >= 0 && (this._gl.enableVertexAttribArray(DC), this._vertexAttribArraysEnabled[DC] = !0, this._vertexAttribPointer(CC, DC, lC[AC], this._gl.FLOAT, !1, oC, PC)), PC += 4 * lC[AC]
            }
        }
        this._bindIndexBufferWithCache(DC)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(CC, DC, lC, oC) {
        this._cachedVertexBuffers === CC && this._cachedEffectForVertexBuffers === lC || (this._cachedVertexBuffers = CC, this._cachedEffectForVertexBuffers = lC, this._bindVertexBuffersAttributes(CC, lC, oC)), this._bindIndexBufferWithCache(DC)
      }
      unbindInstanceAttributes() {
        let CC;
        for (let DC = 0, lC = this._currentInstanceLocations.length; DC < lC; DC++) {
          const lC = this._currentInstanceBuffers[DC];
          CC != lC && lC.references && (CC = lC, this.bindArrayBuffer(lC));
          const oC = this._currentInstanceLocations[DC];
          this._gl.vertexAttribDivisor(oC, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(CC) {
        this._gl.deleteVertexArray(CC)
      }
      _releaseBuffer(CC) {
        return CC.references--, 0 === CC.references && (this._deleteBuffer(CC), !0)
      }
      _deleteBuffer(CC) {
        this._gl.deleteBuffer(CC.underlyingResource)
      }
      updateAndBindInstancesBuffer(CC, DC, lC) {
        if (this.bindArrayBuffer(CC), DC && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, DC), void 0 !== lC[0].index) this.bindInstancesBuffer(CC, lC, !0);
        else
          for (let oC = 0; oC < 4; oC++) {
            const DC = lC[oC];
            this._vertexAttribArraysEnabled[DC] || (this._gl.enableVertexAttribArray(DC), this._vertexAttribArraysEnabled[DC] = !0), this._vertexAttribPointer(CC, DC, 4, this._gl.FLOAT, !1, 64, 16 * oC), this._gl.vertexAttribDivisor(DC, 1), this._currentInstanceLocations.push(DC), this._currentInstanceBuffers.push(CC)
          }
      }
      bindInstancesBuffer(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(CC);
        let oC = 0;
        if (lC)
          for (let aC = 0; aC < DC.length; aC++) {
            oC += 4 * DC[aC].attributeSize
          }
        for (let aC = 0; aC < DC.length; aC++) {
          const lC = DC[aC];
          void 0 === lC.index && (lC.index = this._currentEffect.getAttributeLocationByName(lC.attributeName)), lC.index < 0 || (this._vertexAttribArraysEnabled[lC.index] || (this._gl.enableVertexAttribArray(lC.index), this._vertexAttribArraysEnabled[lC.index] = !0), this._vertexAttribPointer(CC, lC.index, lC.attributeSize, lC.attributeType || this._gl.FLOAT, lC.normalized || !1, oC, lC.offset), this._gl.vertexAttribDivisor(lC.index, void 0 === lC.divisor ? 1 : lC.divisor), this._currentInstanceLocations.push(lC.index), this._currentInstanceBuffers.push(CC))
        }
      }
      disableInstanceAttributeByName(CC) {
        if (!this._currentEffect) return;
        const DC = this._currentEffect.getAttributeLocationByName(CC);
        this.disableInstanceAttribute(DC)
      }
      disableInstanceAttribute(CC) {
        let DC, lC = !1;
        for (; - 1 !== (DC = this._currentInstanceLocations.indexOf(CC));) this._currentInstanceLocations.splice(DC, 1), this._currentInstanceBuffers.splice(DC, 1), lC = !0;
        lC && (this._gl.vertexAttribDivisor(CC, 0), this.disableAttributeByIndex(CC))
      }
      disableAttributeByIndex(CC) {
        this._gl.disableVertexAttribArray(CC), this._vertexAttribArraysEnabled[CC] = !1, this._currentBufferPointers[CC].active = !1
      }
      draw(CC, DC, lC, oC) {
        this.drawElementsType(CC ? 0 : 1, DC, lC, oC)
      }
      drawPointClouds(CC, DC, lC) {
        this.drawArraysType(2, CC, DC, lC)
      }
      drawUnIndexed(CC, DC, lC, oC) {
        this.drawArraysType(CC ? 0 : 1, DC, lC, oC)
      }
      drawElementsType(CC, DC, lC, oC) {
        this.applyStates(), this._reportDrawCall();
        const aC = this._drawMode(CC),
          PC = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          AC = this._uintIndicesCurrentlySet ? 4 : 2;
        oC ? this._gl.drawElementsInstanced(aC, lC, PC, DC * AC, oC) : this._gl.drawElements(aC, lC, PC, DC * AC)
      }
      drawArraysType(CC, DC, lC, oC) {
        this.applyStates(), this._reportDrawCall();
        const aC = this._drawMode(CC);
        oC ? this._gl.drawArraysInstanced(aC, DC, lC, oC) : this._gl.drawArrays(aC, DC, lC)
      }
      _drawMode(CC) {
        switch (CC) {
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
      _releaseEffect(CC) {
        this._compiledEffects[CC._key] && delete this._compiledEffects[CC._key];
        const DC = CC.getPipelineContext();
        DC && this._deletePipelineContext(DC)
      }
      _deletePipelineContext(CC) {
        const DC = CC;
        DC && DC.program && (DC.program.__SPECTOR_rebuildProgram = null, (0, iC.l)(DC), this._gl && (this._currentProgram === DC.program && this._setProgram(null), this._gl.deleteProgram(DC.program)))
      }
      _getGlobalDefines(CC) {
        return (0, yC.l)(CC, this.isNDCHalfZRange, this.FaC, this.useExactSrgbConversions)
      }
      createEffect(CC, DC, lC, PC, AC, KC, LC, vC, bC) {
        let cC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          hC = arguments.length > 10 ? arguments[10] : void 0;
        const kC = "string" === typeof CC ? CC : CC.vertexToken || CC.vertexSource || CC.vertexElement || CC.vertex,
          QC = "string" === typeof CC ? CC : CC.fragmentToken || CC.fragmentSource || CC.fragmentElement || CC.fragment,
          rC = this._getGlobalDefines(),
          yC = void 0 !== DC.attributes;
        let iC = AC ?? DC.defines ?? "";
        rC && (iC += rC);
        const XC = kC + "+" + QC + "@" + iC;
        if (this._compiledEffects[XC]) {
          const CC = this._compiledEffects[XC];
          return LC && CC.isReady() && LC(CC), CC._refCount++, CC
        }
        this._gl && (0, aC.y)(this._gl);
        const RC = new oC.e(CC, DC, yC ? this : lC, PC, this, AC, KC, LC, vC, bC, XC, DC.shaderLanguage ?? cC, DC.extraInitializationsAsync ?? hC);
        return this._compiledEffects[XC] = RC, RC
      }
      _getShaderSource(CC) {
        return this._gl.getShaderSource(CC)
      }
      createRawShaderProgram(CC, DC, lC, oC) {
        let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const AC = (0, aC.y)(this._gl);
        return AC._contextWasLost = this._contextWasLost, AC.validateShaderPrograms = this.validateShaderPrograms, (0, aC.p)(CC, DC, lC, oC || this._gl, PC)
      }
      createShaderProgram(CC, DC, lC, oC, PC) {
        let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const KC = (0, aC.y)(this._gl);
        return KC._contextWasLost = this._contextWasLost, KC.validateShaderPrograms = this.validateShaderPrograms, (0, aC.t)(CC, DC, lC, oC, PC || this._gl, AC)
      }
      inlineShaderCode(CC) {
        return CC
      }
      createPipelineContext(CC) {
        if (this._gl) {
          (0, aC.y)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const DC = (0, aC.o)(this._gl, CC);
        return DC.engine = this, DC
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(CC) {
        return (0, aC.g)(CC, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(CC, DC, lC, oC, PC, AC, KC, LC, vC, bC, cC) {
        const hC = (0, aC.y)(this._gl);
        return hC._contextWasLost = this._contextWasLost, hC.validateShaderPrograms = this.validateShaderPrograms, hC._createShaderProgramInjection = this._createShaderProgram.bind(this), hC.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), hC.createShaderProgramInjection = this.createShaderProgram.bind(this), hC.loadFileInjection = this._loadFile.bind(this), (0, aC.l)(CC, DC, lC, oC, PC, AC, KC, LC, vC, bC, cC)
      }
      _createShaderProgram(CC, DC, lC, oC) {
        let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, aC.b)(CC, DC, lC, oC, PC)
      }
      _isRenderingStateCompiled(CC) {
        return !this._isDisposed && (0, aC.j)(CC, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(CC, DC) {
        (0, aC.e)(CC, DC)
      }
      getUniforms(CC, DC) {
        const lC = new Array,
          oC = CC;
        for (let aC = 0; aC < DC.length; aC++) lC.push(this._gl.getUniformLocation(oC.program, DC[aC]));
        return lC
      }
      getAttributes(CC, DC) {
        const lC = [],
          oC = CC;
        for (let PC = 0; PC < DC.length; PC++) try {
          lC.push(this._gl.getAttribLocation(oC.program, DC[PC]))
        } catch (aC) {
          lC.push(-1)
        }
        return lC
      }
      enableEffect(CC) {
        (CC = null !== CC && (0, AC.c)(CC) ? CC.effect : CC) && CC !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(CC), this._currentEffect = CC, CC.onBind && CC.onBind(CC), CC._onBindObservable && CC._onBindObservable.notifyObservers(CC))
      }
      setInt(CC, DC) {
        return !!CC && (this._gl.uniform1i(CC, DC), !0)
      }
      setInt2(CC, DC, lC) {
        return !!CC && (this._gl.uniform2i(CC, DC, lC), !0)
      }
      setInt3(CC, DC, lC, oC) {
        return !!CC && (this._gl.uniform3i(CC, DC, lC, oC), !0)
      }
      setInt4(CC, DC, lC, oC, aC) {
        return !!CC && (this._gl.uniform4i(CC, DC, lC, oC, aC), !0)
      }
      setIntArray(CC, DC) {
        return !!CC && (this._gl.uniform1iv(CC, DC), !0)
      }
      setIntArray2(CC, DC) {
        return !(!CC || DC.length % 2 !== 0) && (this._gl.uniform2iv(CC, DC), !0)
      }
      setIntArray3(CC, DC) {
        return !(!CC || DC.length % 3 !== 0) && (this._gl.uniform3iv(CC, DC), !0)
      }
      setIntArray4(CC, DC) {
        return !(!CC || DC.length % 4 !== 0) && (this._gl.uniform4iv(CC, DC), !0)
      }
      setUInt(CC, DC) {
        return !!CC && (this._gl.uniform1ui(CC, DC), !0)
      }
      setUInt2(CC, DC, lC) {
        return !!CC && (this._gl.uniform2ui(CC, DC, lC), !0)
      }
      setUInt3(CC, DC, lC, oC) {
        return !!CC && (this._gl.uniform3ui(CC, DC, lC, oC), !0)
      }
      setUInt4(CC, DC, lC, oC, aC) {
        return !!CC && (this._gl.uniform4ui(CC, DC, lC, oC, aC), !0)
      }
      setUIntArray(CC, DC) {
        return !!CC && (this._gl.uniform1uiv(CC, DC), !0)
      }
      setUIntArray2(CC, DC) {
        return !(!CC || DC.length % 2 !== 0) && (this._gl.uniform2uiv(CC, DC), !0)
      }
      setUIntArray3(CC, DC) {
        return !(!CC || DC.length % 3 !== 0) && (this._gl.uniform3uiv(CC, DC), !0)
      }
      setUIntArray4(CC, DC) {
        return !(!CC || DC.length % 4 !== 0) && (this._gl.uniform4uiv(CC, DC), !0)
      }
      setArray(CC, DC) {
        return !!CC && (!(DC.length < 1) && (this._gl.uniform1fv(CC, DC), !0))
      }
      setArray2(CC, DC) {
        return !(!CC || DC.length % 2 !== 0) && (this._gl.uniform2fv(CC, DC), !0)
      }
      setArray3(CC, DC) {
        return !(!CC || DC.length % 3 !== 0) && (this._gl.uniform3fv(CC, DC), !0)
      }
      setArray4(CC, DC) {
        return !(!CC || DC.length % 4 !== 0) && (this._gl.uniform4fv(CC, DC), !0)
      }
      setMatrices(CC, DC) {
        return !!CC && (this._gl.uniformMatrix4fv(CC, !1, DC), !0)
      }
      setMatrix3x3(CC, DC) {
        return !!CC && (this._gl.uniformMatrix3fv(CC, !1, DC), !0)
      }
      setMatrix2x2(CC, DC) {
        return !!CC && (this._gl.uniformMatrix2fv(CC, !1, DC), !0)
      }
      setFloat(CC, DC) {
        return !!CC && (this._gl.uniform1f(CC, DC), !0)
      }
      setFloat2(CC, DC, lC) {
        return !!CC && (this._gl.uniform2f(CC, DC, lC), !0)
      }
      setFloat3(CC, DC, lC, oC) {
        return !!CC && (this._gl.uniform3f(CC, DC, lC, oC), !0)
      }
      setFloat4(CC, DC, lC, oC, aC) {
        return !!CC && (this._gl.uniform4f(CC, DC, lC, oC, aC), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const CC = this._colorWrite;
          this._gl.colorMask(CC, CC, CC, CC)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(CC) {
        this.preventCacheWipeBetweenFrames && !CC || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), CC && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(CC, DC) {
        const lC = this._gl;
        let oC = lC.NEAREST,
          aC = lC.NEAREST,
          PC = !1;
        switch (CC) {
          case 11:
            oC = lC.LINEAR, aC = DC ? lC.LINEAR_MIPMAP_NEAREST : lC.LINEAR;
            break;
          case 3:
            oC = lC.LINEAR, PC = !0, aC = DC ? lC.LINEAR_MIPMAP_LINEAR : lC.LINEAR;
            break;
          case 8:
            PC = !0, oC = lC.NEAREST, aC = DC ? lC.NEAREST_MIPMAP_LINEAR : lC.NEAREST;
            break;
          case 4:
            oC = lC.NEAREST, aC = DC ? lC.NEAREST_MIPMAP_NEAREST : lC.NEAREST;
            break;
          case 5:
            oC = lC.NEAREST, aC = DC ? lC.LINEAR_MIPMAP_NEAREST : lC.LINEAR;
            break;
          case 6:
            PC = !0, oC = lC.NEAREST, aC = DC ? lC.LINEAR_MIPMAP_LINEAR : lC.LINEAR;
            break;
          case 7:
            oC = lC.NEAREST, aC = lC.LINEAR;
            break;
          case 1:
            oC = lC.NEAREST, aC = lC.NEAREST;
            break;
          case 9:
            oC = lC.LINEAR, aC = DC ? lC.NEAREST_MIPMAP_NEAREST : lC.NEAREST;
            break;
          case 10:
            PC = !0, oC = lC.LINEAR, aC = DC ? lC.NEAREST_MIPMAP_LINEAR : lC.NEAREST;
            break;
          case 2:
            oC = lC.LINEAR, aC = lC.LINEAR;
            break;
          case 12:
            oC = lC.LINEAR, aC = lC.NEAREST
        }
        return {
          min: aC,
          mag: oC,
          hasMipMaps: PC
        }
      }
      _createTexture() {
        const CC = this._gl.createTexture();
        if (!CC) throw new Error("Unable to create texture");
        return CC
      }
      _createHardwareTexture() {
        return new QC.c(this._createTexture(), this._gl)
      }
      _createInternalTexture(CC, DC) {
        let lC, oC, aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          PC = !1,
          AC = 0,
          LC = 3,
          vC = 5,
          bC = !1,
          cC = 1,
          hC = !1,
          kC = 0,
          QC = !1;
        void 0 !== DC && "object" === typeof DC ? (lC = !!DC.generateMipMaps, PC = !!DC.createMipMaps, AC = void 0 === DC.type ? 0 : DC.type, LC = void 0 === DC.samplingMode ? 3 : DC.samplingMode, vC = void 0 === DC.format ? 5 : DC.format, bC = void 0 !== DC.useSRGBBuffer && DC.useSRGBBuffer, cC = DC.samples ?? 1, oC = DC.label, hC = !!DC.createMSAATexture, kC = DC.comparisonFunction || 0, QC = !!DC.isCube) : lC = !!DC, bC && (bC = this._caps.supportSRGBBuffers && (this.hr > 1 || this.isWebGPU)), (1 !== AC || this._caps.textureFloatLinearFiltering) && (2 !== AC || this._caps.textureHalfFloatLinearFiltering) || (LC = 1), 1 !== AC || this._caps.textureFloat || (AC = 0, KC.c.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const yC = (0, XC.f)(vC),
          iC = (0, XC.e)(vC),
          RC = this._gl,
          EC = new rC.c(this, aC),
          xC = CC.width || CC,
          nC = CC.height || CC,
          wC = CC.depth || 0,
          uC = CC.layers || 0,
          jC = this._getSamplingParameters(LC, (lC || PC) && !yC),
          SC = 0 !== uC ? RC.TEXTURE_2D_ARRAY : 0 !== wC ? RC.TEXTURE_3D : QC ? RC.TEXTURE_CUBE_MAP : RC.TEXTURE_2D,
          BC = yC ? this._getInternalFormatFromDepthTextureFormat(vC, !0, iC) : this._getRGBABufferInternalSizedFormat(AC, vC, bC),
          sC = yC ? iC ? RC.DEPTH_STENCIL : RC.DEPTH_COMPONENT : this._getInternalFormat(vC),
          ZC = yC ? this._getWebGLTextureTypeFromDepthTextureFormat(vC) : this._getWebGLTextureType(AC);
        if (this._bindTextureDirectly(SC, EC), 0 !== uC) EC.is2DArray = !0, RC.texImage3D(SC, 0, BC, xC, nC, uC, 0, sC, ZC, null);
        else if (0 !== wC) EC.is3D = !0, RC.texImage3D(SC, 0, BC, xC, nC, wC, 0, sC, ZC, null);
        else if (QC) {
          EC.isCube = !0;
          for (let CC = 0; CC < 6; CC++) RC.texImage2D(RC.TEXTURE_CUBE_MAP_POSITIVE_X + CC, 0, BC, xC, nC, 0, sC, ZC, null)
        } else RC.texImage2D(SC, 0, BC, xC, nC, 0, sC, ZC, null);
        if (RC.texParameteri(SC, RC.TEXTURE_MAG_FILTER, jC.mag), RC.texParameteri(SC, RC.TEXTURE_MIN_FILTER, jC.min), RC.texParameteri(SC, RC.TEXTURE_WRAP_S, RC.CLAMP_TO_EDGE), RC.texParameteri(SC, RC.TEXTURE_WRAP_T, RC.CLAMP_TO_EDGE), yC && this.hr > 1 && (0 === kC ? (RC.texParameteri(SC, RC.TEXTURE_COMPARE_FUNC, 515), RC.texParameteri(SC, RC.TEXTURE_COMPARE_MODE, RC.NONE)) : (RC.texParameteri(SC, RC.TEXTURE_COMPARE_FUNC, kC), RC.texParameteri(SC, RC.TEXTURE_COMPARE_MODE, RC.COMPARE_REF_TO_TEXTURE))), (lC || PC) && this._gl.generateMipmap(SC), this._bindTextureDirectly(SC, null), EC._useSRGBBuffer = bC, EC.baseWidth = xC, EC.baseHeight = nC, EC.width = xC, EC.height = nC, EC.depth = uC || wC, EC.isReady = !0, EC.samples = cC, EC.generateMipMaps = lC, EC.samplingMode = LC, EC.type = AC, EC.format = vC, EC.label = oC, EC.comparisonFunction = kC, this._internalTexturesCache.push(EC), hC) {
          let CC;
          if (CC = (0, XC.f)(EC.format) ? this._setupFramebufferDepthAttachments((0, XC.e)(EC.format), 19 !== EC.format, EC.width, EC.height, cC, EC.format, !0) : this._createRenderBuffer(EC.width, EC.height, cC, -1, this._getRGBABufferInternalSizedFormat(EC.type, EC.format, EC._useSRGBBuffer), -1), !CC) throw new Error("Unable to create render buffer");
          EC._autoMSAAManagement = !0;
          let DC = EC._hardwareTexture;
          DC || (DC = EC._hardwareTexture = this._createHardwareTexture()), DC.addMSAARenderBuffer(CC)
        }
        return EC
      }
      _getUseSRGBBuffer(CC, DC) {
        return CC && this._caps.supportSRGBBuffers && (this.hr > 1 || DC)
      }
      createTexture(CC, DC, lC, oC) {
        var aC = this;
        let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          LC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          vC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          bC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          cC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          hC = arguments.length > 11 ? arguments[11] : void 0,
          kC = arguments.length > 12 ? arguments[12] : void 0,
          QC = arguments.length > 13 ? arguments[13] : void 0,
          yC = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(CC, DC, lC, oC, PC, AC, KC, (function() {
          for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
          return aC._prepareWebGLTexture(...DC, bC)
        }), ((CC, DC, lC, aC, PC, AC) => {
          const KC = this._gl,
            LC = lC.width === CC && lC.height === DC;
          PC._creationFlags = QC ?? 0;
          const vC = this._getTexImageParametersForCreateTexture(PC.format, PC._useSRGBBuffer);
          if (LC) return KC.texImage2D(KC.TEXTURE_2D, 0, vC.internalFormat, vC.format, vC.type, lC), !1;
          const bC = this._caps.maxTextureSize;
          if (lC.width > bC || lC.height > bC || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = CC, this._workingCanvas.height = DC, this._workingContext.drawImage(lC, 0, 0, lC.width, lC.height, 0, 0, CC, DC), KC.texImage2D(KC.TEXTURE_2D, 0, vC.internalFormat, vC.format, vC.type, this._workingCanvas), PC.width = CC, PC.height = DC, !1);
          {
            const CC = new rC.c(this, 2);
            this._bindTextureDirectly(KC.TEXTURE_2D, CC, !0), KC.texImage2D(KC.TEXTURE_2D, 0, vC.internalFormat, vC.format, vC.type, lC), this._rescaleTexture(CC, PC, oC, vC.format, (() => {
              this._releaseTexture(CC), this._bindTextureDirectly(KC.TEXTURE_2D, PC, !0), AC()
            }))
          }
          return !0
        }), LC, vC, bC, cC, hC, kC, yC)
      }
      _getTexImageParametersForCreateTexture(CC, DC) {
        let lC, oC;
        return 1 === this.hr ? (lC = this._getInternalFormat(CC, DC), oC = lC) : (lC = this._getInternalFormat(CC, !1), oC = this._getRGBABufferInternalSizedFormat(0, CC, DC)), {
          internalFormat: oC,
          format: lC,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(CC, DC, lC, oC, aC) {}
      _unpackFlipY(CC) {
        this._unpackFlipYCached !== CC && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, CC ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = CC))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(CC) {
        return CC.isCube ? this._gl.TEXTURE_CUBE_MAP : CC.is3D ? this._gl.TEXTURE_3D : CC.is2DArray || CC.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = this._getTextureTarget(DC),
          aC = this._getSamplingParameters(CC, DC.useMipMaps || lC);
        this._setTextureParameterInteger(oC, this._gl.TEXTURE_MAG_FILTER, aC.mag, DC), this._setTextureParameterInteger(oC, this._gl.TEXTURE_MIN_FILTER, aC.min), lC && aC.hasMipMaps && (DC.generateMipMaps = !0, this._gl.generateMipmap(oC)), this._bindTextureDirectly(oC, null), DC.samplingMode = CC
      }
      updateTextureDimensions(CC, DC, lC) {}
      updateTextureWrappingMode(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const aC = this._getTextureTarget(CC);
        null !== DC && (this._setTextureParameterInteger(aC, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(DC), CC), CC._cachedWrapU = DC), null !== lC && (this._setTextureParameterInteger(aC, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(lC), CC), CC._cachedWrapV = lC), (CC.is2DArray || CC.is3D) && null !== oC && (this._setTextureParameterInteger(aC, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(oC), CC), CC._cachedWrapR = oC), this._bindTextureDirectly(aC, null)
      }
      _uploadCompressedDataToTextureDirectly(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const KC = this._gl;
        let LC = KC.TEXTURE_2D;
        if (CC.isCube && (LC = KC.TEXTURE_CUBE_MAP_POSITIVE_X + PC), CC._useSRGBBuffer) switch (DC) {
          case 37492:
          case 36196:
            this._caps.etc2 ? DC = KC.COMPRESSED_SRGB8_ETC2 : CC._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? DC = KC.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : CC._useSRGBBuffer = !1;
            break;
          case 36492:
            DC = KC.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            DC = KC.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? DC = KC.COMPRESSED_SRGB_S3TC_DXT1_EXT : CC._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? DC = KC.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : CC._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? DC = KC.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : CC._useSRGBBuffer = !1;
            break;
          default:
            CC._useSRGBBuffer = !1
        }
        if (CC.generateMipMaps) {
          const PC = CC._hardwareTexture;
          PC.memoryAllocated || (KC.texStorage2D(CC.isCube ? KC.TEXTURE_CUBE_MAP : KC.TEXTURE_2D, Math.floor(Math.log2(Math.max(lC, oC))) + 1, DC, CC.width, CC.height), PC.memoryAllocated = !0), this._gl.compressedTexSubImage2D(LC, AC, 0, 0, lC, oC, DC, aC)
        } else this._gl.compressedTexImage2D(LC, AC, DC, lC, oC, 0, aC)
      }
      _uploadDataToTextureDirectly(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aC = arguments.length > 4 ? arguments[4] : void 0,
          PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const AC = this._gl,
          KC = this._getWebGLTextureType(CC.type),
          LC = this._getInternalFormat(CC.format),
          vC = void 0 === aC ? this._getRGBABufferInternalSizedFormat(CC.type, CC.format, CC._useSRGBBuffer) : this._getInternalFormat(aC, CC._useSRGBBuffer);
        this._unpackFlipY(CC.invertY);
        let bC = AC.TEXTURE_2D;
        CC.isCube && (bC = AC.TEXTURE_CUBE_MAP_POSITIVE_X + lC);
        const cC = Math.round(Math.log(CC.width) * Math.LOG2E),
          hC = Math.round(Math.log(CC.height) * Math.LOG2E),
          kC = PC ? CC.width : Math.pow(2, Math.max(cC - oC, 0)),
          QC = PC ? CC.height : Math.pow(2, Math.max(hC - oC, 0));
        AC.texImage2D(bC, oC, vC, kC, QC, 0, LC, KC, DC)
      }
      updateTextureData(CC, DC, lC, oC, aC, PC) {
        let AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const vC = this._gl,
          bC = this._getWebGLTextureType(CC.type),
          cC = this._getInternalFormat(CC.format);
        this._unpackFlipY(CC.invertY);
        let hC = vC.TEXTURE_2D,
          kC = vC.TEXTURE_2D;
        CC.isCube && (kC = vC.TEXTURE_CUBE_MAP_POSITIVE_X + AC, hC = vC.TEXTURE_CUBE_MAP), this._bindTextureDirectly(hC, CC, !0), vC.texSubImage2D(kC, KC, lC, oC, aC, PC, cC, bC, DC), LC && this._gl.generateMipmap(kC), this._bindTextureDirectly(hC, null)
      }
      _uploadArrayBufferViewToTexture(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aC = this._gl,
          PC = CC.isCube ? aC.TEXTURE_CUBE_MAP : aC.TEXTURE_2D;
        this._bindTextureDirectly(PC, CC, !0), this._uploadDataToTextureDirectly(CC, DC, lC, oC), this._bindTextureDirectly(PC, null, !0)
      }
      _prepareWebGLTextureContinuation(CC, DC, lC, oC, aC) {
        const PC = this._gl;
        if (!PC) return;
        const AC = this._getSamplingParameters(aC, !lC);
        PC.texParameteri(PC.TEXTURE_2D, PC.TEXTURE_MAG_FILTER, AC.mag), PC.texParameteri(PC.TEXTURE_2D, PC.TEXTURE_MIN_FILTER, AC.min), lC || oC || PC.generateMipmap(PC.TEXTURE_2D), this._bindTextureDirectly(PC.TEXTURE_2D, null), DC && DC.removePendingData(CC), CC.onLoadedObservable.notifyObservers(CC), CC.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
        const bC = this.getCaps().maxTextureSize,
          cC = Math.min(bC, this.needPOTTextures ? (0, kC.i)(oC.width, bC) : oC.width),
          hC = Math.min(bC, this.needPOTTextures ? (0, kC.i)(oC.height, bC) : oC.height),
          QC = this._gl;
        QC && (CC._hardwareTexture ? (this._bindTextureDirectly(QC.TEXTURE_2D, CC, !0), this._unpackFlipY(void 0 === aC || !!aC), CC.baseWidth = oC.width, CC.baseHeight = oC.height, CC.width = cC, CC.height = hC, CC.isReady = !0, CC.type = -1 !== CC.type ? CC.type : 0, CC.format = -1 !== CC.format ? CC.format : vC ?? (".jpg" !== DC || CC._useSRGBBuffer ? 5 : 4), KC(cC, hC, oC, DC, CC, (() => {
          this._prepareWebGLTextureContinuation(CC, lC, PC, AC, LC)
        })) || this._prepareWebGLTextureContinuation(CC, lC, PC, AC, LC)) : lC && lC.removePendingData(CC))
      }
      _getInternalFormatFromDepthTextureFormat(CC, DC, lC) {
        const oC = this._gl;
        if (!DC) return oC.STENCIL_INDEX8;
        let aC = lC ? oC.DEPTH_STENCIL : oC.DEPTH_COMPONENT;
        return this.hr > 1 ? 15 === CC ? aC = oC.DEPTH_COMPONENT16 : 16 === CC ? aC = oC.DEPTH_COMPONENT24 : 17 === CC || 13 === CC ? aC = lC ? oC.DEPTH24_STENCIL8 : oC.DEPTH_COMPONENT24 : 14 === CC ? aC = oC.DEPTH_COMPONENT32F : 18 === CC && (aC = lC ? oC.DEPTH32F_STENCIL8 : oC.DEPTH_COMPONENT32F) : aC = oC.DEPTH_COMPONENT16, aC
      }
      _getWebGLTextureTypeFromDepthTextureFormat(CC) {
        const DC = this._gl;
        let lC = DC.UNSIGNED_INT;
        return 15 === CC ? lC = DC.UNSIGNED_SHORT : 17 === CC || 13 === CC ? lC = DC.UNSIGNED_INT_24_8 : 14 === CC ? lC = DC.FLOAT : 18 === CC ? lC = DC.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === CC && (lC = DC.UNSIGNED_BYTE), lC
      }
      _setupFramebufferDepthAttachments(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          PC = arguments.length > 5 ? arguments[5] : void 0,
          AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const KC = this._gl;
        PC = PC ?? (CC ? 13 : 14);
        const LC = this._getInternalFormatFromDepthTextureFormat(PC, DC, CC);
        return CC && DC ? this._createRenderBuffer(lC, oC, aC, KC.DEPTH_STENCIL, LC, AC ? -1 : KC.DEPTH_STENCIL_ATTACHMENT) : DC ? this._createRenderBuffer(lC, oC, aC, LC, LC, AC ? -1 : KC.DEPTH_ATTACHMENT) : CC ? this._createRenderBuffer(lC, oC, aC, LC, LC, AC ? -1 : KC.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(CC, DC, lC, oC, aC, PC) {
        let AC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const KC = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(KC, CC, DC, lC, oC, aC, PC, AC)
      }
      _updateRenderBuffer(CC, DC, lC, oC, aC, PC, AC) {
        let KC = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const LC = this._gl;
        return LC.bindRenderbuffer(LC.RENDERBUFFER, CC), oC > 1 && LC.renderbufferStorageMultisample ? LC.renderbufferStorageMultisample(LC.RENDERBUFFER, oC, PC, DC, lC) : LC.renderbufferStorage(LC.RENDERBUFFER, aC, DC, lC), -1 !== AC && LC.framebufferRenderbuffer(LC.FRAMEBUFFER, AC, LC.RENDERBUFFER, CC), KC && LC.bindRenderbuffer(LC.RENDERBUFFER, null), CC
      }
      _releaseTexture(CC) {
        this._deleteTexture(CC._hardwareTexture), this.unbindAllTextures();
        const DC = this._internalTexturesCache.indexOf(CC); - 1 !== DC && this._internalTexturesCache.splice(DC, 1), CC._lodTextureHigh && CC._lodTextureHigh.dispose(), CC._lodTextureMid && CC._lodTextureMid.dispose(), CC._lodTextureLow && CC._lodTextureLow.dispose(), CC._irradianceTexture && CC._irradianceTexture.dispose()
      }
      _deleteTexture(CC) {
        CC?.release()
      }
      _setProgram(CC) {
        this._currentProgram !== CC && ((0, aC.m)(CC, this._gl), this._currentProgram = CC)
      }
      bindSamplers(CC) {
        const DC = CC.getPipelineContext();
        this._setProgram(DC.program);
        const lC = CC.getSamplers();
        for (let oC = 0; oC < lC.length; oC++) {
          const DC = CC.getUniform(lC[oC]);
          DC && (this._boundUniforms[oC] = DC)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aC = !1;
        const PC = DC && DC._associatedChannel > -1;
        lC && PC && (this._activeChannel = DC._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== DC || oC) {
          if (this._activateCurrentTexture(), DC && DC.isMultiview) throw KC.c.Error(["_bindTextureDirectly called with a multiview texture!", CC, DC]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(CC, DC?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = DC, DC && (DC._associatedChannel = this._activeChannel)
        } else lC && (aC = !0, this._activateCurrentTexture());
        return PC && !lC && this._bindSamplerUniformToChannel(DC._associatedChannel, this._activeChannel), aC
      }
      _bindTexture(CC, DC, lC) {
        if (void 0 === CC) return;
        DC && (DC._associatedChannel = CC), this._activeChannel = CC;
        const oC = DC ? this._getTextureTarget(DC) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(oC, DC)
      }
      unbindAllTextures() {
        for (let CC = 0; CC < this._maxSimultaneousTextures; CC++) this._activeChannel = CC, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.hr > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(CC, DC, lC, oC) {
        void 0 !== CC && (DC && (this._boundUniforms[CC] = DC), this._setTexture(CC, lC))
      }
      _bindSamplerUniformToChannel(CC, DC) {
        const lC = this._boundUniforms[CC];
        lC && lC._currentState !== DC && (this._gl.uniform1i(lC, DC), lC._currentState = DC)
      }
      _getTextureWrapMode(CC) {
        switch (CC) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(CC, DC) {
        let lC, oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!DC) return null != this._boundTexturesCache[CC] && (this._activeChannel = CC, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.hr > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (DC.video) {
          this._activeChannel = CC;
          const lC = DC.getInternalTexture();
          lC && (lC._associatedChannel = CC), DC.update()
        } else if (4 === DC.delayLoadState) return DC.delayLoad(), !1;
        lC = aC ? DC.depthStencilTexture : DC.isReady() ? DC.getInternalTexture() : DC.isCube ? this.emptyCubeTexture : DC.is3D ? this.emptyTexture3D : DC.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !oC && lC && (lC._associatedChannel = CC);
        let PC = !0;
        this._boundTexturesCache[CC] === lC && (oC || this._bindSamplerUniformToChannel(lC._associatedChannel, CC), PC = !1), this._activeChannel = CC;
        const AC = this._getTextureTarget(lC);
        if (PC && this._bindTextureDirectly(AC, lC, oC), lC && !lC.isMultiview) {
          if (lC.isCube && lC._cachedCoordinatesMode !== DC.coordinatesMode) {
            lC._cachedCoordinatesMode = DC.coordinatesMode;
            const CC = 3 !== DC.coordinatesMode && 5 !== DC.coordinatesMode ? 1 : 0;
            DC.wrapU = CC, DC.wrapV = CC
          }
          lC._cachedWrapU !== DC.wrapU && (lC._cachedWrapU = DC.wrapU, this._setTextureParameterInteger(AC, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(DC.wrapU), lC)), lC._cachedWrapV !== DC.wrapV && (lC._cachedWrapV = DC.wrapV, this._setTextureParameterInteger(AC, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(DC.wrapV), lC)), lC.is3D && lC._cachedWrapR !== DC.wrapR && (lC._cachedWrapR = DC.wrapR, this._setTextureParameterInteger(AC, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(DC.wrapR), lC)), this._setAnisotropicLevel(AC, lC, DC.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(CC, DC, lC, oC) {
        if (void 0 !== CC && DC) {
          this._textureUnits && this._textureUnits.length === lC.length || (this._textureUnits = new Int32Array(lC.length));
          for (let DC = 0; DC < lC.length; DC++) {
            const oC = lC[DC].getInternalTexture();
            oC ? (this._textureUnits[DC] = CC + DC, oC._associatedChannel = CC + DC) : this._textureUnits[DC] = -1
          }
          this._gl.uniform1iv(DC, this._textureUnits);
          for (let CC = 0; CC < lC.length; CC++) this._setTexture(this._textureUnits[CC], lC[CC], !0)
        }
      }
      _setAnisotropicLevel(CC, DC, lC) {
        const oC = this._caps.textureAnisotropicFilterExtension;
        11 !== DC.samplingMode && 3 !== DC.samplingMode && 2 !== DC.samplingMode && (lC = 1), oC && DC._cachedAnisotropicFilteringLevel !== lC && (this._setTextureParameterFloat(CC, oC.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(lC, this._caps.maxAnisotropy), DC), DC._cachedAnisotropicFilteringLevel = lC)
      }
      _setTextureParameterFloat(CC, DC, lC, oC) {
        this._bindTextureDirectly(CC, oC, !0, !0), this._gl.texParameterf(CC, DC, lC)
      }
      _setTextureParameterInteger(CC, DC, lC, oC) {
        oC && this._bindTextureDirectly(CC, oC, !0, !0), this._gl.texParameteri(CC, DC, lC)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let CC = 0; CC < this._caps.maxVertexAttribs; CC++) this.disableAttributeByIndex(CC)
        } else
          for (let CC = 0, DC = this._vertexAttribArraysEnabled.length; CC < DC; CC++) CC >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[CC] || this.disableAttributeByIndex(CC)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, LC.l)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, aC.v)(this._gl)
      }
      attachContextLostEvent(CC) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", CC, !1)
      }
      attachContextRestoredEvent(CC) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", CC, !1)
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
      _canRenderToFramebuffer(CC) {
        const DC = this._gl;
        for (; DC.getError() !== DC.NO_ERROR;);
        let lC = !0;
        const oC = DC.createTexture();
        DC.bindTexture(DC.TEXTURE_2D, oC), DC.texImage2D(DC.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(CC), 1, 1, 0, DC.RGBA, this._getWebGLTextureType(CC), null), DC.texParameteri(DC.TEXTURE_2D, DC.TEXTURE_MIN_FILTER, DC.NEAREST), DC.texParameteri(DC.TEXTURE_2D, DC.TEXTURE_MAG_FILTER, DC.NEAREST);
        const aC = DC.createFramebuffer();
        DC.bindFramebuffer(DC.FRAMEBUFFER, aC), DC.framebufferTexture2D(DC.FRAMEBUFFER, DC.COLOR_ATTACHMENT0, DC.TEXTURE_2D, oC, 0);
        const PC = DC.checkFramebufferStatus(DC.FRAMEBUFFER);
        if (lC = lC && PC === DC.FRAMEBUFFER_COMPLETE, lC = lC && DC.getError() === DC.NO_ERROR, lC && (DC.clear(DC.COLOR_BUFFER_BIT), lC = lC && DC.getError() === DC.NO_ERROR), lC) {
          DC.bindFramebuffer(DC.FRAMEBUFFER, null);
          const CC = DC.RGBA,
            oC = DC.UNSIGNED_BYTE,
            aC = new Uint8Array(4);
          DC.readPixels(0, 0, 1, 1, CC, oC, aC), lC = lC && DC.getError() === DC.NO_ERROR
        }
        for (DC.deleteTexture(oC), DC.deleteFramebuffer(aC), DC.bindFramebuffer(DC.FRAMEBUFFER, null); !lC && DC.getError() !== DC.NO_ERROR;);
        return lC
      }
      _getWebGLTextureType(CC) {
        if (1 === this._webGLVersion) {
          switch (CC) {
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
        switch (CC) {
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
      _getInternalFormat(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = DC ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (CC) {
          case 0:
            lC = this._gl.ALPHA;
            break;
          case 1:
            lC = this._gl.LUMINANCE;
            break;
          case 2:
            lC = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            lC = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            lC = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            lC = DC ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            lC = DC ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (CC) {
          case 8:
            lC = this._gl.RED_INTEGER;
            break;
          case 9:
            lC = this._gl.RG_INTEGER;
            break;
          case 10:
            lC = this._gl.RGB_INTEGER;
            break;
          case 11:
            lC = this._gl.RGBA_INTEGER
        }
        return lC
      }
      _getRGBABufferInternalSizedFormat(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== DC) switch (DC) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return lC ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (CC) {
          case 3:
            switch (DC) {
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
            switch (DC) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return lC ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return lC ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (DC) {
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
            switch (DC) {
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
            switch (DC) {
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
            switch (DC) {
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
            switch (DC) {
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
            switch (DC) {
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
            switch (DC) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return lC ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(CC, DC, lC, oC) {
        let aC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const LC = aC ? 4 : 3,
          vC = aC ? this._gl.RGBA : this._gl.RGB,
          bC = lC * oC * LC;
        if (AC) {
          if (AC.length < bC) return KC.c.Error(`Data buffer is too small to store the read pixels (${AC.length} should be more than ${bC})`), Promise.resolve(AC)
        } else AC = new Uint8Array(bC);
        return PC && this.flushFramebuffer(), this._gl.readPixels(CC, DC, lC, oC, vC, this._gl.UNSIGNED_BYTE, AC), Promise.resolve(AC)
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
          const CC = PC.c._CreateCanvas(1, 1),
            DC = CC.getContext("webgl") || CC.getContext("experimental-webgl");
          this._IsSupported = null != DC && !!globalThis.WebGLRenderingContext
        } catch (CC) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const CC = PC.c._CreateCanvas(1, 1),
            DC = CC.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || CC.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !DC
        } catch (CC) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    xC._TempClearColorUint32 = new Uint32Array(4), xC._TempClearColorInt32 = new Int32Array(4), xC._TempClearColorFloat32 = new Float32Array(4), xC.ExceptionList = [{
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
    }], xC._ConcatenateShader = yC.i, xC._IsSupported = null, xC._HasMajorPerformanceCaveat = null
  },
  42730: (CC, DC, lC) => {
    var oC;
    lC.d(DC, {
        d: () => aC
      }),
      function(CC) {
        CC[CC.PointerMove = 0] = "PointerMove", CC[CC.PointerDown = 1] = "PointerDown", CC[CC.PointerUp = 2] = "PointerUp"
      }(oC || (oC = {}));
    class aC {}
    aC.DOM_DELTA_PIXEL = 0, aC.DOM_DELTA_LINE = 1, aC.DOM_DELTA_PAGE = 2
  },
  42726: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      f: () => PC,
      g: () => aC
    });
    class oC {}
    oC.KEYDOWN = 1, oC.KEYUP = 2;
    class aC {
      constructor(CC, DC) {
        this.type = CC, this.event = DC
      }
    }
    class PC extends aC {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(CC) {
        this.skipOnKeyboardObservable = CC
      }
      constructor(CC, DC) {
        super(CC, DC), this.type = CC, this.event = DC, this.skipOnKeyboardObservable = !1
      }
    }
  },
  42724: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      f: () => AC,
      i: () => KC
    });
    var oC = lC(39144);
    class aC {}
    aC.POINTERDOWN = 1, aC.POINTERUP = 2, aC.POINTERMOVE = 4, aC.POINTERWHEEL = 8, aC.POINTERPICK = 16, aC.POINTERTAP = 32, aC.POINTERDOUBLETAP = 64;
    class PC {
      constructor(CC, DC) {
        this.type = CC, this.event = DC
      }
    }
    class AC extends PC {
      constructor(CC, DC, lC, aC) {
        super(CC, DC), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new oC.i(lC, aC)
      }
    }
    class KC extends PC {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(CC, DC), this._pickInfo = lC, this._inputManager = oC
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  42744: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC
    });
    class oC {
      static CompareLightsPriority(CC, DC) {
        return CC.shadowEnabled !== DC.shadowEnabled ? (DC.shadowEnabled ? 1 : 0) - (CC.shadowEnabled ? 1 : 0) : DC.renderPriority - CC.renderPriority
      }
    }
    oC.FALLOFF_DEFAULT = 0, oC.FALLOFF_PHYSICAL = 1, oC.FALLOFF_GLTF = 2, oC.FALLOFF_STANDARD = 3, oC.LIGHTMAP_DEFAULT = 0, oC.LIGHTMAP_SPECULAR = 1, oC.LIGHTMAP_SHADOWSONLY = 2, oC.INTENSITYMODE_AUTOMATIC = 0, oC.INTENSITYMODE_LUMINOUSPOWER = 1, oC.INTENSITYMODE_LUMINOUSINTENSITY = 2, oC.INTENSITYMODE_ILLUMINANCE = 3, oC.INTENSITYMODE_LUMINANCE = 4, oC.LIGHTTYPEID_POINTLIGHT = 0, oC.LIGHTTYPEID_DIRECTIONALLIGHT = 1, oC.LIGHTTYPEID_SPOTLIGHT = 2, oC.LIGHTTYPEID_HEMISPHERICLIGHT = 3, oC.LIGHTTYPEID_RECT_AREALIGHT = 4, oC.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  42360: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC, aC = lC(39174),
      PC = lC(42364);
    ! function(CC) {
      CC[CC.Unknown = 0] = "Unknown", CC[CC.Url = 1] = "Url", CC[CC.Temp = 2] = "Temp", CC[CC.Raw = 3] = "Raw", CC[CC.Dynamic = 4] = "Dynamic", CC[CC.RenderTarget = 5] = "RenderTarget", CC[CC.MultiRenderTarget = 6] = "MultiRenderTarget", CC[CC.Cube = 7] = "Cube", CC[CC.CubeRaw = 8] = "CubeRaw", CC[CC.CubePrefiltered = 9] = "CubePrefiltered", CC[CC.Raw3D = 10] = "Raw3D", CC[CC.Raw2DArray = 11] = "Raw2DArray", CC[CC.DepthStencil = 12] = "DepthStencil", CC[CC.CubeRawRGBD = 13] = "CubeRawRGBD", CC[CC.Depth = 14] = "Depth", CC[CC.External = 15] = "External"
    }(oC || (oC = {}));
    class AC extends PC.c {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(CC) {
        this._useMipMaps = CC
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(CC) {
        this._uniqueId = CC
      }
      eQ() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new aC.c, this.onErrorObservable = new aC.c, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = CC, this._source = DC, this._uniqueId = AC._Counter++, lC || (this._hardwareTexture = CC._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, CC, DC, lC), this.width = CC, this.height = DC, this.depth = lC, this.baseWidth = CC, this.baseHeight = DC, this.baseDepth = lC, this._size = CC * DC * lC
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const CC = this.onRebuildCallback(this),
            DC = DC => {
              DC._swapAndDie(this, !1), this.isReady = CC.isReady
            };
          return void(CC.isAsync ? CC.proxy.then(DC) : DC(CC.proxy))
        }
        let CC;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(CC = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (CC => {
              CC._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (CC = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), CC._swapAndDie(this, !1), this._bufferViewArray)
              for (let CC = 0; CC < this._bufferViewArray.length; CC++) {
                const DC = this._bufferViewArray[CC];
                DC && this._engine.updateRawTexture(this, DC, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, CC)
              }
            this.isReady = !0;
            break;
          case 10:
            CC = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), CC._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (CC = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), CC._swapAndDie(this, !1), this._bufferViewArray)
              for (let CC = 0; CC < this._bufferViewArray.length; CC++) {
                const DC = this._bufferViewArray[CC];
                DC && this._engine.updateRawTexture2DArray(this, DC, this.format, this.invertY, this._compression, this.type, CC)
              }
            this.isReady = !0;
            break;
          case 4:
            CC = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), CC._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(CC = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              CC._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            CC = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), CC._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return CC = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (CC => {
              CC && CC._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(CC._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(CC._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), CC._hardwareTexture = this._hardwareTexture, CC._setUniqueId(AC._Counter++), DC && (CC._isRGBD = this._isRGBD), this._lodTextureHigh && (CC._lodTextureHigh && CC._lodTextureHigh.dispose(), CC._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (CC._lodTextureMid && CC._lodTextureMid.dispose(), CC._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (CC._lodTextureLow && CC._lodTextureLow.dispose(), CC._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (CC._irradianceTexture && CC._irradianceTexture.dispose(), CC._irradianceTexture = this._irradianceTexture);
        const lC = this._engine.getLoadedTexturesCache();
        let oC = lC.indexOf(this); - 1 !== oC && lC.splice(oC, 1), oC = lC.indexOf(CC), -1 === oC && lC.push(CC)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    AC._Counter = 0
  },
  42466: (CC, DC, lC) => {
    function oC(CC) {
      return 13 === CC || 14 === CC || 15 === CC || 16 === CC || 17 === CC || 18 === CC || 19 === CC
    }

    function aC(CC) {
      return 8 === CC || 9 === CC || 10 === CC || 11 === CC
    }

    function PC(CC) {
      return 0 === CC || 5 === CC || 7 === CC || 11 === CC
    }

    function AC(CC) {
      return 13 === CC || 17 === CC || 18 === CC || 19 === CC
    }
    lC.d(DC, {
      e: () => AC,
      f: () => oC,
      j: () => aC,
      l: () => PC
    })
  },
  42364: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(CC) {
        this._cachedWrapU = CC
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(CC) {
        this._cachedWrapV = CC
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(CC) {
        this._cachedWrapR = CC
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(CC) {
        this._cachedAnisotropicFilteringLevel = CC
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(CC) {
        this._comparisonFunction = CC
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(CC) {
        this._useMipMaps = CC
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = CC, this._cachedWrapV = DC, this._cachedWrapR = lC, this._cachedAnisotropicFilteringLevel = oC, this.samplingMode = aC, this._comparisonFunction = PC, this
      }
      compareSampler(CC) {
        return this._cachedWrapU === CC._cachedWrapU && this._cachedWrapV === CC._cachedWrapV && this._cachedWrapR === CC._cachedWrapR && this._cachedAnisotropicFilteringLevel === CC._cachedAnisotropicFilteringLevel && this.samplingMode === CC.samplingMode && this._comparisonFunction === CC._comparisonFunction && this._useMipMaps === CC._useMipMaps
      }
    }
  },
  42680: (CC, DC, lC) => {
    function oC(CC) {
      CC.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    lC.d(DC, {
      c: () => oC
    })
  },
  42438: (CC, DC, lC) => {
    function oC(CC) {
      return void 0 === CC.getPipelineContext
    }
    lC.d(DC, {
      c: () => oC
    })
  },
  42871: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(42417);
    class aC {
      static GetEffect(CC) {
        return void 0 === CC.getPipelineContext ? CC.effect : CC
      }
      constructor(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = CC.createDrawContext(), DC && (this.materialContext = CC.createMaterialContext())
      }
      setEffect(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        lC || this.effect === CC || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = CC, void 0 !== DC && (this.defines = DC), lC && this.drawContext?.reset()
      }
      dispose() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const DC = this.effect;
          CC ? DC.dispose() : oC.d.SetImmediate((() => {
            DC.eQ().onEndFrameObservable.addOnce((() => {
              DC.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  42385: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => cC,
      f: () => kC,
      i: () => vC,
      l: () => bC
    });
    var oC = lC(42389),
      aC = lC(42396),
      PC = lC(42376),
      AC = lC(40814),
      KC = lC(42411),
      LC = lC(42401);

    function vC(CC, DC) {
      return (0, aC.y)(DC).cachedPipelines[CC]
    }

    function bC(CC) {
      const DC = CC._name,
        lC = CC.context;
      if (DC && lC) {
        const CC = (0, aC.y)(lC),
          oC = CC.cachedPipelines[DC];
        oC?.dispose(), delete CC.cachedPipelines[DC]
      }
    }

    function cC(CC, DC, lC, aC, PC, AC, LC) {
      let vC, bC;
      const cC = (0, oC.l)() ? AC?.getHostDocument() : null;
      vC = "string" === typeof DC ? DC : "string" === typeof DC.vertexSource ? "source:" + DC.vertexSource : "string" === typeof DC.vertexElement ? cC?.getElementById(DC.vertexElement) || DC.vertexElement : DC.vertex || DC, bC = "string" === typeof DC ? DC : "string" === typeof DC.fragmentSource ? "source:" + DC.fragmentSource : "string" === typeof DC.fragmentElement ? cC?.getElementById(DC.fragmentElement) || DC.fragmentElement : DC.fragment || DC;
      const kC = [void 0, void 0],
        QC = () => {
          if (kC[0] && kC[1]) {
            const [oC, vC] = kC;
            (0, KC.i)(CC), (0, KC.q)(oC, CC, ((oC, bC) => {
              LC && (LC._vertexSourceCodeBeforeMigration = bC), lC && (oC = lC("vertex", oC)), CC.isFragment = !0, (0, KC.q)(vC, CC, ((AC, vC) => {
                LC && (LC._fragmentSourceCodeBeforeMigration = vC), lC && (AC = lC("fragment", AC));
                const bC = (0, KC.e)(oC, AC, CC);
                CC = null;
                const cC = function(CC, DC, lC, oC) {
                  if (lC) {
                    return {
                      vertexSourceCode: (1 === oC ? "//" : "") + "#define SHADER_NAME vertex:" + (lC.vertexElement || lC.vertex || lC.spectorName || lC) + "\n" + CC,
                      fragmentSourceCode: (1 === oC ? "//" : "") + "#define SHADER_NAME fragment:" + (lC.fragmentElement || lC.fragment || lC.spectorName || lC) + "\n" + DC
                    }
                  }
                  return {
                    vertexSourceCode: CC,
                    fragmentSourceCode: DC
                  }
                }(bC.vertexCode, bC.fragmentCode, DC, PC);
                aC?.(cC.vertexSourceCode, cC.fragmentSourceCode)
              }), AC)
            }), AC)
          }
        };
      hC(vC, "Vertex", "", (CC => {
        LC && (LC._rawVertexSourceCode = CC), kC[0] = CC, QC()
      }), PC), hC(bC, "Fragment", "Pixel", (CC => {
        LC && (LC._rawFragmentSourceCode = CC), kC[1] = CC, QC()
      }), PC)
    }

    function hC(CC, DC, lC, aC, AC, KC) {
      if ("undefined" !== typeof HTMLElement && CC instanceof HTMLElement) {
        return void aC((0, oC.b)(CC))
      }
      if ("source:" === CC.substring(0, 7)) return void aC(CC.substring(7));
      if ("base64:" === CC.substring(0, 7)) {
        return void aC(window.atob(CC.substring(7)))
      }
      const vC = PC.d.GetShadersStore(AC);
      if (vC[CC + DC + "Shader"]) return void aC(vC[CC + DC + "Shader"]);
      if (lC && vC[CC + lC + "Shader"]) return void aC(vC[CC + lC + "Shader"]);
      let bC;
      if (bC = "." === CC[0] || "/" === CC[0] || CC.indexOf("http") > -1 ? CC : PC.d.GetShadersRepository(AC) + CC, !(KC = KC || LC.n)) throw new Error("loadFileInjection is not defined");
      KC(bC + "." + DC.toLowerCase() + ".fx", aC)
    }
    const kC = (CC, DC, lC, oC) => {
      try {
        const PC = CC.context ? (0, aC.y)(CC.context) : null;
        PC && (PC.disableParallelShaderCompile = CC.disableParallelCompilation);
        const AC = CC.existingPipelineContext || DC(CC.shaderProcessingContext);
        return AC._name = CC.name, CC.name && PC && (PC.cachedPipelines[CC.name] = AC), lC(AC, CC.vertex, CC.fragment, !!CC.createAsRaw, "", "", CC.rebuildRebind, CC.defines, CC.transformFeedbackVaryings, "", (() => {
          oC(AC, (() => {
            CC.onRenderingStateCompiled?.(AC)
          }))
        })), AC
      } catch (PC) {
        throw AC.c.Error("Error compiling effect"), PC
      }
    }
  },
  42373: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC
    });
    var oC = lC(39174),
      aC = lC(40814),
      PC = lC(42376),
      AC = lC(42385),
      KC = lC(42417);
    class LC {
      static get ShadersRepository() {
        return PC.d.ShadersRepository
      }
      static set ShadersRepository(CC) {
        PC.d.ShadersRepository = CC
      }
      get jT() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new oC.c), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(CC, DC, lC) {
        let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          PC = arguments.length > 4 ? arguments[4] : void 0,
          KC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          vC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          bC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          cC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          hC = arguments.length > 9 ? arguments[9] : void 0,
          kC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          QC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          rC = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new oC.c, this.onErrorObservable = new oC.c, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = CC, this._key = kC;
        const yC = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let iC;
        if (DC.attributes) {
          const CC = DC;
          if (this._engine = lC, this._attributesNames = CC.attributes, this._uniformsNames = CC.uniformsNames.concat(CC.samplers), this._samplerList = CC.samplers.slice(), this.defines = CC.defines, this.onError = CC.onError, this.onCompiled = CC.onCompiled, this._fallbacks = CC.fallbacks, this._indexParameters = CC.indexParameters, this._transformFeedbackVaryings = CC.transformFeedbackVaryings || null, this._multiTarget = !!CC.multiTarget, this._shaderLanguage = CC.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!CC.disableParallelShaderCompilation, CC.uniformBuffersNames) {
            this._uniformBuffersNamesList = CC.uniformBuffersNames.slice();
            for (let DC = 0; DC < CC.uniformBuffersNames.length; DC++) this._uniformBuffersNames[CC.uniformBuffersNames[DC]] = DC
          }
          this._processFinalCode = CC.processFinalCode ?? null, this._processCodeAfterIncludes = CC.processCodeAfterIncludes ?? void 0, rC = CC.extraInitializationsAsync, iC = CC.existingPipelineContext
        } else this._engine = PC, this.defines = null == KC ? "" : KC, this._uniformsNames = lC.concat(aC), this._samplerList = aC ? aC.slice() : [], this._attributesNames = DC, this._uniformBuffersNamesList = [], this._shaderLanguage = QC, this.onError = cC, this.onCompiled = bC, this._indexParameters = hC, this._fallbacks = vC;
        "WEBGL2" === this._engine.shaderPlatformName && (iC = (0, AC.i)(yC, this._engine._gl) ?? iC), this._attributeLocationByName = {}, this.uniqueId = LC._UniqueIdSeed++, iC ? (this._pipelineContext = iC, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, rC).catch((CC => {
          const DC = CC?.message ?? String(CC),
            lC = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${DC}`);
          CC && "string" === typeof CC.stack && (lC.stack = `${lC.message}\nCaused by: ${CC.stack}`), this._processCompilationErrors(lC)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.jT || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        oC && await oC(), this._processingContext = lC || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const aC = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: CC ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: PC.d.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: PC.d.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          FaC: this._engine.FaC,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, AC.e)(aC, this.name, this._processFinalCode, ((CC, lC) => {
          this._vertexSourceCode = CC, this._fragmentSourceCode = lC, this._prepareEffect(DC)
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
        return !!this._engine.jT || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      eQ() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(CC) {
        return this._attributes[CC]
      }
      getAttributeLocationByName(CC) {
        return this._attributeLocationByName[CC]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(CC) {
        return this._uniformsNames.indexOf(CC)
      }
      getUniform(CC) {
        return this._uniforms[CC]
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
        return await new Promise((CC => {
          this.executeWhenCompiled(CC)
        }))
      }
      executeWhenCompiled(CC) {
        this.isReady() ? CC(this) : (this.onCompileObservable.add((DC => {
          CC(DC)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(CC) {
        (0, KC.h)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (DC => {
          this._processCompilationErrors(DC, CC)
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
            FaC: this._engine.FaC,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(CC, DC, lC, oC) {
        this._isReady = !1, this._vertexSourceCodeOverride = CC, this._fragmentSourceCodeOverride = DC, this.onError = (CC, DC) => {
          oC && oC(DC)
        }, this.onCompiled = () => {
          const CC = this.eQ().scenes;
          if (CC)
            for (let DC = 0; DC < CC.length; DC++) CC[DC].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(lC)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(CC) {
        if (this._pipelineContext = CC, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let DC = 0; DC < this._attributesNames.length; DC++) {
            const CC = this._attributesNames[DC];
            this._attributeLocationByName[CC] = this._attributes[DC]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), LC.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = this._pipelineContext;
        this._isReady = !1;
        try {
          const lC = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            oC = lC ? null : this.defines,
            aC = lC ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            PC = lC ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            KC = this._engine;
          this._pipelineContext = (0, AC.f)({
            existingPipelineContext: CC ? DC : null,
            vertex: aC,
            fragment: PC,
            context: "WEBGL2" === KC.shaderPlatformName || "WEBGL1" === KC.shaderPlatformName ? KC._gl : void 0,
            rebuildRebind: (CC, DC, lC, oC) => this._rebuildProgram(CC, DC, lC, oC),
            defines: oC,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: lC,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: lC => {
              DC && !CC && this._engine._deletePipelineContext(DC), lC && this._onRenderingStateCompiled(lC)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(DC)
        } catch (lC) {
          this._processCompilationErrors(lC, DC)
        }
      }
      _getShaderCodeAndErrorLine(CC, DC, lC) {
        const oC = lC ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let aC = null;
        if (DC && CC) {
          const PC = DC.match(oC);
          if (PC && 2 === PC.length) {
            const DC = parseInt(PC[1]),
              oC = CC.split("\n", -1);
            oC.length >= DC && (aC = `Offending line [${DC}] in ${lC?"fragment":"vertex"} code: ${oC[DC-1]}`)
          }
        }
        return [CC, aC]
      }
      _processCompilationErrors(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof CC?.stack ? CC.stack : CC?.message ?? String(CC);
        const lC = this._attributesNames,
          oC = this._fallbacks;
        if (aC.c.Error("Unable to compile effect:"), aC.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), aC.c.Error(`Attributes: ${lC.join(" ")}`), aC.c.Error("Defines:\n" + this.defines), LC.LogShaderCodeOnCompilationError) {
          let CC, DC = null,
            lC = null;
          this._pipelineContext?._getVertexShaderCode() && ([CC, DC] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), CC && (aC.c.Error("Vertex code:"), aC.c.Error(CC))), this._pipelineContext?._getFragmentShaderCode() && ([CC, lC] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), CC && (aC.c.Error("Fragment code:"), aC.c.Error(CC))), DC && aC.c.Error(DC), lC && aC.c.Error(lC)
        }
        aC.c.Error("Error: " + this._compilationError);
        const PC = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        DC && (this._pipelineContext = DC, this._isReady = !0, PC()), oC ? (this._pipelineContext = null, oC.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, aC.c.Error("Trying next fallback."), this.defines = oC.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, PC(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, DC || PC())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(CC, DC) {
        this._engine._bindTexture(this._samplers[CC], DC, CC)
      }
      setTexture(CC, DC) {
        this._engine.setTexture(this._samplers[CC], this._uniforms[CC], DC, CC)
      }
      setTextureArray(CC, DC) {
        const lC = CC + "Ex";
        if (-1 === this._samplerList.indexOf(lC + "0")) {
          const oC = this._samplerList.indexOf(CC);
          for (let CC = 1; CC < DC.length; CC++) {
            const DC = lC + (CC - 1).toString();
            this._samplerList.splice(oC + CC, 0, DC)
          }
          let aC = 0;
          for (const CC of this._samplerList) this._samplers[CC] = aC, aC += 1
        }
        this._engine.setTextureArray(this._samplers[CC], this._uniforms[CC], DC, CC)
      }
      bindUniformBuffer(CC, DC) {
        const lC = this._uniformBuffersNames[DC];
        void 0 === lC || LC._BaseCache[lC] === CC && this._engine._features.useUBOBindingCache || (LC._BaseCache[lC] = CC, this._engine.bindUniformBufferBase(CC, lC, DC))
      }
      bindUniformBlock(CC, DC) {
        this._engine.bindUniformBlock(this._pipelineContext, CC, DC)
      }
      setInt(CC, DC) {
        return this._pipelineContext.setInt(CC, DC), this
      }
      setInt2(CC, DC, lC) {
        return this._pipelineContext.setInt2(CC, DC, lC), this
      }
      setInt3(CC, DC, lC, oC) {
        return this._pipelineContext.setInt3(CC, DC, lC, oC), this
      }
      setInt4(CC, DC, lC, oC, aC) {
        return this._pipelineContext.setInt4(CC, DC, lC, oC, aC), this
      }
      setIntArray(CC, DC) {
        return this._pipelineContext.setIntArray(CC, DC), this
      }
      setIntArray2(CC, DC) {
        return this._pipelineContext.setIntArray2(CC, DC), this
      }
      setIntArray3(CC, DC) {
        return this._pipelineContext.setIntArray3(CC, DC), this
      }
      setIntArray4(CC, DC) {
        return this._pipelineContext.setIntArray4(CC, DC), this
      }
      setUInt(CC, DC) {
        return this._pipelineContext.setUInt(CC, DC), this
      }
      setUInt2(CC, DC, lC) {
        return this._pipelineContext.setUInt2(CC, DC, lC), this
      }
      setUInt3(CC, DC, lC, oC) {
        return this._pipelineContext.setUInt3(CC, DC, lC, oC), this
      }
      setUInt4(CC, DC, lC, oC, aC) {
        return this._pipelineContext.setUInt4(CC, DC, lC, oC, aC), this
      }
      setUIntArray(CC, DC) {
        return this._pipelineContext.setUIntArray(CC, DC), this
      }
      setUIntArray2(CC, DC) {
        return this._pipelineContext.setUIntArray2(CC, DC), this
      }
      setUIntArray3(CC, DC) {
        return this._pipelineContext.setUIntArray3(CC, DC), this
      }
      setUIntArray4(CC, DC) {
        return this._pipelineContext.setUIntArray4(CC, DC), this
      }
      setFloatArray(CC, DC) {
        return this._pipelineContext.setArray(CC, DC), this
      }
      setFloatArray2(CC, DC) {
        return this._pipelineContext.setArray2(CC, DC), this
      }
      setFloatArray3(CC, DC) {
        return this._pipelineContext.setArray3(CC, DC), this
      }
      setFloatArray4(CC, DC) {
        return this._pipelineContext.setArray4(CC, DC), this
      }
      setArray(CC, DC) {
        return this._pipelineContext.setArray(CC, DC), this
      }
      setArray2(CC, DC) {
        return this._pipelineContext.setArray2(CC, DC), this
      }
      setArray3(CC, DC) {
        return this._pipelineContext.setArray3(CC, DC), this
      }
      setArray4(CC, DC) {
        return this._pipelineContext.setArray4(CC, DC), this
      }
      setMatrices(CC, DC) {
        return this._pipelineContext.setMatrices(CC, DC), this
      }
      setMatrix(CC, DC) {
        return this._pipelineContext.setMatrix(CC, DC), this
      }
      setMatrix3x3(CC, DC) {
        return this._pipelineContext.setMatrix3x3(CC, DC), this
      }
      setMatrix2x2(CC, DC) {
        return this._pipelineContext.setMatrix2x2(CC, DC), this
      }
      setFloat(CC, DC) {
        return this._pipelineContext.setFloat(CC, DC), this
      }
      setBool(CC, DC) {
        return this._pipelineContext.setInt(CC, DC ? 1 : 0), this
      }
      setVector2(CC, DC) {
        return this._pipelineContext.setVector2(CC, DC), this
      }
      setFloat2(CC, DC, lC) {
        return this._pipelineContext.setFloat2(CC, DC, lC), this
      }
      setVector3(CC, DC) {
        return this._pipelineContext.setVector3(CC, DC), this
      }
      setFloat3(CC, DC, lC, oC) {
        return this._pipelineContext.setFloat3(CC, DC, lC, oC), this
      }
      setVector4(CC, DC) {
        return this._pipelineContext.setVector4(CC, DC), this
      }
      setQuaternion(CC, DC) {
        return this._pipelineContext.setQuaternion(CC, DC), this
      }
      setFloat4(CC, DC, lC, oC, aC) {
        return this._pipelineContext.setFloat4(CC, DC, lC, oC, aC), this
      }
      setColor3(CC, DC) {
        return this._pipelineContext.setColor3(CC, DC), this
      }
      setColor4(CC, DC, lC) {
        return this._pipelineContext.setColor4(CC, DC, lC), this
      }
      setDirectColor4(CC, DC) {
        return this._pipelineContext.setDirectColor4(CC, DC), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (LC.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, AC.l)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        DC && (PC.d.GetShadersStore(oC)[`${CC}PixelShader`] = DC), lC && (PC.d.GetShadersStore(oC)[`${CC}VertexShader`] = lC)
      }
      static ResetCache() {
        LC._BaseCache = {}
      }
    }
    LC.LogShaderCodeOnCompilationError = !0, LC.PersistentMode = !1, LC.AutomaticallyClearCodeCache = !1, LC._UniqueIdSeed = 0, LC._BaseCache = {}, LC.ShadersStore = PC.d.ShadersStore, LC.IncludesShadersStore = PC.d.IncludesShadersStore
  },
  42711: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => bC,
      f: () => wC,
      j: () => nC
    });
    var oC = lC(42373),
      aC = lC(39144),
      PC = lC(39179),
      AC = lC(42694);
    const KC = new aC.d,
      LC = new aC.d,
      vC = new aC.d,
      bC = {
        YV: () => {},
        eyeAtCamera: !0
      };

    function cC(CC, DC, lC) {
      const oC = lC.OaC(),
        aC = DC.OaC();
      for (let PC = 0; PC < 16; PC++) oC[PC] = aC[PC];
      return oC[12] -= CC.x, oC[13] -= CC.y, oC[14] -= CC.z, lC.markAsUpdated(), lC
    }

    function hC(CC, DC, lC) {
      return (0, PC.i)(DC, LC), cC(CC, LC, vC), (0, PC.i)(vC, lC), lC
    }

    function kC(CC, DC, lC) {
      if (!bC.eyeAtCamera) return hC(CC, DC, lC);
      const oC = lC.OaC(),
        aC = DC.OaC();
      for (let PC = 0; PC < 16; PC++) oC[PC] = aC[PC];
      return oC[12] = 0, oC[13] = 0, oC[14] = 0, lC.markAsUpdated(), lC
    }

    function QC(CC, DC, lC, oC) {
      return (0, PC.p)(kC(CC, DC, oC), lC, oC), oC
    }

    function rC(CC, DC, lC, oC) {
      return (0, PC.i)(lC, LC), (0, PC.p)(DC, LC, vC), cC(CC, vC, LC), kC(CC, lC, vC), (0, PC.p)(LC, vC, oC), oC
    }

    function yC(CC, DC, lC, oC, aC, AC) {
      return (0, PC.i)(lC, LC), (0, PC.p)(DC, LC, vC), cC(CC, vC, LC), QC(CC, oC, aC, vC), (0, PC.p)(LC, vC, AC), AC
    }

    function iC(CC, DC) {
      const lC = bC.YV();
      if (!lC || KC === DC) return DC;
      KC.updateFlag = DC.updateFlag;
      const oC = lC.floatingOriginOffset;
      switch (CC) {
        case "world":
          return cC(oC, DC, KC);
        case "view":
          return kC(oC, DC, KC);
        case "worldView":
          return rC(oC, DC, lC.getViewMatrix(), KC);
        case "viewProjection":
          return QC(oC, lC.getViewMatrix(), lC.getProjectionMatrix(), KC);
        case "worldViewProjection":
          return yC(oC, DC, lC.getTransformMatrix(), lC.getViewMatrix(), lC.getProjectionMatrix(), KC);
        default:
          if (CC.startsWith("u_")) {
            const aC = CC.toLowerCase();
            if (aC.startsWith("u_worldviewprojection")) return yC(oC, DC, lC.getTransformMatrix(), lC.getViewMatrix(), lC.getProjectionMatrix(), KC);
            if (aC.startsWith("u_viewprojection")) return QC(oC, lC.getViewMatrix(), lC.getProjectionMatrix(), KC);
            if (aC.startsWith("u_worldview")) return rC(oC, DC, lC.getViewMatrix(), KC);
            if (aC.startsWith("u_world")) return cC(oC, DC, KC);
            if (aC.startsWith("u_view")) return kC(oC, DC, KC)
          }
          return DC
      }
    }
    const XC = AC.e,
      RC = oC.e,
      EC = XC.prototype._updateMatrixForUniform,
      xC = oC.e.prototype.setMatrix;

    function nC() {
      oC.e.prototype.setMatrix = xC, RC._setMatrixOverride = void 0, XC.prototype._updateMatrixForUniform = EC, XC.prototype._updateMatrixForUniformOverride = void 0
    }

    function wC() {
      RC.prototype._setMatrixOverride = xC, RC.prototype.setMatrix = function(CC, DC) {
        return this._setMatrixOverride(CC, iC(CC, DC)), this
      }, XC.prototype._updateMatrixForUniformOverride = EC, XC.prototype._updateMatrixForUniform = function(CC, DC) {
        this._updateMatrixForUniformOverride(CC, iC(CC, DC))
      }
    }
  },
  42687: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      g: () => aC
    });
    var oC = lC(42680);

    function aC(CC, DC) {
      DC.WHITEBALANCE && CC.push("whiteBalanceMatrix"), DC.EXPOSURE && CC.push("exposureLinear"), DC.CONTRAST && CC.push("contrast"), DC.COLORGRADING && CC.push("colorTransformSettings"), (DC.VIGNETTE || DC.DITHER) && CC.push("vInverseScreenSize"), DC.VIGNETTE && (CC.push("vignetteSettings1"), CC.push("vignetteSettings2")), DC.COLORCURVES && (0, oC.c)(CC), DC.DITHER && CC.push("ditherIntensity")
    }

    function PC(CC, DC) {
      DC.COLORGRADING && CC.push("txColorTransform")
    }
  },
  42676: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => sC,
      f: () => TC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(39174),
      AC = lC(39268),
      KC = lC(39177),
      LC = lC(39144);
    const vC = [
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
      bC = 1e6 / vC[vC.length - 1][0],
      cC = 150;

    function hC(CC, DC) {
      const lC = Number.isNaN(CC) ? bC : Math.max(CC, bC),
        oC = (0, KC.Clamp)(1e6 / lC, vC[0][0], vC[vC.length - 1][0]);
      let aC = 0,
        PC = vC.length - 1;
      for (; PC - aC > 1;) {
        const CC = aC + PC >> 1;
        vC[CC][0] <= oC ? aC = CC : PC = CC
      }
      const AC = aC,
        [hC, kC, QC, rC] = vC[AC],
        [yC, iC, XC, RC] = vC[AC + 1],
        EC = (oC - hC) / (yC - hC),
        xC = LC.i.Lerp(new LC.i(kC, QC), new LC.i(iC, XC), EC),
        nC = LC.i.Normalize(new LC.i(1, rC)),
        wC = LC.i.Normalize(new LC.i(1, RC)),
        uC = LC.i.Normalize(LC.i.Lerp(nC, wC, EC)),
        jC = (0, KC.Clamp)(DC, -150, cC);
      xC.fKC(uC.scale(jC / 3e3));
      const SC = 2 * xC.x - 8 * xC.y + 4,
        BC = 3 * xC.x / SC,
        sC = 2 * xC.y / SC;
      return new LC.k(BC / sC, 1, (1 - BC - sC) / sC)
    }
    const kC = LC.d.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      QC = LC.d.Invert(kC);

    function rC(CC, DC) {
      const lC = DC > 0 ? CC / DC : 10;
      return (0, KC.Clamp)(lC, .1, 10)
    }

    function yC(CC, DC) {
      const lC = LC.k.TransformNormal(CC, kC),
        oC = LC.k.TransformNormal(DC, kC),
        aC = LC.d.FromArray([rC(oC.x, lC.x), 0, 0, 0, 0, rC(oC.y, lC.y), 0, 0, 0, 0, rC(oC.z, lC.z), 0, 0, 0, 0, 1]);
      return kC.multiply(aC).multiply(QC)
    }
    const iC = new LC.k(.95047, 1, 1.08883),
      XC = LC.d.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(yC(iC, hC(6500, 0))),
      RC = LC.d.Invert(XC),
      EC = LC.k.TransformNormal(new LC.k(1, 1, 1), XC);
    var xC = lC(42557),
      nC = lC(42680);
    let wC = (() => {
      var CC;
      let DC, lC, PC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC = [],
        iC = [],
        XC = [],
        RC = [],
        EC = [],
        wC = [],
        uC = [],
        jC = [],
        SC = [],
        BC = [],
        sC = [],
        ZC = [],
        UC = [],
        TC = [],
        dC = [],
        MC = [],
        IC = [],
        eC = [],
        qC = [],
        tC = [],
        FC = [],
        JC = [],
        OC = [],
        VC = [];
      return CC = class {
        constructor() {
          this._dirty = !0, this._tempColor = new AC.f(0, 0, 0, 0), this._globalCurve = new AC.f(0, 0, 0, 0), this._highlightsCurve = new AC.f(0, 0, 0, 0), this._midtonesCurve = new AC.f(0, 0, 0, 0), this._shadowsCurve = new AC.f(0, 0, 0, 0), this._positiveCurve = new AC.f(0, 0, 0, 0), this._negativeCurve = new AC.f(0, 0, 0, 0), this._globalHue = (0, oC.k)(this, yC, 30), this._globalDensity = ((0, oC.k)(this, iC), (0, oC.k)(this, XC, 0)), this._globalSaturation = ((0, oC.k)(this, RC), (0, oC.k)(this, EC, 0)), this._globalExposure = ((0, oC.k)(this, wC), (0, oC.k)(this, uC, 0)), this._highlightsHue = ((0, oC.k)(this, jC), (0, oC.k)(this, SC, 30)), this._highlightsDensity = ((0, oC.k)(this, BC), (0, oC.k)(this, sC, 0)), this._highlightsSaturation = ((0, oC.k)(this, ZC), (0, oC.k)(this, UC, 0)), this._highlightsExposure = ((0, oC.k)(this, TC), (0, oC.k)(this, dC, 0)), this._midtonesHue = ((0, oC.k)(this, MC), (0, oC.k)(this, IC, 30)), this._midtonesDensity = ((0, oC.k)(this, eC), (0, oC.k)(this, qC, 0)), this._midtonesSaturation = ((0, oC.k)(this, tC), (0, oC.k)(this, FC, 0)), this._midtonesExposure = ((0, oC.k)(this, JC), (0, oC.k)(this, OC, 0)), this._shadowsHue = ((0, oC.k)(this, VC), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(CC) {
          this._globalHue = CC, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(CC) {
          this._globalDensity = CC, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(CC) {
          this._globalSaturation = CC, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(CC) {
          this._globalExposure = CC, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(CC) {
          this._highlightsHue = CC, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(CC) {
          this._highlightsDensity = CC, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(CC) {
          this._highlightsSaturation = CC, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(CC) {
          this._highlightsExposure = CC, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(CC) {
          this._midtonesHue = CC, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(CC) {
          this._midtonesDensity = CC, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(CC) {
          this._midtonesSaturation = CC, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(CC) {
          this._midtonesExposure = CC, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(CC) {
          this._shadowsHue = CC, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(CC) {
          this._shadowsDensity = CC, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(CC) {
          this._shadowsSaturation = CC, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(CC) {
          this._shadowsExposure = CC, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(DC, lC, oC, aC, PC) {
          null != DC && (DC = CC._Clamp(DC, 0, 360), lC = CC._Clamp(lC, -100, 100), oC = CC._Clamp(oC, -100, 100), aC = CC._Clamp(aC, -100, 100), lC = CC._ApplyColorGradingSliderNonlinear(lC), lC *= .5, aC = CC._ApplyColorGradingSliderNonlinear(aC), lC < 0 && (lC *= -1, DC = (DC + 180) % 360), CC._FromHSBToRef(DC, lC, 50 + .25 * aC, PC), PC.scaleToRef(2, PC), PC.a = 1 + .01 * oC)
        }
        static _ApplyColorGradingSliderNonlinear(CC) {
          CC /= 100;
          let DC = Math.abs(CC);
          return DC = Math.pow(DC, 2), CC < 0 && (DC *= -1), DC *= 100, DC
        }
        static _FromHSBToRef(DC, lC, oC, aC) {
          let PC = CC._Clamp(DC, 0, 360);
          const AC = CC._Clamp(lC / 100, 0, 1),
            KC = CC._Clamp(oC / 100, 0, 1);
          if (0 === AC) aC.r = KC, aC.g = KC, aC.b = KC;
          else {
            PC /= 60;
            const CC = Math.floor(PC),
              DC = PC - CC,
              lC = KC * (1 - AC),
              oC = KC * (1 - AC * DC),
              LC = KC * (1 - AC * (1 - DC));
            switch (CC) {
              case 0:
                aC.r = KC, aC.g = LC, aC.b = lC;
                break;
              case 1:
                aC.r = oC, aC.g = KC, aC.b = lC;
                break;
              case 2:
                aC.r = lC, aC.g = KC, aC.b = LC;
                break;
              case 3:
                aC.r = lC, aC.g = oC, aC.b = KC;
                break;
              case 4:
                aC.r = LC, aC.g = lC, aC.b = KC;
                break;
              default:
                aC.r = KC, aC.g = lC, aC.b = oC
            }
          }
          aC.a = 1
        }
        static _Clamp(CC, DC, lC) {
          return Math.min(Math.max(CC, DC), lC)
        }
        clone() {
          return xC.e.Clone((() => new CC), this)
        }
        serialize() {
          return xC.e.Serialize(this)
        }
        _bind(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), CC && (CC.setFloat4(DC, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), CC.setFloat4(lC, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), CC.setFloat4(oC, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const AC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [(0, aC.J)()], lC = [(0, aC.J)()], PC = [(0, aC.J)()], KC = [(0, aC.J)()], LC = [(0, aC.J)()], vC = [(0, aC.J)()], bC = [(0, aC.J)()], cC = [(0, aC.J)()], hC = [(0, aC.J)()], kC = [(0, aC.J)()], QC = [(0, aC.J)()], rC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: CC => "_globalHue" in CC,
            get: CC => CC._globalHue,
            set: (CC, DC) => {
              CC._globalHue = DC
            }
          },
          metadata: AC
        }, yC, iC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "_globalDensity" in CC,
            get: CC => CC._globalDensity,
            set: (CC, DC) => {
              CC._globalDensity = DC
            }
          },
          metadata: AC
        }, XC, RC), (0, oC.g)(null, null, PC, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: CC => "_globalSaturation" in CC,
            get: CC => CC._globalSaturation,
            set: (CC, DC) => {
              CC._globalSaturation = DC
            }
          },
          metadata: AC
        }, EC, wC), (0, oC.g)(null, null, KC, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: CC => "_globalExposure" in CC,
            get: CC => CC._globalExposure,
            set: (CC, DC) => {
              CC._globalExposure = DC
            }
          },
          metadata: AC
        }, uC, jC), (0, oC.g)(null, null, LC, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: CC => "_highlightsHue" in CC,
            get: CC => CC._highlightsHue,
            set: (CC, DC) => {
              CC._highlightsHue = DC
            }
          },
          metadata: AC
        }, SC, BC), (0, oC.g)(null, null, vC, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "_highlightsDensity" in CC,
            get: CC => CC._highlightsDensity,
            set: (CC, DC) => {
              CC._highlightsDensity = DC
            }
          },
          metadata: AC
        }, sC, ZC), (0, oC.g)(null, null, bC, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: CC => "_highlightsSaturation" in CC,
            get: CC => CC._highlightsSaturation,
            set: (CC, DC) => {
              CC._highlightsSaturation = DC
            }
          },
          metadata: AC
        }, UC, TC), (0, oC.g)(null, null, cC, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: CC => "_highlightsExposure" in CC,
            get: CC => CC._highlightsExposure,
            set: (CC, DC) => {
              CC._highlightsExposure = DC
            }
          },
          metadata: AC
        }, dC, MC), (0, oC.g)(null, null, hC, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: CC => "_midtonesHue" in CC,
            get: CC => CC._midtonesHue,
            set: (CC, DC) => {
              CC._midtonesHue = DC
            }
          },
          metadata: AC
        }, IC, eC), (0, oC.g)(null, null, kC, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "_midtonesDensity" in CC,
            get: CC => CC._midtonesDensity,
            set: (CC, DC) => {
              CC._midtonesDensity = DC
            }
          },
          metadata: AC
        }, qC, tC), (0, oC.g)(null, null, QC, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: CC => "_midtonesSaturation" in CC,
            get: CC => CC._midtonesSaturation,
            set: (CC, DC) => {
              CC._midtonesSaturation = DC
            }
          },
          metadata: AC
        }, FC, JC), (0, oC.g)(null, null, rC, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: CC => "_midtonesExposure" in CC,
            get: CC => CC._midtonesExposure,
            set: (CC, DC) => {
              CC._midtonesExposure = DC
            }
          },
          metadata: AC
        }, OC, VC), AC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AC
        })
      })(), CC.PrepareUniforms = nC.c, CC
    })();

    function uC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      CC._bind(DC, lC, oC, aC)
    }
    var jC = lC(42459),
      SC = lC(42687),
      BC = lC(39182);
    let sC = (() => {
        var CC;
        let DC, lC, vC, kC, QC, rC, iC, nC, BC, sC, ZC, UC, TC, dC, MC, IC, eC, qC, tC, FC, JC, OC, VC, HC, WC, mC, fC, GC, gC = [],
          zC = [],
          YC = [],
          NC = [],
          pC = [],
          CD = [],
          DD = [],
          lD = [],
          oD = [],
          aD = [],
          PD = [],
          AD = [],
          KD = [],
          LD = [],
          vD = [],
          bD = [],
          cD = [],
          hD = [],
          kD = [],
          QD = [],
          rD = [],
          yD = [],
          iD = [],
          XD = [],
          RD = [],
          ED = [],
          xD = [],
          nD = [],
          wD = [],
          uD = [],
          jD = [],
          SD = [],
          BD = [],
          sD = [],
          ZD = [],
          UD = [],
          TD = [],
          dD = [],
          MD = [],
          ID = [],
          eD = [],
          qD = [],
          tD = [],
          FD = [],
          JD = [],
          OD = [],
          VD = [],
          HD = [],
          WD = [],
          mD = [],
          fD = [],
          GD = [],
          gD = [],
          zD = [],
          YD = [],
          ND = [];
        return CC = class {
          constructor() {
            this.colorCurves = (0, oC.k)(this, gC, new wC), this._colorCurvesEnabled = ((0, oC.k)(this, zC), (0, oC.k)(this, YC, !1)), this._colorGradingTexture = ((0, oC.k)(this, NC), (0, oC.k)(this, pC, void 0)), this._colorGradingEnabled = ((0, oC.k)(this, CD), (0, oC.k)(this, DD, !1)), this._colorGradingWithGreenDepth = ((0, oC.k)(this, lD), (0, oC.k)(this, oD, !0)), this._colorGradingBGR = ((0, oC.k)(this, aD), (0, oC.k)(this, PD, !0)), this._exposure = ((0, oC.k)(this, AD), (0, oC.k)(this, KD, 1)), this._toneMappingEnabled = ((0, oC.k)(this, LD), (0, oC.k)(this, vD, !1)), this._toneMappingType = ((0, oC.k)(this, bD), (0, oC.k)(this, cD, CC.TONEMAPPING_STANDARD)), this._contrast = ((0, oC.k)(this, hD), (0, oC.k)(this, kD, 1)), this._whiteBalanceEnabled = ((0, oC.k)(this, QD), (0, oC.k)(this, rD, !1)), this._temperature = ((0, oC.k)(this, yD), (0, oC.k)(this, iD, 6500)), this._tint = ((0, oC.k)(this, XD), (0, oC.k)(this, RD, 0)), this._whiteBalanceMatrix = ((0, oC.k)(this, ED), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, oC.k)(this, xD, 0), this.vignetteCenterX = ((0, oC.k)(this, nD), (0, oC.k)(this, wD, 0)), this.vignetteCenterY = ((0, oC.k)(this, uD), (0, oC.k)(this, jD, 0)), this.vignetteWeight = ((0, oC.k)(this, SD), (0, oC.k)(this, BD, 1.5)), this.vignetteColor = ((0, oC.k)(this, sD), (0, oC.k)(this, ZD, new AC.f(0, 0, 0, 0))), this.vignetteCameraFov = ((0, oC.k)(this, UD), (0, oC.k)(this, TD, .5)), this._vignetteBlendMode = ((0, oC.k)(this, dD), (0, oC.k)(this, MD, CC.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, oC.k)(this, ID), (0, oC.k)(this, eD, !1)), this._ditheringEnabled = ((0, oC.k)(this, qD), (0, oC.k)(this, tD, !1)), this._ditheringIntensity = ((0, oC.k)(this, FD), (0, oC.k)(this, JD, 1 / 255)), this._skipFinalColorClamp = ((0, oC.k)(this, OD), (0, oC.k)(this, VD, !1)), this._applyByPostProcess = ((0, oC.k)(this, HD), (0, oC.k)(this, WD, !1)), this._isEnabled = ((0, oC.k)(this, mD), (0, oC.k)(this, fD, !0)), this.outputTextureWidth = ((0, oC.k)(this, GD), (0, oC.k)(this, gD, 0)), this.outputTextureHeight = ((0, oC.k)(this, zD), (0, oC.k)(this, YD, 0)), this.onUpdateParameters = ((0, oC.k)(this, ND), new PC.c)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(CC) {
            this._colorCurvesEnabled !== CC && (this._colorCurvesEnabled = CC, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(CC) {
            this._colorGradingTexture !== CC && (this._colorGradingTexture = CC, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(CC) {
            this._colorGradingEnabled !== CC && (this._colorGradingEnabled = CC, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(CC) {
            this._colorGradingWithGreenDepth !== CC && (this._colorGradingWithGreenDepth = CC, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(CC) {
            this._colorGradingBGR !== CC && (this._colorGradingBGR = CC, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(CC) {
            this._exposure !== CC && (this._exposure = CC, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(CC) {
            this._toneMappingEnabled !== CC && (this._toneMappingEnabled = CC, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(CC) {
            this._toneMappingType !== CC && (this._toneMappingType = CC, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(CC) {
            this._contrast !== CC && (this._contrast = CC, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(CC) {
            this._whiteBalanceEnabled !== CC && (this._whiteBalanceEnabled = CC, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(CC) {
            CC = Number.isNaN(CC) ? bC : Math.max(CC, bC), this._temperature !== CC && (this._temperature = CC, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(CC) {
            CC = (0, KC.Clamp)(CC, -150, cC), this._tint !== CC && (this._tint = CC, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(CC, DC) {
              const lC = yC(hC(CC, DC), EC),
                oC = XC.multiply(lC).multiply(RC);
              return LC.d.GetAsMatrix3x3(oC)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(CC) {
            this.vignetteCenterY = CC
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(CC) {
            this.vignetteCenterX = CC
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(CC) {
            this._vignetteBlendMode !== CC && (this._vignetteBlendMode = CC, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(CC) {
            this._vignetteEnabled !== CC && (this._vignetteEnabled = CC, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(CC) {
            this._ditheringEnabled !== CC && (this._ditheringEnabled = CC, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(CC) {
            this._ditheringIntensity !== CC && (this._ditheringIntensity = CC, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(CC) {
            this._skipFinalColorClamp !== CC && (this._skipFinalColorClamp = CC, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(CC) {
            this._applyByPostProcess !== CC && (this._applyByPostProcess = CC, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(CC) {
            this._isEnabled !== CC && (this._isEnabled = CC, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(DC) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return DC.WHITEBALANCE = !1, DC.VIGNETTE = !1, DC.TONEMAPPING = 0, DC.CONTRAST = !1, DC.EXPOSURE = !1, DC.COLORCURVES = !1, DC.COLORGRADING = !1, DC.COLORGRADING3D = !1, DC.DITHER = !1, DC.IMAGEPROCESSING = !1, DC.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(DC.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (DC.WHITEBALANCE = this._whiteBalanceEnabled, DC.VIGNETTE = this.vignetteEnabled, DC.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === CC._VIGNETTEMODE_MULTIPLY, DC.VIGNETTEBLENDMODEOPAQUE = !DC.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case CC.TONEMAPPING_KHR_PBR_NEUTRAL:
                DC.TONEMAPPING = 3;
                break;
              case CC.TONEMAPPING_ACES:
                DC.TONEMAPPING = 2;
                break;
              default:
                DC.TONEMAPPING = 1
            } else DC.TONEMAPPING = 0;
            DC.CONTRAST = 1 !== this.contrast, DC.EXPOSURE = 1 !== this.exposure, DC.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, DC.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, DC.COLORGRADING ? DC.COLORGRADING3D = this.colorGradingTexture.is3D : DC.COLORGRADING3D = !1, DC.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, DC.SAMPLER3DBGRMAP = this.colorGradingBGR, DC.DITHER = this._ditheringEnabled, DC.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, DC.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, DC.IMAGEPROCESSING = DC.WHITEBALANCE || DC.VIGNETTE || !!DC.TONEMAPPING || DC.CONTRAST || DC.EXPOSURE || DC.COLORCURVES || DC.COLORGRADING || DC.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(CC, DC) {
            if (this._whiteBalanceEnabled && CC.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && uC(this.colorCurves, CC), this._vignetteEnabled || this._ditheringEnabled) {
              const lC = 1 / (this.outputTextureWidth || CC.eQ().getRenderWidth()),
                oC = 1 / (this.outputTextureHeight || CC.eQ().getRenderHeight());
              if (CC.setFloat2("vInverseScreenSize", lC, oC), this._ditheringEnabled && CC.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const aC = null != DC ? DC : oC / lC;
                let PC = Math.tan(.5 * this.vignetteCameraFov),
                  AC = PC * aC;
                const KC = Math.sqrt(AC * PC);
                AC = (0, jC.n)(AC, KC, this.vignetteStretch), PC = (0, jC.n)(PC, KC, this.vignetteStretch), CC.setFloat4("vignetteSettings1", AC, PC, -AC * this.vignetteCenterX, -PC * this.vignetteCenterY);
                const LC = -2 * this.vignetteWeight;
                CC.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, LC)
              }
            }
            if (CC.setFloat("exposureLinear", this.exposure), CC.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              CC.setTexture("txColorTransform", this.colorGradingTexture);
              const DC = this.colorGradingTexture.getSize().height;
              CC.setFloat4("colorTransformSettings", (DC - 1) / DC, .5 / DC, DC, this.colorGradingTexture.level)
            }
          }
          clone() {
            return xC.e.Clone((() => new CC), this)
          }
          serialize() {
            return xC.e.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          DC = [(0, aC.i)()], lC = [(0, aC.J)()], vC = [(0, aC.z)("colorGradingTexture")], kC = [(0, aC.J)()], QC = [(0, aC.J)()], rC = [(0, aC.J)()], iC = [(0, aC.J)()], nC = [(0, aC.J)()], BC = [(0, aC.J)()], sC = [(0, aC.J)()], ZC = [(0, aC.J)()], UC = [(0, aC.J)()], TC = [(0, aC.J)()], dC = [(0, aC.J)()], MC = [(0, aC.J)()], IC = [(0, aC.J)()], eC = [(0, aC.J)()], qC = [(0, aC.p)()], tC = [(0, aC.J)()], FC = [(0, aC.J)()], JC = [(0, aC.J)()], OC = [(0, aC.J)()], VC = [(0, aC.J)()], HC = [(0, aC.J)()], WC = [(0, aC.J)()], mC = [(0, aC.J)()], fC = [(0, aC.J)()], GC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: CC => "colorCurves" in CC,
              get: CC => CC.colorCurves,
              set: (CC, DC) => {
                CC.colorCurves = DC
              }
            },
            metadata: PC
          }, gC, zC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: CC => "_colorCurvesEnabled" in CC,
              get: CC => CC._colorCurvesEnabled,
              set: (CC, DC) => {
                CC._colorCurvesEnabled = DC
              }
            },
            metadata: PC
          }, YC, NC), (0, oC.g)(null, null, vC, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "_colorGradingTexture" in CC,
              get: CC => CC._colorGradingTexture,
              set: (CC, DC) => {
                CC._colorGradingTexture = DC
              }
            },
            metadata: PC
          }, pC, CD), (0, oC.g)(null, null, kC, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: CC => "_colorGradingEnabled" in CC,
              get: CC => CC._colorGradingEnabled,
              set: (CC, DC) => {
                CC._colorGradingEnabled = DC
              }
            },
            metadata: PC
          }, DD, lD), (0, oC.g)(null, null, QC, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: CC => "_colorGradingWithGreenDepth" in CC,
              get: CC => CC._colorGradingWithGreenDepth,
              set: (CC, DC) => {
                CC._colorGradingWithGreenDepth = DC
              }
            },
            metadata: PC
          }, oD, aD), (0, oC.g)(null, null, rC, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: CC => "_colorGradingBGR" in CC,
              get: CC => CC._colorGradingBGR,
              set: (CC, DC) => {
                CC._colorGradingBGR = DC
              }
            },
            metadata: PC
          }, PD, AD), (0, oC.g)(null, null, iC, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: CC => "_exposure" in CC,
              get: CC => CC._exposure,
              set: (CC, DC) => {
                CC._exposure = DC
              }
            },
            metadata: PC
          }, KD, LD), (0, oC.g)(null, null, nC, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: CC => "_toneMappingEnabled" in CC,
              get: CC => CC._toneMappingEnabled,
              set: (CC, DC) => {
                CC._toneMappingEnabled = DC
              }
            },
            metadata: PC
          }, vD, bD), (0, oC.g)(null, null, BC, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: CC => "_toneMappingType" in CC,
              get: CC => CC._toneMappingType,
              set: (CC, DC) => {
                CC._toneMappingType = DC
              }
            },
            metadata: PC
          }, cD, hD), (0, oC.g)(null, null, sC, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: CC => "_contrast" in CC,
              get: CC => CC._contrast,
              set: (CC, DC) => {
                CC._contrast = DC
              }
            },
            metadata: PC
          }, kD, QD), (0, oC.g)(null, null, ZC, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: CC => "_whiteBalanceEnabled" in CC,
              get: CC => CC._whiteBalanceEnabled,
              set: (CC, DC) => {
                CC._whiteBalanceEnabled = DC
              }
            },
            metadata: PC
          }, rD, yD), (0, oC.g)(null, null, UC, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: CC => "_temperature" in CC,
              get: CC => CC._temperature,
              set: (CC, DC) => {
                CC._temperature = DC
              }
            },
            metadata: PC
          }, iD, XD), (0, oC.g)(null, null, TC, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: CC => "_tint" in CC,
              get: CC => CC._tint,
              set: (CC, DC) => {
                CC._tint = DC
              }
            },
            metadata: PC
          }, RD, ED), (0, oC.g)(null, null, dC, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: CC => "vignetteStretch" in CC,
              get: CC => CC.vignetteStretch,
              set: (CC, DC) => {
                CC.vignetteStretch = DC
              }
            },
            metadata: PC
          }, xD, nD), (0, oC.g)(null, null, MC, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: CC => "vignetteCenterX" in CC,
              get: CC => CC.vignetteCenterX,
              set: (CC, DC) => {
                CC.vignetteCenterX = DC
              }
            },
            metadata: PC
          }, wD, uD), (0, oC.g)(null, null, IC, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: CC => "vignetteCenterY" in CC,
              get: CC => CC.vignetteCenterY,
              set: (CC, DC) => {
                CC.vignetteCenterY = DC
              }
            },
            metadata: PC
          }, jD, SD), (0, oC.g)(null, null, eC, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: CC => "vignetteWeight" in CC,
              get: CC => CC.vignetteWeight,
              set: (CC, DC) => {
                CC.vignetteWeight = DC
              }
            },
            metadata: PC
          }, BD, sD), (0, oC.g)(null, null, qC, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "vignetteColor" in CC,
              get: CC => CC.vignetteColor,
              set: (CC, DC) => {
                CC.vignetteColor = DC
              }
            },
            metadata: PC
          }, ZD, UD), (0, oC.g)(null, null, tC, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: CC => "vignetteCameraFov" in CC,
              get: CC => CC.vignetteCameraFov,
              set: (CC, DC) => {
                CC.vignetteCameraFov = DC
              }
            },
            metadata: PC
          }, TD, dD), (0, oC.g)(null, null, FC, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "_vignetteBlendMode" in CC,
              get: CC => CC._vignetteBlendMode,
              set: (CC, DC) => {
                CC._vignetteBlendMode = DC
              }
            },
            metadata: PC
          }, MD, ID), (0, oC.g)(null, null, JC, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: CC => "_vignetteEnabled" in CC,
              get: CC => CC._vignetteEnabled,
              set: (CC, DC) => {
                CC._vignetteEnabled = DC
              }
            },
            metadata: PC
          }, eD, qD), (0, oC.g)(null, null, OC, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: CC => "_ditheringEnabled" in CC,
              get: CC => CC._ditheringEnabled,
              set: (CC, DC) => {
                CC._ditheringEnabled = DC
              }
            },
            metadata: PC
          }, tD, FD), (0, oC.g)(null, null, VC, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: CC => "_ditheringIntensity" in CC,
              get: CC => CC._ditheringIntensity,
              set: (CC, DC) => {
                CC._ditheringIntensity = DC
              }
            },
            metadata: PC
          }, JD, OD), (0, oC.g)(null, null, HC, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: CC => "_skipFinalColorClamp" in CC,
              get: CC => CC._skipFinalColorClamp,
              set: (CC, DC) => {
                CC._skipFinalColorClamp = DC
              }
            },
            metadata: PC
          }, VD, HD), (0, oC.g)(null, null, WC, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: CC => "_applyByPostProcess" in CC,
              get: CC => CC._applyByPostProcess,
              set: (CC, DC) => {
                CC._applyByPostProcess = DC
              }
            },
            metadata: PC
          }, WD, mD), (0, oC.g)(null, null, mC, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: CC => "_isEnabled" in CC,
              get: CC => CC._isEnabled,
              set: (CC, DC) => {
                CC._isEnabled = DC
              }
            },
            metadata: PC
          }, fD, GD), (0, oC.g)(null, null, fC, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: CC => "outputTextureWidth" in CC,
              get: CC => CC.outputTextureWidth,
              set: (CC, DC) => {
                CC.outputTextureWidth = DC
              }
            },
            metadata: PC
          }, gD, zD), (0, oC.g)(null, null, GC, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: CC => "outputTextureHeight" in CC,
              get: CC => CC.outputTextureHeight,
              set: (CC, DC) => {
                CC.outputTextureHeight = DC
              }
            },
            metadata: PC
          }, YD, ND), PC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PC
          })
        })(), CC.TONEMAPPING_STANDARD = 0, CC.TONEMAPPING_ACES = 1, CC.TONEMAPPING_KHR_PBR_NEUTRAL = 2, CC.PrepareUniforms = SC.g, CC.PrepareSamplers = SC.e, CC._VIGNETTEMODE_MULTIPLY = 0, CC._VIGNETTEMODE_OPAQUE = 1, CC
      })(),
      ZC = !1;

    function UC(CC) {
      const DC = xC.e.Parse((() => new sC), CC, null, null);
      return void 0 !== CC.vignetteCentreX && (DC.vignetteCenterX = CC.vignetteCentreX), void 0 !== CC.vignetteCentreY && (DC.vignetteCenterY = CC.vignetteCentreY), DC
    }

    function TC() {
      ZC || (ZC = !0, sC.Parse = UC, xC.e._ImageProcessingConfigurationParser = UC, (0, BC.f)("BABYLON.ImageProcessingConfiguration", sC))
    }
  },
  42694: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(40814),
      aC = lC(42651);
    class PC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 ? arguments[3] : void 0,
          aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          PC = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = CC, this._noUBO = !CC.supportsUniformBuffers || aC, this._dynamic = lC, this._name = oC ?? "no-name", this._data = DC || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === PC && this._engine._features.trackUbosInFrame || !0 === PC) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.QDC = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.QDC = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(CC) {
        let DC;
        if (DC = CC <= 2 ? CC : 4, this._uniformLocationPointer % DC !== 0) {
          const CC = this._uniformLocationPointer;
          this._uniformLocationPointer += DC - this._uniformLocationPointer % DC;
          const lC = this._uniformLocationPointer - CC;
          for (let DC = 0; DC < lC; DC++) this._data.push(0)
        }
      }
      addUniform(CC, DC) {
        let lC, oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (oC > 0 && "number" === typeof DC && (this._uniformArraySizes[CC] = {
            strideSize: DC,
            arraySize: oC
          }), void 0 === this._uniformLocations[CC] && (this._uniformNames.push(CC), !this._noUBO)) {
          if (oC > 0) {
            if (DC instanceof Array) throw "addUniform should not be use with Array in UBO: " + CC;
            if (this._fillAlignment(4), 16 == DC) DC *= oC;
            else {
              DC = DC * oC + (4 - DC) * oC
            }
            lC = [];
            for (let CC = 0; CC < DC; CC++) lC.push(0)
          } else {
            if (DC instanceof Array) lC = DC, DC = lC.length;
            else {
              lC = [];
              for (let CC = 0; CC < DC; CC++) lC.push(0)
            }
            this._fillAlignment(DC)
          }
          this._uniformSizes[CC] = DC, this._uniformLocations[CC] = this._uniformLocationPointer, this._uniformLocationPointer += DC;
          for (let CC = 0; CC < DC; CC++) this._data.push(lC[CC]);
          this._needSync = !0
        }
      }
      addMatrix(CC, DC) {
        this.addUniform(CC, Array.prototype.slice.call(DC.OaC()))
      }
      addFloat2(CC, DC, lC) {
        const oC = [DC, lC];
        this.addUniform(CC, oC)
      }
      addFloat3(CC, DC, lC, oC) {
        const aC = [DC, lC, oC];
        this.addUniform(CC, aC)
      }
      addColor3(CC, DC) {
        const lC = [DC.r, DC.g, DC.b];
        this.addUniform(CC, lC)
      }
      addColor4(CC, DC, lC) {
        const oC = [DC.r, DC.g, DC.b, lC];
        this.addUniform(CC, oC)
      }
      addVector3(CC, DC) {
        const lC = [DC.x, DC.y, DC.z];
        this.addUniform(CC, lC)
      }
      addMatrix3x3(CC) {
        this.addUniform(CC, 12)
      }
      addMatrix2x2(CC) {
        this.addUniform(CC, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const CC = [];
        let DC = 0;
        for (const lC in this._uniformLocations)
          if (CC.push(lC), 10 === ++DC) break;
        return CC.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const CC of this._ownerListsBySlot.values()) this._removeOwnerBacklink(CC);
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
      set name(CC) {
        this._name = CC
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(CC, DC) {
        for (let lC = 0; lC < CC.length; ++lC)
          if (CC[lC] !== DC[lC]) return !1;
        return !0
      }
      _copyBuffer(CC, DC) {
        for (let lC = 0; lC < CC.length; ++lC) DC[lC] = CC[lC]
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
      _updateOwnerKeyed(CC) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let DC = this._slotByOwner.get(CC);
        if (void 0 === DC && (DC = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(CC, DC), this._ownerCount++, CC._uniformBuffersWithOwnedSlot || (CC._uniformBuffersWithOwnedSlot = []), CC._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(DC, CC._uniformBuffersWithOwnedSlot)), this._slotGeneration[DC] === this._dataGeneration) return this._bufferIndex = DC, this._buffer = this._buffers[DC][0], this.bindUniformBuffer(), this._slotFrameId[DC] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const lC = this._buffers[DC][1];
        this._slotFrameId[DC] === this._currentFrameId && lC && !this._buffersEqual(this._bufferData, lC) && (DC = this._takeFreeSlot(!1)), this._bufferIndex = DC, this._buffer = this._buffers[DC][0], this.bindUniformBuffer();
        const oC = this._buffers[DC][1];
        oC && this._buffersEqual(this._bufferData, oC) || (oC && this._copyBuffer(this._bufferData, oC), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[DC] = this._currentFrameId, this._slotGeneration[DC] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(CC) {
        for (let lC = 0; lC < this._freeSlots.length; ++lC) {
          const DC = this._freeSlots[lC];
          if (this._slotFrameId[DC] !== this._currentFrameId) return CC && (this._freeSlots[lC] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), DC
        }
        this._rebuild();
        const DC = this._buffers.length - 1;
        return CC || this._freeSlots.push(DC), DC
      }
      _releaseOwnerSlot(CC) {
        const DC = this._slotByOwner?.get(CC);
        if (void 0 === DC) return;
        this._slotByOwner.delete(CC);
        const lC = this._ownerListsBySlot.get(DC);
        lC && (this._removeOwnerBacklink(lC), this._ownerListsBySlot.delete(DC)), this._ownerCount--, this._freeSlots.push(DC)
      }
      _removeOwnerBacklink(CC) {
        const DC = CC.indexOf(this); - 1 !== DC && (CC[DC] = CC[CC.length - 1], CC.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(CC, DC, lC) {
        this._checkNewFrame();
        let aC = this._uniformLocations[CC];
        if (void 0 === aC) {
          if (this._buffer) return void oC.c.Error("Cannot add an uniform after UBO has been created. uniformName=" + CC);
          this.addUniform(CC, lC), aC = this._uniformLocations[CC]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let CC = 0; CC < lC; CC++) this._bufferData[aC + CC] = DC[CC];
          this._dataGeneration++
        } else {
          let CC = !1;
          for (let oC = 0; oC < lC; oC++)(16 === lC && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[aC + oC] !== Math.fround(DC[oC])) && (CC = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[aC + oC] = DC[oC]);
          this._needSync = this._needSync || CC, CC && this._dataGeneration++
        }
      }
      updateUniformArray(CC, DC, lC) {
        this._checkNewFrame();
        const PC = this._uniformLocations[CC];
        if (void 0 === PC) return void oC.c.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const AC = this._uniformArraySizes[CC];
        if (this._dynamic) {
          for (let CC = 0; CC < lC; CC++) this._bufferData[PC + CC] = DC[CC];
          this._dataGeneration++
        } else {
          let CC = !1,
            oC = 0,
            KC = 0;
          for (let LC = 0; LC < lC; LC++)
            if (this._bufferData[PC + 4 * KC + oC] !== aC.j.FloatRound(DC[LC]) && (CC = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[PC + 4 * KC + oC] = DC[LC]), oC++, oC === AC.strideSize) {
              for (; oC < 4; oC++) this._bufferData[PC + 4 * KC + oC] = 0;
              oC = 0, KC++
            } this._needSync = this._needSync || CC, CC && this._dataGeneration++
        }
      }
      _cacheMatrix(CC, DC) {
        this._checkNewFrame();
        const lC = this._valueCache[CC],
          oC = DC.updateFlag;
        return (void 0 === lC || lC !== oC) && (this._valueCache[CC] = oC, !0)
      }
      _updateMatrix3x3ForUniform(CC, DC) {
        for (let lC = 0; lC < 3; lC++) PC._TempBuffer[4 * lC] = DC[3 * lC], PC._TempBuffer[4 * lC + 1] = DC[3 * lC + 1], PC._TempBuffer[4 * lC + 2] = DC[3 * lC + 2], PC._TempBuffer[4 * lC + 3] = 0;
        this.updateUniform(CC, PC._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(CC, DC) {
        this._currentEffect.setMatrix3x3(CC, DC)
      }
      _updateMatrix2x2ForEffect(CC, DC) {
        this._currentEffect.setMatrix2x2(CC, DC)
      }
      _updateMatrix2x2ForUniform(CC, DC) {
        for (let lC = 0; lC < 2; lC++) PC._TempBuffer[4 * lC] = DC[2 * lC], PC._TempBuffer[4 * lC + 1] = DC[2 * lC + 1], PC._TempBuffer[4 * lC + 2] = 0, PC._TempBuffer[4 * lC + 3] = 0;
        this.updateUniform(CC, PC._TempBuffer, 8)
      }
      _updateFloatForEffect(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(CC + lC, DC)
      }
      _updateFloatForUniform(CC, DC) {
        PC._TempBuffer[0] = DC, this.updateUniform(CC, PC._TempBuffer, 1)
      }
      _updateFloat2ForEffect(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(CC + oC, DC, lC)
      }
      _updateFloat2ForUniform(CC, DC, lC) {
        PC._TempBuffer[0] = DC, PC._TempBuffer[1] = lC, this.updateUniform(CC, PC._TempBuffer, 2)
      }
      _updateFloat3ForEffect(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(CC + aC, DC, lC, oC)
      }
      _updateFloat3ForUniform(CC, DC, lC, oC) {
        PC._TempBuffer[0] = DC, PC._TempBuffer[1] = lC, PC._TempBuffer[2] = oC, this.updateUniform(CC, PC._TempBuffer, 3)
      }
      _updateFloat4ForEffect(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(CC + PC, DC, lC, oC, aC)
      }
      _updateFloat4ForUniform(CC, DC, lC, oC, aC) {
        PC._TempBuffer[0] = DC, PC._TempBuffer[1] = lC, PC._TempBuffer[2] = oC, PC._TempBuffer[3] = aC, this.updateUniform(CC, PC._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[CC]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(CC + lC, DC);
            break;
          case 3:
            this._currentEffect.setFloatArray3(CC + lC, DC);
            break;
          case 4:
            this._currentEffect.setFloatArray4(CC + lC, DC);
            break;
          default:
            this._currentEffect.setFloatArray(CC + lC, DC)
        }
      }
      _updateFloatArrayForUniform(CC, DC) {
        this.updateUniformArray(CC, DC, DC.length)
      }
      _updateArrayForEffect(CC, DC) {
        this._currentEffect.setArray(CC, DC)
      }
      _updateArrayForUniform(CC, DC) {
        this.updateUniformArray(CC, DC, DC.length)
      }
      _updateIntArrayForEffect(CC, DC) {
        this._currentEffect.setIntArray(CC, DC)
      }
      _updateIntArrayForUniform(CC, DC) {
        PC._TempBufferInt32View.set(DC), this.updateUniformArray(CC, PC._TempBuffer, DC.length)
      }
      _updateUIntArrayForEffect(CC, DC) {
        this._currentEffect.setUIntArray(CC, DC)
      }
      _updateUIntArrayForUniform(CC, DC) {
        PC._TempBufferUInt32View.set(DC), this.updateUniformArray(CC, PC._TempBuffer, DC.length)
      }
      _updateMatrixForEffect(CC, DC) {
        this._currentEffect.setMatrix(CC, DC)
      }
      _updateMatrixForUniform(CC, DC) {
        this._cacheMatrix(CC, DC) && this.updateUniform(CC, DC.OaC(), 16)
      }
      _updateMatricesForEffect(CC, DC) {
        this._currentEffect.setMatrices(CC, DC)
      }
      _updateMatricesForUniform(CC, DC) {
        this.updateUniform(CC, DC, DC.length)
      }
      _updateVector3ForEffect(CC, DC) {
        this._currentEffect.setVector3(CC, DC)
      }
      _updateVector3ForUniform(CC, DC) {
        PC._TempBuffer[0] = DC.x, PC._TempBuffer[1] = DC.y, PC._TempBuffer[2] = DC.z, this.updateUniform(CC, PC._TempBuffer, 3)
      }
      _updateVector4ForEffect(CC, DC) {
        this._currentEffect.setVector4(CC, DC)
      }
      _updateVector4ForUniform(CC, DC) {
        PC._TempBuffer[0] = DC.x, PC._TempBuffer[1] = DC.y, PC._TempBuffer[2] = DC.z, PC._TempBuffer[3] = DC.w, this.updateUniform(CC, PC._TempBuffer, 4)
      }
      _updateColor3ForEffect(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(CC + lC, DC)
      }
      _updateColor3ForUniform(CC, DC) {
        PC._TempBuffer[0] = DC.r, PC._TempBuffer[1] = DC.g, PC._TempBuffer[2] = DC.b, this.updateUniform(CC, PC._TempBuffer, 3)
      }
      _updateColor4ForEffect(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(CC + oC, DC, lC)
      }
      _updateDirectColor4ForEffect(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(CC + lC, DC)
      }
      _updateColor4ForUniform(CC, DC, lC) {
        PC._TempBuffer[0] = DC.r, PC._TempBuffer[1] = DC.g, PC._TempBuffer[2] = DC.b, PC._TempBuffer[3] = lC, this.updateUniform(CC, PC._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(CC, DC) {
        PC._TempBuffer[0] = DC.r, PC._TempBuffer[1] = DC.g, PC._TempBuffer[2] = DC.b, PC._TempBuffer[3] = DC.a, this.updateUniform(CC, PC._TempBuffer, 4)
      }
      _updateIntForEffect(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(CC + lC, DC)
      }
      _updateIntForUniform(CC, DC) {
        PC._TempBufferInt32View[0] = DC, this.updateUniform(CC, PC._TempBuffer, 1)
      }
      _updateInt2ForEffect(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(CC + oC, DC, lC)
      }
      _updateInt2ForUniform(CC, DC, lC) {
        PC._TempBufferInt32View[0] = DC, PC._TempBufferInt32View[1] = lC, this.updateUniform(CC, PC._TempBuffer, 2)
      }
      _updateInt3ForEffect(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(CC + aC, DC, lC, oC)
      }
      _updateInt3ForUniform(CC, DC, lC, oC) {
        PC._TempBufferInt32View[0] = DC, PC._TempBufferInt32View[1] = lC, PC._TempBufferInt32View[2] = oC, this.updateUniform(CC, PC._TempBuffer, 3)
      }
      _updateInt4ForEffect(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(CC + PC, DC, lC, oC, aC)
      }
      _updateInt4ForUniform(CC, DC, lC, oC, aC) {
        PC._TempBufferInt32View[0] = DC, PC._TempBufferInt32View[1] = lC, PC._TempBufferInt32View[2] = oC, PC._TempBufferInt32View[3] = aC, this.updateUniform(CC, PC._TempBuffer, 4)
      }
      _updateUIntForEffect(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(CC + lC, DC)
      }
      _updateUIntForUniform(CC, DC) {
        PC._TempBufferUInt32View[0] = DC, this.updateUniform(CC, PC._TempBuffer, 1)
      }
      _updateUInt2ForEffect(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(CC + oC, DC, lC)
      }
      _updateUInt2ForUniform(CC, DC, lC) {
        PC._TempBufferUInt32View[0] = DC, PC._TempBufferUInt32View[1] = lC, this.updateUniform(CC, PC._TempBuffer, 2)
      }
      _updateUInt3ForEffect(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(CC + aC, DC, lC, oC)
      }
      _updateUInt3ForUniform(CC, DC, lC, oC) {
        PC._TempBufferUInt32View[0] = DC, PC._TempBufferUInt32View[1] = lC, PC._TempBufferUInt32View[2] = oC, this.updateUniform(CC, PC._TempBuffer, 3)
      }
      _updateUInt4ForEffect(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(CC + PC, DC, lC, oC, aC)
      }
      _updateUInt4ForUniform(CC, DC, lC, oC, aC) {
        PC._TempBufferUInt32View[0] = DC, PC._TempBufferUInt32View[1] = lC, PC._TempBufferUInt32View[2] = oC, PC._TempBufferUInt32View[3] = aC, this.updateUniform(CC, PC._TempBuffer, 4)
      }
      setTexture(CC, DC) {
        this._currentEffect.setTexture(CC, DC)
      }
      setTextureArray(CC, DC) {
        this._currentEffect.setTextureArray(CC, DC)
      }
      bindTexture(CC, DC) {
        this._currentEffect._bindTexture(CC, DC)
      }
      updateUniformDirectly(CC, DC) {
        this.updateUniform(CC, DC, DC.length), this.update()
      }
      bindToEffect(CC, DC) {
        this._currentEffect = CC, this._currentEffectName = DC
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(CC) {
        if (!this._buffers) return this._buffer === CC;
        for (let DC = 0; DC < this._buffers.length; ++DC) {
          if (this._buffers[DC][0] === CC) return this._bufferIndex = DC, this._buffer = CC, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[DC][1] && (this._bufferData.set(this._buffers[DC][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(CC) {
        return void 0 !== this._uniformLocations[CC]
      }
      dispose() {
        if (this._noUBO) return;
        const CC = this._engine._uniformBuffers,
          DC = CC.indexOf(this);
        if (-1 !== DC && (CC[DC] = CC[CC.length - 1], CC.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let CC = 0; CC < this._buffers.length; ++CC) {
            const DC = this._buffers[CC][0];
            this._engine._releaseBuffer(DC)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    PC._MAX_UNIFORM_SIZE = 256, PC._TempBuffer = new Float32Array(PC._MAX_UNIFORM_SIZE), PC._TempBufferInt32View = new Int32Array(PC._TempBuffer.buffer), PC._TempBufferUInt32View = new Uint32Array(PC._TempBuffer.buffer)
  },
  42444: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    var oC = lC(42452);
    class aC extends oC.d {
      constructor(CC) {
        super(), this._buffer = CC
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  42543: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => LC,
      f: () => vC
    });
    const oC = "__bjs_serializable__",
      aC = new WeakMap;

    function PC(CC, DC) {
      return Object.prototype.hasOwnProperty.call(CC, DC)
    }
    const AC = function() {
      let CC = Symbol.metadata;
      return CC || (CC = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: CC
      })), CC
    }();

    function KC(CC) {
      return "function" === typeof CC ? CC : CC?.constructor
    }

    function LC(CC) {
      if (!CC) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(AC)}) polyfill must run before decorated classes are evaluated.`);
      return PC(CC, oC) || (CC[oC] = {}), CC[oC]
    }

    function vC(CC) {
      const DC = KC(CC),
        lC = DC ? DC[AC] : void 0;
      if (!lC) return {};
      const LC = aC.get(lC);
      if (LC) return LC;
      const vC = {},
        bC = [];
      let cC = lC;
      for (; cC;) bC.push(cC), cC = Object.getPrototypeOf(cC);
      for (const aC of bC)
        if (PC(aC, oC)) {
          const CC = aC[oC];
          for (const DC in CC) vC[DC] = CC[DC]
        } return aC.set(lC, vC), vC
    }
  },
  42534: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => bC,
      F: () => cC,
      J: () => AC,
      b: () => RC,
      e: () => PC,
      g: () => XC,
      i: () => kC,
      l: () => LC,
      p: () => QC,
      s: () => vC,
      w: () => yC,
      x: () => hC,
      y: () => rC,
      z: () => KC
    });
    var oC = lC(42543);

    function aC(CC, DC) {
      return (lC, aC) => {
        if (!aC.metadata) return;
        const PC = String(aC.name),
          AC = (0, oC.c)(aC.metadata);
        AC[PC] || (AC[PC] = {
          type: CC,
          sourceName: DC
        })
      }
    }

    function PC(CC) {
      return function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (lC, oC) => {
          const aC = DC || "_" + String(oC.name);
          return {
            init(CC) {
              return void 0 === CC && aC in this || (this[aC] = CC), CC
            },
            get() {
              return this[aC]
            },
            set(DC) {
              "function" === typeof this[aC]?.equals && this[aC].equals(DC) || this[aC] !== DC && (this[aC] = DC, this[CC]())
            }
          }
        }
      }(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function AC(CC) {
      return aC(0, CC)
    }

    function KC(CC) {
      return aC(1, CC)
    }

    function LC(CC) {
      return aC(2, CC)
    }

    function vC(CC) {
      return aC(3, CC)
    }

    function bC(CC) {
      return aC(4, CC)
    }

    function cC(CC) {
      return aC(5, CC)
    }

    function hC(CC) {
      return aC(6, CC)
    }

    function kC(CC) {
      return aC(7, CC)
    }

    function QC(CC) {
      return aC(8, CC)
    }

    function rC(CC) {
      return aC(10, CC)
    }

    function yC(CC) {
      return aC(12, CC)
    }

    function iC(CC, DC, lC) {
      const oC = String(DC.name);
      let aC = null;
      const PC = function() {
        if (null === aC) {
          aC = CC, "undefined" !== typeof _native && _native[oC] && (aC = lC(_native[oC], CC));
          const AC = this && (DC.static ? this : Object.getPrototypeOf(this));
          AC?.[oC] === PC && (AC[oC] = aC)
        }
        for (var AC = arguments.length, KC = new Array(AC), LC = 0; LC < AC; LC++) KC[LC] = arguments[LC];
        return aC.apply(this, KC)
      };
      return PC
    }

    function XC(CC, DC) {
      return iC(CC, DC, (CC => CC))
    }

    function RC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (lC, oC) => {
        const aC = DC || "_" + String(oC.name);
        return {
          get() {
            return this[aC]?.value
          },
          set(DC) {
            "function" === typeof this[aC]?.value?.equals && this[aC].value.equals(DC) || this[aC].value !== DC && (this[aC].value = DC, this[CC]())
          }
        }
      }
    }
    XC.filter = function(CC) {
      return (DC, lC) => iC(DC, lC, ((DC, lC) => function() {
        for (var oC = arguments.length, aC = new Array(oC), PC = 0; PC < oC; PC++) aC[PC] = arguments[PC];
        return CC(...aC) ? DC(...aC) : lC.apply(this, aC)
      }))
    }
  },
  42557: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => vC
    });
    var oC = lC(42405),
      aC = lC(42562),
      PC = lC(39268),
      AC = lC(39144),
      KC = lC(42543);
    const LC = function(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const PC = CC();
      aC.d && aC.d.HasTags(DC) && aC.d.AddTagsTo(PC, aC.d.GetTags(DC, !0));
      const AC = (0, KC.f)(PC),
        LC = {};
      for (const aC in AC) {
        const CC = AC[aC],
          KC = DC[aC],
          bC = CC.type;
        if (void 0 !== KC && null !== KC && ("uniqueId" !== aC || vC.AllowLoadingUniqueId)) switch (bC) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof KC.slice ? PC[aC] = KC.slice() : PC[aC] = KC;
            break;
          case 1:
            oC.cloneTexturesOnlyOnce && LC[KC.uniqueId] ? PC[aC] = LC[KC.uniqueId] : (PC[aC] = lC || KC.isRenderTarget ? KC : KC.clone(), LC[KC.uniqueId] = PC[aC]);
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
            PC[aC] = lC ? KC : KC.clone()
        }
      }
      return PC
    };
    class vC {
      static AppendSerializedAnimations(CC, DC) {
        if (CC.animations) {
          DC.animations = [];
          for (let lC = 0; lC < CC.animations.length; lC++) {
            const oC = CC.animations[lC];
            DC.animations.push(oC.serialize())
          }
        }
      }
      static Serialize(CC, DC) {
        DC || (DC = {}), aC.d && (DC.tags = aC.d.GetTags(CC));
        const lC = (0, KC.f)(CC);
        for (const oC in lC) {
          const aC = lC[oC],
            PC = aC.sourceName || oC,
            AC = aC.type,
            KC = CC[oC];
          if (void 0 !== KC && null !== KC && ("uniqueId" !== oC || vC.AllowLoadingUniqueId)) switch (AC) {
            case 0:
              Array.isArray(KC) ? DC[PC] = KC.slice() : DC[PC] = KC;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              DC[PC] = KC.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              DC[PC] = KC.OaC();
              break;
            case 6:
            case 11:
              DC[PC] = KC.id
          }
        }
        return DC
      }
      static ParseProperties(CC, DC, lC, oC) {
        oC || (oC = "");
        const aC = (0, KC.f)(DC);
        for (const KC in aC) {
          const LC = aC[KC],
            bC = CC[LC.sourceName || KC],
            cC = LC.type;
          if (void 0 !== bC && null !== bC && ("uniqueId" !== KC || vC.AllowLoadingUniqueId)) {
            const CC = DC;
            switch (cC) {
              case 0:
                CC[KC] = bC;
                break;
              case 1:
                lC && (CC[KC] = vC._TextureParser(bC, lC, oC));
                break;
              case 2:
                CC[KC] = PC.e.FromArray(bC);
                break;
              case 3:
                CC[KC] = vC._FresnelParametersParser(bC);
                break;
              case 4:
                CC[KC] = AC.i.FromArray(bC);
                break;
              case 5:
                CC[KC] = AC.k.FromArray(bC);
                break;
              case 6:
                lC && (CC[KC] = lC.getLastMeshById(bC));
                break;
              case 7:
                CC[KC] = vC._ColorCurvesParser(bC);
                break;
              case 8:
                CC[KC] = PC.f.FromArray(bC);
                break;
              case 9:
                CC[KC] = vC._ImageProcessingConfigurationParser(bC);
                break;
              case 10:
                CC[KC] = AC.e.FromArray(bC);
                break;
              case 11:
                lC && (CC[KC] = lC.getCameraById(bC));
                break;
              case 12:
                CC[KC] = AC.d.FromArray(bC);
                break;
              case 13:
                CC[KC] = AC.l.FromArray(bC)
            }
          }
        }
      }
      static Parse(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const PC = CC();
        return aC.d && aC.d.AddTagsTo(PC, DC.tags), vC.ParseProperties(DC, PC, lC, oC), PC
      }
      static Clone(CC, DC) {
        return LC(CC, DC, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(CC, DC) {
        return LC(CC, DC, !0)
      }
    }
    vC.AllowLoadingUniqueId = !1, vC._ImageProcessingConfigurationParser = CC => {
      throw (0, oC.l)("ImageProcessingConfiguration")
    }, vC._FresnelParametersParser = CC => {
      throw (0, oC.l)("FresnelParameters")
    }, vC._ColorCurvesParser = CC => {
      throw (0, oC.l)("ColorCurves")
    }, vC._TextureParser = (CC, DC, lC) => {
      throw (0, oC.l)("Texture")
    }
  },
  42472: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC
    });
    var oC = lC(42430);
    class aC {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = aC.Enabled, this._lastSecValueCount++
      }
      addCount(CC, DC) {
        aC.Enabled && (this._current += CC, this._hasCurrentValue = !0, DC && this._fetchResult())
      }
      beginMonitoring() {
        aC.Enabled && (this._startMonitoringTime = oC.c.Now)
      }
      endMonitoring() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!aC.Enabled) return;
        CC && this.fetchNewFrame();
        const DC = oC.c.Now;
        this._current = DC - this._startMonitoringTime, this._hasCurrentValue = !0, CC && this._fetchResult()
      }
      Ec() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const CC = oC.c.Now;
        CC - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = CC, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    aC.Enabled = !0
  },
  42669: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      f: () => oC
    });
    class oC {
      constructor(CC) {
        this.length = 0, this.data = new Array(CC), this._id = oC._GlobalId++
      }
      push(CC) {
        this.data[this.length++] = CC, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(CC) {
        for (let DC = 0; DC < this.length; DC++) CC(this.data[DC])
      }
      sort(CC) {
        this.data.sort(CC)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(CC) {
        if (0 !== CC.length) {
          this.length + CC.length > this.data.length && (this.data.length = 2 * (this.length + CC.length));
          for (let DC = 0; DC < CC.length; DC++) this.data[this.length++] = (CC.data || CC)[DC]
        }
      }
      indexOf(CC) {
        const DC = this.data.indexOf(CC);
        return DC >= this.length ? -1 : DC
      }
      contains(CC) {
        return -1 !== this.indexOf(CC)
      }
    }
    oC._GlobalId = 0;
    class aC extends oC {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(CC) {
        super.push(CC), CC.__smartArrayFlags || (CC.__smartArrayFlags = {}), CC.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(CC) {
        return (!CC.__smartArrayFlags || CC.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(CC), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(CC) {
        if (0 !== CC.length) {
          this.length + CC.length > this.data.length && (this.data.length = 2 * (this.length + CC.length));
          for (let DC = 0; DC < CC.length; DC++) {
            const lC = (CC.data || CC)[DC];
            this.pushNoDuplicate(lC)
          }
        }
      }
    }
  },
  42562: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC
    });
    class oC {
      static Eval(CC, DC) {
        return "true" === (CC = CC.match(/\([^()]*\)/g) ? CC.replace(/\([^()]*\)/g, (CC => (CC = CC.slice(1, CC.length - 1), oC._HandleParenthesisContent(CC, DC)))) : oC._HandleParenthesisContent(CC, DC)) || "false" !== CC && oC.Eval(CC, DC)
      }
      static _HandleParenthesisContent(CC, DC) {
        let lC;
        DC = DC || (CC => "true" === CC);
        const aC = CC.split("||");
        for (const PC in aC)
          if (Object.prototype.hasOwnProperty.call(aC, PC)) {
            let CC = oC._SimplifyNegation(aC[PC].trim());
            const AC = CC.split("&&");
            if (AC.length > 1)
              for (let aC = 0; aC < AC.length; ++aC) {
                const PC = oC._SimplifyNegation(AC[aC].trim());
                if (lC = "true" !== PC && "false" !== PC ? "!" === PC[0] ? !DC(PC.substring(1)) : DC(PC) : "true" === PC, !lC) {
                  CC = "false";
                  break
                }
              }
            if (lC || "true" === CC) {
              lC = !0;
              break
            }
            lC = "true" !== CC && "false" !== CC ? "!" === CC[0] ? !DC(CC.substring(1)) : DC(CC) : "true" === CC
          } return lC ? "true" : "false"
      }
      static _SimplifyNegation(CC) {
        return "!true" === (CC = (CC = CC.replace(/^[\s!]+/, (CC => (CC = CC.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? CC = "false" : "!false" === CC && (CC = "true"), CC
      }
    }
    class aC {
      static EnableFor(CC) {
        CC._tags = CC._tags || {}, CC.hasTags = () => aC.HasTags(CC), CC.addTags = DC => aC.AddTagsTo(CC, DC), CC.removeTags = DC => aC.RemoveTagsFrom(CC, DC), CC.matchesTagsQuery = DC => aC.MatchesQuery(CC, DC)
      }
      static DisableFor(CC) {
        delete CC._tags, delete CC.hasTags, delete CC.addTags, delete CC.removeTags, delete CC.matchesTagsQuery
      }
      static HasTags(CC) {
        if (!CC._tags) return !1;
        const DC = CC._tags;
        for (const lC in DC)
          if (Object.prototype.hasOwnProperty.call(DC, lC)) return !0;
        return !1
      }
      static GetTags(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!CC._tags) return null;
        if (DC) {
          const DC = [];
          for (const lC in CC._tags) Object.prototype.hasOwnProperty.call(CC._tags, lC) && !0 === CC._tags[lC] && DC.push(lC);
          return DC.join(" ")
        }
        return CC._tags
      }
      static AddTagsTo(CC, DC) {
        if (!DC) return;
        if ("string" !== typeof DC) return;
        const lC = DC.split(" ");
        for (const oC of lC) aC._AddTagTo(CC, oC)
      }
      static _AddTagTo(CC, DC) {
        "" !== (DC = DC.trim()) && "true" !== DC && "false" !== DC && (DC.match(/[\s]/) || DC.match(/^([!]|([|]|[&]){2})/) || (aC.EnableFor(CC), CC._tags[DC] = !0))
      }
      static RemoveTagsFrom(CC, DC) {
        if (!aC.HasTags(CC)) return;
        const lC = DC.split(" ");
        for (const oC in lC) aC._RemoveTagFrom(CC, lC[oC])
      }
      static _RemoveTagFrom(CC, DC) {
        delete CC._tags[DC]
      }
      static MatchesQuery(CC, DC) {
        return void 0 === DC || ("" === DC ? aC.HasTags(CC) : oC.Eval(DC, (DC => aC.HasTags(CC) && CC._tags[DC])))
      }
    }
  },
  42706: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(42704),
      aC = lC(39174);
    class PC {
      constructor(CC) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new aC.c, this._scene = CC
      }
      _prepareBuffers() {
        if (this._vertexBuffers[oC.l.PositionKind]) return;
        const CC = [];
        CC.push(1, 1), CC.push(-1, 1), CC.push(-1, -1), CC.push(1, -1), this._vertexBuffers[oC.l.PositionKind] = new oC.l(this._scene.eQ(), CC, oC.l.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const CC = [];
        CC.push(0), CC.push(1), CC.push(2), CC.push(0), CC.push(2), CC.push(3), this._indexBuffer = this._scene.eQ().createIndexBuffer(CC)
      }
      _getActivePostProcesses(CC) {
        const DC = this._activePostProcesses;
        DC.length = 0;
        for (let lC = 0; lC < CC.length; lC++) {
          const oC = CC[lC];
          oC && DC.push(oC)
        }
        return DC
      }
      _rebuild() {
        const CC = this._vertexBuffers[oC.l.PositionKind];
        CC && (CC._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const lC = this._scene.activeCamera;
        return !!lC && (DC = DC || this._getActivePostProcesses(lC._postProcesses), !(!DC || 0 === DC.length || !this._scene.postProcessesEnabled) && (DC[0].activate(lC, CC, null !== DC && void 0 !== DC), !0))
      }
      directRender(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : CC.length;
        const KC = this._scene.eQ();
        for (let LC = 0; LC < AC; LC++) {
          LC < CC.length - 1 ? CC[LC + 1].activate(this._scene.activeCamera || this._scene, DC?.texture) : (DC ? KC.bindFramebuffer(DC, oC, void 0, void 0, lC, aC) : PC || KC.restoreDefaultFramebuffer(), KC._debugInsertMarker?.(`post process ${CC[LC].name} output`));
          const AC = CC[LC],
            vC = AC.apply();
          vC && (AC.onBeforeRenderObservable.notifyObservers(vC), this._prepareBuffers(), KC.bindBuffers(this._vertexBuffers, this._indexBuffer, vC), KC.drawElementsType(0, 0, 6), AC.onAfterRenderObservable.notifyObservers(vC))
        }
        KC.setDepthBuffer(!0), KC.setDepthWrite(!0)
      }
      _finalizeFrame(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const PC = this._scene.activeCamera;
        if (!PC) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (oC = oC || this._getActivePostProcesses(PC._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const AC = this._scene.eQ();
        for (let KC = 0, LC = oC.length; KC < LC; KC++) {
          const vC = oC[KC];
          if (KC < LC - 1 ? vC._outputTexture = oC[KC + 1].activate(PC, DC?.texture) : (DC ? (AC.bindFramebuffer(DC, lC, void 0, void 0, aC), vC._outputTexture = DC) : (AC.restoreDefaultFramebuffer(), vC._outputTexture = null), AC._debugInsertMarker?.(`post process ${oC[KC].name} output`)), CC) break;
          const bC = vC.apply();
          bC && (vC.onBeforeRenderObservable.notifyObservers(bC), this._prepareBuffers(), AC.bindBuffers(this._vertexBuffers, this._indexBuffer, bC), AC.drawElementsType(0, 0, 6), vC.onAfterRenderObservable.notifyObservers(bC))
        }
        AC.setDepthBuffer(!0), AC.setDepthWrite(!0), AC.setAlphaMode(0)
      }
      dispose() {
        const CC = this._vertexBuffers[oC.l.PositionKind];
        CC && (CC.dispose(), this._vertexBuffers[oC.l.PositionKind] = null), this._indexBuffer && (this._scene.eQ()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  42718: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => vC
    });
    var oC = lC(42669),
      aC = lC(39144);
    const PC = [],
      AC = [];
    let KC = !1;

    function LC(CC, DC) {
      for (; CC.length < DC;) CC.push(void 0)
    }
    class vC {
      set opaqueSortCompareFn(CC) {
        this._opaqueSortCompareFn = CC || vC.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(CC) {
        this._alphaTestSortCompareFn = CC || vC.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(CC) {
        this._transparentSortCompareFn = CC || vC.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = CC, this._opaqueSubMeshes = new oC.f(256), this._transparentSubMeshes = new oC.f(256), this._alphaTestSubMeshes = new oC.f(256), this._depthOnlySubMeshes = new oC.f(256), this._particleSystems = new oC.f(256), this._spriteManagers = new oC.f(256), this._empty = !0, this._edgesRenderers = new oC.c(16), this.disableDepthPrePass = !1, this._scene = DC, this.opaqueSortCompareFn = lC, this.alphaTestSortCompareFn = aC, this.transparentSortCompareFn = PC
      }
      render(CC, DC, lC, oC) {
        let aC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          KC = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          LC = arguments.length > 8 ? arguments[8] : void 0;
        if (CC) return void CC(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const vC = this._scene.eQ();
        aC && 0 !== this._depthOnlySubMeshes.length && (vC.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), vC.setColorWrite(!0)), PC && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), AC && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const bC = vC.getStencilBuffer();
        if (vC.setStencilBuffer(!1), DC && this._renderSprites(), lC && this._renderParticles(oC), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), KC && (LC || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (vC.setStencilBuffer(bC), LC) LC(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const CC = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            CC.length && this._renderTransparent(CC)
          } else this._renderTransparent(this._transparentSubMeshes);
          vC.setAlphaMode(0)
        }
        if (vC.setStencilBuffer(!1), PC && this._edgesRenderers.length) {
          for (let CC = 0; CC < this._edgesRenderers.length; CC++) this._edgesRenderers.data[CC].render();
          vC.setAlphaMode(0)
        }
        vC.setStencilBuffer(bC)
      }
      _renderOpaqueSorted(CC) {
        vC._RenderSorted(CC, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(CC) {
        vC._RenderSorted(CC, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(CC) {
        vC._RenderSorted(CC, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(CC, DC, lC, oC, PC) {
        let bC, cC = 0;
        const hC = lC ? lC.globalPosition : vC._ZeroVector;
        if (oC && DC !== vC.PainterSortCompare)
          for (; cC < CC.length; cC++) bC = CC.data[cC], bC._alphaIndex = bC.getMesh().alphaIndex, bC._distanceToCamera = aC.k.Distance(bC.cW().YKC.centerWorld, hC);
        const kC = CC.length;
        let QC = CC.data;
        const rC = kC !== QC.length && !KC;
        if (rC) {
          for (KC = !0, LC(AC, kC), cC = 0; cC < kC; cC++) AC[cC] = QC[cC];
          QC = AC
        } else kC !== QC.length && (QC = QC.slice(0, kC));
        try {
          DC && vC._StableSort(QC, kC, DC), vC._DrawSorted(QC, kC, oC, PC)
        } finally {
          rC && (AC.fill(void 0, 0, kC), KC = !1)
        }
      }
      static _DrawSorted(CC, DC, lC, oC) {
        let aC;
        const PC = CC[0].getMesh().YV();
        for (let AC = 0; AC < DC; AC++) {
          if (aC = CC[AC], PC._activeMeshesFrozenButKeepClipping && !aC.isInFrustum(PC._frustumPlanes)) continue;
          let DC = !1;
          if (lC) {
            const CC = aC.OQ();
            if (CC && CC.needDepthPrePass && !oC) {
              DC = !0;
              const lC = CC.YV().eQ();
              lC.setColorWrite(!1), lC.setAlphaMode(0), aC.render(!1), lC.setColorWrite(!0)
            }
          }
          const KC = aC._renderingMesh;
          !DC && KC._renderRunFollower(aC, lC) || aC.render(lC)
        }
      }
      static _StableSort(CC, DC, lC) {
        for (let oC = 0; oC < DC; oC += 16) {
          const aC = Math.min(oC + 16, DC);
          for (let DC = oC + 1; DC < aC; DC++) {
            const aC = CC[DC];
            let PC = oC,
              AC = DC;
            for (; PC < AC;) {
              const DC = PC + AC >>> 1;
              lC(aC, CC[DC]) < 0 ? AC = DC : PC = DC + 1
            }
            for (let lC = DC; lC > PC; lC--) CC[lC] = CC[lC - 1];
            CC[PC] = aC
          }
        }
        if (!(DC <= 16)) {
          LC(PC, DC);
          try {
            let oC = CC,
              aC = PC;
            for (let CC = 16; CC < DC; CC *= 2) {
              for (let AC = 0; AC < DC; AC += 2 * CC) {
                const PC = Math.min(AC + CC, DC),
                  KC = Math.min(AC + 2 * CC, DC);
                let LC = AC,
                  vC = PC,
                  bC = AC;
                if (PC < KC && lC(oC[PC], oC[PC - 1]) < 0)
                  for (; LC < PC && vC < KC;) aC[bC++] = lC(oC[vC], oC[LC]) < 0 ? oC[vC++] : oC[LC++];
                for (; LC < PC;) aC[bC++] = oC[LC++];
                for (; vC < KC;) aC[bC++] = oC[vC++]
              }
              const PC = aC;
              aC = oC, oC = PC
            }
            if (oC !== CC)
              for (let lC = 0; lC < DC; lC++) CC[lC] = oC[lC]
          } finally {
            PC.fill(void 0, 0, DC)
          }
        }
      }
      static defaultTransparentSortCompare(CC, DC) {
        return CC._alphaIndex > DC._alphaIndex ? 1 : CC._alphaIndex < DC._alphaIndex ? -1 : vC.backToFrontSortCompare(CC, DC)
      }
      static backToFrontSortCompare(CC, DC) {
        return CC._distanceToCamera < DC._distanceToCamera ? 1 : CC._distanceToCamera > DC._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(CC, DC) {
        return CC._distanceToCamera < DC._distanceToCamera ? -1 : CC._distanceToCamera > DC._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(CC, DC) {
        const lC = CC.getMesh(),
          oC = DC.getMesh();
        return lC.material && oC.material ? lC.material.uniqueId - oC.material.uniqueId : lC.uniqueId - oC.uniqueId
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
      dispatch(CC, DC, lC) {
        void 0 === DC && (DC = CC.getMesh()), void 0 === lC && (lC = CC.OQ()), null !== lC && void 0 !== lC && (lC.needAlphaBlendingForMesh(DC) ? this._transparentSubMeshes.push(CC) : lC.needAlphaTestingForMesh(DC) ? (lC.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(CC), this._alphaTestSubMeshes.push(CC)) : (lC.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(CC), this._opaqueSubMeshes.push(CC)), DC._renderingGroup = this, DC._edgesRenderer && DC.isEnabled() && DC.isVisible && DC._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(DC._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(CC) {
        this._spriteManagers.push(CC), this._empty = !1
      }
      dispatchParticles(CC) {
        this._particleSystems.push(CC), this._empty = !1
      }
      _renderParticles(CC) {
        if (0 === this._particleSystems.length) return;
        const DC = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let lC = 0; lC < this._particleSystems.length; lC++) {
          const oC = this._particleSystems.data[lC];
          if (0 === (DC && DC.layerMask & oC.layerMask)) continue;
          const aC = oC.emitter;
          aC.position && CC && -1 === CC.indexOf(aC) || this._scene._activeParticles.addCount(oC.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const CC = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let DC = 0; DC < this._spriteManagers.length; DC++) {
          const lC = this._spriteManagers.data[DC];
          0 !== (CC && CC.layerMask & lC.layerMask) && lC.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    vC._ZeroVector = aC.k.Zero()
  },
  42715: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC
    });
    var oC = lC(42718);
    class aC {}
    class PC {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(CC) {
        this._disableDepthPrePass = CC;
        for (const DC of this._renderingGroups) DC.disableDepthPrePass = CC
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(CC) {
        CC !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = CC, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const CC of this._scene.meshes)
          if (CC.PU)
            for (const DC of CC.PU) DC._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const CC of this._scene.spriteManagers) CC._wasDispatched = !1;
        for (const CC of this._scene.KU) CC._wasDispatched = !1
      }
      constructor(CC) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new aC, this._maintainStateBetweenFrames = !1, this._scene = CC;
        for (let DC = PC.MIN_RENDERINGGROUPS; DC < PC.MAX_RENDERINGGROUPS; DC++) this._autoClearDepthStencil[DC] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(CC) {
        const DC = CC || 0;
        return this._prepareRenderingGroup(DC), this._renderingGroups[DC]
      }
      _clearDepthStencilBuffer() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.eQ().clear(null, !1, CC, DC), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(CC, DC, lC, oC) {
        let aC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          AC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          KC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          LC = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          vC = arguments.length > 8 ? arguments[8] : void 0,
          bC = arguments.length > 9 ? arguments[9] : void 0;
        const cC = this._renderingGroupInfo;
        cC.mr = this._scene, cC.camera = this._scene.activeCamera, cC.renderingManager = this;
        const hC = bC ?? this._scene.spriteManagers;
        if (hC && oC)
          for (let PC = 0; PC < hC.length; PC++) {
            const CC = hC[PC];
            this.dispatchSprites(CC)
          }
        for (let kC = PC.MIN_RENDERINGGROUPS; kC < PC.MAX_RENDERINGGROUPS; kC++) {
          this._depthStencilBufferAlreadyCleaned = kC === PC.MIN_RENDERINGGROUPS;
          const bC = this._renderingGroups[kC];
          if (!bC || bC._empty) continue;
          const hC = 1 << kC;
          if (cC.renderingGroupId = kC, this._scene.onBeforeRenderingGroupObservable.notifyObservers(cC, hC), PC.AUTOCLEAR) {
            const CC = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(kC) : this._autoClearDepthStencil[kC];
            CC && CC.autoClear && this._clearDepthStencilBuffer(CC.depth, CC.stencil)
          }
          for (let CC = 0, DC = this._scene._beforeRenderingGroupDrawStage; CC < DC.length; CC++) {
            DC[CC].action(kC)
          }
          bC.render(CC, oC, lC, DC, aC, AC, KC, LC, vC);
          for (let CC = 0, DC = this._scene._afterRenderingGroupDrawStage; CC < DC.length; CC++) {
            DC[CC].action(kC)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(cC, hC)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let CC = PC.MIN_RENDERINGGROUPS; CC < PC.MAX_RENDERINGGROUPS; CC++) {
            const DC = this._renderingGroups[CC];
            DC && DC.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let CC = PC.MIN_RENDERINGGROUPS; CC < PC.MAX_RENDERINGGROUPS; CC++) {
            const DC = this._renderingGroups[CC];
            DC && DC.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let CC = PC.MIN_RENDERINGGROUPS; CC < PC.MAX_RENDERINGGROUPS; CC++) {
          const DC = this._renderingGroups[CC];
          DC && DC.dispose()
        }
      }
      _prepareRenderingGroup(CC) {
        void 0 === this._renderingGroups[CC] && (this._renderingGroups[CC] = new oC.b(CC, this._scene, this._customOpaqueSortCompareFn[CC], this._customAlphaTestSortCompareFn[CC], this._customTransparentSortCompareFn[CC]), this._renderingGroups[CC].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(CC) {
        this.maintainStateBetweenFrames && CC._wasDispatched || (CC._wasDispatched = !0, this.getRenderingGroup(CC.renderingGroupId).dispatchSprites(CC))
      }
      dispatchParticles(CC) {
        this.maintainStateBetweenFrames && CC._wasDispatched || (CC._wasDispatched = !0, this.getRenderingGroup(CC.renderingGroupId).dispatchParticles(CC))
      }
      dispatch(CC, DC, lC) {
        void 0 === DC && (DC = CC.getMesh()), this.maintainStateBetweenFrames && CC._wasDispatched || (CC._wasDispatched = !0, this.getRenderingGroup(DC.renderingGroupId).dispatch(CC, DC, lC))
      }
      setRenderingOrder(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[CC] = DC, this._customAlphaTestSortCompareFn[CC] = lC, this._customTransparentSortCompareFn[CC] = oC, this._renderingGroups[CC]) {
          const DC = this._renderingGroups[CC];
          DC.opaqueSortCompareFn = this._customOpaqueSortCompareFn[CC], DC.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[CC], DC.transparentSortCompareFn = this._customTransparentSortCompareFn[CC]
        }
      }
      setRenderingAutoClearDepthStencil(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[CC] = {
          autoClear: DC,
          depth: lC,
          stencil: oC
        }
      }
      getAutoClearDepthStencilSetup(CC) {
        return this._autoClearDepthStencil[CC]
      }
    }
    PC.MAX_RENDERINGGROUPS = 4, PC.MIN_RENDERINGGROUPS = 0, PC.AUTOCLEAR = !0
  },
  42436: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      constructor(CC) {
        this._supportBlendParametersPerTarget = CC, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(CC) {
        this.setAlphaBlend(CC)
      }
      setAlphaBlend(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[DC] !== CC && (CC ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[DC] = CC, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(CC, DC, lC, oC) {
        this._blendConstants[0] === CC && this._blendConstants[1] === DC && this._blendConstants[2] === lC && this._blendConstants[3] === oC || (this._blendConstants[0] = CC, this._blendConstants[1] = DC, this._blendConstants[2] = lC, this._blendConstants[3] = oC, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(CC, DC, lC, oC) {
        const aC = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[aC + 0] === CC && this._blendFunctionParameters[aC + 1] === DC && this._blendFunctionParameters[aC + 2] === lC && this._blendFunctionParameters[aC + 3] === oC || (this._blendFunctionParameters[aC + 0] = CC, this._blendFunctionParameters[aC + 1] = DC, this._blendFunctionParameters[aC + 2] = lC, this._blendFunctionParameters[aC + 3] = oC, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(CC, DC) {
        const lC = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[lC + 0] === CC && this._blendEquationParameters[lC + 1] === DC || (this._blendEquationParameters[lC + 0] = CC, this._blendEquationParameters[lC + 1] = DC, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== DC && (this._numTargets = DC, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== lC && (this._blendDisabledTargetsMask = lC, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (CC.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === DC || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (DC > 1 && 0 !== lC && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & lC) ? CC.enable(CC.BLEND) : CC.disable(CC.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (CC.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (CC.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const oC = CC;
        if (this._isAlphaBlendDirty) {
          for (let aC = 0; aC < DC; aC++) {
            const DC = aC < this._numTargetEnabled ? aC : 0;
            this._alphaBlend[DC] && 0 === (lC & 1 << aC) ? oC.enableIndexed(CC.BLEND, aC) : oC.disableIndexed(CC.BLEND, aC)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let CC = 0; CC < DC; CC++) {
            const DC = CC < this._numTargetEnabled ? 4 * CC : 0;
            oC.blendFuncSeparateIndexed(CC, this._blendFunctionParameters[DC + 0], this._blendFunctionParameters[DC + 1], this._blendFunctionParameters[DC + 2], this._blendFunctionParameters[DC + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let CC = 0; CC < DC; CC++) {
            const DC = CC < this._numTargetEnabled ? 2 * CC : 0;
            oC.blendEquationSeparateIndexed(CC, this._blendEquationParameters[DC + 0], this._blendEquationParameters[DC + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(CC, DC) {
        let lC = 32774;
        switch (CC) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, DC);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, DC);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, DC);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, DC);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, DC);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, DC);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, DC);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, DC);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, DC);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, DC);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, DC);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, DC);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, DC);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, DC);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, DC);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, DC);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, DC), lC = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, DC), lC = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, DC);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, DC)
        }
        this.setAlphaEquationParameters(lC, lC, DC)
      }
    }
  },
  42736: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC
    });
    class oC {}
    oC._IsPickingAvailable = !1
  },
  42644: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => Kl,
      e: () => Pl
    });
    var oC = lC(42651),
      aC = lC(42417),
      PC = lC(42430),
      AC = lC(39174),
      KC = lC(42669);
    class LC {
      constructor() {
        this._count = 0, this._data = {}
      }
      mF(CC) {
        this.clear(), CC.forEach(((CC, DC) => this.add(CC, DC)))
      }
      get(CC) {
        const DC = this._data[CC];
        if (void 0 !== DC) return DC
      }
      getOrAddWithFactory(CC, DC) {
        let lC = this.get(CC);
        return void 0 !== lC || (lC = DC(CC), lC && this.add(CC, lC)), lC
      }
      getOrAdd(CC, DC) {
        const lC = this.get(CC);
        return void 0 !== lC ? lC : (this.add(CC, DC), DC)
      }
      contains(CC) {
        return void 0 !== this._data[CC]
      }
      add(CC, DC) {
        return void 0 === this._data[CC] && (this._data[CC] = DC, ++this._count, !0)
      }
      set(CC, DC) {
        return void 0 !== this._data[CC] && (this._data[CC] = DC, !0)
      }
      getAndRemove(CC) {
        const DC = this.get(CC);
        return void 0 !== DC ? (delete this._data[CC], --this._count, DC) : null
      }
      remove(CC) {
        return !!this.contains(CC) && (delete this._data[CC], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(CC) {
        for (const DC in this._data) {
          CC(DC, this._data[DC])
        }
      }
      first(CC) {
        for (const DC in this._data) {
          const lC = CC(DC, this._data[DC]);
          if (lC) return lC
        }
        return null
      }
    }
    var vC = lC(42562),
      bC = lC(39144),
      cC = lC(42676),
      hC = lC(42694),
      kC = lC(42701);
    class QC {
      constructor(CC, DC, lC, oC, aC, PC) {
        this.source = CC, this.pointerX = DC, this.pointerY = lC, this.meshUnderPointer = oC, this.sourceEvent = aC, this.additionalData = PC
      }
      static CreateNew(CC, DC, lC) {
        const oC = CC.YV();
        return new QC(CC, oC.pointerX, oC.pointerY, oC.meshUnderPointer || CC, DC, lC)
      }
      static CreateNewFromSprite(CC, DC, lC, oC) {
        return new QC(CC, DC.pointerX, DC.pointerY, DC.meshUnderPointer, lC, oC)
      }
      static CreateNewFromScene(CC, DC) {
        return new QC(null, CC.pointerX, CC.pointerY, CC.meshUnderPointer, DC)
      }
      static CreateNewFromPrimitive(CC, DC, lC, oC) {
        return new QC(CC, DC.x, DC.y, null, lC, oC)
      }
    }
    var rC = lC(42706),
      yC = lC(42711),
      iC = lC(42715),
      XC = lC(42721),
      RC = lC(42389),
      EC = lC(39165),
      xC = lC(42405),
      nC = lC(42724);
    class wC {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const CC in wC.Triggers)
          if (Object.prototype.hasOwnProperty.call(wC.Triggers, CC)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const CC in wC.Triggers)
          if (Object.prototype.hasOwnProperty.call(wC.Triggers, CC)) {
            const DC = parseInt(CC);
            if (DC >= 1 && DC <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(CC) {
        for (const DC in wC.Triggers)
          if (Object.prototype.hasOwnProperty.call(wC.Triggers, DC)) {
            if (parseInt(DC) === CC) return !0
          } return !1
      }
    }
    wC.Triggers = {};
    var uC, jC, SC, BC, sC, ZC, UC, TC = lC(42726);
    ! function(CC) {
      CC[CC.Generic = 0] = "Generic", CC[CC.Keyboard = 1] = "Keyboard", CC[CC.Mouse = 2] = "Mouse", CC[CC.Touch = 3] = "Touch", CC[CC.DualShock = 4] = "DualShock", CC[CC.Xbox = 5] = "Xbox", CC[CC.Switch = 6] = "Switch", CC[CC.DualSense = 7] = "DualSense"
    }(uC || (uC = {})),
    function(CC) {
      CC[CC.Horizontal = 0] = "Horizontal", CC[CC.Vertical = 1] = "Vertical", CC[CC.LeftClick = 2] = "LeftClick", CC[CC.MiddleClick = 3] = "MiddleClick", CC[CC.RightClick = 4] = "RightClick", CC[CC.BrowserBack = 5] = "BrowserBack", CC[CC.BrowserForward = 6] = "BrowserForward", CC[CC.MouseWheelX = 7] = "MouseWheelX", CC[CC.MouseWheelY = 8] = "MouseWheelY", CC[CC.MouseWheelZ = 9] = "MouseWheelZ", CC[CC.Move = 12] = "Move"
    }(jC || (jC = {})),
    function(CC) {
      CC[CC.Horizontal = 0] = "Horizontal", CC[CC.Vertical = 1] = "Vertical", CC[CC.LeftClick = 2] = "LeftClick", CC[CC.MiddleClick = 3] = "MiddleClick", CC[CC.RightClick = 4] = "RightClick", CC[CC.BrowserBack = 5] = "BrowserBack", CC[CC.BrowserForward = 6] = "BrowserForward", CC[CC.MouseWheelX = 7] = "MouseWheelX", CC[CC.MouseWheelY = 8] = "MouseWheelY", CC[CC.MouseWheelZ = 9] = "MouseWheelZ", CC[CC.DeltaHorizontal = 10] = "DeltaHorizontal", CC[CC.DeltaVertical = 11] = "DeltaVertical"
    }(SC || (SC = {})),
    function(CC) {
      CC[CC.Cross = 0] = "Cross", CC[CC.Circle = 1] = "Circle", CC[CC.Square = 2] = "Square", CC[CC.Triangle = 3] = "Triangle", CC[CC.L1 = 4] = "L1", CC[CC.R1 = 5] = "R1", CC[CC.L2 = 6] = "L2", CC[CC.R2 = 7] = "R2", CC[CC.Share = 8] = "Share", CC[CC.Options = 9] = "Options", CC[CC.L3 = 10] = "L3", CC[CC.R3 = 11] = "R3", CC[CC.DPadUp = 12] = "DPadUp", CC[CC.DPadDown = 13] = "DPadDown", CC[CC.DPadLeft = 14] = "DPadLeft", CC[CC.DPadRight = 15] = "DPadRight", CC[CC.Home = 16] = "Home", CC[CC.TouchPad = 17] = "TouchPad", CC[CC.LStickXAxis = 18] = "LStickXAxis", CC[CC.LStickYAxis = 19] = "LStickYAxis", CC[CC.RStickXAxis = 20] = "RStickXAxis", CC[CC.RStickYAxis = 21] = "RStickYAxis"
    }(BC || (BC = {})),
    function(CC) {
      CC[CC.Cross = 0] = "Cross", CC[CC.Circle = 1] = "Circle", CC[CC.Square = 2] = "Square", CC[CC.Triangle = 3] = "Triangle", CC[CC.L1 = 4] = "L1", CC[CC.R1 = 5] = "R1", CC[CC.L2 = 6] = "L2", CC[CC.R2 = 7] = "R2", CC[CC.Create = 8] = "Create", CC[CC.Options = 9] = "Options", CC[CC.L3 = 10] = "L3", CC[CC.R3 = 11] = "R3", CC[CC.DPadUp = 12] = "DPadUp", CC[CC.DPadDown = 13] = "DPadDown", CC[CC.DPadLeft = 14] = "DPadLeft", CC[CC.DPadRight = 15] = "DPadRight", CC[CC.Home = 16] = "Home", CC[CC.TouchPad = 17] = "TouchPad", CC[CC.LStickXAxis = 18] = "LStickXAxis", CC[CC.LStickYAxis = 19] = "LStickYAxis", CC[CC.RStickXAxis = 20] = "RStickXAxis", CC[CC.RStickYAxis = 21] = "RStickYAxis"
    }(sC || (sC = {})),
    function(CC) {
      CC[CC.A = 0] = "A", CC[CC.B = 1] = "B", CC[CC.X = 2] = "X", CC[CC.Y = 3] = "Y", CC[CC.LB = 4] = "LB", CC[CC.RB = 5] = "RB", CC[CC.LT = 6] = "LT", CC[CC.RT = 7] = "RT", CC[CC.Back = 8] = "Back", CC[CC.Start = 9] = "Start", CC[CC.LS = 10] = "LS", CC[CC.RS = 11] = "RS", CC[CC.DPadUp = 12] = "DPadUp", CC[CC.DPadDown = 13] = "DPadDown", CC[CC.DPadLeft = 14] = "DPadLeft", CC[CC.DPadRight = 15] = "DPadRight", CC[CC.Home = 16] = "Home", CC[CC.LStickXAxis = 17] = "LStickXAxis", CC[CC.LStickYAxis = 18] = "LStickYAxis", CC[CC.RStickXAxis = 19] = "RStickXAxis", CC[CC.RStickYAxis = 20] = "RStickYAxis"
    }(ZC || (ZC = {})),
    function(CC) {
      CC[CC.B = 0] = "B", CC[CC.A = 1] = "A", CC[CC.Y = 2] = "Y", CC[CC.X = 3] = "X", CC[CC.L = 4] = "L", CC[CC.R = 5] = "R", CC[CC.ZL = 6] = "ZL", CC[CC.ZR = 7] = "ZR", CC[CC.Minus = 8] = "Minus", CC[CC.Plus = 9] = "Plus", CC[CC.LS = 10] = "LS", CC[CC.RS = 11] = "RS", CC[CC.DPadUp = 12] = "DPadUp", CC[CC.DPadDown = 13] = "DPadDown", CC[CC.DPadLeft = 14] = "DPadLeft", CC[CC.DPadRight = 15] = "DPadRight", CC[CC.Home = 16] = "Home", CC[CC.Capture = 17] = "Capture", CC[CC.LStickXAxis = 18] = "LStickXAxis", CC[CC.LStickYAxis = 19] = "LStickYAxis", CC[CC.RStickXAxis = 20] = "RStickXAxis", CC[CC.RStickYAxis = 21] = "RStickYAxis"
    }(UC || (UC = {}));
    var dC = lC(42730);
    class MC {
      static CreateDeviceEvent(CC, DC, lC, oC, aC, PC, AC) {
        switch (CC) {
          case uC.Keyboard:
            return this._CreateKeyboardEvent(lC, oC, aC, PC);
          case uC.Mouse:
            if (lC === jC.MouseWheelX || lC === jC.MouseWheelY || lC === jC.MouseWheelZ) return this._CreateWheelEvent(CC, DC, lC, oC, aC, PC);
          case uC.Touch:
            return this._CreatePointerEvent(CC, DC, lC, oC, aC, PC, AC);
          default:
            throw `Unable to generate event for device ${uC[CC]}`
        }
      }
      static _CreatePointerEvent(CC, DC, lC, oC, aC, PC, AC) {
        const KC = this._CreateMouseEvent(CC, DC, lC, oC, aC, PC);
        CC === uC.Mouse ? (KC.deviceType = uC.Mouse, KC.pointerId = 1, KC.pointerType = "mouse") : (KC.deviceType = uC.Touch, KC.pointerId = AC ?? DC, KC.pointerType = "touch");
        let LC = 0;
        return LC += aC.pollInput(CC, DC, jC.LeftClick), LC += 2 * aC.pollInput(CC, DC, jC.RightClick), LC += 4 * aC.pollInput(CC, DC, jC.MiddleClick), KC.buttons = LC, lC === jC.Move ? KC.type = "pointermove" : lC >= jC.LeftClick && lC <= jC.RightClick && (KC.type = 1 === oC ? "pointerdown" : "pointerup", KC.button = lC - 2), KC
      }
      static _CreateWheelEvent(CC, DC, lC, oC, aC, PC) {
        const AC = this._CreateMouseEvent(CC, DC, lC, oC, aC, PC);
        switch (AC.pointerId = 1, AC.type = "wheel", AC.deltaMode = dC.d.DOM_DELTA_PIXEL, AC.deltaX = 0, AC.deltaY = 0, AC.deltaZ = 0, lC) {
          case jC.MouseWheelX:
            AC.deltaX = oC;
            break;
          case jC.MouseWheelY:
            AC.deltaY = oC;
            break;
          case jC.MouseWheelZ:
            AC.deltaZ = oC
        }
        return AC
      }
      static _CreateMouseEvent(CC, DC, lC, oC, aC, PC) {
        const AC = this._CreateEvent(PC),
          KC = aC.pollInput(CC, DC, jC.Horizontal),
          LC = aC.pollInput(CC, DC, jC.Vertical);
        return PC ? (AC.movementX = 0, AC.movementY = 0, AC.offsetX = AC.movementX - PC.getBoundingClientRect().x, AC.offsetY = AC.movementY - PC.getBoundingClientRect().y) : (AC.movementX = aC.pollInput(CC, DC, 10), AC.movementY = aC.pollInput(CC, DC, 11), AC.offsetX = 0, AC.offsetY = 0), this._CheckNonCharacterKeys(AC, aC), AC.clientX = KC, AC.clientY = LC, AC.x = KC, AC.y = LC, AC.deviceType = CC, AC.deviceSlot = DC, AC.inputIndex = lC, AC
      }
      static _CreateKeyboardEvent(CC, DC, lC, oC) {
        const aC = this._CreateEvent(oC);
        return this._CheckNonCharacterKeys(aC, lC), aC.deviceType = uC.Keyboard, aC.deviceSlot = 0, aC.inputIndex = CC, aC.type = 1 === DC ? "keydown" : "keyup", aC.key = String.fromCharCode(CC), aC.keyCode = CC, aC
      }
      static _CheckNonCharacterKeys(CC, DC) {
        const lC = DC.isDeviceAvailable(uC.Keyboard),
          oC = lC && 1 === DC.pollInput(uC.Keyboard, 0, 18),
          aC = lC && 1 === DC.pollInput(uC.Keyboard, 0, 17),
          PC = lC && (1 === DC.pollInput(uC.Keyboard, 0, 91) || 1 === DC.pollInput(uC.Keyboard, 0, 92) || 1 === DC.pollInput(uC.Keyboard, 0, 93)),
          AC = lC && 1 === DC.pollInput(uC.Keyboard, 0, 16);
        CC.altKey = oC, CC.ctrlKey = aC, CC.metaKey = PC, CC.shiftKey = AC
      }
      static _CreateEvent(CC) {
        const DC = {
          preventDefault: () => {}
        };
        return DC.target = CC, DC
      }
    }
    class IC {
      constructor(CC, DC, lC) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(CC, DC, ((CC, DC, oC, aC) => {
          const PC = MC.CreateDeviceEvent(CC, DC, oC, aC, this);
          lC(CC, DC, PC)
        })) : this._createDummyNativeInput()
      }
      pollInput(CC, DC, lC) {
        return this._nativeInput.pollInput(CC, DC, lC)
      }
      isDeviceAvailable(CC) {
        return CC === uC.Mouse || CC === uC.Touch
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
    const eC = Object.keys(jC).length / 2;
    class qC {
      constructor(CC, DC, lC, aC) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = oC.j.IsSafari(), this._usingMacOs = (0, RC.i)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = CC => {}, this._keyboardUpEvent = CC => {}, this._keyboardBlurEvent = CC => {}, this._pointerMoveEvent = CC => {}, this._pointerDownEvent = CC => {}, this._pointerUpEvent = CC => {}, this._pointerCancelEvent = CC => {}, this._pointerCancelTouch = CC => {}, this._pointerLeaveEvent = CC => {}, this._pointerWheelEvent = CC => {}, this._pointerBlurEvent = CC => {}, this._pointerMacOsChromeOutEvent = CC => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, RC.i)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, RC.i)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = CC => {}, this._gamepadDisconnectedEvent = CC => {}, this._eventPrefix = oC.j.GetPointerPrefix(CC), this._engine = CC, this._onDeviceConnected = DC, this._onDeviceDisconnected = lC, this._onInputChanged = aC, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(CC, DC, lC) {
        const aC = this._inputs[CC][DC];
        if (!aC) throw `Unable to find device ${uC[CC]}`;
        CC >= uC.DualShock && CC <= uC.DualSense && this._updateDevice(CC, DC, lC);
        const PC = aC[lC];
        if (void 0 === PC) throw `Unable to find input ${lC} for device ${uC[CC]} in slot ${DC}`;
        return lC === jC.Move && oC.j.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), PC
      }
      isDeviceAvailable(CC) {
        return void 0 !== this._inputs[CC]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const CC = this?._engine.getInputElement();
        if (CC && (!this._eventsAttached || this._elementToAttachTo !== CC)) {
          if (this._disableEvents(), this._inputs)
            for (const CC of this._inputs)
              if (CC)
                for (const DC in CC) {
                  const lC = CC[+DC];
                  if (lC)
                    for (let CC = 0; CC < lC.length; CC++) lC[CC] = 0
                }
          this._elementToAttachTo = CC, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const CC = navigator.getGamepads();
          for (const DC of CC) DC && this._addGamePad(DC)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(uC.Mouse, 0, 0, 0)
      }
      _addGamePad(CC) {
        const DC = this._getGamepadDeviceType(CC.id),
          lC = CC.index;
        this._gamepads = this._gamepads || new Array(CC.index + 1), this._registerDevice(DC, lC, CC.buttons.length + CC.axes.length), this._gamepads[lC] = DC
      }
      _addPointerDevice(CC, DC, lC, oC) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(CC, DC, eC);
        const aC = this._inputs[CC][DC];
        aC[0] = lC, aC[1] = oC
      }
      _registerDevice(CC, DC, lC) {
        if (void 0 === DC) throw `Unable to register device ${uC[CC]} to undefined slot.`;
        if (this._inputs[CC] || (this._inputs[CC] = {}), !this._inputs[CC][DC]) {
          const oC = new Array(lC);
          oC.fill(0), this._inputs[CC][DC] = oC, this._onDeviceConnected(CC, DC)
        }
      }
      _unregisterDevice(CC, DC) {
        this._inputs[CC][DC] && (delete this._inputs[CC][DC], this._onDeviceDisconnected(CC, DC))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = CC => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(uC.Keyboard, 0, 255));
          const DC = this._inputs[uC.Keyboard][0];
          if (DC) {
            DC[CC.keyCode] = 1;
            const lC = CC;
            lC.inputIndex = CC.keyCode, this._usingMacOs && CC.metaKey && "Meta" !== CC.key && (this._metaKeys.includes(CC.keyCode) || this._metaKeys.push(CC.keyCode)), this._onInputChanged(uC.Keyboard, 0, lC)
          }
        }, this._keyboardUpEvent = CC => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(uC.Keyboard, 0, 255));
          const DC = this._inputs[uC.Keyboard][0];
          if (DC) {
            DC[CC.keyCode] = 0;
            const lC = CC;
            if (lC.inputIndex = CC.keyCode, this._usingMacOs && "Meta" === CC.key && this._metaKeys.length > 0) {
              for (const CC of this._metaKeys) {
                const lC = MC.CreateDeviceEvent(uC.Keyboard, 0, CC, 0, this, this._elementToAttachTo);
                DC[CC] = 0, this._onInputChanged(uC.Keyboard, 0, lC)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(uC.Keyboard, 0, lC)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const CC = this._inputs[uC.Keyboard][0];
            for (let DC = 0; DC < CC.length; DC++)
              if (0 !== CC[DC]) {
                CC[DC] = 0;
                const lC = MC.CreateDeviceEvent(uC.Keyboard, 0, DC, 0, this, this._elementToAttachTo);
                this._onInputChanged(uC.Keyboard, 0, lC)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, RC.i)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let oC = 0; oC < this._maxTouchPoints; oC++) this._activeTouchIds[oC] = -1;
        this._pointerMoveEvent = CC => {
          const DC = this._getPointerType(CC);
          let lC = DC === uC.Mouse ? 0 : this._activeTouchIds.indexOf(CC.pointerId);
          if (DC === uC.Touch && -1 === lC) {
            if (0 === CC.buttons) return;
            const aC = this._activeTouchIds.indexOf(-1);
            if (!(aC >= 0)) return void oC.j.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            lC = aC, this._activeTouchIds[aC] = CC.pointerId, this._onDeviceConnected(DC, lC)
          }
          this._inputs[DC] || (this._inputs[DC] = {}), this._inputs[DC][lC] || this._addPointerDevice(DC, lC, CC.clientX, CC.clientY);
          const aC = this._inputs[DC][lC];
          if (aC) {
            const oC = CC;
            oC.inputIndex = jC.Move, aC[jC.Horizontal] = CC.clientX, aC[jC.Vertical] = CC.clientY, DC === uC.Touch && 0 === aC[jC.LeftClick] && (aC[jC.LeftClick] = 1), void 0 === CC.pointerId && (CC.pointerId = this._mouseId), this._onInputChanged(DC, lC, oC), this._usingSafari || -1 === CC.button || (oC.inputIndex = CC.button + 2, aC[CC.button + 2] = aC[CC.button + 2] ? 0 : 1, this._onInputChanged(DC, lC, oC))
          }
        }, this._pointerDownEvent = CC => {
          const DC = this._getPointerType(CC);
          let lC = DC === uC.Mouse ? 0 : CC.pointerId;
          if (DC === uC.Touch) {
            let DC = this._activeTouchIds.indexOf(CC.pointerId);
            if (-1 === DC && (DC = this._activeTouchIds.indexOf(-1)), !(DC >= 0)) return void oC.j.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            lC = DC, this._activeTouchIds[DC] = CC.pointerId
          }
          this._inputs[DC] || (this._inputs[DC] = {}), this._inputs[DC][lC] ? DC === uC.Touch && this._onDeviceConnected(DC, lC) : this._addPointerDevice(DC, lC, CC.clientX, CC.clientY);
          const aC = this._inputs[DC][lC];
          if (aC) {
            const oC = aC[jC.Horizontal],
              AC = aC[jC.Vertical];
            if (DC === uC.Mouse) {
              if (void 0 === CC.pointerId && (CC.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (PC) {}
            } else if (CC.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(CC.pointerId)
            } catch (PC) {}
            aC[jC.Horizontal] = CC.clientX, aC[jC.Vertical] = CC.clientY, aC[CC.button + 2] = 1;
            const KC = CC;
            KC.inputIndex = CC.button + 2, this._onInputChanged(DC, lC, KC), oC === CC.clientX && AC === CC.clientY || (KC.inputIndex = jC.Move, this._onInputChanged(DC, lC, KC))
          }
        }, this._pointerUpEvent = CC => {
          const DC = this._getPointerType(CC),
            lC = DC === uC.Mouse ? 0 : this._activeTouchIds.indexOf(CC.pointerId);
          if (DC === uC.Touch) {
            if (-1 === lC) return;
            this._activeTouchIds[lC] = -1
          }
          const oC = this._inputs[DC]?.[lC];
          let aC = CC.button,
            PC = oC && 0 !== oC[aC + 2];
          if (!PC && this._isUsingFirefox && this._usingMacOs && oC && (aC = 2 === aC ? 0 : 2, PC = 0 !== oC[aC + 2]), PC) {
            const PC = oC[jC.Horizontal],
              AC = oC[jC.Vertical];
            oC[jC.Horizontal] = CC.clientX, oC[jC.Vertical] = CC.clientY, oC[aC + 2] = 0;
            const KC = CC;
            void 0 === CC.pointerId && (CC.pointerId = this._mouseId), PC === CC.clientX && AC === CC.clientY || (KC.inputIndex = jC.Move, this._onInputChanged(DC, lC, KC)), KC.inputIndex = aC + 2, DC === uC.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : CC.pointerId && this._elementToAttachTo.hasPointerCapture?.(CC.pointerId) && this._elementToAttachTo.releasePointerCapture(CC.pointerId), this._onInputChanged(DC, lC, KC), DC === uC.Touch && this._onDeviceDisconnected(DC, lC)
          }
        }, this._pointerCancelTouch = CC => {
          const DC = this._activeTouchIds.indexOf(CC);
          if (-1 === DC) return;
          this._elementToAttachTo.hasPointerCapture?.(CC) && this._elementToAttachTo.releasePointerCapture(CC), this._inputs[uC.Touch][DC][jC.LeftClick] = 0;
          const lC = MC.CreateDeviceEvent(uC.Touch, DC, jC.LeftClick, 0, this, this._elementToAttachTo, CC);
          this._onInputChanged(uC.Touch, DC, lC), this._activeTouchIds[DC] = -1, this._onDeviceDisconnected(uC.Touch, DC)
        }, this._pointerCancelEvent = CC => {
          if ("mouse" === CC.pointerType) {
            const CC = this._inputs[uC.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let DC = jC.LeftClick; DC <= jC.BrowserForward; DC++)
              if (1 === CC[DC]) {
                CC[DC] = 0;
                const lC = MC.CreateDeviceEvent(uC.Mouse, 0, DC, 0, this, this._elementToAttachTo);
                this._onInputChanged(uC.Mouse, 0, lC)
              }
          } else this._pointerCancelTouch(CC.pointerId)
        }, this._pointerLeaveEvent = CC => {
          "pen" === CC.pointerType && this._pointerCancelTouch(CC.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let CC = !1;
        const DC = function() {};
        try {
          const lC = Object.defineProperty({}, "passive", {
            get: function() {
              CC = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", DC, lC), this._elementToAttachTo.removeEventListener("test", DC, lC)
        } catch (lC) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(uC.Mouse)) {
            const CC = this._inputs[uC.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let DC = jC.LeftClick; DC <= jC.BrowserForward; DC++)
              if (1 === CC[DC]) {
                CC[DC] = 0;
                const lC = MC.CreateDeviceEvent(uC.Mouse, 0, DC, 0, this, this._elementToAttachTo);
                this._onInputChanged(uC.Mouse, 0, lC)
              }
          }
          if (this.isDeviceAvailable(uC.Touch)) {
            const CC = this._inputs[uC.Touch];
            for (let DC = 0; DC < this._activeTouchIds.length; DC++) {
              const lC = this._activeTouchIds[DC];
              if (this._elementToAttachTo.hasPointerCapture?.(lC) && this._elementToAttachTo.releasePointerCapture(lC), -1 !== lC && 1 === CC[DC]?.[jC.LeftClick]) {
                CC[DC][jC.LeftClick] = 0;
                const oC = MC.CreateDeviceEvent(uC.Touch, DC, jC.LeftClick, 0, this, this._elementToAttachTo, lC);
                this._onInputChanged(uC.Touch, DC, oC), this._activeTouchIds[DC] = -1, this._onDeviceDisconnected(uC.Touch, DC)
              }
            }
          }
        }, this._pointerWheelEvent = CC => {
          const DC = uC.Mouse;
          this._inputs[DC] || (this._inputs[DC] = []), this._inputs[DC][0] || (this._pointerActive = !0, this._registerDevice(DC, 0, eC));
          const lC = this._inputs[DC][0];
          if (lC) {
            lC[jC.MouseWheelX] = CC.deltaX || 0, lC[jC.MouseWheelY] = CC.deltaY || CC.wheelDelta || 0, lC[jC.MouseWheelZ] = CC.deltaZ || 0;
            const oC = CC;
            void 0 === CC.pointerId && (CC.pointerId = this._mouseId), 0 !== lC[jC.MouseWheelX] && (oC.inputIndex = jC.MouseWheelX, this._onInputChanged(DC, 0, oC)), 0 !== lC[jC.MouseWheelY] && (oC.inputIndex = jC.MouseWheelY, this._onInputChanged(DC, 0, oC)), 0 !== lC[jC.MouseWheelZ] && (oC.inputIndex = jC.MouseWheelZ, this._onInputChanged(DC, 0, oC))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = CC => {
          CC.buttons > 1 && this._pointerCancelEvent(CC)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!CC && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(uC.Mouse)) {
            const CC = this._inputs[uC.Mouse][0];
            CC[jC.MouseWheelX] = 0, CC[jC.MouseWheelY] = 0, CC[jC.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = CC => {
          this._addGamePad(CC.gamepad)
        }, this._gamepadDisconnectedEvent = CC => {
          if (this._gamepads) {
            const DC = this._getGamepadDeviceType(CC.gamepad.id),
              lC = CC.gamepad.index;
            this._unregisterDevice(DC, lC), delete this._gamepads[lC]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(CC, DC, lC) {
        const oC = navigator.getGamepads()[DC];
        if (oC && CC === this._gamepads[DC]) {
          const aC = this._inputs[CC][DC];
          lC >= oC.buttons.length ? aC[lC] = oC.axes[lC - oC.buttons.length].valueOf() : aC[lC] = oC.buttons[lC].value
        }
      }
      _getGamepadDeviceType(CC) {
        return -1 !== CC.indexOf("054c") ? -1 !== CC.indexOf("0ce6") ? uC.DualSense : uC.DualShock : -1 !== CC.indexOf("Xbox One") || -1 !== CC.search("Xbox 360") || -1 !== CC.search("xinput") || -1 !== CC.indexOf("045e") && -1 === CC.indexOf("Surface Dock") ? uC.Xbox : -1 !== CC.indexOf("057e") ? uC.Switch : uC.Generic
      }
      _getPointerType(CC) {
        let DC = uC.Mouse;
        return ("touch" === CC.pointerType || "pen" === CC.pointerType || CC.touches) && (DC = uC.Touch), DC
      }
    }
    class tC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = DC, this.deviceSlot = lC, this.onInputChangedObservable = new AC.c, this._deviceInputSystem = CC
      }
      getInput(CC) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, CC)
      }
    }
    class FC {
      constructor(CC) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = CC => {
          for (let DC = 0; DC < this._devices.length; DC++) {
            const lC = this._devices[DC];
            for (const oC in lC) {
              const lC = +oC;
              CC._addDevice(new tC(this._deviceInputSystem, DC, lC))
            }
          }
          this._registeredManagers.push(CC)
        }, this.unregisterManager = CC => {
          const DC = this._registeredManagers.indexOf(CC);
          DC > -1 && this._registeredManagers.splice(DC, 1)
        };
        const DC = Object.keys(uC).length / 2;
        this._devices = new Array(DC);
        const lC = (CC, DC) => {
            this._devices[CC] || (this._devices[CC] = new Array), this._devices[CC][DC] || (this._devices[CC][DC] = DC);
            for (const lC of this._registeredManagers) {
              const oC = new tC(this._deviceInputSystem, CC, DC);
              lC._addDevice(oC)
            }
          },
          oC = (CC, DC) => {
            this._devices[CC]?.[DC] && delete this._devices[CC][DC];
            for (const lC of this._registeredManagers) lC._removeDevice(CC, DC)
          },
          aC = (CC, DC, lC) => {
            if (lC)
              for (const oC of this._registeredManagers) oC._onInputChanged(CC, DC, lC)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new IC(lC, oC, aC) : this._deviceInputSystem = new qC(CC, lC, oC, aC)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class JC {
      getDeviceSource(CC, DC) {
        if (void 0 === DC) {
          if (void 0 === this._firstDevice[CC]) return null;
          DC = this._firstDevice[CC]
        }
        return this._devices[CC] && void 0 !== this._devices[CC][DC] ? this._devices[CC][DC] : null
      }
      getDeviceSources(CC) {
        return this._devices[CC] ? this._devices[CC].filter((CC => !!CC)) : []
      }
      constructor(CC) {
        const DC = Object.keys(uC).length / 2;
        this._devices = new Array(DC), this._firstDevice = new Array(DC), this._engine = CC, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new FC(CC)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new AC.c((CC => {
          for (const DC of this._devices)
            if (DC)
              for (const lC of DC) lC && this.onDeviceConnectedObservable.notifyObserver(CC, lC)
        })), this.onDeviceDisconnectedObservable = new AC.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = CC.DH.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.DH.remove(this._onDisposeObserver)
      }
      _addDevice(CC) {
        this._devices[CC.deviceType] || (this._devices[CC.deviceType] = []), this._devices[CC.deviceType][CC.deviceSlot] || (this._devices[CC.deviceType][CC.deviceSlot] = CC, this._updateFirstDevices(CC.deviceType)), this.onDeviceConnectedObservable.notifyObservers(CC)
      }
      _removeDevice(CC, DC) {
        const lC = this._devices[CC]?.[DC];
        this.onDeviceDisconnectedObservable.notifyObservers(lC), this._devices[CC]?.[DC] && delete this._devices[CC][DC], this._updateFirstDevices(CC)
      }
      _onInputChanged(CC, DC, lC) {
        this._devices[CC]?.[DC]?.onInputChangedObservable.notifyObservers(lC)
      }
      _updateFirstDevices(CC) {
        switch (CC) {
          case uC.Keyboard:
          case uC.Mouse:
            this._firstDevice[CC] = 0;
            break;
          case uC.Touch:
          case uC.DualSense:
          case uC.DualShock:
          case uC.Xbox:
          case uC.Switch:
          case uC.Generic: {
            delete this._firstDevice[CC];
            const DC = this._devices[CC];
            if (DC)
              for (let lC = 0; lC < DC.length; lC++)
                if (DC[lC]) {
                  this._firstDevice[CC] = lC;
                  break
                } break
          }
        }
      }
    }
    var OC = lC(42736);
    class VC {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get rK() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(CC) {
        this._singleClick = CC
      }
      set rK(CC) {
        this._doubleClick = CC
      }
      set hasSwiped(CC) {
        this._hasSwiped = CC
      }
      set ignore(CC) {
        this._ignore = CC
      }
    }
    class HC {
      constructor(CC) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new bC.i(0, 0), this._previousStartingPointerPosition = new bC.i(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = CC || EC.b.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(CC) {
        return this._meshUnderPointerId[CC] || null
      }
      get unTranslatedPointer() {
        return new bC.i(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(CC) {
        this._pointerX = CC
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(CC) {
        this._pointerY = CC
      }
      _updatePointerPosition(CC) {
        const DC = this._scene.eQ().getInputElementClientRect();
        DC && (this._pointerX = CC.clientX - DC.left, this._pointerY = CC.clientY - DC.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(CC, DC) {
        const lC = this._scene,
          oC = lC.eQ(),
          aC = oC.getInputElement();
        aC && (aC.tabIndex = oC.canvasTabIndex, lC.doNotHandleCursors || (aC.style.cursor = lC.defaultCursor)), this._setCursorAndPointerOverMesh(CC, DC, lC);
        for (const KC of lC._pointerMoveStage) {
          CC = CC || this._pickMove(DC);
          const lC = !!CC?.pickedMesh;
          CC = KC.action(this._unTranslatedPointerX, this._unTranslatedPointerY, CC, lC, aC)
        }
        const PC = DC.inputIndex >= jC.MouseWheelX && DC.inputIndex <= jC.MouseWheelZ ? nC.c.POINTERWHEEL : nC.c.POINTERMOVE;
        let AC;
        lC.onPointerMove && (CC = CC || this._pickMove(DC), lC.onPointerMove(DC, CC, PC)), CC ? (AC = new nC.i(PC, DC, CC), this._setRayOnPointerInfo(CC, DC)) : (AC = new nC.i(PC, DC, null, this), this._movePointerInfo = AC), lC.onPointerObservable.hasObservers() && lC.onPointerObservable.notifyObservers(AC, PC)
      }
      _setRayOnPointerInfo(CC, DC) {
        const lC = this._scene;
        CC && OC.e._IsPickingAvailable && (CC.ray || (CC.ray = lC.createPickingRay(DC.offsetX, DC.offsetY, bC.d.Identity(), lC.activeCamera)))
      }
      _addCameraPointerObserver(CC, DC) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(CC, DC)
      }
      _removeCameraPointerObserver(CC) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(CC)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(CC, DC, lC) {
        const oC = this._scene,
          aC = new nC.f(lC, DC, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return CC && (aC.originalPickingInfo = CC, aC.ray = CC.ray, "xr-near" === DC.pointerType && CC.originMesh && (aC.nearInteractionPickingInfo = CC)), oC.onPrePointerObservable.notifyObservers(aC, lC), !!aC.skipOnPointerObservable
      }
      _pickMove(CC) {
        const DC = this._scene,
          lC = DC.yk(this._unTranslatedPointerX, this._unTranslatedPointerY, DC.pointerMovePredicate, DC.pointerMoveFastCheck, DC.cameraToUseForPointers, DC.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(lC, CC, DC), lC
      }
      _updateMeshUnderPointer() {
        const CC = this._scene;
        if (!CC.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || CC.skipPointerMovePicking || !CC.cameraToUseForPointers && !CC.activeCamera) return;
        this._ensurePointerMovePredicate();
        const DC = this._pointerX,
          lC = this._pointerY,
          oC = this._unTranslatedPointerX,
          aC = this._unTranslatedPointerY;
        for (const PC of this._latestPointerMoveEvents.values()) this._pointerX = PC.pointerX, this._pointerY = PC.pointerY, this._unTranslatedPointerX = PC.unTranslatedPointerX, this._unTranslatedPointerY = PC.unTranslatedPointerY, this._pickMove(PC.event);
        this._pointerX = DC, this._pointerY = lC, this._unTranslatedPointerX = oC, this._unTranslatedPointerY = aC
      }
      _ensurePointerMovePredicate() {
        const CC = this._scene;
        CC.pointerMovePredicate || (CC.pointerMovePredicate = DC => (DC._isPointerMovePickable ?? DC.zr) && DC.isVisible && DC.isReady() && DC.isEnabled() && (DC.enablePointerMoveEvents || CC.constantlyUpdateMeshUnderPointer || null !== DC._getActionManagerForTrigger()) && (!CC.cameraToUseForPointers || 0 !== (CC.cameraToUseForPointers.layerMask & DC.layerMask)))
      }
      _setCursorAndPointerOverMesh(CC, DC, lC) {
        const oC = lC.eQ().getInputElement();
        if (CC?.pickedMesh) {
          if (this.setPointerOverMesh(CC.pickedMesh, DC.pointerId, CC, DC), !lC.doNotHandleCursors && oC && this._pointerOverMesh) {
            const CC = this._pointerOverMesh._getActionManagerForTrigger();
            CC && CC.hasPointerTriggers && (oC.style.cursor = CC.hoverCursor || lC.hoverCursor)
          }
        } else this.setPointerOverMesh(null, DC.pointerId, CC, DC)
      }
      simulatePointerMove(CC, DC) {
        const lC = new PointerEvent("pointermove", DC);
        lC.inputIndex = jC.Move, this._checkPrePointerObservable(CC, lC, nC.c.POINTERMOVE) || this._processPointerMove(CC, lC)
      }
      simulatePointerDown(CC, DC) {
        const lC = new PointerEvent("pointerdown", DC);
        lC.inputIndex = lC.button + 2, this._checkPrePointerObservable(CC, lC, nC.c.POINTERDOWN) || this._processPointerDown(CC, lC)
      }
      _processPointerDown(CC, DC) {
        const lC = this._scene;
        if (CC?.pickedMesh) {
          this._pickedDownMesh = CC.pickedMesh;
          const oC = CC.pickedMesh._getActionManagerForTrigger();
          if (oC) {
            if (oC.hasPickTriggers) switch (oC.processTrigger(5, new QC(CC.pickedMesh, lC.pointerX, lC.pointerY, CC.pickedMesh, DC, CC)), DC.button) {
              case 0:
                oC.processTrigger(2, new QC(CC.pickedMesh, lC.pointerX, lC.pointerY, CC.pickedMesh, DC, CC));
                break;
              case 1:
                oC.processTrigger(4, new QC(CC.pickedMesh, lC.pointerX, lC.pointerY, CC.pickedMesh, DC, CC));
                break;
              case 2:
                oC.processTrigger(3, new QC(CC.pickedMesh, lC.pointerX, lC.pointerY, CC.pickedMesh, DC, CC))
            }
            oC.hasSpecificTrigger(8) && window.setTimeout((() => {
              const CC = lC.yk(this._unTranslatedPointerX, this._unTranslatedPointerY, (CC => CC.zr && CC.isVisible && CC.isReady() && CC.actionManager && CC.actionManager.hasSpecificTrigger(8) && CC === this._pickedDownMesh), !1, lC.cameraToUseForPointers);
              CC?.pickedMesh && oC && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > HC.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, oC.processTrigger(8, QC.CreateNew(CC.pickedMesh, DC)))
            }), HC.LongPressDelay)
          }
        } else
          for (const PC of lC._pointerDownStage) CC = PC.action(this._unTranslatedPointerX, this._unTranslatedPointerY, CC, DC, !1);
        let oC;
        const aC = nC.c.POINTERDOWN;
        CC ? (lC.onPointerDown && lC.onPointerDown(DC, CC, aC), oC = new nC.i(aC, DC, CC), this._setRayOnPointerInfo(CC, DC)) : oC = new nC.i(aC, DC, null, this), lC.onPointerObservable.hasObservers() && lC.onPointerObservable.notifyObservers(oC, aC)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(CC, DC, lC) {
        const oC = new PointerEvent("pointerup", DC);
        oC.inputIndex = jC.Move;
        const aC = new VC;
        lC ? aC.rK = !0 : aC.singleClick = !0, this._checkPrePointerObservable(CC, oC, nC.c.POINTERUP) || this._processPointerUp(CC, oC, aC)
      }
      _processPointerUp(CC, DC, lC) {
        const oC = this._scene;
        if (CC?.pickedMesh) {
          if (this._pickedUpMesh = CC.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (oC.onPointerPick && oC.onPointerPick(DC, CC), lC.singleClick && !lC.ignore && oC.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const lC = nC.c.POINTERPICK,
              aC = new nC.i(lC, DC, CC);
            this._setRayOnPointerInfo(CC, DC), oC.onPointerObservable.notifyObservers(aC, lC)
          }
          const aC = CC.pickedMesh._getActionManagerForTrigger();
          if (aC && !lC.ignore) {
            aC.processTrigger(7, QC.CreateNew(CC.pickedMesh, DC, CC)), !lC.hasSwiped && lC.singleClick && aC.processTrigger(1, QC.CreateNew(CC.pickedMesh, DC, CC));
            const oC = CC.pickedMesh._getActionManagerForTrigger(6);
            lC.rK && oC && oC.processTrigger(6, QC.CreateNew(CC.pickedMesh, DC, CC))
          }
        } else if (!lC.ignore)
          for (const aC of oC._pointerUpStage) CC = aC.action(this._unTranslatedPointerX, this._unTranslatedPointerY, CC, DC, lC.rK);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const CC = this._pickedDownMesh._getActionManagerForTrigger(16);
          CC && CC.processTrigger(16, QC.CreateNew(this._pickedDownMesh, DC))
        }
        if (!lC.ignore) {
          const aC = new nC.i(nC.c.POINTERUP, DC, CC);
          if (this._setRayOnPointerInfo(CC, DC), oC.onPointerObservable.notifyObservers(aC, nC.c.POINTERUP), oC.onPointerUp && oC.onPointerUp(DC, CC, nC.c.POINTERUP), !lC.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let aC = 0;
            if (lC.singleClick ? aC = nC.c.POINTERTAP : lC.rK && (aC = nC.c.POINTERDOUBLETAP), aC) {
              const lC = new nC.i(aC, DC, CC);
              oC.onPointerObservable.hasObservers() && oC.onPointerObservable.hasSpecificMask(aC) && oC.onPointerObservable.notifyObservers(lC, aC)
            }
          }
        }
      }
      isPointerCaptured() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[CC]
      }
      attachControl() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const aC = this._scene,
          PC = aC.eQ();
        oC || (oC = PC.getInputElement()), this._alreadyAttached && this.detachControl(), oC && (this._alreadyAttachedTo = oC), this._deviceSourceManager = new JC(PC), this._initActionManager = CC => {
          if (!this._meshPickProceed) {
            const DC = aC.skipPointerUpPicking || 0 === aC._registeredActions && !this._checkForPicking() && !aC.onPointerUp ? null : aC.yk(this._unTranslatedPointerX, this._unTranslatedPointerY, aC.pointerUpPredicate, aC.pointerUpFastCheck, aC.cameraToUseForPointers, aC.pointerUpTrianglePredicate);
            this._currentPickResult = DC, DC && (CC = DC.hit && DC.pickedMesh ? DC.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return CC
        }, this._delayedSimpleClick = (CC, DC, lC) => {
          if ((Date.now() - this._previousStartingPointerTime > HC.DoubleClickDelay && !this._doubleClickOccured || CC !== this._previousButtonPressed) && (this._doubleClickOccured = !1, DC.singleClick = !0, DC.ignore = !1, this._delayedClicks[CC])) {
            const DC = this._delayedClicks[CC].evt,
              lC = nC.c.POINTERTAP,
              oC = new nC.i(lC, DC, this._currentPickResult);
            aC.onPointerObservable.hasObservers() && aC.onPointerObservable.hasSpecificMask(lC) && aC.onPointerObservable.notifyObservers(oC, lC), this._delayedClicks[CC] = null
          }
        }, this._initClickEvent = (CC, DC, lC, oC) => {
          const aC = new VC;
          this._currentPickResult = null;
          let PC = null,
            AC = CC.hasSpecificMask(nC.c.POINTERPICK) || DC.hasSpecificMask(nC.c.POINTERPICK) || CC.hasSpecificMask(nC.c.POINTERTAP) || DC.hasSpecificMask(nC.c.POINTERTAP) || CC.hasSpecificMask(nC.c.POINTERDOUBLETAP) || DC.hasSpecificMask(nC.c.POINTERDOUBLETAP);
          !AC && wC && (PC = this._initActionManager(PC, aC), PC && (AC = PC.hasPickTriggers));
          let KC = !1;
          if (AC = AC && !this._isMultiTouchGesture, AC) {
            const AC = lC.button;
            if (aC.hasSwiped = this._isPointerSwiping(), !aC.hasSwiped) {
              let LC = !HC.ExclusiveDoubleClickMode;
              if (LC || (LC = !CC.hasSpecificMask(nC.c.POINTERDOUBLETAP) && !DC.hasSpecificMask(nC.c.POINTERDOUBLETAP), LC && !wC.HasSpecificTrigger(6) && (PC = this._initActionManager(PC, aC), PC && (LC = !PC.hasSpecificTrigger(6)))), LC)(Date.now() - this._previousStartingPointerTime > HC.DoubleClickDelay || AC !== this._previousButtonPressed) && (aC.singleClick = !0, oC(aC, this._currentPickResult), KC = !0);
              else {
                const CC = {
                  evt: lC,
                  clickInfo: aC,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, AC, aC, oC), HC.DoubleClickDelay)
                };
                this._delayedClicks[AC] = CC
              }
              let vC = CC.hasSpecificMask(nC.c.POINTERDOUBLETAP) || DC.hasSpecificMask(nC.c.POINTERDOUBLETAP);
              !vC && wC.HasSpecificTrigger(6) && (PC = this._initActionManager(PC, aC), PC && (vC = PC.hasSpecificTrigger(6))), vC && (AC === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < HC.DoubleClickDelay && !this._doubleClickOccured ? (aC.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = AC, HC.ExclusiveDoubleClickMode ? (this._delayedClicks[AC] && (clearTimeout(this._delayedClicks[AC]?.timeoutId), this._delayedClicks[AC] = null), oC(aC, this._previousPickResult)) : oC(aC, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, aC.rK = !0, aC.ignore = !1, HC.ExclusiveDoubleClickMode && this._delayedClicks[AC] && (clearTimeout(this._delayedClicks[AC]?.timeoutId), this._delayedClicks[AC] = null), oC(aC, this._currentPickResult)), KC = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = AC))
            }
          }
          KC || oC(aC, this._currentPickResult)
        }, this._onPointerMove = CC => {
          if (this._updatePointerPosition(CC), this._latestPointerMoveEvents.set(CC.pointerId, {
              event: CC,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > HC.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > HC.DragMovementThreshold), PC.isPointerLock && PC._verifyPointerLock(), this._checkPrePointerObservable(null, CC, CC.inputIndex >= jC.MouseWheelX && CC.inputIndex <= jC.MouseWheelZ ? nC.c.POINTERWHEEL : nC.c.POINTERMOVE)) return;
          if (!aC.cameraToUseForPointers && !aC.activeCamera) return;
          if (aC.skipPointerMovePicking) return void this._processPointerMove(new kC.d, CC);
          this._ensurePointerMovePredicate();
          const DC = aC._registeredActions > 0 || aC.constantlyUpdateMeshUnderPointer ? this._pickMove(CC) : null;
          this._processPointerMove(DC, CC)
        }, this._onPointerDown = CC => {
          const DC = this._activePointerIds.indexOf(-1);
          if (-1 === DC ? this._activePointerIds.push(CC.pointerId) : this._activePointerIds[DC] = CC.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, HC.ExclusiveDoubleClickMode)
            for (let oC = 0; oC < this._delayedClicks.length; oC++)
              if (this._delayedClicks[oC])
                if (CC.button === oC) clearTimeout(this._delayedClicks[oC]?.timeoutId);
                else {
                  const CC = this._delayedClicks[oC].clickInfo;
                  this._doubleClickOccured = !1, CC.singleClick = !0, CC.ignore = !1;
                  const DC = this._delayedClicks[oC].evt,
                    lC = nC.c.POINTERTAP,
                    PC = new nC.i(lC, DC, this._currentPickResult);
                  aC.onPointerObservable.hasObservers() && aC.onPointerObservable.hasSpecificMask(lC) && aC.onPointerObservable.notifyObservers(PC, lC), this._delayedClicks[oC] = null
                } if (this._updatePointerPosition(CC), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = CC.button), aC.preventDefaultOnPointerDown && oC && (CC.preventDefault(), oC.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, CC, nC.c.POINTERDOWN)) return;
          if (!aC.cameraToUseForPointers && !aC.activeCamera) return;
          let lC;
          this._pointerCaptures[CC.pointerId] = !0, aC.pointerDownPredicate || (aC.pointerDownPredicate = CC => CC.zr && CC.isVisible && CC.isReady() && CC.isEnabled() && (!aC.cameraToUseForPointers || 0 !== (aC.cameraToUseForPointers.layerMask & CC.layerMask))), this._pickedDownMesh = null, lC = aC.skipPointerDownPicking || 0 === aC._registeredActions && !this._checkForPicking() && !aC.onPointerDown ? new kC.d : aC.yk(this._unTranslatedPointerX, this._unTranslatedPointerY, aC.pointerDownPredicate, aC.pointerDownFastCheck, aC.cameraToUseForPointers, aC.pointerDownTrianglePredicate), this._processPointerDown(lC, CC)
        }, this._onPointerUp = CC => {
          const DC = this._activePointerIds.indexOf(CC.pointerId); - 1 !== DC && (this._activePointerIds[DC] = -1, this._activePointerIdsCount--, "touch" === CC.pointerType && this._latestPointerMoveEvents.delete(CC.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(CC), aC.preventDefaultOnPointerUp && oC && (CC.preventDefault(), oC.focus()), this._initClickEvent(aC.onPrePointerObservable, aC.onPointerObservable, CC, ((DC, lC) => {
            if (aC.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !DC.ignore)) {
              if (this._checkPrePointerObservable(null, CC, nC.c.POINTERUP)) return this._swipeButtonPressed === CC.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === CC.buttons && (this._pointerCaptures[CC.pointerId] = !1));
              DC.hasSwiped || (DC.singleClick && aC.onPrePointerObservable.hasSpecificMask(nC.c.POINTERTAP) && this._checkPrePointerObservable(null, CC, nC.c.POINTERTAP) && (this._skipPointerTap = !0), DC.rK && aC.onPrePointerObservable.hasSpecificMask(nC.c.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, CC, nC.c.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[CC.pointerId] ? (0 === CC.buttons && (this._pointerCaptures[CC.pointerId] = !1), (aC.cameraToUseForPointers || aC.activeCamera) && (aC.pointerUpPredicate || (aC.pointerUpPredicate = CC => CC.zr && CC.isVisible && CC.isReady() && CC.isEnabled() && (!aC.cameraToUseForPointers || 0 !== (aC.cameraToUseForPointers.layerMask & CC.layerMask))), !this._meshPickProceed && (wC && wC.HasTriggers || this._checkForPicking() || aC.onPointerUp) && this._initActionManager(null, DC), lC || (lC = this._currentPickResult), this._processPointerUp(lC, CC, DC), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === CC.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === CC.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = CC => {
          const DC = TC.b.KEYDOWN;
          if (aC.onPreKeyboardObservable.hasObservers()) {
            const lC = new TC.f(DC, CC);
            if (aC.onPreKeyboardObservable.notifyObservers(lC, DC), lC.skipOnKeyboardObservable) return
          }
          if (aC.onKeyboardObservable.hasObservers()) {
            const lC = new TC.g(DC, CC);
            aC.onKeyboardObservable.notifyObservers(lC, DC)
          }
          aC.actionManager && aC.actionManager.processTrigger(14, QC.CreateNewFromScene(aC, CC))
        }, this._onKeyUp = CC => {
          const DC = TC.b.KEYUP;
          if (aC.onPreKeyboardObservable.hasObservers()) {
            const lC = new TC.f(DC, CC);
            if (aC.onPreKeyboardObservable.notifyObservers(lC, DC), lC.skipOnKeyboardObservable) return
          }
          if (aC.onKeyboardObservable.hasObservers()) {
            const lC = new TC.g(DC, CC);
            aC.onKeyboardObservable.notifyObservers(lC, DC)
          }
          aC.actionManager && aC.actionManager.processTrigger(15, QC.CreateNewFromScene(aC, CC))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((oC => {
          oC.deviceType === uC.Mouse ? oC.onInputChangedObservable.add((aC => {
            this._originMouseEvent = aC, aC.inputIndex === jC.LeftClick || aC.inputIndex === jC.MiddleClick || aC.inputIndex === jC.RightClick || aC.inputIndex === jC.BrowserBack || aC.inputIndex === jC.BrowserForward ? DC && 1 === oC.getInput(aC.inputIndex) ? this._onPointerDown(aC) : CC && 0 === oC.getInput(aC.inputIndex) && this._onPointerUp(aC) : lC && (aC.inputIndex === jC.Move ? this._onPointerMove(aC) : aC.inputIndex !== jC.MouseWheelX && aC.inputIndex !== jC.MouseWheelY && aC.inputIndex !== jC.MouseWheelZ || this._onPointerMove(aC))
          })) : oC.deviceType === uC.Touch ? oC.onInputChangedObservable.add((aC => {
            aC.inputIndex === jC.LeftClick && (DC && 1 === oC.getInput(aC.inputIndex) ? (this._onPointerDown(aC), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : CC && 0 === oC.getInput(aC.inputIndex) && (this._onPointerUp(aC), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), lC && aC.inputIndex === jC.Move && this._onPointerMove(aC)
          })) : oC.deviceType === uC.Keyboard && oC.onInputChangedObservable.add((CC => {
            "keydown" === CC.type ? this._onKeyDown(CC) : "keyup" === CC.type && this._onKeyUp(CC)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[DC] === CC && (!CC || !CC._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const aC = this._meshUnderPointerId[DC];
        let PC;
        aC && (PC = aC._getActionManagerForTrigger(10), PC && PC.processTrigger(10, new QC(aC, this._pointerX, this._pointerY, CC, oC, {
          pointerId: DC
        }))), CC ? (this._meshUnderPointerId[DC] = CC, this._pointerOverMesh = CC, PC = CC._getActionManagerForTrigger(9), PC && PC.processTrigger(9, new QC(CC, this._pointerX, this._pointerY, CC, oC, {
          pointerId: DC,
          pickResult: lC
        }))) : (delete this._meshUnderPointerId[DC], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: CC,
          pointerId: DC
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(CC) {
        this._pointerOverMesh === CC && (this._pointerOverMesh = null), this._pickedDownMesh === CC && (this._pickedDownMesh = null), this._pickedUpMesh === CC && (this._pickedUpMesh = null);
        for (const DC in this._meshUnderPointerId) this._meshUnderPointerId[DC] === CC && delete this._meshUnderPointerId[DC]
      }
    }
    HC.DragMovementThreshold = 10, HC.LongPressDelay = 500, HC.DoubleClickDelay = 300, HC.ExclusiveDoubleClickMode = !1;
    var WC = lC(42472),
      mC = lC(39268),
      fC = lC(39847);
    class GC {
      static get UniqueId() {
        const CC = this._UniqueIdCounter;
        return this._UniqueIdCounter++, CC
      }
    }
    GC._UniqueIdCounter = 1;
    var gC = lC(42585),
      zC = lC(42744),
      YC = lC(39150);
    class NC {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var pC, CD, DD, lD, oD, aD, PD, AD, KD, LD, vD, bD, cD, hD, kD, QD, rD, yD, iD, XD, RD, ED, xD, nD, wD, uD, jD, SD, BD, sD, ZD, UD, TD, dD, MD, ID, eD, qD, tD, FD, JD, OD, VD, HD, WD, mD, fD, GD, gD, zD, YD, ND, pD, Cl = lC(40814),
      Dl = lC(39182);
    const ll = new bC.l,
      ol = new bC.l;
    var al;
    ! function(CC) {
      CC[CC.BackwardCompatible = 0] = "BackwardCompatible", CC[CC.Intermediate = 1] = "Intermediate", CC[CC.Aggressive = 2] = "Aggressive"
    }(al || (al = {}));
    class Pl {
      static DefaultMaterialFactory(CC) {
        throw (0, xC.l)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, xC.l)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(CC) {
        CC !== this._clearColor && (this._clearColor = CC, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(CC) {
        if (CC !== this._performancePriority) {
          switch (this._performancePriority = CC, CC) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(CC)
        }
      }
      set forceWireframe(CC) {
        this._forceWireframe !== CC && (this._forceWireframe = CC, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(CC) {
        this._skipFrustumClipping !== CC && (this._skipFrustumClipping = CC)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(CC) {
        this._forcePointsCloud !== CC && (this._forcePointsCloud = CC, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(CC) {
        this._environmentTexture !== CC && (this._environmentTexture = CC, this.onEnvironmentTextureChangedObservable.notifyObservers(CC), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let CC = [];
        CC = CC.concat(this.meshes), CC = CC.concat(this.lights), CC = CC.concat(this.cameras), CC = CC.concat(this.transformNodes);
        for (const DC of this.skeletons) CC = CC.concat(DC.bones);
        return CC
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(CC) {
        this._animationPropertiesOverride = CC
      }
      set onDispose(CC) {
        this._onDisposeObserver && this.DH.remove(this._onDisposeObserver), this._onDisposeObserver = this.DH.add(CC)
      }
      set beforeRender(CC) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), CC && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(CC))
      }
      set afterRender(CC) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), CC && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(CC))
      }
      set beforeCameraRender(CC) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(CC)
      }
      set afterCameraRender(CC) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(CC)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(CC) {
        this._pointerPickingConfiguration.pointerDownPredicate = CC
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(CC) {
        this._pointerPickingConfiguration.pointerUpPredicate = CC
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(CC) {
        this._pointerPickingConfiguration.pointerMovePredicate = CC
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(CC) {
        this._pointerPickingConfiguration.pointerDownFastCheck = CC
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(CC) {
        this._pointerPickingConfiguration.pointerUpFastCheck = CC
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(CC) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = CC
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(CC) {
        this._pointerPickingConfiguration.skipPointerMovePicking = CC
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(CC) {
        this._pointerPickingConfiguration.skipPointerDownPicking = CC
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(CC) {
        this._pointerPickingConfiguration.skipPointerUpPicking = CC
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return HC.DragMovementThreshold
      }
      static set DragMovementThreshold(CC) {
        HC.DragMovementThreshold = CC
      }
      static get LongPressDelay() {
        return HC.LongPressDelay
      }
      static set LongPressDelay(CC) {
        HC.LongPressDelay = CC
      }
      static get DoubleClickDelay() {
        return HC.DoubleClickDelay
      }
      static set DoubleClickDelay(CC) {
        HC.DoubleClickDelay = CC
      }
      static get ExclusiveDoubleClickMode() {
        return HC.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(CC) {
        HC.ExclusiveDoubleClickMode = CC
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? bC.k.ZeroReadOnly
      }
      bindEyePosition(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = this._eyePosition,
          aC = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          PC = this.floatingOriginOffset,
          AC = ll.set(oC.x, oC.y, oC.z, aC ? -1 : 1),
          KC = AC.subtractFromFloatsToRef(PC.x, PC.y, PC.z, 0, ol);
        return CC && (lC ? CC.setFloat3(DC, KC.x, KC.y, KC.z) : CC.setVector4(DC, KC)), AC
      }
      finalizeSceneUbo() {
        const CC = this.getSceneUniformBuffer(),
          DC = this.bindEyePosition(null),
          lC = this.floatingOriginOffset;
        return CC.updateFloat4("vEyePosition", DC.x - lC.x, DC.y - lC.y, DC.z - lC.z, DC.w), CC.update(), CC
      }
      set useRightHandedSystem(CC) {
        this._useRightHandedSystem !== CC && (this._useRightHandedSystem = CC, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(CC) {
        this._currentStepId = CC
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(CC) {
        this._fogEnabled !== CC && (this._fogEnabled = CC, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(CC) {
        this._fogMode !== CC && (this._fogMode = CC, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(CC) {
        this._shadowsEnabled !== CC && (this._shadowsEnabled = CC, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(CC) {
        this._lightsEnabled !== CC && (this._lightsEnabled = CC, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(CC) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), CC && (this._unObserveActiveCameras = (0, YC.i)(CC, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = CC
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(CC) {
        CC !== this._activeCamera && (this._activeCamera = CC, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return Pl.DefaultMaterialFactory !== Pl._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = Pl.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(CC) {
        this._defaultMaterial = CC
      }
      set texturesEnabled(CC) {
        this._texturesEnabled !== CC && (this._texturesEnabled = CC, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(CC) {
        if (this._frameGraph) return this._frameGraph = CC, void(CC || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = CC, CC && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(CC) {
        this._skeletonsEnabled !== CC && (this._skeletonsEnabled = CC, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = Pl.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const CC of this._transientComponents) CC.register();
          this._transientComponents.length = 0
        }
      }
      saC(CC) {
        this._components.push(CC), this._transientComponents.push(CC);
        const DC = CC;
        DC.addFromContainer && DC.serialize && this._serializableComponents.push(DC)
      }
      _getComponent(CC) {
        for (const DC of this._components)
          if (DC.name === CC) return DC;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(CC, DC) {
        this._inputManager = new HC(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new mC.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new AC.c, this.ambientColor = new mC.e(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new AC.c, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.KU = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.DH = new AC.c, this._onDisposeObserver = null, this.onBeforeRenderObservable = new AC.c, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new AC.c, this.onAfterRenderCameraObservable = new AC.c, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new AC.c, this.onAfterAnimationsObservable = new AC.c, this.onBeforeDrawPhaseObservable = new AC.c, this.onAfterDrawPhaseObservable = new AC.c, this.onReadyObservable = new AC.c, this.onBeforeCameraRenderObservable = new AC.c, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new AC.c, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new AC.c, this.onAfterActiveMeshesEvaluationObservable = new AC.c, this.onBeforeParticlesRenderingObservable = new AC.c, this.onAfterParticlesRenderingObservable = new AC.c, this.onDataLoadedObservable = new AC.c, this.onNewCameraAddedObservable = new AC.c, this.onCameraRemovedObservable = new AC.c, this.onNewLightAddedObservable = new AC.c, this.onLightRemovedObservable = new AC.c, this.onNewGeometryAddedObservable = new AC.c, this.onGeometryRemovedObservable = new AC.c, this.onNewTransformNodeAddedObservable = new AC.c, this.onTransformNodeRemovedObservable = new AC.c, this.onNewMeshAddedObservable = new AC.c, this.onMeshRemovedObservable = new AC.c, this.onNewSkeletonAddedObservable = new AC.c, this.onSkeletonRemovedObservable = new AC.c, this.onNewParticleSystemAddedObservable = new AC.c, this.onParticleSystemRemovedObservable = new AC.c, this.onNewAnimationGroupAddedObservable = new AC.c, this.onAnimationGroupRemovedObservable = new AC.c, this.onNewMaterialAddedObservable = new AC.c, this.onNewMultiMaterialAddedObservable = new AC.c, this.onMaterialRemovedObservable = new AC.c, this.onMultiMaterialRemovedObservable = new AC.c, this.onNewTextureAddedObservable = new AC.c, this.onTextureRemovedObservable = new AC.c, this.onNewFrameGraphAddedObservable = new AC.c, this.onFrameGraphRemovedObservable = new AC.c, this.onNewObjectRendererAddedObservable = new AC.c, this.onObjectRendererRemovedObservable = new AC.c, this.onNewPostProcessAddedObservable = new AC.c, this.onPostProcessRemovedObservable = new AC.c, this.onNewEffectLayerAddedObservable = new AC.c, this.onEffectLayerRemovedObservable = new AC.c, this.onBeforeRenderTargetsRenderObservable = new AC.c, this.onAfterRenderTargetsRenderObservable = new AC.c, this.onBeforeStepObservable = new AC.c, this.onAfterStepObservable = new AC.c, this.onActiveCameraChanged = new AC.c, this.onActiveCamerasChanged = new AC.c, this.onBeforeRenderingGroupObservable = new AC.c, this.onAfterRenderingGroupObservable = new AC.c, this.onMeshImportedObservable = new AC.c, this.onAnimationFileImportedObservable = new AC.c, this.onEnvironmentTextureChangedObservable = new AC.c, this.onMeshUnderPointerUpdatedObservable = new AC.c, this._registeredForLateAnimationBindings = new KC.c(256), this._pointerPickingConfiguration = new NC, this.onPrePointerObservable = new AC.c, this.onPointerObservable = new AC.c, this.onPreKeyboardObservable = new AC.c, this.onKeyboardObservable = new AC.c, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = Pl.FOGMODE_NONE, this.fogColor = new mC.e(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.JG = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new bC.k(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new KC.c(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new WC.d, this._activeIndices = new WC.d, this._activeParticles = new WC.d, this._activeBones = new WC.d, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new KC.f(256), this._processedMaterials = new KC.f(256), this._renderTargets = new KC.c(256), this._materialsRenderTargets = new KC.c(256), this._activeParticleSystems = new KC.f(256), this._activeSkeletons = new KC.c(32), this._softwareSkinnedMeshes = new KC.c(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = bC.d.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = XC.h.Create(), this._beforeClearStage = XC.h.Create(), this._beforeRenderTargetClearStage = XC.h.Create(), this._gatherRenderTargetsStage = XC.h.Create(), this._gatherActiveCameraRenderTargetsStage = XC.h.Create(), this._isReadyForMeshStage = XC.h.Create(), this._beforeEvaluateActiveMeshStage = XC.h.Create(), this._evaluateSubMeshStage = XC.h.Create(), this._preActiveMeshStage = XC.h.Create(), this._cameraDrawRenderTargetStage = XC.h.Create(), this._beforeCameraDrawStage = XC.h.Create(), this._beforeRenderTargetDrawStage = XC.h.Create(), this._beforeRenderingGroupDrawStage = XC.h.Create(), this._beforeRenderingMeshStage = XC.h.Create(), this._afterRenderingMeshStage = XC.h.Create(), this._afterRenderingGroupDrawStage = XC.h.Create(), this._afterCameraDrawStage = XC.h.Create(), this._afterCameraPostProcessStage = XC.h.Create(), this._afterRenderTargetDrawStage = XC.h.Create(), this._afterRenderTargetPostProcessStage = XC.h.Create(), this._afterRenderStage = XC.h.Create(), this._pointerMoveStage = XC.h.Create(), this._pointerDownStage = XC.h.Create(), this._pointerUpStage = XC.h.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new AC.c, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const lC = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...DC
        };
        this.defaultCameraLayerMask = lC.defaultCameraLayerMask, this.defaultRenderableLayerMask = lC.defaultRenderableLayerMask, CC = this._engine = CC || EC.b.LastCreatedEngine, lC.virtual ? CC._virtualScenes.push(this) : (EC.b._LastCreatedScene = this, CC.scenes.push(this)), (CC.getCreationOptions().useLargeWorldRendering || DC?.useFloatingOrigin) && ((0, yC.f)(), this._floatingOriginScene = this, yC.c.YV = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new iC.b(this), rC.c && (this.postProcessManager = new rC.c(this)), (0, RC.l)() && this.attachControl(), this._createUbo(), cC.e && (this._imageProcessingConfiguration = new cC.e), this.setDefaultCandidateProviders(), lC.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = lC.useMaterialMeshMap, this.useClonedMeshMap = lC.useClonedMeshMap, DC && DC.virtual || CC.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(CC) {
        return this._defaultSubMeshCandidates.data = CC.PU, this._defaultSubMeshCandidates.length = CC.PU.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = CC => this._getDefaultSubMeshCandidates(CC), this.getIntersectingSubMeshCandidates = (CC, DC) => this._getDefaultSubMeshCandidates(CC), this.getCollidingSubMeshCandidates = (CC, DC) => this._getDefaultSubMeshCandidates(CC)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(CC) {
        this._inputManager.pointerX = CC
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(CC) {
        this._inputManager.pointerY = CC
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
      isCachedMaterialInvalid(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== DC || this._cachedMaterial !== CC || this._cachedVisibility !== lC
      }
      eQ() {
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
      simulatePointerMove(CC, DC) {
        return this._inputManager.simulatePointerMove(CC, DC), this
      }
      simulatePointerDown(CC, DC) {
        return this._inputManager.simulatePointerDown(CC, DC), this
      }
      simulatePointerUp(CC, DC, lC) {
        return this._inputManager.simulatePointerUp(CC, DC, lC), this
      }
      isPointerCaptured() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(CC)
      }
      attachControl() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(CC, DC, lC)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let CC, DC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const lC = this.eQ(),
          oC = lC.currentRenderPassId;
        lC.currentRenderPassId = this.activeCamera?.renderPassId ?? oC;
        let aC = !0;
        for (this._pendingData.length > 0 && (aC = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && aC && (aC = this.depthPeelingRenderer.isReady()), DC && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), CC = 0; CC < this.meshes.length; CC++) {
          const oC = this.meshes[CC];
          if (!oC.PU || 0 === oC.PU.length) continue;
          if (!oC.isReady(!0)) {
            aC = !1;
            continue
          }
          const PC = oC.hasThinInstances || "InstancedMesh" === oC.getClassName() || "InstancedLinesMesh" === oC.getClassName() || lC.getCaps().instancedArrays && oC.instances.length > 0;
          for (let CC = 0, DC = this._isReadyForMeshStage; CC < DC.length; CC++) {
            DC[CC].action(oC, PC) || (aC = !1)
          }
          if (!DC) continue;
          const AC = oC.material || this.defaultMaterial;
          if (AC)
            if (AC._storeEffectOnSubMeshes)
              for (const CC of oC.PU) {
                const DC = CC.OQ();
                DC && DC.hasRenderTargetTextures && null != DC.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(DC) && (this._processedMaterials.push(DC), this._materialsRenderTargets.concatWithNoDuplicate(DC.getRenderTargetTextures()))
              } else AC.hasRenderTargetTextures && null != AC.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(AC) && (this._processedMaterials.push(AC), this._materialsRenderTargets.concatWithNoDuplicate(AC.getRenderTargetTextures()))
        }
        if (DC) {
          for (CC = 0; CC < this._materialsRenderTargets.length; ++CC) {
            this._materialsRenderTargets.data[CC].isReadyForRendering() || (aC = !1)
          }
          for (CC = 0; CC < this.customRenderTargets.length; ++CC) {
            this.customRenderTargets[CC].isReadyForRendering() || (aC = !1)
          }
        }
        for (CC = 0; CC < this.geometries.length; CC++) {
          2 === this.geometries[CC].delayLoadState && (aC = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const PC of this.activeCameras) PC.isReady(!0) || (aC = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (aC = !1));
        for (const PC of this.KU) PC.isReady() || (aC = !1);
        if (this.proceduralTexturesEnabled)
          for (const PC of this.proceduralTextures) PC.isReady() || (aC = !1);
        if (this.layers)
          for (const PC of this.layers) PC.isReady() || (aC = !1);
        if (this.effectLayers)
          for (const PC of this.effectLayers) PC.isLayerReady() || (aC = !1);
        for (const PC of this._isReadyChecks) PC.isReady() || (aC = !1);
        return lC.areAllEffectsReady() || (aC = !1), lC.currentRenderPassId = oC, aC
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(CC) {
        this.onBeforeRenderObservable.add(CC)
      }
      unregisterBeforeRender(CC) {
        this.onBeforeRenderObservable.removeCallback(CC)
      }
      registerAfterRender(CC) {
        this.onAfterRenderObservable.add(CC)
      }
      unregisterAfterRender(CC) {
        this.onAfterRenderObservable.removeCallback(CC)
      }
      _executeOnceBeforeRender(CC) {
        const DC = () => {
          CC(), setTimeout((() => {
            this.unregisterBeforeRender(DC)
          }))
        };
        this.registerBeforeRender(DC)
      }
      executeOnceBeforeRender(CC, DC) {
        void 0 !== DC ? setTimeout((() => {
          this._executeOnceBeforeRender(CC)
        }), DC) : this._executeOnceBeforeRender(CC)
      }
      addPendingData(CC) {
        this._pendingData.push(CC)
      }
      removePendingData(CC) {
        const DC = this.isLoading,
          lC = this._pendingData.indexOf(CC); - 1 !== lC && this._pendingData.splice(lC, 1), DC && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(CC) {
        -1 === this._isReadyChecks.indexOf(CC) && this._isReadyChecks.push(CC)
      }
      removeIsReadyCheck(CC) {
        const DC = this._isReadyChecks.indexOf(CC); - 1 !== DC && this._isReadyChecks.splice(DC, 1)
      }
      executeWhenReady(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(CC), null === this._executeWhenReadyTimeoutId && this._checkIsReady(DC)
      }
      async whenReadyAsync() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((DC => {
          this.executeWhenReady((() => {
            DC()
          }), CC)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = PC.c.Now;
        else if (this.onReadyTimeoutDuration > 0 && PC.c.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(CC)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(CC)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = PC.c.Now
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
      setTransformMatrix(CC, DC, lC, oC) {
        this._multiviewSceneUboIsActive = !!(lC && oC && this._multiviewSceneUbo), this._viewUpdateFlag === CC.updateFlag && this._projectionUpdateFlag === DC.updateFlag || (this._viewUpdateFlag = CC.updateFlag, this._projectionUpdateFlag = DC.updateFlag, this._viewMatrix = CC, this._projectionMatrix = DC, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new bC.d), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? fC.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = fC.c.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(lC, oC) : this._sceneUbo.useUbo && (this._sceneUbo.QDC("viewProjection", this._transformMatrix), this._sceneUbo.QDC("view", this._viewMatrix), this._sceneUbo.QDC("projection", this._projectionMatrix), this._sceneUbo.QDC("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(CC, DC) {
        const lC = "boolean" === typeof DC ? DC : DC?.trackUBOsInFrame,
          oC = new hC.e(this._engine, void 0, !1, CC ?? "mr", void 0, lC);
        return oC.addUniform("viewProjection", 16), oC.addUniform("view", 16), oC.addUniform("projection", 16), oC.addUniform("vEyePosition", 4), oC.addUniform("inverseProjection", 16), oC
      }
      setSceneUniformBuffer(CC) {
        this._sceneUbo = CC, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : bC.k.ZeroReadOnly
      }
      getUniqueId() {
        return GC.UniqueId
      }
      taC(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(CC), CC._resyncLightSources(), CC.parent || CC._addToSceneRootNodes(), aC.d.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(CC)
          })), DC)) {
          const DC = CC.getChildMeshes();
          for (const CC of DC) this.taC(CC)
        }
      }
      jH(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = this.meshes.indexOf(CC);
        if (-1 !== lC && (this.meshes.splice(lC, 1), CC.parent || CC._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(CC), this.onMeshRemovedObservable.notifyObservers(CC), DC) {
          const DC = CC.getChildMeshes();
          for (const CC of DC) this.jH(CC)
        }
        return lC
      }
      addTransformNode(CC) {
        this._blockEntityCollection || CC.YV() === this && -1 !== CC._indexInSceneTransformNodesArray || (CC._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(CC), CC.parent || CC._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(CC))
      }
      removeTransformNode(CC) {
        const DC = CC._indexInSceneTransformNodesArray;
        if (-1 !== DC) {
          if (DC !== this.transformNodes.length - 1) {
            const CC = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[DC] = CC, CC._indexInSceneTransformNodesArray = DC
          }
          CC._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), CC.parent || CC._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(CC), DC
      }
      removeSkeleton(CC) {
        const DC = this.skeletons.indexOf(CC);
        return -1 !== DC && (this.skeletons.splice(DC, 1), this.onSkeletonRemovedObservable.notifyObservers(CC), this._executeActiveContainerCleanup(this._activeSkeletons)), DC
      }
      removeMorphTargetManager(CC) {
        const DC = this.morphTargetManagers.indexOf(CC);
        return -1 !== DC && this.morphTargetManagers.splice(DC, 1), DC
      }
      removeLight(CC) {
        const DC = this.lights.indexOf(CC);
        if (-1 !== DC) {
          for (const DC of this.meshes) DC._removeLightSource(CC, !1);
          this.lights.splice(DC, 1), this.sortLightsByPriority(), CC.parent || CC._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(CC)
        }
        return DC
      }
      removeCamera(CC) {
        const DC = this.cameras.indexOf(CC);
        if (-1 !== DC && (this.cameras.splice(DC, 1), CC.parent || CC._removeFromSceneRootNodes()), this.activeCameras) {
          const DC = this.activeCameras.indexOf(CC); - 1 !== DC && this.activeCameras.splice(DC, 1)
        }
        return this.activeCamera === CC && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(CC), DC
      }
      removeParticleSystem(CC) {
        const DC = this.KU.indexOf(CC);
        return -1 !== DC && (this.KU.splice(DC, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(CC), DC
      }
      removeAnimation(CC) {
        const DC = this.animations.indexOf(CC);
        return -1 !== DC && this.animations.splice(DC, 1), DC
      }
      stopAnimation(CC, DC, lC) {}
      removeAnimationGroup(CC) {
        const DC = this.animationGroups.indexOf(CC);
        return -1 !== DC && this.animationGroups.splice(DC, 1), this.onAnimationGroupRemovedObservable.notifyObservers(CC), DC
      }
      removeMultiMaterial(CC) {
        const DC = this.multiMaterials.indexOf(CC);
        return -1 !== DC && this.multiMaterials.splice(DC, 1), this.onMultiMaterialRemovedObservable.notifyObservers(CC), DC
      }
      removeMaterial(CC) {
        const DC = CC._indexInSceneMaterialArray;
        if (-1 !== DC && DC < this.materials.length) {
          if (DC !== this.materials.length - 1) {
            const CC = this.materials[this.materials.length - 1];
            this.materials[DC] = CC, CC._indexInSceneMaterialArray = DC
          }
          CC._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(CC), DC
      }
      removeActionManager(CC) {
        const DC = this.actionManagers.indexOf(CC);
        return -1 !== DC && this.actionManagers.splice(DC, 1), DC
      }
      removeTexture(CC) {
        const DC = this.textures.indexOf(CC);
        return -1 !== DC && this.textures.splice(DC, 1), this.onTextureRemovedObservable.notifyObservers(CC), DC
      }
      removeFrameGraph(CC) {
        const DC = this.frameGraphs.indexOf(CC);
        return -1 !== DC && this.frameGraphs.splice(DC, 1), this.onFrameGraphRemovedObservable.notifyObservers(CC), DC
      }
      removeObjectRenderer(CC) {
        const DC = this.objectRenderers.indexOf(CC);
        return -1 !== DC && this.objectRenderers.splice(DC, 1), this.onObjectRendererRemovedObservable.notifyObservers(CC), DC
      }
      removePostProcess(CC) {
        const DC = this.postProcesses.indexOf(CC);
        return -1 !== DC && this.postProcesses.splice(DC, 1), this.onPostProcessRemovedObservable.notifyObservers(CC), DC
      }
      removeEffectLayer(CC) {
        const DC = this.effectLayers.indexOf(CC);
        return -1 !== DC && this.effectLayers.splice(DC, 1), this.onEffectLayerRemovedObservable.notifyObservers(CC), DC
      }
      addLight(CC) {
        if (!this._blockEntityCollection) {
          this.lights.push(CC), this.sortLightsByPriority(), CC.parent || CC._addToSceneRootNodes();
          for (const DC of this.meshes) - 1 === DC.lightSources.indexOf(CC) && (DC.lightSources.push(CC), DC._resyncLightSources());
          aC.d.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(CC)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(zC.e.CompareLightsPriority)
      }
      addCamera(CC) {
        this._blockEntityCollection || (this.cameras.push(CC), aC.d.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(CC)
        })), CC.parent || CC._addToSceneRootNodes())
      }
      addSkeleton(CC) {
        this._blockEntityCollection || (this.skeletons.push(CC), aC.d.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(CC)
        })))
      }
      addParticleSystem(CC) {
        this._blockEntityCollection || (this.KU.push(CC), aC.d.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(CC)
        })))
      }
      addAnimation(CC) {
        this._blockEntityCollection || this.animations.push(CC)
      }
      addAnimationGroup(CC) {
        this._blockEntityCollection || (this.animationGroups.push(CC), aC.d.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(CC)
        })))
      }
      addMultiMaterial(CC) {
        this._blockEntityCollection || (this.multiMaterials.push(CC), aC.d.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(CC)
        })))
      }
      addMaterial(CC) {
        this._blockEntityCollection || CC.YV() === this && -1 !== CC._indexInSceneMaterialArray || (CC._indexInSceneMaterialArray = this.materials.length, this.materials.push(CC), aC.d.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(CC)
        })))
      }
      addMorphTargetManager(CC) {
        this._blockEntityCollection || this.morphTargetManagers.push(CC)
      }
      addGeometry(CC) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[CC.uniqueId] = this.geometries.length), this.geometries.push(CC))
      }
      addActionManager(CC) {
        this.actionManagers.push(CC)
      }
      addTexture(CC) {
        this._blockEntityCollection || (this.textures.push(CC), this.onNewTextureAddedObservable.notifyObservers(CC))
      }
      addFrameGraph(CC) {
        this.frameGraphs.push(CC), aC.d.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(CC)
        }))
      }
      addObjectRenderer(CC) {
        this.objectRenderers.push(CC), aC.d.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(CC)
        }))
      }
      addPostProcess(CC) {
        this._blockEntityCollection || (this.postProcesses.push(CC), aC.d.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(CC)
        })))
      }
      addEffectLayer(CC) {
        this._blockEntityCollection || (this.effectLayers.push(CC), aC.d.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(CC)
        })))
      }
      switchActiveCamera(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = CC, DC && CC.attachControl())
      }
      setActiveCameraById(CC) {
        const DC = this.getCameraById(CC);
        return DC ? (this.activeCamera = DC, DC) : null
      }
      setActiveCameraByName(CC) {
        const DC = this.getCameraByName(CC);
        return DC ? (this.activeCamera = DC, DC) : null
      }
      getAnimationGroupByName(CC) {
        for (let DC = 0; DC < this.animationGroups.length; DC++)
          if (this.animationGroups[DC].name === CC) return this.animationGroups[DC];
        return null
      }
      _getMaterial(CC, DC) {
        for (let lC = 0; lC < this.materials.length; lC++) {
          const CC = this.materials[lC];
          if (DC(CC)) return CC
        }
        if (CC)
          for (let lC = 0; lC < this.multiMaterials.length; lC++) {
            const CC = this.multiMaterials[lC];
            if (DC(CC)) return CC
          }
        return null
      }
      getMaterialByUniqueID(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(CC, DC)
      }
      getMaterialByUniqueId(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(DC, (DC => DC.uniqueId === CC))
      }
      getMaterialById(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(DC, (DC => DC.id === CC))
      }
      getMaterialByName(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(DC, (DC => DC.name === CC))
      }
      getLastMaterialById(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let lC = this.materials.length - 1; lC >= 0; lC--)
          if (this.materials[lC].id === CC) return this.materials[lC];
        if (DC)
          for (let lC = this.multiMaterials.length - 1; lC >= 0; lC--)
            if (this.multiMaterials[lC].id === CC) return this.multiMaterials[lC];
        return null
      }
      getTextureByUniqueId(CC) {
        for (let DC = 0; DC < this.textures.length; DC++)
          if (this.textures[DC].uniqueId === CC) return this.textures[DC];
        return null
      }
      getTextureByName(CC) {
        for (let DC = 0; DC < this.textures.length; DC++)
          if (this.textures[DC].name === CC) return this.textures[DC];
        return null
      }
      getCameraById(CC) {
        for (let DC = 0; DC < this.cameras.length; DC++)
          if (this.cameras[DC].id === CC) return this.cameras[DC];
        return null
      }
      getCameraByUniqueId(CC) {
        for (let DC = 0; DC < this.cameras.length; DC++)
          if (this.cameras[DC].uniqueId === CC) return this.cameras[DC];
        return null
      }
      getCameraByName(CC) {
        for (let DC = 0; DC < this.cameras.length; DC++)
          if (this.cameras[DC].name === CC) return this.cameras[DC];
        return null
      }
      getBoneById(CC) {
        for (let DC = 0; DC < this.skeletons.length; DC++) {
          const lC = this.skeletons[DC];
          for (let DC = 0; DC < lC.bones.length; DC++)
            if (lC.bones[DC].id === CC) return lC.bones[DC]
        }
        return null
      }
      getBoneByName(CC) {
        for (let DC = 0; DC < this.skeletons.length; DC++) {
          const lC = this.skeletons[DC];
          for (let DC = 0; DC < lC.bones.length; DC++)
            if (lC.bones[DC].name === CC) return lC.bones[DC]
        }
        return null
      }
      getLightByName(CC) {
        for (let DC = 0; DC < this.lights.length; DC++)
          if (this.lights[DC].name === CC) return this.lights[DC];
        return null
      }
      getLightById(CC) {
        for (let DC = 0; DC < this.lights.length; DC++)
          if (this.lights[DC].id === CC) return this.lights[DC];
        return null
      }
      getLightByUniqueId(CC) {
        for (let DC = 0; DC < this.lights.length; DC++)
          if (this.lights[DC].uniqueId === CC) return this.lights[DC];
        return null
      }
      getParticleSystemById(CC) {
        for (let DC = 0; DC < this.KU.length; DC++)
          if (this.KU[DC].id === CC) return this.KU[DC];
        return null
      }
      getGeometryById(CC) {
        for (let DC = 0; DC < this.geometries.length; DC++)
          if (this.geometries[DC].id === CC) return this.geometries[DC];
        return null
      }
      _getGeometryByUniqueId(CC) {
        if (this._geometriesByUniqueId) {
          const DC = this._geometriesByUniqueId[CC];
          if (void 0 !== DC) return this.geometries[DC]
        } else
          for (let DC = 0; DC < this.geometries.length; DC++)
            if (this.geometries[DC].uniqueId === CC) return this.geometries[DC];
        return null
      }
      getFrameGraphByName(CC) {
        for (let DC = 0; DC < this.frameGraphs.length; DC++)
          if (this.frameGraphs[DC].name === CC) return this.frameGraphs[DC];
        return null
      }
      pushGeometry(CC, DC) {
        return !(!DC && this._getGeometryByUniqueId(CC.uniqueId)) && (this.addGeometry(CC), aC.d.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(CC)
        })), !0)
      }
      removeGeometry(CC) {
        let DC;
        if (this._geometriesByUniqueId) {
          if (DC = this._geometriesByUniqueId[CC.uniqueId], void 0 === DC) return !1
        } else if (DC = this.geometries.indexOf(CC), DC < 0) return !1;
        if (DC !== this.geometries.length - 1) {
          const CC = this.geometries[this.geometries.length - 1];
          CC && (this.geometries[DC] = CC, this._geometriesByUniqueId && (this._geometriesByUniqueId[CC.uniqueId] = DC))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[CC.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(CC), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(CC) {
        for (let DC = 0; DC < this.meshes.length; DC++)
          if (this.meshes[DC].id === CC) return this.meshes[DC];
        return null
      }
      getMeshesById(CC) {
        return this.meshes.filter((function(DC) {
          return DC.id === CC
        }))
      }
      getTransformNodeById(CC) {
        for (let DC = 0; DC < this.transformNodes.length; DC++)
          if (this.transformNodes[DC].id === CC) return this.transformNodes[DC];
        return null
      }
      getTransformNodeByUniqueId(CC) {
        for (let DC = 0; DC < this.transformNodes.length; DC++)
          if (this.transformNodes[DC].uniqueId === CC) return this.transformNodes[DC];
        return null
      }
      getTransformNodesById(CC) {
        return this.transformNodes.filter((function(DC) {
          return DC.id === CC
        }))
      }
      getMeshByUniqueId(CC) {
        for (let DC = 0; DC < this.meshes.length; DC++)
          if (this.meshes[DC].uniqueId === CC) return this.meshes[DC];
        return null
      }
      getLastMeshById(CC) {
        for (let DC = this.meshes.length - 1; DC >= 0; DC--)
          if (this.meshes[DC].id === CC) return this.meshes[DC];
        return null
      }
      getLastTransformNodeById(CC) {
        for (let DC = this.transformNodes.length - 1; DC >= 0; DC--)
          if (this.transformNodes[DC].id === CC) return this.transformNodes[DC];
        return null
      }
      getLastEntryById(CC) {
        let DC;
        for (DC = this.meshes.length - 1; DC >= 0; DC--)
          if (this.meshes[DC].id === CC) return this.meshes[DC];
        for (DC = this.transformNodes.length - 1; DC >= 0; DC--)
          if (this.transformNodes[DC].id === CC) return this.transformNodes[DC];
        for (DC = this.cameras.length - 1; DC >= 0; DC--)
          if (this.cameras[DC].id === CC) return this.cameras[DC];
        for (DC = this.lights.length - 1; DC >= 0; DC--)
          if (this.lights[DC].id === CC) return this.lights[DC];
        for (DC = this.skeletons.length - 1; DC >= 0; DC--) {
          const lC = this.skeletons[DC];
          for (let DC = lC.bones.length - 1; DC >= 0; DC--)
            if (lC.bones[DC].id === CC) return lC.bones[DC]
        }
        return null
      }
      getNodeById(CC) {
        const DC = this.getMeshById(CC);
        if (DC) return DC;
        const lC = this.getTransformNodeById(CC);
        if (lC) return lC;
        const oC = this.getLightById(CC);
        if (oC) return oC;
        const aC = this.getCameraById(CC);
        if (aC) return aC;
        const PC = this.getBoneById(CC);
        return PC || null
      }
      getNodeByName(CC) {
        const DC = this.getMeshByName(CC);
        if (DC) return DC;
        const lC = this.getTransformNodeByName(CC);
        if (lC) return lC;
        const oC = this.getLightByName(CC);
        if (oC) return oC;
        const aC = this.getCameraByName(CC);
        if (aC) return aC;
        const PC = this.getBoneByName(CC);
        return PC || null
      }
      getMeshByName(CC) {
        for (let DC = 0; DC < this.meshes.length; DC++)
          if (this.meshes[DC].name === CC) return this.meshes[DC];
        return null
      }
      getTransformNodeByName(CC) {
        for (let DC = 0; DC < this.transformNodes.length; DC++)
          if (this.transformNodes[DC].name === CC) return this.transformNodes[DC];
        return null
      }
      getLastSkeletonById(CC) {
        for (let DC = this.skeletons.length - 1; DC >= 0; DC--)
          if (this.skeletons[DC].id === CC) return this.skeletons[DC];
        return null
      }
      getSkeletonByUniqueId(CC) {
        for (let DC = 0; DC < this.skeletons.length; DC++)
          if (this.skeletons[DC].uniqueId === CC) return this.skeletons[DC];
        return null
      }
      getSkeletonById(CC) {
        for (let DC = 0; DC < this.skeletons.length; DC++)
          if (this.skeletons[DC].id === CC) return this.skeletons[DC];
        return null
      }
      getSkeletonByName(CC) {
        for (let DC = 0; DC < this.skeletons.length; DC++)
          if (this.skeletons[DC].name === CC) return this.skeletons[DC];
        return null
      }
      getMorphTargetManagerById(CC) {
        for (let DC = 0; DC < this.morphTargetManagers.length; DC++)
          if (this.morphTargetManagers[DC].uniqueId === CC) return this.morphTargetManagers[DC];
        return null
      }
      getMorphTargetById(CC) {
        for (let DC = 0; DC < this.morphTargetManagers.length; ++DC) {
          const lC = this.morphTargetManagers[DC];
          for (let DC = 0; DC < lC.numTargets; ++DC) {
            const oC = lC.getTarget(DC);
            if (oC.id === CC) return oC
          }
        }
        return null
      }
      getMorphTargetByName(CC) {
        for (let DC = 0; DC < this.morphTargetManagers.length; ++DC) {
          const lC = this.morphTargetManagers[DC];
          for (let DC = 0; DC < lC.numTargets; ++DC) {
            const oC = lC.getTarget(DC);
            if (oC.name === CC) return oC
          }
        }
        return null
      }
      getPostProcessByName(CC) {
        for (let DC = 0; DC < this.postProcesses.length; ++DC) {
          const lC = this.postProcesses[DC];
          if (lC.name === CC) return lC
        }
        return null
      }
      isActiveMesh(CC) {
        return -1 !== this._activeMeshes.indexOf(CC)
      }
      get uid() {
        return this._uid || (this._uid = oC.j.RandomId()), this._uid
      }
      addExternalData(CC, DC) {
        return this._externalData || (this._externalData = new LC), this._externalData.add(CC, DC)
      }
      getExternalData(CC) {
        return this._externalData ? this._externalData.get(CC) : null
      }
      getOrAddExternalDataWithFactory(CC, DC) {
        return this._externalData || (this._externalData = new LC), this._externalData.getOrAddWithFactory(CC, DC)
      }
      removeExternalData(CC) {
        return this._externalData.remove(CC)
      }
      _evaluateSubMesh(CC, DC, lC, oC) {
        if (oC || CC.isInFrustum(this._frustumPlanes)) {
          for (let oC = 0, aC = this._evaluateSubMeshStage; oC < aC.length; oC++) {
            aC[oC].action(DC, CC)
          }
          const lC = CC.OQ();
          null !== lC && void 0 !== lC && (lC.hasRenderTargetTextures && null != lC.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(lC) && (this._processedMaterials.push(lC), this._materialsRenderTargets.concatWithNoDuplicate(lC.getRenderTargetTextures())), this._renderingManager.dispatch(CC, DC, lC))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(CC) {
        this._preventFreeActiveMeshesAndRenderingGroups !== CC && (CC && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = CC)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let CC = 0; CC < this.activeCameras.length; CC++) {
            const DC = this.activeCameras[CC];
            DC && DC._activeMeshes && DC._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let CC = 0; CC < this.textures.length; CC++) {
            const DC = this.textures[CC];
            DC && DC.renderList && DC.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const AC = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const CC of AC) CC.objectRenderer._freezeActiveMeshes(oC);
          return this._freezeActiveMeshesCancel = (0, aC.h)((() => {
            let CC = !0,
              DC = !0;
            for (const lC of AC) CC && (CC = lC.objectRenderer._isFrozen), DC && (DC = null !== lC.objectRenderer._freezeActiveMeshesCancel);
            if (CC) return !0;
            if (!DC) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = PC, this._skipEvaluateActiveMeshesCompletely = CC, DC?.()
          }), ((CC, DC) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), DC) {
              const DC = "Scene: Timeout while waiting for meshes to be frozen.";
              lC ? lC(DC) : (Cl.c.Error(DC), CC && Cl.c.Error(CC))
            } else {
              const DC = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              lC ? lC(DC) : (Cl.c.Error(DC), CC && (Cl.c.Error(CC), CC.stack && Cl.c.Error(CC.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = PC, this._skipEvaluateActiveMeshesCompletely = CC, oC)
              for (let CC = 0; CC < this._activeMeshes.length; CC++) this._activeMeshes.data[CC]._freeze();
            DC && DC()
          } else lC && lC("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let CC = 0; CC < this.meshes.length; CC++) {
          const DC = this.meshes[CC];
          DC._internalAbstractMeshDataInfo && (DC._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const CC = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const DC of CC) DC.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let CC = 0; CC < this._activeMeshes.length; CC++) this._activeMeshes.data[CC]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(CC) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => CC.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const CC = this._activeMeshes.length;
            for (let DC = 0; DC < CC; DC++) {
              this._activeMeshes.data[DC].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const CC = this._activeParticleSystems.length;
            for (let DC = 0; DC < CC; DC++) this._activeParticleSystems.data[DC].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let aC = 0, PC = this._beforeEvaluateActiveMeshStage; aC < PC.length; aC++) {
          PC[aC].action()
        }
        const CC = this.getActiveMeshCandidates(),
          DC = CC.length,
          lC = WC.d.Enabled,
          oC = this.customLODSelector;
        for (let aC = 0; aC < DC; aC++) {
          const DC = CC.data[aC],
            PC = !oC && !DC.lH && !DC._internalMeshDataInfo?._LODLevels.length;
          let AC, KC;
          if ((PC || (AC = DC._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), AC ? AC[1] = -1 : (AC = [DC, -1], DC._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, AC))), !DC.isBlocked) && (lC && this._totalVertices.addCount(DC.getTotalVertices(), !1), DC.isReady() && DC.isEnabled() && !DC.xc.hasAZeroComponent)) {
            if (DC.computeWorldMatrix(), DC.actionManager && DC.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(DC), PC) KC = DC;
            else if (KC = oC ? oC(DC, this.activeCamera) : DC.getLOD(this.activeCamera), AC[0] = KC, AC[1] = this._frameId, void 0 === KC || null === KC) continue;
            if (KC !== DC && 0 !== KC.billboardMode && KC.computeWorldMatrix(), DC._preActivate(), DC.isVisible && DC.visibility > 0 && 0 !== (DC.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || DC.qQ || DC.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(DC), this.activeCamera._activeMeshes.push(DC), KC !== DC && KC._activate(this._renderId, !1);
              for (let CC = 0, lC = this._preActiveMeshStage; CC < lC.length; CC++) {
                lC[CC].action(DC)
              }
              DC._activate(this._renderId, !1) && (DC.lH ? DC._internalAbstractMeshDataInfo._actAsRegularMesh && (KC = DC) : KC._internalAbstractMeshDataInfo._onlyForInstances = !1, KC._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(DC, KC)), DC._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let CC = 0; CC < this.KU.length; CC++) {
            const DC = this.KU[CC];
            if (!DC.isStarted() || !DC.emitter) continue;
            const lC = DC.emitter;
            lC.position && !lC.isEnabled() || (this._activeParticleSystems.push(DC), DC.animate(), this._renderingManager.dispatchParticles(DC))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(CC) {
        this._skeletonsEnabled && CC.skeleton && (this._activeSkeletons.pushNoDuplicate(CC.skeleton) && (CC.skeleton.prepare(), this._activeBones.addCount(CC.skeleton.bones.length, !1)), CC.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(CC) && this.frameGraph && CC.applySkeleton(CC.skeleton))
      }
      _activeMesh(CC, DC) {
        this._prepareSkeleton(DC);
        let lC = CC.ELC || CC.lH || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || DC.qQ;
        if (DC && DC.PU && DC.PU.length > 0) {
          const oC = this.getActiveSubMeshCandidates(DC),
            aC = oC.length;
          lC = lC || 1 === aC;
          for (let PC = 0; PC < aC; PC++) {
            const aC = oC.data[PC];
            this._evaluateSubMesh(aC, DC, CC, lC)
          }
        }
      }
      updateTransformMatrix(CC) {
        const DC = this.activeCamera;
        if (DC)
          if (DC._renderingMultiview) {
            const lC = DC._rigCameras[0],
              oC = DC._rigCameras[1];
            this.setTransformMatrix(lC.getViewMatrix(), lC.getProjectionMatrix(CC), oC.getViewMatrix(), oC.getProjectionMatrix(CC))
          } else this.setTransformMatrix(DC.getViewMatrix(), DC.getProjectionMatrix(CC))
      }
      _bindFrameBuffer(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (CC && CC._multiviewTexture ? CC._multiviewTexture._bindFrameBuffer() : CC && CC.outputRenderTarget ? CC.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), DC && this._clearFrameBuffer(CC)
      }
      _clearFrameBuffer(CC) {
        if (CC && CC._multiviewTexture);
        else if (CC && CC.outputRenderTarget && !CC._renderingMultiview) {
          const DC = CC.outputRenderTarget;
          DC.onClearObservable.hasObservers() ? DC.onClearObservable.notifyObservers(this._engine) : DC.skipInitialClear || CC.isRightCamera || (this.autoClear && this._engine.clear(DC.clearColor || this._clearColor, !DC._cleared, !0, !0), DC._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (CC && CC._skipRendering) return;
        const aC = this._engine;
        if (this._activeCamera = CC, !this.activeCamera) throw new Error("Active camera not set");
        if (aC.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && lC) {
          let DC = !0;
          CC._renderingMultiview && CC.outputRenderTarget && (DC = CC.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, CC.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), CC._renderingMultiview && CC.outputRenderTarget && (CC.outputRenderTarget.skipInitialClear = DC)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = CC.outputRenderTarget?.renderPassId ?? CC.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let oC = 0; oC < this._softwareSkinnedMeshes.length; oC++) {
          const CC = this._softwareSkinnedMeshes.data[oC];
          CC.applySkeleton(CC.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), CC.customRenderTargets && CC.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(CC.customRenderTargets), DC && DC.customRenderTargets && DC.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(DC.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let oC = 0, KC = this._gatherActiveCameraRenderTargetsStage; oC < KC.length; oC++) {
          KC[oC].action(this._renderTargets)
        }
        let PC = !1;
        if (this.renderTargetsEnabled) {
          let CC;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            oC.j.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const DC = this.getBoundingBoxRenderer?.();
            for (let lC = 0; lC < this._renderTargets.length; lC++) {
              const oC = this._renderTargets.data[lC];
              if (oC._shouldRender()) {
                this._renderId++;
                const lC = oC.activeCamera && oC.activeCamera !== this.activeCamera;
                DC && !CC && (CC = DC.renderList.length > 0 ? DC.renderList.data.slice() : [], CC.length = DC.renderList.length), oC.render(lC, this.dumpNextRenderTargets), PC = !0
              }
            }
            DC && CC && (DC.renderList.data = CC, DC.renderList.length = CC.length), oC.j.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const DC = this.getBoundingBoxRenderer?.();
            DC && !CC && (CC = DC.renderList.length > 0 ? DC.renderList.data.slice() : [], CC.length = DC.renderList.length);
            for (let CC = 0, lC = this._cameraDrawRenderTargetStage; CC < lC.length; CC++) {
              PC = lC[CC].action(this.activeCamera) || PC
            }
            DC && CC && (DC.renderList.data = CC, DC.renderList.length = CC.length)
          }
          this._intermediateRendering = !1
        }
        PC && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || CC._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let oC = 0, KC = this._beforeCameraDrawStage; oC < KC.length; oC++) {
          KC[oC].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const AC = aC.snapshotRendering && 1 === aC.snapshotRenderingMode;
        AC && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !AC), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let oC = 0, KC = this._afterCameraDrawStage; oC < KC.length; oC++) {
          KC[oC].action(this.activeCamera)
        }
        if (this.postProcessManager && !CC._multiviewTexture) {
          const DC = CC.outputRenderTarget ? CC.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(CC.isIntermediate, DC)
        }
        for (let oC = 0, KC = this._afterCameraPostProcessStage; oC < KC.length; oC++) {
          KC[oC].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === CC.cameraRigMode || CC._renderingMultiview) return CC._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(CC, void 0, DC), void this.onAfterRenderCameraObservable.notifyObservers(CC);
        if (CC._useMultiviewToSingleView) this._renderMultiviewToSingleView(CC);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(CC);
          for (let DC = 0; DC < CC._rigCameras.length; DC++) this._renderForCamera(CC._rigCameras[DC], CC)
        }
        this._activeCamera = CC, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(CC)
      }
      _checkIntersections() {
        for (let CC = 0; CC < this._meshesForIntersections.length; CC++) {
          const DC = this._meshesForIntersections.data[CC];
          if (DC.actionManager)
            for (let CC = 0; DC.actionManager && CC < DC.actionManager.actions.length; CC++) {
              const lC = DC.actionManager.actions[CC];
              if (12 === lC.trigger || 13 === lC.trigger) {
                const CC = lC.getTriggerParameter(),
                  oC = CC.mesh ? CC.mesh : CC,
                  aC = oC.QLC(DC, CC.usePreciseIntersection),
                  PC = DC._intersectionsInProgress.indexOf(oC);
                aC && -1 === PC ? 12 === lC.trigger ? (lC._executeCurrent(QC.CreateNew(DC, void 0, oC)), DC._intersectionsInProgress.push(oC)) : 13 === lC.trigger && DC._intersectionsInProgress.push(oC) : !aC && PC > -1 && (13 === lC.trigger && lC._executeCurrent(QC.CreateNew(DC, void 0, oC)), DC.actionManager.hasSpecificTrigger(13, (CC => {
                  const DC = CC.mesh ? CC.mesh : CC;
                  return oC === DC
                })) && 13 !== lC.trigger || DC._intersectionsInProgress.splice(PC, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(CC) {}
      _animate(CC) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let CC = Math.max(Pl.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Pl.MaxDeltaTime)) + this._timeAccumulator;
          const DC = this._engine.getTimeStep(),
            lC = 1e3 / DC / 1e3;
          let oC = 0;
          const aC = this._engine.getLockstepMaxSteps();
          let PC = Math.floor(CC / DC);
          for (PC = Math.min(PC, aC); CC > 0 && oC < PC;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = DC * lC, this._animate(DC), this.onAfterAnimationsObservable.notifyObservers(this), this.JG && this._advancePhysicsEngineStep(DC), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, oC++, CC -= DC;
          this._timeAccumulator = CC < 0 ? 0 : CC
        } else {
          const CC = this.useConstantAnimationDeltaTime ? 16 : Math.max(Pl.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Pl.MaxDeltaTime));
          this._animationRatio = .06 * CC, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.JG && this._advancePhysicsEngineStep(CC)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(CC) {
        if (CC?.outputRenderTarget && !CC?.isRigCamera && (CC.outputRenderTarget._cleared = !1), CC?.rigCameras?.length)
          for (let DC = 0; DC < CC.rigCameras.length; ++DC) {
            const lC = CC.rigCameras[DC].outputRenderTarget;
            lC && (lC._cleared = !1)
          }
      }
      resetDrawCache(CC) {
        if (this.meshes)
          for (const DC of this.meshes) DC.resetDrawCache(CC)
      }
      _renderWithFrameGraph() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          DC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, CC)
          for (const lC of this.cameras)
            if (lC.update(), 0 !== lC.cameraRigMode)
              for (let CC = 0; CC < lC._rigCameras.length; CC++) lC._rigCameras[CC].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(DC)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(CC) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const DC = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), oC.j.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let CC = 0; CC < this._renderTargets.length; CC++) {
            const lC = this._renderTargets.data[CC],
              oC = lC.activeCamera || DC;
            this._renderRenderTarget(lC, oC, !0, this.dumpNextRenderTargets)
          }
          oC.j.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let lC = 0, oC = this._beforeClearStage; lC < oC.length; lC++) {
          oC[lC].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const DC = this.getActiveMeshCandidates(),
            lC = DC.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let CC = 0; CC < lC; CC++) {
                const lC = DC.data[CC];
                lC._internalAbstractMeshDataInfo._wasActiveLastFrame && lC.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const CC = this._activeParticleSystems.length;
              for (let DC = 0; DC < CC; DC++) this._activeParticleSystems.data[DC].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let oC = 0; oC < lC; oC++) {
              const lC = DC.data[oC];
              lC._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, lC.isBlocked || (this._totalVertices.addCount(lC.getTotalVertices(), !1), lC.isReady() && lC.isEnabled() && !lC.xc.hasAZeroComponent && (lC.computeWorldMatrix(CC), lC.actionManager && lC.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(lC)))
            }
            if (this.particlesEnabled)
              for (let CC = 0; CC < this.KU.length; CC++) {
                const DC = this.KU[CC];
                if (!DC.isStarted() || !DC.emitter) continue;
                const lC = DC.emitter;
                lC.position && !lC.isEnabled() || (this._activeParticleSystems.push(DC), DC.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, CC._shouldRender()) {
          if (this._renderId++, this.activeCamera = DC, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), CC.render(lC, oC)
        }
        this._intermediateRendering = !1
      }
      render() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.jT) return;
        const lC = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(CC, DC)
        } finally {
          this._renderingMeshEvaluationDepth = lC
        }
      }
      _renderFrame(CC, DC) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), yC.c.YV = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const lC of this.activeCameras) this._checkCameraRenderTarget(lC);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), DC || this.animate();
        for (let lC = 0, oC = this._beforeCameraUpdateStage; lC < oC.length; lC++) {
          oC[lC].action()
        }
        if (CC)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let lC = 0; lC < this.activeCameras.length; lC++) {
              const CC = this.activeCameras[lC];
              if (CC.update(), 0 !== CC.cameraRigMode)
                for (let DC = 0; DC < CC._rigCameras.length; DC++) CC._rigCameras[DC].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let lC = 0; lC < this.activeCamera._rigCameras.length; lC++) this.activeCamera._rigCameras[lC].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(CC, DC);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const CC = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            oC.j.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let DC = 0; DC < this.customRenderTargets.length; DC++) {
              const lC = this.customRenderTargets[DC],
                oC = lC.activeCamera || this.activeCamera;
              this._renderRenderTarget(lC, oC, CC !== oC, this.dumpNextRenderTargets)
            }
            oC.j.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = CC?.renderPassId ?? 0, this.activeCamera = CC, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let DC = 0, lC = this._beforeClearStage; DC < lC.length; DC++) {
            lC[DC].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let DC = 0, lC = this._gatherRenderTargetsStage; DC < lC.length; DC++) {
            lC[DC].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let DC = 0; DC < this.activeCameras.length; DC++) this._processSubCameras(this.activeCameras[DC], DC > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let lC = 0, oC = this._afterRenderStage; lC < oC.length; lC++) {
          oC[lC].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let CC = 0; CC < this._toBeDisposed.length; CC++) {
            const DC = this._toBeDisposed[CC];
            DC && DC.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let CC = 0; CC < this.materials.length; CC++) this.materials[CC].freeze()
      }
      unfreezeMaterials() {
        for (let CC = 0; CC < this.materials.length; CC++) this.materials[CC].unfreeze()
      }
      dispose() {
        if (this.jT) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, xC.e)(this.stopAllAnimations)) {
          for (const CC of this._activeAnimatables) CC.onAnimationEndObservable.clear(), CC.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const CC = this._activeRequests.slice();
        for (const PC of CC) PC.abort();
        this._activeRequests.length = 0;
        try {
          this.DH.notifyObservers(this)
        } catch (aC) {
          Cl.c.Error("An error occurred while calling onDisposeObservable!", aC)
        }
        this.detachControl();
        const DC = this._engine.getInputElement?.();
        if (DC)
          for (let PC = 0; PC < this.cameras.length; PC++) this.cameras[PC].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (CC => CC.dispose(!0))), this._disposeList(this.transformNodes, (CC => CC.dispose(!0)));
        const lC = this.cameras;
        this._disposeList(lC), this._disposeList(this.KU), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let oC = this._engine.scenes.indexOf(this);
        if (oC > -1 && this._engine.scenes.splice(oC, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, yC.j)(), EC.b._LastCreatedScene === this) {
          EC.b._LastCreatedScene = null;
          let CC = EC.b.Instances.length - 1;
          for (; CC >= 0;) {
            const DC = EC.b.Instances[CC];
            if (DC.scenes.length > 0) {
              EC.b._LastCreatedScene = DC.scenes[this._engine.scenes.length - 1];
              break
            }
            CC--
          }
        }
        oC = this._engine._virtualScenes.indexOf(this), oC > -1 && this._engine._virtualScenes.splice(oC, 1), this._engine.wipeCaches(!0), this.DH.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(CC, DC) {
        const lC = CC.slice(0);
        DC = DC ?? (CC => CC.dispose());
        for (const oC of lC) DC(oC);
        CC.length = 0
      }
      get jT() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let CC = 0; CC < this.meshes.length; CC++) {
          const DC = this.meshes[CC].geometry;
          DC && DC.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const CC of this.textures) {
          CC._buffer && (CC._buffer = null)
        }
      }
      getWorldExtends(CC) {
        const DC = new bC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          lC = new bC.k(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        CC = CC || (() => !0);
        const oC = this.meshes.filter(CC);
        for (const aC of oC) {
          if (aC.computeWorldMatrix(!0), !aC.PU || 0 === aC.PU.length || aC.infiniteDistance) continue;
          const CC = aC.cW(),
            oC = CC.boundingBox.minimumWorld,
            PC = CC.boundingBox.maximumWorld;
          bC.k.CheckExtends(oC, DC, lC), bC.k.CheckExtends(PC, DC, lC)
        }
        return DC.x === Number.MAX_VALUE ? {
          min: bC.k.Zero(),
          max: bC.k.Zero()
        } : {
          min: DC,
          max: lC
        }
      }
      createPickingRay(CC, DC, lC, oC) {
        throw (0, xC.l)("Ray")
      }
      createPickingRayToRef(CC, DC, lC, oC, aC) {
        throw (0, xC.l)("Ray")
      }
      createPickingRayInCameraSpace(CC, DC, lC) {
        throw (0, xC.l)("Ray")
      }
      createPickingRayInCameraSpaceToRef(CC, DC, lC, oC) {
        throw (0, xC.l)("Ray")
      }
      yk(CC, DC, lC, oC, aC, PC) {
        const AC = (0, xC.l)("Ray", !0);
        return AC && Cl.c.Warn(AC), new kC.d
      }
      pickWithBoundingInfo(CC, DC, lC, oC, aC) {
        const PC = (0, xC.l)("Ray", !0);
        return PC && Cl.c.Warn(PC), new kC.d
      }
      pickWithRay(CC, DC, lC, oC) {
        throw (0, xC.l)("Ray")
      }
      multiPick(CC, DC, lC, oC, aC) {
        throw (0, xC.l)("Ray")
      }
      multiPickWithRay(CC, DC, lC) {
        throw (0, xC.l)("Ray")
      }
      setPointerOverMesh(CC, DC, lC) {
        this._inputManager.setPointerOverMesh(CC, DC, lC)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const CC of this.geometries) CC._rebuild();
        for (const CC of this.meshes) CC._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const CC of this._components) CC.rebuild();
        for (const CC of this.KU) CC.rebuild();
        if (this.spriteManagers)
          for (const CC of this.spriteManagers) CC.rebuild()
      }
      _rebuildTextures() {
        for (const CC of this.textures) CC._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(CC, DC, lC) {
        if (void 0 === DC) return CC;
        const oC = [];
        for (const aC in CC) {
          const PC = CC[aC];
          vC.d && vC.d.MatchesQuery(PC, DC) && (!lC || lC(PC)) && oC.push(PC)
        }
        return oC
      }
      getMeshesByTags(CC, DC) {
        return this._getByTags(this.meshes, CC, DC)
      }
      getCamerasByTags(CC, DC) {
        return this._getByTags(this.cameras, CC, DC)
      }
      getLightsByTags(CC, DC) {
        return this._getByTags(this.lights, CC, DC)
      }
      getMaterialByTags(CC, DC) {
        return this._getByTags(this.materials, CC, DC).concat(this._getByTags(this.multiMaterials, CC, DC))
      }
      getTransformNodesByTags(CC, DC) {
        return this._getByTags(this.transformNodes, CC, DC)
      }
      setRenderingOrder(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(CC, DC, lC, oC)
      }
      setRenderingAutoClearDepthStencil(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(CC, DC, lC, oC)
      }
      getAutoClearDepthStencilSetup(CC) {
        return this._renderingManager.getAutoClearDepthStencilSetup(CC)
      }
      _forceBlockMaterialDirtyMechanism(CC) {
        this._blockMaterialDirtyMechanism = CC
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(CC) {
        this._blockMaterialDirtyMechanism !== CC && (this._blockMaterialDirtyMechanism = CC, CC || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(CC, DC) {
        if (!this._blockMaterialDirtyMechanism)
          for (const lC of this.materials) DC && !DC(lC) || lC.RoC(CC)
      }
      _loadFile(CC, DC, lC, oC, aC, PC, AC) {
        const KC = (0, gC.k)(CC, DC, lC, oC ? this.offlineProvider : void 0, aC, PC, AC);
        return this._activeRequests.push(KC), KC.onCompleteObservable.add((CC => {
          this._activeRequests.splice(this._activeRequests.indexOf(CC), 1)
        })), KC
      }
      async _loadFileAsync(CC, DC, lC, oC, aC) {
        return await new Promise(((PC, AC) => {
          this._loadFile(CC, (CC => {
            PC(CC)
          }), DC, lC, oC, ((CC, DC) => {
            AC(DC)
          }), aC)
        }))
      }
      async _loadDelayedFileAsync(CC, DC, lC) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const oC = `${CC}|${DC?"binary":"string"}`;
        let aC = this._delayedFileRequests.get(oC);
        if (!aC) {
          aC = DC ? this._loadFileAsync(CC, void 0, lC, !0) : this._loadFileAsync(CC, void 0, lC, !1);
          const PC = aC;
          (async () => {
            try {
              await PC
            } catch {}
            this._delayedFileRequests?.delete(oC)
          })(), this._delayedFileRequests.set(oC, aC)
        }
        return await aC
      }
      _requestFile(CC, DC, lC, oC, aC, PC, AC) {
        const KC = (0, gC.r)(CC, DC, lC, oC ? this.offlineProvider : void 0, aC, PC, AC);
        return this._activeRequests.push(KC), KC.onCompleteObservable.add((CC => {
          this._activeRequests.splice(this._activeRequests.indexOf(CC), 1)
        })), KC
      }
      async _requestFileAsync(CC, DC, lC, oC, aC) {
        return await new Promise(((PC, AC) => {
          this._requestFile(CC, (CC => {
            PC(CC)
          }), DC, lC, oC, (CC => {
            AC(CC)
          }), aC)
        }))
      }
      _readFile(CC, DC, lC, oC, aC) {
        const PC = (0, gC.o)(CC, DC, lC, oC, aC);
        return this._activeRequests.push(PC), PC.onCompleteObservable.add((CC => {
          this._activeRequests.splice(this._activeRequests.indexOf(CC), 1)
        })), PC
      }
      async _readFileAsync(CC, DC, lC) {
        return await new Promise(((oC, aC) => {
          this._readFile(CC, (CC => {
            oC(CC)
          }), DC, lC, (CC => {
            aC(CC)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, xC.l)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(CC) {
        return this.setActiveCameraById(CC)
      }
      getMaterialByID(CC) {
        return this.getMaterialById(CC)
      }
      getLastMaterialByID(CC) {
        return this.getLastMaterialById(CC)
      }
      getTextureByUniqueID(CC) {
        return this.getTextureByUniqueId(CC)
      }
      getCameraByID(CC) {
        return this.getCameraById(CC)
      }
      getCameraByUniqueID(CC) {
        return this.getCameraByUniqueId(CC)
      }
      getBoneByID(CC) {
        return this.getBoneById(CC)
      }
      getLightByID(CC) {
        return this.getLightById(CC)
      }
      getLightByUniqueID(CC) {
        return this.getLightByUniqueId(CC)
      }
      getParticleSystemByID(CC) {
        return this.getParticleSystemById(CC)
      }
      getGeometryByID(CC) {
        return this.getGeometryById(CC)
      }
      getMeshByID(CC) {
        return this.getMeshById(CC)
      }
      getMeshByUniqueID(CC) {
        return this.getMeshByUniqueId(CC)
      }
      getLastMeshByID(CC) {
        return this.getLastMeshById(CC)
      }
      getMeshesByID(CC) {
        return this.getMeshesById(CC)
      }
      getTransformNodeByID(CC) {
        return this.getTransformNodeById(CC)
      }
      getTransformNodeByUniqueID(CC) {
        return this.getTransformNodeByUniqueId(CC)
      }
      getTransformNodesByID(CC) {
        return this.getTransformNodesById(CC)
      }
      getNodeByID(CC) {
        return this.getNodeById(CC)
      }
      getLastEntryByID(CC) {
        return this.getLastEntryById(CC)
      }
      getLastSkeletonByID(CC) {
        return this.getLastSkeletonById(CC)
      }
    }
    Pl.FOGMODE_NONE = 0, Pl.FOGMODE_EXP = 1, Pl.FOGMODE_EXP2 = 2, Pl.FOGMODE_LINEAR = 3, Pl.MinDeltaTime = 1, Pl.MaxDeltaTime = 1e3, Pl._OriginalDefaultMaterialFactory = Pl.DefaultMaterialFactory;
    let Al = !1;

    function Kl() {
      Al || (Al = !0, (0, Dl.f)("BABYLON.Scene", Pl))
    }(pC = Pl.prototype).sortActiveAnimatables ?? (pC.sortActiveAnimatables = (0, xC.i)("Scene", "sortActiveAnimatables")), (CD = Pl.prototype).beginWeightedAnimation ?? (CD.beginWeightedAnimation = (0, xC.i)("Scene", "beginWeightedAnimation")), (DD = Pl.prototype).beginAnimation ?? (DD.beginAnimation = (0, xC.i)("Scene", "beginAnimation")), (lD = Pl.prototype).beginHierarchyAnimation ?? (lD.beginHierarchyAnimation = (0, xC.i)("Scene", "beginHierarchyAnimation")), (oD = Pl.prototype).beginDirectAnimation ?? (oD.beginDirectAnimation = (0, xC.i)("Scene", "beginDirectAnimation")), (aD = Pl.prototype).beginDirectHierarchyAnimation ?? (aD.beginDirectHierarchyAnimation = (0, xC.i)("Scene", "beginDirectHierarchyAnimation")), (PD = Pl.prototype).getAnimatableByTarget ?? (PD.getAnimatableByTarget = (0, xC.i)("Scene", "getAnimatableByTarget")), (AD = Pl.prototype).getAllAnimatablesByTarget ?? (AD.getAllAnimatablesByTarget = (0, xC.i)("Scene", "getAllAnimatablesByTarget")), (KD = Pl.prototype).stopAllAnimations ?? (KD.stopAllAnimations = (0, xC.i)("Scene", "stopAllAnimations")), (LD = Pl.prototype).getSoundByName ?? (LD.getSoundByName = (0, xC.i)("Scene", "getSoundByName")), (vD = Pl.prototype).createOrUpdateSelectionOctree ?? (vD.createOrUpdateSelectionOctree = (0, xC.i)("Scene", "createOrUpdateSelectionOctree")), (bD = Pl.prototype).createDefaultLight ?? (bD.createDefaultLight = (0, xC.i)("Scene", "createDefaultLight")), (cD = Pl.prototype).createDefaultCamera ?? (cD.createDefaultCamera = (0, xC.i)("Scene", "createDefaultCamera")), (hD = Pl.prototype).createDefaultCameraOrLight ?? (hD.createDefaultCameraOrLight = (0, xC.i)("Scene", "createDefaultCameraOrLight")), (kD = Pl.prototype).createDefaultSkybox ?? (kD.createDefaultSkybox = (0, xC.i)("Scene", "createDefaultSkybox")), (QD = Pl.prototype).createDefaultEnvironment ?? (QD.createDefaultEnvironment = (0, xC.i)("Scene", "createDefaultEnvironment")), (rD = Pl.prototype).createDefaultVRExperience ?? (rD.createDefaultVRExperience = (0, xC.i)("Scene", "createDefaultVRExperience")), (yD = Pl.prototype).createDefaultXRExperienceAsync ?? (yD.createDefaultXRExperienceAsync = (0, xC.i)("Scene", "createDefaultXRExperienceAsync")), (iD = Pl.prototype).getGlowLayerByName ?? (iD.getGlowLayerByName = (0, xC.i)("Scene", "getGlowLayerByName")), (XD = Pl.prototype).getHighlightLayerByName ?? (XD.getHighlightLayerByName = (0, xC.i)("Scene", "getHighlightLayerByName")), (RD = Pl.prototype).getSelectionOutlineLayerByName ?? (RD.getSelectionOutlineLayerByName = (0, xC.i)("Scene", "getSelectionOutlineLayerByName")), (ED = Pl.prototype).removeLensFlareSystem ?? (ED.removeLensFlareSystem = (0, xC.i)("Scene", "removeLensFlareSystem")), (xD = Pl.prototype).addLensFlareSystem ?? (xD.addLensFlareSystem = (0, xC.i)("Scene", "addLensFlareSystem")), (nD = Pl.prototype).getLensFlareSystemByName ?? (nD.getLensFlareSystemByName = (0, xC.i)("Scene", "getLensFlareSystemByName")), (wD = Pl.prototype).getLensFlareSystemByID ?? (wD.getLensFlareSystemByID = (0, xC.i)("Scene", "getLensFlareSystemByID")), (uD = Pl.prototype).getLensFlareSystemById ?? (uD.getLensFlareSystemById = (0, xC.i)("Scene", "getLensFlareSystemById")), (jD = Pl.prototype).getPhysicsEngine ?? (jD.getPhysicsEngine = (0, xC.i)("Scene", "getPhysicsEngine")), (SD = Pl.prototype).enablePhysics ?? (SD.enablePhysics = (0, xC.i)("Scene", "enablePhysics")), (BD = Pl.prototype).disablePhysicsEngine ?? (BD.disablePhysicsEngine = (0, xC.i)("Scene", "disablePhysicsEngine")), (sD = Pl.prototype).isPhysicsEnabled ?? (sD.isPhysicsEnabled = (0, xC.i)("Scene", "isPhysicsEnabled")), (ZD = Pl.prototype).deleteCompoundImpostor ?? (ZD.deleteCompoundImpostor = (0, xC.i)("Scene", "deleteCompoundImpostor")), (UD = Pl.prototype).removeReflectionProbe ?? (UD.removeReflectionProbe = (0, xC.i)("Scene", "removeReflectionProbe")), (TD = Pl.prototype).addReflectionProbe ?? (TD.addReflectionProbe = (0, xC.i)("Scene", "addReflectionProbe")), (dD = Pl.prototype).getBoundingBoxRenderer ?? (dD.getBoundingBoxRenderer = (0, xC.i)("Scene", "getBoundingBoxRenderer")), (MD = Pl.prototype).enableDepthRenderer ?? (MD.enableDepthRenderer = (0, xC.i)("Scene", "enableDepthRenderer")), (ID = Pl.prototype).disableDepthRenderer ?? (ID.disableDepthRenderer = (0, xC.i)("Scene", "disableDepthRenderer")), (eD = Pl.prototype).enableFluidRenderer ?? (eD.enableFluidRenderer = (0, xC.i)("Scene", "enableFluidRenderer")), (qD = Pl.prototype).disableFluidRenderer ?? (qD.disableFluidRenderer = (0, xC.i)("Scene", "disableFluidRenderer")), (tD = Pl.prototype).enableGeometryBufferRenderer ?? (tD.enableGeometryBufferRenderer = (0, xC.i)("Scene", "enableGeometryBufferRenderer")), (FD = Pl.prototype).disableGeometryBufferRenderer ?? (FD.disableGeometryBufferRenderer = (0, xC.i)("Scene", "disableGeometryBufferRenderer")), (JD = Pl.prototype).enableIblCdfGenerator ?? (JD.enableIblCdfGenerator = (0, xC.i)("Scene", "enableIblCdfGenerator")), (OD = Pl.prototype).disableIblCdfGenerator ?? (OD.disableIblCdfGenerator = (0, xC.i)("Scene", "disableIblCdfGenerator")), (VD = Pl.prototype).getOutlineRenderer ?? (VD.getOutlineRenderer = (0, xC.i)("Scene", "getOutlineRenderer")), (HD = Pl.prototype).enablePrePassRenderer ?? (HD.enablePrePassRenderer = (0, xC.i)("Scene", "enablePrePassRenderer")), (WD = Pl.prototype).disablePrePassRenderer ?? (WD.disablePrePassRenderer = (0, xC.i)("Scene", "disablePrePassRenderer")), (mD = Pl.prototype).enableSubSurfaceForPrePass ?? (mD.enableSubSurfaceForPrePass = (0, xC.i)("Scene", "enableSubSurfaceForPrePass")), (fD = Pl.prototype).disableSubSurfaceForPrePass ?? (fD.disableSubSurfaceForPrePass = (0, xC.i)("Scene", "disableSubSurfaceForPrePass")), (GD = Pl.prototype).pickSprite ?? (GD.pickSprite = (0, xC.i)("Scene", "pickSprite")), (gD = Pl.prototype).pickSpriteWithRay ?? (gD.pickSpriteWithRay = (0, xC.i)("Scene", "pickSpriteWithRay")), (zD = Pl.prototype).multiPickSprite ?? (zD.multiPickSprite = (0, xC.i)("Scene", "multiPickSprite")), (YD = Pl.prototype).multiPickSpriteWithRay ?? (YD.multiPickSpriteWithRay = (0, xC.i)("Scene", "multiPickSpriteWithRay")), (ND = Pl.prototype).setPointerOverSprite ?? (ND.setPointerOverSprite = (0, xC.i)("Scene", "setPointerOverSprite")), (pD = Pl.prototype).getPointerOverSprite ?? (pD.getPointerOverSprite = (0, xC.i)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(Pl.prototype, "mainSoundTrack") || Object.defineProperty(Pl.prototype, "mainSoundTrack", (0, xC.h)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(Pl.prototype, "soundTracks") || Object.defineProperty(Pl.prototype, "soundTracks", (0, xC.h)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(Pl.prototype, "audioEnabled") || Object.defineProperty(Pl.prototype, "audioEnabled", (0, xC.h)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(Pl.prototype, "headphone") || Object.defineProperty(Pl.prototype, "headphone", (0, xC.h)("Scene", "headphone")), Object.getOwnPropertyDescriptor(Pl.prototype, "audioListenerPositionProvider") || Object.defineProperty(Pl.prototype, "audioListenerPositionProvider", (0, xC.h)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(Pl.prototype, "audioListenerRotationProvider") || Object.defineProperty(Pl.prototype, "audioListenerRotationProvider", (0, xC.h)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(Pl.prototype, "audioPositioningRefreshRate") || Object.defineProperty(Pl.prototype, "audioPositioningRefreshRate", (0, xC.h)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(Pl.prototype, "selectionOctree") || Object.defineProperty(Pl.prototype, "selectionOctree", (0, xC.h)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(Pl.prototype, "debugLayer") || Object.defineProperty(Pl.prototype, "debugLayer", (0, xC.h)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(Pl.prototype, "gamepadManager") || Object.defineProperty(Pl.prototype, "gamepadManager", (0, xC.h)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(Pl.prototype, "simplificationQueue") || Object.defineProperty(Pl.prototype, "simplificationQueue", (0, xC.h)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(Pl.prototype, "onBeforePhysicsObservable") || Object.defineProperty(Pl.prototype, "onBeforePhysicsObservable", (0, xC.h)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(Pl.prototype, "onAfterPhysicsObservable") || Object.defineProperty(Pl.prototype, "onAfterPhysicsObservable", (0, xC.h)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(Pl.prototype, "reflectionProbes") || Object.defineProperty(Pl.prototype, "reflectionProbes", (0, xC.h)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(Pl.prototype, "forceShowBoundingBoxes") || Object.defineProperty(Pl.prototype, "forceShowBoundingBoxes", (0, xC.h)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(Pl.prototype, "depthPeelingRenderer") || Object.defineProperty(Pl.prototype, "depthPeelingRenderer", (0, xC.h)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(Pl.prototype, "useOrderIndependentTransparency") || Object.defineProperty(Pl.prototype, "useOrderIndependentTransparency", (0, xC.h)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(Pl.prototype, "fluidRenderer") || Object.defineProperty(Pl.prototype, "fluidRenderer", (0, xC.h)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(Pl.prototype, "geometryBufferRenderer") || Object.defineProperty(Pl.prototype, "geometryBufferRenderer", (0, xC.h)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(Pl.prototype, "iblCdfGenerator") || Object.defineProperty(Pl.prototype, "iblCdfGenerator", (0, xC.h)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(Pl.prototype, "prePassRenderer") || Object.defineProperty(Pl.prototype, "prePassRenderer", (0, xC.h)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(Pl.prototype, "subSurfaceConfiguration") || Object.defineProperty(Pl.prototype, "subSurfaceConfiguration", (0, xC.h)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(Pl.prototype, "spriteManagers") || Object.defineProperty(Pl.prototype, "spriteManagers", (0, xC.h)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(Pl.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(Pl.prototype, "onBeforeSpritesRenderingObservable", (0, xC.h)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(Pl.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(Pl.prototype, "onAfterSpritesRenderingObservable", (0, xC.h)("Scene", "onAfterSpritesRenderingObservable"))
  },
  42721: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      h: () => aC
    });
    class oC {}
    oC.NAME_EFFECTLAYER = "EffectLayer", oC.NAME_LAYER = "Layer", oC.NAME_LENSFLARESYSTEM = "LensFlareSystem", oC.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", oC.NAME_PARTICLESYSTEM = "ParticleSystem", oC.NAME_GAMEPAD = "Gamepad", oC.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", oC.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", oC.NAME_PREPASSRENDERER = "PrePassRenderer", oC.NAME_DEPTHRENDERER = "DepthRenderer", oC.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", oC.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", oC.NAME_SPRITE = "Sprite", oC.NAME_SUBSURFACE = "SubSurface", oC.NAME_OUTLINERENDERER = "Outline", oC.NAME_PROCEDURALTEXTURE = "ProceduralTexture", oC.NAME_SHADOWGENERATOR = "ShadowGenerator", oC.NAME_OCTREE = "qKC", oC.NAME_PHYSICSENGINE = "PhysicsEngine", oC.NAME_AUDIO = "Audio", oC.NAME_FLUIDRENDERER = "FluidRenderer", oC.NAME_IBLCDFGENERATOR = "iblCDFGenerator", oC.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", oC.STEP_ISREADYFORMESH_EFFECTLAYER = 0, oC.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, oC.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, oC.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, oC.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, oC.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, oC.STEP_BEFORECAMERADRAW_PREPASS = 0, oC.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, oC.STEP_BEFORECAMERADRAW_LAYER = 2, oC.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, oC.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, oC.STEP_BEFORERENDERINGMESH_PREPASS = 0, oC.STEP_BEFORERENDERINGMESH_OUTLINE = 1, oC.STEP_AFTERRENDERINGMESH_PREPASS = 0, oC.STEP_AFTERRENDERINGMESH_OUTLINE = 1, oC.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, oC.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, oC.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, oC.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, oC.STEP_BEFORECLEAR_PREPASS = 1, oC.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, oC.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, oC.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, oC.STEP_AFTERCAMERADRAW_PREPASS = 0, oC.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, oC.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, oC.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, oC.STEP_AFTERCAMERADRAW_LAYER = 4, oC.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, oC.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, oC.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, oC.STEP_AFTERRENDER_AUDIO = 0, oC.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, oC.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, oC.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, oC.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, oC.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, oC.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, oC.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, oC.STEP_POINTERMOVE_SPRITE = 0, oC.STEP_POINTERDOWN_SPRITE = 0, oC.STEP_POINTERUP_SPRITE = 0;
    class aC extends Array {
      constructor(CC) {
        super(...CC)
      }
      static Create() {
        return Object.create(aC.prototype)
      }
      registerStep(CC, DC, lC) {
        let oC, aC = 0;
        for (; aC < this.length; aC++) {
          if (oC = this[aC].index, CC < oC) break
        }
        this.splice(aC, 0, {
          index: CC,
          component: DC,
          action: lC.bind(DC)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  42530: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      f: () => KC,
      g: () => oC,
      k: () => aC,
      l: () => PC
    });

    function oC(CC, DC, lC, oC, aC, PC) {
      function AC(CC) {
        if (void 0 !== CC && "function" !== typeof CC) throw new TypeError("Function expected");
        return CC
      }
      for (var KC, LC = oC.kind, vC = "getter" === LC ? "get" : "setter" === LC ? "set" : "value", bC = !DC && CC ? oC.static ? CC : CC.prototype : null, cC = DC || (bC ? Object.getOwnPropertyDescriptor(bC, oC.name) : {}), hC = !1, kC = lC.length - 1; kC >= 0; kC--) {
        var QC = {};
        for (var rC in oC) QC[rC] = "access" === rC ? {} : oC[rC];
        for (var rC in oC.access) QC.access[rC] = oC.access[rC];
        QC.addInitializer = function(CC) {
          if (hC) throw new TypeError("Cannot add initializers after decoration has completed");
          PC.push(AC(CC || null))
        };
        var yC = (0, lC[kC])("accessor" === LC ? {
          get: cC.get,
          set: cC.set
        } : cC[vC], QC);
        if ("accessor" === LC) {
          if (void 0 === yC) continue;
          if (null === yC || "object" !== typeof yC) throw new TypeError("Object expected");
          (KC = AC(yC.get)) && (cC.get = KC), (KC = AC(yC.set)) && (cC.set = KC), (KC = AC(yC.init)) && aC.unshift(KC)
        } else(KC = AC(yC)) && ("field" === LC ? aC.unshift(KC) : cC[vC] = KC)
      }
      bC && Object.defineProperty(bC, oC.name, cC), hC = !0
    }

    function aC(CC, DC, lC) {
      for (var oC = arguments.length > 2, aC = 0; aC < DC.length; aC++) lC = oC ? DC[aC].call(CC, lC) : DC[aC].call(CC);
      return oC ? lC : void 0
    }

    function PC(CC, DC, lC) {
      return "symbol" === typeof DC && (DC = DC.description ? "[".concat(DC.description, "]") : ""), Object.defineProperty(CC, "name", {
        configurable: !0,
        value: lC ? "".concat(lC, " ", DC) : DC
      })
    }
    Object.create;
    Object.create;

    function AC(CC, DC, lC, oC) {
      if ("a" === lC && !oC) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof DC ? CC !== DC || !oC : !DC.has(CC)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === lC ? oC : "a" === lC ? oC.call(CC) : oC ? oC.value : DC.get(CC)
    }

    function KC(CC, DC, lC, oC, aC) {
      if ("m" === oC) throw new TypeError("Private method is not writable");
      if ("a" === oC && !aC) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof DC ? CC !== DC || !aC : !DC.has(CC)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === oC ? aC.call(CC, lC) : aC ? aC.value = lC : DC.set(CC, lC), lC
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);