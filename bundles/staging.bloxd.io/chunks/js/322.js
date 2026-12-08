export const id = 322;
export const ids = [322];
export const modules = {
  44680: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      e: () => zP,
      h: () => wP,
      k: () => lP
    });
    var AP = RP(44479),
      fP = RP(42702),
      sP = RP(44616),
      SP = RP(44523);
    class GP {
      get qm() {
        return this._isDisposed
      }
      constructor(PP, JP, RP) {
        let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          GP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          lP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          wP = arguments.length > 7 ? arguments[7] : void 0,
          IP = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, SP.e)(), PP && PP.YM ? this._engine = PP.YM().Ky() : this._engine = PP, this._updatable = RP, this._instanced = GP, this._divisor = wP || 1, this._label = IP, JP instanceof AP.d ? (this._data = null, this._buffer = JP) : (this._data = JP, this._buffer = null), this.byteStride = lP ? fP : fP * Float32Array.BYTES_PER_ELEMENT, sP || this.create()
      }
      createVertexBuffer(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          SP = arguments.length > 6 ? arguments[6] : void 0;
        const GP = sP ? JP : JP * Float32Array.BYTES_PER_ELEMENT,
          wP = AP ? sP ? AP : AP * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new lP(this._engine, this, PP, this._updatable, !0, wP, void 0 === fP ? this._instanced : fP, GP, RP, void 0, void 0, !0, this._divisor || SP)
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
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !PP && this._buffer || (PP = PP || this._data, PP && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, PP), this._data = PP) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(PP, this._label), this._data = PP) : this._buffer = this._engine.createVertexBuffer(PP, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
          fP.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(PP) {
        this.create(PP)
      }
      updateDirectly(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, PP, AP ? JP : JP * Float32Array.BYTES_PER_ELEMENT, RP ? RP * this.byteStride : void 0), this._data = 0 === JP && void 0 === RP ? PP : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class lP {
      get qm() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(PP) {
        const JP = 0 != PP;
        this._instanceDivisor = PP, JP !== this._instanced && (this._instanced = JP, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const PP = this.getData();
        return PP ? Array.isArray(PP) ? PP.length / (this.byteStride / 4) - this.byteOffset / 4 : (PP.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(PP, JP, RP, AP, fP, SP, gP, jP, vP, yP) {
        let zP, pP = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          xP = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          LP = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          HP = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = PP, "object" === typeof AP && null !== AP ? (zP = AP.updatable ?? !1, fP = AP.postponeInternalCreation, SP = AP.stride, gP = AP.instanced, jP = AP.offset, vP = AP.size, yP = AP.type, pP = AP.normalized ?? !1, xP = AP.useBytes ?? !1, LP = AP.divisor ?? 1, HP = AP.takeBufferOwnership ?? !1, this._label = AP.label) : zP = !!AP, JP instanceof GP ? (this._buffer = JP, this._ownsBuffer = HP) : (this._buffer = new GP(PP, JP, zP, SP, fP, gP, xP, LP, this._label), this._ownsBuffer = !0), this.uniqueId = lP._Counter++, this._kind = RP, void 0 === yP) {
          const PP = this.getData();
          this.type = PP ? IP(PP) : lP.FLOAT
        } else this.type = yP;
        const ZP = (0, sP.t)(this.type);
        xP ? (this._size = vP || (SP ? SP / ZP : wP(RP)), this.byteStride = SP || this._buffer.byteStride || this._size * ZP, this.byteOffset = jP || 0) : (this._size = vP || SP || wP(RP), this.byteStride = SP ? SP * ZP : this._buffer.byteStride || this._size * ZP, this.byteOffset = (jP || 0) * ZP), this.normalized = pP, this._instanced = void 0 !== gP && gP, this._instanceDivisor = gP ? LP : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(PP) {
        switch (PP) {
          case lP.BYTE:
            return 0;
          case lP.UNSIGNED_BYTE:
            return 1;
          case lP.SHORT:
            return 2;
          case lP.UNSIGNED_SHORT:
            return 3;
          case lP.INT:
            return 4;
          case lP.UNSIGNED_INT:
            return 5;
          case lP.FLOAT:
            return 6;
          case lP.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${PP}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (lP._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(PP, JP) {
        const RP = this.getData();
        return RP ? (0, sP.q)(RP, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, PP, JP) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, sP.t)(this.type)
      }
      CsP() {
        return this.byteOffset / (0, sP.t)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, sP.t)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(PP) {
        this._buffer.create(PP), this._alignBuffer()
      }
      update(PP) {
        this._buffer.update(PP), this._alignBuffer()
      }
      updateDirectly(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(PP, JP, void 0, RP), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(PP, JP) {
        (0, sP.m)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, PP, this.normalized, ((PP, RP) => {
          for (let AP = 0; AP < this._size; AP++) JP(PP[AP], RP + AP)
        }))
      }
      _alignBuffer() {}
    }

    function wP(PP) {
      switch (PP) {
        case lP.UVKind:
        case lP.UV2Kind:
        case lP.UV3Kind:
        case lP.UV4Kind:
        case lP.UV5Kind:
        case lP.UV6Kind:
          return 2;
        case lP.NormalKind:
        case lP.PositionKind:
          return 3;
        case lP.ColorKind:
        case lP.ColorInstanceKind:
        case lP.MatricesIndicesKind:
        case lP.MatricesIndicesExtraKind:
        case lP.MatricesWeightsKind:
        case lP.MatricesWeightsExtraKind:
        case lP.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + PP + "'")
      }
    }

    function IP(PP) {
      return PP instanceof Int8Array ? lP.BYTE : PP instanceof Uint8Array ? lP.UNSIGNED_BYTE : PP instanceof Int16Array ? lP.SHORT : PP instanceof Uint16Array ? lP.UNSIGNED_SHORT : PP instanceof Int32Array ? lP.INT : PP instanceof Uint32Array ? lP.UNSIGNED_INT : lP.FLOAT
    }

    function gP(PP) {
      return (0, sP.t)(PP)
    }

    function jP(PP, JP, RP, AP, fP, SP, GP, lP) {
      (0, sP.m)(PP, JP, RP, AP, fP, SP, GP, ((PP, JP) => {
        for (let RP = 0; RP < AP; RP++) lP(PP[RP], JP + RP)
      }))
    }

    function vP(PP, JP, RP, AP, fP, SP, GP, lP) {
      return (0, sP.q)(PP, JP, RP, AP, fP, SP, GP, lP)
    }
    lP._Counter = 0, lP.BYTE = 5120, lP.UNSIGNED_BYTE = 5121, lP.SHORT = 5122, lP.UNSIGNED_SHORT = 5123, lP.INT = 5124, lP.UNSIGNED_INT = 5125, lP.FLOAT = 5126, lP.HALF_FLOAT = 5131, lP.PositionKind = "position", lP.NormalKind = "normal", lP.TangentKind = "tangent", lP.UVKind = "uv", lP.UV2Kind = "uv2", lP.UV3Kind = "uv3", lP.UV4Kind = "uv4", lP.UV5Kind = "uv5", lP.UV6Kind = "uv6", lP.ColorKind = "color", lP.ColorInstanceKind = "instanceColor", lP.MatricesIndicesKind = "matricesIndices", lP.MatricesWeightsKind = "matricesWeights", lP.MatricesIndicesExtraKind = "matricesIndicesExtra", lP.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let yP = !1;

    function zP() {
      yP || (yP = !0, lP.DeduceStride = wP, lP.GetDataType = IP, lP.GetTypeByteLength = gP, lP.ForEach = jP, lP.GetFloatData = vP)
    }
  },
  44479: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    class AP {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = AP._Counter++
      }
    }
    AP._Counter = 0
  },
  44677: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP = RP(40968),
      fP = RP(44680);
    class sP {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || JP && !this.pickedMesh.isVerticesDataPresent(fP.k.NormalKind)) return null;
        let RP, sP = this.pickedMesh.SGP();
        0 === sP?.length && (sP = null);
        const SP = AP.m.Cy[0],
          GP = AP.m.Cy[1],
          lP = AP.m.Cy[2];
        if (JP) {
          const PP = this.pickedMesh.getVerticesData(fP.k.NormalKind);
          let JP = sP ? AP.s.FromArrayToRef(PP, 3 * sP[3 * this.faceId], SP) : SP.nAP(PP[3 * this.faceId * 3], PP[3 * this.faceId * 3 + 1], PP[3 * this.faceId * 3 + 2]),
            wP = sP ? AP.s.FromArrayToRef(PP, 3 * sP[3 * this.faceId + 1], GP) : GP.nAP(PP[3 * (3 * this.faceId + 1)], PP[3 * (3 * this.faceId + 1) + 1], PP[3 * (3 * this.faceId + 1) + 2]),
            IP = sP ? AP.s.FromArrayToRef(PP, 3 * sP[3 * this.faceId + 2], lP) : lP.nAP(PP[3 * (3 * this.faceId + 2)], PP[3 * (3 * this.faceId + 2) + 1], PP[3 * (3 * this.faceId + 2) + 2]);
          JP = JP.scale(this.bu), wP = wP.scale(this.bv), IP = IP.scale(1 - this.bu - this.bv), RP = new AP.s(JP.x + wP.x + IP.x, JP.y + wP.y + IP.y, JP.z + wP.z + IP.z)
        } else {
          const PP = this.pickedMesh.getVerticesData(fP.k.PositionKind),
            JP = sP ? AP.s.FromArrayToRef(PP, 3 * sP[3 * this.faceId], SP) : SP.nAP(PP[3 * this.faceId * 3], PP[3 * this.faceId * 3 + 1], PP[3 * this.faceId * 3 + 2]),
            wP = sP ? AP.s.FromArrayToRef(PP, 3 * sP[3 * this.faceId + 1], GP) : GP.nAP(PP[3 * (3 * this.faceId + 1)], PP[3 * (3 * this.faceId + 1) + 1], PP[3 * (3 * this.faceId + 1) + 2]),
            IP = sP ? AP.s.FromArrayToRef(PP, 3 * sP[3 * this.faceId + 2], lP) : lP.nAP(PP[3 * (3 * this.faceId + 2)], PP[3 * (3 * this.faceId + 2) + 1], PP[3 * (3 * this.faceId + 2) + 2]),
            gP = JP.subtract(wP),
            jP = IP.subtract(wP);
          RP = AP.s.Cross(gP, jP)
        }
        const wP = (PP, JP) => {
          if (-1 !== this.thinInstanceIndex) {
            const RP = PP._thinInstanceDataStorage.matrixData,
              fP = this.thinInstanceIndex << 4;
            if (RP && RP.length > fP) {
              const PP = AP.m.Matrix[0];
              AP.d.FromArrayToRef(RP, fP, PP), AP.s.TransformNormalToRef(JP, PP, JP)
            }
          }
          let RP = PP.getWorldMatrix();
          PP.nonUniformScaling && (AP.m.Matrix[0].Wk(RP), RP = AP.m.Matrix[0], RP.setTranslationFromFloats(0, 0, 0), RP.invert(), RP.transposeToRef(AP.m.Matrix[1]), RP = AP.m.Matrix[1]), AP.s.TransformNormalToRef(JP, RP, JP)
        };
        if (PP && wP(this.pickedMesh, RP), this.ray) {
          const JP = AP.m.Cy[0].Wk(RP);
          PP || wP(this.pickedMesh, JP), AP.s.Dot(JP, this.ray.direction) > 0 && RP.negateInPlace()
        }
        return RP.normalize(), RP
      }
      getTextureCoordinates() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fP.k.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(PP)) return null;
        const JP = this.pickedMesh.SGP();
        if (!JP) return null;
        const RP = this.pickedMesh.getVerticesData(PP);
        if (!RP) return null;
        let sP = AP.o.FromArray(RP, 2 * JP[3 * this.faceId]),
          SP = AP.o.FromArray(RP, 2 * JP[3 * this.faceId + 1]),
          GP = AP.o.FromArray(RP, 2 * JP[3 * this.faceId + 2]);
        return sP = sP.scale(this.bu), SP = SP.scale(this.bv), GP = GP.scale(1 - this.bu - this.bv), new AP.o(sP.x + SP.x + GP.x, sP.y + SP.y + GP.y)
      }
    }
  },
  44523: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(44395);
    let fP = !1;

    function sP() {
      fP || (fP = !0, AP.ThinEngine.prototype.updateDynamicIndexBuffer = function(PP, JP) {
        let RP;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(PP), RP = PP.is32Bits ? JP instanceof Uint32Array ? JP : new Uint32Array(JP) : JP instanceof Uint16Array ? JP : new Uint16Array(JP), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, RP, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, AP.ThinEngine.prototype.updateDynamicVertexBuffer = function(PP, JP, RP, AP) {
        this.bindArrayBuffer(PP), void 0 === RP && (RP = 0);
        const fP = JP.byteLength || JP.length;
        void 0 === AP || AP >= fP && 0 === RP ? JP instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, RP, new Float32Array(JP)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, RP, JP) : JP instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, RP, new Float32Array(JP).subarray(0, AP / 4)) : (JP = ArrayBuffer.isView(JP) ? new Uint8Array(JP.buffer, JP.byteOffset, AP) : new Uint8Array(JP, 0, AP), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, RP, JP)), this._resetVertexBufferBinding()
      })
    }
  },
  44486: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JP = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = JP, !PP && (PP = JP.createTexture(), !PP)) throw new Error("Unable to create webGL texture");
        this.set(PP)
      }
      setUsage() {}
      set(PP) {
        this._webGLTexture = PP
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(PP) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(PP)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const PP of this._MSAARenderBuffers) this._context.deleteRenderbuffer(PP);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[PP] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  44448: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => LP
    });
    var AP = RP(40997),
      fP = RP(44397),
      sP = RP(40988),
      SP = RP(42702),
      GP = RP(40984),
      lP = RP(44455);
    class wP {
      constructor() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, PP && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(PP) {
        this._zOffset !== PP && (this._zOffset = PP, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(PP) {
        this._zOffsetUnits !== PP && (this._zOffsetUnits = PP, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(PP) {
        this._cullFace !== PP && (this._cullFace = PP, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(PP) {
        this._cull !== PP && (this._cull = PP, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(PP) {
        this._depthFunc !== PP && (this._depthFunc = PP, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(PP) {
        this._depthMask !== PP && (this._depthMask = PP, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(PP) {
        this._depthTest !== PP && (this._depthTest = PP, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(PP) {
        this._frontFace !== PP && (this._frontFace = PP, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(PP) {
        this.isDirty && (this._isCullDirty && (this.cull ? PP.enable(PP.CULL_FACE) : PP.disable(PP.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (PP.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (PP.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? PP.enable(PP.DEPTH_TEST) : PP.disable(PP.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (PP.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (PP.enable(PP.POLYGON_OFFSET_FILL), PP.polygonOffset(this.zOffset, this.zOffsetUnits)) : PP.disable(PP.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (PP.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class IP {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(PP) {
        this._func !== PP && (this._func = PP, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(PP) {
        this._backFunc !== PP && (this._backFunc = PP, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(PP) {
        this._funcRef !== PP && (this._funcRef = PP, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(PP) {
        this._funcMask !== PP && (this._funcMask = PP, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(PP) {
        this._opStencilFail !== PP && (this._opStencilFail = PP, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(PP) {
        this._opDepthFail !== PP && (this._opDepthFail = PP, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(PP) {
        this._opStencilDepthPass !== PP && (this._opStencilDepthPass = PP, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(PP) {
        this._backOpStencilFail !== PP && (this._backOpStencilFail = PP, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(PP) {
        this._backOpDepthFail !== PP && (this._backOpDepthFail = PP, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(PP) {
        this._backOpStencilDepthPass !== PP && (this._backOpStencilDepthPass = PP, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(PP) {
        this._mask !== PP && (this._mask = PP, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(PP) {
        this._enabled !== PP && (this._enabled = PP, this._isStencilTestDirty = !0)
      }
      constructor() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, PP && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(PP) {
        if (!PP) return;
        const JP = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = JP ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = JP ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = JP ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = JP ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = JP ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = JP ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = JP ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = JP ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = JP ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = JP ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = JP ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = JP ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? PP.enable(PP.STENCIL_TEST) : PP.disable(PP.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (PP.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (PP.stencilFuncSeparate(PP.FRONT, this.func, this.funcRef, this.funcMask), PP.stencilFuncSeparate(PP.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (PP.stencilOpSeparate(PP.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), PP.stencilOpSeparate(PP.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class gP {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = gP.ALWAYS, this.opStencilFail = gP.KEEP, this.opDepthFail = gP.KEEP, this.opStencilDepthPass = gP.REPLACE, this.backFunc = gP.ALWAYS, this.backOpStencilFail = gP.KEEP, this.backOpDepthFail = gP.KEEP, this.backOpStencilDepthPass = gP.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(PP) {
        this.func = PP
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(PP) {
        this.backFunc = PP
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(PP) {
        this.funcRef = PP
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(PP) {
        this.funcMask = PP
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(PP) {
        this.opStencilFail = PP
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(PP) {
        this.opDepthFail = PP
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(PP) {
        this.opStencilDepthPass = PP
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(PP) {
        this.backOpStencilFail = PP
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(PP) {
        this.backOpDepthFail = PP
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(PP) {
        this.backOpStencilDepthPass = PP
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(PP) {
        this.mask = PP
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(PP) {
        this.enabled = PP
      }
    }
    gP.ALWAYS = 519, gP.KEEP = 7680, gP.REPLACE = 7681;
    var jP = RP(44464),
      vP = RP(44430),
      yP = RP(44389),
      zP = RP(44414),
      pP = RP(44422);

    function xP(PP, JP) {
      if (JP) {
        const {
          requestAnimationFrame: RP
        } = JP;
        if ("function" === typeof RP) return RP(PP)
      }
      if ((0, zP.i)()) {
        const {
          requestAnimationFrame: RP
        } = JP || window;
        if ("function" === typeof RP) return RP(PP)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(PP);
      return setTimeout(PP, 16)
    }
    class LP {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(PP) {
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
      get RGP() {
        return this._useReverseDepthBuffer
      }
      set RGP(PP) {
        PP !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = PP, this._depthCullingState.depthFunc = PP ? 518 : 515)
      }
      setColorWrite(PP) {
        PP !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = PP)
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
      _getGlobalDefines(PP) {
        if (PP) return this.isNDCHalfZRange ? PP.IS_NDC_HALF_ZRANGE = "" : delete PP.IS_NDC_HALF_ZRANGE, this.RGP ? PP.USE_REVERSE_DEPTHBUFFER = "" : delete PP.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? PP.USE_EXACT_SRGB_CONVERSIONS = "" : delete PP.USE_EXACT_SRGB_CONVERSIONS);
        {
          let PP = "";
          return this.isNDCHalfZRange && (PP += "#define IS_NDC_HALF_ZRANGE"), this.RGP && (PP && (PP += "\n"), PP += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (PP && (PP += "\n"), PP += "#define USE_EXACT_SRGB_CONVERSIONS"), PP
        }
      }
      _rebuildInternalTextures() {
        const PP = this._internalTexturesCache.slice();
        for (const JP of PP) JP._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const PP = this._renderTargetWrapperCache.slice();
        for (const JP of PP) JP.textures?.some((PP => 15 === PP.source)) || JP._rebuild()
      }
      _rebuildEffects() {
        for (const PP in this._compiledEffects) {
          const JP = this._compiledEffects[PP];
          JP._pipelineContext = null, JP._prepareEffect()
        }
        fP.c.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        SP.e.Warn(this.name + " context successfully restored."), this.ey.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(PP) {
        setTimeout((() => {
          this._clearEmptyResources();
          const JP = this._depthCullingState.depthTest,
            RP = this._depthCullingState.depthFunc,
            AP = this._depthCullingState.depthMask,
            fP = this._stencilState.stencilTest;
          PP(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = JP, this._depthCullingState.depthFunc = RP, this._depthCullingState.depthMask = AP, this._stencilState.stencilTest = fP, this._flagContextRestored()
        }), 0)
      }
      get qm() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(PP) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(PP) {}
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
          const PP = new Uint8Array(4),
            JP = [PP, PP, PP, PP, PP, PP];
          this._emptyCubeTexture = this.createRawCubeTexture(JP, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(PP) {
        this._framebufferDimensionsObject = PP
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(PP) {
        if (!PP) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const JP = this._activeRenderLoops.indexOf(PP);
        JP >= 0 && (this._activeRenderLoops.splice(JP, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: PP
            } = this.customAnimationFrameRequester;
            PP && PP(this.customAnimationFrameRequester.My), delete this.customAnimationFrameRequester.My
          }
        } else if (0 !== this._frameHandler) {
          const PP = this._frameHandler;
          if (this._frameHandler = 0, (0, zP.i)()) {
            const {
              cancelAnimationFrame: JP
            } = this.getHostWindow() || window;
            if ("function" === typeof JP) return JP(PP)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(PP);
          return clearTimeout(PP)
        }
      }
      mY() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      Og() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(PP) {
        this._maxFPS = PP, void 0 !== PP && (this._minFrameTime = PP <= 0 ? Number.MAX_VALUE : 1e3 / PP)
      }
      _isOverFrameTime(PP) {
        if (!PP || void 0 === this._maxFPS) return !1;
        const JP = PP - this._lastFrameTime;
        return this._lastFrameTime = PP, this._renderAccumulator += JP, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(PP) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(PP)) {
          let PP = !0;
          (this.qm || !this.renderEvenInBackground && this._windowIsBackground) && (PP = !1), PP && (this.mY(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.Og())
        }
      }
      _renderLoop(PP) {
        this._processFrame(PP), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let PP = 0; PP < this._activeRenderLoops.length; PP++) {
          (0, this._activeRenderLoops[PP])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(PP, JP) {
        return xP(PP, JP)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.My = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.My) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(PP) {
        -1 === this._activeRenderLoops.indexOf(PP) && (this._activeRenderLoops.push(PP), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(PP) {
        this._depthCullingState.depthTest = PP
      }
      setZOffset(PP) {
        this._depthCullingState.zOffset = this.RGP ? -PP : PP
      }
      getZOffset() {
        const PP = this._depthCullingState.zOffset;
        return this.RGP ? -PP : PP
      }
      setZOffsetUnits(PP) {
        this._depthCullingState.zOffsetUnits = this.RGP ? -PP : PP
      }
      getZOffsetUnits() {
        const PP = this._depthCullingState.zOffsetUnits;
        return this.RGP ? -PP : PP
      }
      getHostWindow() {
        return (0, zP.i)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(PP) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const PP of this.scenes) PP._rebuildTextures();
        for (const PP of this._virtualScenes) PP._rebuildTextures()
      }
      _releaseRenderTargetWrapper(PP) {
        const JP = this._renderTargetWrapperCache.indexOf(PP); - 1 !== JP && this._renderTargetWrapperCache.splice(JP, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(PP, JP, RP) {
        const AP = JP || this.getRenderWidth(),
          fP = RP || this.getRenderHeight(),
          sP = PP.x || 0,
          SP = PP.y || 0;
        this._cachedViewport = PP, this._viewport(sP * AP, SP * fP, AP * PP.width, fP * PP.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(PP) {
        return new Path2D(PP)
      }
      get description() {
        let PP = this.name + this.version;
        return this._caps.parallelShaderCompile && (PP += " - Parallel shader compilation"), PP
      }
      _createTextureBase(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          GP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          lP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          wP = arguments.length > 7 ? arguments[7] : void 0,
          IP = arguments.length > 8 ? arguments[8] : void 0,
          gP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          jP = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          vP = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          zP = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          pP = arguments.length > 13 ? arguments[13] : void 0,
          xP = arguments.length > 14 ? arguments[14] : void 0,
          HP = arguments.length > 15 ? arguments[15] : void 0;
        const ZP = "data:" === (PP = PP || "").substring(0, 5),
          nP = "blob:" === PP.substring(0, 5),
          DP = ZP && -1 !== PP.indexOf(";base64,"),
          TP = jP || new yP.d(this, 1);
        TP !== jP && (TP.label = PP.substring(0, 60));
        const hP = PP;
        !this._transformTextureUrl || DP || jP || gP || (PP = this._transformTextureUrl(PP)), hP !== PP && (TP._originalUrl = hP);
        const aP = PP.lastIndexOf(".");
        let YP = zP || (aP > -1 ? PP.substring(aP).toLowerCase() : "");
        YP.indexOf("?") > -1 && (YP = YP.split("?")[0]);
        const iP = LP.GetCompatibleTextureLoader(YP, pP);
        AP && AP.addPendingData(TP), TP.url = PP, TP.generateMipMaps = !JP, TP.samplingMode = fP, TP.invertY = RP, TP._useSRGBBuffer = this._getUseSRGBBuffer(!!HP, JP), this._doNotHandleContextLost || (TP._buffer = gP);
        let WP = null;
        GP && !jP && (WP = TP.onLoadedObservable.add(GP)), jP || this._internalTexturesCache.push(TP);
        const mP = (RP, jP) => {
          AP && AP.removePendingData(TP), PP === hP ? (WP && TP.onLoadedObservable.remove(WP), sP.b.UseFallbackTexture && PP !== sP.b.FallbackTexture && this._createTextureBase(sP.b.FallbackTexture, JP, TP.invertY, AP, fP, null, lP, wP, IP, gP, TP), RP = (RP || "Unknown error") + (sP.b.UseFallbackTexture ? " - Fallback texture was used" : ""), TP.onErrorObservable.notifyObservers({
            message: RP,
            exception: jP
          }), lP && lP(RP, jP)) : (SP.e.Warn(`Failed to load ${PP}, falling back to ${hP}`), this._createTextureBase(hP, JP, TP.invertY, AP, fP, GP, lP, wP, IP, gP, TP, vP, zP, pP, xP, HP))
        };
        if (iP) {
          const JP = async PP => {
            (await iP).loadData(PP, TP, ((PP, JP, RP, sP, SP, GP) => {
              GP ? mP("TextureLoader failed to load data") : wP(TP, YP, AP, {
                width: PP,
                height: JP
              }, TP.invertY, !RP, sP, (() => (SP(), !1)), fP)
            }), xP)
          };
          if (gP) {
            const PP = async PP => {
              try {
                await JP(PP)
              } catch (RP) {
                mP("Failed to parse texture data", RP)
              }
            };
            gP instanceof ArrayBuffer ? PP(new Uint8Array(gP)) : ArrayBuffer.isView(gP) ? PP(gP) : lP && lP("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(PP, (async PP => {
            try {
              await JP(new Uint8Array(PP))
            } catch (RP) {
              mP("Failed to parse texture data", RP)
            }
          }), void 0, AP ? AP.offlineProvider : void 0, !0, ((PP, JP) => {
            mP("Unable to load " + (PP && PP.responseURL, JP))
          }))
        } else {
          const RP = PP => {
            nP && !this._doNotHandleContextLost && (TP._buffer = PP), wP(TP, YP, AP, PP, TP.invertY, JP, !1, IP, fP)
          };
          !ZP || DP ? gP && ("string" === typeof gP.decoding || gP.close) ? RP(gP) : LP._FileToolsLoadImage(PP || "", RP, mP, AP ? AP.offlineProvider : null, pP, TP.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof gP || gP instanceof ArrayBuffer || ArrayBuffer.isView(gP) || gP instanceof Blob ? LP._FileToolsLoadImage(gP, RP, mP, AP ? AP.offlineProvider : null, pP, TP.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : gP && RP(gP)
        }
        return TP
      }
      _rebuildBuffers() {
        for (const PP of this._uniformBuffers) PP._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, zP.f)() ? document : null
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
        for (const PP in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, PP) && (this._boundTexturesCache[PP] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(PP) {
        this._name = PP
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
      setHardwareScalingLevel(PP) {
        this._hardwareScalingLevel = PP, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(PP) {
        this._doNotHandleContextLost = PP
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(PP, JP, RP) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new wP, this._stencilStateComposer = new IP, this._stencilState = new gP, this._alphaState = new jP.d(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new AP.b, this.onCanvasFocusObservable = new AP.b, this.onNewSceneAddedObservable = new AP.b, this.onResizeObservable = new AP.b, this.onCanvasPointerOutObservable = new AP.b, this.onEffectErrorObservable = new AP.b, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new AP.b, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = PP => this._renderLoop(PP), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new AP.b, this.onAfterShaderCompilationObservable = new AP.b, this.onBeginFrameObservable = new AP.b, this.onEndFrameObservable = new AP.b, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new AP.b, this.ey = new AP.b, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.PU = new AP.b, this.onReleaseEffectsObservable = new AP.b, sP.b.Instances.push(this), this.startTime = lP.e.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, GP.e.SetMatrixPrecision(!!JP.useLargeWorldRendering || !!JP.useHighPrecisionMatrix), (0, zP.h)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), JP.antialias = PP ?? JP.antialias, JP.deterministicLockstep = JP.deterministicLockstep ?? !1, JP.lockstepMaxSteps = JP.lockstepMaxSteps ?? 4, JP.timeStep = JP.timeStep ?? 1 / 60, JP.stencil = JP.stencil ?? !0, this._audioContext = JP.audioEngineOptions?.audioContext ?? null, this._audioDestination = JP.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = JP.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!JP.doNotHandleContextLost, this._isStencilEnable = !!JP.stencil, this.useExactSrgbConversions = JP.useExactSrgbConversions ?? !1, this.canvasTabIndex = JP.canvasTabIndex ?? this.canvasTabIndex;
        const fP = (0, zP.i)() && window.devicePixelRatio || 1,
          SP = JP.limitDeviceRatio || fP;
        RP = RP || JP.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = RP, this._hardwareScalingLevel = RP ? 1 / Math.min(SP, fP) : 1, this._lastDevicePixelRatio = fP, this._creationOptions = JP
      }
      resize() {
        let PP, JP, RP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const PP = (0, zP.i)() && window.devicePixelRatio || 1,
            JP = this._lastDevicePixelRatio / PP;
          this._lastDevicePixelRatio = PP, this._hardwareScalingLevel *= JP
        }
        if ((0, zP.i)() && (0, zP.f)())
          if (this._renderingCanvas) {
            const RP = this._renderingCanvas.getBoundingClientRect?.();
            PP = this._renderingCanvas.clientWidth || RP?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, JP = this._renderingCanvas.clientHeight || RP?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else PP = window.innerWidth, JP = window.innerHeight;
        else PP = this._renderingCanvas ? this._renderingCanvas.width : 100, JP = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(PP / this._hardwareScalingLevel, JP / this._hardwareScalingLevel, RP)
      }
      setSize(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (PP |= 0, JP |= 0, !RP && this._renderingCanvas.width === PP && this._renderingCanvas.height === JP) return !1;
        if (this._renderingCanvas.width = PP, this._renderingCanvas.height = JP, this.scenes) {
          for (let PP = 0; PP < this.scenes.length; PP++) {
            const JP = this.scenes[PP];
            for (let PP = 0; PP < JP.cameras.length; PP++) {
              JP.cameras[PP]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP) {
        throw (0, vP.m)("engine.rawTexture")
      }
      createRawCubeTexture(PP, JP, RP, AP, fP, sP, SP, GP) {
        throw (0, vP.m)("engine.rawTexture")
      }
      createRawTexture3D(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
        throw (0, vP.m)("engine.rawTexture")
      }
      createRawTexture2DArray(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP) {
        throw (0, vP.m)("engine.rawTexture")
      }
      _sharedInit(PP) {
        this._renderingCanvas = PP
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const PP = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== PP.indexOf("Mobile") || -1 !== PP.indexOf("Mac") && (0, zP.f)() && "ontouchend" in document
        }, this._checkForMobile(), (0, zP.i)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(PP) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(PP, !1)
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
      _createImageBitmapFromSource(PP, JP) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(PP, JP) {
        return createImageBitmap(PP, JP)
      }
      resizeImageBitmap(PP, JP, RP) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(PP) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(PP, JP) {
        if ("undefined" === typeof document) return new OffscreenCanvas(PP, JP);
        const RP = document.createElement("canvas");
        return RP.width = PP, RP.height = JP, RP
      }
      createCanvas(PP, JP) {
        return LP._CreateCanvas(PP, JP)
      }
      static _FileToolsLoadImage(PP, JP, RP, AP, fP, sP, SP) {
        if (!pP.e.loadImage) throw (0, vP.m)("FileTools");
        return pP.e.loadImage(PP, JP, RP, AP, fP, sP, SP)
      }
      _loadFile(PP, JP, RP, AP, fP, sP) {
        const SP = (0, pP.m)(PP, JP, RP, AP, fP, sP);
        return this._activeRequests.push(SP), SP.onCompleteObservable.add((() => {
          const PP = this._activeRequests.indexOf(SP); - 1 !== PP && this._activeRequests.splice(PP, 1)
        })), SP
      }
      static _FileToolsLoadFile(PP, JP, RP, AP, fP, sP) {
        if (pP.e.loadFile) return pP.e.loadFile(PP, JP, RP, AP, fP, sP);
        throw (0, vP.m)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), fP.c.ResetCache();
        for (const JP of this._activeRequests) JP.abort();
        this._boundRenderFunction = null, this.PU.notifyObservers(this), this.PU.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, zP.i)() && window.removeEventListener("resize", this._checkForMobile);
        const PP = sP.b.Instances.indexOf(this);
        PP >= 0 && sP.b.Instances.splice(PP, 1), sP.b.Instances.length || (sP.b.OnEnginesDisposedObservable.notifyObservers(this), sP.b.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(PP) {
        throw (0, vP.m)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(PP, JP) {
        for (let RP = 0; RP < sP.b.Instances.length; RP++) {
          const AP = sP.b.Instances[RP];
          for (let RP = 0; RP < AP.scenes.length; RP++) AP.scenes[RP].markAllMaterialsAsDirty(PP, JP)
        }
      }
      static GetCompatibleTextureLoader(PP, JP) {
        return null
      }
    }
    LP._RenderPassIdCounter = 0, LP._RescalePostProcessFactory = null, LP.CollisionsEpsilon = .001, LP.QueueNewFrame = xP
  },
  44399: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP
    });
    class AP {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersRepository : AP.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersStore : AP.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.IncludesShadersStore : AP.IncludesShadersStoreWGSL
      }
    }
    AP.ShadersRepository = "src/Shaders/", AP.ShadersStore = {}, AP.IncludesShadersStore = {}, AP.ShadersRepositoryWGSL = "src/ShadersWGSL/", AP.ShadersStoreWGSL = {}, AP.IncludesShadersStoreWGSL = {}
  },
  44419: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      c: () => HP,
      e: () => yP,
      i: () => vP,
      k: () => zP,
      l: () => LP,
      m: () => gP,
      p: () => wP,
      q: () => IP,
      u: () => lP,
      y: () => GP
    });
    class AP {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(PP) {
        PP && this.program && PP(this.program)
      }
      setEngine(PP) {
        this.engine = PP
      }
      _fillEffectInformation(PP, JP, RP, AP, fP, sP, SP, GP) {
        const lP = this.engine;
        if (lP.supportsUniformBuffers)
          for (const IP in JP) PP.bindUniformBlock(IP, JP[IP]);
        let wP;
        for (this.engine.getUniforms(this, RP).forEach(((PP, JP) => {
            AP[RP[JP]] = PP
          })), this._uniforms = AP, wP = 0; wP < fP.length; wP++) {
          null == PP.getUniform(fP[wP]) && (fP.splice(wP, 1), wP--)
        }
        fP.forEach(((PP, JP) => {
          sP[PP] = JP
        }));
        for (const IP of lP.getAttributes(this, SP)) GP.push(IP)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(PP, JP) {
        const RP = this._valueCache[PP],
          AP = JP.updateFlag;
        if (void 0 !== RP && RP === AP) return !1;
        const fP = JP.sGP();
        let sP = this._matrixValueCache[PP];
        if (void 0 !== RP && null !== RP && void 0 !== sP) {
          let JP = !0;
          for (let PP = 15; PP >= 0; PP--)
            if (sP[PP] !== fP[PP]) {
              JP = !1;
              break
            } if (JP) return this._valueCache[PP] = AP, !1
        }
        return void 0 === sP && (sP = this._matrixValueCache[PP] = new Float32Array(16)), sP.set(fP), this._valueCache[PP] = AP, !0
      }
      _cacheFloat2(PP, JP, RP) {
        let AP = this._valueCache[PP];
        if (!AP || 2 !== AP.length) return AP = [JP, RP], this._valueCache[PP] = AP, !0;
        let fP = !1;
        return AP[0] !== JP && (AP[0] = JP, fP = !0), AP[1] !== RP && (AP[1] = RP, fP = !0), fP
      }
      _cacheFloat3(PP, JP, RP, AP) {
        let fP = this._valueCache[PP];
        if (!fP || 3 !== fP.length) return fP = [JP, RP, AP], this._valueCache[PP] = fP, !0;
        let sP = !1;
        return fP[0] !== JP && (fP[0] = JP, sP = !0), fP[1] !== RP && (fP[1] = RP, sP = !0), fP[2] !== AP && (fP[2] = AP, sP = !0), sP
      }
      _cacheFloat4(PP, JP, RP, AP, fP) {
        let sP = this._valueCache[PP];
        if (!sP || 4 !== sP.length) return sP = [JP, RP, AP, fP], this._valueCache[PP] = sP, !0;
        let SP = !1;
        return sP[0] !== JP && (sP[0] = JP, SP = !0), sP[1] !== RP && (sP[1] = RP, SP = !0), sP[2] !== AP && (sP[2] = AP, SP = !0), sP[3] !== fP && (sP[3] = fP, SP = !0), SP
      }
      setInt(PP, JP) {
        const RP = this._valueCache[PP];
        void 0 !== RP && RP === JP || this.engine.setInt(this._uniforms[PP], JP) && (this._valueCache[PP] = JP)
      }
      setInt2(PP, JP, RP) {
        this._cacheFloat2(PP, JP, RP) && (this.engine.setInt2(this._uniforms[PP], JP, RP) || (this._valueCache[PP] = null))
      }
      setInt3(PP, JP, RP, AP) {
        this._cacheFloat3(PP, JP, RP, AP) && (this.engine.setInt3(this._uniforms[PP], JP, RP, AP) || (this._valueCache[PP] = null))
      }
      setInt4(PP, JP, RP, AP, fP) {
        this._cacheFloat4(PP, JP, RP, AP, fP) && (this.engine.setInt4(this._uniforms[PP], JP, RP, AP, fP) || (this._valueCache[PP] = null))
      }
      setIntArray(PP, JP) {
        this._valueCache[PP] = null, this.engine.setIntArray(this._uniforms[PP], JP)
      }
      setIntArray2(PP, JP) {
        this._valueCache[PP] = null, this.engine.setIntArray2(this._uniforms[PP], JP)
      }
      setIntArray3(PP, JP) {
        this._valueCache[PP] = null, this.engine.setIntArray3(this._uniforms[PP], JP)
      }
      setIntArray4(PP, JP) {
        this._valueCache[PP] = null, this.engine.setIntArray4(this._uniforms[PP], JP)
      }
      setUInt(PP, JP) {
        const RP = this._valueCache[PP];
        void 0 !== RP && RP === JP || this.engine.setUInt(this._uniforms[PP], JP) && (this._valueCache[PP] = JP)
      }
      setUInt2(PP, JP, RP) {
        this._cacheFloat2(PP, JP, RP) && (this.engine.setUInt2(this._uniforms[PP], JP, RP) || (this._valueCache[PP] = null))
      }
      setUInt3(PP, JP, RP, AP) {
        this._cacheFloat3(PP, JP, RP, AP) && (this.engine.setUInt3(this._uniforms[PP], JP, RP, AP) || (this._valueCache[PP] = null))
      }
      setUInt4(PP, JP, RP, AP, fP) {
        this._cacheFloat4(PP, JP, RP, AP, fP) && (this.engine.setUInt4(this._uniforms[PP], JP, RP, AP, fP) || (this._valueCache[PP] = null))
      }
      setUIntArray(PP, JP) {
        this._valueCache[PP] = null, this.engine.setUIntArray(this._uniforms[PP], JP)
      }
      setUIntArray2(PP, JP) {
        this._valueCache[PP] = null, this.engine.setUIntArray2(this._uniforms[PP], JP)
      }
      setUIntArray3(PP, JP) {
        this._valueCache[PP] = null, this.engine.setUIntArray3(this._uniforms[PP], JP)
      }
      setUIntArray4(PP, JP) {
        this._valueCache[PP] = null, this.engine.setUIntArray4(this._uniforms[PP], JP)
      }
      setArray(PP, JP) {
        this._valueCache[PP] = null, this.engine.setArray(this._uniforms[PP], JP)
      }
      setArray2(PP, JP) {
        this._valueCache[PP] = null, this.engine.setArray2(this._uniforms[PP], JP)
      }
      setArray3(PP, JP) {
        this._valueCache[PP] = null, this.engine.setArray3(this._uniforms[PP], JP)
      }
      setArray4(PP, JP) {
        this._valueCache[PP] = null, this.engine.setArray4(this._uniforms[PP], JP)
      }
      setMatrices(PP, JP) {
        JP && (this._valueCache[PP] = null, this.engine.setMatrices(this._uniforms[PP], JP))
      }
      setMatrix(PP, JP) {
        this._cacheMatrix(PP, JP) && (this.engine.setMatrices(this._uniforms[PP], JP.sGP()) || (this._valueCache[PP] = null))
      }
      setMatrix3x3(PP, JP) {
        this._valueCache[PP] = null, this.engine.setMatrix3x3(this._uniforms[PP], JP)
      }
      setMatrix2x2(PP, JP) {
        this._valueCache[PP] = null, this.engine.setMatrix2x2(this._uniforms[PP], JP)
      }
      setFloat(PP, JP) {
        const RP = this._valueCache[PP];
        void 0 !== RP && RP === JP || this.engine.setFloat(this._uniforms[PP], JP) && (this._valueCache[PP] = JP)
      }
      setVector2(PP, JP) {
        this._cacheFloat2(PP, JP.x, JP.y) && (this.engine.setFloat2(this._uniforms[PP], JP.x, JP.y) || (this._valueCache[PP] = null))
      }
      setFloat2(PP, JP, RP) {
        this._cacheFloat2(PP, JP, RP) && (this.engine.setFloat2(this._uniforms[PP], JP, RP) || (this._valueCache[PP] = null))
      }
      setVector3(PP, JP) {
        this._cacheFloat3(PP, JP.x, JP.y, JP.z) && (this.engine.setFloat3(this._uniforms[PP], JP.x, JP.y, JP.z) || (this._valueCache[PP] = null))
      }
      setFloat3(PP, JP, RP, AP) {
        this._cacheFloat3(PP, JP, RP, AP) && (this.engine.setFloat3(this._uniforms[PP], JP, RP, AP) || (this._valueCache[PP] = null))
      }
      setVector4(PP, JP) {
        this._cacheFloat4(PP, JP.x, JP.y, JP.z, JP.w) && (this.engine.setFloat4(this._uniforms[PP], JP.x, JP.y, JP.z, JP.w) || (this._valueCache[PP] = null))
      }
      setQuaternion(PP, JP) {
        this._cacheFloat4(PP, JP.x, JP.y, JP.z, JP.w) && (this.engine.setFloat4(this._uniforms[PP], JP.x, JP.y, JP.z, JP.w) || (this._valueCache[PP] = null))
      }
      setFloat4(PP, JP, RP, AP, fP) {
        this._cacheFloat4(PP, JP, RP, AP, fP) && (this.engine.setFloat4(this._uniforms[PP], JP, RP, AP, fP) || (this._valueCache[PP] = null))
      }
      setColor3(PP, JP) {
        this._cacheFloat3(PP, JP.r, JP.g, JP.b) && (this.engine.setFloat3(this._uniforms[PP], JP.r, JP.g, JP.b) || (this._valueCache[PP] = null))
      }
      setColor4(PP, JP, RP) {
        this._cacheFloat4(PP, JP.r, JP.g, JP.b, RP) && (this.engine.setFloat4(this._uniforms[PP], JP.r, JP.g, JP.b, RP) || (this._valueCache[PP] = null))
      }
      setDirectColor4(PP, JP) {
        this._cacheFloat4(PP, JP.r, JP.g, JP.b, JP.a) && (this.engine.setFloat4(this._uniforms[PP], JP.r, JP.g, JP.b, JP.a) || (this._valueCache[PP] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var fP = RP(44422);
    const sP = new WeakMap,
      SP = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function GP(PP) {
      let JP = sP.get(PP);
      if (!JP) {
        if (!PP) return SP;
        JP = {
          _webGLVersion: PP.TEXTURE_BINDING_3D ? 2 : 1,
          _context: PP,
          parallelShaderCompile: PP.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, sP.set(PP, JP)
      }
      return JP
    }

    function lP(PP) {
      sP.delete(PP)
    }

    function wP(PP, JP, RP, AP, fP, sP) {
      const SP = GP(AP);
      sP || (sP = SP._createShaderProgramInjection ?? jP);
      return sP(PP, xP(JP, "vertex", AP, SP._contextWasLost), xP(RP, "fragment", AP, SP._contextWasLost), AP, fP, SP.validateShaderPrograms)
    }

    function IP(PP, JP, RP, AP, fP) {
      let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        SP = arguments.length > 6 ? arguments[6] : void 0;
      const lP = GP(fP);
      SP || (SP = lP._createShaderProgramInjection ?? jP);
      const wP = lP._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return SP(PP, pP(JP, "vertex", AP, wP, fP, lP._contextWasLost), pP(RP, "fragment", AP, wP, fP, lP._contextWasLost), fP, sP, lP.validateShaderPrograms)
    }

    function gP(PP, JP) {
      const RP = new AP,
        fP = GP(PP);
      return fP.parallelShaderCompile && !fP.disableParallelShaderCompile && (RP.isParallelCompiled = !0), RP.context = fP._context, RP
    }

    function jP(PP, JP, RP, AP) {
      let fP = arguments.length > 5 ? arguments[5] : void 0;
      const sP = AP.createProgram();
      if (PP.program = sP, !sP) throw new Error("Unable to create program");
      return AP.attachShader(sP, JP), AP.attachShader(sP, RP), AP.linkProgram(sP), PP.context = AP, PP.vertexShader = JP, PP.fragmentShader = RP, PP.isParallelCompiled || yP(PP, AP, fP), sP
    }

    function vP(PP, JP, RP) {
      const AP = PP;
      if (AP._isDisposed) return !1;
      const fP = GP(JP);
      return !!(fP && fP.parallelShaderCompile && fP.parallelShaderCompile.COMPLETION_STATUS_KHR && AP.program && JP.getProgramParameter(AP.program, fP.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (yP(AP, JP, RP), !0)
    }

    function yP(PP, JP, RP) {
      const AP = PP.context,
        fP = PP.vertexShader,
        sP = PP.fragmentShader,
        SP = PP.program;
      if (!AP.getProgramParameter(SP, AP.LINK_STATUS)) {
        if (!JP.getShaderParameter(fP, JP.COMPILE_STATUS)) {
          const RP = JP.getShaderInfoLog(fP);
          if (RP) throw PP.vertexCompilationError = RP, new Error("VERTEX SHADER " + RP)
        }
        if (!JP.getShaderParameter(sP, JP.COMPILE_STATUS)) {
          const RP = JP.getShaderInfoLog(sP);
          if (RP) throw PP.fragmentCompilationError = RP, new Error("FRAGMENT SHADER " + RP)
        }
        const RP = AP.getProgramInfoLog(SP);
        if (RP) throw PP.programLinkError = RP, new Error(RP)
      }
      if (RP) {
        AP.validateProgram(SP);
        if (!AP.getProgramParameter(SP, AP.VALIDATE_STATUS)) {
          const JP = AP.getProgramInfoLog(SP);
          if (JP) throw PP.programValidationError = JP, new Error(JP)
        }
      }
      AP.deleteShader(fP), AP.deleteShader(sP), PP.vertexShader = void 0, PP.fragmentShader = void 0, PP.onCompiled && (PP.onCompiled(), PP.onCompiled = void 0)
    }

    function zP(PP, JP, RP, AP, fP, sP, SP, lP, gP) {
      let jP = arguments.length > 10 ? arguments[10] : void 0,
        vP = arguments.length > 11 ? arguments[11] : void 0,
        yP = arguments.length > 12 ? arguments[12] : void 0;
      const zP = GP(PP.context);
      vP || (vP = zP.createRawShaderProgramInjection ?? wP), yP || (yP = zP.createShaderProgramInjection ?? IP);
      const pP = PP;
      pP.program = AP ? vP(pP, JP, RP, pP.context, gP) : yP(pP, JP, RP, lP, pP.context, gP), pP.program.__SPECTOR_rebuildProgram = SP, jP()
    }

    function pP(PP, JP, RP, AP, sP, SP) {
      return xP((0, fP.h)(PP, RP, AP), JP, sP, SP)
    }

    function xP(PP, JP, RP, AP) {
      const fP = RP.createShader("vertex" === JP ? RP.VERTEX_SHADER : RP.FRAGMENT_SHADER);
      if (!fP) {
        let PP, fP = RP.NO_ERROR;
        for (;
          (PP = RP.getError()) !== RP.NO_ERROR;) fP = PP;
        throw new Error(`Something went wrong while creating a gl ${JP} shader object. gl error=${fP}, gl isContextLost=${RP.isContextLost()}, _contextWasLost=${AP}`)
      }
      return RP.shaderSource(fP, PP), RP.compileShader(fP), fP
    }

    function LP(PP, JP) {
      JP.useProgram(PP)
    }

    function HP(PP, JP) {
      const RP = PP;
      if (!RP.isParallelCompiled) return void JP(PP);
      const AP = RP.onCompiled;
      RP.onCompiled = () => {
        AP?.(), JP(PP)
      }
    }
  },
  44395: (PP, JP, RP) => {
    RP.d(JP, {
      ThinEngine: () => nP
    });
    var AP = RP(44397),
      fP = RP(44419),
      sP = RP(44448),
      SP = RP(44471),
      GP = RP(42702),
      lP = RP(44414);
    class wP {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(PP, JP, RP, AP, fP) {
        if (fP.drawBuffersExtensionDisabled) {
          const JP = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          PP = PP.replace(JP, "")
        }
        return PP
      }
    }
    const IP = /(flat\s)?\s*varying\s*.*/;
    class gP {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(PP) {
        return PP.replace("attribute", "in")
      }
      varyingCheck(PP, JP) {
        return IP.test(PP)
      }
      varyingProcessor(PP, JP) {
        return PP.replace("varying", JP ? "in" : "out")
      }
      postProcessor(PP, JP, RP) {
        const AP = -1 !== PP.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (PP = (PP = PP.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), RP) {
          const RP = -1 !== PP.search(/layout *\(location *= *0\) *out/g),
            fP = -1 !== JP.indexOf("#define DUAL_SOURCE_BLENDING"),
            sP = fP ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          fP && (PP = "#extension GL_EXT_blend_func_extended : require\n" + PP), PP = (PP = (PP = (PP = (PP = (PP = (PP = PP.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (AP || RP ? "" : sP) + "void main(")
        } else {
          JP.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (PP = "invariant gl_Position;\n" + PP);
          if (-1 !== JP.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + PP
        }
        return PP
      }
    }
    var jP = RP(44473),
      vP = RP(44483),
      yP = RP(44486),
      zP = RP(44389),
      pP = RP(44422),
      xP = RP(44407),
      LP = RP(44489),
      HP = RP(44464);
    class ZP {}
    class nP extends sP.d {
      get name() {
        return this._name
      }
      set name(PP) {
        this._name = PP
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return AP.c.ShadersRepository
      }
      static set ShadersRepository(PP) {
        AP.c.ShadersRepository = PP
      }
      get supportsUniformBuffers() {
        return this.Zz > 1 && !this.disableUniformBuffers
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
      constructor(PP, JP, RP, AP) {
        if (RP = RP || {}, super(JP ?? RP.antialias, RP, AP), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !PP) return;
        let sP;
        if (PP.getContext) {
          if (sP = PP, void 0 === RP.preserveDrawingBuffer && (RP.preserveDrawingBuffer = !1), void 0 === RP.xrCompatible && (RP.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const PP = navigator.userAgent;
            for (const JP of nP.ExceptionList) {
              const AP = JP.key,
                fP = JP.targets;
              if (new RegExp(AP).test(PP)) {
                if (JP.capture && JP.captureConstraint) {
                  const RP = JP.capture,
                    AP = JP.captureConstraint,
                    fP = new RegExp(RP).exec(PP);
                  if (fP && fP.length > 0) {
                    if (parseInt(fP[fP.length - 1]) >= AP) continue
                  }
                }
                for (const PP of fP) switch (PP) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    RP.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, fP.u)(this._gl)
            } : (this._onContextLost = PP => {
              PP.preventDefault(), this._contextWasLost = !0, (0, fP.u)(this._gl), GP.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, sP.addEventListener("webglcontextrestored", this._onContextRestored, !1), RP.powerPreference = RP.powerPreference || "high-performance"), sP.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (RP.xrCompatible = !1), !RP.disableWebGL2Support) try {
            this._gl = sP.getContext("webgl2", RP) || sP.getContext("experimental-webgl2", RP), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (IP) {}
          if (!this._gl) {
            if (!sP) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = sP.getContext("webgl", RP) || sP.getContext("experimental-webgl", RP)
            } catch (IP) {
              throw new Error("WebGL not supported", {
                cause: IP
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = PP, sP = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const JP = this._gl.getContextAttributes();
          JP && (RP.stencil = JP.stencil)
        }
        this._sharedInit(sP), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== RP.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = RP.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let fP = 0; fP < this._caps.maxVertexAttribs; fP++) this._currentBufferPointers[fP] = new ZP;
        this._shaderProcessor = this.Zz > 1 ? new gP : new wP;
        const SP = `Babylon.js v${nP.Version}`;
        GP.e.Log(SP + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", SP);
        const lP = (0, fP.y)(this._gl);
        lP.validateShaderPrograms = this.validateShaderPrograms, lP.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(PP) {
        return null
      }
      areAllEffectsReady() {
        for (const PP in this._compiledEffects) {
          if (!this._compiledEffects[PP].isReady()) return !1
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
        const PP = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != PP && (this._glRenderer = this._gl.getParameter(PP.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(PP.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const JP = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!JP, this._alphaState = new HP.d(this._caps.blendParametersPerTarget), JP && (this._gl.blendEquationSeparateIndexed = JP.blendEquationSeparateiOES.bind(JP), this._gl.blendEquationIndexed = JP.blendEquationiOES.bind(JP), this._gl.blendFuncSeparateIndexed = JP.blendFuncSeparateiOES.bind(JP), this._gl.blendFuncIndexed = JP.blendFunciOES.bind(JP), this._gl.colorMaskIndexed = JP.colorMaskiOES.bind(JP), this._gl.disableIndexed = JP.disableiOES.bind(JP), this._gl.enableIndexed = JP.enableiOES.bind(JP)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const PP = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== PP) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = PP.drawBuffersWEBGL.bind(PP), this._caps.maxDrawBuffers = this._gl.getParameter(PP.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let JP = 0; JP < 16; JP++) this._gl["COLOR_ATTACHMENT" + JP + "_WEBGL"] = PP["COLOR_ATTACHMENT" + JP + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const PP = this._gl.getExtension("WEBGL_depth_texture");
          null != PP && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = PP.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const PP = this._gl.getExtension("OES_vertex_array_object");
          null != PP && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = PP.createVertexArrayOES.bind(PP), this._gl.bindVertexArray = PP.bindVertexArrayOES.bind(PP), this._gl.deleteVertexArray = PP.deleteVertexArrayOES.bind(PP))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const PP = this._gl.getExtension("ANGLE_instanced_arrays");
          null != PP ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = PP.drawArraysInstancedANGLE.bind(PP), this._gl.drawElementsInstanced = PP.drawElementsInstancedANGLE.bind(PP), this._gl.vertexAttribDivisor = PP.vertexAttribDivisorANGLE.bind(PP)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const PP = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            JP = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (PP && JP && (this._caps.highPrecisionShaderSupported = 0 !== PP.precision && 0 !== JP.precision, this._caps.shaderFloatPrecision = Math.min(PP.precision, JP.precision)), !this._shouldUseHighPrecisionShader) {
            const PP = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              JP = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            PP && JP && (this._caps.shaderFloatPrecision = Math.min(PP.precision, JP.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const PP = this._gl.getExtension("EXT_blend_minmax");
          null != PP && (this._caps.blendMinMax = !0, this._gl.MAX = PP.MAX_EXT, this._gl.MIN = PP.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const PP = this._gl.getExtension("EXT_sRGB");
            null != PP && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: PP.SRGB_EXT,
              SRGB8: PP.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: PP.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const PP = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== PP && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && PP)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let RP = 0; RP < this._maxSimultaneousTextures; RP++) this._nextFreeTextureSlots.push(RP);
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
      get Zz() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const PP = this._workingCanvas.getContext("2d");
        PP && (this._workingContext = PP)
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
        const PP = this.getGlInfo();
        return PP && PP.renderer ? PP.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const sP = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = sP;
        let SP = 0;
        if (JP && PP) {
          let JP = !0;
          if (this._currentRenderTarget) {
            const RP = this._currentRenderTarget.texture?.format;
            if (void 0 !== RP && (0, LP.g)(RP)) {
              const RP = this._currentRenderTarget.texture?.type;
              void 0 !== RP && (0, LP.i)(RP) ? (nP._TempClearColorUint32[0] = 255 * PP.r, nP._TempClearColorUint32[1] = 255 * PP.g, nP._TempClearColorUint32[2] = 255 * PP.b, nP._TempClearColorUint32[3] = 255 * PP.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, nP._TempClearColorUint32), JP = !1) : (nP._TempClearColorInt32[0] = 255 * PP.r, nP._TempClearColorInt32[1] = 255 * PP.g, nP._TempClearColorInt32[2] = 255 * PP.b, nP._TempClearColorInt32[3] = 255 * PP.a, this._gl.clearBufferiv(this._gl.COLOR, 0, nP._TempClearColorInt32), JP = !1)
            }
          }
          JP && (this._gl.clearColor(PP.r, PP.g, PP.b, void 0 !== PP.a ? PP.a : 1), SP |= this._gl.COLOR_BUFFER_BIT)
        }
        RP && (this.RGP ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), SP |= this._gl.DEPTH_BUFFER_BIT), AP && (this._gl.clearStencil(fP), SP |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(SP)
      }
      _clearColorAttachment(PP, JP, RP, AP) {
        if ((0, LP.g)(RP)) {
          const RP = (0, LP.i)(AP),
            fP = RP ? nP._TempClearColorUint32 : nP._TempClearColorInt32;
          return fP[0] = JP.r, fP[1] = JP.g, fP[2] = JP.b, fP[3] = JP.a, void(RP ? this._gl.clearBufferuiv(this._gl.COLOR, PP, fP) : this._gl.clearBufferiv(this._gl.COLOR, PP, fP))
        }
        nP._TempClearColorFloat32[0] = JP.r, nP._TempClearColorFloat32[1] = JP.g, nP._TempClearColorFloat32[2] = JP.b, nP._TempClearColorFloat32[3] = JP.a, this._gl.clearBufferfv(this._gl.COLOR, PP, nP._TempClearColorFloat32)
      }
      _viewport(PP, JP, RP, AP) {
        PP === this._viewportCached.x && JP === this._viewportCached.y && RP === this._viewportCached.z && AP === this._viewportCached.w || (this._viewportCached.x = PP, this._viewportCached.y = JP, this._viewportCached.z = RP, this._viewportCached.w = AP, this._gl.viewport(PP, JP, RP, AP))
      }
      Og() {
        super.Og(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 ? arguments[3] : void 0,
          fP = arguments.length > 4 ? arguments[4] : void 0,
          sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const lP = PP;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = PP, this._integerMRTAttachmentsMask = !PP.isMulti && PP.texture && (0, LP.g)(PP.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(lP._framebuffer);
        const wP = this._gl;
        PP.isMulti || (PP.is2DArray || PP.is3D ? (wP.framebufferTextureLayer(wP.FRAMEBUFFER, wP.COLOR_ATTACHMENT0, PP.texture._hardwareTexture?.underlyingResource, sP, SP), lP._currentLOD = sP) : PP.isCube ? wP.framebufferTexture2D(wP.FRAMEBUFFER, wP.COLOR_ATTACHMENT0, wP.TEXTURE_CUBE_MAP_POSITIVE_X + JP, PP.texture._hardwareTexture?.underlyingResource, sP) : lP._currentLOD !== sP && (wP.framebufferTexture2D(wP.FRAMEBUFFER, wP.COLOR_ATTACHMENT0, wP.TEXTURE_2D, PP.texture._hardwareTexture?.underlyingResource, sP), lP._currentLOD = sP));
        const IP = PP._depthStencilTexture;
        if (IP) {
          PP.is3D && (PP.texture.width === IP.width && PP.texture.height === IP.height && PP.texture.depth === IP.depth || GP.e.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const RP = PP._depthStencilTextureWithStencil ? wP.DEPTH_STENCIL_ATTACHMENT : wP.DEPTH_ATTACHMENT;
          PP.is2DArray || PP.is3D ? wP.framebufferTextureLayer(wP.FRAMEBUFFER, RP, IP._hardwareTexture?.underlyingResource, sP, SP) : PP.isCube ? wP.framebufferTexture2D(wP.FRAMEBUFFER, RP, wP.TEXTURE_CUBE_MAP_POSITIVE_X + JP, IP._hardwareTexture?.underlyingResource, sP) : wP.framebufferTexture2D(wP.FRAMEBUFFER, RP, wP.TEXTURE_2D, IP._hardwareTexture?.underlyingResource, sP)
        }
        lP._MSAAFramebuffer && this._bindUnboundFramebuffer(lP._MSAAFramebuffer), this._cachedViewport && !fP ? this.setViewport(this._cachedViewport, RP, AP) : (RP || (RP = PP.width, sP && (RP /= Math.pow(2, sP))), AP || (AP = PP.height, sP && (AP /= Math.pow(2, sP))), this._viewport(0, 0, RP, AP)), this.wipeCaches()
      }
      setStateCullFaceType(PP, JP) {
        const RP = this.cullBackFaces ?? PP ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== RP || JP) && (this._depthCullingState.cullFace = RP)
      }
      setState(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fP = arguments.length > 4 ? arguments[4] : void 0,
          sP = arguments.length > 5 ? arguments[5] : void 0,
          SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== PP || RP) && (this._depthCullingState.cull = PP), this.setStateCullFaceType(fP, RP), this.setZOffset(JP), this.setZOffsetUnits(SP);
        const GP = AP ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== GP || RP) && (this._depthCullingState.frontFace = GP), this._stencilStateComposer.stencilMaterial = sP
      }
      _resolveAndGenerateMipMapsFramebuffer(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        PP.disableAutomaticMSAAResolve || (PP.isMulti ? this.resolveMultiFramebuffer(PP) : this.resolveFramebuffer(PP)), JP || (PP.isMulti ? this.generateMipMapsMultiFramebuffer(PP) : this.generateMipMapsFramebuffer(PP))
      }
      _bindUnboundFramebuffer(PP) {
        this._currentFramebuffer !== PP && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, PP), this._currentFramebuffer = PP)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(PP) {
        const JP = this._getTextureTarget(PP);
        this._bindTextureDirectly(JP, PP, !0), this._gl.generateMipmap(JP), this._bindTextureDirectly(JP, null)
      }
      unBindFramebuffer(PP, JP, RP) {
        const AP = PP;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(PP, JP), RP && (AP._MSAAFramebuffer && this._bindUnboundFramebuffer(AP._framebuffer), RP()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(PP) {
        PP.isMulti || !PP.texture?.generateMipMaps || PP.isCube || this.generateMipmaps(PP.texture)
      }
      resolveFramebuffer(PP) {
        const JP = PP,
          RP = this._gl;
        if (!JP._MSAAFramebuffer || JP.isMulti) return;
        let AP = JP.resolveMSAAColors ? RP.COLOR_BUFFER_BIT : 0;
        AP |= JP._generateDepthBuffer && JP.resolveMSAADepth ? RP.DEPTH_BUFFER_BIT : 0, AP |= JP._generateStencilBuffer && JP.resolveMSAAStencil ? RP.STENCIL_BUFFER_BIT : 0, RP.bindFramebuffer(RP.READ_FRAMEBUFFER, JP._MSAAFramebuffer), RP.bindFramebuffer(RP.DRAW_FRAMEBUFFER, JP._framebuffer), RP.blitFramebuffer(0, 0, PP.width, PP.height, 0, 0, PP.width, PP.height, AP, RP.NEAREST)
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
      createVertexBuffer(PP, JP, RP) {
        return this._createVertexBuffer(PP, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(PP, JP) {
        const RP = this._gl.createBuffer();
        if (!RP) throw new Error("Unable to create vertex buffer");
        const AP = new jP.d(RP);
        return this.bindArrayBuffer(AP), "number" !== typeof PP ? PP instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(PP), JP), AP.capacity = 4 * PP.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, PP, JP), AP.capacity = PP.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(PP), JP), AP.capacity = PP), this._resetVertexBufferBinding(), AP.references = 1, AP
      }
      createDynamicVertexBuffer(PP, JP) {
        return this._createVertexBuffer(PP, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(PP, JP, RP) {
        const AP = this._gl.createBuffer(),
          fP = new jP.d(AP);
        if (!AP) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(fP);
        const sP = this._normalizeIndexData(PP);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, sP, JP ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), fP.references = 1, fP.is32Bits = 4 === sP.BYTES_PER_ELEMENT, fP
      }
      _normalizeIndexData(PP) {
        if (2 === PP.BYTES_PER_ELEMENT) return PP;
        if (this._caps.uintIndices) {
          if (PP instanceof Uint32Array) return PP;
          for (let JP = 0; JP < PP.length; JP++)
            if (PP[JP] >= 65535) return new Uint32Array(PP);
          return new Uint16Array(PP)
        }
        return new Uint16Array(PP)
      }
      bindArrayBuffer(PP) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(PP, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(PP, JP, RP) {
        const AP = PP.program,
          fP = this._gl.getUniformBlockIndex(AP, JP);
        this._gl.uniformBlockBinding(AP, fP, RP)
      }
      bindIndexBuffer(PP) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(PP, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(PP, JP) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[JP] !== PP) && (this._gl.bindBuffer(JP, PP ? PP.underlyingResource : null), this._currentBoundBuffer[JP] = PP)
      }
      updateArrayBuffer(PP) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, PP)
      }
      _vertexAttribPointer(PP, JP, RP, AP, fP, sP, SP) {
        const GP = this._currentBufferPointers[JP];
        if (!GP) return;
        let lP = !1;
        GP.active ? (GP.buffer !== PP && (GP.buffer = PP, lP = !0), GP.size !== RP && (GP.size = RP, lP = !0), GP.type !== AP && (GP.type = AP, lP = !0), GP.normalized !== fP && (GP.normalized = fP, lP = !0), GP.stride !== sP && (GP.stride = sP, lP = !0), GP.offset !== SP && (GP.offset = SP, lP = !0)) : (lP = !0, GP.active = !0, GP.index = JP, GP.size = RP, GP.type = AP, GP.normalized = fP, GP.stride = sP, GP.offset = SP, GP.buffer = PP), (lP || this._vaoRecordInProgress) && (this.bindArrayBuffer(PP), AP === this._gl.UNSIGNED_INT || AP === this._gl.INT ? this._gl.vertexAttribIPointer(JP, RP, AP, sP, SP) : this._gl.vertexAttribPointer(JP, RP, AP, fP, sP, SP))
      }
      _bindIndexBufferWithCache(PP) {
        null != PP && this._cachedIndexBuffer !== PP && (this._cachedIndexBuffer = PP, this.bindIndexBuffer(PP), this._uintIndicesCurrentlySet = PP.is32Bits)
      }
      _bindVertexBuffersAttributes(PP, JP, RP) {
        const AP = JP.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let fP = 0; fP < AP.length; fP++) {
          const sP = JP.getAttributeLocation(fP);
          if (sP >= 0) {
            const JP = AP[fP];
            let SP = null;
            if (RP && (SP = RP[JP]), SP || (SP = PP[JP]), !SP) continue;
            this._gl.enableVertexAttribArray(sP), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[sP] = !0);
            const GP = SP.getBuffer();
            GP && (this._vertexAttribPointer(GP, sP, SP.getSize(), SP.type, SP.normalized, SP.byteStride, SP.byteOffset), SP.getIsInstanced() && (this._gl.vertexAttribDivisor(sP, SP.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(sP), this._currentInstanceBuffers.push(GP))))
          }
        }
      }
      recordVertexArrayObject(PP, JP, RP, AP) {
        const fP = this._gl.createVertexArray();
        if (!fP) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(fP), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(PP, RP, AP), this.bindIndexBuffer(JP), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), fP
      }
      bindVertexArrayObject(PP, JP) {
        this._cachedVertexArrayObject !== PP && (this._cachedVertexArrayObject = PP, this._gl.bindVertexArray(PP), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != JP && JP.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(PP, JP, RP, AP, fP) {
        if (this._cachedVertexBuffers !== PP || this._cachedEffectForVertexBuffers !== fP) {
          this._cachedVertexBuffers = PP, this._cachedEffectForVertexBuffers = fP;
          const JP = fP.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let sP = 0;
          for (let SP = 0; SP < JP; SP++)
            if (SP < RP.length) {
              const JP = fP.getAttributeLocation(SP);
              JP >= 0 && (this._gl.enableVertexAttribArray(JP), this._vertexAttribArraysEnabled[JP] = !0, this._vertexAttribPointer(PP, JP, RP[SP], this._gl.FLOAT, !1, AP, sP)), sP += 4 * RP[SP]
            }
        }
        this._bindIndexBufferWithCache(JP)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(PP, JP, RP, AP) {
        this._cachedVertexBuffers === PP && this._cachedEffectForVertexBuffers === RP || (this._cachedVertexBuffers = PP, this._cachedEffectForVertexBuffers = RP, this._bindVertexBuffersAttributes(PP, RP, AP)), this._bindIndexBufferWithCache(JP)
      }
      unbindInstanceAttributes() {
        let PP;
        for (let JP = 0, RP = this._currentInstanceLocations.length; JP < RP; JP++) {
          const RP = this._currentInstanceBuffers[JP];
          PP != RP && RP.references && (PP = RP, this.bindArrayBuffer(RP));
          const AP = this._currentInstanceLocations[JP];
          this._gl.vertexAttribDivisor(AP, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(PP) {
        this._gl.deleteVertexArray(PP)
      }
      _releaseBuffer(PP) {
        return PP.references--, 0 === PP.references && (this._deleteBuffer(PP), !0)
      }
      _deleteBuffer(PP) {
        this._gl.deleteBuffer(PP.underlyingResource)
      }
      updateAndBindInstancesBuffer(PP, JP, RP) {
        if (this.bindArrayBuffer(PP), JP && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, JP), void 0 !== RP[0].index) this.bindInstancesBuffer(PP, RP, !0);
        else
          for (let AP = 0; AP < 4; AP++) {
            const JP = RP[AP];
            this._vertexAttribArraysEnabled[JP] || (this._gl.enableVertexAttribArray(JP), this._vertexAttribArraysEnabled[JP] = !0), this._vertexAttribPointer(PP, JP, 4, this._gl.FLOAT, !1, 64, 16 * AP), this._gl.vertexAttribDivisor(JP, 1), this._currentInstanceLocations.push(JP), this._currentInstanceBuffers.push(PP)
          }
      }
      bindInstancesBuffer(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(PP);
        let AP = 0;
        if (RP)
          for (let fP = 0; fP < JP.length; fP++) {
            AP += 4 * JP[fP].attributeSize
          }
        for (let fP = 0; fP < JP.length; fP++) {
          const RP = JP[fP];
          void 0 === RP.index && (RP.index = this._currentEffect.getAttributeLocationByName(RP.attributeName)), RP.index < 0 || (this._vertexAttribArraysEnabled[RP.index] || (this._gl.enableVertexAttribArray(RP.index), this._vertexAttribArraysEnabled[RP.index] = !0), this._vertexAttribPointer(PP, RP.index, RP.attributeSize, RP.attributeType || this._gl.FLOAT, RP.normalized || !1, AP, RP.offset), this._gl.vertexAttribDivisor(RP.index, void 0 === RP.divisor ? 1 : RP.divisor), this._currentInstanceLocations.push(RP.index), this._currentInstanceBuffers.push(PP))
        }
      }
      disableInstanceAttributeByName(PP) {
        if (!this._currentEffect) return;
        const JP = this._currentEffect.getAttributeLocationByName(PP);
        this.disableInstanceAttribute(JP)
      }
      disableInstanceAttribute(PP) {
        let JP, RP = !1;
        for (; - 1 !== (JP = this._currentInstanceLocations.indexOf(PP));) this._currentInstanceLocations.splice(JP, 1), this._currentInstanceBuffers.splice(JP, 1), RP = !0;
        RP && (this._gl.vertexAttribDivisor(PP, 0), this.disableAttributeByIndex(PP))
      }
      disableAttributeByIndex(PP) {
        this._gl.disableVertexAttribArray(PP), this._vertexAttribArraysEnabled[PP] = !1, this._currentBufferPointers[PP].active = !1
      }
      draw(PP, JP, RP, AP) {
        this.drawElementsType(PP ? 0 : 1, JP, RP, AP)
      }
      drawPointClouds(PP, JP, RP) {
        this.drawArraysType(2, PP, JP, RP)
      }
      drawUnIndexed(PP, JP, RP, AP) {
        this.drawArraysType(PP ? 0 : 1, JP, RP, AP)
      }
      drawElementsType(PP, JP, RP, AP) {
        this.applyStates(), this._reportDrawCall();
        const fP = this._drawMode(PP),
          sP = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          SP = this._uintIndicesCurrentlySet ? 4 : 2;
        AP ? this._gl.drawElementsInstanced(fP, RP, sP, JP * SP, AP) : this._gl.drawElements(fP, RP, sP, JP * SP)
      }
      drawArraysType(PP, JP, RP, AP) {
        this.applyStates(), this._reportDrawCall();
        const fP = this._drawMode(PP);
        AP ? this._gl.drawArraysInstanced(fP, JP, RP, AP) : this._gl.drawArrays(fP, JP, RP)
      }
      _drawMode(PP) {
        switch (PP) {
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
      _releaseEffect(PP) {
        this._compiledEffects[PP._key] && delete this._compiledEffects[PP._key];
        const JP = PP.getPipelineContext();
        JP && this._deletePipelineContext(JP)
      }
      _deletePipelineContext(PP) {
        const JP = PP;
        JP && JP.program && (JP.program.__SPECTOR_rebuildProgram = null, (0, xP.n)(JP), this._gl && (this._currentProgram === JP.program && this._setProgram(null), this._gl.deleteProgram(JP.program)))
      }
      _getGlobalDefines(PP) {
        return (0, pP.l)(PP, this.isNDCHalfZRange, this.RGP, this.useExactSrgbConversions)
      }
      createEffect(PP, JP, RP, sP, SP, GP, lP, wP, IP) {
        let gP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          jP = arguments.length > 10 ? arguments[10] : void 0;
        const vP = "string" === typeof PP ? PP : PP.vertexToken || PP.vertexSource || PP.vertexElement || PP.vertex,
          yP = "string" === typeof PP ? PP : PP.fragmentToken || PP.fragmentSource || PP.fragmentElement || PP.fragment,
          zP = this._getGlobalDefines(),
          pP = void 0 !== JP.attributes;
        let xP = SP ?? JP.defines ?? "";
        zP && (xP += zP);
        const LP = vP + "+" + yP + "@" + xP;
        if (this._compiledEffects[LP]) {
          const PP = this._compiledEffects[LP];
          return lP && PP.isReady() && lP(PP), PP._refCount++, PP
        }
        this._gl && (0, fP.y)(this._gl);
        const HP = new AP.c(PP, JP, pP ? this : RP, sP, this, SP, GP, lP, wP, IP, LP, JP.shaderLanguage ?? gP, JP.extraInitializationsAsync ?? jP);
        return this._compiledEffects[LP] = HP, HP
      }
      _getShaderSource(PP) {
        return this._gl.getShaderSource(PP)
      }
      createRawShaderProgram(PP, JP, RP, AP) {
        let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const SP = (0, fP.y)(this._gl);
        return SP._contextWasLost = this._contextWasLost, SP.validateShaderPrograms = this.validateShaderPrograms, (0, fP.p)(PP, JP, RP, AP || this._gl, sP)
      }
      createShaderProgram(PP, JP, RP, AP, sP) {
        let SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const GP = (0, fP.y)(this._gl);
        return GP._contextWasLost = this._contextWasLost, GP.validateShaderPrograms = this.validateShaderPrograms, (0, fP.q)(PP, JP, RP, AP, sP || this._gl, SP)
      }
      inlineShaderCode(PP) {
        return PP
      }
      createPipelineContext(PP) {
        if (this._gl) {
          (0, fP.y)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const JP = (0, fP.m)(this._gl, PP);
        return JP.engine = this, JP
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(PP) {
        return (0, fP.e)(PP, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(PP, JP, RP, AP, sP, SP, GP, lP, wP, IP, gP) {
        const jP = (0, fP.y)(this._gl);
        return jP._contextWasLost = this._contextWasLost, jP.validateShaderPrograms = this.validateShaderPrograms, jP._createShaderProgramInjection = this._createShaderProgram.bind(this), jP.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), jP.createShaderProgramInjection = this.createShaderProgram.bind(this), jP.loadFileInjection = this._loadFile.bind(this), (0, fP.k)(PP, JP, RP, AP, sP, SP, GP, lP, wP, IP, gP)
      }
      _createShaderProgram(PP, JP, RP, AP) {
        let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, fP.b)(PP, JP, RP, AP, sP)
      }
      _isRenderingStateCompiled(PP) {
        return !this._isDisposed && (0, fP.i)(PP, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(PP, JP) {
        (0, fP.c)(PP, JP)
      }
      getUniforms(PP, JP) {
        const RP = new Array,
          AP = PP;
        for (let fP = 0; fP < JP.length; fP++) RP.push(this._gl.getUniformLocation(AP.program, JP[fP]));
        return RP
      }
      getAttributes(PP, JP) {
        const RP = [],
          AP = PP;
        for (let sP = 0; sP < JP.length; sP++) try {
          RP.push(this._gl.getAttribLocation(AP.program, JP[sP]))
        } catch (fP) {
          RP.push(-1)
        }
        return RP
      }
      enableEffect(PP) {
        (PP = null !== PP && (0, SP.d)(PP) ? PP.effect : PP) && PP !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(PP), this._currentEffect = PP, PP.onBind && PP.onBind(PP), PP._onBindObservable && PP._onBindObservable.notifyObservers(PP))
      }
      setInt(PP, JP) {
        return !!PP && (this._gl.uniform1i(PP, JP), !0)
      }
      setInt2(PP, JP, RP) {
        return !!PP && (this._gl.uniform2i(PP, JP, RP), !0)
      }
      setInt3(PP, JP, RP, AP) {
        return !!PP && (this._gl.uniform3i(PP, JP, RP, AP), !0)
      }
      setInt4(PP, JP, RP, AP, fP) {
        return !!PP && (this._gl.uniform4i(PP, JP, RP, AP, fP), !0)
      }
      setIntArray(PP, JP) {
        return !!PP && (this._gl.uniform1iv(PP, JP), !0)
      }
      setIntArray2(PP, JP) {
        return !(!PP || JP.length % 2 !== 0) && (this._gl.uniform2iv(PP, JP), !0)
      }
      setIntArray3(PP, JP) {
        return !(!PP || JP.length % 3 !== 0) && (this._gl.uniform3iv(PP, JP), !0)
      }
      setIntArray4(PP, JP) {
        return !(!PP || JP.length % 4 !== 0) && (this._gl.uniform4iv(PP, JP), !0)
      }
      setUInt(PP, JP) {
        return !!PP && (this._gl.uniform1ui(PP, JP), !0)
      }
      setUInt2(PP, JP, RP) {
        return !!PP && (this._gl.uniform2ui(PP, JP, RP), !0)
      }
      setUInt3(PP, JP, RP, AP) {
        return !!PP && (this._gl.uniform3ui(PP, JP, RP, AP), !0)
      }
      setUInt4(PP, JP, RP, AP, fP) {
        return !!PP && (this._gl.uniform4ui(PP, JP, RP, AP, fP), !0)
      }
      setUIntArray(PP, JP) {
        return !!PP && (this._gl.uniform1uiv(PP, JP), !0)
      }
      setUIntArray2(PP, JP) {
        return !(!PP || JP.length % 2 !== 0) && (this._gl.uniform2uiv(PP, JP), !0)
      }
      setUIntArray3(PP, JP) {
        return !(!PP || JP.length % 3 !== 0) && (this._gl.uniform3uiv(PP, JP), !0)
      }
      setUIntArray4(PP, JP) {
        return !(!PP || JP.length % 4 !== 0) && (this._gl.uniform4uiv(PP, JP), !0)
      }
      setArray(PP, JP) {
        return !!PP && (!(JP.length < 1) && (this._gl.uniform1fv(PP, JP), !0))
      }
      setArray2(PP, JP) {
        return !(!PP || JP.length % 2 !== 0) && (this._gl.uniform2fv(PP, JP), !0)
      }
      setArray3(PP, JP) {
        return !(!PP || JP.length % 3 !== 0) && (this._gl.uniform3fv(PP, JP), !0)
      }
      setArray4(PP, JP) {
        return !(!PP || JP.length % 4 !== 0) && (this._gl.uniform4fv(PP, JP), !0)
      }
      setMatrices(PP, JP) {
        return !!PP && (this._gl.uniformMatrix4fv(PP, !1, JP), !0)
      }
      setMatrix3x3(PP, JP) {
        return !!PP && (this._gl.uniformMatrix3fv(PP, !1, JP), !0)
      }
      setMatrix2x2(PP, JP) {
        return !!PP && (this._gl.uniformMatrix2fv(PP, !1, JP), !0)
      }
      setFloat(PP, JP) {
        return !!PP && (this._gl.uniform1f(PP, JP), !0)
      }
      setFloat2(PP, JP, RP) {
        return !!PP && (this._gl.uniform2f(PP, JP, RP), !0)
      }
      setFloat3(PP, JP, RP, AP) {
        return !!PP && (this._gl.uniform3f(PP, JP, RP, AP), !0)
      }
      setFloat4(PP, JP, RP, AP, fP) {
        return !!PP && (this._gl.uniform4f(PP, JP, RP, AP, fP), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const PP = this._colorWrite;
          this._gl.colorMask(PP, PP, PP, PP)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(PP) {
        this.preventCacheWipeBetweenFrames && !PP || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), PP && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(PP, JP) {
        const RP = this._gl;
        let AP = RP.NEAREST,
          fP = RP.NEAREST,
          sP = !1;
        switch (PP) {
          case 11:
            AP = RP.LINEAR, fP = JP ? RP.LINEAR_MIPMAP_NEAREST : RP.LINEAR;
            break;
          case 3:
            AP = RP.LINEAR, sP = !0, fP = JP ? RP.LINEAR_MIPMAP_LINEAR : RP.LINEAR;
            break;
          case 8:
            sP = !0, AP = RP.NEAREST, fP = JP ? RP.NEAREST_MIPMAP_LINEAR : RP.NEAREST;
            break;
          case 4:
            AP = RP.NEAREST, fP = JP ? RP.NEAREST_MIPMAP_NEAREST : RP.NEAREST;
            break;
          case 5:
            AP = RP.NEAREST, fP = JP ? RP.LINEAR_MIPMAP_NEAREST : RP.LINEAR;
            break;
          case 6:
            sP = !0, AP = RP.NEAREST, fP = JP ? RP.LINEAR_MIPMAP_LINEAR : RP.LINEAR;
            break;
          case 7:
            AP = RP.NEAREST, fP = RP.LINEAR;
            break;
          case 1:
            AP = RP.NEAREST, fP = RP.NEAREST;
            break;
          case 9:
            AP = RP.LINEAR, fP = JP ? RP.NEAREST_MIPMAP_NEAREST : RP.NEAREST;
            break;
          case 10:
            sP = !0, AP = RP.LINEAR, fP = JP ? RP.NEAREST_MIPMAP_LINEAR : RP.NEAREST;
            break;
          case 2:
            AP = RP.LINEAR, fP = RP.LINEAR;
            break;
          case 12:
            AP = RP.LINEAR, fP = RP.NEAREST
        }
        return {
          min: fP,
          mag: AP,
          hasMipMaps: sP
        }
      }
      _createTexture() {
        const PP = this._gl.createTexture();
        if (!PP) throw new Error("Unable to create texture");
        return PP
      }
      _createHardwareTexture() {
        return new yP.b(this._createTexture(), this._gl)
      }
      _createInternalTexture(PP, JP) {
        let RP, AP, fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sP = !1,
          SP = 0,
          lP = 3,
          wP = 5,
          IP = !1,
          gP = 1,
          jP = !1,
          vP = 0,
          yP = !1;
        void 0 !== JP && "object" === typeof JP ? (RP = !!JP.generateMipMaps, sP = !!JP.createMipMaps, SP = void 0 === JP.type ? 0 : JP.type, lP = void 0 === JP.samplingMode ? 3 : JP.samplingMode, wP = void 0 === JP.format ? 5 : JP.format, IP = void 0 !== JP.useSRGBBuffer && JP.useSRGBBuffer, gP = JP.samples ?? 1, AP = JP.label, jP = !!JP.createMSAATexture, vP = JP.comparisonFunction || 0, yP = !!JP.isCube) : RP = !!JP, IP && (IP = this._caps.supportSRGBBuffers && (this.Zz > 1 || this.isWebGPU)), (1 !== SP || this._caps.textureFloatLinearFiltering) && (2 !== SP || this._caps.textureHalfFloatLinearFiltering) || (lP = 1), 1 !== SP || this._caps.textureFloat || (SP = 0, GP.e.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const pP = (0, LP.c)(wP),
          xP = (0, LP.b)(wP),
          HP = this._gl,
          ZP = new zP.d(this, fP),
          nP = PP.width || PP,
          DP = PP.height || PP,
          TP = PP.depth || 0,
          hP = PP.layers || 0,
          aP = this._getSamplingParameters(lP, (RP || sP) && !pP),
          YP = 0 !== hP ? HP.TEXTURE_2D_ARRAY : 0 !== TP ? HP.TEXTURE_3D : yP ? HP.TEXTURE_CUBE_MAP : HP.TEXTURE_2D,
          iP = pP ? this._getInternalFormatFromDepthTextureFormat(wP, !0, xP) : this._getRGBABufferInternalSizedFormat(SP, wP, IP),
          WP = pP ? xP ? HP.DEPTH_STENCIL : HP.DEPTH_COMPONENT : this._getInternalFormat(wP),
          mP = pP ? this._getWebGLTextureTypeFromDepthTextureFormat(wP) : this._getWebGLTextureType(SP);
        if (this._bindTextureDirectly(YP, ZP), 0 !== hP) ZP.is2DArray = !0, HP.texImage3D(YP, 0, iP, nP, DP, hP, 0, WP, mP, null);
        else if (0 !== TP) ZP.is3D = !0, HP.texImage3D(YP, 0, iP, nP, DP, TP, 0, WP, mP, null);
        else if (yP) {
          ZP.isCube = !0;
          for (let PP = 0; PP < 6; PP++) HP.texImage2D(HP.TEXTURE_CUBE_MAP_POSITIVE_X + PP, 0, iP, nP, DP, 0, WP, mP, null)
        } else HP.texImage2D(YP, 0, iP, nP, DP, 0, WP, mP, null);
        if (HP.texParameteri(YP, HP.TEXTURE_MAG_FILTER, aP.mag), HP.texParameteri(YP, HP.TEXTURE_MIN_FILTER, aP.min), HP.texParameteri(YP, HP.TEXTURE_WRAP_S, HP.CLAMP_TO_EDGE), HP.texParameteri(YP, HP.TEXTURE_WRAP_T, HP.CLAMP_TO_EDGE), pP && this.Zz > 1 && (0 === vP ? (HP.texParameteri(YP, HP.TEXTURE_COMPARE_FUNC, 515), HP.texParameteri(YP, HP.TEXTURE_COMPARE_MODE, HP.NONE)) : (HP.texParameteri(YP, HP.TEXTURE_COMPARE_FUNC, vP), HP.texParameteri(YP, HP.TEXTURE_COMPARE_MODE, HP.COMPARE_REF_TO_TEXTURE))), (RP || sP) && this._gl.generateMipmap(YP), this._bindTextureDirectly(YP, null), ZP._useSRGBBuffer = IP, ZP.baseWidth = nP, ZP.baseHeight = DP, ZP.width = nP, ZP.height = DP, ZP.depth = hP || TP, ZP.isReady = !0, ZP.samples = gP, ZP.generateMipMaps = RP, ZP.samplingMode = lP, ZP.type = SP, ZP.format = wP, ZP.label = AP, ZP.comparisonFunction = vP, this._internalTexturesCache.push(ZP), jP) {
          let PP;
          if (PP = (0, LP.c)(ZP.format) ? this._setupFramebufferDepthAttachments((0, LP.b)(ZP.format), 19 !== ZP.format, ZP.width, ZP.height, gP, ZP.format, !0) : this._createRenderBuffer(ZP.width, ZP.height, gP, -1, this._getRGBABufferInternalSizedFormat(ZP.type, ZP.format, ZP._useSRGBBuffer), -1), !PP) throw new Error("Unable to create render buffer");
          ZP._autoMSAAManagement = !0;
          let JP = ZP._hardwareTexture;
          JP || (JP = ZP._hardwareTexture = this._createHardwareTexture()), JP.addMSAARenderBuffer(PP)
        }
        return ZP
      }
      _getUseSRGBBuffer(PP, JP) {
        return PP && this._caps.supportSRGBBuffers && (this.Zz > 1 || JP)
      }
      createTexture(PP, JP, RP, AP) {
        var fP = this;
        let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          GP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          lP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          wP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          IP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          gP = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          jP = arguments.length > 11 ? arguments[11] : void 0,
          vP = arguments.length > 12 ? arguments[12] : void 0,
          yP = arguments.length > 13 ? arguments[13] : void 0,
          pP = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(PP, JP, RP, AP, sP, SP, GP, (function() {
          for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
          return fP._prepareWebGLTexture(...JP, IP)
        }), ((PP, JP, RP, fP, sP, SP) => {
          const GP = this._gl,
            lP = RP.width === PP && RP.height === JP;
          sP._creationFlags = yP ?? 0;
          const wP = this._getTexImageParametersForCreateTexture(sP.format, sP._useSRGBBuffer);
          if (lP) return GP.texImage2D(GP.TEXTURE_2D, 0, wP.internalFormat, wP.format, wP.type, RP), !1;
          const IP = this._caps.maxTextureSize;
          if (RP.width > IP || RP.height > IP || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = PP, this._workingCanvas.height = JP, this._workingContext.drawImage(RP, 0, 0, RP.width, RP.height, 0, 0, PP, JP), GP.texImage2D(GP.TEXTURE_2D, 0, wP.internalFormat, wP.format, wP.type, this._workingCanvas), sP.width = PP, sP.height = JP, !1);
          {
            const PP = new zP.d(this, 2);
            this._bindTextureDirectly(GP.TEXTURE_2D, PP, !0), GP.texImage2D(GP.TEXTURE_2D, 0, wP.internalFormat, wP.format, wP.type, RP), this._rescaleTexture(PP, sP, AP, wP.format, (() => {
              this._releaseTexture(PP), this._bindTextureDirectly(GP.TEXTURE_2D, sP, !0), SP()
            }))
          }
          return !0
        }), lP, wP, IP, gP, jP, vP, pP)
      }
      _getTexImageParametersForCreateTexture(PP, JP) {
        let RP, AP;
        return 1 === this.Zz ? (RP = this._getInternalFormat(PP, JP), AP = RP) : (RP = this._getInternalFormat(PP, !1), AP = this._getRGBABufferInternalSizedFormat(0, PP, JP)), {
          internalFormat: AP,
          format: RP,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(PP, JP, RP, AP, fP) {}
      _unpackFlipY(PP) {
        this._unpackFlipYCached !== PP && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, PP ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = PP))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(PP) {
        return PP.isCube ? this._gl.TEXTURE_CUBE_MAP : PP.is3D ? this._gl.TEXTURE_3D : PP.is2DArray || PP.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = this._getTextureTarget(JP),
          fP = this._getSamplingParameters(PP, JP.useMipMaps || RP);
        this._setTextureParameterInteger(AP, this._gl.TEXTURE_MAG_FILTER, fP.mag, JP), this._setTextureParameterInteger(AP, this._gl.TEXTURE_MIN_FILTER, fP.min), RP && fP.hasMipMaps && (JP.generateMipMaps = !0, this._gl.generateMipmap(AP)), this._bindTextureDirectly(AP, null), JP.samplingMode = PP
      }
      updateTextureDimensions(PP, JP, RP) {}
      updateTextureWrappingMode(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const fP = this._getTextureTarget(PP);
        null !== JP && (this._setTextureParameterInteger(fP, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(JP), PP), PP._cachedWrapU = JP), null !== RP && (this._setTextureParameterInteger(fP, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(RP), PP), PP._cachedWrapV = RP), (PP.is2DArray || PP.is3D) && null !== AP && (this._setTextureParameterInteger(fP, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(AP), PP), PP._cachedWrapR = AP), this._bindTextureDirectly(fP, null)
      }
      _uploadCompressedDataToTextureDirectly(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const GP = this._gl;
        let lP = GP.TEXTURE_2D;
        if (PP.isCube && (lP = GP.TEXTURE_CUBE_MAP_POSITIVE_X + sP), PP._useSRGBBuffer) switch (JP) {
          case 37492:
          case 36196:
            this._caps.etc2 ? JP = GP.COMPRESSED_SRGB8_ETC2 : PP._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? JP = GP.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : PP._useSRGBBuffer = !1;
            break;
          case 36492:
            JP = GP.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            JP = GP.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? JP = GP.COMPRESSED_SRGB_S3TC_DXT1_EXT : PP._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? JP = GP.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : PP._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? JP = GP.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : PP._useSRGBBuffer = !1;
            break;
          default:
            PP._useSRGBBuffer = !1
        }
        if (PP.generateMipMaps) {
          const sP = PP._hardwareTexture;
          sP.memoryAllocated || (GP.texStorage2D(PP.isCube ? GP.TEXTURE_CUBE_MAP : GP.TEXTURE_2D, Math.floor(Math.log2(Math.max(RP, AP))) + 1, JP, PP.width, PP.height), sP.memoryAllocated = !0), this._gl.compressedTexSubImage2D(lP, SP, 0, 0, RP, AP, JP, fP)
        } else this._gl.compressedTexImage2D(lP, SP, JP, RP, AP, 0, fP)
      }
      _uploadDataToTextureDirectly(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fP = arguments.length > 4 ? arguments[4] : void 0,
          sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const SP = this._gl,
          GP = this._getWebGLTextureType(PP.type),
          lP = this._getInternalFormat(PP.format),
          wP = void 0 === fP ? this._getRGBABufferInternalSizedFormat(PP.type, PP.format, PP._useSRGBBuffer) : this._getInternalFormat(fP, PP._useSRGBBuffer);
        this._unpackFlipY(PP.invertY);
        let IP = SP.TEXTURE_2D;
        PP.isCube && (IP = SP.TEXTURE_CUBE_MAP_POSITIVE_X + RP);
        const gP = Math.round(Math.log(PP.width) * Math.LOG2E),
          jP = Math.round(Math.log(PP.height) * Math.LOG2E),
          vP = sP ? PP.width : Math.pow(2, Math.max(gP - AP, 0)),
          yP = sP ? PP.height : Math.pow(2, Math.max(jP - AP, 0));
        SP.texImage2D(IP, AP, wP, vP, yP, 0, lP, GP, JP)
      }
      updateTextureData(PP, JP, RP, AP, fP, sP) {
        let SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const wP = this._gl,
          IP = this._getWebGLTextureType(PP.type),
          gP = this._getInternalFormat(PP.format);
        this._unpackFlipY(PP.invertY);
        let jP = wP.TEXTURE_2D,
          vP = wP.TEXTURE_2D;
        PP.isCube && (vP = wP.TEXTURE_CUBE_MAP_POSITIVE_X + SP, jP = wP.TEXTURE_CUBE_MAP), this._bindTextureDirectly(jP, PP, !0), wP.texSubImage2D(vP, GP, RP, AP, fP, sP, gP, IP, JP), lP && this._gl.generateMipmap(vP), this._bindTextureDirectly(jP, null)
      }
      _uploadArrayBufferViewToTexture(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const fP = this._gl,
          sP = PP.isCube ? fP.TEXTURE_CUBE_MAP : fP.TEXTURE_2D;
        this._bindTextureDirectly(sP, PP, !0), this._uploadDataToTextureDirectly(PP, JP, RP, AP), this._bindTextureDirectly(sP, null, !0)
      }
      _prepareWebGLTextureContinuation(PP, JP, RP, AP, fP) {
        const sP = this._gl;
        if (!sP) return;
        const SP = this._getSamplingParameters(fP, !RP);
        sP.texParameteri(sP.TEXTURE_2D, sP.TEXTURE_MAG_FILTER, SP.mag), sP.texParameteri(sP.TEXTURE_2D, sP.TEXTURE_MIN_FILTER, SP.min), RP || AP || sP.generateMipmap(sP.TEXTURE_2D), this._bindTextureDirectly(sP.TEXTURE_2D, null), JP && JP.removePendingData(PP), PP.onLoadedObservable.notifyObservers(PP), PP.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
        const IP = this.getCaps().maxTextureSize,
          gP = Math.min(IP, this.needPOTTextures ? (0, vP.i)(AP.width, IP) : AP.width),
          jP = Math.min(IP, this.needPOTTextures ? (0, vP.i)(AP.height, IP) : AP.height),
          yP = this._gl;
        yP && (PP._hardwareTexture ? (this._bindTextureDirectly(yP.TEXTURE_2D, PP, !0), this._unpackFlipY(void 0 === fP || !!fP), PP.baseWidth = AP.width, PP.baseHeight = AP.height, PP.width = gP, PP.height = jP, PP.isReady = !0, PP.type = -1 !== PP.type ? PP.type : 0, PP.format = -1 !== PP.format ? PP.format : wP ?? (".jpg" !== JP || PP._useSRGBBuffer ? 5 : 4), GP(gP, jP, AP, JP, PP, (() => {
          this._prepareWebGLTextureContinuation(PP, RP, sP, SP, lP)
        })) || this._prepareWebGLTextureContinuation(PP, RP, sP, SP, lP)) : RP && RP.removePendingData(PP))
      }
      _getInternalFormatFromDepthTextureFormat(PP, JP, RP) {
        const AP = this._gl;
        if (!JP) return AP.STENCIL_INDEX8;
        let fP = RP ? AP.DEPTH_STENCIL : AP.DEPTH_COMPONENT;
        return this.Zz > 1 ? 15 === PP ? fP = AP.DEPTH_COMPONENT16 : 16 === PP ? fP = AP.DEPTH_COMPONENT24 : 17 === PP || 13 === PP ? fP = RP ? AP.DEPTH24_STENCIL8 : AP.DEPTH_COMPONENT24 : 14 === PP ? fP = AP.DEPTH_COMPONENT32F : 18 === PP && (fP = RP ? AP.DEPTH32F_STENCIL8 : AP.DEPTH_COMPONENT32F) : fP = AP.DEPTH_COMPONENT16, fP
      }
      _getWebGLTextureTypeFromDepthTextureFormat(PP) {
        const JP = this._gl;
        let RP = JP.UNSIGNED_INT;
        return 15 === PP ? RP = JP.UNSIGNED_SHORT : 17 === PP || 13 === PP ? RP = JP.UNSIGNED_INT_24_8 : 14 === PP ? RP = JP.FLOAT : 18 === PP ? RP = JP.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === PP && (RP = JP.UNSIGNED_BYTE), RP
      }
      _setupFramebufferDepthAttachments(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          sP = arguments.length > 5 ? arguments[5] : void 0,
          SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const GP = this._gl;
        sP = sP ?? (PP ? 13 : 14);
        const lP = this._getInternalFormatFromDepthTextureFormat(sP, JP, PP);
        return PP && JP ? this._createRenderBuffer(RP, AP, fP, GP.DEPTH_STENCIL, lP, SP ? -1 : GP.DEPTH_STENCIL_ATTACHMENT) : JP ? this._createRenderBuffer(RP, AP, fP, lP, lP, SP ? -1 : GP.DEPTH_ATTACHMENT) : PP ? this._createRenderBuffer(RP, AP, fP, lP, lP, SP ? -1 : GP.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(PP, JP, RP, AP, fP, sP) {
        let SP = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const GP = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(GP, PP, JP, RP, AP, fP, sP, SP)
      }
      _updateRenderBuffer(PP, JP, RP, AP, fP, sP, SP) {
        let GP = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const lP = this._gl;
        return lP.bindRenderbuffer(lP.RENDERBUFFER, PP), AP > 1 && lP.renderbufferStorageMultisample ? lP.renderbufferStorageMultisample(lP.RENDERBUFFER, AP, sP, JP, RP) : lP.renderbufferStorage(lP.RENDERBUFFER, fP, JP, RP), -1 !== SP && lP.framebufferRenderbuffer(lP.FRAMEBUFFER, SP, lP.RENDERBUFFER, PP), GP && lP.bindRenderbuffer(lP.RENDERBUFFER, null), PP
      }
      _releaseTexture(PP) {
        this._deleteTexture(PP._hardwareTexture), this.unbindAllTextures();
        const JP = this._internalTexturesCache.indexOf(PP); - 1 !== JP && this._internalTexturesCache.splice(JP, 1), PP._lodTextureHigh && PP._lodTextureHigh.dispose(), PP._lodTextureMid && PP._lodTextureMid.dispose(), PP._lodTextureLow && PP._lodTextureLow.dispose(), PP._irradianceTexture && PP._irradianceTexture.dispose()
      }
      _deleteTexture(PP) {
        PP?.release()
      }
      _setProgram(PP) {
        this._currentProgram !== PP && ((0, fP.l)(PP, this._gl), this._currentProgram = PP)
      }
      bindSamplers(PP) {
        const JP = PP.getPipelineContext();
        this._setProgram(JP.program);
        const RP = PP.getSamplers();
        for (let AP = 0; AP < RP.length; AP++) {
          const JP = PP.getUniform(RP[AP]);
          JP && (this._boundUniforms[AP] = JP)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fP = !1;
        const sP = JP && JP._associatedChannel > -1;
        RP && sP && (this._activeChannel = JP._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== JP || AP) {
          if (this._activateCurrentTexture(), JP && JP.isMultiview) throw GP.e.Error(["_bindTextureDirectly called with a multiview texture!", PP, JP]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(PP, JP?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = JP, JP && (JP._associatedChannel = this._activeChannel)
        } else RP && (fP = !0, this._activateCurrentTexture());
        return sP && !RP && this._bindSamplerUniformToChannel(JP._associatedChannel, this._activeChannel), fP
      }
      _bindTexture(PP, JP, RP) {
        if (void 0 === PP) return;
        JP && (JP._associatedChannel = PP), this._activeChannel = PP;
        const AP = JP ? this._getTextureTarget(JP) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(AP, JP)
      }
      unbindAllTextures() {
        for (let PP = 0; PP < this._maxSimultaneousTextures; PP++) this._activeChannel = PP, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Zz > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(PP, JP, RP, AP) {
        void 0 !== PP && (JP && (this._boundUniforms[PP] = JP), this._setTexture(PP, RP))
      }
      _bindSamplerUniformToChannel(PP, JP) {
        const RP = this._boundUniforms[PP];
        RP && RP._currentState !== JP && (this._gl.uniform1i(RP, JP), RP._currentState = JP)
      }
      _getTextureWrapMode(PP) {
        switch (PP) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(PP, JP) {
        let RP, AP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!JP) return null != this._boundTexturesCache[PP] && (this._activeChannel = PP, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Zz > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (JP.video) {
          this._activeChannel = PP;
          const RP = JP.getInternalTexture();
          RP && (RP._associatedChannel = PP), JP.update()
        } else if (4 === JP.delayLoadState) return JP.delayLoad(), !1;
        RP = fP ? JP.depthStencilTexture : JP.isReady() ? JP.getInternalTexture() : JP.isCube ? this.emptyCubeTexture : JP.is3D ? this.emptyTexture3D : JP.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !AP && RP && (RP._associatedChannel = PP);
        let sP = !0;
        this._boundTexturesCache[PP] === RP && (AP || this._bindSamplerUniformToChannel(RP._associatedChannel, PP), sP = !1), this._activeChannel = PP;
        const SP = this._getTextureTarget(RP);
        if (sP && this._bindTextureDirectly(SP, RP, AP), RP && !RP.isMultiview) {
          if (RP.isCube && RP._cachedCoordinatesMode !== JP.coordinatesMode) {
            RP._cachedCoordinatesMode = JP.coordinatesMode;
            const PP = 3 !== JP.coordinatesMode && 5 !== JP.coordinatesMode ? 1 : 0;
            JP.wrapU = PP, JP.wrapV = PP
          }
          RP._cachedWrapU !== JP.wrapU && (RP._cachedWrapU = JP.wrapU, this._setTextureParameterInteger(SP, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(JP.wrapU), RP)), RP._cachedWrapV !== JP.wrapV && (RP._cachedWrapV = JP.wrapV, this._setTextureParameterInteger(SP, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(JP.wrapV), RP)), RP.is3D && RP._cachedWrapR !== JP.wrapR && (RP._cachedWrapR = JP.wrapR, this._setTextureParameterInteger(SP, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(JP.wrapR), RP)), this._setAnisotropicLevel(SP, RP, JP.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(PP, JP, RP, AP) {
        if (void 0 !== PP && JP) {
          this._textureUnits && this._textureUnits.length === RP.length || (this._textureUnits = new Int32Array(RP.length));
          for (let JP = 0; JP < RP.length; JP++) {
            const AP = RP[JP].getInternalTexture();
            AP ? (this._textureUnits[JP] = PP + JP, AP._associatedChannel = PP + JP) : this._textureUnits[JP] = -1
          }
          this._gl.uniform1iv(JP, this._textureUnits);
          for (let PP = 0; PP < RP.length; PP++) this._setTexture(this._textureUnits[PP], RP[PP], !0)
        }
      }
      _setAnisotropicLevel(PP, JP, RP) {
        const AP = this._caps.textureAnisotropicFilterExtension;
        11 !== JP.samplingMode && 3 !== JP.samplingMode && 2 !== JP.samplingMode && (RP = 1), AP && JP._cachedAnisotropicFilteringLevel !== RP && (this._setTextureParameterFloat(PP, AP.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(RP, this._caps.maxAnisotropy), JP), JP._cachedAnisotropicFilteringLevel = RP)
      }
      _setTextureParameterFloat(PP, JP, RP, AP) {
        this._bindTextureDirectly(PP, AP, !0, !0), this._gl.texParameterf(PP, JP, RP)
      }
      _setTextureParameterInteger(PP, JP, RP, AP) {
        AP && this._bindTextureDirectly(PP, AP, !0, !0), this._gl.texParameteri(PP, JP, RP)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let PP = 0; PP < this._caps.maxVertexAttribs; PP++) this.disableAttributeByIndex(PP)
        } else
          for (let PP = 0, JP = this._vertexAttribArraysEnabled.length; PP < JP; PP++) PP >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[PP] || this.disableAttributeByIndex(PP)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, lP.i)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, fP.u)(this._gl)
      }
      attachContextLostEvent(PP) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", PP, !1)
      }
      attachContextRestoredEvent(PP) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", PP, !1)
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
      _canRenderToFramebuffer(PP) {
        const JP = this._gl;
        for (; JP.getError() !== JP.NO_ERROR;);
        let RP = !0;
        const AP = JP.createTexture();
        JP.bindTexture(JP.TEXTURE_2D, AP), JP.texImage2D(JP.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(PP), 1, 1, 0, JP.RGBA, this._getWebGLTextureType(PP), null), JP.texParameteri(JP.TEXTURE_2D, JP.TEXTURE_MIN_FILTER, JP.NEAREST), JP.texParameteri(JP.TEXTURE_2D, JP.TEXTURE_MAG_FILTER, JP.NEAREST);
        const fP = JP.createFramebuffer();
        JP.bindFramebuffer(JP.FRAMEBUFFER, fP), JP.framebufferTexture2D(JP.FRAMEBUFFER, JP.COLOR_ATTACHMENT0, JP.TEXTURE_2D, AP, 0);
        const sP = JP.checkFramebufferStatus(JP.FRAMEBUFFER);
        if (RP = RP && sP === JP.FRAMEBUFFER_COMPLETE, RP = RP && JP.getError() === JP.NO_ERROR, RP && (JP.clear(JP.COLOR_BUFFER_BIT), RP = RP && JP.getError() === JP.NO_ERROR), RP) {
          JP.bindFramebuffer(JP.FRAMEBUFFER, null);
          const PP = JP.RGBA,
            AP = JP.UNSIGNED_BYTE,
            fP = new Uint8Array(4);
          JP.readPixels(0, 0, 1, 1, PP, AP, fP), RP = RP && JP.getError() === JP.NO_ERROR
        }
        for (JP.deleteTexture(AP), JP.deleteFramebuffer(fP), JP.bindFramebuffer(JP.FRAMEBUFFER, null); !RP && JP.getError() !== JP.NO_ERROR;);
        return RP
      }
      _getWebGLTextureType(PP) {
        if (1 === this._webGLVersion) {
          switch (PP) {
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
        switch (PP) {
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
      _getInternalFormat(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = JP ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (PP) {
          case 0:
            RP = this._gl.ALPHA;
            break;
          case 1:
            RP = this._gl.LUMINANCE;
            break;
          case 2:
            RP = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            RP = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            RP = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            RP = JP ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            RP = JP ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (PP) {
          case 8:
            RP = this._gl.RED_INTEGER;
            break;
          case 9:
            RP = this._gl.RG_INTEGER;
            break;
          case 10:
            RP = this._gl.RGB_INTEGER;
            break;
          case 11:
            RP = this._gl.RGBA_INTEGER
        }
        return RP
      }
      _getRGBABufferInternalSizedFormat(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== JP) switch (JP) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return RP ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (PP) {
          case 3:
            switch (JP) {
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
            switch (JP) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return RP ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return RP ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (JP) {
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
            switch (JP) {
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
            switch (JP) {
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
            switch (JP) {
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
            switch (JP) {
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
            switch (JP) {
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
            switch (JP) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return RP ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(PP, JP, RP, AP) {
        let fP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const lP = fP ? 4 : 3,
          wP = fP ? this._gl.RGBA : this._gl.RGB,
          IP = RP * AP * lP;
        if (SP) {
          if (SP.length < IP) return GP.e.Error(`Data buffer is too small to store the read pixels (${SP.length} should be more than ${IP})`), Promise.resolve(SP)
        } else SP = new Uint8Array(IP);
        return sP && this.flushFramebuffer(), this._gl.readPixels(PP, JP, RP, AP, wP, this._gl.UNSIGNED_BYTE, SP), Promise.resolve(SP)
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
          const PP = sP.d._CreateCanvas(1, 1),
            JP = PP.getContext("webgl") || PP.getContext("experimental-webgl");
          this._IsSupported = null != JP && !!globalThis.WebGLRenderingContext
        } catch (PP) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const PP = sP.d._CreateCanvas(1, 1),
            JP = PP.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || PP.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !JP
        } catch (PP) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    nP._TempClearColorUint32 = new Uint32Array(4), nP._TempClearColorInt32 = new Int32Array(4), nP._TempClearColorFloat32 = new Float32Array(4), nP.ExceptionList = [{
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
    }], nP._ConcatenateShader = pP.h, nP._IsSupported = null, nP._HasMajorPerformanceCaveat = null
  },
  44740: (PP, JP, RP) => {
    var AP;
    RP.d(JP, {
        c: () => fP
      }),
      function(PP) {
        PP[PP.PointerMove = 0] = "PointerMove", PP[PP.PointerDown = 1] = "PointerDown", PP[PP.PointerUp = 2] = "PointerUp"
      }(AP || (AP = {}));
    class fP {}
    fP.DOM_DELTA_PIXEL = 0, fP.DOM_DELTA_LINE = 1, fP.DOM_DELTA_PAGE = 2
  },
  44731: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      h: () => sP,
      j: () => fP
    });
    class AP {}
    AP.KEYDOWN = 1, AP.KEYUP = 2;
    class fP {
      constructor(PP, JP) {
        this.type = PP, this.event = JP
      }
    }
    class sP extends fP {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(PP) {
        this.skipOnKeyboardObservable = PP
      }
      constructor(PP, JP) {
        super(PP, JP), this.type = PP, this.event = JP, this.skipOnKeyboardObservable = !1
      }
    }
  },
  44722: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      f: () => SP,
      j: () => GP
    });
    var AP = RP(40968);
    class fP {}
    fP.POINTERDOWN = 1, fP.POINTERUP = 2, fP.POINTERMOVE = 4, fP.POINTERWHEEL = 8, fP.POINTERPICK = 16, fP.POINTERTAP = 32, fP.POINTERDOUBLETAP = 64;
    class sP {
      constructor(PP, JP) {
        this.type = PP, this.event = JP
      }
    }
    class SP extends sP {
      constructor(PP, JP, RP, fP) {
        super(PP, JP), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new AP.o(RP, fP)
      }
    }
    class GP extends sP {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(PP, JP), this._pickInfo = RP, this._inputManager = AP
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  44748: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {
      static CompareLightsPriority(PP, JP) {
        return PP.shadowEnabled !== JP.shadowEnabled ? (JP.shadowEnabled ? 1 : 0) - (PP.shadowEnabled ? 1 : 0) : JP.renderPriority - PP.renderPriority
      }
    }
    AP.FALLOFF_DEFAULT = 0, AP.FALLOFF_PHYSICAL = 1, AP.FALLOFF_GLTF = 2, AP.FALLOFF_STANDARD = 3, AP.LIGHTMAP_DEFAULT = 0, AP.LIGHTMAP_SPECULAR = 1, AP.LIGHTMAP_SHADOWSONLY = 2, AP.INTENSITYMODE_AUTOMATIC = 0, AP.INTENSITYMODE_LUMINOUSPOWER = 1, AP.INTENSITYMODE_LUMINOUSINTENSITY = 2, AP.INTENSITYMODE_ILLUMINANCE = 3, AP.INTENSITYMODE_LUMINANCE = 4, AP.LIGHTTYPEID_POINTLIGHT = 0, AP.LIGHTTYPEID_DIRECTIONALLIGHT = 1, AP.LIGHTTYPEID_SPOTLIGHT = 2, AP.LIGHTTYPEID_HEMISPHERICLIGHT = 3, AP.LIGHTTYPEID_RECT_AREALIGHT = 4, AP.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  44389: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP, fP = RP(40997),
      sP = RP(44393);
    ! function(PP) {
      PP[PP.Unknown = 0] = "Unknown", PP[PP.Url = 1] = "Url", PP[PP.Temp = 2] = "Temp", PP[PP.Raw = 3] = "Raw", PP[PP.Dynamic = 4] = "Dynamic", PP[PP.RenderTarget = 5] = "RenderTarget", PP[PP.MultiRenderTarget = 6] = "MultiRenderTarget", PP[PP.Cube = 7] = "Cube", PP[PP.CubeRaw = 8] = "CubeRaw", PP[PP.CubePrefiltered = 9] = "CubePrefiltered", PP[PP.Raw3D = 10] = "Raw3D", PP[PP.Raw2DArray = 11] = "Raw2DArray", PP[PP.DepthStencil = 12] = "DepthStencil", PP[PP.CubeRawRGBD = 13] = "CubeRawRGBD", PP[PP.Depth = 14] = "Depth", PP[PP.External = 15] = "External"
    }(AP || (AP = {}));
    class SP extends sP.e {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(PP) {
        this._useMipMaps = PP
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(PP) {
        this._uniqueId = PP
      }
      Ky() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new fP.b, this.onErrorObservable = new fP.b, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = PP, this._source = JP, this._uniqueId = SP._Counter++, RP || (this._hardwareTexture = PP._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, PP, JP, RP), this.width = PP, this.height = JP, this.depth = RP, this.baseWidth = PP, this.baseHeight = JP, this.baseDepth = RP, this._size = PP * JP * RP
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const PP = this.onRebuildCallback(this),
            JP = JP => {
              JP._swapAndDie(this, !1), this.isReady = PP.isReady
            };
          return void(PP.isAsync ? PP.proxy.then(JP) : JP(PP.proxy))
        }
        let PP;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(PP = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (PP => {
              PP._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (PP = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), PP._swapAndDie(this, !1), this._bufferViewArray)
              for (let PP = 0; PP < this._bufferViewArray.length; PP++) {
                const JP = this._bufferViewArray[PP];
                JP && this._engine.updateRawTexture(this, JP, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, PP)
              }
            this.isReady = !0;
            break;
          case 10:
            PP = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), PP._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (PP = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), PP._swapAndDie(this, !1), this._bufferViewArray)
              for (let PP = 0; PP < this._bufferViewArray.length; PP++) {
                const JP = this._bufferViewArray[PP];
                JP && this._engine.updateRawTexture2DArray(this, JP, this.format, this.invertY, this._compression, this.type, PP)
              }
            this.isReady = !0;
            break;
          case 4:
            PP = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), PP._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(PP = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              PP._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            PP = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), PP._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return PP = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (PP => {
              PP && PP._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(PP._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(PP._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), PP._hardwareTexture = this._hardwareTexture, PP._setUniqueId(SP._Counter++), JP && (PP._isRGBD = this._isRGBD), this._lodTextureHigh && (PP._lodTextureHigh && PP._lodTextureHigh.dispose(), PP._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (PP._lodTextureMid && PP._lodTextureMid.dispose(), PP._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (PP._lodTextureLow && PP._lodTextureLow.dispose(), PP._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (PP._irradianceTexture && PP._irradianceTexture.dispose(), PP._irradianceTexture = this._irradianceTexture);
        const RP = this._engine.getLoadedTexturesCache();
        let AP = RP.indexOf(this); - 1 !== AP && RP.splice(AP, 1), AP = RP.indexOf(PP), -1 === AP && RP.push(PP)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    SP._Counter = 0
  },
  44489: (PP, JP, RP) => {
    function AP(PP) {
      return 13 === PP || 14 === PP || 15 === PP || 16 === PP || 17 === PP || 18 === PP || 19 === PP
    }

    function fP(PP) {
      return 8 === PP || 9 === PP || 10 === PP || 11 === PP
    }

    function sP(PP) {
      return 0 === PP || 5 === PP || 7 === PP || 11 === PP
    }

    function SP(PP) {
      return 13 === PP || 17 === PP || 18 === PP || 19 === PP
    }
    RP.d(JP, {
      b: () => SP,
      c: () => AP,
      g: () => fP,
      i: () => sP
    })
  },
  44393: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(PP) {
        this._cachedWrapU = PP
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(PP) {
        this._cachedWrapV = PP
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(PP) {
        this._cachedWrapR = PP
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(PP) {
        this._cachedAnisotropicFilteringLevel = PP
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(PP) {
        this._comparisonFunction = PP
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(PP) {
        this._useMipMaps = PP
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = PP, this._cachedWrapV = JP, this._cachedWrapR = RP, this._cachedAnisotropicFilteringLevel = AP, this.samplingMode = fP, this._comparisonFunction = sP, this
      }
      compareSampler(PP) {
        return this._cachedWrapU === PP._cachedWrapU && this._cachedWrapV === PP._cachedWrapV && this._cachedWrapR === PP._cachedWrapR && this._cachedAnisotropicFilteringLevel === PP._cachedAnisotropicFilteringLevel && this.samplingMode === PP.samplingMode && this._comparisonFunction === PP._comparisonFunction && this._useMipMaps === PP._useMipMaps
      }
    }
  },
  44667: (PP, JP, RP) => {
    function AP(PP) {
      PP.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    RP.d(JP, {
      e: () => AP
    })
  },
  44471: (PP, JP, RP) => {
    function AP(PP) {
      return void 0 === PP.getPipelineContext
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  44869: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(44446);
    class fP {
      static GetEffect(PP) {
        return void 0 === PP.getPipelineContext ? PP.effect : PP
      }
      constructor(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = PP.createDrawContext(), JP && (this.materialContext = PP.createMaterialContext())
      }
      setEffect(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        RP || this.effect === PP || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = PP, void 0 !== JP && (this.defines = JP), RP && this.drawContext?.reset()
      }
      dispose() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const JP = this.effect;
          PP ? JP.dispose() : AP.b.SetImmediate((() => {
            JP.Ky().onEndFrameObservable.addOnce((() => {
              JP.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  44407: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => gP,
      g: () => vP,
      j: () => wP,
      n: () => IP
    });
    var AP = RP(44414),
      fP = RP(44419),
      sP = RP(44399),
      SP = RP(42702),
      GP = RP(44439),
      lP = RP(44422);

    function wP(PP, JP) {
      return (0, fP.y)(JP).cachedPipelines[PP]
    }

    function IP(PP) {
      const JP = PP._name,
        RP = PP.context;
      if (JP && RP) {
        const PP = (0, fP.y)(RP),
          AP = PP.cachedPipelines[JP];
        AP?.dispose(), delete PP.cachedPipelines[JP]
      }
    }

    function gP(PP, JP, RP, fP, sP, SP, lP) {
      let wP, IP;
      const gP = (0, AP.i)() ? SP?.getHostDocument() : null;
      wP = "string" === typeof JP ? JP : "string" === typeof JP.vertexSource ? "source:" + JP.vertexSource : "string" === typeof JP.vertexElement ? gP?.getElementById(JP.vertexElement) || JP.vertexElement : JP.vertex || JP, IP = "string" === typeof JP ? JP : "string" === typeof JP.fragmentSource ? "source:" + JP.fragmentSource : "string" === typeof JP.fragmentElement ? gP?.getElementById(JP.fragmentElement) || JP.fragmentElement : JP.fragment || JP;
      const vP = [void 0, void 0],
        yP = () => {
          if (vP[0] && vP[1]) {
            const [AP, wP] = vP;
            (0, GP.f)(PP), (0, GP.k)(AP, PP, ((AP, IP) => {
              lP && (lP._vertexSourceCodeBeforeMigration = IP), RP && (AP = RP("vertex", AP)), PP.isFragment = !0, (0, GP.k)(wP, PP, ((SP, wP) => {
                lP && (lP._fragmentSourceCodeBeforeMigration = wP), RP && (SP = RP("fragment", SP));
                const IP = (0, GP.e)(AP, SP, PP);
                PP = null;
                const gP = function(PP, JP, RP, AP) {
                  if (RP) {
                    return {
                      vertexSourceCode: (1 === AP ? "//" : "") + "#define SHADER_NAME vertex:" + (RP.vertexElement || RP.vertex || RP.spectorName || RP) + "\n" + PP,
                      fragmentSourceCode: (1 === AP ? "//" : "") + "#define SHADER_NAME fragment:" + (RP.fragmentElement || RP.fragment || RP.spectorName || RP) + "\n" + JP
                    }
                  }
                  return {
                    vertexSourceCode: PP,
                    fragmentSourceCode: JP
                  }
                }(IP.vertexCode, IP.fragmentCode, JP, sP);
                fP?.(gP.vertexSourceCode, gP.fragmentSourceCode)
              }), SP)
            }), SP)
          }
        };
      jP(wP, "Vertex", "", (PP => {
        lP && (lP._rawVertexSourceCode = PP), vP[0] = PP, yP()
      }), sP), jP(IP, "Fragment", "Pixel", (PP => {
        lP && (lP._rawFragmentSourceCode = PP), vP[1] = PP, yP()
      }), sP)
    }

    function jP(PP, JP, RP, fP, SP, GP) {
      if ("undefined" !== typeof HTMLElement && PP instanceof HTMLElement) {
        return void fP((0, AP.d)(PP))
      }
      if ("source:" === PP.substring(0, 7)) return void fP(PP.substring(7));
      if ("base64:" === PP.substring(0, 7)) {
        return void fP(window.atob(PP.substring(7)))
      }
      const wP = sP.c.GetShadersStore(SP);
      if (wP[PP + JP + "Shader"]) return void fP(wP[PP + JP + "Shader"]);
      if (RP && wP[PP + RP + "Shader"]) return void fP(wP[PP + RP + "Shader"]);
      let IP;
      if (IP = "." === PP[0] || "/" === PP[0] || PP.indexOf("http") > -1 ? PP : sP.c.GetShadersRepository(SP) + PP, !(GP = GP || lP.m)) throw new Error("loadFileInjection is not defined");
      GP(IP + "." + JP.toLowerCase() + ".fx", fP)
    }
    const vP = (PP, JP, RP, AP) => {
      try {
        const sP = PP.context ? (0, fP.y)(PP.context) : null;
        sP && (sP.disableParallelShaderCompile = PP.disableParallelCompilation);
        const SP = PP.existingPipelineContext || JP(PP.shaderProcessingContext);
        return SP._name = PP.name, PP.name && sP && (sP.cachedPipelines[PP.name] = SP), RP(SP, PP.vertex, PP.fragment, !!PP.createAsRaw, "", "", PP.rebuildRebind, PP.defines, PP.transformFeedbackVaryings, "", (() => {
          AP(SP, (() => {
            PP.onRenderingStateCompiled?.(SP)
          }))
        })), SP
      } catch (sP) {
        throw SP.e.Error("Error compiling effect"), sP
      }
    }
  },
  44397: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP
    });
    var AP = RP(40997),
      fP = RP(42702),
      sP = RP(44399),
      SP = RP(44407),
      GP = RP(44446);
    class lP {
      static get ShadersRepository() {
        return sP.c.ShadersRepository
      }
      static set ShadersRepository(PP) {
        sP.c.ShadersRepository = PP
      }
      get qm() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new AP.b), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(PP, JP, RP) {
        let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sP = arguments.length > 4 ? arguments[4] : void 0,
          GP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          wP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          IP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          gP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          jP = arguments.length > 9 ? arguments[9] : void 0,
          vP = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          yP = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          zP = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new AP.b, this.onErrorObservable = new AP.b, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = PP, this._key = vP;
        const pP = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let xP;
        if (JP.attributes) {
          const PP = JP;
          if (this._engine = RP, this._attributesNames = PP.attributes, this._uniformsNames = PP.uniformsNames.concat(PP.samplers), this._samplerList = PP.samplers.slice(), this.defines = PP.defines, this.onError = PP.onError, this.onCompiled = PP.onCompiled, this._fallbacks = PP.fallbacks, this._indexParameters = PP.indexParameters, this._transformFeedbackVaryings = PP.transformFeedbackVaryings || null, this._multiTarget = !!PP.multiTarget, this._shaderLanguage = PP.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!PP.disableParallelShaderCompilation, PP.uniformBuffersNames) {
            this._uniformBuffersNamesList = PP.uniformBuffersNames.slice();
            for (let JP = 0; JP < PP.uniformBuffersNames.length; JP++) this._uniformBuffersNames[PP.uniformBuffersNames[JP]] = JP
          }
          this._processFinalCode = PP.processFinalCode ?? null, this._processCodeAfterIncludes = PP.processCodeAfterIncludes ?? void 0, zP = PP.extraInitializationsAsync, xP = PP.existingPipelineContext
        } else this._engine = sP, this.defines = null == GP ? "" : GP, this._uniformsNames = RP.concat(fP), this._samplerList = fP ? fP.slice() : [], this._attributesNames = JP, this._uniformBuffersNamesList = [], this._shaderLanguage = yP, this.onError = gP, this.onCompiled = IP, this._indexParameters = jP, this._fallbacks = wP;
        "WEBGL2" === this._engine.shaderPlatformName && (xP = (0, SP.j)(pP, this._engine._gl) ?? xP), this._attributeLocationByName = {}, this.uniqueId = lP._UniqueIdSeed++, xP ? (this._pipelineContext = xP, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, zP).catch((PP => {
          const JP = PP?.message ?? String(PP),
            RP = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${JP}`);
          PP && "string" === typeof PP.stack && (RP.stack = `${RP.message}\nCaused by: ${PP.stack}`), this._processCompilationErrors(RP)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.qm || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AP = arguments.length > 3 ? arguments[3] : void 0;
        AP && await AP(), this._processingContext = RP || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const fP = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: PP ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: sP.c.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: sP.c.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          RGP: this._engine.RGP,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, SP.d)(fP, this.name, this._processFinalCode, ((PP, RP) => {
          this._vertexSourceCode = PP, this._fragmentSourceCode = RP, this._prepareEffect(JP)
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
        return !!this._engine.qm || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      Ky() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(PP) {
        return this._attributes[PP]
      }
      getAttributeLocationByName(PP) {
        return this._attributeLocationByName[PP]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(PP) {
        return this._uniformsNames.indexOf(PP)
      }
      getUniform(PP) {
        return this._uniforms[PP]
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
        return await new Promise((PP => {
          this.executeWhenCompiled(PP)
        }))
      }
      executeWhenCompiled(PP) {
        this.isReady() ? PP(this) : (this.onCompileObservable.add((JP => {
          PP(JP)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(PP) {
        (0, GP.d)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (JP => {
          this._processCompilationErrors(JP, PP)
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
            RGP: this._engine.RGP,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(PP, JP, RP, AP) {
        this._isReady = !1, this._vertexSourceCodeOverride = PP, this._fragmentSourceCodeOverride = JP, this.onError = (PP, JP) => {
          AP && AP(JP)
        }, this.onCompiled = () => {
          const PP = this.Ky().scenes;
          if (PP)
            for (let JP = 0; JP < PP.length; JP++) PP[JP].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(RP)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(PP) {
        if (this._pipelineContext = PP, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let JP = 0; JP < this._attributesNames.length; JP++) {
            const PP = this._attributesNames[JP];
            this._attributeLocationByName[PP] = this._attributes[JP]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), lP.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = this._pipelineContext;
        this._isReady = !1;
        try {
          const RP = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            AP = RP ? null : this.defines,
            fP = RP ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            sP = RP ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            GP = this._engine;
          this._pipelineContext = (0, SP.g)({
            existingPipelineContext: PP ? JP : null,
            vertex: fP,
            fragment: sP,
            context: "WEBGL2" === GP.shaderPlatformName || "WEBGL1" === GP.shaderPlatformName ? GP._gl : void 0,
            rebuildRebind: (PP, JP, RP, AP) => this._rebuildProgram(PP, JP, RP, AP),
            defines: AP,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: RP,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: RP => {
              JP && !PP && this._engine._deletePipelineContext(JP), RP && this._onRenderingStateCompiled(RP)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(JP)
        } catch (RP) {
          this._processCompilationErrors(RP, JP)
        }
      }
      _getShaderCodeAndErrorLine(PP, JP, RP) {
        const AP = RP ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let fP = null;
        if (JP && PP) {
          const sP = JP.match(AP);
          if (sP && 2 === sP.length) {
            const JP = parseInt(sP[1]),
              AP = PP.split("\n", -1);
            AP.length >= JP && (fP = `Offending line [${JP}] in ${RP?"fragment":"vertex"} code: ${AP[JP-1]}`)
          }
        }
        return [PP, fP]
      }
      _processCompilationErrors(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof PP?.stack ? PP.stack : PP?.message ?? String(PP);
        const RP = this._attributesNames,
          AP = this._fallbacks;
        if (fP.e.Error("Unable to compile effect:"), fP.e.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), fP.e.Error(`Attributes: ${RP.join(" ")}`), fP.e.Error("Defines:\n" + this.defines), lP.LogShaderCodeOnCompilationError) {
          let PP, JP = null,
            RP = null;
          this._pipelineContext?._getVertexShaderCode() && ([PP, JP] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), PP && (fP.e.Error("Vertex code:"), fP.e.Error(PP))), this._pipelineContext?._getFragmentShaderCode() && ([PP, RP] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), PP && (fP.e.Error("Fragment code:"), fP.e.Error(PP))), JP && fP.e.Error(JP), RP && fP.e.Error(RP)
        }
        fP.e.Error("Error: " + this._compilationError);
        const sP = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        JP && (this._pipelineContext = JP, this._isReady = !0, sP()), AP ? (this._pipelineContext = null, AP.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, fP.e.Error("Trying next fallback."), this.defines = AP.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, sP(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, JP || sP())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(PP, JP) {
        this._engine._bindTexture(this._samplers[PP], JP, PP)
      }
      setTexture(PP, JP) {
        this._engine.setTexture(this._samplers[PP], this._uniforms[PP], JP, PP)
      }
      setTextureArray(PP, JP) {
        const RP = PP + "Ex";
        if (-1 === this._samplerList.indexOf(RP + "0")) {
          const AP = this._samplerList.indexOf(PP);
          for (let PP = 1; PP < JP.length; PP++) {
            const JP = RP + (PP - 1).toString();
            this._samplerList.splice(AP + PP, 0, JP)
          }
          let fP = 0;
          for (const PP of this._samplerList) this._samplers[PP] = fP, fP += 1
        }
        this._engine.setTextureArray(this._samplers[PP], this._uniforms[PP], JP, PP)
      }
      bindUniformBuffer(PP, JP) {
        const RP = this._uniformBuffersNames[JP];
        void 0 === RP || lP._BaseCache[RP] === PP && this._engine._features.useUBOBindingCache || (lP._BaseCache[RP] = PP, this._engine.bindUniformBufferBase(PP, RP, JP))
      }
      bindUniformBlock(PP, JP) {
        this._engine.bindUniformBlock(this._pipelineContext, PP, JP)
      }
      setInt(PP, JP) {
        return this._pipelineContext.setInt(PP, JP), this
      }
      setInt2(PP, JP, RP) {
        return this._pipelineContext.setInt2(PP, JP, RP), this
      }
      setInt3(PP, JP, RP, AP) {
        return this._pipelineContext.setInt3(PP, JP, RP, AP), this
      }
      setInt4(PP, JP, RP, AP, fP) {
        return this._pipelineContext.setInt4(PP, JP, RP, AP, fP), this
      }
      setIntArray(PP, JP) {
        return this._pipelineContext.setIntArray(PP, JP), this
      }
      setIntArray2(PP, JP) {
        return this._pipelineContext.setIntArray2(PP, JP), this
      }
      setIntArray3(PP, JP) {
        return this._pipelineContext.setIntArray3(PP, JP), this
      }
      setIntArray4(PP, JP) {
        return this._pipelineContext.setIntArray4(PP, JP), this
      }
      setUInt(PP, JP) {
        return this._pipelineContext.setUInt(PP, JP), this
      }
      setUInt2(PP, JP, RP) {
        return this._pipelineContext.setUInt2(PP, JP, RP), this
      }
      setUInt3(PP, JP, RP, AP) {
        return this._pipelineContext.setUInt3(PP, JP, RP, AP), this
      }
      setUInt4(PP, JP, RP, AP, fP) {
        return this._pipelineContext.setUInt4(PP, JP, RP, AP, fP), this
      }
      setUIntArray(PP, JP) {
        return this._pipelineContext.setUIntArray(PP, JP), this
      }
      setUIntArray2(PP, JP) {
        return this._pipelineContext.setUIntArray2(PP, JP), this
      }
      setUIntArray3(PP, JP) {
        return this._pipelineContext.setUIntArray3(PP, JP), this
      }
      setUIntArray4(PP, JP) {
        return this._pipelineContext.setUIntArray4(PP, JP), this
      }
      setFloatArray(PP, JP) {
        return this._pipelineContext.setArray(PP, JP), this
      }
      setFloatArray2(PP, JP) {
        return this._pipelineContext.setArray2(PP, JP), this
      }
      setFloatArray3(PP, JP) {
        return this._pipelineContext.setArray3(PP, JP), this
      }
      setFloatArray4(PP, JP) {
        return this._pipelineContext.setArray4(PP, JP), this
      }
      setArray(PP, JP) {
        return this._pipelineContext.setArray(PP, JP), this
      }
      setArray2(PP, JP) {
        return this._pipelineContext.setArray2(PP, JP), this
      }
      setArray3(PP, JP) {
        return this._pipelineContext.setArray3(PP, JP), this
      }
      setArray4(PP, JP) {
        return this._pipelineContext.setArray4(PP, JP), this
      }
      setMatrices(PP, JP) {
        return this._pipelineContext.setMatrices(PP, JP), this
      }
      setMatrix(PP, JP) {
        return this._pipelineContext.setMatrix(PP, JP), this
      }
      setMatrix3x3(PP, JP) {
        return this._pipelineContext.setMatrix3x3(PP, JP), this
      }
      setMatrix2x2(PP, JP) {
        return this._pipelineContext.setMatrix2x2(PP, JP), this
      }
      setFloat(PP, JP) {
        return this._pipelineContext.setFloat(PP, JP), this
      }
      setBool(PP, JP) {
        return this._pipelineContext.setInt(PP, JP ? 1 : 0), this
      }
      setVector2(PP, JP) {
        return this._pipelineContext.setVector2(PP, JP), this
      }
      setFloat2(PP, JP, RP) {
        return this._pipelineContext.setFloat2(PP, JP, RP), this
      }
      setVector3(PP, JP) {
        return this._pipelineContext.setVector3(PP, JP), this
      }
      setFloat3(PP, JP, RP, AP) {
        return this._pipelineContext.setFloat3(PP, JP, RP, AP), this
      }
      setVector4(PP, JP) {
        return this._pipelineContext.setVector4(PP, JP), this
      }
      setQuaternion(PP, JP) {
        return this._pipelineContext.setQuaternion(PP, JP), this
      }
      setFloat4(PP, JP, RP, AP, fP) {
        return this._pipelineContext.setFloat4(PP, JP, RP, AP, fP), this
      }
      setColor3(PP, JP) {
        return this._pipelineContext.setColor3(PP, JP), this
      }
      setColor4(PP, JP, RP) {
        return this._pipelineContext.setColor4(PP, JP, RP), this
      }
      setDirectColor4(PP, JP) {
        return this._pipelineContext.setDirectColor4(PP, JP), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (lP.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, SP.n)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        JP && (sP.c.GetShadersStore(AP)[`${PP}PixelShader`] = JP), RP && (sP.c.GetShadersStore(AP)[`${PP}VertexShader`] = RP)
      }
      static ResetCache() {
        lP._BaseCache = {}
      }
    }
    lP.LogShaderCodeOnCompilationError = !0, lP.PersistentMode = !1, lP.AutomaticallyClearCodeCache = !1, lP._UniqueIdSeed = 0, lP._BaseCache = {}, lP.ShadersStore = sP.c.ShadersStore, lP.IncludesShadersStore = sP.c.IncludesShadersStore
  },
  44692: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      g: () => TP,
      j: () => DP
    });
    var AP = RP(44397),
      fP = RP(40968),
      sP = RP(41007),
      SP = RP(44672);
    const GP = new fP.d,
      lP = new fP.d,
      wP = new fP.d,
      IP = {
        YM: () => {},
        eyeAtCamera: !0
      };

    function gP(PP, JP, RP) {
      const AP = RP.sGP(),
        fP = JP.sGP();
      for (let sP = 0; sP < 16; sP++) AP[sP] = fP[sP];
      return AP[12] -= PP.x, AP[13] -= PP.y, AP[14] -= PP.z, RP.markAsUpdated(), RP
    }

    function jP(PP, JP, RP) {
      return (0, sP.f)(JP, lP), gP(PP, lP, wP), (0, sP.f)(wP, RP), RP
    }

    function vP(PP, JP, RP) {
      if (!IP.eyeAtCamera) return jP(PP, JP, RP);
      const AP = RP.sGP(),
        fP = JP.sGP();
      for (let sP = 0; sP < 16; sP++) AP[sP] = fP[sP];
      return AP[12] = 0, AP[13] = 0, AP[14] = 0, RP.markAsUpdated(), RP
    }

    function yP(PP, JP, RP, AP) {
      return (0, sP.m)(vP(PP, JP, AP), RP, AP), AP
    }

    function zP(PP, JP, RP, AP) {
      return (0, sP.f)(RP, lP), (0, sP.m)(JP, lP, wP), gP(PP, wP, lP), vP(PP, RP, wP), (0, sP.m)(lP, wP, AP), AP
    }

    function pP(PP, JP, RP, AP, fP, SP) {
      return (0, sP.f)(RP, lP), (0, sP.m)(JP, lP, wP), gP(PP, wP, lP), yP(PP, AP, fP, wP), (0, sP.m)(lP, wP, SP), SP
    }

    function xP(PP, JP) {
      const RP = IP.YM();
      if (!RP || GP === JP) return JP;
      GP.updateFlag = JP.updateFlag;
      const AP = RP.floatingOriginOffset;
      switch (PP) {
        case "world":
          return gP(AP, JP, GP);
        case "view":
          return vP(AP, JP, GP);
        case "worldView":
          return zP(AP, JP, RP.getViewMatrix(), GP);
        case "viewProjection":
          return yP(AP, RP.getViewMatrix(), RP.getProjectionMatrix(), GP);
        case "worldViewProjection":
          return pP(AP, JP, RP.getTransformMatrix(), RP.getViewMatrix(), RP.getProjectionMatrix(), GP);
        default:
          if (PP.startsWith("u_")) {
            const fP = PP.toLowerCase();
            if (fP.startsWith("u_worldviewprojection")) return pP(AP, JP, RP.getTransformMatrix(), RP.getViewMatrix(), RP.getProjectionMatrix(), GP);
            if (fP.startsWith("u_viewprojection")) return yP(AP, RP.getViewMatrix(), RP.getProjectionMatrix(), GP);
            if (fP.startsWith("u_worldview")) return zP(AP, JP, RP.getViewMatrix(), GP);
            if (fP.startsWith("u_world")) return gP(AP, JP, GP);
            if (fP.startsWith("u_view")) return vP(AP, JP, GP)
          }
          return JP
      }
    }
    const LP = SP.b,
      HP = AP.c,
      ZP = LP.prototype._updateMatrixForUniform,
      nP = AP.c.prototype.setMatrix;

    function DP() {
      AP.c.prototype.setMatrix = nP, HP._setMatrixOverride = void 0, LP.prototype._updateMatrixForUniform = ZP, LP.prototype._updateMatrixForUniformOverride = void 0
    }

    function TP() {
      HP.prototype._setMatrixOverride = nP, HP.prototype.setMatrix = function(PP, JP) {
        return this._setMatrixOverride(PP, xP(PP, JP)), this
      }, LP.prototype._updateMatrixForUniformOverride = ZP, LP.prototype._updateMatrixForUniform = function(PP, JP) {
        this._updateMatrixForUniformOverride(PP, xP(PP, JP))
      }
    }
  },
  44669: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      d: () => fP
    });
    var AP = RP(44667);

    function fP(PP, JP) {
      JP.WHITEBALANCE && PP.push("whiteBalanceMatrix"), JP.EXPOSURE && PP.push("exposureLinear"), JP.CONTRAST && PP.push("contrast"), JP.COLORGRADING && PP.push("colorTransformSettings"), (JP.VIGNETTE || JP.DITHER) && PP.push("vInverseScreenSize"), JP.VIGNETTE && (PP.push("vignetteSettings1"), PP.push("vignetteSettings2")), JP.COLORCURVES && (0, AP.e)(PP), JP.DITHER && PP.push("ditherIntensity")
    }

    function sP(PP, JP) {
      JP.COLORGRADING && PP.push("txColorTransform")
    }
  },
  44664: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => WP,
      h: () => rP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(40997),
      SP = RP(41088),
      GP = RP(41003),
      lP = RP(40968);
    const wP = [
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
      IP = 1e6 / wP[wP.length - 1][0],
      gP = 150;

    function jP(PP, JP) {
      const RP = Number.isNaN(PP) ? IP : Math.max(PP, IP),
        AP = (0, GP.Clamp)(1e6 / RP, wP[0][0], wP[wP.length - 1][0]);
      let fP = 0,
        sP = wP.length - 1;
      for (; sP - fP > 1;) {
        const PP = fP + sP >> 1;
        wP[PP][0] <= AP ? fP = PP : sP = PP
      }
      const SP = fP,
        [jP, vP, yP, zP] = wP[SP],
        [pP, xP, LP, HP] = wP[SP + 1],
        ZP = (AP - jP) / (pP - jP),
        nP = lP.o.Lerp(new lP.o(vP, yP), new lP.o(xP, LP), ZP),
        DP = lP.o.Normalize(new lP.o(1, zP)),
        TP = lP.o.Normalize(new lP.o(1, HP)),
        hP = lP.o.Normalize(lP.o.Lerp(DP, TP, ZP)),
        aP = (0, GP.Clamp)(JP, -150, gP);
      nP.DIP(hP.scale(aP / 3e3));
      const YP = 2 * nP.x - 8 * nP.y + 4,
        iP = 3 * nP.x / YP,
        WP = 2 * nP.y / YP;
      return new lP.s(iP / WP, 1, (1 - iP - WP) / WP)
    }
    const vP = lP.d.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      yP = lP.d.Invert(vP);

    function zP(PP, JP) {
      const RP = JP > 0 ? PP / JP : 10;
      return (0, GP.Clamp)(RP, .1, 10)
    }

    function pP(PP, JP) {
      const RP = lP.s.TransformNormal(PP, vP),
        AP = lP.s.TransformNormal(JP, vP),
        fP = lP.d.FromArray([zP(AP.x, RP.x), 0, 0, 0, 0, zP(AP.y, RP.y), 0, 0, 0, 0, zP(AP.z, RP.z), 0, 0, 0, 0, 1]);
      return vP.multiply(fP).multiply(yP)
    }
    const xP = new lP.s(.95047, 1, 1.08883),
      LP = lP.d.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(pP(xP, jP(6500, 0))),
      HP = lP.d.Invert(LP),
      ZP = lP.s.TransformNormal(new lP.s(1, 1, 1), LP);
    var nP = RP(44574),
      DP = RP(44667);
    let TP = (() => {
      var PP;
      let JP, RP, sP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP = [],
        xP = [],
        LP = [],
        HP = [],
        ZP = [],
        TP = [],
        hP = [],
        aP = [],
        YP = [],
        iP = [],
        WP = [],
        mP = [],
        OP = [],
        rP = [],
        XP = [],
        oP = [],
        NP = [],
        cP = [],
        FP = [],
        kP = [],
        qP = [],
        eP = [],
        dP = [],
        KP = [];
      return PP = class {
        constructor() {
          this._dirty = !0, this._tempColor = new SP.g(0, 0, 0, 0), this._globalCurve = new SP.g(0, 0, 0, 0), this._highlightsCurve = new SP.g(0, 0, 0, 0), this._midtonesCurve = new SP.g(0, 0, 0, 0), this._shadowsCurve = new SP.g(0, 0, 0, 0), this._positiveCurve = new SP.g(0, 0, 0, 0), this._negativeCurve = new SP.g(0, 0, 0, 0), this._globalHue = (0, AP.l)(this, pP, 30), this._globalDensity = ((0, AP.l)(this, xP), (0, AP.l)(this, LP, 0)), this._globalSaturation = ((0, AP.l)(this, HP), (0, AP.l)(this, ZP, 0)), this._globalExposure = ((0, AP.l)(this, TP), (0, AP.l)(this, hP, 0)), this._highlightsHue = ((0, AP.l)(this, aP), (0, AP.l)(this, YP, 30)), this._highlightsDensity = ((0, AP.l)(this, iP), (0, AP.l)(this, WP, 0)), this._highlightsSaturation = ((0, AP.l)(this, mP), (0, AP.l)(this, OP, 0)), this._highlightsExposure = ((0, AP.l)(this, rP), (0, AP.l)(this, XP, 0)), this._midtonesHue = ((0, AP.l)(this, oP), (0, AP.l)(this, NP, 30)), this._midtonesDensity = ((0, AP.l)(this, cP), (0, AP.l)(this, FP, 0)), this._midtonesSaturation = ((0, AP.l)(this, kP), (0, AP.l)(this, qP, 0)), this._midtonesExposure = ((0, AP.l)(this, eP), (0, AP.l)(this, dP, 0)), this._shadowsHue = ((0, AP.l)(this, KP), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(PP) {
          this._globalHue = PP, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(PP) {
          this._globalDensity = PP, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(PP) {
          this._globalSaturation = PP, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(PP) {
          this._globalExposure = PP, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(PP) {
          this._highlightsHue = PP, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(PP) {
          this._highlightsDensity = PP, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(PP) {
          this._highlightsSaturation = PP, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(PP) {
          this._highlightsExposure = PP, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(PP) {
          this._midtonesHue = PP, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(PP) {
          this._midtonesDensity = PP, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(PP) {
          this._midtonesSaturation = PP, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(PP) {
          this._midtonesExposure = PP, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(PP) {
          this._shadowsHue = PP, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(PP) {
          this._shadowsDensity = PP, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(PP) {
          this._shadowsSaturation = PP, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(PP) {
          this._shadowsExposure = PP, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(JP, RP, AP, fP, sP) {
          null != JP && (JP = PP._Clamp(JP, 0, 360), RP = PP._Clamp(RP, -100, 100), AP = PP._Clamp(AP, -100, 100), fP = PP._Clamp(fP, -100, 100), RP = PP._ApplyColorGradingSliderNonlinear(RP), RP *= .5, fP = PP._ApplyColorGradingSliderNonlinear(fP), RP < 0 && (RP *= -1, JP = (JP + 180) % 360), PP._FromHSBToRef(JP, RP, 50 + .25 * fP, sP), sP.scaleToRef(2, sP), sP.a = 1 + .01 * AP)
        }
        static _ApplyColorGradingSliderNonlinear(PP) {
          PP /= 100;
          let JP = Math.abs(PP);
          return JP = Math.pow(JP, 2), PP < 0 && (JP *= -1), JP *= 100, JP
        }
        static _FromHSBToRef(JP, RP, AP, fP) {
          let sP = PP._Clamp(JP, 0, 360);
          const SP = PP._Clamp(RP / 100, 0, 1),
            GP = PP._Clamp(AP / 100, 0, 1);
          if (0 === SP) fP.r = GP, fP.g = GP, fP.b = GP;
          else {
            sP /= 60;
            const PP = Math.floor(sP),
              JP = sP - PP,
              RP = GP * (1 - SP),
              AP = GP * (1 - SP * JP),
              lP = GP * (1 - SP * (1 - JP));
            switch (PP) {
              case 0:
                fP.r = GP, fP.g = lP, fP.b = RP;
                break;
              case 1:
                fP.r = AP, fP.g = GP, fP.b = RP;
                break;
              case 2:
                fP.r = RP, fP.g = GP, fP.b = lP;
                break;
              case 3:
                fP.r = RP, fP.g = AP, fP.b = GP;
                break;
              case 4:
                fP.r = lP, fP.g = RP, fP.b = GP;
                break;
              default:
                fP.r = GP, fP.g = RP, fP.b = AP
            }
          }
          fP.a = 1
        }
        static _Clamp(PP, JP, RP) {
          return Math.min(Math.max(PP, JP), RP)
        }
        clone() {
          return nP.d.Clone((() => new PP), this)
        }
        serialize() {
          return nP.d.Serialize(this)
        }
        _bind(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), PP && (PP.setFloat4(JP, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), PP.setFloat4(RP, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), PP.setFloat4(AP, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const SP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [(0, fP.F)()], RP = [(0, fP.F)()], sP = [(0, fP.F)()], GP = [(0, fP.F)()], lP = [(0, fP.F)()], wP = [(0, fP.F)()], IP = [(0, fP.F)()], gP = [(0, fP.F)()], jP = [(0, fP.F)()], vP = [(0, fP.F)()], yP = [(0, fP.F)()], zP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: PP => "_globalHue" in PP,
            get: PP => PP._globalHue,
            set: (PP, JP) => {
              PP._globalHue = JP
            }
          },
          metadata: SP
        }, pP, xP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "_globalDensity" in PP,
            get: PP => PP._globalDensity,
            set: (PP, JP) => {
              PP._globalDensity = JP
            }
          },
          metadata: SP
        }, LP, HP), (0, AP.j)(null, null, sP, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: PP => "_globalSaturation" in PP,
            get: PP => PP._globalSaturation,
            set: (PP, JP) => {
              PP._globalSaturation = JP
            }
          },
          metadata: SP
        }, ZP, TP), (0, AP.j)(null, null, GP, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: PP => "_globalExposure" in PP,
            get: PP => PP._globalExposure,
            set: (PP, JP) => {
              PP._globalExposure = JP
            }
          },
          metadata: SP
        }, hP, aP), (0, AP.j)(null, null, lP, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: PP => "_highlightsHue" in PP,
            get: PP => PP._highlightsHue,
            set: (PP, JP) => {
              PP._highlightsHue = JP
            }
          },
          metadata: SP
        }, YP, iP), (0, AP.j)(null, null, wP, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "_highlightsDensity" in PP,
            get: PP => PP._highlightsDensity,
            set: (PP, JP) => {
              PP._highlightsDensity = JP
            }
          },
          metadata: SP
        }, WP, mP), (0, AP.j)(null, null, IP, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: PP => "_highlightsSaturation" in PP,
            get: PP => PP._highlightsSaturation,
            set: (PP, JP) => {
              PP._highlightsSaturation = JP
            }
          },
          metadata: SP
        }, OP, rP), (0, AP.j)(null, null, gP, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: PP => "_highlightsExposure" in PP,
            get: PP => PP._highlightsExposure,
            set: (PP, JP) => {
              PP._highlightsExposure = JP
            }
          },
          metadata: SP
        }, XP, oP), (0, AP.j)(null, null, jP, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: PP => "_midtonesHue" in PP,
            get: PP => PP._midtonesHue,
            set: (PP, JP) => {
              PP._midtonesHue = JP
            }
          },
          metadata: SP
        }, NP, cP), (0, AP.j)(null, null, vP, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "_midtonesDensity" in PP,
            get: PP => PP._midtonesDensity,
            set: (PP, JP) => {
              PP._midtonesDensity = JP
            }
          },
          metadata: SP
        }, FP, kP), (0, AP.j)(null, null, yP, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: PP => "_midtonesSaturation" in PP,
            get: PP => PP._midtonesSaturation,
            set: (PP, JP) => {
              PP._midtonesSaturation = JP
            }
          },
          metadata: SP
        }, qP, eP), (0, AP.j)(null, null, zP, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: PP => "_midtonesExposure" in PP,
            get: PP => PP._midtonesExposure,
            set: (PP, JP) => {
              PP._midtonesExposure = JP
            }
          },
          metadata: SP
        }, dP, KP), SP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: SP
        })
      })(), PP.PrepareUniforms = DP.e, PP
    })();

    function hP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      PP._bind(JP, RP, AP, fP)
    }
    var aP = RP(44483),
      YP = RP(44669),
      iP = RP(41014);
    let WP = (() => {
        var PP;
        let JP, RP, wP, vP, yP, zP, xP, DP, iP, WP, mP, OP, rP, XP, oP, NP, cP, FP, kP, qP, eP, dP, KP, BP, QP, CP, MP, UP, tP = [],
          bP = [],
          VP = [],
          EP = [],
          uP = [],
          PJ = [],
          JJ = [],
          RJ = [],
          AJ = [],
          fJ = [],
          sJ = [],
          SJ = [],
          GJ = [],
          lJ = [],
          wJ = [],
          IJ = [],
          gJ = [],
          jJ = [],
          vJ = [],
          yJ = [],
          zJ = [],
          pJ = [],
          xJ = [],
          LJ = [],
          HJ = [],
          ZJ = [],
          nJ = [],
          DJ = [],
          TJ = [],
          hJ = [],
          aJ = [],
          YJ = [],
          iJ = [],
          WJ = [],
          mJ = [],
          OJ = [],
          rJ = [],
          XJ = [],
          oJ = [],
          NJ = [],
          cJ = [],
          FJ = [],
          kJ = [],
          qJ = [],
          eJ = [],
          dJ = [],
          KJ = [],
          BJ = [],
          QJ = [],
          CJ = [],
          MJ = [],
          UJ = [],
          tJ = [],
          bJ = [],
          VJ = [],
          EJ = [];
        return PP = class {
          constructor() {
            this.colorCurves = (0, AP.l)(this, tP, new TP), this._colorCurvesEnabled = ((0, AP.l)(this, bP), (0, AP.l)(this, VP, !1)), this._colorGradingTexture = ((0, AP.l)(this, EP), (0, AP.l)(this, uP, void 0)), this._colorGradingEnabled = ((0, AP.l)(this, PJ), (0, AP.l)(this, JJ, !1)), this._colorGradingWithGreenDepth = ((0, AP.l)(this, RJ), (0, AP.l)(this, AJ, !0)), this._colorGradingBGR = ((0, AP.l)(this, fJ), (0, AP.l)(this, sJ, !0)), this._exposure = ((0, AP.l)(this, SJ), (0, AP.l)(this, GJ, 1)), this._toneMappingEnabled = ((0, AP.l)(this, lJ), (0, AP.l)(this, wJ, !1)), this._toneMappingType = ((0, AP.l)(this, IJ), (0, AP.l)(this, gJ, PP.TONEMAPPING_STANDARD)), this._contrast = ((0, AP.l)(this, jJ), (0, AP.l)(this, vJ, 1)), this._whiteBalanceEnabled = ((0, AP.l)(this, yJ), (0, AP.l)(this, zJ, !1)), this._temperature = ((0, AP.l)(this, pJ), (0, AP.l)(this, xJ, 6500)), this._tint = ((0, AP.l)(this, LJ), (0, AP.l)(this, HJ, 0)), this._whiteBalanceMatrix = ((0, AP.l)(this, ZJ), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, AP.l)(this, nJ, 0), this.vignetteCenterX = ((0, AP.l)(this, DJ), (0, AP.l)(this, TJ, 0)), this.vignetteCenterY = ((0, AP.l)(this, hJ), (0, AP.l)(this, aJ, 0)), this.vignetteWeight = ((0, AP.l)(this, YJ), (0, AP.l)(this, iJ, 1.5)), this.vignetteColor = ((0, AP.l)(this, WJ), (0, AP.l)(this, mJ, new SP.g(0, 0, 0, 0))), this.vignetteCameraFov = ((0, AP.l)(this, OJ), (0, AP.l)(this, rJ, .5)), this._vignetteBlendMode = ((0, AP.l)(this, XJ), (0, AP.l)(this, oJ, PP.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, AP.l)(this, NJ), (0, AP.l)(this, cJ, !1)), this._ditheringEnabled = ((0, AP.l)(this, FJ), (0, AP.l)(this, kJ, !1)), this._ditheringIntensity = ((0, AP.l)(this, qJ), (0, AP.l)(this, eJ, 1 / 255)), this._skipFinalColorClamp = ((0, AP.l)(this, dJ), (0, AP.l)(this, KJ, !1)), this._applyByPostProcess = ((0, AP.l)(this, BJ), (0, AP.l)(this, QJ, !1)), this._isEnabled = ((0, AP.l)(this, CJ), (0, AP.l)(this, MJ, !0)), this.outputTextureWidth = ((0, AP.l)(this, UJ), (0, AP.l)(this, tJ, 0)), this.outputTextureHeight = ((0, AP.l)(this, bJ), (0, AP.l)(this, VJ, 0)), this.onUpdateParameters = ((0, AP.l)(this, EJ), new sP.b)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(PP) {
            this._colorCurvesEnabled !== PP && (this._colorCurvesEnabled = PP, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(PP) {
            this._colorGradingTexture !== PP && (this._colorGradingTexture = PP, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(PP) {
            this._colorGradingEnabled !== PP && (this._colorGradingEnabled = PP, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(PP) {
            this._colorGradingWithGreenDepth !== PP && (this._colorGradingWithGreenDepth = PP, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(PP) {
            this._colorGradingBGR !== PP && (this._colorGradingBGR = PP, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(PP) {
            this._exposure !== PP && (this._exposure = PP, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(PP) {
            this._toneMappingEnabled !== PP && (this._toneMappingEnabled = PP, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(PP) {
            this._toneMappingType !== PP && (this._toneMappingType = PP, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(PP) {
            this._contrast !== PP && (this._contrast = PP, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(PP) {
            this._whiteBalanceEnabled !== PP && (this._whiteBalanceEnabled = PP, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(PP) {
            PP = Number.isNaN(PP) ? IP : Math.max(PP, IP), this._temperature !== PP && (this._temperature = PP, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(PP) {
            PP = (0, GP.Clamp)(PP, -150, gP), this._tint !== PP && (this._tint = PP, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(PP, JP) {
              const RP = pP(jP(PP, JP), ZP),
                AP = LP.multiply(RP).multiply(HP);
              return lP.d.GetAsMatrix3x3(AP)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(PP) {
            this.vignetteCenterY = PP
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(PP) {
            this.vignetteCenterX = PP
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(PP) {
            this._vignetteBlendMode !== PP && (this._vignetteBlendMode = PP, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(PP) {
            this._vignetteEnabled !== PP && (this._vignetteEnabled = PP, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(PP) {
            this._ditheringEnabled !== PP && (this._ditheringEnabled = PP, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(PP) {
            this._ditheringIntensity !== PP && (this._ditheringIntensity = PP, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(PP) {
            this._skipFinalColorClamp !== PP && (this._skipFinalColorClamp = PP, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(PP) {
            this._applyByPostProcess !== PP && (this._applyByPostProcess = PP, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(PP) {
            this._isEnabled !== PP && (this._isEnabled = PP, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(JP) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return JP.WHITEBALANCE = !1, JP.VIGNETTE = !1, JP.TONEMAPPING = 0, JP.CONTRAST = !1, JP.EXPOSURE = !1, JP.COLORCURVES = !1, JP.COLORGRADING = !1, JP.COLORGRADING3D = !1, JP.DITHER = !1, JP.IMAGEPROCESSING = !1, JP.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(JP.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (JP.WHITEBALANCE = this._whiteBalanceEnabled, JP.VIGNETTE = this.vignetteEnabled, JP.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === PP._VIGNETTEMODE_MULTIPLY, JP.VIGNETTEBLENDMODEOPAQUE = !JP.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case PP.TONEMAPPING_KHR_PBR_NEUTRAL:
                JP.TONEMAPPING = 3;
                break;
              case PP.TONEMAPPING_ACES:
                JP.TONEMAPPING = 2;
                break;
              default:
                JP.TONEMAPPING = 1
            } else JP.TONEMAPPING = 0;
            JP.CONTRAST = 1 !== this.contrast, JP.EXPOSURE = 1 !== this.exposure, JP.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, JP.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, JP.COLORGRADING ? JP.COLORGRADING3D = this.colorGradingTexture.is3D : JP.COLORGRADING3D = !1, JP.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, JP.SAMPLER3DBGRMAP = this.colorGradingBGR, JP.DITHER = this._ditheringEnabled, JP.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, JP.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, JP.IMAGEPROCESSING = JP.WHITEBALANCE || JP.VIGNETTE || !!JP.TONEMAPPING || JP.CONTRAST || JP.EXPOSURE || JP.COLORCURVES || JP.COLORGRADING || JP.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(PP, JP) {
            if (this._whiteBalanceEnabled && PP.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && hP(this.colorCurves, PP), this._vignetteEnabled || this._ditheringEnabled) {
              const RP = 1 / (this.outputTextureWidth || PP.Ky().getRenderWidth()),
                AP = 1 / (this.outputTextureHeight || PP.Ky().getRenderHeight());
              if (PP.setFloat2("vInverseScreenSize", RP, AP), this._ditheringEnabled && PP.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const fP = null != JP ? JP : AP / RP;
                let sP = Math.tan(.5 * this.vignetteCameraFov),
                  SP = sP * fP;
                const GP = Math.sqrt(SP * sP);
                SP = (0, aP.n)(SP, GP, this.vignetteStretch), sP = (0, aP.n)(sP, GP, this.vignetteStretch), PP.setFloat4("vignetteSettings1", SP, sP, -SP * this.vignetteCenterX, -sP * this.vignetteCenterY);
                const lP = -2 * this.vignetteWeight;
                PP.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, lP)
              }
            }
            if (PP.setFloat("exposureLinear", this.exposure), PP.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              PP.setTexture("txColorTransform", this.colorGradingTexture);
              const JP = this.colorGradingTexture.getSize().height;
              PP.setFloat4("colorTransformSettings", (JP - 1) / JP, .5 / JP, JP, this.colorGradingTexture.level)
            }
          }
          clone() {
            return nP.d.Clone((() => new PP), this)
          }
          serialize() {
            return nP.d.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          JP = [(0, fP.g)()], RP = [(0, fP.F)()], wP = [(0, fP.B)("colorGradingTexture")], vP = [(0, fP.F)()], yP = [(0, fP.F)()], zP = [(0, fP.F)()], xP = [(0, fP.F)()], DP = [(0, fP.F)()], iP = [(0, fP.F)()], WP = [(0, fP.F)()], mP = [(0, fP.F)()], OP = [(0, fP.F)()], rP = [(0, fP.F)()], XP = [(0, fP.F)()], oP = [(0, fP.F)()], NP = [(0, fP.F)()], cP = [(0, fP.F)()], FP = [(0, fP.l)()], kP = [(0, fP.F)()], qP = [(0, fP.F)()], eP = [(0, fP.F)()], dP = [(0, fP.F)()], KP = [(0, fP.F)()], BP = [(0, fP.F)()], QP = [(0, fP.F)()], CP = [(0, fP.F)()], MP = [(0, fP.F)()], UP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: PP => "colorCurves" in PP,
              get: PP => PP.colorCurves,
              set: (PP, JP) => {
                PP.colorCurves = JP
              }
            },
            metadata: sP
          }, tP, bP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: PP => "_colorCurvesEnabled" in PP,
              get: PP => PP._colorCurvesEnabled,
              set: (PP, JP) => {
                PP._colorCurvesEnabled = JP
              }
            },
            metadata: sP
          }, VP, EP), (0, AP.j)(null, null, wP, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "_colorGradingTexture" in PP,
              get: PP => PP._colorGradingTexture,
              set: (PP, JP) => {
                PP._colorGradingTexture = JP
              }
            },
            metadata: sP
          }, uP, PJ), (0, AP.j)(null, null, vP, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: PP => "_colorGradingEnabled" in PP,
              get: PP => PP._colorGradingEnabled,
              set: (PP, JP) => {
                PP._colorGradingEnabled = JP
              }
            },
            metadata: sP
          }, JJ, RJ), (0, AP.j)(null, null, yP, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: PP => "_colorGradingWithGreenDepth" in PP,
              get: PP => PP._colorGradingWithGreenDepth,
              set: (PP, JP) => {
                PP._colorGradingWithGreenDepth = JP
              }
            },
            metadata: sP
          }, AJ, fJ), (0, AP.j)(null, null, zP, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: PP => "_colorGradingBGR" in PP,
              get: PP => PP._colorGradingBGR,
              set: (PP, JP) => {
                PP._colorGradingBGR = JP
              }
            },
            metadata: sP
          }, sJ, SJ), (0, AP.j)(null, null, xP, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: PP => "_exposure" in PP,
              get: PP => PP._exposure,
              set: (PP, JP) => {
                PP._exposure = JP
              }
            },
            metadata: sP
          }, GJ, lJ), (0, AP.j)(null, null, DP, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: PP => "_toneMappingEnabled" in PP,
              get: PP => PP._toneMappingEnabled,
              set: (PP, JP) => {
                PP._toneMappingEnabled = JP
              }
            },
            metadata: sP
          }, wJ, IJ), (0, AP.j)(null, null, iP, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: PP => "_toneMappingType" in PP,
              get: PP => PP._toneMappingType,
              set: (PP, JP) => {
                PP._toneMappingType = JP
              }
            },
            metadata: sP
          }, gJ, jJ), (0, AP.j)(null, null, WP, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: PP => "_contrast" in PP,
              get: PP => PP._contrast,
              set: (PP, JP) => {
                PP._contrast = JP
              }
            },
            metadata: sP
          }, vJ, yJ), (0, AP.j)(null, null, mP, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: PP => "_whiteBalanceEnabled" in PP,
              get: PP => PP._whiteBalanceEnabled,
              set: (PP, JP) => {
                PP._whiteBalanceEnabled = JP
              }
            },
            metadata: sP
          }, zJ, pJ), (0, AP.j)(null, null, OP, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: PP => "_temperature" in PP,
              get: PP => PP._temperature,
              set: (PP, JP) => {
                PP._temperature = JP
              }
            },
            metadata: sP
          }, xJ, LJ), (0, AP.j)(null, null, rP, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: PP => "_tint" in PP,
              get: PP => PP._tint,
              set: (PP, JP) => {
                PP._tint = JP
              }
            },
            metadata: sP
          }, HJ, ZJ), (0, AP.j)(null, null, XP, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: PP => "vignetteStretch" in PP,
              get: PP => PP.vignetteStretch,
              set: (PP, JP) => {
                PP.vignetteStretch = JP
              }
            },
            metadata: sP
          }, nJ, DJ), (0, AP.j)(null, null, oP, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: PP => "vignetteCenterX" in PP,
              get: PP => PP.vignetteCenterX,
              set: (PP, JP) => {
                PP.vignetteCenterX = JP
              }
            },
            metadata: sP
          }, TJ, hJ), (0, AP.j)(null, null, NP, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: PP => "vignetteCenterY" in PP,
              get: PP => PP.vignetteCenterY,
              set: (PP, JP) => {
                PP.vignetteCenterY = JP
              }
            },
            metadata: sP
          }, aJ, YJ), (0, AP.j)(null, null, cP, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: PP => "vignetteWeight" in PP,
              get: PP => PP.vignetteWeight,
              set: (PP, JP) => {
                PP.vignetteWeight = JP
              }
            },
            metadata: sP
          }, iJ, WJ), (0, AP.j)(null, null, FP, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "vignetteColor" in PP,
              get: PP => PP.vignetteColor,
              set: (PP, JP) => {
                PP.vignetteColor = JP
              }
            },
            metadata: sP
          }, mJ, OJ), (0, AP.j)(null, null, kP, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: PP => "vignetteCameraFov" in PP,
              get: PP => PP.vignetteCameraFov,
              set: (PP, JP) => {
                PP.vignetteCameraFov = JP
              }
            },
            metadata: sP
          }, rJ, XJ), (0, AP.j)(null, null, qP, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: PP => "_vignetteBlendMode" in PP,
              get: PP => PP._vignetteBlendMode,
              set: (PP, JP) => {
                PP._vignetteBlendMode = JP
              }
            },
            metadata: sP
          }, oJ, NJ), (0, AP.j)(null, null, eP, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: PP => "_vignetteEnabled" in PP,
              get: PP => PP._vignetteEnabled,
              set: (PP, JP) => {
                PP._vignetteEnabled = JP
              }
            },
            metadata: sP
          }, cJ, FJ), (0, AP.j)(null, null, dP, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: PP => "_ditheringEnabled" in PP,
              get: PP => PP._ditheringEnabled,
              set: (PP, JP) => {
                PP._ditheringEnabled = JP
              }
            },
            metadata: sP
          }, kJ, qJ), (0, AP.j)(null, null, KP, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: PP => "_ditheringIntensity" in PP,
              get: PP => PP._ditheringIntensity,
              set: (PP, JP) => {
                PP._ditheringIntensity = JP
              }
            },
            metadata: sP
          }, eJ, dJ), (0, AP.j)(null, null, BP, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: PP => "_skipFinalColorClamp" in PP,
              get: PP => PP._skipFinalColorClamp,
              set: (PP, JP) => {
                PP._skipFinalColorClamp = JP
              }
            },
            metadata: sP
          }, KJ, BJ), (0, AP.j)(null, null, QP, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: PP => "_applyByPostProcess" in PP,
              get: PP => PP._applyByPostProcess,
              set: (PP, JP) => {
                PP._applyByPostProcess = JP
              }
            },
            metadata: sP
          }, QJ, CJ), (0, AP.j)(null, null, CP, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: PP => "_isEnabled" in PP,
              get: PP => PP._isEnabled,
              set: (PP, JP) => {
                PP._isEnabled = JP
              }
            },
            metadata: sP
          }, MJ, UJ), (0, AP.j)(null, null, MP, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: PP => "outputTextureWidth" in PP,
              get: PP => PP.outputTextureWidth,
              set: (PP, JP) => {
                PP.outputTextureWidth = JP
              }
            },
            metadata: sP
          }, tJ, bJ), (0, AP.j)(null, null, UP, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: PP => "outputTextureHeight" in PP,
              get: PP => PP.outputTextureHeight,
              set: (PP, JP) => {
                PP.outputTextureHeight = JP
              }
            },
            metadata: sP
          }, VJ, EJ), sP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sP
          })
        })(), PP.TONEMAPPING_STANDARD = 0, PP.TONEMAPPING_ACES = 1, PP.TONEMAPPING_KHR_PBR_NEUTRAL = 2, PP.PrepareUniforms = YP.d, PP.PrepareSamplers = YP.c, PP._VIGNETTEMODE_MULTIPLY = 0, PP._VIGNETTEMODE_OPAQUE = 1, PP
      })(),
      mP = !1;

    function OP(PP) {
      const JP = nP.d.Parse((() => new WP), PP, null, null);
      return void 0 !== PP.vignetteCentreX && (JP.vignetteCenterX = PP.vignetteCentreX), void 0 !== PP.vignetteCentreY && (JP.vignetteCenterY = PP.vignetteCentreY), JP
    }

    function rP() {
      mP || (mP = !0, WP.Parse = OP, nP.d._ImageProcessingConfigurationParser = OP, (0, iP.f)("BABYLON.ImageProcessingConfiguration", WP))
    }
  },
  44672: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(42702),
      fP = RP(44651);
    class sP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 ? arguments[3] : void 0,
          fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          sP = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = PP, this._noUBO = !PP.supportsUniformBuffers || fP, this._dynamic = RP, this._name = AP ?? "no-name", this._data = JP || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === sP && this._engine._features.trackUbosInFrame || !0 === sP) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.fAP = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.fAP = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(PP) {
        let JP;
        if (JP = PP <= 2 ? PP : 4, this._uniformLocationPointer % JP !== 0) {
          const PP = this._uniformLocationPointer;
          this._uniformLocationPointer += JP - this._uniformLocationPointer % JP;
          const RP = this._uniformLocationPointer - PP;
          for (let JP = 0; JP < RP; JP++) this._data.push(0)
        }
      }
      addUniform(PP, JP) {
        let RP, AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (AP > 0 && "number" === typeof JP && (this._uniformArraySizes[PP] = {
            strideSize: JP,
            arraySize: AP
          }), void 0 === this._uniformLocations[PP] && (this._uniformNames.push(PP), !this._noUBO)) {
          if (AP > 0) {
            if (JP instanceof Array) throw "addUniform should not be use with Array in UBO: " + PP;
            if (this._fillAlignment(4), 16 == JP) JP *= AP;
            else {
              JP = JP * AP + (4 - JP) * AP
            }
            RP = [];
            for (let PP = 0; PP < JP; PP++) RP.push(0)
          } else {
            if (JP instanceof Array) RP = JP, JP = RP.length;
            else {
              RP = [];
              for (let PP = 0; PP < JP; PP++) RP.push(0)
            }
            this._fillAlignment(JP)
          }
          this._uniformSizes[PP] = JP, this._uniformLocations[PP] = this._uniformLocationPointer, this._uniformLocationPointer += JP;
          for (let PP = 0; PP < JP; PP++) this._data.push(RP[PP]);
          this._needSync = !0
        }
      }
      addMatrix(PP, JP) {
        this.addUniform(PP, Array.prototype.slice.call(JP.sGP()))
      }
      addFloat2(PP, JP, RP) {
        const AP = [JP, RP];
        this.addUniform(PP, AP)
      }
      addFloat3(PP, JP, RP, AP) {
        const fP = [JP, RP, AP];
        this.addUniform(PP, fP)
      }
      addColor3(PP, JP) {
        const RP = [JP.r, JP.g, JP.b];
        this.addUniform(PP, RP)
      }
      addColor4(PP, JP, RP) {
        const AP = [JP.r, JP.g, JP.b, RP];
        this.addUniform(PP, AP)
      }
      addVector3(PP, JP) {
        const RP = [JP.x, JP.y, JP.z];
        this.addUniform(PP, RP)
      }
      addMatrix3x3(PP) {
        this.addUniform(PP, 12)
      }
      addMatrix2x2(PP) {
        this.addUniform(PP, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const PP = [];
        let JP = 0;
        for (const RP in this._uniformLocations)
          if (PP.push(RP), 10 === ++JP) break;
        return PP.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const PP of this._ownerListsBySlot.values()) this._removeOwnerBacklink(PP);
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
      set name(PP) {
        this._name = PP
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(PP, JP) {
        for (let RP = 0; RP < PP.length; ++RP)
          if (PP[RP] !== JP[RP]) return !1;
        return !0
      }
      _copyBuffer(PP, JP) {
        for (let RP = 0; RP < PP.length; ++RP) JP[RP] = PP[RP]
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
      _updateOwnerKeyed(PP) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let JP = this._slotByOwner.get(PP);
        if (void 0 === JP && (JP = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(PP, JP), this._ownerCount++, PP._uniformBuffersWithOwnedSlot || (PP._uniformBuffersWithOwnedSlot = []), PP._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(JP, PP._uniformBuffersWithOwnedSlot)), this._slotGeneration[JP] === this._dataGeneration) return this._bufferIndex = JP, this._buffer = this._buffers[JP][0], this.bindUniformBuffer(), this._slotFrameId[JP] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const RP = this._buffers[JP][1];
        this._slotFrameId[JP] === this._currentFrameId && RP && !this._buffersEqual(this._bufferData, RP) && (JP = this._takeFreeSlot(!1)), this._bufferIndex = JP, this._buffer = this._buffers[JP][0], this.bindUniformBuffer();
        const AP = this._buffers[JP][1];
        AP && this._buffersEqual(this._bufferData, AP) || (AP && this._copyBuffer(this._bufferData, AP), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[JP] = this._currentFrameId, this._slotGeneration[JP] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(PP) {
        for (let RP = 0; RP < this._freeSlots.length; ++RP) {
          const JP = this._freeSlots[RP];
          if (this._slotFrameId[JP] !== this._currentFrameId) return PP && (this._freeSlots[RP] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), JP
        }
        this._rebuild();
        const JP = this._buffers.length - 1;
        return PP || this._freeSlots.push(JP), JP
      }
      _releaseOwnerSlot(PP) {
        const JP = this._slotByOwner?.get(PP);
        if (void 0 === JP) return;
        this._slotByOwner.delete(PP);
        const RP = this._ownerListsBySlot.get(JP);
        RP && (this._removeOwnerBacklink(RP), this._ownerListsBySlot.delete(JP)), this._ownerCount--, this._freeSlots.push(JP)
      }
      _removeOwnerBacklink(PP) {
        const JP = PP.indexOf(this); - 1 !== JP && (PP[JP] = PP[PP.length - 1], PP.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(PP, JP, RP) {
        this._checkNewFrame();
        let fP = this._uniformLocations[PP];
        if (void 0 === fP) {
          if (this._buffer) return void AP.e.Error("Cannot add an uniform after UBO has been created. uniformName=" + PP);
          this.addUniform(PP, RP), fP = this._uniformLocations[PP]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let PP = 0; PP < RP; PP++) this._bufferData[fP + PP] = JP[PP];
          this._dataGeneration++
        } else {
          let PP = !1;
          for (let AP = 0; AP < RP; AP++)(16 === RP && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[fP + AP] !== Math.fround(JP[AP])) && (PP = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[fP + AP] = JP[AP]);
          this._needSync = this._needSync || PP, PP && this._dataGeneration++
        }
      }
      updateUniformArray(PP, JP, RP) {
        this._checkNewFrame();
        const sP = this._uniformLocations[PP];
        if (void 0 === sP) return void AP.e.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const SP = this._uniformArraySizes[PP];
        if (this._dynamic) {
          for (let PP = 0; PP < RP; PP++) this._bufferData[sP + PP] = JP[PP];
          this._dataGeneration++
        } else {
          let PP = !1,
            AP = 0,
            GP = 0;
          for (let lP = 0; lP < RP; lP++)
            if (this._bufferData[sP + 4 * GP + AP] !== fP.e.FloatRound(JP[lP]) && (PP = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[sP + 4 * GP + AP] = JP[lP]), AP++, AP === SP.strideSize) {
              for (; AP < 4; AP++) this._bufferData[sP + 4 * GP + AP] = 0;
              AP = 0, GP++
            } this._needSync = this._needSync || PP, PP && this._dataGeneration++
        }
      }
      _cacheMatrix(PP, JP) {
        this._checkNewFrame();
        const RP = this._valueCache[PP],
          AP = JP.updateFlag;
        return (void 0 === RP || RP !== AP) && (this._valueCache[PP] = AP, !0)
      }
      _updateMatrix3x3ForUniform(PP, JP) {
        for (let RP = 0; RP < 3; RP++) sP._TempBuffer[4 * RP] = JP[3 * RP], sP._TempBuffer[4 * RP + 1] = JP[3 * RP + 1], sP._TempBuffer[4 * RP + 2] = JP[3 * RP + 2], sP._TempBuffer[4 * RP + 3] = 0;
        this.updateUniform(PP, sP._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(PP, JP) {
        this._currentEffect.setMatrix3x3(PP, JP)
      }
      _updateMatrix2x2ForEffect(PP, JP) {
        this._currentEffect.setMatrix2x2(PP, JP)
      }
      _updateMatrix2x2ForUniform(PP, JP) {
        for (let RP = 0; RP < 2; RP++) sP._TempBuffer[4 * RP] = JP[2 * RP], sP._TempBuffer[4 * RP + 1] = JP[2 * RP + 1], sP._TempBuffer[4 * RP + 2] = 0, sP._TempBuffer[4 * RP + 3] = 0;
        this.updateUniform(PP, sP._TempBuffer, 8)
      }
      _updateFloatForEffect(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(PP + RP, JP)
      }
      _updateFloatForUniform(PP, JP) {
        sP._TempBuffer[0] = JP, this.updateUniform(PP, sP._TempBuffer, 1)
      }
      _updateFloat2ForEffect(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(PP + AP, JP, RP)
      }
      _updateFloat2ForUniform(PP, JP, RP) {
        sP._TempBuffer[0] = JP, sP._TempBuffer[1] = RP, this.updateUniform(PP, sP._TempBuffer, 2)
      }
      _updateFloat3ForEffect(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(PP + fP, JP, RP, AP)
      }
      _updateFloat3ForUniform(PP, JP, RP, AP) {
        sP._TempBuffer[0] = JP, sP._TempBuffer[1] = RP, sP._TempBuffer[2] = AP, this.updateUniform(PP, sP._TempBuffer, 3)
      }
      _updateFloat4ForEffect(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(PP + sP, JP, RP, AP, fP)
      }
      _updateFloat4ForUniform(PP, JP, RP, AP, fP) {
        sP._TempBuffer[0] = JP, sP._TempBuffer[1] = RP, sP._TempBuffer[2] = AP, sP._TempBuffer[3] = fP, this.updateUniform(PP, sP._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[PP]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(PP + RP, JP);
            break;
          case 3:
            this._currentEffect.setFloatArray3(PP + RP, JP);
            break;
          case 4:
            this._currentEffect.setFloatArray4(PP + RP, JP);
            break;
          default:
            this._currentEffect.setFloatArray(PP + RP, JP)
        }
      }
      _updateFloatArrayForUniform(PP, JP) {
        this.updateUniformArray(PP, JP, JP.length)
      }
      _updateArrayForEffect(PP, JP) {
        this._currentEffect.setArray(PP, JP)
      }
      _updateArrayForUniform(PP, JP) {
        this.updateUniformArray(PP, JP, JP.length)
      }
      _updateIntArrayForEffect(PP, JP) {
        this._currentEffect.setIntArray(PP, JP)
      }
      _updateIntArrayForUniform(PP, JP) {
        sP._TempBufferInt32View.set(JP), this.updateUniformArray(PP, sP._TempBuffer, JP.length)
      }
      _updateUIntArrayForEffect(PP, JP) {
        this._currentEffect.setUIntArray(PP, JP)
      }
      _updateUIntArrayForUniform(PP, JP) {
        sP._TempBufferUInt32View.set(JP), this.updateUniformArray(PP, sP._TempBuffer, JP.length)
      }
      _updateMatrixForEffect(PP, JP) {
        this._currentEffect.setMatrix(PP, JP)
      }
      _updateMatrixForUniform(PP, JP) {
        this._cacheMatrix(PP, JP) && this.updateUniform(PP, JP.sGP(), 16)
      }
      _updateMatricesForEffect(PP, JP) {
        this._currentEffect.setMatrices(PP, JP)
      }
      _updateMatricesForUniform(PP, JP) {
        this.updateUniform(PP, JP, JP.length)
      }
      _updateVector3ForEffect(PP, JP) {
        this._currentEffect.setVector3(PP, JP)
      }
      _updateVector3ForUniform(PP, JP) {
        sP._TempBuffer[0] = JP.x, sP._TempBuffer[1] = JP.y, sP._TempBuffer[2] = JP.z, this.updateUniform(PP, sP._TempBuffer, 3)
      }
      _updateVector4ForEffect(PP, JP) {
        this._currentEffect.setVector4(PP, JP)
      }
      _updateVector4ForUniform(PP, JP) {
        sP._TempBuffer[0] = JP.x, sP._TempBuffer[1] = JP.y, sP._TempBuffer[2] = JP.z, sP._TempBuffer[3] = JP.w, this.updateUniform(PP, sP._TempBuffer, 4)
      }
      _updateColor3ForEffect(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(PP + RP, JP)
      }
      _updateColor3ForUniform(PP, JP) {
        sP._TempBuffer[0] = JP.r, sP._TempBuffer[1] = JP.g, sP._TempBuffer[2] = JP.b, this.updateUniform(PP, sP._TempBuffer, 3)
      }
      _updateColor4ForEffect(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(PP + AP, JP, RP)
      }
      _updateDirectColor4ForEffect(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(PP + RP, JP)
      }
      _updateColor4ForUniform(PP, JP, RP) {
        sP._TempBuffer[0] = JP.r, sP._TempBuffer[1] = JP.g, sP._TempBuffer[2] = JP.b, sP._TempBuffer[3] = RP, this.updateUniform(PP, sP._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(PP, JP) {
        sP._TempBuffer[0] = JP.r, sP._TempBuffer[1] = JP.g, sP._TempBuffer[2] = JP.b, sP._TempBuffer[3] = JP.a, this.updateUniform(PP, sP._TempBuffer, 4)
      }
      _updateIntForEffect(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(PP + RP, JP)
      }
      _updateIntForUniform(PP, JP) {
        sP._TempBufferInt32View[0] = JP, this.updateUniform(PP, sP._TempBuffer, 1)
      }
      _updateInt2ForEffect(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(PP + AP, JP, RP)
      }
      _updateInt2ForUniform(PP, JP, RP) {
        sP._TempBufferInt32View[0] = JP, sP._TempBufferInt32View[1] = RP, this.updateUniform(PP, sP._TempBuffer, 2)
      }
      _updateInt3ForEffect(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(PP + fP, JP, RP, AP)
      }
      _updateInt3ForUniform(PP, JP, RP, AP) {
        sP._TempBufferInt32View[0] = JP, sP._TempBufferInt32View[1] = RP, sP._TempBufferInt32View[2] = AP, this.updateUniform(PP, sP._TempBuffer, 3)
      }
      _updateInt4ForEffect(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(PP + sP, JP, RP, AP, fP)
      }
      _updateInt4ForUniform(PP, JP, RP, AP, fP) {
        sP._TempBufferInt32View[0] = JP, sP._TempBufferInt32View[1] = RP, sP._TempBufferInt32View[2] = AP, sP._TempBufferInt32View[3] = fP, this.updateUniform(PP, sP._TempBuffer, 4)
      }
      _updateUIntForEffect(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(PP + RP, JP)
      }
      _updateUIntForUniform(PP, JP) {
        sP._TempBufferUInt32View[0] = JP, this.updateUniform(PP, sP._TempBuffer, 1)
      }
      _updateUInt2ForEffect(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(PP + AP, JP, RP)
      }
      _updateUInt2ForUniform(PP, JP, RP) {
        sP._TempBufferUInt32View[0] = JP, sP._TempBufferUInt32View[1] = RP, this.updateUniform(PP, sP._TempBuffer, 2)
      }
      _updateUInt3ForEffect(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(PP + fP, JP, RP, AP)
      }
      _updateUInt3ForUniform(PP, JP, RP, AP) {
        sP._TempBufferUInt32View[0] = JP, sP._TempBufferUInt32View[1] = RP, sP._TempBufferUInt32View[2] = AP, this.updateUniform(PP, sP._TempBuffer, 3)
      }
      _updateUInt4ForEffect(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(PP + sP, JP, RP, AP, fP)
      }
      _updateUInt4ForUniform(PP, JP, RP, AP, fP) {
        sP._TempBufferUInt32View[0] = JP, sP._TempBufferUInt32View[1] = RP, sP._TempBufferUInt32View[2] = AP, sP._TempBufferUInt32View[3] = fP, this.updateUniform(PP, sP._TempBuffer, 4)
      }
      setTexture(PP, JP) {
        this._currentEffect.setTexture(PP, JP)
      }
      setTextureArray(PP, JP) {
        this._currentEffect.setTextureArray(PP, JP)
      }
      bindTexture(PP, JP) {
        this._currentEffect._bindTexture(PP, JP)
      }
      updateUniformDirectly(PP, JP) {
        this.updateUniform(PP, JP, JP.length), this.update()
      }
      bindToEffect(PP, JP) {
        this._currentEffect = PP, this._currentEffectName = JP
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(PP) {
        if (!this._buffers) return this._buffer === PP;
        for (let JP = 0; JP < this._buffers.length; ++JP) {
          if (this._buffers[JP][0] === PP) return this._bufferIndex = JP, this._buffer = PP, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[JP][1] && (this._bufferData.set(this._buffers[JP][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(PP) {
        return void 0 !== this._uniformLocations[PP]
      }
      dispose() {
        if (this._noUBO) return;
        const PP = this._engine._uniformBuffers,
          JP = PP.indexOf(this);
        if (-1 !== JP && (PP[JP] = PP[PP.length - 1], PP.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let PP = 0; PP < this._buffers.length; ++PP) {
            const JP = this._buffers[PP][0];
            this._engine._releaseBuffer(JP)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    sP._MAX_UNIFORM_SIZE = 256, sP._TempBuffer = new Float32Array(sP._MAX_UNIFORM_SIZE), sP._TempBufferInt32View = new Int32Array(sP._TempBuffer.buffer), sP._TempBufferUInt32View = new Uint32Array(sP._TempBuffer.buffer)
  },
  44473: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(44479);
    class fP extends AP.d {
      constructor(PP) {
        super(), this._buffer = PP
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  44562: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      h: () => wP
    });
    const AP = "__bjs_serializable__",
      fP = new WeakMap;

    function sP(PP, JP) {
      return Object.prototype.hasOwnProperty.call(PP, JP)
    }
    const SP = function() {
      let PP = Symbol.metadata;
      return PP || (PP = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: PP
      })), PP
    }();

    function GP(PP) {
      return "function" === typeof PP ? PP : PP?.constructor
    }

    function lP(PP) {
      if (!PP) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(SP)}) polyfill must run before decorated classes are evaluated.`);
      return sP(PP, AP) || (PP[AP] = {}), PP[AP]
    }

    function wP(PP) {
      const JP = GP(PP),
        RP = JP ? JP[SP] : void 0;
      if (!RP) return {};
      const lP = fP.get(RP);
      if (lP) return lP;
      const wP = {},
        IP = [];
      let gP = RP;
      for (; gP;) IP.push(gP), gP = Object.getPrototypeOf(gP);
      for (const fP of IP)
        if (sP(fP, AP)) {
          const PP = fP[AP];
          for (const JP in PP) wP[JP] = PP[JP]
        } return fP.set(RP, wP), wP
    }
  },
  44553: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => GP,
      C: () => IP,
      D: () => gP,
      F: () => SP,
      c: () => HP,
      d: () => sP,
      f: () => LP,
      g: () => vP,
      k: () => lP,
      l: () => yP,
      o: () => wP,
      s: () => pP,
      t: () => jP,
      x: () => zP
    });
    var AP = RP(44562);

    function fP(PP, JP) {
      return (RP, fP) => {
        if (!fP.metadata) return;
        const sP = String(fP.name),
          SP = (0, AP.e)(fP.metadata);
        SP[sP] || (SP[sP] = {
          type: PP,
          sourceName: JP
        })
      }
    }

    function sP(PP) {
      return function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (RP, AP) => {
          const fP = JP || "_" + String(AP.name);
          return {
            init(PP) {
              return void 0 === PP && fP in this || (this[fP] = PP), PP
            },
            get() {
              return this[fP]
            },
            set(JP) {
              "function" === typeof this[fP]?.equals && this[fP].equals(JP) || this[fP] !== JP && (this[fP] = JP, this[PP]())
            }
          }
        }
      }(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function SP(PP) {
      return fP(0, PP)
    }

    function GP(PP) {
      return fP(1, PP)
    }

    function lP(PP) {
      return fP(2, PP)
    }

    function wP(PP) {
      return fP(3, PP)
    }

    function IP(PP) {
      return fP(4, PP)
    }

    function gP(PP) {
      return fP(5, PP)
    }

    function jP(PP) {
      return fP(6, PP)
    }

    function vP(PP) {
      return fP(7, PP)
    }

    function yP(PP) {
      return fP(8, PP)
    }

    function zP(PP) {
      return fP(10, PP)
    }

    function pP(PP) {
      return fP(12, PP)
    }

    function xP(PP, JP, RP) {
      const AP = String(JP.name);
      let fP = null;
      const sP = function() {
        if (null === fP) {
          fP = PP, "undefined" !== typeof _native && _native[AP] && (fP = RP(_native[AP], PP));
          const SP = this && (JP.static ? this : Object.getPrototypeOf(this));
          SP?.[AP] === sP && (SP[AP] = fP)
        }
        for (var SP = arguments.length, GP = new Array(SP), lP = 0; lP < SP; lP++) GP[lP] = arguments[lP];
        return fP.apply(this, GP)
      };
      return sP
    }

    function LP(PP, JP) {
      return xP(PP, JP, (PP => PP))
    }

    function HP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (RP, AP) => {
        const fP = JP || "_" + String(AP.name);
        return {
          get() {
            return this[fP]?.value
          },
          set(JP) {
            "function" === typeof this[fP]?.value?.equals && this[fP].value.equals(JP) || this[fP].value !== JP && (this[fP].value = JP, this[PP]())
          }
        }
      }
    }
    LP.filter = function(PP) {
      return (JP, RP) => xP(JP, RP, ((JP, RP) => function() {
        for (var AP = arguments.length, fP = new Array(AP), sP = 0; sP < AP; sP++) fP[sP] = arguments[sP];
        return PP(...fP) ? JP(...fP) : RP.apply(this, fP)
      }))
    }
  },
  44574: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP
    });
    var AP = RP(44430),
      fP = RP(44578),
      sP = RP(41088),
      SP = RP(40968),
      GP = RP(44562);
    const lP = function(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const sP = PP();
      fP.b && fP.b.HasTags(JP) && fP.b.AddTagsTo(sP, fP.b.GetTags(JP, !0));
      const SP = (0, GP.h)(sP),
        lP = {};
      for (const fP in SP) {
        const PP = SP[fP],
          GP = JP[fP],
          IP = PP.type;
        if (void 0 !== GP && null !== GP && ("uniqueId" !== fP || wP.AllowLoadingUniqueId)) switch (IP) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof GP.slice ? sP[fP] = GP.slice() : sP[fP] = GP;
            break;
          case 1:
            AP.cloneTexturesOnlyOnce && lP[GP.uniqueId] ? sP[fP] = lP[GP.uniqueId] : (sP[fP] = RP || GP.isRenderTarget ? GP : GP.clone(), lP[GP.uniqueId] = sP[fP]);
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
            sP[fP] = RP ? GP : GP.clone()
        }
      }
      return sP
    };
    class wP {
      static AppendSerializedAnimations(PP, JP) {
        if (PP.animations) {
          JP.animations = [];
          for (let RP = 0; RP < PP.animations.length; RP++) {
            const AP = PP.animations[RP];
            JP.animations.push(AP.serialize())
          }
        }
      }
      static Serialize(PP, JP) {
        JP || (JP = {}), fP.b && (JP.tags = fP.b.GetTags(PP));
        const RP = (0, GP.h)(PP);
        for (const AP in RP) {
          const fP = RP[AP],
            sP = fP.sourceName || AP,
            SP = fP.type,
            GP = PP[AP];
          if (void 0 !== GP && null !== GP && ("uniqueId" !== AP || wP.AllowLoadingUniqueId)) switch (SP) {
            case 0:
              Array.isArray(GP) ? JP[sP] = GP.slice() : JP[sP] = GP;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              JP[sP] = GP.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              JP[sP] = GP.sGP();
              break;
            case 6:
            case 11:
              JP[sP] = GP.id
          }
        }
        return JP
      }
      static ParseProperties(PP, JP, RP, AP) {
        AP || (AP = "");
        const fP = (0, GP.h)(JP);
        for (const GP in fP) {
          const lP = fP[GP],
            IP = PP[lP.sourceName || GP],
            gP = lP.type;
          if (void 0 !== IP && null !== IP && ("uniqueId" !== GP || wP.AllowLoadingUniqueId)) {
            const PP = JP;
            switch (gP) {
              case 0:
                PP[GP] = IP;
                break;
              case 1:
                RP && (PP[GP] = wP._TextureParser(IP, RP, AP));
                break;
              case 2:
                PP[GP] = sP.c.FromArray(IP);
                break;
              case 3:
                PP[GP] = wP._FresnelParametersParser(IP);
                break;
              case 4:
                PP[GP] = SP.o.FromArray(IP);
                break;
              case 5:
                PP[GP] = SP.s.FromArray(IP);
                break;
              case 6:
                RP && (PP[GP] = RP.getLastMeshById(IP));
                break;
              case 7:
                PP[GP] = wP._ColorCurvesParser(IP);
                break;
              case 8:
                PP[GP] = sP.g.FromArray(IP);
                break;
              case 9:
                PP[GP] = wP._ImageProcessingConfigurationParser(IP);
                break;
              case 10:
                PP[GP] = SP.g.FromArray(IP);
                break;
              case 11:
                RP && (PP[GP] = RP.getCameraById(IP));
                break;
              case 12:
                PP[GP] = SP.d.FromArray(IP);
                break;
              case 13:
                PP[GP] = SP.v.FromArray(IP)
            }
          }
        }
      }
      static Parse(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const sP = PP();
        return fP.b && fP.b.AddTagsTo(sP, JP.tags), wP.ParseProperties(JP, sP, RP, AP), sP
      }
      static Clone(PP, JP) {
        return lP(PP, JP, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(PP, JP) {
        return lP(PP, JP, !0)
      }
    }
    wP.AllowLoadingUniqueId = !1, wP._ImageProcessingConfigurationParser = PP => {
      throw (0, AP.m)("ImageProcessingConfiguration")
    }, wP._FresnelParametersParser = PP => {
      throw (0, AP.m)("FresnelParameters")
    }, wP._ColorCurvesParser = PP => {
      throw (0, AP.m)("ColorCurves")
    }, wP._TextureParser = (PP, JP, RP) => {
      throw (0, AP.m)("Texture")
    }
  },
  44498: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    var AP = RP(44455);
    class fP {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = fP.Enabled, this._lastSecValueCount++
      }
      addCount(PP, JP) {
        fP.Enabled && (this._current += PP, this._hasCurrentValue = !0, JP && this._fetchResult())
      }
      beginMonitoring() {
        fP.Enabled && (this._startMonitoringTime = AP.e.Now)
      }
      endMonitoring() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!fP.Enabled) return;
        PP && this.fetchNewFrame();
        const JP = AP.e.Now;
        this._current = JP - this._startMonitoringTime, this._hasCurrentValue = !0, PP && this._fetchResult()
      }
      Og() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const PP = AP.e.Now;
        PP - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = PP, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    fP.Enabled = !0
  },
  44662: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => AP
    });
    class AP {
      constructor(PP) {
        this.length = 0, this.data = new Array(PP), this._id = AP._GlobalId++
      }
      push(PP) {
        this.data[this.length++] = PP, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(PP) {
        for (let JP = 0; JP < this.length; JP++) PP(this.data[JP])
      }
      sort(PP) {
        this.data.sort(PP)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(PP) {
        if (0 !== PP.length) {
          this.length + PP.length > this.data.length && (this.data.length = 2 * (this.length + PP.length));
          for (let JP = 0; JP < PP.length; JP++) this.data[this.length++] = (PP.data || PP)[JP]
        }
      }
      indexOf(PP) {
        const JP = this.data.indexOf(PP);
        return JP >= this.length ? -1 : JP
      }
      contains(PP) {
        return -1 !== this.indexOf(PP)
      }
    }
    AP._GlobalId = 0;
    class fP extends AP {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(PP) {
        super.push(PP), PP.__smartArrayFlags || (PP.__smartArrayFlags = {}), PP.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(PP) {
        return (!PP.__smartArrayFlags || PP.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(PP), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(PP) {
        if (0 !== PP.length) {
          this.length + PP.length > this.data.length && (this.data.length = 2 * (this.length + PP.length));
          for (let JP = 0; JP < PP.length; JP++) {
            const RP = (PP.data || PP)[JP];
            this.pushNoDuplicate(RP)
          }
        }
      }
    }
  },
  44578: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    class AP {
      static Eval(PP, JP) {
        return "true" === (PP = PP.match(/\([^()]*\)/g) ? PP.replace(/\([^()]*\)/g, (PP => (PP = PP.slice(1, PP.length - 1), AP._HandleParenthesisContent(PP, JP)))) : AP._HandleParenthesisContent(PP, JP)) || "false" !== PP && AP.Eval(PP, JP)
      }
      static _HandleParenthesisContent(PP, JP) {
        let RP;
        JP = JP || (PP => "true" === PP);
        const fP = PP.split("||");
        for (const sP in fP)
          if (Object.prototype.hasOwnProperty.call(fP, sP)) {
            let PP = AP._SimplifyNegation(fP[sP].trim());
            const SP = PP.split("&&");
            if (SP.length > 1)
              for (let fP = 0; fP < SP.length; ++fP) {
                const sP = AP._SimplifyNegation(SP[fP].trim());
                if (RP = "true" !== sP && "false" !== sP ? "!" === sP[0] ? !JP(sP.substring(1)) : JP(sP) : "true" === sP, !RP) {
                  PP = "false";
                  break
                }
              }
            if (RP || "true" === PP) {
              RP = !0;
              break
            }
            RP = "true" !== PP && "false" !== PP ? "!" === PP[0] ? !JP(PP.substring(1)) : JP(PP) : "true" === PP
          } return RP ? "true" : "false"
      }
      static _SimplifyNegation(PP) {
        return "!true" === (PP = (PP = PP.replace(/^[\s!]+/, (PP => (PP = PP.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? PP = "false" : "!false" === PP && (PP = "true"), PP
      }
    }
    class fP {
      static EnableFor(PP) {
        PP._tags = PP._tags || {}, PP.hasTags = () => fP.HasTags(PP), PP.addTags = JP => fP.AddTagsTo(PP, JP), PP.removeTags = JP => fP.RemoveTagsFrom(PP, JP), PP.matchesTagsQuery = JP => fP.MatchesQuery(PP, JP)
      }
      static DisableFor(PP) {
        delete PP._tags, delete PP.hasTags, delete PP.addTags, delete PP.removeTags, delete PP.matchesTagsQuery
      }
      static HasTags(PP) {
        if (!PP._tags) return !1;
        const JP = PP._tags;
        for (const RP in JP)
          if (Object.prototype.hasOwnProperty.call(JP, RP)) return !0;
        return !1
      }
      static GetTags(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!PP._tags) return null;
        if (JP) {
          const JP = [];
          for (const RP in PP._tags) Object.prototype.hasOwnProperty.call(PP._tags, RP) && !0 === PP._tags[RP] && JP.push(RP);
          return JP.join(" ")
        }
        return PP._tags
      }
      static AddTagsTo(PP, JP) {
        if (!JP) return;
        if ("string" !== typeof JP) return;
        const RP = JP.split(" ");
        for (const AP of RP) fP._AddTagTo(PP, AP)
      }
      static _AddTagTo(PP, JP) {
        "" !== (JP = JP.trim()) && "true" !== JP && "false" !== JP && (JP.match(/[\s]/) || JP.match(/^([!]|([|]|[&]){2})/) || (fP.EnableFor(PP), PP._tags[JP] = !0))
      }
      static RemoveTagsFrom(PP, JP) {
        if (!fP.HasTags(PP)) return;
        const RP = JP.split(" ");
        for (const AP in RP) fP._RemoveTagFrom(PP, RP[AP])
      }
      static _RemoveTagFrom(PP, JP) {
        delete PP._tags[JP]
      }
      static MatchesQuery(PP, JP) {
        return void 0 === JP || ("" === JP ? fP.HasTags(PP) : AP.Eval(JP, (JP => fP.HasTags(PP) && PP._tags[JP])))
      }
    }
  },
  44688: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(44680),
      fP = RP(40997);
    class sP {
      constructor(PP) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new fP.b, this._scene = PP
      }
      _prepareBuffers() {
        if (this._vertexBuffers[AP.k.PositionKind]) return;
        const PP = [];
        PP.push(1, 1), PP.push(-1, 1), PP.push(-1, -1), PP.push(1, -1), this._vertexBuffers[AP.k.PositionKind] = new AP.k(this._scene.Ky(), PP, AP.k.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const PP = [];
        PP.push(0), PP.push(1), PP.push(2), PP.push(0), PP.push(2), PP.push(3), this._indexBuffer = this._scene.Ky().createIndexBuffer(PP)
      }
      _getActivePostProcesses(PP) {
        const JP = this._activePostProcesses;
        JP.length = 0;
        for (let RP = 0; RP < PP.length; RP++) {
          const AP = PP[RP];
          AP && JP.push(AP)
        }
        return JP
      }
      _rebuild() {
        const PP = this._vertexBuffers[AP.k.PositionKind];
        PP && (PP._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const RP = this._scene.activeCamera;
        return !!RP && (JP = JP || this._getActivePostProcesses(RP._postProcesses), !(!JP || 0 === JP.length || !this._scene.postProcessesEnabled) && (JP[0].activate(RP, PP, null !== JP && void 0 !== JP), !0))
      }
      directRender(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : PP.length;
        const GP = this._scene.Ky();
        for (let lP = 0; lP < SP; lP++) {
          lP < PP.length - 1 ? PP[lP + 1].activate(this._scene.activeCamera || this._scene, JP?.texture) : (JP ? GP.bindFramebuffer(JP, AP, void 0, void 0, RP, fP) : sP || GP.restoreDefaultFramebuffer(), GP._debugInsertMarker?.(`post process ${PP[lP].name} output`));
          const SP = PP[lP],
            wP = SP.apply();
          wP && (SP.onBeforeRenderObservable.notifyObservers(wP), this._prepareBuffers(), GP.bindBuffers(this._vertexBuffers, this._indexBuffer, wP), GP.drawElementsType(0, 0, 6), SP.onAfterRenderObservable.notifyObservers(wP))
        }
        GP.setDepthBuffer(!0), GP.setDepthWrite(!0)
      }
      _finalizeFrame(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const sP = this._scene.activeCamera;
        if (!sP) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (AP = AP || this._getActivePostProcesses(sP._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const SP = this._scene.Ky();
        for (let GP = 0, lP = AP.length; GP < lP; GP++) {
          const wP = AP[GP];
          if (GP < lP - 1 ? wP._outputTexture = AP[GP + 1].activate(sP, JP?.texture) : (JP ? (SP.bindFramebuffer(JP, RP, void 0, void 0, fP), wP._outputTexture = JP) : (SP.restoreDefaultFramebuffer(), wP._outputTexture = null), SP._debugInsertMarker?.(`post process ${AP[GP].name} output`)), PP) break;
          const IP = wP.apply();
          IP && (wP.onBeforeRenderObservable.notifyObservers(IP), this._prepareBuffers(), SP.bindBuffers(this._vertexBuffers, this._indexBuffer, IP), SP.drawElementsType(0, 0, 6), wP.onAfterRenderObservable.notifyObservers(IP))
        }
        SP.setDepthBuffer(!0), SP.setDepthWrite(!0), SP.setAlphaMode(0)
      }
      dispose() {
        const PP = this._vertexBuffers[AP.k.PositionKind];
        PP && (PP.dispose(), this._vertexBuffers[AP.k.PositionKind] = null), this._indexBuffer && (this._scene.Ky()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  44706: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => wP
    });
    var AP = RP(44662),
      fP = RP(40968);
    const sP = [],
      SP = [];
    let GP = !1;

    function lP(PP, JP) {
      for (; PP.length < JP;) PP.push(void 0)
    }
    class wP {
      set opaqueSortCompareFn(PP) {
        this._opaqueSortCompareFn = PP || wP.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(PP) {
        this._alphaTestSortCompareFn = PP || wP.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(PP) {
        this._transparentSortCompareFn = PP || wP.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = PP, this._opaqueSubMeshes = new AP.i(256), this._transparentSubMeshes = new AP.i(256), this._alphaTestSubMeshes = new AP.i(256), this._depthOnlySubMeshes = new AP.i(256), this._particleSystems = new AP.i(256), this._spriteManagers = new AP.i(256), this._empty = !0, this._edgesRenderers = new AP.e(16), this.disableDepthPrePass = !1, this._scene = JP, this.opaqueSortCompareFn = RP, this.alphaTestSortCompareFn = fP, this.transparentSortCompareFn = sP
      }
      render(PP, JP, RP, AP) {
        let fP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          SP = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          GP = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          lP = arguments.length > 8 ? arguments[8] : void 0;
        if (PP) return void PP(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const wP = this._scene.Ky();
        fP && 0 !== this._depthOnlySubMeshes.length && (wP.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), wP.setColorWrite(!0)), sP && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), SP && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const IP = wP.getStencilBuffer();
        if (wP.setStencilBuffer(!1), JP && this._renderSprites(), RP && this._renderParticles(AP), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), GP && (lP || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (wP.setStencilBuffer(IP), lP) lP(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const PP = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            PP.length && this._renderTransparent(PP)
          } else this._renderTransparent(this._transparentSubMeshes);
          wP.setAlphaMode(0)
        }
        if (wP.setStencilBuffer(!1), sP && this._edgesRenderers.length) {
          for (let PP = 0; PP < this._edgesRenderers.length; PP++) this._edgesRenderers.data[PP].render();
          wP.setAlphaMode(0)
        }
        wP.setStencilBuffer(IP)
      }
      _renderOpaqueSorted(PP) {
        wP._RenderSorted(PP, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(PP) {
        wP._RenderSorted(PP, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(PP) {
        wP._RenderSorted(PP, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(PP, JP, RP, AP, sP) {
        let IP, gP = 0;
        const jP = RP ? RP.globalPosition : wP._ZeroVector;
        if (AP && JP !== wP.PainterSortCompare)
          for (; gP < PP.length; gP++) IP = PP.data[gP], IP._alphaIndex = IP.getMesh().alphaIndex, IP._distanceToCamera = fP.s.Distance(IP.yE().iIP.centerWorld, jP);
        const vP = PP.length;
        let yP = PP.data;
        const zP = vP !== yP.length && !GP;
        if (zP) {
          for (GP = !0, lP(SP, vP), gP = 0; gP < vP; gP++) SP[gP] = yP[gP];
          yP = SP
        } else vP !== yP.length && (yP = yP.slice(0, vP));
        try {
          JP && wP._StableSort(yP, vP, JP), wP._DrawSorted(yP, vP, AP, sP)
        } finally {
          zP && (SP.fill(void 0, 0, vP), GP = !1)
        }
      }
      static _DrawSorted(PP, JP, RP, AP) {
        let fP;
        const sP = PP[0].getMesh().YM();
        for (let SP = 0; SP < JP; SP++) {
          if (fP = PP[SP], sP._activeMeshesFrozenButKeepClipping && !fP.isInFrustum(sP._frustumPlanes)) continue;
          let JP = !1;
          if (RP) {
            const PP = fP.ty();
            if (PP && PP.needDepthPrePass && !AP) {
              JP = !0;
              const RP = PP.YM().Ky();
              RP.setColorWrite(!1), RP.setAlphaMode(0), fP.render(!1), RP.setColorWrite(!0)
            }
          }
          const GP = fP._renderingMesh;
          !JP && GP._renderRunFollower(fP, RP) || fP.render(RP)
        }
      }
      static _StableSort(PP, JP, RP) {
        for (let AP = 0; AP < JP; AP += 16) {
          const fP = Math.min(AP + 16, JP);
          for (let JP = AP + 1; JP < fP; JP++) {
            const fP = PP[JP];
            let sP = AP,
              SP = JP;
            for (; sP < SP;) {
              const JP = sP + SP >>> 1;
              RP(fP, PP[JP]) < 0 ? SP = JP : sP = JP + 1
            }
            for (let RP = JP; RP > sP; RP--) PP[RP] = PP[RP - 1];
            PP[sP] = fP
          }
        }
        if (!(JP <= 16)) {
          lP(sP, JP);
          try {
            let AP = PP,
              fP = sP;
            for (let PP = 16; PP < JP; PP *= 2) {
              for (let SP = 0; SP < JP; SP += 2 * PP) {
                const sP = Math.min(SP + PP, JP),
                  GP = Math.min(SP + 2 * PP, JP);
                let lP = SP,
                  wP = sP,
                  IP = SP;
                if (sP < GP && RP(AP[sP], AP[sP - 1]) < 0)
                  for (; lP < sP && wP < GP;) fP[IP++] = RP(AP[wP], AP[lP]) < 0 ? AP[wP++] : AP[lP++];
                for (; lP < sP;) fP[IP++] = AP[lP++];
                for (; wP < GP;) fP[IP++] = AP[wP++]
              }
              const sP = fP;
              fP = AP, AP = sP
            }
            if (AP !== PP)
              for (let RP = 0; RP < JP; RP++) PP[RP] = AP[RP]
          } finally {
            sP.fill(void 0, 0, JP)
          }
        }
      }
      static defaultTransparentSortCompare(PP, JP) {
        return PP._alphaIndex > JP._alphaIndex ? 1 : PP._alphaIndex < JP._alphaIndex ? -1 : wP.backToFrontSortCompare(PP, JP)
      }
      static backToFrontSortCompare(PP, JP) {
        return PP._distanceToCamera < JP._distanceToCamera ? 1 : PP._distanceToCamera > JP._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(PP, JP) {
        return PP._distanceToCamera < JP._distanceToCamera ? -1 : PP._distanceToCamera > JP._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(PP, JP) {
        const RP = PP.getMesh(),
          AP = JP.getMesh();
        return RP.material && AP.material ? RP.material.uniqueId - AP.material.uniqueId : RP.uniqueId - AP.uniqueId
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
      dispatch(PP, JP, RP) {
        void 0 === JP && (JP = PP.getMesh()), void 0 === RP && (RP = PP.ty()), null !== RP && void 0 !== RP && (RP.needAlphaBlendingForMesh(JP) ? this._transparentSubMeshes.push(PP) : RP.needAlphaTestingForMesh(JP) ? (RP.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(PP), this._alphaTestSubMeshes.push(PP)) : (RP.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(PP), this._opaqueSubMeshes.push(PP)), JP._renderingGroup = this, JP._edgesRenderer && JP.isEnabled() && JP.isVisible && JP._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(JP._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(PP) {
        this._spriteManagers.push(PP), this._empty = !1
      }
      dispatchParticles(PP) {
        this._particleSystems.push(PP), this._empty = !1
      }
      _renderParticles(PP) {
        if (0 === this._particleSystems.length) return;
        const JP = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let RP = 0; RP < this._particleSystems.length; RP++) {
          const AP = this._particleSystems.data[RP];
          if (0 === (JP && JP.layerMask & AP.layerMask)) continue;
          const fP = AP.emitter;
          fP.position && PP && -1 === PP.indexOf(fP) || this._scene._activeParticles.addCount(AP.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const PP = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let JP = 0; JP < this._spriteManagers.length; JP++) {
          const RP = this._spriteManagers.data[JP];
          0 !== (PP && PP.layerMask & RP.layerMask) && RP.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    wP._ZeroVector = fP.s.Zero()
  },
  44697: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP = RP(44706);
    class fP {}
    class sP {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(PP) {
        this._disableDepthPrePass = PP;
        for (const JP of this._renderingGroups) JP.disableDepthPrePass = PP
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(PP) {
        PP !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = PP, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const PP of this._scene.meshes)
          if (PP.wW)
            for (const JP of PP.wW) JP._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const PP of this._scene.spriteManagers) PP._wasDispatched = !1;
        for (const PP of this._scene.jW) PP._wasDispatched = !1
      }
      constructor(PP) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new fP, this._maintainStateBetweenFrames = !1, this._scene = PP;
        for (let JP = sP.MIN_RENDERINGGROUPS; JP < sP.MAX_RENDERINGGROUPS; JP++) this._autoClearDepthStencil[JP] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(PP) {
        const JP = PP || 0;
        return this._prepareRenderingGroup(JP), this._renderingGroups[JP]
      }
      _clearDepthStencilBuffer() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.Ky().clear(null, !1, PP, JP), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(PP, JP, RP, AP) {
        let fP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          SP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          GP = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          lP = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          wP = arguments.length > 8 ? arguments[8] : void 0,
          IP = arguments.length > 9 ? arguments[9] : void 0;
        const gP = this._renderingGroupInfo;
        gP.Rp = this._scene, gP.camera = this._scene.activeCamera, gP.renderingManager = this;
        const jP = IP ?? this._scene.spriteManagers;
        if (jP && AP)
          for (let sP = 0; sP < jP.length; sP++) {
            const PP = jP[sP];
            this.dispatchSprites(PP)
          }
        for (let vP = sP.MIN_RENDERINGGROUPS; vP < sP.MAX_RENDERINGGROUPS; vP++) {
          this._depthStencilBufferAlreadyCleaned = vP === sP.MIN_RENDERINGGROUPS;
          const IP = this._renderingGroups[vP];
          if (!IP || IP._empty) continue;
          const jP = 1 << vP;
          if (gP.renderingGroupId = vP, this._scene.onBeforeRenderingGroupObservable.notifyObservers(gP, jP), sP.AUTOCLEAR) {
            const PP = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(vP) : this._autoClearDepthStencil[vP];
            PP && PP.autoClear && this._clearDepthStencilBuffer(PP.depth, PP.stencil)
          }
          for (let PP = 0, JP = this._scene._beforeRenderingGroupDrawStage; PP < JP.length; PP++) {
            JP[PP].action(vP)
          }
          IP.render(PP, AP, RP, JP, fP, SP, GP, lP, wP);
          for (let PP = 0, JP = this._scene._afterRenderingGroupDrawStage; PP < JP.length; PP++) {
            JP[PP].action(vP)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(gP, jP)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let PP = sP.MIN_RENDERINGGROUPS; PP < sP.MAX_RENDERINGGROUPS; PP++) {
            const JP = this._renderingGroups[PP];
            JP && JP.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let PP = sP.MIN_RENDERINGGROUPS; PP < sP.MAX_RENDERINGGROUPS; PP++) {
            const JP = this._renderingGroups[PP];
            JP && JP.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let PP = sP.MIN_RENDERINGGROUPS; PP < sP.MAX_RENDERINGGROUPS; PP++) {
          const JP = this._renderingGroups[PP];
          JP && JP.dispose()
        }
      }
      _prepareRenderingGroup(PP) {
        void 0 === this._renderingGroups[PP] && (this._renderingGroups[PP] = new AP.b(PP, this._scene, this._customOpaqueSortCompareFn[PP], this._customAlphaTestSortCompareFn[PP], this._customTransparentSortCompareFn[PP]), this._renderingGroups[PP].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(PP) {
        this.maintainStateBetweenFrames && PP._wasDispatched || (PP._wasDispatched = !0, this.getRenderingGroup(PP.renderingGroupId).dispatchSprites(PP))
      }
      dispatchParticles(PP) {
        this.maintainStateBetweenFrames && PP._wasDispatched || (PP._wasDispatched = !0, this.getRenderingGroup(PP.renderingGroupId).dispatchParticles(PP))
      }
      dispatch(PP, JP, RP) {
        void 0 === JP && (JP = PP.getMesh()), this.maintainStateBetweenFrames && PP._wasDispatched || (PP._wasDispatched = !0, this.getRenderingGroup(JP.renderingGroupId).dispatch(PP, JP, RP))
      }
      setRenderingOrder(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[PP] = JP, this._customAlphaTestSortCompareFn[PP] = RP, this._customTransparentSortCompareFn[PP] = AP, this._renderingGroups[PP]) {
          const JP = this._renderingGroups[PP];
          JP.opaqueSortCompareFn = this._customOpaqueSortCompareFn[PP], JP.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[PP], JP.transparentSortCompareFn = this._customTransparentSortCompareFn[PP]
        }
      }
      setRenderingAutoClearDepthStencil(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[PP] = {
          autoClear: JP,
          depth: RP,
          stencil: AP
        }
      }
      getAutoClearDepthStencilSetup(PP) {
        return this._autoClearDepthStencil[PP]
      }
    }
    sP.MAX_RENDERINGGROUPS = 4, sP.MIN_RENDERINGGROUPS = 0, sP.AUTOCLEAR = !0
  },
  44464: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    class AP {
      constructor(PP) {
        this._supportBlendParametersPerTarget = PP, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(PP) {
        this.setAlphaBlend(PP)
      }
      setAlphaBlend(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[JP] !== PP && (PP ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[JP] = PP, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(PP, JP, RP, AP) {
        this._blendConstants[0] === PP && this._blendConstants[1] === JP && this._blendConstants[2] === RP && this._blendConstants[3] === AP || (this._blendConstants[0] = PP, this._blendConstants[1] = JP, this._blendConstants[2] = RP, this._blendConstants[3] = AP, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(PP, JP, RP, AP) {
        const fP = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[fP + 0] === PP && this._blendFunctionParameters[fP + 1] === JP && this._blendFunctionParameters[fP + 2] === RP && this._blendFunctionParameters[fP + 3] === AP || (this._blendFunctionParameters[fP + 0] = PP, this._blendFunctionParameters[fP + 1] = JP, this._blendFunctionParameters[fP + 2] = RP, this._blendFunctionParameters[fP + 3] = AP, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(PP, JP) {
        const RP = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[RP + 0] === PP && this._blendEquationParameters[RP + 1] === JP || (this._blendEquationParameters[RP + 0] = PP, this._blendEquationParameters[RP + 1] = JP, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== JP && (this._numTargets = JP, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== RP && (this._blendDisabledTargetsMask = RP, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (PP.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === JP || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (JP > 1 && 0 !== RP && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & RP) ? PP.enable(PP.BLEND) : PP.disable(PP.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (PP.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (PP.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const AP = PP;
        if (this._isAlphaBlendDirty) {
          for (let fP = 0; fP < JP; fP++) {
            const JP = fP < this._numTargetEnabled ? fP : 0;
            this._alphaBlend[JP] && 0 === (RP & 1 << fP) ? AP.enableIndexed(PP.BLEND, fP) : AP.disableIndexed(PP.BLEND, fP)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let PP = 0; PP < JP; PP++) {
            const JP = PP < this._numTargetEnabled ? 4 * PP : 0;
            AP.blendFuncSeparateIndexed(PP, this._blendFunctionParameters[JP + 0], this._blendFunctionParameters[JP + 1], this._blendFunctionParameters[JP + 2], this._blendFunctionParameters[JP + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let PP = 0; PP < JP; PP++) {
            const JP = PP < this._numTargetEnabled ? 2 * PP : 0;
            AP.blendEquationSeparateIndexed(PP, this._blendEquationParameters[JP + 0], this._blendEquationParameters[JP + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(PP, JP) {
        let RP = 32774;
        switch (PP) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, JP);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, JP);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, JP);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, JP);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, JP);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, JP);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, JP);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, JP);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, JP);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, JP);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, JP);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, JP);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, JP);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, JP);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, JP);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, JP);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, JP), RP = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, JP), RP = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, JP);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, JP)
        }
        this.setAlphaEquationParameters(RP, RP, JP)
      }
    }
  },
  44745: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {}
    AP._IsPickingAvailable = !1
  },
  44646: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GR,
      f: () => sR
    });
    var AP = RP(44651),
      fP = RP(44446),
      sP = RP(44455),
      SP = RP(40997),
      GP = RP(44662);
    class lP {
      constructor() {
        this._count = 0, this._data = {}
      }
      Wk(PP) {
        this.clear(), PP.forEach(((PP, JP) => this.add(PP, JP)))
      }
      get(PP) {
        const JP = this._data[PP];
        if (void 0 !== JP) return JP
      }
      getOrAddWithFactory(PP, JP) {
        let RP = this.get(PP);
        return void 0 !== RP || (RP = JP(PP), RP && this.add(PP, RP)), RP
      }
      getOrAdd(PP, JP) {
        const RP = this.get(PP);
        return void 0 !== RP ? RP : (this.add(PP, JP), JP)
      }
      contains(PP) {
        return void 0 !== this._data[PP]
      }
      add(PP, JP) {
        return void 0 === this._data[PP] && (this._data[PP] = JP, ++this._count, !0)
      }
      set(PP, JP) {
        return void 0 !== this._data[PP] && (this._data[PP] = JP, !0)
      }
      getAndRemove(PP) {
        const JP = this.get(PP);
        return void 0 !== JP ? (delete this._data[PP], --this._count, JP) : null
      }
      remove(PP) {
        return !!this.contains(PP) && (delete this._data[PP], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(PP) {
        for (const JP in this._data) {
          PP(JP, this._data[JP])
        }
      }
      first(PP) {
        for (const JP in this._data) {
          const RP = PP(JP, this._data[JP]);
          if (RP) return RP
        }
        return null
      }
    }
    var wP = RP(44578),
      IP = RP(40968),
      gP = RP(44664),
      jP = RP(44672),
      vP = RP(44677);
    class yP {
      constructor(PP, JP, RP, AP, fP, sP) {
        this.source = PP, this.pointerX = JP, this.pointerY = RP, this.meshUnderPointer = AP, this.sourceEvent = fP, this.additionalData = sP
      }
      static CreateNew(PP, JP, RP) {
        const AP = PP.YM();
        return new yP(PP, AP.pointerX, AP.pointerY, AP.meshUnderPointer || PP, JP, RP)
      }
      static CreateNewFromSprite(PP, JP, RP, AP) {
        return new yP(PP, JP.pointerX, JP.pointerY, JP.meshUnderPointer, RP, AP)
      }
      static CreateNewFromScene(PP, JP) {
        return new yP(null, PP.pointerX, PP.pointerY, PP.meshUnderPointer, JP)
      }
      static CreateNewFromPrimitive(PP, JP, RP, AP) {
        return new yP(PP, JP.x, JP.y, null, RP, AP)
      }
    }
    var zP = RP(44688),
      pP = RP(44692),
      xP = RP(44697),
      LP = RP(44713),
      HP = RP(44414),
      ZP = RP(40988),
      nP = RP(44430),
      DP = RP(44722);
    class TP {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const PP in TP.Triggers)
          if (Object.prototype.hasOwnProperty.call(TP.Triggers, PP)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const PP in TP.Triggers)
          if (Object.prototype.hasOwnProperty.call(TP.Triggers, PP)) {
            const JP = parseInt(PP);
            if (JP >= 1 && JP <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(PP) {
        for (const JP in TP.Triggers)
          if (Object.prototype.hasOwnProperty.call(TP.Triggers, JP)) {
            if (parseInt(JP) === PP) return !0
          } return !1
      }
    }
    TP.Triggers = {};
    var hP, aP, YP, iP, WP, mP, OP, rP = RP(44731);
    ! function(PP) {
      PP[PP.Generic = 0] = "Generic", PP[PP.Keyboard = 1] = "Keyboard", PP[PP.Mouse = 2] = "Mouse", PP[PP.Touch = 3] = "Touch", PP[PP.DualShock = 4] = "DualShock", PP[PP.Xbox = 5] = "Xbox", PP[PP.Switch = 6] = "Switch", PP[PP.DualSense = 7] = "DualSense"
    }(hP || (hP = {})),
    function(PP) {
      PP[PP.Horizontal = 0] = "Horizontal", PP[PP.Vertical = 1] = "Vertical", PP[PP.LeftClick = 2] = "LeftClick", PP[PP.MiddleClick = 3] = "MiddleClick", PP[PP.RightClick = 4] = "RightClick", PP[PP.BrowserBack = 5] = "BrowserBack", PP[PP.BrowserForward = 6] = "BrowserForward", PP[PP.MouseWheelX = 7] = "MouseWheelX", PP[PP.MouseWheelY = 8] = "MouseWheelY", PP[PP.MouseWheelZ = 9] = "MouseWheelZ", PP[PP.Move = 12] = "Move"
    }(aP || (aP = {})),
    function(PP) {
      PP[PP.Horizontal = 0] = "Horizontal", PP[PP.Vertical = 1] = "Vertical", PP[PP.LeftClick = 2] = "LeftClick", PP[PP.MiddleClick = 3] = "MiddleClick", PP[PP.RightClick = 4] = "RightClick", PP[PP.BrowserBack = 5] = "BrowserBack", PP[PP.BrowserForward = 6] = "BrowserForward", PP[PP.MouseWheelX = 7] = "MouseWheelX", PP[PP.MouseWheelY = 8] = "MouseWheelY", PP[PP.MouseWheelZ = 9] = "MouseWheelZ", PP[PP.DeltaHorizontal = 10] = "DeltaHorizontal", PP[PP.DeltaVertical = 11] = "DeltaVertical"
    }(YP || (YP = {})),
    function(PP) {
      PP[PP.Cross = 0] = "Cross", PP[PP.Circle = 1] = "Circle", PP[PP.Square = 2] = "Square", PP[PP.Triangle = 3] = "Triangle", PP[PP.L1 = 4] = "L1", PP[PP.R1 = 5] = "R1", PP[PP.L2 = 6] = "L2", PP[PP.R2 = 7] = "R2", PP[PP.Share = 8] = "Share", PP[PP.Options = 9] = "Options", PP[PP.L3 = 10] = "L3", PP[PP.R3 = 11] = "R3", PP[PP.DPadUp = 12] = "DPadUp", PP[PP.DPadDown = 13] = "DPadDown", PP[PP.DPadLeft = 14] = "DPadLeft", PP[PP.DPadRight = 15] = "DPadRight", PP[PP.Home = 16] = "Home", PP[PP.TouchPad = 17] = "TouchPad", PP[PP.LStickXAxis = 18] = "LStickXAxis", PP[PP.LStickYAxis = 19] = "LStickYAxis", PP[PP.RStickXAxis = 20] = "RStickXAxis", PP[PP.RStickYAxis = 21] = "RStickYAxis"
    }(iP || (iP = {})),
    function(PP) {
      PP[PP.Cross = 0] = "Cross", PP[PP.Circle = 1] = "Circle", PP[PP.Square = 2] = "Square", PP[PP.Triangle = 3] = "Triangle", PP[PP.L1 = 4] = "L1", PP[PP.R1 = 5] = "R1", PP[PP.L2 = 6] = "L2", PP[PP.R2 = 7] = "R2", PP[PP.Create = 8] = "Create", PP[PP.Options = 9] = "Options", PP[PP.L3 = 10] = "L3", PP[PP.R3 = 11] = "R3", PP[PP.DPadUp = 12] = "DPadUp", PP[PP.DPadDown = 13] = "DPadDown", PP[PP.DPadLeft = 14] = "DPadLeft", PP[PP.DPadRight = 15] = "DPadRight", PP[PP.Home = 16] = "Home", PP[PP.TouchPad = 17] = "TouchPad", PP[PP.LStickXAxis = 18] = "LStickXAxis", PP[PP.LStickYAxis = 19] = "LStickYAxis", PP[PP.RStickXAxis = 20] = "RStickXAxis", PP[PP.RStickYAxis = 21] = "RStickYAxis"
    }(WP || (WP = {})),
    function(PP) {
      PP[PP.A = 0] = "A", PP[PP.B = 1] = "B", PP[PP.X = 2] = "X", PP[PP.Y = 3] = "Y", PP[PP.LB = 4] = "LB", PP[PP.RB = 5] = "RB", PP[PP.LT = 6] = "LT", PP[PP.RT = 7] = "RT", PP[PP.Back = 8] = "Back", PP[PP.Start = 9] = "Start", PP[PP.LS = 10] = "LS", PP[PP.RS = 11] = "RS", PP[PP.DPadUp = 12] = "DPadUp", PP[PP.DPadDown = 13] = "DPadDown", PP[PP.DPadLeft = 14] = "DPadLeft", PP[PP.DPadRight = 15] = "DPadRight", PP[PP.Home = 16] = "Home", PP[PP.LStickXAxis = 17] = "LStickXAxis", PP[PP.LStickYAxis = 18] = "LStickYAxis", PP[PP.RStickXAxis = 19] = "RStickXAxis", PP[PP.RStickYAxis = 20] = "RStickYAxis"
    }(mP || (mP = {})),
    function(PP) {
      PP[PP.B = 0] = "B", PP[PP.A = 1] = "A", PP[PP.Y = 2] = "Y", PP[PP.X = 3] = "X", PP[PP.L = 4] = "L", PP[PP.R = 5] = "R", PP[PP.ZL = 6] = "ZL", PP[PP.ZR = 7] = "ZR", PP[PP.Minus = 8] = "Minus", PP[PP.Plus = 9] = "Plus", PP[PP.LS = 10] = "LS", PP[PP.RS = 11] = "RS", PP[PP.DPadUp = 12] = "DPadUp", PP[PP.DPadDown = 13] = "DPadDown", PP[PP.DPadLeft = 14] = "DPadLeft", PP[PP.DPadRight = 15] = "DPadRight", PP[PP.Home = 16] = "Home", PP[PP.Capture = 17] = "Capture", PP[PP.LStickXAxis = 18] = "LStickXAxis", PP[PP.LStickYAxis = 19] = "LStickYAxis", PP[PP.RStickXAxis = 20] = "RStickXAxis", PP[PP.RStickYAxis = 21] = "RStickYAxis"
    }(OP || (OP = {}));
    var XP = RP(44740);
    class oP {
      static CreateDeviceEvent(PP, JP, RP, AP, fP, sP, SP) {
        switch (PP) {
          case hP.Keyboard:
            return this._CreateKeyboardEvent(RP, AP, fP, sP);
          case hP.Mouse:
            if (RP === aP.MouseWheelX || RP === aP.MouseWheelY || RP === aP.MouseWheelZ) return this._CreateWheelEvent(PP, JP, RP, AP, fP, sP);
          case hP.Touch:
            return this._CreatePointerEvent(PP, JP, RP, AP, fP, sP, SP);
          default:
            throw `Unable to generate event for device ${hP[PP]}`
        }
      }
      static _CreatePointerEvent(PP, JP, RP, AP, fP, sP, SP) {
        const GP = this._CreateMouseEvent(PP, JP, RP, AP, fP, sP);
        PP === hP.Mouse ? (GP.deviceType = hP.Mouse, GP.pointerId = 1, GP.pointerType = "mouse") : (GP.deviceType = hP.Touch, GP.pointerId = SP ?? JP, GP.pointerType = "touch");
        let lP = 0;
        return lP += fP.pollInput(PP, JP, aP.LeftClick), lP += 2 * fP.pollInput(PP, JP, aP.RightClick), lP += 4 * fP.pollInput(PP, JP, aP.MiddleClick), GP.buttons = lP, RP === aP.Move ? GP.type = "pointermove" : RP >= aP.LeftClick && RP <= aP.RightClick && (GP.type = 1 === AP ? "pointerdown" : "pointerup", GP.button = RP - 2), GP
      }
      static _CreateWheelEvent(PP, JP, RP, AP, fP, sP) {
        const SP = this._CreateMouseEvent(PP, JP, RP, AP, fP, sP);
        switch (SP.pointerId = 1, SP.type = "wheel", SP.deltaMode = XP.c.DOM_DELTA_PIXEL, SP.deltaX = 0, SP.deltaY = 0, SP.deltaZ = 0, RP) {
          case aP.MouseWheelX:
            SP.deltaX = AP;
            break;
          case aP.MouseWheelY:
            SP.deltaY = AP;
            break;
          case aP.MouseWheelZ:
            SP.deltaZ = AP
        }
        return SP
      }
      static _CreateMouseEvent(PP, JP, RP, AP, fP, sP) {
        const SP = this._CreateEvent(sP),
          GP = fP.pollInput(PP, JP, aP.Horizontal),
          lP = fP.pollInput(PP, JP, aP.Vertical);
        return sP ? (SP.movementX = 0, SP.movementY = 0, SP.offsetX = SP.movementX - sP.getBoundingClientRect().x, SP.offsetY = SP.movementY - sP.getBoundingClientRect().y) : (SP.movementX = fP.pollInput(PP, JP, 10), SP.movementY = fP.pollInput(PP, JP, 11), SP.offsetX = 0, SP.offsetY = 0), this._CheckNonCharacterKeys(SP, fP), SP.clientX = GP, SP.clientY = lP, SP.x = GP, SP.y = lP, SP.deviceType = PP, SP.deviceSlot = JP, SP.inputIndex = RP, SP
      }
      static _CreateKeyboardEvent(PP, JP, RP, AP) {
        const fP = this._CreateEvent(AP);
        return this._CheckNonCharacterKeys(fP, RP), fP.deviceType = hP.Keyboard, fP.deviceSlot = 0, fP.inputIndex = PP, fP.type = 1 === JP ? "keydown" : "keyup", fP.key = String.fromCharCode(PP), fP.keyCode = PP, fP
      }
      static _CheckNonCharacterKeys(PP, JP) {
        const RP = JP.isDeviceAvailable(hP.Keyboard),
          AP = RP && 1 === JP.pollInput(hP.Keyboard, 0, 18),
          fP = RP && 1 === JP.pollInput(hP.Keyboard, 0, 17),
          sP = RP && (1 === JP.pollInput(hP.Keyboard, 0, 91) || 1 === JP.pollInput(hP.Keyboard, 0, 92) || 1 === JP.pollInput(hP.Keyboard, 0, 93)),
          SP = RP && 1 === JP.pollInput(hP.Keyboard, 0, 16);
        PP.altKey = AP, PP.ctrlKey = fP, PP.metaKey = sP, PP.shiftKey = SP
      }
      static _CreateEvent(PP) {
        const JP = {
          preventDefault: () => {}
        };
        return JP.target = PP, JP
      }
    }
    class NP {
      constructor(PP, JP, RP) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(PP, JP, ((PP, JP, AP, fP) => {
          const sP = oP.CreateDeviceEvent(PP, JP, AP, fP, this);
          RP(PP, JP, sP)
        })) : this._createDummyNativeInput()
      }
      pollInput(PP, JP, RP) {
        return this._nativeInput.pollInput(PP, JP, RP)
      }
      isDeviceAvailable(PP) {
        return PP === hP.Mouse || PP === hP.Touch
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
    const cP = Object.keys(aP).length / 2;
    class FP {
      constructor(PP, JP, RP, fP) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = AP.e.IsSafari(), this._usingMacOs = (0, HP.h)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = PP => {}, this._keyboardUpEvent = PP => {}, this._keyboardBlurEvent = PP => {}, this._pointerMoveEvent = PP => {}, this._pointerDownEvent = PP => {}, this._pointerUpEvent = PP => {}, this._pointerCancelEvent = PP => {}, this._pointerCancelTouch = PP => {}, this._pointerLeaveEvent = PP => {}, this._pointerWheelEvent = PP => {}, this._pointerBlurEvent = PP => {}, this._pointerMacOsChromeOutEvent = PP => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, HP.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, HP.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = PP => {}, this._gamepadDisconnectedEvent = PP => {}, this._eventPrefix = AP.e.GetPointerPrefix(PP), this._engine = PP, this._onDeviceConnected = JP, this._onDeviceDisconnected = RP, this._onInputChanged = fP, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(PP, JP, RP) {
        const fP = this._inputs[PP][JP];
        if (!fP) throw `Unable to find device ${hP[PP]}`;
        PP >= hP.DualShock && PP <= hP.DualSense && this._updateDevice(PP, JP, RP);
        const sP = fP[RP];
        if (void 0 === sP) throw `Unable to find input ${RP} for device ${hP[PP]} in slot ${JP}`;
        return RP === aP.Move && AP.e.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), sP
      }
      isDeviceAvailable(PP) {
        return void 0 !== this._inputs[PP]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const PP = this?._engine.getInputElement();
        if (PP && (!this._eventsAttached || this._elementToAttachTo !== PP)) {
          if (this._disableEvents(), this._inputs)
            for (const PP of this._inputs)
              if (PP)
                for (const JP in PP) {
                  const RP = PP[+JP];
                  if (RP)
                    for (let PP = 0; PP < RP.length; PP++) RP[PP] = 0
                }
          this._elementToAttachTo = PP, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const PP = navigator.getGamepads();
          for (const JP of PP) JP && this._addGamePad(JP)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(hP.Mouse, 0, 0, 0)
      }
      _addGamePad(PP) {
        const JP = this._getGamepadDeviceType(PP.id),
          RP = PP.index;
        this._gamepads = this._gamepads || new Array(PP.index + 1), this._registerDevice(JP, RP, PP.buttons.length + PP.axes.length), this._gamepads[RP] = JP
      }
      _addPointerDevice(PP, JP, RP, AP) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(PP, JP, cP);
        const fP = this._inputs[PP][JP];
        fP[0] = RP, fP[1] = AP
      }
      _registerDevice(PP, JP, RP) {
        if (void 0 === JP) throw `Unable to register device ${hP[PP]} to undefined slot.`;
        if (this._inputs[PP] || (this._inputs[PP] = {}), !this._inputs[PP][JP]) {
          const AP = new Array(RP);
          AP.fill(0), this._inputs[PP][JP] = AP, this._onDeviceConnected(PP, JP)
        }
      }
      _unregisterDevice(PP, JP) {
        this._inputs[PP][JP] && (delete this._inputs[PP][JP], this._onDeviceDisconnected(PP, JP))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = PP => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(hP.Keyboard, 0, 255));
          const JP = this._inputs[hP.Keyboard][0];
          if (JP) {
            JP[PP.keyCode] = 1;
            const RP = PP;
            RP.inputIndex = PP.keyCode, this._usingMacOs && PP.metaKey && "Meta" !== PP.key && (this._metaKeys.includes(PP.keyCode) || this._metaKeys.push(PP.keyCode)), this._onInputChanged(hP.Keyboard, 0, RP)
          }
        }, this._keyboardUpEvent = PP => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(hP.Keyboard, 0, 255));
          const JP = this._inputs[hP.Keyboard][0];
          if (JP) {
            JP[PP.keyCode] = 0;
            const RP = PP;
            if (RP.inputIndex = PP.keyCode, this._usingMacOs && "Meta" === PP.key && this._metaKeys.length > 0) {
              for (const PP of this._metaKeys) {
                const RP = oP.CreateDeviceEvent(hP.Keyboard, 0, PP, 0, this, this._elementToAttachTo);
                JP[PP] = 0, this._onInputChanged(hP.Keyboard, 0, RP)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(hP.Keyboard, 0, RP)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const PP = this._inputs[hP.Keyboard][0];
            for (let JP = 0; JP < PP.length; JP++)
              if (0 !== PP[JP]) {
                PP[JP] = 0;
                const RP = oP.CreateDeviceEvent(hP.Keyboard, 0, JP, 0, this, this._elementToAttachTo);
                this._onInputChanged(hP.Keyboard, 0, RP)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, HP.h)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let AP = 0; AP < this._maxTouchPoints; AP++) this._activeTouchIds[AP] = -1;
        this._pointerMoveEvent = PP => {
          const JP = this._getPointerType(PP);
          let RP = JP === hP.Mouse ? 0 : this._activeTouchIds.indexOf(PP.pointerId);
          if (JP === hP.Touch && -1 === RP) {
            if (0 === PP.buttons) return;
            const fP = this._activeTouchIds.indexOf(-1);
            if (!(fP >= 0)) return void AP.e.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            RP = fP, this._activeTouchIds[fP] = PP.pointerId, this._onDeviceConnected(JP, RP)
          }
          this._inputs[JP] || (this._inputs[JP] = {}), this._inputs[JP][RP] || this._addPointerDevice(JP, RP, PP.clientX, PP.clientY);
          const fP = this._inputs[JP][RP];
          if (fP) {
            const AP = PP;
            AP.inputIndex = aP.Move, fP[aP.Horizontal] = PP.clientX, fP[aP.Vertical] = PP.clientY, JP === hP.Touch && 0 === fP[aP.LeftClick] && (fP[aP.LeftClick] = 1), void 0 === PP.pointerId && (PP.pointerId = this._mouseId), this._onInputChanged(JP, RP, AP), this._usingSafari || -1 === PP.button || (AP.inputIndex = PP.button + 2, fP[PP.button + 2] = fP[PP.button + 2] ? 0 : 1, this._onInputChanged(JP, RP, AP))
          }
        }, this._pointerDownEvent = PP => {
          const JP = this._getPointerType(PP);
          let RP = JP === hP.Mouse ? 0 : PP.pointerId;
          if (JP === hP.Touch) {
            let JP = this._activeTouchIds.indexOf(PP.pointerId);
            if (-1 === JP && (JP = this._activeTouchIds.indexOf(-1)), !(JP >= 0)) return void AP.e.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            RP = JP, this._activeTouchIds[JP] = PP.pointerId
          }
          this._inputs[JP] || (this._inputs[JP] = {}), this._inputs[JP][RP] ? JP === hP.Touch && this._onDeviceConnected(JP, RP) : this._addPointerDevice(JP, RP, PP.clientX, PP.clientY);
          const fP = this._inputs[JP][RP];
          if (fP) {
            const AP = fP[aP.Horizontal],
              SP = fP[aP.Vertical];
            if (JP === hP.Mouse) {
              if (void 0 === PP.pointerId && (PP.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (sP) {}
            } else if (PP.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(PP.pointerId)
            } catch (sP) {}
            fP[aP.Horizontal] = PP.clientX, fP[aP.Vertical] = PP.clientY, fP[PP.button + 2] = 1;
            const GP = PP;
            GP.inputIndex = PP.button + 2, this._onInputChanged(JP, RP, GP), AP === PP.clientX && SP === PP.clientY || (GP.inputIndex = aP.Move, this._onInputChanged(JP, RP, GP))
          }
        }, this._pointerUpEvent = PP => {
          const JP = this._getPointerType(PP),
            RP = JP === hP.Mouse ? 0 : this._activeTouchIds.indexOf(PP.pointerId);
          if (JP === hP.Touch) {
            if (-1 === RP) return;
            this._activeTouchIds[RP] = -1
          }
          const AP = this._inputs[JP]?.[RP];
          let fP = PP.button,
            sP = AP && 0 !== AP[fP + 2];
          if (!sP && this._isUsingFirefox && this._usingMacOs && AP && (fP = 2 === fP ? 0 : 2, sP = 0 !== AP[fP + 2]), sP) {
            const sP = AP[aP.Horizontal],
              SP = AP[aP.Vertical];
            AP[aP.Horizontal] = PP.clientX, AP[aP.Vertical] = PP.clientY, AP[fP + 2] = 0;
            const GP = PP;
            void 0 === PP.pointerId && (PP.pointerId = this._mouseId), sP === PP.clientX && SP === PP.clientY || (GP.inputIndex = aP.Move, this._onInputChanged(JP, RP, GP)), GP.inputIndex = fP + 2, JP === hP.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : PP.pointerId && this._elementToAttachTo.hasPointerCapture?.(PP.pointerId) && this._elementToAttachTo.releasePointerCapture(PP.pointerId), this._onInputChanged(JP, RP, GP), JP === hP.Touch && this._onDeviceDisconnected(JP, RP)
          }
        }, this._pointerCancelTouch = PP => {
          const JP = this._activeTouchIds.indexOf(PP);
          if (-1 === JP) return;
          this._elementToAttachTo.hasPointerCapture?.(PP) && this._elementToAttachTo.releasePointerCapture(PP), this._inputs[hP.Touch][JP][aP.LeftClick] = 0;
          const RP = oP.CreateDeviceEvent(hP.Touch, JP, aP.LeftClick, 0, this, this._elementToAttachTo, PP);
          this._onInputChanged(hP.Touch, JP, RP), this._activeTouchIds[JP] = -1, this._onDeviceDisconnected(hP.Touch, JP)
        }, this._pointerCancelEvent = PP => {
          if ("mouse" === PP.pointerType) {
            const PP = this._inputs[hP.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let JP = aP.LeftClick; JP <= aP.BrowserForward; JP++)
              if (1 === PP[JP]) {
                PP[JP] = 0;
                const RP = oP.CreateDeviceEvent(hP.Mouse, 0, JP, 0, this, this._elementToAttachTo);
                this._onInputChanged(hP.Mouse, 0, RP)
              }
          } else this._pointerCancelTouch(PP.pointerId)
        }, this._pointerLeaveEvent = PP => {
          "pen" === PP.pointerType && this._pointerCancelTouch(PP.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let PP = !1;
        const JP = function() {};
        try {
          const RP = Object.defineProperty({}, "passive", {
            get: function() {
              PP = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", JP, RP), this._elementToAttachTo.removeEventListener("test", JP, RP)
        } catch (RP) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(hP.Mouse)) {
            const PP = this._inputs[hP.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let JP = aP.LeftClick; JP <= aP.BrowserForward; JP++)
              if (1 === PP[JP]) {
                PP[JP] = 0;
                const RP = oP.CreateDeviceEvent(hP.Mouse, 0, JP, 0, this, this._elementToAttachTo);
                this._onInputChanged(hP.Mouse, 0, RP)
              }
          }
          if (this.isDeviceAvailable(hP.Touch)) {
            const PP = this._inputs[hP.Touch];
            for (let JP = 0; JP < this._activeTouchIds.length; JP++) {
              const RP = this._activeTouchIds[JP];
              if (this._elementToAttachTo.hasPointerCapture?.(RP) && this._elementToAttachTo.releasePointerCapture(RP), -1 !== RP && 1 === PP[JP]?.[aP.LeftClick]) {
                PP[JP][aP.LeftClick] = 0;
                const AP = oP.CreateDeviceEvent(hP.Touch, JP, aP.LeftClick, 0, this, this._elementToAttachTo, RP);
                this._onInputChanged(hP.Touch, JP, AP), this._activeTouchIds[JP] = -1, this._onDeviceDisconnected(hP.Touch, JP)
              }
            }
          }
        }, this._pointerWheelEvent = PP => {
          const JP = hP.Mouse;
          this._inputs[JP] || (this._inputs[JP] = []), this._inputs[JP][0] || (this._pointerActive = !0, this._registerDevice(JP, 0, cP));
          const RP = this._inputs[JP][0];
          if (RP) {
            RP[aP.MouseWheelX] = PP.deltaX || 0, RP[aP.MouseWheelY] = PP.deltaY || PP.wheelDelta || 0, RP[aP.MouseWheelZ] = PP.deltaZ || 0;
            const AP = PP;
            void 0 === PP.pointerId && (PP.pointerId = this._mouseId), 0 !== RP[aP.MouseWheelX] && (AP.inputIndex = aP.MouseWheelX, this._onInputChanged(JP, 0, AP)), 0 !== RP[aP.MouseWheelY] && (AP.inputIndex = aP.MouseWheelY, this._onInputChanged(JP, 0, AP)), 0 !== RP[aP.MouseWheelZ] && (AP.inputIndex = aP.MouseWheelZ, this._onInputChanged(JP, 0, AP))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = PP => {
          PP.buttons > 1 && this._pointerCancelEvent(PP)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!PP && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(hP.Mouse)) {
            const PP = this._inputs[hP.Mouse][0];
            PP[aP.MouseWheelX] = 0, PP[aP.MouseWheelY] = 0, PP[aP.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = PP => {
          this._addGamePad(PP.gamepad)
        }, this._gamepadDisconnectedEvent = PP => {
          if (this._gamepads) {
            const JP = this._getGamepadDeviceType(PP.gamepad.id),
              RP = PP.gamepad.index;
            this._unregisterDevice(JP, RP), delete this._gamepads[RP]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(PP, JP, RP) {
        const AP = navigator.getGamepads()[JP];
        if (AP && PP === this._gamepads[JP]) {
          const fP = this._inputs[PP][JP];
          RP >= AP.buttons.length ? fP[RP] = AP.axes[RP - AP.buttons.length].valueOf() : fP[RP] = AP.buttons[RP].value
        }
      }
      _getGamepadDeviceType(PP) {
        return -1 !== PP.indexOf("054c") ? -1 !== PP.indexOf("0ce6") ? hP.DualSense : hP.DualShock : -1 !== PP.indexOf("Xbox One") || -1 !== PP.search("Xbox 360") || -1 !== PP.search("xinput") || -1 !== PP.indexOf("045e") && -1 === PP.indexOf("Surface Dock") ? hP.Xbox : -1 !== PP.indexOf("057e") ? hP.Switch : hP.Generic
      }
      _getPointerType(PP) {
        let JP = hP.Mouse;
        return ("touch" === PP.pointerType || "pen" === PP.pointerType || PP.touches) && (JP = hP.Touch), JP
      }
    }
    class kP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = JP, this.deviceSlot = RP, this.onInputChangedObservable = new SP.b, this._deviceInputSystem = PP
      }
      getInput(PP) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, PP)
      }
    }
    class qP {
      constructor(PP) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = PP => {
          for (let JP = 0; JP < this._devices.length; JP++) {
            const RP = this._devices[JP];
            for (const AP in RP) {
              const RP = +AP;
              PP._addDevice(new kP(this._deviceInputSystem, JP, RP))
            }
          }
          this._registeredManagers.push(PP)
        }, this.unregisterManager = PP => {
          const JP = this._registeredManagers.indexOf(PP);
          JP > -1 && this._registeredManagers.splice(JP, 1)
        };
        const JP = Object.keys(hP).length / 2;
        this._devices = new Array(JP);
        const RP = (PP, JP) => {
            this._devices[PP] || (this._devices[PP] = new Array), this._devices[PP][JP] || (this._devices[PP][JP] = JP);
            for (const RP of this._registeredManagers) {
              const AP = new kP(this._deviceInputSystem, PP, JP);
              RP._addDevice(AP)
            }
          },
          AP = (PP, JP) => {
            this._devices[PP]?.[JP] && delete this._devices[PP][JP];
            for (const RP of this._registeredManagers) RP._removeDevice(PP, JP)
          },
          fP = (PP, JP, RP) => {
            if (RP)
              for (const AP of this._registeredManagers) AP._onInputChanged(PP, JP, RP)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new NP(RP, AP, fP) : this._deviceInputSystem = new FP(PP, RP, AP, fP)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class eP {
      getDeviceSource(PP, JP) {
        if (void 0 === JP) {
          if (void 0 === this._firstDevice[PP]) return null;
          JP = this._firstDevice[PP]
        }
        return this._devices[PP] && void 0 !== this._devices[PP][JP] ? this._devices[PP][JP] : null
      }
      getDeviceSources(PP) {
        return this._devices[PP] ? this._devices[PP].filter((PP => !!PP)) : []
      }
      constructor(PP) {
        const JP = Object.keys(hP).length / 2;
        this._devices = new Array(JP), this._firstDevice = new Array(JP), this._engine = PP, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new qP(PP)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new SP.b((PP => {
          for (const JP of this._devices)
            if (JP)
              for (const RP of JP) RP && this.onDeviceConnectedObservable.notifyObserver(PP, RP)
        })), this.onDeviceDisconnectedObservable = new SP.b, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = PP.PU.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.PU.remove(this._onDisposeObserver)
      }
      _addDevice(PP) {
        this._devices[PP.deviceType] || (this._devices[PP.deviceType] = []), this._devices[PP.deviceType][PP.deviceSlot] || (this._devices[PP.deviceType][PP.deviceSlot] = PP, this._updateFirstDevices(PP.deviceType)), this.onDeviceConnectedObservable.notifyObservers(PP)
      }
      _removeDevice(PP, JP) {
        const RP = this._devices[PP]?.[JP];
        this.onDeviceDisconnectedObservable.notifyObservers(RP), this._devices[PP]?.[JP] && delete this._devices[PP][JP], this._updateFirstDevices(PP)
      }
      _onInputChanged(PP, JP, RP) {
        this._devices[PP]?.[JP]?.onInputChangedObservable.notifyObservers(RP)
      }
      _updateFirstDevices(PP) {
        switch (PP) {
          case hP.Keyboard:
          case hP.Mouse:
            this._firstDevice[PP] = 0;
            break;
          case hP.Touch:
          case hP.DualSense:
          case hP.DualShock:
          case hP.Xbox:
          case hP.Switch:
          case hP.Generic: {
            delete this._firstDevice[PP];
            const JP = this._devices[PP];
            if (JP)
              for (let RP = 0; RP < JP.length; RP++)
                if (JP[RP]) {
                  this._firstDevice[PP] = RP;
                  break
                } break
          }
        }
      }
    }
    var dP = RP(44745);
    class KP {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get II() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(PP) {
        this._singleClick = PP
      }
      set II(PP) {
        this._doubleClick = PP
      }
      set hasSwiped(PP) {
        this._hasSwiped = PP
      }
      set ignore(PP) {
        this._ignore = PP
      }
    }
    class BP {
      constructor(PP) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new IP.o(0, 0), this._previousStartingPointerPosition = new IP.o(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = PP || ZP.b.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(PP) {
        return this._meshUnderPointerId[PP] || null
      }
      get unTranslatedPointer() {
        return new IP.o(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(PP) {
        this._pointerX = PP
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(PP) {
        this._pointerY = PP
      }
      _updatePointerPosition(PP) {
        const JP = this._scene.Ky().getInputElementClientRect();
        JP && (this._pointerX = PP.clientX - JP.left, this._pointerY = PP.clientY - JP.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(PP, JP) {
        const RP = this._scene,
          AP = RP.Ky(),
          fP = AP.getInputElement();
        fP && (fP.tabIndex = AP.canvasTabIndex, RP.doNotHandleCursors || (fP.style.cursor = RP.defaultCursor)), this._setCursorAndPointerOverMesh(PP, JP, RP);
        for (const GP of RP._pointerMoveStage) {
          PP = PP || this._pickMove(JP);
          const RP = !!PP?.pickedMesh;
          PP = GP.action(this._unTranslatedPointerX, this._unTranslatedPointerY, PP, RP, fP)
        }
        const sP = JP.inputIndex >= aP.MouseWheelX && JP.inputIndex <= aP.MouseWheelZ ? DP.b.POINTERWHEEL : DP.b.POINTERMOVE;
        let SP;
        RP.onPointerMove && (PP = PP || this._pickMove(JP), RP.onPointerMove(JP, PP, sP)), PP ? (SP = new DP.j(sP, JP, PP), this._setRayOnPointerInfo(PP, JP)) : (SP = new DP.j(sP, JP, null, this), this._movePointerInfo = SP), RP.onPointerObservable.hasObservers() && RP.onPointerObservable.notifyObservers(SP, sP)
      }
      _setRayOnPointerInfo(PP, JP) {
        const RP = this._scene;
        PP && dP.b._IsPickingAvailable && (PP.ray || (PP.ray = RP.createPickingRay(JP.offsetX, JP.offsetY, IP.d.Identity(), RP.activeCamera)))
      }
      _addCameraPointerObserver(PP, JP) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(PP, JP)
      }
      _removeCameraPointerObserver(PP) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(PP)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(PP, JP, RP) {
        const AP = this._scene,
          fP = new DP.f(RP, JP, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return PP && (fP.originalPickingInfo = PP, fP.ray = PP.ray, "xr-near" === JP.pointerType && PP.originMesh && (fP.nearInteractionPickingInfo = PP)), AP.onPrePointerObservable.notifyObservers(fP, RP), !!fP.skipOnPointerObservable
      }
      _pickMove(PP) {
        const JP = this._scene,
          RP = JP.pv(this._unTranslatedPointerX, this._unTranslatedPointerY, JP.pointerMovePredicate, JP.pointerMoveFastCheck, JP.cameraToUseForPointers, JP.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(RP, PP, JP), RP
      }
      _updateMeshUnderPointer() {
        const PP = this._scene;
        if (!PP.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || PP.skipPointerMovePicking || !PP.cameraToUseForPointers && !PP.activeCamera) return;
        this._ensurePointerMovePredicate();
        const JP = this._pointerX,
          RP = this._pointerY,
          AP = this._unTranslatedPointerX,
          fP = this._unTranslatedPointerY;
        for (const sP of this._latestPointerMoveEvents.values()) this._pointerX = sP.pointerX, this._pointerY = sP.pointerY, this._unTranslatedPointerX = sP.unTranslatedPointerX, this._unTranslatedPointerY = sP.unTranslatedPointerY, this._pickMove(sP.event);
        this._pointerX = JP, this._pointerY = RP, this._unTranslatedPointerX = AP, this._unTranslatedPointerY = fP
      }
      _ensurePointerMovePredicate() {
        const PP = this._scene;
        PP.pointerMovePredicate || (PP.pointerMovePredicate = JP => (JP._isPointerMovePickable ?? JP.sp) && JP.isVisible && JP.isReady() && JP.isEnabled() && (JP.enablePointerMoveEvents || PP.constantlyUpdateMeshUnderPointer || null !== JP._getActionManagerForTrigger()) && (!PP.cameraToUseForPointers || 0 !== (PP.cameraToUseForPointers.layerMask & JP.layerMask)))
      }
      _setCursorAndPointerOverMesh(PP, JP, RP) {
        const AP = RP.Ky().getInputElement();
        if (PP?.pickedMesh) {
          if (this.setPointerOverMesh(PP.pickedMesh, JP.pointerId, PP, JP), !RP.doNotHandleCursors && AP && this._pointerOverMesh) {
            const PP = this._pointerOverMesh._getActionManagerForTrigger();
            PP && PP.hasPointerTriggers && (AP.style.cursor = PP.hoverCursor || RP.hoverCursor)
          }
        } else this.setPointerOverMesh(null, JP.pointerId, PP, JP)
      }
      simulatePointerMove(PP, JP) {
        const RP = new PointerEvent("pointermove", JP);
        RP.inputIndex = aP.Move, this._checkPrePointerObservable(PP, RP, DP.b.POINTERMOVE) || this._processPointerMove(PP, RP)
      }
      simulatePointerDown(PP, JP) {
        const RP = new PointerEvent("pointerdown", JP);
        RP.inputIndex = RP.button + 2, this._checkPrePointerObservable(PP, RP, DP.b.POINTERDOWN) || this._processPointerDown(PP, RP)
      }
      _processPointerDown(PP, JP) {
        const RP = this._scene;
        if (PP?.pickedMesh) {
          this._pickedDownMesh = PP.pickedMesh;
          const AP = PP.pickedMesh._getActionManagerForTrigger();
          if (AP) {
            if (AP.hasPickTriggers) switch (AP.processTrigger(5, new yP(PP.pickedMesh, RP.pointerX, RP.pointerY, PP.pickedMesh, JP, PP)), JP.button) {
              case 0:
                AP.processTrigger(2, new yP(PP.pickedMesh, RP.pointerX, RP.pointerY, PP.pickedMesh, JP, PP));
                break;
              case 1:
                AP.processTrigger(4, new yP(PP.pickedMesh, RP.pointerX, RP.pointerY, PP.pickedMesh, JP, PP));
                break;
              case 2:
                AP.processTrigger(3, new yP(PP.pickedMesh, RP.pointerX, RP.pointerY, PP.pickedMesh, JP, PP))
            }
            AP.hasSpecificTrigger(8) && window.setTimeout((() => {
              const PP = RP.pv(this._unTranslatedPointerX, this._unTranslatedPointerY, (PP => PP.sp && PP.isVisible && PP.isReady() && PP.actionManager && PP.actionManager.hasSpecificTrigger(8) && PP === this._pickedDownMesh), !1, RP.cameraToUseForPointers);
              PP?.pickedMesh && AP && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > BP.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, AP.processTrigger(8, yP.CreateNew(PP.pickedMesh, JP)))
            }), BP.LongPressDelay)
          }
        } else
          for (const sP of RP._pointerDownStage) PP = sP.action(this._unTranslatedPointerX, this._unTranslatedPointerY, PP, JP, !1);
        let AP;
        const fP = DP.b.POINTERDOWN;
        PP ? (RP.onPointerDown && RP.onPointerDown(JP, PP, fP), AP = new DP.j(fP, JP, PP), this._setRayOnPointerInfo(PP, JP)) : AP = new DP.j(fP, JP, null, this), RP.onPointerObservable.hasObservers() && RP.onPointerObservable.notifyObservers(AP, fP)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(PP, JP, RP) {
        const AP = new PointerEvent("pointerup", JP);
        AP.inputIndex = aP.Move;
        const fP = new KP;
        RP ? fP.II = !0 : fP.singleClick = !0, this._checkPrePointerObservable(PP, AP, DP.b.POINTERUP) || this._processPointerUp(PP, AP, fP)
      }
      _processPointerUp(PP, JP, RP) {
        const AP = this._scene;
        if (PP?.pickedMesh) {
          if (this._pickedUpMesh = PP.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (AP.onPointerPick && AP.onPointerPick(JP, PP), RP.singleClick && !RP.ignore && AP.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const RP = DP.b.POINTERPICK,
              fP = new DP.j(RP, JP, PP);
            this._setRayOnPointerInfo(PP, JP), AP.onPointerObservable.notifyObservers(fP, RP)
          }
          const fP = PP.pickedMesh._getActionManagerForTrigger();
          if (fP && !RP.ignore) {
            fP.processTrigger(7, yP.CreateNew(PP.pickedMesh, JP, PP)), !RP.hasSwiped && RP.singleClick && fP.processTrigger(1, yP.CreateNew(PP.pickedMesh, JP, PP));
            const AP = PP.pickedMesh._getActionManagerForTrigger(6);
            RP.II && AP && AP.processTrigger(6, yP.CreateNew(PP.pickedMesh, JP, PP))
          }
        } else if (!RP.ignore)
          for (const fP of AP._pointerUpStage) PP = fP.action(this._unTranslatedPointerX, this._unTranslatedPointerY, PP, JP, RP.II);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const PP = this._pickedDownMesh._getActionManagerForTrigger(16);
          PP && PP.processTrigger(16, yP.CreateNew(this._pickedDownMesh, JP))
        }
        if (!RP.ignore) {
          const fP = new DP.j(DP.b.POINTERUP, JP, PP);
          if (this._setRayOnPointerInfo(PP, JP), AP.onPointerObservable.notifyObservers(fP, DP.b.POINTERUP), AP.onPointerUp && AP.onPointerUp(JP, PP, DP.b.POINTERUP), !RP.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let fP = 0;
            if (RP.singleClick ? fP = DP.b.POINTERTAP : RP.II && (fP = DP.b.POINTERDOUBLETAP), fP) {
              const RP = new DP.j(fP, JP, PP);
              AP.onPointerObservable.hasObservers() && AP.onPointerObservable.hasSpecificMask(fP) && AP.onPointerObservable.notifyObservers(RP, fP)
            }
          }
        }
      }
      isPointerCaptured() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[PP]
      }
      attachControl() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const fP = this._scene,
          sP = fP.Ky();
        AP || (AP = sP.getInputElement()), this._alreadyAttached && this.detachControl(), AP && (this._alreadyAttachedTo = AP), this._deviceSourceManager = new eP(sP), this._initActionManager = PP => {
          if (!this._meshPickProceed) {
            const JP = fP.skipPointerUpPicking || 0 === fP._registeredActions && !this._checkForPicking() && !fP.onPointerUp ? null : fP.pv(this._unTranslatedPointerX, this._unTranslatedPointerY, fP.pointerUpPredicate, fP.pointerUpFastCheck, fP.cameraToUseForPointers, fP.pointerUpTrianglePredicate);
            this._currentPickResult = JP, JP && (PP = JP.hit && JP.pickedMesh ? JP.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return PP
        }, this._delayedSimpleClick = (PP, JP, RP) => {
          if ((Date.now() - this._previousStartingPointerTime > BP.DoubleClickDelay && !this._doubleClickOccured || PP !== this._previousButtonPressed) && (this._doubleClickOccured = !1, JP.singleClick = !0, JP.ignore = !1, this._delayedClicks[PP])) {
            const JP = this._delayedClicks[PP].evt,
              RP = DP.b.POINTERTAP,
              AP = new DP.j(RP, JP, this._currentPickResult);
            fP.onPointerObservable.hasObservers() && fP.onPointerObservable.hasSpecificMask(RP) && fP.onPointerObservable.notifyObservers(AP, RP), this._delayedClicks[PP] = null
          }
        }, this._initClickEvent = (PP, JP, RP, AP) => {
          const fP = new KP;
          this._currentPickResult = null;
          let sP = null,
            SP = PP.hasSpecificMask(DP.b.POINTERPICK) || JP.hasSpecificMask(DP.b.POINTERPICK) || PP.hasSpecificMask(DP.b.POINTERTAP) || JP.hasSpecificMask(DP.b.POINTERTAP) || PP.hasSpecificMask(DP.b.POINTERDOUBLETAP) || JP.hasSpecificMask(DP.b.POINTERDOUBLETAP);
          !SP && TP && (sP = this._initActionManager(sP, fP), sP && (SP = sP.hasPickTriggers));
          let GP = !1;
          if (SP = SP && !this._isMultiTouchGesture, SP) {
            const SP = RP.button;
            if (fP.hasSwiped = this._isPointerSwiping(), !fP.hasSwiped) {
              let lP = !BP.ExclusiveDoubleClickMode;
              if (lP || (lP = !PP.hasSpecificMask(DP.b.POINTERDOUBLETAP) && !JP.hasSpecificMask(DP.b.POINTERDOUBLETAP), lP && !TP.HasSpecificTrigger(6) && (sP = this._initActionManager(sP, fP), sP && (lP = !sP.hasSpecificTrigger(6)))), lP)(Date.now() - this._previousStartingPointerTime > BP.DoubleClickDelay || SP !== this._previousButtonPressed) && (fP.singleClick = !0, AP(fP, this._currentPickResult), GP = !0);
              else {
                const PP = {
                  evt: RP,
                  clickInfo: fP,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, SP, fP, AP), BP.DoubleClickDelay)
                };
                this._delayedClicks[SP] = PP
              }
              let wP = PP.hasSpecificMask(DP.b.POINTERDOUBLETAP) || JP.hasSpecificMask(DP.b.POINTERDOUBLETAP);
              !wP && TP.HasSpecificTrigger(6) && (sP = this._initActionManager(sP, fP), sP && (wP = sP.hasSpecificTrigger(6))), wP && (SP === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < BP.DoubleClickDelay && !this._doubleClickOccured ? (fP.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = SP, BP.ExclusiveDoubleClickMode ? (this._delayedClicks[SP] && (clearTimeout(this._delayedClicks[SP]?.timeoutId), this._delayedClicks[SP] = null), AP(fP, this._previousPickResult)) : AP(fP, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, fP.II = !0, fP.ignore = !1, BP.ExclusiveDoubleClickMode && this._delayedClicks[SP] && (clearTimeout(this._delayedClicks[SP]?.timeoutId), this._delayedClicks[SP] = null), AP(fP, this._currentPickResult)), GP = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = SP))
            }
          }
          GP || AP(fP, this._currentPickResult)
        }, this._onPointerMove = PP => {
          if (this._updatePointerPosition(PP), this._latestPointerMoveEvents.set(PP.pointerId, {
              event: PP,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > BP.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > BP.DragMovementThreshold), sP.isPointerLock && sP._verifyPointerLock(), this._checkPrePointerObservable(null, PP, PP.inputIndex >= aP.MouseWheelX && PP.inputIndex <= aP.MouseWheelZ ? DP.b.POINTERWHEEL : DP.b.POINTERMOVE)) return;
          if (!fP.cameraToUseForPointers && !fP.activeCamera) return;
          if (fP.skipPointerMovePicking) return void this._processPointerMove(new vP.d, PP);
          this._ensurePointerMovePredicate();
          const JP = fP._registeredActions > 0 || fP.constantlyUpdateMeshUnderPointer ? this._pickMove(PP) : null;
          this._processPointerMove(JP, PP)
        }, this._onPointerDown = PP => {
          const JP = this._activePointerIds.indexOf(-1);
          if (-1 === JP ? this._activePointerIds.push(PP.pointerId) : this._activePointerIds[JP] = PP.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, BP.ExclusiveDoubleClickMode)
            for (let AP = 0; AP < this._delayedClicks.length; AP++)
              if (this._delayedClicks[AP])
                if (PP.button === AP) clearTimeout(this._delayedClicks[AP]?.timeoutId);
                else {
                  const PP = this._delayedClicks[AP].clickInfo;
                  this._doubleClickOccured = !1, PP.singleClick = !0, PP.ignore = !1;
                  const JP = this._delayedClicks[AP].evt,
                    RP = DP.b.POINTERTAP,
                    sP = new DP.j(RP, JP, this._currentPickResult);
                  fP.onPointerObservable.hasObservers() && fP.onPointerObservable.hasSpecificMask(RP) && fP.onPointerObservable.notifyObservers(sP, RP), this._delayedClicks[AP] = null
                } if (this._updatePointerPosition(PP), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = PP.button), fP.preventDefaultOnPointerDown && AP && (PP.preventDefault(), AP.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, PP, DP.b.POINTERDOWN)) return;
          if (!fP.cameraToUseForPointers && !fP.activeCamera) return;
          let RP;
          this._pointerCaptures[PP.pointerId] = !0, fP.pointerDownPredicate || (fP.pointerDownPredicate = PP => PP.sp && PP.isVisible && PP.isReady() && PP.isEnabled() && (!fP.cameraToUseForPointers || 0 !== (fP.cameraToUseForPointers.layerMask & PP.layerMask))), this._pickedDownMesh = null, RP = fP.skipPointerDownPicking || 0 === fP._registeredActions && !this._checkForPicking() && !fP.onPointerDown ? new vP.d : fP.pv(this._unTranslatedPointerX, this._unTranslatedPointerY, fP.pointerDownPredicate, fP.pointerDownFastCheck, fP.cameraToUseForPointers, fP.pointerDownTrianglePredicate), this._processPointerDown(RP, PP)
        }, this._onPointerUp = PP => {
          const JP = this._activePointerIds.indexOf(PP.pointerId); - 1 !== JP && (this._activePointerIds[JP] = -1, this._activePointerIdsCount--, "touch" === PP.pointerType && this._latestPointerMoveEvents.delete(PP.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(PP), fP.preventDefaultOnPointerUp && AP && (PP.preventDefault(), AP.focus()), this._initClickEvent(fP.onPrePointerObservable, fP.onPointerObservable, PP, ((JP, RP) => {
            if (fP.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !JP.ignore)) {
              if (this._checkPrePointerObservable(null, PP, DP.b.POINTERUP)) return this._swipeButtonPressed === PP.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === PP.buttons && (this._pointerCaptures[PP.pointerId] = !1));
              JP.hasSwiped || (JP.singleClick && fP.onPrePointerObservable.hasSpecificMask(DP.b.POINTERTAP) && this._checkPrePointerObservable(null, PP, DP.b.POINTERTAP) && (this._skipPointerTap = !0), JP.II && fP.onPrePointerObservable.hasSpecificMask(DP.b.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, PP, DP.b.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[PP.pointerId] ? (0 === PP.buttons && (this._pointerCaptures[PP.pointerId] = !1), (fP.cameraToUseForPointers || fP.activeCamera) && (fP.pointerUpPredicate || (fP.pointerUpPredicate = PP => PP.sp && PP.isVisible && PP.isReady() && PP.isEnabled() && (!fP.cameraToUseForPointers || 0 !== (fP.cameraToUseForPointers.layerMask & PP.layerMask))), !this._meshPickProceed && (TP && TP.HasTriggers || this._checkForPicking() || fP.onPointerUp) && this._initActionManager(null, JP), RP || (RP = this._currentPickResult), this._processPointerUp(RP, PP, JP), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === PP.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === PP.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = PP => {
          const JP = rP.d.KEYDOWN;
          if (fP.onPreKeyboardObservable.hasObservers()) {
            const RP = new rP.h(JP, PP);
            if (fP.onPreKeyboardObservable.notifyObservers(RP, JP), RP.skipOnKeyboardObservable) return
          }
          if (fP.onKeyboardObservable.hasObservers()) {
            const RP = new rP.j(JP, PP);
            fP.onKeyboardObservable.notifyObservers(RP, JP)
          }
          fP.actionManager && fP.actionManager.processTrigger(14, yP.CreateNewFromScene(fP, PP))
        }, this._onKeyUp = PP => {
          const JP = rP.d.KEYUP;
          if (fP.onPreKeyboardObservable.hasObservers()) {
            const RP = new rP.h(JP, PP);
            if (fP.onPreKeyboardObservable.notifyObservers(RP, JP), RP.skipOnKeyboardObservable) return
          }
          if (fP.onKeyboardObservable.hasObservers()) {
            const RP = new rP.j(JP, PP);
            fP.onKeyboardObservable.notifyObservers(RP, JP)
          }
          fP.actionManager && fP.actionManager.processTrigger(15, yP.CreateNewFromScene(fP, PP))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((AP => {
          AP.deviceType === hP.Mouse ? AP.onInputChangedObservable.add((fP => {
            this._originMouseEvent = fP, fP.inputIndex === aP.LeftClick || fP.inputIndex === aP.MiddleClick || fP.inputIndex === aP.RightClick || fP.inputIndex === aP.BrowserBack || fP.inputIndex === aP.BrowserForward ? JP && 1 === AP.getInput(fP.inputIndex) ? this._onPointerDown(fP) : PP && 0 === AP.getInput(fP.inputIndex) && this._onPointerUp(fP) : RP && (fP.inputIndex === aP.Move ? this._onPointerMove(fP) : fP.inputIndex !== aP.MouseWheelX && fP.inputIndex !== aP.MouseWheelY && fP.inputIndex !== aP.MouseWheelZ || this._onPointerMove(fP))
          })) : AP.deviceType === hP.Touch ? AP.onInputChangedObservable.add((fP => {
            fP.inputIndex === aP.LeftClick && (JP && 1 === AP.getInput(fP.inputIndex) ? (this._onPointerDown(fP), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : PP && 0 === AP.getInput(fP.inputIndex) && (this._onPointerUp(fP), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), RP && fP.inputIndex === aP.Move && this._onPointerMove(fP)
          })) : AP.deviceType === hP.Keyboard && AP.onInputChangedObservable.add((PP => {
            "keydown" === PP.type ? this._onKeyDown(PP) : "keyup" === PP.type && this._onKeyUp(PP)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[JP] === PP && (!PP || !PP._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const fP = this._meshUnderPointerId[JP];
        let sP;
        fP && (sP = fP._getActionManagerForTrigger(10), sP && sP.processTrigger(10, new yP(fP, this._pointerX, this._pointerY, PP, AP, {
          pointerId: JP
        }))), PP ? (this._meshUnderPointerId[JP] = PP, this._pointerOverMesh = PP, sP = PP._getActionManagerForTrigger(9), sP && sP.processTrigger(9, new yP(PP, this._pointerX, this._pointerY, PP, AP, {
          pointerId: JP,
          pickResult: RP
        }))) : (delete this._meshUnderPointerId[JP], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: PP,
          pointerId: JP
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(PP) {
        this._pointerOverMesh === PP && (this._pointerOverMesh = null), this._pickedDownMesh === PP && (this._pickedDownMesh = null), this._pickedUpMesh === PP && (this._pickedUpMesh = null);
        for (const JP in this._meshUnderPointerId) this._meshUnderPointerId[JP] === PP && delete this._meshUnderPointerId[JP]
      }
    }
    BP.DragMovementThreshold = 10, BP.LongPressDelay = 500, BP.DoubleClickDelay = 300, BP.ExclusiveDoubleClickMode = !1;
    var QP = RP(44498),
      CP = RP(41088),
      MP = RP(41681);
    class UP {
      static get UniqueId() {
        const PP = this._UniqueIdCounter;
        return this._UniqueIdCounter++, PP
      }
    }
    UP._UniqueIdCounter = 1;
    var tP = RP(44591),
      bP = RP(44748),
      VP = RP(40981);
    class EP {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var uP, PJ, JJ, RJ, AJ, fJ, sJ, SJ, GJ, lJ, wJ, IJ, gJ, jJ, vJ, yJ, zJ, pJ, xJ, LJ, HJ, ZJ, nJ, DJ, TJ, hJ, aJ, YJ, iJ, WJ, mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ, qJ, eJ, dJ, KJ, BJ, QJ, CJ, MJ, UJ, tJ, bJ, VJ, EJ, uJ, PR = RP(42702),
      JR = RP(41014);
    const RR = new IP.v,
      AR = new IP.v;
    var fR;
    ! function(PP) {
      PP[PP.BackwardCompatible = 0] = "BackwardCompatible", PP[PP.Intermediate = 1] = "Intermediate", PP[PP.Aggressive = 2] = "Aggressive"
    }(fR || (fR = {}));
    class sR {
      static DefaultMaterialFactory(PP) {
        throw (0, nP.m)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, nP.m)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(PP) {
        PP !== this._clearColor && (this._clearColor = PP, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(PP) {
        if (PP !== this._performancePriority) {
          switch (this._performancePriority = PP, PP) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(PP)
        }
      }
      set forceWireframe(PP) {
        this._forceWireframe !== PP && (this._forceWireframe = PP, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(PP) {
        this._skipFrustumClipping !== PP && (this._skipFrustumClipping = PP)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(PP) {
        this._forcePointsCloud !== PP && (this._forcePointsCloud = PP, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(PP) {
        this._environmentTexture !== PP && (this._environmentTexture = PP, this.onEnvironmentTextureChangedObservable.notifyObservers(PP), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let PP = [];
        PP = PP.concat(this.meshes), PP = PP.concat(this.lights), PP = PP.concat(this.cameras), PP = PP.concat(this.transformNodes);
        for (const JP of this.skeletons) PP = PP.concat(JP.bones);
        return PP
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(PP) {
        this._animationPropertiesOverride = PP
      }
      set onDispose(PP) {
        this._onDisposeObserver && this.PU.remove(this._onDisposeObserver), this._onDisposeObserver = this.PU.add(PP)
      }
      set beforeRender(PP) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), PP && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(PP))
      }
      set afterRender(PP) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), PP && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(PP))
      }
      set beforeCameraRender(PP) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(PP)
      }
      set afterCameraRender(PP) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(PP)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(PP) {
        this._pointerPickingConfiguration.pointerDownPredicate = PP
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(PP) {
        this._pointerPickingConfiguration.pointerUpPredicate = PP
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(PP) {
        this._pointerPickingConfiguration.pointerMovePredicate = PP
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(PP) {
        this._pointerPickingConfiguration.pointerDownFastCheck = PP
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(PP) {
        this._pointerPickingConfiguration.pointerUpFastCheck = PP
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(PP) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = PP
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(PP) {
        this._pointerPickingConfiguration.skipPointerMovePicking = PP
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(PP) {
        this._pointerPickingConfiguration.skipPointerDownPicking = PP
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(PP) {
        this._pointerPickingConfiguration.skipPointerUpPicking = PP
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return BP.DragMovementThreshold
      }
      static set DragMovementThreshold(PP) {
        BP.DragMovementThreshold = PP
      }
      static get LongPressDelay() {
        return BP.LongPressDelay
      }
      static set LongPressDelay(PP) {
        BP.LongPressDelay = PP
      }
      static get DoubleClickDelay() {
        return BP.DoubleClickDelay
      }
      static set DoubleClickDelay(PP) {
        BP.DoubleClickDelay = PP
      }
      static get ExclusiveDoubleClickMode() {
        return BP.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(PP) {
        BP.ExclusiveDoubleClickMode = PP
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? IP.s.ZeroReadOnly
      }
      bindEyePosition(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = this._eyePosition,
          fP = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          sP = this.floatingOriginOffset,
          SP = RR.set(AP.x, AP.y, AP.z, fP ? -1 : 1),
          GP = SP.subtractFromFloatsToRef(sP.x, sP.y, sP.z, 0, AR);
        return PP && (RP ? PP.setFloat3(JP, GP.x, GP.y, GP.z) : PP.setVector4(JP, GP)), SP
      }
      finalizeSceneUbo() {
        const PP = this.getSceneUniformBuffer(),
          JP = this.bindEyePosition(null),
          RP = this.floatingOriginOffset;
        return PP.updateFloat4("vEyePosition", JP.x - RP.x, JP.y - RP.y, JP.z - RP.z, JP.w), PP.update(), PP
      }
      set useRightHandedSystem(PP) {
        this._useRightHandedSystem !== PP && (this._useRightHandedSystem = PP, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(PP) {
        this._currentStepId = PP
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(PP) {
        this._fogEnabled !== PP && (this._fogEnabled = PP, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(PP) {
        this._fogMode !== PP && (this._fogMode = PP, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(PP) {
        this._shadowsEnabled !== PP && (this._shadowsEnabled = PP, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(PP) {
        this._lightsEnabled !== PP && (this._lightsEnabled = PP, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(PP) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), PP && (this._unObserveActiveCameras = (0, VP.g)(PP, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = PP
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(PP) {
        PP !== this._activeCamera && (this._activeCamera = PP, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return sR.DefaultMaterialFactory !== sR._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = sR.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(PP) {
        this._defaultMaterial = PP
      }
      set texturesEnabled(PP) {
        this._texturesEnabled !== PP && (this._texturesEnabled = PP, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(PP) {
        if (this._frameGraph) return this._frameGraph = PP, void(PP || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = PP, PP && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(PP) {
        this._skeletonsEnabled !== PP && (this._skeletonsEnabled = PP, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = sR.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const PP of this._transientComponents) PP.register();
          this._transientComponents.length = 0
        }
      }
      mSP(PP) {
        this._components.push(PP), this._transientComponents.push(PP);
        const JP = PP;
        JP.addFromContainer && JP.serialize && this._serializableComponents.push(JP)
      }
      _getComponent(PP) {
        for (const JP of this._components)
          if (JP.name === PP) return JP;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(PP, JP) {
        this._inputManager = new BP(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new CP.g(.2, .2, .3, 1), this.onClearColorChangedObservable = new SP.b, this.ambientColor = new CP.c(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new SP.b, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.jW = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.PU = new SP.b, this._onDisposeObserver = null, this.onBeforeRenderObservable = new SP.b, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new SP.b, this.onAfterRenderCameraObservable = new SP.b, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new SP.b, this.onAfterAnimationsObservable = new SP.b, this.onBeforeDrawPhaseObservable = new SP.b, this.onAfterDrawPhaseObservable = new SP.b, this.onReadyObservable = new SP.b, this.onBeforeCameraRenderObservable = new SP.b, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new SP.b, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new SP.b, this.onAfterActiveMeshesEvaluationObservable = new SP.b, this.onBeforeParticlesRenderingObservable = new SP.b, this.onAfterParticlesRenderingObservable = new SP.b, this.onDataLoadedObservable = new SP.b, this.onNewCameraAddedObservable = new SP.b, this.onCameraRemovedObservable = new SP.b, this.onNewLightAddedObservable = new SP.b, this.onLightRemovedObservable = new SP.b, this.onNewGeometryAddedObservable = new SP.b, this.onGeometryRemovedObservable = new SP.b, this.onNewTransformNodeAddedObservable = new SP.b, this.onTransformNodeRemovedObservable = new SP.b, this.onNewMeshAddedObservable = new SP.b, this.onMeshRemovedObservable = new SP.b, this.onNewSkeletonAddedObservable = new SP.b, this.onSkeletonRemovedObservable = new SP.b, this.onNewParticleSystemAddedObservable = new SP.b, this.onParticleSystemRemovedObservable = new SP.b, this.onNewAnimationGroupAddedObservable = new SP.b, this.onAnimationGroupRemovedObservable = new SP.b, this.onNewMaterialAddedObservable = new SP.b, this.onNewMultiMaterialAddedObservable = new SP.b, this.onMaterialRemovedObservable = new SP.b, this.onMultiMaterialRemovedObservable = new SP.b, this.onNewTextureAddedObservable = new SP.b, this.onTextureRemovedObservable = new SP.b, this.onNewFrameGraphAddedObservable = new SP.b, this.onFrameGraphRemovedObservable = new SP.b, this.onNewObjectRendererAddedObservable = new SP.b, this.onObjectRendererRemovedObservable = new SP.b, this.onNewPostProcessAddedObservable = new SP.b, this.onPostProcessRemovedObservable = new SP.b, this.onNewEffectLayerAddedObservable = new SP.b, this.onEffectLayerRemovedObservable = new SP.b, this.onBeforeRenderTargetsRenderObservable = new SP.b, this.onAfterRenderTargetsRenderObservable = new SP.b, this.onBeforeStepObservable = new SP.b, this.onAfterStepObservable = new SP.b, this.onActiveCameraChanged = new SP.b, this.onActiveCamerasChanged = new SP.b, this.onBeforeRenderingGroupObservable = new SP.b, this.onAfterRenderingGroupObservable = new SP.b, this.onMeshImportedObservable = new SP.b, this.onAnimationFileImportedObservable = new SP.b, this.onEnvironmentTextureChangedObservable = new SP.b, this.onMeshUnderPointerUpdatedObservable = new SP.b, this._registeredForLateAnimationBindings = new GP.e(256), this._pointerPickingConfiguration = new EP, this.onPrePointerObservable = new SP.b, this.onPointerObservable = new SP.b, this.onPreKeyboardObservable = new SP.b, this.onKeyboardObservable = new SP.b, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = sR.FOGMODE_NONE, this.fogColor = new CP.c(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.N_ = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new IP.s(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new GP.e(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new QP.c, this._activeIndices = new QP.c, this._activeParticles = new QP.c, this._activeBones = new QP.c, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new GP.i(256), this._processedMaterials = new GP.i(256), this._renderTargets = new GP.e(256), this._materialsRenderTargets = new GP.e(256), this._activeParticleSystems = new GP.i(256), this._activeSkeletons = new GP.e(32), this._softwareSkinnedMeshes = new GP.e(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = IP.d.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = LP.f.Create(), this._beforeClearStage = LP.f.Create(), this._beforeRenderTargetClearStage = LP.f.Create(), this._gatherRenderTargetsStage = LP.f.Create(), this._gatherActiveCameraRenderTargetsStage = LP.f.Create(), this._isReadyForMeshStage = LP.f.Create(), this._beforeEvaluateActiveMeshStage = LP.f.Create(), this._evaluateSubMeshStage = LP.f.Create(), this._preActiveMeshStage = LP.f.Create(), this._cameraDrawRenderTargetStage = LP.f.Create(), this._beforeCameraDrawStage = LP.f.Create(), this._beforeRenderTargetDrawStage = LP.f.Create(), this._beforeRenderingGroupDrawStage = LP.f.Create(), this._beforeRenderingMeshStage = LP.f.Create(), this._afterRenderingMeshStage = LP.f.Create(), this._afterRenderingGroupDrawStage = LP.f.Create(), this._afterCameraDrawStage = LP.f.Create(), this._afterCameraPostProcessStage = LP.f.Create(), this._afterRenderTargetDrawStage = LP.f.Create(), this._afterRenderTargetPostProcessStage = LP.f.Create(), this._afterRenderStage = LP.f.Create(), this._pointerMoveStage = LP.f.Create(), this._pointerDownStage = LP.f.Create(), this._pointerUpStage = LP.f.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new SP.b, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const RP = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...JP
        };
        this.defaultCameraLayerMask = RP.defaultCameraLayerMask, this.defaultRenderableLayerMask = RP.defaultRenderableLayerMask, PP = this._engine = PP || ZP.b.LastCreatedEngine, RP.virtual ? PP._virtualScenes.push(this) : (ZP.b._LastCreatedScene = this, PP.scenes.push(this)), (PP.getCreationOptions().useLargeWorldRendering || JP?.useFloatingOrigin) && ((0, pP.g)(), this._floatingOriginScene = this, pP.c.YM = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new xP.d(this), zP.b && (this.postProcessManager = new zP.b(this)), (0, HP.i)() && this.attachControl(), this._createUbo(), gP.d && (this._imageProcessingConfiguration = new gP.d), this.setDefaultCandidateProviders(), RP.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = RP.useMaterialMeshMap, this.useClonedMeshMap = RP.useClonedMeshMap, JP && JP.virtual || PP.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(PP) {
        return this._defaultSubMeshCandidates.data = PP.wW, this._defaultSubMeshCandidates.length = PP.wW.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = PP => this._getDefaultSubMeshCandidates(PP), this.getIntersectingSubMeshCandidates = (PP, JP) => this._getDefaultSubMeshCandidates(PP), this.getCollidingSubMeshCandidates = (PP, JP) => this._getDefaultSubMeshCandidates(PP)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(PP) {
        this._inputManager.pointerX = PP
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(PP) {
        this._inputManager.pointerY = PP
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
      isCachedMaterialInvalid(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== JP || this._cachedMaterial !== PP || this._cachedVisibility !== RP
      }
      Ky() {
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
      simulatePointerMove(PP, JP) {
        return this._inputManager.simulatePointerMove(PP, JP), this
      }
      simulatePointerDown(PP, JP) {
        return this._inputManager.simulatePointerDown(PP, JP), this
      }
      simulatePointerUp(PP, JP, RP) {
        return this._inputManager.simulatePointerUp(PP, JP, RP), this
      }
      isPointerCaptured() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(PP)
      }
      attachControl() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(PP, JP, RP)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let PP, JP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const RP = this.Ky(),
          AP = RP.currentRenderPassId;
        RP.currentRenderPassId = this.activeCamera?.renderPassId ?? AP;
        let fP = !0;
        for (this._pendingData.length > 0 && (fP = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && fP && (fP = this.depthPeelingRenderer.isReady()), JP && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), PP = 0; PP < this.meshes.length; PP++) {
          const AP = this.meshes[PP];
          if (!AP.wW || 0 === AP.wW.length) continue;
          if (!AP.isReady(!0)) {
            fP = !1;
            continue
          }
          const sP = AP.hasThinInstances || "InstancedMesh" === AP.getClassName() || "InstancedLinesMesh" === AP.getClassName() || RP.getCaps().instancedArrays && AP.instances.length > 0;
          for (let PP = 0, JP = this._isReadyForMeshStage; PP < JP.length; PP++) {
            JP[PP].action(AP, sP) || (fP = !1)
          }
          if (!JP) continue;
          const SP = AP.material || this.defaultMaterial;
          if (SP)
            if (SP._storeEffectOnSubMeshes)
              for (const PP of AP.wW) {
                const JP = PP.ty();
                JP && JP.hasRenderTargetTextures && null != JP.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(JP) && (this._processedMaterials.push(JP), this._materialsRenderTargets.concatWithNoDuplicate(JP.getRenderTargetTextures()))
              } else SP.hasRenderTargetTextures && null != SP.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(SP) && (this._processedMaterials.push(SP), this._materialsRenderTargets.concatWithNoDuplicate(SP.getRenderTargetTextures()))
        }
        if (JP) {
          for (PP = 0; PP < this._materialsRenderTargets.length; ++PP) {
            this._materialsRenderTargets.data[PP].isReadyForRendering() || (fP = !1)
          }
          for (PP = 0; PP < this.customRenderTargets.length; ++PP) {
            this.customRenderTargets[PP].isReadyForRendering() || (fP = !1)
          }
        }
        for (PP = 0; PP < this.geometries.length; PP++) {
          2 === this.geometries[PP].delayLoadState && (fP = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const sP of this.activeCameras) sP.isReady(!0) || (fP = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (fP = !1));
        for (const sP of this.jW) sP.isReady() || (fP = !1);
        if (this.proceduralTexturesEnabled)
          for (const sP of this.proceduralTextures) sP.isReady() || (fP = !1);
        if (this.layers)
          for (const sP of this.layers) sP.isReady() || (fP = !1);
        if (this.effectLayers)
          for (const sP of this.effectLayers) sP.isLayerReady() || (fP = !1);
        for (const sP of this._isReadyChecks) sP.isReady() || (fP = !1);
        return RP.areAllEffectsReady() || (fP = !1), RP.currentRenderPassId = AP, fP
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(PP) {
        this.onBeforeRenderObservable.add(PP)
      }
      unregisterBeforeRender(PP) {
        this.onBeforeRenderObservable.removeCallback(PP)
      }
      registerAfterRender(PP) {
        this.onAfterRenderObservable.add(PP)
      }
      unregisterAfterRender(PP) {
        this.onAfterRenderObservable.removeCallback(PP)
      }
      _executeOnceBeforeRender(PP) {
        const JP = () => {
          PP(), setTimeout((() => {
            this.unregisterBeforeRender(JP)
          }))
        };
        this.registerBeforeRender(JP)
      }
      executeOnceBeforeRender(PP, JP) {
        void 0 !== JP ? setTimeout((() => {
          this._executeOnceBeforeRender(PP)
        }), JP) : this._executeOnceBeforeRender(PP)
      }
      addPendingData(PP) {
        this._pendingData.push(PP)
      }
      removePendingData(PP) {
        const JP = this.isLoading,
          RP = this._pendingData.indexOf(PP); - 1 !== RP && this._pendingData.splice(RP, 1), JP && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(PP) {
        -1 === this._isReadyChecks.indexOf(PP) && this._isReadyChecks.push(PP)
      }
      removeIsReadyCheck(PP) {
        const JP = this._isReadyChecks.indexOf(PP); - 1 !== JP && this._isReadyChecks.splice(JP, 1)
      }
      executeWhenReady(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(PP), null === this._executeWhenReadyTimeoutId && this._checkIsReady(JP)
      }
      async whenReadyAsync() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((JP => {
          this.executeWhenReady((() => {
            JP()
          }), PP)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = sP.e.Now;
        else if (this.onReadyTimeoutDuration > 0 && sP.e.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(PP)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(PP)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = sP.e.Now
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
      setTransformMatrix(PP, JP, RP, AP) {
        this._multiviewSceneUboIsActive = !!(RP && AP && this._multiviewSceneUbo), this._viewUpdateFlag === PP.updateFlag && this._projectionUpdateFlag === JP.updateFlag || (this._viewUpdateFlag = PP.updateFlag, this._projectionUpdateFlag = JP.updateFlag, this._viewMatrix = PP, this._projectionMatrix = JP, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new IP.d), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? MP.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = MP.d.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(RP, AP) : this._sceneUbo.useUbo && (this._sceneUbo.fAP("viewProjection", this._transformMatrix), this._sceneUbo.fAP("view", this._viewMatrix), this._sceneUbo.fAP("projection", this._projectionMatrix), this._sceneUbo.fAP("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(PP, JP) {
        const RP = "boolean" === typeof JP ? JP : JP?.trackUBOsInFrame,
          AP = new jP.b(this._engine, void 0, !1, PP ?? "Rp", void 0, RP);
        return AP.addUniform("viewProjection", 16), AP.addUniform("view", 16), AP.addUniform("projection", 16), AP.addUniform("vEyePosition", 4), AP.addUniform("inverseProjection", 16), AP
      }
      setSceneUniformBuffer(PP) {
        this._sceneUbo = PP, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : IP.s.ZeroReadOnly
      }
      getUniqueId() {
        return UP.UniqueId
      }
      JGP(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(PP), PP._resyncLightSources(), PP.parent || PP._addToSceneRootNodes(), fP.b.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(PP)
          })), JP)) {
          const JP = PP.getChildMeshes();
          for (const PP of JP) this.JGP(PP)
        }
      }
      GV(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = this.meshes.indexOf(PP);
        if (-1 !== RP && (this.meshes.splice(RP, 1), PP.parent || PP._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(PP), this.onMeshRemovedObservable.notifyObservers(PP), JP) {
          const JP = PP.getChildMeshes();
          for (const PP of JP) this.GV(PP)
        }
        return RP
      }
      addTransformNode(PP) {
        this._blockEntityCollection || PP.YM() === this && -1 !== PP._indexInSceneTransformNodesArray || (PP._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(PP), PP.parent || PP._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(PP))
      }
      removeTransformNode(PP) {
        const JP = PP._indexInSceneTransformNodesArray;
        if (-1 !== JP) {
          if (JP !== this.transformNodes.length - 1) {
            const PP = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[JP] = PP, PP._indexInSceneTransformNodesArray = JP
          }
          PP._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), PP.parent || PP._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(PP), JP
      }
      removeSkeleton(PP) {
        const JP = this.skeletons.indexOf(PP);
        return -1 !== JP && (this.skeletons.splice(JP, 1), this.onSkeletonRemovedObservable.notifyObservers(PP), this._executeActiveContainerCleanup(this._activeSkeletons)), JP
      }
      removeMorphTargetManager(PP) {
        const JP = this.morphTargetManagers.indexOf(PP);
        return -1 !== JP && this.morphTargetManagers.splice(JP, 1), JP
      }
      removeLight(PP) {
        const JP = this.lights.indexOf(PP);
        if (-1 !== JP) {
          for (const JP of this.meshes) JP._removeLightSource(PP, !1);
          this.lights.splice(JP, 1), this.sortLightsByPriority(), PP.parent || PP._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(PP)
        }
        return JP
      }
      removeCamera(PP) {
        const JP = this.cameras.indexOf(PP);
        if (-1 !== JP && (this.cameras.splice(JP, 1), PP.parent || PP._removeFromSceneRootNodes()), this.activeCameras) {
          const JP = this.activeCameras.indexOf(PP); - 1 !== JP && this.activeCameras.splice(JP, 1)
        }
        return this.activeCamera === PP && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(PP), JP
      }
      removeParticleSystem(PP) {
        const JP = this.jW.indexOf(PP);
        return -1 !== JP && (this.jW.splice(JP, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(PP), JP
      }
      removeAnimation(PP) {
        const JP = this.animations.indexOf(PP);
        return -1 !== JP && this.animations.splice(JP, 1), JP
      }
      stopAnimation(PP, JP, RP) {}
      removeAnimationGroup(PP) {
        const JP = this.animationGroups.indexOf(PP);
        return -1 !== JP && this.animationGroups.splice(JP, 1), this.onAnimationGroupRemovedObservable.notifyObservers(PP), JP
      }
      removeMultiMaterial(PP) {
        const JP = this.multiMaterials.indexOf(PP);
        return -1 !== JP && this.multiMaterials.splice(JP, 1), this.onMultiMaterialRemovedObservable.notifyObservers(PP), JP
      }
      removeMaterial(PP) {
        const JP = PP._indexInSceneMaterialArray;
        if (-1 !== JP && JP < this.materials.length) {
          if (JP !== this.materials.length - 1) {
            const PP = this.materials[this.materials.length - 1];
            this.materials[JP] = PP, PP._indexInSceneMaterialArray = JP
          }
          PP._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(PP), JP
      }
      removeActionManager(PP) {
        const JP = this.actionManagers.indexOf(PP);
        return -1 !== JP && this.actionManagers.splice(JP, 1), JP
      }
      removeTexture(PP) {
        const JP = this.textures.indexOf(PP);
        return -1 !== JP && this.textures.splice(JP, 1), this.onTextureRemovedObservable.notifyObservers(PP), JP
      }
      removeFrameGraph(PP) {
        const JP = this.frameGraphs.indexOf(PP);
        return -1 !== JP && this.frameGraphs.splice(JP, 1), this.onFrameGraphRemovedObservable.notifyObservers(PP), JP
      }
      removeObjectRenderer(PP) {
        const JP = this.objectRenderers.indexOf(PP);
        return -1 !== JP && this.objectRenderers.splice(JP, 1), this.onObjectRendererRemovedObservable.notifyObservers(PP), JP
      }
      removePostProcess(PP) {
        const JP = this.postProcesses.indexOf(PP);
        return -1 !== JP && this.postProcesses.splice(JP, 1), this.onPostProcessRemovedObservable.notifyObservers(PP), JP
      }
      removeEffectLayer(PP) {
        const JP = this.effectLayers.indexOf(PP);
        return -1 !== JP && this.effectLayers.splice(JP, 1), this.onEffectLayerRemovedObservable.notifyObservers(PP), JP
      }
      addLight(PP) {
        if (!this._blockEntityCollection) {
          this.lights.push(PP), this.sortLightsByPriority(), PP.parent || PP._addToSceneRootNodes();
          for (const JP of this.meshes) - 1 === JP.lightSources.indexOf(PP) && (JP.lightSources.push(PP), JP._resyncLightSources());
          fP.b.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(PP)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(bP.b.CompareLightsPriority)
      }
      addCamera(PP) {
        this._blockEntityCollection || (this.cameras.push(PP), fP.b.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(PP)
        })), PP.parent || PP._addToSceneRootNodes())
      }
      addSkeleton(PP) {
        this._blockEntityCollection || (this.skeletons.push(PP), fP.b.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(PP)
        })))
      }
      addParticleSystem(PP) {
        this._blockEntityCollection || (this.jW.push(PP), fP.b.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(PP)
        })))
      }
      addAnimation(PP) {
        this._blockEntityCollection || this.animations.push(PP)
      }
      addAnimationGroup(PP) {
        this._blockEntityCollection || (this.animationGroups.push(PP), fP.b.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(PP)
        })))
      }
      addMultiMaterial(PP) {
        this._blockEntityCollection || (this.multiMaterials.push(PP), fP.b.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(PP)
        })))
      }
      addMaterial(PP) {
        this._blockEntityCollection || PP.YM() === this && -1 !== PP._indexInSceneMaterialArray || (PP._indexInSceneMaterialArray = this.materials.length, this.materials.push(PP), fP.b.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(PP)
        })))
      }
      addMorphTargetManager(PP) {
        this._blockEntityCollection || this.morphTargetManagers.push(PP)
      }
      addGeometry(PP) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[PP.uniqueId] = this.geometries.length), this.geometries.push(PP))
      }
      addActionManager(PP) {
        this.actionManagers.push(PP)
      }
      addTexture(PP) {
        this._blockEntityCollection || (this.textures.push(PP), this.onNewTextureAddedObservable.notifyObservers(PP))
      }
      addFrameGraph(PP) {
        this.frameGraphs.push(PP), fP.b.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(PP)
        }))
      }
      addObjectRenderer(PP) {
        this.objectRenderers.push(PP), fP.b.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(PP)
        }))
      }
      addPostProcess(PP) {
        this._blockEntityCollection || (this.postProcesses.push(PP), fP.b.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(PP)
        })))
      }
      addEffectLayer(PP) {
        this._blockEntityCollection || (this.effectLayers.push(PP), fP.b.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(PP)
        })))
      }
      switchActiveCamera(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = PP, JP && PP.attachControl())
      }
      setActiveCameraById(PP) {
        const JP = this.getCameraById(PP);
        return JP ? (this.activeCamera = JP, JP) : null
      }
      setActiveCameraByName(PP) {
        const JP = this.getCameraByName(PP);
        return JP ? (this.activeCamera = JP, JP) : null
      }
      getAnimationGroupByName(PP) {
        for (let JP = 0; JP < this.animationGroups.length; JP++)
          if (this.animationGroups[JP].name === PP) return this.animationGroups[JP];
        return null
      }
      _getMaterial(PP, JP) {
        for (let RP = 0; RP < this.materials.length; RP++) {
          const PP = this.materials[RP];
          if (JP(PP)) return PP
        }
        if (PP)
          for (let RP = 0; RP < this.multiMaterials.length; RP++) {
            const PP = this.multiMaterials[RP];
            if (JP(PP)) return PP
          }
        return null
      }
      getMaterialByUniqueID(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(PP, JP)
      }
      getMaterialByUniqueId(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(JP, (JP => JP.uniqueId === PP))
      }
      getMaterialById(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(JP, (JP => JP.id === PP))
      }
      getMaterialByName(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(JP, (JP => JP.name === PP))
      }
      getLastMaterialById(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let RP = this.materials.length - 1; RP >= 0; RP--)
          if (this.materials[RP].id === PP) return this.materials[RP];
        if (JP)
          for (let RP = this.multiMaterials.length - 1; RP >= 0; RP--)
            if (this.multiMaterials[RP].id === PP) return this.multiMaterials[RP];
        return null
      }
      getTextureByUniqueId(PP) {
        for (let JP = 0; JP < this.textures.length; JP++)
          if (this.textures[JP].uniqueId === PP) return this.textures[JP];
        return null
      }
      getTextureByName(PP) {
        for (let JP = 0; JP < this.textures.length; JP++)
          if (this.textures[JP].name === PP) return this.textures[JP];
        return null
      }
      getCameraById(PP) {
        for (let JP = 0; JP < this.cameras.length; JP++)
          if (this.cameras[JP].id === PP) return this.cameras[JP];
        return null
      }
      getCameraByUniqueId(PP) {
        for (let JP = 0; JP < this.cameras.length; JP++)
          if (this.cameras[JP].uniqueId === PP) return this.cameras[JP];
        return null
      }
      getCameraByName(PP) {
        for (let JP = 0; JP < this.cameras.length; JP++)
          if (this.cameras[JP].name === PP) return this.cameras[JP];
        return null
      }
      getBoneById(PP) {
        for (let JP = 0; JP < this.skeletons.length; JP++) {
          const RP = this.skeletons[JP];
          for (let JP = 0; JP < RP.bones.length; JP++)
            if (RP.bones[JP].id === PP) return RP.bones[JP]
        }
        return null
      }
      getBoneByName(PP) {
        for (let JP = 0; JP < this.skeletons.length; JP++) {
          const RP = this.skeletons[JP];
          for (let JP = 0; JP < RP.bones.length; JP++)
            if (RP.bones[JP].name === PP) return RP.bones[JP]
        }
        return null
      }
      getLightByName(PP) {
        for (let JP = 0; JP < this.lights.length; JP++)
          if (this.lights[JP].name === PP) return this.lights[JP];
        return null
      }
      getLightById(PP) {
        for (let JP = 0; JP < this.lights.length; JP++)
          if (this.lights[JP].id === PP) return this.lights[JP];
        return null
      }
      getLightByUniqueId(PP) {
        for (let JP = 0; JP < this.lights.length; JP++)
          if (this.lights[JP].uniqueId === PP) return this.lights[JP];
        return null
      }
      getParticleSystemById(PP) {
        for (let JP = 0; JP < this.jW.length; JP++)
          if (this.jW[JP].id === PP) return this.jW[JP];
        return null
      }
      getGeometryById(PP) {
        for (let JP = 0; JP < this.geometries.length; JP++)
          if (this.geometries[JP].id === PP) return this.geometries[JP];
        return null
      }
      _getGeometryByUniqueId(PP) {
        if (this._geometriesByUniqueId) {
          const JP = this._geometriesByUniqueId[PP];
          if (void 0 !== JP) return this.geometries[JP]
        } else
          for (let JP = 0; JP < this.geometries.length; JP++)
            if (this.geometries[JP].uniqueId === PP) return this.geometries[JP];
        return null
      }
      getFrameGraphByName(PP) {
        for (let JP = 0; JP < this.frameGraphs.length; JP++)
          if (this.frameGraphs[JP].name === PP) return this.frameGraphs[JP];
        return null
      }
      pushGeometry(PP, JP) {
        return !(!JP && this._getGeometryByUniqueId(PP.uniqueId)) && (this.addGeometry(PP), fP.b.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(PP)
        })), !0)
      }
      removeGeometry(PP) {
        let JP;
        if (this._geometriesByUniqueId) {
          if (JP = this._geometriesByUniqueId[PP.uniqueId], void 0 === JP) return !1
        } else if (JP = this.geometries.indexOf(PP), JP < 0) return !1;
        if (JP !== this.geometries.length - 1) {
          const PP = this.geometries[this.geometries.length - 1];
          PP && (this.geometries[JP] = PP, this._geometriesByUniqueId && (this._geometriesByUniqueId[PP.uniqueId] = JP))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[PP.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(PP), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(PP) {
        for (let JP = 0; JP < this.meshes.length; JP++)
          if (this.meshes[JP].id === PP) return this.meshes[JP];
        return null
      }
      getMeshesById(PP) {
        return this.meshes.filter((function(JP) {
          return JP.id === PP
        }))
      }
      getTransformNodeById(PP) {
        for (let JP = 0; JP < this.transformNodes.length; JP++)
          if (this.transformNodes[JP].id === PP) return this.transformNodes[JP];
        return null
      }
      getTransformNodeByUniqueId(PP) {
        for (let JP = 0; JP < this.transformNodes.length; JP++)
          if (this.transformNodes[JP].uniqueId === PP) return this.transformNodes[JP];
        return null
      }
      getTransformNodesById(PP) {
        return this.transformNodes.filter((function(JP) {
          return JP.id === PP
        }))
      }
      getMeshByUniqueId(PP) {
        for (let JP = 0; JP < this.meshes.length; JP++)
          if (this.meshes[JP].uniqueId === PP) return this.meshes[JP];
        return null
      }
      getLastMeshById(PP) {
        for (let JP = this.meshes.length - 1; JP >= 0; JP--)
          if (this.meshes[JP].id === PP) return this.meshes[JP];
        return null
      }
      getLastTransformNodeById(PP) {
        for (let JP = this.transformNodes.length - 1; JP >= 0; JP--)
          if (this.transformNodes[JP].id === PP) return this.transformNodes[JP];
        return null
      }
      getLastEntryById(PP) {
        let JP;
        for (JP = this.meshes.length - 1; JP >= 0; JP--)
          if (this.meshes[JP].id === PP) return this.meshes[JP];
        for (JP = this.transformNodes.length - 1; JP >= 0; JP--)
          if (this.transformNodes[JP].id === PP) return this.transformNodes[JP];
        for (JP = this.cameras.length - 1; JP >= 0; JP--)
          if (this.cameras[JP].id === PP) return this.cameras[JP];
        for (JP = this.lights.length - 1; JP >= 0; JP--)
          if (this.lights[JP].id === PP) return this.lights[JP];
        for (JP = this.skeletons.length - 1; JP >= 0; JP--) {
          const RP = this.skeletons[JP];
          for (let JP = RP.bones.length - 1; JP >= 0; JP--)
            if (RP.bones[JP].id === PP) return RP.bones[JP]
        }
        return null
      }
      getNodeById(PP) {
        const JP = this.getMeshById(PP);
        if (JP) return JP;
        const RP = this.getTransformNodeById(PP);
        if (RP) return RP;
        const AP = this.getLightById(PP);
        if (AP) return AP;
        const fP = this.getCameraById(PP);
        if (fP) return fP;
        const sP = this.getBoneById(PP);
        return sP || null
      }
      getNodeByName(PP) {
        const JP = this.getMeshByName(PP);
        if (JP) return JP;
        const RP = this.getTransformNodeByName(PP);
        if (RP) return RP;
        const AP = this.getLightByName(PP);
        if (AP) return AP;
        const fP = this.getCameraByName(PP);
        if (fP) return fP;
        const sP = this.getBoneByName(PP);
        return sP || null
      }
      getMeshByName(PP) {
        for (let JP = 0; JP < this.meshes.length; JP++)
          if (this.meshes[JP].name === PP) return this.meshes[JP];
        return null
      }
      getTransformNodeByName(PP) {
        for (let JP = 0; JP < this.transformNodes.length; JP++)
          if (this.transformNodes[JP].name === PP) return this.transformNodes[JP];
        return null
      }
      getLastSkeletonById(PP) {
        for (let JP = this.skeletons.length - 1; JP >= 0; JP--)
          if (this.skeletons[JP].id === PP) return this.skeletons[JP];
        return null
      }
      getSkeletonByUniqueId(PP) {
        for (let JP = 0; JP < this.skeletons.length; JP++)
          if (this.skeletons[JP].uniqueId === PP) return this.skeletons[JP];
        return null
      }
      getSkeletonById(PP) {
        for (let JP = 0; JP < this.skeletons.length; JP++)
          if (this.skeletons[JP].id === PP) return this.skeletons[JP];
        return null
      }
      getSkeletonByName(PP) {
        for (let JP = 0; JP < this.skeletons.length; JP++)
          if (this.skeletons[JP].name === PP) return this.skeletons[JP];
        return null
      }
      getMorphTargetManagerById(PP) {
        for (let JP = 0; JP < this.morphTargetManagers.length; JP++)
          if (this.morphTargetManagers[JP].uniqueId === PP) return this.morphTargetManagers[JP];
        return null
      }
      getMorphTargetById(PP) {
        for (let JP = 0; JP < this.morphTargetManagers.length; ++JP) {
          const RP = this.morphTargetManagers[JP];
          for (let JP = 0; JP < RP.numTargets; ++JP) {
            const AP = RP.getTarget(JP);
            if (AP.id === PP) return AP
          }
        }
        return null
      }
      getMorphTargetByName(PP) {
        for (let JP = 0; JP < this.morphTargetManagers.length; ++JP) {
          const RP = this.morphTargetManagers[JP];
          for (let JP = 0; JP < RP.numTargets; ++JP) {
            const AP = RP.getTarget(JP);
            if (AP.name === PP) return AP
          }
        }
        return null
      }
      getPostProcessByName(PP) {
        for (let JP = 0; JP < this.postProcesses.length; ++JP) {
          const RP = this.postProcesses[JP];
          if (RP.name === PP) return RP
        }
        return null
      }
      isActiveMesh(PP) {
        return -1 !== this._activeMeshes.indexOf(PP)
      }
      get uid() {
        return this._uid || (this._uid = AP.e.RandomId()), this._uid
      }
      addExternalData(PP, JP) {
        return this._externalData || (this._externalData = new lP), this._externalData.add(PP, JP)
      }
      getExternalData(PP) {
        return this._externalData ? this._externalData.get(PP) : null
      }
      getOrAddExternalDataWithFactory(PP, JP) {
        return this._externalData || (this._externalData = new lP), this._externalData.getOrAddWithFactory(PP, JP)
      }
      removeExternalData(PP) {
        return this._externalData.remove(PP)
      }
      _evaluateSubMesh(PP, JP, RP, AP) {
        if (AP || PP.isInFrustum(this._frustumPlanes)) {
          for (let AP = 0, fP = this._evaluateSubMeshStage; AP < fP.length; AP++) {
            fP[AP].action(JP, PP)
          }
          const RP = PP.ty();
          null !== RP && void 0 !== RP && (RP.hasRenderTargetTextures && null != RP.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(RP) && (this._processedMaterials.push(RP), this._materialsRenderTargets.concatWithNoDuplicate(RP.getRenderTargetTextures())), this._renderingManager.dispatch(PP, JP, RP))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(PP) {
        this._preventFreeActiveMeshesAndRenderingGroups !== PP && (PP && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = PP)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let PP = 0; PP < this.activeCameras.length; PP++) {
            const JP = this.activeCameras[PP];
            JP && JP._activeMeshes && JP._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let PP = 0; PP < this.textures.length; PP++) {
            const JP = this.textures[PP];
            JP && JP.renderList && JP.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const SP = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const PP of SP) PP.objectRenderer._freezeActiveMeshes(AP);
          return this._freezeActiveMeshesCancel = (0, fP.d)((() => {
            let PP = !0,
              JP = !0;
            for (const RP of SP) PP && (PP = RP.objectRenderer._isFrozen), JP && (JP = null !== RP.objectRenderer._freezeActiveMeshesCancel);
            if (PP) return !0;
            if (!JP) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = sP, this._skipEvaluateActiveMeshesCompletely = PP, JP?.()
          }), ((PP, JP) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), JP) {
              const JP = "Scene: Timeout while waiting for meshes to be frozen.";
              RP ? RP(JP) : (PR.e.Error(JP), PP && PR.e.Error(PP))
            } else {
              const JP = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              RP ? RP(JP) : (PR.e.Error(JP), PP && (PR.e.Error(PP), PP.stack && PR.e.Error(PP.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = sP, this._skipEvaluateActiveMeshesCompletely = PP, AP)
              for (let PP = 0; PP < this._activeMeshes.length; PP++) this._activeMeshes.data[PP]._freeze();
            JP && JP()
          } else RP && RP("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let PP = 0; PP < this.meshes.length; PP++) {
          const JP = this.meshes[PP];
          JP._internalAbstractMeshDataInfo && (JP._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const PP = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const JP of PP) JP.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let PP = 0; PP < this._activeMeshes.length; PP++) this._activeMeshes.data[PP]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(PP) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => PP.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const PP = this._activeMeshes.length;
            for (let JP = 0; JP < PP; JP++) {
              this._activeMeshes.data[JP].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const PP = this._activeParticleSystems.length;
            for (let JP = 0; JP < PP; JP++) this._activeParticleSystems.data[JP].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let fP = 0, sP = this._beforeEvaluateActiveMeshStage; fP < sP.length; fP++) {
          sP[fP].action()
        }
        const PP = this.getActiveMeshCandidates(),
          JP = PP.length,
          RP = QP.c.Enabled,
          AP = this.customLODSelector;
        for (let fP = 0; fP < JP; fP++) {
          const JP = PP.data[fP],
            sP = !AP && !JP.jU && !JP._internalMeshDataInfo?._LODLevels.length;
          let SP, GP;
          if ((sP || (SP = JP._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), SP ? SP[1] = -1 : (SP = [JP, -1], JP._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, SP))), !JP.isBlocked) && (RP && this._totalVertices.addCount(JP.getTotalVertices(), !1), JP.isReady() && JP.isEnabled() && !JP.rg.hasAZeroComponent)) {
            if (JP.computeWorldMatrix(), JP.actionManager && JP.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(JP), sP) GP = JP;
            else if (GP = AP ? AP(JP, this.activeCamera) : JP.getLOD(this.activeCamera), SP[0] = GP, SP[1] = this._frameId, void 0 === GP || null === GP) continue;
            if (GP !== JP && 0 !== GP.billboardMode && GP.computeWorldMatrix(), JP._preActivate(), JP.isVisible && JP.visibility > 0 && 0 !== (JP.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || JP.Qy || JP.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(JP), this.activeCamera._activeMeshes.push(JP), GP !== JP && GP._activate(this._renderId, !1);
              for (let PP = 0, RP = this._preActiveMeshStage; PP < RP.length; PP++) {
                RP[PP].action(JP)
              }
              JP._activate(this._renderId, !1) && (JP.jU ? JP._internalAbstractMeshDataInfo._actAsRegularMesh && (GP = JP) : GP._internalAbstractMeshDataInfo._onlyForInstances = !1, GP._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(JP, GP)), JP._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let PP = 0; PP < this.jW.length; PP++) {
            const JP = this.jW[PP];
            if (!JP.isStarted() || !JP.emitter) continue;
            const RP = JP.emitter;
            RP.position && !RP.isEnabled() || (this._activeParticleSystems.push(JP), JP.animate(), this._renderingManager.dispatchParticles(JP))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(PP) {
        this._skeletonsEnabled && PP.skeleton && (this._activeSkeletons.pushNoDuplicate(PP.skeleton) && (PP.skeleton.prepare(), this._activeBones.addCount(PP.skeleton.bones.length, !1)), PP.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(PP) && this.frameGraph && PP.applySkeleton(PP.skeleton))
      }
      _activeMesh(PP, JP) {
        this._prepareSkeleton(JP);
        let RP = PP.EIP || PP.jU || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || JP.Qy;
        if (JP && JP.wW && JP.wW.length > 0) {
          const AP = this.getActiveSubMeshCandidates(JP),
            fP = AP.length;
          RP = RP || 1 === fP;
          for (let sP = 0; sP < fP; sP++) {
            const fP = AP.data[sP];
            this._evaluateSubMesh(fP, JP, PP, RP)
          }
        }
      }
      updateTransformMatrix(PP) {
        const JP = this.activeCamera;
        if (JP)
          if (JP._renderingMultiview) {
            const RP = JP._rigCameras[0],
              AP = JP._rigCameras[1];
            this.setTransformMatrix(RP.getViewMatrix(), RP.getProjectionMatrix(PP), AP.getViewMatrix(), AP.getProjectionMatrix(PP))
          } else this.setTransformMatrix(JP.getViewMatrix(), JP.getProjectionMatrix(PP))
      }
      _bindFrameBuffer(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (PP && PP._multiviewTexture ? PP._multiviewTexture._bindFrameBuffer() : PP && PP.outputRenderTarget ? PP.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), JP && this._clearFrameBuffer(PP)
      }
      _clearFrameBuffer(PP) {
        if (PP && PP._multiviewTexture);
        else if (PP && PP.outputRenderTarget && !PP._renderingMultiview) {
          const JP = PP.outputRenderTarget;
          JP.onClearObservable.hasObservers() ? JP.onClearObservable.notifyObservers(this._engine) : JP.skipInitialClear || PP.isRightCamera || (this.autoClear && this._engine.clear(JP.clearColor || this._clearColor, !JP._cleared, !0, !0), JP._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (PP && PP._skipRendering) return;
        const fP = this._engine;
        if (this._activeCamera = PP, !this.activeCamera) throw new Error("Active camera not set");
        if (fP.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && RP) {
          let JP = !0;
          PP._renderingMultiview && PP.outputRenderTarget && (JP = PP.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, PP.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), PP._renderingMultiview && PP.outputRenderTarget && (PP.outputRenderTarget.skipInitialClear = JP)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = PP.outputRenderTarget?.renderPassId ?? PP.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let AP = 0; AP < this._softwareSkinnedMeshes.length; AP++) {
          const PP = this._softwareSkinnedMeshes.data[AP];
          PP.applySkeleton(PP.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), PP.customRenderTargets && PP.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(PP.customRenderTargets), JP && JP.customRenderTargets && JP.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(JP.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let AP = 0, GP = this._gatherActiveCameraRenderTargetsStage; AP < GP.length; AP++) {
          GP[AP].action(this._renderTargets)
        }
        let sP = !1;
        if (this.renderTargetsEnabled) {
          let PP;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            AP.e.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const JP = this.getBoundingBoxRenderer?.();
            for (let RP = 0; RP < this._renderTargets.length; RP++) {
              const AP = this._renderTargets.data[RP];
              if (AP._shouldRender()) {
                this._renderId++;
                const RP = AP.activeCamera && AP.activeCamera !== this.activeCamera;
                JP && !PP && (PP = JP.renderList.length > 0 ? JP.renderList.data.slice() : [], PP.length = JP.renderList.length), AP.render(RP, this.dumpNextRenderTargets), sP = !0
              }
            }
            JP && PP && (JP.renderList.data = PP, JP.renderList.length = PP.length), AP.e.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const JP = this.getBoundingBoxRenderer?.();
            JP && !PP && (PP = JP.renderList.length > 0 ? JP.renderList.data.slice() : [], PP.length = JP.renderList.length);
            for (let PP = 0, RP = this._cameraDrawRenderTargetStage; PP < RP.length; PP++) {
              sP = RP[PP].action(this.activeCamera) || sP
            }
            JP && PP && (JP.renderList.data = PP, JP.renderList.length = PP.length)
          }
          this._intermediateRendering = !1
        }
        sP && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || PP._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let AP = 0, GP = this._beforeCameraDrawStage; AP < GP.length; AP++) {
          GP[AP].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const SP = fP.snapshotRendering && 1 === fP.snapshotRenderingMode;
        SP && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !SP), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let AP = 0, GP = this._afterCameraDrawStage; AP < GP.length; AP++) {
          GP[AP].action(this.activeCamera)
        }
        if (this.postProcessManager && !PP._multiviewTexture) {
          const JP = PP.outputRenderTarget ? PP.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(PP.isIntermediate, JP)
        }
        for (let AP = 0, GP = this._afterCameraPostProcessStage; AP < GP.length; AP++) {
          GP[AP].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === PP.cameraRigMode || PP._renderingMultiview) return PP._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(PP, void 0, JP), void this.onAfterRenderCameraObservable.notifyObservers(PP);
        if (PP._useMultiviewToSingleView) this._renderMultiviewToSingleView(PP);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(PP);
          for (let JP = 0; JP < PP._rigCameras.length; JP++) this._renderForCamera(PP._rigCameras[JP], PP)
        }
        this._activeCamera = PP, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(PP)
      }
      _checkIntersections() {
        for (let PP = 0; PP < this._meshesForIntersections.length; PP++) {
          const JP = this._meshesForIntersections.data[PP];
          if (JP.actionManager)
            for (let PP = 0; JP.actionManager && PP < JP.actionManager.actions.length; PP++) {
              const RP = JP.actionManager.actions[PP];
              if (12 === RP.trigger || 13 === RP.trigger) {
                const PP = RP.getTriggerParameter(),
                  AP = PP.mesh ? PP.mesh : PP,
                  fP = AP.CIP(JP, PP.usePreciseIntersection),
                  sP = JP._intersectionsInProgress.indexOf(AP);
                fP && -1 === sP ? 12 === RP.trigger ? (RP._executeCurrent(yP.CreateNew(JP, void 0, AP)), JP._intersectionsInProgress.push(AP)) : 13 === RP.trigger && JP._intersectionsInProgress.push(AP) : !fP && sP > -1 && (13 === RP.trigger && RP._executeCurrent(yP.CreateNew(JP, void 0, AP)), JP.actionManager.hasSpecificTrigger(13, (PP => {
                  const JP = PP.mesh ? PP.mesh : PP;
                  return AP === JP
                })) && 13 !== RP.trigger || JP._intersectionsInProgress.splice(sP, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(PP) {}
      _animate(PP) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let PP = Math.max(sR.MinDeltaTime, Math.min(this._engine.getDeltaTime(), sR.MaxDeltaTime)) + this._timeAccumulator;
          const JP = this._engine.getTimeStep(),
            RP = 1e3 / JP / 1e3;
          let AP = 0;
          const fP = this._engine.getLockstepMaxSteps();
          let sP = Math.floor(PP / JP);
          for (sP = Math.min(sP, fP); PP > 0 && AP < sP;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = JP * RP, this._animate(JP), this.onAfterAnimationsObservable.notifyObservers(this), this.N_ && this._advancePhysicsEngineStep(JP), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, AP++, PP -= JP;
          this._timeAccumulator = PP < 0 ? 0 : PP
        } else {
          const PP = this.useConstantAnimationDeltaTime ? 16 : Math.max(sR.MinDeltaTime, Math.min(this._engine.getDeltaTime(), sR.MaxDeltaTime));
          this._animationRatio = .06 * PP, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.N_ && this._advancePhysicsEngineStep(PP)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(PP) {
        if (PP?.outputRenderTarget && !PP?.isRigCamera && (PP.outputRenderTarget._cleared = !1), PP?.rigCameras?.length)
          for (let JP = 0; JP < PP.rigCameras.length; ++JP) {
            const RP = PP.rigCameras[JP].outputRenderTarget;
            RP && (RP._cleared = !1)
          }
      }
      resetDrawCache(PP) {
        if (this.meshes)
          for (const JP of this.meshes) JP.resetDrawCache(PP)
      }
      _renderWithFrameGraph() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          JP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, PP)
          for (const RP of this.cameras)
            if (RP.update(), 0 !== RP.cameraRigMode)
              for (let PP = 0; PP < RP._rigCameras.length; PP++) RP._rigCameras[PP].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(JP)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(PP) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const JP = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), AP.e.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let PP = 0; PP < this._renderTargets.length; PP++) {
            const RP = this._renderTargets.data[PP],
              AP = RP.activeCamera || JP;
            this._renderRenderTarget(RP, AP, !0, this.dumpNextRenderTargets)
          }
          AP.e.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let RP = 0, AP = this._beforeClearStage; RP < AP.length; RP++) {
          AP[RP].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const JP = this.getActiveMeshCandidates(),
            RP = JP.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let PP = 0; PP < RP; PP++) {
                const RP = JP.data[PP];
                RP._internalAbstractMeshDataInfo._wasActiveLastFrame && RP.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const PP = this._activeParticleSystems.length;
              for (let JP = 0; JP < PP; JP++) this._activeParticleSystems.data[JP].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let AP = 0; AP < RP; AP++) {
              const RP = JP.data[AP];
              RP._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, RP.isBlocked || (this._totalVertices.addCount(RP.getTotalVertices(), !1), RP.isReady() && RP.isEnabled() && !RP.rg.hasAZeroComponent && (RP.computeWorldMatrix(PP), RP.actionManager && RP.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(RP)))
            }
            if (this.particlesEnabled)
              for (let PP = 0; PP < this.jW.length; PP++) {
                const JP = this.jW[PP];
                if (!JP.isStarted() || !JP.emitter) continue;
                const RP = JP.emitter;
                RP.position && !RP.isEnabled() || (this._activeParticleSystems.push(JP), JP.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, PP._shouldRender()) {
          if (this._renderId++, this.activeCamera = JP, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), PP.render(RP, AP)
        }
        this._intermediateRendering = !1
      }
      render() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.qm) return;
        const RP = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(PP, JP)
        } finally {
          this._renderingMeshEvaluationDepth = RP
        }
      }
      _renderFrame(PP, JP) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), pP.c.YM = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const RP of this.activeCameras) this._checkCameraRenderTarget(RP);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), JP || this.animate();
        for (let RP = 0, AP = this._beforeCameraUpdateStage; RP < AP.length; RP++) {
          AP[RP].action()
        }
        if (PP)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let RP = 0; RP < this.activeCameras.length; RP++) {
              const PP = this.activeCameras[RP];
              if (PP.update(), 0 !== PP.cameraRigMode)
                for (let JP = 0; JP < PP._rigCameras.length; JP++) PP._rigCameras[JP].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let RP = 0; RP < this.activeCamera._rigCameras.length; RP++) this.activeCamera._rigCameras[RP].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(PP, JP);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const PP = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            AP.e.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let JP = 0; JP < this.customRenderTargets.length; JP++) {
              const RP = this.customRenderTargets[JP],
                AP = RP.activeCamera || this.activeCamera;
              this._renderRenderTarget(RP, AP, PP !== AP, this.dumpNextRenderTargets)
            }
            AP.e.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = PP?.renderPassId ?? 0, this.activeCamera = PP, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let JP = 0, RP = this._beforeClearStage; JP < RP.length; JP++) {
            RP[JP].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let JP = 0, RP = this._gatherRenderTargetsStage; JP < RP.length; JP++) {
            RP[JP].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let JP = 0; JP < this.activeCameras.length; JP++) this._processSubCameras(this.activeCameras[JP], JP > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let RP = 0, AP = this._afterRenderStage; RP < AP.length; RP++) {
          AP[RP].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let PP = 0; PP < this._toBeDisposed.length; PP++) {
            const JP = this._toBeDisposed[PP];
            JP && JP.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let PP = 0; PP < this.materials.length; PP++) this.materials[PP].freeze()
      }
      unfreezeMaterials() {
        for (let PP = 0; PP < this.materials.length; PP++) this.materials[PP].unfreeze()
      }
      dispose() {
        if (this.qm) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, nP.d)(this.stopAllAnimations)) {
          for (const PP of this._activeAnimatables) PP.onAnimationEndObservable.clear(), PP.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const PP = this._activeRequests.slice();
        for (const sP of PP) sP.abort();
        this._activeRequests.length = 0;
        try {
          this.PU.notifyObservers(this)
        } catch (fP) {
          PR.e.Error("An error occurred while calling onDisposeObservable!", fP)
        }
        this.detachControl();
        const JP = this._engine.getInputElement?.();
        if (JP)
          for (let sP = 0; sP < this.cameras.length; sP++) this.cameras[sP].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (PP => PP.dispose(!0))), this._disposeList(this.transformNodes, (PP => PP.dispose(!0)));
        const RP = this.cameras;
        this._disposeList(RP), this._disposeList(this.jW), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let AP = this._engine.scenes.indexOf(this);
        if (AP > -1 && this._engine.scenes.splice(AP, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, pP.j)(), ZP.b._LastCreatedScene === this) {
          ZP.b._LastCreatedScene = null;
          let PP = ZP.b.Instances.length - 1;
          for (; PP >= 0;) {
            const JP = ZP.b.Instances[PP];
            if (JP.scenes.length > 0) {
              ZP.b._LastCreatedScene = JP.scenes[this._engine.scenes.length - 1];
              break
            }
            PP--
          }
        }
        AP = this._engine._virtualScenes.indexOf(this), AP > -1 && this._engine._virtualScenes.splice(AP, 1), this._engine.wipeCaches(!0), this.PU.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(PP, JP) {
        const RP = PP.slice(0);
        JP = JP ?? (PP => PP.dispose());
        for (const AP of RP) JP(AP);
        PP.length = 0
      }
      get qm() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let PP = 0; PP < this.meshes.length; PP++) {
          const JP = this.meshes[PP].geometry;
          JP && JP.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const PP of this.textures) {
          PP._buffer && (PP._buffer = null)
        }
      }
      getWorldExtends(PP) {
        const JP = new IP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          RP = new IP.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        PP = PP || (() => !0);
        const AP = this.meshes.filter(PP);
        for (const fP of AP) {
          if (fP.computeWorldMatrix(!0), !fP.wW || 0 === fP.wW.length || fP.infiniteDistance) continue;
          const PP = fP.yE(),
            AP = PP.boundingBox.minimumWorld,
            sP = PP.boundingBox.maximumWorld;
          IP.s.CheckExtends(AP, JP, RP), IP.s.CheckExtends(sP, JP, RP)
        }
        return JP.x === Number.MAX_VALUE ? {
          min: IP.s.Zero(),
          max: IP.s.Zero()
        } : {
          min: JP,
          max: RP
        }
      }
      createPickingRay(PP, JP, RP, AP) {
        throw (0, nP.m)("Ray")
      }
      createPickingRayToRef(PP, JP, RP, AP, fP) {
        throw (0, nP.m)("Ray")
      }
      createPickingRayInCameraSpace(PP, JP, RP) {
        throw (0, nP.m)("Ray")
      }
      createPickingRayInCameraSpaceToRef(PP, JP, RP, AP) {
        throw (0, nP.m)("Ray")
      }
      pv(PP, JP, RP, AP, fP, sP) {
        const SP = (0, nP.m)("Ray", !0);
        return SP && PR.e.Warn(SP), new vP.d
      }
      pickWithBoundingInfo(PP, JP, RP, AP, fP) {
        const sP = (0, nP.m)("Ray", !0);
        return sP && PR.e.Warn(sP), new vP.d
      }
      pickWithRay(PP, JP, RP, AP) {
        throw (0, nP.m)("Ray")
      }
      multiPick(PP, JP, RP, AP, fP) {
        throw (0, nP.m)("Ray")
      }
      multiPickWithRay(PP, JP, RP) {
        throw (0, nP.m)("Ray")
      }
      setPointerOverMesh(PP, JP, RP) {
        this._inputManager.setPointerOverMesh(PP, JP, RP)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const PP of this.geometries) PP._rebuild();
        for (const PP of this.meshes) PP._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const PP of this._components) PP.rebuild();
        for (const PP of this.jW) PP.rebuild();
        if (this.spriteManagers)
          for (const PP of this.spriteManagers) PP.rebuild()
      }
      _rebuildTextures() {
        for (const PP of this.textures) PP._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(PP, JP, RP) {
        if (void 0 === JP) return PP;
        const AP = [];
        for (const fP in PP) {
          const sP = PP[fP];
          wP.b && wP.b.MatchesQuery(sP, JP) && (!RP || RP(sP)) && AP.push(sP)
        }
        return AP
      }
      getMeshesByTags(PP, JP) {
        return this._getByTags(this.meshes, PP, JP)
      }
      getCamerasByTags(PP, JP) {
        return this._getByTags(this.cameras, PP, JP)
      }
      getLightsByTags(PP, JP) {
        return this._getByTags(this.lights, PP, JP)
      }
      getMaterialByTags(PP, JP) {
        return this._getByTags(this.materials, PP, JP).concat(this._getByTags(this.multiMaterials, PP, JP))
      }
      getTransformNodesByTags(PP, JP) {
        return this._getByTags(this.transformNodes, PP, JP)
      }
      setRenderingOrder(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(PP, JP, RP, AP)
      }
      setRenderingAutoClearDepthStencil(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(PP, JP, RP, AP)
      }
      getAutoClearDepthStencilSetup(PP) {
        return this._renderingManager.getAutoClearDepthStencilSetup(PP)
      }
      _forceBlockMaterialDirtyMechanism(PP) {
        this._blockMaterialDirtyMechanism = PP
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(PP) {
        this._blockMaterialDirtyMechanism !== PP && (this._blockMaterialDirtyMechanism = PP, PP || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(PP, JP) {
        if (!this._blockMaterialDirtyMechanism)
          for (const RP of this.materials) JP && !JP(RP) || RP.LsP(PP)
      }
      _loadFile(PP, JP, RP, AP, fP, sP, SP) {
        const GP = (0, tP.m)(PP, JP, RP, AP ? this.offlineProvider : void 0, fP, sP, SP);
        return this._activeRequests.push(GP), GP.onCompleteObservable.add((PP => {
          this._activeRequests.splice(this._activeRequests.indexOf(PP), 1)
        })), GP
      }
      async _loadFileAsync(PP, JP, RP, AP, fP) {
        return await new Promise(((sP, SP) => {
          this._loadFile(PP, (PP => {
            sP(PP)
          }), JP, RP, AP, ((PP, JP) => {
            SP(JP)
          }), fP)
        }))
      }
      async _loadDelayedFileAsync(PP, JP, RP) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const AP = `${PP}|${JP?"binary":"string"}`;
        let fP = this._delayedFileRequests.get(AP);
        if (!fP) {
          fP = JP ? this._loadFileAsync(PP, void 0, RP, !0) : this._loadFileAsync(PP, void 0, RP, !1);
          const sP = fP;
          (async () => {
            try {
              await sP
            } catch {}
            this._delayedFileRequests?.delete(AP)
          })(), this._delayedFileRequests.set(AP, fP)
        }
        return await fP
      }
      _requestFile(PP, JP, RP, AP, fP, sP, SP) {
        const GP = (0, tP.z)(PP, JP, RP, AP ? this.offlineProvider : void 0, fP, sP, SP);
        return this._activeRequests.push(GP), GP.onCompleteObservable.add((PP => {
          this._activeRequests.splice(this._activeRequests.indexOf(PP), 1)
        })), GP
      }
      async _requestFileAsync(PP, JP, RP, AP, fP) {
        return await new Promise(((sP, SP) => {
          this._requestFile(PP, (PP => {
            sP(PP)
          }), JP, RP, AP, (PP => {
            SP(PP)
          }), fP)
        }))
      }
      _readFile(PP, JP, RP, AP, fP) {
        const sP = (0, tP.u)(PP, JP, RP, AP, fP);
        return this._activeRequests.push(sP), sP.onCompleteObservable.add((PP => {
          this._activeRequests.splice(this._activeRequests.indexOf(PP), 1)
        })), sP
      }
      async _readFileAsync(PP, JP, RP) {
        return await new Promise(((AP, fP) => {
          this._readFile(PP, (PP => {
            AP(PP)
          }), JP, RP, (PP => {
            fP(PP)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, nP.m)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(PP) {
        return this.setActiveCameraById(PP)
      }
      getMaterialByID(PP) {
        return this.getMaterialById(PP)
      }
      getLastMaterialByID(PP) {
        return this.getLastMaterialById(PP)
      }
      getTextureByUniqueID(PP) {
        return this.getTextureByUniqueId(PP)
      }
      getCameraByID(PP) {
        return this.getCameraById(PP)
      }
      getCameraByUniqueID(PP) {
        return this.getCameraByUniqueId(PP)
      }
      getBoneByID(PP) {
        return this.getBoneById(PP)
      }
      getLightByID(PP) {
        return this.getLightById(PP)
      }
      getLightByUniqueID(PP) {
        return this.getLightByUniqueId(PP)
      }
      getParticleSystemByID(PP) {
        return this.getParticleSystemById(PP)
      }
      getGeometryByID(PP) {
        return this.getGeometryById(PP)
      }
      getMeshByID(PP) {
        return this.getMeshById(PP)
      }
      getMeshByUniqueID(PP) {
        return this.getMeshByUniqueId(PP)
      }
      getLastMeshByID(PP) {
        return this.getLastMeshById(PP)
      }
      getMeshesByID(PP) {
        return this.getMeshesById(PP)
      }
      getTransformNodeByID(PP) {
        return this.getTransformNodeById(PP)
      }
      getTransformNodeByUniqueID(PP) {
        return this.getTransformNodeByUniqueId(PP)
      }
      getTransformNodesByID(PP) {
        return this.getTransformNodesById(PP)
      }
      getNodeByID(PP) {
        return this.getNodeById(PP)
      }
      getLastEntryByID(PP) {
        return this.getLastEntryById(PP)
      }
      getLastSkeletonByID(PP) {
        return this.getLastSkeletonById(PP)
      }
    }
    sR.FOGMODE_NONE = 0, sR.FOGMODE_EXP = 1, sR.FOGMODE_EXP2 = 2, sR.FOGMODE_LINEAR = 3, sR.MinDeltaTime = 1, sR.MaxDeltaTime = 1e3, sR._OriginalDefaultMaterialFactory = sR.DefaultMaterialFactory;
    let SR = !1;

    function GR() {
      SR || (SR = !0, (0, JR.f)("BABYLON.Scene", sR))
    }(uP = sR.prototype).sortActiveAnimatables ?? (uP.sortActiveAnimatables = (0, nP.j)("Scene", "sortActiveAnimatables")), (PJ = sR.prototype).beginWeightedAnimation ?? (PJ.beginWeightedAnimation = (0, nP.j)("Scene", "beginWeightedAnimation")), (JJ = sR.prototype).beginAnimation ?? (JJ.beginAnimation = (0, nP.j)("Scene", "beginAnimation")), (RJ = sR.prototype).beginHierarchyAnimation ?? (RJ.beginHierarchyAnimation = (0, nP.j)("Scene", "beginHierarchyAnimation")), (AJ = sR.prototype).beginDirectAnimation ?? (AJ.beginDirectAnimation = (0, nP.j)("Scene", "beginDirectAnimation")), (fJ = sR.prototype).beginDirectHierarchyAnimation ?? (fJ.beginDirectHierarchyAnimation = (0, nP.j)("Scene", "beginDirectHierarchyAnimation")), (sJ = sR.prototype).getAnimatableByTarget ?? (sJ.getAnimatableByTarget = (0, nP.j)("Scene", "getAnimatableByTarget")), (SJ = sR.prototype).getAllAnimatablesByTarget ?? (SJ.getAllAnimatablesByTarget = (0, nP.j)("Scene", "getAllAnimatablesByTarget")), (GJ = sR.prototype).stopAllAnimations ?? (GJ.stopAllAnimations = (0, nP.j)("Scene", "stopAllAnimations")), (lJ = sR.prototype).getSoundByName ?? (lJ.getSoundByName = (0, nP.j)("Scene", "getSoundByName")), (wJ = sR.prototype).createOrUpdateSelectionOctree ?? (wJ.createOrUpdateSelectionOctree = (0, nP.j)("Scene", "createOrUpdateSelectionOctree")), (IJ = sR.prototype).createDefaultLight ?? (IJ.createDefaultLight = (0, nP.j)("Scene", "createDefaultLight")), (gJ = sR.prototype).createDefaultCamera ?? (gJ.createDefaultCamera = (0, nP.j)("Scene", "createDefaultCamera")), (jJ = sR.prototype).createDefaultCameraOrLight ?? (jJ.createDefaultCameraOrLight = (0, nP.j)("Scene", "createDefaultCameraOrLight")), (vJ = sR.prototype).createDefaultSkybox ?? (vJ.createDefaultSkybox = (0, nP.j)("Scene", "createDefaultSkybox")), (yJ = sR.prototype).createDefaultEnvironment ?? (yJ.createDefaultEnvironment = (0, nP.j)("Scene", "createDefaultEnvironment")), (zJ = sR.prototype).createDefaultVRExperience ?? (zJ.createDefaultVRExperience = (0, nP.j)("Scene", "createDefaultVRExperience")), (pJ = sR.prototype).createDefaultXRExperienceAsync ?? (pJ.createDefaultXRExperienceAsync = (0, nP.j)("Scene", "createDefaultXRExperienceAsync")), (xJ = sR.prototype).getGlowLayerByName ?? (xJ.getGlowLayerByName = (0, nP.j)("Scene", "getGlowLayerByName")), (LJ = sR.prototype).getHighlightLayerByName ?? (LJ.getHighlightLayerByName = (0, nP.j)("Scene", "getHighlightLayerByName")), (HJ = sR.prototype).getSelectionOutlineLayerByName ?? (HJ.getSelectionOutlineLayerByName = (0, nP.j)("Scene", "getSelectionOutlineLayerByName")), (ZJ = sR.prototype).removeLensFlareSystem ?? (ZJ.removeLensFlareSystem = (0, nP.j)("Scene", "removeLensFlareSystem")), (nJ = sR.prototype).addLensFlareSystem ?? (nJ.addLensFlareSystem = (0, nP.j)("Scene", "addLensFlareSystem")), (DJ = sR.prototype).getLensFlareSystemByName ?? (DJ.getLensFlareSystemByName = (0, nP.j)("Scene", "getLensFlareSystemByName")), (TJ = sR.prototype).getLensFlareSystemByID ?? (TJ.getLensFlareSystemByID = (0, nP.j)("Scene", "getLensFlareSystemByID")), (hJ = sR.prototype).getLensFlareSystemById ?? (hJ.getLensFlareSystemById = (0, nP.j)("Scene", "getLensFlareSystemById")), (aJ = sR.prototype).getPhysicsEngine ?? (aJ.getPhysicsEngine = (0, nP.j)("Scene", "getPhysicsEngine")), (YJ = sR.prototype).enablePhysics ?? (YJ.enablePhysics = (0, nP.j)("Scene", "enablePhysics")), (iJ = sR.prototype).disablePhysicsEngine ?? (iJ.disablePhysicsEngine = (0, nP.j)("Scene", "disablePhysicsEngine")), (WJ = sR.prototype).isPhysicsEnabled ?? (WJ.isPhysicsEnabled = (0, nP.j)("Scene", "isPhysicsEnabled")), (mJ = sR.prototype).deleteCompoundImpostor ?? (mJ.deleteCompoundImpostor = (0, nP.j)("Scene", "deleteCompoundImpostor")), (OJ = sR.prototype).removeReflectionProbe ?? (OJ.removeReflectionProbe = (0, nP.j)("Scene", "removeReflectionProbe")), (rJ = sR.prototype).addReflectionProbe ?? (rJ.addReflectionProbe = (0, nP.j)("Scene", "addReflectionProbe")), (XJ = sR.prototype).getBoundingBoxRenderer ?? (XJ.getBoundingBoxRenderer = (0, nP.j)("Scene", "getBoundingBoxRenderer")), (oJ = sR.prototype).enableDepthRenderer ?? (oJ.enableDepthRenderer = (0, nP.j)("Scene", "enableDepthRenderer")), (NJ = sR.prototype).disableDepthRenderer ?? (NJ.disableDepthRenderer = (0, nP.j)("Scene", "disableDepthRenderer")), (cJ = sR.prototype).enableFluidRenderer ?? (cJ.enableFluidRenderer = (0, nP.j)("Scene", "enableFluidRenderer")), (FJ = sR.prototype).disableFluidRenderer ?? (FJ.disableFluidRenderer = (0, nP.j)("Scene", "disableFluidRenderer")), (kJ = sR.prototype).enableGeometryBufferRenderer ?? (kJ.enableGeometryBufferRenderer = (0, nP.j)("Scene", "enableGeometryBufferRenderer")), (qJ = sR.prototype).disableGeometryBufferRenderer ?? (qJ.disableGeometryBufferRenderer = (0, nP.j)("Scene", "disableGeometryBufferRenderer")), (eJ = sR.prototype).enableIblCdfGenerator ?? (eJ.enableIblCdfGenerator = (0, nP.j)("Scene", "enableIblCdfGenerator")), (dJ = sR.prototype).disableIblCdfGenerator ?? (dJ.disableIblCdfGenerator = (0, nP.j)("Scene", "disableIblCdfGenerator")), (KJ = sR.prototype).getOutlineRenderer ?? (KJ.getOutlineRenderer = (0, nP.j)("Scene", "getOutlineRenderer")), (BJ = sR.prototype).enablePrePassRenderer ?? (BJ.enablePrePassRenderer = (0, nP.j)("Scene", "enablePrePassRenderer")), (QJ = sR.prototype).disablePrePassRenderer ?? (QJ.disablePrePassRenderer = (0, nP.j)("Scene", "disablePrePassRenderer")), (CJ = sR.prototype).enableSubSurfaceForPrePass ?? (CJ.enableSubSurfaceForPrePass = (0, nP.j)("Scene", "enableSubSurfaceForPrePass")), (MJ = sR.prototype).disableSubSurfaceForPrePass ?? (MJ.disableSubSurfaceForPrePass = (0, nP.j)("Scene", "disableSubSurfaceForPrePass")), (UJ = sR.prototype).pickSprite ?? (UJ.pickSprite = (0, nP.j)("Scene", "pickSprite")), (tJ = sR.prototype).pickSpriteWithRay ?? (tJ.pickSpriteWithRay = (0, nP.j)("Scene", "pickSpriteWithRay")), (bJ = sR.prototype).multiPickSprite ?? (bJ.multiPickSprite = (0, nP.j)("Scene", "multiPickSprite")), (VJ = sR.prototype).multiPickSpriteWithRay ?? (VJ.multiPickSpriteWithRay = (0, nP.j)("Scene", "multiPickSpriteWithRay")), (EJ = sR.prototype).setPointerOverSprite ?? (EJ.setPointerOverSprite = (0, nP.j)("Scene", "setPointerOverSprite")), (uJ = sR.prototype).getPointerOverSprite ?? (uJ.getPointerOverSprite = (0, nP.j)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(sR.prototype, "mainSoundTrack") || Object.defineProperty(sR.prototype, "mainSoundTrack", (0, nP.h)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(sR.prototype, "soundTracks") || Object.defineProperty(sR.prototype, "soundTracks", (0, nP.h)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(sR.prototype, "audioEnabled") || Object.defineProperty(sR.prototype, "audioEnabled", (0, nP.h)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(sR.prototype, "headphone") || Object.defineProperty(sR.prototype, "headphone", (0, nP.h)("Scene", "headphone")), Object.getOwnPropertyDescriptor(sR.prototype, "audioListenerPositionProvider") || Object.defineProperty(sR.prototype, "audioListenerPositionProvider", (0, nP.h)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(sR.prototype, "audioListenerRotationProvider") || Object.defineProperty(sR.prototype, "audioListenerRotationProvider", (0, nP.h)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(sR.prototype, "audioPositioningRefreshRate") || Object.defineProperty(sR.prototype, "audioPositioningRefreshRate", (0, nP.h)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(sR.prototype, "selectionOctree") || Object.defineProperty(sR.prototype, "selectionOctree", (0, nP.h)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(sR.prototype, "debugLayer") || Object.defineProperty(sR.prototype, "debugLayer", (0, nP.h)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(sR.prototype, "gamepadManager") || Object.defineProperty(sR.prototype, "gamepadManager", (0, nP.h)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(sR.prototype, "simplificationQueue") || Object.defineProperty(sR.prototype, "simplificationQueue", (0, nP.h)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(sR.prototype, "onBeforePhysicsObservable") || Object.defineProperty(sR.prototype, "onBeforePhysicsObservable", (0, nP.h)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(sR.prototype, "onAfterPhysicsObservable") || Object.defineProperty(sR.prototype, "onAfterPhysicsObservable", (0, nP.h)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(sR.prototype, "reflectionProbes") || Object.defineProperty(sR.prototype, "reflectionProbes", (0, nP.h)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(sR.prototype, "forceShowBoundingBoxes") || Object.defineProperty(sR.prototype, "forceShowBoundingBoxes", (0, nP.h)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(sR.prototype, "depthPeelingRenderer") || Object.defineProperty(sR.prototype, "depthPeelingRenderer", (0, nP.h)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(sR.prototype, "useOrderIndependentTransparency") || Object.defineProperty(sR.prototype, "useOrderIndependentTransparency", (0, nP.h)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(sR.prototype, "fluidRenderer") || Object.defineProperty(sR.prototype, "fluidRenderer", (0, nP.h)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(sR.prototype, "geometryBufferRenderer") || Object.defineProperty(sR.prototype, "geometryBufferRenderer", (0, nP.h)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(sR.prototype, "iblCdfGenerator") || Object.defineProperty(sR.prototype, "iblCdfGenerator", (0, nP.h)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(sR.prototype, "prePassRenderer") || Object.defineProperty(sR.prototype, "prePassRenderer", (0, nP.h)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(sR.prototype, "subSurfaceConfiguration") || Object.defineProperty(sR.prototype, "subSurfaceConfiguration", (0, nP.h)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(sR.prototype, "spriteManagers") || Object.defineProperty(sR.prototype, "spriteManagers", (0, nP.h)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(sR.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(sR.prototype, "onBeforeSpritesRenderingObservable", (0, nP.h)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(sR.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(sR.prototype, "onAfterSpritesRenderingObservable", (0, nP.h)("Scene", "onAfterSpritesRenderingObservable"))
  },
  44713: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      f: () => fP
    });
    class AP {}
    AP.NAME_EFFECTLAYER = "EffectLayer", AP.NAME_LAYER = "Layer", AP.NAME_LENSFLARESYSTEM = "LensFlareSystem", AP.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", AP.NAME_PARTICLESYSTEM = "ParticleSystem", AP.NAME_GAMEPAD = "Gamepad", AP.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", AP.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", AP.NAME_PREPASSRENDERER = "PrePassRenderer", AP.NAME_DEPTHRENDERER = "DepthRenderer", AP.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", AP.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", AP.NAME_SPRITE = "Sprite", AP.NAME_SUBSURFACE = "SubSurface", AP.NAME_OUTLINERENDERER = "Outline", AP.NAME_PROCEDURALTEXTURE = "ProceduralTexture", AP.NAME_SHADOWGENERATOR = "ShadowGenerator", AP.NAME_OCTREE = "SIP", AP.NAME_PHYSICSENGINE = "PhysicsEngine", AP.NAME_AUDIO = "Audio", AP.NAME_FLUIDRENDERER = "FluidRenderer", AP.NAME_IBLCDFGENERATOR = "iblCDFGenerator", AP.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", AP.STEP_ISREADYFORMESH_EFFECTLAYER = 0, AP.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, AP.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, AP.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, AP.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, AP.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, AP.STEP_BEFORECAMERADRAW_PREPASS = 0, AP.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, AP.STEP_BEFORECAMERADRAW_LAYER = 2, AP.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, AP.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, AP.STEP_BEFORERENDERINGMESH_PREPASS = 0, AP.STEP_BEFORERENDERINGMESH_OUTLINE = 1, AP.STEP_AFTERRENDERINGMESH_PREPASS = 0, AP.STEP_AFTERRENDERINGMESH_OUTLINE = 1, AP.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, AP.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, AP.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, AP.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, AP.STEP_BEFORECLEAR_PREPASS = 1, AP.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, AP.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, AP.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, AP.STEP_AFTERCAMERADRAW_PREPASS = 0, AP.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, AP.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, AP.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, AP.STEP_AFTERCAMERADRAW_LAYER = 4, AP.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, AP.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, AP.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, AP.STEP_AFTERRENDER_AUDIO = 0, AP.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, AP.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, AP.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, AP.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, AP.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, AP.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, AP.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, AP.STEP_POINTERMOVE_SPRITE = 0, AP.STEP_POINTERDOWN_SPRITE = 0, AP.STEP_POINTERUP_SPRITE = 0;
    class fP extends Array {
      constructor(PP) {
        super(...PP)
      }
      static Create() {
        return Object.create(fP.prototype)
      }
      registerStep(PP, JP, RP) {
        let AP, fP = 0;
        for (; fP < this.length; fP++) {
          if (AP = this[fP].index, PP < AP) break
        }
        this.splice(fP, 0, {
          index: PP,
          component: JP,
          action: RP.bind(JP)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  44547: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      g: () => GP,
      j: () => AP,
      l: () => fP,
      p: () => sP
    });

    function AP(PP, JP, RP, AP, fP, sP) {
      function SP(PP) {
        if (void 0 !== PP && "function" !== typeof PP) throw new TypeError("Function expected");
        return PP
      }
      for (var GP, lP = AP.kind, wP = "getter" === lP ? "get" : "setter" === lP ? "set" : "value", IP = !JP && PP ? AP.static ? PP : PP.prototype : null, gP = JP || (IP ? Object.getOwnPropertyDescriptor(IP, AP.name) : {}), jP = !1, vP = RP.length - 1; vP >= 0; vP--) {
        var yP = {};
        for (var zP in AP) yP[zP] = "access" === zP ? {} : AP[zP];
        for (var zP in AP.access) yP.access[zP] = AP.access[zP];
        yP.addInitializer = function(PP) {
          if (jP) throw new TypeError("Cannot add initializers after decoration has completed");
          sP.push(SP(PP || null))
        };
        var pP = (0, RP[vP])("accessor" === lP ? {
          get: gP.get,
          set: gP.set
        } : gP[wP], yP);
        if ("accessor" === lP) {
          if (void 0 === pP) continue;
          if (null === pP || "object" !== typeof pP) throw new TypeError("Object expected");
          (GP = SP(pP.get)) && (gP.get = GP), (GP = SP(pP.set)) && (gP.set = GP), (GP = SP(pP.init)) && fP.unshift(GP)
        } else(GP = SP(pP)) && ("field" === lP ? fP.unshift(GP) : gP[wP] = GP)
      }
      IP && Object.defineProperty(IP, AP.name, gP), jP = !0
    }

    function fP(PP, JP, RP) {
      for (var AP = arguments.length > 2, fP = 0; fP < JP.length; fP++) RP = AP ? JP[fP].call(PP, RP) : JP[fP].call(PP);
      return AP ? RP : void 0
    }

    function sP(PP, JP, RP) {
      return "symbol" === typeof JP && (JP = JP.description ? "[".concat(JP.description, "]") : ""), Object.defineProperty(PP, "name", {
        configurable: !0,
        value: RP ? "".concat(RP, " ", JP) : JP
      })
    }
    Object.create;
    Object.create;

    function SP(PP, JP, RP, AP) {
      if ("a" === RP && !AP) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof JP ? PP !== JP || !AP : !JP.has(PP)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === RP ? AP : "a" === RP ? AP.call(PP) : AP ? AP.value : JP.get(PP)
    }

    function GP(PP, JP, RP, AP, fP) {
      if ("m" === AP) throw new TypeError("Private method is not writable");
      if ("a" === AP && !fP) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof JP ? PP !== JP || !fP : !JP.has(PP)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === AP ? fP.call(PP, RP) : fP ? fP.value = RP : JP.set(PP, RP), RP
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);