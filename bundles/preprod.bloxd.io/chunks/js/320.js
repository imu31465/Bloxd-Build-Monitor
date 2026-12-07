export const id = 320;
export const ids = [320];
export const modules = {
  44337: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      d: () => Tb,
      f: () => mb,
      j: () => fb
    });
    var Yb = Qb(44109),
      Vb = Qb(42366),
      Hb = Qb(44258),
      Sb = Qb(44163);
    class rb {
      get nC() {
        return this._isDisposed
      }
      constructor(bb, Lb, Qb) {
        let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          rb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          fb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          mb = arguments.length > 7 ? arguments[7] : void 0,
          Ab = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Sb.e)(), bb && bb.N_ ? this._engine = bb.N_().MG() : this._engine = bb, this._updatable = Qb, this._instanced = rb, this._divisor = mb || 1, this._label = Ab, Lb instanceof Yb.e ? (this._data = null, this._buffer = Lb) : (this._data = Lb, this._buffer = null), this.byteStride = fb ? Vb : Vb * Float32Array.BYTES_PER_ELEMENT, Hb || this.create()
      }
      createVertexBuffer(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Sb = arguments.length > 6 ? arguments[6] : void 0;
        const rb = Hb ? Lb : Lb * Float32Array.BYTES_PER_ELEMENT,
          mb = Yb ? Hb ? Yb : Yb * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new fb(this._engine, this, bb, this._updatable, !0, mb, void 0 === Vb ? this._instanced : Vb, rb, Qb, void 0, void 0, !0, this._divisor || Sb)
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
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !bb && this._buffer || (bb = bb || this._data, bb && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, bb), this._data = bb) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(bb, this._label), this._data = bb) : this._buffer = this._engine.createVertexBuffer(bb, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
          Vb.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(bb) {
        this.create(bb)
      }
      updateDirectly(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, bb, Yb ? Lb : Lb * Float32Array.BYTES_PER_ELEMENT, Qb ? Qb * this.byteStride : void 0), this._data = 0 === Lb && void 0 === Qb ? bb : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class fb {
      get nC() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(bb) {
        const Lb = 0 != bb;
        this._instanceDivisor = bb, Lb !== this._instanced && (this._instanced = Lb, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const bb = this.getData();
        return bb ? Array.isArray(bb) ? bb.length / (this.byteStride / 4) - this.byteOffset / 4 : (bb.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(bb, Lb, Qb, Yb, Vb, Sb, Fb, wb, Xb, Gb) {
        let Tb, kb = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          ib = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          ab = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          lb = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = bb, "object" === typeof Yb && null !== Yb ? (Tb = Yb.updatable ?? !1, Vb = Yb.postponeInternalCreation, Sb = Yb.stride, Fb = Yb.instanced, wb = Yb.offset, Xb = Yb.size, Gb = Yb.type, kb = Yb.normalized ?? !1, ib = Yb.useBytes ?? !1, ab = Yb.divisor ?? 1, lb = Yb.takeBufferOwnership ?? !1, this._label = Yb.label) : Tb = !!Yb, Lb instanceof rb ? (this._buffer = Lb, this._ownsBuffer = lb) : (this._buffer = new rb(bb, Lb, Tb, Sb, Vb, Fb, ib, ab, this._label), this._ownsBuffer = !0), this.uniqueId = fb._Counter++, this._kind = Qb, void 0 === Gb) {
          const bb = this.getData();
          this.type = bb ? Ab(bb) : fb.FLOAT
        } else this.type = Gb;
        const Nb = (0, Hb.r)(this.type);
        ib ? (this._size = Xb || (Sb ? Sb / Nb : mb(Qb)), this.byteStride = Sb || this._buffer.byteStride || this._size * Nb, this.byteOffset = wb || 0) : (this._size = Xb || Sb || mb(Qb), this.byteStride = Sb ? Sb * Nb : this._buffer.byteStride || this._size * Nb, this.byteOffset = (wb || 0) * Nb), this.normalized = kb, this._instanced = void 0 !== Fb && Fb, this._instanceDivisor = Fb ? ab : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(bb) {
        switch (bb) {
          case fb.BYTE:
            return 0;
          case fb.UNSIGNED_BYTE:
            return 1;
          case fb.SHORT:
            return 2;
          case fb.UNSIGNED_SHORT:
            return 3;
          case fb.INT:
            return 4;
          case fb.UNSIGNED_INT:
            return 5;
          case fb.FLOAT:
            return 6;
          case fb.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${bb}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (fb._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(bb, Lb) {
        const Qb = this.getData();
        return Qb ? (0, Hb.n)(Qb, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, bb, Lb) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, Hb.r)(this.type)
      }
      TSb() {
        return this.byteOffset / (0, Hb.r)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Hb.r)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(bb) {
        this._buffer.create(bb), this._alignBuffer()
      }
      update(bb) {
        this._buffer.update(bb), this._alignBuffer()
      }
      updateDirectly(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(bb, Lb, void 0, Qb), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(bb, Lb) {
        (0, Hb.j)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, bb, this.normalized, ((bb, Qb) => {
          for (let Yb = 0; Yb < this._size; Yb++) Lb(bb[Yb], Qb + Yb)
        }))
      }
      _alignBuffer() {}
    }

    function mb(bb) {
      switch (bb) {
        case fb.UVKind:
        case fb.UV2Kind:
        case fb.UV3Kind:
        case fb.UV4Kind:
        case fb.UV5Kind:
        case fb.UV6Kind:
          return 2;
        case fb.NormalKind:
        case fb.PositionKind:
          return 3;
        case fb.ColorKind:
        case fb.ColorInstanceKind:
        case fb.MatricesIndicesKind:
        case fb.MatricesIndicesExtraKind:
        case fb.MatricesWeightsKind:
        case fb.MatricesWeightsExtraKind:
        case fb.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + bb + "'")
      }
    }

    function Ab(bb) {
      return bb instanceof Int8Array ? fb.BYTE : bb instanceof Uint8Array ? fb.UNSIGNED_BYTE : bb instanceof Int16Array ? fb.SHORT : bb instanceof Uint16Array ? fb.UNSIGNED_SHORT : bb instanceof Int32Array ? fb.INT : bb instanceof Uint32Array ? fb.UNSIGNED_INT : fb.FLOAT
    }

    function Fb(bb) {
      return (0, Hb.r)(bb)
    }

    function wb(bb, Lb, Qb, Yb, Vb, Sb, rb, fb) {
      (0, Hb.j)(bb, Lb, Qb, Yb, Vb, Sb, rb, ((bb, Lb) => {
        for (let Qb = 0; Qb < Yb; Qb++) fb(bb[Qb], Lb + Qb)
      }))
    }

    function Xb(bb, Lb, Qb, Yb, Vb, Sb, rb, fb) {
      return (0, Hb.n)(bb, Lb, Qb, Yb, Vb, Sb, rb, fb)
    }
    fb._Counter = 0, fb.BYTE = 5120, fb.UNSIGNED_BYTE = 5121, fb.SHORT = 5122, fb.UNSIGNED_SHORT = 5123, fb.INT = 5124, fb.UNSIGNED_INT = 5125, fb.FLOAT = 5126, fb.HALF_FLOAT = 5131, fb.PositionKind = "position", fb.NormalKind = "normal", fb.TangentKind = "tangent", fb.UVKind = "uv", fb.UV2Kind = "uv2", fb.UV3Kind = "uv3", fb.UV4Kind = "uv4", fb.UV5Kind = "uv5", fb.UV6Kind = "uv6", fb.ColorKind = "color", fb.ColorInstanceKind = "instanceColor", fb.MatricesIndicesKind = "matricesIndices", fb.MatricesWeightsKind = "matricesWeights", fb.MatricesIndicesExtraKind = "matricesIndicesExtra", fb.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let Gb = !1;

    function Tb() {
      Gb || (Gb = !0, fb.DeduceStride = mb, fb.GetDataType = Ab, fb.GetTypeByteLength = Fb, fb.ForEach = wb, fb.GetFloatData = Xb)
    }
  },
  44109: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    class Yb {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = Yb._Counter++
      }
    }
    Yb._Counter = 0
  },
  44333: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(40628),
      Vb = Qb(44337);
    class Hb {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || Lb && !this.pickedMesh.isVerticesDataPresent(Vb.j.NormalKind)) return null;
        let Qb, Hb = this.pickedMesh.trb();
        0 === Hb?.length && (Hb = null);
        const Sb = Yb.h.jG[0],
          rb = Yb.h.jG[1],
          fb = Yb.h.jG[2];
        if (Lb) {
          const bb = this.pickedMesh.getVerticesData(Vb.j.NormalKind);
          let Lb = Hb ? Yb.l.FromArrayToRef(bb, 3 * Hb[3 * this.faceId], Sb) : Sb.vYb(bb[3 * this.faceId * 3], bb[3 * this.faceId * 3 + 1], bb[3 * this.faceId * 3 + 2]),
            mb = Hb ? Yb.l.FromArrayToRef(bb, 3 * Hb[3 * this.faceId + 1], rb) : rb.vYb(bb[3 * (3 * this.faceId + 1)], bb[3 * (3 * this.faceId + 1) + 1], bb[3 * (3 * this.faceId + 1) + 2]),
            Ab = Hb ? Yb.l.FromArrayToRef(bb, 3 * Hb[3 * this.faceId + 2], fb) : fb.vYb(bb[3 * (3 * this.faceId + 2)], bb[3 * (3 * this.faceId + 2) + 1], bb[3 * (3 * this.faceId + 2) + 2]);
          Lb = Lb.scale(this.bu), mb = mb.scale(this.bv), Ab = Ab.scale(1 - this.bu - this.bv), Qb = new Yb.l(Lb.x + mb.x + Ab.x, Lb.y + mb.y + Ab.y, Lb.z + mb.z + Ab.z)
        } else {
          const bb = this.pickedMesh.getVerticesData(Vb.j.PositionKind),
            Lb = Hb ? Yb.l.FromArrayToRef(bb, 3 * Hb[3 * this.faceId], Sb) : Sb.vYb(bb[3 * this.faceId * 3], bb[3 * this.faceId * 3 + 1], bb[3 * this.faceId * 3 + 2]),
            mb = Hb ? Yb.l.FromArrayToRef(bb, 3 * Hb[3 * this.faceId + 1], rb) : rb.vYb(bb[3 * (3 * this.faceId + 1)], bb[3 * (3 * this.faceId + 1) + 1], bb[3 * (3 * this.faceId + 1) + 2]),
            Ab = Hb ? Yb.l.FromArrayToRef(bb, 3 * Hb[3 * this.faceId + 2], fb) : fb.vYb(bb[3 * (3 * this.faceId + 2)], bb[3 * (3 * this.faceId + 2) + 1], bb[3 * (3 * this.faceId + 2) + 2]),
            Fb = Lb.subtract(mb),
            wb = Ab.subtract(mb);
          Qb = Yb.l.Cross(Fb, wb)
        }
        const mb = (bb, Lb) => {
          if (-1 !== this.thinInstanceIndex) {
            const Qb = bb._thinInstanceDataStorage.matrixData,
              Vb = this.thinInstanceIndex << 4;
            if (Qb && Qb.length > Vb) {
              const bb = Yb.h.Matrix[0];
              Yb.c.FromArrayToRef(Qb, Vb, bb), Yb.l.TransformNormalToRef(Lb, bb, Lb)
            }
          }
          let Qb = bb.getWorldMatrix();
          bb.nonUniformScaling && (Yb.h.Matrix[0].qD(Qb), Qb = Yb.h.Matrix[0], Qb.setTranslationFromFloats(0, 0, 0), Qb.invert(), Qb.transposeToRef(Yb.h.Matrix[1]), Qb = Yb.h.Matrix[1]), Yb.l.TransformNormalToRef(Lb, Qb, Lb)
        };
        if (bb && mb(this.pickedMesh, Qb), this.ray) {
          const Lb = Yb.h.jG[0].qD(Qb);
          bb || mb(this.pickedMesh, Lb), Yb.l.Dot(Lb, this.ray.direction) > 0 && Qb.negateInPlace()
        }
        return Qb.normalize(), Qb
      }
      getTextureCoordinates() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vb.j.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(bb)) return null;
        const Lb = this.pickedMesh.trb();
        if (!Lb) return null;
        const Qb = this.pickedMesh.getVerticesData(bb);
        if (!Qb) return null;
        let Hb = Yb.i.FromArray(Qb, 2 * Lb[3 * this.faceId]),
          Sb = Yb.i.FromArray(Qb, 2 * Lb[3 * this.faceId + 1]),
          rb = Yb.i.FromArray(Qb, 2 * Lb[3 * this.faceId + 2]);
        return Hb = Hb.scale(this.bu), Sb = Sb.scale(this.bv), rb = rb.scale(1 - this.bu - this.bv), new Yb.i(Hb.x + Sb.x + rb.x, Hb.y + Sb.y + rb.y)
      }
    }
  },
  44163: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb
    });
    var Yb = Qb(44018);
    let Vb = !1;

    function Hb() {
      Vb || (Vb = !0, Yb.ThinEngine.prototype.updateDynamicIndexBuffer = function(bb, Lb) {
        let Qb;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(bb), Qb = bb.is32Bits ? Lb instanceof Uint32Array ? Lb : new Uint32Array(Lb) : Lb instanceof Uint16Array ? Lb : new Uint16Array(Lb), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Qb, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, Yb.ThinEngine.prototype.updateDynamicVertexBuffer = function(bb, Lb, Qb, Yb) {
        this.bindArrayBuffer(bb), void 0 === Qb && (Qb = 0);
        const Vb = Lb.byteLength || Lb.length;
        void 0 === Yb || Yb >= Vb && 0 === Qb ? Lb instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qb, new Float32Array(Lb)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qb, Lb) : Lb instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qb, new Float32Array(Lb).subarray(0, Yb / 4)) : (Lb = ArrayBuffer.isView(Lb) ? new Uint8Array(Lb.buffer, Lb.byteOffset, Yb) : new Uint8Array(Lb, 0, Yb), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qb, Lb)), this._resetVertexBufferBinding()
      })
    }
  },
  44123: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb
    });
    class Yb {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lb = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = Lb, !bb && (bb = Lb.createTexture(), !bb)) throw new Error("Unable to create webGL texture");
        this.set(bb)
      }
      setUsage() {}
      set(bb) {
        this._webGLTexture = bb
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(bb) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(bb)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const bb of this._MSAARenderBuffers) this._context.deleteRenderbuffer(bb);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[bb] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  44085: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => ab
    });
    var Yb = Qb(40655),
      Vb = Qb(44023),
      Hb = Qb(40647),
      Sb = Qb(42366),
      rb = Qb(40642),
      fb = Qb(44091);
    class mb {
      constructor() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, bb && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(bb) {
        this._zOffset !== bb && (this._zOffset = bb, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(bb) {
        this._zOffsetUnits !== bb && (this._zOffsetUnits = bb, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(bb) {
        this._cullFace !== bb && (this._cullFace = bb, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(bb) {
        this._cull !== bb && (this._cull = bb, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(bb) {
        this._depthFunc !== bb && (this._depthFunc = bb, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(bb) {
        this._depthMask !== bb && (this._depthMask = bb, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(bb) {
        this._depthTest !== bb && (this._depthTest = bb, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(bb) {
        this._frontFace !== bb && (this._frontFace = bb, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(bb) {
        this.isDirty && (this._isCullDirty && (this.cull ? bb.enable(bb.CULL_FACE) : bb.disable(bb.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (bb.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (bb.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? bb.enable(bb.DEPTH_TEST) : bb.disable(bb.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (bb.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (bb.enable(bb.POLYGON_OFFSET_FILL), bb.polygonOffset(this.zOffset, this.zOffsetUnits)) : bb.disable(bb.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (bb.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class Ab {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(bb) {
        this._func !== bb && (this._func = bb, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(bb) {
        this._backFunc !== bb && (this._backFunc = bb, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(bb) {
        this._funcRef !== bb && (this._funcRef = bb, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(bb) {
        this._funcMask !== bb && (this._funcMask = bb, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(bb) {
        this._opStencilFail !== bb && (this._opStencilFail = bb, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(bb) {
        this._opDepthFail !== bb && (this._opDepthFail = bb, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(bb) {
        this._opStencilDepthPass !== bb && (this._opStencilDepthPass = bb, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(bb) {
        this._backOpStencilFail !== bb && (this._backOpStencilFail = bb, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(bb) {
        this._backOpDepthFail !== bb && (this._backOpDepthFail = bb, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(bb) {
        this._backOpStencilDepthPass !== bb && (this._backOpStencilDepthPass = bb, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(bb) {
        this._mask !== bb && (this._mask = bb, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(bb) {
        this._enabled !== bb && (this._enabled = bb, this._isStencilTestDirty = !0)
      }
      constructor() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, bb && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(bb) {
        if (!bb) return;
        const Lb = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = Lb ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = Lb ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = Lb ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = Lb ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = Lb ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = Lb ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = Lb ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = Lb ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = Lb ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = Lb ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = Lb ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = Lb ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? bb.enable(bb.STENCIL_TEST) : bb.disable(bb.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (bb.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (bb.stencilFuncSeparate(bb.FRONT, this.func, this.funcRef, this.funcMask), bb.stencilFuncSeparate(bb.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (bb.stencilOpSeparate(bb.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), bb.stencilOpSeparate(bb.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class Fb {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = Fb.ALWAYS, this.opStencilFail = Fb.KEEP, this.opDepthFail = Fb.KEEP, this.opStencilDepthPass = Fb.REPLACE, this.backFunc = Fb.ALWAYS, this.backOpStencilFail = Fb.KEEP, this.backOpDepthFail = Fb.KEEP, this.backOpStencilDepthPass = Fb.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(bb) {
        this.func = bb
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(bb) {
        this.backFunc = bb
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(bb) {
        this.funcRef = bb
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(bb) {
        this.funcMask = bb
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(bb) {
        this.opStencilFail = bb
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(bb) {
        this.opDepthFail = bb
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(bb) {
        this.opStencilDepthPass = bb
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(bb) {
        this.backOpStencilFail = bb
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(bb) {
        this.backOpDepthFail = bb
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(bb) {
        this.backOpStencilDepthPass = bb
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(bb) {
        this.mask = bb
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(bb) {
        this.enabled = bb
      }
    }
    Fb.ALWAYS = 519, Fb.KEEP = 7680, Fb.REPLACE = 7681;
    var wb = Qb(44093),
      Xb = Qb(44066),
      Gb = Qb(44007),
      Tb = Qb(44044),
      kb = Qb(44060);

    function ib(bb, Lb) {
      if (Lb) {
        const {
          requestAnimationFrame: Qb
        } = Lb;
        if ("function" === typeof Qb) return Qb(bb)
      }
      if ((0, Tb.g)()) {
        const {
          requestAnimationFrame: Qb
        } = Lb || window;
        if ("function" === typeof Qb) return Qb(bb)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(bb);
      return setTimeout(bb, 16)
    }
    class ab {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(bb) {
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
      get Irb() {
        return this._useReverseDepthBuffer
      }
      set Irb(bb) {
        bb !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = bb, this._depthCullingState.depthFunc = bb ? 518 : 515)
      }
      setColorWrite(bb) {
        bb !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = bb)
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
      _getGlobalDefines(bb) {
        if (bb) return this.isNDCHalfZRange ? bb.IS_NDC_HALF_ZRANGE = "" : delete bb.IS_NDC_HALF_ZRANGE, this.Irb ? bb.USE_REVERSE_DEPTHBUFFER = "" : delete bb.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? bb.USE_EXACT_SRGB_CONVERSIONS = "" : delete bb.USE_EXACT_SRGB_CONVERSIONS);
        {
          let bb = "";
          return this.isNDCHalfZRange && (bb += "#define IS_NDC_HALF_ZRANGE"), this.Irb && (bb && (bb += "\n"), bb += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (bb && (bb += "\n"), bb += "#define USE_EXACT_SRGB_CONVERSIONS"), bb
        }
      }
      _rebuildInternalTextures() {
        const bb = this._internalTexturesCache.slice();
        for (const Lb of bb) Lb._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const bb = this._renderTargetWrapperCache.slice();
        for (const Lb of bb) Lb.textures?.some((bb => 15 === bb.source)) || Lb._rebuild()
      }
      _rebuildEffects() {
        for (const bb in this._compiledEffects) {
          const Lb = this._compiledEffects[bb];
          Lb._pipelineContext = null, Lb._prepareEffect()
        }
        Vb.b.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        Sb.d.Warn(this.name + " context successfully restored."), this.pG.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(bb) {
        setTimeout((() => {
          this._clearEmptyResources();
          const Lb = this._depthCullingState.depthTest,
            Qb = this._depthCullingState.depthFunc,
            Yb = this._depthCullingState.depthMask,
            Vb = this._stencilState.stencilTest;
          bb(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = Lb, this._depthCullingState.depthFunc = Qb, this._depthCullingState.depthMask = Yb, this._stencilState.stencilTest = Vb, this._flagContextRestored()
        }), 0)
      }
      get nC() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(bb) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(bb) {}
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
          const bb = new Uint8Array(4),
            Lb = [bb, bb, bb, bb, bb, bb];
          this._emptyCubeTexture = this.createRawCubeTexture(Lb, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(bb) {
        this._framebufferDimensionsObject = bb
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(bb) {
        if (!bb) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const Lb = this._activeRenderLoops.indexOf(bb);
        Lb >= 0 && (this._activeRenderLoops.splice(Lb, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: bb
            } = this.customAnimationFrameRequester;
            bb && bb(this.customAnimationFrameRequester.IG), delete this.customAnimationFrameRequester.IG
          }
        } else if (0 !== this._frameHandler) {
          const bb = this._frameHandler;
          if (this._frameHandler = 0, (0, Tb.g)()) {
            const {
              cancelAnimationFrame: Lb
            } = this.getHostWindow() || window;
            if ("function" === typeof Lb) return Lb(bb)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(bb);
          return clearTimeout(bb)
        }
      }
      WE() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      PF() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(bb) {
        this._maxFPS = bb, void 0 !== bb && (this._minFrameTime = bb <= 0 ? Number.MAX_VALUE : 1e3 / bb)
      }
      _isOverFrameTime(bb) {
        if (!bb || void 0 === this._maxFPS) return !1;
        const Lb = bb - this._lastFrameTime;
        return this._lastFrameTime = bb, this._renderAccumulator += Lb, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(bb) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(bb)) {
          let bb = !0;
          (this.nC || !this.renderEvenInBackground && this._windowIsBackground) && (bb = !1), bb && (this.WE(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.PF())
        }
      }
      _renderLoop(bb) {
        this._processFrame(bb), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let bb = 0; bb < this._activeRenderLoops.length; bb++) {
          (0, this._activeRenderLoops[bb])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(bb, Lb) {
        return ib(bb, Lb)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.IG = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.IG) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(bb) {
        -1 === this._activeRenderLoops.indexOf(bb) && (this._activeRenderLoops.push(bb), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(bb) {
        this._depthCullingState.depthTest = bb
      }
      setZOffset(bb) {
        this._depthCullingState.zOffset = this.Irb ? -bb : bb
      }
      getZOffset() {
        const bb = this._depthCullingState.zOffset;
        return this.Irb ? -bb : bb
      }
      setZOffsetUnits(bb) {
        this._depthCullingState.zOffsetUnits = this.Irb ? -bb : bb
      }
      getZOffsetUnits() {
        const bb = this._depthCullingState.zOffsetUnits;
        return this.Irb ? -bb : bb
      }
      getHostWindow() {
        return (0, Tb.g)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(bb) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const bb of this.scenes) bb._rebuildTextures();
        for (const bb of this._virtualScenes) bb._rebuildTextures()
      }
      _releaseRenderTargetWrapper(bb) {
        const Lb = this._renderTargetWrapperCache.indexOf(bb); - 1 !== Lb && this._renderTargetWrapperCache.splice(Lb, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(bb, Lb, Qb) {
        const Yb = Lb || this.getRenderWidth(),
          Vb = Qb || this.getRenderHeight(),
          Hb = bb.x || 0,
          Sb = bb.y || 0;
        this._cachedViewport = bb, this._viewport(Hb * Yb, Sb * Vb, Yb * bb.width, Vb * bb.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(bb) {
        return new Path2D(bb)
      }
      get description() {
        let bb = this.name + this.version;
        return this._caps.parallelShaderCompile && (bb += " - Parallel shader compilation"), bb
      }
      _createTextureBase(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          rb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          mb = arguments.length > 7 ? arguments[7] : void 0,
          Ab = arguments.length > 8 ? arguments[8] : void 0,
          Fb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          wb = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          Xb = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          Tb = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          kb = arguments.length > 13 ? arguments[13] : void 0,
          ib = arguments.length > 14 ? arguments[14] : void 0,
          lb = arguments.length > 15 ? arguments[15] : void 0;
        const Nb = "data:" === (bb = bb || "").substring(0, 5),
          sb = "blob:" === bb.substring(0, 5),
          xb = Nb && -1 !== bb.indexOf(";base64,"),
          zb = wb || new Gb.e(this, 1);
        zb !== wb && (zb.label = bb.substring(0, 60));
        const Pb = bb;
        !this._transformTextureUrl || xb || wb || Fb || (bb = this._transformTextureUrl(bb)), Pb !== bb && (zb._originalUrl = Pb);
        const gb = bb.lastIndexOf(".");
        let Jb = Tb || (gb > -1 ? bb.substring(gb).toLowerCase() : "");
        Jb.indexOf("?") > -1 && (Jb = Jb.split("?")[0]);
        const eb = ab.GetCompatibleTextureLoader(Jb, kb);
        Yb && Yb.addPendingData(zb), zb.url = bb, zb.generateMipMaps = !Lb, zb.samplingMode = Vb, zb.invertY = Qb, zb._useSRGBBuffer = this._getUseSRGBBuffer(!!lb, Lb), this._doNotHandleContextLost || (zb._buffer = Fb);
        let Kb = null;
        rb && !wb && (Kb = zb.onLoadedObservable.add(rb)), wb || this._internalTexturesCache.push(zb);
        const pb = (Qb, wb) => {
          Yb && Yb.removePendingData(zb), bb === Pb ? (Kb && zb.onLoadedObservable.remove(Kb), Hb.e.UseFallbackTexture && bb !== Hb.e.FallbackTexture && this._createTextureBase(Hb.e.FallbackTexture, Lb, zb.invertY, Yb, Vb, null, fb, mb, Ab, Fb, zb), Qb = (Qb || "Unknown error") + (Hb.e.UseFallbackTexture ? " - Fallback texture was used" : ""), zb.onErrorObservable.notifyObservers({
            message: Qb,
            exception: wb
          }), fb && fb(Qb, wb)) : (Sb.d.Warn(`Failed to load ${bb}, falling back to ${Pb}`), this._createTextureBase(Pb, Lb, zb.invertY, Yb, Vb, rb, fb, mb, Ab, Fb, zb, Xb, Tb, kb, ib, lb))
        };
        if (eb) {
          const Lb = async bb => {
            (await eb).loadData(bb, zb, ((bb, Lb, Qb, Hb, Sb, rb) => {
              rb ? pb("TextureLoader failed to load data") : mb(zb, Jb, Yb, {
                width: bb,
                height: Lb
              }, zb.invertY, !Qb, Hb, (() => (Sb(), !1)), Vb)
            }), ib)
          };
          if (Fb) {
            const bb = async bb => {
              try {
                await Lb(bb)
              } catch (Qb) {
                pb("Failed to parse texture data", Qb)
              }
            };
            Fb instanceof ArrayBuffer ? bb(new Uint8Array(Fb)) : ArrayBuffer.isView(Fb) ? bb(Fb) : fb && fb("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(bb, (async bb => {
            try {
              await Lb(new Uint8Array(bb))
            } catch (Qb) {
              pb("Failed to parse texture data", Qb)
            }
          }), void 0, Yb ? Yb.offlineProvider : void 0, !0, ((bb, Lb) => {
            pb("Unable to load " + (bb && bb.responseURL, Lb))
          }))
        } else {
          const Qb = bb => {
            sb && !this._doNotHandleContextLost && (zb._buffer = bb), mb(zb, Jb, Yb, bb, zb.invertY, Lb, !1, Ab, Vb)
          };
          !Nb || xb ? Fb && ("string" === typeof Fb.decoding || Fb.close) ? Qb(Fb) : ab._FileToolsLoadImage(bb || "", Qb, pb, Yb ? Yb.offlineProvider : null, kb, zb.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof Fb || Fb instanceof ArrayBuffer || ArrayBuffer.isView(Fb) || Fb instanceof Blob ? ab._FileToolsLoadImage(Fb, Qb, pb, Yb ? Yb.offlineProvider : null, kb, zb.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : Fb && Qb(Fb)
        }
        return zb
      }
      _rebuildBuffers() {
        for (const bb of this._uniformBuffers) bb._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Tb.e)() ? document : null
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
        for (const bb in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, bb) && (this._boundTexturesCache[bb] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(bb) {
        this._name = bb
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
      setHardwareScalingLevel(bb) {
        this._hardwareScalingLevel = bb, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(bb) {
        this._doNotHandleContextLost = bb
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(bb, Lb, Qb) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new mb, this._stencilStateComposer = new Ab, this._stencilState = new Fb, this._alphaState = new wb.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new Yb.c, this.onCanvasFocusObservable = new Yb.c, this.onNewSceneAddedObservable = new Yb.c, this.onResizeObservable = new Yb.c, this.onCanvasPointerOutObservable = new Yb.c, this.onEffectErrorObservable = new Yb.c, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new Yb.c, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = bb => this._renderLoop(bb), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new Yb.c, this.onAfterShaderCompilationObservable = new Yb.c, this.onBeginFrameObservable = new Yb.c, this.onEndFrameObservable = new Yb.c, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new Yb.c, this.pG = new Yb.c, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.x_ = new Yb.c, this.onReleaseEffectsObservable = new Yb.c, Hb.e.Instances.push(this), this.startTime = fb.b.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, rb.d.SetMatrixPrecision(!!Lb.useLargeWorldRendering || !!Lb.useHighPrecisionMatrix), (0, Tb.f)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), Lb.antialias = bb ?? Lb.antialias, Lb.deterministicLockstep = Lb.deterministicLockstep ?? !1, Lb.lockstepMaxSteps = Lb.lockstepMaxSteps ?? 4, Lb.timeStep = Lb.timeStep ?? 1 / 60, Lb.stencil = Lb.stencil ?? !0, this._audioContext = Lb.audioEngineOptions?.audioContext ?? null, this._audioDestination = Lb.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = Lb.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!Lb.doNotHandleContextLost, this._isStencilEnable = !!Lb.stencil, this.useExactSrgbConversions = Lb.useExactSrgbConversions ?? !1, this.canvasTabIndex = Lb.canvasTabIndex ?? this.canvasTabIndex;
        const Vb = (0, Tb.g)() && window.devicePixelRatio || 1,
          Sb = Lb.limitDeviceRatio || Vb;
        Qb = Qb || Lb.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = Qb, this._hardwareScalingLevel = Qb ? 1 / Math.min(Sb, Vb) : 1, this._lastDevicePixelRatio = Vb, this._creationOptions = Lb
      }
      resize() {
        let bb, Lb, Qb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const bb = (0, Tb.g)() && window.devicePixelRatio || 1,
            Lb = this._lastDevicePixelRatio / bb;
          this._lastDevicePixelRatio = bb, this._hardwareScalingLevel *= Lb
        }
        if ((0, Tb.g)() && (0, Tb.e)())
          if (this._renderingCanvas) {
            const Qb = this._renderingCanvas.getBoundingClientRect?.();
            bb = this._renderingCanvas.clientWidth || Qb?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, Lb = this._renderingCanvas.clientHeight || Qb?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else bb = window.innerWidth, Lb = window.innerHeight;
        else bb = this._renderingCanvas ? this._renderingCanvas.width : 100, Lb = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(bb / this._hardwareScalingLevel, Lb / this._hardwareScalingLevel, Qb)
      }
      setSize(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (bb |= 0, Lb |= 0, !Qb && this._renderingCanvas.width === bb && this._renderingCanvas.height === Lb) return !1;
        if (this._renderingCanvas.width = bb, this._renderingCanvas.height = Lb, this.scenes) {
          for (let bb = 0; bb < this.scenes.length; bb++) {
            const Lb = this.scenes[bb];
            for (let bb = 0; bb < Lb.cameras.length; bb++) {
              Lb.cameras[bb]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb) {
        throw (0, Xb.h)("engine.rawTexture")
      }
      createRawCubeTexture(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        throw (0, Xb.h)("engine.rawTexture")
      }
      createRawTexture3D(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
        throw (0, Xb.h)("engine.rawTexture")
      }
      createRawTexture2DArray(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb) {
        throw (0, Xb.h)("engine.rawTexture")
      }
      _sharedInit(bb) {
        this._renderingCanvas = bb
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const bb = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== bb.indexOf("Mobile") || -1 !== bb.indexOf("Mac") && (0, Tb.e)() && "ontouchend" in document
        }, this._checkForMobile(), (0, Tb.g)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(bb) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(bb, !1)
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
      _createImageBitmapFromSource(bb, Lb) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(bb, Lb) {
        return createImageBitmap(bb, Lb)
      }
      resizeImageBitmap(bb, Lb, Qb) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(bb) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(bb, Lb) {
        if ("undefined" === typeof document) return new OffscreenCanvas(bb, Lb);
        const Qb = document.createElement("canvas");
        return Qb.width = bb, Qb.height = Lb, Qb
      }
      createCanvas(bb, Lb) {
        return ab._CreateCanvas(bb, Lb)
      }
      static _FileToolsLoadImage(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        if (!kb.e.loadImage) throw (0, Xb.h)("FileTools");
        return kb.e.loadImage(bb, Lb, Qb, Yb, Vb, Hb, Sb)
      }
      _loadFile(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = (0, kb.q)(bb, Lb, Qb, Yb, Vb, Hb);
        return this._activeRequests.push(Sb), Sb.onCompleteObservable.add((() => {
          const bb = this._activeRequests.indexOf(Sb); - 1 !== bb && this._activeRequests.splice(bb, 1)
        })), Sb
      }
      static _FileToolsLoadFile(bb, Lb, Qb, Yb, Vb, Hb) {
        if (kb.e.loadFile) return kb.e.loadFile(bb, Lb, Qb, Yb, Vb, Hb);
        throw (0, Xb.h)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), Vb.b.ResetCache();
        for (const Lb of this._activeRequests) Lb.abort();
        this._boundRenderFunction = null, this.x_.notifyObservers(this), this.x_.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, Tb.g)() && window.removeEventListener("resize", this._checkForMobile);
        const bb = Hb.e.Instances.indexOf(this);
        bb >= 0 && Hb.e.Instances.splice(bb, 1), Hb.e.Instances.length || (Hb.e.OnEnginesDisposedObservable.notifyObservers(this), Hb.e.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(bb) {
        throw (0, Xb.h)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(bb, Lb) {
        for (let Qb = 0; Qb < Hb.e.Instances.length; Qb++) {
          const Yb = Hb.e.Instances[Qb];
          for (let Qb = 0; Qb < Yb.scenes.length; Qb++) Yb.scenes[Qb].markAllMaterialsAsDirty(bb, Lb)
        }
      }
      static GetCompatibleTextureLoader(bb, Lb) {
        return null
      }
    }
    ab._RenderPassIdCounter = 0, ab._RescalePostProcessFactory = null, ab.CollisionsEpsilon = .001, ab.QueueNewFrame = ib
  },
  44028: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    class Yb {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersRepository : Yb.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersStore : Yb.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.IncludesShadersStore : Yb.IncludesShadersStoreWGSL
      }
    }
    Yb.ShadersRepository = "src/Shaders/", Yb.ShadersStore = {}, Yb.IncludesShadersStore = {}, Yb.ShadersRepositoryWGSL = "src/ShadersWGSL/", Yb.ShadersStoreWGSL = {}, Yb.IncludesShadersStoreWGSL = {}
  },
  44052: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      h: () => lb,
      k: () => Gb,
      m: () => Xb,
      p: () => Tb,
      s: () => ab,
      w: () => Fb,
      x: () => mb,
      y: () => Ab,
      z: () => fb,
      C: () => rb
    });
    class Yb {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(bb) {
        bb && this.program && bb(this.program)
      }
      setEngine(bb) {
        this.engine = bb
      }
      _fillEffectInformation(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        const fb = this.engine;
        if (fb.supportsUniformBuffers)
          for (const Ab in Lb) bb.bindUniformBlock(Ab, Lb[Ab]);
        let mb;
        for (this.engine.getUniforms(this, Qb).forEach(((bb, Lb) => {
            Yb[Qb[Lb]] = bb
          })), this._uniforms = Yb, mb = 0; mb < Vb.length; mb++) {
          null == bb.getUniform(Vb[mb]) && (Vb.splice(mb, 1), mb--)
        }
        Vb.forEach(((bb, Lb) => {
          Hb[bb] = Lb
        }));
        for (const Ab of fb.getAttributes(this, Sb)) rb.push(Ab)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(bb, Lb) {
        const Qb = this._valueCache[bb],
          Yb = Lb.updateFlag;
        if (void 0 !== Qb && Qb === Yb) return !1;
        const Vb = Lb.hrb();
        let Hb = this._matrixValueCache[bb];
        if (void 0 !== Qb && null !== Qb && void 0 !== Hb) {
          let Lb = !0;
          for (let bb = 15; bb >= 0; bb--)
            if (Hb[bb] !== Vb[bb]) {
              Lb = !1;
              break
            } if (Lb) return this._valueCache[bb] = Yb, !1
        }
        return void 0 === Hb && (Hb = this._matrixValueCache[bb] = new Float32Array(16)), Hb.set(Vb), this._valueCache[bb] = Yb, !0
      }
      _cacheFloat2(bb, Lb, Qb) {
        let Yb = this._valueCache[bb];
        if (!Yb || 2 !== Yb.length) return Yb = [Lb, Qb], this._valueCache[bb] = Yb, !0;
        let Vb = !1;
        return Yb[0] !== Lb && (Yb[0] = Lb, Vb = !0), Yb[1] !== Qb && (Yb[1] = Qb, Vb = !0), Vb
      }
      _cacheFloat3(bb, Lb, Qb, Yb) {
        let Vb = this._valueCache[bb];
        if (!Vb || 3 !== Vb.length) return Vb = [Lb, Qb, Yb], this._valueCache[bb] = Vb, !0;
        let Hb = !1;
        return Vb[0] !== Lb && (Vb[0] = Lb, Hb = !0), Vb[1] !== Qb && (Vb[1] = Qb, Hb = !0), Vb[2] !== Yb && (Vb[2] = Yb, Hb = !0), Hb
      }
      _cacheFloat4(bb, Lb, Qb, Yb, Vb) {
        let Hb = this._valueCache[bb];
        if (!Hb || 4 !== Hb.length) return Hb = [Lb, Qb, Yb, Vb], this._valueCache[bb] = Hb, !0;
        let Sb = !1;
        return Hb[0] !== Lb && (Hb[0] = Lb, Sb = !0), Hb[1] !== Qb && (Hb[1] = Qb, Sb = !0), Hb[2] !== Yb && (Hb[2] = Yb, Sb = !0), Hb[3] !== Vb && (Hb[3] = Vb, Sb = !0), Sb
      }
      setInt(bb, Lb) {
        const Qb = this._valueCache[bb];
        void 0 !== Qb && Qb === Lb || this.engine.setInt(this._uniforms[bb], Lb) && (this._valueCache[bb] = Lb)
      }
      setInt2(bb, Lb, Qb) {
        this._cacheFloat2(bb, Lb, Qb) && (this.engine.setInt2(this._uniforms[bb], Lb, Qb) || (this._valueCache[bb] = null))
      }
      setInt3(bb, Lb, Qb, Yb) {
        this._cacheFloat3(bb, Lb, Qb, Yb) && (this.engine.setInt3(this._uniforms[bb], Lb, Qb, Yb) || (this._valueCache[bb] = null))
      }
      setInt4(bb, Lb, Qb, Yb, Vb) {
        this._cacheFloat4(bb, Lb, Qb, Yb, Vb) && (this.engine.setInt4(this._uniforms[bb], Lb, Qb, Yb, Vb) || (this._valueCache[bb] = null))
      }
      setIntArray(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setIntArray(this._uniforms[bb], Lb)
      }
      setIntArray2(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setIntArray2(this._uniforms[bb], Lb)
      }
      setIntArray3(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setIntArray3(this._uniforms[bb], Lb)
      }
      setIntArray4(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setIntArray4(this._uniforms[bb], Lb)
      }
      setUInt(bb, Lb) {
        const Qb = this._valueCache[bb];
        void 0 !== Qb && Qb === Lb || this.engine.setUInt(this._uniforms[bb], Lb) && (this._valueCache[bb] = Lb)
      }
      setUInt2(bb, Lb, Qb) {
        this._cacheFloat2(bb, Lb, Qb) && (this.engine.setUInt2(this._uniforms[bb], Lb, Qb) || (this._valueCache[bb] = null))
      }
      setUInt3(bb, Lb, Qb, Yb) {
        this._cacheFloat3(bb, Lb, Qb, Yb) && (this.engine.setUInt3(this._uniforms[bb], Lb, Qb, Yb) || (this._valueCache[bb] = null))
      }
      setUInt4(bb, Lb, Qb, Yb, Vb) {
        this._cacheFloat4(bb, Lb, Qb, Yb, Vb) && (this.engine.setUInt4(this._uniforms[bb], Lb, Qb, Yb, Vb) || (this._valueCache[bb] = null))
      }
      setUIntArray(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setUIntArray(this._uniforms[bb], Lb)
      }
      setUIntArray2(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setUIntArray2(this._uniforms[bb], Lb)
      }
      setUIntArray3(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setUIntArray3(this._uniforms[bb], Lb)
      }
      setUIntArray4(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setUIntArray4(this._uniforms[bb], Lb)
      }
      setArray(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setArray(this._uniforms[bb], Lb)
      }
      setArray2(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setArray2(this._uniforms[bb], Lb)
      }
      setArray3(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setArray3(this._uniforms[bb], Lb)
      }
      setArray4(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setArray4(this._uniforms[bb], Lb)
      }
      setMatrices(bb, Lb) {
        Lb && (this._valueCache[bb] = null, this.engine.setMatrices(this._uniforms[bb], Lb))
      }
      setMatrix(bb, Lb) {
        this._cacheMatrix(bb, Lb) && (this.engine.setMatrices(this._uniforms[bb], Lb.hrb()) || (this._valueCache[bb] = null))
      }
      setMatrix3x3(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setMatrix3x3(this._uniforms[bb], Lb)
      }
      setMatrix2x2(bb, Lb) {
        this._valueCache[bb] = null, this.engine.setMatrix2x2(this._uniforms[bb], Lb)
      }
      setFloat(bb, Lb) {
        const Qb = this._valueCache[bb];
        void 0 !== Qb && Qb === Lb || this.engine.setFloat(this._uniforms[bb], Lb) && (this._valueCache[bb] = Lb)
      }
      setVector2(bb, Lb) {
        this._cacheFloat2(bb, Lb.x, Lb.y) && (this.engine.setFloat2(this._uniforms[bb], Lb.x, Lb.y) || (this._valueCache[bb] = null))
      }
      setFloat2(bb, Lb, Qb) {
        this._cacheFloat2(bb, Lb, Qb) && (this.engine.setFloat2(this._uniforms[bb], Lb, Qb) || (this._valueCache[bb] = null))
      }
      setVector3(bb, Lb) {
        this._cacheFloat3(bb, Lb.x, Lb.y, Lb.z) && (this.engine.setFloat3(this._uniforms[bb], Lb.x, Lb.y, Lb.z) || (this._valueCache[bb] = null))
      }
      setFloat3(bb, Lb, Qb, Yb) {
        this._cacheFloat3(bb, Lb, Qb, Yb) && (this.engine.setFloat3(this._uniforms[bb], Lb, Qb, Yb) || (this._valueCache[bb] = null))
      }
      setVector4(bb, Lb) {
        this._cacheFloat4(bb, Lb.x, Lb.y, Lb.z, Lb.w) && (this.engine.setFloat4(this._uniforms[bb], Lb.x, Lb.y, Lb.z, Lb.w) || (this._valueCache[bb] = null))
      }
      setQuaternion(bb, Lb) {
        this._cacheFloat4(bb, Lb.x, Lb.y, Lb.z, Lb.w) && (this.engine.setFloat4(this._uniforms[bb], Lb.x, Lb.y, Lb.z, Lb.w) || (this._valueCache[bb] = null))
      }
      setFloat4(bb, Lb, Qb, Yb, Vb) {
        this._cacheFloat4(bb, Lb, Qb, Yb, Vb) && (this.engine.setFloat4(this._uniforms[bb], Lb, Qb, Yb, Vb) || (this._valueCache[bb] = null))
      }
      setColor3(bb, Lb) {
        this._cacheFloat3(bb, Lb.r, Lb.g, Lb.b) && (this.engine.setFloat3(this._uniforms[bb], Lb.r, Lb.g, Lb.b) || (this._valueCache[bb] = null))
      }
      setColor4(bb, Lb, Qb) {
        this._cacheFloat4(bb, Lb.r, Lb.g, Lb.b, Qb) && (this.engine.setFloat4(this._uniforms[bb], Lb.r, Lb.g, Lb.b, Qb) || (this._valueCache[bb] = null))
      }
      setDirectColor4(bb, Lb) {
        this._cacheFloat4(bb, Lb.r, Lb.g, Lb.b, Lb.a) && (this.engine.setFloat4(this._uniforms[bb], Lb.r, Lb.g, Lb.b, Lb.a) || (this._valueCache[bb] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var Vb = Qb(44060);
    const Hb = new WeakMap,
      Sb = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function rb(bb) {
      let Lb = Hb.get(bb);
      if (!Lb) {
        if (!bb) return Sb;
        Lb = {
          _webGLVersion: bb.TEXTURE_BINDING_3D ? 2 : 1,
          _context: bb,
          parallelShaderCompile: bb.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, Hb.set(bb, Lb)
      }
      return Lb
    }

    function fb(bb) {
      Hb.delete(bb)
    }

    function mb(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = rb(Yb);
      Hb || (Hb = Sb._createShaderProgramInjection ?? wb);
      return Hb(bb, ib(Lb, "vertex", Yb, Sb._contextWasLost), ib(Qb, "fragment", Yb, Sb._contextWasLost), Yb, Vb, Sb.validateShaderPrograms)
    }

    function Ab(bb, Lb, Qb, Yb, Vb) {
      let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Sb = arguments.length > 6 ? arguments[6] : void 0;
      const fb = rb(Vb);
      Sb || (Sb = fb._createShaderProgramInjection ?? wb);
      const mb = fb._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return Sb(bb, kb(Lb, "vertex", Yb, mb, Vb, fb._contextWasLost), kb(Qb, "fragment", Yb, mb, Vb, fb._contextWasLost), Vb, Hb, fb.validateShaderPrograms)
    }

    function Fb(bb, Lb) {
      const Qb = new Yb,
        Vb = rb(bb);
      return Vb.parallelShaderCompile && !Vb.disableParallelShaderCompile && (Qb.isParallelCompiled = !0), Qb.context = Vb._context, Qb
    }

    function wb(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 5 ? arguments[5] : void 0;
      const Hb = Yb.createProgram();
      if (bb.program = Hb, !Hb) throw new Error("Unable to create program");
      return Yb.attachShader(Hb, Lb), Yb.attachShader(Hb, Qb), Yb.linkProgram(Hb), bb.context = Yb, bb.vertexShader = Lb, bb.fragmentShader = Qb, bb.isParallelCompiled || Gb(bb, Yb, Vb), Hb
    }

    function Xb(bb, Lb, Qb) {
      const Yb = bb;
      if (Yb._isDisposed) return !1;
      const Vb = rb(Lb);
      return !!(Vb && Vb.parallelShaderCompile && Vb.parallelShaderCompile.COMPLETION_STATUS_KHR && Yb.program && Lb.getProgramParameter(Yb.program, Vb.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (Gb(Yb, Lb, Qb), !0)
    }

    function Gb(bb, Lb, Qb) {
      const Yb = bb.context,
        Vb = bb.vertexShader,
        Hb = bb.fragmentShader,
        Sb = bb.program;
      if (!Yb.getProgramParameter(Sb, Yb.LINK_STATUS)) {
        if (!Lb.getShaderParameter(Vb, Lb.COMPILE_STATUS)) {
          const Qb = Lb.getShaderInfoLog(Vb);
          if (Qb) throw bb.vertexCompilationError = Qb, new Error("VERTEX SHADER " + Qb)
        }
        if (!Lb.getShaderParameter(Hb, Lb.COMPILE_STATUS)) {
          const Qb = Lb.getShaderInfoLog(Hb);
          if (Qb) throw bb.fragmentCompilationError = Qb, new Error("FRAGMENT SHADER " + Qb)
        }
        const Qb = Yb.getProgramInfoLog(Sb);
        if (Qb) throw bb.programLinkError = Qb, new Error(Qb)
      }
      if (Qb) {
        Yb.validateProgram(Sb);
        if (!Yb.getProgramParameter(Sb, Yb.VALIDATE_STATUS)) {
          const Lb = Yb.getProgramInfoLog(Sb);
          if (Lb) throw bb.programValidationError = Lb, new Error(Lb)
        }
      }
      Yb.deleteShader(Vb), Yb.deleteShader(Hb), bb.vertexShader = void 0, bb.fragmentShader = void 0, bb.onCompiled && (bb.onCompiled(), bb.onCompiled = void 0)
    }

    function Tb(bb, Lb, Qb, Yb, Vb, Hb, Sb, fb, Fb) {
      let wb = arguments.length > 10 ? arguments[10] : void 0,
        Xb = arguments.length > 11 ? arguments[11] : void 0,
        Gb = arguments.length > 12 ? arguments[12] : void 0;
      const Tb = rb(bb.context);
      Xb || (Xb = Tb.createRawShaderProgramInjection ?? mb), Gb || (Gb = Tb.createShaderProgramInjection ?? Ab);
      const kb = bb;
      kb.program = Yb ? Xb(kb, Lb, Qb, kb.context, Fb) : Gb(kb, Lb, Qb, fb, kb.context, Fb), kb.program.__SPECTOR_rebuildProgram = Sb, wb()
    }

    function kb(bb, Lb, Qb, Yb, Hb, Sb) {
      return ib((0, Vb.i)(bb, Qb, Yb), Lb, Hb, Sb)
    }

    function ib(bb, Lb, Qb, Yb) {
      const Vb = Qb.createShader("vertex" === Lb ? Qb.VERTEX_SHADER : Qb.FRAGMENT_SHADER);
      if (!Vb) {
        let bb, Vb = Qb.NO_ERROR;
        for (;
          (bb = Qb.getError()) !== Qb.NO_ERROR;) Vb = bb;
        throw new Error(`Something went wrong while creating a gl ${Lb} shader object. gl error=${Vb}, gl isContextLost=${Qb.isContextLost()}, _contextWasLost=${Yb}`)
      }
      return Qb.shaderSource(Vb, bb), Qb.compileShader(Vb), Vb
    }

    function ab(bb, Lb) {
      Lb.useProgram(bb)
    }

    function lb(bb, Lb) {
      const Qb = bb;
      if (!Qb.isParallelCompiled) return void Lb(bb);
      const Yb = Qb.onCompiled;
      Qb.onCompiled = () => {
        Yb?.(), Lb(bb)
      }
    }
  },
  44018: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      ThinEngine: () => sb
    });
    var Yb = Qb(44023),
      Vb = Qb(44052),
      Hb = Qb(44085),
      Sb = Qb(44101),
      rb = Qb(42366),
      fb = Qb(44044);
    class mb {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(bb, Lb, Qb, Yb, Vb) {
        if (Vb.drawBuffersExtensionDisabled) {
          const Lb = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          bb = bb.replace(Lb, "")
        }
        return bb
      }
    }
    const Ab = /(flat\s)?\s*varying\s*.*/;
    class Fb {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(bb) {
        return bb.replace("attribute", "in")
      }
      varyingCheck(bb, Lb) {
        return Ab.test(bb)
      }
      varyingProcessor(bb, Lb) {
        return bb.replace("varying", Lb ? "in" : "out")
      }
      postProcessor(bb, Lb, Qb) {
        const Yb = -1 !== bb.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (bb = (bb = bb.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), Qb) {
          const Qb = -1 !== bb.search(/layout *\(location *= *0\) *out/g),
            Vb = -1 !== Lb.indexOf("#define DUAL_SOURCE_BLENDING"),
            Hb = Vb ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          Vb && (bb = "#extension GL_EXT_blend_func_extended : require\n" + bb), bb = (bb = (bb = (bb = (bb = (bb = (bb = bb.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (Yb || Qb ? "" : Hb) + "void main(")
        } else {
          Lb.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (bb = "invariant gl_Position;\n" + bb);
          if (-1 !== Lb.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + bb
        }
        return bb
      }
    }
    var wb = Qb(44105),
      Xb = Qb(44115),
      Gb = Qb(44123),
      Tb = Qb(44007),
      kb = Qb(44060),
      ib = Qb(44036),
      ab = Qb(44132),
      lb = Qb(44093);
    class Nb {}
    class sb extends Hb.e {
      get name() {
        return this._name
      }
      set name(bb) {
        this._name = bb
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return Yb.b.ShadersRepository
      }
      static set ShadersRepository(bb) {
        Yb.b.ShadersRepository = bb
      }
      get supportsUniformBuffers() {
        return this.ST > 1 && !this.disableUniformBuffers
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
      constructor(bb, Lb, Qb, Yb) {
        if (Qb = Qb || {}, super(Lb ?? Qb.antialias, Qb, Yb), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !bb) return;
        let Hb;
        if (bb.getContext) {
          if (Hb = bb, void 0 === Qb.preserveDrawingBuffer && (Qb.preserveDrawingBuffer = !1), void 0 === Qb.xrCompatible && (Qb.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const bb = navigator.userAgent;
            for (const Lb of sb.ExceptionList) {
              const Yb = Lb.key,
                Vb = Lb.targets;
              if (new RegExp(Yb).test(bb)) {
                if (Lb.capture && Lb.captureConstraint) {
                  const Qb = Lb.capture,
                    Yb = Lb.captureConstraint,
                    Vb = new RegExp(Qb).exec(bb);
                  if (Vb && Vb.length > 0) {
                    if (parseInt(Vb[Vb.length - 1]) >= Yb) continue
                  }
                }
                for (const bb of Vb) switch (bb) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    Qb.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, Vb.z)(this._gl)
            } : (this._onContextLost = bb => {
              bb.preventDefault(), this._contextWasLost = !0, (0, Vb.z)(this._gl), rb.d.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, Hb.addEventListener("webglcontextrestored", this._onContextRestored, !1), Qb.powerPreference = Qb.powerPreference || "high-performance"), Hb.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Qb.xrCompatible = !1), !Qb.disableWebGL2Support) try {
            this._gl = Hb.getContext("webgl2", Qb) || Hb.getContext("experimental-webgl2", Qb), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (Ab) {}
          if (!this._gl) {
            if (!Hb) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = Hb.getContext("webgl", Qb) || Hb.getContext("experimental-webgl", Qb)
            } catch (Ab) {
              throw new Error("WebGL not supported", {
                cause: Ab
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = bb, Hb = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const Lb = this._gl.getContextAttributes();
          Lb && (Qb.stencil = Lb.stencil)
        }
        this._sharedInit(Hb), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== Qb.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = Qb.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let Vb = 0; Vb < this._caps.maxVertexAttribs; Vb++) this._currentBufferPointers[Vb] = new Nb;
        this._shaderProcessor = this.ST > 1 ? new Fb : new mb;
        const Sb = `Babylon.js v${sb.Version}`;
        rb.d.Log(Sb + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Sb);
        const fb = (0, Vb.C)(this._gl);
        fb.validateShaderPrograms = this.validateShaderPrograms, fb.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(bb) {
        return null
      }
      areAllEffectsReady() {
        for (const bb in this._compiledEffects) {
          if (!this._compiledEffects[bb].isReady()) return !1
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
        const bb = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != bb && (this._glRenderer = this._gl.getParameter(bb.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(bb.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const Lb = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!Lb, this._alphaState = new lb.c(this._caps.blendParametersPerTarget), Lb && (this._gl.blendEquationSeparateIndexed = Lb.blendEquationSeparateiOES.bind(Lb), this._gl.blendEquationIndexed = Lb.blendEquationiOES.bind(Lb), this._gl.blendFuncSeparateIndexed = Lb.blendFuncSeparateiOES.bind(Lb), this._gl.blendFuncIndexed = Lb.blendFunciOES.bind(Lb), this._gl.colorMaskIndexed = Lb.colorMaskiOES.bind(Lb), this._gl.disableIndexed = Lb.disableiOES.bind(Lb), this._gl.enableIndexed = Lb.enableiOES.bind(Lb)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const bb = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== bb) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = bb.drawBuffersWEBGL.bind(bb), this._caps.maxDrawBuffers = this._gl.getParameter(bb.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let Lb = 0; Lb < 16; Lb++) this._gl["COLOR_ATTACHMENT" + Lb + "_WEBGL"] = bb["COLOR_ATTACHMENT" + Lb + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const bb = this._gl.getExtension("WEBGL_depth_texture");
          null != bb && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = bb.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const bb = this._gl.getExtension("OES_vertex_array_object");
          null != bb && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = bb.createVertexArrayOES.bind(bb), this._gl.bindVertexArray = bb.bindVertexArrayOES.bind(bb), this._gl.deleteVertexArray = bb.deleteVertexArrayOES.bind(bb))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const bb = this._gl.getExtension("ANGLE_instanced_arrays");
          null != bb ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = bb.drawArraysInstancedANGLE.bind(bb), this._gl.drawElementsInstanced = bb.drawElementsInstancedANGLE.bind(bb), this._gl.vertexAttribDivisor = bb.vertexAttribDivisorANGLE.bind(bb)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const bb = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            Lb = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (bb && Lb && (this._caps.highPrecisionShaderSupported = 0 !== bb.precision && 0 !== Lb.precision, this._caps.shaderFloatPrecision = Math.min(bb.precision, Lb.precision)), !this._shouldUseHighPrecisionShader) {
            const bb = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              Lb = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            bb && Lb && (this._caps.shaderFloatPrecision = Math.min(bb.precision, Lb.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const bb = this._gl.getExtension("EXT_blend_minmax");
          null != bb && (this._caps.blendMinMax = !0, this._gl.MAX = bb.MAX_EXT, this._gl.MIN = bb.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const bb = this._gl.getExtension("EXT_sRGB");
            null != bb && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: bb.SRGB_EXT,
              SRGB8: bb.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: bb.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const bb = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== bb && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && bb)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let Qb = 0; Qb < this._maxSimultaneousTextures; Qb++) this._nextFreeTextureSlots.push(Qb);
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
      get ST() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const bb = this._workingCanvas.getContext("2d");
        bb && (this._workingContext = bb)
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
        const bb = this.getGlInfo();
        return bb && bb.renderer ? bb.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Hb = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Hb;
        let Sb = 0;
        if (Lb && bb) {
          let Lb = !0;
          if (this._currentRenderTarget) {
            const Qb = this._currentRenderTarget.texture?.format;
            if (void 0 !== Qb && (0, ab.l)(Qb)) {
              const Qb = this._currentRenderTarget.texture?.type;
              void 0 !== Qb && (0, ab.m)(Qb) ? (sb._TempClearColorUint32[0] = 255 * bb.r, sb._TempClearColorUint32[1] = 255 * bb.g, sb._TempClearColorUint32[2] = 255 * bb.b, sb._TempClearColorUint32[3] = 255 * bb.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, sb._TempClearColorUint32), Lb = !1) : (sb._TempClearColorInt32[0] = 255 * bb.r, sb._TempClearColorInt32[1] = 255 * bb.g, sb._TempClearColorInt32[2] = 255 * bb.b, sb._TempClearColorInt32[3] = 255 * bb.a, this._gl.clearBufferiv(this._gl.COLOR, 0, sb._TempClearColorInt32), Lb = !1)
            }
          }
          Lb && (this._gl.clearColor(bb.r, bb.g, bb.b, void 0 !== bb.a ? bb.a : 1), Sb |= this._gl.COLOR_BUFFER_BIT)
        }
        Qb && (this.Irb ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Sb |= this._gl.DEPTH_BUFFER_BIT), Yb && (this._gl.clearStencil(Vb), Sb |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Sb)
      }
      _clearColorAttachment(bb, Lb, Qb, Yb) {
        if ((0, ab.l)(Qb)) {
          const Qb = (0, ab.m)(Yb),
            Vb = Qb ? sb._TempClearColorUint32 : sb._TempClearColorInt32;
          return Vb[0] = Lb.r, Vb[1] = Lb.g, Vb[2] = Lb.b, Vb[3] = Lb.a, void(Qb ? this._gl.clearBufferuiv(this._gl.COLOR, bb, Vb) : this._gl.clearBufferiv(this._gl.COLOR, bb, Vb))
        }
        sb._TempClearColorFloat32[0] = Lb.r, sb._TempClearColorFloat32[1] = Lb.g, sb._TempClearColorFloat32[2] = Lb.b, sb._TempClearColorFloat32[3] = Lb.a, this._gl.clearBufferfv(this._gl.COLOR, bb, sb._TempClearColorFloat32)
      }
      _viewport(bb, Lb, Qb, Yb) {
        bb === this._viewportCached.x && Lb === this._viewportCached.y && Qb === this._viewportCached.z && Yb === this._viewportCached.w || (this._viewportCached.x = bb, this._viewportCached.y = Lb, this._viewportCached.z = Qb, this._viewportCached.w = Yb, this._gl.viewport(bb, Lb, Qb, Yb))
      }
      PF() {
        super.PF(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0,
          Vb = arguments.length > 4 ? arguments[4] : void 0,
          Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const fb = bb;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = bb, this._integerMRTAttachmentsMask = !bb.isMulti && bb.texture && (0, ab.l)(bb.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(fb._framebuffer);
        const mb = this._gl;
        bb.isMulti || (bb.is2DArray || bb.is3D ? (mb.framebufferTextureLayer(mb.FRAMEBUFFER, mb.COLOR_ATTACHMENT0, bb.texture._hardwareTexture?.underlyingResource, Hb, Sb), fb._currentLOD = Hb) : bb.isCube ? mb.framebufferTexture2D(mb.FRAMEBUFFER, mb.COLOR_ATTACHMENT0, mb.TEXTURE_CUBE_MAP_POSITIVE_X + Lb, bb.texture._hardwareTexture?.underlyingResource, Hb) : fb._currentLOD !== Hb && (mb.framebufferTexture2D(mb.FRAMEBUFFER, mb.COLOR_ATTACHMENT0, mb.TEXTURE_2D, bb.texture._hardwareTexture?.underlyingResource, Hb), fb._currentLOD = Hb));
        const Ab = bb._depthStencilTexture;
        if (Ab) {
          bb.is3D && (bb.texture.width === Ab.width && bb.texture.height === Ab.height && bb.texture.depth === Ab.depth || rb.d.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const Qb = bb._depthStencilTextureWithStencil ? mb.DEPTH_STENCIL_ATTACHMENT : mb.DEPTH_ATTACHMENT;
          bb.is2DArray || bb.is3D ? mb.framebufferTextureLayer(mb.FRAMEBUFFER, Qb, Ab._hardwareTexture?.underlyingResource, Hb, Sb) : bb.isCube ? mb.framebufferTexture2D(mb.FRAMEBUFFER, Qb, mb.TEXTURE_CUBE_MAP_POSITIVE_X + Lb, Ab._hardwareTexture?.underlyingResource, Hb) : mb.framebufferTexture2D(mb.FRAMEBUFFER, Qb, mb.TEXTURE_2D, Ab._hardwareTexture?.underlyingResource, Hb)
        }
        fb._MSAAFramebuffer && this._bindUnboundFramebuffer(fb._MSAAFramebuffer), this._cachedViewport && !Vb ? this.setViewport(this._cachedViewport, Qb, Yb) : (Qb || (Qb = bb.width, Hb && (Qb /= Math.pow(2, Hb))), Yb || (Yb = bb.height, Hb && (Yb /= Math.pow(2, Hb))), this._viewport(0, 0, Qb, Yb)), this.wipeCaches()
      }
      setStateCullFaceType(bb, Lb) {
        const Qb = this.cullBackFaces ?? bb ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== Qb || Lb) && (this._depthCullingState.cullFace = Qb)
      }
      setState(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Vb = arguments.length > 4 ? arguments[4] : void 0,
          Hb = arguments.length > 5 ? arguments[5] : void 0,
          Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== bb || Qb) && (this._depthCullingState.cull = bb), this.setStateCullFaceType(Vb, Qb), this.setZOffset(Lb), this.setZOffsetUnits(Sb);
        const rb = Yb ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== rb || Qb) && (this._depthCullingState.frontFace = rb), this._stencilStateComposer.stencilMaterial = Hb
      }
      _resolveAndGenerateMipMapsFramebuffer(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        bb.disableAutomaticMSAAResolve || (bb.isMulti ? this.resolveMultiFramebuffer(bb) : this.resolveFramebuffer(bb)), Lb || (bb.isMulti ? this.generateMipMapsMultiFramebuffer(bb) : this.generateMipMapsFramebuffer(bb))
      }
      _bindUnboundFramebuffer(bb) {
        this._currentFramebuffer !== bb && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, bb), this._currentFramebuffer = bb)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(bb) {
        const Lb = this._getTextureTarget(bb);
        this._bindTextureDirectly(Lb, bb, !0), this._gl.generateMipmap(Lb), this._bindTextureDirectly(Lb, null)
      }
      unBindFramebuffer(bb, Lb, Qb) {
        const Yb = bb;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(bb, Lb), Qb && (Yb._MSAAFramebuffer && this._bindUnboundFramebuffer(Yb._framebuffer), Qb()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(bb) {
        bb.isMulti || !bb.texture?.generateMipMaps || bb.isCube || this.generateMipmaps(bb.texture)
      }
      resolveFramebuffer(bb) {
        const Lb = bb,
          Qb = this._gl;
        if (!Lb._MSAAFramebuffer || Lb.isMulti) return;
        let Yb = Lb.resolveMSAAColors ? Qb.COLOR_BUFFER_BIT : 0;
        Yb |= Lb._generateDepthBuffer && Lb.resolveMSAADepth ? Qb.DEPTH_BUFFER_BIT : 0, Yb |= Lb._generateStencilBuffer && Lb.resolveMSAAStencil ? Qb.STENCIL_BUFFER_BIT : 0, Qb.bindFramebuffer(Qb.READ_FRAMEBUFFER, Lb._MSAAFramebuffer), Qb.bindFramebuffer(Qb.DRAW_FRAMEBUFFER, Lb._framebuffer), Qb.blitFramebuffer(0, 0, bb.width, bb.height, 0, 0, bb.width, bb.height, Yb, Qb.NEAREST)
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
      createVertexBuffer(bb, Lb, Qb) {
        return this._createVertexBuffer(bb, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(bb, Lb) {
        const Qb = this._gl.createBuffer();
        if (!Qb) throw new Error("Unable to create vertex buffer");
        const Yb = new wb.e(Qb);
        return this.bindArrayBuffer(Yb), "number" !== typeof bb ? bb instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(bb), Lb), Yb.capacity = 4 * bb.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, bb, Lb), Yb.capacity = bb.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(bb), Lb), Yb.capacity = bb), this._resetVertexBufferBinding(), Yb.references = 1, Yb
      }
      createDynamicVertexBuffer(bb, Lb) {
        return this._createVertexBuffer(bb, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(bb, Lb, Qb) {
        const Yb = this._gl.createBuffer(),
          Vb = new wb.e(Yb);
        if (!Yb) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(Vb);
        const Hb = this._normalizeIndexData(bb);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Hb, Lb ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), Vb.references = 1, Vb.is32Bits = 4 === Hb.BYTES_PER_ELEMENT, Vb
      }
      _normalizeIndexData(bb) {
        if (2 === bb.BYTES_PER_ELEMENT) return bb;
        if (this._caps.uintIndices) {
          if (bb instanceof Uint32Array) return bb;
          for (let Lb = 0; Lb < bb.length; Lb++)
            if (bb[Lb] >= 65535) return new Uint32Array(bb);
          return new Uint16Array(bb)
        }
        return new Uint16Array(bb)
      }
      bindArrayBuffer(bb) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(bb, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(bb, Lb, Qb) {
        const Yb = bb.program,
          Vb = this._gl.getUniformBlockIndex(Yb, Lb);
        this._gl.uniformBlockBinding(Yb, Vb, Qb)
      }
      bindIndexBuffer(bb) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(bb, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(bb, Lb) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[Lb] !== bb) && (this._gl.bindBuffer(Lb, bb ? bb.underlyingResource : null), this._currentBoundBuffer[Lb] = bb)
      }
      updateArrayBuffer(bb) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, bb)
      }
      _vertexAttribPointer(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const rb = this._currentBufferPointers[Lb];
        if (!rb) return;
        let fb = !1;
        rb.active ? (rb.buffer !== bb && (rb.buffer = bb, fb = !0), rb.size !== Qb && (rb.size = Qb, fb = !0), rb.type !== Yb && (rb.type = Yb, fb = !0), rb.normalized !== Vb && (rb.normalized = Vb, fb = !0), rb.stride !== Hb && (rb.stride = Hb, fb = !0), rb.offset !== Sb && (rb.offset = Sb, fb = !0)) : (fb = !0, rb.active = !0, rb.index = Lb, rb.size = Qb, rb.type = Yb, rb.normalized = Vb, rb.stride = Hb, rb.offset = Sb, rb.buffer = bb), (fb || this._vaoRecordInProgress) && (this.bindArrayBuffer(bb), Yb === this._gl.UNSIGNED_INT || Yb === this._gl.INT ? this._gl.vertexAttribIPointer(Lb, Qb, Yb, Hb, Sb) : this._gl.vertexAttribPointer(Lb, Qb, Yb, Vb, Hb, Sb))
      }
      _bindIndexBufferWithCache(bb) {
        null != bb && this._cachedIndexBuffer !== bb && (this._cachedIndexBuffer = bb, this.bindIndexBuffer(bb), this._uintIndicesCurrentlySet = bb.is32Bits)
      }
      _bindVertexBuffersAttributes(bb, Lb, Qb) {
        const Yb = Lb.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let Vb = 0; Vb < Yb.length; Vb++) {
          const Hb = Lb.getAttributeLocation(Vb);
          if (Hb >= 0) {
            const Lb = Yb[Vb];
            let Sb = null;
            if (Qb && (Sb = Qb[Lb]), Sb || (Sb = bb[Lb]), !Sb) continue;
            this._gl.enableVertexAttribArray(Hb), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[Hb] = !0);
            const rb = Sb.getBuffer();
            rb && (this._vertexAttribPointer(rb, Hb, Sb.getSize(), Sb.type, Sb.normalized, Sb.byteStride, Sb.byteOffset), Sb.getIsInstanced() && (this._gl.vertexAttribDivisor(Hb, Sb.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(Hb), this._currentInstanceBuffers.push(rb))))
          }
        }
      }
      recordVertexArrayObject(bb, Lb, Qb, Yb) {
        const Vb = this._gl.createVertexArray();
        if (!Vb) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(Vb), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(bb, Qb, Yb), this.bindIndexBuffer(Lb), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), Vb
      }
      bindVertexArrayObject(bb, Lb) {
        this._cachedVertexArrayObject !== bb && (this._cachedVertexArrayObject = bb, this._gl.bindVertexArray(bb), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != Lb && Lb.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(bb, Lb, Qb, Yb, Vb) {
        if (this._cachedVertexBuffers !== bb || this._cachedEffectForVertexBuffers !== Vb) {
          this._cachedVertexBuffers = bb, this._cachedEffectForVertexBuffers = Vb;
          const Lb = Vb.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let Hb = 0;
          for (let Sb = 0; Sb < Lb; Sb++)
            if (Sb < Qb.length) {
              const Lb = Vb.getAttributeLocation(Sb);
              Lb >= 0 && (this._gl.enableVertexAttribArray(Lb), this._vertexAttribArraysEnabled[Lb] = !0, this._vertexAttribPointer(bb, Lb, Qb[Sb], this._gl.FLOAT, !1, Yb, Hb)), Hb += 4 * Qb[Sb]
            }
        }
        this._bindIndexBufferWithCache(Lb)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(bb, Lb, Qb, Yb) {
        this._cachedVertexBuffers === bb && this._cachedEffectForVertexBuffers === Qb || (this._cachedVertexBuffers = bb, this._cachedEffectForVertexBuffers = Qb, this._bindVertexBuffersAttributes(bb, Qb, Yb)), this._bindIndexBufferWithCache(Lb)
      }
      unbindInstanceAttributes() {
        let bb;
        for (let Lb = 0, Qb = this._currentInstanceLocations.length; Lb < Qb; Lb++) {
          const Qb = this._currentInstanceBuffers[Lb];
          bb != Qb && Qb.references && (bb = Qb, this.bindArrayBuffer(Qb));
          const Yb = this._currentInstanceLocations[Lb];
          this._gl.vertexAttribDivisor(Yb, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(bb) {
        this._gl.deleteVertexArray(bb)
      }
      _releaseBuffer(bb) {
        return bb.references--, 0 === bb.references && (this._deleteBuffer(bb), !0)
      }
      _deleteBuffer(bb) {
        this._gl.deleteBuffer(bb.underlyingResource)
      }
      updateAndBindInstancesBuffer(bb, Lb, Qb) {
        if (this.bindArrayBuffer(bb), Lb && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Lb), void 0 !== Qb[0].index) this.bindInstancesBuffer(bb, Qb, !0);
        else
          for (let Yb = 0; Yb < 4; Yb++) {
            const Lb = Qb[Yb];
            this._vertexAttribArraysEnabled[Lb] || (this._gl.enableVertexAttribArray(Lb), this._vertexAttribArraysEnabled[Lb] = !0), this._vertexAttribPointer(bb, Lb, 4, this._gl.FLOAT, !1, 64, 16 * Yb), this._gl.vertexAttribDivisor(Lb, 1), this._currentInstanceLocations.push(Lb), this._currentInstanceBuffers.push(bb)
          }
      }
      bindInstancesBuffer(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(bb);
        let Yb = 0;
        if (Qb)
          for (let Vb = 0; Vb < Lb.length; Vb++) {
            Yb += 4 * Lb[Vb].attributeSize
          }
        for (let Vb = 0; Vb < Lb.length; Vb++) {
          const Qb = Lb[Vb];
          void 0 === Qb.index && (Qb.index = this._currentEffect.getAttributeLocationByName(Qb.attributeName)), Qb.index < 0 || (this._vertexAttribArraysEnabled[Qb.index] || (this._gl.enableVertexAttribArray(Qb.index), this._vertexAttribArraysEnabled[Qb.index] = !0), this._vertexAttribPointer(bb, Qb.index, Qb.attributeSize, Qb.attributeType || this._gl.FLOAT, Qb.normalized || !1, Yb, Qb.offset), this._gl.vertexAttribDivisor(Qb.index, void 0 === Qb.divisor ? 1 : Qb.divisor), this._currentInstanceLocations.push(Qb.index), this._currentInstanceBuffers.push(bb))
        }
      }
      disableInstanceAttributeByName(bb) {
        if (!this._currentEffect) return;
        const Lb = this._currentEffect.getAttributeLocationByName(bb);
        this.disableInstanceAttribute(Lb)
      }
      disableInstanceAttribute(bb) {
        let Lb, Qb = !1;
        for (; - 1 !== (Lb = this._currentInstanceLocations.indexOf(bb));) this._currentInstanceLocations.splice(Lb, 1), this._currentInstanceBuffers.splice(Lb, 1), Qb = !0;
        Qb && (this._gl.vertexAttribDivisor(bb, 0), this.disableAttributeByIndex(bb))
      }
      disableAttributeByIndex(bb) {
        this._gl.disableVertexAttribArray(bb), this._vertexAttribArraysEnabled[bb] = !1, this._currentBufferPointers[bb].active = !1
      }
      draw(bb, Lb, Qb, Yb) {
        this.drawElementsType(bb ? 0 : 1, Lb, Qb, Yb)
      }
      drawPointClouds(bb, Lb, Qb) {
        this.drawArraysType(2, bb, Lb, Qb)
      }
      drawUnIndexed(bb, Lb, Qb, Yb) {
        this.drawArraysType(bb ? 0 : 1, Lb, Qb, Yb)
      }
      drawElementsType(bb, Lb, Qb, Yb) {
        this.applyStates(), this._reportDrawCall();
        const Vb = this._drawMode(bb),
          Hb = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          Sb = this._uintIndicesCurrentlySet ? 4 : 2;
        Yb ? this._gl.drawElementsInstanced(Vb, Qb, Hb, Lb * Sb, Yb) : this._gl.drawElements(Vb, Qb, Hb, Lb * Sb)
      }
      drawArraysType(bb, Lb, Qb, Yb) {
        this.applyStates(), this._reportDrawCall();
        const Vb = this._drawMode(bb);
        Yb ? this._gl.drawArraysInstanced(Vb, Lb, Qb, Yb) : this._gl.drawArrays(Vb, Lb, Qb)
      }
      _drawMode(bb) {
        switch (bb) {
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
      _releaseEffect(bb) {
        this._compiledEffects[bb._key] && delete this._compiledEffects[bb._key];
        const Lb = bb.getPipelineContext();
        Lb && this._deletePipelineContext(Lb)
      }
      _deletePipelineContext(bb) {
        const Lb = bb;
        Lb && Lb.program && (Lb.program.__SPECTOR_rebuildProgram = null, (0, ib.l)(Lb), this._gl && (this._currentProgram === Lb.program && this._setProgram(null), this._gl.deleteProgram(Lb.program)))
      }
      _getGlobalDefines(bb) {
        return (0, kb.m)(bb, this.isNDCHalfZRange, this.Irb, this.useExactSrgbConversions)
      }
      createEffect(bb, Lb, Qb, Hb, Sb, rb, fb, mb, Ab) {
        let Fb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          wb = arguments.length > 10 ? arguments[10] : void 0;
        const Xb = "string" === typeof bb ? bb : bb.vertexToken || bb.vertexSource || bb.vertexElement || bb.vertex,
          Gb = "string" === typeof bb ? bb : bb.fragmentToken || bb.fragmentSource || bb.fragmentElement || bb.fragment,
          Tb = this._getGlobalDefines(),
          kb = void 0 !== Lb.attributes;
        let ib = Sb ?? Lb.defines ?? "";
        Tb && (ib += Tb);
        const ab = Xb + "+" + Gb + "@" + ib;
        if (this._compiledEffects[ab]) {
          const bb = this._compiledEffects[ab];
          return fb && bb.isReady() && fb(bb), bb._refCount++, bb
        }
        this._gl && (0, Vb.C)(this._gl);
        const lb = new Yb.b(bb, Lb, kb ? this : Qb, Hb, this, Sb, rb, fb, mb, Ab, ab, Lb.shaderLanguage ?? Fb, Lb.extraInitializationsAsync ?? wb);
        return this._compiledEffects[ab] = lb, lb
      }
      _getShaderSource(bb) {
        return this._gl.getShaderSource(bb)
      }
      createRawShaderProgram(bb, Lb, Qb, Yb) {
        let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Sb = (0, Vb.C)(this._gl);
        return Sb._contextWasLost = this._contextWasLost, Sb.validateShaderPrograms = this.validateShaderPrograms, (0, Vb.x)(bb, Lb, Qb, Yb || this._gl, Hb)
      }
      createShaderProgram(bb, Lb, Qb, Yb, Hb) {
        let Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const rb = (0, Vb.C)(this._gl);
        return rb._contextWasLost = this._contextWasLost, rb.validateShaderPrograms = this.validateShaderPrograms, (0, Vb.y)(bb, Lb, Qb, Yb, Hb || this._gl, Sb)
      }
      inlineShaderCode(bb) {
        return bb
      }
      createPipelineContext(bb) {
        if (this._gl) {
          (0, Vb.C)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const Lb = (0, Vb.w)(this._gl, bb);
        return Lb.engine = this, Lb
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(bb) {
        return (0, Vb.k)(bb, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(bb, Lb, Qb, Yb, Hb, Sb, rb, fb, mb, Ab, Fb) {
        const wb = (0, Vb.C)(this._gl);
        return wb._contextWasLost = this._contextWasLost, wb.validateShaderPrograms = this.validateShaderPrograms, wb._createShaderProgramInjection = this._createShaderProgram.bind(this), wb.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), wb.createShaderProgramInjection = this.createShaderProgram.bind(this), wb.loadFileInjection = this._loadFile.bind(this), (0, Vb.p)(bb, Lb, Qb, Yb, Hb, Sb, rb, fb, mb, Ab, Fb)
      }
      _createShaderProgram(bb, Lb, Qb, Yb) {
        let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, Vb.e)(bb, Lb, Qb, Yb, Hb)
      }
      _isRenderingStateCompiled(bb) {
        return !this._isDisposed && (0, Vb.m)(bb, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(bb, Lb) {
        (0, Vb.h)(bb, Lb)
      }
      getUniforms(bb, Lb) {
        const Qb = new Array,
          Yb = bb;
        for (let Vb = 0; Vb < Lb.length; Vb++) Qb.push(this._gl.getUniformLocation(Yb.program, Lb[Vb]));
        return Qb
      }
      getAttributes(bb, Lb) {
        const Qb = [],
          Yb = bb;
        for (let Hb = 0; Hb < Lb.length; Hb++) try {
          Qb.push(this._gl.getAttribLocation(Yb.program, Lb[Hb]))
        } catch (Vb) {
          Qb.push(-1)
        }
        return Qb
      }
      enableEffect(bb) {
        (bb = null !== bb && (0, Sb.c)(bb) ? bb.effect : bb) && bb !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(bb), this._currentEffect = bb, bb.onBind && bb.onBind(bb), bb._onBindObservable && bb._onBindObservable.notifyObservers(bb))
      }
      setInt(bb, Lb) {
        return !!bb && (this._gl.uniform1i(bb, Lb), !0)
      }
      setInt2(bb, Lb, Qb) {
        return !!bb && (this._gl.uniform2i(bb, Lb, Qb), !0)
      }
      setInt3(bb, Lb, Qb, Yb) {
        return !!bb && (this._gl.uniform3i(bb, Lb, Qb, Yb), !0)
      }
      setInt4(bb, Lb, Qb, Yb, Vb) {
        return !!bb && (this._gl.uniform4i(bb, Lb, Qb, Yb, Vb), !0)
      }
      setIntArray(bb, Lb) {
        return !!bb && (this._gl.uniform1iv(bb, Lb), !0)
      }
      setIntArray2(bb, Lb) {
        return !(!bb || Lb.length % 2 !== 0) && (this._gl.uniform2iv(bb, Lb), !0)
      }
      setIntArray3(bb, Lb) {
        return !(!bb || Lb.length % 3 !== 0) && (this._gl.uniform3iv(bb, Lb), !0)
      }
      setIntArray4(bb, Lb) {
        return !(!bb || Lb.length % 4 !== 0) && (this._gl.uniform4iv(bb, Lb), !0)
      }
      setUInt(bb, Lb) {
        return !!bb && (this._gl.uniform1ui(bb, Lb), !0)
      }
      setUInt2(bb, Lb, Qb) {
        return !!bb && (this._gl.uniform2ui(bb, Lb, Qb), !0)
      }
      setUInt3(bb, Lb, Qb, Yb) {
        return !!bb && (this._gl.uniform3ui(bb, Lb, Qb, Yb), !0)
      }
      setUInt4(bb, Lb, Qb, Yb, Vb) {
        return !!bb && (this._gl.uniform4ui(bb, Lb, Qb, Yb, Vb), !0)
      }
      setUIntArray(bb, Lb) {
        return !!bb && (this._gl.uniform1uiv(bb, Lb), !0)
      }
      setUIntArray2(bb, Lb) {
        return !(!bb || Lb.length % 2 !== 0) && (this._gl.uniform2uiv(bb, Lb), !0)
      }
      setUIntArray3(bb, Lb) {
        return !(!bb || Lb.length % 3 !== 0) && (this._gl.uniform3uiv(bb, Lb), !0)
      }
      setUIntArray4(bb, Lb) {
        return !(!bb || Lb.length % 4 !== 0) && (this._gl.uniform4uiv(bb, Lb), !0)
      }
      setArray(bb, Lb) {
        return !!bb && (!(Lb.length < 1) && (this._gl.uniform1fv(bb, Lb), !0))
      }
      setArray2(bb, Lb) {
        return !(!bb || Lb.length % 2 !== 0) && (this._gl.uniform2fv(bb, Lb), !0)
      }
      setArray3(bb, Lb) {
        return !(!bb || Lb.length % 3 !== 0) && (this._gl.uniform3fv(bb, Lb), !0)
      }
      setArray4(bb, Lb) {
        return !(!bb || Lb.length % 4 !== 0) && (this._gl.uniform4fv(bb, Lb), !0)
      }
      setMatrices(bb, Lb) {
        return !!bb && (this._gl.uniformMatrix4fv(bb, !1, Lb), !0)
      }
      setMatrix3x3(bb, Lb) {
        return !!bb && (this._gl.uniformMatrix3fv(bb, !1, Lb), !0)
      }
      setMatrix2x2(bb, Lb) {
        return !!bb && (this._gl.uniformMatrix2fv(bb, !1, Lb), !0)
      }
      setFloat(bb, Lb) {
        return !!bb && (this._gl.uniform1f(bb, Lb), !0)
      }
      setFloat2(bb, Lb, Qb) {
        return !!bb && (this._gl.uniform2f(bb, Lb, Qb), !0)
      }
      setFloat3(bb, Lb, Qb, Yb) {
        return !!bb && (this._gl.uniform3f(bb, Lb, Qb, Yb), !0)
      }
      setFloat4(bb, Lb, Qb, Yb, Vb) {
        return !!bb && (this._gl.uniform4f(bb, Lb, Qb, Yb, Vb), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const bb = this._colorWrite;
          this._gl.colorMask(bb, bb, bb, bb)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(bb) {
        this.preventCacheWipeBetweenFrames && !bb || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), bb && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(bb, Lb) {
        const Qb = this._gl;
        let Yb = Qb.NEAREST,
          Vb = Qb.NEAREST,
          Hb = !1;
        switch (bb) {
          case 11:
            Yb = Qb.LINEAR, Vb = Lb ? Qb.LINEAR_MIPMAP_NEAREST : Qb.LINEAR;
            break;
          case 3:
            Yb = Qb.LINEAR, Hb = !0, Vb = Lb ? Qb.LINEAR_MIPMAP_LINEAR : Qb.LINEAR;
            break;
          case 8:
            Hb = !0, Yb = Qb.NEAREST, Vb = Lb ? Qb.NEAREST_MIPMAP_LINEAR : Qb.NEAREST;
            break;
          case 4:
            Yb = Qb.NEAREST, Vb = Lb ? Qb.NEAREST_MIPMAP_NEAREST : Qb.NEAREST;
            break;
          case 5:
            Yb = Qb.NEAREST, Vb = Lb ? Qb.LINEAR_MIPMAP_NEAREST : Qb.LINEAR;
            break;
          case 6:
            Hb = !0, Yb = Qb.NEAREST, Vb = Lb ? Qb.LINEAR_MIPMAP_LINEAR : Qb.LINEAR;
            break;
          case 7:
            Yb = Qb.NEAREST, Vb = Qb.LINEAR;
            break;
          case 1:
            Yb = Qb.NEAREST, Vb = Qb.NEAREST;
            break;
          case 9:
            Yb = Qb.LINEAR, Vb = Lb ? Qb.NEAREST_MIPMAP_NEAREST : Qb.NEAREST;
            break;
          case 10:
            Hb = !0, Yb = Qb.LINEAR, Vb = Lb ? Qb.NEAREST_MIPMAP_LINEAR : Qb.NEAREST;
            break;
          case 2:
            Yb = Qb.LINEAR, Vb = Qb.LINEAR;
            break;
          case 12:
            Yb = Qb.LINEAR, Vb = Qb.NEAREST
        }
        return {
          min: Vb,
          mag: Yb,
          hasMipMaps: Hb
        }
      }
      _createTexture() {
        const bb = this._gl.createTexture();
        if (!bb) throw new Error("Unable to create texture");
        return bb
      }
      _createHardwareTexture() {
        return new Gb.b(this._createTexture(), this._gl)
      }
      _createInternalTexture(bb, Lb) {
        let Qb, Yb, Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Hb = !1,
          Sb = 0,
          fb = 3,
          mb = 5,
          Ab = !1,
          Fb = 1,
          wb = !1,
          Xb = 0,
          Gb = !1;
        void 0 !== Lb && "object" === typeof Lb ? (Qb = !!Lb.generateMipMaps, Hb = !!Lb.createMipMaps, Sb = void 0 === Lb.type ? 0 : Lb.type, fb = void 0 === Lb.samplingMode ? 3 : Lb.samplingMode, mb = void 0 === Lb.format ? 5 : Lb.format, Ab = void 0 !== Lb.useSRGBBuffer && Lb.useSRGBBuffer, Fb = Lb.samples ?? 1, Yb = Lb.label, wb = !!Lb.createMSAATexture, Xb = Lb.comparisonFunction || 0, Gb = !!Lb.isCube) : Qb = !!Lb, Ab && (Ab = this._caps.supportSRGBBuffers && (this.ST > 1 || this.isWebGPU)), (1 !== Sb || this._caps.textureFloatLinearFiltering) && (2 !== Sb || this._caps.textureHalfFloatLinearFiltering) || (fb = 1), 1 !== Sb || this._caps.textureFloat || (Sb = 0, rb.d.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const kb = (0, ab.h)(mb),
          ib = (0, ab.d)(mb),
          lb = this._gl,
          Nb = new Tb.e(this, Vb),
          sb = bb.width || bb,
          xb = bb.height || bb,
          zb = bb.depth || 0,
          Pb = bb.layers || 0,
          gb = this._getSamplingParameters(fb, (Qb || Hb) && !kb),
          Jb = 0 !== Pb ? lb.TEXTURE_2D_ARRAY : 0 !== zb ? lb.TEXTURE_3D : Gb ? lb.TEXTURE_CUBE_MAP : lb.TEXTURE_2D,
          eb = kb ? this._getInternalFormatFromDepthTextureFormat(mb, !0, ib) : this._getRGBABufferInternalSizedFormat(Sb, mb, Ab),
          Kb = kb ? ib ? lb.DEPTH_STENCIL : lb.DEPTH_COMPONENT : this._getInternalFormat(mb),
          pb = kb ? this._getWebGLTextureTypeFromDepthTextureFormat(mb) : this._getWebGLTextureType(Sb);
        if (this._bindTextureDirectly(Jb, Nb), 0 !== Pb) Nb.is2DArray = !0, lb.texImage3D(Jb, 0, eb, sb, xb, Pb, 0, Kb, pb, null);
        else if (0 !== zb) Nb.is3D = !0, lb.texImage3D(Jb, 0, eb, sb, xb, zb, 0, Kb, pb, null);
        else if (Gb) {
          Nb.isCube = !0;
          for (let bb = 0; bb < 6; bb++) lb.texImage2D(lb.TEXTURE_CUBE_MAP_POSITIVE_X + bb, 0, eb, sb, xb, 0, Kb, pb, null)
        } else lb.texImage2D(Jb, 0, eb, sb, xb, 0, Kb, pb, null);
        if (lb.texParameteri(Jb, lb.TEXTURE_MAG_FILTER, gb.mag), lb.texParameteri(Jb, lb.TEXTURE_MIN_FILTER, gb.min), lb.texParameteri(Jb, lb.TEXTURE_WRAP_S, lb.CLAMP_TO_EDGE), lb.texParameteri(Jb, lb.TEXTURE_WRAP_T, lb.CLAMP_TO_EDGE), kb && this.ST > 1 && (0 === Xb ? (lb.texParameteri(Jb, lb.TEXTURE_COMPARE_FUNC, 515), lb.texParameteri(Jb, lb.TEXTURE_COMPARE_MODE, lb.NONE)) : (lb.texParameteri(Jb, lb.TEXTURE_COMPARE_FUNC, Xb), lb.texParameteri(Jb, lb.TEXTURE_COMPARE_MODE, lb.COMPARE_REF_TO_TEXTURE))), (Qb || Hb) && this._gl.generateMipmap(Jb), this._bindTextureDirectly(Jb, null), Nb._useSRGBBuffer = Ab, Nb.baseWidth = sb, Nb.baseHeight = xb, Nb.width = sb, Nb.height = xb, Nb.depth = Pb || zb, Nb.isReady = !0, Nb.samples = Fb, Nb.generateMipMaps = Qb, Nb.samplingMode = fb, Nb.type = Sb, Nb.format = mb, Nb.label = Yb, Nb.comparisonFunction = Xb, this._internalTexturesCache.push(Nb), wb) {
          let bb;
          if (bb = (0, ab.h)(Nb.format) ? this._setupFramebufferDepthAttachments((0, ab.d)(Nb.format), 19 !== Nb.format, Nb.width, Nb.height, Fb, Nb.format, !0) : this._createRenderBuffer(Nb.width, Nb.height, Fb, -1, this._getRGBABufferInternalSizedFormat(Nb.type, Nb.format, Nb._useSRGBBuffer), -1), !bb) throw new Error("Unable to create render buffer");
          Nb._autoMSAAManagement = !0;
          let Lb = Nb._hardwareTexture;
          Lb || (Lb = Nb._hardwareTexture = this._createHardwareTexture()), Lb.addMSAARenderBuffer(bb)
        }
        return Nb
      }
      _getUseSRGBBuffer(bb, Lb) {
        return bb && this._caps.supportSRGBBuffers && (this.ST > 1 || Lb)
      }
      createTexture(bb, Lb, Qb, Yb) {
        var Vb = this;
        let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          fb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          mb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Ab = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Fb = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          wb = arguments.length > 11 ? arguments[11] : void 0,
          Xb = arguments.length > 12 ? arguments[12] : void 0,
          Gb = arguments.length > 13 ? arguments[13] : void 0,
          kb = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(bb, Lb, Qb, Yb, Hb, Sb, rb, (function() {
          for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
          return Vb._prepareWebGLTexture(...Lb, Ab)
        }), ((bb, Lb, Qb, Vb, Hb, Sb) => {
          const rb = this._gl,
            fb = Qb.width === bb && Qb.height === Lb;
          Hb._creationFlags = Gb ?? 0;
          const mb = this._getTexImageParametersForCreateTexture(Hb.format, Hb._useSRGBBuffer);
          if (fb) return rb.texImage2D(rb.TEXTURE_2D, 0, mb.internalFormat, mb.format, mb.type, Qb), !1;
          const Ab = this._caps.maxTextureSize;
          if (Qb.width > Ab || Qb.height > Ab || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = bb, this._workingCanvas.height = Lb, this._workingContext.drawImage(Qb, 0, 0, Qb.width, Qb.height, 0, 0, bb, Lb), rb.texImage2D(rb.TEXTURE_2D, 0, mb.internalFormat, mb.format, mb.type, this._workingCanvas), Hb.width = bb, Hb.height = Lb, !1);
          {
            const bb = new Tb.e(this, 2);
            this._bindTextureDirectly(rb.TEXTURE_2D, bb, !0), rb.texImage2D(rb.TEXTURE_2D, 0, mb.internalFormat, mb.format, mb.type, Qb), this._rescaleTexture(bb, Hb, Yb, mb.format, (() => {
              this._releaseTexture(bb), this._bindTextureDirectly(rb.TEXTURE_2D, Hb, !0), Sb()
            }))
          }
          return !0
        }), fb, mb, Ab, Fb, wb, Xb, kb)
      }
      _getTexImageParametersForCreateTexture(bb, Lb) {
        let Qb, Yb;
        return 1 === this.ST ? (Qb = this._getInternalFormat(bb, Lb), Yb = Qb) : (Qb = this._getInternalFormat(bb, !1), Yb = this._getRGBABufferInternalSizedFormat(0, bb, Lb)), {
          internalFormat: Yb,
          format: Qb,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(bb, Lb, Qb, Yb, Vb) {}
      _unpackFlipY(bb) {
        this._unpackFlipYCached !== bb && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, bb ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = bb))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(bb) {
        return bb.isCube ? this._gl.TEXTURE_CUBE_MAP : bb.is3D ? this._gl.TEXTURE_3D : bb.is2DArray || bb.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = this._getTextureTarget(Lb),
          Vb = this._getSamplingParameters(bb, Lb.useMipMaps || Qb);
        this._setTextureParameterInteger(Yb, this._gl.TEXTURE_MAG_FILTER, Vb.mag, Lb), this._setTextureParameterInteger(Yb, this._gl.TEXTURE_MIN_FILTER, Vb.min), Qb && Vb.hasMipMaps && (Lb.generateMipMaps = !0, this._gl.generateMipmap(Yb)), this._bindTextureDirectly(Yb, null), Lb.samplingMode = bb
      }
      updateTextureDimensions(bb, Lb, Qb) {}
      updateTextureWrappingMode(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Vb = this._getTextureTarget(bb);
        null !== Lb && (this._setTextureParameterInteger(Vb, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Lb), bb), bb._cachedWrapU = Lb), null !== Qb && (this._setTextureParameterInteger(Vb, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Qb), bb), bb._cachedWrapV = Qb), (bb.is2DArray || bb.is3D) && null !== Yb && (this._setTextureParameterInteger(Vb, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Yb), bb), bb._cachedWrapR = Yb), this._bindTextureDirectly(Vb, null)
      }
      _uploadCompressedDataToTextureDirectly(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const rb = this._gl;
        let fb = rb.TEXTURE_2D;
        if (bb.isCube && (fb = rb.TEXTURE_CUBE_MAP_POSITIVE_X + Hb), bb._useSRGBBuffer) switch (Lb) {
          case 37492:
          case 36196:
            this._caps.etc2 ? Lb = rb.COMPRESSED_SRGB8_ETC2 : bb._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? Lb = rb.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : bb._useSRGBBuffer = !1;
            break;
          case 36492:
            Lb = rb.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            Lb = rb.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? Lb = rb.COMPRESSED_SRGB_S3TC_DXT1_EXT : bb._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? Lb = rb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : bb._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? Lb = rb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : bb._useSRGBBuffer = !1;
            break;
          default:
            bb._useSRGBBuffer = !1
        }
        if (bb.generateMipMaps) {
          const Hb = bb._hardwareTexture;
          Hb.memoryAllocated || (rb.texStorage2D(bb.isCube ? rb.TEXTURE_CUBE_MAP : rb.TEXTURE_2D, Math.floor(Math.log2(Math.max(Qb, Yb))) + 1, Lb, bb.width, bb.height), Hb.memoryAllocated = !0), this._gl.compressedTexSubImage2D(fb, Sb, 0, 0, Qb, Yb, Lb, Vb)
        } else this._gl.compressedTexImage2D(fb, Sb, Lb, Qb, Yb, 0, Vb)
      }
      _uploadDataToTextureDirectly(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Vb = arguments.length > 4 ? arguments[4] : void 0,
          Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Sb = this._gl,
          rb = this._getWebGLTextureType(bb.type),
          fb = this._getInternalFormat(bb.format),
          mb = void 0 === Vb ? this._getRGBABufferInternalSizedFormat(bb.type, bb.format, bb._useSRGBBuffer) : this._getInternalFormat(Vb, bb._useSRGBBuffer);
        this._unpackFlipY(bb.invertY);
        let Ab = Sb.TEXTURE_2D;
        bb.isCube && (Ab = Sb.TEXTURE_CUBE_MAP_POSITIVE_X + Qb);
        const Fb = Math.round(Math.log(bb.width) * Math.LOG2E),
          wb = Math.round(Math.log(bb.height) * Math.LOG2E),
          Xb = Hb ? bb.width : Math.pow(2, Math.max(Fb - Yb, 0)),
          Gb = Hb ? bb.height : Math.pow(2, Math.max(wb - Yb, 0));
        Sb.texImage2D(Ab, Yb, mb, Xb, Gb, 0, fb, rb, Lb)
      }
      updateTextureData(bb, Lb, Qb, Yb, Vb, Hb) {
        let Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const mb = this._gl,
          Ab = this._getWebGLTextureType(bb.type),
          Fb = this._getInternalFormat(bb.format);
        this._unpackFlipY(bb.invertY);
        let wb = mb.TEXTURE_2D,
          Xb = mb.TEXTURE_2D;
        bb.isCube && (Xb = mb.TEXTURE_CUBE_MAP_POSITIVE_X + Sb, wb = mb.TEXTURE_CUBE_MAP), this._bindTextureDirectly(wb, bb, !0), mb.texSubImage2D(Xb, rb, Qb, Yb, Vb, Hb, Fb, Ab, Lb), fb && this._gl.generateMipmap(Xb), this._bindTextureDirectly(wb, null)
      }
      _uploadArrayBufferViewToTexture(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Vb = this._gl,
          Hb = bb.isCube ? Vb.TEXTURE_CUBE_MAP : Vb.TEXTURE_2D;
        this._bindTextureDirectly(Hb, bb, !0), this._uploadDataToTextureDirectly(bb, Lb, Qb, Yb), this._bindTextureDirectly(Hb, null, !0)
      }
      _prepareWebGLTextureContinuation(bb, Lb, Qb, Yb, Vb) {
        const Hb = this._gl;
        if (!Hb) return;
        const Sb = this._getSamplingParameters(Vb, !Qb);
        Hb.texParameteri(Hb.TEXTURE_2D, Hb.TEXTURE_MAG_FILTER, Sb.mag), Hb.texParameteri(Hb.TEXTURE_2D, Hb.TEXTURE_MIN_FILTER, Sb.min), Qb || Yb || Hb.generateMipmap(Hb.TEXTURE_2D), this._bindTextureDirectly(Hb.TEXTURE_2D, null), Lb && Lb.removePendingData(bb), bb.onLoadedObservable.notifyObservers(bb), bb.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
        const Ab = this.getCaps().maxTextureSize,
          Fb = Math.min(Ab, this.needPOTTextures ? (0, Xb.g)(Yb.width, Ab) : Yb.width),
          wb = Math.min(Ab, this.needPOTTextures ? (0, Xb.g)(Yb.height, Ab) : Yb.height),
          Gb = this._gl;
        Gb && (bb._hardwareTexture ? (this._bindTextureDirectly(Gb.TEXTURE_2D, bb, !0), this._unpackFlipY(void 0 === Vb || !!Vb), bb.baseWidth = Yb.width, bb.baseHeight = Yb.height, bb.width = Fb, bb.height = wb, bb.isReady = !0, bb.type = -1 !== bb.type ? bb.type : 0, bb.format = -1 !== bb.format ? bb.format : mb ?? (".jpg" !== Lb || bb._useSRGBBuffer ? 5 : 4), rb(Fb, wb, Yb, Lb, bb, (() => {
          this._prepareWebGLTextureContinuation(bb, Qb, Hb, Sb, fb)
        })) || this._prepareWebGLTextureContinuation(bb, Qb, Hb, Sb, fb)) : Qb && Qb.removePendingData(bb))
      }
      _getInternalFormatFromDepthTextureFormat(bb, Lb, Qb) {
        const Yb = this._gl;
        if (!Lb) return Yb.STENCIL_INDEX8;
        let Vb = Qb ? Yb.DEPTH_STENCIL : Yb.DEPTH_COMPONENT;
        return this.ST > 1 ? 15 === bb ? Vb = Yb.DEPTH_COMPONENT16 : 16 === bb ? Vb = Yb.DEPTH_COMPONENT24 : 17 === bb || 13 === bb ? Vb = Qb ? Yb.DEPTH24_STENCIL8 : Yb.DEPTH_COMPONENT24 : 14 === bb ? Vb = Yb.DEPTH_COMPONENT32F : 18 === bb && (Vb = Qb ? Yb.DEPTH32F_STENCIL8 : Yb.DEPTH_COMPONENT32F) : Vb = Yb.DEPTH_COMPONENT16, Vb
      }
      _getWebGLTextureTypeFromDepthTextureFormat(bb) {
        const Lb = this._gl;
        let Qb = Lb.UNSIGNED_INT;
        return 15 === bb ? Qb = Lb.UNSIGNED_SHORT : 17 === bb || 13 === bb ? Qb = Lb.UNSIGNED_INT_24_8 : 14 === bb ? Qb = Lb.FLOAT : 18 === bb ? Qb = Lb.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === bb && (Qb = Lb.UNSIGNED_BYTE), Qb
      }
      _setupFramebufferDepthAttachments(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Hb = arguments.length > 5 ? arguments[5] : void 0,
          Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const rb = this._gl;
        Hb = Hb ?? (bb ? 13 : 14);
        const fb = this._getInternalFormatFromDepthTextureFormat(Hb, Lb, bb);
        return bb && Lb ? this._createRenderBuffer(Qb, Yb, Vb, rb.DEPTH_STENCIL, fb, Sb ? -1 : rb.DEPTH_STENCIL_ATTACHMENT) : Lb ? this._createRenderBuffer(Qb, Yb, Vb, fb, fb, Sb ? -1 : rb.DEPTH_ATTACHMENT) : bb ? this._createRenderBuffer(Qb, Yb, Vb, fb, fb, Sb ? -1 : rb.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
        let Sb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const rb = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(rb, bb, Lb, Qb, Yb, Vb, Hb, Sb)
      }
      _updateRenderBuffer(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        let rb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const fb = this._gl;
        return fb.bindRenderbuffer(fb.RENDERBUFFER, bb), Yb > 1 && fb.renderbufferStorageMultisample ? fb.renderbufferStorageMultisample(fb.RENDERBUFFER, Yb, Hb, Lb, Qb) : fb.renderbufferStorage(fb.RENDERBUFFER, Vb, Lb, Qb), -1 !== Sb && fb.framebufferRenderbuffer(fb.FRAMEBUFFER, Sb, fb.RENDERBUFFER, bb), rb && fb.bindRenderbuffer(fb.RENDERBUFFER, null), bb
      }
      _releaseTexture(bb) {
        this._deleteTexture(bb._hardwareTexture), this.unbindAllTextures();
        const Lb = this._internalTexturesCache.indexOf(bb); - 1 !== Lb && this._internalTexturesCache.splice(Lb, 1), bb._lodTextureHigh && bb._lodTextureHigh.dispose(), bb._lodTextureMid && bb._lodTextureMid.dispose(), bb._lodTextureLow && bb._lodTextureLow.dispose(), bb._irradianceTexture && bb._irradianceTexture.dispose()
      }
      _deleteTexture(bb) {
        bb?.release()
      }
      _setProgram(bb) {
        this._currentProgram !== bb && ((0, Vb.s)(bb, this._gl), this._currentProgram = bb)
      }
      bindSamplers(bb) {
        const Lb = bb.getPipelineContext();
        this._setProgram(Lb.program);
        const Qb = bb.getSamplers();
        for (let Yb = 0; Yb < Qb.length; Yb++) {
          const Lb = bb.getUniform(Qb[Yb]);
          Lb && (this._boundUniforms[Yb] = Lb)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Vb = !1;
        const Hb = Lb && Lb._associatedChannel > -1;
        Qb && Hb && (this._activeChannel = Lb._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== Lb || Yb) {
          if (this._activateCurrentTexture(), Lb && Lb.isMultiview) throw rb.d.Error(["_bindTextureDirectly called with a multiview texture!", bb, Lb]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(bb, Lb?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = Lb, Lb && (Lb._associatedChannel = this._activeChannel)
        } else Qb && (Vb = !0, this._activateCurrentTexture());
        return Hb && !Qb && this._bindSamplerUniformToChannel(Lb._associatedChannel, this._activeChannel), Vb
      }
      _bindTexture(bb, Lb, Qb) {
        if (void 0 === bb) return;
        Lb && (Lb._associatedChannel = bb), this._activeChannel = bb;
        const Yb = Lb ? this._getTextureTarget(Lb) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(Yb, Lb)
      }
      unbindAllTextures() {
        for (let bb = 0; bb < this._maxSimultaneousTextures; bb++) this._activeChannel = bb, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.ST > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(bb, Lb, Qb, Yb) {
        void 0 !== bb && (Lb && (this._boundUniforms[bb] = Lb), this._setTexture(bb, Qb))
      }
      _bindSamplerUniformToChannel(bb, Lb) {
        const Qb = this._boundUniforms[bb];
        Qb && Qb._currentState !== Lb && (this._gl.uniform1i(Qb, Lb), Qb._currentState = Lb)
      }
      _getTextureWrapMode(bb) {
        switch (bb) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(bb, Lb) {
        let Qb, Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Lb) return null != this._boundTexturesCache[bb] && (this._activeChannel = bb, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.ST > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (Lb.video) {
          this._activeChannel = bb;
          const Qb = Lb.getInternalTexture();
          Qb && (Qb._associatedChannel = bb), Lb.update()
        } else if (4 === Lb.delayLoadState) return Lb.delayLoad(), !1;
        Qb = Vb ? Lb.depthStencilTexture : Lb.isReady() ? Lb.getInternalTexture() : Lb.isCube ? this.emptyCubeTexture : Lb.is3D ? this.emptyTexture3D : Lb.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !Yb && Qb && (Qb._associatedChannel = bb);
        let Hb = !0;
        this._boundTexturesCache[bb] === Qb && (Yb || this._bindSamplerUniformToChannel(Qb._associatedChannel, bb), Hb = !1), this._activeChannel = bb;
        const Sb = this._getTextureTarget(Qb);
        if (Hb && this._bindTextureDirectly(Sb, Qb, Yb), Qb && !Qb.isMultiview) {
          if (Qb.isCube && Qb._cachedCoordinatesMode !== Lb.coordinatesMode) {
            Qb._cachedCoordinatesMode = Lb.coordinatesMode;
            const bb = 3 !== Lb.coordinatesMode && 5 !== Lb.coordinatesMode ? 1 : 0;
            Lb.wrapU = bb, Lb.wrapV = bb
          }
          Qb._cachedWrapU !== Lb.wrapU && (Qb._cachedWrapU = Lb.wrapU, this._setTextureParameterInteger(Sb, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Lb.wrapU), Qb)), Qb._cachedWrapV !== Lb.wrapV && (Qb._cachedWrapV = Lb.wrapV, this._setTextureParameterInteger(Sb, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Lb.wrapV), Qb)), Qb.is3D && Qb._cachedWrapR !== Lb.wrapR && (Qb._cachedWrapR = Lb.wrapR, this._setTextureParameterInteger(Sb, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Lb.wrapR), Qb)), this._setAnisotropicLevel(Sb, Qb, Lb.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(bb, Lb, Qb, Yb) {
        if (void 0 !== bb && Lb) {
          this._textureUnits && this._textureUnits.length === Qb.length || (this._textureUnits = new Int32Array(Qb.length));
          for (let Lb = 0; Lb < Qb.length; Lb++) {
            const Yb = Qb[Lb].getInternalTexture();
            Yb ? (this._textureUnits[Lb] = bb + Lb, Yb._associatedChannel = bb + Lb) : this._textureUnits[Lb] = -1
          }
          this._gl.uniform1iv(Lb, this._textureUnits);
          for (let bb = 0; bb < Qb.length; bb++) this._setTexture(this._textureUnits[bb], Qb[bb], !0)
        }
      }
      _setAnisotropicLevel(bb, Lb, Qb) {
        const Yb = this._caps.textureAnisotropicFilterExtension;
        11 !== Lb.samplingMode && 3 !== Lb.samplingMode && 2 !== Lb.samplingMode && (Qb = 1), Yb && Lb._cachedAnisotropicFilteringLevel !== Qb && (this._setTextureParameterFloat(bb, Yb.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(Qb, this._caps.maxAnisotropy), Lb), Lb._cachedAnisotropicFilteringLevel = Qb)
      }
      _setTextureParameterFloat(bb, Lb, Qb, Yb) {
        this._bindTextureDirectly(bb, Yb, !0, !0), this._gl.texParameterf(bb, Lb, Qb)
      }
      _setTextureParameterInteger(bb, Lb, Qb, Yb) {
        Yb && this._bindTextureDirectly(bb, Yb, !0, !0), this._gl.texParameteri(bb, Lb, Qb)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let bb = 0; bb < this._caps.maxVertexAttribs; bb++) this.disableAttributeByIndex(bb)
        } else
          for (let bb = 0, Lb = this._vertexAttribArraysEnabled.length; bb < Lb; bb++) bb >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[bb] || this.disableAttributeByIndex(bb)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, fb.g)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, Vb.z)(this._gl)
      }
      attachContextLostEvent(bb) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", bb, !1)
      }
      attachContextRestoredEvent(bb) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", bb, !1)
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
      _canRenderToFramebuffer(bb) {
        const Lb = this._gl;
        for (; Lb.getError() !== Lb.NO_ERROR;);
        let Qb = !0;
        const Yb = Lb.createTexture();
        Lb.bindTexture(Lb.TEXTURE_2D, Yb), Lb.texImage2D(Lb.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(bb), 1, 1, 0, Lb.RGBA, this._getWebGLTextureType(bb), null), Lb.texParameteri(Lb.TEXTURE_2D, Lb.TEXTURE_MIN_FILTER, Lb.NEAREST), Lb.texParameteri(Lb.TEXTURE_2D, Lb.TEXTURE_MAG_FILTER, Lb.NEAREST);
        const Vb = Lb.createFramebuffer();
        Lb.bindFramebuffer(Lb.FRAMEBUFFER, Vb), Lb.framebufferTexture2D(Lb.FRAMEBUFFER, Lb.COLOR_ATTACHMENT0, Lb.TEXTURE_2D, Yb, 0);
        const Hb = Lb.checkFramebufferStatus(Lb.FRAMEBUFFER);
        if (Qb = Qb && Hb === Lb.FRAMEBUFFER_COMPLETE, Qb = Qb && Lb.getError() === Lb.NO_ERROR, Qb && (Lb.clear(Lb.COLOR_BUFFER_BIT), Qb = Qb && Lb.getError() === Lb.NO_ERROR), Qb) {
          Lb.bindFramebuffer(Lb.FRAMEBUFFER, null);
          const bb = Lb.RGBA,
            Yb = Lb.UNSIGNED_BYTE,
            Vb = new Uint8Array(4);
          Lb.readPixels(0, 0, 1, 1, bb, Yb, Vb), Qb = Qb && Lb.getError() === Lb.NO_ERROR
        }
        for (Lb.deleteTexture(Yb), Lb.deleteFramebuffer(Vb), Lb.bindFramebuffer(Lb.FRAMEBUFFER, null); !Qb && Lb.getError() !== Lb.NO_ERROR;);
        return Qb
      }
      _getWebGLTextureType(bb) {
        if (1 === this._webGLVersion) {
          switch (bb) {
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
        switch (bb) {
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
      _getInternalFormat(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = Lb ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (bb) {
          case 0:
            Qb = this._gl.ALPHA;
            break;
          case 1:
            Qb = this._gl.LUMINANCE;
            break;
          case 2:
            Qb = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            Qb = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            Qb = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            Qb = Lb ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            Qb = Lb ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (bb) {
          case 8:
            Qb = this._gl.RED_INTEGER;
            break;
          case 9:
            Qb = this._gl.RG_INTEGER;
            break;
          case 10:
            Qb = this._gl.RGB_INTEGER;
            break;
          case 11:
            Qb = this._gl.RGBA_INTEGER
        }
        return Qb
      }
      _getRGBABufferInternalSizedFormat(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== Lb) switch (Lb) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return Qb ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (bb) {
          case 3:
            switch (Lb) {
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
            switch (Lb) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return Qb ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return Qb ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (Lb) {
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
            switch (Lb) {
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
            switch (Lb) {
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
            switch (Lb) {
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
            switch (Lb) {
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
            switch (Lb) {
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
            switch (Lb) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return Qb ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(bb, Lb, Qb, Yb) {
        let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const fb = Vb ? 4 : 3,
          mb = Vb ? this._gl.RGBA : this._gl.RGB,
          Ab = Qb * Yb * fb;
        if (Sb) {
          if (Sb.length < Ab) return rb.d.Error(`Data buffer is too small to store the read pixels (${Sb.length} should be more than ${Ab})`), Promise.resolve(Sb)
        } else Sb = new Uint8Array(Ab);
        return Hb && this.flushFramebuffer(), this._gl.readPixels(bb, Lb, Qb, Yb, mb, this._gl.UNSIGNED_BYTE, Sb), Promise.resolve(Sb)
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
          const bb = Hb.e._CreateCanvas(1, 1),
            Lb = bb.getContext("webgl") || bb.getContext("experimental-webgl");
          this._IsSupported = null != Lb && !!globalThis.WebGLRenderingContext
        } catch (bb) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const bb = Hb.e._CreateCanvas(1, 1),
            Lb = bb.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || bb.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !Lb
        } catch (bb) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    sb._TempClearColorUint32 = new Uint32Array(4), sb._TempClearColorInt32 = new Int32Array(4), sb._TempClearColorFloat32 = new Float32Array(4), sb.ExceptionList = [{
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
    }], sb._ConcatenateShader = kb.i, sb._IsSupported = null, sb._HasMajorPerformanceCaveat = null
  },
  44391: (bb, Lb, Qb) => {
    var Yb;
    Qb.d(Lb, {
        b: () => Vb
      }),
      function(bb) {
        bb[bb.PointerMove = 0] = "PointerMove", bb[bb.PointerDown = 1] = "PointerDown", bb[bb.PointerUp = 2] = "PointerUp"
      }(Yb || (Yb = {}));
    class Vb {}
    Vb.DOM_DELTA_PIXEL = 0, Vb.DOM_DELTA_LINE = 1, Vb.DOM_DELTA_PAGE = 2
  },
  44384: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      e: () => Hb,
      g: () => Vb
    });
    class Yb {}
    Yb.KEYDOWN = 1, Yb.KEYUP = 2;
    class Vb {
      constructor(bb, Lb) {
        this.type = bb, this.event = Lb
      }
    }
    class Hb extends Vb {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(bb) {
        this.skipOnKeyboardObservable = bb
      }
      constructor(bb, Lb) {
        super(bb, Lb), this.type = bb, this.event = Lb, this.skipOnKeyboardObservable = !1
      }
    }
  },
  44382: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb,
      d: () => Sb,
      f: () => rb
    });
    var Yb = Qb(40628);
    class Vb {}
    Vb.POINTERDOWN = 1, Vb.POINTERUP = 2, Vb.POINTERMOVE = 4, Vb.POINTERWHEEL = 8, Vb.POINTERPICK = 16, Vb.POINTERTAP = 32, Vb.POINTERDOUBLETAP = 64;
    class Hb {
      constructor(bb, Lb) {
        this.type = bb, this.event = Lb
      }
    }
    class Sb extends Hb {
      constructor(bb, Lb, Qb, Vb) {
        super(bb, Lb), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new Yb.i(Qb, Vb)
      }
    }
    class rb extends Hb {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(bb, Lb), this._pickInfo = Qb, this._inputManager = Yb
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  44395: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    class Yb {
      static CompareLightsPriority(bb, Lb) {
        return bb.shadowEnabled !== Lb.shadowEnabled ? (Lb.shadowEnabled ? 1 : 0) - (bb.shadowEnabled ? 1 : 0) : Lb.renderPriority - bb.renderPriority
      }
    }
    Yb.FALLOFF_DEFAULT = 0, Yb.FALLOFF_PHYSICAL = 1, Yb.FALLOFF_GLTF = 2, Yb.FALLOFF_STANDARD = 3, Yb.LIGHTMAP_DEFAULT = 0, Yb.LIGHTMAP_SPECULAR = 1, Yb.LIGHTMAP_SHADOWSONLY = 2, Yb.INTENSITYMODE_AUTOMATIC = 0, Yb.INTENSITYMODE_LUMINOUSPOWER = 1, Yb.INTENSITYMODE_LUMINOUSINTENSITY = 2, Yb.INTENSITYMODE_ILLUMINANCE = 3, Yb.INTENSITYMODE_LUMINANCE = 4, Yb.LIGHTTYPEID_POINTLIGHT = 0, Yb.LIGHTTYPEID_DIRECTIONALLIGHT = 1, Yb.LIGHTTYPEID_SPOTLIGHT = 2, Yb.LIGHTTYPEID_HEMISPHERICLIGHT = 3, Yb.LIGHTTYPEID_RECT_AREALIGHT = 4, Yb.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  44007: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb, Vb = Qb(40655),
      Hb = Qb(44012);
    ! function(bb) {
      bb[bb.Unknown = 0] = "Unknown", bb[bb.Url = 1] = "Url", bb[bb.Temp = 2] = "Temp", bb[bb.Raw = 3] = "Raw", bb[bb.Dynamic = 4] = "Dynamic", bb[bb.RenderTarget = 5] = "RenderTarget", bb[bb.MultiRenderTarget = 6] = "MultiRenderTarget", bb[bb.Cube = 7] = "Cube", bb[bb.CubeRaw = 8] = "CubeRaw", bb[bb.CubePrefiltered = 9] = "CubePrefiltered", bb[bb.Raw3D = 10] = "Raw3D", bb[bb.Raw2DArray = 11] = "Raw2DArray", bb[bb.DepthStencil = 12] = "DepthStencil", bb[bb.CubeRawRGBD = 13] = "CubeRawRGBD", bb[bb.Depth = 14] = "Depth", bb[bb.External = 15] = "External"
    }(Yb || (Yb = {}));
    class Sb extends Hb.e {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(bb) {
        this._useMipMaps = bb
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(bb) {
        this._uniqueId = bb
      }
      MG() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new Vb.c, this.onErrorObservable = new Vb.c, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = bb, this._source = Lb, this._uniqueId = Sb._Counter++, Qb || (this._hardwareTexture = bb._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, bb, Lb, Qb), this.width = bb, this.height = Lb, this.depth = Qb, this.baseWidth = bb, this.baseHeight = Lb, this.baseDepth = Qb, this._size = bb * Lb * Qb
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const bb = this.onRebuildCallback(this),
            Lb = Lb => {
              Lb._swapAndDie(this, !1), this.isReady = bb.isReady
            };
          return void(bb.isAsync ? bb.proxy.then(Lb) : Lb(bb.proxy))
        }
        let bb;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(bb = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (bb => {
              bb._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (bb = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), bb._swapAndDie(this, !1), this._bufferViewArray)
              for (let bb = 0; bb < this._bufferViewArray.length; bb++) {
                const Lb = this._bufferViewArray[bb];
                Lb && this._engine.updateRawTexture(this, Lb, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, bb)
              }
            this.isReady = !0;
            break;
          case 10:
            bb = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), bb._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (bb = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), bb._swapAndDie(this, !1), this._bufferViewArray)
              for (let bb = 0; bb < this._bufferViewArray.length; bb++) {
                const Lb = this._bufferViewArray[bb];
                Lb && this._engine.updateRawTexture2DArray(this, Lb, this.format, this.invertY, this._compression, this.type, bb)
              }
            this.isReady = !0;
            break;
          case 4:
            bb = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), bb._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(bb = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              bb._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            bb = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), bb._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return bb = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (bb => {
              bb && bb._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(bb._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(bb._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), bb._hardwareTexture = this._hardwareTexture, bb._setUniqueId(Sb._Counter++), Lb && (bb._isRGBD = this._isRGBD), this._lodTextureHigh && (bb._lodTextureHigh && bb._lodTextureHigh.dispose(), bb._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (bb._lodTextureMid && bb._lodTextureMid.dispose(), bb._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (bb._lodTextureLow && bb._lodTextureLow.dispose(), bb._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (bb._irradianceTexture && bb._irradianceTexture.dispose(), bb._irradianceTexture = this._irradianceTexture);
        const Qb = this._engine.getLoadedTexturesCache();
        let Yb = Qb.indexOf(this); - 1 !== Yb && Qb.splice(Yb, 1), Yb = Qb.indexOf(bb), -1 === Yb && Qb.push(bb)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    Sb._Counter = 0
  },
  44132: (bb, Lb, Qb) => {
    function Yb(bb) {
      return 13 === bb || 14 === bb || 15 === bb || 16 === bb || 17 === bb || 18 === bb || 19 === bb
    }

    function Vb(bb) {
      return 8 === bb || 9 === bb || 10 === bb || 11 === bb
    }

    function Hb(bb) {
      return 0 === bb || 5 === bb || 7 === bb || 11 === bb
    }

    function Sb(bb) {
      return 13 === bb || 17 === bb || 18 === bb || 19 === bb
    }
    Qb.d(Lb, {
      d: () => Sb,
      h: () => Yb,
      l: () => Vb,
      m: () => Hb
    })
  },
  44012: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    class Yb {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(bb) {
        this._cachedWrapU = bb
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(bb) {
        this._cachedWrapV = bb
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(bb) {
        this._cachedWrapR = bb
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(bb) {
        this._cachedAnisotropicFilteringLevel = bb
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(bb) {
        this._comparisonFunction = bb
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(bb) {
        this._useMipMaps = bb
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = bb, this._cachedWrapV = Lb, this._cachedWrapR = Qb, this._cachedAnisotropicFilteringLevel = Yb, this.samplingMode = Vb, this._comparisonFunction = Hb, this
      }
      compareSampler(bb) {
        return this._cachedWrapU === bb._cachedWrapU && this._cachedWrapV === bb._cachedWrapV && this._cachedWrapR === bb._cachedWrapR && this._cachedAnisotropicFilteringLevel === bb._cachedAnisotropicFilteringLevel && this.samplingMode === bb.samplingMode && this._comparisonFunction === bb._comparisonFunction && this._useMipMaps === bb._useMipMaps
      }
    }
  },
  44315: (bb, Lb, Qb) => {
    function Yb(bb) {
      bb.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    Qb.d(Lb, {
      d: () => Yb
    })
  },
  44101: (bb, Lb, Qb) => {
    function Yb(bb) {
      return void 0 === bb.getPipelineContext
    }
    Qb.d(Lb, {
      c: () => Yb
    })
  },
  44517: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(44076);
    class Vb {
      static GetEffect(bb) {
        return void 0 === bb.getPipelineContext ? bb.effect : bb
      }
      constructor(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = bb.createDrawContext(), Lb && (this.materialContext = bb.createMaterialContext())
      }
      setEffect(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        Qb || this.effect === bb || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = bb, void 0 !== Lb && (this.defines = Lb), Qb && this.drawContext?.reset()
      }
      dispose() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const Lb = this.effect;
          bb ? Lb.dispose() : Yb.d.SetImmediate((() => {
            Lb.MG().onEndFrameObservable.addOnce((() => {
              Lb.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  44036: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Fb,
      e: () => Xb,
      i: () => mb,
      l: () => Ab
    });
    var Yb = Qb(44044),
      Vb = Qb(44052),
      Hb = Qb(44028),
      Sb = Qb(42366),
      rb = Qb(44070),
      fb = Qb(44060);

    function mb(bb, Lb) {
      return (0, Vb.C)(Lb).cachedPipelines[bb]
    }

    function Ab(bb) {
      const Lb = bb._name,
        Qb = bb.context;
      if (Lb && Qb) {
        const bb = (0, Vb.C)(Qb),
          Yb = bb.cachedPipelines[Lb];
        Yb?.dispose(), delete bb.cachedPipelines[Lb]
      }
    }

    function Fb(bb, Lb, Qb, Vb, Hb, Sb, fb) {
      let mb, Ab;
      const Fb = (0, Yb.g)() ? Sb?.getHostDocument() : null;
      mb = "string" === typeof Lb ? Lb : "string" === typeof Lb.vertexSource ? "source:" + Lb.vertexSource : "string" === typeof Lb.vertexElement ? Fb?.getElementById(Lb.vertexElement) || Lb.vertexElement : Lb.vertex || Lb, Ab = "string" === typeof Lb ? Lb : "string" === typeof Lb.fragmentSource ? "source:" + Lb.fragmentSource : "string" === typeof Lb.fragmentElement ? Fb?.getElementById(Lb.fragmentElement) || Lb.fragmentElement : Lb.fragment || Lb;
      const Xb = [void 0, void 0],
        Gb = () => {
          if (Xb[0] && Xb[1]) {
            const [Yb, mb] = Xb;
            (0, rb.f)(bb), (0, rb.l)(Yb, bb, ((Yb, Ab) => {
              fb && (fb._vertexSourceCodeBeforeMigration = Ab), Qb && (Yb = Qb("vertex", Yb)), bb.isFragment = !0, (0, rb.l)(mb, bb, ((Sb, mb) => {
                fb && (fb._fragmentSourceCodeBeforeMigration = mb), Qb && (Sb = Qb("fragment", Sb));
                const Ab = (0, rb.c)(Yb, Sb, bb);
                bb = null;
                const Fb = function(bb, Lb, Qb, Yb) {
                  if (Qb) {
                    return {
                      vertexSourceCode: (1 === Yb ? "//" : "") + "#define SHADER_NAME vertex:" + (Qb.vertexElement || Qb.vertex || Qb.spectorName || Qb) + "\n" + bb,
                      fragmentSourceCode: (1 === Yb ? "//" : "") + "#define SHADER_NAME fragment:" + (Qb.fragmentElement || Qb.fragment || Qb.spectorName || Qb) + "\n" + Lb
                    }
                  }
                  return {
                    vertexSourceCode: bb,
                    fragmentSourceCode: Lb
                  }
                }(Ab.vertexCode, Ab.fragmentCode, Lb, Hb);
                Vb?.(Fb.vertexSourceCode, Fb.fragmentSourceCode)
              }), Sb)
            }), Sb)
          }
        };
      wb(mb, "Vertex", "", (bb => {
        fb && (fb._rawVertexSourceCode = bb), Xb[0] = bb, Gb()
      }), Hb), wb(Ab, "Fragment", "Pixel", (bb => {
        fb && (fb._rawFragmentSourceCode = bb), Xb[1] = bb, Gb()
      }), Hb)
    }

    function wb(bb, Lb, Qb, Vb, Sb, rb) {
      if ("undefined" !== typeof HTMLElement && bb instanceof HTMLElement) {
        return void Vb((0, Yb.d)(bb))
      }
      if ("source:" === bb.substring(0, 7)) return void Vb(bb.substring(7));
      if ("base64:" === bb.substring(0, 7)) {
        return void Vb(window.atob(bb.substring(7)))
      }
      const mb = Hb.e.GetShadersStore(Sb);
      if (mb[bb + Lb + "Shader"]) return void Vb(mb[bb + Lb + "Shader"]);
      if (Qb && mb[bb + Qb + "Shader"]) return void Vb(mb[bb + Qb + "Shader"]);
      let Ab;
      if (Ab = "." === bb[0] || "/" === bb[0] || bb.indexOf("http") > -1 ? bb : Hb.e.GetShadersRepository(Sb) + bb, !(rb = rb || fb.q)) throw new Error("loadFileInjection is not defined");
      rb(Ab + "." + Lb.toLowerCase() + ".fx", Vb)
    }
    const Xb = (bb, Lb, Qb, Yb) => {
      try {
        const Hb = bb.context ? (0, Vb.C)(bb.context) : null;
        Hb && (Hb.disableParallelShaderCompile = bb.disableParallelCompilation);
        const Sb = bb.existingPipelineContext || Lb(bb.shaderProcessingContext);
        return Sb._name = bb.name, bb.name && Hb && (Hb.cachedPipelines[bb.name] = Sb), Qb(Sb, bb.vertex, bb.fragment, !!bb.createAsRaw, "", "", bb.rebuildRebind, bb.defines, bb.transformFeedbackVaryings, "", (() => {
          Yb(Sb, (() => {
            bb.onRenderingStateCompiled?.(Sb)
          }))
        })), Sb
      } catch (Hb) {
        throw Sb.d.Error("Error compiling effect"), Hb
      }
    }
  },
  44023: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb
    });
    var Yb = Qb(40655),
      Vb = Qb(42366),
      Hb = Qb(44028),
      Sb = Qb(44036),
      rb = Qb(44076);
    class fb {
      static get ShadersRepository() {
        return Hb.e.ShadersRepository
      }
      static set ShadersRepository(bb) {
        Hb.e.ShadersRepository = bb
      }
      get nC() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new Yb.c), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(bb, Lb, Qb) {
        let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Hb = arguments.length > 4 ? arguments[4] : void 0,
          rb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          mb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Ab = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Fb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          wb = arguments.length > 9 ? arguments[9] : void 0,
          Xb = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          Gb = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          Tb = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new Yb.c, this.onErrorObservable = new Yb.c, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = bb, this._key = Xb;
        const kb = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let ib;
        if (Lb.attributes) {
          const bb = Lb;
          if (this._engine = Qb, this._attributesNames = bb.attributes, this._uniformsNames = bb.uniformsNames.concat(bb.samplers), this._samplerList = bb.samplers.slice(), this.defines = bb.defines, this.onError = bb.onError, this.onCompiled = bb.onCompiled, this._fallbacks = bb.fallbacks, this._indexParameters = bb.indexParameters, this._transformFeedbackVaryings = bb.transformFeedbackVaryings || null, this._multiTarget = !!bb.multiTarget, this._shaderLanguage = bb.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!bb.disableParallelShaderCompilation, bb.uniformBuffersNames) {
            this._uniformBuffersNamesList = bb.uniformBuffersNames.slice();
            for (let Lb = 0; Lb < bb.uniformBuffersNames.length; Lb++) this._uniformBuffersNames[bb.uniformBuffersNames[Lb]] = Lb
          }
          this._processFinalCode = bb.processFinalCode ?? null, this._processCodeAfterIncludes = bb.processCodeAfterIncludes ?? void 0, Tb = bb.extraInitializationsAsync, ib = bb.existingPipelineContext
        } else this._engine = Hb, this.defines = null == rb ? "" : rb, this._uniformsNames = Qb.concat(Vb), this._samplerList = Vb ? Vb.slice() : [], this._attributesNames = Lb, this._uniformBuffersNamesList = [], this._shaderLanguage = Gb, this.onError = Fb, this.onCompiled = Ab, this._indexParameters = wb, this._fallbacks = mb;
        "WEBGL2" === this._engine.shaderPlatformName && (ib = (0, Sb.i)(kb, this._engine._gl) ?? ib), this._attributeLocationByName = {}, this.uniqueId = fb._UniqueIdSeed++, ib ? (this._pipelineContext = ib, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, Tb).catch((bb => {
          const Lb = bb?.message ?? String(bb),
            Qb = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Lb}`);
          bb && "string" === typeof bb.stack && (Qb.stack = `${Qb.message}\nCaused by: ${bb.stack}`), this._processCompilationErrors(Qb)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.nC || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        Yb && await Yb(), this._processingContext = Qb || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const Vb = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: bb ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: Hb.e.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: Hb.e.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          Irb: this._engine.Irb,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, Sb.b)(Vb, this.name, this._processFinalCode, ((bb, Qb) => {
          this._vertexSourceCode = bb, this._fragmentSourceCode = Qb, this._prepareEffect(Lb)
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
        return !!this._engine.nC || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      MG() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(bb) {
        return this._attributes[bb]
      }
      getAttributeLocationByName(bb) {
        return this._attributeLocationByName[bb]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(bb) {
        return this._uniformsNames.indexOf(bb)
      }
      getUniform(bb) {
        return this._uniforms[bb]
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
        return await new Promise((bb => {
          this.executeWhenCompiled(bb)
        }))
      }
      executeWhenCompiled(bb) {
        this.isReady() ? bb(this) : (this.onCompileObservable.add((Lb => {
          bb(Lb)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(bb) {
        (0, rb.f)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (Lb => {
          this._processCompilationErrors(Lb, bb)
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
            Irb: this._engine.Irb,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(bb, Lb, Qb, Yb) {
        this._isReady = !1, this._vertexSourceCodeOverride = bb, this._fragmentSourceCodeOverride = Lb, this.onError = (bb, Lb) => {
          Yb && Yb(Lb)
        }, this.onCompiled = () => {
          const bb = this.MG().scenes;
          if (bb)
            for (let Lb = 0; Lb < bb.length; Lb++) bb[Lb].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(Qb)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(bb) {
        if (this._pipelineContext = bb, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let Lb = 0; Lb < this._attributesNames.length; Lb++) {
            const bb = this._attributesNames[Lb];
            this._attributeLocationByName[bb] = this._attributes[Lb]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), fb.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = this._pipelineContext;
        this._isReady = !1;
        try {
          const Qb = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            Yb = Qb ? null : this.defines,
            Vb = Qb ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            Hb = Qb ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            rb = this._engine;
          this._pipelineContext = (0, Sb.e)({
            existingPipelineContext: bb ? Lb : null,
            vertex: Vb,
            fragment: Hb,
            context: "WEBGL2" === rb.shaderPlatformName || "WEBGL1" === rb.shaderPlatformName ? rb._gl : void 0,
            rebuildRebind: (bb, Lb, Qb, Yb) => this._rebuildProgram(bb, Lb, Qb, Yb),
            defines: Yb,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: Qb,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: Qb => {
              Lb && !bb && this._engine._deletePipelineContext(Lb), Qb && this._onRenderingStateCompiled(Qb)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(Lb)
        } catch (Qb) {
          this._processCompilationErrors(Qb, Lb)
        }
      }
      _getShaderCodeAndErrorLine(bb, Lb, Qb) {
        const Yb = Qb ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let Vb = null;
        if (Lb && bb) {
          const Hb = Lb.match(Yb);
          if (Hb && 2 === Hb.length) {
            const Lb = parseInt(Hb[1]),
              Yb = bb.split("\n", -1);
            Yb.length >= Lb && (Vb = `Offending line [${Lb}] in ${Qb?"fragment":"vertex"} code: ${Yb[Lb-1]}`)
          }
        }
        return [bb, Vb]
      }
      _processCompilationErrors(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof bb?.stack ? bb.stack : bb?.message ?? String(bb);
        const Qb = this._attributesNames,
          Yb = this._fallbacks;
        if (Vb.d.Error("Unable to compile effect:"), Vb.d.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), Vb.d.Error(`Attributes: ${Qb.join(" ")}`), Vb.d.Error("Defines:\n" + this.defines), fb.LogShaderCodeOnCompilationError) {
          let bb, Lb = null,
            Qb = null;
          this._pipelineContext?._getVertexShaderCode() && ([bb, Lb] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), bb && (Vb.d.Error("Vertex code:"), Vb.d.Error(bb))), this._pipelineContext?._getFragmentShaderCode() && ([bb, Qb] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), bb && (Vb.d.Error("Fragment code:"), Vb.d.Error(bb))), Lb && Vb.d.Error(Lb), Qb && Vb.d.Error(Qb)
        }
        Vb.d.Error("Error: " + this._compilationError);
        const Hb = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        Lb && (this._pipelineContext = Lb, this._isReady = !0, Hb()), Yb ? (this._pipelineContext = null, Yb.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, Vb.d.Error("Trying next fallback."), this.defines = Yb.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, Hb(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, Lb || Hb())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(bb, Lb) {
        this._engine._bindTexture(this._samplers[bb], Lb, bb)
      }
      setTexture(bb, Lb) {
        this._engine.setTexture(this._samplers[bb], this._uniforms[bb], Lb, bb)
      }
      setTextureArray(bb, Lb) {
        const Qb = bb + "Ex";
        if (-1 === this._samplerList.indexOf(Qb + "0")) {
          const Yb = this._samplerList.indexOf(bb);
          for (let bb = 1; bb < Lb.length; bb++) {
            const Lb = Qb + (bb - 1).toString();
            this._samplerList.splice(Yb + bb, 0, Lb)
          }
          let Vb = 0;
          for (const bb of this._samplerList) this._samplers[bb] = Vb, Vb += 1
        }
        this._engine.setTextureArray(this._samplers[bb], this._uniforms[bb], Lb, bb)
      }
      bindUniformBuffer(bb, Lb) {
        const Qb = this._uniformBuffersNames[Lb];
        void 0 === Qb || fb._BaseCache[Qb] === bb && this._engine._features.useUBOBindingCache || (fb._BaseCache[Qb] = bb, this._engine.bindUniformBufferBase(bb, Qb, Lb))
      }
      bindUniformBlock(bb, Lb) {
        this._engine.bindUniformBlock(this._pipelineContext, bb, Lb)
      }
      setInt(bb, Lb) {
        return this._pipelineContext.setInt(bb, Lb), this
      }
      setInt2(bb, Lb, Qb) {
        return this._pipelineContext.setInt2(bb, Lb, Qb), this
      }
      setInt3(bb, Lb, Qb, Yb) {
        return this._pipelineContext.setInt3(bb, Lb, Qb, Yb), this
      }
      setInt4(bb, Lb, Qb, Yb, Vb) {
        return this._pipelineContext.setInt4(bb, Lb, Qb, Yb, Vb), this
      }
      setIntArray(bb, Lb) {
        return this._pipelineContext.setIntArray(bb, Lb), this
      }
      setIntArray2(bb, Lb) {
        return this._pipelineContext.setIntArray2(bb, Lb), this
      }
      setIntArray3(bb, Lb) {
        return this._pipelineContext.setIntArray3(bb, Lb), this
      }
      setIntArray4(bb, Lb) {
        return this._pipelineContext.setIntArray4(bb, Lb), this
      }
      setUInt(bb, Lb) {
        return this._pipelineContext.setUInt(bb, Lb), this
      }
      setUInt2(bb, Lb, Qb) {
        return this._pipelineContext.setUInt2(bb, Lb, Qb), this
      }
      setUInt3(bb, Lb, Qb, Yb) {
        return this._pipelineContext.setUInt3(bb, Lb, Qb, Yb), this
      }
      setUInt4(bb, Lb, Qb, Yb, Vb) {
        return this._pipelineContext.setUInt4(bb, Lb, Qb, Yb, Vb), this
      }
      setUIntArray(bb, Lb) {
        return this._pipelineContext.setUIntArray(bb, Lb), this
      }
      setUIntArray2(bb, Lb) {
        return this._pipelineContext.setUIntArray2(bb, Lb), this
      }
      setUIntArray3(bb, Lb) {
        return this._pipelineContext.setUIntArray3(bb, Lb), this
      }
      setUIntArray4(bb, Lb) {
        return this._pipelineContext.setUIntArray4(bb, Lb), this
      }
      setFloatArray(bb, Lb) {
        return this._pipelineContext.setArray(bb, Lb), this
      }
      setFloatArray2(bb, Lb) {
        return this._pipelineContext.setArray2(bb, Lb), this
      }
      setFloatArray3(bb, Lb) {
        return this._pipelineContext.setArray3(bb, Lb), this
      }
      setFloatArray4(bb, Lb) {
        return this._pipelineContext.setArray4(bb, Lb), this
      }
      setArray(bb, Lb) {
        return this._pipelineContext.setArray(bb, Lb), this
      }
      setArray2(bb, Lb) {
        return this._pipelineContext.setArray2(bb, Lb), this
      }
      setArray3(bb, Lb) {
        return this._pipelineContext.setArray3(bb, Lb), this
      }
      setArray4(bb, Lb) {
        return this._pipelineContext.setArray4(bb, Lb), this
      }
      setMatrices(bb, Lb) {
        return this._pipelineContext.setMatrices(bb, Lb), this
      }
      setMatrix(bb, Lb) {
        return this._pipelineContext.setMatrix(bb, Lb), this
      }
      setMatrix3x3(bb, Lb) {
        return this._pipelineContext.setMatrix3x3(bb, Lb), this
      }
      setMatrix2x2(bb, Lb) {
        return this._pipelineContext.setMatrix2x2(bb, Lb), this
      }
      setFloat(bb, Lb) {
        return this._pipelineContext.setFloat(bb, Lb), this
      }
      setBool(bb, Lb) {
        return this._pipelineContext.setInt(bb, Lb ? 1 : 0), this
      }
      setVector2(bb, Lb) {
        return this._pipelineContext.setVector2(bb, Lb), this
      }
      setFloat2(bb, Lb, Qb) {
        return this._pipelineContext.setFloat2(bb, Lb, Qb), this
      }
      setVector3(bb, Lb) {
        return this._pipelineContext.setVector3(bb, Lb), this
      }
      setFloat3(bb, Lb, Qb, Yb) {
        return this._pipelineContext.setFloat3(bb, Lb, Qb, Yb), this
      }
      setVector4(bb, Lb) {
        return this._pipelineContext.setVector4(bb, Lb), this
      }
      setQuaternion(bb, Lb) {
        return this._pipelineContext.setQuaternion(bb, Lb), this
      }
      setFloat4(bb, Lb, Qb, Yb, Vb) {
        return this._pipelineContext.setFloat4(bb, Lb, Qb, Yb, Vb), this
      }
      setColor3(bb, Lb) {
        return this._pipelineContext.setColor3(bb, Lb), this
      }
      setColor4(bb, Lb, Qb) {
        return this._pipelineContext.setColor4(bb, Lb, Qb), this
      }
      setDirectColor4(bb, Lb) {
        return this._pipelineContext.setDirectColor4(bb, Lb), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (fb.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Sb.l)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        Lb && (Hb.e.GetShadersStore(Yb)[`${bb}PixelShader`] = Lb), Qb && (Hb.e.GetShadersStore(Yb)[`${bb}VertexShader`] = Qb)
      }
      static ResetCache() {
        fb._BaseCache = {}
      }
    }
    fb.LogShaderCodeOnCompilationError = !0, fb.PersistentMode = !1, fb.AutomaticallyClearCodeCache = !1, fb._UniqueIdSeed = 0, fb._BaseCache = {}, fb.ShadersStore = Hb.e.ShadersStore, fb.IncludesShadersStore = Hb.e.IncludesShadersStore
  },
  44354: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      d: () => zb,
      g: () => xb
    });
    var Yb = Qb(44023),
      Vb = Qb(40628),
      Hb = Qb(40665),
      Sb = Qb(44326);
    const rb = new Vb.c,
      fb = new Vb.c,
      mb = new Vb.c,
      Ab = {
        N_: () => {},
        eyeAtCamera: !0
      };

    function Fb(bb, Lb, Qb) {
      const Yb = Qb.hrb(),
        Vb = Lb.hrb();
      for (let Hb = 0; Hb < 16; Hb++) Yb[Hb] = Vb[Hb];
      return Yb[12] -= bb.x, Yb[13] -= bb.y, Yb[14] -= bb.z, Qb.markAsUpdated(), Qb
    }

    function wb(bb, Lb, Qb) {
      return (0, Hb.f)(Lb, fb), Fb(bb, fb, mb), (0, Hb.f)(mb, Qb), Qb
    }

    function Xb(bb, Lb, Qb) {
      if (!Ab.eyeAtCamera) return wb(bb, Lb, Qb);
      const Yb = Qb.hrb(),
        Vb = Lb.hrb();
      for (let Hb = 0; Hb < 16; Hb++) Yb[Hb] = Vb[Hb];
      return Yb[12] = 0, Yb[13] = 0, Yb[14] = 0, Qb.markAsUpdated(), Qb
    }

    function Gb(bb, Lb, Qb, Yb) {
      return (0, Hb.m)(Xb(bb, Lb, Yb), Qb, Yb), Yb
    }

    function Tb(bb, Lb, Qb, Yb) {
      return (0, Hb.f)(Qb, fb), (0, Hb.m)(Lb, fb, mb), Fb(bb, mb, fb), Xb(bb, Qb, mb), (0, Hb.m)(fb, mb, Yb), Yb
    }

    function kb(bb, Lb, Qb, Yb, Vb, Sb) {
      return (0, Hb.f)(Qb, fb), (0, Hb.m)(Lb, fb, mb), Fb(bb, mb, fb), Gb(bb, Yb, Vb, mb), (0, Hb.m)(fb, mb, Sb), Sb
    }

    function ib(bb, Lb) {
      const Qb = Ab.N_();
      if (!Qb || rb === Lb) return Lb;
      rb.updateFlag = Lb.updateFlag;
      const Yb = Qb.floatingOriginOffset;
      switch (bb) {
        case "world":
          return Fb(Yb, Lb, rb);
        case "view":
          return Xb(Yb, Lb, rb);
        case "worldView":
          return Tb(Yb, Lb, Qb.getViewMatrix(), rb);
        case "viewProjection":
          return Gb(Yb, Qb.getViewMatrix(), Qb.getProjectionMatrix(), rb);
        case "worldViewProjection":
          return kb(Yb, Lb, Qb.getTransformMatrix(), Qb.getViewMatrix(), Qb.getProjectionMatrix(), rb);
        default:
          if (bb.startsWith("u_")) {
            const Vb = bb.toLowerCase();
            if (Vb.startsWith("u_worldviewprojection")) return kb(Yb, Lb, Qb.getTransformMatrix(), Qb.getViewMatrix(), Qb.getProjectionMatrix(), rb);
            if (Vb.startsWith("u_viewprojection")) return Gb(Yb, Qb.getViewMatrix(), Qb.getProjectionMatrix(), rb);
            if (Vb.startsWith("u_worldview")) return Tb(Yb, Lb, Qb.getViewMatrix(), rb);
            if (Vb.startsWith("u_world")) return Fb(Yb, Lb, rb);
            if (Vb.startsWith("u_view")) return Xb(Yb, Lb, rb)
          }
          return Lb
      }
    }
    const ab = Sb.b,
      lb = Yb.b,
      Nb = ab.prototype._updateMatrixForUniform,
      sb = Yb.b.prototype.setMatrix;

    function xb() {
      Yb.b.prototype.setMatrix = sb, lb._setMatrixOverride = void 0, ab.prototype._updateMatrixForUniform = Nb, ab.prototype._updateMatrixForUniformOverride = void 0
    }

    function zb() {
      lb.prototype._setMatrixOverride = sb, lb.prototype.setMatrix = function(bb, Lb) {
        return this._setMatrixOverride(bb, ib(bb, Lb)), this
      }, ab.prototype._updateMatrixForUniformOverride = Nb, ab.prototype._updateMatrixForUniform = function(bb, Lb) {
        this._updateMatrixForUniformOverride(bb, ib(bb, Lb))
      }
    }
  },
  44317: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      c: () => Vb
    });
    var Yb = Qb(44315);

    function Vb(bb, Lb) {
      Lb.WHITEBALANCE && bb.push("whiteBalanceMatrix"), Lb.EXPOSURE && bb.push("exposureLinear"), Lb.CONTRAST && bb.push("contrast"), Lb.COLORGRADING && bb.push("colorTransformSettings"), (Lb.VIGNETTE || Lb.DITHER) && bb.push("vInverseScreenSize"), Lb.VIGNETTE && (bb.push("vignetteSettings1"), bb.push("vignetteSettings2")), Lb.COLORCURVES && (0, Yb.d)(bb), Lb.DITHER && bb.push("ditherIntensity")
    }

    function Hb(bb, Lb) {
      Lb.COLORGRADING && bb.push("txColorTransform")
    }
  },
  44312: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Kb,
      g: () => ob
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(40655),
      Sb = Qb(40749),
      rb = Qb(40659),
      fb = Qb(40628);
    const mb = [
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
      Ab = 1e6 / mb[mb.length - 1][0],
      Fb = 150;

    function wb(bb, Lb) {
      const Qb = Number.isNaN(bb) ? Ab : Math.max(bb, Ab),
        Yb = (0, rb.Clamp)(1e6 / Qb, mb[0][0], mb[mb.length - 1][0]);
      let Vb = 0,
        Hb = mb.length - 1;
      for (; Hb - Vb > 1;) {
        const bb = Vb + Hb >> 1;
        mb[bb][0] <= Yb ? Vb = bb : Hb = bb
      }
      const Sb = Vb,
        [wb, Xb, Gb, Tb] = mb[Sb],
        [kb, ib, ab, lb] = mb[Sb + 1],
        Nb = (Yb - wb) / (kb - wb),
        sb = fb.i.Lerp(new fb.i(Xb, Gb), new fb.i(ib, ab), Nb),
        xb = fb.i.Normalize(new fb.i(1, Tb)),
        zb = fb.i.Normalize(new fb.i(1, lb)),
        Pb = fb.i.Normalize(fb.i.Lerp(xb, zb, Nb)),
        gb = (0, rb.Clamp)(Lb, -150, Fb);
      sb.EAb(Pb.scale(gb / 3e3));
      const Jb = 2 * sb.x - 8 * sb.y + 4,
        eb = 3 * sb.x / Jb,
        Kb = 2 * sb.y / Jb;
      return new fb.l(eb / Kb, 1, (1 - eb - Kb) / Kb)
    }
    const Xb = fb.c.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      Gb = fb.c.Invert(Xb);

    function Tb(bb, Lb) {
      const Qb = Lb > 0 ? bb / Lb : 10;
      return (0, rb.Clamp)(Qb, .1, 10)
    }

    function kb(bb, Lb) {
      const Qb = fb.l.TransformNormal(bb, Xb),
        Yb = fb.l.TransformNormal(Lb, Xb),
        Vb = fb.c.FromArray([Tb(Yb.x, Qb.x), 0, 0, 0, 0, Tb(Yb.y, Qb.y), 0, 0, 0, 0, Tb(Yb.z, Qb.z), 0, 0, 0, 0, 1]);
      return Xb.multiply(Vb).multiply(Gb)
    }
    const ib = new fb.l(.95047, 1, 1.08883),
      ab = fb.c.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(kb(ib, wb(6500, 0))),
      lb = fb.c.Invert(ab),
      Nb = fb.l.TransformNormal(new fb.l(1, 1, 1), ab);
    var sb = Qb(44202),
      xb = Qb(44315);
    let zb = (() => {
      var bb;
      let Lb, Qb, Hb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb = [],
        ib = [],
        ab = [],
        lb = [],
        Nb = [],
        zb = [],
        Pb = [],
        gb = [],
        Jb = [],
        eb = [],
        Kb = [],
        pb = [],
        Mb = [],
        ob = [],
        jb = [],
        Ib = [],
        Eb = [],
        Ob = [],
        Bb = [],
        hb = [],
        tb = [],
        Cb = [],
        qb = [],
        ub = [];
      return bb = class {
        constructor() {
          this._dirty = !0, this._tempColor = new Sb.e(0, 0, 0, 0), this._globalCurve = new Sb.e(0, 0, 0, 0), this._highlightsCurve = new Sb.e(0, 0, 0, 0), this._midtonesCurve = new Sb.e(0, 0, 0, 0), this._shadowsCurve = new Sb.e(0, 0, 0, 0), this._positiveCurve = new Sb.e(0, 0, 0, 0), this._negativeCurve = new Sb.e(0, 0, 0, 0), this._globalHue = (0, Yb.l)(this, kb, 30), this._globalDensity = ((0, Yb.l)(this, ib), (0, Yb.l)(this, ab, 0)), this._globalSaturation = ((0, Yb.l)(this, lb), (0, Yb.l)(this, Nb, 0)), this._globalExposure = ((0, Yb.l)(this, zb), (0, Yb.l)(this, Pb, 0)), this._highlightsHue = ((0, Yb.l)(this, gb), (0, Yb.l)(this, Jb, 30)), this._highlightsDensity = ((0, Yb.l)(this, eb), (0, Yb.l)(this, Kb, 0)), this._highlightsSaturation = ((0, Yb.l)(this, pb), (0, Yb.l)(this, Mb, 0)), this._highlightsExposure = ((0, Yb.l)(this, ob), (0, Yb.l)(this, jb, 0)), this._midtonesHue = ((0, Yb.l)(this, Ib), (0, Yb.l)(this, Eb, 30)), this._midtonesDensity = ((0, Yb.l)(this, Ob), (0, Yb.l)(this, Bb, 0)), this._midtonesSaturation = ((0, Yb.l)(this, hb), (0, Yb.l)(this, tb, 0)), this._midtonesExposure = ((0, Yb.l)(this, Cb), (0, Yb.l)(this, qb, 0)), this._shadowsHue = ((0, Yb.l)(this, ub), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(bb) {
          this._globalHue = bb, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(bb) {
          this._globalDensity = bb, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(bb) {
          this._globalSaturation = bb, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(bb) {
          this._globalExposure = bb, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(bb) {
          this._highlightsHue = bb, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(bb) {
          this._highlightsDensity = bb, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(bb) {
          this._highlightsSaturation = bb, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(bb) {
          this._highlightsExposure = bb, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(bb) {
          this._midtonesHue = bb, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(bb) {
          this._midtonesDensity = bb, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(bb) {
          this._midtonesSaturation = bb, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(bb) {
          this._midtonesExposure = bb, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(bb) {
          this._shadowsHue = bb, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(bb) {
          this._shadowsDensity = bb, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(bb) {
          this._shadowsSaturation = bb, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(bb) {
          this._shadowsExposure = bb, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(Lb, Qb, Yb, Vb, Hb) {
          null != Lb && (Lb = bb._Clamp(Lb, 0, 360), Qb = bb._Clamp(Qb, -100, 100), Yb = bb._Clamp(Yb, -100, 100), Vb = bb._Clamp(Vb, -100, 100), Qb = bb._ApplyColorGradingSliderNonlinear(Qb), Qb *= .5, Vb = bb._ApplyColorGradingSliderNonlinear(Vb), Qb < 0 && (Qb *= -1, Lb = (Lb + 180) % 360), bb._FromHSBToRef(Lb, Qb, 50 + .25 * Vb, Hb), Hb.scaleToRef(2, Hb), Hb.a = 1 + .01 * Yb)
        }
        static _ApplyColorGradingSliderNonlinear(bb) {
          bb /= 100;
          let Lb = Math.abs(bb);
          return Lb = Math.pow(Lb, 2), bb < 0 && (Lb *= -1), Lb *= 100, Lb
        }
        static _FromHSBToRef(Lb, Qb, Yb, Vb) {
          let Hb = bb._Clamp(Lb, 0, 360);
          const Sb = bb._Clamp(Qb / 100, 0, 1),
            rb = bb._Clamp(Yb / 100, 0, 1);
          if (0 === Sb) Vb.r = rb, Vb.g = rb, Vb.b = rb;
          else {
            Hb /= 60;
            const bb = Math.floor(Hb),
              Lb = Hb - bb,
              Qb = rb * (1 - Sb),
              Yb = rb * (1 - Sb * Lb),
              fb = rb * (1 - Sb * (1 - Lb));
            switch (bb) {
              case 0:
                Vb.r = rb, Vb.g = fb, Vb.b = Qb;
                break;
              case 1:
                Vb.r = Yb, Vb.g = rb, Vb.b = Qb;
                break;
              case 2:
                Vb.r = Qb, Vb.g = rb, Vb.b = fb;
                break;
              case 3:
                Vb.r = Qb, Vb.g = Yb, Vb.b = rb;
                break;
              case 4:
                Vb.r = fb, Vb.g = Qb, Vb.b = rb;
                break;
              default:
                Vb.r = rb, Vb.g = Qb, Vb.b = Yb
            }
          }
          Vb.a = 1
        }
        static _Clamp(bb, Lb, Qb) {
          return Math.min(Math.max(bb, Lb), Qb)
        }
        clone() {
          return sb.b.Clone((() => new bb), this)
        }
        serialize() {
          return sb.b.Serialize(this)
        }
        _bind(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), bb && (bb.setFloat4(Lb, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), bb.setFloat4(Qb, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), bb.setFloat4(Yb, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const Sb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Hb = [(0, Vb.E)()], rb = [(0, Vb.E)()], fb = [(0, Vb.E)()], mb = [(0, Vb.E)()], Ab = [(0, Vb.E)()], Fb = [(0, Vb.E)()], wb = [(0, Vb.E)()], Xb = [(0, Vb.E)()], Gb = [(0, Vb.E)()], Tb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: bb => "_globalHue" in bb,
            get: bb => bb._globalHue,
            set: (bb, Lb) => {
              bb._globalHue = Lb
            }
          },
          metadata: Sb
        }, kb, ib), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "_globalDensity" in bb,
            get: bb => bb._globalDensity,
            set: (bb, Lb) => {
              bb._globalDensity = Lb
            }
          },
          metadata: Sb
        }, ab, lb), (0, Yb.i)(null, null, Hb, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: bb => "_globalSaturation" in bb,
            get: bb => bb._globalSaturation,
            set: (bb, Lb) => {
              bb._globalSaturation = Lb
            }
          },
          metadata: Sb
        }, Nb, zb), (0, Yb.i)(null, null, rb, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: bb => "_globalExposure" in bb,
            get: bb => bb._globalExposure,
            set: (bb, Lb) => {
              bb._globalExposure = Lb
            }
          },
          metadata: Sb
        }, Pb, gb), (0, Yb.i)(null, null, fb, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: bb => "_highlightsHue" in bb,
            get: bb => bb._highlightsHue,
            set: (bb, Lb) => {
              bb._highlightsHue = Lb
            }
          },
          metadata: Sb
        }, Jb, eb), (0, Yb.i)(null, null, mb, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "_highlightsDensity" in bb,
            get: bb => bb._highlightsDensity,
            set: (bb, Lb) => {
              bb._highlightsDensity = Lb
            }
          },
          metadata: Sb
        }, Kb, pb), (0, Yb.i)(null, null, Ab, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: bb => "_highlightsSaturation" in bb,
            get: bb => bb._highlightsSaturation,
            set: (bb, Lb) => {
              bb._highlightsSaturation = Lb
            }
          },
          metadata: Sb
        }, Mb, ob), (0, Yb.i)(null, null, Fb, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: bb => "_highlightsExposure" in bb,
            get: bb => bb._highlightsExposure,
            set: (bb, Lb) => {
              bb._highlightsExposure = Lb
            }
          },
          metadata: Sb
        }, jb, Ib), (0, Yb.i)(null, null, wb, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: bb => "_midtonesHue" in bb,
            get: bb => bb._midtonesHue,
            set: (bb, Lb) => {
              bb._midtonesHue = Lb
            }
          },
          metadata: Sb
        }, Eb, Ob), (0, Yb.i)(null, null, Xb, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "_midtonesDensity" in bb,
            get: bb => bb._midtonesDensity,
            set: (bb, Lb) => {
              bb._midtonesDensity = Lb
            }
          },
          metadata: Sb
        }, Bb, hb), (0, Yb.i)(null, null, Gb, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: bb => "_midtonesSaturation" in bb,
            get: bb => bb._midtonesSaturation,
            set: (bb, Lb) => {
              bb._midtonesSaturation = Lb
            }
          },
          metadata: Sb
        }, tb, Cb), (0, Yb.i)(null, null, Tb, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: bb => "_midtonesExposure" in bb,
            get: bb => bb._midtonesExposure,
            set: (bb, Lb) => {
              bb._midtonesExposure = Lb
            }
          },
          metadata: Sb
        }, qb, ub), Sb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sb
        })
      })(), bb.PrepareUniforms = xb.d, bb
    })();

    function Pb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      bb._bind(Lb, Qb, Yb, Vb)
    }
    var gb = Qb(44115),
      Jb = Qb(44317),
      eb = Qb(40674);
    let Kb = (() => {
        var bb;
        let Lb, Qb, mb, Xb, Gb, Tb, ib, xb, eb, Kb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb, ub, cb, yb, Wb, Db, Ub, Zb = [],
          nb = [],
          vb = [],
          Rb = [],
          db = [],
          bL = [],
          LL = [],
          QL = [],
          YL = [],
          VL = [],
          HL = [],
          SL = [],
          rL = [],
          fL = [],
          mL = [],
          AL = [],
          FL = [],
          wL = [],
          XL = [],
          GL = [],
          TL = [],
          kL = [],
          iL = [],
          aL = [],
          lL = [],
          NL = [],
          sL = [],
          xL = [],
          zL = [],
          PL = [],
          gL = [],
          JL = [],
          eL = [],
          KL = [],
          pL = [],
          ML = [],
          oL = [],
          jL = [],
          IL = [],
          EL = [],
          OL = [],
          BL = [],
          hL = [],
          tL = [],
          CL = [],
          qL = [],
          uL = [],
          cL = [],
          yL = [],
          WL = [],
          DL = [],
          UL = [],
          ZL = [],
          nL = [],
          vL = [],
          RL = [];
        return bb = class {
          constructor() {
            this.colorCurves = (0, Yb.l)(this, Zb, new zb), this._colorCurvesEnabled = ((0, Yb.l)(this, nb), (0, Yb.l)(this, vb, !1)), this._colorGradingTexture = ((0, Yb.l)(this, Rb), (0, Yb.l)(this, db, void 0)), this._colorGradingEnabled = ((0, Yb.l)(this, bL), (0, Yb.l)(this, LL, !1)), this._colorGradingWithGreenDepth = ((0, Yb.l)(this, QL), (0, Yb.l)(this, YL, !0)), this._colorGradingBGR = ((0, Yb.l)(this, VL), (0, Yb.l)(this, HL, !0)), this._exposure = ((0, Yb.l)(this, SL), (0, Yb.l)(this, rL, 1)), this._toneMappingEnabled = ((0, Yb.l)(this, fL), (0, Yb.l)(this, mL, !1)), this._toneMappingType = ((0, Yb.l)(this, AL), (0, Yb.l)(this, FL, bb.TONEMAPPING_STANDARD)), this._contrast = ((0, Yb.l)(this, wL), (0, Yb.l)(this, XL, 1)), this._whiteBalanceEnabled = ((0, Yb.l)(this, GL), (0, Yb.l)(this, TL, !1)), this._temperature = ((0, Yb.l)(this, kL), (0, Yb.l)(this, iL, 6500)), this._tint = ((0, Yb.l)(this, aL), (0, Yb.l)(this, lL, 0)), this._whiteBalanceMatrix = ((0, Yb.l)(this, NL), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, Yb.l)(this, sL, 0), this.vignetteCenterX = ((0, Yb.l)(this, xL), (0, Yb.l)(this, zL, 0)), this.vignetteCenterY = ((0, Yb.l)(this, PL), (0, Yb.l)(this, gL, 0)), this.vignetteWeight = ((0, Yb.l)(this, JL), (0, Yb.l)(this, eL, 1.5)), this.vignetteColor = ((0, Yb.l)(this, KL), (0, Yb.l)(this, pL, new Sb.e(0, 0, 0, 0))), this.vignetteCameraFov = ((0, Yb.l)(this, ML), (0, Yb.l)(this, oL, .5)), this._vignetteBlendMode = ((0, Yb.l)(this, jL), (0, Yb.l)(this, IL, bb.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, Yb.l)(this, EL), (0, Yb.l)(this, OL, !1)), this._ditheringEnabled = ((0, Yb.l)(this, BL), (0, Yb.l)(this, hL, !1)), this._ditheringIntensity = ((0, Yb.l)(this, tL), (0, Yb.l)(this, CL, 1 / 255)), this._skipFinalColorClamp = ((0, Yb.l)(this, qL), (0, Yb.l)(this, uL, !1)), this._applyByPostProcess = ((0, Yb.l)(this, cL), (0, Yb.l)(this, yL, !1)), this._isEnabled = ((0, Yb.l)(this, WL), (0, Yb.l)(this, DL, !0)), this.outputTextureWidth = ((0, Yb.l)(this, UL), (0, Yb.l)(this, ZL, 0)), this.outputTextureHeight = ((0, Yb.l)(this, nL), (0, Yb.l)(this, vL, 0)), this.onUpdateParameters = ((0, Yb.l)(this, RL), new Hb.c)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(bb) {
            this._colorCurvesEnabled !== bb && (this._colorCurvesEnabled = bb, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(bb) {
            this._colorGradingTexture !== bb && (this._colorGradingTexture = bb, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(bb) {
            this._colorGradingEnabled !== bb && (this._colorGradingEnabled = bb, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(bb) {
            this._colorGradingWithGreenDepth !== bb && (this._colorGradingWithGreenDepth = bb, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(bb) {
            this._colorGradingBGR !== bb && (this._colorGradingBGR = bb, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(bb) {
            this._exposure !== bb && (this._exposure = bb, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(bb) {
            this._toneMappingEnabled !== bb && (this._toneMappingEnabled = bb, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(bb) {
            this._toneMappingType !== bb && (this._toneMappingType = bb, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(bb) {
            this._contrast !== bb && (this._contrast = bb, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(bb) {
            this._whiteBalanceEnabled !== bb && (this._whiteBalanceEnabled = bb, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(bb) {
            bb = Number.isNaN(bb) ? Ab : Math.max(bb, Ab), this._temperature !== bb && (this._temperature = bb, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(bb) {
            bb = (0, rb.Clamp)(bb, -150, Fb), this._tint !== bb && (this._tint = bb, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(bb, Lb) {
              const Qb = kb(wb(bb, Lb), Nb),
                Yb = ab.multiply(Qb).multiply(lb);
              return fb.c.GetAsMatrix3x3(Yb)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(bb) {
            this.vignetteCenterY = bb
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(bb) {
            this.vignetteCenterX = bb
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(bb) {
            this._vignetteBlendMode !== bb && (this._vignetteBlendMode = bb, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(bb) {
            this._vignetteEnabled !== bb && (this._vignetteEnabled = bb, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(bb) {
            this._ditheringEnabled !== bb && (this._ditheringEnabled = bb, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(bb) {
            this._ditheringIntensity !== bb && (this._ditheringIntensity = bb, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(bb) {
            this._skipFinalColorClamp !== bb && (this._skipFinalColorClamp = bb, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(bb) {
            this._applyByPostProcess !== bb && (this._applyByPostProcess = bb, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(bb) {
            this._isEnabled !== bb && (this._isEnabled = bb, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(Lb) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return Lb.WHITEBALANCE = !1, Lb.VIGNETTE = !1, Lb.TONEMAPPING = 0, Lb.CONTRAST = !1, Lb.EXPOSURE = !1, Lb.COLORCURVES = !1, Lb.COLORGRADING = !1, Lb.COLORGRADING3D = !1, Lb.DITHER = !1, Lb.IMAGEPROCESSING = !1, Lb.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(Lb.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (Lb.WHITEBALANCE = this._whiteBalanceEnabled, Lb.VIGNETTE = this.vignetteEnabled, Lb.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === bb._VIGNETTEMODE_MULTIPLY, Lb.VIGNETTEBLENDMODEOPAQUE = !Lb.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case bb.TONEMAPPING_KHR_PBR_NEUTRAL:
                Lb.TONEMAPPING = 3;
                break;
              case bb.TONEMAPPING_ACES:
                Lb.TONEMAPPING = 2;
                break;
              default:
                Lb.TONEMAPPING = 1
            } else Lb.TONEMAPPING = 0;
            Lb.CONTRAST = 1 !== this.contrast, Lb.EXPOSURE = 1 !== this.exposure, Lb.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, Lb.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, Lb.COLORGRADING ? Lb.COLORGRADING3D = this.colorGradingTexture.is3D : Lb.COLORGRADING3D = !1, Lb.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, Lb.SAMPLER3DBGRMAP = this.colorGradingBGR, Lb.DITHER = this._ditheringEnabled, Lb.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, Lb.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, Lb.IMAGEPROCESSING = Lb.WHITEBALANCE || Lb.VIGNETTE || !!Lb.TONEMAPPING || Lb.CONTRAST || Lb.EXPOSURE || Lb.COLORCURVES || Lb.COLORGRADING || Lb.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(bb, Lb) {
            if (this._whiteBalanceEnabled && bb.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && Pb(this.colorCurves, bb), this._vignetteEnabled || this._ditheringEnabled) {
              const Qb = 1 / (this.outputTextureWidth || bb.MG().getRenderWidth()),
                Yb = 1 / (this.outputTextureHeight || bb.MG().getRenderHeight());
              if (bb.setFloat2("vInverseScreenSize", Qb, Yb), this._ditheringEnabled && bb.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const Vb = null != Lb ? Lb : Yb / Qb;
                let Hb = Math.tan(.5 * this.vignetteCameraFov),
                  Sb = Hb * Vb;
                const rb = Math.sqrt(Sb * Hb);
                Sb = (0, gb.l)(Sb, rb, this.vignetteStretch), Hb = (0, gb.l)(Hb, rb, this.vignetteStretch), bb.setFloat4("vignetteSettings1", Sb, Hb, -Sb * this.vignetteCenterX, -Hb * this.vignetteCenterY);
                const fb = -2 * this.vignetteWeight;
                bb.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, fb)
              }
            }
            if (bb.setFloat("exposureLinear", this.exposure), bb.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              bb.setTexture("txColorTransform", this.colorGradingTexture);
              const Lb = this.colorGradingTexture.getSize().height;
              bb.setFloat4("colorTransformSettings", (Lb - 1) / Lb, .5 / Lb, Lb, this.colorGradingTexture.level)
            }
          }
          clone() {
            return sb.b.Clone((() => new bb), this)
          }
          serialize() {
            return sb.b.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Lb = [(0, Vb.h)()], Qb = [(0, Vb.E)()], mb = [(0, Vb.x)("colorGradingTexture")], Xb = [(0, Vb.E)()], Gb = [(0, Vb.E)()], Tb = [(0, Vb.E)()], ib = [(0, Vb.E)()], xb = [(0, Vb.E)()], eb = [(0, Vb.E)()], Kb = [(0, Vb.E)()], pb = [(0, Vb.E)()], Mb = [(0, Vb.E)()], ob = [(0, Vb.E)()], jb = [(0, Vb.E)()], Ib = [(0, Vb.E)()], Eb = [(0, Vb.E)()], Ob = [(0, Vb.E)()], Bb = [(0, Vb.m)()], hb = [(0, Vb.E)()], tb = [(0, Vb.E)()], Cb = [(0, Vb.E)()], qb = [(0, Vb.E)()], ub = [(0, Vb.E)()], cb = [(0, Vb.E)()], yb = [(0, Vb.E)()], Wb = [(0, Vb.E)()], Db = [(0, Vb.E)()], Ub = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: bb => "colorCurves" in bb,
              get: bb => bb.colorCurves,
              set: (bb, Lb) => {
                bb.colorCurves = Lb
              }
            },
            metadata: Hb
          }, Zb, nb), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: bb => "_colorCurvesEnabled" in bb,
              get: bb => bb._colorCurvesEnabled,
              set: (bb, Lb) => {
                bb._colorCurvesEnabled = Lb
              }
            },
            metadata: Hb
          }, vb, Rb), (0, Yb.i)(null, null, mb, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "_colorGradingTexture" in bb,
              get: bb => bb._colorGradingTexture,
              set: (bb, Lb) => {
                bb._colorGradingTexture = Lb
              }
            },
            metadata: Hb
          }, db, bL), (0, Yb.i)(null, null, Xb, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: bb => "_colorGradingEnabled" in bb,
              get: bb => bb._colorGradingEnabled,
              set: (bb, Lb) => {
                bb._colorGradingEnabled = Lb
              }
            },
            metadata: Hb
          }, LL, QL), (0, Yb.i)(null, null, Gb, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: bb => "_colorGradingWithGreenDepth" in bb,
              get: bb => bb._colorGradingWithGreenDepth,
              set: (bb, Lb) => {
                bb._colorGradingWithGreenDepth = Lb
              }
            },
            metadata: Hb
          }, YL, VL), (0, Yb.i)(null, null, Tb, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: bb => "_colorGradingBGR" in bb,
              get: bb => bb._colorGradingBGR,
              set: (bb, Lb) => {
                bb._colorGradingBGR = Lb
              }
            },
            metadata: Hb
          }, HL, SL), (0, Yb.i)(null, null, ib, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: bb => "_exposure" in bb,
              get: bb => bb._exposure,
              set: (bb, Lb) => {
                bb._exposure = Lb
              }
            },
            metadata: Hb
          }, rL, fL), (0, Yb.i)(null, null, xb, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: bb => "_toneMappingEnabled" in bb,
              get: bb => bb._toneMappingEnabled,
              set: (bb, Lb) => {
                bb._toneMappingEnabled = Lb
              }
            },
            metadata: Hb
          }, mL, AL), (0, Yb.i)(null, null, eb, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: bb => "_toneMappingType" in bb,
              get: bb => bb._toneMappingType,
              set: (bb, Lb) => {
                bb._toneMappingType = Lb
              }
            },
            metadata: Hb
          }, FL, wL), (0, Yb.i)(null, null, Kb, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: bb => "_contrast" in bb,
              get: bb => bb._contrast,
              set: (bb, Lb) => {
                bb._contrast = Lb
              }
            },
            metadata: Hb
          }, XL, GL), (0, Yb.i)(null, null, pb, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: bb => "_whiteBalanceEnabled" in bb,
              get: bb => bb._whiteBalanceEnabled,
              set: (bb, Lb) => {
                bb._whiteBalanceEnabled = Lb
              }
            },
            metadata: Hb
          }, TL, kL), (0, Yb.i)(null, null, Mb, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: bb => "_temperature" in bb,
              get: bb => bb._temperature,
              set: (bb, Lb) => {
                bb._temperature = Lb
              }
            },
            metadata: Hb
          }, iL, aL), (0, Yb.i)(null, null, ob, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: bb => "_tint" in bb,
              get: bb => bb._tint,
              set: (bb, Lb) => {
                bb._tint = Lb
              }
            },
            metadata: Hb
          }, lL, NL), (0, Yb.i)(null, null, jb, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: bb => "vignetteStretch" in bb,
              get: bb => bb.vignetteStretch,
              set: (bb, Lb) => {
                bb.vignetteStretch = Lb
              }
            },
            metadata: Hb
          }, sL, xL), (0, Yb.i)(null, null, Ib, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: bb => "vignetteCenterX" in bb,
              get: bb => bb.vignetteCenterX,
              set: (bb, Lb) => {
                bb.vignetteCenterX = Lb
              }
            },
            metadata: Hb
          }, zL, PL), (0, Yb.i)(null, null, Eb, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: bb => "vignetteCenterY" in bb,
              get: bb => bb.vignetteCenterY,
              set: (bb, Lb) => {
                bb.vignetteCenterY = Lb
              }
            },
            metadata: Hb
          }, gL, JL), (0, Yb.i)(null, null, Ob, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: bb => "vignetteWeight" in bb,
              get: bb => bb.vignetteWeight,
              set: (bb, Lb) => {
                bb.vignetteWeight = Lb
              }
            },
            metadata: Hb
          }, eL, KL), (0, Yb.i)(null, null, Bb, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "vignetteColor" in bb,
              get: bb => bb.vignetteColor,
              set: (bb, Lb) => {
                bb.vignetteColor = Lb
              }
            },
            metadata: Hb
          }, pL, ML), (0, Yb.i)(null, null, hb, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: bb => "vignetteCameraFov" in bb,
              get: bb => bb.vignetteCameraFov,
              set: (bb, Lb) => {
                bb.vignetteCameraFov = Lb
              }
            },
            metadata: Hb
          }, oL, jL), (0, Yb.i)(null, null, tb, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: bb => "_vignetteBlendMode" in bb,
              get: bb => bb._vignetteBlendMode,
              set: (bb, Lb) => {
                bb._vignetteBlendMode = Lb
              }
            },
            metadata: Hb
          }, IL, EL), (0, Yb.i)(null, null, Cb, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: bb => "_vignetteEnabled" in bb,
              get: bb => bb._vignetteEnabled,
              set: (bb, Lb) => {
                bb._vignetteEnabled = Lb
              }
            },
            metadata: Hb
          }, OL, BL), (0, Yb.i)(null, null, qb, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: bb => "_ditheringEnabled" in bb,
              get: bb => bb._ditheringEnabled,
              set: (bb, Lb) => {
                bb._ditheringEnabled = Lb
              }
            },
            metadata: Hb
          }, hL, tL), (0, Yb.i)(null, null, ub, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: bb => "_ditheringIntensity" in bb,
              get: bb => bb._ditheringIntensity,
              set: (bb, Lb) => {
                bb._ditheringIntensity = Lb
              }
            },
            metadata: Hb
          }, CL, qL), (0, Yb.i)(null, null, cb, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: bb => "_skipFinalColorClamp" in bb,
              get: bb => bb._skipFinalColorClamp,
              set: (bb, Lb) => {
                bb._skipFinalColorClamp = Lb
              }
            },
            metadata: Hb
          }, uL, cL), (0, Yb.i)(null, null, yb, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: bb => "_applyByPostProcess" in bb,
              get: bb => bb._applyByPostProcess,
              set: (bb, Lb) => {
                bb._applyByPostProcess = Lb
              }
            },
            metadata: Hb
          }, yL, WL), (0, Yb.i)(null, null, Wb, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: bb => "_isEnabled" in bb,
              get: bb => bb._isEnabled,
              set: (bb, Lb) => {
                bb._isEnabled = Lb
              }
            },
            metadata: Hb
          }, DL, UL), (0, Yb.i)(null, null, Db, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: bb => "outputTextureWidth" in bb,
              get: bb => bb.outputTextureWidth,
              set: (bb, Lb) => {
                bb.outputTextureWidth = Lb
              }
            },
            metadata: Hb
          }, ZL, nL), (0, Yb.i)(null, null, Ub, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: bb => "outputTextureHeight" in bb,
              get: bb => bb.outputTextureHeight,
              set: (bb, Lb) => {
                bb.outputTextureHeight = Lb
              }
            },
            metadata: Hb
          }, vL, RL), Hb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hb
          })
        })(), bb.TONEMAPPING_STANDARD = 0, bb.TONEMAPPING_ACES = 1, bb.TONEMAPPING_KHR_PBR_NEUTRAL = 2, bb.PrepareUniforms = Jb.c, bb.PrepareSamplers = Jb.b, bb._VIGNETTEMODE_MULTIPLY = 0, bb._VIGNETTEMODE_OPAQUE = 1, bb
      })(),
      pb = !1;

    function Mb(bb) {
      const Lb = sb.b.Parse((() => new Kb), bb, null, null);
      return void 0 !== bb.vignetteCentreX && (Lb.vignetteCenterX = bb.vignetteCentreX), void 0 !== bb.vignetteCentreY && (Lb.vignetteCenterY = bb.vignetteCentreY), Lb
    }

    function ob() {
      pb || (pb = !0, Kb.Parse = Mb, sb.b._ImageProcessingConfigurationParser = Mb, (0, eb.e)("BABYLON.ImageProcessingConfiguration", Kb))
    }
  },
  44326: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb
    });
    var Yb = Qb(42366),
      Vb = Qb(44290);
    class Hb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 ? arguments[3] : void 0,
          Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Hb = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = bb, this._noUBO = !bb.supportsUniformBuffers || Vb, this._dynamic = Qb, this._name = Yb ?? "no-name", this._data = Lb || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === Hb && this._engine._features.trackUbosInFrame || !0 === Hb) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.OYb = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.OYb = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(bb) {
        let Lb;
        if (Lb = bb <= 2 ? bb : 4, this._uniformLocationPointer % Lb !== 0) {
          const bb = this._uniformLocationPointer;
          this._uniformLocationPointer += Lb - this._uniformLocationPointer % Lb;
          const Qb = this._uniformLocationPointer - bb;
          for (let Lb = 0; Lb < Qb; Lb++) this._data.push(0)
        }
      }
      addUniform(bb, Lb) {
        let Qb, Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (Yb > 0 && "number" === typeof Lb && (this._uniformArraySizes[bb] = {
            strideSize: Lb,
            arraySize: Yb
          }), void 0 === this._uniformLocations[bb] && (this._uniformNames.push(bb), !this._noUBO)) {
          if (Yb > 0) {
            if (Lb instanceof Array) throw "addUniform should not be use with Array in UBO: " + bb;
            if (this._fillAlignment(4), 16 == Lb) Lb *= Yb;
            else {
              Lb = Lb * Yb + (4 - Lb) * Yb
            }
            Qb = [];
            for (let bb = 0; bb < Lb; bb++) Qb.push(0)
          } else {
            if (Lb instanceof Array) Qb = Lb, Lb = Qb.length;
            else {
              Qb = [];
              for (let bb = 0; bb < Lb; bb++) Qb.push(0)
            }
            this._fillAlignment(Lb)
          }
          this._uniformSizes[bb] = Lb, this._uniformLocations[bb] = this._uniformLocationPointer, this._uniformLocationPointer += Lb;
          for (let bb = 0; bb < Lb; bb++) this._data.push(Qb[bb]);
          this._needSync = !0
        }
      }
      addMatrix(bb, Lb) {
        this.addUniform(bb, Array.prototype.slice.call(Lb.hrb()))
      }
      addFloat2(bb, Lb, Qb) {
        const Yb = [Lb, Qb];
        this.addUniform(bb, Yb)
      }
      addFloat3(bb, Lb, Qb, Yb) {
        const Vb = [Lb, Qb, Yb];
        this.addUniform(bb, Vb)
      }
      addColor3(bb, Lb) {
        const Qb = [Lb.r, Lb.g, Lb.b];
        this.addUniform(bb, Qb)
      }
      addColor4(bb, Lb, Qb) {
        const Yb = [Lb.r, Lb.g, Lb.b, Qb];
        this.addUniform(bb, Yb)
      }
      addVector3(bb, Lb) {
        const Qb = [Lb.x, Lb.y, Lb.z];
        this.addUniform(bb, Qb)
      }
      addMatrix3x3(bb) {
        this.addUniform(bb, 12)
      }
      addMatrix2x2(bb) {
        this.addUniform(bb, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const bb = [];
        let Lb = 0;
        for (const Qb in this._uniformLocations)
          if (bb.push(Qb), 10 === ++Lb) break;
        return bb.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const bb of this._ownerListsBySlot.values()) this._removeOwnerBacklink(bb);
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
      set name(bb) {
        this._name = bb
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(bb, Lb) {
        for (let Qb = 0; Qb < bb.length; ++Qb)
          if (bb[Qb] !== Lb[Qb]) return !1;
        return !0
      }
      _copyBuffer(bb, Lb) {
        for (let Qb = 0; Qb < bb.length; ++Qb) Lb[Qb] = bb[Qb]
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
      _updateOwnerKeyed(bb) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let Lb = this._slotByOwner.get(bb);
        if (void 0 === Lb && (Lb = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(bb, Lb), this._ownerCount++, bb._uniformBuffersWithOwnedSlot || (bb._uniformBuffersWithOwnedSlot = []), bb._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(Lb, bb._uniformBuffersWithOwnedSlot)), this._slotGeneration[Lb] === this._dataGeneration) return this._bufferIndex = Lb, this._buffer = this._buffers[Lb][0], this.bindUniformBuffer(), this._slotFrameId[Lb] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const Qb = this._buffers[Lb][1];
        this._slotFrameId[Lb] === this._currentFrameId && Qb && !this._buffersEqual(this._bufferData, Qb) && (Lb = this._takeFreeSlot(!1)), this._bufferIndex = Lb, this._buffer = this._buffers[Lb][0], this.bindUniformBuffer();
        const Yb = this._buffers[Lb][1];
        Yb && this._buffersEqual(this._bufferData, Yb) || (Yb && this._copyBuffer(this._bufferData, Yb), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[Lb] = this._currentFrameId, this._slotGeneration[Lb] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(bb) {
        for (let Qb = 0; Qb < this._freeSlots.length; ++Qb) {
          const Lb = this._freeSlots[Qb];
          if (this._slotFrameId[Lb] !== this._currentFrameId) return bb && (this._freeSlots[Qb] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), Lb
        }
        this._rebuild();
        const Lb = this._buffers.length - 1;
        return bb || this._freeSlots.push(Lb), Lb
      }
      _releaseOwnerSlot(bb) {
        const Lb = this._slotByOwner?.get(bb);
        if (void 0 === Lb) return;
        this._slotByOwner.delete(bb);
        const Qb = this._ownerListsBySlot.get(Lb);
        Qb && (this._removeOwnerBacklink(Qb), this._ownerListsBySlot.delete(Lb)), this._ownerCount--, this._freeSlots.push(Lb)
      }
      _removeOwnerBacklink(bb) {
        const Lb = bb.indexOf(this); - 1 !== Lb && (bb[Lb] = bb[bb.length - 1], bb.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(bb, Lb, Qb) {
        this._checkNewFrame();
        let Vb = this._uniformLocations[bb];
        if (void 0 === Vb) {
          if (this._buffer) return void Yb.d.Error("Cannot add an uniform after UBO has been created. uniformName=" + bb);
          this.addUniform(bb, Qb), Vb = this._uniformLocations[bb]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let bb = 0; bb < Qb; bb++) this._bufferData[Vb + bb] = Lb[bb];
          this._dataGeneration++
        } else {
          let bb = !1;
          for (let Yb = 0; Yb < Qb; Yb++)(16 === Qb && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[Vb + Yb] !== Math.fround(Lb[Yb])) && (bb = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Vb + Yb] = Lb[Yb]);
          this._needSync = this._needSync || bb, bb && this._dataGeneration++
        }
      }
      updateUniformArray(bb, Lb, Qb) {
        this._checkNewFrame();
        const Hb = this._uniformLocations[bb];
        if (void 0 === Hb) return void Yb.d.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const Sb = this._uniformArraySizes[bb];
        if (this._dynamic) {
          for (let bb = 0; bb < Qb; bb++) this._bufferData[Hb + bb] = Lb[bb];
          this._dataGeneration++
        } else {
          let bb = !1,
            Yb = 0,
            rb = 0;
          for (let fb = 0; fb < Qb; fb++)
            if (this._bufferData[Hb + 4 * rb + Yb] !== Vb.g.FloatRound(Lb[fb]) && (bb = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Hb + 4 * rb + Yb] = Lb[fb]), Yb++, Yb === Sb.strideSize) {
              for (; Yb < 4; Yb++) this._bufferData[Hb + 4 * rb + Yb] = 0;
              Yb = 0, rb++
            } this._needSync = this._needSync || bb, bb && this._dataGeneration++
        }
      }
      _cacheMatrix(bb, Lb) {
        this._checkNewFrame();
        const Qb = this._valueCache[bb],
          Yb = Lb.updateFlag;
        return (void 0 === Qb || Qb !== Yb) && (this._valueCache[bb] = Yb, !0)
      }
      _updateMatrix3x3ForUniform(bb, Lb) {
        for (let Qb = 0; Qb < 3; Qb++) Hb._TempBuffer[4 * Qb] = Lb[3 * Qb], Hb._TempBuffer[4 * Qb + 1] = Lb[3 * Qb + 1], Hb._TempBuffer[4 * Qb + 2] = Lb[3 * Qb + 2], Hb._TempBuffer[4 * Qb + 3] = 0;
        this.updateUniform(bb, Hb._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(bb, Lb) {
        this._currentEffect.setMatrix3x3(bb, Lb)
      }
      _updateMatrix2x2ForEffect(bb, Lb) {
        this._currentEffect.setMatrix2x2(bb, Lb)
      }
      _updateMatrix2x2ForUniform(bb, Lb) {
        for (let Qb = 0; Qb < 2; Qb++) Hb._TempBuffer[4 * Qb] = Lb[2 * Qb], Hb._TempBuffer[4 * Qb + 1] = Lb[2 * Qb + 1], Hb._TempBuffer[4 * Qb + 2] = 0, Hb._TempBuffer[4 * Qb + 3] = 0;
        this.updateUniform(bb, Hb._TempBuffer, 8)
      }
      _updateFloatForEffect(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(bb + Qb, Lb)
      }
      _updateFloatForUniform(bb, Lb) {
        Hb._TempBuffer[0] = Lb, this.updateUniform(bb, Hb._TempBuffer, 1)
      }
      _updateFloat2ForEffect(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(bb + Yb, Lb, Qb)
      }
      _updateFloat2ForUniform(bb, Lb, Qb) {
        Hb._TempBuffer[0] = Lb, Hb._TempBuffer[1] = Qb, this.updateUniform(bb, Hb._TempBuffer, 2)
      }
      _updateFloat3ForEffect(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(bb + Vb, Lb, Qb, Yb)
      }
      _updateFloat3ForUniform(bb, Lb, Qb, Yb) {
        Hb._TempBuffer[0] = Lb, Hb._TempBuffer[1] = Qb, Hb._TempBuffer[2] = Yb, this.updateUniform(bb, Hb._TempBuffer, 3)
      }
      _updateFloat4ForEffect(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(bb + Hb, Lb, Qb, Yb, Vb)
      }
      _updateFloat4ForUniform(bb, Lb, Qb, Yb, Vb) {
        Hb._TempBuffer[0] = Lb, Hb._TempBuffer[1] = Qb, Hb._TempBuffer[2] = Yb, Hb._TempBuffer[3] = Vb, this.updateUniform(bb, Hb._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[bb]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(bb + Qb, Lb);
            break;
          case 3:
            this._currentEffect.setFloatArray3(bb + Qb, Lb);
            break;
          case 4:
            this._currentEffect.setFloatArray4(bb + Qb, Lb);
            break;
          default:
            this._currentEffect.setFloatArray(bb + Qb, Lb)
        }
      }
      _updateFloatArrayForUniform(bb, Lb) {
        this.updateUniformArray(bb, Lb, Lb.length)
      }
      _updateArrayForEffect(bb, Lb) {
        this._currentEffect.setArray(bb, Lb)
      }
      _updateArrayForUniform(bb, Lb) {
        this.updateUniformArray(bb, Lb, Lb.length)
      }
      _updateIntArrayForEffect(bb, Lb) {
        this._currentEffect.setIntArray(bb, Lb)
      }
      _updateIntArrayForUniform(bb, Lb) {
        Hb._TempBufferInt32View.set(Lb), this.updateUniformArray(bb, Hb._TempBuffer, Lb.length)
      }
      _updateUIntArrayForEffect(bb, Lb) {
        this._currentEffect.setUIntArray(bb, Lb)
      }
      _updateUIntArrayForUniform(bb, Lb) {
        Hb._TempBufferUInt32View.set(Lb), this.updateUniformArray(bb, Hb._TempBuffer, Lb.length)
      }
      _updateMatrixForEffect(bb, Lb) {
        this._currentEffect.setMatrix(bb, Lb)
      }
      _updateMatrixForUniform(bb, Lb) {
        this._cacheMatrix(bb, Lb) && this.updateUniform(bb, Lb.hrb(), 16)
      }
      _updateMatricesForEffect(bb, Lb) {
        this._currentEffect.setMatrices(bb, Lb)
      }
      _updateMatricesForUniform(bb, Lb) {
        this.updateUniform(bb, Lb, Lb.length)
      }
      _updateVector3ForEffect(bb, Lb) {
        this._currentEffect.setVector3(bb, Lb)
      }
      _updateVector3ForUniform(bb, Lb) {
        Hb._TempBuffer[0] = Lb.x, Hb._TempBuffer[1] = Lb.y, Hb._TempBuffer[2] = Lb.z, this.updateUniform(bb, Hb._TempBuffer, 3)
      }
      _updateVector4ForEffect(bb, Lb) {
        this._currentEffect.setVector4(bb, Lb)
      }
      _updateVector4ForUniform(bb, Lb) {
        Hb._TempBuffer[0] = Lb.x, Hb._TempBuffer[1] = Lb.y, Hb._TempBuffer[2] = Lb.z, Hb._TempBuffer[3] = Lb.w, this.updateUniform(bb, Hb._TempBuffer, 4)
      }
      _updateColor3ForEffect(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(bb + Qb, Lb)
      }
      _updateColor3ForUniform(bb, Lb) {
        Hb._TempBuffer[0] = Lb.r, Hb._TempBuffer[1] = Lb.g, Hb._TempBuffer[2] = Lb.b, this.updateUniform(bb, Hb._TempBuffer, 3)
      }
      _updateColor4ForEffect(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(bb + Yb, Lb, Qb)
      }
      _updateDirectColor4ForEffect(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(bb + Qb, Lb)
      }
      _updateColor4ForUniform(bb, Lb, Qb) {
        Hb._TempBuffer[0] = Lb.r, Hb._TempBuffer[1] = Lb.g, Hb._TempBuffer[2] = Lb.b, Hb._TempBuffer[3] = Qb, this.updateUniform(bb, Hb._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(bb, Lb) {
        Hb._TempBuffer[0] = Lb.r, Hb._TempBuffer[1] = Lb.g, Hb._TempBuffer[2] = Lb.b, Hb._TempBuffer[3] = Lb.a, this.updateUniform(bb, Hb._TempBuffer, 4)
      }
      _updateIntForEffect(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(bb + Qb, Lb)
      }
      _updateIntForUniform(bb, Lb) {
        Hb._TempBufferInt32View[0] = Lb, this.updateUniform(bb, Hb._TempBuffer, 1)
      }
      _updateInt2ForEffect(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(bb + Yb, Lb, Qb)
      }
      _updateInt2ForUniform(bb, Lb, Qb) {
        Hb._TempBufferInt32View[0] = Lb, Hb._TempBufferInt32View[1] = Qb, this.updateUniform(bb, Hb._TempBuffer, 2)
      }
      _updateInt3ForEffect(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(bb + Vb, Lb, Qb, Yb)
      }
      _updateInt3ForUniform(bb, Lb, Qb, Yb) {
        Hb._TempBufferInt32View[0] = Lb, Hb._TempBufferInt32View[1] = Qb, Hb._TempBufferInt32View[2] = Yb, this.updateUniform(bb, Hb._TempBuffer, 3)
      }
      _updateInt4ForEffect(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(bb + Hb, Lb, Qb, Yb, Vb)
      }
      _updateInt4ForUniform(bb, Lb, Qb, Yb, Vb) {
        Hb._TempBufferInt32View[0] = Lb, Hb._TempBufferInt32View[1] = Qb, Hb._TempBufferInt32View[2] = Yb, Hb._TempBufferInt32View[3] = Vb, this.updateUniform(bb, Hb._TempBuffer, 4)
      }
      _updateUIntForEffect(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(bb + Qb, Lb)
      }
      _updateUIntForUniform(bb, Lb) {
        Hb._TempBufferUInt32View[0] = Lb, this.updateUniform(bb, Hb._TempBuffer, 1)
      }
      _updateUInt2ForEffect(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(bb + Yb, Lb, Qb)
      }
      _updateUInt2ForUniform(bb, Lb, Qb) {
        Hb._TempBufferUInt32View[0] = Lb, Hb._TempBufferUInt32View[1] = Qb, this.updateUniform(bb, Hb._TempBuffer, 2)
      }
      _updateUInt3ForEffect(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(bb + Vb, Lb, Qb, Yb)
      }
      _updateUInt3ForUniform(bb, Lb, Qb, Yb) {
        Hb._TempBufferUInt32View[0] = Lb, Hb._TempBufferUInt32View[1] = Qb, Hb._TempBufferUInt32View[2] = Yb, this.updateUniform(bb, Hb._TempBuffer, 3)
      }
      _updateUInt4ForEffect(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(bb + Hb, Lb, Qb, Yb, Vb)
      }
      _updateUInt4ForUniform(bb, Lb, Qb, Yb, Vb) {
        Hb._TempBufferUInt32View[0] = Lb, Hb._TempBufferUInt32View[1] = Qb, Hb._TempBufferUInt32View[2] = Yb, Hb._TempBufferUInt32View[3] = Vb, this.updateUniform(bb, Hb._TempBuffer, 4)
      }
      setTexture(bb, Lb) {
        this._currentEffect.setTexture(bb, Lb)
      }
      setTextureArray(bb, Lb) {
        this._currentEffect.setTextureArray(bb, Lb)
      }
      bindTexture(bb, Lb) {
        this._currentEffect._bindTexture(bb, Lb)
      }
      updateUniformDirectly(bb, Lb) {
        this.updateUniform(bb, Lb, Lb.length), this.update()
      }
      bindToEffect(bb, Lb) {
        this._currentEffect = bb, this._currentEffectName = Lb
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(bb) {
        if (!this._buffers) return this._buffer === bb;
        for (let Lb = 0; Lb < this._buffers.length; ++Lb) {
          if (this._buffers[Lb][0] === bb) return this._bufferIndex = Lb, this._buffer = bb, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[Lb][1] && (this._bufferData.set(this._buffers[Lb][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(bb) {
        return void 0 !== this._uniformLocations[bb]
      }
      dispose() {
        if (this._noUBO) return;
        const bb = this._engine._uniformBuffers,
          Lb = bb.indexOf(this);
        if (-1 !== Lb && (bb[Lb] = bb[bb.length - 1], bb.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let bb = 0; bb < this._buffers.length; ++bb) {
            const Lb = this._buffers[bb][0];
            this._engine._releaseBuffer(Lb)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    Hb._MAX_UNIFORM_SIZE = 256, Hb._TempBuffer = new Float32Array(Hb._MAX_UNIFORM_SIZE), Hb._TempBufferInt32View = new Int32Array(Hb._TempBuffer.buffer), Hb._TempBufferUInt32View = new Uint32Array(Hb._TempBuffer.buffer)
  },
  44105: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(44109);
    class Vb extends Yb.e {
      constructor(bb) {
        super(), this._buffer = bb
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  44191: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      h: () => mb
    });
    const Yb = "__bjs_serializable__",
      Vb = new WeakMap;

    function Hb(bb, Lb) {
      return Object.prototype.hasOwnProperty.call(bb, Lb)
    }
    const Sb = function() {
      let bb = Symbol.metadata;
      return bb || (bb = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: bb
      })), bb
    }();

    function rb(bb) {
      return "function" === typeof bb ? bb : bb?.constructor
    }

    function fb(bb) {
      if (!bb) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Sb)}) polyfill must run before decorated classes are evaluated.`);
      return Hb(bb, Yb) || (bb[Yb] = {}), bb[Yb]
    }

    function mb(bb) {
      const Lb = rb(bb),
        Qb = Lb ? Lb[Sb] : void 0;
      if (!Qb) return {};
      const fb = Vb.get(Qb);
      if (fb) return fb;
      const mb = {},
        Ab = [];
      let Fb = Qb;
      for (; Fb;) Ab.push(Fb), Fb = Object.getPrototypeOf(Fb);
      for (const Vb of Ab)
        if (Hb(Vb, Yb)) {
          const bb = Vb[Yb];
          for (const Lb in bb) mb[Lb] = bb[Lb]
        } return Vb.set(Qb, mb), mb
    }
  },
  44189: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => Fb,
      E: () => Sb,
      c: () => lb,
      d: () => Hb,
      g: () => ab,
      h: () => Xb,
      k: () => fb,
      m: () => Gb,
      p: () => mb,
      r: () => kb,
      s: () => wb,
      v: () => Tb,
      x: () => rb,
      y: () => Ab
    });
    var Yb = Qb(44191);

    function Vb(bb, Lb) {
      return (Qb, Vb) => {
        if (!Vb.metadata) return;
        const Hb = String(Vb.name),
          Sb = (0, Yb.e)(Vb.metadata);
        Sb[Hb] || (Sb[Hb] = {
          type: bb,
          sourceName: Lb
        })
      }
    }

    function Hb(bb) {
      return function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (Qb, Yb) => {
          const Vb = Lb || "_" + String(Yb.name);
          return {
            init(bb) {
              return void 0 === bb && Vb in this || (this[Vb] = bb), bb
            },
            get() {
              return this[Vb]
            },
            set(Lb) {
              "function" === typeof this[Vb]?.equals && this[Vb].equals(Lb) || this[Vb] !== Lb && (this[Vb] = Lb, this[bb]())
            }
          }
        }
      }(bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Sb(bb) {
      return Vb(0, bb)
    }

    function rb(bb) {
      return Vb(1, bb)
    }

    function fb(bb) {
      return Vb(2, bb)
    }

    function mb(bb) {
      return Vb(3, bb)
    }

    function Ab(bb) {
      return Vb(4, bb)
    }

    function Fb(bb) {
      return Vb(5, bb)
    }

    function wb(bb) {
      return Vb(6, bb)
    }

    function Xb(bb) {
      return Vb(7, bb)
    }

    function Gb(bb) {
      return Vb(8, bb)
    }

    function Tb(bb) {
      return Vb(10, bb)
    }

    function kb(bb) {
      return Vb(12, bb)
    }

    function ib(bb, Lb, Qb) {
      const Yb = String(Lb.name);
      let Vb = null;
      const Hb = function() {
        if (null === Vb) {
          Vb = bb, "undefined" !== typeof _native && _native[Yb] && (Vb = Qb(_native[Yb], bb));
          const Sb = this && (Lb.static ? this : Object.getPrototypeOf(this));
          Sb?.[Yb] === Hb && (Sb[Yb] = Vb)
        }
        for (var Sb = arguments.length, rb = new Array(Sb), fb = 0; fb < Sb; fb++) rb[fb] = arguments[fb];
        return Vb.apply(this, rb)
      };
      return Hb
    }

    function ab(bb, Lb) {
      return ib(bb, Lb, (bb => bb))
    }

    function lb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (Qb, Yb) => {
        const Vb = Lb || "_" + String(Yb.name);
        return {
          get() {
            return this[Vb]?.value
          },
          set(Lb) {
            "function" === typeof this[Vb]?.value?.equals && this[Vb].value.equals(Lb) || this[Vb].value !== Lb && (this[Vb].value = Lb, this[bb]())
          }
        }
      }
    }
    ab.filter = function(bb) {
      return (Lb, Qb) => ib(Lb, Qb, ((Lb, Qb) => function() {
        for (var Yb = arguments.length, Vb = new Array(Yb), Hb = 0; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
        return bb(...Vb) ? Lb(...Vb) : Qb.apply(this, Vb)
      }))
    }
  },
  44202: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb
    });
    var Yb = Qb(44066),
      Vb = Qb(44211),
      Hb = Qb(40749),
      Sb = Qb(40628),
      rb = Qb(44191);
    const fb = function(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Hb = bb();
      Vb.e && Vb.e.HasTags(Lb) && Vb.e.AddTagsTo(Hb, Vb.e.GetTags(Lb, !0));
      const Sb = (0, rb.h)(Hb),
        fb = {};
      for (const Vb in Sb) {
        const bb = Sb[Vb],
          rb = Lb[Vb],
          Ab = bb.type;
        if (void 0 !== rb && null !== rb && ("uniqueId" !== Vb || mb.AllowLoadingUniqueId)) switch (Ab) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof rb.slice ? Hb[Vb] = rb.slice() : Hb[Vb] = rb;
            break;
          case 1:
            Yb.cloneTexturesOnlyOnce && fb[rb.uniqueId] ? Hb[Vb] = fb[rb.uniqueId] : (Hb[Vb] = Qb || rb.isRenderTarget ? rb : rb.clone(), fb[rb.uniqueId] = Hb[Vb]);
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
            Hb[Vb] = Qb ? rb : rb.clone()
        }
      }
      return Hb
    };
    class mb {
      static AppendSerializedAnimations(bb, Lb) {
        if (bb.animations) {
          Lb.animations = [];
          for (let Qb = 0; Qb < bb.animations.length; Qb++) {
            const Yb = bb.animations[Qb];
            Lb.animations.push(Yb.serialize())
          }
        }
      }
      static Serialize(bb, Lb) {
        Lb || (Lb = {}), Vb.e && (Lb.tags = Vb.e.GetTags(bb));
        const Qb = (0, rb.h)(bb);
        for (const Yb in Qb) {
          const Vb = Qb[Yb],
            Hb = Vb.sourceName || Yb,
            Sb = Vb.type,
            rb = bb[Yb];
          if (void 0 !== rb && null !== rb && ("uniqueId" !== Yb || mb.AllowLoadingUniqueId)) switch (Sb) {
            case 0:
              Array.isArray(rb) ? Lb[Hb] = rb.slice() : Lb[Hb] = rb;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              Lb[Hb] = rb.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              Lb[Hb] = rb.hrb();
              break;
            case 6:
            case 11:
              Lb[Hb] = rb.id
          }
        }
        return Lb
      }
      static ParseProperties(bb, Lb, Qb, Yb) {
        Yb || (Yb = "");
        const Vb = (0, rb.h)(Lb);
        for (const rb in Vb) {
          const fb = Vb[rb],
            Ab = bb[fb.sourceName || rb],
            Fb = fb.type;
          if (void 0 !== Ab && null !== Ab && ("uniqueId" !== rb || mb.AllowLoadingUniqueId)) {
            const bb = Lb;
            switch (Fb) {
              case 0:
                bb[rb] = Ab;
                break;
              case 1:
                Qb && (bb[rb] = mb._TextureParser(Ab, Qb, Yb));
                break;
              case 2:
                bb[rb] = Hb.c.FromArray(Ab);
                break;
              case 3:
                bb[rb] = mb._FresnelParametersParser(Ab);
                break;
              case 4:
                bb[rb] = Sb.i.FromArray(Ab);
                break;
              case 5:
                bb[rb] = Sb.l.FromArray(Ab);
                break;
              case 6:
                Qb && (bb[rb] = Qb.getLastMeshById(Ab));
                break;
              case 7:
                bb[rb] = mb._ColorCurvesParser(Ab);
                break;
              case 8:
                bb[rb] = Hb.e.FromArray(Ab);
                break;
              case 9:
                bb[rb] = mb._ImageProcessingConfigurationParser(Ab);
                break;
              case 10:
                bb[rb] = Sb.d.FromArray(Ab);
                break;
              case 11:
                Qb && (bb[rb] = Qb.getCameraById(Ab));
                break;
              case 12:
                bb[rb] = Sb.c.FromArray(Ab);
                break;
              case 13:
                bb[rb] = Sb.m.FromArray(Ab)
            }
          }
        }
      }
      static Parse(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Hb = bb();
        return Vb.e && Vb.e.AddTagsTo(Hb, Lb.tags), mb.ParseProperties(Lb, Hb, Qb, Yb), Hb
      }
      static Clone(bb, Lb) {
        return fb(bb, Lb, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(bb, Lb) {
        return fb(bb, Lb, !0)
      }
    }
    mb.AllowLoadingUniqueId = !1, mb._ImageProcessingConfigurationParser = bb => {
      throw (0, Yb.h)("ImageProcessingConfiguration")
    }, mb._FresnelParametersParser = bb => {
      throw (0, Yb.h)("FresnelParameters")
    }, mb._ColorCurvesParser = bb => {
      throw (0, Yb.h)("ColorCurves")
    }, mb._TextureParser = (bb, Lb, Qb) => {
      throw (0, Yb.h)("Texture")
    }
  },
  44137: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(44091);
    class Vb {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = Vb.Enabled, this._lastSecValueCount++
      }
      addCount(bb, Lb) {
        Vb.Enabled && (this._current += bb, this._hasCurrentValue = !0, Lb && this._fetchResult())
      }
      beginMonitoring() {
        Vb.Enabled && (this._startMonitoringTime = Yb.b.Now)
      }
      endMonitoring() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!Vb.Enabled) return;
        bb && this.fetchNewFrame();
        const Lb = Yb.b.Now;
        this._current = Lb - this._startMonitoringTime, this._hasCurrentValue = !0, bb && this._fetchResult()
      }
      PF() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const bb = Yb.b.Now;
        bb - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = bb, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    Vb.Enabled = !0
  },
  44306: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      f: () => Yb
    });
    class Yb {
      constructor(bb) {
        this.length = 0, this.data = new Array(bb), this._id = Yb._GlobalId++
      }
      push(bb) {
        this.data[this.length++] = bb, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(bb) {
        for (let Lb = 0; Lb < this.length; Lb++) bb(this.data[Lb])
      }
      sort(bb) {
        this.data.sort(bb)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(bb) {
        if (0 !== bb.length) {
          this.length + bb.length > this.data.length && (this.data.length = 2 * (this.length + bb.length));
          for (let Lb = 0; Lb < bb.length; Lb++) this.data[this.length++] = (bb.data || bb)[Lb]
        }
      }
      indexOf(bb) {
        const Lb = this.data.indexOf(bb);
        return Lb >= this.length ? -1 : Lb
      }
      contains(bb) {
        return -1 !== this.indexOf(bb)
      }
    }
    Yb._GlobalId = 0;
    class Vb extends Yb {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(bb) {
        super.push(bb), bb.__smartArrayFlags || (bb.__smartArrayFlags = {}), bb.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(bb) {
        return (!bb.__smartArrayFlags || bb.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(bb), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(bb) {
        if (0 !== bb.length) {
          this.length + bb.length > this.data.length && (this.data.length = 2 * (this.length + bb.length));
          for (let Lb = 0; Lb < bb.length; Lb++) {
            const Qb = (bb.data || bb)[Lb];
            this.pushNoDuplicate(Qb)
          }
        }
      }
    }
  },
  44211: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    class Yb {
      static Eval(bb, Lb) {
        return "true" === (bb = bb.match(/\([^()]*\)/g) ? bb.replace(/\([^()]*\)/g, (bb => (bb = bb.slice(1, bb.length - 1), Yb._HandleParenthesisContent(bb, Lb)))) : Yb._HandleParenthesisContent(bb, Lb)) || "false" !== bb && Yb.Eval(bb, Lb)
      }
      static _HandleParenthesisContent(bb, Lb) {
        let Qb;
        Lb = Lb || (bb => "true" === bb);
        const Vb = bb.split("||");
        for (const Hb in Vb)
          if (Object.prototype.hasOwnProperty.call(Vb, Hb)) {
            let bb = Yb._SimplifyNegation(Vb[Hb].trim());
            const Sb = bb.split("&&");
            if (Sb.length > 1)
              for (let Vb = 0; Vb < Sb.length; ++Vb) {
                const Hb = Yb._SimplifyNegation(Sb[Vb].trim());
                if (Qb = "true" !== Hb && "false" !== Hb ? "!" === Hb[0] ? !Lb(Hb.substring(1)) : Lb(Hb) : "true" === Hb, !Qb) {
                  bb = "false";
                  break
                }
              }
            if (Qb || "true" === bb) {
              Qb = !0;
              break
            }
            Qb = "true" !== bb && "false" !== bb ? "!" === bb[0] ? !Lb(bb.substring(1)) : Lb(bb) : "true" === bb
          } return Qb ? "true" : "false"
      }
      static _SimplifyNegation(bb) {
        return "!true" === (bb = (bb = bb.replace(/^[\s!]+/, (bb => (bb = bb.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? bb = "false" : "!false" === bb && (bb = "true"), bb
      }
    }
    class Vb {
      static EnableFor(bb) {
        bb._tags = bb._tags || {}, bb.hasTags = () => Vb.HasTags(bb), bb.addTags = Lb => Vb.AddTagsTo(bb, Lb), bb.removeTags = Lb => Vb.RemoveTagsFrom(bb, Lb), bb.matchesTagsQuery = Lb => Vb.MatchesQuery(bb, Lb)
      }
      static DisableFor(bb) {
        delete bb._tags, delete bb.hasTags, delete bb.addTags, delete bb.removeTags, delete bb.matchesTagsQuery
      }
      static HasTags(bb) {
        if (!bb._tags) return !1;
        const Lb = bb._tags;
        for (const Qb in Lb)
          if (Object.prototype.hasOwnProperty.call(Lb, Qb)) return !0;
        return !1
      }
      static GetTags(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!bb._tags) return null;
        if (Lb) {
          const Lb = [];
          for (const Qb in bb._tags) Object.prototype.hasOwnProperty.call(bb._tags, Qb) && !0 === bb._tags[Qb] && Lb.push(Qb);
          return Lb.join(" ")
        }
        return bb._tags
      }
      static AddTagsTo(bb, Lb) {
        if (!Lb) return;
        if ("string" !== typeof Lb) return;
        const Qb = Lb.split(" ");
        for (const Yb of Qb) Vb._AddTagTo(bb, Yb)
      }
      static _AddTagTo(bb, Lb) {
        "" !== (Lb = Lb.trim()) && "true" !== Lb && "false" !== Lb && (Lb.match(/[\s]/) || Lb.match(/^([!]|([|]|[&]){2})/) || (Vb.EnableFor(bb), bb._tags[Lb] = !0))
      }
      static RemoveTagsFrom(bb, Lb) {
        if (!Vb.HasTags(bb)) return;
        const Qb = Lb.split(" ");
        for (const Yb in Qb) Vb._RemoveTagFrom(bb, Qb[Yb])
      }
      static _RemoveTagFrom(bb, Lb) {
        delete bb._tags[Lb]
      }
      static MatchesQuery(bb, Lb) {
        return void 0 === Lb || ("" === Lb ? Vb.HasTags(bb) : Yb.Eval(Lb, (Lb => Vb.HasTags(bb) && bb._tags[Lb])))
      }
    }
  },
  44345: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    var Yb = Qb(44337),
      Vb = Qb(40655);
    class Hb {
      constructor(bb) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new Vb.c, this._scene = bb
      }
      _prepareBuffers() {
        if (this._vertexBuffers[Yb.j.PositionKind]) return;
        const bb = [];
        bb.push(1, 1), bb.push(-1, 1), bb.push(-1, -1), bb.push(1, -1), this._vertexBuffers[Yb.j.PositionKind] = new Yb.j(this._scene.MG(), bb, Yb.j.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const bb = [];
        bb.push(0), bb.push(1), bb.push(2), bb.push(0), bb.push(2), bb.push(3), this._indexBuffer = this._scene.MG().createIndexBuffer(bb)
      }
      _getActivePostProcesses(bb) {
        const Lb = this._activePostProcesses;
        Lb.length = 0;
        for (let Qb = 0; Qb < bb.length; Qb++) {
          const Yb = bb[Qb];
          Yb && Lb.push(Yb)
        }
        return Lb
      }
      _rebuild() {
        const bb = this._vertexBuffers[Yb.j.PositionKind];
        bb && (bb._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Qb = this._scene.activeCamera;
        return !!Qb && (Lb = Lb || this._getActivePostProcesses(Qb._postProcesses), !(!Lb || 0 === Lb.length || !this._scene.postProcessesEnabled) && (Lb[0].activate(Qb, bb, null !== Lb && void 0 !== Lb), !0))
      }
      directRender(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : bb.length;
        const rb = this._scene.MG();
        for (let fb = 0; fb < Sb; fb++) {
          fb < bb.length - 1 ? bb[fb + 1].activate(this._scene.activeCamera || this._scene, Lb?.texture) : (Lb ? rb.bindFramebuffer(Lb, Yb, void 0, void 0, Qb, Vb) : Hb || rb.restoreDefaultFramebuffer(), rb._debugInsertMarker?.(`post process ${bb[fb].name} output`));
          const Sb = bb[fb],
            mb = Sb.apply();
          mb && (Sb.onBeforeRenderObservable.notifyObservers(mb), this._prepareBuffers(), rb.bindBuffers(this._vertexBuffers, this._indexBuffer, mb), rb.drawElementsType(0, 0, 6), Sb.onAfterRenderObservable.notifyObservers(mb))
        }
        rb.setDepthBuffer(!0), rb.setDepthWrite(!0)
      }
      _finalizeFrame(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Hb = this._scene.activeCamera;
        if (!Hb) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (Yb = Yb || this._getActivePostProcesses(Hb._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const Sb = this._scene.MG();
        for (let rb = 0, fb = Yb.length; rb < fb; rb++) {
          const mb = Yb[rb];
          if (rb < fb - 1 ? mb._outputTexture = Yb[rb + 1].activate(Hb, Lb?.texture) : (Lb ? (Sb.bindFramebuffer(Lb, Qb, void 0, void 0, Vb), mb._outputTexture = Lb) : (Sb.restoreDefaultFramebuffer(), mb._outputTexture = null), Sb._debugInsertMarker?.(`post process ${Yb[rb].name} output`)), bb) break;
          const Ab = mb.apply();
          Ab && (mb.onBeforeRenderObservable.notifyObservers(Ab), this._prepareBuffers(), Sb.bindBuffers(this._vertexBuffers, this._indexBuffer, Ab), Sb.drawElementsType(0, 0, 6), mb.onAfterRenderObservable.notifyObservers(Ab))
        }
        Sb.setDepthBuffer(!0), Sb.setDepthWrite(!0), Sb.setAlphaMode(0)
      }
      dispose() {
        const bb = this._vertexBuffers[Yb.j.PositionKind];
        bb && (bb.dispose(), this._vertexBuffers[Yb.j.PositionKind] = null), this._indexBuffer && (this._scene.MG()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  44367: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb
    });
    var Yb = Qb(44306),
      Vb = Qb(40628);
    const Hb = [],
      Sb = [];
    let rb = !1;

    function fb(bb, Lb) {
      for (; bb.length < Lb;) bb.push(void 0)
    }
    class mb {
      set opaqueSortCompareFn(bb) {
        this._opaqueSortCompareFn = bb || mb.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(bb) {
        this._alphaTestSortCompareFn = bb || mb.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(bb) {
        this._transparentSortCompareFn = bb || mb.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = bb, this._opaqueSubMeshes = new Yb.f(256), this._transparentSubMeshes = new Yb.f(256), this._alphaTestSubMeshes = new Yb.f(256), this._depthOnlySubMeshes = new Yb.f(256), this._particleSystems = new Yb.f(256), this._spriteManagers = new Yb.f(256), this._empty = !0, this._edgesRenderers = new Yb.e(16), this.disableDepthPrePass = !1, this._scene = Lb, this.opaqueSortCompareFn = Qb, this.alphaTestSortCompareFn = Vb, this.transparentSortCompareFn = Hb
      }
      render(bb, Lb, Qb, Yb) {
        let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Sb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          rb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          fb = arguments.length > 8 ? arguments[8] : void 0;
        if (bb) return void bb(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const mb = this._scene.MG();
        Vb && 0 !== this._depthOnlySubMeshes.length && (mb.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), mb.setColorWrite(!0)), Hb && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), Sb && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const Ab = mb.getStencilBuffer();
        if (mb.setStencilBuffer(!1), Lb && this._renderSprites(), Qb && this._renderParticles(Yb), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), rb && (fb || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (mb.setStencilBuffer(Ab), fb) fb(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const bb = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            bb.length && this._renderTransparent(bb)
          } else this._renderTransparent(this._transparentSubMeshes);
          mb.setAlphaMode(0)
        }
        if (mb.setStencilBuffer(!1), Hb && this._edgesRenderers.length) {
          for (let bb = 0; bb < this._edgesRenderers.length; bb++) this._edgesRenderers.data[bb].render();
          mb.setAlphaMode(0)
        }
        mb.setStencilBuffer(Ab)
      }
      _renderOpaqueSorted(bb) {
        mb._RenderSorted(bb, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(bb) {
        mb._RenderSorted(bb, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(bb) {
        mb._RenderSorted(bb, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(bb, Lb, Qb, Yb, Hb) {
        let Ab, Fb = 0;
        const wb = Qb ? Qb.globalPosition : mb._ZeroVector;
        if (Yb && Lb !== mb.PainterSortCompare)
          for (; Fb < bb.length; Fb++) Ab = bb.data[Fb], Ab._alphaIndex = Ab.getMesh().alphaIndex, Ab._distanceToCamera = Vb.l.Distance(Ab.W9().tAb.centerWorld, wb);
        const Xb = bb.length;
        let Gb = bb.data;
        const Tb = Xb !== Gb.length && !rb;
        if (Tb) {
          for (rb = !0, fb(Sb, Xb), Fb = 0; Fb < Xb; Fb++) Sb[Fb] = Gb[Fb];
          Gb = Sb
        } else Xb !== Gb.length && (Gb = Gb.slice(0, Xb));
        try {
          Lb && mb._StableSort(Gb, Xb, Lb), mb._DrawSorted(Gb, Xb, Yb, Hb)
        } finally {
          Tb && (Sb.fill(void 0, 0, Xb), rb = !1)
        }
      }
      static _DrawSorted(bb, Lb, Qb, Yb) {
        let Vb;
        const Hb = bb[0].getMesh().N_();
        for (let Sb = 0; Sb < Lb; Sb++) {
          if (Vb = bb[Sb], Hb._activeMeshesFrozenButKeepClipping && !Vb.isInFrustum(Hb._frustumPlanes)) continue;
          let Lb = !1;
          if (Qb) {
            const bb = Vb.OG();
            if (bb && bb.needDepthPrePass && !Yb) {
              Lb = !0;
              const Qb = bb.N_().MG();
              Qb.setColorWrite(!1), Qb.setAlphaMode(0), Vb.render(!1), Qb.setColorWrite(!0)
            }
          }
          const rb = Vb._renderingMesh;
          !Lb && rb._renderRunFollower(Vb, Qb) || Vb.render(Qb)
        }
      }
      static _StableSort(bb, Lb, Qb) {
        for (let Yb = 0; Yb < Lb; Yb += 16) {
          const Vb = Math.min(Yb + 16, Lb);
          for (let Lb = Yb + 1; Lb < Vb; Lb++) {
            const Vb = bb[Lb];
            let Hb = Yb,
              Sb = Lb;
            for (; Hb < Sb;) {
              const Lb = Hb + Sb >>> 1;
              Qb(Vb, bb[Lb]) < 0 ? Sb = Lb : Hb = Lb + 1
            }
            for (let Qb = Lb; Qb > Hb; Qb--) bb[Qb] = bb[Qb - 1];
            bb[Hb] = Vb
          }
        }
        if (!(Lb <= 16)) {
          fb(Hb, Lb);
          try {
            let Yb = bb,
              Vb = Hb;
            for (let bb = 16; bb < Lb; bb *= 2) {
              for (let Sb = 0; Sb < Lb; Sb += 2 * bb) {
                const Hb = Math.min(Sb + bb, Lb),
                  rb = Math.min(Sb + 2 * bb, Lb);
                let fb = Sb,
                  mb = Hb,
                  Ab = Sb;
                if (Hb < rb && Qb(Yb[Hb], Yb[Hb - 1]) < 0)
                  for (; fb < Hb && mb < rb;) Vb[Ab++] = Qb(Yb[mb], Yb[fb]) < 0 ? Yb[mb++] : Yb[fb++];
                for (; fb < Hb;) Vb[Ab++] = Yb[fb++];
                for (; mb < rb;) Vb[Ab++] = Yb[mb++]
              }
              const Hb = Vb;
              Vb = Yb, Yb = Hb
            }
            if (Yb !== bb)
              for (let Qb = 0; Qb < Lb; Qb++) bb[Qb] = Yb[Qb]
          } finally {
            Hb.fill(void 0, 0, Lb)
          }
        }
      }
      static defaultTransparentSortCompare(bb, Lb) {
        return bb._alphaIndex > Lb._alphaIndex ? 1 : bb._alphaIndex < Lb._alphaIndex ? -1 : mb.backToFrontSortCompare(bb, Lb)
      }
      static backToFrontSortCompare(bb, Lb) {
        return bb._distanceToCamera < Lb._distanceToCamera ? 1 : bb._distanceToCamera > Lb._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(bb, Lb) {
        return bb._distanceToCamera < Lb._distanceToCamera ? -1 : bb._distanceToCamera > Lb._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(bb, Lb) {
        const Qb = bb.getMesh(),
          Yb = Lb.getMesh();
        return Qb.material && Yb.material ? Qb.material.uniqueId - Yb.material.uniqueId : Qb.uniqueId - Yb.uniqueId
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
      dispatch(bb, Lb, Qb) {
        void 0 === Lb && (Lb = bb.getMesh()), void 0 === Qb && (Qb = bb.OG()), null !== Qb && void 0 !== Qb && (Qb.needAlphaBlendingForMesh(Lb) ? this._transparentSubMeshes.push(bb) : Qb.needAlphaTestingForMesh(Lb) ? (Qb.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(bb), this._alphaTestSubMeshes.push(bb)) : (Qb.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(bb), this._opaqueSubMeshes.push(bb)), Lb._renderingGroup = this, Lb._edgesRenderer && Lb.isEnabled() && Lb.isVisible && Lb._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(Lb._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(bb) {
        this._spriteManagers.push(bb), this._empty = !1
      }
      dispatchParticles(bb) {
        this._particleSystems.push(bb), this._empty = !1
      }
      _renderParticles(bb) {
        if (0 === this._particleSystems.length) return;
        const Lb = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let Qb = 0; Qb < this._particleSystems.length; Qb++) {
          const Yb = this._particleSystems.data[Qb];
          if (0 === (Lb && Lb.layerMask & Yb.layerMask)) continue;
          const Vb = Yb.emitter;
          Vb.position && bb && -1 === bb.indexOf(Vb) || this._scene._activeParticles.addCount(Yb.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const bb = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let Lb = 0; Lb < this._spriteManagers.length; Lb++) {
          const Qb = this._spriteManagers.data[Lb];
          0 !== (bb && bb.layerMask & Qb.layerMask) && Qb.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    mb._ZeroVector = Vb.l.Zero()
  },
  44362: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(44367);
    class Vb {}
    class Hb {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(bb) {
        this._disableDepthPrePass = bb;
        for (const Lb of this._renderingGroups) Lb.disableDepthPrePass = bb
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(bb) {
        bb !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = bb, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const bb of this._scene.meshes)
          if (bb.bC)
            for (const Lb of bb.bC) Lb._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const bb of this._scene.spriteManagers) bb._wasDispatched = !1;
        for (const bb of this._scene.YC) bb._wasDispatched = !1
      }
      constructor(bb) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new Vb, this._maintainStateBetweenFrames = !1, this._scene = bb;
        for (let Lb = Hb.MIN_RENDERINGGROUPS; Lb < Hb.MAX_RENDERINGGROUPS; Lb++) this._autoClearDepthStencil[Lb] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(bb) {
        const Lb = bb || 0;
        return this._prepareRenderingGroup(Lb), this._renderingGroups[Lb]
      }
      _clearDepthStencilBuffer() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.MG().clear(null, !1, bb, Lb), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(bb, Lb, Qb, Yb) {
        let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          rb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          fb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          mb = arguments.length > 8 ? arguments[8] : void 0,
          Ab = arguments.length > 9 ? arguments[9] : void 0;
        const Fb = this._renderingGroupInfo;
        Fb.hT = this._scene, Fb.camera = this._scene.activeCamera, Fb.renderingManager = this;
        const wb = Ab ?? this._scene.spriteManagers;
        if (wb && Yb)
          for (let Hb = 0; Hb < wb.length; Hb++) {
            const bb = wb[Hb];
            this.dispatchSprites(bb)
          }
        for (let Xb = Hb.MIN_RENDERINGGROUPS; Xb < Hb.MAX_RENDERINGGROUPS; Xb++) {
          this._depthStencilBufferAlreadyCleaned = Xb === Hb.MIN_RENDERINGGROUPS;
          const Ab = this._renderingGroups[Xb];
          if (!Ab || Ab._empty) continue;
          const wb = 1 << Xb;
          if (Fb.renderingGroupId = Xb, this._scene.onBeforeRenderingGroupObservable.notifyObservers(Fb, wb), Hb.AUTOCLEAR) {
            const bb = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(Xb) : this._autoClearDepthStencil[Xb];
            bb && bb.autoClear && this._clearDepthStencilBuffer(bb.depth, bb.stencil)
          }
          for (let bb = 0, Lb = this._scene._beforeRenderingGroupDrawStage; bb < Lb.length; bb++) {
            Lb[bb].action(Xb)
          }
          Ab.render(bb, Yb, Qb, Lb, Vb, Sb, rb, fb, mb);
          for (let bb = 0, Lb = this._scene._afterRenderingGroupDrawStage; bb < Lb.length; bb++) {
            Lb[bb].action(Xb)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(Fb, wb)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let bb = Hb.MIN_RENDERINGGROUPS; bb < Hb.MAX_RENDERINGGROUPS; bb++) {
            const Lb = this._renderingGroups[bb];
            Lb && Lb.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let bb = Hb.MIN_RENDERINGGROUPS; bb < Hb.MAX_RENDERINGGROUPS; bb++) {
            const Lb = this._renderingGroups[bb];
            Lb && Lb.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let bb = Hb.MIN_RENDERINGGROUPS; bb < Hb.MAX_RENDERINGGROUPS; bb++) {
          const Lb = this._renderingGroups[bb];
          Lb && Lb.dispose()
        }
      }
      _prepareRenderingGroup(bb) {
        void 0 === this._renderingGroups[bb] && (this._renderingGroups[bb] = new Yb.d(bb, this._scene, this._customOpaqueSortCompareFn[bb], this._customAlphaTestSortCompareFn[bb], this._customTransparentSortCompareFn[bb]), this._renderingGroups[bb].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(bb) {
        this.maintainStateBetweenFrames && bb._wasDispatched || (bb._wasDispatched = !0, this.getRenderingGroup(bb.renderingGroupId).dispatchSprites(bb))
      }
      dispatchParticles(bb) {
        this.maintainStateBetweenFrames && bb._wasDispatched || (bb._wasDispatched = !0, this.getRenderingGroup(bb.renderingGroupId).dispatchParticles(bb))
      }
      dispatch(bb, Lb, Qb) {
        void 0 === Lb && (Lb = bb.getMesh()), this.maintainStateBetweenFrames && bb._wasDispatched || (bb._wasDispatched = !0, this.getRenderingGroup(Lb.renderingGroupId).dispatch(bb, Lb, Qb))
      }
      setRenderingOrder(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[bb] = Lb, this._customAlphaTestSortCompareFn[bb] = Qb, this._customTransparentSortCompareFn[bb] = Yb, this._renderingGroups[bb]) {
          const Lb = this._renderingGroups[bb];
          Lb.opaqueSortCompareFn = this._customOpaqueSortCompareFn[bb], Lb.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[bb], Lb.transparentSortCompareFn = this._customTransparentSortCompareFn[bb]
        }
      }
      setRenderingAutoClearDepthStencil(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[bb] = {
          autoClear: Lb,
          depth: Qb,
          stencil: Yb
        }
      }
      getAutoClearDepthStencilSetup(bb) {
        return this._autoClearDepthStencil[bb]
      }
    }
    Hb.MAX_RENDERINGGROUPS = 4, Hb.MIN_RENDERINGGROUPS = 0, Hb.AUTOCLEAR = !0
  },
  44093: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    class Yb {
      constructor(bb) {
        this._supportBlendParametersPerTarget = bb, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(bb) {
        this.setAlphaBlend(bb)
      }
      setAlphaBlend(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[Lb] !== bb && (bb ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[Lb] = bb, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(bb, Lb, Qb, Yb) {
        this._blendConstants[0] === bb && this._blendConstants[1] === Lb && this._blendConstants[2] === Qb && this._blendConstants[3] === Yb || (this._blendConstants[0] = bb, this._blendConstants[1] = Lb, this._blendConstants[2] = Qb, this._blendConstants[3] = Yb, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(bb, Lb, Qb, Yb) {
        const Vb = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[Vb + 0] === bb && this._blendFunctionParameters[Vb + 1] === Lb && this._blendFunctionParameters[Vb + 2] === Qb && this._blendFunctionParameters[Vb + 3] === Yb || (this._blendFunctionParameters[Vb + 0] = bb, this._blendFunctionParameters[Vb + 1] = Lb, this._blendFunctionParameters[Vb + 2] = Qb, this._blendFunctionParameters[Vb + 3] = Yb, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(bb, Lb) {
        const Qb = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[Qb + 0] === bb && this._blendEquationParameters[Qb + 1] === Lb || (this._blendEquationParameters[Qb + 0] = bb, this._blendEquationParameters[Qb + 1] = Lb, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== Lb && (this._numTargets = Lb, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== Qb && (this._blendDisabledTargetsMask = Qb, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (bb.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === Lb || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (Lb > 1 && 0 !== Qb && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & Qb) ? bb.enable(bb.BLEND) : bb.disable(bb.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (bb.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (bb.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const Yb = bb;
        if (this._isAlphaBlendDirty) {
          for (let Vb = 0; Vb < Lb; Vb++) {
            const Lb = Vb < this._numTargetEnabled ? Vb : 0;
            this._alphaBlend[Lb] && 0 === (Qb & 1 << Vb) ? Yb.enableIndexed(bb.BLEND, Vb) : Yb.disableIndexed(bb.BLEND, Vb)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let bb = 0; bb < Lb; bb++) {
            const Lb = bb < this._numTargetEnabled ? 4 * bb : 0;
            Yb.blendFuncSeparateIndexed(bb, this._blendFunctionParameters[Lb + 0], this._blendFunctionParameters[Lb + 1], this._blendFunctionParameters[Lb + 2], this._blendFunctionParameters[Lb + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let bb = 0; bb < Lb; bb++) {
            const Lb = bb < this._numTargetEnabled ? 2 * bb : 0;
            Yb.blendEquationSeparateIndexed(bb, this._blendEquationParameters[Lb + 0], this._blendEquationParameters[Lb + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(bb, Lb) {
        let Qb = 32774;
        switch (bb) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Lb);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Lb);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, Lb);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, Lb);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, Lb);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, Lb);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, Lb);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, Lb);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, Lb);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, Lb);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Lb);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, Lb);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, Lb);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, Lb);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, Lb);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, Lb);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Lb), Qb = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Lb), Qb = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, Lb);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, Lb)
        }
        this.setAlphaEquationParameters(Qb, Qb, Lb)
      }
    }
  },
  44393: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    class Yb {}
    Yb._IsPickingAvailable = !1
  },
  44283: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rQ,
      g: () => HQ
    });
    var Yb = Qb(44290),
      Vb = Qb(44076),
      Hb = Qb(44091),
      Sb = Qb(40655),
      rb = Qb(44306);
    class fb {
      constructor() {
        this._count = 0, this._data = {}
      }
      qD(bb) {
        this.clear(), bb.forEach(((bb, Lb) => this.add(bb, Lb)))
      }
      get(bb) {
        const Lb = this._data[bb];
        if (void 0 !== Lb) return Lb
      }
      getOrAddWithFactory(bb, Lb) {
        let Qb = this.get(bb);
        return void 0 !== Qb || (Qb = Lb(bb), Qb && this.add(bb, Qb)), Qb
      }
      getOrAdd(bb, Lb) {
        const Qb = this.get(bb);
        return void 0 !== Qb ? Qb : (this.add(bb, Lb), Lb)
      }
      contains(bb) {
        return void 0 !== this._data[bb]
      }
      add(bb, Lb) {
        return void 0 === this._data[bb] && (this._data[bb] = Lb, ++this._count, !0)
      }
      set(bb, Lb) {
        return void 0 !== this._data[bb] && (this._data[bb] = Lb, !0)
      }
      getAndRemove(bb) {
        const Lb = this.get(bb);
        return void 0 !== Lb ? (delete this._data[bb], --this._count, Lb) : null
      }
      remove(bb) {
        return !!this.contains(bb) && (delete this._data[bb], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(bb) {
        for (const Lb in this._data) {
          bb(Lb, this._data[Lb])
        }
      }
      first(bb) {
        for (const Lb in this._data) {
          const Qb = bb(Lb, this._data[Lb]);
          if (Qb) return Qb
        }
        return null
      }
    }
    var mb = Qb(44211),
      Ab = Qb(40628),
      Fb = Qb(44312),
      wb = Qb(44326),
      Xb = Qb(44333);
    class Gb {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        this.source = bb, this.pointerX = Lb, this.pointerY = Qb, this.meshUnderPointer = Yb, this.sourceEvent = Vb, this.additionalData = Hb
      }
      static CreateNew(bb, Lb, Qb) {
        const Yb = bb.N_();
        return new Gb(bb, Yb.pointerX, Yb.pointerY, Yb.meshUnderPointer || bb, Lb, Qb)
      }
      static CreateNewFromSprite(bb, Lb, Qb, Yb) {
        return new Gb(bb, Lb.pointerX, Lb.pointerY, Lb.meshUnderPointer, Qb, Yb)
      }
      static CreateNewFromScene(bb, Lb) {
        return new Gb(null, bb.pointerX, bb.pointerY, bb.meshUnderPointer, Lb)
      }
      static CreateNewFromPrimitive(bb, Lb, Qb, Yb) {
        return new Gb(bb, Lb.x, Lb.y, null, Qb, Yb)
      }
    }
    var Tb = Qb(44345),
      kb = Qb(44354),
      ib = Qb(44362),
      ab = Qb(44373),
      lb = Qb(44044),
      Nb = Qb(40647),
      sb = Qb(44066),
      xb = Qb(44382);
    class zb {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const bb in zb.Triggers)
          if (Object.prototype.hasOwnProperty.call(zb.Triggers, bb)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const bb in zb.Triggers)
          if (Object.prototype.hasOwnProperty.call(zb.Triggers, bb)) {
            const Lb = parseInt(bb);
            if (Lb >= 1 && Lb <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(bb) {
        for (const Lb in zb.Triggers)
          if (Object.prototype.hasOwnProperty.call(zb.Triggers, Lb)) {
            if (parseInt(Lb) === bb) return !0
          } return !1
      }
    }
    zb.Triggers = {};
    var Pb, gb, Jb, eb, Kb, pb, Mb, ob = Qb(44384);
    ! function(bb) {
      bb[bb.Generic = 0] = "Generic", bb[bb.Keyboard = 1] = "Keyboard", bb[bb.Mouse = 2] = "Mouse", bb[bb.Touch = 3] = "Touch", bb[bb.DualShock = 4] = "DualShock", bb[bb.Xbox = 5] = "Xbox", bb[bb.Switch = 6] = "Switch", bb[bb.DualSense = 7] = "DualSense"
    }(Pb || (Pb = {})),
    function(bb) {
      bb[bb.Horizontal = 0] = "Horizontal", bb[bb.Vertical = 1] = "Vertical", bb[bb.LeftClick = 2] = "LeftClick", bb[bb.MiddleClick = 3] = "MiddleClick", bb[bb.RightClick = 4] = "RightClick", bb[bb.BrowserBack = 5] = "BrowserBack", bb[bb.BrowserForward = 6] = "BrowserForward", bb[bb.MouseWheelX = 7] = "MouseWheelX", bb[bb.MouseWheelY = 8] = "MouseWheelY", bb[bb.MouseWheelZ = 9] = "MouseWheelZ", bb[bb.Move = 12] = "Move"
    }(gb || (gb = {})),
    function(bb) {
      bb[bb.Horizontal = 0] = "Horizontal", bb[bb.Vertical = 1] = "Vertical", bb[bb.LeftClick = 2] = "LeftClick", bb[bb.MiddleClick = 3] = "MiddleClick", bb[bb.RightClick = 4] = "RightClick", bb[bb.BrowserBack = 5] = "BrowserBack", bb[bb.BrowserForward = 6] = "BrowserForward", bb[bb.MouseWheelX = 7] = "MouseWheelX", bb[bb.MouseWheelY = 8] = "MouseWheelY", bb[bb.MouseWheelZ = 9] = "MouseWheelZ", bb[bb.DeltaHorizontal = 10] = "DeltaHorizontal", bb[bb.DeltaVertical = 11] = "DeltaVertical"
    }(Jb || (Jb = {})),
    function(bb) {
      bb[bb.Cross = 0] = "Cross", bb[bb.Circle = 1] = "Circle", bb[bb.Square = 2] = "Square", bb[bb.Triangle = 3] = "Triangle", bb[bb.L1 = 4] = "L1", bb[bb.R1 = 5] = "R1", bb[bb.L2 = 6] = "L2", bb[bb.R2 = 7] = "R2", bb[bb.Share = 8] = "Share", bb[bb.Options = 9] = "Options", bb[bb.L3 = 10] = "L3", bb[bb.R3 = 11] = "R3", bb[bb.DPadUp = 12] = "DPadUp", bb[bb.DPadDown = 13] = "DPadDown", bb[bb.DPadLeft = 14] = "DPadLeft", bb[bb.DPadRight = 15] = "DPadRight", bb[bb.Home = 16] = "Home", bb[bb.TouchPad = 17] = "TouchPad", bb[bb.LStickXAxis = 18] = "LStickXAxis", bb[bb.LStickYAxis = 19] = "LStickYAxis", bb[bb.RStickXAxis = 20] = "RStickXAxis", bb[bb.RStickYAxis = 21] = "RStickYAxis"
    }(eb || (eb = {})),
    function(bb) {
      bb[bb.Cross = 0] = "Cross", bb[bb.Circle = 1] = "Circle", bb[bb.Square = 2] = "Square", bb[bb.Triangle = 3] = "Triangle", bb[bb.L1 = 4] = "L1", bb[bb.R1 = 5] = "R1", bb[bb.L2 = 6] = "L2", bb[bb.R2 = 7] = "R2", bb[bb.Create = 8] = "Create", bb[bb.Options = 9] = "Options", bb[bb.L3 = 10] = "L3", bb[bb.R3 = 11] = "R3", bb[bb.DPadUp = 12] = "DPadUp", bb[bb.DPadDown = 13] = "DPadDown", bb[bb.DPadLeft = 14] = "DPadLeft", bb[bb.DPadRight = 15] = "DPadRight", bb[bb.Home = 16] = "Home", bb[bb.TouchPad = 17] = "TouchPad", bb[bb.LStickXAxis = 18] = "LStickXAxis", bb[bb.LStickYAxis = 19] = "LStickYAxis", bb[bb.RStickXAxis = 20] = "RStickXAxis", bb[bb.RStickYAxis = 21] = "RStickYAxis"
    }(Kb || (Kb = {})),
    function(bb) {
      bb[bb.A = 0] = "A", bb[bb.B = 1] = "B", bb[bb.X = 2] = "X", bb[bb.Y = 3] = "Y", bb[bb.LB = 4] = "LB", bb[bb.RB = 5] = "RB", bb[bb.LT = 6] = "LT", bb[bb.RT = 7] = "RT", bb[bb.Back = 8] = "Back", bb[bb.Start = 9] = "Start", bb[bb.LS = 10] = "LS", bb[bb.RS = 11] = "RS", bb[bb.DPadUp = 12] = "DPadUp", bb[bb.DPadDown = 13] = "DPadDown", bb[bb.DPadLeft = 14] = "DPadLeft", bb[bb.DPadRight = 15] = "DPadRight", bb[bb.Home = 16] = "Home", bb[bb.LStickXAxis = 17] = "LStickXAxis", bb[bb.LStickYAxis = 18] = "LStickYAxis", bb[bb.RStickXAxis = 19] = "RStickXAxis", bb[bb.RStickYAxis = 20] = "RStickYAxis"
    }(pb || (pb = {})),
    function(bb) {
      bb[bb.B = 0] = "B", bb[bb.A = 1] = "A", bb[bb.Y = 2] = "Y", bb[bb.X = 3] = "X", bb[bb.L = 4] = "L", bb[bb.R = 5] = "R", bb[bb.ZL = 6] = "ZL", bb[bb.ZR = 7] = "ZR", bb[bb.Minus = 8] = "Minus", bb[bb.Plus = 9] = "Plus", bb[bb.LS = 10] = "LS", bb[bb.RS = 11] = "RS", bb[bb.DPadUp = 12] = "DPadUp", bb[bb.DPadDown = 13] = "DPadDown", bb[bb.DPadLeft = 14] = "DPadLeft", bb[bb.DPadRight = 15] = "DPadRight", bb[bb.Home = 16] = "Home", bb[bb.Capture = 17] = "Capture", bb[bb.LStickXAxis = 18] = "LStickXAxis", bb[bb.LStickYAxis = 19] = "LStickYAxis", bb[bb.RStickXAxis = 20] = "RStickXAxis", bb[bb.RStickYAxis = 21] = "RStickYAxis"
    }(Mb || (Mb = {}));
    var jb = Qb(44391);
    class Ib {
      static CreateDeviceEvent(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        switch (bb) {
          case Pb.Keyboard:
            return this._CreateKeyboardEvent(Qb, Yb, Vb, Hb);
          case Pb.Mouse:
            if (Qb === gb.MouseWheelX || Qb === gb.MouseWheelY || Qb === gb.MouseWheelZ) return this._CreateWheelEvent(bb, Lb, Qb, Yb, Vb, Hb);
          case Pb.Touch:
            return this._CreatePointerEvent(bb, Lb, Qb, Yb, Vb, Hb, Sb);
          default:
            throw `Unable to generate event for device ${Pb[bb]}`
        }
      }
      static _CreatePointerEvent(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const rb = this._CreateMouseEvent(bb, Lb, Qb, Yb, Vb, Hb);
        bb === Pb.Mouse ? (rb.deviceType = Pb.Mouse, rb.pointerId = 1, rb.pointerType = "mouse") : (rb.deviceType = Pb.Touch, rb.pointerId = Sb ?? Lb, rb.pointerType = "touch");
        let fb = 0;
        return fb += Vb.pollInput(bb, Lb, gb.LeftClick), fb += 2 * Vb.pollInput(bb, Lb, gb.RightClick), fb += 4 * Vb.pollInput(bb, Lb, gb.MiddleClick), rb.buttons = fb, Qb === gb.Move ? rb.type = "pointermove" : Qb >= gb.LeftClick && Qb <= gb.RightClick && (rb.type = 1 === Yb ? "pointerdown" : "pointerup", rb.button = Qb - 2), rb
      }
      static _CreateWheelEvent(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = this._CreateMouseEvent(bb, Lb, Qb, Yb, Vb, Hb);
        switch (Sb.pointerId = 1, Sb.type = "wheel", Sb.deltaMode = jb.b.DOM_DELTA_PIXEL, Sb.deltaX = 0, Sb.deltaY = 0, Sb.deltaZ = 0, Qb) {
          case gb.MouseWheelX:
            Sb.deltaX = Yb;
            break;
          case gb.MouseWheelY:
            Sb.deltaY = Yb;
            break;
          case gb.MouseWheelZ:
            Sb.deltaZ = Yb
        }
        return Sb
      }
      static _CreateMouseEvent(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = this._CreateEvent(Hb),
          rb = Vb.pollInput(bb, Lb, gb.Horizontal),
          fb = Vb.pollInput(bb, Lb, gb.Vertical);
        return Hb ? (Sb.movementX = 0, Sb.movementY = 0, Sb.offsetX = Sb.movementX - Hb.getBoundingClientRect().x, Sb.offsetY = Sb.movementY - Hb.getBoundingClientRect().y) : (Sb.movementX = Vb.pollInput(bb, Lb, 10), Sb.movementY = Vb.pollInput(bb, Lb, 11), Sb.offsetX = 0, Sb.offsetY = 0), this._CheckNonCharacterKeys(Sb, Vb), Sb.clientX = rb, Sb.clientY = fb, Sb.x = rb, Sb.y = fb, Sb.deviceType = bb, Sb.deviceSlot = Lb, Sb.inputIndex = Qb, Sb
      }
      static _CreateKeyboardEvent(bb, Lb, Qb, Yb) {
        const Vb = this._CreateEvent(Yb);
        return this._CheckNonCharacterKeys(Vb, Qb), Vb.deviceType = Pb.Keyboard, Vb.deviceSlot = 0, Vb.inputIndex = bb, Vb.type = 1 === Lb ? "keydown" : "keyup", Vb.key = String.fromCharCode(bb), Vb.keyCode = bb, Vb
      }
      static _CheckNonCharacterKeys(bb, Lb) {
        const Qb = Lb.isDeviceAvailable(Pb.Keyboard),
          Yb = Qb && 1 === Lb.pollInput(Pb.Keyboard, 0, 18),
          Vb = Qb && 1 === Lb.pollInput(Pb.Keyboard, 0, 17),
          Hb = Qb && (1 === Lb.pollInput(Pb.Keyboard, 0, 91) || 1 === Lb.pollInput(Pb.Keyboard, 0, 92) || 1 === Lb.pollInput(Pb.Keyboard, 0, 93)),
          Sb = Qb && 1 === Lb.pollInput(Pb.Keyboard, 0, 16);
        bb.altKey = Yb, bb.ctrlKey = Vb, bb.metaKey = Hb, bb.shiftKey = Sb
      }
      static _CreateEvent(bb) {
        const Lb = {
          preventDefault: () => {}
        };
        return Lb.target = bb, Lb
      }
    }
    class Eb {
      constructor(bb, Lb, Qb) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(bb, Lb, ((bb, Lb, Yb, Vb) => {
          const Hb = Ib.CreateDeviceEvent(bb, Lb, Yb, Vb, this);
          Qb(bb, Lb, Hb)
        })) : this._createDummyNativeInput()
      }
      pollInput(bb, Lb, Qb) {
        return this._nativeInput.pollInput(bb, Lb, Qb)
      }
      isDeviceAvailable(bb) {
        return bb === Pb.Mouse || bb === Pb.Touch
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
    const Ob = Object.keys(gb).length / 2;
    class Bb {
      constructor(bb, Lb, Qb, Vb) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = Yb.g.IsSafari(), this._usingMacOs = (0, lb.f)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = bb => {}, this._keyboardUpEvent = bb => {}, this._keyboardBlurEvent = bb => {}, this._pointerMoveEvent = bb => {}, this._pointerDownEvent = bb => {}, this._pointerUpEvent = bb => {}, this._pointerCancelEvent = bb => {}, this._pointerCancelTouch = bb => {}, this._pointerLeaveEvent = bb => {}, this._pointerWheelEvent = bb => {}, this._pointerBlurEvent = bb => {}, this._pointerMacOsChromeOutEvent = bb => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, lb.f)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, lb.f)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = bb => {}, this._gamepadDisconnectedEvent = bb => {}, this._eventPrefix = Yb.g.GetPointerPrefix(bb), this._engine = bb, this._onDeviceConnected = Lb, this._onDeviceDisconnected = Qb, this._onInputChanged = Vb, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(bb, Lb, Qb) {
        const Vb = this._inputs[bb][Lb];
        if (!Vb) throw `Unable to find device ${Pb[bb]}`;
        bb >= Pb.DualShock && bb <= Pb.DualSense && this._updateDevice(bb, Lb, Qb);
        const Hb = Vb[Qb];
        if (void 0 === Hb) throw `Unable to find input ${Qb} for device ${Pb[bb]} in slot ${Lb}`;
        return Qb === gb.Move && Yb.g.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Hb
      }
      isDeviceAvailable(bb) {
        return void 0 !== this._inputs[bb]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const bb = this?._engine.getInputElement();
        if (bb && (!this._eventsAttached || this._elementToAttachTo !== bb)) {
          if (this._disableEvents(), this._inputs)
            for (const bb of this._inputs)
              if (bb)
                for (const Lb in bb) {
                  const Qb = bb[+Lb];
                  if (Qb)
                    for (let bb = 0; bb < Qb.length; bb++) Qb[bb] = 0
                }
          this._elementToAttachTo = bb, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const bb = navigator.getGamepads();
          for (const Lb of bb) Lb && this._addGamePad(Lb)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(Pb.Mouse, 0, 0, 0)
      }
      _addGamePad(bb) {
        const Lb = this._getGamepadDeviceType(bb.id),
          Qb = bb.index;
        this._gamepads = this._gamepads || new Array(bb.index + 1), this._registerDevice(Lb, Qb, bb.buttons.length + bb.axes.length), this._gamepads[Qb] = Lb
      }
      _addPointerDevice(bb, Lb, Qb, Yb) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(bb, Lb, Ob);
        const Vb = this._inputs[bb][Lb];
        Vb[0] = Qb, Vb[1] = Yb
      }
      _registerDevice(bb, Lb, Qb) {
        if (void 0 === Lb) throw `Unable to register device ${Pb[bb]} to undefined slot.`;
        if (this._inputs[bb] || (this._inputs[bb] = {}), !this._inputs[bb][Lb]) {
          const Yb = new Array(Qb);
          Yb.fill(0), this._inputs[bb][Lb] = Yb, this._onDeviceConnected(bb, Lb)
        }
      }
      _unregisterDevice(bb, Lb) {
        this._inputs[bb][Lb] && (delete this._inputs[bb][Lb], this._onDeviceDisconnected(bb, Lb))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = bb => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Pb.Keyboard, 0, 255));
          const Lb = this._inputs[Pb.Keyboard][0];
          if (Lb) {
            Lb[bb.keyCode] = 1;
            const Qb = bb;
            Qb.inputIndex = bb.keyCode, this._usingMacOs && bb.metaKey && "Meta" !== bb.key && (this._metaKeys.includes(bb.keyCode) || this._metaKeys.push(bb.keyCode)), this._onInputChanged(Pb.Keyboard, 0, Qb)
          }
        }, this._keyboardUpEvent = bb => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Pb.Keyboard, 0, 255));
          const Lb = this._inputs[Pb.Keyboard][0];
          if (Lb) {
            Lb[bb.keyCode] = 0;
            const Qb = bb;
            if (Qb.inputIndex = bb.keyCode, this._usingMacOs && "Meta" === bb.key && this._metaKeys.length > 0) {
              for (const bb of this._metaKeys) {
                const Qb = Ib.CreateDeviceEvent(Pb.Keyboard, 0, bb, 0, this, this._elementToAttachTo);
                Lb[bb] = 0, this._onInputChanged(Pb.Keyboard, 0, Qb)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(Pb.Keyboard, 0, Qb)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const bb = this._inputs[Pb.Keyboard][0];
            for (let Lb = 0; Lb < bb.length; Lb++)
              if (0 !== bb[Lb]) {
                bb[Lb] = 0;
                const Qb = Ib.CreateDeviceEvent(Pb.Keyboard, 0, Lb, 0, this, this._elementToAttachTo);
                this._onInputChanged(Pb.Keyboard, 0, Qb)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, lb.f)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let Yb = 0; Yb < this._maxTouchPoints; Yb++) this._activeTouchIds[Yb] = -1;
        this._pointerMoveEvent = bb => {
          const Lb = this._getPointerType(bb);
          let Qb = Lb === Pb.Mouse ? 0 : this._activeTouchIds.indexOf(bb.pointerId);
          if (Lb === Pb.Touch && -1 === Qb) {
            if (0 === bb.buttons) return;
            const Vb = this._activeTouchIds.indexOf(-1);
            if (!(Vb >= 0)) return void Yb.g.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            Qb = Vb, this._activeTouchIds[Vb] = bb.pointerId, this._onDeviceConnected(Lb, Qb)
          }
          this._inputs[Lb] || (this._inputs[Lb] = {}), this._inputs[Lb][Qb] || this._addPointerDevice(Lb, Qb, bb.clientX, bb.clientY);
          const Vb = this._inputs[Lb][Qb];
          if (Vb) {
            const Yb = bb;
            Yb.inputIndex = gb.Move, Vb[gb.Horizontal] = bb.clientX, Vb[gb.Vertical] = bb.clientY, Lb === Pb.Touch && 0 === Vb[gb.LeftClick] && (Vb[gb.LeftClick] = 1), void 0 === bb.pointerId && (bb.pointerId = this._mouseId), this._onInputChanged(Lb, Qb, Yb), this._usingSafari || -1 === bb.button || (Yb.inputIndex = bb.button + 2, Vb[bb.button + 2] = Vb[bb.button + 2] ? 0 : 1, this._onInputChanged(Lb, Qb, Yb))
          }
        }, this._pointerDownEvent = bb => {
          const Lb = this._getPointerType(bb);
          let Qb = Lb === Pb.Mouse ? 0 : bb.pointerId;
          if (Lb === Pb.Touch) {
            let Lb = this._activeTouchIds.indexOf(bb.pointerId);
            if (-1 === Lb && (Lb = this._activeTouchIds.indexOf(-1)), !(Lb >= 0)) return void Yb.g.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            Qb = Lb, this._activeTouchIds[Lb] = bb.pointerId
          }
          this._inputs[Lb] || (this._inputs[Lb] = {}), this._inputs[Lb][Qb] ? Lb === Pb.Touch && this._onDeviceConnected(Lb, Qb) : this._addPointerDevice(Lb, Qb, bb.clientX, bb.clientY);
          const Vb = this._inputs[Lb][Qb];
          if (Vb) {
            const Yb = Vb[gb.Horizontal],
              Sb = Vb[gb.Vertical];
            if (Lb === Pb.Mouse) {
              if (void 0 === bb.pointerId && (bb.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (Hb) {}
            } else if (bb.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(bb.pointerId)
            } catch (Hb) {}
            Vb[gb.Horizontal] = bb.clientX, Vb[gb.Vertical] = bb.clientY, Vb[bb.button + 2] = 1;
            const rb = bb;
            rb.inputIndex = bb.button + 2, this._onInputChanged(Lb, Qb, rb), Yb === bb.clientX && Sb === bb.clientY || (rb.inputIndex = gb.Move, this._onInputChanged(Lb, Qb, rb))
          }
        }, this._pointerUpEvent = bb => {
          const Lb = this._getPointerType(bb),
            Qb = Lb === Pb.Mouse ? 0 : this._activeTouchIds.indexOf(bb.pointerId);
          if (Lb === Pb.Touch) {
            if (-1 === Qb) return;
            this._activeTouchIds[Qb] = -1
          }
          const Yb = this._inputs[Lb]?.[Qb];
          let Vb = bb.button,
            Hb = Yb && 0 !== Yb[Vb + 2];
          if (!Hb && this._isUsingFirefox && this._usingMacOs && Yb && (Vb = 2 === Vb ? 0 : 2, Hb = 0 !== Yb[Vb + 2]), Hb) {
            const Hb = Yb[gb.Horizontal],
              Sb = Yb[gb.Vertical];
            Yb[gb.Horizontal] = bb.clientX, Yb[gb.Vertical] = bb.clientY, Yb[Vb + 2] = 0;
            const rb = bb;
            void 0 === bb.pointerId && (bb.pointerId = this._mouseId), Hb === bb.clientX && Sb === bb.clientY || (rb.inputIndex = gb.Move, this._onInputChanged(Lb, Qb, rb)), rb.inputIndex = Vb + 2, Lb === Pb.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : bb.pointerId && this._elementToAttachTo.hasPointerCapture?.(bb.pointerId) && this._elementToAttachTo.releasePointerCapture(bb.pointerId), this._onInputChanged(Lb, Qb, rb), Lb === Pb.Touch && this._onDeviceDisconnected(Lb, Qb)
          }
        }, this._pointerCancelTouch = bb => {
          const Lb = this._activeTouchIds.indexOf(bb);
          if (-1 === Lb) return;
          this._elementToAttachTo.hasPointerCapture?.(bb) && this._elementToAttachTo.releasePointerCapture(bb), this._inputs[Pb.Touch][Lb][gb.LeftClick] = 0;
          const Qb = Ib.CreateDeviceEvent(Pb.Touch, Lb, gb.LeftClick, 0, this, this._elementToAttachTo, bb);
          this._onInputChanged(Pb.Touch, Lb, Qb), this._activeTouchIds[Lb] = -1, this._onDeviceDisconnected(Pb.Touch, Lb)
        }, this._pointerCancelEvent = bb => {
          if ("mouse" === bb.pointerType) {
            const bb = this._inputs[Pb.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Lb = gb.LeftClick; Lb <= gb.BrowserForward; Lb++)
              if (1 === bb[Lb]) {
                bb[Lb] = 0;
                const Qb = Ib.CreateDeviceEvent(Pb.Mouse, 0, Lb, 0, this, this._elementToAttachTo);
                this._onInputChanged(Pb.Mouse, 0, Qb)
              }
          } else this._pointerCancelTouch(bb.pointerId)
        }, this._pointerLeaveEvent = bb => {
          "pen" === bb.pointerType && this._pointerCancelTouch(bb.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let bb = !1;
        const Lb = function() {};
        try {
          const Qb = Object.defineProperty({}, "passive", {
            get: function() {
              bb = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", Lb, Qb), this._elementToAttachTo.removeEventListener("test", Lb, Qb)
        } catch (Qb) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(Pb.Mouse)) {
            const bb = this._inputs[Pb.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Lb = gb.LeftClick; Lb <= gb.BrowserForward; Lb++)
              if (1 === bb[Lb]) {
                bb[Lb] = 0;
                const Qb = Ib.CreateDeviceEvent(Pb.Mouse, 0, Lb, 0, this, this._elementToAttachTo);
                this._onInputChanged(Pb.Mouse, 0, Qb)
              }
          }
          if (this.isDeviceAvailable(Pb.Touch)) {
            const bb = this._inputs[Pb.Touch];
            for (let Lb = 0; Lb < this._activeTouchIds.length; Lb++) {
              const Qb = this._activeTouchIds[Lb];
              if (this._elementToAttachTo.hasPointerCapture?.(Qb) && this._elementToAttachTo.releasePointerCapture(Qb), -1 !== Qb && 1 === bb[Lb]?.[gb.LeftClick]) {
                bb[Lb][gb.LeftClick] = 0;
                const Yb = Ib.CreateDeviceEvent(Pb.Touch, Lb, gb.LeftClick, 0, this, this._elementToAttachTo, Qb);
                this._onInputChanged(Pb.Touch, Lb, Yb), this._activeTouchIds[Lb] = -1, this._onDeviceDisconnected(Pb.Touch, Lb)
              }
            }
          }
        }, this._pointerWheelEvent = bb => {
          const Lb = Pb.Mouse;
          this._inputs[Lb] || (this._inputs[Lb] = []), this._inputs[Lb][0] || (this._pointerActive = !0, this._registerDevice(Lb, 0, Ob));
          const Qb = this._inputs[Lb][0];
          if (Qb) {
            Qb[gb.MouseWheelX] = bb.deltaX || 0, Qb[gb.MouseWheelY] = bb.deltaY || bb.wheelDelta || 0, Qb[gb.MouseWheelZ] = bb.deltaZ || 0;
            const Yb = bb;
            void 0 === bb.pointerId && (bb.pointerId = this._mouseId), 0 !== Qb[gb.MouseWheelX] && (Yb.inputIndex = gb.MouseWheelX, this._onInputChanged(Lb, 0, Yb)), 0 !== Qb[gb.MouseWheelY] && (Yb.inputIndex = gb.MouseWheelY, this._onInputChanged(Lb, 0, Yb)), 0 !== Qb[gb.MouseWheelZ] && (Yb.inputIndex = gb.MouseWheelZ, this._onInputChanged(Lb, 0, Yb))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = bb => {
          bb.buttons > 1 && this._pointerCancelEvent(bb)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!bb && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(Pb.Mouse)) {
            const bb = this._inputs[Pb.Mouse][0];
            bb[gb.MouseWheelX] = 0, bb[gb.MouseWheelY] = 0, bb[gb.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = bb => {
          this._addGamePad(bb.gamepad)
        }, this._gamepadDisconnectedEvent = bb => {
          if (this._gamepads) {
            const Lb = this._getGamepadDeviceType(bb.gamepad.id),
              Qb = bb.gamepad.index;
            this._unregisterDevice(Lb, Qb), delete this._gamepads[Qb]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(bb, Lb, Qb) {
        const Yb = navigator.getGamepads()[Lb];
        if (Yb && bb === this._gamepads[Lb]) {
          const Vb = this._inputs[bb][Lb];
          Qb >= Yb.buttons.length ? Vb[Qb] = Yb.axes[Qb - Yb.buttons.length].valueOf() : Vb[Qb] = Yb.buttons[Qb].value
        }
      }
      _getGamepadDeviceType(bb) {
        return -1 !== bb.indexOf("054c") ? -1 !== bb.indexOf("0ce6") ? Pb.DualSense : Pb.DualShock : -1 !== bb.indexOf("Xbox One") || -1 !== bb.search("Xbox 360") || -1 !== bb.search("xinput") || -1 !== bb.indexOf("045e") && -1 === bb.indexOf("Surface Dock") ? Pb.Xbox : -1 !== bb.indexOf("057e") ? Pb.Switch : Pb.Generic
      }
      _getPointerType(bb) {
        let Lb = Pb.Mouse;
        return ("touch" === bb.pointerType || "pen" === bb.pointerType || bb.touches) && (Lb = Pb.Touch), Lb
      }
    }
    class hb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = Lb, this.deviceSlot = Qb, this.onInputChangedObservable = new Sb.c, this._deviceInputSystem = bb
      }
      getInput(bb) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, bb)
      }
    }
    class tb {
      constructor(bb) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = bb => {
          for (let Lb = 0; Lb < this._devices.length; Lb++) {
            const Qb = this._devices[Lb];
            for (const Yb in Qb) {
              const Qb = +Yb;
              bb._addDevice(new hb(this._deviceInputSystem, Lb, Qb))
            }
          }
          this._registeredManagers.push(bb)
        }, this.unregisterManager = bb => {
          const Lb = this._registeredManagers.indexOf(bb);
          Lb > -1 && this._registeredManagers.splice(Lb, 1)
        };
        const Lb = Object.keys(Pb).length / 2;
        this._devices = new Array(Lb);
        const Qb = (bb, Lb) => {
            this._devices[bb] || (this._devices[bb] = new Array), this._devices[bb][Lb] || (this._devices[bb][Lb] = Lb);
            for (const Qb of this._registeredManagers) {
              const Yb = new hb(this._deviceInputSystem, bb, Lb);
              Qb._addDevice(Yb)
            }
          },
          Yb = (bb, Lb) => {
            this._devices[bb]?.[Lb] && delete this._devices[bb][Lb];
            for (const Qb of this._registeredManagers) Qb._removeDevice(bb, Lb)
          },
          Vb = (bb, Lb, Qb) => {
            if (Qb)
              for (const Yb of this._registeredManagers) Yb._onInputChanged(bb, Lb, Qb)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new Eb(Qb, Yb, Vb) : this._deviceInputSystem = new Bb(bb, Qb, Yb, Vb)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class Cb {
      getDeviceSource(bb, Lb) {
        if (void 0 === Lb) {
          if (void 0 === this._firstDevice[bb]) return null;
          Lb = this._firstDevice[bb]
        }
        return this._devices[bb] && void 0 !== this._devices[bb][Lb] ? this._devices[bb][Lb] : null
      }
      getDeviceSources(bb) {
        return this._devices[bb] ? this._devices[bb].filter((bb => !!bb)) : []
      }
      constructor(bb) {
        const Lb = Object.keys(Pb).length / 2;
        this._devices = new Array(Lb), this._firstDevice = new Array(Lb), this._engine = bb, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new tb(bb)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Sb.c((bb => {
          for (const Lb of this._devices)
            if (Lb)
              for (const Qb of Lb) Qb && this.onDeviceConnectedObservable.notifyObserver(bb, Qb)
        })), this.onDeviceDisconnectedObservable = new Sb.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = bb.x_.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.x_.remove(this._onDisposeObserver)
      }
      _addDevice(bb) {
        this._devices[bb.deviceType] || (this._devices[bb.deviceType] = []), this._devices[bb.deviceType][bb.deviceSlot] || (this._devices[bb.deviceType][bb.deviceSlot] = bb, this._updateFirstDevices(bb.deviceType)), this.onDeviceConnectedObservable.notifyObservers(bb)
      }
      _removeDevice(bb, Lb) {
        const Qb = this._devices[bb]?.[Lb];
        this.onDeviceDisconnectedObservable.notifyObservers(Qb), this._devices[bb]?.[Lb] && delete this._devices[bb][Lb], this._updateFirstDevices(bb)
      }
      _onInputChanged(bb, Lb, Qb) {
        this._devices[bb]?.[Lb]?.onInputChangedObservable.notifyObservers(Qb)
      }
      _updateFirstDevices(bb) {
        switch (bb) {
          case Pb.Keyboard:
          case Pb.Mouse:
            this._firstDevice[bb] = 0;
            break;
          case Pb.Touch:
          case Pb.DualSense:
          case Pb.DualShock:
          case Pb.Xbox:
          case Pb.Switch:
          case Pb.Generic: {
            delete this._firstDevice[bb];
            const Lb = this._devices[bb];
            if (Lb)
              for (let Qb = 0; Qb < Lb.length; Qb++)
                if (Lb[Qb]) {
                  this._firstDevice[bb] = Qb;
                  break
                } break
          }
        }
      }
    }
    var qb = Qb(44393);
    class ub {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get GS() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(bb) {
        this._singleClick = bb
      }
      set GS(bb) {
        this._doubleClick = bb
      }
      set hasSwiped(bb) {
        this._hasSwiped = bb
      }
      set ignore(bb) {
        this._ignore = bb
      }
    }
    class cb {
      constructor(bb) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new Ab.i(0, 0), this._previousStartingPointerPosition = new Ab.i(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = bb || Nb.e.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(bb) {
        return this._meshUnderPointerId[bb] || null
      }
      get unTranslatedPointer() {
        return new Ab.i(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(bb) {
        this._pointerX = bb
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(bb) {
        this._pointerY = bb
      }
      _updatePointerPosition(bb) {
        const Lb = this._scene.MG().getInputElementClientRect();
        Lb && (this._pointerX = bb.clientX - Lb.left, this._pointerY = bb.clientY - Lb.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(bb, Lb) {
        const Qb = this._scene,
          Yb = Qb.MG(),
          Vb = Yb.getInputElement();
        Vb && (Vb.tabIndex = Yb.canvasTabIndex, Qb.doNotHandleCursors || (Vb.style.cursor = Qb.defaultCursor)), this._setCursorAndPointerOverMesh(bb, Lb, Qb);
        for (const rb of Qb._pointerMoveStage) {
          bb = bb || this._pickMove(Lb);
          const Qb = !!bb?.pickedMesh;
          bb = rb.action(this._unTranslatedPointerX, this._unTranslatedPointerY, bb, Qb, Vb)
        }
        const Hb = Lb.inputIndex >= gb.MouseWheelX && Lb.inputIndex <= gb.MouseWheelZ ? xb.c.POINTERWHEEL : xb.c.POINTERMOVE;
        let Sb;
        Qb.onPointerMove && (bb = bb || this._pickMove(Lb), Qb.onPointerMove(Lb, bb, Hb)), bb ? (Sb = new xb.f(Hb, Lb, bb), this._setRayOnPointerInfo(bb, Lb)) : (Sb = new xb.f(Hb, Lb, null, this), this._movePointerInfo = Sb), Qb.onPointerObservable.hasObservers() && Qb.onPointerObservable.notifyObservers(Sb, Hb)
      }
      _setRayOnPointerInfo(bb, Lb) {
        const Qb = this._scene;
        bb && qb.e._IsPickingAvailable && (bb.ray || (bb.ray = Qb.createPickingRay(Lb.offsetX, Lb.offsetY, Ab.c.Identity(), Qb.activeCamera)))
      }
      _addCameraPointerObserver(bb, Lb) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(bb, Lb)
      }
      _removeCameraPointerObserver(bb) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(bb)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(bb, Lb, Qb) {
        const Yb = this._scene,
          Vb = new xb.d(Qb, Lb, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return bb && (Vb.originalPickingInfo = bb, Vb.ray = bb.ray, "xr-near" === Lb.pointerType && bb.originMesh && (Vb.nearInteractionPickingInfo = bb)), Yb.onPrePointerObservable.notifyObservers(Vb, Qb), !!Vb.skipOnPointerObservable
      }
      _pickMove(bb) {
        const Lb = this._scene,
          Qb = Lb.wX(this._unTranslatedPointerX, this._unTranslatedPointerY, Lb.pointerMovePredicate, Lb.pointerMoveFastCheck, Lb.cameraToUseForPointers, Lb.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(Qb, bb, Lb), Qb
      }
      _updateMeshUnderPointer() {
        const bb = this._scene;
        if (!bb.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || bb.skipPointerMovePicking || !bb.cameraToUseForPointers && !bb.activeCamera) return;
        this._ensurePointerMovePredicate();
        const Lb = this._pointerX,
          Qb = this._pointerY,
          Yb = this._unTranslatedPointerX,
          Vb = this._unTranslatedPointerY;
        for (const Hb of this._latestPointerMoveEvents.values()) this._pointerX = Hb.pointerX, this._pointerY = Hb.pointerY, this._unTranslatedPointerX = Hb.unTranslatedPointerX, this._unTranslatedPointerY = Hb.unTranslatedPointerY, this._pickMove(Hb.event);
        this._pointerX = Lb, this._pointerY = Qb, this._unTranslatedPointerX = Yb, this._unTranslatedPointerY = Vb
      }
      _ensurePointerMovePredicate() {
        const bb = this._scene;
        bb.pointerMovePredicate || (bb.pointerMovePredicate = Lb => (Lb._isPointerMovePickable ?? Lb.CT) && Lb.isVisible && Lb.isReady() && Lb.isEnabled() && (Lb.enablePointerMoveEvents || bb.constantlyUpdateMeshUnderPointer || null !== Lb._getActionManagerForTrigger()) && (!bb.cameraToUseForPointers || 0 !== (bb.cameraToUseForPointers.layerMask & Lb.layerMask)))
      }
      _setCursorAndPointerOverMesh(bb, Lb, Qb) {
        const Yb = Qb.MG().getInputElement();
        if (bb?.pickedMesh) {
          if (this.setPointerOverMesh(bb.pickedMesh, Lb.pointerId, bb, Lb), !Qb.doNotHandleCursors && Yb && this._pointerOverMesh) {
            const bb = this._pointerOverMesh._getActionManagerForTrigger();
            bb && bb.hasPointerTriggers && (Yb.style.cursor = bb.hoverCursor || Qb.hoverCursor)
          }
        } else this.setPointerOverMesh(null, Lb.pointerId, bb, Lb)
      }
      simulatePointerMove(bb, Lb) {
        const Qb = new PointerEvent("pointermove", Lb);
        Qb.inputIndex = gb.Move, this._checkPrePointerObservable(bb, Qb, xb.c.POINTERMOVE) || this._processPointerMove(bb, Qb)
      }
      simulatePointerDown(bb, Lb) {
        const Qb = new PointerEvent("pointerdown", Lb);
        Qb.inputIndex = Qb.button + 2, this._checkPrePointerObservable(bb, Qb, xb.c.POINTERDOWN) || this._processPointerDown(bb, Qb)
      }
      _processPointerDown(bb, Lb) {
        const Qb = this._scene;
        if (bb?.pickedMesh) {
          this._pickedDownMesh = bb.pickedMesh;
          const Yb = bb.pickedMesh._getActionManagerForTrigger();
          if (Yb) {
            if (Yb.hasPickTriggers) switch (Yb.processTrigger(5, new Gb(bb.pickedMesh, Qb.pointerX, Qb.pointerY, bb.pickedMesh, Lb, bb)), Lb.button) {
              case 0:
                Yb.processTrigger(2, new Gb(bb.pickedMesh, Qb.pointerX, Qb.pointerY, bb.pickedMesh, Lb, bb));
                break;
              case 1:
                Yb.processTrigger(4, new Gb(bb.pickedMesh, Qb.pointerX, Qb.pointerY, bb.pickedMesh, Lb, bb));
                break;
              case 2:
                Yb.processTrigger(3, new Gb(bb.pickedMesh, Qb.pointerX, Qb.pointerY, bb.pickedMesh, Lb, bb))
            }
            Yb.hasSpecificTrigger(8) && window.setTimeout((() => {
              const bb = Qb.wX(this._unTranslatedPointerX, this._unTranslatedPointerY, (bb => bb.CT && bb.isVisible && bb.isReady() && bb.actionManager && bb.actionManager.hasSpecificTrigger(8) && bb === this._pickedDownMesh), !1, Qb.cameraToUseForPointers);
              bb?.pickedMesh && Yb && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > cb.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, Yb.processTrigger(8, Gb.CreateNew(bb.pickedMesh, Lb)))
            }), cb.LongPressDelay)
          }
        } else
          for (const Hb of Qb._pointerDownStage) bb = Hb.action(this._unTranslatedPointerX, this._unTranslatedPointerY, bb, Lb, !1);
        let Yb;
        const Vb = xb.c.POINTERDOWN;
        bb ? (Qb.onPointerDown && Qb.onPointerDown(Lb, bb, Vb), Yb = new xb.f(Vb, Lb, bb), this._setRayOnPointerInfo(bb, Lb)) : Yb = new xb.f(Vb, Lb, null, this), Qb.onPointerObservable.hasObservers() && Qb.onPointerObservable.notifyObservers(Yb, Vb)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(bb, Lb, Qb) {
        const Yb = new PointerEvent("pointerup", Lb);
        Yb.inputIndex = gb.Move;
        const Vb = new ub;
        Qb ? Vb.GS = !0 : Vb.singleClick = !0, this._checkPrePointerObservable(bb, Yb, xb.c.POINTERUP) || this._processPointerUp(bb, Yb, Vb)
      }
      _processPointerUp(bb, Lb, Qb) {
        const Yb = this._scene;
        if (bb?.pickedMesh) {
          if (this._pickedUpMesh = bb.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (Yb.onPointerPick && Yb.onPointerPick(Lb, bb), Qb.singleClick && !Qb.ignore && Yb.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const Qb = xb.c.POINTERPICK,
              Vb = new xb.f(Qb, Lb, bb);
            this._setRayOnPointerInfo(bb, Lb), Yb.onPointerObservable.notifyObservers(Vb, Qb)
          }
          const Vb = bb.pickedMesh._getActionManagerForTrigger();
          if (Vb && !Qb.ignore) {
            Vb.processTrigger(7, Gb.CreateNew(bb.pickedMesh, Lb, bb)), !Qb.hasSwiped && Qb.singleClick && Vb.processTrigger(1, Gb.CreateNew(bb.pickedMesh, Lb, bb));
            const Yb = bb.pickedMesh._getActionManagerForTrigger(6);
            Qb.GS && Yb && Yb.processTrigger(6, Gb.CreateNew(bb.pickedMesh, Lb, bb))
          }
        } else if (!Qb.ignore)
          for (const Vb of Yb._pointerUpStage) bb = Vb.action(this._unTranslatedPointerX, this._unTranslatedPointerY, bb, Lb, Qb.GS);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const bb = this._pickedDownMesh._getActionManagerForTrigger(16);
          bb && bb.processTrigger(16, Gb.CreateNew(this._pickedDownMesh, Lb))
        }
        if (!Qb.ignore) {
          const Vb = new xb.f(xb.c.POINTERUP, Lb, bb);
          if (this._setRayOnPointerInfo(bb, Lb), Yb.onPointerObservable.notifyObservers(Vb, xb.c.POINTERUP), Yb.onPointerUp && Yb.onPointerUp(Lb, bb, xb.c.POINTERUP), !Qb.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let Vb = 0;
            if (Qb.singleClick ? Vb = xb.c.POINTERTAP : Qb.GS && (Vb = xb.c.POINTERDOUBLETAP), Vb) {
              const Qb = new xb.f(Vb, Lb, bb);
              Yb.onPointerObservable.hasObservers() && Yb.onPointerObservable.hasSpecificMask(Vb) && Yb.onPointerObservable.notifyObservers(Qb, Vb)
            }
          }
        }
      }
      isPointerCaptured() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[bb]
      }
      attachControl() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Vb = this._scene,
          Hb = Vb.MG();
        Yb || (Yb = Hb.getInputElement()), this._alreadyAttached && this.detachControl(), Yb && (this._alreadyAttachedTo = Yb), this._deviceSourceManager = new Cb(Hb), this._initActionManager = bb => {
          if (!this._meshPickProceed) {
            const Lb = Vb.skipPointerUpPicking || 0 === Vb._registeredActions && !this._checkForPicking() && !Vb.onPointerUp ? null : Vb.wX(this._unTranslatedPointerX, this._unTranslatedPointerY, Vb.pointerUpPredicate, Vb.pointerUpFastCheck, Vb.cameraToUseForPointers, Vb.pointerUpTrianglePredicate);
            this._currentPickResult = Lb, Lb && (bb = Lb.hit && Lb.pickedMesh ? Lb.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return bb
        }, this._delayedSimpleClick = (bb, Lb, Qb) => {
          if ((Date.now() - this._previousStartingPointerTime > cb.DoubleClickDelay && !this._doubleClickOccured || bb !== this._previousButtonPressed) && (this._doubleClickOccured = !1, Lb.singleClick = !0, Lb.ignore = !1, this._delayedClicks[bb])) {
            const Lb = this._delayedClicks[bb].evt,
              Qb = xb.c.POINTERTAP,
              Yb = new xb.f(Qb, Lb, this._currentPickResult);
            Vb.onPointerObservable.hasObservers() && Vb.onPointerObservable.hasSpecificMask(Qb) && Vb.onPointerObservable.notifyObservers(Yb, Qb), this._delayedClicks[bb] = null
          }
        }, this._initClickEvent = (bb, Lb, Qb, Yb) => {
          const Vb = new ub;
          this._currentPickResult = null;
          let Hb = null,
            Sb = bb.hasSpecificMask(xb.c.POINTERPICK) || Lb.hasSpecificMask(xb.c.POINTERPICK) || bb.hasSpecificMask(xb.c.POINTERTAP) || Lb.hasSpecificMask(xb.c.POINTERTAP) || bb.hasSpecificMask(xb.c.POINTERDOUBLETAP) || Lb.hasSpecificMask(xb.c.POINTERDOUBLETAP);
          !Sb && zb && (Hb = this._initActionManager(Hb, Vb), Hb && (Sb = Hb.hasPickTriggers));
          let rb = !1;
          if (Sb = Sb && !this._isMultiTouchGesture, Sb) {
            const Sb = Qb.button;
            if (Vb.hasSwiped = this._isPointerSwiping(), !Vb.hasSwiped) {
              let fb = !cb.ExclusiveDoubleClickMode;
              if (fb || (fb = !bb.hasSpecificMask(xb.c.POINTERDOUBLETAP) && !Lb.hasSpecificMask(xb.c.POINTERDOUBLETAP), fb && !zb.HasSpecificTrigger(6) && (Hb = this._initActionManager(Hb, Vb), Hb && (fb = !Hb.hasSpecificTrigger(6)))), fb)(Date.now() - this._previousStartingPointerTime > cb.DoubleClickDelay || Sb !== this._previousButtonPressed) && (Vb.singleClick = !0, Yb(Vb, this._currentPickResult), rb = !0);
              else {
                const bb = {
                  evt: Qb,
                  clickInfo: Vb,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, Sb, Vb, Yb), cb.DoubleClickDelay)
                };
                this._delayedClicks[Sb] = bb
              }
              let mb = bb.hasSpecificMask(xb.c.POINTERDOUBLETAP) || Lb.hasSpecificMask(xb.c.POINTERDOUBLETAP);
              !mb && zb.HasSpecificTrigger(6) && (Hb = this._initActionManager(Hb, Vb), Hb && (mb = Hb.hasSpecificTrigger(6))), mb && (Sb === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < cb.DoubleClickDelay && !this._doubleClickOccured ? (Vb.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Sb, cb.ExclusiveDoubleClickMode ? (this._delayedClicks[Sb] && (clearTimeout(this._delayedClicks[Sb]?.timeoutId), this._delayedClicks[Sb] = null), Yb(Vb, this._previousPickResult)) : Yb(Vb, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, Vb.GS = !0, Vb.ignore = !1, cb.ExclusiveDoubleClickMode && this._delayedClicks[Sb] && (clearTimeout(this._delayedClicks[Sb]?.timeoutId), this._delayedClicks[Sb] = null), Yb(Vb, this._currentPickResult)), rb = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Sb))
            }
          }
          rb || Yb(Vb, this._currentPickResult)
        }, this._onPointerMove = bb => {
          if (this._updatePointerPosition(bb), this._latestPointerMoveEvents.set(bb.pointerId, {
              event: bb,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > cb.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > cb.DragMovementThreshold), Hb.isPointerLock && Hb._verifyPointerLock(), this._checkPrePointerObservable(null, bb, bb.inputIndex >= gb.MouseWheelX && bb.inputIndex <= gb.MouseWheelZ ? xb.c.POINTERWHEEL : xb.c.POINTERMOVE)) return;
          if (!Vb.cameraToUseForPointers && !Vb.activeCamera) return;
          if (Vb.skipPointerMovePicking) return void this._processPointerMove(new Xb.d, bb);
          this._ensurePointerMovePredicate();
          const Lb = Vb._registeredActions > 0 || Vb.constantlyUpdateMeshUnderPointer ? this._pickMove(bb) : null;
          this._processPointerMove(Lb, bb)
        }, this._onPointerDown = bb => {
          const Lb = this._activePointerIds.indexOf(-1);
          if (-1 === Lb ? this._activePointerIds.push(bb.pointerId) : this._activePointerIds[Lb] = bb.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, cb.ExclusiveDoubleClickMode)
            for (let Yb = 0; Yb < this._delayedClicks.length; Yb++)
              if (this._delayedClicks[Yb])
                if (bb.button === Yb) clearTimeout(this._delayedClicks[Yb]?.timeoutId);
                else {
                  const bb = this._delayedClicks[Yb].clickInfo;
                  this._doubleClickOccured = !1, bb.singleClick = !0, bb.ignore = !1;
                  const Lb = this._delayedClicks[Yb].evt,
                    Qb = xb.c.POINTERTAP,
                    Hb = new xb.f(Qb, Lb, this._currentPickResult);
                  Vb.onPointerObservable.hasObservers() && Vb.onPointerObservable.hasSpecificMask(Qb) && Vb.onPointerObservable.notifyObservers(Hb, Qb), this._delayedClicks[Yb] = null
                } if (this._updatePointerPosition(bb), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = bb.button), Vb.preventDefaultOnPointerDown && Yb && (bb.preventDefault(), Yb.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, bb, xb.c.POINTERDOWN)) return;
          if (!Vb.cameraToUseForPointers && !Vb.activeCamera) return;
          let Qb;
          this._pointerCaptures[bb.pointerId] = !0, Vb.pointerDownPredicate || (Vb.pointerDownPredicate = bb => bb.CT && bb.isVisible && bb.isReady() && bb.isEnabled() && (!Vb.cameraToUseForPointers || 0 !== (Vb.cameraToUseForPointers.layerMask & bb.layerMask))), this._pickedDownMesh = null, Qb = Vb.skipPointerDownPicking || 0 === Vb._registeredActions && !this._checkForPicking() && !Vb.onPointerDown ? new Xb.d : Vb.wX(this._unTranslatedPointerX, this._unTranslatedPointerY, Vb.pointerDownPredicate, Vb.pointerDownFastCheck, Vb.cameraToUseForPointers, Vb.pointerDownTrianglePredicate), this._processPointerDown(Qb, bb)
        }, this._onPointerUp = bb => {
          const Lb = this._activePointerIds.indexOf(bb.pointerId); - 1 !== Lb && (this._activePointerIds[Lb] = -1, this._activePointerIdsCount--, "touch" === bb.pointerType && this._latestPointerMoveEvents.delete(bb.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(bb), Vb.preventDefaultOnPointerUp && Yb && (bb.preventDefault(), Yb.focus()), this._initClickEvent(Vb.onPrePointerObservable, Vb.onPointerObservable, bb, ((Lb, Qb) => {
            if (Vb.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !Lb.ignore)) {
              if (this._checkPrePointerObservable(null, bb, xb.c.POINTERUP)) return this._swipeButtonPressed === bb.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === bb.buttons && (this._pointerCaptures[bb.pointerId] = !1));
              Lb.hasSwiped || (Lb.singleClick && Vb.onPrePointerObservable.hasSpecificMask(xb.c.POINTERTAP) && this._checkPrePointerObservable(null, bb, xb.c.POINTERTAP) && (this._skipPointerTap = !0), Lb.GS && Vb.onPrePointerObservable.hasSpecificMask(xb.c.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, bb, xb.c.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[bb.pointerId] ? (0 === bb.buttons && (this._pointerCaptures[bb.pointerId] = !1), (Vb.cameraToUseForPointers || Vb.activeCamera) && (Vb.pointerUpPredicate || (Vb.pointerUpPredicate = bb => bb.CT && bb.isVisible && bb.isReady() && bb.isEnabled() && (!Vb.cameraToUseForPointers || 0 !== (Vb.cameraToUseForPointers.layerMask & bb.layerMask))), !this._meshPickProceed && (zb && zb.HasTriggers || this._checkForPicking() || Vb.onPointerUp) && this._initActionManager(null, Lb), Qb || (Qb = this._currentPickResult), this._processPointerUp(Qb, bb, Lb), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === bb.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === bb.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = bb => {
          const Lb = ob.b.KEYDOWN;
          if (Vb.onPreKeyboardObservable.hasObservers()) {
            const Qb = new ob.e(Lb, bb);
            if (Vb.onPreKeyboardObservable.notifyObservers(Qb, Lb), Qb.skipOnKeyboardObservable) return
          }
          if (Vb.onKeyboardObservable.hasObservers()) {
            const Qb = new ob.g(Lb, bb);
            Vb.onKeyboardObservable.notifyObservers(Qb, Lb)
          }
          Vb.actionManager && Vb.actionManager.processTrigger(14, Gb.CreateNewFromScene(Vb, bb))
        }, this._onKeyUp = bb => {
          const Lb = ob.b.KEYUP;
          if (Vb.onPreKeyboardObservable.hasObservers()) {
            const Qb = new ob.e(Lb, bb);
            if (Vb.onPreKeyboardObservable.notifyObservers(Qb, Lb), Qb.skipOnKeyboardObservable) return
          }
          if (Vb.onKeyboardObservable.hasObservers()) {
            const Qb = new ob.g(Lb, bb);
            Vb.onKeyboardObservable.notifyObservers(Qb, Lb)
          }
          Vb.actionManager && Vb.actionManager.processTrigger(15, Gb.CreateNewFromScene(Vb, bb))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((Yb => {
          Yb.deviceType === Pb.Mouse ? Yb.onInputChangedObservable.add((Vb => {
            this._originMouseEvent = Vb, Vb.inputIndex === gb.LeftClick || Vb.inputIndex === gb.MiddleClick || Vb.inputIndex === gb.RightClick || Vb.inputIndex === gb.BrowserBack || Vb.inputIndex === gb.BrowserForward ? Lb && 1 === Yb.getInput(Vb.inputIndex) ? this._onPointerDown(Vb) : bb && 0 === Yb.getInput(Vb.inputIndex) && this._onPointerUp(Vb) : Qb && (Vb.inputIndex === gb.Move ? this._onPointerMove(Vb) : Vb.inputIndex !== gb.MouseWheelX && Vb.inputIndex !== gb.MouseWheelY && Vb.inputIndex !== gb.MouseWheelZ || this._onPointerMove(Vb))
          })) : Yb.deviceType === Pb.Touch ? Yb.onInputChangedObservable.add((Vb => {
            Vb.inputIndex === gb.LeftClick && (Lb && 1 === Yb.getInput(Vb.inputIndex) ? (this._onPointerDown(Vb), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : bb && 0 === Yb.getInput(Vb.inputIndex) && (this._onPointerUp(Vb), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), Qb && Vb.inputIndex === gb.Move && this._onPointerMove(Vb)
          })) : Yb.deviceType === Pb.Keyboard && Yb.onInputChangedObservable.add((bb => {
            "keydown" === bb.type ? this._onKeyDown(bb) : "keyup" === bb.type && this._onKeyUp(bb)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[Lb] === bb && (!bb || !bb._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const Vb = this._meshUnderPointerId[Lb];
        let Hb;
        Vb && (Hb = Vb._getActionManagerForTrigger(10), Hb && Hb.processTrigger(10, new Gb(Vb, this._pointerX, this._pointerY, bb, Yb, {
          pointerId: Lb
        }))), bb ? (this._meshUnderPointerId[Lb] = bb, this._pointerOverMesh = bb, Hb = bb._getActionManagerForTrigger(9), Hb && Hb.processTrigger(9, new Gb(bb, this._pointerX, this._pointerY, bb, Yb, {
          pointerId: Lb,
          pickResult: Qb
        }))) : (delete this._meshUnderPointerId[Lb], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: bb,
          pointerId: Lb
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(bb) {
        this._pointerOverMesh === bb && (this._pointerOverMesh = null), this._pickedDownMesh === bb && (this._pickedDownMesh = null), this._pickedUpMesh === bb && (this._pickedUpMesh = null);
        for (const Lb in this._meshUnderPointerId) this._meshUnderPointerId[Lb] === bb && delete this._meshUnderPointerId[Lb]
      }
    }
    cb.DragMovementThreshold = 10, cb.LongPressDelay = 500, cb.DoubleClickDelay = 300, cb.ExclusiveDoubleClickMode = !1;
    var yb = Qb(44137),
      Wb = Qb(40749),
      Db = Qb(41345);
    class Ub {
      static get UniqueId() {
        const bb = this._UniqueIdCounter;
        return this._UniqueIdCounter++, bb
      }
    }
    Ub._UniqueIdCounter = 1;
    var Zb = Qb(44226),
      nb = Qb(44395),
      vb = Qb(40638);
    class Rb {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var db, bL, LL, QL, YL, VL, HL, SL, rL, fL, mL, AL, FL, wL, XL, GL, TL, kL, iL, aL, lL, NL, sL, xL, zL, PL, gL, JL, eL, KL, pL, ML, oL, jL, IL, EL, OL, BL, hL, tL, CL, qL, uL, cL, yL, WL, DL, UL, ZL, nL, vL, RL, dL, bQ = Qb(42366),
      LQ = Qb(40674);
    const QQ = new Ab.m,
      YQ = new Ab.m;
    var VQ;
    ! function(bb) {
      bb[bb.BackwardCompatible = 0] = "BackwardCompatible", bb[bb.Intermediate = 1] = "Intermediate", bb[bb.Aggressive = 2] = "Aggressive"
    }(VQ || (VQ = {}));
    class HQ {
      static DefaultMaterialFactory(bb) {
        throw (0, sb.h)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, sb.h)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(bb) {
        bb !== this._clearColor && (this._clearColor = bb, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(bb) {
        if (bb !== this._performancePriority) {
          switch (this._performancePriority = bb, bb) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(bb)
        }
      }
      set forceWireframe(bb) {
        this._forceWireframe !== bb && (this._forceWireframe = bb, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(bb) {
        this._skipFrustumClipping !== bb && (this._skipFrustumClipping = bb)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(bb) {
        this._forcePointsCloud !== bb && (this._forcePointsCloud = bb, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(bb) {
        this._environmentTexture !== bb && (this._environmentTexture = bb, this.onEnvironmentTextureChangedObservable.notifyObservers(bb), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let bb = [];
        bb = bb.concat(this.meshes), bb = bb.concat(this.lights), bb = bb.concat(this.cameras), bb = bb.concat(this.transformNodes);
        for (const Lb of this.skeletons) bb = bb.concat(Lb.bones);
        return bb
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(bb) {
        this._animationPropertiesOverride = bb
      }
      set onDispose(bb) {
        this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
      }
      set beforeRender(bb) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), bb && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(bb))
      }
      set afterRender(bb) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), bb && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(bb))
      }
      set beforeCameraRender(bb) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(bb)
      }
      set afterCameraRender(bb) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(bb)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(bb) {
        this._pointerPickingConfiguration.pointerDownPredicate = bb
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(bb) {
        this._pointerPickingConfiguration.pointerUpPredicate = bb
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(bb) {
        this._pointerPickingConfiguration.pointerMovePredicate = bb
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(bb) {
        this._pointerPickingConfiguration.pointerDownFastCheck = bb
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(bb) {
        this._pointerPickingConfiguration.pointerUpFastCheck = bb
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(bb) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = bb
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(bb) {
        this._pointerPickingConfiguration.skipPointerMovePicking = bb
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(bb) {
        this._pointerPickingConfiguration.skipPointerDownPicking = bb
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(bb) {
        this._pointerPickingConfiguration.skipPointerUpPicking = bb
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return cb.DragMovementThreshold
      }
      static set DragMovementThreshold(bb) {
        cb.DragMovementThreshold = bb
      }
      static get LongPressDelay() {
        return cb.LongPressDelay
      }
      static set LongPressDelay(bb) {
        cb.LongPressDelay = bb
      }
      static get DoubleClickDelay() {
        return cb.DoubleClickDelay
      }
      static set DoubleClickDelay(bb) {
        cb.DoubleClickDelay = bb
      }
      static get ExclusiveDoubleClickMode() {
        return cb.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(bb) {
        cb.ExclusiveDoubleClickMode = bb
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? Ab.l.ZeroReadOnly
      }
      bindEyePosition(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = this._eyePosition,
          Vb = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          Hb = this.floatingOriginOffset,
          Sb = QQ.set(Yb.x, Yb.y, Yb.z, Vb ? -1 : 1),
          rb = Sb.subtractFromFloatsToRef(Hb.x, Hb.y, Hb.z, 0, YQ);
        return bb && (Qb ? bb.setFloat3(Lb, rb.x, rb.y, rb.z) : bb.setVector4(Lb, rb)), Sb
      }
      finalizeSceneUbo() {
        const bb = this.getSceneUniformBuffer(),
          Lb = this.bindEyePosition(null),
          Qb = this.floatingOriginOffset;
        return bb.updateFloat4("vEyePosition", Lb.x - Qb.x, Lb.y - Qb.y, Lb.z - Qb.z, Lb.w), bb.update(), bb
      }
      set useRightHandedSystem(bb) {
        this._useRightHandedSystem !== bb && (this._useRightHandedSystem = bb, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(bb) {
        this._currentStepId = bb
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(bb) {
        this._fogEnabled !== bb && (this._fogEnabled = bb, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(bb) {
        this._fogMode !== bb && (this._fogMode = bb, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(bb) {
        this._shadowsEnabled !== bb && (this._shadowsEnabled = bb, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(bb) {
        this._lightsEnabled !== bb && (this._lightsEnabled = bb, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(bb) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), bb && (this._unObserveActiveCameras = (0, vb.e)(bb, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = bb
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(bb) {
        bb !== this._activeCamera && (this._activeCamera = bb, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return HQ.DefaultMaterialFactory !== HQ._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = HQ.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(bb) {
        this._defaultMaterial = bb
      }
      set texturesEnabled(bb) {
        this._texturesEnabled !== bb && (this._texturesEnabled = bb, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(bb) {
        if (this._frameGraph) return this._frameGraph = bb, void(bb || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = bb, bb && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(bb) {
        this._skeletonsEnabled !== bb && (this._skeletonsEnabled = bb, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = HQ.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const bb of this._transientComponents) bb.register();
          this._transientComponents.length = 0
        }
      }
      Hrb(bb) {
        this._components.push(bb), this._transientComponents.push(bb);
        const Lb = bb;
        Lb.addFromContainer && Lb.serialize && this._serializableComponents.push(Lb)
      }
      _getComponent(bb) {
        for (const Lb of this._components)
          if (Lb.name === bb) return Lb;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(bb, Lb) {
        this._inputManager = new cb(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Wb.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new Sb.c, this.ambientColor = new Wb.c(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new Sb.c, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.YC = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.x_ = new Sb.c, this._onDisposeObserver = null, this.onBeforeRenderObservable = new Sb.c, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new Sb.c, this.onAfterRenderCameraObservable = new Sb.c, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new Sb.c, this.onAfterAnimationsObservable = new Sb.c, this.onBeforeDrawPhaseObservable = new Sb.c, this.onAfterDrawPhaseObservable = new Sb.c, this.onReadyObservable = new Sb.c, this.onBeforeCameraRenderObservable = new Sb.c, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new Sb.c, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new Sb.c, this.onAfterActiveMeshesEvaluationObservable = new Sb.c, this.onBeforeParticlesRenderingObservable = new Sb.c, this.onAfterParticlesRenderingObservable = new Sb.c, this.onDataLoadedObservable = new Sb.c, this.onNewCameraAddedObservable = new Sb.c, this.onCameraRemovedObservable = new Sb.c, this.onNewLightAddedObservable = new Sb.c, this.onLightRemovedObservable = new Sb.c, this.onNewGeometryAddedObservable = new Sb.c, this.onGeometryRemovedObservable = new Sb.c, this.onNewTransformNodeAddedObservable = new Sb.c, this.onTransformNodeRemovedObservable = new Sb.c, this.onNewMeshAddedObservable = new Sb.c, this.onMeshRemovedObservable = new Sb.c, this.onNewSkeletonAddedObservable = new Sb.c, this.onSkeletonRemovedObservable = new Sb.c, this.onNewParticleSystemAddedObservable = new Sb.c, this.onParticleSystemRemovedObservable = new Sb.c, this.onNewAnimationGroupAddedObservable = new Sb.c, this.onAnimationGroupRemovedObservable = new Sb.c, this.onNewMaterialAddedObservable = new Sb.c, this.onNewMultiMaterialAddedObservable = new Sb.c, this.onMaterialRemovedObservable = new Sb.c, this.onMultiMaterialRemovedObservable = new Sb.c, this.onNewTextureAddedObservable = new Sb.c, this.onTextureRemovedObservable = new Sb.c, this.onNewFrameGraphAddedObservable = new Sb.c, this.onFrameGraphRemovedObservable = new Sb.c, this.onNewObjectRendererAddedObservable = new Sb.c, this.onObjectRendererRemovedObservable = new Sb.c, this.onNewPostProcessAddedObservable = new Sb.c, this.onPostProcessRemovedObservable = new Sb.c, this.onNewEffectLayerAddedObservable = new Sb.c, this.onEffectLayerRemovedObservable = new Sb.c, this.onBeforeRenderTargetsRenderObservable = new Sb.c, this.onAfterRenderTargetsRenderObservable = new Sb.c, this.onBeforeStepObservable = new Sb.c, this.onAfterStepObservable = new Sb.c, this.onActiveCameraChanged = new Sb.c, this.onActiveCamerasChanged = new Sb.c, this.onBeforeRenderingGroupObservable = new Sb.c, this.onAfterRenderingGroupObservable = new Sb.c, this.onMeshImportedObservable = new Sb.c, this.onAnimationFileImportedObservable = new Sb.c, this.onEnvironmentTextureChangedObservable = new Sb.c, this.onMeshUnderPointerUpdatedObservable = new Sb.c, this._registeredForLateAnimationBindings = new rb.e(256), this._pointerPickingConfiguration = new Rb, this.onPrePointerObservable = new Sb.c, this.onPointerObservable = new Sb.c, this.onPreKeyboardObservable = new Sb.c, this.onKeyboardObservable = new Sb.c, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = HQ.FOGMODE_NONE, this.fogColor = new Wb.c(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.Pbb = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new Ab.l(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new rb.e(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new yb.e, this._activeIndices = new yb.e, this._activeParticles = new yb.e, this._activeBones = new yb.e, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new rb.f(256), this._processedMaterials = new rb.f(256), this._renderTargets = new rb.e(256), this._materialsRenderTargets = new rb.e(256), this._activeParticleSystems = new rb.f(256), this._activeSkeletons = new rb.e(32), this._softwareSkinnedMeshes = new rb.e(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = Ab.c.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = ab.d.Create(), this._beforeClearStage = ab.d.Create(), this._beforeRenderTargetClearStage = ab.d.Create(), this._gatherRenderTargetsStage = ab.d.Create(), this._gatherActiveCameraRenderTargetsStage = ab.d.Create(), this._isReadyForMeshStage = ab.d.Create(), this._beforeEvaluateActiveMeshStage = ab.d.Create(), this._evaluateSubMeshStage = ab.d.Create(), this._preActiveMeshStage = ab.d.Create(), this._cameraDrawRenderTargetStage = ab.d.Create(), this._beforeCameraDrawStage = ab.d.Create(), this._beforeRenderTargetDrawStage = ab.d.Create(), this._beforeRenderingGroupDrawStage = ab.d.Create(), this._beforeRenderingMeshStage = ab.d.Create(), this._afterRenderingMeshStage = ab.d.Create(), this._afterRenderingGroupDrawStage = ab.d.Create(), this._afterCameraDrawStage = ab.d.Create(), this._afterCameraPostProcessStage = ab.d.Create(), this._afterRenderTargetDrawStage = ab.d.Create(), this._afterRenderTargetPostProcessStage = ab.d.Create(), this._afterRenderStage = ab.d.Create(), this._pointerMoveStage = ab.d.Create(), this._pointerDownStage = ab.d.Create(), this._pointerUpStage = ab.d.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new Sb.c, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const Qb = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...Lb
        };
        this.defaultCameraLayerMask = Qb.defaultCameraLayerMask, this.defaultRenderableLayerMask = Qb.defaultRenderableLayerMask, bb = this._engine = bb || Nb.e.LastCreatedEngine, Qb.virtual ? bb._virtualScenes.push(this) : (Nb.e._LastCreatedScene = this, bb.scenes.push(this)), (bb.getCreationOptions().useLargeWorldRendering || Lb?.useFloatingOrigin) && ((0, kb.d)(), this._floatingOriginScene = this, kb.b.N_ = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new ib.d(this), Tb.c && (this.postProcessManager = new Tb.c(this)), (0, lb.g)() && this.attachControl(), this._createUbo(), Fb.c && (this._imageProcessingConfiguration = new Fb.c), this.setDefaultCandidateProviders(), Qb.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = Qb.useMaterialMeshMap, this.useClonedMeshMap = Qb.useClonedMeshMap, Lb && Lb.virtual || bb.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(bb) {
        return this._defaultSubMeshCandidates.data = bb.bC, this._defaultSubMeshCandidates.length = bb.bC.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = bb => this._getDefaultSubMeshCandidates(bb), this.getIntersectingSubMeshCandidates = (bb, Lb) => this._getDefaultSubMeshCandidates(bb), this.getCollidingSubMeshCandidates = (bb, Lb) => this._getDefaultSubMeshCandidates(bb)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(bb) {
        this._inputManager.pointerX = bb
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(bb) {
        this._inputManager.pointerY = bb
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
      isCachedMaterialInvalid(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== Lb || this._cachedMaterial !== bb || this._cachedVisibility !== Qb
      }
      MG() {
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
      simulatePointerMove(bb, Lb) {
        return this._inputManager.simulatePointerMove(bb, Lb), this
      }
      simulatePointerDown(bb, Lb) {
        return this._inputManager.simulatePointerDown(bb, Lb), this
      }
      simulatePointerUp(bb, Lb, Qb) {
        return this._inputManager.simulatePointerUp(bb, Lb, Qb), this
      }
      isPointerCaptured() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(bb)
      }
      attachControl() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(bb, Lb, Qb)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let bb, Lb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const Qb = this.MG(),
          Yb = Qb.currentRenderPassId;
        Qb.currentRenderPassId = this.activeCamera?.renderPassId ?? Yb;
        let Vb = !0;
        for (this._pendingData.length > 0 && (Vb = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && Vb && (Vb = this.depthPeelingRenderer.isReady()), Lb && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), bb = 0; bb < this.meshes.length; bb++) {
          const Yb = this.meshes[bb];
          if (!Yb.bC || 0 === Yb.bC.length) continue;
          if (!Yb.isReady(!0)) {
            Vb = !1;
            continue
          }
          const Hb = Yb.hasThinInstances || "InstancedMesh" === Yb.getClassName() || "InstancedLinesMesh" === Yb.getClassName() || Qb.getCaps().instancedArrays && Yb.instances.length > 0;
          for (let bb = 0, Lb = this._isReadyForMeshStage; bb < Lb.length; bb++) {
            Lb[bb].action(Yb, Hb) || (Vb = !1)
          }
          if (!Lb) continue;
          const Sb = Yb.material || this.defaultMaterial;
          if (Sb)
            if (Sb._storeEffectOnSubMeshes)
              for (const bb of Yb.bC) {
                const Lb = bb.OG();
                Lb && Lb.hasRenderTargetTextures && null != Lb.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Lb) && (this._processedMaterials.push(Lb), this._materialsRenderTargets.concatWithNoDuplicate(Lb.getRenderTargetTextures()))
              } else Sb.hasRenderTargetTextures && null != Sb.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Sb) && (this._processedMaterials.push(Sb), this._materialsRenderTargets.concatWithNoDuplicate(Sb.getRenderTargetTextures()))
        }
        if (Lb) {
          for (bb = 0; bb < this._materialsRenderTargets.length; ++bb) {
            this._materialsRenderTargets.data[bb].isReadyForRendering() || (Vb = !1)
          }
          for (bb = 0; bb < this.customRenderTargets.length; ++bb) {
            this.customRenderTargets[bb].isReadyForRendering() || (Vb = !1)
          }
        }
        for (bb = 0; bb < this.geometries.length; bb++) {
          2 === this.geometries[bb].delayLoadState && (Vb = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const Hb of this.activeCameras) Hb.isReady(!0) || (Vb = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (Vb = !1));
        for (const Hb of this.YC) Hb.isReady() || (Vb = !1);
        if (this.proceduralTexturesEnabled)
          for (const Hb of this.proceduralTextures) Hb.isReady() || (Vb = !1);
        if (this.layers)
          for (const Hb of this.layers) Hb.isReady() || (Vb = !1);
        if (this.effectLayers)
          for (const Hb of this.effectLayers) Hb.isLayerReady() || (Vb = !1);
        for (const Hb of this._isReadyChecks) Hb.isReady() || (Vb = !1);
        return Qb.areAllEffectsReady() || (Vb = !1), Qb.currentRenderPassId = Yb, Vb
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(bb) {
        this.onBeforeRenderObservable.add(bb)
      }
      unregisterBeforeRender(bb) {
        this.onBeforeRenderObservable.removeCallback(bb)
      }
      registerAfterRender(bb) {
        this.onAfterRenderObservable.add(bb)
      }
      unregisterAfterRender(bb) {
        this.onAfterRenderObservable.removeCallback(bb)
      }
      _executeOnceBeforeRender(bb) {
        const Lb = () => {
          bb(), setTimeout((() => {
            this.unregisterBeforeRender(Lb)
          }))
        };
        this.registerBeforeRender(Lb)
      }
      executeOnceBeforeRender(bb, Lb) {
        void 0 !== Lb ? setTimeout((() => {
          this._executeOnceBeforeRender(bb)
        }), Lb) : this._executeOnceBeforeRender(bb)
      }
      addPendingData(bb) {
        this._pendingData.push(bb)
      }
      removePendingData(bb) {
        const Lb = this.isLoading,
          Qb = this._pendingData.indexOf(bb); - 1 !== Qb && this._pendingData.splice(Qb, 1), Lb && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(bb) {
        -1 === this._isReadyChecks.indexOf(bb) && this._isReadyChecks.push(bb)
      }
      removeIsReadyCheck(bb) {
        const Lb = this._isReadyChecks.indexOf(bb); - 1 !== Lb && this._isReadyChecks.splice(Lb, 1)
      }
      executeWhenReady(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(bb), null === this._executeWhenReadyTimeoutId && this._checkIsReady(Lb)
      }
      async whenReadyAsync() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((Lb => {
          this.executeWhenReady((() => {
            Lb()
          }), bb)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Hb.b.Now;
        else if (this.onReadyTimeoutDuration > 0 && Hb.b.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(bb)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(bb)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = Hb.b.Now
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
      setTransformMatrix(bb, Lb, Qb, Yb) {
        this._multiviewSceneUboIsActive = !!(Qb && Yb && this._multiviewSceneUbo), this._viewUpdateFlag === bb.updateFlag && this._projectionUpdateFlag === Lb.updateFlag || (this._viewUpdateFlag = bb.updateFlag, this._projectionUpdateFlag = Lb.updateFlag, this._viewMatrix = bb, this._projectionMatrix = Lb, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new Ab.c), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? Db.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Db.c.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(Qb, Yb) : this._sceneUbo.useUbo && (this._sceneUbo.OYb("viewProjection", this._transformMatrix), this._sceneUbo.OYb("view", this._viewMatrix), this._sceneUbo.OYb("projection", this._projectionMatrix), this._sceneUbo.OYb("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(bb, Lb) {
        const Qb = "boolean" === typeof Lb ? Lb : Lb?.trackUBOsInFrame,
          Yb = new wb.b(this._engine, void 0, !1, bb ?? "hT", void 0, Qb);
        return Yb.addUniform("viewProjection", 16), Yb.addUniform("view", 16), Yb.addUniform("projection", 16), Yb.addUniform("vEyePosition", 4), Yb.addUniform("inverseProjection", 16), Yb
      }
      setSceneUniformBuffer(bb) {
        this._sceneUbo = bb, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : Ab.l.ZeroReadOnly
      }
      getUniqueId() {
        return Ub.UniqueId
      }
      Mrb(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(bb), bb._resyncLightSources(), bb.parent || bb._addToSceneRootNodes(), Vb.d.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(bb)
          })), Lb)) {
          const Lb = bb.getChildMeshes();
          for (const bb of Lb) this.Mrb(bb)
        }
      }
      h_(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = this.meshes.indexOf(bb);
        if (-1 !== Qb && (this.meshes.splice(Qb, 1), bb.parent || bb._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(bb), this.onMeshRemovedObservable.notifyObservers(bb), Lb) {
          const Lb = bb.getChildMeshes();
          for (const bb of Lb) this.h_(bb)
        }
        return Qb
      }
      addTransformNode(bb) {
        this._blockEntityCollection || bb.N_() === this && -1 !== bb._indexInSceneTransformNodesArray || (bb._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(bb), bb.parent || bb._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(bb))
      }
      removeTransformNode(bb) {
        const Lb = bb._indexInSceneTransformNodesArray;
        if (-1 !== Lb) {
          if (Lb !== this.transformNodes.length - 1) {
            const bb = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[Lb] = bb, bb._indexInSceneTransformNodesArray = Lb
          }
          bb._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), bb.parent || bb._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(bb), Lb
      }
      removeSkeleton(bb) {
        const Lb = this.skeletons.indexOf(bb);
        return -1 !== Lb && (this.skeletons.splice(Lb, 1), this.onSkeletonRemovedObservable.notifyObservers(bb), this._executeActiveContainerCleanup(this._activeSkeletons)), Lb
      }
      removeMorphTargetManager(bb) {
        const Lb = this.morphTargetManagers.indexOf(bb);
        return -1 !== Lb && this.morphTargetManagers.splice(Lb, 1), Lb
      }
      removeLight(bb) {
        const Lb = this.lights.indexOf(bb);
        if (-1 !== Lb) {
          for (const Lb of this.meshes) Lb._removeLightSource(bb, !1);
          this.lights.splice(Lb, 1), this.sortLightsByPriority(), bb.parent || bb._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(bb)
        }
        return Lb
      }
      removeCamera(bb) {
        const Lb = this.cameras.indexOf(bb);
        if (-1 !== Lb && (this.cameras.splice(Lb, 1), bb.parent || bb._removeFromSceneRootNodes()), this.activeCameras) {
          const Lb = this.activeCameras.indexOf(bb); - 1 !== Lb && this.activeCameras.splice(Lb, 1)
        }
        return this.activeCamera === bb && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(bb), Lb
      }
      removeParticleSystem(bb) {
        const Lb = this.YC.indexOf(bb);
        return -1 !== Lb && (this.YC.splice(Lb, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(bb), Lb
      }
      removeAnimation(bb) {
        const Lb = this.animations.indexOf(bb);
        return -1 !== Lb && this.animations.splice(Lb, 1), Lb
      }
      stopAnimation(bb, Lb, Qb) {}
      removeAnimationGroup(bb) {
        const Lb = this.animationGroups.indexOf(bb);
        return -1 !== Lb && this.animationGroups.splice(Lb, 1), this.onAnimationGroupRemovedObservable.notifyObservers(bb), Lb
      }
      removeMultiMaterial(bb) {
        const Lb = this.multiMaterials.indexOf(bb);
        return -1 !== Lb && this.multiMaterials.splice(Lb, 1), this.onMultiMaterialRemovedObservable.notifyObservers(bb), Lb
      }
      removeMaterial(bb) {
        const Lb = bb._indexInSceneMaterialArray;
        if (-1 !== Lb && Lb < this.materials.length) {
          if (Lb !== this.materials.length - 1) {
            const bb = this.materials[this.materials.length - 1];
            this.materials[Lb] = bb, bb._indexInSceneMaterialArray = Lb
          }
          bb._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(bb), Lb
      }
      removeActionManager(bb) {
        const Lb = this.actionManagers.indexOf(bb);
        return -1 !== Lb && this.actionManagers.splice(Lb, 1), Lb
      }
      removeTexture(bb) {
        const Lb = this.textures.indexOf(bb);
        return -1 !== Lb && this.textures.splice(Lb, 1), this.onTextureRemovedObservable.notifyObservers(bb), Lb
      }
      removeFrameGraph(bb) {
        const Lb = this.frameGraphs.indexOf(bb);
        return -1 !== Lb && this.frameGraphs.splice(Lb, 1), this.onFrameGraphRemovedObservable.notifyObservers(bb), Lb
      }
      removeObjectRenderer(bb) {
        const Lb = this.objectRenderers.indexOf(bb);
        return -1 !== Lb && this.objectRenderers.splice(Lb, 1), this.onObjectRendererRemovedObservable.notifyObservers(bb), Lb
      }
      removePostProcess(bb) {
        const Lb = this.postProcesses.indexOf(bb);
        return -1 !== Lb && this.postProcesses.splice(Lb, 1), this.onPostProcessRemovedObservable.notifyObservers(bb), Lb
      }
      removeEffectLayer(bb) {
        const Lb = this.effectLayers.indexOf(bb);
        return -1 !== Lb && this.effectLayers.splice(Lb, 1), this.onEffectLayerRemovedObservable.notifyObservers(bb), Lb
      }
      addLight(bb) {
        if (!this._blockEntityCollection) {
          this.lights.push(bb), this.sortLightsByPriority(), bb.parent || bb._addToSceneRootNodes();
          for (const Lb of this.meshes) - 1 === Lb.lightSources.indexOf(bb) && (Lb.lightSources.push(bb), Lb._resyncLightSources());
          Vb.d.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(bb)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(nb.c.CompareLightsPriority)
      }
      addCamera(bb) {
        this._blockEntityCollection || (this.cameras.push(bb), Vb.d.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(bb)
        })), bb.parent || bb._addToSceneRootNodes())
      }
      addSkeleton(bb) {
        this._blockEntityCollection || (this.skeletons.push(bb), Vb.d.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(bb)
        })))
      }
      addParticleSystem(bb) {
        this._blockEntityCollection || (this.YC.push(bb), Vb.d.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(bb)
        })))
      }
      addAnimation(bb) {
        this._blockEntityCollection || this.animations.push(bb)
      }
      addAnimationGroup(bb) {
        this._blockEntityCollection || (this.animationGroups.push(bb), Vb.d.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(bb)
        })))
      }
      addMultiMaterial(bb) {
        this._blockEntityCollection || (this.multiMaterials.push(bb), Vb.d.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(bb)
        })))
      }
      addMaterial(bb) {
        this._blockEntityCollection || bb.N_() === this && -1 !== bb._indexInSceneMaterialArray || (bb._indexInSceneMaterialArray = this.materials.length, this.materials.push(bb), Vb.d.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(bb)
        })))
      }
      addMorphTargetManager(bb) {
        this._blockEntityCollection || this.morphTargetManagers.push(bb)
      }
      addGeometry(bb) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[bb.uniqueId] = this.geometries.length), this.geometries.push(bb))
      }
      addActionManager(bb) {
        this.actionManagers.push(bb)
      }
      addTexture(bb) {
        this._blockEntityCollection || (this.textures.push(bb), this.onNewTextureAddedObservable.notifyObservers(bb))
      }
      addFrameGraph(bb) {
        this.frameGraphs.push(bb), Vb.d.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(bb)
        }))
      }
      addObjectRenderer(bb) {
        this.objectRenderers.push(bb), Vb.d.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(bb)
        }))
      }
      addPostProcess(bb) {
        this._blockEntityCollection || (this.postProcesses.push(bb), Vb.d.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(bb)
        })))
      }
      addEffectLayer(bb) {
        this._blockEntityCollection || (this.effectLayers.push(bb), Vb.d.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(bb)
        })))
      }
      switchActiveCamera(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = bb, Lb && bb.attachControl())
      }
      setActiveCameraById(bb) {
        const Lb = this.getCameraById(bb);
        return Lb ? (this.activeCamera = Lb, Lb) : null
      }
      setActiveCameraByName(bb) {
        const Lb = this.getCameraByName(bb);
        return Lb ? (this.activeCamera = Lb, Lb) : null
      }
      getAnimationGroupByName(bb) {
        for (let Lb = 0; Lb < this.animationGroups.length; Lb++)
          if (this.animationGroups[Lb].name === bb) return this.animationGroups[Lb];
        return null
      }
      _getMaterial(bb, Lb) {
        for (let Qb = 0; Qb < this.materials.length; Qb++) {
          const bb = this.materials[Qb];
          if (Lb(bb)) return bb
        }
        if (bb)
          for (let Qb = 0; Qb < this.multiMaterials.length; Qb++) {
            const bb = this.multiMaterials[Qb];
            if (Lb(bb)) return bb
          }
        return null
      }
      getMaterialByUniqueID(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(bb, Lb)
      }
      getMaterialByUniqueId(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Lb, (Lb => Lb.uniqueId === bb))
      }
      getMaterialById(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Lb, (Lb => Lb.id === bb))
      }
      getMaterialByName(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Lb, (Lb => Lb.name === bb))
      }
      getLastMaterialById(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let Qb = this.materials.length - 1; Qb >= 0; Qb--)
          if (this.materials[Qb].id === bb) return this.materials[Qb];
        if (Lb)
          for (let Qb = this.multiMaterials.length - 1; Qb >= 0; Qb--)
            if (this.multiMaterials[Qb].id === bb) return this.multiMaterials[Qb];
        return null
      }
      getTextureByUniqueId(bb) {
        for (let Lb = 0; Lb < this.textures.length; Lb++)
          if (this.textures[Lb].uniqueId === bb) return this.textures[Lb];
        return null
      }
      getTextureByName(bb) {
        for (let Lb = 0; Lb < this.textures.length; Lb++)
          if (this.textures[Lb].name === bb) return this.textures[Lb];
        return null
      }
      getCameraById(bb) {
        for (let Lb = 0; Lb < this.cameras.length; Lb++)
          if (this.cameras[Lb].id === bb) return this.cameras[Lb];
        return null
      }
      getCameraByUniqueId(bb) {
        for (let Lb = 0; Lb < this.cameras.length; Lb++)
          if (this.cameras[Lb].uniqueId === bb) return this.cameras[Lb];
        return null
      }
      getCameraByName(bb) {
        for (let Lb = 0; Lb < this.cameras.length; Lb++)
          if (this.cameras[Lb].name === bb) return this.cameras[Lb];
        return null
      }
      getBoneById(bb) {
        for (let Lb = 0; Lb < this.skeletons.length; Lb++) {
          const Qb = this.skeletons[Lb];
          for (let Lb = 0; Lb < Qb.bones.length; Lb++)
            if (Qb.bones[Lb].id === bb) return Qb.bones[Lb]
        }
        return null
      }
      getBoneByName(bb) {
        for (let Lb = 0; Lb < this.skeletons.length; Lb++) {
          const Qb = this.skeletons[Lb];
          for (let Lb = 0; Lb < Qb.bones.length; Lb++)
            if (Qb.bones[Lb].name === bb) return Qb.bones[Lb]
        }
        return null
      }
      getLightByName(bb) {
        for (let Lb = 0; Lb < this.lights.length; Lb++)
          if (this.lights[Lb].name === bb) return this.lights[Lb];
        return null
      }
      getLightById(bb) {
        for (let Lb = 0; Lb < this.lights.length; Lb++)
          if (this.lights[Lb].id === bb) return this.lights[Lb];
        return null
      }
      getLightByUniqueId(bb) {
        for (let Lb = 0; Lb < this.lights.length; Lb++)
          if (this.lights[Lb].uniqueId === bb) return this.lights[Lb];
        return null
      }
      getParticleSystemById(bb) {
        for (let Lb = 0; Lb < this.YC.length; Lb++)
          if (this.YC[Lb].id === bb) return this.YC[Lb];
        return null
      }
      getGeometryById(bb) {
        for (let Lb = 0; Lb < this.geometries.length; Lb++)
          if (this.geometries[Lb].id === bb) return this.geometries[Lb];
        return null
      }
      _getGeometryByUniqueId(bb) {
        if (this._geometriesByUniqueId) {
          const Lb = this._geometriesByUniqueId[bb];
          if (void 0 !== Lb) return this.geometries[Lb]
        } else
          for (let Lb = 0; Lb < this.geometries.length; Lb++)
            if (this.geometries[Lb].uniqueId === bb) return this.geometries[Lb];
        return null
      }
      getFrameGraphByName(bb) {
        for (let Lb = 0; Lb < this.frameGraphs.length; Lb++)
          if (this.frameGraphs[Lb].name === bb) return this.frameGraphs[Lb];
        return null
      }
      pushGeometry(bb, Lb) {
        return !(!Lb && this._getGeometryByUniqueId(bb.uniqueId)) && (this.addGeometry(bb), Vb.d.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(bb)
        })), !0)
      }
      removeGeometry(bb) {
        let Lb;
        if (this._geometriesByUniqueId) {
          if (Lb = this._geometriesByUniqueId[bb.uniqueId], void 0 === Lb) return !1
        } else if (Lb = this.geometries.indexOf(bb), Lb < 0) return !1;
        if (Lb !== this.geometries.length - 1) {
          const bb = this.geometries[this.geometries.length - 1];
          bb && (this.geometries[Lb] = bb, this._geometriesByUniqueId && (this._geometriesByUniqueId[bb.uniqueId] = Lb))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[bb.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(bb), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(bb) {
        for (let Lb = 0; Lb < this.meshes.length; Lb++)
          if (this.meshes[Lb].id === bb) return this.meshes[Lb];
        return null
      }
      getMeshesById(bb) {
        return this.meshes.filter((function(Lb) {
          return Lb.id === bb
        }))
      }
      getTransformNodeById(bb) {
        for (let Lb = 0; Lb < this.transformNodes.length; Lb++)
          if (this.transformNodes[Lb].id === bb) return this.transformNodes[Lb];
        return null
      }
      getTransformNodeByUniqueId(bb) {
        for (let Lb = 0; Lb < this.transformNodes.length; Lb++)
          if (this.transformNodes[Lb].uniqueId === bb) return this.transformNodes[Lb];
        return null
      }
      getTransformNodesById(bb) {
        return this.transformNodes.filter((function(Lb) {
          return Lb.id === bb
        }))
      }
      getMeshByUniqueId(bb) {
        for (let Lb = 0; Lb < this.meshes.length; Lb++)
          if (this.meshes[Lb].uniqueId === bb) return this.meshes[Lb];
        return null
      }
      getLastMeshById(bb) {
        for (let Lb = this.meshes.length - 1; Lb >= 0; Lb--)
          if (this.meshes[Lb].id === bb) return this.meshes[Lb];
        return null
      }
      getLastTransformNodeById(bb) {
        for (let Lb = this.transformNodes.length - 1; Lb >= 0; Lb--)
          if (this.transformNodes[Lb].id === bb) return this.transformNodes[Lb];
        return null
      }
      getLastEntryById(bb) {
        let Lb;
        for (Lb = this.meshes.length - 1; Lb >= 0; Lb--)
          if (this.meshes[Lb].id === bb) return this.meshes[Lb];
        for (Lb = this.transformNodes.length - 1; Lb >= 0; Lb--)
          if (this.transformNodes[Lb].id === bb) return this.transformNodes[Lb];
        for (Lb = this.cameras.length - 1; Lb >= 0; Lb--)
          if (this.cameras[Lb].id === bb) return this.cameras[Lb];
        for (Lb = this.lights.length - 1; Lb >= 0; Lb--)
          if (this.lights[Lb].id === bb) return this.lights[Lb];
        for (Lb = this.skeletons.length - 1; Lb >= 0; Lb--) {
          const Qb = this.skeletons[Lb];
          for (let Lb = Qb.bones.length - 1; Lb >= 0; Lb--)
            if (Qb.bones[Lb].id === bb) return Qb.bones[Lb]
        }
        return null
      }
      getNodeById(bb) {
        const Lb = this.getMeshById(bb);
        if (Lb) return Lb;
        const Qb = this.getTransformNodeById(bb);
        if (Qb) return Qb;
        const Yb = this.getLightById(bb);
        if (Yb) return Yb;
        const Vb = this.getCameraById(bb);
        if (Vb) return Vb;
        const Hb = this.getBoneById(bb);
        return Hb || null
      }
      getNodeByName(bb) {
        const Lb = this.getMeshByName(bb);
        if (Lb) return Lb;
        const Qb = this.getTransformNodeByName(bb);
        if (Qb) return Qb;
        const Yb = this.getLightByName(bb);
        if (Yb) return Yb;
        const Vb = this.getCameraByName(bb);
        if (Vb) return Vb;
        const Hb = this.getBoneByName(bb);
        return Hb || null
      }
      getMeshByName(bb) {
        for (let Lb = 0; Lb < this.meshes.length; Lb++)
          if (this.meshes[Lb].name === bb) return this.meshes[Lb];
        return null
      }
      getTransformNodeByName(bb) {
        for (let Lb = 0; Lb < this.transformNodes.length; Lb++)
          if (this.transformNodes[Lb].name === bb) return this.transformNodes[Lb];
        return null
      }
      getLastSkeletonById(bb) {
        for (let Lb = this.skeletons.length - 1; Lb >= 0; Lb--)
          if (this.skeletons[Lb].id === bb) return this.skeletons[Lb];
        return null
      }
      getSkeletonByUniqueId(bb) {
        for (let Lb = 0; Lb < this.skeletons.length; Lb++)
          if (this.skeletons[Lb].uniqueId === bb) return this.skeletons[Lb];
        return null
      }
      getSkeletonById(bb) {
        for (let Lb = 0; Lb < this.skeletons.length; Lb++)
          if (this.skeletons[Lb].id === bb) return this.skeletons[Lb];
        return null
      }
      getSkeletonByName(bb) {
        for (let Lb = 0; Lb < this.skeletons.length; Lb++)
          if (this.skeletons[Lb].name === bb) return this.skeletons[Lb];
        return null
      }
      getMorphTargetManagerById(bb) {
        for (let Lb = 0; Lb < this.morphTargetManagers.length; Lb++)
          if (this.morphTargetManagers[Lb].uniqueId === bb) return this.morphTargetManagers[Lb];
        return null
      }
      getMorphTargetById(bb) {
        for (let Lb = 0; Lb < this.morphTargetManagers.length; ++Lb) {
          const Qb = this.morphTargetManagers[Lb];
          for (let Lb = 0; Lb < Qb.numTargets; ++Lb) {
            const Yb = Qb.getTarget(Lb);
            if (Yb.id === bb) return Yb
          }
        }
        return null
      }
      getMorphTargetByName(bb) {
        for (let Lb = 0; Lb < this.morphTargetManagers.length; ++Lb) {
          const Qb = this.morphTargetManagers[Lb];
          for (let Lb = 0; Lb < Qb.numTargets; ++Lb) {
            const Yb = Qb.getTarget(Lb);
            if (Yb.name === bb) return Yb
          }
        }
        return null
      }
      getPostProcessByName(bb) {
        for (let Lb = 0; Lb < this.postProcesses.length; ++Lb) {
          const Qb = this.postProcesses[Lb];
          if (Qb.name === bb) return Qb
        }
        return null
      }
      isActiveMesh(bb) {
        return -1 !== this._activeMeshes.indexOf(bb)
      }
      get uid() {
        return this._uid || (this._uid = Yb.g.RandomId()), this._uid
      }
      addExternalData(bb, Lb) {
        return this._externalData || (this._externalData = new fb), this._externalData.add(bb, Lb)
      }
      getExternalData(bb) {
        return this._externalData ? this._externalData.get(bb) : null
      }
      getOrAddExternalDataWithFactory(bb, Lb) {
        return this._externalData || (this._externalData = new fb), this._externalData.getOrAddWithFactory(bb, Lb)
      }
      removeExternalData(bb) {
        return this._externalData.remove(bb)
      }
      _evaluateSubMesh(bb, Lb, Qb, Yb) {
        if (Yb || bb.isInFrustum(this._frustumPlanes)) {
          for (let Yb = 0, Vb = this._evaluateSubMeshStage; Yb < Vb.length; Yb++) {
            Vb[Yb].action(Lb, bb)
          }
          const Qb = bb.OG();
          null !== Qb && void 0 !== Qb && (Qb.hasRenderTargetTextures && null != Qb.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Qb) && (this._processedMaterials.push(Qb), this._materialsRenderTargets.concatWithNoDuplicate(Qb.getRenderTargetTextures())), this._renderingManager.dispatch(bb, Lb, Qb))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(bb) {
        this._preventFreeActiveMeshesAndRenderingGroups !== bb && (bb && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = bb)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let bb = 0; bb < this.activeCameras.length; bb++) {
            const Lb = this.activeCameras[bb];
            Lb && Lb._activeMeshes && Lb._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let bb = 0; bb < this.textures.length; bb++) {
            const Lb = this.textures[bb];
            Lb && Lb.renderList && Lb.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const Sb = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const bb of Sb) bb.objectRenderer._freezeActiveMeshes(Yb);
          return this._freezeActiveMeshesCancel = (0, Vb.f)((() => {
            let bb = !0,
              Lb = !0;
            for (const Qb of Sb) bb && (bb = Qb.objectRenderer._isFrozen), Lb && (Lb = null !== Qb.objectRenderer._freezeActiveMeshesCancel);
            if (bb) return !0;
            if (!Lb) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Hb, this._skipEvaluateActiveMeshesCompletely = bb, Lb?.()
          }), ((bb, Lb) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), Lb) {
              const Lb = "Scene: Timeout while waiting for meshes to be frozen.";
              Qb ? Qb(Lb) : (bQ.d.Error(Lb), bb && bQ.d.Error(bb))
            } else {
              const Lb = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              Qb ? Qb(Lb) : (bQ.d.Error(Lb), bb && (bQ.d.Error(bb), bb.stack && bQ.d.Error(bb.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Hb, this._skipEvaluateActiveMeshesCompletely = bb, Yb)
              for (let bb = 0; bb < this._activeMeshes.length; bb++) this._activeMeshes.data[bb]._freeze();
            Lb && Lb()
          } else Qb && Qb("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let bb = 0; bb < this.meshes.length; bb++) {
          const Lb = this.meshes[bb];
          Lb._internalAbstractMeshDataInfo && (Lb._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const bb = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const Lb of bb) Lb.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let bb = 0; bb < this._activeMeshes.length; bb++) this._activeMeshes.data[bb]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(bb) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => bb.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const bb = this._activeMeshes.length;
            for (let Lb = 0; Lb < bb; Lb++) {
              this._activeMeshes.data[Lb].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const bb = this._activeParticleSystems.length;
            for (let Lb = 0; Lb < bb; Lb++) this._activeParticleSystems.data[Lb].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let Vb = 0, Hb = this._beforeEvaluateActiveMeshStage; Vb < Hb.length; Vb++) {
          Hb[Vb].action()
        }
        const bb = this.getActiveMeshCandidates(),
          Lb = bb.length,
          Qb = yb.e.Enabled,
          Yb = this.customLODSelector;
        for (let Vb = 0; Vb < Lb; Vb++) {
          const Lb = bb.data[Vb],
            Hb = !Yb && !Lb.P_ && !Lb._internalMeshDataInfo?._LODLevels.length;
          let Sb, rb;
          if ((Hb || (Sb = Lb._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Sb ? Sb[1] = -1 : (Sb = [Lb, -1], Lb._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Sb))), !Lb.isBlocked) && (Qb && this._totalVertices.addCount(Lb.getTotalVertices(), !1), Lb.isReady() && Lb.isEnabled() && !Lb.gF.hasAZeroComponent)) {
            if (Lb.computeWorldMatrix(), Lb.actionManager && Lb.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Lb), Hb) rb = Lb;
            else if (rb = Yb ? Yb(Lb, this.activeCamera) : Lb.getLOD(this.activeCamera), Sb[0] = rb, Sb[1] = this._frameId, void 0 === rb || null === rb) continue;
            if (rb !== Lb && 0 !== rb.billboardMode && rb.computeWorldMatrix(), Lb._preActivate(), Lb.isVisible && Lb.visibility > 0 && 0 !== (Lb.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Lb.oG || Lb.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(Lb), this.activeCamera._activeMeshes.push(Lb), rb !== Lb && rb._activate(this._renderId, !1);
              for (let bb = 0, Qb = this._preActiveMeshStage; bb < Qb.length; bb++) {
                Qb[bb].action(Lb)
              }
              Lb._activate(this._renderId, !1) && (Lb.P_ ? Lb._internalAbstractMeshDataInfo._actAsRegularMesh && (rb = Lb) : rb._internalAbstractMeshDataInfo._onlyForInstances = !1, rb._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(Lb, rb)), Lb._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let bb = 0; bb < this.YC.length; bb++) {
            const Lb = this.YC[bb];
            if (!Lb.isStarted() || !Lb.emitter) continue;
            const Qb = Lb.emitter;
            Qb.position && !Qb.isEnabled() || (this._activeParticleSystems.push(Lb), Lb.animate(), this._renderingManager.dispatchParticles(Lb))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(bb) {
        this._skeletonsEnabled && bb.skeleton && (this._activeSkeletons.pushNoDuplicate(bb.skeleton) && (bb.skeleton.prepare(), this._activeBones.addCount(bb.skeleton.bones.length, !1)), bb.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(bb) && this.frameGraph && bb.applySkeleton(bb.skeleton))
      }
      _activeMesh(bb, Lb) {
        this._prepareSkeleton(Lb);
        let Qb = bb.SFb || bb.P_ || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Lb.oG;
        if (Lb && Lb.bC && Lb.bC.length > 0) {
          const Yb = this.getActiveSubMeshCandidates(Lb),
            Vb = Yb.length;
          Qb = Qb || 1 === Vb;
          for (let Hb = 0; Hb < Vb; Hb++) {
            const Vb = Yb.data[Hb];
            this._evaluateSubMesh(Vb, Lb, bb, Qb)
          }
        }
      }
      updateTransformMatrix(bb) {
        const Lb = this.activeCamera;
        if (Lb)
          if (Lb._renderingMultiview) {
            const Qb = Lb._rigCameras[0],
              Yb = Lb._rigCameras[1];
            this.setTransformMatrix(Qb.getViewMatrix(), Qb.getProjectionMatrix(bb), Yb.getViewMatrix(), Yb.getProjectionMatrix(bb))
          } else this.setTransformMatrix(Lb.getViewMatrix(), Lb.getProjectionMatrix(bb))
      }
      _bindFrameBuffer(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (bb && bb._multiviewTexture ? bb._multiviewTexture._bindFrameBuffer() : bb && bb.outputRenderTarget ? bb.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), Lb && this._clearFrameBuffer(bb)
      }
      _clearFrameBuffer(bb) {
        if (bb && bb._multiviewTexture);
        else if (bb && bb.outputRenderTarget && !bb._renderingMultiview) {
          const Lb = bb.outputRenderTarget;
          Lb.onClearObservable.hasObservers() ? Lb.onClearObservable.notifyObservers(this._engine) : Lb.skipInitialClear || bb.isRightCamera || (this.autoClear && this._engine.clear(Lb.clearColor || this._clearColor, !Lb._cleared, !0, !0), Lb._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (bb && bb._skipRendering) return;
        const Vb = this._engine;
        if (this._activeCamera = bb, !this.activeCamera) throw new Error("Active camera not set");
        if (Vb.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && Qb) {
          let Lb = !0;
          bb._renderingMultiview && bb.outputRenderTarget && (Lb = bb.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, bb.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), bb._renderingMultiview && bb.outputRenderTarget && (bb.outputRenderTarget.skipInitialClear = Lb)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = bb.outputRenderTarget?.renderPassId ?? bb.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let Yb = 0; Yb < this._softwareSkinnedMeshes.length; Yb++) {
          const bb = this._softwareSkinnedMeshes.data[Yb];
          bb.applySkeleton(bb.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), bb.customRenderTargets && bb.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(bb.customRenderTargets), Lb && Lb.customRenderTargets && Lb.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(Lb.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let Yb = 0, rb = this._gatherActiveCameraRenderTargetsStage; Yb < rb.length; Yb++) {
          rb[Yb].action(this._renderTargets)
        }
        let Hb = !1;
        if (this.renderTargetsEnabled) {
          let bb;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            Yb.g.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const Lb = this.getBoundingBoxRenderer?.();
            for (let Qb = 0; Qb < this._renderTargets.length; Qb++) {
              const Yb = this._renderTargets.data[Qb];
              if (Yb._shouldRender()) {
                this._renderId++;
                const Qb = Yb.activeCamera && Yb.activeCamera !== this.activeCamera;
                Lb && !bb && (bb = Lb.renderList.length > 0 ? Lb.renderList.data.slice() : [], bb.length = Lb.renderList.length), Yb.render(Qb, this.dumpNextRenderTargets), Hb = !0
              }
            }
            Lb && bb && (Lb.renderList.data = bb, Lb.renderList.length = bb.length), Yb.g.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const Lb = this.getBoundingBoxRenderer?.();
            Lb && !bb && (bb = Lb.renderList.length > 0 ? Lb.renderList.data.slice() : [], bb.length = Lb.renderList.length);
            for (let bb = 0, Qb = this._cameraDrawRenderTargetStage; bb < Qb.length; bb++) {
              Hb = Qb[bb].action(this.activeCamera) || Hb
            }
            Lb && bb && (Lb.renderList.data = bb, Lb.renderList.length = bb.length)
          }
          this._intermediateRendering = !1
        }
        Hb && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || bb._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let Yb = 0, rb = this._beforeCameraDrawStage; Yb < rb.length; Yb++) {
          rb[Yb].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const Sb = Vb.snapshotRendering && 1 === Vb.snapshotRenderingMode;
        Sb && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Sb), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let Yb = 0, rb = this._afterCameraDrawStage; Yb < rb.length; Yb++) {
          rb[Yb].action(this.activeCamera)
        }
        if (this.postProcessManager && !bb._multiviewTexture) {
          const Lb = bb.outputRenderTarget ? bb.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(bb.isIntermediate, Lb)
        }
        for (let Yb = 0, rb = this._afterCameraPostProcessStage; Yb < rb.length; Yb++) {
          rb[Yb].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === bb.cameraRigMode || bb._renderingMultiview) return bb._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(bb, void 0, Lb), void this.onAfterRenderCameraObservable.notifyObservers(bb);
        if (bb._useMultiviewToSingleView) this._renderMultiviewToSingleView(bb);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(bb);
          for (let Lb = 0; Lb < bb._rigCameras.length; Lb++) this._renderForCamera(bb._rigCameras[Lb], bb)
        }
        this._activeCamera = bb, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(bb)
      }
      _checkIntersections() {
        for (let bb = 0; bb < this._meshesForIntersections.length; bb++) {
          const Lb = this._meshesForIntersections.data[bb];
          if (Lb.actionManager)
            for (let bb = 0; Lb.actionManager && bb < Lb.actionManager.actions.length; bb++) {
              const Qb = Lb.actionManager.actions[bb];
              if (12 === Qb.trigger || 13 === Qb.trigger) {
                const bb = Qb.getTriggerParameter(),
                  Yb = bb.mesh ? bb.mesh : bb,
                  Vb = Yb.QFb(Lb, bb.usePreciseIntersection),
                  Hb = Lb._intersectionsInProgress.indexOf(Yb);
                Vb && -1 === Hb ? 12 === Qb.trigger ? (Qb._executeCurrent(Gb.CreateNew(Lb, void 0, Yb)), Lb._intersectionsInProgress.push(Yb)) : 13 === Qb.trigger && Lb._intersectionsInProgress.push(Yb) : !Vb && Hb > -1 && (13 === Qb.trigger && Qb._executeCurrent(Gb.CreateNew(Lb, void 0, Yb)), Lb.actionManager.hasSpecificTrigger(13, (bb => {
                  const Lb = bb.mesh ? bb.mesh : bb;
                  return Yb === Lb
                })) && 13 !== Qb.trigger || Lb._intersectionsInProgress.splice(Hb, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(bb) {}
      _animate(bb) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let bb = Math.max(HQ.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HQ.MaxDeltaTime)) + this._timeAccumulator;
          const Lb = this._engine.getTimeStep(),
            Qb = 1e3 / Lb / 1e3;
          let Yb = 0;
          const Vb = this._engine.getLockstepMaxSteps();
          let Hb = Math.floor(bb / Lb);
          for (Hb = Math.min(Hb, Vb); bb > 0 && Yb < Hb;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Lb * Qb, this._animate(Lb), this.onAfterAnimationsObservable.notifyObservers(this), this.Pbb && this._advancePhysicsEngineStep(Lb), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, Yb++, bb -= Lb;
          this._timeAccumulator = bb < 0 ? 0 : bb
        } else {
          const bb = this.useConstantAnimationDeltaTime ? 16 : Math.max(HQ.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HQ.MaxDeltaTime));
          this._animationRatio = .06 * bb, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Pbb && this._advancePhysicsEngineStep(bb)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(bb) {
        if (bb?.outputRenderTarget && !bb?.isRigCamera && (bb.outputRenderTarget._cleared = !1), bb?.rigCameras?.length)
          for (let Lb = 0; Lb < bb.rigCameras.length; ++Lb) {
            const Qb = bb.rigCameras[Lb].outputRenderTarget;
            Qb && (Qb._cleared = !1)
          }
      }
      resetDrawCache(bb) {
        if (this.meshes)
          for (const Lb of this.meshes) Lb.resetDrawCache(bb)
      }
      _renderWithFrameGraph() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, bb)
          for (const Qb of this.cameras)
            if (Qb.update(), 0 !== Qb.cameraRigMode)
              for (let bb = 0; bb < Qb._rigCameras.length; bb++) Qb._rigCameras[bb].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(Lb)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(bb) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const Lb = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Yb.g.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let bb = 0; bb < this._renderTargets.length; bb++) {
            const Qb = this._renderTargets.data[bb],
              Yb = Qb.activeCamera || Lb;
            this._renderRenderTarget(Qb, Yb, !0, this.dumpNextRenderTargets)
          }
          Yb.g.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let Qb = 0, Yb = this._beforeClearStage; Qb < Yb.length; Qb++) {
          Yb[Qb].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const Lb = this.getActiveMeshCandidates(),
            Qb = Lb.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let bb = 0; bb < Qb; bb++) {
                const Qb = Lb.data[bb];
                Qb._internalAbstractMeshDataInfo._wasActiveLastFrame && Qb.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const bb = this._activeParticleSystems.length;
              for (let Lb = 0; Lb < bb; Lb++) this._activeParticleSystems.data[Lb].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let Yb = 0; Yb < Qb; Yb++) {
              const Qb = Lb.data[Yb];
              Qb._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Qb.isBlocked || (this._totalVertices.addCount(Qb.getTotalVertices(), !1), Qb.isReady() && Qb.isEnabled() && !Qb.gF.hasAZeroComponent && (Qb.computeWorldMatrix(bb), Qb.actionManager && Qb.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Qb)))
            }
            if (this.particlesEnabled)
              for (let bb = 0; bb < this.YC.length; bb++) {
                const Lb = this.YC[bb];
                if (!Lb.isStarted() || !Lb.emitter) continue;
                const Qb = Lb.emitter;
                Qb.position && !Qb.isEnabled() || (this._activeParticleSystems.push(Lb), Lb.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, bb._shouldRender()) {
          if (this._renderId++, this.activeCamera = Lb, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), bb.render(Qb, Yb)
        }
        this._intermediateRendering = !1
      }
      render() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.nC) return;
        const Qb = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(bb, Lb)
        } finally {
          this._renderingMeshEvaluationDepth = Qb
        }
      }
      _renderFrame(bb, Lb) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), kb.b.N_ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const Qb of this.activeCameras) this._checkCameraRenderTarget(Qb);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), Lb || this.animate();
        for (let Qb = 0, Yb = this._beforeCameraUpdateStage; Qb < Yb.length; Qb++) {
          Yb[Qb].action()
        }
        if (bb)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Qb = 0; Qb < this.activeCameras.length; Qb++) {
              const bb = this.activeCameras[Qb];
              if (bb.update(), 0 !== bb.cameraRigMode)
                for (let Lb = 0; Lb < bb._rigCameras.length; Lb++) bb._rigCameras[Lb].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let Qb = 0; Qb < this.activeCamera._rigCameras.length; Qb++) this.activeCamera._rigCameras[Qb].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(bb, Lb);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const bb = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            Yb.g.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let Lb = 0; Lb < this.customRenderTargets.length; Lb++) {
              const Qb = this.customRenderTargets[Lb],
                Yb = Qb.activeCamera || this.activeCamera;
              this._renderRenderTarget(Qb, Yb, bb !== Yb, this.dumpNextRenderTargets)
            }
            Yb.g.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = bb?.renderPassId ?? 0, this.activeCamera = bb, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let Lb = 0, Qb = this._beforeClearStage; Lb < Qb.length; Lb++) {
            Qb[Lb].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let Lb = 0, Qb = this._gatherRenderTargetsStage; Lb < Qb.length; Lb++) {
            Qb[Lb].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Lb = 0; Lb < this.activeCameras.length; Lb++) this._processSubCameras(this.activeCameras[Lb], Lb > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let Qb = 0, Yb = this._afterRenderStage; Qb < Yb.length; Qb++) {
          Yb[Qb].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let bb = 0; bb < this._toBeDisposed.length; bb++) {
            const Lb = this._toBeDisposed[bb];
            Lb && Lb.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let bb = 0; bb < this.materials.length; bb++) this.materials[bb].freeze()
      }
      unfreezeMaterials() {
        for (let bb = 0; bb < this.materials.length; bb++) this.materials[bb].unfreeze()
      }
      dispose() {
        if (this.nC) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, sb.c)(this.stopAllAnimations)) {
          for (const bb of this._activeAnimatables) bb.onAnimationEndObservable.clear(), bb.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const bb = this._activeRequests.slice();
        for (const Hb of bb) Hb.abort();
        this._activeRequests.length = 0;
        try {
          this.x_.notifyObservers(this)
        } catch (Vb) {
          bQ.d.Error("An error occurred while calling onDisposeObservable!", Vb)
        }
        this.detachControl();
        const Lb = this._engine.getInputElement?.();
        if (Lb)
          for (let Hb = 0; Hb < this.cameras.length; Hb++) this.cameras[Hb].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (bb => bb.dispose(!0))), this._disposeList(this.transformNodes, (bb => bb.dispose(!0)));
        const Qb = this.cameras;
        this._disposeList(Qb), this._disposeList(this.YC), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let Yb = this._engine.scenes.indexOf(this);
        if (Yb > -1 && this._engine.scenes.splice(Yb, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, kb.g)(), Nb.e._LastCreatedScene === this) {
          Nb.e._LastCreatedScene = null;
          let bb = Nb.e.Instances.length - 1;
          for (; bb >= 0;) {
            const Lb = Nb.e.Instances[bb];
            if (Lb.scenes.length > 0) {
              Nb.e._LastCreatedScene = Lb.scenes[this._engine.scenes.length - 1];
              break
            }
            bb--
          }
        }
        Yb = this._engine._virtualScenes.indexOf(this), Yb > -1 && this._engine._virtualScenes.splice(Yb, 1), this._engine.wipeCaches(!0), this.x_.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(bb, Lb) {
        const Qb = bb.slice(0);
        Lb = Lb ?? (bb => bb.dispose());
        for (const Yb of Qb) Lb(Yb);
        bb.length = 0
      }
      get nC() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let bb = 0; bb < this.meshes.length; bb++) {
          const Lb = this.meshes[bb].geometry;
          Lb && Lb.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const bb of this.textures) {
          bb._buffer && (bb._buffer = null)
        }
      }
      getWorldExtends(bb) {
        const Lb = new Ab.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Qb = new Ab.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        bb = bb || (() => !0);
        const Yb = this.meshes.filter(bb);
        for (const Vb of Yb) {
          if (Vb.computeWorldMatrix(!0), !Vb.bC || 0 === Vb.bC.length || Vb.infiniteDistance) continue;
          const bb = Vb.W9(),
            Yb = bb.boundingBox.minimumWorld,
            Hb = bb.boundingBox.maximumWorld;
          Ab.l.CheckExtends(Yb, Lb, Qb), Ab.l.CheckExtends(Hb, Lb, Qb)
        }
        return Lb.x === Number.MAX_VALUE ? {
          min: Ab.l.Zero(),
          max: Ab.l.Zero()
        } : {
          min: Lb,
          max: Qb
        }
      }
      createPickingRay(bb, Lb, Qb, Yb) {
        throw (0, sb.h)("Ray")
      }
      createPickingRayToRef(bb, Lb, Qb, Yb, Vb) {
        throw (0, sb.h)("Ray")
      }
      createPickingRayInCameraSpace(bb, Lb, Qb) {
        throw (0, sb.h)("Ray")
      }
      createPickingRayInCameraSpaceToRef(bb, Lb, Qb, Yb) {
        throw (0, sb.h)("Ray")
      }
      wX(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = (0, sb.h)("Ray", !0);
        return Sb && bQ.d.Warn(Sb), new Xb.d
      }
      pickWithBoundingInfo(bb, Lb, Qb, Yb, Vb) {
        const Hb = (0, sb.h)("Ray", !0);
        return Hb && bQ.d.Warn(Hb), new Xb.d
      }
      pickWithRay(bb, Lb, Qb, Yb) {
        throw (0, sb.h)("Ray")
      }
      multiPick(bb, Lb, Qb, Yb, Vb) {
        throw (0, sb.h)("Ray")
      }
      multiPickWithRay(bb, Lb, Qb) {
        throw (0, sb.h)("Ray")
      }
      setPointerOverMesh(bb, Lb, Qb) {
        this._inputManager.setPointerOverMesh(bb, Lb, Qb)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const bb of this.geometries) bb._rebuild();
        for (const bb of this.meshes) bb._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const bb of this._components) bb.rebuild();
        for (const bb of this.YC) bb.rebuild();
        if (this.spriteManagers)
          for (const bb of this.spriteManagers) bb.rebuild()
      }
      _rebuildTextures() {
        for (const bb of this.textures) bb._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(bb, Lb, Qb) {
        if (void 0 === Lb) return bb;
        const Yb = [];
        for (const Vb in bb) {
          const Hb = bb[Vb];
          mb.e && mb.e.MatchesQuery(Hb, Lb) && (!Qb || Qb(Hb)) && Yb.push(Hb)
        }
        return Yb
      }
      getMeshesByTags(bb, Lb) {
        return this._getByTags(this.meshes, bb, Lb)
      }
      getCamerasByTags(bb, Lb) {
        return this._getByTags(this.cameras, bb, Lb)
      }
      getLightsByTags(bb, Lb) {
        return this._getByTags(this.lights, bb, Lb)
      }
      getMaterialByTags(bb, Lb) {
        return this._getByTags(this.materials, bb, Lb).concat(this._getByTags(this.multiMaterials, bb, Lb))
      }
      getTransformNodesByTags(bb, Lb) {
        return this._getByTags(this.transformNodes, bb, Lb)
      }
      setRenderingOrder(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(bb, Lb, Qb, Yb)
      }
      setRenderingAutoClearDepthStencil(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(bb, Lb, Qb, Yb)
      }
      getAutoClearDepthStencilSetup(bb) {
        return this._renderingManager.getAutoClearDepthStencilSetup(bb)
      }
      _forceBlockMaterialDirtyMechanism(bb) {
        this._blockMaterialDirtyMechanism = bb
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(bb) {
        this._blockMaterialDirtyMechanism !== bb && (this._blockMaterialDirtyMechanism = bb, bb || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(bb, Lb) {
        if (!this._blockMaterialDirtyMechanism)
          for (const Qb of this.materials) Lb && !Lb(Qb) || Qb.qHb(bb)
      }
      _loadFile(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const rb = (0, Zb.k)(bb, Lb, Qb, Yb ? this.offlineProvider : void 0, Vb, Hb, Sb);
        return this._activeRequests.push(rb), rb.onCompleteObservable.add((bb => {
          this._activeRequests.splice(this._activeRequests.indexOf(bb), 1)
        })), rb
      }
      async _loadFileAsync(bb, Lb, Qb, Yb, Vb) {
        return await new Promise(((Hb, Sb) => {
          this._loadFile(bb, (bb => {
            Hb(bb)
          }), Lb, Qb, Yb, ((bb, Lb) => {
            Sb(Lb)
          }), Vb)
        }))
      }
      async _loadDelayedFileAsync(bb, Lb, Qb) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const Yb = `${bb}|${Lb?"binary":"string"}`;
        let Vb = this._delayedFileRequests.get(Yb);
        if (!Vb) {
          Vb = Lb ? this._loadFileAsync(bb, void 0, Qb, !0) : this._loadFileAsync(bb, void 0, Qb, !1);
          const Hb = Vb;
          (async () => {
            try {
              await Hb
            } catch {}
            this._delayedFileRequests?.delete(Yb)
          })(), this._delayedFileRequests.set(Yb, Vb)
        }
        return await Vb
      }
      _requestFile(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const rb = (0, Zb.r)(bb, Lb, Qb, Yb ? this.offlineProvider : void 0, Vb, Hb, Sb);
        return this._activeRequests.push(rb), rb.onCompleteObservable.add((bb => {
          this._activeRequests.splice(this._activeRequests.indexOf(bb), 1)
        })), rb
      }
      async _requestFileAsync(bb, Lb, Qb, Yb, Vb) {
        return await new Promise(((Hb, Sb) => {
          this._requestFile(bb, (bb => {
            Hb(bb)
          }), Lb, Qb, Yb, (bb => {
            Sb(bb)
          }), Vb)
        }))
      }
      _readFile(bb, Lb, Qb, Yb, Vb) {
        const Hb = (0, Zb.o)(bb, Lb, Qb, Yb, Vb);
        return this._activeRequests.push(Hb), Hb.onCompleteObservable.add((bb => {
          this._activeRequests.splice(this._activeRequests.indexOf(bb), 1)
        })), Hb
      }
      async _readFileAsync(bb, Lb, Qb) {
        return await new Promise(((Yb, Vb) => {
          this._readFile(bb, (bb => {
            Yb(bb)
          }), Lb, Qb, (bb => {
            Vb(bb)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, sb.h)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(bb) {
        return this.setActiveCameraById(bb)
      }
      getMaterialByID(bb) {
        return this.getMaterialById(bb)
      }
      getLastMaterialByID(bb) {
        return this.getLastMaterialById(bb)
      }
      getTextureByUniqueID(bb) {
        return this.getTextureByUniqueId(bb)
      }
      getCameraByID(bb) {
        return this.getCameraById(bb)
      }
      getCameraByUniqueID(bb) {
        return this.getCameraByUniqueId(bb)
      }
      getBoneByID(bb) {
        return this.getBoneById(bb)
      }
      getLightByID(bb) {
        return this.getLightById(bb)
      }
      getLightByUniqueID(bb) {
        return this.getLightByUniqueId(bb)
      }
      getParticleSystemByID(bb) {
        return this.getParticleSystemById(bb)
      }
      getGeometryByID(bb) {
        return this.getGeometryById(bb)
      }
      getMeshByID(bb) {
        return this.getMeshById(bb)
      }
      getMeshByUniqueID(bb) {
        return this.getMeshByUniqueId(bb)
      }
      getLastMeshByID(bb) {
        return this.getLastMeshById(bb)
      }
      getMeshesByID(bb) {
        return this.getMeshesById(bb)
      }
      getTransformNodeByID(bb) {
        return this.getTransformNodeById(bb)
      }
      getTransformNodeByUniqueID(bb) {
        return this.getTransformNodeByUniqueId(bb)
      }
      getTransformNodesByID(bb) {
        return this.getTransformNodesById(bb)
      }
      getNodeByID(bb) {
        return this.getNodeById(bb)
      }
      getLastEntryByID(bb) {
        return this.getLastEntryById(bb)
      }
      getLastSkeletonByID(bb) {
        return this.getLastSkeletonById(bb)
      }
    }
    HQ.FOGMODE_NONE = 0, HQ.FOGMODE_EXP = 1, HQ.FOGMODE_EXP2 = 2, HQ.FOGMODE_LINEAR = 3, HQ.MinDeltaTime = 1, HQ.MaxDeltaTime = 1e3, HQ._OriginalDefaultMaterialFactory = HQ.DefaultMaterialFactory;
    let SQ = !1;

    function rQ() {
      SQ || (SQ = !0, (0, LQ.e)("BABYLON.Scene", HQ))
    }(db = HQ.prototype).sortActiveAnimatables ?? (db.sortActiveAnimatables = (0, sb.e)("Scene", "sortActiveAnimatables")), (bL = HQ.prototype).beginWeightedAnimation ?? (bL.beginWeightedAnimation = (0, sb.e)("Scene", "beginWeightedAnimation")), (LL = HQ.prototype).beginAnimation ?? (LL.beginAnimation = (0, sb.e)("Scene", "beginAnimation")), (QL = HQ.prototype).beginHierarchyAnimation ?? (QL.beginHierarchyAnimation = (0, sb.e)("Scene", "beginHierarchyAnimation")), (YL = HQ.prototype).beginDirectAnimation ?? (YL.beginDirectAnimation = (0, sb.e)("Scene", "beginDirectAnimation")), (VL = HQ.prototype).beginDirectHierarchyAnimation ?? (VL.beginDirectHierarchyAnimation = (0, sb.e)("Scene", "beginDirectHierarchyAnimation")), (HL = HQ.prototype).getAnimatableByTarget ?? (HL.getAnimatableByTarget = (0, sb.e)("Scene", "getAnimatableByTarget")), (SL = HQ.prototype).getAllAnimatablesByTarget ?? (SL.getAllAnimatablesByTarget = (0, sb.e)("Scene", "getAllAnimatablesByTarget")), (rL = HQ.prototype).stopAllAnimations ?? (rL.stopAllAnimations = (0, sb.e)("Scene", "stopAllAnimations")), (fL = HQ.prototype).getSoundByName ?? (fL.getSoundByName = (0, sb.e)("Scene", "getSoundByName")), (mL = HQ.prototype).createOrUpdateSelectionOctree ?? (mL.createOrUpdateSelectionOctree = (0, sb.e)("Scene", "createOrUpdateSelectionOctree")), (AL = HQ.prototype).createDefaultLight ?? (AL.createDefaultLight = (0, sb.e)("Scene", "createDefaultLight")), (FL = HQ.prototype).createDefaultCamera ?? (FL.createDefaultCamera = (0, sb.e)("Scene", "createDefaultCamera")), (wL = HQ.prototype).createDefaultCameraOrLight ?? (wL.createDefaultCameraOrLight = (0, sb.e)("Scene", "createDefaultCameraOrLight")), (XL = HQ.prototype).createDefaultSkybox ?? (XL.createDefaultSkybox = (0, sb.e)("Scene", "createDefaultSkybox")), (GL = HQ.prototype).createDefaultEnvironment ?? (GL.createDefaultEnvironment = (0, sb.e)("Scene", "createDefaultEnvironment")), (TL = HQ.prototype).createDefaultVRExperience ?? (TL.createDefaultVRExperience = (0, sb.e)("Scene", "createDefaultVRExperience")), (kL = HQ.prototype).createDefaultXRExperienceAsync ?? (kL.createDefaultXRExperienceAsync = (0, sb.e)("Scene", "createDefaultXRExperienceAsync")), (iL = HQ.prototype).getGlowLayerByName ?? (iL.getGlowLayerByName = (0, sb.e)("Scene", "getGlowLayerByName")), (aL = HQ.prototype).getHighlightLayerByName ?? (aL.getHighlightLayerByName = (0, sb.e)("Scene", "getHighlightLayerByName")), (lL = HQ.prototype).getSelectionOutlineLayerByName ?? (lL.getSelectionOutlineLayerByName = (0, sb.e)("Scene", "getSelectionOutlineLayerByName")), (NL = HQ.prototype).removeLensFlareSystem ?? (NL.removeLensFlareSystem = (0, sb.e)("Scene", "removeLensFlareSystem")), (sL = HQ.prototype).addLensFlareSystem ?? (sL.addLensFlareSystem = (0, sb.e)("Scene", "addLensFlareSystem")), (xL = HQ.prototype).getLensFlareSystemByName ?? (xL.getLensFlareSystemByName = (0, sb.e)("Scene", "getLensFlareSystemByName")), (zL = HQ.prototype).getLensFlareSystemByID ?? (zL.getLensFlareSystemByID = (0, sb.e)("Scene", "getLensFlareSystemByID")), (PL = HQ.prototype).getLensFlareSystemById ?? (PL.getLensFlareSystemById = (0, sb.e)("Scene", "getLensFlareSystemById")), (gL = HQ.prototype).getPhysicsEngine ?? (gL.getPhysicsEngine = (0, sb.e)("Scene", "getPhysicsEngine")), (JL = HQ.prototype).enablePhysics ?? (JL.enablePhysics = (0, sb.e)("Scene", "enablePhysics")), (eL = HQ.prototype).disablePhysicsEngine ?? (eL.disablePhysicsEngine = (0, sb.e)("Scene", "disablePhysicsEngine")), (KL = HQ.prototype).isPhysicsEnabled ?? (KL.isPhysicsEnabled = (0, sb.e)("Scene", "isPhysicsEnabled")), (pL = HQ.prototype).deleteCompoundImpostor ?? (pL.deleteCompoundImpostor = (0, sb.e)("Scene", "deleteCompoundImpostor")), (ML = HQ.prototype).removeReflectionProbe ?? (ML.removeReflectionProbe = (0, sb.e)("Scene", "removeReflectionProbe")), (oL = HQ.prototype).addReflectionProbe ?? (oL.addReflectionProbe = (0, sb.e)("Scene", "addReflectionProbe")), (jL = HQ.prototype).getBoundingBoxRenderer ?? (jL.getBoundingBoxRenderer = (0, sb.e)("Scene", "getBoundingBoxRenderer")), (IL = HQ.prototype).enableDepthRenderer ?? (IL.enableDepthRenderer = (0, sb.e)("Scene", "enableDepthRenderer")), (EL = HQ.prototype).disableDepthRenderer ?? (EL.disableDepthRenderer = (0, sb.e)("Scene", "disableDepthRenderer")), (OL = HQ.prototype).enableFluidRenderer ?? (OL.enableFluidRenderer = (0, sb.e)("Scene", "enableFluidRenderer")), (BL = HQ.prototype).disableFluidRenderer ?? (BL.disableFluidRenderer = (0, sb.e)("Scene", "disableFluidRenderer")), (hL = HQ.prototype).enableGeometryBufferRenderer ?? (hL.enableGeometryBufferRenderer = (0, sb.e)("Scene", "enableGeometryBufferRenderer")), (tL = HQ.prototype).disableGeometryBufferRenderer ?? (tL.disableGeometryBufferRenderer = (0, sb.e)("Scene", "disableGeometryBufferRenderer")), (CL = HQ.prototype).enableIblCdfGenerator ?? (CL.enableIblCdfGenerator = (0, sb.e)("Scene", "enableIblCdfGenerator")), (qL = HQ.prototype).disableIblCdfGenerator ?? (qL.disableIblCdfGenerator = (0, sb.e)("Scene", "disableIblCdfGenerator")), (uL = HQ.prototype).getOutlineRenderer ?? (uL.getOutlineRenderer = (0, sb.e)("Scene", "getOutlineRenderer")), (cL = HQ.prototype).enablePrePassRenderer ?? (cL.enablePrePassRenderer = (0, sb.e)("Scene", "enablePrePassRenderer")), (yL = HQ.prototype).disablePrePassRenderer ?? (yL.disablePrePassRenderer = (0, sb.e)("Scene", "disablePrePassRenderer")), (WL = HQ.prototype).enableSubSurfaceForPrePass ?? (WL.enableSubSurfaceForPrePass = (0, sb.e)("Scene", "enableSubSurfaceForPrePass")), (DL = HQ.prototype).disableSubSurfaceForPrePass ?? (DL.disableSubSurfaceForPrePass = (0, sb.e)("Scene", "disableSubSurfaceForPrePass")), (UL = HQ.prototype).pickSprite ?? (UL.pickSprite = (0, sb.e)("Scene", "pickSprite")), (ZL = HQ.prototype).pickSpriteWithRay ?? (ZL.pickSpriteWithRay = (0, sb.e)("Scene", "pickSpriteWithRay")), (nL = HQ.prototype).multiPickSprite ?? (nL.multiPickSprite = (0, sb.e)("Scene", "multiPickSprite")), (vL = HQ.prototype).multiPickSpriteWithRay ?? (vL.multiPickSpriteWithRay = (0, sb.e)("Scene", "multiPickSpriteWithRay")), (RL = HQ.prototype).setPointerOverSprite ?? (RL.setPointerOverSprite = (0, sb.e)("Scene", "setPointerOverSprite")), (dL = HQ.prototype).getPointerOverSprite ?? (dL.getPointerOverSprite = (0, sb.e)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(HQ.prototype, "mainSoundTrack") || Object.defineProperty(HQ.prototype, "mainSoundTrack", (0, sb.d)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(HQ.prototype, "soundTracks") || Object.defineProperty(HQ.prototype, "soundTracks", (0, sb.d)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(HQ.prototype, "audioEnabled") || Object.defineProperty(HQ.prototype, "audioEnabled", (0, sb.d)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(HQ.prototype, "headphone") || Object.defineProperty(HQ.prototype, "headphone", (0, sb.d)("Scene", "headphone")), Object.getOwnPropertyDescriptor(HQ.prototype, "audioListenerPositionProvider") || Object.defineProperty(HQ.prototype, "audioListenerPositionProvider", (0, sb.d)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(HQ.prototype, "audioListenerRotationProvider") || Object.defineProperty(HQ.prototype, "audioListenerRotationProvider", (0, sb.d)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(HQ.prototype, "audioPositioningRefreshRate") || Object.defineProperty(HQ.prototype, "audioPositioningRefreshRate", (0, sb.d)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(HQ.prototype, "selectionOctree") || Object.defineProperty(HQ.prototype, "selectionOctree", (0, sb.d)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(HQ.prototype, "debugLayer") || Object.defineProperty(HQ.prototype, "debugLayer", (0, sb.d)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(HQ.prototype, "gamepadManager") || Object.defineProperty(HQ.prototype, "gamepadManager", (0, sb.d)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(HQ.prototype, "simplificationQueue") || Object.defineProperty(HQ.prototype, "simplificationQueue", (0, sb.d)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(HQ.prototype, "onBeforePhysicsObservable") || Object.defineProperty(HQ.prototype, "onBeforePhysicsObservable", (0, sb.d)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(HQ.prototype, "onAfterPhysicsObservable") || Object.defineProperty(HQ.prototype, "onAfterPhysicsObservable", (0, sb.d)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(HQ.prototype, "reflectionProbes") || Object.defineProperty(HQ.prototype, "reflectionProbes", (0, sb.d)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(HQ.prototype, "forceShowBoundingBoxes") || Object.defineProperty(HQ.prototype, "forceShowBoundingBoxes", (0, sb.d)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(HQ.prototype, "depthPeelingRenderer") || Object.defineProperty(HQ.prototype, "depthPeelingRenderer", (0, sb.d)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(HQ.prototype, "useOrderIndependentTransparency") || Object.defineProperty(HQ.prototype, "useOrderIndependentTransparency", (0, sb.d)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(HQ.prototype, "fluidRenderer") || Object.defineProperty(HQ.prototype, "fluidRenderer", (0, sb.d)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(HQ.prototype, "geometryBufferRenderer") || Object.defineProperty(HQ.prototype, "geometryBufferRenderer", (0, sb.d)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(HQ.prototype, "iblCdfGenerator") || Object.defineProperty(HQ.prototype, "iblCdfGenerator", (0, sb.d)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(HQ.prototype, "prePassRenderer") || Object.defineProperty(HQ.prototype, "prePassRenderer", (0, sb.d)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(HQ.prototype, "subSurfaceConfiguration") || Object.defineProperty(HQ.prototype, "subSurfaceConfiguration", (0, sb.d)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(HQ.prototype, "spriteManagers") || Object.defineProperty(HQ.prototype, "spriteManagers", (0, sb.d)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(HQ.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(HQ.prototype, "onBeforeSpritesRenderingObservable", (0, sb.d)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(HQ.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(HQ.prototype, "onAfterSpritesRenderingObservable", (0, sb.d)("Scene", "onAfterSpritesRenderingObservable"))
  },
  44373: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Vb
    });
    class Yb {}
    Yb.NAME_EFFECTLAYER = "EffectLayer", Yb.NAME_LAYER = "Layer", Yb.NAME_LENSFLARESYSTEM = "LensFlareSystem", Yb.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Yb.NAME_PARTICLESYSTEM = "ParticleSystem", Yb.NAME_GAMEPAD = "Gamepad", Yb.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", Yb.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", Yb.NAME_PREPASSRENDERER = "PrePassRenderer", Yb.NAME_DEPTHRENDERER = "DepthRenderer", Yb.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", Yb.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", Yb.NAME_SPRITE = "Sprite", Yb.NAME_SUBSURFACE = "SubSurface", Yb.NAME_OUTLINERENDERER = "Outline", Yb.NAME_PROCEDURALTEXTURE = "ProceduralTexture", Yb.NAME_SHADOWGENERATOR = "ShadowGenerator", Yb.NAME_OCTREE = "gAb", Yb.NAME_PHYSICSENGINE = "PhysicsEngine", Yb.NAME_AUDIO = "Audio", Yb.NAME_FLUIDRENDERER = "FluidRenderer", Yb.NAME_IBLCDFGENERATOR = "iblCDFGenerator", Yb.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", Yb.STEP_ISREADYFORMESH_EFFECTLAYER = 0, Yb.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, Yb.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, Yb.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, Yb.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, Yb.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, Yb.STEP_BEFORECAMERADRAW_PREPASS = 0, Yb.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, Yb.STEP_BEFORECAMERADRAW_LAYER = 2, Yb.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, Yb.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, Yb.STEP_BEFORERENDERINGMESH_PREPASS = 0, Yb.STEP_BEFORERENDERINGMESH_OUTLINE = 1, Yb.STEP_AFTERRENDERINGMESH_PREPASS = 0, Yb.STEP_AFTERRENDERINGMESH_OUTLINE = 1, Yb.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, Yb.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, Yb.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, Yb.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, Yb.STEP_BEFORECLEAR_PREPASS = 1, Yb.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, Yb.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, Yb.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, Yb.STEP_AFTERCAMERADRAW_PREPASS = 0, Yb.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, Yb.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, Yb.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, Yb.STEP_AFTERCAMERADRAW_LAYER = 4, Yb.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, Yb.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, Yb.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, Yb.STEP_AFTERRENDER_AUDIO = 0, Yb.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, Yb.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, Yb.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, Yb.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, Yb.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, Yb.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, Yb.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, Yb.STEP_POINTERMOVE_SPRITE = 0, Yb.STEP_POINTERDOWN_SPRITE = 0, Yb.STEP_POINTERUP_SPRITE = 0;
    class Vb extends Array {
      constructor(bb) {
        super(...bb)
      }
      static Create() {
        return Object.create(Vb.prototype)
      }
      registerStep(bb, Lb, Qb) {
        let Yb, Vb = 0;
        for (; Vb < this.length; Vb++) {
          if (Yb = this[Vb].index, bb < Yb) break
        }
        this.splice(Vb, 0, {
          index: bb,
          component: Lb,
          action: Qb.bind(Lb)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  44185: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      g: () => rb,
      i: () => Yb,
      l: () => Vb,
      m: () => Hb
    });

    function Yb(bb, Lb, Qb, Yb, Vb, Hb) {
      function Sb(bb) {
        if (void 0 !== bb && "function" !== typeof bb) throw new TypeError("Function expected");
        return bb
      }
      for (var rb, fb = Yb.kind, mb = "getter" === fb ? "get" : "setter" === fb ? "set" : "value", Ab = !Lb && bb ? Yb.static ? bb : bb.prototype : null, Fb = Lb || (Ab ? Object.getOwnPropertyDescriptor(Ab, Yb.name) : {}), wb = !1, Xb = Qb.length - 1; Xb >= 0; Xb--) {
        var Gb = {};
        for (var Tb in Yb) Gb[Tb] = "access" === Tb ? {} : Yb[Tb];
        for (var Tb in Yb.access) Gb.access[Tb] = Yb.access[Tb];
        Gb.addInitializer = function(bb) {
          if (wb) throw new TypeError("Cannot add initializers after decoration has completed");
          Hb.push(Sb(bb || null))
        };
        var kb = (0, Qb[Xb])("accessor" === fb ? {
          get: Fb.get,
          set: Fb.set
        } : Fb[mb], Gb);
        if ("accessor" === fb) {
          if (void 0 === kb) continue;
          if (null === kb || "object" !== typeof kb) throw new TypeError("Object expected");
          (rb = Sb(kb.get)) && (Fb.get = rb), (rb = Sb(kb.set)) && (Fb.set = rb), (rb = Sb(kb.init)) && Vb.unshift(rb)
        } else(rb = Sb(kb)) && ("field" === fb ? Vb.unshift(rb) : Fb[mb] = rb)
      }
      Ab && Object.defineProperty(Ab, Yb.name, Fb), wb = !0
    }

    function Vb(bb, Lb, Qb) {
      for (var Yb = arguments.length > 2, Vb = 0; Vb < Lb.length; Vb++) Qb = Yb ? Lb[Vb].call(bb, Qb) : Lb[Vb].call(bb);
      return Yb ? Qb : void 0
    }

    function Hb(bb, Lb, Qb) {
      return "symbol" === typeof Lb && (Lb = Lb.description ? "[".concat(Lb.description, "]") : ""), Object.defineProperty(bb, "name", {
        configurable: !0,
        value: Qb ? "".concat(Qb, " ", Lb) : Lb
      })
    }
    Object.create;
    Object.create;

    function Sb(bb, Lb, Qb, Yb) {
      if ("a" === Qb && !Yb) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Lb ? bb !== Lb || !Yb : !Lb.has(bb)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Qb ? Yb : "a" === Qb ? Yb.call(bb) : Yb ? Yb.value : Lb.get(bb)
    }

    function rb(bb, Lb, Qb, Yb, Vb) {
      if ("m" === Yb) throw new TypeError("Private method is not writable");
      if ("a" === Yb && !Vb) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Lb ? bb !== Lb || !Vb : !Lb.has(bb)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Yb ? Vb.call(bb, Qb) : Vb ? Vb.value = Qb : Lb.set(bb, Qb), Qb
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);