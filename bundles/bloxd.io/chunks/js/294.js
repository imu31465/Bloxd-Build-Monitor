export const id = 294;
export const ids = [294];
export const modules = {
  42912: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      f: () => jx,
      g: () => Sx,
      k: () => tx
    });
    var rx = Ox(42648),
      Kx = Ox(41066),
      hx = Ox(42811),
      cx = Ox(42696);
    class Jx {
      get pM() {
        return this._isDisposed
      }
      constructor(xx, Hx, Ox) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          hx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Jx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          tx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Sx = arguments.length > 7 ? arguments[7] : void 0,
          Dx = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, cx.e)(), xx && xx.qL ? this._engine = xx.qL().rj() : this._engine = xx, this._updatable = Ox, this._instanced = Jx, this._divisor = Sx || 1, this._label = Dx, Hx instanceof rx.d ? (this._data = null, this._buffer = Hx) : (this._data = Hx, this._buffer = null), this.byteStride = tx ? Kx : Kx * Float32Array.BYTES_PER_ELEMENT, hx || this.create()
      }
      createVertexBuffer(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          cx = arguments.length > 6 ? arguments[6] : void 0;
        const Jx = hx ? Hx : Hx * Float32Array.BYTES_PER_ELEMENT,
          Sx = rx ? hx ? rx : rx * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new tx(this._engine, this, xx, this._updatable, !0, Sx, void 0 === Kx ? this._instanced : Kx, Jx, Ox, void 0, void 0, !0, this._divisor || cx)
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
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !xx && this._buffer || (xx = xx || this._data, xx && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, xx), this._data = xx) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(xx, this._label), this._data = xx) : this._buffer = this._engine.createVertexBuffer(xx, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.ji > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.ji, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.ji, void 0, this._label));
          Kx.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(xx) {
        this.create(xx)
      }
      updateDirectly(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, xx, rx ? Hx : Hx * Float32Array.BYTES_PER_ELEMENT, Ox ? Ox * this.byteStride : void 0), this._data = 0 === Hx && void 0 === Ox ? xx : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class tx {
      get pM() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(xx) {
        const Hx = 0 != xx;
        this._instanceDivisor = xx, Hx !== this._instanced && (this._instanced = Hx, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const xx = this.getData();
        return xx ? Array.isArray(xx) ? xx.length / (this.byteStride / 4) - this.byteOffset / 4 : (xx.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(xx, Hx, Ox, rx, Kx, cx, ox, ix, Xx, Ix) {
        let jx, Nx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Ax = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          fx = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          Tx = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = xx, "object" === typeof rx && null !== rx ? (jx = rx.updatable ?? !1, Kx = rx.postponeInternalCreation, cx = rx.stride, ox = rx.instanced, ix = rx.offset, Xx = rx.size, Ix = rx.type, Nx = rx.normalized ?? !1, Ax = rx.useBytes ?? !1, fx = rx.divisor ?? 1, Tx = rx.takeBufferOwnership ?? !1, this._label = rx.label) : jx = !!rx, Hx instanceof Jx ? (this._buffer = Hx, this._ownsBuffer = Tx) : (this._buffer = new Jx(xx, Hx, jx, cx, Kx, ox, Ax, fx, this._label), this._ownsBuffer = !0), this.uniqueId = tx._Counter++, this._kind = Ox, void 0 === Ix) {
          const xx = this.getData();
          this.type = xx ? Dx(xx) : tx.FLOAT
        } else this.type = Ix;
        const ax = (0, hx.t)(this.type);
        Ax ? (this._size = Xx || (cx ? cx / ax : Sx(Ox)), this.byteStride = cx || this._buffer.byteStride || this._size * ax, this.byteOffset = ix || 0) : (this._size = Xx || cx || Sx(Ox), this.byteStride = cx ? cx * ax : this._buffer.byteStride || this._size * ax, this.byteOffset = (ix || 0) * ax), this.normalized = Nx, this._instanced = void 0 !== ox && ox, this._instanceDivisor = ox ? fx : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(xx) {
        switch (xx) {
          case tx.BYTE:
            return 0;
          case tx.UNSIGNED_BYTE:
            return 1;
          case tx.SHORT:
            return 2;
          case tx.UNSIGNED_SHORT:
            return 3;
          case tx.INT:
            return 4;
          case tx.UNSIGNED_INT:
            return 5;
          case tx.FLOAT:
            return 6;
          case tx.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${xx}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (tx._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(xx, Hx) {
        const Ox = this.getData();
        return Ox ? (0, hx.p)(Ox, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, xx, Hx) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, hx.t)(this.type)
      }
      SKx() {
        return this.byteOffset / (0, hx.t)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, hx.t)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(xx) {
        this._buffer.create(xx), this._alignBuffer()
      }
      update(xx) {
        this._buffer.update(xx), this._alignBuffer()
      }
      updateDirectly(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(xx, Hx, void 0, Ox), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(xx, Hx) {
        (0, hx.l)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, xx, this.normalized, ((xx, Ox) => {
          for (let rx = 0; rx < this._size; rx++) Hx(xx[rx], Ox + rx)
        }))
      }
      _alignBuffer() {}
    }

    function Sx(xx) {
      switch (xx) {
        case tx.UVKind:
        case tx.UV2Kind:
        case tx.UV3Kind:
        case tx.UV4Kind:
        case tx.UV5Kind:
        case tx.UV6Kind:
          return 2;
        case tx.NormalKind:
        case tx.PositionKind:
          return 3;
        case tx.ColorKind:
        case tx.ColorInstanceKind:
        case tx.MatricesIndicesKind:
        case tx.MatricesIndicesExtraKind:
        case tx.MatricesWeightsKind:
        case tx.MatricesWeightsExtraKind:
        case tx.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + xx + "'")
      }
    }

    function Dx(xx) {
      return xx instanceof Int8Array ? tx.BYTE : xx instanceof Uint8Array ? tx.UNSIGNED_BYTE : xx instanceof Int16Array ? tx.SHORT : xx instanceof Uint16Array ? tx.UNSIGNED_SHORT : xx instanceof Int32Array ? tx.INT : xx instanceof Uint32Array ? tx.UNSIGNED_INT : tx.FLOAT
    }

    function ox(xx) {
      return (0, hx.t)(xx)
    }

    function ix(xx, Hx, Ox, rx, Kx, cx, Jx, tx) {
      (0, hx.l)(xx, Hx, Ox, rx, Kx, cx, Jx, ((xx, Hx) => {
        for (let Ox = 0; Ox < rx; Ox++) tx(xx[Ox], Hx + Ox)
      }))
    }

    function Xx(xx, Hx, Ox, rx, Kx, cx, Jx, tx) {
      return (0, hx.p)(xx, Hx, Ox, rx, Kx, cx, Jx, tx)
    }
    tx._Counter = 0, tx.BYTE = 5120, tx.UNSIGNED_BYTE = 5121, tx.SHORT = 5122, tx.UNSIGNED_SHORT = 5123, tx.INT = 5124, tx.UNSIGNED_INT = 5125, tx.FLOAT = 5126, tx.HALF_FLOAT = 5131, tx.PositionKind = "position", tx.NormalKind = "normal", tx.TangentKind = "tangent", tx.UVKind = "uv", tx.UV2Kind = "uv2", tx.UV3Kind = "uv3", tx.UV4Kind = "uv4", tx.UV5Kind = "uv5", tx.UV6Kind = "uv6", tx.ColorKind = "color", tx.ColorInstanceKind = "instanceColor", tx.MatricesIndicesKind = "matricesIndices", tx.MatricesWeightsKind = "matricesWeights", tx.MatricesIndicesExtraKind = "matricesIndicesExtra", tx.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let Ix = !1;

    function jx() {
      Ix || (Ix = !0, tx.DeduceStride = Sx, tx.GetDataType = Dx, tx.GetTypeByteLength = ox, tx.ForEach = ix, tx.GetFloatData = Xx)
    }
  },
  42648: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.ji = 0, this.is32Bits = !1, this.uniqueId = rx._Counter++
      }
    }
    rx._Counter = 0
  },
  42906: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(39428),
      Kx = Ox(42912);
    class hx {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || Hx && !this.pickedMesh.isVerticesDataPresent(Kx.k.NormalKind)) return null;
        let Ox, hx = this.pickedMesh.thx();
        0 === hx?.length && (hx = null);
        const cx = rx.j.hj[0],
          Jx = rx.j.hj[1],
          tx = rx.j.hj[2];
        if (Hx) {
          const xx = this.pickedMesh.getVerticesData(Kx.k.NormalKind);
          let Hx = hx ? rx.n.FromArrayToRef(xx, 3 * hx[3 * this.faceId], cx) : cx.BHx(xx[3 * this.faceId * 3], xx[3 * this.faceId * 3 + 1], xx[3 * this.faceId * 3 + 2]),
            Sx = hx ? rx.n.FromArrayToRef(xx, 3 * hx[3 * this.faceId + 1], Jx) : Jx.BHx(xx[3 * (3 * this.faceId + 1)], xx[3 * (3 * this.faceId + 1) + 1], xx[3 * (3 * this.faceId + 1) + 2]),
            Dx = hx ? rx.n.FromArrayToRef(xx, 3 * hx[3 * this.faceId + 2], tx) : tx.BHx(xx[3 * (3 * this.faceId + 2)], xx[3 * (3 * this.faceId + 2) + 1], xx[3 * (3 * this.faceId + 2) + 2]);
          Hx = Hx.scale(this.bu), Sx = Sx.scale(this.bv), Dx = Dx.scale(1 - this.bu - this.bv), Ox = new rx.n(Hx.x + Sx.x + Dx.x, Hx.y + Sx.y + Dx.y, Hx.z + Sx.z + Dx.z)
        } else {
          const xx = this.pickedMesh.getVerticesData(Kx.k.PositionKind),
            Hx = hx ? rx.n.FromArrayToRef(xx, 3 * hx[3 * this.faceId], cx) : cx.BHx(xx[3 * this.faceId * 3], xx[3 * this.faceId * 3 + 1], xx[3 * this.faceId * 3 + 2]),
            Sx = hx ? rx.n.FromArrayToRef(xx, 3 * hx[3 * this.faceId + 1], Jx) : Jx.BHx(xx[3 * (3 * this.faceId + 1)], xx[3 * (3 * this.faceId + 1) + 1], xx[3 * (3 * this.faceId + 1) + 2]),
            Dx = hx ? rx.n.FromArrayToRef(xx, 3 * hx[3 * this.faceId + 2], tx) : tx.BHx(xx[3 * (3 * this.faceId + 2)], xx[3 * (3 * this.faceId + 2) + 1], xx[3 * (3 * this.faceId + 2) + 2]),
            ox = Hx.subtract(Sx),
            ix = Dx.subtract(Sx);
          Ox = rx.n.Cross(ox, ix)
        }
        const Sx = (xx, Hx) => {
          if (-1 !== this.thinInstanceIndex) {
            const Ox = xx._thinInstanceDataStorage.matrixData,
              Kx = this.thinInstanceIndex << 4;
            if (Ox && Ox.length > Kx) {
              const xx = rx.j.Matrix[0];
              rx.b.FromArrayToRef(Ox, Kx, xx), rx.n.TransformNormalToRef(Hx, xx, Hx)
            }
          }
          let Ox = xx.getWorldMatrix();
          xx.nonUniformScaling && (rx.j.Matrix[0].xR(Ox), Ox = rx.j.Matrix[0], Ox.setTranslationFromFloats(0, 0, 0), Ox.invert(), Ox.transposeToRef(rx.j.Matrix[1]), Ox = rx.j.Matrix[1]), rx.n.TransformNormalToRef(Hx, Ox, Hx)
        };
        if (xx && Sx(this.pickedMesh, Ox), this.ray) {
          const Hx = rx.j.hj[0].xR(Ox);
          xx || Sx(this.pickedMesh, Hx), rx.n.Dot(Hx, this.ray.direction) > 0 && Ox.negateInPlace()
        }
        return Ox.normalize(), Ox
      }
      getTextureCoordinates() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kx.k.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(xx)) return null;
        const Hx = this.pickedMesh.thx();
        if (!Hx) return null;
        const Ox = this.pickedMesh.getVerticesData(xx);
        if (!Ox) return null;
        let hx = rx.m.FromArray(Ox, 2 * Hx[3 * this.faceId]),
          cx = rx.m.FromArray(Ox, 2 * Hx[3 * this.faceId + 1]),
          Jx = rx.m.FromArray(Ox, 2 * Hx[3 * this.faceId + 2]);
        return hx = hx.scale(this.bu), cx = cx.scale(this.bv), Jx = Jx.scale(1 - this.bu - this.bv), new rx.m(hx.x + cx.x + Jx.x, hx.y + cx.y + Jx.y)
      }
    }
  },
  42696: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx
    });
    var rx = Ox(42556);
    let Kx = !1;

    function hx() {
      Kx || (Kx = !0, rx.ThinEngine.prototype.updateDynamicIndexBuffer = function(xx, Hx) {
        let Ox;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(xx), Ox = xx.is32Bits ? Hx instanceof Uint32Array ? Hx : new Uint32Array(Hx) : Hx instanceof Uint16Array ? Hx : new Uint16Array(Hx), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Ox, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, rx.ThinEngine.prototype.updateDynamicVertexBuffer = function(xx, Hx, Ox, rx) {
        this.bindArrayBuffer(xx), void 0 === Ox && (Ox = 0);
        const Kx = Hx.byteLength || Hx.length;
        void 0 === rx || rx >= Kx && 0 === Ox ? Hx instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ox, new Float32Array(Hx)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ox, Hx) : Hx instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ox, new Float32Array(Hx).subarray(0, rx / 4)) : (Hx = ArrayBuffer.isView(Hx) ? new Uint8Array(Hx.buffer, Hx.byteOffset, rx) : new Uint8Array(Hx, 0, rx), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ox, Hx)), this._resetVertexBufferBinding()
      })
    }
  },
  42654: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx
    });
    class rx {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hx = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = Hx, !xx && (xx = Hx.createTexture(), !xx)) throw new Error("Unable to create webGL texture");
        this.set(xx)
      }
      setUsage() {}
      set(xx) {
        this._webGLTexture = xx
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(xx) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(xx)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const xx of this._MSAARenderBuffers) this._context.deleteRenderbuffer(xx);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[xx] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  42617: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => fx
    });
    var rx = Ox(39463),
      Kx = Ox(42565),
      hx = Ox(39456),
      cx = Ox(41066),
      Jx = Ox(39450),
      tx = Ox(42624);
    class Sx {
      constructor() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, xx && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(xx) {
        this._zOffset !== xx && (this._zOffset = xx, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(xx) {
        this._zOffsetUnits !== xx && (this._zOffsetUnits = xx, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(xx) {
        this._cullFace !== xx && (this._cullFace = xx, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(xx) {
        this._cull !== xx && (this._cull = xx, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(xx) {
        this._depthFunc !== xx && (this._depthFunc = xx, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(xx) {
        this._depthMask !== xx && (this._depthMask = xx, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(xx) {
        this._depthTest !== xx && (this._depthTest = xx, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(xx) {
        this._frontFace !== xx && (this._frontFace = xx, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(xx) {
        this.isDirty && (this._isCullDirty && (this.cull ? xx.enable(xx.CULL_FACE) : xx.disable(xx.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (xx.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (xx.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? xx.enable(xx.DEPTH_TEST) : xx.disable(xx.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (xx.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (xx.enable(xx.POLYGON_OFFSET_FILL), xx.polygonOffset(this.zOffset, this.zOffsetUnits)) : xx.disable(xx.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (xx.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class Dx {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(xx) {
        this._func !== xx && (this._func = xx, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(xx) {
        this._backFunc !== xx && (this._backFunc = xx, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(xx) {
        this._funcRef !== xx && (this._funcRef = xx, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(xx) {
        this._funcMask !== xx && (this._funcMask = xx, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(xx) {
        this._opStencilFail !== xx && (this._opStencilFail = xx, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(xx) {
        this._opDepthFail !== xx && (this._opDepthFail = xx, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(xx) {
        this._opStencilDepthPass !== xx && (this._opStencilDepthPass = xx, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(xx) {
        this._backOpStencilFail !== xx && (this._backOpStencilFail = xx, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(xx) {
        this._backOpDepthFail !== xx && (this._backOpDepthFail = xx, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(xx) {
        this._backOpStencilDepthPass !== xx && (this._backOpStencilDepthPass = xx, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(xx) {
        this._mask !== xx && (this._mask = xx, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(xx) {
        this._enabled !== xx && (this._enabled = xx, this._isStencilTestDirty = !0)
      }
      constructor() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, xx && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(xx) {
        if (!xx) return;
        const Hx = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = Hx ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = Hx ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = Hx ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = Hx ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = Hx ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = Hx ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = Hx ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = Hx ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = Hx ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = Hx ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = Hx ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = Hx ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? xx.enable(xx.STENCIL_TEST) : xx.disable(xx.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (xx.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (xx.stencilFuncSeparate(xx.FRONT, this.func, this.funcRef, this.funcMask), xx.stencilFuncSeparate(xx.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (xx.stencilOpSeparate(xx.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), xx.stencilOpSeparate(xx.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class ox {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = ox.ALWAYS, this.opStencilFail = ox.KEEP, this.opDepthFail = ox.KEEP, this.opStencilDepthPass = ox.REPLACE, this.backFunc = ox.ALWAYS, this.backOpStencilFail = ox.KEEP, this.backOpDepthFail = ox.KEEP, this.backOpStencilDepthPass = ox.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(xx) {
        this.func = xx
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(xx) {
        this.backFunc = xx
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(xx) {
        this.funcRef = xx
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(xx) {
        this.funcMask = xx
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(xx) {
        this.opStencilFail = xx
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(xx) {
        this.opDepthFail = xx
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(xx) {
        this.opStencilDepthPass = xx
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(xx) {
        this.backOpStencilFail = xx
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(xx) {
        this.backOpDepthFail = xx
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(xx) {
        this.backOpStencilDepthPass = xx
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(xx) {
        this.mask = xx
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(xx) {
        this.enabled = xx
      }
    }
    ox.ALWAYS = 519, ox.KEEP = 7680, ox.REPLACE = 7681;
    var ix = Ox(42631),
      Xx = Ox(42595),
      Ix = Ox(42540),
      jx = Ox(42579),
      Nx = Ox(42590);

    function Ax(xx, Hx) {
      if (Hx) {
        const {
          requestAnimationFrame: Ox
        } = Hx;
        if ("function" === typeof Ox) return Ox(xx)
      }
      if ((0, jx.g)()) {
        const {
          requestAnimationFrame: Ox
        } = Hx || window;
        if ("function" === typeof Ox) return Ox(xx)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(xx);
      return setTimeout(xx, 16)
    }
    class fx {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(xx) {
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
      get hhx() {
        return this._useReverseDepthBuffer
      }
      set hhx(xx) {
        xx !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = xx, this._depthCullingState.depthFunc = xx ? 518 : 515)
      }
      setColorWrite(xx) {
        xx !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = xx)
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
      _getGlobalDefines(xx) {
        if (xx) return this.isNDCHalfZRange ? xx.IS_NDC_HALF_ZRANGE = "" : delete xx.IS_NDC_HALF_ZRANGE, this.hhx ? xx.USE_REVERSE_DEPTHBUFFER = "" : delete xx.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? xx.USE_EXACT_SRGB_CONVERSIONS = "" : delete xx.USE_EXACT_SRGB_CONVERSIONS);
        {
          let xx = "";
          return this.isNDCHalfZRange && (xx += "#define IS_NDC_HALF_ZRANGE"), this.hhx && (xx && (xx += "\n"), xx += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (xx && (xx += "\n"), xx += "#define USE_EXACT_SRGB_CONVERSIONS"), xx
        }
      }
      _rebuildInternalTextures() {
        const xx = this._internalTexturesCache.slice();
        for (const Hx of xx) Hx._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const xx = this._renderTargetWrapperCache.slice();
        for (const Hx of xx) Hx.textures?.some((xx => 15 === xx.source)) || Hx._rebuild()
      }
      _rebuildEffects() {
        for (const xx in this._compiledEffects) {
          const Hx = this._compiledEffects[xx];
          Hx._pipelineContext = null, Hx._prepareEffect()
        }
        Kx.e.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        cx.d.Warn(this.name + " context successfully restored."), this.Oj.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(xx) {
        setTimeout((() => {
          this._clearEmptyResources();
          const Hx = this._depthCullingState.depthTest,
            Ox = this._depthCullingState.depthFunc,
            rx = this._depthCullingState.depthMask,
            Kx = this._stencilState.stencilTest;
          xx(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = Hx, this._depthCullingState.depthFunc = Ox, this._depthCullingState.depthMask = rx, this._stencilState.stencilTest = Kx, this._flagContextRestored()
        }), 0)
      }
      get pM() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(xx) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(xx) {}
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
          const xx = new Uint8Array(4),
            Hx = [xx, xx, xx, xx, xx, xx];
          this._emptyCubeTexture = this.createRawCubeTexture(Hx, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(xx) {
        this._framebufferDimensionsObject = xx
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(xx) {
        if (!xx) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const Hx = this._activeRenderLoops.indexOf(xx);
        Hx >= 0 && (this._activeRenderLoops.splice(Hx, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: xx
            } = this.customAnimationFrameRequester;
            xx && xx(this.customAnimationFrameRequester.Jj), delete this.customAnimationFrameRequester.Jj
          }
        } else if (0 !== this._frameHandler) {
          const xx = this._frameHandler;
          if (this._frameHandler = 0, (0, jx.g)()) {
            const {
              cancelAnimationFrame: Hx
            } = this.getHostWindow() || window;
            if ("function" === typeof Hx) return Hx(xx)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(xx);
          return clearTimeout(xx)
        }
      }
      hG() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      Zo() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(xx) {
        this._maxFPS = xx, void 0 !== xx && (this._minFrameTime = xx <= 0 ? Number.MAX_VALUE : 1e3 / xx)
      }
      _isOverFrameTime(xx) {
        if (!xx || void 0 === this._maxFPS) return !1;
        const Hx = xx - this._lastFrameTime;
        return this._lastFrameTime = xx, this._renderAccumulator += Hx, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(xx) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(xx)) {
          let xx = !0;
          (this.pM || !this.renderEvenInBackground && this._windowIsBackground) && (xx = !1), xx && (this.hG(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.Zo())
        }
      }
      _renderLoop(xx) {
        this._processFrame(xx), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let xx = 0; xx < this._activeRenderLoops.length; xx++) {
          (0, this._activeRenderLoops[xx])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(xx, Hx) {
        return Ax(xx, Hx)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Jj = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.Jj) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(xx) {
        -1 === this._activeRenderLoops.indexOf(xx) && (this._activeRenderLoops.push(xx), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(xx) {
        this._depthCullingState.depthTest = xx
      }
      setZOffset(xx) {
        this._depthCullingState.zOffset = this.hhx ? -xx : xx
      }
      getZOffset() {
        const xx = this._depthCullingState.zOffset;
        return this.hhx ? -xx : xx
      }
      setZOffsetUnits(xx) {
        this._depthCullingState.zOffsetUnits = this.hhx ? -xx : xx
      }
      getZOffsetUnits() {
        const xx = this._depthCullingState.zOffsetUnits;
        return this.hhx ? -xx : xx
      }
      getHostWindow() {
        return (0, jx.g)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(xx) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const xx of this.scenes) xx._rebuildTextures();
        for (const xx of this._virtualScenes) xx._rebuildTextures()
      }
      _releaseRenderTargetWrapper(xx) {
        const Hx = this._renderTargetWrapperCache.indexOf(xx); - 1 !== Hx && this._renderTargetWrapperCache.splice(Hx, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(xx, Hx, Ox) {
        const rx = Hx || this.getRenderWidth(),
          Kx = Ox || this.getRenderHeight(),
          hx = xx.x || 0,
          cx = xx.y || 0;
        this._cachedViewport = xx, this._viewport(hx * rx, cx * Kx, rx * xx.width, Kx * xx.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(xx) {
        return new Path2D(xx)
      }
      get description() {
        let xx = this.name + this.version;
        return this._caps.parallelShaderCompile && (xx += " - Parallel shader compilation"), xx
      }
      _createTextureBase(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Jx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          tx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Sx = arguments.length > 7 ? arguments[7] : void 0,
          Dx = arguments.length > 8 ? arguments[8] : void 0,
          ox = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          ix = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          Xx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          jx = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          Nx = arguments.length > 13 ? arguments[13] : void 0,
          Ax = arguments.length > 14 ? arguments[14] : void 0,
          Tx = arguments.length > 15 ? arguments[15] : void 0;
        const ax = "data:" === (xx = xx || "").substring(0, 5),
          Px = "blob:" === xx.substring(0, 5),
          zx = ax && -1 !== xx.indexOf(";base64,"),
          Wx = ix || new Ix.c(this, 1);
        Wx !== ix && (Wx.label = xx.substring(0, 60));
        const Yx = xx;
        !this._transformTextureUrl || zx || ix || ox || (xx = this._transformTextureUrl(xx)), Yx !== xx && (Wx._originalUrl = Yx);
        const Fx = xx.lastIndexOf(".");
        let ux = jx || (Fx > -1 ? xx.substring(Fx).toLowerCase() : "");
        ux.indexOf("?") > -1 && (ux = ux.split("?")[0]);
        const dx = fx.GetCompatibleTextureLoader(ux, Nx);
        rx && rx.addPendingData(Wx), Wx.url = xx, Wx.generateMipMaps = !Hx, Wx.samplingMode = Kx, Wx.invertY = Ox, Wx._useSRGBBuffer = this._getUseSRGBBuffer(!!Tx, Hx), this._doNotHandleContextLost || (Wx._buffer = ox);
        let Gx = null;
        Jx && !ix && (Gx = Wx.onLoadedObservable.add(Jx)), ix || this._internalTexturesCache.push(Wx);
        const bx = (Ox, ix) => {
          rx && rx.removePendingData(Wx), xx === Yx ? (Gx && Wx.onLoadedObservable.remove(Gx), hx.c.UseFallbackTexture && xx !== hx.c.FallbackTexture && this._createTextureBase(hx.c.FallbackTexture, Hx, Wx.invertY, rx, Kx, null, tx, Sx, Dx, ox, Wx), Ox = (Ox || "Unknown error") + (hx.c.UseFallbackTexture ? " - Fallback texture was used" : ""), Wx.onErrorObservable.notifyObservers({
            message: Ox,
            exception: ix
          }), tx && tx(Ox, ix)) : (cx.d.Warn(`Failed to load ${xx}, falling back to ${Yx}`), this._createTextureBase(Yx, Hx, Wx.invertY, rx, Kx, Jx, tx, Sx, Dx, ox, Wx, Xx, jx, Nx, Ax, Tx))
        };
        if (dx) {
          const Hx = async xx => {
            (await dx).loadData(xx, Wx, ((xx, Hx, Ox, hx, cx, Jx) => {
              Jx ? bx("TextureLoader failed to load data") : Sx(Wx, ux, rx, {
                width: xx,
                height: Hx
              }, Wx.invertY, !Ox, hx, (() => (cx(), !1)), Kx)
            }), Ax)
          };
          if (ox) {
            const xx = async xx => {
              try {
                await Hx(xx)
              } catch (Ox) {
                bx("Failed to parse texture data", Ox)
              }
            };
            ox instanceof ArrayBuffer ? xx(new Uint8Array(ox)) : ArrayBuffer.isView(ox) ? xx(ox) : tx && tx("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(xx, (async xx => {
            try {
              await Hx(new Uint8Array(xx))
            } catch (Ox) {
              bx("Failed to parse texture data", Ox)
            }
          }), void 0, rx ? rx.offlineProvider : void 0, !0, ((xx, Hx) => {
            bx("Unable to load " + (xx && xx.responseURL, Hx))
          }))
        } else {
          const Ox = xx => {
            Px && !this._doNotHandleContextLost && (Wx._buffer = xx), Sx(Wx, ux, rx, xx, Wx.invertY, Hx, !1, Dx, Kx)
          };
          !ax || zx ? ox && ("string" === typeof ox.decoding || ox.close) ? Ox(ox) : fx._FileToolsLoadImage(xx || "", Ox, bx, rx ? rx.offlineProvider : null, Nx, Wx.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof ox || ox instanceof ArrayBuffer || ArrayBuffer.isView(ox) || ox instanceof Blob ? fx._FileToolsLoadImage(ox, Ox, bx, rx ? rx.offlineProvider : null, Nx, Wx.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : ox && Ox(ox)
        }
        return Wx
      }
      _rebuildBuffers() {
        for (const xx of this._uniformBuffers) xx._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, jx.d)() ? document : null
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
        for (const xx in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, xx) && (this._boundTexturesCache[xx] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(xx) {
        this._name = xx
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
      setHardwareScalingLevel(xx) {
        this._hardwareScalingLevel = xx, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(xx) {
        this._doNotHandleContextLost = xx
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(xx, Hx, Ox) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new Sx, this._stencilStateComposer = new Dx, this._stencilState = new ox, this._alphaState = new ix.e(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new rx.c, this.onCanvasFocusObservable = new rx.c, this.onNewSceneAddedObservable = new rx.c, this.onResizeObservable = new rx.c, this.onCanvasPointerOutObservable = new rx.c, this.onEffectErrorObservable = new rx.c, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new rx.c, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = xx => this._renderLoop(xx), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new rx.c, this.onAfterShaderCompilationObservable = new rx.c, this.onBeginFrameObservable = new rx.c, this.onEndFrameObservable = new rx.c, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new rx.c, this.Oj = new rx.c, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.gL = new rx.c, this.onReleaseEffectsObservable = new rx.c, hx.c.Instances.push(this), this.startTime = tx.e.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, Jx.e.SetMatrixPrecision(!!Hx.useLargeWorldRendering || !!Hx.useHighPrecisionMatrix), (0, jx.e)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), Hx.antialias = xx ?? Hx.antialias, Hx.deterministicLockstep = Hx.deterministicLockstep ?? !1, Hx.lockstepMaxSteps = Hx.lockstepMaxSteps ?? 4, Hx.timeStep = Hx.timeStep ?? 1 / 60, Hx.stencil = Hx.stencil ?? !0, this._audioContext = Hx.audioEngineOptions?.audioContext ?? null, this._audioDestination = Hx.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = Hx.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!Hx.doNotHandleContextLost, this._isStencilEnable = !!Hx.stencil, this.useExactSrgbConversions = Hx.useExactSrgbConversions ?? !1, this.canvasTabIndex = Hx.canvasTabIndex ?? this.canvasTabIndex;
        const Kx = (0, jx.g)() && window.devicePixelRatio || 1,
          cx = Hx.limitDeviceRatio || Kx;
        Ox = Ox || Hx.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = Ox, this._hardwareScalingLevel = Ox ? 1 / Math.min(cx, Kx) : 1, this._lastDevicePixelRatio = Kx, this._creationOptions = Hx
      }
      resize() {
        let xx, Hx, Ox = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const xx = (0, jx.g)() && window.devicePixelRatio || 1,
            Hx = this._lastDevicePixelRatio / xx;
          this._lastDevicePixelRatio = xx, this._hardwareScalingLevel *= Hx
        }
        if ((0, jx.g)() && (0, jx.d)())
          if (this._renderingCanvas) {
            const Ox = this._renderingCanvas.getBoundingClientRect?.();
            xx = this._renderingCanvas.clientWidth || Ox?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, Hx = this._renderingCanvas.clientHeight || Ox?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else xx = window.innerWidth, Hx = window.innerHeight;
        else xx = this._renderingCanvas ? this._renderingCanvas.width : 100, Hx = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(xx / this._hardwareScalingLevel, Hx / this._hardwareScalingLevel, Ox)
      }
      setSize(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (xx |= 0, Hx |= 0, !Ox && this._renderingCanvas.width === xx && this._renderingCanvas.height === Hx) return !1;
        if (this._renderingCanvas.width = xx, this._renderingCanvas.height = Hx, this.scenes) {
          for (let xx = 0; xx < this.scenes.length; xx++) {
            const Hx = this.scenes[xx];
            for (let xx = 0; xx < Hx.cameras.length; xx++) {
              Hx.cameras[xx]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox) {
        throw (0, Xx.k)("engine.rawTexture")
      }
      createRawCubeTexture(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        throw (0, Xx.k)("engine.rawTexture")
      }
      createRawTexture3D(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
        throw (0, Xx.k)("engine.rawTexture")
      }
      createRawTexture2DArray(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox) {
        throw (0, Xx.k)("engine.rawTexture")
      }
      _sharedInit(xx) {
        this._renderingCanvas = xx
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const xx = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== xx.indexOf("Mobile") || -1 !== xx.indexOf("Mac") && (0, jx.d)() && "ontouchend" in document
        }, this._checkForMobile(), (0, jx.g)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(xx) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(xx, !1)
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
      _createImageBitmapFromSource(xx, Hx) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(xx, Hx) {
        return createImageBitmap(xx, Hx)
      }
      resizeImageBitmap(xx, Hx, Ox) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(xx) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(xx, Hx) {
        if ("undefined" === typeof document) return new OffscreenCanvas(xx, Hx);
        const Ox = document.createElement("canvas");
        return Ox.width = xx, Ox.height = Hx, Ox
      }
      createCanvas(xx, Hx) {
        return fx._CreateCanvas(xx, Hx)
      }
      static _FileToolsLoadImage(xx, Hx, Ox, rx, Kx, hx, cx) {
        if (!Nx.e.loadImage) throw (0, Xx.k)("FileTools");
        return Nx.e.loadImage(xx, Hx, Ox, rx, Kx, hx, cx)
      }
      _loadFile(xx, Hx, Ox, rx, Kx, hx) {
        const cx = (0, Nx.o)(xx, Hx, Ox, rx, Kx, hx);
        return this._activeRequests.push(cx), cx.onCompleteObservable.add((() => {
          const xx = this._activeRequests.indexOf(cx); - 1 !== xx && this._activeRequests.splice(xx, 1)
        })), cx
      }
      static _FileToolsLoadFile(xx, Hx, Ox, rx, Kx, hx) {
        if (Nx.e.loadFile) return Nx.e.loadFile(xx, Hx, Ox, rx, Kx, hx);
        throw (0, Xx.k)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), Kx.e.ResetCache();
        for (const Hx of this._activeRequests) Hx.abort();
        this._boundRenderFunction = null, this.gL.notifyObservers(this), this.gL.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, jx.g)() && window.removeEventListener("resize", this._checkForMobile);
        const xx = hx.c.Instances.indexOf(this);
        xx >= 0 && hx.c.Instances.splice(xx, 1), hx.c.Instances.length || (hx.c.OnEnginesDisposedObservable.notifyObservers(this), hx.c.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(xx) {
        throw (0, Xx.k)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(xx, Hx) {
        for (let Ox = 0; Ox < hx.c.Instances.length; Ox++) {
          const rx = hx.c.Instances[Ox];
          for (let Ox = 0; Ox < rx.scenes.length; Ox++) rx.scenes[Ox].markAllMaterialsAsDirty(xx, Hx)
        }
      }
      static GetCompatibleTextureLoader(xx, Hx) {
        return null
      }
    }
    fx._RenderPassIdCounter = 0, fx._RescalePostProcessFactory = null, fx.CollisionsEpsilon = .001, fx.QueueNewFrame = Ax
  },
  42569: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.ShadersRepository : rx.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.ShadersStore : rx.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.IncludesShadersStore : rx.IncludesShadersStoreWGSL
      }
    }
    rx.ShadersRepository = "src/Shaders/", rx.ShadersStore = {}, rx.IncludesShadersStore = {}, rx.ShadersRepositoryWGSL = "src/ShadersWGSL/", rx.ShadersStoreWGSL = {}, rx.IncludesShadersStoreWGSL = {}
  },
  42581: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ix,
      h: () => Tx,
      i: () => Ix,
      l: () => Xx,
      o: () => jx,
      p: () => fx,
      q: () => ox,
      s: () => Sx,
      u: () => Dx,
      x: () => tx,
      y: () => Jx
    });
    class rx {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(xx) {
        xx && this.program && xx(this.program)
      }
      setEngine(xx) {
        this.engine = xx
      }
      _fillEffectInformation(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        const tx = this.engine;
        if (tx.supportsUniformBuffers)
          for (const Dx in Hx) xx.bindUniformBlock(Dx, Hx[Dx]);
        let Sx;
        for (this.engine.getUniforms(this, Ox).forEach(((xx, Hx) => {
            rx[Ox[Hx]] = xx
          })), this._uniforms = rx, Sx = 0; Sx < Kx.length; Sx++) {
          null == xx.getUniform(Kx[Sx]) && (Kx.splice(Sx, 1), Sx--)
        }
        Kx.forEach(((xx, Hx) => {
          hx[xx] = Hx
        }));
        for (const Dx of tx.getAttributes(this, cx)) Jx.push(Dx)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(xx, Hx) {
        const Ox = this._valueCache[xx],
          rx = Hx.updateFlag;
        if (void 0 !== Ox && Ox === rx) return !1;
        const Kx = Hx.Jhx();
        let hx = this._matrixValueCache[xx];
        if (void 0 !== Ox && null !== Ox && void 0 !== hx) {
          let Hx = !0;
          for (let xx = 15; xx >= 0; xx--)
            if (hx[xx] !== Kx[xx]) {
              Hx = !1;
              break
            } if (Hx) return this._valueCache[xx] = rx, !1
        }
        return void 0 === hx && (hx = this._matrixValueCache[xx] = new Float32Array(16)), hx.set(Kx), this._valueCache[xx] = rx, !0
      }
      _cacheFloat2(xx, Hx, Ox) {
        let rx = this._valueCache[xx];
        if (!rx || 2 !== rx.length) return rx = [Hx, Ox], this._valueCache[xx] = rx, !0;
        let Kx = !1;
        return rx[0] !== Hx && (rx[0] = Hx, Kx = !0), rx[1] !== Ox && (rx[1] = Ox, Kx = !0), Kx
      }
      _cacheFloat3(xx, Hx, Ox, rx) {
        let Kx = this._valueCache[xx];
        if (!Kx || 3 !== Kx.length) return Kx = [Hx, Ox, rx], this._valueCache[xx] = Kx, !0;
        let hx = !1;
        return Kx[0] !== Hx && (Kx[0] = Hx, hx = !0), Kx[1] !== Ox && (Kx[1] = Ox, hx = !0), Kx[2] !== rx && (Kx[2] = rx, hx = !0), hx
      }
      _cacheFloat4(xx, Hx, Ox, rx, Kx) {
        let hx = this._valueCache[xx];
        if (!hx || 4 !== hx.length) return hx = [Hx, Ox, rx, Kx], this._valueCache[xx] = hx, !0;
        let cx = !1;
        return hx[0] !== Hx && (hx[0] = Hx, cx = !0), hx[1] !== Ox && (hx[1] = Ox, cx = !0), hx[2] !== rx && (hx[2] = rx, cx = !0), hx[3] !== Kx && (hx[3] = Kx, cx = !0), cx
      }
      setInt(xx, Hx) {
        const Ox = this._valueCache[xx];
        void 0 !== Ox && Ox === Hx || this.engine.setInt(this._uniforms[xx], Hx) && (this._valueCache[xx] = Hx)
      }
      setInt2(xx, Hx, Ox) {
        this._cacheFloat2(xx, Hx, Ox) && (this.engine.setInt2(this._uniforms[xx], Hx, Ox) || (this._valueCache[xx] = null))
      }
      setInt3(xx, Hx, Ox, rx) {
        this._cacheFloat3(xx, Hx, Ox, rx) && (this.engine.setInt3(this._uniforms[xx], Hx, Ox, rx) || (this._valueCache[xx] = null))
      }
      setInt4(xx, Hx, Ox, rx, Kx) {
        this._cacheFloat4(xx, Hx, Ox, rx, Kx) && (this.engine.setInt4(this._uniforms[xx], Hx, Ox, rx, Kx) || (this._valueCache[xx] = null))
      }
      setIntArray(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setIntArray(this._uniforms[xx], Hx)
      }
      setIntArray2(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setIntArray2(this._uniforms[xx], Hx)
      }
      setIntArray3(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setIntArray3(this._uniforms[xx], Hx)
      }
      setIntArray4(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setIntArray4(this._uniforms[xx], Hx)
      }
      setUInt(xx, Hx) {
        const Ox = this._valueCache[xx];
        void 0 !== Ox && Ox === Hx || this.engine.setUInt(this._uniforms[xx], Hx) && (this._valueCache[xx] = Hx)
      }
      setUInt2(xx, Hx, Ox) {
        this._cacheFloat2(xx, Hx, Ox) && (this.engine.setUInt2(this._uniforms[xx], Hx, Ox) || (this._valueCache[xx] = null))
      }
      setUInt3(xx, Hx, Ox, rx) {
        this._cacheFloat3(xx, Hx, Ox, rx) && (this.engine.setUInt3(this._uniforms[xx], Hx, Ox, rx) || (this._valueCache[xx] = null))
      }
      setUInt4(xx, Hx, Ox, rx, Kx) {
        this._cacheFloat4(xx, Hx, Ox, rx, Kx) && (this.engine.setUInt4(this._uniforms[xx], Hx, Ox, rx, Kx) || (this._valueCache[xx] = null))
      }
      setUIntArray(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setUIntArray(this._uniforms[xx], Hx)
      }
      setUIntArray2(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setUIntArray2(this._uniforms[xx], Hx)
      }
      setUIntArray3(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setUIntArray3(this._uniforms[xx], Hx)
      }
      setUIntArray4(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setUIntArray4(this._uniforms[xx], Hx)
      }
      setArray(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setArray(this._uniforms[xx], Hx)
      }
      setArray2(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setArray2(this._uniforms[xx], Hx)
      }
      setArray3(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setArray3(this._uniforms[xx], Hx)
      }
      setArray4(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setArray4(this._uniforms[xx], Hx)
      }
      setMatrices(xx, Hx) {
        Hx && (this._valueCache[xx] = null, this.engine.setMatrices(this._uniforms[xx], Hx))
      }
      setMatrix(xx, Hx) {
        this._cacheMatrix(xx, Hx) && (this.engine.setMatrices(this._uniforms[xx], Hx.Jhx()) || (this._valueCache[xx] = null))
      }
      setMatrix3x3(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setMatrix3x3(this._uniforms[xx], Hx)
      }
      setMatrix2x2(xx, Hx) {
        this._valueCache[xx] = null, this.engine.setMatrix2x2(this._uniforms[xx], Hx)
      }
      setFloat(xx, Hx) {
        const Ox = this._valueCache[xx];
        void 0 !== Ox && Ox === Hx || this.engine.setFloat(this._uniforms[xx], Hx) && (this._valueCache[xx] = Hx)
      }
      setVector2(xx, Hx) {
        this._cacheFloat2(xx, Hx.x, Hx.y) && (this.engine.setFloat2(this._uniforms[xx], Hx.x, Hx.y) || (this._valueCache[xx] = null))
      }
      setFloat2(xx, Hx, Ox) {
        this._cacheFloat2(xx, Hx, Ox) && (this.engine.setFloat2(this._uniforms[xx], Hx, Ox) || (this._valueCache[xx] = null))
      }
      setVector3(xx, Hx) {
        this._cacheFloat3(xx, Hx.x, Hx.y, Hx.z) && (this.engine.setFloat3(this._uniforms[xx], Hx.x, Hx.y, Hx.z) || (this._valueCache[xx] = null))
      }
      setFloat3(xx, Hx, Ox, rx) {
        this._cacheFloat3(xx, Hx, Ox, rx) && (this.engine.setFloat3(this._uniforms[xx], Hx, Ox, rx) || (this._valueCache[xx] = null))
      }
      setVector4(xx, Hx) {
        this._cacheFloat4(xx, Hx.x, Hx.y, Hx.z, Hx.w) && (this.engine.setFloat4(this._uniforms[xx], Hx.x, Hx.y, Hx.z, Hx.w) || (this._valueCache[xx] = null))
      }
      setQuaternion(xx, Hx) {
        this._cacheFloat4(xx, Hx.x, Hx.y, Hx.z, Hx.w) && (this.engine.setFloat4(this._uniforms[xx], Hx.x, Hx.y, Hx.z, Hx.w) || (this._valueCache[xx] = null))
      }
      setFloat4(xx, Hx, Ox, rx, Kx) {
        this._cacheFloat4(xx, Hx, Ox, rx, Kx) && (this.engine.setFloat4(this._uniforms[xx], Hx, Ox, rx, Kx) || (this._valueCache[xx] = null))
      }
      setColor3(xx, Hx) {
        this._cacheFloat3(xx, Hx.r, Hx.g, Hx.b) && (this.engine.setFloat3(this._uniforms[xx], Hx.r, Hx.g, Hx.b) || (this._valueCache[xx] = null))
      }
      setColor4(xx, Hx, Ox) {
        this._cacheFloat4(xx, Hx.r, Hx.g, Hx.b, Ox) && (this.engine.setFloat4(this._uniforms[xx], Hx.r, Hx.g, Hx.b, Ox) || (this._valueCache[xx] = null))
      }
      setDirectColor4(xx, Hx) {
        this._cacheFloat4(xx, Hx.r, Hx.g, Hx.b, Hx.a) && (this.engine.setFloat4(this._uniforms[xx], Hx.r, Hx.g, Hx.b, Hx.a) || (this._valueCache[xx] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var Kx = Ox(42590);
    const hx = new WeakMap,
      cx = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function Jx(xx) {
      let Hx = hx.get(xx);
      if (!Hx) {
        if (!xx) return cx;
        Hx = {
          _webGLVersion: xx.TEXTURE_BINDING_3D ? 2 : 1,
          _context: xx,
          parallelShaderCompile: xx.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, hx.set(xx, Hx)
      }
      return Hx
    }

    function tx(xx) {
      hx.delete(xx)
    }

    function Sx(xx, Hx, Ox, rx, Kx, hx) {
      const cx = Jx(rx);
      hx || (hx = cx._createShaderProgramInjection ?? ix);
      return hx(xx, Ax(Hx, "vertex", rx, cx._contextWasLost), Ax(Ox, "fragment", rx, cx._contextWasLost), rx, Kx, cx.validateShaderPrograms)
    }

    function Dx(xx, Hx, Ox, rx, Kx) {
      let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        cx = arguments.length > 6 ? arguments[6] : void 0;
      const tx = Jx(Kx);
      cx || (cx = tx._createShaderProgramInjection ?? ix);
      const Sx = tx._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return cx(xx, Nx(Hx, "vertex", rx, Sx, Kx, tx._contextWasLost), Nx(Ox, "fragment", rx, Sx, Kx, tx._contextWasLost), Kx, hx, tx.validateShaderPrograms)
    }

    function ox(xx, Hx) {
      const Ox = new rx,
        Kx = Jx(xx);
      return Kx.parallelShaderCompile && !Kx.disableParallelShaderCompile && (Ox.isParallelCompiled = !0), Ox.context = Kx._context, Ox
    }

    function ix(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 5 ? arguments[5] : void 0;
      const hx = rx.createProgram();
      if (xx.program = hx, !hx) throw new Error("Unable to create program");
      return rx.attachShader(hx, Hx), rx.attachShader(hx, Ox), rx.linkProgram(hx), xx.context = rx, xx.vertexShader = Hx, xx.fragmentShader = Ox, xx.isParallelCompiled || Ix(xx, rx, Kx), hx
    }

    function Xx(xx, Hx, Ox) {
      const rx = xx;
      if (rx._isDisposed) return !1;
      const Kx = Jx(Hx);
      return !!(Kx && Kx.parallelShaderCompile && Kx.parallelShaderCompile.COMPLETION_STATUS_KHR && rx.program && Hx.getProgramParameter(rx.program, Kx.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (Ix(rx, Hx, Ox), !0)
    }

    function Ix(xx, Hx, Ox) {
      const rx = xx.context,
        Kx = xx.vertexShader,
        hx = xx.fragmentShader,
        cx = xx.program;
      if (!rx.getProgramParameter(cx, rx.LINK_STATUS)) {
        if (!Hx.getShaderParameter(Kx, Hx.COMPILE_STATUS)) {
          const Ox = Hx.getShaderInfoLog(Kx);
          if (Ox) throw xx.vertexCompilationError = Ox, new Error("VERTEX SHADER " + Ox)
        }
        if (!Hx.getShaderParameter(hx, Hx.COMPILE_STATUS)) {
          const Ox = Hx.getShaderInfoLog(hx);
          if (Ox) throw xx.fragmentCompilationError = Ox, new Error("FRAGMENT SHADER " + Ox)
        }
        const Ox = rx.getProgramInfoLog(cx);
        if (Ox) throw xx.programLinkError = Ox, new Error(Ox)
      }
      if (Ox) {
        rx.validateProgram(cx);
        if (!rx.getProgramParameter(cx, rx.VALIDATE_STATUS)) {
          const Hx = rx.getProgramInfoLog(cx);
          if (Hx) throw xx.programValidationError = Hx, new Error(Hx)
        }
      }
      rx.deleteShader(Kx), rx.deleteShader(hx), xx.vertexShader = void 0, xx.fragmentShader = void 0, xx.onCompiled && (xx.onCompiled(), xx.onCompiled = void 0)
    }

    function jx(xx, Hx, Ox, rx, Kx, hx, cx, tx, ox) {
      let ix = arguments.length > 10 ? arguments[10] : void 0,
        Xx = arguments.length > 11 ? arguments[11] : void 0,
        Ix = arguments.length > 12 ? arguments[12] : void 0;
      const jx = Jx(xx.context);
      Xx || (Xx = jx.createRawShaderProgramInjection ?? Sx), Ix || (Ix = jx.createShaderProgramInjection ?? Dx);
      const Nx = xx;
      Nx.program = rx ? Xx(Nx, Hx, Ox, Nx.context, ox) : Ix(Nx, Hx, Ox, tx, Nx.context, ox), Nx.program.__SPECTOR_rebuildProgram = cx, ix()
    }

    function Nx(xx, Hx, Ox, rx, hx, cx) {
      return Ax((0, Kx.i)(xx, Ox, rx), Hx, hx, cx)
    }

    function Ax(xx, Hx, Ox, rx) {
      const Kx = Ox.createShader("vertex" === Hx ? Ox.VERTEX_SHADER : Ox.FRAGMENT_SHADER);
      if (!Kx) {
        let xx, Kx = Ox.NO_ERROR;
        for (;
          (xx = Ox.getError()) !== Ox.NO_ERROR;) Kx = xx;
        throw new Error(`Something went wrong while creating a gl ${Hx} shader object. gl error=${Kx}, gl isContextLost=${Ox.isContextLost()}, _contextWasLost=${rx}`)
      }
      return Ox.shaderSource(Kx, xx), Ox.compileShader(Kx), Kx
    }

    function fx(xx, Hx) {
      Hx.useProgram(xx)
    }

    function Tx(xx, Hx) {
      const Ox = xx;
      if (!Ox.isParallelCompiled) return void Hx(xx);
      const rx = Ox.onCompiled;
      Ox.onCompiled = () => {
        rx?.(), Hx(xx)
      }
    }
  },
  42556: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      ThinEngine: () => Px
    });
    var rx = Ox(42565),
      Kx = Ox(42581),
      hx = Ox(42617),
      cx = Ox(42639),
      Jx = Ox(41066),
      tx = Ox(42579);
    class Sx {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(xx, Hx, Ox, rx, Kx) {
        if (Kx.drawBuffersExtensionDisabled) {
          const Hx = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          xx = xx.replace(Hx, "")
        }
        return xx
      }
    }
    const Dx = /(flat\s)?\s*varying\s*.*/;
    class ox {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(xx) {
        return xx.replace("attribute", "in")
      }
      varyingCheck(xx, Hx) {
        return Dx.test(xx)
      }
      varyingProcessor(xx, Hx) {
        return xx.replace("varying", Hx ? "in" : "out")
      }
      postProcessor(xx, Hx, Ox) {
        const rx = -1 !== xx.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (xx = (xx = xx.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), Ox) {
          const Ox = -1 !== xx.search(/layout *\(location *= *0\) *out/g),
            Kx = -1 !== Hx.indexOf("#define DUAL_SOURCE_BLENDING"),
            hx = Kx ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          Kx && (xx = "#extension GL_EXT_blend_func_extended : require\n" + xx), xx = (xx = (xx = (xx = (xx = (xx = (xx = xx.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (rx || Ox ? "" : hx) + "void main(")
        } else {
          Hx.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (xx = "invariant gl_Position;\n" + xx);
          if (-1 !== Hx.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + xx
        }
        return xx
      }
    }
    var ix = Ox(42643),
      Xx = Ox(42651),
      Ix = Ox(42654),
      jx = Ox(42540),
      Nx = Ox(42590),
      Ax = Ox(42573),
      fx = Ox(42658),
      Tx = Ox(42631);
    class ax {}
    class Px extends hx.d {
      get name() {
        return this._name
      }
      set name(xx) {
        this._name = xx
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return rx.e.ShadersRepository
      }
      static set ShadersRepository(xx) {
        rx.e.ShadersRepository = xx
      }
      get supportsUniformBuffers() {
        return this.mj > 1 && !this.disableUniformBuffers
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
      constructor(xx, Hx, Ox, rx) {
        if (Ox = Ox || {}, super(Hx ?? Ox.antialias, Ox, rx), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !xx) return;
        let hx;
        if (xx.getContext) {
          if (hx = xx, void 0 === Ox.preserveDrawingBuffer && (Ox.preserveDrawingBuffer = !1), void 0 === Ox.xrCompatible && (Ox.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const xx = navigator.userAgent;
            for (const Hx of Px.ExceptionList) {
              const rx = Hx.key,
                Kx = Hx.targets;
              if (new RegExp(rx).test(xx)) {
                if (Hx.capture && Hx.captureConstraint) {
                  const Ox = Hx.capture,
                    rx = Hx.captureConstraint,
                    Kx = new RegExp(Ox).exec(xx);
                  if (Kx && Kx.length > 0) {
                    if (parseInt(Kx[Kx.length - 1]) >= rx) continue
                  }
                }
                for (const xx of Kx) switch (xx) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    Ox.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, Kx.x)(this._gl)
            } : (this._onContextLost = xx => {
              xx.preventDefault(), this._contextWasLost = !0, (0, Kx.x)(this._gl), Jx.d.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, hx.addEventListener("webglcontextrestored", this._onContextRestored, !1), Ox.powerPreference = Ox.powerPreference || "high-performance"), hx.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Ox.xrCompatible = !1), !Ox.disableWebGL2Support) try {
            this._gl = hx.getContext("webgl2", Ox) || hx.getContext("experimental-webgl2", Ox), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (Dx) {}
          if (!this._gl) {
            if (!hx) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = hx.getContext("webgl", Ox) || hx.getContext("experimental-webgl", Ox)
            } catch (Dx) {
              throw new Error("WebGL not supported", {
                cause: Dx
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = xx, hx = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const Hx = this._gl.getContextAttributes();
          Hx && (Ox.stencil = Hx.stencil)
        }
        this._sharedInit(hx), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== Ox.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = Ox.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let Kx = 0; Kx < this._caps.maxVertexAttribs; Kx++) this._currentBufferPointers[Kx] = new ax;
        this._shaderProcessor = this.mj > 1 ? new ox : new Sx;
        const cx = `Babylon.js v${Px.Version}`;
        Jx.d.Log(cx + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", cx);
        const tx = (0, Kx.y)(this._gl);
        tx.validateShaderPrograms = this.validateShaderPrograms, tx.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(xx) {
        return null
      }
      areAllEffectsReady() {
        for (const xx in this._compiledEffects) {
          if (!this._compiledEffects[xx].isReady()) return !1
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
        const xx = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != xx && (this._glRenderer = this._gl.getParameter(xx.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(xx.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const Hx = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!Hx, this._alphaState = new Tx.e(this._caps.blendParametersPerTarget), Hx && (this._gl.blendEquationSeparateIndexed = Hx.blendEquationSeparateiOES.bind(Hx), this._gl.blendEquationIndexed = Hx.blendEquationiOES.bind(Hx), this._gl.blendFuncSeparateIndexed = Hx.blendFuncSeparateiOES.bind(Hx), this._gl.blendFuncIndexed = Hx.blendFunciOES.bind(Hx), this._gl.colorMaskIndexed = Hx.colorMaskiOES.bind(Hx), this._gl.disableIndexed = Hx.disableiOES.bind(Hx), this._gl.enableIndexed = Hx.enableiOES.bind(Hx)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const xx = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== xx) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = xx.drawBuffersWEBGL.bind(xx), this._caps.maxDrawBuffers = this._gl.getParameter(xx.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let Hx = 0; Hx < 16; Hx++) this._gl["COLOR_ATTACHMENT" + Hx + "_WEBGL"] = xx["COLOR_ATTACHMENT" + Hx + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const xx = this._gl.getExtension("WEBGL_depth_texture");
          null != xx && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = xx.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const xx = this._gl.getExtension("OES_vertex_array_object");
          null != xx && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = xx.createVertexArrayOES.bind(xx), this._gl.bindVertexArray = xx.bindVertexArrayOES.bind(xx), this._gl.deleteVertexArray = xx.deleteVertexArrayOES.bind(xx))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const xx = this._gl.getExtension("ANGLE_instanced_arrays");
          null != xx ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = xx.drawArraysInstancedANGLE.bind(xx), this._gl.drawElementsInstanced = xx.drawElementsInstancedANGLE.bind(xx), this._gl.vertexAttribDivisor = xx.vertexAttribDivisorANGLE.bind(xx)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const xx = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            Hx = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (xx && Hx && (this._caps.highPrecisionShaderSupported = 0 !== xx.precision && 0 !== Hx.precision, this._caps.shaderFloatPrecision = Math.min(xx.precision, Hx.precision)), !this._shouldUseHighPrecisionShader) {
            const xx = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              Hx = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            xx && Hx && (this._caps.shaderFloatPrecision = Math.min(xx.precision, Hx.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const xx = this._gl.getExtension("EXT_blend_minmax");
          null != xx && (this._caps.blendMinMax = !0, this._gl.MAX = xx.MAX_EXT, this._gl.MIN = xx.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const xx = this._gl.getExtension("EXT_sRGB");
            null != xx && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: xx.SRGB_EXT,
              SRGB8: xx.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: xx.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const xx = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== xx && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && xx)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let Ox = 0; Ox < this._maxSimultaneousTextures; Ox++) this._nextFreeTextureSlots.push(Ox);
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
      get mj() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const xx = this._workingCanvas.getContext("2d");
        xx && (this._workingContext = xx)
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
        const xx = this.getGlInfo();
        return xx && xx.renderer ? xx.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const hx = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = hx;
        let cx = 0;
        if (Hx && xx) {
          let Hx = !0;
          if (this._currentRenderTarget) {
            const Ox = this._currentRenderTarget.texture?.format;
            if (void 0 !== Ox && (0, fx.h)(Ox)) {
              const Ox = this._currentRenderTarget.texture?.type;
              void 0 !== Ox && (0, fx.k)(Ox) ? (Px._TempClearColorUint32[0] = 255 * xx.r, Px._TempClearColorUint32[1] = 255 * xx.g, Px._TempClearColorUint32[2] = 255 * xx.b, Px._TempClearColorUint32[3] = 255 * xx.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, Px._TempClearColorUint32), Hx = !1) : (Px._TempClearColorInt32[0] = 255 * xx.r, Px._TempClearColorInt32[1] = 255 * xx.g, Px._TempClearColorInt32[2] = 255 * xx.b, Px._TempClearColorInt32[3] = 255 * xx.a, this._gl.clearBufferiv(this._gl.COLOR, 0, Px._TempClearColorInt32), Hx = !1)
            }
          }
          Hx && (this._gl.clearColor(xx.r, xx.g, xx.b, void 0 !== xx.a ? xx.a : 1), cx |= this._gl.COLOR_BUFFER_BIT)
        }
        Ox && (this.hhx ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), cx |= this._gl.DEPTH_BUFFER_BIT), rx && (this._gl.clearStencil(Kx), cx |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(cx)
      }
      _clearColorAttachment(xx, Hx, Ox, rx) {
        if ((0, fx.h)(Ox)) {
          const Ox = (0, fx.k)(rx),
            Kx = Ox ? Px._TempClearColorUint32 : Px._TempClearColorInt32;
          return Kx[0] = Hx.r, Kx[1] = Hx.g, Kx[2] = Hx.b, Kx[3] = Hx.a, void(Ox ? this._gl.clearBufferuiv(this._gl.COLOR, xx, Kx) : this._gl.clearBufferiv(this._gl.COLOR, xx, Kx))
        }
        Px._TempClearColorFloat32[0] = Hx.r, Px._TempClearColorFloat32[1] = Hx.g, Px._TempClearColorFloat32[2] = Hx.b, Px._TempClearColorFloat32[3] = Hx.a, this._gl.clearBufferfv(this._gl.COLOR, xx, Px._TempClearColorFloat32)
      }
      _viewport(xx, Hx, Ox, rx) {
        xx === this._viewportCached.x && Hx === this._viewportCached.y && Ox === this._viewportCached.z && rx === this._viewportCached.w || (this._viewportCached.x = xx, this._viewportCached.y = Hx, this._viewportCached.z = Ox, this._viewportCached.w = rx, this._gl.viewport(xx, Hx, Ox, rx))
      }
      Zo() {
        super.Zo(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0,
          Kx = arguments.length > 4 ? arguments[4] : void 0,
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const tx = xx;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = xx, this._integerMRTAttachmentsMask = !xx.isMulti && xx.texture && (0, fx.h)(xx.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(tx._framebuffer);
        const Sx = this._gl;
        xx.isMulti || (xx.is2DArray || xx.is3D ? (Sx.framebufferTextureLayer(Sx.FRAMEBUFFER, Sx.COLOR_ATTACHMENT0, xx.texture._hardwareTexture?.underlyingResource, hx, cx), tx._currentLOD = hx) : xx.isCube ? Sx.framebufferTexture2D(Sx.FRAMEBUFFER, Sx.COLOR_ATTACHMENT0, Sx.TEXTURE_CUBE_MAP_POSITIVE_X + Hx, xx.texture._hardwareTexture?.underlyingResource, hx) : tx._currentLOD !== hx && (Sx.framebufferTexture2D(Sx.FRAMEBUFFER, Sx.COLOR_ATTACHMENT0, Sx.TEXTURE_2D, xx.texture._hardwareTexture?.underlyingResource, hx), tx._currentLOD = hx));
        const Dx = xx._depthStencilTexture;
        if (Dx) {
          xx.is3D && (xx.texture.width === Dx.width && xx.texture.height === Dx.height && xx.texture.depth === Dx.depth || Jx.d.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const Ox = xx._depthStencilTextureWithStencil ? Sx.DEPTH_STENCIL_ATTACHMENT : Sx.DEPTH_ATTACHMENT;
          xx.is2DArray || xx.is3D ? Sx.framebufferTextureLayer(Sx.FRAMEBUFFER, Ox, Dx._hardwareTexture?.underlyingResource, hx, cx) : xx.isCube ? Sx.framebufferTexture2D(Sx.FRAMEBUFFER, Ox, Sx.TEXTURE_CUBE_MAP_POSITIVE_X + Hx, Dx._hardwareTexture?.underlyingResource, hx) : Sx.framebufferTexture2D(Sx.FRAMEBUFFER, Ox, Sx.TEXTURE_2D, Dx._hardwareTexture?.underlyingResource, hx)
        }
        tx._MSAAFramebuffer && this._bindUnboundFramebuffer(tx._MSAAFramebuffer), this._cachedViewport && !Kx ? this.setViewport(this._cachedViewport, Ox, rx) : (Ox || (Ox = xx.width, hx && (Ox /= Math.pow(2, hx))), rx || (rx = xx.height, hx && (rx /= Math.pow(2, hx))), this._viewport(0, 0, Ox, rx)), this.wipeCaches()
      }
      setStateCullFaceType(xx, Hx) {
        const Ox = this.cullBackFaces ?? xx ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== Ox || Hx) && (this._depthCullingState.cullFace = Ox)
      }
      setState(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kx = arguments.length > 4 ? arguments[4] : void 0,
          hx = arguments.length > 5 ? arguments[5] : void 0,
          cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== xx || Ox) && (this._depthCullingState.cull = xx), this.setStateCullFaceType(Kx, Ox), this.setZOffset(Hx), this.setZOffsetUnits(cx);
        const Jx = rx ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== Jx || Ox) && (this._depthCullingState.frontFace = Jx), this._stencilStateComposer.stencilMaterial = hx
      }
      _resolveAndGenerateMipMapsFramebuffer(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        xx.disableAutomaticMSAAResolve || (xx.isMulti ? this.resolveMultiFramebuffer(xx) : this.resolveFramebuffer(xx)), Hx || (xx.isMulti ? this.generateMipMapsMultiFramebuffer(xx) : this.generateMipMapsFramebuffer(xx))
      }
      _bindUnboundFramebuffer(xx) {
        this._currentFramebuffer !== xx && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, xx), this._currentFramebuffer = xx)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(xx) {
        const Hx = this._getTextureTarget(xx);
        this._bindTextureDirectly(Hx, xx, !0), this._gl.generateMipmap(Hx), this._bindTextureDirectly(Hx, null)
      }
      unBindFramebuffer(xx, Hx, Ox) {
        const rx = xx;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(xx, Hx), Ox && (rx._MSAAFramebuffer && this._bindUnboundFramebuffer(rx._framebuffer), Ox()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(xx) {
        xx.isMulti || !xx.texture?.generateMipMaps || xx.isCube || this.generateMipmaps(xx.texture)
      }
      resolveFramebuffer(xx) {
        const Hx = xx,
          Ox = this._gl;
        if (!Hx._MSAAFramebuffer || Hx.isMulti) return;
        let rx = Hx.resolveMSAAColors ? Ox.COLOR_BUFFER_BIT : 0;
        rx |= Hx._generateDepthBuffer && Hx.resolveMSAADepth ? Ox.DEPTH_BUFFER_BIT : 0, rx |= Hx._generateStencilBuffer && Hx.resolveMSAAStencil ? Ox.STENCIL_BUFFER_BIT : 0, Ox.bindFramebuffer(Ox.READ_FRAMEBUFFER, Hx._MSAAFramebuffer), Ox.bindFramebuffer(Ox.DRAW_FRAMEBUFFER, Hx._framebuffer), Ox.blitFramebuffer(0, 0, xx.width, xx.height, 0, 0, xx.width, xx.height, rx, Ox.NEAREST)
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
      createVertexBuffer(xx, Hx, Ox) {
        return this._createVertexBuffer(xx, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(xx, Hx) {
        const Ox = this._gl.createBuffer();
        if (!Ox) throw new Error("Unable to create vertex buffer");
        const rx = new ix.b(Ox);
        return this.bindArrayBuffer(rx), "number" !== typeof xx ? xx instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(xx), Hx), rx.ji = 4 * xx.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, xx, Hx), rx.ji = xx.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(xx), Hx), rx.ji = xx), this._resetVertexBufferBinding(), rx.references = 1, rx
      }
      createDynamicVertexBuffer(xx, Hx) {
        return this._createVertexBuffer(xx, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(xx, Hx, Ox) {
        const rx = this._gl.createBuffer(),
          Kx = new ix.b(rx);
        if (!rx) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(Kx);
        const hx = this._normalizeIndexData(xx);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, hx, Hx ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), Kx.references = 1, Kx.is32Bits = 4 === hx.BYTES_PER_ELEMENT, Kx
      }
      _normalizeIndexData(xx) {
        if (2 === xx.BYTES_PER_ELEMENT) return xx;
        if (this._caps.uintIndices) {
          if (xx instanceof Uint32Array) return xx;
          for (let Hx = 0; Hx < xx.length; Hx++)
            if (xx[Hx] >= 65535) return new Uint32Array(xx);
          return new Uint16Array(xx)
        }
        return new Uint16Array(xx)
      }
      bindArrayBuffer(xx) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(xx, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(xx, Hx, Ox) {
        const rx = xx.program,
          Kx = this._gl.getUniformBlockIndex(rx, Hx);
        this._gl.uniformBlockBinding(rx, Kx, Ox)
      }
      bindIndexBuffer(xx) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(xx, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(xx, Hx) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[Hx] !== xx) && (this._gl.bindBuffer(Hx, xx ? xx.underlyingResource : null), this._currentBoundBuffer[Hx] = xx)
      }
      updateArrayBuffer(xx) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, xx)
      }
      _vertexAttribPointer(xx, Hx, Ox, rx, Kx, hx, cx) {
        const Jx = this._currentBufferPointers[Hx];
        if (!Jx) return;
        let tx = !1;
        Jx.active ? (Jx.buffer !== xx && (Jx.buffer = xx, tx = !0), Jx.size !== Ox && (Jx.size = Ox, tx = !0), Jx.type !== rx && (Jx.type = rx, tx = !0), Jx.normalized !== Kx && (Jx.normalized = Kx, tx = !0), Jx.stride !== hx && (Jx.stride = hx, tx = !0), Jx.offset !== cx && (Jx.offset = cx, tx = !0)) : (tx = !0, Jx.active = !0, Jx.index = Hx, Jx.size = Ox, Jx.type = rx, Jx.normalized = Kx, Jx.stride = hx, Jx.offset = cx, Jx.buffer = xx), (tx || this._vaoRecordInProgress) && (this.bindArrayBuffer(xx), rx === this._gl.UNSIGNED_INT || rx === this._gl.INT ? this._gl.vertexAttribIPointer(Hx, Ox, rx, hx, cx) : this._gl.vertexAttribPointer(Hx, Ox, rx, Kx, hx, cx))
      }
      _bindIndexBufferWithCache(xx) {
        null != xx && this._cachedIndexBuffer !== xx && (this._cachedIndexBuffer = xx, this.bindIndexBuffer(xx), this._uintIndicesCurrentlySet = xx.is32Bits)
      }
      _bindVertexBuffersAttributes(xx, Hx, Ox) {
        const rx = Hx.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let Kx = 0; Kx < rx.length; Kx++) {
          const hx = Hx.getAttributeLocation(Kx);
          if (hx >= 0) {
            const Hx = rx[Kx];
            let cx = null;
            if (Ox && (cx = Ox[Hx]), cx || (cx = xx[Hx]), !cx) continue;
            this._gl.enableVertexAttribArray(hx), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[hx] = !0);
            const Jx = cx.getBuffer();
            Jx && (this._vertexAttribPointer(Jx, hx, cx.getSize(), cx.type, cx.normalized, cx.byteStride, cx.byteOffset), cx.getIsInstanced() && (this._gl.vertexAttribDivisor(hx, cx.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(hx), this._currentInstanceBuffers.push(Jx))))
          }
        }
      }
      recordVertexArrayObject(xx, Hx, Ox, rx) {
        const Kx = this._gl.createVertexArray();
        if (!Kx) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(Kx), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(xx, Ox, rx), this.bindIndexBuffer(Hx), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), Kx
      }
      bindVertexArrayObject(xx, Hx) {
        this._cachedVertexArrayObject !== xx && (this._cachedVertexArrayObject = xx, this._gl.bindVertexArray(xx), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != Hx && Hx.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(xx, Hx, Ox, rx, Kx) {
        if (this._cachedVertexBuffers !== xx || this._cachedEffectForVertexBuffers !== Kx) {
          this._cachedVertexBuffers = xx, this._cachedEffectForVertexBuffers = Kx;
          const Hx = Kx.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let hx = 0;
          for (let cx = 0; cx < Hx; cx++)
            if (cx < Ox.length) {
              const Hx = Kx.getAttributeLocation(cx);
              Hx >= 0 && (this._gl.enableVertexAttribArray(Hx), this._vertexAttribArraysEnabled[Hx] = !0, this._vertexAttribPointer(xx, Hx, Ox[cx], this._gl.FLOAT, !1, rx, hx)), hx += 4 * Ox[cx]
            }
        }
        this._bindIndexBufferWithCache(Hx)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(xx, Hx, Ox, rx) {
        this._cachedVertexBuffers === xx && this._cachedEffectForVertexBuffers === Ox || (this._cachedVertexBuffers = xx, this._cachedEffectForVertexBuffers = Ox, this._bindVertexBuffersAttributes(xx, Ox, rx)), this._bindIndexBufferWithCache(Hx)
      }
      unbindInstanceAttributes() {
        let xx;
        for (let Hx = 0, Ox = this._currentInstanceLocations.length; Hx < Ox; Hx++) {
          const Ox = this._currentInstanceBuffers[Hx];
          xx != Ox && Ox.references && (xx = Ox, this.bindArrayBuffer(Ox));
          const rx = this._currentInstanceLocations[Hx];
          this._gl.vertexAttribDivisor(rx, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(xx) {
        this._gl.deleteVertexArray(xx)
      }
      _releaseBuffer(xx) {
        return xx.references--, 0 === xx.references && (this._deleteBuffer(xx), !0)
      }
      _deleteBuffer(xx) {
        this._gl.deleteBuffer(xx.underlyingResource)
      }
      updateAndBindInstancesBuffer(xx, Hx, Ox) {
        if (this.bindArrayBuffer(xx), Hx && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Hx), void 0 !== Ox[0].index) this.bindInstancesBuffer(xx, Ox, !0);
        else
          for (let rx = 0; rx < 4; rx++) {
            const Hx = Ox[rx];
            this._vertexAttribArraysEnabled[Hx] || (this._gl.enableVertexAttribArray(Hx), this._vertexAttribArraysEnabled[Hx] = !0), this._vertexAttribPointer(xx, Hx, 4, this._gl.FLOAT, !1, 64, 16 * rx), this._gl.vertexAttribDivisor(Hx, 1), this._currentInstanceLocations.push(Hx), this._currentInstanceBuffers.push(xx)
          }
      }
      bindInstancesBuffer(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(xx);
        let rx = 0;
        if (Ox)
          for (let Kx = 0; Kx < Hx.length; Kx++) {
            rx += 4 * Hx[Kx].attributeSize
          }
        for (let Kx = 0; Kx < Hx.length; Kx++) {
          const Ox = Hx[Kx];
          void 0 === Ox.index && (Ox.index = this._currentEffect.getAttributeLocationByName(Ox.attributeName)), Ox.index < 0 || (this._vertexAttribArraysEnabled[Ox.index] || (this._gl.enableVertexAttribArray(Ox.index), this._vertexAttribArraysEnabled[Ox.index] = !0), this._vertexAttribPointer(xx, Ox.index, Ox.attributeSize, Ox.attributeType || this._gl.FLOAT, Ox.normalized || !1, rx, Ox.offset), this._gl.vertexAttribDivisor(Ox.index, void 0 === Ox.divisor ? 1 : Ox.divisor), this._currentInstanceLocations.push(Ox.index), this._currentInstanceBuffers.push(xx))
        }
      }
      disableInstanceAttributeByName(xx) {
        if (!this._currentEffect) return;
        const Hx = this._currentEffect.getAttributeLocationByName(xx);
        this.disableInstanceAttribute(Hx)
      }
      disableInstanceAttribute(xx) {
        let Hx, Ox = !1;
        for (; - 1 !== (Hx = this._currentInstanceLocations.indexOf(xx));) this._currentInstanceLocations.splice(Hx, 1), this._currentInstanceBuffers.splice(Hx, 1), Ox = !0;
        Ox && (this._gl.vertexAttribDivisor(xx, 0), this.disableAttributeByIndex(xx))
      }
      disableAttributeByIndex(xx) {
        this._gl.disableVertexAttribArray(xx), this._vertexAttribArraysEnabled[xx] = !1, this._currentBufferPointers[xx].active = !1
      }
      draw(xx, Hx, Ox, rx) {
        this.drawElementsType(xx ? 0 : 1, Hx, Ox, rx)
      }
      drawPointClouds(xx, Hx, Ox) {
        this.drawArraysType(2, xx, Hx, Ox)
      }
      drawUnIndexed(xx, Hx, Ox, rx) {
        this.drawArraysType(xx ? 0 : 1, Hx, Ox, rx)
      }
      drawElementsType(xx, Hx, Ox, rx) {
        this.applyStates(), this._reportDrawCall();
        const Kx = this._drawMode(xx),
          hx = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          cx = this._uintIndicesCurrentlySet ? 4 : 2;
        rx ? this._gl.drawElementsInstanced(Kx, Ox, hx, Hx * cx, rx) : this._gl.drawElements(Kx, Ox, hx, Hx * cx)
      }
      drawArraysType(xx, Hx, Ox, rx) {
        this.applyStates(), this._reportDrawCall();
        const Kx = this._drawMode(xx);
        rx ? this._gl.drawArraysInstanced(Kx, Hx, Ox, rx) : this._gl.drawArrays(Kx, Hx, Ox)
      }
      _drawMode(xx) {
        switch (xx) {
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
      _releaseEffect(xx) {
        this._compiledEffects[xx._key] && delete this._compiledEffects[xx._key];
        const Hx = xx.getPipelineContext();
        Hx && this._deletePipelineContext(Hx)
      }
      _deletePipelineContext(xx) {
        const Hx = xx;
        Hx && Hx.program && (Hx.program.__SPECTOR_rebuildProgram = null, (0, Ax.f)(Hx), this._gl && (this._currentProgram === Hx.program && this._setProgram(null), this._gl.deleteProgram(Hx.program)))
      }
      _getGlobalDefines(xx) {
        return (0, Nx.k)(xx, this.isNDCHalfZRange, this.hhx, this.useExactSrgbConversions)
      }
      createEffect(xx, Hx, Ox, hx, cx, Jx, tx, Sx, Dx) {
        let ox = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          ix = arguments.length > 10 ? arguments[10] : void 0;
        const Xx = "string" === typeof xx ? xx : xx.vertexToken || xx.vertexSource || xx.vertexElement || xx.vertex,
          Ix = "string" === typeof xx ? xx : xx.fragmentToken || xx.fragmentSource || xx.fragmentElement || xx.fragment,
          jx = this._getGlobalDefines(),
          Nx = void 0 !== Hx.attributes;
        let Ax = cx ?? Hx.defines ?? "";
        jx && (Ax += jx);
        const fx = Xx + "+" + Ix + "@" + Ax;
        if (this._compiledEffects[fx]) {
          const xx = this._compiledEffects[fx];
          return tx && xx.isReady() && tx(xx), xx._refCount++, xx
        }
        this._gl && (0, Kx.y)(this._gl);
        const Tx = new rx.e(xx, Hx, Nx ? this : Ox, hx, this, cx, Jx, tx, Sx, Dx, fx, Hx.shaderLanguage ?? ox, Hx.extraInitializationsAsync ?? ix);
        return this._compiledEffects[fx] = Tx, Tx
      }
      _getShaderSource(xx) {
        return this._gl.getShaderSource(xx)
      }
      createRawShaderProgram(xx, Hx, Ox, rx) {
        let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const cx = (0, Kx.y)(this._gl);
        return cx._contextWasLost = this._contextWasLost, cx.validateShaderPrograms = this.validateShaderPrograms, (0, Kx.s)(xx, Hx, Ox, rx || this._gl, hx)
      }
      createShaderProgram(xx, Hx, Ox, rx, hx) {
        let cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const Jx = (0, Kx.y)(this._gl);
        return Jx._contextWasLost = this._contextWasLost, Jx.validateShaderPrograms = this.validateShaderPrograms, (0, Kx.u)(xx, Hx, Ox, rx, hx || this._gl, cx)
      }
      inlineShaderCode(xx) {
        return xx
      }
      createPipelineContext(xx) {
        if (this._gl) {
          (0, Kx.y)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const Hx = (0, Kx.q)(this._gl, xx);
        return Hx.engine = this, Hx
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(xx) {
        return (0, Kx.i)(xx, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(xx, Hx, Ox, rx, hx, cx, Jx, tx, Sx, Dx, ox) {
        const ix = (0, Kx.y)(this._gl);
        return ix._contextWasLost = this._contextWasLost, ix.validateShaderPrograms = this.validateShaderPrograms, ix._createShaderProgramInjection = this._createShaderProgram.bind(this), ix.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), ix.createShaderProgramInjection = this.createShaderProgram.bind(this), ix.loadFileInjection = this._loadFile.bind(this), (0, Kx.o)(xx, Hx, Ox, rx, hx, cx, Jx, tx, Sx, Dx, ox)
      }
      _createShaderProgram(xx, Hx, Ox, rx) {
        let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, Kx.d)(xx, Hx, Ox, rx, hx)
      }
      _isRenderingStateCompiled(xx) {
        return !this._isDisposed && (0, Kx.l)(xx, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(xx, Hx) {
        (0, Kx.h)(xx, Hx)
      }
      getUniforms(xx, Hx) {
        const Ox = new Array,
          rx = xx;
        for (let Kx = 0; Kx < Hx.length; Kx++) Ox.push(this._gl.getUniformLocation(rx.program, Hx[Kx]));
        return Ox
      }
      getAttributes(xx, Hx) {
        const Ox = [],
          rx = xx;
        for (let hx = 0; hx < Hx.length; hx++) try {
          Ox.push(this._gl.getAttribLocation(rx.program, Hx[hx]))
        } catch (Kx) {
          Ox.push(-1)
        }
        return Ox
      }
      enableEffect(xx) {
        (xx = null !== xx && (0, cx.d)(xx) ? xx.effect : xx) && xx !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(xx), this._currentEffect = xx, xx.onBind && xx.onBind(xx), xx._onBindObservable && xx._onBindObservable.notifyObservers(xx))
      }
      setInt(xx, Hx) {
        return !!xx && (this._gl.uniform1i(xx, Hx), !0)
      }
      setInt2(xx, Hx, Ox) {
        return !!xx && (this._gl.uniform2i(xx, Hx, Ox), !0)
      }
      setInt3(xx, Hx, Ox, rx) {
        return !!xx && (this._gl.uniform3i(xx, Hx, Ox, rx), !0)
      }
      setInt4(xx, Hx, Ox, rx, Kx) {
        return !!xx && (this._gl.uniform4i(xx, Hx, Ox, rx, Kx), !0)
      }
      setIntArray(xx, Hx) {
        return !!xx && (this._gl.uniform1iv(xx, Hx), !0)
      }
      setIntArray2(xx, Hx) {
        return !(!xx || Hx.length % 2 !== 0) && (this._gl.uniform2iv(xx, Hx), !0)
      }
      setIntArray3(xx, Hx) {
        return !(!xx || Hx.length % 3 !== 0) && (this._gl.uniform3iv(xx, Hx), !0)
      }
      setIntArray4(xx, Hx) {
        return !(!xx || Hx.length % 4 !== 0) && (this._gl.uniform4iv(xx, Hx), !0)
      }
      setUInt(xx, Hx) {
        return !!xx && (this._gl.uniform1ui(xx, Hx), !0)
      }
      setUInt2(xx, Hx, Ox) {
        return !!xx && (this._gl.uniform2ui(xx, Hx, Ox), !0)
      }
      setUInt3(xx, Hx, Ox, rx) {
        return !!xx && (this._gl.uniform3ui(xx, Hx, Ox, rx), !0)
      }
      setUInt4(xx, Hx, Ox, rx, Kx) {
        return !!xx && (this._gl.uniform4ui(xx, Hx, Ox, rx, Kx), !0)
      }
      setUIntArray(xx, Hx) {
        return !!xx && (this._gl.uniform1uiv(xx, Hx), !0)
      }
      setUIntArray2(xx, Hx) {
        return !(!xx || Hx.length % 2 !== 0) && (this._gl.uniform2uiv(xx, Hx), !0)
      }
      setUIntArray3(xx, Hx) {
        return !(!xx || Hx.length % 3 !== 0) && (this._gl.uniform3uiv(xx, Hx), !0)
      }
      setUIntArray4(xx, Hx) {
        return !(!xx || Hx.length % 4 !== 0) && (this._gl.uniform4uiv(xx, Hx), !0)
      }
      setArray(xx, Hx) {
        return !!xx && (!(Hx.length < 1) && (this._gl.uniform1fv(xx, Hx), !0))
      }
      setArray2(xx, Hx) {
        return !(!xx || Hx.length % 2 !== 0) && (this._gl.uniform2fv(xx, Hx), !0)
      }
      setArray3(xx, Hx) {
        return !(!xx || Hx.length % 3 !== 0) && (this._gl.uniform3fv(xx, Hx), !0)
      }
      setArray4(xx, Hx) {
        return !(!xx || Hx.length % 4 !== 0) && (this._gl.uniform4fv(xx, Hx), !0)
      }
      setMatrices(xx, Hx) {
        return !!xx && (this._gl.uniformMatrix4fv(xx, !1, Hx), !0)
      }
      setMatrix3x3(xx, Hx) {
        return !!xx && (this._gl.uniformMatrix3fv(xx, !1, Hx), !0)
      }
      setMatrix2x2(xx, Hx) {
        return !!xx && (this._gl.uniformMatrix2fv(xx, !1, Hx), !0)
      }
      setFloat(xx, Hx) {
        return !!xx && (this._gl.uniform1f(xx, Hx), !0)
      }
      setFloat2(xx, Hx, Ox) {
        return !!xx && (this._gl.uniform2f(xx, Hx, Ox), !0)
      }
      setFloat3(xx, Hx, Ox, rx) {
        return !!xx && (this._gl.uniform3f(xx, Hx, Ox, rx), !0)
      }
      setFloat4(xx, Hx, Ox, rx, Kx) {
        return !!xx && (this._gl.uniform4f(xx, Hx, Ox, rx, Kx), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const xx = this._colorWrite;
          this._gl.colorMask(xx, xx, xx, xx)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(xx) {
        this.preventCacheWipeBetweenFrames && !xx || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), xx && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(xx, Hx) {
        const Ox = this._gl;
        let rx = Ox.NEAREST,
          Kx = Ox.NEAREST,
          hx = !1;
        switch (xx) {
          case 11:
            rx = Ox.LINEAR, Kx = Hx ? Ox.LINEAR_MIPMAP_NEAREST : Ox.LINEAR;
            break;
          case 3:
            rx = Ox.LINEAR, hx = !0, Kx = Hx ? Ox.LINEAR_MIPMAP_LINEAR : Ox.LINEAR;
            break;
          case 8:
            hx = !0, rx = Ox.NEAREST, Kx = Hx ? Ox.NEAREST_MIPMAP_LINEAR : Ox.NEAREST;
            break;
          case 4:
            rx = Ox.NEAREST, Kx = Hx ? Ox.NEAREST_MIPMAP_NEAREST : Ox.NEAREST;
            break;
          case 5:
            rx = Ox.NEAREST, Kx = Hx ? Ox.LINEAR_MIPMAP_NEAREST : Ox.LINEAR;
            break;
          case 6:
            hx = !0, rx = Ox.NEAREST, Kx = Hx ? Ox.LINEAR_MIPMAP_LINEAR : Ox.LINEAR;
            break;
          case 7:
            rx = Ox.NEAREST, Kx = Ox.LINEAR;
            break;
          case 1:
            rx = Ox.NEAREST, Kx = Ox.NEAREST;
            break;
          case 9:
            rx = Ox.LINEAR, Kx = Hx ? Ox.NEAREST_MIPMAP_NEAREST : Ox.NEAREST;
            break;
          case 10:
            hx = !0, rx = Ox.LINEAR, Kx = Hx ? Ox.NEAREST_MIPMAP_LINEAR : Ox.NEAREST;
            break;
          case 2:
            rx = Ox.LINEAR, Kx = Ox.LINEAR;
            break;
          case 12:
            rx = Ox.LINEAR, Kx = Ox.NEAREST
        }
        return {
          min: Kx,
          mag: rx,
          hasMipMaps: hx
        }
      }
      _createTexture() {
        const xx = this._gl.createTexture();
        if (!xx) throw new Error("Unable to create texture");
        return xx
      }
      _createHardwareTexture() {
        return new Ix.e(this._createTexture(), this._gl)
      }
      _createInternalTexture(xx, Hx) {
        let Ox, rx, Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          hx = !1,
          cx = 0,
          tx = 3,
          Sx = 5,
          Dx = !1,
          ox = 1,
          ix = !1,
          Xx = 0,
          Ix = !1;
        void 0 !== Hx && "object" === typeof Hx ? (Ox = !!Hx.generateMipMaps, hx = !!Hx.createMipMaps, cx = void 0 === Hx.type ? 0 : Hx.type, tx = void 0 === Hx.samplingMode ? 3 : Hx.samplingMode, Sx = void 0 === Hx.format ? 5 : Hx.format, Dx = void 0 !== Hx.useSRGBBuffer && Hx.useSRGBBuffer, ox = Hx.samples ?? 1, rx = Hx.label, ix = !!Hx.createMSAATexture, Xx = Hx.comparisonFunction || 0, Ix = !!Hx.isCube) : Ox = !!Hx, Dx && (Dx = this._caps.supportSRGBBuffers && (this.mj > 1 || this.isWebGPU)), (1 !== cx || this._caps.textureFloatLinearFiltering) && (2 !== cx || this._caps.textureHalfFloatLinearFiltering) || (tx = 1), 1 !== cx || this._caps.textureFloat || (cx = 0, Jx.d.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const Nx = (0, fx.f)(Sx),
          Ax = (0, fx.c)(Sx),
          Tx = this._gl,
          ax = new jx.c(this, Kx),
          Px = xx.width || xx,
          zx = xx.height || xx,
          Wx = xx.depth || 0,
          Yx = xx.layers || 0,
          Fx = this._getSamplingParameters(tx, (Ox || hx) && !Nx),
          ux = 0 !== Yx ? Tx.TEXTURE_2D_ARRAY : 0 !== Wx ? Tx.TEXTURE_3D : Ix ? Tx.TEXTURE_CUBE_MAP : Tx.TEXTURE_2D,
          dx = Nx ? this._getInternalFormatFromDepthTextureFormat(Sx, !0, Ax) : this._getRGBABufferInternalSizedFormat(cx, Sx, Dx),
          Gx = Nx ? Ax ? Tx.DEPTH_STENCIL : Tx.DEPTH_COMPONENT : this._getInternalFormat(Sx),
          bx = Nx ? this._getWebGLTextureTypeFromDepthTextureFormat(Sx) : this._getWebGLTextureType(cx);
        if (this._bindTextureDirectly(ux, ax), 0 !== Yx) ax.is2DArray = !0, Tx.texImage3D(ux, 0, dx, Px, zx, Yx, 0, Gx, bx, null);
        else if (0 !== Wx) ax.is3D = !0, Tx.texImage3D(ux, 0, dx, Px, zx, Wx, 0, Gx, bx, null);
        else if (Ix) {
          ax.isCube = !0;
          for (let xx = 0; xx < 6; xx++) Tx.texImage2D(Tx.TEXTURE_CUBE_MAP_POSITIVE_X + xx, 0, dx, Px, zx, 0, Gx, bx, null)
        } else Tx.texImage2D(ux, 0, dx, Px, zx, 0, Gx, bx, null);
        if (Tx.texParameteri(ux, Tx.TEXTURE_MAG_FILTER, Fx.mag), Tx.texParameteri(ux, Tx.TEXTURE_MIN_FILTER, Fx.min), Tx.texParameteri(ux, Tx.TEXTURE_WRAP_S, Tx.CLAMP_TO_EDGE), Tx.texParameteri(ux, Tx.TEXTURE_WRAP_T, Tx.CLAMP_TO_EDGE), Nx && this.mj > 1 && (0 === Xx ? (Tx.texParameteri(ux, Tx.TEXTURE_COMPARE_FUNC, 515), Tx.texParameteri(ux, Tx.TEXTURE_COMPARE_MODE, Tx.NONE)) : (Tx.texParameteri(ux, Tx.TEXTURE_COMPARE_FUNC, Xx), Tx.texParameteri(ux, Tx.TEXTURE_COMPARE_MODE, Tx.COMPARE_REF_TO_TEXTURE))), (Ox || hx) && this._gl.generateMipmap(ux), this._bindTextureDirectly(ux, null), ax._useSRGBBuffer = Dx, ax.baseWidth = Px, ax.baseHeight = zx, ax.width = Px, ax.height = zx, ax.depth = Yx || Wx, ax.isReady = !0, ax.samples = ox, ax.generateMipMaps = Ox, ax.samplingMode = tx, ax.type = cx, ax.format = Sx, ax.label = rx, ax.comparisonFunction = Xx, this._internalTexturesCache.push(ax), ix) {
          let xx;
          if (xx = (0, fx.f)(ax.format) ? this._setupFramebufferDepthAttachments((0, fx.c)(ax.format), 19 !== ax.format, ax.width, ax.height, ox, ax.format, !0) : this._createRenderBuffer(ax.width, ax.height, ox, -1, this._getRGBABufferInternalSizedFormat(ax.type, ax.format, ax._useSRGBBuffer), -1), !xx) throw new Error("Unable to create render buffer");
          ax._autoMSAAManagement = !0;
          let Hx = ax._hardwareTexture;
          Hx || (Hx = ax._hardwareTexture = this._createHardwareTexture()), Hx.addMSAARenderBuffer(xx)
        }
        return ax
      }
      _getUseSRGBBuffer(xx, Hx) {
        return xx && this._caps.supportSRGBBuffers && (this.mj > 1 || Hx)
      }
      createTexture(xx, Hx, Ox, rx) {
        var Kx = this;
        let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Jx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          tx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Sx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Dx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          ox = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          ix = arguments.length > 11 ? arguments[11] : void 0,
          Xx = arguments.length > 12 ? arguments[12] : void 0,
          Ix = arguments.length > 13 ? arguments[13] : void 0,
          Nx = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(xx, Hx, Ox, rx, hx, cx, Jx, (function() {
          for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
          return Kx._prepareWebGLTexture(...Hx, Dx)
        }), ((xx, Hx, Ox, Kx, hx, cx) => {
          const Jx = this._gl,
            tx = Ox.width === xx && Ox.height === Hx;
          hx._creationFlags = Ix ?? 0;
          const Sx = this._getTexImageParametersForCreateTexture(hx.format, hx._useSRGBBuffer);
          if (tx) return Jx.texImage2D(Jx.TEXTURE_2D, 0, Sx.internalFormat, Sx.format, Sx.type, Ox), !1;
          const Dx = this._caps.maxTextureSize;
          if (Ox.width > Dx || Ox.height > Dx || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = xx, this._workingCanvas.height = Hx, this._workingContext.drawImage(Ox, 0, 0, Ox.width, Ox.height, 0, 0, xx, Hx), Jx.texImage2D(Jx.TEXTURE_2D, 0, Sx.internalFormat, Sx.format, Sx.type, this._workingCanvas), hx.width = xx, hx.height = Hx, !1);
          {
            const xx = new jx.c(this, 2);
            this._bindTextureDirectly(Jx.TEXTURE_2D, xx, !0), Jx.texImage2D(Jx.TEXTURE_2D, 0, Sx.internalFormat, Sx.format, Sx.type, Ox), this._rescaleTexture(xx, hx, rx, Sx.format, (() => {
              this._releaseTexture(xx), this._bindTextureDirectly(Jx.TEXTURE_2D, hx, !0), cx()
            }))
          }
          return !0
        }), tx, Sx, Dx, ox, ix, Xx, Nx)
      }
      _getTexImageParametersForCreateTexture(xx, Hx) {
        let Ox, rx;
        return 1 === this.mj ? (Ox = this._getInternalFormat(xx, Hx), rx = Ox) : (Ox = this._getInternalFormat(xx, !1), rx = this._getRGBABufferInternalSizedFormat(0, xx, Hx)), {
          internalFormat: rx,
          format: Ox,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(xx, Hx, Ox, rx, Kx) {}
      _unpackFlipY(xx) {
        this._unpackFlipYCached !== xx && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, xx ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = xx))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(xx) {
        return xx.isCube ? this._gl.TEXTURE_CUBE_MAP : xx.is3D ? this._gl.TEXTURE_3D : xx.is2DArray || xx.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = this._getTextureTarget(Hx),
          Kx = this._getSamplingParameters(xx, Hx.useMipMaps || Ox);
        this._setTextureParameterInteger(rx, this._gl.TEXTURE_MAG_FILTER, Kx.mag, Hx), this._setTextureParameterInteger(rx, this._gl.TEXTURE_MIN_FILTER, Kx.min), Ox && Kx.hasMipMaps && (Hx.generateMipMaps = !0, this._gl.generateMipmap(rx)), this._bindTextureDirectly(rx, null), Hx.samplingMode = xx
      }
      updateTextureDimensions(xx, Hx, Ox) {}
      updateTextureWrappingMode(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Kx = this._getTextureTarget(xx);
        null !== Hx && (this._setTextureParameterInteger(Kx, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Hx), xx), xx._cachedWrapU = Hx), null !== Ox && (this._setTextureParameterInteger(Kx, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Ox), xx), xx._cachedWrapV = Ox), (xx.is2DArray || xx.is3D) && null !== rx && (this._setTextureParameterInteger(Kx, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(rx), xx), xx._cachedWrapR = rx), this._bindTextureDirectly(Kx, null)
      }
      _uploadCompressedDataToTextureDirectly(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Jx = this._gl;
        let tx = Jx.TEXTURE_2D;
        if (xx.isCube && (tx = Jx.TEXTURE_CUBE_MAP_POSITIVE_X + hx), xx._useSRGBBuffer) switch (Hx) {
          case 37492:
          case 36196:
            this._caps.etc2 ? Hx = Jx.COMPRESSED_SRGB8_ETC2 : xx._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : xx._useSRGBBuffer = !1;
            break;
          case 36492:
            Hx = Jx.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            Hx = Jx.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? Hx = Jx.COMPRESSED_SRGB_S3TC_DXT1_EXT : xx._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? Hx = Jx.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : xx._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? Hx = Jx.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : xx._useSRGBBuffer = !1;
            break;
          default:
            xx._useSRGBBuffer = !1
        }
        if (xx.generateMipMaps) {
          const hx = xx._hardwareTexture;
          hx.memoryAllocated || (Jx.texStorage2D(xx.isCube ? Jx.TEXTURE_CUBE_MAP : Jx.TEXTURE_2D, Math.floor(Math.log2(Math.max(Ox, rx))) + 1, Hx, xx.width, xx.height), hx.memoryAllocated = !0), this._gl.compressedTexSubImage2D(tx, cx, 0, 0, Ox, rx, Hx, Kx)
        } else this._gl.compressedTexImage2D(tx, cx, Hx, Ox, rx, 0, Kx)
      }
      _uploadDataToTextureDirectly(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kx = arguments.length > 4 ? arguments[4] : void 0,
          hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const cx = this._gl,
          Jx = this._getWebGLTextureType(xx.type),
          tx = this._getInternalFormat(xx.format),
          Sx = void 0 === Kx ? this._getRGBABufferInternalSizedFormat(xx.type, xx.format, xx._useSRGBBuffer) : this._getInternalFormat(Kx, xx._useSRGBBuffer);
        this._unpackFlipY(xx.invertY);
        let Dx = cx.TEXTURE_2D;
        xx.isCube && (Dx = cx.TEXTURE_CUBE_MAP_POSITIVE_X + Ox);
        const ox = Math.round(Math.log(xx.width) * Math.LOG2E),
          ix = Math.round(Math.log(xx.height) * Math.LOG2E),
          Xx = hx ? xx.width : Math.pow(2, Math.max(ox - rx, 0)),
          Ix = hx ? xx.height : Math.pow(2, Math.max(ix - rx, 0));
        cx.texImage2D(Dx, rx, Sx, Xx, Ix, 0, tx, Jx, Hx)
      }
      updateTextureData(xx, Hx, Ox, rx, Kx, hx) {
        let cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          tx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Sx = this._gl,
          Dx = this._getWebGLTextureType(xx.type),
          ox = this._getInternalFormat(xx.format);
        this._unpackFlipY(xx.invertY);
        let ix = Sx.TEXTURE_2D,
          Xx = Sx.TEXTURE_2D;
        xx.isCube && (Xx = Sx.TEXTURE_CUBE_MAP_POSITIVE_X + cx, ix = Sx.TEXTURE_CUBE_MAP), this._bindTextureDirectly(ix, xx, !0), Sx.texSubImage2D(Xx, Jx, Ox, rx, Kx, hx, ox, Dx, Hx), tx && this._gl.generateMipmap(Xx), this._bindTextureDirectly(ix, null)
      }
      _uploadArrayBufferViewToTexture(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Kx = this._gl,
          hx = xx.isCube ? Kx.TEXTURE_CUBE_MAP : Kx.TEXTURE_2D;
        this._bindTextureDirectly(hx, xx, !0), this._uploadDataToTextureDirectly(xx, Hx, Ox, rx), this._bindTextureDirectly(hx, null, !0)
      }
      _prepareWebGLTextureContinuation(xx, Hx, Ox, rx, Kx) {
        const hx = this._gl;
        if (!hx) return;
        const cx = this._getSamplingParameters(Kx, !Ox);
        hx.texParameteri(hx.TEXTURE_2D, hx.TEXTURE_MAG_FILTER, cx.mag), hx.texParameteri(hx.TEXTURE_2D, hx.TEXTURE_MIN_FILTER, cx.min), Ox || rx || hx.generateMipmap(hx.TEXTURE_2D), this._bindTextureDirectly(hx.TEXTURE_2D, null), Hx && Hx.removePendingData(xx), xx.onLoadedObservable.notifyObservers(xx), xx.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
        const Dx = this.getCaps().maxTextureSize,
          ox = Math.min(Dx, this.needPOTTextures ? (0, Xx.e)(rx.width, Dx) : rx.width),
          ix = Math.min(Dx, this.needPOTTextures ? (0, Xx.e)(rx.height, Dx) : rx.height),
          Ix = this._gl;
        Ix && (xx._hardwareTexture ? (this._bindTextureDirectly(Ix.TEXTURE_2D, xx, !0), this._unpackFlipY(void 0 === Kx || !!Kx), xx.baseWidth = rx.width, xx.baseHeight = rx.height, xx.width = ox, xx.height = ix, xx.isReady = !0, xx.type = -1 !== xx.type ? xx.type : 0, xx.format = -1 !== xx.format ? xx.format : Sx ?? (".jpg" !== Hx || xx._useSRGBBuffer ? 5 : 4), Jx(ox, ix, rx, Hx, xx, (() => {
          this._prepareWebGLTextureContinuation(xx, Ox, hx, cx, tx)
        })) || this._prepareWebGLTextureContinuation(xx, Ox, hx, cx, tx)) : Ox && Ox.removePendingData(xx))
      }
      _getInternalFormatFromDepthTextureFormat(xx, Hx, Ox) {
        const rx = this._gl;
        if (!Hx) return rx.STENCIL_INDEX8;
        let Kx = Ox ? rx.DEPTH_STENCIL : rx.DEPTH_COMPONENT;
        return this.mj > 1 ? 15 === xx ? Kx = rx.DEPTH_COMPONENT16 : 16 === xx ? Kx = rx.DEPTH_COMPONENT24 : 17 === xx || 13 === xx ? Kx = Ox ? rx.DEPTH24_STENCIL8 : rx.DEPTH_COMPONENT24 : 14 === xx ? Kx = rx.DEPTH_COMPONENT32F : 18 === xx && (Kx = Ox ? rx.DEPTH32F_STENCIL8 : rx.DEPTH_COMPONENT32F) : Kx = rx.DEPTH_COMPONENT16, Kx
      }
      _getWebGLTextureTypeFromDepthTextureFormat(xx) {
        const Hx = this._gl;
        let Ox = Hx.UNSIGNED_INT;
        return 15 === xx ? Ox = Hx.UNSIGNED_SHORT : 17 === xx || 13 === xx ? Ox = Hx.UNSIGNED_INT_24_8 : 14 === xx ? Ox = Hx.FLOAT : 18 === xx ? Ox = Hx.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === xx && (Ox = Hx.UNSIGNED_BYTE), Ox
      }
      _setupFramebufferDepthAttachments(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          hx = arguments.length > 5 ? arguments[5] : void 0,
          cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Jx = this._gl;
        hx = hx ?? (xx ? 13 : 14);
        const tx = this._getInternalFormatFromDepthTextureFormat(hx, Hx, xx);
        return xx && Hx ? this._createRenderBuffer(Ox, rx, Kx, Jx.DEPTH_STENCIL, tx, cx ? -1 : Jx.DEPTH_STENCIL_ATTACHMENT) : Hx ? this._createRenderBuffer(Ox, rx, Kx, tx, tx, cx ? -1 : Jx.DEPTH_ATTACHMENT) : xx ? this._createRenderBuffer(Ox, rx, Kx, tx, tx, cx ? -1 : Jx.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(xx, Hx, Ox, rx, Kx, hx) {
        let cx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const Jx = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(Jx, xx, Hx, Ox, rx, Kx, hx, cx)
      }
      _updateRenderBuffer(xx, Hx, Ox, rx, Kx, hx, cx) {
        let Jx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const tx = this._gl;
        return tx.bindRenderbuffer(tx.RENDERBUFFER, xx), rx > 1 && tx.renderbufferStorageMultisample ? tx.renderbufferStorageMultisample(tx.RENDERBUFFER, rx, hx, Hx, Ox) : tx.renderbufferStorage(tx.RENDERBUFFER, Kx, Hx, Ox), -1 !== cx && tx.framebufferRenderbuffer(tx.FRAMEBUFFER, cx, tx.RENDERBUFFER, xx), Jx && tx.bindRenderbuffer(tx.RENDERBUFFER, null), xx
      }
      _releaseTexture(xx) {
        this._deleteTexture(xx._hardwareTexture), this.unbindAllTextures();
        const Hx = this._internalTexturesCache.indexOf(xx); - 1 !== Hx && this._internalTexturesCache.splice(Hx, 1), xx._lodTextureHigh && xx._lodTextureHigh.dispose(), xx._lodTextureMid && xx._lodTextureMid.dispose(), xx._lodTextureLow && xx._lodTextureLow.dispose(), xx._irradianceTexture && xx._irradianceTexture.dispose()
      }
      _deleteTexture(xx) {
        xx?.release()
      }
      _setProgram(xx) {
        this._currentProgram !== xx && ((0, Kx.p)(xx, this._gl), this._currentProgram = xx)
      }
      bindSamplers(xx) {
        const Hx = xx.getPipelineContext();
        this._setProgram(Hx.program);
        const Ox = xx.getSamplers();
        for (let rx = 0; rx < Ox.length; rx++) {
          const Hx = xx.getUniform(Ox[rx]);
          Hx && (this._boundUniforms[rx] = Hx)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kx = !1;
        const hx = Hx && Hx._associatedChannel > -1;
        Ox && hx && (this._activeChannel = Hx._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== Hx || rx) {
          if (this._activateCurrentTexture(), Hx && Hx.isMultiview) throw Jx.d.Error(["_bindTextureDirectly called with a multiview texture!", xx, Hx]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(xx, Hx?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = Hx, Hx && (Hx._associatedChannel = this._activeChannel)
        } else Ox && (Kx = !0, this._activateCurrentTexture());
        return hx && !Ox && this._bindSamplerUniformToChannel(Hx._associatedChannel, this._activeChannel), Kx
      }
      _bindTexture(xx, Hx, Ox) {
        if (void 0 === xx) return;
        Hx && (Hx._associatedChannel = xx), this._activeChannel = xx;
        const rx = Hx ? this._getTextureTarget(Hx) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(rx, Hx)
      }
      unbindAllTextures() {
        for (let xx = 0; xx < this._maxSimultaneousTextures; xx++) this._activeChannel = xx, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.mj > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(xx, Hx, Ox, rx) {
        void 0 !== xx && (Hx && (this._boundUniforms[xx] = Hx), this._setTexture(xx, Ox))
      }
      _bindSamplerUniformToChannel(xx, Hx) {
        const Ox = this._boundUniforms[xx];
        Ox && Ox._currentState !== Hx && (this._gl.uniform1i(Ox, Hx), Ox._currentState = Hx)
      }
      _getTextureWrapMode(xx) {
        switch (xx) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(xx, Hx) {
        let Ox, rx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Hx) return null != this._boundTexturesCache[xx] && (this._activeChannel = xx, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.mj > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (Hx.video) {
          this._activeChannel = xx;
          const Ox = Hx.getInternalTexture();
          Ox && (Ox._associatedChannel = xx), Hx.update()
        } else if (4 === Hx.delayLoadState) return Hx.delayLoad(), !1;
        Ox = Kx ? Hx.depthStencilTexture : Hx.isReady() ? Hx.getInternalTexture() : Hx.isCube ? this.emptyCubeTexture : Hx.is3D ? this.emptyTexture3D : Hx.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !rx && Ox && (Ox._associatedChannel = xx);
        let hx = !0;
        this._boundTexturesCache[xx] === Ox && (rx || this._bindSamplerUniformToChannel(Ox._associatedChannel, xx), hx = !1), this._activeChannel = xx;
        const cx = this._getTextureTarget(Ox);
        if (hx && this._bindTextureDirectly(cx, Ox, rx), Ox && !Ox.isMultiview) {
          if (Ox.isCube && Ox._cachedCoordinatesMode !== Hx.coordinatesMode) {
            Ox._cachedCoordinatesMode = Hx.coordinatesMode;
            const xx = 3 !== Hx.coordinatesMode && 5 !== Hx.coordinatesMode ? 1 : 0;
            Hx.wrapU = xx, Hx.wrapV = xx
          }
          Ox._cachedWrapU !== Hx.wrapU && (Ox._cachedWrapU = Hx.wrapU, this._setTextureParameterInteger(cx, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Hx.wrapU), Ox)), Ox._cachedWrapV !== Hx.wrapV && (Ox._cachedWrapV = Hx.wrapV, this._setTextureParameterInteger(cx, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Hx.wrapV), Ox)), Ox.is3D && Ox._cachedWrapR !== Hx.wrapR && (Ox._cachedWrapR = Hx.wrapR, this._setTextureParameterInteger(cx, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Hx.wrapR), Ox)), this._setAnisotropicLevel(cx, Ox, Hx.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(xx, Hx, Ox, rx) {
        if (void 0 !== xx && Hx) {
          this._textureUnits && this._textureUnits.length === Ox.length || (this._textureUnits = new Int32Array(Ox.length));
          for (let Hx = 0; Hx < Ox.length; Hx++) {
            const rx = Ox[Hx].getInternalTexture();
            rx ? (this._textureUnits[Hx] = xx + Hx, rx._associatedChannel = xx + Hx) : this._textureUnits[Hx] = -1
          }
          this._gl.uniform1iv(Hx, this._textureUnits);
          for (let xx = 0; xx < Ox.length; xx++) this._setTexture(this._textureUnits[xx], Ox[xx], !0)
        }
      }
      _setAnisotropicLevel(xx, Hx, Ox) {
        const rx = this._caps.textureAnisotropicFilterExtension;
        11 !== Hx.samplingMode && 3 !== Hx.samplingMode && 2 !== Hx.samplingMode && (Ox = 1), rx && Hx._cachedAnisotropicFilteringLevel !== Ox && (this._setTextureParameterFloat(xx, rx.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(Ox, this._caps.maxAnisotropy), Hx), Hx._cachedAnisotropicFilteringLevel = Ox)
      }
      _setTextureParameterFloat(xx, Hx, Ox, rx) {
        this._bindTextureDirectly(xx, rx, !0, !0), this._gl.texParameterf(xx, Hx, Ox)
      }
      _setTextureParameterInteger(xx, Hx, Ox, rx) {
        rx && this._bindTextureDirectly(xx, rx, !0, !0), this._gl.texParameteri(xx, Hx, Ox)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let xx = 0; xx < this._caps.maxVertexAttribs; xx++) this.disableAttributeByIndex(xx)
        } else
          for (let xx = 0, Hx = this._vertexAttribArraysEnabled.length; xx < Hx; xx++) xx >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[xx] || this.disableAttributeByIndex(xx)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, tx.g)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, Kx.x)(this._gl)
      }
      attachContextLostEvent(xx) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", xx, !1)
      }
      attachContextRestoredEvent(xx) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", xx, !1)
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
      _canRenderToFramebuffer(xx) {
        const Hx = this._gl;
        for (; Hx.getError() !== Hx.NO_ERROR;);
        let Ox = !0;
        const rx = Hx.createTexture();
        Hx.bindTexture(Hx.TEXTURE_2D, rx), Hx.texImage2D(Hx.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(xx), 1, 1, 0, Hx.RGBA, this._getWebGLTextureType(xx), null), Hx.texParameteri(Hx.TEXTURE_2D, Hx.TEXTURE_MIN_FILTER, Hx.NEAREST), Hx.texParameteri(Hx.TEXTURE_2D, Hx.TEXTURE_MAG_FILTER, Hx.NEAREST);
        const Kx = Hx.createFramebuffer();
        Hx.bindFramebuffer(Hx.FRAMEBUFFER, Kx), Hx.framebufferTexture2D(Hx.FRAMEBUFFER, Hx.COLOR_ATTACHMENT0, Hx.TEXTURE_2D, rx, 0);
        const hx = Hx.checkFramebufferStatus(Hx.FRAMEBUFFER);
        if (Ox = Ox && hx === Hx.FRAMEBUFFER_COMPLETE, Ox = Ox && Hx.getError() === Hx.NO_ERROR, Ox && (Hx.clear(Hx.COLOR_BUFFER_BIT), Ox = Ox && Hx.getError() === Hx.NO_ERROR), Ox) {
          Hx.bindFramebuffer(Hx.FRAMEBUFFER, null);
          const xx = Hx.RGBA,
            rx = Hx.UNSIGNED_BYTE,
            Kx = new Uint8Array(4);
          Hx.readPixels(0, 0, 1, 1, xx, rx, Kx), Ox = Ox && Hx.getError() === Hx.NO_ERROR
        }
        for (Hx.deleteTexture(rx), Hx.deleteFramebuffer(Kx), Hx.bindFramebuffer(Hx.FRAMEBUFFER, null); !Ox && Hx.getError() !== Hx.NO_ERROR;);
        return Ox
      }
      _getWebGLTextureType(xx) {
        if (1 === this._webGLVersion) {
          switch (xx) {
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
        switch (xx) {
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
      _getInternalFormat(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = Hx ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (xx) {
          case 0:
            Ox = this._gl.ALPHA;
            break;
          case 1:
            Ox = this._gl.LUMINANCE;
            break;
          case 2:
            Ox = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            Ox = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            Ox = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            Ox = Hx ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            Ox = Hx ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (xx) {
          case 8:
            Ox = this._gl.RED_INTEGER;
            break;
          case 9:
            Ox = this._gl.RG_INTEGER;
            break;
          case 10:
            Ox = this._gl.RGB_INTEGER;
            break;
          case 11:
            Ox = this._gl.RGBA_INTEGER
        }
        return Ox
      }
      _getRGBABufferInternalSizedFormat(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== Hx) switch (Hx) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return Ox ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (xx) {
          case 3:
            switch (Hx) {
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
            switch (Hx) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return Ox ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return Ox ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (Hx) {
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
            switch (Hx) {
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
            switch (Hx) {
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
            switch (Hx) {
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
            switch (Hx) {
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
            switch (Hx) {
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
            switch (Hx) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return Ox ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(xx, Hx, Ox, rx) {
        let Kx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const tx = Kx ? 4 : 3,
          Sx = Kx ? this._gl.RGBA : this._gl.RGB,
          Dx = Ox * rx * tx;
        if (cx) {
          if (cx.length < Dx) return Jx.d.Error(`Data buffer is too small to store the read pixels (${cx.length} should be more than ${Dx})`), Promise.resolve(cx)
        } else cx = new Uint8Array(Dx);
        return hx && this.flushFramebuffer(), this._gl.readPixels(xx, Hx, Ox, rx, Sx, this._gl.UNSIGNED_BYTE, cx), Promise.resolve(cx)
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
          const xx = hx.d._CreateCanvas(1, 1),
            Hx = xx.getContext("webgl") || xx.getContext("experimental-webgl");
          this._IsSupported = null != Hx && !!globalThis.WebGLRenderingContext
        } catch (xx) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const xx = hx.d._CreateCanvas(1, 1),
            Hx = xx.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || xx.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !Hx
        } catch (xx) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    Px._TempClearColorUint32 = new Uint32Array(4), Px._TempClearColorInt32 = new Int32Array(4), Px._TempClearColorFloat32 = new Float32Array(4), Px.ExceptionList = [{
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
    }], Px._ConcatenateShader = Nx.i, Px._IsSupported = null, Px._HasMajorPerformanceCaveat = null
  },
  42954: (xx, Hx, Ox) => {
    var rx;
    Ox.d(Hx, {
        e: () => Kx
      }),
      function(xx) {
        xx[xx.PointerMove = 0] = "PointerMove", xx[xx.PointerDown = 1] = "PointerDown", xx[xx.PointerUp = 2] = "PointerUp"
      }(rx || (rx = {}));
    class Kx {}
    Kx.DOM_DELTA_PIXEL = 0, Kx.DOM_DELTA_LINE = 1, Kx.DOM_DELTA_PAGE = 2
  },
  42949: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      d: () => hx,
      g: () => Kx
    });
    class rx {}
    rx.KEYDOWN = 1, rx.KEYUP = 2;
    class Kx {
      constructor(xx, Hx) {
        this.type = xx, this.event = Hx
      }
    }
    class hx extends Kx {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(xx) {
        this.skipOnKeyboardObservable = xx
      }
      constructor(xx, Hx) {
        super(xx, Hx), this.type = xx, this.event = Hx, this.skipOnKeyboardObservable = !1
      }
    }
  },
  42946: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      g: () => cx,
      k: () => Jx
    });
    var rx = Ox(39428);
    class Kx {}
    Kx.POINTERDOWN = 1, Kx.POINTERUP = 2, Kx.POINTERMOVE = 4, Kx.POINTERWHEEL = 8, Kx.POINTERPICK = 16, Kx.POINTERTAP = 32, Kx.POINTERDOUBLETAP = 64;
    class hx {
      constructor(xx, Hx) {
        this.type = xx, this.event = Hx
      }
    }
    class cx extends hx {
      constructor(xx, Hx, Ox, Kx) {
        super(xx, Hx), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new rx.m(Ox, Kx)
      }
    }
    class Jx extends hx {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(xx, Hx), this._pickInfo = Ox, this._inputManager = rx
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  42968: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx
    });
    class rx {
      static CompareLightsPriority(xx, Hx) {
        return xx.shadowEnabled !== Hx.shadowEnabled ? (Hx.shadowEnabled ? 1 : 0) - (xx.shadowEnabled ? 1 : 0) : Hx.renderPriority - xx.renderPriority
      }
    }
    rx.FALLOFF_DEFAULT = 0, rx.FALLOFF_PHYSICAL = 1, rx.FALLOFF_GLTF = 2, rx.FALLOFF_STANDARD = 3, rx.LIGHTMAP_DEFAULT = 0, rx.LIGHTMAP_SPECULAR = 1, rx.LIGHTMAP_SHADOWSONLY = 2, rx.INTENSITYMODE_AUTOMATIC = 0, rx.INTENSITYMODE_LUMINOUSPOWER = 1, rx.INTENSITYMODE_LUMINOUSINTENSITY = 2, rx.INTENSITYMODE_ILLUMINANCE = 3, rx.INTENSITYMODE_LUMINANCE = 4, rx.LIGHTTYPEID_POINTLIGHT = 0, rx.LIGHTTYPEID_DIRECTIONALLIGHT = 1, rx.LIGHTTYPEID_SPOTLIGHT = 2, rx.LIGHTTYPEID_HEMISPHERICLIGHT = 3, rx.LIGHTTYPEID_RECT_AREALIGHT = 4, rx.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  42540: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx, Kx = Ox(39463),
      hx = Ox(42548);
    ! function(xx) {
      xx[xx.Unknown = 0] = "Unknown", xx[xx.Url = 1] = "Url", xx[xx.Temp = 2] = "Temp", xx[xx.Raw = 3] = "Raw", xx[xx.Dynamic = 4] = "Dynamic", xx[xx.RenderTarget = 5] = "RenderTarget", xx[xx.MultiRenderTarget = 6] = "MultiRenderTarget", xx[xx.Cube = 7] = "Cube", xx[xx.CubeRaw = 8] = "CubeRaw", xx[xx.CubePrefiltered = 9] = "CubePrefiltered", xx[xx.Raw3D = 10] = "Raw3D", xx[xx.Raw2DArray = 11] = "Raw2DArray", xx[xx.DepthStencil = 12] = "DepthStencil", xx[xx.CubeRawRGBD = 13] = "CubeRawRGBD", xx[xx.Depth = 14] = "Depth", xx[xx.External = 15] = "External"
    }(rx || (rx = {}));
    class cx extends hx.e {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(xx) {
        this._useMipMaps = xx
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(xx) {
        this._uniqueId = xx
      }
      rj() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new Kx.c, this.onErrorObservable = new Kx.c, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = xx, this._source = Hx, this._uniqueId = cx._Counter++, Ox || (this._hardwareTexture = xx._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, xx, Hx, Ox), this.width = xx, this.height = Hx, this.depth = Ox, this.baseWidth = xx, this.baseHeight = Hx, this.baseDepth = Ox, this._size = xx * Hx * Ox
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const xx = this.onRebuildCallback(this),
            Hx = Hx => {
              Hx._swapAndDie(this, !1), this.isReady = xx.isReady
            };
          return void(xx.isAsync ? xx.proxy.then(Hx) : Hx(xx.proxy))
        }
        let xx;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(xx = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (xx => {
              xx._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (xx = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), xx._swapAndDie(this, !1), this._bufferViewArray)
              for (let xx = 0; xx < this._bufferViewArray.length; xx++) {
                const Hx = this._bufferViewArray[xx];
                Hx && this._engine.updateRawTexture(this, Hx, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, xx)
              }
            this.isReady = !0;
            break;
          case 10:
            xx = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), xx._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (xx = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), xx._swapAndDie(this, !1), this._bufferViewArray)
              for (let xx = 0; xx < this._bufferViewArray.length; xx++) {
                const Hx = this._bufferViewArray[xx];
                Hx && this._engine.updateRawTexture2DArray(this, Hx, this.format, this.invertY, this._compression, this.type, xx)
              }
            this.isReady = !0;
            break;
          case 4:
            xx = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), xx._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(xx = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              xx._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            xx = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), xx._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return xx = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (xx => {
              xx && xx._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(xx._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(xx._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), xx._hardwareTexture = this._hardwareTexture, xx._setUniqueId(cx._Counter++), Hx && (xx._isRGBD = this._isRGBD), this._lodTextureHigh && (xx._lodTextureHigh && xx._lodTextureHigh.dispose(), xx._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (xx._lodTextureMid && xx._lodTextureMid.dispose(), xx._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (xx._lodTextureLow && xx._lodTextureLow.dispose(), xx._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (xx._irradianceTexture && xx._irradianceTexture.dispose(), xx._irradianceTexture = this._irradianceTexture);
        const Ox = this._engine.getLoadedTexturesCache();
        let rx = Ox.indexOf(this); - 1 !== rx && Ox.splice(rx, 1), rx = Ox.indexOf(xx), -1 === rx && Ox.push(xx)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    cx._Counter = 0
  },
  42658: (xx, Hx, Ox) => {
    function rx(xx) {
      return 13 === xx || 14 === xx || 15 === xx || 16 === xx || 17 === xx || 18 === xx || 19 === xx
    }

    function Kx(xx) {
      return 8 === xx || 9 === xx || 10 === xx || 11 === xx
    }

    function hx(xx) {
      return 0 === xx || 5 === xx || 7 === xx || 11 === xx
    }

    function cx(xx) {
      return 13 === xx || 17 === xx || 18 === xx || 19 === xx
    }
    Ox.d(Hx, {
      c: () => cx,
      f: () => rx,
      h: () => Kx,
      k: () => hx
    })
  },
  42548: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx
    });
    class rx {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(xx) {
        this._cachedWrapU = xx
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(xx) {
        this._cachedWrapV = xx
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(xx) {
        this._cachedWrapR = xx
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(xx) {
        this._cachedAnisotropicFilteringLevel = xx
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(xx) {
        this._comparisonFunction = xx
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(xx) {
        this._useMipMaps = xx
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = xx, this._cachedWrapV = Hx, this._cachedWrapR = Ox, this._cachedAnisotropicFilteringLevel = rx, this.samplingMode = Kx, this._comparisonFunction = hx, this
      }
      compareSampler(xx) {
        return this._cachedWrapU === xx._cachedWrapU && this._cachedWrapV === xx._cachedWrapV && this._cachedWrapR === xx._cachedWrapR && this._cachedAnisotropicFilteringLevel === xx._cachedAnisotropicFilteringLevel && this.samplingMode === xx.samplingMode && this._comparisonFunction === xx._comparisonFunction && this._useMipMaps === xx._useMipMaps
      }
    }
  },
  42882: (xx, Hx, Ox) => {
    function rx(xx) {
      xx.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    Ox.d(Hx, {
      e: () => rx
    })
  },
  42639: (xx, Hx, Ox) => {
    function rx(xx) {
      return void 0 === xx.getPipelineContext
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  43078: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(42610);
    class Kx {
      static GetEffect(xx) {
        return void 0 === xx.getPipelineContext ? xx.effect : xx
      }
      constructor(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = xx.createDrawContext(), Hx && (this.materialContext = xx.createMaterialContext())
      }
      setEffect(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        Ox || this.effect === xx || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = xx, void 0 !== Hx && (this.defines = Hx), Ox && this.drawContext?.reset()
      }
      dispose() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const Hx = this.effect;
          xx ? Hx.dispose() : rx.c.SetImmediate((() => {
            Hx.rj().onEndFrameObservable.addOnce((() => {
              Hx.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  42573: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ox,
      d: () => Xx,
      e: () => Sx,
      f: () => Dx
    });
    var rx = Ox(42579),
      Kx = Ox(42581),
      hx = Ox(42569),
      cx = Ox(41066),
      Jx = Ox(42602),
      tx = Ox(42590);

    function Sx(xx, Hx) {
      return (0, Kx.y)(Hx).cachedPipelines[xx]
    }

    function Dx(xx) {
      const Hx = xx._name,
        Ox = xx.context;
      if (Hx && Ox) {
        const xx = (0, Kx.y)(Ox),
          rx = xx.cachedPipelines[Hx];
        rx?.dispose(), delete xx.cachedPipelines[Hx]
      }
    }

    function ox(xx, Hx, Ox, Kx, hx, cx, tx) {
      let Sx, Dx;
      const ox = (0, rx.g)() ? cx?.getHostDocument() : null;
      Sx = "string" === typeof Hx ? Hx : "string" === typeof Hx.vertexSource ? "source:" + Hx.vertexSource : "string" === typeof Hx.vertexElement ? ox?.getElementById(Hx.vertexElement) || Hx.vertexElement : Hx.vertex || Hx, Dx = "string" === typeof Hx ? Hx : "string" === typeof Hx.fragmentSource ? "source:" + Hx.fragmentSource : "string" === typeof Hx.fragmentElement ? ox?.getElementById(Hx.fragmentElement) || Hx.fragmentElement : Hx.fragment || Hx;
      const Xx = [void 0, void 0],
        Ix = () => {
          if (Xx[0] && Xx[1]) {
            const [rx, Sx] = Xx;
            (0, Jx.g)(xx), (0, Jx.j)(rx, xx, ((rx, Dx) => {
              tx && (tx._vertexSourceCodeBeforeMigration = Dx), Ox && (rx = Ox("vertex", rx)), xx.isFragment = !0, (0, Jx.j)(Sx, xx, ((cx, Sx) => {
                tx && (tx._fragmentSourceCodeBeforeMigration = Sx), Ox && (cx = Ox("fragment", cx));
                const Dx = (0, Jx.d)(rx, cx, xx);
                xx = null;
                const ox = function(xx, Hx, Ox, rx) {
                  if (Ox) {
                    return {
                      vertexSourceCode: (1 === rx ? "//" : "") + "#define SHADER_NAME vertex:" + (Ox.vertexElement || Ox.vertex || Ox.spectorName || Ox) + "\n" + xx,
                      fragmentSourceCode: (1 === rx ? "//" : "") + "#define SHADER_NAME fragment:" + (Ox.fragmentElement || Ox.fragment || Ox.spectorName || Ox) + "\n" + Hx
                    }
                  }
                  return {
                    vertexSourceCode: xx,
                    fragmentSourceCode: Hx
                  }
                }(Dx.vertexCode, Dx.fragmentCode, Hx, hx);
                Kx?.(ox.vertexSourceCode, ox.fragmentSourceCode)
              }), cx)
            }), cx)
          }
        };
      ix(Sx, "Vertex", "", (xx => {
        tx && (tx._rawVertexSourceCode = xx), Xx[0] = xx, Ix()
      }), hx), ix(Dx, "Fragment", "Pixel", (xx => {
        tx && (tx._rawFragmentSourceCode = xx), Xx[1] = xx, Ix()
      }), hx)
    }

    function ix(xx, Hx, Ox, Kx, cx, Jx) {
      if ("undefined" !== typeof HTMLElement && xx instanceof HTMLElement) {
        return void Kx((0, rx.c)(xx))
      }
      if ("source:" === xx.substring(0, 7)) return void Kx(xx.substring(7));
      if ("base64:" === xx.substring(0, 7)) {
        return void Kx(window.atob(xx.substring(7)))
      }
      const Sx = hx.d.GetShadersStore(cx);
      if (Sx[xx + Hx + "Shader"]) return void Kx(Sx[xx + Hx + "Shader"]);
      if (Ox && Sx[xx + Ox + "Shader"]) return void Kx(Sx[xx + Ox + "Shader"]);
      let Dx;
      if (Dx = "." === xx[0] || "/" === xx[0] || xx.indexOf("http") > -1 ? xx : hx.d.GetShadersRepository(cx) + xx, !(Jx = Jx || tx.o)) throw new Error("loadFileInjection is not defined");
      Jx(Dx + "." + Hx.toLowerCase() + ".fx", Kx)
    }
    const Xx = (xx, Hx, Ox, rx) => {
      try {
        const hx = xx.context ? (0, Kx.y)(xx.context) : null;
        hx && (hx.disableParallelShaderCompile = xx.disableParallelCompilation);
        const cx = xx.existingPipelineContext || Hx(xx.shaderProcessingContext);
        return cx._name = xx.name, xx.name && hx && (hx.cachedPipelines[xx.name] = cx), Ox(cx, xx.vertex, xx.fragment, !!xx.createAsRaw, "", "", xx.rebuildRebind, xx.defines, xx.transformFeedbackVaryings, "", (() => {
          rx(cx, (() => {
            xx.onRenderingStateCompiled?.(cx)
          }))
        })), cx
      } catch (hx) {
        throw cx.d.Error("Error compiling effect"), hx
      }
    }
  },
  42565: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx
    });
    var rx = Ox(39463),
      Kx = Ox(41066),
      hx = Ox(42569),
      cx = Ox(42573),
      Jx = Ox(42610);
    class tx {
      static get ShadersRepository() {
        return hx.d.ShadersRepository
      }
      static set ShadersRepository(xx) {
        hx.d.ShadersRepository = xx
      }
      get pM() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new rx.c), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(xx, Hx, Ox) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          hx = arguments.length > 4 ? arguments[4] : void 0,
          Jx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Sx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Dx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          ox = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          ix = arguments.length > 9 ? arguments[9] : void 0,
          Xx = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          Ix = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          jx = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new rx.c, this.onErrorObservable = new rx.c, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = xx, this._key = Xx;
        const Nx = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let Ax;
        if (Hx.attributes) {
          const xx = Hx;
          if (this._engine = Ox, this._attributesNames = xx.attributes, this._uniformsNames = xx.uniformsNames.concat(xx.samplers), this._samplerList = xx.samplers.slice(), this.defines = xx.defines, this.onError = xx.onError, this.onCompiled = xx.onCompiled, this._fallbacks = xx.fallbacks, this._indexParameters = xx.indexParameters, this._transformFeedbackVaryings = xx.transformFeedbackVaryings || null, this._multiTarget = !!xx.multiTarget, this._shaderLanguage = xx.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!xx.disableParallelShaderCompilation, xx.uniformBuffersNames) {
            this._uniformBuffersNamesList = xx.uniformBuffersNames.slice();
            for (let Hx = 0; Hx < xx.uniformBuffersNames.length; Hx++) this._uniformBuffersNames[xx.uniformBuffersNames[Hx]] = Hx
          }
          this._processFinalCode = xx.processFinalCode ?? null, this._processCodeAfterIncludes = xx.processCodeAfterIncludes ?? void 0, jx = xx.extraInitializationsAsync, Ax = xx.existingPipelineContext
        } else this._engine = hx, this.defines = null == Jx ? "" : Jx, this._uniformsNames = Ox.concat(Kx), this._samplerList = Kx ? Kx.slice() : [], this._attributesNames = Hx, this._uniformBuffersNamesList = [], this._shaderLanguage = Ix, this.onError = ox, this.onCompiled = Dx, this._indexParameters = ix, this._fallbacks = Sx;
        "WEBGL2" === this._engine.shaderPlatformName && (Ax = (0, cx.e)(Nx, this._engine._gl) ?? Ax), this._attributeLocationByName = {}, this.uniqueId = tx._UniqueIdSeed++, Ax ? (this._pipelineContext = Ax, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, jx).catch((xx => {
          const Hx = xx?.message ?? String(xx),
            Ox = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Hx}`);
          xx && "string" === typeof xx.stack && (Ox.stack = `${Ox.message}\nCaused by: ${xx.stack}`), this._processCompilationErrors(Ox)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.pM || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        rx && await rx(), this._processingContext = Ox || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const Kx = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: xx ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: hx.d.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: hx.d.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          hhx: this._engine.hhx,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, cx.c)(Kx, this.name, this._processFinalCode, ((xx, Ox) => {
          this._vertexSourceCode = xx, this._fragmentSourceCode = Ox, this._prepareEffect(Hx)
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
        return !!this._engine.pM || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      rj() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(xx) {
        return this._attributes[xx]
      }
      getAttributeLocationByName(xx) {
        return this._attributeLocationByName[xx]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(xx) {
        return this._uniformsNames.indexOf(xx)
      }
      getUniform(xx) {
        return this._uniforms[xx]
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
        return await new Promise((xx => {
          this.executeWhenCompiled(xx)
        }))
      }
      executeWhenCompiled(xx) {
        this.isReady() ? xx(this) : (this.onCompileObservable.add((Hx => {
          xx(Hx)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(xx) {
        (0, Jx.e)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (Hx => {
          this._processCompilationErrors(Hx, xx)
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
            hhx: this._engine.hhx,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(xx, Hx, Ox, rx) {
        this._isReady = !1, this._vertexSourceCodeOverride = xx, this._fragmentSourceCodeOverride = Hx, this.onError = (xx, Hx) => {
          rx && rx(Hx)
        }, this.onCompiled = () => {
          const xx = this.rj().scenes;
          if (xx)
            for (let Hx = 0; Hx < xx.length; Hx++) xx[Hx].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(Ox)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(xx) {
        if (this._pipelineContext = xx, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let Hx = 0; Hx < this._attributesNames.length; Hx++) {
            const xx = this._attributesNames[Hx];
            this._attributeLocationByName[xx] = this._attributes[Hx]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), tx.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = this._pipelineContext;
        this._isReady = !1;
        try {
          const Ox = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            rx = Ox ? null : this.defines,
            Kx = Ox ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            hx = Ox ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            Jx = this._engine;
          this._pipelineContext = (0, cx.d)({
            existingPipelineContext: xx ? Hx : null,
            vertex: Kx,
            fragment: hx,
            context: "WEBGL2" === Jx.shaderPlatformName || "WEBGL1" === Jx.shaderPlatformName ? Jx._gl : void 0,
            rebuildRebind: (xx, Hx, Ox, rx) => this._rebuildProgram(xx, Hx, Ox, rx),
            defines: rx,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: Ox,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: Ox => {
              Hx && !xx && this._engine._deletePipelineContext(Hx), Ox && this._onRenderingStateCompiled(Ox)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(Hx)
        } catch (Ox) {
          this._processCompilationErrors(Ox, Hx)
        }
      }
      _getShaderCodeAndErrorLine(xx, Hx, Ox) {
        const rx = Ox ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let Kx = null;
        if (Hx && xx) {
          const hx = Hx.match(rx);
          if (hx && 2 === hx.length) {
            const Hx = parseInt(hx[1]),
              rx = xx.split("\n", -1);
            rx.length >= Hx && (Kx = `Offending line [${Hx}] in ${Ox?"fragment":"vertex"} code: ${rx[Hx-1]}`)
          }
        }
        return [xx, Kx]
      }
      _processCompilationErrors(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof xx?.stack ? xx.stack : xx?.message ?? String(xx);
        const Ox = this._attributesNames,
          rx = this._fallbacks;
        if (Kx.d.Error("Unable to compile effect:"), Kx.d.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), Kx.d.Error(`Attributes: ${Ox.join(" ")}`), Kx.d.Error("Defines:\n" + this.defines), tx.LogShaderCodeOnCompilationError) {
          let xx, Hx = null,
            Ox = null;
          this._pipelineContext?._getVertexShaderCode() && ([xx, Hx] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), xx && (Kx.d.Error("Vertex code:"), Kx.d.Error(xx))), this._pipelineContext?._getFragmentShaderCode() && ([xx, Ox] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), xx && (Kx.d.Error("Fragment code:"), Kx.d.Error(xx))), Hx && Kx.d.Error(Hx), Ox && Kx.d.Error(Ox)
        }
        Kx.d.Error("Error: " + this._compilationError);
        const hx = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        Hx && (this._pipelineContext = Hx, this._isReady = !0, hx()), rx ? (this._pipelineContext = null, rx.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, Kx.d.Error("Trying next fallback."), this.defines = rx.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, hx(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, Hx || hx())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(xx, Hx) {
        this._engine._bindTexture(this._samplers[xx], Hx, xx)
      }
      setTexture(xx, Hx) {
        this._engine.setTexture(this._samplers[xx], this._uniforms[xx], Hx, xx)
      }
      setTextureArray(xx, Hx) {
        const Ox = xx + "Ex";
        if (-1 === this._samplerList.indexOf(Ox + "0")) {
          const rx = this._samplerList.indexOf(xx);
          for (let xx = 1; xx < Hx.length; xx++) {
            const Hx = Ox + (xx - 1).toString();
            this._samplerList.splice(rx + xx, 0, Hx)
          }
          let Kx = 0;
          for (const xx of this._samplerList) this._samplers[xx] = Kx, Kx += 1
        }
        this._engine.setTextureArray(this._samplers[xx], this._uniforms[xx], Hx, xx)
      }
      bindUniformBuffer(xx, Hx) {
        const Ox = this._uniformBuffersNames[Hx];
        void 0 === Ox || tx._BaseCache[Ox] === xx && this._engine._features.useUBOBindingCache || (tx._BaseCache[Ox] = xx, this._engine.bindUniformBufferBase(xx, Ox, Hx))
      }
      bindUniformBlock(xx, Hx) {
        this._engine.bindUniformBlock(this._pipelineContext, xx, Hx)
      }
      setInt(xx, Hx) {
        return this._pipelineContext.setInt(xx, Hx), this
      }
      setInt2(xx, Hx, Ox) {
        return this._pipelineContext.setInt2(xx, Hx, Ox), this
      }
      setInt3(xx, Hx, Ox, rx) {
        return this._pipelineContext.setInt3(xx, Hx, Ox, rx), this
      }
      setInt4(xx, Hx, Ox, rx, Kx) {
        return this._pipelineContext.setInt4(xx, Hx, Ox, rx, Kx), this
      }
      setIntArray(xx, Hx) {
        return this._pipelineContext.setIntArray(xx, Hx), this
      }
      setIntArray2(xx, Hx) {
        return this._pipelineContext.setIntArray2(xx, Hx), this
      }
      setIntArray3(xx, Hx) {
        return this._pipelineContext.setIntArray3(xx, Hx), this
      }
      setIntArray4(xx, Hx) {
        return this._pipelineContext.setIntArray4(xx, Hx), this
      }
      setUInt(xx, Hx) {
        return this._pipelineContext.setUInt(xx, Hx), this
      }
      setUInt2(xx, Hx, Ox) {
        return this._pipelineContext.setUInt2(xx, Hx, Ox), this
      }
      setUInt3(xx, Hx, Ox, rx) {
        return this._pipelineContext.setUInt3(xx, Hx, Ox, rx), this
      }
      setUInt4(xx, Hx, Ox, rx, Kx) {
        return this._pipelineContext.setUInt4(xx, Hx, Ox, rx, Kx), this
      }
      setUIntArray(xx, Hx) {
        return this._pipelineContext.setUIntArray(xx, Hx), this
      }
      setUIntArray2(xx, Hx) {
        return this._pipelineContext.setUIntArray2(xx, Hx), this
      }
      setUIntArray3(xx, Hx) {
        return this._pipelineContext.setUIntArray3(xx, Hx), this
      }
      setUIntArray4(xx, Hx) {
        return this._pipelineContext.setUIntArray4(xx, Hx), this
      }
      setFloatArray(xx, Hx) {
        return this._pipelineContext.setArray(xx, Hx), this
      }
      setFloatArray2(xx, Hx) {
        return this._pipelineContext.setArray2(xx, Hx), this
      }
      setFloatArray3(xx, Hx) {
        return this._pipelineContext.setArray3(xx, Hx), this
      }
      setFloatArray4(xx, Hx) {
        return this._pipelineContext.setArray4(xx, Hx), this
      }
      setArray(xx, Hx) {
        return this._pipelineContext.setArray(xx, Hx), this
      }
      setArray2(xx, Hx) {
        return this._pipelineContext.setArray2(xx, Hx), this
      }
      setArray3(xx, Hx) {
        return this._pipelineContext.setArray3(xx, Hx), this
      }
      setArray4(xx, Hx) {
        return this._pipelineContext.setArray4(xx, Hx), this
      }
      setMatrices(xx, Hx) {
        return this._pipelineContext.setMatrices(xx, Hx), this
      }
      setMatrix(xx, Hx) {
        return this._pipelineContext.setMatrix(xx, Hx), this
      }
      setMatrix3x3(xx, Hx) {
        return this._pipelineContext.setMatrix3x3(xx, Hx), this
      }
      setMatrix2x2(xx, Hx) {
        return this._pipelineContext.setMatrix2x2(xx, Hx), this
      }
      setFloat(xx, Hx) {
        return this._pipelineContext.setFloat(xx, Hx), this
      }
      setBool(xx, Hx) {
        return this._pipelineContext.setInt(xx, Hx ? 1 : 0), this
      }
      setVector2(xx, Hx) {
        return this._pipelineContext.setVector2(xx, Hx), this
      }
      setFloat2(xx, Hx, Ox) {
        return this._pipelineContext.setFloat2(xx, Hx, Ox), this
      }
      setVector3(xx, Hx) {
        return this._pipelineContext.setVector3(xx, Hx), this
      }
      setFloat3(xx, Hx, Ox, rx) {
        return this._pipelineContext.setFloat3(xx, Hx, Ox, rx), this
      }
      setVector4(xx, Hx) {
        return this._pipelineContext.setVector4(xx, Hx), this
      }
      setQuaternion(xx, Hx) {
        return this._pipelineContext.setQuaternion(xx, Hx), this
      }
      setFloat4(xx, Hx, Ox, rx, Kx) {
        return this._pipelineContext.setFloat4(xx, Hx, Ox, rx, Kx), this
      }
      setColor3(xx, Hx) {
        return this._pipelineContext.setColor3(xx, Hx), this
      }
      setColor4(xx, Hx, Ox) {
        return this._pipelineContext.setColor4(xx, Hx, Ox), this
      }
      setDirectColor4(xx, Hx) {
        return this._pipelineContext.setDirectColor4(xx, Hx), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (tx.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, cx.f)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        Hx && (hx.d.GetShadersStore(rx)[`${xx}PixelShader`] = Hx), Ox && (hx.d.GetShadersStore(rx)[`${xx}VertexShader`] = Ox)
      }
      static ResetCache() {
        tx._BaseCache = {}
      }
    }
    tx.LogShaderCodeOnCompilationError = !0, tx.PersistentMode = !1, tx.AutomaticallyClearCodeCache = !1, tx._UniqueIdSeed = 0, tx._BaseCache = {}, tx.ShadersStore = hx.d.ShadersStore, tx.IncludesShadersStore = hx.d.IncludesShadersStore
  },
  42921: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Dx,
      h: () => Wx,
      l: () => zx
    });
    var rx = Ox(42565),
      Kx = Ox(39428),
      hx = Ox(39475),
      cx = Ox(42898);
    const Jx = new Kx.b,
      tx = new Kx.b,
      Sx = new Kx.b,
      Dx = {
        qL: () => {},
        eyeAtCamera: !0
      };

    function ox(xx, Hx, Ox) {
      const rx = Ox.Jhx(),
        Kx = Hx.Jhx();
      for (let hx = 0; hx < 16; hx++) rx[hx] = Kx[hx];
      return rx[12] -= xx.x, rx[13] -= xx.y, rx[14] -= xx.z, Ox.markAsUpdated(), Ox
    }

    function ix(xx, Hx, Ox) {
      return (0, hx.g)(Hx, tx), ox(xx, tx, Sx), (0, hx.g)(Sx, Ox), Ox
    }

    function Xx(xx, Hx, Ox) {
      if (!Dx.eyeAtCamera) return ix(xx, Hx, Ox);
      const rx = Ox.Jhx(),
        Kx = Hx.Jhx();
      for (let hx = 0; hx < 16; hx++) rx[hx] = Kx[hx];
      return rx[12] = 0, rx[13] = 0, rx[14] = 0, Ox.markAsUpdated(), Ox
    }

    function Ix(xx, Hx, Ox, rx) {
      return (0, hx.o)(Xx(xx, Hx, rx), Ox, rx), rx
    }

    function jx(xx, Hx, Ox, rx) {
      return (0, hx.g)(Ox, tx), (0, hx.o)(Hx, tx, Sx), ox(xx, Sx, tx), Xx(xx, Ox, Sx), (0, hx.o)(tx, Sx, rx), rx
    }

    function Nx(xx, Hx, Ox, rx, Kx, cx) {
      return (0, hx.g)(Ox, tx), (0, hx.o)(Hx, tx, Sx), ox(xx, Sx, tx), Ix(xx, rx, Kx, Sx), (0, hx.o)(tx, Sx, cx), cx
    }

    function Ax(xx, Hx) {
      const Ox = Dx.qL();
      if (!Ox || Jx === Hx) return Hx;
      Jx.updateFlag = Hx.updateFlag;
      const rx = Ox.floatingOriginOffset;
      switch (xx) {
        case "world":
          return ox(rx, Hx, Jx);
        case "view":
          return Xx(rx, Hx, Jx);
        case "worldView":
          return jx(rx, Hx, Ox.getViewMatrix(), Jx);
        case "viewProjection":
          return Ix(rx, Ox.getViewMatrix(), Ox.getProjectionMatrix(), Jx);
        case "worldViewProjection":
          return Nx(rx, Hx, Ox.getTransformMatrix(), Ox.getViewMatrix(), Ox.getProjectionMatrix(), Jx);
        default:
          if (xx.startsWith("u_")) {
            const Kx = xx.toLowerCase();
            if (Kx.startsWith("u_worldviewprojection")) return Nx(rx, Hx, Ox.getTransformMatrix(), Ox.getViewMatrix(), Ox.getProjectionMatrix(), Jx);
            if (Kx.startsWith("u_viewprojection")) return Ix(rx, Ox.getViewMatrix(), Ox.getProjectionMatrix(), Jx);
            if (Kx.startsWith("u_worldview")) return jx(rx, Hx, Ox.getViewMatrix(), Jx);
            if (Kx.startsWith("u_world")) return ox(rx, Hx, Jx);
            if (Kx.startsWith("u_view")) return Xx(rx, Hx, Jx)
          }
          return Hx
      }
    }
    const fx = cx.c,
      Tx = rx.e,
      ax = fx.prototype._updateMatrixForUniform,
      Px = rx.e.prototype.setMatrix;

    function zx() {
      rx.e.prototype.setMatrix = Px, Tx._setMatrixOverride = void 0, fx.prototype._updateMatrixForUniform = ax, fx.prototype._updateMatrixForUniformOverride = void 0
    }

    function Wx() {
      Tx.prototype._setMatrixOverride = Px, Tx.prototype.setMatrix = function(xx, Hx) {
        return this._setMatrixOverride(xx, Ax(xx, Hx)), this
      }, fx.prototype._updateMatrixForUniformOverride = ax, fx.prototype._updateMatrixForUniform = function(xx, Hx) {
        this._updateMatrixForUniformOverride(xx, Ax(xx, Hx))
      }
    }
  },
  42889: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      e: () => Kx
    });
    var rx = Ox(42882);

    function Kx(xx, Hx) {
      Hx.WHITEBALANCE && xx.push("whiteBalanceMatrix"), Hx.EXPOSURE && xx.push("exposureLinear"), Hx.CONTRAST && xx.push("contrast"), Hx.COLORGRADING && xx.push("colorTransformSettings"), (Hx.VIGNETTE || Hx.DITHER) && xx.push("vInverseScreenSize"), Hx.VIGNETTE && (xx.push("vignetteSettings1"), xx.push("vignetteSettings2")), Hx.COLORCURVES && (0, rx.e)(xx), Hx.DITHER && xx.push("ditherIntensity")
    }

    function hx(xx, Hx) {
      Hx.COLORGRADING && xx.push("txColorTransform")
    }
  },
  42876: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Gx,
      f: () => Qx
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(39463),
      cx = Ox(39555),
      Jx = Ox(39472),
      tx = Ox(39428);
    const Sx = [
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
      Dx = 1e6 / Sx[Sx.length - 1][0],
      ox = 150;

    function ix(xx, Hx) {
      const Ox = Number.isNaN(xx) ? Dx : Math.max(xx, Dx),
        rx = (0, Jx.Clamp)(1e6 / Ox, Sx[0][0], Sx[Sx.length - 1][0]);
      let Kx = 0,
        hx = Sx.length - 1;
      for (; hx - Kx > 1;) {
        const xx = Kx + hx >> 1;
        Sx[xx][0] <= rx ? Kx = xx : hx = xx
      }
      const cx = Kx,
        [ix, Xx, Ix, jx] = Sx[cx],
        [Nx, Ax, fx, Tx] = Sx[cx + 1],
        ax = (rx - ix) / (Nx - ix),
        Px = tx.m.Lerp(new tx.m(Xx, Ix), new tx.m(Ax, fx), ax),
        zx = tx.m.Normalize(new tx.m(1, jx)),
        Wx = tx.m.Normalize(new tx.m(1, Tx)),
        Yx = tx.m.Normalize(tx.m.Lerp(zx, Wx, ax)),
        Fx = (0, Jx.Clamp)(Hx, -150, ox);
      Px.htx(Yx.scale(Fx / 3e3));
      const ux = 2 * Px.x - 8 * Px.y + 4,
        dx = 3 * Px.x / ux,
        Gx = 2 * Px.y / ux;
      return new tx.n(dx / Gx, 1, (1 - dx - Gx) / Gx)
    }
    const Xx = tx.b.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      Ix = tx.b.Invert(Xx);

    function jx(xx, Hx) {
      const Ox = Hx > 0 ? xx / Hx : 10;
      return (0, Jx.Clamp)(Ox, .1, 10)
    }

    function Nx(xx, Hx) {
      const Ox = tx.n.TransformNormal(xx, Xx),
        rx = tx.n.TransformNormal(Hx, Xx),
        Kx = tx.b.FromArray([jx(rx.x, Ox.x), 0, 0, 0, 0, jx(rx.y, Ox.y), 0, 0, 0, 0, jx(rx.z, Ox.z), 0, 0, 0, 0, 1]);
      return Xx.multiply(Kx).multiply(Ix)
    }
    const Ax = new tx.n(.95047, 1, 1.08883),
      fx = tx.b.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Nx(Ax, ix(6500, 0))),
      Tx = tx.b.Invert(fx),
      ax = tx.n.TransformNormal(new tx.n(1, 1, 1), fx);
    var Px = Ox(42758),
      zx = Ox(42882);
    let Wx = (() => {
      var xx;
      let Hx, Ox, hx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx = [],
        Ax = [],
        fx = [],
        Tx = [],
        ax = [],
        Wx = [],
        Yx = [],
        Fx = [],
        ux = [],
        dx = [],
        Gx = [],
        bx = [],
        Mx = [],
        Qx = [],
        mx = [],
        sx = [],
        nx = [],
        lx = [],
        ex = [],
        px = [],
        Ex = [],
        Rx = [],
        Ux = [],
        qx = [];
      return xx = class {
        constructor() {
          this._dirty = !0, this._tempColor = new cx.g(0, 0, 0, 0), this._globalCurve = new cx.g(0, 0, 0, 0), this._highlightsCurve = new cx.g(0, 0, 0, 0), this._midtonesCurve = new cx.g(0, 0, 0, 0), this._shadowsCurve = new cx.g(0, 0, 0, 0), this._positiveCurve = new cx.g(0, 0, 0, 0), this._negativeCurve = new cx.g(0, 0, 0, 0), this._globalHue = (0, rx.k)(this, Nx, 30), this._globalDensity = ((0, rx.k)(this, Ax), (0, rx.k)(this, fx, 0)), this._globalSaturation = ((0, rx.k)(this, Tx), (0, rx.k)(this, ax, 0)), this._globalExposure = ((0, rx.k)(this, Wx), (0, rx.k)(this, Yx, 0)), this._highlightsHue = ((0, rx.k)(this, Fx), (0, rx.k)(this, ux, 30)), this._highlightsDensity = ((0, rx.k)(this, dx), (0, rx.k)(this, Gx, 0)), this._highlightsSaturation = ((0, rx.k)(this, bx), (0, rx.k)(this, Mx, 0)), this._highlightsExposure = ((0, rx.k)(this, Qx), (0, rx.k)(this, mx, 0)), this._midtonesHue = ((0, rx.k)(this, sx), (0, rx.k)(this, nx, 30)), this._midtonesDensity = ((0, rx.k)(this, lx), (0, rx.k)(this, ex, 0)), this._midtonesSaturation = ((0, rx.k)(this, px), (0, rx.k)(this, Ex, 0)), this._midtonesExposure = ((0, rx.k)(this, Rx), (0, rx.k)(this, Ux, 0)), this._shadowsHue = ((0, rx.k)(this, qx), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(xx) {
          this._globalHue = xx, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(xx) {
          this._globalDensity = xx, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(xx) {
          this._globalSaturation = xx, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(xx) {
          this._globalExposure = xx, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(xx) {
          this._highlightsHue = xx, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(xx) {
          this._highlightsDensity = xx, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(xx) {
          this._highlightsSaturation = xx, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(xx) {
          this._highlightsExposure = xx, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(xx) {
          this._midtonesHue = xx, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(xx) {
          this._midtonesDensity = xx, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(xx) {
          this._midtonesSaturation = xx, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(xx) {
          this._midtonesExposure = xx, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(xx) {
          this._shadowsHue = xx, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(xx) {
          this._shadowsDensity = xx, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(xx) {
          this._shadowsSaturation = xx, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(xx) {
          this._shadowsExposure = xx, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(Hx, Ox, rx, Kx, hx) {
          null != Hx && (Hx = xx._Clamp(Hx, 0, 360), Ox = xx._Clamp(Ox, -100, 100), rx = xx._Clamp(rx, -100, 100), Kx = xx._Clamp(Kx, -100, 100), Ox = xx._ApplyColorGradingSliderNonlinear(Ox), Ox *= .5, Kx = xx._ApplyColorGradingSliderNonlinear(Kx), Ox < 0 && (Ox *= -1, Hx = (Hx + 180) % 360), xx._FromHSBToRef(Hx, Ox, 50 + .25 * Kx, hx), hx.scaleToRef(2, hx), hx.a = 1 + .01 * rx)
        }
        static _ApplyColorGradingSliderNonlinear(xx) {
          xx /= 100;
          let Hx = Math.abs(xx);
          return Hx = Math.pow(Hx, 2), xx < 0 && (Hx *= -1), Hx *= 100, Hx
        }
        static _FromHSBToRef(Hx, Ox, rx, Kx) {
          let hx = xx._Clamp(Hx, 0, 360);
          const cx = xx._Clamp(Ox / 100, 0, 1),
            Jx = xx._Clamp(rx / 100, 0, 1);
          if (0 === cx) Kx.r = Jx, Kx.g = Jx, Kx.b = Jx;
          else {
            hx /= 60;
            const xx = Math.floor(hx),
              Hx = hx - xx,
              Ox = Jx * (1 - cx),
              rx = Jx * (1 - cx * Hx),
              tx = Jx * (1 - cx * (1 - Hx));
            switch (xx) {
              case 0:
                Kx.r = Jx, Kx.g = tx, Kx.b = Ox;
                break;
              case 1:
                Kx.r = rx, Kx.g = Jx, Kx.b = Ox;
                break;
              case 2:
                Kx.r = Ox, Kx.g = Jx, Kx.b = tx;
                break;
              case 3:
                Kx.r = Ox, Kx.g = rx, Kx.b = Jx;
                break;
              case 4:
                Kx.r = tx, Kx.g = Ox, Kx.b = Jx;
                break;
              default:
                Kx.r = Jx, Kx.g = Ox, Kx.b = rx
            }
          }
          Kx.a = 1
        }
        static _Clamp(xx, Hx, Ox) {
          return Math.min(Math.max(xx, Hx), Ox)
        }
        clone() {
          return Px.c.Clone((() => new xx), this)
        }
        serialize() {
          return Px.c.Serialize(this)
        }
        _bind(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), xx && (xx.setFloat4(Hx, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), xx.setFloat4(Ox, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), xx.setFloat4(rx, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const cx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], hx = [(0, Kx.L)()], Jx = [(0, Kx.L)()], tx = [(0, Kx.L)()], Sx = [(0, Kx.L)()], Dx = [(0, Kx.L)()], ox = [(0, Kx.L)()], ix = [(0, Kx.L)()], Xx = [(0, Kx.L)()], Ix = [(0, Kx.L)()], jx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: xx => "_globalHue" in xx,
            get: xx => xx._globalHue,
            set: (xx, Hx) => {
              xx._globalHue = Hx
            }
          },
          metadata: cx
        }, Nx, Ax), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "_globalDensity" in xx,
            get: xx => xx._globalDensity,
            set: (xx, Hx) => {
              xx._globalDensity = Hx
            }
          },
          metadata: cx
        }, fx, Tx), (0, rx.h)(null, null, hx, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: xx => "_globalSaturation" in xx,
            get: xx => xx._globalSaturation,
            set: (xx, Hx) => {
              xx._globalSaturation = Hx
            }
          },
          metadata: cx
        }, ax, Wx), (0, rx.h)(null, null, Jx, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: xx => "_globalExposure" in xx,
            get: xx => xx._globalExposure,
            set: (xx, Hx) => {
              xx._globalExposure = Hx
            }
          },
          metadata: cx
        }, Yx, Fx), (0, rx.h)(null, null, tx, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: xx => "_highlightsHue" in xx,
            get: xx => xx._highlightsHue,
            set: (xx, Hx) => {
              xx._highlightsHue = Hx
            }
          },
          metadata: cx
        }, ux, dx), (0, rx.h)(null, null, Sx, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "_highlightsDensity" in xx,
            get: xx => xx._highlightsDensity,
            set: (xx, Hx) => {
              xx._highlightsDensity = Hx
            }
          },
          metadata: cx
        }, Gx, bx), (0, rx.h)(null, null, Dx, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: xx => "_highlightsSaturation" in xx,
            get: xx => xx._highlightsSaturation,
            set: (xx, Hx) => {
              xx._highlightsSaturation = Hx
            }
          },
          metadata: cx
        }, Mx, Qx), (0, rx.h)(null, null, ox, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: xx => "_highlightsExposure" in xx,
            get: xx => xx._highlightsExposure,
            set: (xx, Hx) => {
              xx._highlightsExposure = Hx
            }
          },
          metadata: cx
        }, mx, sx), (0, rx.h)(null, null, ix, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: xx => "_midtonesHue" in xx,
            get: xx => xx._midtonesHue,
            set: (xx, Hx) => {
              xx._midtonesHue = Hx
            }
          },
          metadata: cx
        }, nx, lx), (0, rx.h)(null, null, Xx, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "_midtonesDensity" in xx,
            get: xx => xx._midtonesDensity,
            set: (xx, Hx) => {
              xx._midtonesDensity = Hx
            }
          },
          metadata: cx
        }, ex, px), (0, rx.h)(null, null, Ix, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: xx => "_midtonesSaturation" in xx,
            get: xx => xx._midtonesSaturation,
            set: (xx, Hx) => {
              xx._midtonesSaturation = Hx
            }
          },
          metadata: cx
        }, Ex, Rx), (0, rx.h)(null, null, jx, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: xx => "_midtonesExposure" in xx,
            get: xx => xx._midtonesExposure,
            set: (xx, Hx) => {
              xx._midtonesExposure = Hx
            }
          },
          metadata: cx
        }, Ux, qx), cx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cx
        })
      })(), xx.PrepareUniforms = zx.e, xx
    })();

    function Yx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      xx._bind(Hx, Ox, rx, Kx)
    }
    var Fx = Ox(42651),
      ux = Ox(42889),
      dx = Ox(39478);
    let Gx = (() => {
        var xx;
        let Hx, Ox, Sx, Xx, Ix, jx, Ax, zx, dx, Gx, bx, Mx, Qx, mx, sx, nx, lx, ex, px, Ex, Rx, Ux, qx, Lx, Vx, wx, Bx, Zx, gx = [],
          Cx = [],
          kx = [],
          yx = [],
          vx = [],
          xH = [],
          HH = [],
          OH = [],
          rH = [],
          KH = [],
          hH = [],
          cH = [],
          JH = [],
          tH = [],
          SH = [],
          DH = [],
          oH = [],
          iH = [],
          XH = [],
          IH = [],
          jH = [],
          NH = [],
          AH = [],
          fH = [],
          TH = [],
          aH = [],
          PH = [],
          zH = [],
          WH = [],
          YH = [],
          FH = [],
          uH = [],
          dH = [],
          GH = [],
          bH = [],
          MH = [],
          QH = [],
          mH = [],
          sH = [],
          nH = [],
          lH = [],
          eH = [],
          pH = [],
          EH = [],
          RH = [],
          UH = [],
          qH = [],
          LH = [],
          VH = [],
          wH = [],
          BH = [],
          ZH = [],
          gH = [],
          CH = [],
          kH = [],
          yH = [];
        return xx = class {
          constructor() {
            this.colorCurves = (0, rx.k)(this, gx, new Wx), this._colorCurvesEnabled = ((0, rx.k)(this, Cx), (0, rx.k)(this, kx, !1)), this._colorGradingTexture = ((0, rx.k)(this, yx), (0, rx.k)(this, vx, void 0)), this._colorGradingEnabled = ((0, rx.k)(this, xH), (0, rx.k)(this, HH, !1)), this._colorGradingWithGreenDepth = ((0, rx.k)(this, OH), (0, rx.k)(this, rH, !0)), this._colorGradingBGR = ((0, rx.k)(this, KH), (0, rx.k)(this, hH, !0)), this._exposure = ((0, rx.k)(this, cH), (0, rx.k)(this, JH, 1)), this._toneMappingEnabled = ((0, rx.k)(this, tH), (0, rx.k)(this, SH, !1)), this._toneMappingType = ((0, rx.k)(this, DH), (0, rx.k)(this, oH, xx.TONEMAPPING_STANDARD)), this._contrast = ((0, rx.k)(this, iH), (0, rx.k)(this, XH, 1)), this._whiteBalanceEnabled = ((0, rx.k)(this, IH), (0, rx.k)(this, jH, !1)), this._temperature = ((0, rx.k)(this, NH), (0, rx.k)(this, AH, 6500)), this._tint = ((0, rx.k)(this, fH), (0, rx.k)(this, TH, 0)), this._whiteBalanceMatrix = ((0, rx.k)(this, aH), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, rx.k)(this, PH, 0), this.vignetteCenterX = ((0, rx.k)(this, zH), (0, rx.k)(this, WH, 0)), this.vignetteCenterY = ((0, rx.k)(this, YH), (0, rx.k)(this, FH, 0)), this.vignetteWeight = ((0, rx.k)(this, uH), (0, rx.k)(this, dH, 1.5)), this.vignetteColor = ((0, rx.k)(this, GH), (0, rx.k)(this, bH, new cx.g(0, 0, 0, 0))), this.vignetteCameraFov = ((0, rx.k)(this, MH), (0, rx.k)(this, QH, .5)), this._vignetteBlendMode = ((0, rx.k)(this, mH), (0, rx.k)(this, sH, xx.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, rx.k)(this, nH), (0, rx.k)(this, lH, !1)), this._ditheringEnabled = ((0, rx.k)(this, eH), (0, rx.k)(this, pH, !1)), this._ditheringIntensity = ((0, rx.k)(this, EH), (0, rx.k)(this, RH, 1 / 255)), this._skipFinalColorClamp = ((0, rx.k)(this, UH), (0, rx.k)(this, qH, !1)), this._applyByPostProcess = ((0, rx.k)(this, LH), (0, rx.k)(this, VH, !1)), this._isEnabled = ((0, rx.k)(this, wH), (0, rx.k)(this, BH, !0)), this.outputTextureWidth = ((0, rx.k)(this, ZH), (0, rx.k)(this, gH, 0)), this.outputTextureHeight = ((0, rx.k)(this, CH), (0, rx.k)(this, kH, 0)), this.onUpdateParameters = ((0, rx.k)(this, yH), new hx.c)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(xx) {
            this._colorCurvesEnabled !== xx && (this._colorCurvesEnabled = xx, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(xx) {
            this._colorGradingTexture !== xx && (this._colorGradingTexture = xx, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(xx) {
            this._colorGradingEnabled !== xx && (this._colorGradingEnabled = xx, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(xx) {
            this._colorGradingWithGreenDepth !== xx && (this._colorGradingWithGreenDepth = xx, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(xx) {
            this._colorGradingBGR !== xx && (this._colorGradingBGR = xx, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(xx) {
            this._exposure !== xx && (this._exposure = xx, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(xx) {
            this._toneMappingEnabled !== xx && (this._toneMappingEnabled = xx, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(xx) {
            this._toneMappingType !== xx && (this._toneMappingType = xx, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(xx) {
            this._contrast !== xx && (this._contrast = xx, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(xx) {
            this._whiteBalanceEnabled !== xx && (this._whiteBalanceEnabled = xx, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(xx) {
            xx = Number.isNaN(xx) ? Dx : Math.max(xx, Dx), this._temperature !== xx && (this._temperature = xx, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(xx) {
            xx = (0, Jx.Clamp)(xx, -150, ox), this._tint !== xx && (this._tint = xx, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(xx, Hx) {
              const Ox = Nx(ix(xx, Hx), ax),
                rx = fx.multiply(Ox).multiply(Tx);
              return tx.b.GetAsMatrix3x3(rx)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(xx) {
            this.vignetteCenterY = xx
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(xx) {
            this.vignetteCenterX = xx
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(xx) {
            this._vignetteBlendMode !== xx && (this._vignetteBlendMode = xx, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(xx) {
            this._vignetteEnabled !== xx && (this._vignetteEnabled = xx, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(xx) {
            this._ditheringEnabled !== xx && (this._ditheringEnabled = xx, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(xx) {
            this._ditheringIntensity !== xx && (this._ditheringIntensity = xx, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(xx) {
            this._skipFinalColorClamp !== xx && (this._skipFinalColorClamp = xx, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(xx) {
            this._applyByPostProcess !== xx && (this._applyByPostProcess = xx, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(xx) {
            this._isEnabled !== xx && (this._isEnabled = xx, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(Hx) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return Hx.WHITEBALANCE = !1, Hx.VIGNETTE = !1, Hx.TONEMAPPING = 0, Hx.CONTRAST = !1, Hx.EXPOSURE = !1, Hx.COLORCURVES = !1, Hx.COLORGRADING = !1, Hx.COLORGRADING3D = !1, Hx.DITHER = !1, Hx.IMAGEPROCESSING = !1, Hx.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(Hx.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (Hx.WHITEBALANCE = this._whiteBalanceEnabled, Hx.VIGNETTE = this.vignetteEnabled, Hx.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === xx._VIGNETTEMODE_MULTIPLY, Hx.VIGNETTEBLENDMODEOPAQUE = !Hx.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case xx.TONEMAPPING_KHR_PBR_NEUTRAL:
                Hx.TONEMAPPING = 3;
                break;
              case xx.TONEMAPPING_ACES:
                Hx.TONEMAPPING = 2;
                break;
              default:
                Hx.TONEMAPPING = 1
            } else Hx.TONEMAPPING = 0;
            Hx.CONTRAST = 1 !== this.contrast, Hx.EXPOSURE = 1 !== this.exposure, Hx.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, Hx.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, Hx.COLORGRADING ? Hx.COLORGRADING3D = this.colorGradingTexture.is3D : Hx.COLORGRADING3D = !1, Hx.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, Hx.SAMPLER3DBGRMAP = this.colorGradingBGR, Hx.DITHER = this._ditheringEnabled, Hx.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, Hx.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, Hx.IMAGEPROCESSING = Hx.WHITEBALANCE || Hx.VIGNETTE || !!Hx.TONEMAPPING || Hx.CONTRAST || Hx.EXPOSURE || Hx.COLORCURVES || Hx.COLORGRADING || Hx.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(xx, Hx) {
            if (this._whiteBalanceEnabled && xx.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && Yx(this.colorCurves, xx), this._vignetteEnabled || this._ditheringEnabled) {
              const Ox = 1 / (this.outputTextureWidth || xx.rj().getRenderWidth()),
                rx = 1 / (this.outputTextureHeight || xx.rj().getRenderHeight());
              if (xx.setFloat2("vInverseScreenSize", Ox, rx), this._ditheringEnabled && xx.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const Kx = null != Hx ? Hx : rx / Ox;
                let hx = Math.tan(.5 * this.vignetteCameraFov),
                  cx = hx * Kx;
                const Jx = Math.sqrt(cx * hx);
                cx = (0, Fx.k)(cx, Jx, this.vignetteStretch), hx = (0, Fx.k)(hx, Jx, this.vignetteStretch), xx.setFloat4("vignetteSettings1", cx, hx, -cx * this.vignetteCenterX, -hx * this.vignetteCenterY);
                const tx = -2 * this.vignetteWeight;
                xx.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, tx)
              }
            }
            if (xx.setFloat("exposureLinear", this.exposure), xx.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              xx.setTexture("txColorTransform", this.colorGradingTexture);
              const Hx = this.colorGradingTexture.getSize().height;
              xx.setFloat4("colorTransformSettings", (Hx - 1) / Hx, .5 / Hx, Hx, this.colorGradingTexture.level)
            }
          }
          clone() {
            return Px.c.Clone((() => new xx), this)
          }
          serialize() {
            return Px.c.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Hx = [(0, Kx.m)()], Ox = [(0, Kx.L)()], Sx = [(0, Kx.D)("colorGradingTexture")], Xx = [(0, Kx.L)()], Ix = [(0, Kx.L)()], jx = [(0, Kx.L)()], Ax = [(0, Kx.L)()], zx = [(0, Kx.L)()], dx = [(0, Kx.L)()], Gx = [(0, Kx.L)()], bx = [(0, Kx.L)()], Mx = [(0, Kx.L)()], Qx = [(0, Kx.L)()], mx = [(0, Kx.L)()], sx = [(0, Kx.L)()], nx = [(0, Kx.L)()], lx = [(0, Kx.L)()], ex = [(0, Kx.t)()], px = [(0, Kx.L)()], Ex = [(0, Kx.L)()], Rx = [(0, Kx.L)()], Ux = [(0, Kx.L)()], qx = [(0, Kx.L)()], Lx = [(0, Kx.L)()], Vx = [(0, Kx.L)()], wx = [(0, Kx.L)()], Bx = [(0, Kx.L)()], Zx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: xx => "colorCurves" in xx,
              get: xx => xx.colorCurves,
              set: (xx, Hx) => {
                xx.colorCurves = Hx
              }
            },
            metadata: hx
          }, gx, Cx), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_colorCurvesEnabled" in xx,
              get: xx => xx._colorCurvesEnabled,
              set: (xx, Hx) => {
                xx._colorCurvesEnabled = Hx
              }
            },
            metadata: hx
          }, kx, yx), (0, rx.h)(null, null, Sx, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_colorGradingTexture" in xx,
              get: xx => xx._colorGradingTexture,
              set: (xx, Hx) => {
                xx._colorGradingTexture = Hx
              }
            },
            metadata: hx
          }, vx, xH), (0, rx.h)(null, null, Xx, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_colorGradingEnabled" in xx,
              get: xx => xx._colorGradingEnabled,
              set: (xx, Hx) => {
                xx._colorGradingEnabled = Hx
              }
            },
            metadata: hx
          }, HH, OH), (0, rx.h)(null, null, Ix, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: xx => "_colorGradingWithGreenDepth" in xx,
              get: xx => xx._colorGradingWithGreenDepth,
              set: (xx, Hx) => {
                xx._colorGradingWithGreenDepth = Hx
              }
            },
            metadata: hx
          }, rH, KH), (0, rx.h)(null, null, jx, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: xx => "_colorGradingBGR" in xx,
              get: xx => xx._colorGradingBGR,
              set: (xx, Hx) => {
                xx._colorGradingBGR = Hx
              }
            },
            metadata: hx
          }, hH, cH), (0, rx.h)(null, null, Ax, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: xx => "_exposure" in xx,
              get: xx => xx._exposure,
              set: (xx, Hx) => {
                xx._exposure = Hx
              }
            },
            metadata: hx
          }, JH, tH), (0, rx.h)(null, null, zx, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_toneMappingEnabled" in xx,
              get: xx => xx._toneMappingEnabled,
              set: (xx, Hx) => {
                xx._toneMappingEnabled = Hx
              }
            },
            metadata: hx
          }, SH, DH), (0, rx.h)(null, null, dx, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: xx => "_toneMappingType" in xx,
              get: xx => xx._toneMappingType,
              set: (xx, Hx) => {
                xx._toneMappingType = Hx
              }
            },
            metadata: hx
          }, oH, iH), (0, rx.h)(null, null, Gx, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: xx => "_contrast" in xx,
              get: xx => xx._contrast,
              set: (xx, Hx) => {
                xx._contrast = Hx
              }
            },
            metadata: hx
          }, XH, IH), (0, rx.h)(null, null, bx, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_whiteBalanceEnabled" in xx,
              get: xx => xx._whiteBalanceEnabled,
              set: (xx, Hx) => {
                xx._whiteBalanceEnabled = Hx
              }
            },
            metadata: hx
          }, jH, NH), (0, rx.h)(null, null, Mx, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: xx => "_temperature" in xx,
              get: xx => xx._temperature,
              set: (xx, Hx) => {
                xx._temperature = Hx
              }
            },
            metadata: hx
          }, AH, fH), (0, rx.h)(null, null, Qx, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: xx => "_tint" in xx,
              get: xx => xx._tint,
              set: (xx, Hx) => {
                xx._tint = Hx
              }
            },
            metadata: hx
          }, TH, aH), (0, rx.h)(null, null, mx, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteStretch" in xx,
              get: xx => xx.vignetteStretch,
              set: (xx, Hx) => {
                xx.vignetteStretch = Hx
              }
            },
            metadata: hx
          }, PH, zH), (0, rx.h)(null, null, sx, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteCenterX" in xx,
              get: xx => xx.vignetteCenterX,
              set: (xx, Hx) => {
                xx.vignetteCenterX = Hx
              }
            },
            metadata: hx
          }, WH, YH), (0, rx.h)(null, null, nx, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteCenterY" in xx,
              get: xx => xx.vignetteCenterY,
              set: (xx, Hx) => {
                xx.vignetteCenterY = Hx
              }
            },
            metadata: hx
          }, FH, uH), (0, rx.h)(null, null, lx, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteWeight" in xx,
              get: xx => xx.vignetteWeight,
              set: (xx, Hx) => {
                xx.vignetteWeight = Hx
              }
            },
            metadata: hx
          }, dH, GH), (0, rx.h)(null, null, ex, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteColor" in xx,
              get: xx => xx.vignetteColor,
              set: (xx, Hx) => {
                xx.vignetteColor = Hx
              }
            },
            metadata: hx
          }, bH, MH), (0, rx.h)(null, null, px, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteCameraFov" in xx,
              get: xx => xx.vignetteCameraFov,
              set: (xx, Hx) => {
                xx.vignetteCameraFov = Hx
              }
            },
            metadata: hx
          }, QH, mH), (0, rx.h)(null, null, Ex, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "_vignetteBlendMode" in xx,
              get: xx => xx._vignetteBlendMode,
              set: (xx, Hx) => {
                xx._vignetteBlendMode = Hx
              }
            },
            metadata: hx
          }, sH, nH), (0, rx.h)(null, null, Rx, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_vignetteEnabled" in xx,
              get: xx => xx._vignetteEnabled,
              set: (xx, Hx) => {
                xx._vignetteEnabled = Hx
              }
            },
            metadata: hx
          }, lH, eH), (0, rx.h)(null, null, Ux, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_ditheringEnabled" in xx,
              get: xx => xx._ditheringEnabled,
              set: (xx, Hx) => {
                xx._ditheringEnabled = Hx
              }
            },
            metadata: hx
          }, pH, EH), (0, rx.h)(null, null, qx, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: xx => "_ditheringIntensity" in xx,
              get: xx => xx._ditheringIntensity,
              set: (xx, Hx) => {
                xx._ditheringIntensity = Hx
              }
            },
            metadata: hx
          }, RH, UH), (0, rx.h)(null, null, Lx, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: xx => "_skipFinalColorClamp" in xx,
              get: xx => xx._skipFinalColorClamp,
              set: (xx, Hx) => {
                xx._skipFinalColorClamp = Hx
              }
            },
            metadata: hx
          }, qH, LH), (0, rx.h)(null, null, Vx, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: xx => "_applyByPostProcess" in xx,
              get: xx => xx._applyByPostProcess,
              set: (xx, Hx) => {
                xx._applyByPostProcess = Hx
              }
            },
            metadata: hx
          }, VH, wH), (0, rx.h)(null, null, wx, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_isEnabled" in xx,
              get: xx => xx._isEnabled,
              set: (xx, Hx) => {
                xx._isEnabled = Hx
              }
            },
            metadata: hx
          }, BH, ZH), (0, rx.h)(null, null, Bx, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: xx => "outputTextureWidth" in xx,
              get: xx => xx.outputTextureWidth,
              set: (xx, Hx) => {
                xx.outputTextureWidth = Hx
              }
            },
            metadata: hx
          }, gH, CH), (0, rx.h)(null, null, Zx, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "outputTextureHeight" in xx,
              get: xx => xx.outputTextureHeight,
              set: (xx, Hx) => {
                xx.outputTextureHeight = Hx
              }
            },
            metadata: hx
          }, kH, yH), hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: hx
          })
        })(), xx.TONEMAPPING_STANDARD = 0, xx.TONEMAPPING_ACES = 1, xx.TONEMAPPING_KHR_PBR_NEUTRAL = 2, xx.PrepareUniforms = ux.e, xx.PrepareSamplers = ux.d, xx._VIGNETTEMODE_MULTIPLY = 0, xx._VIGNETTEMODE_OPAQUE = 1, xx
      })(),
      bx = !1;

    function Mx(xx) {
      const Hx = Px.c.Parse((() => new Gx), xx, null, null);
      return void 0 !== xx.vignetteCentreX && (Hx.vignetteCenterX = xx.vignetteCentreX), void 0 !== xx.vignetteCentreY && (Hx.vignetteCenterY = xx.vignetteCentreY), Hx
    }

    function Qx() {
      bx || (bx = !0, Gx.Parse = Mx, Px.c._ImageProcessingConfigurationParser = Mx, (0, dx.f)("BABYLON.ImageProcessingConfiguration", Gx))
    }
  },
  42898: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx
    });
    var rx = Ox(41066),
      Kx = Ox(42853);
    class hx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 ? arguments[3] : void 0,
          Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          hx = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = xx, this._noUBO = !xx.supportsUniformBuffers || Kx, this._dynamic = Ox, this._name = rx ?? "no-name", this._data = Hx || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === hx && this._engine._features.trackUbosInFrame || !0 === hx) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.MHx = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.MHx = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(xx) {
        let Hx;
        if (Hx = xx <= 2 ? xx : 4, this._uniformLocationPointer % Hx !== 0) {
          const xx = this._uniformLocationPointer;
          this._uniformLocationPointer += Hx - this._uniformLocationPointer % Hx;
          const Ox = this._uniformLocationPointer - xx;
          for (let Hx = 0; Hx < Ox; Hx++) this._data.push(0)
        }
      }
      addUniform(xx, Hx) {
        let Ox, rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (rx > 0 && "number" === typeof Hx && (this._uniformArraySizes[xx] = {
            strideSize: Hx,
            arraySize: rx
          }), void 0 === this._uniformLocations[xx] && (this._uniformNames.push(xx), !this._noUBO)) {
          if (rx > 0) {
            if (Hx instanceof Array) throw "addUniform should not be use with Array in UBO: " + xx;
            if (this._fillAlignment(4), 16 == Hx) Hx *= rx;
            else {
              Hx = Hx * rx + (4 - Hx) * rx
            }
            Ox = [];
            for (let xx = 0; xx < Hx; xx++) Ox.push(0)
          } else {
            if (Hx instanceof Array) Ox = Hx, Hx = Ox.length;
            else {
              Ox = [];
              for (let xx = 0; xx < Hx; xx++) Ox.push(0)
            }
            this._fillAlignment(Hx)
          }
          this._uniformSizes[xx] = Hx, this._uniformLocations[xx] = this._uniformLocationPointer, this._uniformLocationPointer += Hx;
          for (let xx = 0; xx < Hx; xx++) this._data.push(Ox[xx]);
          this._needSync = !0
        }
      }
      addMatrix(xx, Hx) {
        this.addUniform(xx, Array.prototype.slice.call(Hx.Jhx()))
      }
      addFloat2(xx, Hx, Ox) {
        const rx = [Hx, Ox];
        this.addUniform(xx, rx)
      }
      addFloat3(xx, Hx, Ox, rx) {
        const Kx = [Hx, Ox, rx];
        this.addUniform(xx, Kx)
      }
      addColor3(xx, Hx) {
        const Ox = [Hx.r, Hx.g, Hx.b];
        this.addUniform(xx, Ox)
      }
      addColor4(xx, Hx, Ox) {
        const rx = [Hx.r, Hx.g, Hx.b, Ox];
        this.addUniform(xx, rx)
      }
      addVector3(xx, Hx) {
        const Ox = [Hx.x, Hx.y, Hx.z];
        this.addUniform(xx, Ox)
      }
      addMatrix3x3(xx) {
        this.addUniform(xx, 12)
      }
      addMatrix2x2(xx) {
        this.addUniform(xx, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const xx = [];
        let Hx = 0;
        for (const Ox in this._uniformLocations)
          if (xx.push(Ox), 10 === ++Hx) break;
        return xx.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const xx of this._ownerListsBySlot.values()) this._removeOwnerBacklink(xx);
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
      set name(xx) {
        this._name = xx
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(xx, Hx) {
        for (let Ox = 0; Ox < xx.length; ++Ox)
          if (xx[Ox] !== Hx[Ox]) return !1;
        return !0
      }
      _copyBuffer(xx, Hx) {
        for (let Ox = 0; Ox < xx.length; ++Ox) Hx[Ox] = xx[Ox]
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
      _updateOwnerKeyed(xx) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let Hx = this._slotByOwner.get(xx);
        if (void 0 === Hx && (Hx = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(xx, Hx), this._ownerCount++, xx._uniformBuffersWithOwnedSlot || (xx._uniformBuffersWithOwnedSlot = []), xx._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(Hx, xx._uniformBuffersWithOwnedSlot)), this._slotGeneration[Hx] === this._dataGeneration) return this._bufferIndex = Hx, this._buffer = this._buffers[Hx][0], this.bindUniformBuffer(), this._slotFrameId[Hx] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const Ox = this._buffers[Hx][1];
        this._slotFrameId[Hx] === this._currentFrameId && Ox && !this._buffersEqual(this._bufferData, Ox) && (Hx = this._takeFreeSlot(!1)), this._bufferIndex = Hx, this._buffer = this._buffers[Hx][0], this.bindUniformBuffer();
        const rx = this._buffers[Hx][1];
        rx && this._buffersEqual(this._bufferData, rx) || (rx && this._copyBuffer(this._bufferData, rx), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[Hx] = this._currentFrameId, this._slotGeneration[Hx] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(xx) {
        for (let Ox = 0; Ox < this._freeSlots.length; ++Ox) {
          const Hx = this._freeSlots[Ox];
          if (this._slotFrameId[Hx] !== this._currentFrameId) return xx && (this._freeSlots[Ox] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), Hx
        }
        this._rebuild();
        const Hx = this._buffers.length - 1;
        return xx || this._freeSlots.push(Hx), Hx
      }
      _releaseOwnerSlot(xx) {
        const Hx = this._slotByOwner?.get(xx);
        if (void 0 === Hx) return;
        this._slotByOwner.delete(xx);
        const Ox = this._ownerListsBySlot.get(Hx);
        Ox && (this._removeOwnerBacklink(Ox), this._ownerListsBySlot.delete(Hx)), this._ownerCount--, this._freeSlots.push(Hx)
      }
      _removeOwnerBacklink(xx) {
        const Hx = xx.indexOf(this); - 1 !== Hx && (xx[Hx] = xx[xx.length - 1], xx.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(xx, Hx, Ox) {
        this._checkNewFrame();
        let Kx = this._uniformLocations[xx];
        if (void 0 === Kx) {
          if (this._buffer) return void rx.d.Error("Cannot add an uniform after UBO has been created. uniformName=" + xx);
          this.addUniform(xx, Ox), Kx = this._uniformLocations[xx]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let xx = 0; xx < Ox; xx++) this._bufferData[Kx + xx] = Hx[xx];
          this._dataGeneration++
        } else {
          let xx = !1;
          for (let rx = 0; rx < Ox; rx++)(16 === Ox && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[Kx + rx] !== Math.fround(Hx[rx])) && (xx = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Kx + rx] = Hx[rx]);
          this._needSync = this._needSync || xx, xx && this._dataGeneration++
        }
      }
      updateUniformArray(xx, Hx, Ox) {
        this._checkNewFrame();
        const hx = this._uniformLocations[xx];
        if (void 0 === hx) return void rx.d.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const cx = this._uniformArraySizes[xx];
        if (this._dynamic) {
          for (let xx = 0; xx < Ox; xx++) this._bufferData[hx + xx] = Hx[xx];
          this._dataGeneration++
        } else {
          let xx = !1,
            rx = 0,
            Jx = 0;
          for (let tx = 0; tx < Ox; tx++)
            if (this._bufferData[hx + 4 * Jx + rx] !== Kx.h.FloatRound(Hx[tx]) && (xx = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[hx + 4 * Jx + rx] = Hx[tx]), rx++, rx === cx.strideSize) {
              for (; rx < 4; rx++) this._bufferData[hx + 4 * Jx + rx] = 0;
              rx = 0, Jx++
            } this._needSync = this._needSync || xx, xx && this._dataGeneration++
        }
      }
      _cacheMatrix(xx, Hx) {
        this._checkNewFrame();
        const Ox = this._valueCache[xx],
          rx = Hx.updateFlag;
        return (void 0 === Ox || Ox !== rx) && (this._valueCache[xx] = rx, !0)
      }
      _updateMatrix3x3ForUniform(xx, Hx) {
        for (let Ox = 0; Ox < 3; Ox++) hx._TempBuffer[4 * Ox] = Hx[3 * Ox], hx._TempBuffer[4 * Ox + 1] = Hx[3 * Ox + 1], hx._TempBuffer[4 * Ox + 2] = Hx[3 * Ox + 2], hx._TempBuffer[4 * Ox + 3] = 0;
        this.updateUniform(xx, hx._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(xx, Hx) {
        this._currentEffect.setMatrix3x3(xx, Hx)
      }
      _updateMatrix2x2ForEffect(xx, Hx) {
        this._currentEffect.setMatrix2x2(xx, Hx)
      }
      _updateMatrix2x2ForUniform(xx, Hx) {
        for (let Ox = 0; Ox < 2; Ox++) hx._TempBuffer[4 * Ox] = Hx[2 * Ox], hx._TempBuffer[4 * Ox + 1] = Hx[2 * Ox + 1], hx._TempBuffer[4 * Ox + 2] = 0, hx._TempBuffer[4 * Ox + 3] = 0;
        this.updateUniform(xx, hx._TempBuffer, 8)
      }
      _updateFloatForEffect(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(xx + Ox, Hx)
      }
      _updateFloatForUniform(xx, Hx) {
        hx._TempBuffer[0] = Hx, this.updateUniform(xx, hx._TempBuffer, 1)
      }
      _updateFloat2ForEffect(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(xx + rx, Hx, Ox)
      }
      _updateFloat2ForUniform(xx, Hx, Ox) {
        hx._TempBuffer[0] = Hx, hx._TempBuffer[1] = Ox, this.updateUniform(xx, hx._TempBuffer, 2)
      }
      _updateFloat3ForEffect(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(xx + Kx, Hx, Ox, rx)
      }
      _updateFloat3ForUniform(xx, Hx, Ox, rx) {
        hx._TempBuffer[0] = Hx, hx._TempBuffer[1] = Ox, hx._TempBuffer[2] = rx, this.updateUniform(xx, hx._TempBuffer, 3)
      }
      _updateFloat4ForEffect(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(xx + hx, Hx, Ox, rx, Kx)
      }
      _updateFloat4ForUniform(xx, Hx, Ox, rx, Kx) {
        hx._TempBuffer[0] = Hx, hx._TempBuffer[1] = Ox, hx._TempBuffer[2] = rx, hx._TempBuffer[3] = Kx, this.updateUniform(xx, hx._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[xx]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(xx + Ox, Hx);
            break;
          case 3:
            this._currentEffect.setFloatArray3(xx + Ox, Hx);
            break;
          case 4:
            this._currentEffect.setFloatArray4(xx + Ox, Hx);
            break;
          default:
            this._currentEffect.setFloatArray(xx + Ox, Hx)
        }
      }
      _updateFloatArrayForUniform(xx, Hx) {
        this.updateUniformArray(xx, Hx, Hx.length)
      }
      _updateArrayForEffect(xx, Hx) {
        this._currentEffect.setArray(xx, Hx)
      }
      _updateArrayForUniform(xx, Hx) {
        this.updateUniformArray(xx, Hx, Hx.length)
      }
      _updateIntArrayForEffect(xx, Hx) {
        this._currentEffect.setIntArray(xx, Hx)
      }
      _updateIntArrayForUniform(xx, Hx) {
        hx._TempBufferInt32View.set(Hx), this.updateUniformArray(xx, hx._TempBuffer, Hx.length)
      }
      _updateUIntArrayForEffect(xx, Hx) {
        this._currentEffect.setUIntArray(xx, Hx)
      }
      _updateUIntArrayForUniform(xx, Hx) {
        hx._TempBufferUInt32View.set(Hx), this.updateUniformArray(xx, hx._TempBuffer, Hx.length)
      }
      _updateMatrixForEffect(xx, Hx) {
        this._currentEffect.setMatrix(xx, Hx)
      }
      _updateMatrixForUniform(xx, Hx) {
        this._cacheMatrix(xx, Hx) && this.updateUniform(xx, Hx.Jhx(), 16)
      }
      _updateMatricesForEffect(xx, Hx) {
        this._currentEffect.setMatrices(xx, Hx)
      }
      _updateMatricesForUniform(xx, Hx) {
        this.updateUniform(xx, Hx, Hx.length)
      }
      _updateVector3ForEffect(xx, Hx) {
        this._currentEffect.setVector3(xx, Hx)
      }
      _updateVector3ForUniform(xx, Hx) {
        hx._TempBuffer[0] = Hx.x, hx._TempBuffer[1] = Hx.y, hx._TempBuffer[2] = Hx.z, this.updateUniform(xx, hx._TempBuffer, 3)
      }
      _updateVector4ForEffect(xx, Hx) {
        this._currentEffect.setVector4(xx, Hx)
      }
      _updateVector4ForUniform(xx, Hx) {
        hx._TempBuffer[0] = Hx.x, hx._TempBuffer[1] = Hx.y, hx._TempBuffer[2] = Hx.z, hx._TempBuffer[3] = Hx.w, this.updateUniform(xx, hx._TempBuffer, 4)
      }
      _updateColor3ForEffect(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(xx + Ox, Hx)
      }
      _updateColor3ForUniform(xx, Hx) {
        hx._TempBuffer[0] = Hx.r, hx._TempBuffer[1] = Hx.g, hx._TempBuffer[2] = Hx.b, this.updateUniform(xx, hx._TempBuffer, 3)
      }
      _updateColor4ForEffect(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(xx + rx, Hx, Ox)
      }
      _updateDirectColor4ForEffect(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(xx + Ox, Hx)
      }
      _updateColor4ForUniform(xx, Hx, Ox) {
        hx._TempBuffer[0] = Hx.r, hx._TempBuffer[1] = Hx.g, hx._TempBuffer[2] = Hx.b, hx._TempBuffer[3] = Ox, this.updateUniform(xx, hx._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(xx, Hx) {
        hx._TempBuffer[0] = Hx.r, hx._TempBuffer[1] = Hx.g, hx._TempBuffer[2] = Hx.b, hx._TempBuffer[3] = Hx.a, this.updateUniform(xx, hx._TempBuffer, 4)
      }
      _updateIntForEffect(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(xx + Ox, Hx)
      }
      _updateIntForUniform(xx, Hx) {
        hx._TempBufferInt32View[0] = Hx, this.updateUniform(xx, hx._TempBuffer, 1)
      }
      _updateInt2ForEffect(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(xx + rx, Hx, Ox)
      }
      _updateInt2ForUniform(xx, Hx, Ox) {
        hx._TempBufferInt32View[0] = Hx, hx._TempBufferInt32View[1] = Ox, this.updateUniform(xx, hx._TempBuffer, 2)
      }
      _updateInt3ForEffect(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(xx + Kx, Hx, Ox, rx)
      }
      _updateInt3ForUniform(xx, Hx, Ox, rx) {
        hx._TempBufferInt32View[0] = Hx, hx._TempBufferInt32View[1] = Ox, hx._TempBufferInt32View[2] = rx, this.updateUniform(xx, hx._TempBuffer, 3)
      }
      _updateInt4ForEffect(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(xx + hx, Hx, Ox, rx, Kx)
      }
      _updateInt4ForUniform(xx, Hx, Ox, rx, Kx) {
        hx._TempBufferInt32View[0] = Hx, hx._TempBufferInt32View[1] = Ox, hx._TempBufferInt32View[2] = rx, hx._TempBufferInt32View[3] = Kx, this.updateUniform(xx, hx._TempBuffer, 4)
      }
      _updateUIntForEffect(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(xx + Ox, Hx)
      }
      _updateUIntForUniform(xx, Hx) {
        hx._TempBufferUInt32View[0] = Hx, this.updateUniform(xx, hx._TempBuffer, 1)
      }
      _updateUInt2ForEffect(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(xx + rx, Hx, Ox)
      }
      _updateUInt2ForUniform(xx, Hx, Ox) {
        hx._TempBufferUInt32View[0] = Hx, hx._TempBufferUInt32View[1] = Ox, this.updateUniform(xx, hx._TempBuffer, 2)
      }
      _updateUInt3ForEffect(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(xx + Kx, Hx, Ox, rx)
      }
      _updateUInt3ForUniform(xx, Hx, Ox, rx) {
        hx._TempBufferUInt32View[0] = Hx, hx._TempBufferUInt32View[1] = Ox, hx._TempBufferUInt32View[2] = rx, this.updateUniform(xx, hx._TempBuffer, 3)
      }
      _updateUInt4ForEffect(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(xx + hx, Hx, Ox, rx, Kx)
      }
      _updateUInt4ForUniform(xx, Hx, Ox, rx, Kx) {
        hx._TempBufferUInt32View[0] = Hx, hx._TempBufferUInt32View[1] = Ox, hx._TempBufferUInt32View[2] = rx, hx._TempBufferUInt32View[3] = Kx, this.updateUniform(xx, hx._TempBuffer, 4)
      }
      setTexture(xx, Hx) {
        this._currentEffect.setTexture(xx, Hx)
      }
      setTextureArray(xx, Hx) {
        this._currentEffect.setTextureArray(xx, Hx)
      }
      bindTexture(xx, Hx) {
        this._currentEffect._bindTexture(xx, Hx)
      }
      updateUniformDirectly(xx, Hx) {
        this.updateUniform(xx, Hx, Hx.length), this.update()
      }
      bindToEffect(xx, Hx) {
        this._currentEffect = xx, this._currentEffectName = Hx
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(xx) {
        if (!this._buffers) return this._buffer === xx;
        for (let Hx = 0; Hx < this._buffers.length; ++Hx) {
          if (this._buffers[Hx][0] === xx) return this._bufferIndex = Hx, this._buffer = xx, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[Hx][1] && (this._bufferData.set(this._buffers[Hx][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(xx) {
        return void 0 !== this._uniformLocations[xx]
      }
      dispose() {
        if (this._noUBO) return;
        const xx = this._engine._uniformBuffers,
          Hx = xx.indexOf(this);
        if (-1 !== Hx && (xx[Hx] = xx[xx.length - 1], xx.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let xx = 0; xx < this._buffers.length; ++xx) {
            const Hx = this._buffers[xx][0];
            this._engine._releaseBuffer(Hx)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    hx._MAX_UNIFORM_SIZE = 256, hx._TempBuffer = new Float32Array(hx._MAX_UNIFORM_SIZE), hx._TempBufferInt32View = new Int32Array(hx._TempBuffer.buffer), hx._TempBufferUInt32View = new Uint32Array(hx._TempBuffer.buffer)
  },
  42643: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(42648);
    class Kx extends rx.d {
      constructor(xx) {
        super(), this._buffer = xx
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  42742: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => tx,
      f: () => Sx
    });
    const rx = "__bjs_serializable__",
      Kx = new WeakMap;

    function hx(xx, Hx) {
      return Object.prototype.hasOwnProperty.call(xx, Hx)
    }
    const cx = function() {
      let xx = Symbol.metadata;
      return xx || (xx = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: xx
      })), xx
    }();

    function Jx(xx) {
      return "function" === typeof xx ? xx : xx?.constructor
    }

    function tx(xx) {
      if (!xx) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(cx)}) polyfill must run before decorated classes are evaluated.`);
      return hx(xx, rx) || (xx[rx] = {}), xx[rx]
    }

    function Sx(xx) {
      const Hx = Jx(xx),
        Ox = Hx ? Hx[cx] : void 0;
      if (!Ox) return {};
      const tx = Kx.get(Ox);
      if (tx) return tx;
      const Sx = {},
        Dx = [];
      let ox = Ox;
      for (; ox;) Dx.push(ox), ox = Object.getPrototypeOf(ox);
      for (const Kx of Dx)
        if (hx(Kx, rx)) {
          const xx = Kx[rx];
          for (const Hx in xx) Sx[Hx] = xx[Hx]
        } return Kx.set(Ox, Sx), Sx
    }
  },
  42738: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      B: () => ix,
      C: () => jx,
      D: () => Jx,
      H: () => Dx,
      J: () => ox,
      L: () => cx,
      c: () => Tx,
      g: () => hx,
      i: () => fx,
      m: () => Xx,
      p: () => tx,
      t: () => Ix,
      u: () => Sx,
      x: () => Nx
    });
    var rx = Ox(42742);

    function Kx(xx, Hx) {
      return (Ox, Kx) => {
        if (!Kx.metadata) return;
        const hx = String(Kx.name),
          cx = (0, rx.c)(Kx.metadata);
        cx[hx] || (cx[hx] = {
          type: xx,
          sourceName: Hx
        })
      }
    }

    function hx(xx) {
      return function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (Ox, rx) => {
          const Kx = Hx || "_" + String(rx.name);
          return {
            init(xx) {
              return void 0 === xx && Kx in this || (this[Kx] = xx), xx
            },
            get() {
              return this[Kx]
            },
            set(Hx) {
              "function" === typeof this[Kx]?.equals && this[Kx].equals(Hx) || this[Kx] !== Hx && (this[Kx] = Hx, this[xx]())
            }
          }
        }
      }(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function cx(xx) {
      return Kx(0, xx)
    }

    function Jx(xx) {
      return Kx(1, xx)
    }

    function tx(xx) {
      return Kx(2, xx)
    }

    function Sx(xx) {
      return Kx(3, xx)
    }

    function Dx(xx) {
      return Kx(4, xx)
    }

    function ox(xx) {
      return Kx(5, xx)
    }

    function ix(xx) {
      return Kx(6, xx)
    }

    function Xx(xx) {
      return Kx(7, xx)
    }

    function Ix(xx) {
      return Kx(8, xx)
    }

    function jx(xx) {
      return Kx(10, xx)
    }

    function Nx(xx) {
      return Kx(12, xx)
    }

    function Ax(xx, Hx, Ox) {
      const rx = String(Hx.name);
      let Kx = null;
      const hx = function() {
        if (null === Kx) {
          Kx = xx, "undefined" !== typeof _native && _native[rx] && (Kx = Ox(_native[rx], xx));
          const cx = this && (Hx.static ? this : Object.getPrototypeOf(this));
          cx?.[rx] === hx && (cx[rx] = Kx)
        }
        for (var cx = arguments.length, Jx = new Array(cx), tx = 0; tx < cx; tx++) Jx[tx] = arguments[tx];
        return Kx.apply(this, Jx)
      };
      return hx
    }

    function fx(xx, Hx) {
      return Ax(xx, Hx, (xx => xx))
    }

    function Tx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (Ox, rx) => {
        const Kx = Hx || "_" + String(rx.name);
        return {
          get() {
            return this[Kx]?.value
          },
          set(Hx) {
            "function" === typeof this[Kx]?.value?.equals && this[Kx].value.equals(Hx) || this[Kx].value !== Hx && (this[Kx].value = Hx, this[xx]())
          }
        }
      }
    }
    fx.filter = function(xx) {
      return (Hx, Ox) => Ax(Hx, Ox, ((Hx, Ox) => function() {
        for (var rx = arguments.length, Kx = new Array(rx), hx = 0; hx < rx; hx++) Kx[hx] = arguments[hx];
        return xx(...Kx) ? Hx(...Kx) : Ox.apply(this, Kx)
      }))
    }
  },
  42758: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx
    });
    var rx = Ox(42595),
      Kx = Ox(42760),
      hx = Ox(39555),
      cx = Ox(39428),
      Jx = Ox(42742);
    const tx = function(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const hx = xx();
      Kx.e && Kx.e.HasTags(Hx) && Kx.e.AddTagsTo(hx, Kx.e.GetTags(Hx, !0));
      const cx = (0, Jx.f)(hx),
        tx = {};
      for (const Kx in cx) {
        const xx = cx[Kx],
          Jx = Hx[Kx],
          Dx = xx.type;
        if (void 0 !== Jx && null !== Jx && ("uniqueId" !== Kx || Sx.AllowLoadingUniqueId)) switch (Dx) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof Jx.slice ? hx[Kx] = Jx.slice() : hx[Kx] = Jx;
            break;
          case 1:
            rx.cloneTexturesOnlyOnce && tx[Jx.uniqueId] ? hx[Kx] = tx[Jx.uniqueId] : (hx[Kx] = Ox || Jx.isRenderTarget ? Jx : Jx.clone(), tx[Jx.uniqueId] = hx[Kx]);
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
            hx[Kx] = Ox ? Jx : Jx.clone()
        }
      }
      return hx
    };
    class Sx {
      static AppendSerializedAnimations(xx, Hx) {
        if (xx.animations) {
          Hx.animations = [];
          for (let Ox = 0; Ox < xx.animations.length; Ox++) {
            const rx = xx.animations[Ox];
            Hx.animations.push(rx.serialize())
          }
        }
      }
      static Serialize(xx, Hx) {
        Hx || (Hx = {}), Kx.e && (Hx.tags = Kx.e.GetTags(xx));
        const Ox = (0, Jx.f)(xx);
        for (const rx in Ox) {
          const Kx = Ox[rx],
            hx = Kx.sourceName || rx,
            cx = Kx.type,
            Jx = xx[rx];
          if (void 0 !== Jx && null !== Jx && ("uniqueId" !== rx || Sx.AllowLoadingUniqueId)) switch (cx) {
            case 0:
              Array.isArray(Jx) ? Hx[hx] = Jx.slice() : Hx[hx] = Jx;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              Hx[hx] = Jx.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              Hx[hx] = Jx.Jhx();
              break;
            case 6:
            case 11:
              Hx[hx] = Jx.id
          }
        }
        return Hx
      }
      static ParseProperties(xx, Hx, Ox, rx) {
        rx || (rx = "");
        const Kx = (0, Jx.f)(Hx);
        for (const Jx in Kx) {
          const tx = Kx[Jx],
            Dx = xx[tx.sourceName || Jx],
            ox = tx.type;
          if (void 0 !== Dx && null !== Dx && ("uniqueId" !== Jx || Sx.AllowLoadingUniqueId)) {
            const xx = Hx;
            switch (ox) {
              case 0:
                xx[Jx] = Dx;
                break;
              case 1:
                Ox && (xx[Jx] = Sx._TextureParser(Dx, Ox, rx));
                break;
              case 2:
                xx[Jx] = hx.e.FromArray(Dx);
                break;
              case 3:
                xx[Jx] = Sx._FresnelParametersParser(Dx);
                break;
              case 4:
                xx[Jx] = cx.m.FromArray(Dx);
                break;
              case 5:
                xx[Jx] = cx.n.FromArray(Dx);
                break;
              case 6:
                Ox && (xx[Jx] = Ox.getLastMeshById(Dx));
                break;
              case 7:
                xx[Jx] = Sx._ColorCurvesParser(Dx);
                break;
              case 8:
                xx[Jx] = hx.g.FromArray(Dx);
                break;
              case 9:
                xx[Jx] = Sx._ImageProcessingConfigurationParser(Dx);
                break;
              case 10:
                xx[Jx] = cx.f.FromArray(Dx);
                break;
              case 11:
                Ox && (xx[Jx] = Ox.getCameraById(Dx));
                break;
              case 12:
                xx[Jx] = cx.b.FromArray(Dx);
                break;
              case 13:
                xx[Jx] = cx.o.FromArray(Dx)
            }
          }
        }
      }
      static Parse(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const hx = xx();
        return Kx.e && Kx.e.AddTagsTo(hx, Hx.tags), Sx.ParseProperties(Hx, hx, Ox, rx), hx
      }
      static Clone(xx, Hx) {
        return tx(xx, Hx, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(xx, Hx) {
        return tx(xx, Hx, !0)
      }
    }
    Sx.AllowLoadingUniqueId = !1, Sx._ImageProcessingConfigurationParser = xx => {
      throw (0, rx.k)("ImageProcessingConfiguration")
    }, Sx._FresnelParametersParser = xx => {
      throw (0, rx.k)("FresnelParameters")
    }, Sx._ColorCurvesParser = xx => {
      throw (0, rx.k)("ColorCurves")
    }, Sx._TextureParser = (xx, Hx, Ox) => {
      throw (0, rx.k)("Texture")
    }
  },
  42667: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(42624);
    class Kx {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = Kx.Enabled, this._lastSecValueCount++
      }
      addCount(xx, Hx) {
        Kx.Enabled && (this._current += xx, this._hasCurrentValue = !0, Hx && this._fetchResult())
      }
      beginMonitoring() {
        Kx.Enabled && (this._startMonitoringTime = rx.e.Now)
      }
      endMonitoring() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!Kx.Enabled) return;
        xx && this.fetchNewFrame();
        const Hx = rx.e.Now;
        this._current = Hx - this._startMonitoringTime, this._hasCurrentValue = !0, xx && this._fetchResult()
      }
      Zo() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const xx = rx.e.Now;
        xx - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = xx, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    Kx.Enabled = !0
  },
  42867: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      i: () => rx
    });
    class rx {
      constructor(xx) {
        this.length = 0, this.data = new Array(xx), this._id = rx._GlobalId++
      }
      push(xx) {
        this.data[this.length++] = xx, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(xx) {
        for (let Hx = 0; Hx < this.length; Hx++) xx(this.data[Hx])
      }
      sort(xx) {
        this.data.sort(xx)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(xx) {
        if (0 !== xx.length) {
          this.length + xx.length > this.data.length && (this.data.length = 2 * (this.length + xx.length));
          for (let Hx = 0; Hx < xx.length; Hx++) this.data[this.length++] = (xx.data || xx)[Hx]
        }
      }
      indexOf(xx) {
        const Hx = this.data.indexOf(xx);
        return Hx >= this.length ? -1 : Hx
      }
      contains(xx) {
        return -1 !== this.indexOf(xx)
      }
    }
    rx._GlobalId = 0;
    class Kx extends rx {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(xx) {
        super.push(xx), xx.__smartArrayFlags || (xx.__smartArrayFlags = {}), xx.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(xx) {
        return (!xx.__smartArrayFlags || xx.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(xx), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(xx) {
        if (0 !== xx.length) {
          this.length + xx.length > this.data.length && (this.data.length = 2 * (this.length + xx.length));
          for (let Hx = 0; Hx < xx.length; Hx++) {
            const Ox = (xx.data || xx)[Hx];
            this.pushNoDuplicate(Ox)
          }
        }
      }
    }
  },
  42760: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    class rx {
      static Eval(xx, Hx) {
        return "true" === (xx = xx.match(/\([^()]*\)/g) ? xx.replace(/\([^()]*\)/g, (xx => (xx = xx.slice(1, xx.length - 1), rx._HandleParenthesisContent(xx, Hx)))) : rx._HandleParenthesisContent(xx, Hx)) || "false" !== xx && rx.Eval(xx, Hx)
      }
      static _HandleParenthesisContent(xx, Hx) {
        let Ox;
        Hx = Hx || (xx => "true" === xx);
        const Kx = xx.split("||");
        for (const hx in Kx)
          if (Object.prototype.hasOwnProperty.call(Kx, hx)) {
            let xx = rx._SimplifyNegation(Kx[hx].trim());
            const cx = xx.split("&&");
            if (cx.length > 1)
              for (let Kx = 0; Kx < cx.length; ++Kx) {
                const hx = rx._SimplifyNegation(cx[Kx].trim());
                if (Ox = "true" !== hx && "false" !== hx ? "!" === hx[0] ? !Hx(hx.substring(1)) : Hx(hx) : "true" === hx, !Ox) {
                  xx = "false";
                  break
                }
              }
            if (Ox || "true" === xx) {
              Ox = !0;
              break
            }
            Ox = "true" !== xx && "false" !== xx ? "!" === xx[0] ? !Hx(xx.substring(1)) : Hx(xx) : "true" === xx
          } return Ox ? "true" : "false"
      }
      static _SimplifyNegation(xx) {
        return "!true" === (xx = (xx = xx.replace(/^[\s!]+/, (xx => (xx = xx.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? xx = "false" : "!false" === xx && (xx = "true"), xx
      }
    }
    class Kx {
      static EnableFor(xx) {
        xx._tags = xx._tags || {}, xx.hasTags = () => Kx.HasTags(xx), xx.addTags = Hx => Kx.AddTagsTo(xx, Hx), xx.removeTags = Hx => Kx.RemoveTagsFrom(xx, Hx), xx.matchesTagsQuery = Hx => Kx.MatchesQuery(xx, Hx)
      }
      static DisableFor(xx) {
        delete xx._tags, delete xx.hasTags, delete xx.addTags, delete xx.removeTags, delete xx.matchesTagsQuery
      }
      static HasTags(xx) {
        if (!xx._tags) return !1;
        const Hx = xx._tags;
        for (const Ox in Hx)
          if (Object.prototype.hasOwnProperty.call(Hx, Ox)) return !0;
        return !1
      }
      static GetTags(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!xx._tags) return null;
        if (Hx) {
          const Hx = [];
          for (const Ox in xx._tags) Object.prototype.hasOwnProperty.call(xx._tags, Ox) && !0 === xx._tags[Ox] && Hx.push(Ox);
          return Hx.join(" ")
        }
        return xx._tags
      }
      static AddTagsTo(xx, Hx) {
        if (!Hx) return;
        if ("string" !== typeof Hx) return;
        const Ox = Hx.split(" ");
        for (const rx of Ox) Kx._AddTagTo(xx, rx)
      }
      static _AddTagTo(xx, Hx) {
        "" !== (Hx = Hx.trim()) && "true" !== Hx && "false" !== Hx && (Hx.match(/[\s]/) || Hx.match(/^([!]|([|]|[&]){2})/) || (Kx.EnableFor(xx), xx._tags[Hx] = !0))
      }
      static RemoveTagsFrom(xx, Hx) {
        if (!Kx.HasTags(xx)) return;
        const Ox = Hx.split(" ");
        for (const rx in Ox) Kx._RemoveTagFrom(xx, Ox[rx])
      }
      static _RemoveTagFrom(xx, Hx) {
        delete xx._tags[Hx]
      }
      static MatchesQuery(xx, Hx) {
        return void 0 === Hx || ("" === Hx ? Kx.HasTags(xx) : rx.Eval(Hx, (Hx => Kx.HasTags(xx) && xx._tags[Hx])))
      }
    }
  },
  42918: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx
    });
    var rx = Ox(42912),
      Kx = Ox(39463);
    class hx {
      constructor(xx) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new Kx.c, this._scene = xx
      }
      _prepareBuffers() {
        if (this._vertexBuffers[rx.k.PositionKind]) return;
        const xx = [];
        xx.push(1, 1), xx.push(-1, 1), xx.push(-1, -1), xx.push(1, -1), this._vertexBuffers[rx.k.PositionKind] = new rx.k(this._scene.rj(), xx, rx.k.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const xx = [];
        xx.push(0), xx.push(1), xx.push(2), xx.push(0), xx.push(2), xx.push(3), this._indexBuffer = this._scene.rj().createIndexBuffer(xx)
      }
      _getActivePostProcesses(xx) {
        const Hx = this._activePostProcesses;
        Hx.length = 0;
        for (let Ox = 0; Ox < xx.length; Ox++) {
          const rx = xx[Ox];
          rx && Hx.push(rx)
        }
        return Hx
      }
      _rebuild() {
        const xx = this._vertexBuffers[rx.k.PositionKind];
        xx && (xx._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ox = this._scene.activeCamera;
        return !!Ox && (Hx = Hx || this._getActivePostProcesses(Ox._postProcesses), !(!Hx || 0 === Hx.length || !this._scene.postProcessesEnabled) && (Hx[0].activate(Ox, xx, null !== Hx && void 0 !== Hx), !0))
      }
      directRender(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : xx.length;
        const Jx = this._scene.rj();
        for (let tx = 0; tx < cx; tx++) {
          tx < xx.length - 1 ? xx[tx + 1].activate(this._scene.activeCamera || this._scene, Hx?.texture) : (Hx ? Jx.bindFramebuffer(Hx, rx, void 0, void 0, Ox, Kx) : hx || Jx.restoreDefaultFramebuffer(), Jx._debugInsertMarker?.(`post process ${xx[tx].name} output`));
          const cx = xx[tx],
            Sx = cx.apply();
          Sx && (cx.onBeforeRenderObservable.notifyObservers(Sx), this._prepareBuffers(), Jx.bindBuffers(this._vertexBuffers, this._indexBuffer, Sx), Jx.drawElementsType(0, 0, 6), cx.onAfterRenderObservable.notifyObservers(Sx))
        }
        Jx.setDepthBuffer(!0), Jx.setDepthWrite(!0)
      }
      _finalizeFrame(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const hx = this._scene.activeCamera;
        if (!hx) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (rx = rx || this._getActivePostProcesses(hx._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const cx = this._scene.rj();
        for (let Jx = 0, tx = rx.length; Jx < tx; Jx++) {
          const Sx = rx[Jx];
          if (Jx < tx - 1 ? Sx._outputTexture = rx[Jx + 1].activate(hx, Hx?.texture) : (Hx ? (cx.bindFramebuffer(Hx, Ox, void 0, void 0, Kx), Sx._outputTexture = Hx) : (cx.restoreDefaultFramebuffer(), Sx._outputTexture = null), cx._debugInsertMarker?.(`post process ${rx[Jx].name} output`)), xx) break;
          const Dx = Sx.apply();
          Dx && (Sx.onBeforeRenderObservable.notifyObservers(Dx), this._prepareBuffers(), cx.bindBuffers(this._vertexBuffers, this._indexBuffer, Dx), cx.drawElementsType(0, 0, 6), Sx.onAfterRenderObservable.notifyObservers(Dx))
        }
        cx.setDepthBuffer(!0), cx.setDepthWrite(!0), cx.setAlphaMode(0)
      }
      dispose() {
        const xx = this._vertexBuffers[rx.k.PositionKind];
        xx && (xx.dispose(), this._vertexBuffers[rx.k.PositionKind] = null), this._indexBuffer && (this._scene.rj()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  42933: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Sx
    });
    var rx = Ox(42867),
      Kx = Ox(39428);
    const hx = [],
      cx = [];
    let Jx = !1;

    function tx(xx, Hx) {
      for (; xx.length < Hx;) xx.push(void 0)
    }
    class Sx {
      set opaqueSortCompareFn(xx) {
        this._opaqueSortCompareFn = xx || Sx.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(xx) {
        this._alphaTestSortCompareFn = xx || Sx.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(xx) {
        this._transparentSortCompareFn = xx || Sx.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = xx, this._opaqueSubMeshes = new rx.i(256), this._transparentSubMeshes = new rx.i(256), this._alphaTestSubMeshes = new rx.i(256), this._depthOnlySubMeshes = new rx.i(256), this._particleSystems = new rx.i(256), this._spriteManagers = new rx.i(256), this._empty = !0, this._edgesRenderers = new rx.e(16), this.disableDepthPrePass = !1, this._scene = Hx, this.opaqueSortCompareFn = Ox, this.alphaTestSortCompareFn = Kx, this.transparentSortCompareFn = hx
      }
      render(xx, Hx, Ox, rx) {
        let Kx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          cx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Jx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          tx = arguments.length > 8 ? arguments[8] : void 0;
        if (xx) return void xx(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const Sx = this._scene.rj();
        Kx && 0 !== this._depthOnlySubMeshes.length && (Sx.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), Sx.setColorWrite(!0)), hx && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), cx && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const Dx = Sx.getStencilBuffer();
        if (Sx.setStencilBuffer(!1), Hx && this._renderSprites(), Ox && this._renderParticles(rx), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), Jx && (tx || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (Sx.setStencilBuffer(Dx), tx) tx(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const xx = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            xx.length && this._renderTransparent(xx)
          } else this._renderTransparent(this._transparentSubMeshes);
          Sx.setAlphaMode(0)
        }
        if (Sx.setStencilBuffer(!1), hx && this._edgesRenderers.length) {
          for (let xx = 0; xx < this._edgesRenderers.length; xx++) this._edgesRenderers.data[xx].render();
          Sx.setAlphaMode(0)
        }
        Sx.setStencilBuffer(Dx)
      }
      _renderOpaqueSorted(xx) {
        Sx._RenderSorted(xx, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(xx) {
        Sx._RenderSorted(xx, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(xx) {
        Sx._RenderSorted(xx, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(xx, Hx, Ox, rx, hx) {
        let Dx, ox = 0;
        const ix = Ox ? Ox.globalPosition : Sx._ZeroVector;
        if (rx && Hx !== Sx.PainterSortCompare)
          for (; ox < xx.length; ox++) Dx = xx.data[ox], Dx._alphaIndex = Dx.getMesh().alphaIndex, Dx._distanceToCamera = Kx.n.Distance(Dx.Kw().Dtx.centerWorld, ix);
        const Xx = xx.length;
        let Ix = xx.data;
        const jx = Xx !== Ix.length && !Jx;
        if (jx) {
          for (Jx = !0, tx(cx, Xx), ox = 0; ox < Xx; ox++) cx[ox] = Ix[ox];
          Ix = cx
        } else Xx !== Ix.length && (Ix = Ix.slice(0, Xx));
        try {
          Hx && Sx._StableSort(Ix, Xx, Hx), Sx._DrawSorted(Ix, Xx, rx, hx)
        } finally {
          jx && (cx.fill(void 0, 0, Xx), Jx = !1)
        }
      }
      static _DrawSorted(xx, Hx, Ox, rx) {
        let Kx;
        const hx = xx[0].getMesh().qL();
        for (let cx = 0; cx < Hx; cx++) {
          if (Kx = xx[cx], hx._activeMeshesFrozenButKeepClipping && !Kx.isInFrustum(hx._frustumPlanes)) continue;
          let Hx = !1;
          if (Ox) {
            const xx = Kx.Sj();
            if (xx && xx.needDepthPrePass && !rx) {
              Hx = !0;
              const Ox = xx.qL().rj();
              Ox.setColorWrite(!1), Ox.setAlphaMode(0), Kx.render(!1), Ox.setColorWrite(!0)
            }
          }
          const Jx = Kx._renderingMesh;
          !Hx && Jx._renderRunFollower(Kx, Ox) || Kx.render(Ox)
        }
      }
      static _StableSort(xx, Hx, Ox) {
        for (let rx = 0; rx < Hx; rx += 16) {
          const Kx = Math.min(rx + 16, Hx);
          for (let Hx = rx + 1; Hx < Kx; Hx++) {
            const Kx = xx[Hx];
            let hx = rx,
              cx = Hx;
            for (; hx < cx;) {
              const Hx = hx + cx >>> 1;
              Ox(Kx, xx[Hx]) < 0 ? cx = Hx : hx = Hx + 1
            }
            for (let Ox = Hx; Ox > hx; Ox--) xx[Ox] = xx[Ox - 1];
            xx[hx] = Kx
          }
        }
        if (!(Hx <= 16)) {
          tx(hx, Hx);
          try {
            let rx = xx,
              Kx = hx;
            for (let xx = 16; xx < Hx; xx *= 2) {
              for (let cx = 0; cx < Hx; cx += 2 * xx) {
                const hx = Math.min(cx + xx, Hx),
                  Jx = Math.min(cx + 2 * xx, Hx);
                let tx = cx,
                  Sx = hx,
                  Dx = cx;
                if (hx < Jx && Ox(rx[hx], rx[hx - 1]) < 0)
                  for (; tx < hx && Sx < Jx;) Kx[Dx++] = Ox(rx[Sx], rx[tx]) < 0 ? rx[Sx++] : rx[tx++];
                for (; tx < hx;) Kx[Dx++] = rx[tx++];
                for (; Sx < Jx;) Kx[Dx++] = rx[Sx++]
              }
              const hx = Kx;
              Kx = rx, rx = hx
            }
            if (rx !== xx)
              for (let Ox = 0; Ox < Hx; Ox++) xx[Ox] = rx[Ox]
          } finally {
            hx.fill(void 0, 0, Hx)
          }
        }
      }
      static defaultTransparentSortCompare(xx, Hx) {
        return xx._alphaIndex > Hx._alphaIndex ? 1 : xx._alphaIndex < Hx._alphaIndex ? -1 : Sx.backToFrontSortCompare(xx, Hx)
      }
      static backToFrontSortCompare(xx, Hx) {
        return xx._distanceToCamera < Hx._distanceToCamera ? 1 : xx._distanceToCamera > Hx._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(xx, Hx) {
        return xx._distanceToCamera < Hx._distanceToCamera ? -1 : xx._distanceToCamera > Hx._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(xx, Hx) {
        const Ox = xx.getMesh(),
          rx = Hx.getMesh();
        return Ox.material && rx.material ? Ox.material.uniqueId - rx.material.uniqueId : Ox.uniqueId - rx.uniqueId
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
      dispatch(xx, Hx, Ox) {
        void 0 === Hx && (Hx = xx.getMesh()), void 0 === Ox && (Ox = xx.Sj()), null !== Ox && void 0 !== Ox && (Ox.needAlphaBlendingForMesh(Hx) ? this._transparentSubMeshes.push(xx) : Ox.needAlphaTestingForMesh(Hx) ? (Ox.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(xx), this._alphaTestSubMeshes.push(xx)) : (Ox.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(xx), this._opaqueSubMeshes.push(xx)), Hx._renderingGroup = this, Hx._edgesRenderer && Hx.isEnabled() && Hx.isVisible && Hx._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(Hx._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(xx) {
        this._spriteManagers.push(xx), this._empty = !1
      }
      dispatchParticles(xx) {
        this._particleSystems.push(xx), this._empty = !1
      }
      _renderParticles(xx) {
        if (0 === this._particleSystems.length) return;
        const Hx = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let Ox = 0; Ox < this._particleSystems.length; Ox++) {
          const rx = this._particleSystems.data[Ox];
          if (0 === (Hx && Hx.layerMask & rx.layerMask)) continue;
          const Kx = rx.emitter;
          Kx.position && xx && -1 === xx.indexOf(Kx) || this._scene._activeParticles.addCount(rx.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const xx = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let Hx = 0; Hx < this._spriteManagers.length; Hx++) {
          const Ox = this._spriteManagers.data[Hx];
          0 !== (xx && xx.layerMask & Ox.layerMask) && Ox.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    Sx._ZeroVector = Kx.n.Zero()
  },
  42924: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(42933);
    class Kx {}
    class hx {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(xx) {
        this._disableDepthPrePass = xx;
        for (const Hx of this._renderingGroups) Hx.disableDepthPrePass = xx
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(xx) {
        xx !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = xx, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const xx of this._scene.meshes)
          if (xx.YG)
            for (const Hx of xx.YG) Hx._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const xx of this._scene.spriteManagers) xx._wasDispatched = !1;
        for (const xx of this._scene.QG) xx._wasDispatched = !1
      }
      constructor(xx) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new Kx, this._maintainStateBetweenFrames = !1, this._scene = xx;
        for (let Hx = hx.MIN_RENDERINGGROUPS; Hx < hx.MAX_RENDERINGGROUPS; Hx++) this._autoClearDepthStencil[Hx] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(xx) {
        const Hx = xx || 0;
        return this._prepareRenderingGroup(Hx), this._renderingGroups[Hx]
      }
      _clearDepthStencilBuffer() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.rj().clear(null, !1, xx, Hx), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(xx, Hx, Ox, rx) {
        let Kx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          cx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Jx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          tx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Sx = arguments.length > 8 ? arguments[8] : void 0,
          Dx = arguments.length > 9 ? arguments[9] : void 0;
        const ox = this._renderingGroupInfo;
        ox.oN = this._scene, ox.camera = this._scene.activeCamera, ox.renderingManager = this;
        const ix = Dx ?? this._scene.spriteManagers;
        if (ix && rx)
          for (let hx = 0; hx < ix.length; hx++) {
            const xx = ix[hx];
            this.dispatchSprites(xx)
          }
        for (let Xx = hx.MIN_RENDERINGGROUPS; Xx < hx.MAX_RENDERINGGROUPS; Xx++) {
          this._depthStencilBufferAlreadyCleaned = Xx === hx.MIN_RENDERINGGROUPS;
          const Dx = this._renderingGroups[Xx];
          if (!Dx || Dx._empty) continue;
          const ix = 1 << Xx;
          if (ox.renderingGroupId = Xx, this._scene.onBeforeRenderingGroupObservable.notifyObservers(ox, ix), hx.AUTOCLEAR) {
            const xx = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(Xx) : this._autoClearDepthStencil[Xx];
            xx && xx.autoClear && this._clearDepthStencilBuffer(xx.depth, xx.stencil)
          }
          for (let xx = 0, Hx = this._scene._beforeRenderingGroupDrawStage; xx < Hx.length; xx++) {
            Hx[xx].action(Xx)
          }
          Dx.render(xx, rx, Ox, Hx, Kx, cx, Jx, tx, Sx);
          for (let xx = 0, Hx = this._scene._afterRenderingGroupDrawStage; xx < Hx.length; xx++) {
            Hx[xx].action(Xx)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(ox, ix)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let xx = hx.MIN_RENDERINGGROUPS; xx < hx.MAX_RENDERINGGROUPS; xx++) {
            const Hx = this._renderingGroups[xx];
            Hx && Hx.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let xx = hx.MIN_RENDERINGGROUPS; xx < hx.MAX_RENDERINGGROUPS; xx++) {
            const Hx = this._renderingGroups[xx];
            Hx && Hx.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let xx = hx.MIN_RENDERINGGROUPS; xx < hx.MAX_RENDERINGGROUPS; xx++) {
          const Hx = this._renderingGroups[xx];
          Hx && Hx.dispose()
        }
      }
      _prepareRenderingGroup(xx) {
        void 0 === this._renderingGroups[xx] && (this._renderingGroups[xx] = new rx.e(xx, this._scene, this._customOpaqueSortCompareFn[xx], this._customAlphaTestSortCompareFn[xx], this._customTransparentSortCompareFn[xx]), this._renderingGroups[xx].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(xx) {
        this.maintainStateBetweenFrames && xx._wasDispatched || (xx._wasDispatched = !0, this.getRenderingGroup(xx.renderingGroupId).dispatchSprites(xx))
      }
      dispatchParticles(xx) {
        this.maintainStateBetweenFrames && xx._wasDispatched || (xx._wasDispatched = !0, this.getRenderingGroup(xx.renderingGroupId).dispatchParticles(xx))
      }
      dispatch(xx, Hx, Ox) {
        void 0 === Hx && (Hx = xx.getMesh()), this.maintainStateBetweenFrames && xx._wasDispatched || (xx._wasDispatched = !0, this.getRenderingGroup(Hx.renderingGroupId).dispatch(xx, Hx, Ox))
      }
      setRenderingOrder(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[xx] = Hx, this._customAlphaTestSortCompareFn[xx] = Ox, this._customTransparentSortCompareFn[xx] = rx, this._renderingGroups[xx]) {
          const Hx = this._renderingGroups[xx];
          Hx.opaqueSortCompareFn = this._customOpaqueSortCompareFn[xx], Hx.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[xx], Hx.transparentSortCompareFn = this._customTransparentSortCompareFn[xx]
        }
      }
      setRenderingAutoClearDepthStencil(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[xx] = {
          autoClear: Hx,
          depth: Ox,
          stencil: rx
        }
      }
      getAutoClearDepthStencilSetup(xx) {
        return this._autoClearDepthStencil[xx]
      }
    }
    hx.MAX_RENDERINGGROUPS = 4, hx.MIN_RENDERINGGROUPS = 0, hx.AUTOCLEAR = !0
  },
  42631: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx
    });
    class rx {
      constructor(xx) {
        this._supportBlendParametersPerTarget = xx, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(xx) {
        this.setAlphaBlend(xx)
      }
      setAlphaBlend(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[Hx] !== xx && (xx ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[Hx] = xx, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(xx, Hx, Ox, rx) {
        this._blendConstants[0] === xx && this._blendConstants[1] === Hx && this._blendConstants[2] === Ox && this._blendConstants[3] === rx || (this._blendConstants[0] = xx, this._blendConstants[1] = Hx, this._blendConstants[2] = Ox, this._blendConstants[3] = rx, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(xx, Hx, Ox, rx) {
        const Kx = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[Kx + 0] === xx && this._blendFunctionParameters[Kx + 1] === Hx && this._blendFunctionParameters[Kx + 2] === Ox && this._blendFunctionParameters[Kx + 3] === rx || (this._blendFunctionParameters[Kx + 0] = xx, this._blendFunctionParameters[Kx + 1] = Hx, this._blendFunctionParameters[Kx + 2] = Ox, this._blendFunctionParameters[Kx + 3] = rx, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(xx, Hx) {
        const Ox = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[Ox + 0] === xx && this._blendEquationParameters[Ox + 1] === Hx || (this._blendEquationParameters[Ox + 0] = xx, this._blendEquationParameters[Ox + 1] = Hx, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== Hx && (this._numTargets = Hx, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== Ox && (this._blendDisabledTargetsMask = Ox, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (xx.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === Hx || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (Hx > 1 && 0 !== Ox && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & Ox) ? xx.enable(xx.BLEND) : xx.disable(xx.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (xx.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (xx.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const rx = xx;
        if (this._isAlphaBlendDirty) {
          for (let Kx = 0; Kx < Hx; Kx++) {
            const Hx = Kx < this._numTargetEnabled ? Kx : 0;
            this._alphaBlend[Hx] && 0 === (Ox & 1 << Kx) ? rx.enableIndexed(xx.BLEND, Kx) : rx.disableIndexed(xx.BLEND, Kx)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let xx = 0; xx < Hx; xx++) {
            const Hx = xx < this._numTargetEnabled ? 4 * xx : 0;
            rx.blendFuncSeparateIndexed(xx, this._blendFunctionParameters[Hx + 0], this._blendFunctionParameters[Hx + 1], this._blendFunctionParameters[Hx + 2], this._blendFunctionParameters[Hx + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let xx = 0; xx < Hx; xx++) {
            const Hx = xx < this._numTargetEnabled ? 2 * xx : 0;
            rx.blendEquationSeparateIndexed(xx, this._blendEquationParameters[Hx + 0], this._blendEquationParameters[Hx + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(xx, Hx) {
        let Ox = 32774;
        switch (xx) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Hx);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Hx);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, Hx);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, Hx);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, Hx);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, Hx);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, Hx);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, Hx);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, Hx);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, Hx);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Hx);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, Hx);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, Hx);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, Hx);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, Hx);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, Hx);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Hx), Ox = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Hx), Ox = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, Hx);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, Hx)
        }
        this.setAlphaEquationParameters(Ox, Ox, Hx)
      }
    }
  },
  42961: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx
    });
    class rx {}
    rx._IsPickingAvailable = !1
  },
  42849: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => JO,
      i: () => hO
    });
    var rx = Ox(42853),
      Kx = Ox(42610),
      hx = Ox(42624),
      cx = Ox(39463),
      Jx = Ox(42867);
    class tx {
      constructor() {
        this._count = 0, this._data = {}
      }
      xR(xx) {
        this.clear(), xx.forEach(((xx, Hx) => this.add(xx, Hx)))
      }
      get(xx) {
        const Hx = this._data[xx];
        if (void 0 !== Hx) return Hx
      }
      getOrAddWithFactory(xx, Hx) {
        let Ox = this.get(xx);
        return void 0 !== Ox || (Ox = Hx(xx), Ox && this.add(xx, Ox)), Ox
      }
      getOrAdd(xx, Hx) {
        const Ox = this.get(xx);
        return void 0 !== Ox ? Ox : (this.add(xx, Hx), Hx)
      }
      contains(xx) {
        return void 0 !== this._data[xx]
      }
      add(xx, Hx) {
        return void 0 === this._data[xx] && (this._data[xx] = Hx, ++this._count, !0)
      }
      set(xx, Hx) {
        return void 0 !== this._data[xx] && (this._data[xx] = Hx, !0)
      }
      getAndRemove(xx) {
        const Hx = this.get(xx);
        return void 0 !== Hx ? (delete this._data[xx], --this._count, Hx) : null
      }
      remove(xx) {
        return !!this.contains(xx) && (delete this._data[xx], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(xx) {
        for (const Hx in this._data) {
          xx(Hx, this._data[Hx])
        }
      }
      first(xx) {
        for (const Hx in this._data) {
          const Ox = xx(Hx, this._data[Hx]);
          if (Ox) return Ox
        }
        return null
      }
    }
    var Sx = Ox(42760),
      Dx = Ox(39428),
      ox = Ox(42876),
      ix = Ox(42898),
      Xx = Ox(42906);
    class Ix {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        this.source = xx, this.pointerX = Hx, this.pointerY = Ox, this.meshUnderPointer = rx, this.sourceEvent = Kx, this.additionalData = hx
      }
      static CreateNew(xx, Hx, Ox) {
        const rx = xx.qL();
        return new Ix(xx, rx.pointerX, rx.pointerY, rx.meshUnderPointer || xx, Hx, Ox)
      }
      static CreateNewFromSprite(xx, Hx, Ox, rx) {
        return new Ix(xx, Hx.pointerX, Hx.pointerY, Hx.meshUnderPointer, Ox, rx)
      }
      static CreateNewFromScene(xx, Hx) {
        return new Ix(null, xx.pointerX, xx.pointerY, xx.meshUnderPointer, Hx)
      }
      static CreateNewFromPrimitive(xx, Hx, Ox, rx) {
        return new Ix(xx, Hx.x, Hx.y, null, Ox, rx)
      }
    }
    var jx = Ox(42918),
      Nx = Ox(42921),
      Ax = Ox(42924),
      fx = Ox(42937),
      Tx = Ox(42579),
      ax = Ox(39456),
      Px = Ox(42595),
      zx = Ox(42946);
    class Wx {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const xx in Wx.Triggers)
          if (Object.prototype.hasOwnProperty.call(Wx.Triggers, xx)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const xx in Wx.Triggers)
          if (Object.prototype.hasOwnProperty.call(Wx.Triggers, xx)) {
            const Hx = parseInt(xx);
            if (Hx >= 1 && Hx <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(xx) {
        for (const Hx in Wx.Triggers)
          if (Object.prototype.hasOwnProperty.call(Wx.Triggers, Hx)) {
            if (parseInt(Hx) === xx) return !0
          } return !1
      }
    }
    Wx.Triggers = {};
    var Yx, Fx, ux, dx, Gx, bx, Mx, Qx = Ox(42949);
    ! function(xx) {
      xx[xx.Generic = 0] = "Generic", xx[xx.Keyboard = 1] = "Keyboard", xx[xx.Mouse = 2] = "Mouse", xx[xx.Touch = 3] = "Touch", xx[xx.DualShock = 4] = "DualShock", xx[xx.Xbox = 5] = "Xbox", xx[xx.Switch = 6] = "Switch", xx[xx.DualSense = 7] = "DualSense"
    }(Yx || (Yx = {})),
    function(xx) {
      xx[xx.Horizontal = 0] = "Horizontal", xx[xx.Vertical = 1] = "Vertical", xx[xx.LeftClick = 2] = "LeftClick", xx[xx.MiddleClick = 3] = "MiddleClick", xx[xx.RightClick = 4] = "RightClick", xx[xx.BrowserBack = 5] = "BrowserBack", xx[xx.BrowserForward = 6] = "BrowserForward", xx[xx.MouseWheelX = 7] = "MouseWheelX", xx[xx.MouseWheelY = 8] = "MouseWheelY", xx[xx.MouseWheelZ = 9] = "MouseWheelZ", xx[xx.Move = 12] = "Move"
    }(Fx || (Fx = {})),
    function(xx) {
      xx[xx.Horizontal = 0] = "Horizontal", xx[xx.Vertical = 1] = "Vertical", xx[xx.LeftClick = 2] = "LeftClick", xx[xx.MiddleClick = 3] = "MiddleClick", xx[xx.RightClick = 4] = "RightClick", xx[xx.BrowserBack = 5] = "BrowserBack", xx[xx.BrowserForward = 6] = "BrowserForward", xx[xx.MouseWheelX = 7] = "MouseWheelX", xx[xx.MouseWheelY = 8] = "MouseWheelY", xx[xx.MouseWheelZ = 9] = "MouseWheelZ", xx[xx.DeltaHorizontal = 10] = "DeltaHorizontal", xx[xx.DeltaVertical = 11] = "DeltaVertical"
    }(ux || (ux = {})),
    function(xx) {
      xx[xx.Cross = 0] = "Cross", xx[xx.Circle = 1] = "Circle", xx[xx.Square = 2] = "Square", xx[xx.Triangle = 3] = "Triangle", xx[xx.L1 = 4] = "L1", xx[xx.R1 = 5] = "R1", xx[xx.L2 = 6] = "L2", xx[xx.R2 = 7] = "R2", xx[xx.Share = 8] = "Share", xx[xx.Options = 9] = "Options", xx[xx.L3 = 10] = "L3", xx[xx.R3 = 11] = "R3", xx[xx.DPadUp = 12] = "DPadUp", xx[xx.DPadDown = 13] = "DPadDown", xx[xx.DPadLeft = 14] = "DPadLeft", xx[xx.DPadRight = 15] = "DPadRight", xx[xx.Home = 16] = "Home", xx[xx.TouchPad = 17] = "TouchPad", xx[xx.LStickXAxis = 18] = "LStickXAxis", xx[xx.LStickYAxis = 19] = "LStickYAxis", xx[xx.RStickXAxis = 20] = "RStickXAxis", xx[xx.RStickYAxis = 21] = "RStickYAxis"
    }(dx || (dx = {})),
    function(xx) {
      xx[xx.Cross = 0] = "Cross", xx[xx.Circle = 1] = "Circle", xx[xx.Square = 2] = "Square", xx[xx.Triangle = 3] = "Triangle", xx[xx.L1 = 4] = "L1", xx[xx.R1 = 5] = "R1", xx[xx.L2 = 6] = "L2", xx[xx.R2 = 7] = "R2", xx[xx.Create = 8] = "Create", xx[xx.Options = 9] = "Options", xx[xx.L3 = 10] = "L3", xx[xx.R3 = 11] = "R3", xx[xx.DPadUp = 12] = "DPadUp", xx[xx.DPadDown = 13] = "DPadDown", xx[xx.DPadLeft = 14] = "DPadLeft", xx[xx.DPadRight = 15] = "DPadRight", xx[xx.Home = 16] = "Home", xx[xx.TouchPad = 17] = "TouchPad", xx[xx.LStickXAxis = 18] = "LStickXAxis", xx[xx.LStickYAxis = 19] = "LStickYAxis", xx[xx.RStickXAxis = 20] = "RStickXAxis", xx[xx.RStickYAxis = 21] = "RStickYAxis"
    }(Gx || (Gx = {})),
    function(xx) {
      xx[xx.A = 0] = "A", xx[xx.B = 1] = "B", xx[xx.X = 2] = "X", xx[xx.Y = 3] = "Y", xx[xx.LB = 4] = "LB", xx[xx.RB = 5] = "RB", xx[xx.LT = 6] = "LT", xx[xx.RT = 7] = "RT", xx[xx.Back = 8] = "Back", xx[xx.Start = 9] = "Start", xx[xx.LS = 10] = "LS", xx[xx.RS = 11] = "RS", xx[xx.DPadUp = 12] = "DPadUp", xx[xx.DPadDown = 13] = "DPadDown", xx[xx.DPadLeft = 14] = "DPadLeft", xx[xx.DPadRight = 15] = "DPadRight", xx[xx.Home = 16] = "Home", xx[xx.LStickXAxis = 17] = "LStickXAxis", xx[xx.LStickYAxis = 18] = "LStickYAxis", xx[xx.RStickXAxis = 19] = "RStickXAxis", xx[xx.RStickYAxis = 20] = "RStickYAxis"
    }(bx || (bx = {})),
    function(xx) {
      xx[xx.B = 0] = "B", xx[xx.A = 1] = "A", xx[xx.Y = 2] = "Y", xx[xx.X = 3] = "X", xx[xx.L = 4] = "L", xx[xx.R = 5] = "R", xx[xx.ZL = 6] = "ZL", xx[xx.ZR = 7] = "ZR", xx[xx.Minus = 8] = "Minus", xx[xx.Plus = 9] = "Plus", xx[xx.LS = 10] = "LS", xx[xx.RS = 11] = "RS", xx[xx.DPadUp = 12] = "DPadUp", xx[xx.DPadDown = 13] = "DPadDown", xx[xx.DPadLeft = 14] = "DPadLeft", xx[xx.DPadRight = 15] = "DPadRight", xx[xx.Home = 16] = "Home", xx[xx.Capture = 17] = "Capture", xx[xx.LStickXAxis = 18] = "LStickXAxis", xx[xx.LStickYAxis = 19] = "LStickYAxis", xx[xx.RStickXAxis = 20] = "RStickXAxis", xx[xx.RStickYAxis = 21] = "RStickYAxis"
    }(Mx || (Mx = {}));
    var mx = Ox(42954);
    class sx {
      static CreateDeviceEvent(xx, Hx, Ox, rx, Kx, hx, cx) {
        switch (xx) {
          case Yx.Keyboard:
            return this._CreateKeyboardEvent(Ox, rx, Kx, hx);
          case Yx.Mouse:
            if (Ox === Fx.MouseWheelX || Ox === Fx.MouseWheelY || Ox === Fx.MouseWheelZ) return this._CreateWheelEvent(xx, Hx, Ox, rx, Kx, hx);
          case Yx.Touch:
            return this._CreatePointerEvent(xx, Hx, Ox, rx, Kx, hx, cx);
          default:
            throw `Unable to generate event for device ${Yx[xx]}`
        }
      }
      static _CreatePointerEvent(xx, Hx, Ox, rx, Kx, hx, cx) {
        const Jx = this._CreateMouseEvent(xx, Hx, Ox, rx, Kx, hx);
        xx === Yx.Mouse ? (Jx.deviceType = Yx.Mouse, Jx.pointerId = 1, Jx.pointerType = "mouse") : (Jx.deviceType = Yx.Touch, Jx.pointerId = cx ?? Hx, Jx.pointerType = "touch");
        let tx = 0;
        return tx += Kx.pollInput(xx, Hx, Fx.LeftClick), tx += 2 * Kx.pollInput(xx, Hx, Fx.RightClick), tx += 4 * Kx.pollInput(xx, Hx, Fx.MiddleClick), Jx.buttons = tx, Ox === Fx.Move ? Jx.type = "pointermove" : Ox >= Fx.LeftClick && Ox <= Fx.RightClick && (Jx.type = 1 === rx ? "pointerdown" : "pointerup", Jx.button = Ox - 2), Jx
      }
      static _CreateWheelEvent(xx, Hx, Ox, rx, Kx, hx) {
        const cx = this._CreateMouseEvent(xx, Hx, Ox, rx, Kx, hx);
        switch (cx.pointerId = 1, cx.type = "wheel", cx.deltaMode = mx.e.DOM_DELTA_PIXEL, cx.deltaX = 0, cx.deltaY = 0, cx.deltaZ = 0, Ox) {
          case Fx.MouseWheelX:
            cx.deltaX = rx;
            break;
          case Fx.MouseWheelY:
            cx.deltaY = rx;
            break;
          case Fx.MouseWheelZ:
            cx.deltaZ = rx
        }
        return cx
      }
      static _CreateMouseEvent(xx, Hx, Ox, rx, Kx, hx) {
        const cx = this._CreateEvent(hx),
          Jx = Kx.pollInput(xx, Hx, Fx.Horizontal),
          tx = Kx.pollInput(xx, Hx, Fx.Vertical);
        return hx ? (cx.movementX = 0, cx.movementY = 0, cx.offsetX = cx.movementX - hx.getBoundingClientRect().x, cx.offsetY = cx.movementY - hx.getBoundingClientRect().y) : (cx.movementX = Kx.pollInput(xx, Hx, 10), cx.movementY = Kx.pollInput(xx, Hx, 11), cx.offsetX = 0, cx.offsetY = 0), this._CheckNonCharacterKeys(cx, Kx), cx.clientX = Jx, cx.clientY = tx, cx.x = Jx, cx.y = tx, cx.deviceType = xx, cx.deviceSlot = Hx, cx.inputIndex = Ox, cx
      }
      static _CreateKeyboardEvent(xx, Hx, Ox, rx) {
        const Kx = this._CreateEvent(rx);
        return this._CheckNonCharacterKeys(Kx, Ox), Kx.deviceType = Yx.Keyboard, Kx.deviceSlot = 0, Kx.inputIndex = xx, Kx.type = 1 === Hx ? "keydown" : "keyup", Kx.key = String.fromCharCode(xx), Kx.keyCode = xx, Kx
      }
      static _CheckNonCharacterKeys(xx, Hx) {
        const Ox = Hx.isDeviceAvailable(Yx.Keyboard),
          rx = Ox && 1 === Hx.pollInput(Yx.Keyboard, 0, 18),
          Kx = Ox && 1 === Hx.pollInput(Yx.Keyboard, 0, 17),
          hx = Ox && (1 === Hx.pollInput(Yx.Keyboard, 0, 91) || 1 === Hx.pollInput(Yx.Keyboard, 0, 92) || 1 === Hx.pollInput(Yx.Keyboard, 0, 93)),
          cx = Ox && 1 === Hx.pollInput(Yx.Keyboard, 0, 16);
        xx.altKey = rx, xx.ctrlKey = Kx, xx.metaKey = hx, xx.shiftKey = cx
      }
      static _CreateEvent(xx) {
        const Hx = {
          preventDefault: () => {}
        };
        return Hx.target = xx, Hx
      }
    }
    class nx {
      constructor(xx, Hx, Ox) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(xx, Hx, ((xx, Hx, rx, Kx) => {
          const hx = sx.CreateDeviceEvent(xx, Hx, rx, Kx, this);
          Ox(xx, Hx, hx)
        })) : this._createDummyNativeInput()
      }
      pollInput(xx, Hx, Ox) {
        return this._nativeInput.pollInput(xx, Hx, Ox)
      }
      isDeviceAvailable(xx) {
        return xx === Yx.Mouse || xx === Yx.Touch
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
    const lx = Object.keys(Fx).length / 2;
    class ex {
      constructor(xx, Hx, Ox, Kx) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = rx.h.IsSafari(), this._usingMacOs = (0, Tx.e)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = xx => {}, this._keyboardUpEvent = xx => {}, this._keyboardBlurEvent = xx => {}, this._pointerMoveEvent = xx => {}, this._pointerDownEvent = xx => {}, this._pointerUpEvent = xx => {}, this._pointerCancelEvent = xx => {}, this._pointerCancelTouch = xx => {}, this._pointerLeaveEvent = xx => {}, this._pointerWheelEvent = xx => {}, this._pointerBlurEvent = xx => {}, this._pointerMacOsChromeOutEvent = xx => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, Tx.e)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, Tx.e)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = xx => {}, this._gamepadDisconnectedEvent = xx => {}, this._eventPrefix = rx.h.GetPointerPrefix(xx), this._engine = xx, this._onDeviceConnected = Hx, this._onDeviceDisconnected = Ox, this._onInputChanged = Kx, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(xx, Hx, Ox) {
        const Kx = this._inputs[xx][Hx];
        if (!Kx) throw `Unable to find device ${Yx[xx]}`;
        xx >= Yx.DualShock && xx <= Yx.DualSense && this._updateDevice(xx, Hx, Ox);
        const hx = Kx[Ox];
        if (void 0 === hx) throw `Unable to find input ${Ox} for device ${Yx[xx]} in slot ${Hx}`;
        return Ox === Fx.Move && rx.h.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), hx
      }
      isDeviceAvailable(xx) {
        return void 0 !== this._inputs[xx]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const xx = this?._engine.getInputElement();
        if (xx && (!this._eventsAttached || this._elementToAttachTo !== xx)) {
          if (this._disableEvents(), this._inputs)
            for (const xx of this._inputs)
              if (xx)
                for (const Hx in xx) {
                  const Ox = xx[+Hx];
                  if (Ox)
                    for (let xx = 0; xx < Ox.length; xx++) Ox[xx] = 0
                }
          this._elementToAttachTo = xx, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const xx = navigator.getGamepads();
          for (const Hx of xx) Hx && this._addGamePad(Hx)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(Yx.Mouse, 0, 0, 0)
      }
      _addGamePad(xx) {
        const Hx = this._getGamepadDeviceType(xx.id),
          Ox = xx.index;
        this._gamepads = this._gamepads || new Array(xx.index + 1), this._registerDevice(Hx, Ox, xx.buttons.length + xx.axes.length), this._gamepads[Ox] = Hx
      }
      _addPointerDevice(xx, Hx, Ox, rx) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(xx, Hx, lx);
        const Kx = this._inputs[xx][Hx];
        Kx[0] = Ox, Kx[1] = rx
      }
      _registerDevice(xx, Hx, Ox) {
        if (void 0 === Hx) throw `Unable to register device ${Yx[xx]} to undefined slot.`;
        if (this._inputs[xx] || (this._inputs[xx] = {}), !this._inputs[xx][Hx]) {
          const rx = new Array(Ox);
          rx.fill(0), this._inputs[xx][Hx] = rx, this._onDeviceConnected(xx, Hx)
        }
      }
      _unregisterDevice(xx, Hx) {
        this._inputs[xx][Hx] && (delete this._inputs[xx][Hx], this._onDeviceDisconnected(xx, Hx))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = xx => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Yx.Keyboard, 0, 255));
          const Hx = this._inputs[Yx.Keyboard][0];
          if (Hx) {
            Hx[xx.keyCode] = 1;
            const Ox = xx;
            Ox.inputIndex = xx.keyCode, this._usingMacOs && xx.metaKey && "Meta" !== xx.key && (this._metaKeys.includes(xx.keyCode) || this._metaKeys.push(xx.keyCode)), this._onInputChanged(Yx.Keyboard, 0, Ox)
          }
        }, this._keyboardUpEvent = xx => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Yx.Keyboard, 0, 255));
          const Hx = this._inputs[Yx.Keyboard][0];
          if (Hx) {
            Hx[xx.keyCode] = 0;
            const Ox = xx;
            if (Ox.inputIndex = xx.keyCode, this._usingMacOs && "Meta" === xx.key && this._metaKeys.length > 0) {
              for (const xx of this._metaKeys) {
                const Ox = sx.CreateDeviceEvent(Yx.Keyboard, 0, xx, 0, this, this._elementToAttachTo);
                Hx[xx] = 0, this._onInputChanged(Yx.Keyboard, 0, Ox)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(Yx.Keyboard, 0, Ox)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const xx = this._inputs[Yx.Keyboard][0];
            for (let Hx = 0; Hx < xx.length; Hx++)
              if (0 !== xx[Hx]) {
                xx[Hx] = 0;
                const Ox = sx.CreateDeviceEvent(Yx.Keyboard, 0, Hx, 0, this, this._elementToAttachTo);
                this._onInputChanged(Yx.Keyboard, 0, Ox)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, Tx.e)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let rx = 0; rx < this._maxTouchPoints; rx++) this._activeTouchIds[rx] = -1;
        this._pointerMoveEvent = xx => {
          const Hx = this._getPointerType(xx);
          let Ox = Hx === Yx.Mouse ? 0 : this._activeTouchIds.indexOf(xx.pointerId);
          if (Hx === Yx.Touch && -1 === Ox) {
            if (0 === xx.buttons) return;
            const Kx = this._activeTouchIds.indexOf(-1);
            if (!(Kx >= 0)) return void rx.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            Ox = Kx, this._activeTouchIds[Kx] = xx.pointerId, this._onDeviceConnected(Hx, Ox)
          }
          this._inputs[Hx] || (this._inputs[Hx] = {}), this._inputs[Hx][Ox] || this._addPointerDevice(Hx, Ox, xx.clientX, xx.clientY);
          const Kx = this._inputs[Hx][Ox];
          if (Kx) {
            const rx = xx;
            rx.inputIndex = Fx.Move, Kx[Fx.Horizontal] = xx.clientX, Kx[Fx.Vertical] = xx.clientY, Hx === Yx.Touch && 0 === Kx[Fx.LeftClick] && (Kx[Fx.LeftClick] = 1), void 0 === xx.pointerId && (xx.pointerId = this._mouseId), this._onInputChanged(Hx, Ox, rx), this._usingSafari || -1 === xx.button || (rx.inputIndex = xx.button + 2, Kx[xx.button + 2] = Kx[xx.button + 2] ? 0 : 1, this._onInputChanged(Hx, Ox, rx))
          }
        }, this._pointerDownEvent = xx => {
          const Hx = this._getPointerType(xx);
          let Ox = Hx === Yx.Mouse ? 0 : xx.pointerId;
          if (Hx === Yx.Touch) {
            let Hx = this._activeTouchIds.indexOf(xx.pointerId);
            if (-1 === Hx && (Hx = this._activeTouchIds.indexOf(-1)), !(Hx >= 0)) return void rx.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            Ox = Hx, this._activeTouchIds[Hx] = xx.pointerId
          }
          this._inputs[Hx] || (this._inputs[Hx] = {}), this._inputs[Hx][Ox] ? Hx === Yx.Touch && this._onDeviceConnected(Hx, Ox) : this._addPointerDevice(Hx, Ox, xx.clientX, xx.clientY);
          const Kx = this._inputs[Hx][Ox];
          if (Kx) {
            const rx = Kx[Fx.Horizontal],
              cx = Kx[Fx.Vertical];
            if (Hx === Yx.Mouse) {
              if (void 0 === xx.pointerId && (xx.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (hx) {}
            } else if (xx.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(xx.pointerId)
            } catch (hx) {}
            Kx[Fx.Horizontal] = xx.clientX, Kx[Fx.Vertical] = xx.clientY, Kx[xx.button + 2] = 1;
            const Jx = xx;
            Jx.inputIndex = xx.button + 2, this._onInputChanged(Hx, Ox, Jx), rx === xx.clientX && cx === xx.clientY || (Jx.inputIndex = Fx.Move, this._onInputChanged(Hx, Ox, Jx))
          }
        }, this._pointerUpEvent = xx => {
          const Hx = this._getPointerType(xx),
            Ox = Hx === Yx.Mouse ? 0 : this._activeTouchIds.indexOf(xx.pointerId);
          if (Hx === Yx.Touch) {
            if (-1 === Ox) return;
            this._activeTouchIds[Ox] = -1
          }
          const rx = this._inputs[Hx]?.[Ox];
          let Kx = xx.button,
            hx = rx && 0 !== rx[Kx + 2];
          if (!hx && this._isUsingFirefox && this._usingMacOs && rx && (Kx = 2 === Kx ? 0 : 2, hx = 0 !== rx[Kx + 2]), hx) {
            const hx = rx[Fx.Horizontal],
              cx = rx[Fx.Vertical];
            rx[Fx.Horizontal] = xx.clientX, rx[Fx.Vertical] = xx.clientY, rx[Kx + 2] = 0;
            const Jx = xx;
            void 0 === xx.pointerId && (xx.pointerId = this._mouseId), hx === xx.clientX && cx === xx.clientY || (Jx.inputIndex = Fx.Move, this._onInputChanged(Hx, Ox, Jx)), Jx.inputIndex = Kx + 2, Hx === Yx.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : xx.pointerId && this._elementToAttachTo.hasPointerCapture?.(xx.pointerId) && this._elementToAttachTo.releasePointerCapture(xx.pointerId), this._onInputChanged(Hx, Ox, Jx), Hx === Yx.Touch && this._onDeviceDisconnected(Hx, Ox)
          }
        }, this._pointerCancelTouch = xx => {
          const Hx = this._activeTouchIds.indexOf(xx);
          if (-1 === Hx) return;
          this._elementToAttachTo.hasPointerCapture?.(xx) && this._elementToAttachTo.releasePointerCapture(xx), this._inputs[Yx.Touch][Hx][Fx.LeftClick] = 0;
          const Ox = sx.CreateDeviceEvent(Yx.Touch, Hx, Fx.LeftClick, 0, this, this._elementToAttachTo, xx);
          this._onInputChanged(Yx.Touch, Hx, Ox), this._activeTouchIds[Hx] = -1, this._onDeviceDisconnected(Yx.Touch, Hx)
        }, this._pointerCancelEvent = xx => {
          if ("mouse" === xx.pointerType) {
            const xx = this._inputs[Yx.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Hx = Fx.LeftClick; Hx <= Fx.BrowserForward; Hx++)
              if (1 === xx[Hx]) {
                xx[Hx] = 0;
                const Ox = sx.CreateDeviceEvent(Yx.Mouse, 0, Hx, 0, this, this._elementToAttachTo);
                this._onInputChanged(Yx.Mouse, 0, Ox)
              }
          } else this._pointerCancelTouch(xx.pointerId)
        }, this._pointerLeaveEvent = xx => {
          "pen" === xx.pointerType && this._pointerCancelTouch(xx.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let xx = !1;
        const Hx = function() {};
        try {
          const Ox = Object.defineProperty({}, "passive", {
            get: function() {
              xx = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", Hx, Ox), this._elementToAttachTo.removeEventListener("test", Hx, Ox)
        } catch (Ox) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(Yx.Mouse)) {
            const xx = this._inputs[Yx.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Hx = Fx.LeftClick; Hx <= Fx.BrowserForward; Hx++)
              if (1 === xx[Hx]) {
                xx[Hx] = 0;
                const Ox = sx.CreateDeviceEvent(Yx.Mouse, 0, Hx, 0, this, this._elementToAttachTo);
                this._onInputChanged(Yx.Mouse, 0, Ox)
              }
          }
          if (this.isDeviceAvailable(Yx.Touch)) {
            const xx = this._inputs[Yx.Touch];
            for (let Hx = 0; Hx < this._activeTouchIds.length; Hx++) {
              const Ox = this._activeTouchIds[Hx];
              if (this._elementToAttachTo.hasPointerCapture?.(Ox) && this._elementToAttachTo.releasePointerCapture(Ox), -1 !== Ox && 1 === xx[Hx]?.[Fx.LeftClick]) {
                xx[Hx][Fx.LeftClick] = 0;
                const rx = sx.CreateDeviceEvent(Yx.Touch, Hx, Fx.LeftClick, 0, this, this._elementToAttachTo, Ox);
                this._onInputChanged(Yx.Touch, Hx, rx), this._activeTouchIds[Hx] = -1, this._onDeviceDisconnected(Yx.Touch, Hx)
              }
            }
          }
        }, this._pointerWheelEvent = xx => {
          const Hx = Yx.Mouse;
          this._inputs[Hx] || (this._inputs[Hx] = []), this._inputs[Hx][0] || (this._pointerActive = !0, this._registerDevice(Hx, 0, lx));
          const Ox = this._inputs[Hx][0];
          if (Ox) {
            Ox[Fx.MouseWheelX] = xx.deltaX || 0, Ox[Fx.MouseWheelY] = xx.deltaY || xx.wheelDelta || 0, Ox[Fx.MouseWheelZ] = xx.deltaZ || 0;
            const rx = xx;
            void 0 === xx.pointerId && (xx.pointerId = this._mouseId), 0 !== Ox[Fx.MouseWheelX] && (rx.inputIndex = Fx.MouseWheelX, this._onInputChanged(Hx, 0, rx)), 0 !== Ox[Fx.MouseWheelY] && (rx.inputIndex = Fx.MouseWheelY, this._onInputChanged(Hx, 0, rx)), 0 !== Ox[Fx.MouseWheelZ] && (rx.inputIndex = Fx.MouseWheelZ, this._onInputChanged(Hx, 0, rx))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = xx => {
          xx.buttons > 1 && this._pointerCancelEvent(xx)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!xx && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(Yx.Mouse)) {
            const xx = this._inputs[Yx.Mouse][0];
            xx[Fx.MouseWheelX] = 0, xx[Fx.MouseWheelY] = 0, xx[Fx.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = xx => {
          this._addGamePad(xx.gamepad)
        }, this._gamepadDisconnectedEvent = xx => {
          if (this._gamepads) {
            const Hx = this._getGamepadDeviceType(xx.gamepad.id),
              Ox = xx.gamepad.index;
            this._unregisterDevice(Hx, Ox), delete this._gamepads[Ox]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(xx, Hx, Ox) {
        const rx = navigator.getGamepads()[Hx];
        if (rx && xx === this._gamepads[Hx]) {
          const Kx = this._inputs[xx][Hx];
          Ox >= rx.buttons.length ? Kx[Ox] = rx.axes[Ox - rx.buttons.length].valueOf() : Kx[Ox] = rx.buttons[Ox].value
        }
      }
      _getGamepadDeviceType(xx) {
        return -1 !== xx.indexOf("054c") ? -1 !== xx.indexOf("0ce6") ? Yx.DualSense : Yx.DualShock : -1 !== xx.indexOf("Xbox One") || -1 !== xx.search("Xbox 360") || -1 !== xx.search("xinput") || -1 !== xx.indexOf("045e") && -1 === xx.indexOf("Surface Dock") ? Yx.Xbox : -1 !== xx.indexOf("057e") ? Yx.Switch : Yx.Generic
      }
      _getPointerType(xx) {
        let Hx = Yx.Mouse;
        return ("touch" === xx.pointerType || "pen" === xx.pointerType || xx.touches) && (Hx = Yx.Touch), Hx
      }
    }
    class px {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = Hx, this.deviceSlot = Ox, this.onInputChangedObservable = new cx.c, this._deviceInputSystem = xx
      }
      getInput(xx) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, xx)
      }
    }
    class Ex {
      constructor(xx) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = xx => {
          for (let Hx = 0; Hx < this._devices.length; Hx++) {
            const Ox = this._devices[Hx];
            for (const rx in Ox) {
              const Ox = +rx;
              xx._addDevice(new px(this._deviceInputSystem, Hx, Ox))
            }
          }
          this._registeredManagers.push(xx)
        }, this.unregisterManager = xx => {
          const Hx = this._registeredManagers.indexOf(xx);
          Hx > -1 && this._registeredManagers.splice(Hx, 1)
        };
        const Hx = Object.keys(Yx).length / 2;
        this._devices = new Array(Hx);
        const Ox = (xx, Hx) => {
            this._devices[xx] || (this._devices[xx] = new Array), this._devices[xx][Hx] || (this._devices[xx][Hx] = Hx);
            for (const Ox of this._registeredManagers) {
              const rx = new px(this._deviceInputSystem, xx, Hx);
              Ox._addDevice(rx)
            }
          },
          rx = (xx, Hx) => {
            this._devices[xx]?.[Hx] && delete this._devices[xx][Hx];
            for (const Ox of this._registeredManagers) Ox._removeDevice(xx, Hx)
          },
          Kx = (xx, Hx, Ox) => {
            if (Ox)
              for (const rx of this._registeredManagers) rx._onInputChanged(xx, Hx, Ox)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new nx(Ox, rx, Kx) : this._deviceInputSystem = new ex(xx, Ox, rx, Kx)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class Rx {
      getDeviceSource(xx, Hx) {
        if (void 0 === Hx) {
          if (void 0 === this._firstDevice[xx]) return null;
          Hx = this._firstDevice[xx]
        }
        return this._devices[xx] && void 0 !== this._devices[xx][Hx] ? this._devices[xx][Hx] : null
      }
      getDeviceSources(xx) {
        return this._devices[xx] ? this._devices[xx].filter((xx => !!xx)) : []
      }
      constructor(xx) {
        const Hx = Object.keys(Yx).length / 2;
        this._devices = new Array(Hx), this._firstDevice = new Array(Hx), this._engine = xx, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new Ex(xx)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new cx.c((xx => {
          for (const Hx of this._devices)
            if (Hx)
              for (const Ox of Hx) Ox && this.onDeviceConnectedObservable.notifyObserver(xx, Ox)
        })), this.onDeviceDisconnectedObservable = new cx.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = xx.gL.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.gL.remove(this._onDisposeObserver)
      }
      _addDevice(xx) {
        this._devices[xx.deviceType] || (this._devices[xx.deviceType] = []), this._devices[xx.deviceType][xx.deviceSlot] || (this._devices[xx.deviceType][xx.deviceSlot] = xx, this._updateFirstDevices(xx.deviceType)), this.onDeviceConnectedObservable.notifyObservers(xx)
      }
      _removeDevice(xx, Hx) {
        const Ox = this._devices[xx]?.[Hx];
        this.onDeviceDisconnectedObservable.notifyObservers(Ox), this._devices[xx]?.[Hx] && delete this._devices[xx][Hx], this._updateFirstDevices(xx)
      }
      _onInputChanged(xx, Hx, Ox) {
        this._devices[xx]?.[Hx]?.onInputChangedObservable.notifyObservers(Ox)
      }
      _updateFirstDevices(xx) {
        switch (xx) {
          case Yx.Keyboard:
          case Yx.Mouse:
            this._firstDevice[xx] = 0;
            break;
          case Yx.Touch:
          case Yx.DualSense:
          case Yx.DualShock:
          case Yx.Xbox:
          case Yx.Switch:
          case Yx.Generic: {
            delete this._firstDevice[xx];
            const Hx = this._devices[xx];
            if (Hx)
              for (let Ox = 0; Ox < Hx.length; Ox++)
                if (Hx[Ox]) {
                  this._firstDevice[xx] = Ox;
                  break
                } break
          }
        }
      }
    }
    var Ux = Ox(42961);
    class qx {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get aJ() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(xx) {
        this._singleClick = xx
      }
      set aJ(xx) {
        this._doubleClick = xx
      }
      set hasSwiped(xx) {
        this._hasSwiped = xx
      }
      set ignore(xx) {
        this._ignore = xx
      }
    }
    class Lx {
      constructor(xx) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new Dx.m(0, 0), this._previousStartingPointerPosition = new Dx.m(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = xx || ax.c.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(xx) {
        return this._meshUnderPointerId[xx] || null
      }
      get unTranslatedPointer() {
        return new Dx.m(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(xx) {
        this._pointerX = xx
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(xx) {
        this._pointerY = xx
      }
      _updatePointerPosition(xx) {
        const Hx = this._scene.rj().getInputElementClientRect();
        Hx && (this._pointerX = xx.clientX - Hx.left, this._pointerY = xx.clientY - Hx.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(xx, Hx) {
        const Ox = this._scene,
          rx = Ox.rj(),
          Kx = rx.getInputElement();
        Kx && (Kx.tabIndex = rx.canvasTabIndex, Ox.doNotHandleCursors || (Kx.style.cursor = Ox.defaultCursor)), this._setCursorAndPointerOverMesh(xx, Hx, Ox);
        for (const Jx of Ox._pointerMoveStage) {
          xx = xx || this._pickMove(Hx);
          const Ox = !!xx?.pickedMesh;
          xx = Jx.action(this._unTranslatedPointerX, this._unTranslatedPointerY, xx, Ox, Kx)
        }
        const hx = Hx.inputIndex >= Fx.MouseWheelX && Hx.inputIndex <= Fx.MouseWheelZ ? zx.d.POINTERWHEEL : zx.d.POINTERMOVE;
        let cx;
        Ox.onPointerMove && (xx = xx || this._pickMove(Hx), Ox.onPointerMove(Hx, xx, hx)), xx ? (cx = new zx.k(hx, Hx, xx), this._setRayOnPointerInfo(xx, Hx)) : (cx = new zx.k(hx, Hx, null, this), this._movePointerInfo = cx), Ox.onPointerObservable.hasObservers() && Ox.onPointerObservable.notifyObservers(cx, hx)
      }
      _setRayOnPointerInfo(xx, Hx) {
        const Ox = this._scene;
        xx && Ux.b._IsPickingAvailable && (xx.ray || (xx.ray = Ox.createPickingRay(Hx.offsetX, Hx.offsetY, Dx.b.Identity(), Ox.activeCamera)))
      }
      _addCameraPointerObserver(xx, Hx) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(xx, Hx)
      }
      _removeCameraPointerObserver(xx) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(xx)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(xx, Hx, Ox) {
        const rx = this._scene,
          Kx = new zx.g(Ox, Hx, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return xx && (Kx.originalPickingInfo = xx, Kx.ray = xx.ray, "xr-near" === Hx.pointerType && xx.originMesh && (Kx.nearInteractionPickingInfo = xx)), rx.onPrePointerObservable.notifyObservers(Kx, Ox), !!Kx.skipOnPointerObservable
      }
      _pickMove(xx) {
        const Hx = this._scene,
          Ox = Hx.EX(this._unTranslatedPointerX, this._unTranslatedPointerY, Hx.pointerMovePredicate, Hx.pointerMoveFastCheck, Hx.cameraToUseForPointers, Hx.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(Ox, xx, Hx), Ox
      }
      _updateMeshUnderPointer() {
        const xx = this._scene;
        if (!xx.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || xx.skipPointerMovePicking || !xx.cameraToUseForPointers && !xx.activeCamera) return;
        this._ensurePointerMovePredicate();
        const Hx = this._pointerX,
          Ox = this._pointerY,
          rx = this._unTranslatedPointerX,
          Kx = this._unTranslatedPointerY;
        for (const hx of this._latestPointerMoveEvents.values()) this._pointerX = hx.pointerX, this._pointerY = hx.pointerY, this._unTranslatedPointerX = hx.unTranslatedPointerX, this._unTranslatedPointerY = hx.unTranslatedPointerY, this._pickMove(hx.event);
        this._pointerX = Hx, this._pointerY = Ox, this._unTranslatedPointerX = rx, this._unTranslatedPointerY = Kx
      }
      _ensurePointerMovePredicate() {
        const xx = this._scene;
        xx.pointerMovePredicate || (xx.pointerMovePredicate = Hx => (Hx._isPointerMovePickable ?? Hx.XN) && Hx.isVisible && Hx.isReady() && Hx.isEnabled() && (Hx.enablePointerMoveEvents || xx.constantlyUpdateMeshUnderPointer || null !== Hx._getActionManagerForTrigger()) && (!xx.cameraToUseForPointers || 0 !== (xx.cameraToUseForPointers.layerMask & Hx.layerMask)))
      }
      _setCursorAndPointerOverMesh(xx, Hx, Ox) {
        const rx = Ox.rj().getInputElement();
        if (xx?.pickedMesh) {
          if (this.setPointerOverMesh(xx.pickedMesh, Hx.pointerId, xx, Hx), !Ox.doNotHandleCursors && rx && this._pointerOverMesh) {
            const xx = this._pointerOverMesh._getActionManagerForTrigger();
            xx && xx.hasPointerTriggers && (rx.style.cursor = xx.hoverCursor || Ox.hoverCursor)
          }
        } else this.setPointerOverMesh(null, Hx.pointerId, xx, Hx)
      }
      simulatePointerMove(xx, Hx) {
        const Ox = new PointerEvent("pointermove", Hx);
        Ox.inputIndex = Fx.Move, this._checkPrePointerObservable(xx, Ox, zx.d.POINTERMOVE) || this._processPointerMove(xx, Ox)
      }
      simulatePointerDown(xx, Hx) {
        const Ox = new PointerEvent("pointerdown", Hx);
        Ox.inputIndex = Ox.button + 2, this._checkPrePointerObservable(xx, Ox, zx.d.POINTERDOWN) || this._processPointerDown(xx, Ox)
      }
      _processPointerDown(xx, Hx) {
        const Ox = this._scene;
        if (xx?.pickedMesh) {
          this._pickedDownMesh = xx.pickedMesh;
          const rx = xx.pickedMesh._getActionManagerForTrigger();
          if (rx) {
            if (rx.hasPickTriggers) switch (rx.processTrigger(5, new Ix(xx.pickedMesh, Ox.pointerX, Ox.pointerY, xx.pickedMesh, Hx, xx)), Hx.button) {
              case 0:
                rx.processTrigger(2, new Ix(xx.pickedMesh, Ox.pointerX, Ox.pointerY, xx.pickedMesh, Hx, xx));
                break;
              case 1:
                rx.processTrigger(4, new Ix(xx.pickedMesh, Ox.pointerX, Ox.pointerY, xx.pickedMesh, Hx, xx));
                break;
              case 2:
                rx.processTrigger(3, new Ix(xx.pickedMesh, Ox.pointerX, Ox.pointerY, xx.pickedMesh, Hx, xx))
            }
            rx.hasSpecificTrigger(8) && window.setTimeout((() => {
              const xx = Ox.EX(this._unTranslatedPointerX, this._unTranslatedPointerY, (xx => xx.XN && xx.isVisible && xx.isReady() && xx.actionManager && xx.actionManager.hasSpecificTrigger(8) && xx === this._pickedDownMesh), !1, Ox.cameraToUseForPointers);
              xx?.pickedMesh && rx && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > Lx.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, rx.processTrigger(8, Ix.CreateNew(xx.pickedMesh, Hx)))
            }), Lx.LongPressDelay)
          }
        } else
          for (const hx of Ox._pointerDownStage) xx = hx.action(this._unTranslatedPointerX, this._unTranslatedPointerY, xx, Hx, !1);
        let rx;
        const Kx = zx.d.POINTERDOWN;
        xx ? (Ox.onPointerDown && Ox.onPointerDown(Hx, xx, Kx), rx = new zx.k(Kx, Hx, xx), this._setRayOnPointerInfo(xx, Hx)) : rx = new zx.k(Kx, Hx, null, this), Ox.onPointerObservable.hasObservers() && Ox.onPointerObservable.notifyObservers(rx, Kx)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(xx, Hx, Ox) {
        const rx = new PointerEvent("pointerup", Hx);
        rx.inputIndex = Fx.Move;
        const Kx = new qx;
        Ox ? Kx.aJ = !0 : Kx.singleClick = !0, this._checkPrePointerObservable(xx, rx, zx.d.POINTERUP) || this._processPointerUp(xx, rx, Kx)
      }
      _processPointerUp(xx, Hx, Ox) {
        const rx = this._scene;
        if (xx?.pickedMesh) {
          if (this._pickedUpMesh = xx.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (rx.onPointerPick && rx.onPointerPick(Hx, xx), Ox.singleClick && !Ox.ignore && rx.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const Ox = zx.d.POINTERPICK,
              Kx = new zx.k(Ox, Hx, xx);
            this._setRayOnPointerInfo(xx, Hx), rx.onPointerObservable.notifyObservers(Kx, Ox)
          }
          const Kx = xx.pickedMesh._getActionManagerForTrigger();
          if (Kx && !Ox.ignore) {
            Kx.processTrigger(7, Ix.CreateNew(xx.pickedMesh, Hx, xx)), !Ox.hasSwiped && Ox.singleClick && Kx.processTrigger(1, Ix.CreateNew(xx.pickedMesh, Hx, xx));
            const rx = xx.pickedMesh._getActionManagerForTrigger(6);
            Ox.aJ && rx && rx.processTrigger(6, Ix.CreateNew(xx.pickedMesh, Hx, xx))
          }
        } else if (!Ox.ignore)
          for (const Kx of rx._pointerUpStage) xx = Kx.action(this._unTranslatedPointerX, this._unTranslatedPointerY, xx, Hx, Ox.aJ);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const xx = this._pickedDownMesh._getActionManagerForTrigger(16);
          xx && xx.processTrigger(16, Ix.CreateNew(this._pickedDownMesh, Hx))
        }
        if (!Ox.ignore) {
          const Kx = new zx.k(zx.d.POINTERUP, Hx, xx);
          if (this._setRayOnPointerInfo(xx, Hx), rx.onPointerObservable.notifyObservers(Kx, zx.d.POINTERUP), rx.onPointerUp && rx.onPointerUp(Hx, xx, zx.d.POINTERUP), !Ox.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let Kx = 0;
            if (Ox.singleClick ? Kx = zx.d.POINTERTAP : Ox.aJ && (Kx = zx.d.POINTERDOUBLETAP), Kx) {
              const Ox = new zx.k(Kx, Hx, xx);
              rx.onPointerObservable.hasObservers() && rx.onPointerObservable.hasSpecificMask(Kx) && rx.onPointerObservable.notifyObservers(Ox, Kx)
            }
          }
        }
      }
      isPointerCaptured() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[xx]
      }
      attachControl() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Kx = this._scene,
          hx = Kx.rj();
        rx || (rx = hx.getInputElement()), this._alreadyAttached && this.detachControl(), rx && (this._alreadyAttachedTo = rx), this._deviceSourceManager = new Rx(hx), this._initActionManager = xx => {
          if (!this._meshPickProceed) {
            const Hx = Kx.skipPointerUpPicking || 0 === Kx._registeredActions && !this._checkForPicking() && !Kx.onPointerUp ? null : Kx.EX(this._unTranslatedPointerX, this._unTranslatedPointerY, Kx.pointerUpPredicate, Kx.pointerUpFastCheck, Kx.cameraToUseForPointers, Kx.pointerUpTrianglePredicate);
            this._currentPickResult = Hx, Hx && (xx = Hx.hit && Hx.pickedMesh ? Hx.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return xx
        }, this._delayedSimpleClick = (xx, Hx, Ox) => {
          if ((Date.now() - this._previousStartingPointerTime > Lx.DoubleClickDelay && !this._doubleClickOccured || xx !== this._previousButtonPressed) && (this._doubleClickOccured = !1, Hx.singleClick = !0, Hx.ignore = !1, this._delayedClicks[xx])) {
            const Hx = this._delayedClicks[xx].evt,
              Ox = zx.d.POINTERTAP,
              rx = new zx.k(Ox, Hx, this._currentPickResult);
            Kx.onPointerObservable.hasObservers() && Kx.onPointerObservable.hasSpecificMask(Ox) && Kx.onPointerObservable.notifyObservers(rx, Ox), this._delayedClicks[xx] = null
          }
        }, this._initClickEvent = (xx, Hx, Ox, rx) => {
          const Kx = new qx;
          this._currentPickResult = null;
          let hx = null,
            cx = xx.hasSpecificMask(zx.d.POINTERPICK) || Hx.hasSpecificMask(zx.d.POINTERPICK) || xx.hasSpecificMask(zx.d.POINTERTAP) || Hx.hasSpecificMask(zx.d.POINTERTAP) || xx.hasSpecificMask(zx.d.POINTERDOUBLETAP) || Hx.hasSpecificMask(zx.d.POINTERDOUBLETAP);
          !cx && Wx && (hx = this._initActionManager(hx, Kx), hx && (cx = hx.hasPickTriggers));
          let Jx = !1;
          if (cx = cx && !this._isMultiTouchGesture, cx) {
            const cx = Ox.button;
            if (Kx.hasSwiped = this._isPointerSwiping(), !Kx.hasSwiped) {
              let tx = !Lx.ExclusiveDoubleClickMode;
              if (tx || (tx = !xx.hasSpecificMask(zx.d.POINTERDOUBLETAP) && !Hx.hasSpecificMask(zx.d.POINTERDOUBLETAP), tx && !Wx.HasSpecificTrigger(6) && (hx = this._initActionManager(hx, Kx), hx && (tx = !hx.hasSpecificTrigger(6)))), tx)(Date.now() - this._previousStartingPointerTime > Lx.DoubleClickDelay || cx !== this._previousButtonPressed) && (Kx.singleClick = !0, rx(Kx, this._currentPickResult), Jx = !0);
              else {
                const xx = {
                  evt: Ox,
                  clickInfo: Kx,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, cx, Kx, rx), Lx.DoubleClickDelay)
                };
                this._delayedClicks[cx] = xx
              }
              let Sx = xx.hasSpecificMask(zx.d.POINTERDOUBLETAP) || Hx.hasSpecificMask(zx.d.POINTERDOUBLETAP);
              !Sx && Wx.HasSpecificTrigger(6) && (hx = this._initActionManager(hx, Kx), hx && (Sx = hx.hasSpecificTrigger(6))), Sx && (cx === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < Lx.DoubleClickDelay && !this._doubleClickOccured ? (Kx.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = cx, Lx.ExclusiveDoubleClickMode ? (this._delayedClicks[cx] && (clearTimeout(this._delayedClicks[cx]?.timeoutId), this._delayedClicks[cx] = null), rx(Kx, this._previousPickResult)) : rx(Kx, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, Kx.aJ = !0, Kx.ignore = !1, Lx.ExclusiveDoubleClickMode && this._delayedClicks[cx] && (clearTimeout(this._delayedClicks[cx]?.timeoutId), this._delayedClicks[cx] = null), rx(Kx, this._currentPickResult)), Jx = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = cx))
            }
          }
          Jx || rx(Kx, this._currentPickResult)
        }, this._onPointerMove = xx => {
          if (this._updatePointerPosition(xx), this._latestPointerMoveEvents.set(xx.pointerId, {
              event: xx,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > Lx.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > Lx.DragMovementThreshold), hx.isPointerLock && hx._verifyPointerLock(), this._checkPrePointerObservable(null, xx, xx.inputIndex >= Fx.MouseWheelX && xx.inputIndex <= Fx.MouseWheelZ ? zx.d.POINTERWHEEL : zx.d.POINTERMOVE)) return;
          if (!Kx.cameraToUseForPointers && !Kx.activeCamera) return;
          if (Kx.skipPointerMovePicking) return void this._processPointerMove(new Xx.b, xx);
          this._ensurePointerMovePredicate();
          const Hx = Kx._registeredActions > 0 || Kx.constantlyUpdateMeshUnderPointer ? this._pickMove(xx) : null;
          this._processPointerMove(Hx, xx)
        }, this._onPointerDown = xx => {
          const Hx = this._activePointerIds.indexOf(-1);
          if (-1 === Hx ? this._activePointerIds.push(xx.pointerId) : this._activePointerIds[Hx] = xx.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, Lx.ExclusiveDoubleClickMode)
            for (let rx = 0; rx < this._delayedClicks.length; rx++)
              if (this._delayedClicks[rx])
                if (xx.button === rx) clearTimeout(this._delayedClicks[rx]?.timeoutId);
                else {
                  const xx = this._delayedClicks[rx].clickInfo;
                  this._doubleClickOccured = !1, xx.singleClick = !0, xx.ignore = !1;
                  const Hx = this._delayedClicks[rx].evt,
                    Ox = zx.d.POINTERTAP,
                    hx = new zx.k(Ox, Hx, this._currentPickResult);
                  Kx.onPointerObservable.hasObservers() && Kx.onPointerObservable.hasSpecificMask(Ox) && Kx.onPointerObservable.notifyObservers(hx, Ox), this._delayedClicks[rx] = null
                } if (this._updatePointerPosition(xx), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = xx.button), Kx.preventDefaultOnPointerDown && rx && (xx.preventDefault(), rx.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, xx, zx.d.POINTERDOWN)) return;
          if (!Kx.cameraToUseForPointers && !Kx.activeCamera) return;
          let Ox;
          this._pointerCaptures[xx.pointerId] = !0, Kx.pointerDownPredicate || (Kx.pointerDownPredicate = xx => xx.XN && xx.isVisible && xx.isReady() && xx.isEnabled() && (!Kx.cameraToUseForPointers || 0 !== (Kx.cameraToUseForPointers.layerMask & xx.layerMask))), this._pickedDownMesh = null, Ox = Kx.skipPointerDownPicking || 0 === Kx._registeredActions && !this._checkForPicking() && !Kx.onPointerDown ? new Xx.b : Kx.EX(this._unTranslatedPointerX, this._unTranslatedPointerY, Kx.pointerDownPredicate, Kx.pointerDownFastCheck, Kx.cameraToUseForPointers, Kx.pointerDownTrianglePredicate), this._processPointerDown(Ox, xx)
        }, this._onPointerUp = xx => {
          const Hx = this._activePointerIds.indexOf(xx.pointerId); - 1 !== Hx && (this._activePointerIds[Hx] = -1, this._activePointerIdsCount--, "touch" === xx.pointerType && this._latestPointerMoveEvents.delete(xx.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(xx), Kx.preventDefaultOnPointerUp && rx && (xx.preventDefault(), rx.focus()), this._initClickEvent(Kx.onPrePointerObservable, Kx.onPointerObservable, xx, ((Hx, Ox) => {
            if (Kx.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !Hx.ignore)) {
              if (this._checkPrePointerObservable(null, xx, zx.d.POINTERUP)) return this._swipeButtonPressed === xx.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === xx.buttons && (this._pointerCaptures[xx.pointerId] = !1));
              Hx.hasSwiped || (Hx.singleClick && Kx.onPrePointerObservable.hasSpecificMask(zx.d.POINTERTAP) && this._checkPrePointerObservable(null, xx, zx.d.POINTERTAP) && (this._skipPointerTap = !0), Hx.aJ && Kx.onPrePointerObservable.hasSpecificMask(zx.d.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, xx, zx.d.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[xx.pointerId] ? (0 === xx.buttons && (this._pointerCaptures[xx.pointerId] = !1), (Kx.cameraToUseForPointers || Kx.activeCamera) && (Kx.pointerUpPredicate || (Kx.pointerUpPredicate = xx => xx.XN && xx.isVisible && xx.isReady() && xx.isEnabled() && (!Kx.cameraToUseForPointers || 0 !== (Kx.cameraToUseForPointers.layerMask & xx.layerMask))), !this._meshPickProceed && (Wx && Wx.HasTriggers || this._checkForPicking() || Kx.onPointerUp) && this._initActionManager(null, Hx), Ox || (Ox = this._currentPickResult), this._processPointerUp(Ox, xx, Hx), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === xx.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === xx.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = xx => {
          const Hx = Qx.c.KEYDOWN;
          if (Kx.onPreKeyboardObservable.hasObservers()) {
            const Ox = new Qx.d(Hx, xx);
            if (Kx.onPreKeyboardObservable.notifyObservers(Ox, Hx), Ox.skipOnKeyboardObservable) return
          }
          if (Kx.onKeyboardObservable.hasObservers()) {
            const Ox = new Qx.g(Hx, xx);
            Kx.onKeyboardObservable.notifyObservers(Ox, Hx)
          }
          Kx.actionManager && Kx.actionManager.processTrigger(14, Ix.CreateNewFromScene(Kx, xx))
        }, this._onKeyUp = xx => {
          const Hx = Qx.c.KEYUP;
          if (Kx.onPreKeyboardObservable.hasObservers()) {
            const Ox = new Qx.d(Hx, xx);
            if (Kx.onPreKeyboardObservable.notifyObservers(Ox, Hx), Ox.skipOnKeyboardObservable) return
          }
          if (Kx.onKeyboardObservable.hasObservers()) {
            const Ox = new Qx.g(Hx, xx);
            Kx.onKeyboardObservable.notifyObservers(Ox, Hx)
          }
          Kx.actionManager && Kx.actionManager.processTrigger(15, Ix.CreateNewFromScene(Kx, xx))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((rx => {
          rx.deviceType === Yx.Mouse ? rx.onInputChangedObservable.add((Kx => {
            this._originMouseEvent = Kx, Kx.inputIndex === Fx.LeftClick || Kx.inputIndex === Fx.MiddleClick || Kx.inputIndex === Fx.RightClick || Kx.inputIndex === Fx.BrowserBack || Kx.inputIndex === Fx.BrowserForward ? Hx && 1 === rx.getInput(Kx.inputIndex) ? this._onPointerDown(Kx) : xx && 0 === rx.getInput(Kx.inputIndex) && this._onPointerUp(Kx) : Ox && (Kx.inputIndex === Fx.Move ? this._onPointerMove(Kx) : Kx.inputIndex !== Fx.MouseWheelX && Kx.inputIndex !== Fx.MouseWheelY && Kx.inputIndex !== Fx.MouseWheelZ || this._onPointerMove(Kx))
          })) : rx.deviceType === Yx.Touch ? rx.onInputChangedObservable.add((Kx => {
            Kx.inputIndex === Fx.LeftClick && (Hx && 1 === rx.getInput(Kx.inputIndex) ? (this._onPointerDown(Kx), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : xx && 0 === rx.getInput(Kx.inputIndex) && (this._onPointerUp(Kx), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), Ox && Kx.inputIndex === Fx.Move && this._onPointerMove(Kx)
          })) : rx.deviceType === Yx.Keyboard && rx.onInputChangedObservable.add((xx => {
            "keydown" === xx.type ? this._onKeyDown(xx) : "keyup" === xx.type && this._onKeyUp(xx)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[Hx] === xx && (!xx || !xx._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const Kx = this._meshUnderPointerId[Hx];
        let hx;
        Kx && (hx = Kx._getActionManagerForTrigger(10), hx && hx.processTrigger(10, new Ix(Kx, this._pointerX, this._pointerY, xx, rx, {
          pointerId: Hx
        }))), xx ? (this._meshUnderPointerId[Hx] = xx, this._pointerOverMesh = xx, hx = xx._getActionManagerForTrigger(9), hx && hx.processTrigger(9, new Ix(xx, this._pointerX, this._pointerY, xx, rx, {
          pointerId: Hx,
          pickResult: Ox
        }))) : (delete this._meshUnderPointerId[Hx], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: xx,
          pointerId: Hx
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(xx) {
        this._pointerOverMesh === xx && (this._pointerOverMesh = null), this._pickedDownMesh === xx && (this._pickedDownMesh = null), this._pickedUpMesh === xx && (this._pickedUpMesh = null);
        for (const Hx in this._meshUnderPointerId) this._meshUnderPointerId[Hx] === xx && delete this._meshUnderPointerId[Hx]
      }
    }
    Lx.DragMovementThreshold = 10, Lx.LongPressDelay = 500, Lx.DoubleClickDelay = 300, Lx.ExclusiveDoubleClickMode = !1;
    var Vx = Ox(42667),
      wx = Ox(39555),
      Bx = Ox(40111);
    class Zx {
      static get UniqueId() {
        const xx = this._UniqueIdCounter;
        return this._UniqueIdCounter++, xx
      }
    }
    Zx._UniqueIdCounter = 1;
    var gx = Ox(42780),
      Cx = Ox(42968),
      kx = Ox(39444);
    class yx {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var vx, xH, HH, OH, rH, KH, hH, cH, JH, tH, SH, DH, oH, iH, XH, IH, jH, NH, AH, fH, TH, aH, PH, zH, WH, YH, FH, uH, dH, GH, bH, MH, QH, mH, sH, nH, lH, eH, pH, EH, RH, UH, qH, LH, VH, wH, BH, ZH, gH, CH, kH, yH, vH, xO = Ox(41066),
      HO = Ox(39478);
    const OO = new Dx.o,
      rO = new Dx.o;
    var KO;
    ! function(xx) {
      xx[xx.BackwardCompatible = 0] = "BackwardCompatible", xx[xx.Intermediate = 1] = "Intermediate", xx[xx.Aggressive = 2] = "Aggressive"
    }(KO || (KO = {}));
    class hO {
      static DefaultMaterialFactory(xx) {
        throw (0, Px.k)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, Px.k)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(xx) {
        xx !== this._clearColor && (this._clearColor = xx, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(xx) {
        if (xx !== this._performancePriority) {
          switch (this._performancePriority = xx, xx) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(xx)
        }
      }
      set forceWireframe(xx) {
        this._forceWireframe !== xx && (this._forceWireframe = xx, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(xx) {
        this._skipFrustumClipping !== xx && (this._skipFrustumClipping = xx)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(xx) {
        this._forcePointsCloud !== xx && (this._forcePointsCloud = xx, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(xx) {
        this._environmentTexture !== xx && (this._environmentTexture = xx, this.onEnvironmentTextureChangedObservable.notifyObservers(xx), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let xx = [];
        xx = xx.concat(this.meshes), xx = xx.concat(this.lights), xx = xx.concat(this.cameras), xx = xx.concat(this.transformNodes);
        for (const Hx of this.skeletons) xx = xx.concat(Hx.bones);
        return xx
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(xx) {
        this._animationPropertiesOverride = xx
      }
      set onDispose(xx) {
        this._onDisposeObserver && this.gL.remove(this._onDisposeObserver), this._onDisposeObserver = this.gL.add(xx)
      }
      set beforeRender(xx) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), xx && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(xx))
      }
      set afterRender(xx) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), xx && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(xx))
      }
      set beforeCameraRender(xx) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(xx)
      }
      set afterCameraRender(xx) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(xx)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(xx) {
        this._pointerPickingConfiguration.pointerDownPredicate = xx
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(xx) {
        this._pointerPickingConfiguration.pointerUpPredicate = xx
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(xx) {
        this._pointerPickingConfiguration.pointerMovePredicate = xx
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(xx) {
        this._pointerPickingConfiguration.pointerDownFastCheck = xx
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(xx) {
        this._pointerPickingConfiguration.pointerUpFastCheck = xx
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(xx) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = xx
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(xx) {
        this._pointerPickingConfiguration.skipPointerMovePicking = xx
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(xx) {
        this._pointerPickingConfiguration.skipPointerDownPicking = xx
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(xx) {
        this._pointerPickingConfiguration.skipPointerUpPicking = xx
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return Lx.DragMovementThreshold
      }
      static set DragMovementThreshold(xx) {
        Lx.DragMovementThreshold = xx
      }
      static get LongPressDelay() {
        return Lx.LongPressDelay
      }
      static set LongPressDelay(xx) {
        Lx.LongPressDelay = xx
      }
      static get DoubleClickDelay() {
        return Lx.DoubleClickDelay
      }
      static set DoubleClickDelay(xx) {
        Lx.DoubleClickDelay = xx
      }
      static get ExclusiveDoubleClickMode() {
        return Lx.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(xx) {
        Lx.ExclusiveDoubleClickMode = xx
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? Dx.n.ZeroReadOnly
      }
      bindEyePosition(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = this._eyePosition,
          Kx = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          hx = this.floatingOriginOffset,
          cx = OO.set(rx.x, rx.y, rx.z, Kx ? -1 : 1),
          Jx = cx.subtractFromFloatsToRef(hx.x, hx.y, hx.z, 0, rO);
        return xx && (Ox ? xx.setFloat3(Hx, Jx.x, Jx.y, Jx.z) : xx.setVector4(Hx, Jx)), cx
      }
      finalizeSceneUbo() {
        const xx = this.getSceneUniformBuffer(),
          Hx = this.bindEyePosition(null),
          Ox = this.floatingOriginOffset;
        return xx.updateFloat4("vEyePosition", Hx.x - Ox.x, Hx.y - Ox.y, Hx.z - Ox.z, Hx.w), xx.update(), xx
      }
      set useRightHandedSystem(xx) {
        this._useRightHandedSystem !== xx && (this._useRightHandedSystem = xx, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(xx) {
        this._currentStepId = xx
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(xx) {
        this._fogEnabled !== xx && (this._fogEnabled = xx, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(xx) {
        this._fogMode !== xx && (this._fogMode = xx, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(xx) {
        this._shadowsEnabled !== xx && (this._shadowsEnabled = xx, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(xx) {
        this._lightsEnabled !== xx && (this._lightsEnabled = xx, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(xx) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), xx && (this._unObserveActiveCameras = (0, kx.e)(xx, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = xx
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(xx) {
        xx !== this._activeCamera && (this._activeCamera = xx, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return hO.DefaultMaterialFactory !== hO._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = hO.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(xx) {
        this._defaultMaterial = xx
      }
      set texturesEnabled(xx) {
        this._texturesEnabled !== xx && (this._texturesEnabled = xx, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(xx) {
        if (this._frameGraph) return this._frameGraph = xx, void(xx || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = xx, xx && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(xx) {
        this._skeletonsEnabled !== xx && (this._skeletonsEnabled = xx, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = hO.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const xx of this._transientComponents) xx.register();
          this._transientComponents.length = 0
        }
      }
      gKx(xx) {
        this._components.push(xx), this._transientComponents.push(xx);
        const Hx = xx;
        Hx.addFromContainer && Hx.serialize && this._serializableComponents.push(Hx)
      }
      _getComponent(xx) {
        for (const Hx of this._components)
          if (Hx.name === xx) return Hx;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(xx, Hx) {
        this._inputManager = new Lx(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new wx.g(.2, .2, .3, 1), this.onClearColorChangedObservable = new cx.c, this.ambientColor = new wx.e(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new cx.c, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.QG = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.gL = new cx.c, this._onDisposeObserver = null, this.onBeforeRenderObservable = new cx.c, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new cx.c, this.onAfterRenderCameraObservable = new cx.c, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new cx.c, this.onAfterAnimationsObservable = new cx.c, this.onBeforeDrawPhaseObservable = new cx.c, this.onAfterDrawPhaseObservable = new cx.c, this.onReadyObservable = new cx.c, this.onBeforeCameraRenderObservable = new cx.c, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new cx.c, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new cx.c, this.onAfterActiveMeshesEvaluationObservable = new cx.c, this.onBeforeParticlesRenderingObservable = new cx.c, this.onAfterParticlesRenderingObservable = new cx.c, this.onDataLoadedObservable = new cx.c, this.onNewCameraAddedObservable = new cx.c, this.onCameraRemovedObservable = new cx.c, this.onNewLightAddedObservable = new cx.c, this.onLightRemovedObservable = new cx.c, this.onNewGeometryAddedObservable = new cx.c, this.onGeometryRemovedObservable = new cx.c, this.onNewTransformNodeAddedObservable = new cx.c, this.onTransformNodeRemovedObservable = new cx.c, this.onNewMeshAddedObservable = new cx.c, this.onMeshRemovedObservable = new cx.c, this.onNewSkeletonAddedObservable = new cx.c, this.onSkeletonRemovedObservable = new cx.c, this.onNewParticleSystemAddedObservable = new cx.c, this.onParticleSystemRemovedObservable = new cx.c, this.onNewAnimationGroupAddedObservable = new cx.c, this.onAnimationGroupRemovedObservable = new cx.c, this.onNewMaterialAddedObservable = new cx.c, this.onNewMultiMaterialAddedObservable = new cx.c, this.onMaterialRemovedObservable = new cx.c, this.onMultiMaterialRemovedObservable = new cx.c, this.onNewTextureAddedObservable = new cx.c, this.onTextureRemovedObservable = new cx.c, this.onNewFrameGraphAddedObservable = new cx.c, this.onFrameGraphRemovedObservable = new cx.c, this.onNewObjectRendererAddedObservable = new cx.c, this.onObjectRendererRemovedObservable = new cx.c, this.onNewPostProcessAddedObservable = new cx.c, this.onPostProcessRemovedObservable = new cx.c, this.onNewEffectLayerAddedObservable = new cx.c, this.onEffectLayerRemovedObservable = new cx.c, this.onBeforeRenderTargetsRenderObservable = new cx.c, this.onAfterRenderTargetsRenderObservable = new cx.c, this.onBeforeStepObservable = new cx.c, this.onAfterStepObservable = new cx.c, this.onActiveCameraChanged = new cx.c, this.onActiveCamerasChanged = new cx.c, this.onBeforeRenderingGroupObservable = new cx.c, this.onAfterRenderingGroupObservable = new cx.c, this.onMeshImportedObservable = new cx.c, this.onAnimationFileImportedObservable = new cx.c, this.onEnvironmentTextureChangedObservable = new cx.c, this.onMeshUnderPointerUpdatedObservable = new cx.c, this._registeredForLateAnimationBindings = new Jx.e(256), this._pointerPickingConfiguration = new yx, this.onPrePointerObservable = new cx.c, this.onPointerObservable = new cx.c, this.onPreKeyboardObservable = new cx.c, this.onKeyboardObservable = new cx.c, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = hO.FOGMODE_NONE, this.fogColor = new wx.e(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.sC = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new Dx.n(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new Jx.e(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new Vx.b, this._activeIndices = new Vx.b, this._activeParticles = new Vx.b, this._activeBones = new Vx.b, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new Jx.i(256), this._processedMaterials = new Jx.i(256), this._renderTargets = new Jx.e(256), this._materialsRenderTargets = new Jx.e(256), this._activeParticleSystems = new Jx.i(256), this._activeSkeletons = new Jx.e(32), this._softwareSkinnedMeshes = new Jx.e(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = Dx.b.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = fx.f.Create(), this._beforeClearStage = fx.f.Create(), this._beforeRenderTargetClearStage = fx.f.Create(), this._gatherRenderTargetsStage = fx.f.Create(), this._gatherActiveCameraRenderTargetsStage = fx.f.Create(), this._isReadyForMeshStage = fx.f.Create(), this._beforeEvaluateActiveMeshStage = fx.f.Create(), this._evaluateSubMeshStage = fx.f.Create(), this._preActiveMeshStage = fx.f.Create(), this._cameraDrawRenderTargetStage = fx.f.Create(), this._beforeCameraDrawStage = fx.f.Create(), this._beforeRenderTargetDrawStage = fx.f.Create(), this._beforeRenderingGroupDrawStage = fx.f.Create(), this._beforeRenderingMeshStage = fx.f.Create(), this._afterRenderingMeshStage = fx.f.Create(), this._afterRenderingGroupDrawStage = fx.f.Create(), this._afterCameraDrawStage = fx.f.Create(), this._afterCameraPostProcessStage = fx.f.Create(), this._afterRenderTargetDrawStage = fx.f.Create(), this._afterRenderTargetPostProcessStage = fx.f.Create(), this._afterRenderStage = fx.f.Create(), this._pointerMoveStage = fx.f.Create(), this._pointerDownStage = fx.f.Create(), this._pointerUpStage = fx.f.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new cx.c, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const Ox = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...Hx
        };
        this.defaultCameraLayerMask = Ox.defaultCameraLayerMask, this.defaultRenderableLayerMask = Ox.defaultRenderableLayerMask, xx = this._engine = xx || ax.c.LastCreatedEngine, Ox.virtual ? xx._virtualScenes.push(this) : (ax.c._LastCreatedScene = this, xx.scenes.push(this)), (xx.getCreationOptions().useLargeWorldRendering || Hx?.useFloatingOrigin) && ((0, Nx.h)(), this._floatingOriginScene = this, Nx.d.qL = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new Ax.b(this), jx.c && (this.postProcessManager = new jx.c(this)), (0, Tx.g)() && this.attachControl(), this._createUbo(), ox.c && (this._imageProcessingConfiguration = new ox.c), this.setDefaultCandidateProviders(), Ox.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = Ox.useMaterialMeshMap, this.useClonedMeshMap = Ox.useClonedMeshMap, Hx && Hx.virtual || xx.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(xx) {
        return this._defaultSubMeshCandidates.data = xx.YG, this._defaultSubMeshCandidates.length = xx.YG.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = xx => this._getDefaultSubMeshCandidates(xx), this.getIntersectingSubMeshCandidates = (xx, Hx) => this._getDefaultSubMeshCandidates(xx), this.getCollidingSubMeshCandidates = (xx, Hx) => this._getDefaultSubMeshCandidates(xx)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(xx) {
        this._inputManager.pointerX = xx
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(xx) {
        this._inputManager.pointerY = xx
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
      isCachedMaterialInvalid(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== Hx || this._cachedMaterial !== xx || this._cachedVisibility !== Ox
      }
      rj() {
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
      simulatePointerMove(xx, Hx) {
        return this._inputManager.simulatePointerMove(xx, Hx), this
      }
      simulatePointerDown(xx, Hx) {
        return this._inputManager.simulatePointerDown(xx, Hx), this
      }
      simulatePointerUp(xx, Hx, Ox) {
        return this._inputManager.simulatePointerUp(xx, Hx, Ox), this
      }
      isPointerCaptured() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(xx)
      }
      attachControl() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(xx, Hx, Ox)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let xx, Hx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const Ox = this.rj(),
          rx = Ox.currentRenderPassId;
        Ox.currentRenderPassId = this.activeCamera?.renderPassId ?? rx;
        let Kx = !0;
        for (this._pendingData.length > 0 && (Kx = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && Kx && (Kx = this.depthPeelingRenderer.isReady()), Hx && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), xx = 0; xx < this.meshes.length; xx++) {
          const rx = this.meshes[xx];
          if (!rx.YG || 0 === rx.YG.length) continue;
          if (!rx.isReady(!0)) {
            Kx = !1;
            continue
          }
          const hx = rx.hasThinInstances || "InstancedMesh" === rx.getClassName() || "InstancedLinesMesh" === rx.getClassName() || Ox.getCaps().instancedArrays && rx.instances.length > 0;
          for (let xx = 0, Hx = this._isReadyForMeshStage; xx < Hx.length; xx++) {
            Hx[xx].action(rx, hx) || (Kx = !1)
          }
          if (!Hx) continue;
          const cx = rx.material || this.defaultMaterial;
          if (cx)
            if (cx._storeEffectOnSubMeshes)
              for (const xx of rx.YG) {
                const Hx = xx.Sj();
                Hx && Hx.hasRenderTargetTextures && null != Hx.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Hx) && (this._processedMaterials.push(Hx), this._materialsRenderTargets.concatWithNoDuplicate(Hx.getRenderTargetTextures()))
              } else cx.hasRenderTargetTextures && null != cx.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(cx) && (this._processedMaterials.push(cx), this._materialsRenderTargets.concatWithNoDuplicate(cx.getRenderTargetTextures()))
        }
        if (Hx) {
          for (xx = 0; xx < this._materialsRenderTargets.length; ++xx) {
            this._materialsRenderTargets.data[xx].isReadyForRendering() || (Kx = !1)
          }
          for (xx = 0; xx < this.customRenderTargets.length; ++xx) {
            this.customRenderTargets[xx].isReadyForRendering() || (Kx = !1)
          }
        }
        for (xx = 0; xx < this.geometries.length; xx++) {
          2 === this.geometries[xx].delayLoadState && (Kx = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const hx of this.activeCameras) hx.isReady(!0) || (Kx = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (Kx = !1));
        for (const hx of this.QG) hx.isReady() || (Kx = !1);
        if (this.proceduralTexturesEnabled)
          for (const hx of this.proceduralTextures) hx.isReady() || (Kx = !1);
        if (this.layers)
          for (const hx of this.layers) hx.isReady() || (Kx = !1);
        if (this.effectLayers)
          for (const hx of this.effectLayers) hx.isLayerReady() || (Kx = !1);
        for (const hx of this._isReadyChecks) hx.isReady() || (Kx = !1);
        return Ox.areAllEffectsReady() || (Kx = !1), Ox.currentRenderPassId = rx, Kx
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(xx) {
        this.onBeforeRenderObservable.add(xx)
      }
      unregisterBeforeRender(xx) {
        this.onBeforeRenderObservable.removeCallback(xx)
      }
      registerAfterRender(xx) {
        this.onAfterRenderObservable.add(xx)
      }
      unregisterAfterRender(xx) {
        this.onAfterRenderObservable.removeCallback(xx)
      }
      _executeOnceBeforeRender(xx) {
        const Hx = () => {
          xx(), setTimeout((() => {
            this.unregisterBeforeRender(Hx)
          }))
        };
        this.registerBeforeRender(Hx)
      }
      executeOnceBeforeRender(xx, Hx) {
        void 0 !== Hx ? setTimeout((() => {
          this._executeOnceBeforeRender(xx)
        }), Hx) : this._executeOnceBeforeRender(xx)
      }
      addPendingData(xx) {
        this._pendingData.push(xx)
      }
      removePendingData(xx) {
        const Hx = this.isLoading,
          Ox = this._pendingData.indexOf(xx); - 1 !== Ox && this._pendingData.splice(Ox, 1), Hx && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(xx) {
        -1 === this._isReadyChecks.indexOf(xx) && this._isReadyChecks.push(xx)
      }
      removeIsReadyCheck(xx) {
        const Hx = this._isReadyChecks.indexOf(xx); - 1 !== Hx && this._isReadyChecks.splice(Hx, 1)
      }
      executeWhenReady(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(xx), null === this._executeWhenReadyTimeoutId && this._checkIsReady(Hx)
      }
      async whenReadyAsync() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((Hx => {
          this.executeWhenReady((() => {
            Hx()
          }), xx)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = hx.e.Now;
        else if (this.onReadyTimeoutDuration > 0 && hx.e.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(xx)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(xx)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = hx.e.Now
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
      setTransformMatrix(xx, Hx, Ox, rx) {
        this._multiviewSceneUboIsActive = !!(Ox && rx && this._multiviewSceneUbo), this._viewUpdateFlag === xx.updateFlag && this._projectionUpdateFlag === Hx.updateFlag || (this._viewUpdateFlag = xx.updateFlag, this._projectionUpdateFlag = Hx.updateFlag, this._viewMatrix = xx, this._projectionMatrix = Hx, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new Dx.b), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? Bx.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Bx.d.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(Ox, rx) : this._sceneUbo.useUbo && (this._sceneUbo.MHx("viewProjection", this._transformMatrix), this._sceneUbo.MHx("view", this._viewMatrix), this._sceneUbo.MHx("projection", this._projectionMatrix), this._sceneUbo.MHx("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(xx, Hx) {
        const Ox = "boolean" === typeof Hx ? Hx : Hx?.trackUBOsInFrame,
          rx = new ix.c(this._engine, void 0, !1, xx ?? "oN", void 0, Ox);
        return rx.addUniform("viewProjection", 16), rx.addUniform("view", 16), rx.addUniform("projection", 16), rx.addUniform("vEyePosition", 4), rx.addUniform("inverseProjection", 16), rx
      }
      setSceneUniformBuffer(xx) {
        this._sceneUbo = xx, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : Dx.n.ZeroReadOnly
      }
      getUniqueId() {
        return Zx.UniqueId
      }
      Khx(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(xx), xx._resyncLightSources(), xx.parent || xx._addToSceneRootNodes(), Kx.c.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(xx)
          })), Hx)) {
          const Hx = xx.getChildMeshes();
          for (const xx of Hx) this.Khx(xx)
        }
      }
      JV(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = this.meshes.indexOf(xx);
        if (-1 !== Ox && (this.meshes.splice(Ox, 1), xx.parent || xx._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(xx), this.onMeshRemovedObservable.notifyObservers(xx), Hx) {
          const Hx = xx.getChildMeshes();
          for (const xx of Hx) this.JV(xx)
        }
        return Ox
      }
      addTransformNode(xx) {
        this._blockEntityCollection || xx.qL() === this && -1 !== xx._indexInSceneTransformNodesArray || (xx._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(xx), xx.parent || xx._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(xx))
      }
      removeTransformNode(xx) {
        const Hx = xx._indexInSceneTransformNodesArray;
        if (-1 !== Hx) {
          if (Hx !== this.transformNodes.length - 1) {
            const xx = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[Hx] = xx, xx._indexInSceneTransformNodesArray = Hx
          }
          xx._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), xx.parent || xx._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(xx), Hx
      }
      removeSkeleton(xx) {
        const Hx = this.skeletons.indexOf(xx);
        return -1 !== Hx && (this.skeletons.splice(Hx, 1), this.onSkeletonRemovedObservable.notifyObservers(xx), this._executeActiveContainerCleanup(this._activeSkeletons)), Hx
      }
      removeMorphTargetManager(xx) {
        const Hx = this.morphTargetManagers.indexOf(xx);
        return -1 !== Hx && this.morphTargetManagers.splice(Hx, 1), Hx
      }
      removeLight(xx) {
        const Hx = this.lights.indexOf(xx);
        if (-1 !== Hx) {
          for (const Hx of this.meshes) Hx._removeLightSource(xx, !1);
          this.lights.splice(Hx, 1), this.sortLightsByPriority(), xx.parent || xx._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(xx)
        }
        return Hx
      }
      removeCamera(xx) {
        const Hx = this.cameras.indexOf(xx);
        if (-1 !== Hx && (this.cameras.splice(Hx, 1), xx.parent || xx._removeFromSceneRootNodes()), this.activeCameras) {
          const Hx = this.activeCameras.indexOf(xx); - 1 !== Hx && this.activeCameras.splice(Hx, 1)
        }
        return this.activeCamera === xx && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(xx), Hx
      }
      removeParticleSystem(xx) {
        const Hx = this.QG.indexOf(xx);
        return -1 !== Hx && (this.QG.splice(Hx, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(xx), Hx
      }
      removeAnimation(xx) {
        const Hx = this.animations.indexOf(xx);
        return -1 !== Hx && this.animations.splice(Hx, 1), Hx
      }
      stopAnimation(xx, Hx, Ox) {}
      removeAnimationGroup(xx) {
        const Hx = this.animationGroups.indexOf(xx);
        return -1 !== Hx && this.animationGroups.splice(Hx, 1), this.onAnimationGroupRemovedObservable.notifyObservers(xx), Hx
      }
      removeMultiMaterial(xx) {
        const Hx = this.multiMaterials.indexOf(xx);
        return -1 !== Hx && this.multiMaterials.splice(Hx, 1), this.onMultiMaterialRemovedObservable.notifyObservers(xx), Hx
      }
      removeMaterial(xx) {
        const Hx = xx._indexInSceneMaterialArray;
        if (-1 !== Hx && Hx < this.materials.length) {
          if (Hx !== this.materials.length - 1) {
            const xx = this.materials[this.materials.length - 1];
            this.materials[Hx] = xx, xx._indexInSceneMaterialArray = Hx
          }
          xx._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(xx), Hx
      }
      removeActionManager(xx) {
        const Hx = this.actionManagers.indexOf(xx);
        return -1 !== Hx && this.actionManagers.splice(Hx, 1), Hx
      }
      removeTexture(xx) {
        const Hx = this.textures.indexOf(xx);
        return -1 !== Hx && this.textures.splice(Hx, 1), this.onTextureRemovedObservable.notifyObservers(xx), Hx
      }
      removeFrameGraph(xx) {
        const Hx = this.frameGraphs.indexOf(xx);
        return -1 !== Hx && this.frameGraphs.splice(Hx, 1), this.onFrameGraphRemovedObservable.notifyObservers(xx), Hx
      }
      removeObjectRenderer(xx) {
        const Hx = this.objectRenderers.indexOf(xx);
        return -1 !== Hx && this.objectRenderers.splice(Hx, 1), this.onObjectRendererRemovedObservable.notifyObservers(xx), Hx
      }
      removePostProcess(xx) {
        const Hx = this.postProcesses.indexOf(xx);
        return -1 !== Hx && this.postProcesses.splice(Hx, 1), this.onPostProcessRemovedObservable.notifyObservers(xx), Hx
      }
      removeEffectLayer(xx) {
        const Hx = this.effectLayers.indexOf(xx);
        return -1 !== Hx && this.effectLayers.splice(Hx, 1), this.onEffectLayerRemovedObservable.notifyObservers(xx), Hx
      }
      addLight(xx) {
        if (!this._blockEntityCollection) {
          this.lights.push(xx), this.sortLightsByPriority(), xx.parent || xx._addToSceneRootNodes();
          for (const Hx of this.meshes) - 1 === Hx.lightSources.indexOf(xx) && (Hx.lightSources.push(xx), Hx._resyncLightSources());
          Kx.c.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(xx)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(Cx.e.CompareLightsPriority)
      }
      addCamera(xx) {
        this._blockEntityCollection || (this.cameras.push(xx), Kx.c.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(xx)
        })), xx.parent || xx._addToSceneRootNodes())
      }
      addSkeleton(xx) {
        this._blockEntityCollection || (this.skeletons.push(xx), Kx.c.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(xx)
        })))
      }
      addParticleSystem(xx) {
        this._blockEntityCollection || (this.QG.push(xx), Kx.c.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(xx)
        })))
      }
      addAnimation(xx) {
        this._blockEntityCollection || this.animations.push(xx)
      }
      addAnimationGroup(xx) {
        this._blockEntityCollection || (this.animationGroups.push(xx), Kx.c.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(xx)
        })))
      }
      addMultiMaterial(xx) {
        this._blockEntityCollection || (this.multiMaterials.push(xx), Kx.c.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(xx)
        })))
      }
      addMaterial(xx) {
        this._blockEntityCollection || xx.qL() === this && -1 !== xx._indexInSceneMaterialArray || (xx._indexInSceneMaterialArray = this.materials.length, this.materials.push(xx), Kx.c.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(xx)
        })))
      }
      addMorphTargetManager(xx) {
        this._blockEntityCollection || this.morphTargetManagers.push(xx)
      }
      addGeometry(xx) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[xx.uniqueId] = this.geometries.length), this.geometries.push(xx))
      }
      addActionManager(xx) {
        this.actionManagers.push(xx)
      }
      addTexture(xx) {
        this._blockEntityCollection || (this.textures.push(xx), this.onNewTextureAddedObservable.notifyObservers(xx))
      }
      addFrameGraph(xx) {
        this.frameGraphs.push(xx), Kx.c.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(xx)
        }))
      }
      addObjectRenderer(xx) {
        this.objectRenderers.push(xx), Kx.c.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(xx)
        }))
      }
      addPostProcess(xx) {
        this._blockEntityCollection || (this.postProcesses.push(xx), Kx.c.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(xx)
        })))
      }
      addEffectLayer(xx) {
        this._blockEntityCollection || (this.effectLayers.push(xx), Kx.c.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(xx)
        })))
      }
      switchActiveCamera(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = xx, Hx && xx.attachControl())
      }
      setActiveCameraById(xx) {
        const Hx = this.getCameraById(xx);
        return Hx ? (this.activeCamera = Hx, Hx) : null
      }
      setActiveCameraByName(xx) {
        const Hx = this.getCameraByName(xx);
        return Hx ? (this.activeCamera = Hx, Hx) : null
      }
      getAnimationGroupByName(xx) {
        for (let Hx = 0; Hx < this.animationGroups.length; Hx++)
          if (this.animationGroups[Hx].name === xx) return this.animationGroups[Hx];
        return null
      }
      _getMaterial(xx, Hx) {
        for (let Ox = 0; Ox < this.materials.length; Ox++) {
          const xx = this.materials[Ox];
          if (Hx(xx)) return xx
        }
        if (xx)
          for (let Ox = 0; Ox < this.multiMaterials.length; Ox++) {
            const xx = this.multiMaterials[Ox];
            if (Hx(xx)) return xx
          }
        return null
      }
      getMaterialByUniqueID(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(xx, Hx)
      }
      getMaterialByUniqueId(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Hx, (Hx => Hx.uniqueId === xx))
      }
      getMaterialById(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Hx, (Hx => Hx.id === xx))
      }
      getMaterialByName(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Hx, (Hx => Hx.name === xx))
      }
      getLastMaterialById(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let Ox = this.materials.length - 1; Ox >= 0; Ox--)
          if (this.materials[Ox].id === xx) return this.materials[Ox];
        if (Hx)
          for (let Ox = this.multiMaterials.length - 1; Ox >= 0; Ox--)
            if (this.multiMaterials[Ox].id === xx) return this.multiMaterials[Ox];
        return null
      }
      getTextureByUniqueId(xx) {
        for (let Hx = 0; Hx < this.textures.length; Hx++)
          if (this.textures[Hx].uniqueId === xx) return this.textures[Hx];
        return null
      }
      getTextureByName(xx) {
        for (let Hx = 0; Hx < this.textures.length; Hx++)
          if (this.textures[Hx].name === xx) return this.textures[Hx];
        return null
      }
      getCameraById(xx) {
        for (let Hx = 0; Hx < this.cameras.length; Hx++)
          if (this.cameras[Hx].id === xx) return this.cameras[Hx];
        return null
      }
      getCameraByUniqueId(xx) {
        for (let Hx = 0; Hx < this.cameras.length; Hx++)
          if (this.cameras[Hx].uniqueId === xx) return this.cameras[Hx];
        return null
      }
      getCameraByName(xx) {
        for (let Hx = 0; Hx < this.cameras.length; Hx++)
          if (this.cameras[Hx].name === xx) return this.cameras[Hx];
        return null
      }
      getBoneById(xx) {
        for (let Hx = 0; Hx < this.skeletons.length; Hx++) {
          const Ox = this.skeletons[Hx];
          for (let Hx = 0; Hx < Ox.bones.length; Hx++)
            if (Ox.bones[Hx].id === xx) return Ox.bones[Hx]
        }
        return null
      }
      getBoneByName(xx) {
        for (let Hx = 0; Hx < this.skeletons.length; Hx++) {
          const Ox = this.skeletons[Hx];
          for (let Hx = 0; Hx < Ox.bones.length; Hx++)
            if (Ox.bones[Hx].name === xx) return Ox.bones[Hx]
        }
        return null
      }
      getLightByName(xx) {
        for (let Hx = 0; Hx < this.lights.length; Hx++)
          if (this.lights[Hx].name === xx) return this.lights[Hx];
        return null
      }
      getLightById(xx) {
        for (let Hx = 0; Hx < this.lights.length; Hx++)
          if (this.lights[Hx].id === xx) return this.lights[Hx];
        return null
      }
      getLightByUniqueId(xx) {
        for (let Hx = 0; Hx < this.lights.length; Hx++)
          if (this.lights[Hx].uniqueId === xx) return this.lights[Hx];
        return null
      }
      getParticleSystemById(xx) {
        for (let Hx = 0; Hx < this.QG.length; Hx++)
          if (this.QG[Hx].id === xx) return this.QG[Hx];
        return null
      }
      getGeometryById(xx) {
        for (let Hx = 0; Hx < this.geometries.length; Hx++)
          if (this.geometries[Hx].id === xx) return this.geometries[Hx];
        return null
      }
      _getGeometryByUniqueId(xx) {
        if (this._geometriesByUniqueId) {
          const Hx = this._geometriesByUniqueId[xx];
          if (void 0 !== Hx) return this.geometries[Hx]
        } else
          for (let Hx = 0; Hx < this.geometries.length; Hx++)
            if (this.geometries[Hx].uniqueId === xx) return this.geometries[Hx];
        return null
      }
      getFrameGraphByName(xx) {
        for (let Hx = 0; Hx < this.frameGraphs.length; Hx++)
          if (this.frameGraphs[Hx].name === xx) return this.frameGraphs[Hx];
        return null
      }
      pushGeometry(xx, Hx) {
        return !(!Hx && this._getGeometryByUniqueId(xx.uniqueId)) && (this.addGeometry(xx), Kx.c.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(xx)
        })), !0)
      }
      removeGeometry(xx) {
        let Hx;
        if (this._geometriesByUniqueId) {
          if (Hx = this._geometriesByUniqueId[xx.uniqueId], void 0 === Hx) return !1
        } else if (Hx = this.geometries.indexOf(xx), Hx < 0) return !1;
        if (Hx !== this.geometries.length - 1) {
          const xx = this.geometries[this.geometries.length - 1];
          xx && (this.geometries[Hx] = xx, this._geometriesByUniqueId && (this._geometriesByUniqueId[xx.uniqueId] = Hx))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[xx.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(xx), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(xx) {
        for (let Hx = 0; Hx < this.meshes.length; Hx++)
          if (this.meshes[Hx].id === xx) return this.meshes[Hx];
        return null
      }
      getMeshesById(xx) {
        return this.meshes.filter((function(Hx) {
          return Hx.id === xx
        }))
      }
      getTransformNodeById(xx) {
        for (let Hx = 0; Hx < this.transformNodes.length; Hx++)
          if (this.transformNodes[Hx].id === xx) return this.transformNodes[Hx];
        return null
      }
      getTransformNodeByUniqueId(xx) {
        for (let Hx = 0; Hx < this.transformNodes.length; Hx++)
          if (this.transformNodes[Hx].uniqueId === xx) return this.transformNodes[Hx];
        return null
      }
      getTransformNodesById(xx) {
        return this.transformNodes.filter((function(Hx) {
          return Hx.id === xx
        }))
      }
      getMeshByUniqueId(xx) {
        for (let Hx = 0; Hx < this.meshes.length; Hx++)
          if (this.meshes[Hx].uniqueId === xx) return this.meshes[Hx];
        return null
      }
      getLastMeshById(xx) {
        for (let Hx = this.meshes.length - 1; Hx >= 0; Hx--)
          if (this.meshes[Hx].id === xx) return this.meshes[Hx];
        return null
      }
      getLastTransformNodeById(xx) {
        for (let Hx = this.transformNodes.length - 1; Hx >= 0; Hx--)
          if (this.transformNodes[Hx].id === xx) return this.transformNodes[Hx];
        return null
      }
      getLastEntryById(xx) {
        let Hx;
        for (Hx = this.meshes.length - 1; Hx >= 0; Hx--)
          if (this.meshes[Hx].id === xx) return this.meshes[Hx];
        for (Hx = this.transformNodes.length - 1; Hx >= 0; Hx--)
          if (this.transformNodes[Hx].id === xx) return this.transformNodes[Hx];
        for (Hx = this.cameras.length - 1; Hx >= 0; Hx--)
          if (this.cameras[Hx].id === xx) return this.cameras[Hx];
        for (Hx = this.lights.length - 1; Hx >= 0; Hx--)
          if (this.lights[Hx].id === xx) return this.lights[Hx];
        for (Hx = this.skeletons.length - 1; Hx >= 0; Hx--) {
          const Ox = this.skeletons[Hx];
          for (let Hx = Ox.bones.length - 1; Hx >= 0; Hx--)
            if (Ox.bones[Hx].id === xx) return Ox.bones[Hx]
        }
        return null
      }
      getNodeById(xx) {
        const Hx = this.getMeshById(xx);
        if (Hx) return Hx;
        const Ox = this.getTransformNodeById(xx);
        if (Ox) return Ox;
        const rx = this.getLightById(xx);
        if (rx) return rx;
        const Kx = this.getCameraById(xx);
        if (Kx) return Kx;
        const hx = this.getBoneById(xx);
        return hx || null
      }
      getNodeByName(xx) {
        const Hx = this.getMeshByName(xx);
        if (Hx) return Hx;
        const Ox = this.getTransformNodeByName(xx);
        if (Ox) return Ox;
        const rx = this.getLightByName(xx);
        if (rx) return rx;
        const Kx = this.getCameraByName(xx);
        if (Kx) return Kx;
        const hx = this.getBoneByName(xx);
        return hx || null
      }
      getMeshByName(xx) {
        for (let Hx = 0; Hx < this.meshes.length; Hx++)
          if (this.meshes[Hx].name === xx) return this.meshes[Hx];
        return null
      }
      getTransformNodeByName(xx) {
        for (let Hx = 0; Hx < this.transformNodes.length; Hx++)
          if (this.transformNodes[Hx].name === xx) return this.transformNodes[Hx];
        return null
      }
      getLastSkeletonById(xx) {
        for (let Hx = this.skeletons.length - 1; Hx >= 0; Hx--)
          if (this.skeletons[Hx].id === xx) return this.skeletons[Hx];
        return null
      }
      getSkeletonByUniqueId(xx) {
        for (let Hx = 0; Hx < this.skeletons.length; Hx++)
          if (this.skeletons[Hx].uniqueId === xx) return this.skeletons[Hx];
        return null
      }
      getSkeletonById(xx) {
        for (let Hx = 0; Hx < this.skeletons.length; Hx++)
          if (this.skeletons[Hx].id === xx) return this.skeletons[Hx];
        return null
      }
      getSkeletonByName(xx) {
        for (let Hx = 0; Hx < this.skeletons.length; Hx++)
          if (this.skeletons[Hx].name === xx) return this.skeletons[Hx];
        return null
      }
      getMorphTargetManagerById(xx) {
        for (let Hx = 0; Hx < this.morphTargetManagers.length; Hx++)
          if (this.morphTargetManagers[Hx].uniqueId === xx) return this.morphTargetManagers[Hx];
        return null
      }
      getMorphTargetById(xx) {
        for (let Hx = 0; Hx < this.morphTargetManagers.length; ++Hx) {
          const Ox = this.morphTargetManagers[Hx];
          for (let Hx = 0; Hx < Ox.numTargets; ++Hx) {
            const rx = Ox.getTarget(Hx);
            if (rx.id === xx) return rx
          }
        }
        return null
      }
      getMorphTargetByName(xx) {
        for (let Hx = 0; Hx < this.morphTargetManagers.length; ++Hx) {
          const Ox = this.morphTargetManagers[Hx];
          for (let Hx = 0; Hx < Ox.numTargets; ++Hx) {
            const rx = Ox.getTarget(Hx);
            if (rx.name === xx) return rx
          }
        }
        return null
      }
      getPostProcessByName(xx) {
        for (let Hx = 0; Hx < this.postProcesses.length; ++Hx) {
          const Ox = this.postProcesses[Hx];
          if (Ox.name === xx) return Ox
        }
        return null
      }
      isActiveMesh(xx) {
        return -1 !== this._activeMeshes.indexOf(xx)
      }
      get uid() {
        return this._uid || (this._uid = rx.h.RandomId()), this._uid
      }
      addExternalData(xx, Hx) {
        return this._externalData || (this._externalData = new tx), this._externalData.add(xx, Hx)
      }
      getExternalData(xx) {
        return this._externalData ? this._externalData.get(xx) : null
      }
      getOrAddExternalDataWithFactory(xx, Hx) {
        return this._externalData || (this._externalData = new tx), this._externalData.getOrAddWithFactory(xx, Hx)
      }
      removeExternalData(xx) {
        return this._externalData.remove(xx)
      }
      _evaluateSubMesh(xx, Hx, Ox, rx) {
        if (rx || xx.isInFrustum(this._frustumPlanes)) {
          for (let rx = 0, Kx = this._evaluateSubMeshStage; rx < Kx.length; rx++) {
            Kx[rx].action(Hx, xx)
          }
          const Ox = xx.Sj();
          null !== Ox && void 0 !== Ox && (Ox.hasRenderTargetTextures && null != Ox.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Ox) && (this._processedMaterials.push(Ox), this._materialsRenderTargets.concatWithNoDuplicate(Ox.getRenderTargetTextures())), this._renderingManager.dispatch(xx, Hx, Ox))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(xx) {
        this._preventFreeActiveMeshesAndRenderingGroups !== xx && (xx && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = xx)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let xx = 0; xx < this.activeCameras.length; xx++) {
            const Hx = this.activeCameras[xx];
            Hx && Hx._activeMeshes && Hx._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let xx = 0; xx < this.textures.length; xx++) {
            const Hx = this.textures[xx];
            Hx && Hx.renderList && Hx.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          hx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const cx = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const xx of cx) xx.objectRenderer._freezeActiveMeshes(rx);
          return this._freezeActiveMeshesCancel = (0, Kx.e)((() => {
            let xx = !0,
              Hx = !0;
            for (const Ox of cx) xx && (xx = Ox.objectRenderer._isFrozen), Hx && (Hx = null !== Ox.objectRenderer._freezeActiveMeshesCancel);
            if (xx) return !0;
            if (!Hx) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = hx, this._skipEvaluateActiveMeshesCompletely = xx, Hx?.()
          }), ((xx, Hx) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), Hx) {
              const Hx = "Scene: Timeout while waiting for meshes to be frozen.";
              Ox ? Ox(Hx) : (xO.d.Error(Hx), xx && xO.d.Error(xx))
            } else {
              const Hx = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              Ox ? Ox(Hx) : (xO.d.Error(Hx), xx && (xO.d.Error(xx), xx.stack && xO.d.Error(xx.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = hx, this._skipEvaluateActiveMeshesCompletely = xx, rx)
              for (let xx = 0; xx < this._activeMeshes.length; xx++) this._activeMeshes.data[xx]._freeze();
            Hx && Hx()
          } else Ox && Ox("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let xx = 0; xx < this.meshes.length; xx++) {
          const Hx = this.meshes[xx];
          Hx._internalAbstractMeshDataInfo && (Hx._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const xx = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const Hx of xx) Hx.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let xx = 0; xx < this._activeMeshes.length; xx++) this._activeMeshes.data[xx]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(xx) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => xx.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const xx = this._activeMeshes.length;
            for (let Hx = 0; Hx < xx; Hx++) {
              this._activeMeshes.data[Hx].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const xx = this._activeParticleSystems.length;
            for (let Hx = 0; Hx < xx; Hx++) this._activeParticleSystems.data[Hx].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let Kx = 0, hx = this._beforeEvaluateActiveMeshStage; Kx < hx.length; Kx++) {
          hx[Kx].action()
        }
        const xx = this.getActiveMeshCandidates(),
          Hx = xx.length,
          Ox = Vx.b.Enabled,
          rx = this.customLODSelector;
        for (let Kx = 0; Kx < Hx; Kx++) {
          const Hx = xx.data[Kx],
            hx = !rx && !Hx.HV && !Hx._internalMeshDataInfo?._LODLevels.length;
          let cx, Jx;
          if ((hx || (cx = Hx._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), cx ? cx[1] = -1 : (cx = [Hx, -1], Hx._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, cx))), !Hx.isBlocked) && (Ox && this._totalVertices.addCount(Hx.getTotalVertices(), !1), Hx.isReady() && Hx.isEnabled() && !Hx.Co.hasAZeroComponent)) {
            if (Hx.computeWorldMatrix(), Hx.actionManager && Hx.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Hx), hx) Jx = Hx;
            else if (Jx = rx ? rx(Hx, this.activeCamera) : Hx.getLOD(this.activeCamera), cx[0] = Jx, cx[1] = this._frameId, void 0 === Jx || null === Jx) continue;
            if (Jx !== Hx && 0 !== Jx.billboardMode && Jx.computeWorldMatrix(), Hx._preActivate(), Hx.isVisible && Hx.visibility > 0 && 0 !== (Hx.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Hx.Kj || Hx.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(Hx), this.activeCamera._activeMeshes.push(Hx), Jx !== Hx && Jx._activate(this._renderId, !1);
              for (let xx = 0, Ox = this._preActiveMeshStage; xx < Ox.length; xx++) {
                Ox[xx].action(Hx)
              }
              Hx._activate(this._renderId, !1) && (Hx.HV ? Hx._internalAbstractMeshDataInfo._actAsRegularMesh && (Jx = Hx) : Jx._internalAbstractMeshDataInfo._onlyForInstances = !1, Jx._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(Hx, Jx)), Hx._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let xx = 0; xx < this.QG.length; xx++) {
            const Hx = this.QG[xx];
            if (!Hx.isStarted() || !Hx.emitter) continue;
            const Ox = Hx.emitter;
            Ox.position && !Ox.isEnabled() || (this._activeParticleSystems.push(Hx), Hx.animate(), this._renderingManager.dispatchParticles(Hx))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(xx) {
        this._skeletonsEnabled && xx.skeleton && (this._activeSkeletons.pushNoDuplicate(xx.skeleton) && (xx.skeleton.prepare(), this._activeBones.addCount(xx.skeleton.bones.length, !1)), xx.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(xx) && this.frameGraph && xx.applySkeleton(xx.skeleton))
      }
      _activeMesh(xx, Hx) {
        this._prepareSkeleton(Hx);
        let Ox = xx.Qtx || xx.HV || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Hx.Kj;
        if (Hx && Hx.YG && Hx.YG.length > 0) {
          const rx = this.getActiveSubMeshCandidates(Hx),
            Kx = rx.length;
          Ox = Ox || 1 === Kx;
          for (let hx = 0; hx < Kx; hx++) {
            const Kx = rx.data[hx];
            this._evaluateSubMesh(Kx, Hx, xx, Ox)
          }
        }
      }
      updateTransformMatrix(xx) {
        const Hx = this.activeCamera;
        if (Hx)
          if (Hx._renderingMultiview) {
            const Ox = Hx._rigCameras[0],
              rx = Hx._rigCameras[1];
            this.setTransformMatrix(Ox.getViewMatrix(), Ox.getProjectionMatrix(xx), rx.getViewMatrix(), rx.getProjectionMatrix(xx))
          } else this.setTransformMatrix(Hx.getViewMatrix(), Hx.getProjectionMatrix(xx))
      }
      _bindFrameBuffer(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (xx && xx._multiviewTexture ? xx._multiviewTexture._bindFrameBuffer() : xx && xx.outputRenderTarget ? xx.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), Hx && this._clearFrameBuffer(xx)
      }
      _clearFrameBuffer(xx) {
        if (xx && xx._multiviewTexture);
        else if (xx && xx.outputRenderTarget && !xx._renderingMultiview) {
          const Hx = xx.outputRenderTarget;
          Hx.onClearObservable.hasObservers() ? Hx.onClearObservable.notifyObservers(this._engine) : Hx.skipInitialClear || xx.isRightCamera || (this.autoClear && this._engine.clear(Hx.clearColor || this._clearColor, !Hx._cleared, !0, !0), Hx._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (xx && xx._skipRendering) return;
        const Kx = this._engine;
        if (this._activeCamera = xx, !this.activeCamera) throw new Error("Active camera not set");
        if (Kx.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && Ox) {
          let Hx = !0;
          xx._renderingMultiview && xx.outputRenderTarget && (Hx = xx.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, xx.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), xx._renderingMultiview && xx.outputRenderTarget && (xx.outputRenderTarget.skipInitialClear = Hx)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = xx.outputRenderTarget?.renderPassId ?? xx.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let rx = 0; rx < this._softwareSkinnedMeshes.length; rx++) {
          const xx = this._softwareSkinnedMeshes.data[rx];
          xx.applySkeleton(xx.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), xx.customRenderTargets && xx.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(xx.customRenderTargets), Hx && Hx.customRenderTargets && Hx.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(Hx.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let rx = 0, Jx = this._gatherActiveCameraRenderTargetsStage; rx < Jx.length; rx++) {
          Jx[rx].action(this._renderTargets)
        }
        let hx = !1;
        if (this.renderTargetsEnabled) {
          let xx;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            rx.h.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const Hx = this.getBoundingBoxRenderer?.();
            for (let Ox = 0; Ox < this._renderTargets.length; Ox++) {
              const rx = this._renderTargets.data[Ox];
              if (rx._shouldRender()) {
                this._renderId++;
                const Ox = rx.activeCamera && rx.activeCamera !== this.activeCamera;
                Hx && !xx && (xx = Hx.renderList.length > 0 ? Hx.renderList.data.slice() : [], xx.length = Hx.renderList.length), rx.render(Ox, this.dumpNextRenderTargets), hx = !0
              }
            }
            Hx && xx && (Hx.renderList.data = xx, Hx.renderList.length = xx.length), rx.h.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const Hx = this.getBoundingBoxRenderer?.();
            Hx && !xx && (xx = Hx.renderList.length > 0 ? Hx.renderList.data.slice() : [], xx.length = Hx.renderList.length);
            for (let xx = 0, Ox = this._cameraDrawRenderTargetStage; xx < Ox.length; xx++) {
              hx = Ox[xx].action(this.activeCamera) || hx
            }
            Hx && xx && (Hx.renderList.data = xx, Hx.renderList.length = xx.length)
          }
          this._intermediateRendering = !1
        }
        hx && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || xx._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let rx = 0, Jx = this._beforeCameraDrawStage; rx < Jx.length; rx++) {
          Jx[rx].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const cx = Kx.snapshotRendering && 1 === Kx.snapshotRenderingMode;
        cx && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !cx), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let rx = 0, Jx = this._afterCameraDrawStage; rx < Jx.length; rx++) {
          Jx[rx].action(this.activeCamera)
        }
        if (this.postProcessManager && !xx._multiviewTexture) {
          const Hx = xx.outputRenderTarget ? xx.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(xx.isIntermediate, Hx)
        }
        for (let rx = 0, Jx = this._afterCameraPostProcessStage; rx < Jx.length; rx++) {
          Jx[rx].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === xx.cameraRigMode || xx._renderingMultiview) return xx._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(xx, void 0, Hx), void this.onAfterRenderCameraObservable.notifyObservers(xx);
        if (xx._useMultiviewToSingleView) this._renderMultiviewToSingleView(xx);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(xx);
          for (let Hx = 0; Hx < xx._rigCameras.length; Hx++) this._renderForCamera(xx._rigCameras[Hx], xx)
        }
        this._activeCamera = xx, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(xx)
      }
      _checkIntersections() {
        for (let xx = 0; xx < this._meshesForIntersections.length; xx++) {
          const Hx = this._meshesForIntersections.data[xx];
          if (Hx.actionManager)
            for (let xx = 0; Hx.actionManager && xx < Hx.actionManager.actions.length; xx++) {
              const Ox = Hx.actionManager.actions[xx];
              if (12 === Ox.trigger || 13 === Ox.trigger) {
                const xx = Ox.getTriggerParameter(),
                  rx = xx.mesh ? xx.mesh : xx,
                  Kx = rx.Ftx(Hx, xx.usePreciseIntersection),
                  hx = Hx._intersectionsInProgress.indexOf(rx);
                Kx && -1 === hx ? 12 === Ox.trigger ? (Ox._executeCurrent(Ix.CreateNew(Hx, void 0, rx)), Hx._intersectionsInProgress.push(rx)) : 13 === Ox.trigger && Hx._intersectionsInProgress.push(rx) : !Kx && hx > -1 && (13 === Ox.trigger && Ox._executeCurrent(Ix.CreateNew(Hx, void 0, rx)), Hx.actionManager.hasSpecificTrigger(13, (xx => {
                  const Hx = xx.mesh ? xx.mesh : xx;
                  return rx === Hx
                })) && 13 !== Ox.trigger || Hx._intersectionsInProgress.splice(hx, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(xx) {}
      _animate(xx) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let xx = Math.max(hO.MinDeltaTime, Math.min(this._engine.getDeltaTime(), hO.MaxDeltaTime)) + this._timeAccumulator;
          const Hx = this._engine.getTimeStep(),
            Ox = 1e3 / Hx / 1e3;
          let rx = 0;
          const Kx = this._engine.getLockstepMaxSteps();
          let hx = Math.floor(xx / Hx);
          for (hx = Math.min(hx, Kx); xx > 0 && rx < hx;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Hx * Ox, this._animate(Hx), this.onAfterAnimationsObservable.notifyObservers(this), this.sC && this._advancePhysicsEngineStep(Hx), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, rx++, xx -= Hx;
          this._timeAccumulator = xx < 0 ? 0 : xx
        } else {
          const xx = this.useConstantAnimationDeltaTime ? 16 : Math.max(hO.MinDeltaTime, Math.min(this._engine.getDeltaTime(), hO.MaxDeltaTime));
          this._animationRatio = .06 * xx, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.sC && this._advancePhysicsEngineStep(xx)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(xx) {
        if (xx?.outputRenderTarget && !xx?.isRigCamera && (xx.outputRenderTarget._cleared = !1), xx?.rigCameras?.length)
          for (let Hx = 0; Hx < xx.rigCameras.length; ++Hx) {
            const Ox = xx.rigCameras[Hx].outputRenderTarget;
            Ox && (Ox._cleared = !1)
          }
      }
      resetDrawCache(xx) {
        if (this.meshes)
          for (const Hx of this.meshes) Hx.resetDrawCache(xx)
      }
      _renderWithFrameGraph() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, xx)
          for (const Ox of this.cameras)
            if (Ox.update(), 0 !== Ox.cameraRigMode)
              for (let xx = 0; xx < Ox._rigCameras.length; xx++) Ox._rigCameras[xx].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(Hx)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(xx) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const Hx = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), rx.h.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let xx = 0; xx < this._renderTargets.length; xx++) {
            const Ox = this._renderTargets.data[xx],
              rx = Ox.activeCamera || Hx;
            this._renderRenderTarget(Ox, rx, !0, this.dumpNextRenderTargets)
          }
          rx.h.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let Ox = 0, rx = this._beforeClearStage; Ox < rx.length; Ox++) {
          rx[Ox].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const Hx = this.getActiveMeshCandidates(),
            Ox = Hx.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let xx = 0; xx < Ox; xx++) {
                const Ox = Hx.data[xx];
                Ox._internalAbstractMeshDataInfo._wasActiveLastFrame && Ox.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const xx = this._activeParticleSystems.length;
              for (let Hx = 0; Hx < xx; Hx++) this._activeParticleSystems.data[Hx].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let rx = 0; rx < Ox; rx++) {
              const Ox = Hx.data[rx];
              Ox._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Ox.isBlocked || (this._totalVertices.addCount(Ox.getTotalVertices(), !1), Ox.isReady() && Ox.isEnabled() && !Ox.Co.hasAZeroComponent && (Ox.computeWorldMatrix(xx), Ox.actionManager && Ox.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Ox)))
            }
            if (this.particlesEnabled)
              for (let xx = 0; xx < this.QG.length; xx++) {
                const Hx = this.QG[xx];
                if (!Hx.isStarted() || !Hx.emitter) continue;
                const Ox = Hx.emitter;
                Ox.position && !Ox.isEnabled() || (this._activeParticleSystems.push(Hx), Hx.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, xx._shouldRender()) {
          if (this._renderId++, this.activeCamera = Hx, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), xx.render(Ox, rx)
        }
        this._intermediateRendering = !1
      }
      render() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.pM) return;
        const Ox = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(xx, Hx)
        } finally {
          this._renderingMeshEvaluationDepth = Ox
        }
      }
      _renderFrame(xx, Hx) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Nx.d.qL = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const Ox of this.activeCameras) this._checkCameraRenderTarget(Ox);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), Hx || this.animate();
        for (let Ox = 0, rx = this._beforeCameraUpdateStage; Ox < rx.length; Ox++) {
          rx[Ox].action()
        }
        if (xx)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Ox = 0; Ox < this.activeCameras.length; Ox++) {
              const xx = this.activeCameras[Ox];
              if (xx.update(), 0 !== xx.cameraRigMode)
                for (let Hx = 0; Hx < xx._rigCameras.length; Hx++) xx._rigCameras[Hx].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let Ox = 0; Ox < this.activeCamera._rigCameras.length; Ox++) this.activeCamera._rigCameras[Ox].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(xx, Hx);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const xx = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            rx.h.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let Hx = 0; Hx < this.customRenderTargets.length; Hx++) {
              const Ox = this.customRenderTargets[Hx],
                rx = Ox.activeCamera || this.activeCamera;
              this._renderRenderTarget(Ox, rx, xx !== rx, this.dumpNextRenderTargets)
            }
            rx.h.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = xx?.renderPassId ?? 0, this.activeCamera = xx, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let Hx = 0, Ox = this._beforeClearStage; Hx < Ox.length; Hx++) {
            Ox[Hx].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let Hx = 0, Ox = this._gatherRenderTargetsStage; Hx < Ox.length; Hx++) {
            Ox[Hx].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Hx = 0; Hx < this.activeCameras.length; Hx++) this._processSubCameras(this.activeCameras[Hx], Hx > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let Ox = 0, rx = this._afterRenderStage; Ox < rx.length; Ox++) {
          rx[Ox].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let xx = 0; xx < this._toBeDisposed.length; xx++) {
            const Hx = this._toBeDisposed[xx];
            Hx && Hx.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let xx = 0; xx < this.materials.length; xx++) this.materials[xx].freeze()
      }
      unfreezeMaterials() {
        for (let xx = 0; xx < this.materials.length; xx++) this.materials[xx].unfreeze()
      }
      dispose() {
        if (this.pM) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, Px.c)(this.stopAllAnimations)) {
          for (const xx of this._activeAnimatables) xx.onAnimationEndObservable.clear(), xx.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const xx = this._activeRequests.slice();
        for (const hx of xx) hx.abort();
        this._activeRequests.length = 0;
        try {
          this.gL.notifyObservers(this)
        } catch (Kx) {
          xO.d.Error("An error occurred while calling onDisposeObservable!", Kx)
        }
        this.detachControl();
        const Hx = this._engine.getInputElement?.();
        if (Hx)
          for (let hx = 0; hx < this.cameras.length; hx++) this.cameras[hx].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (xx => xx.dispose(!0))), this._disposeList(this.transformNodes, (xx => xx.dispose(!0)));
        const Ox = this.cameras;
        this._disposeList(Ox), this._disposeList(this.QG), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let rx = this._engine.scenes.indexOf(this);
        if (rx > -1 && this._engine.scenes.splice(rx, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Nx.l)(), ax.c._LastCreatedScene === this) {
          ax.c._LastCreatedScene = null;
          let xx = ax.c.Instances.length - 1;
          for (; xx >= 0;) {
            const Hx = ax.c.Instances[xx];
            if (Hx.scenes.length > 0) {
              ax.c._LastCreatedScene = Hx.scenes[this._engine.scenes.length - 1];
              break
            }
            xx--
          }
        }
        rx = this._engine._virtualScenes.indexOf(this), rx > -1 && this._engine._virtualScenes.splice(rx, 1), this._engine.wipeCaches(!0), this.gL.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(xx, Hx) {
        const Ox = xx.slice(0);
        Hx = Hx ?? (xx => xx.dispose());
        for (const rx of Ox) Hx(rx);
        xx.length = 0
      }
      get pM() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let xx = 0; xx < this.meshes.length; xx++) {
          const Hx = this.meshes[xx].geometry;
          Hx && Hx.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const xx of this.textures) {
          xx._buffer && (xx._buffer = null)
        }
      }
      getWorldExtends(xx) {
        const Hx = new Dx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Ox = new Dx.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        xx = xx || (() => !0);
        const rx = this.meshes.filter(xx);
        for (const Kx of rx) {
          if (Kx.computeWorldMatrix(!0), !Kx.YG || 0 === Kx.YG.length || Kx.infiniteDistance) continue;
          const xx = Kx.Kw(),
            rx = xx.boundingBox.minimumWorld,
            hx = xx.boundingBox.maximumWorld;
          Dx.n.CheckExtends(rx, Hx, Ox), Dx.n.CheckExtends(hx, Hx, Ox)
        }
        return Hx.x === Number.MAX_VALUE ? {
          min: Dx.n.Zero(),
          max: Dx.n.Zero()
        } : {
          min: Hx,
          max: Ox
        }
      }
      createPickingRay(xx, Hx, Ox, rx) {
        throw (0, Px.k)("Ray")
      }
      createPickingRayToRef(xx, Hx, Ox, rx, Kx) {
        throw (0, Px.k)("Ray")
      }
      createPickingRayInCameraSpace(xx, Hx, Ox) {
        throw (0, Px.k)("Ray")
      }
      createPickingRayInCameraSpaceToRef(xx, Hx, Ox, rx) {
        throw (0, Px.k)("Ray")
      }
      EX(xx, Hx, Ox, rx, Kx, hx) {
        const cx = (0, Px.k)("Ray", !0);
        return cx && xO.d.Warn(cx), new Xx.b
      }
      pickWithBoundingInfo(xx, Hx, Ox, rx, Kx) {
        const hx = (0, Px.k)("Ray", !0);
        return hx && xO.d.Warn(hx), new Xx.b
      }
      pickWithRay(xx, Hx, Ox, rx) {
        throw (0, Px.k)("Ray")
      }
      multiPick(xx, Hx, Ox, rx, Kx) {
        throw (0, Px.k)("Ray")
      }
      multiPickWithRay(xx, Hx, Ox) {
        throw (0, Px.k)("Ray")
      }
      setPointerOverMesh(xx, Hx, Ox) {
        this._inputManager.setPointerOverMesh(xx, Hx, Ox)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const xx of this.geometries) xx._rebuild();
        for (const xx of this.meshes) xx._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const xx of this._components) xx.rebuild();
        for (const xx of this.QG) xx.rebuild();
        if (this.spriteManagers)
          for (const xx of this.spriteManagers) xx.rebuild()
      }
      _rebuildTextures() {
        for (const xx of this.textures) xx._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(xx, Hx, Ox) {
        if (void 0 === Hx) return xx;
        const rx = [];
        for (const Kx in xx) {
          const hx = xx[Kx];
          Sx.e && Sx.e.MatchesQuery(hx, Hx) && (!Ox || Ox(hx)) && rx.push(hx)
        }
        return rx
      }
      getMeshesByTags(xx, Hx) {
        return this._getByTags(this.meshes, xx, Hx)
      }
      getCamerasByTags(xx, Hx) {
        return this._getByTags(this.cameras, xx, Hx)
      }
      getLightsByTags(xx, Hx) {
        return this._getByTags(this.lights, xx, Hx)
      }
      getMaterialByTags(xx, Hx) {
        return this._getByTags(this.materials, xx, Hx).concat(this._getByTags(this.multiMaterials, xx, Hx))
      }
      getTransformNodesByTags(xx, Hx) {
        return this._getByTags(this.transformNodes, xx, Hx)
      }
      setRenderingOrder(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(xx, Hx, Ox, rx)
      }
      setRenderingAutoClearDepthStencil(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(xx, Hx, Ox, rx)
      }
      getAutoClearDepthStencilSetup(xx) {
        return this._renderingManager.getAutoClearDepthStencilSetup(xx)
      }
      _forceBlockMaterialDirtyMechanism(xx) {
        this._blockMaterialDirtyMechanism = xx
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(xx) {
        this._blockMaterialDirtyMechanism !== xx && (this._blockMaterialDirtyMechanism = xx, xx || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(xx, Hx) {
        if (!this._blockMaterialDirtyMechanism)
          for (const Ox of this.materials) Hx && !Hx(Ox) || Ox.prx(xx)
      }
      _loadFile(xx, Hx, Ox, rx, Kx, hx, cx) {
        const Jx = (0, gx.m)(xx, Hx, Ox, rx ? this.offlineProvider : void 0, Kx, hx, cx);
        return this._activeRequests.push(Jx), Jx.onCompleteObservable.add((xx => {
          this._activeRequests.splice(this._activeRequests.indexOf(xx), 1)
        })), Jx
      }
      async _loadFileAsync(xx, Hx, Ox, rx, Kx) {
        return await new Promise(((hx, cx) => {
          this._loadFile(xx, (xx => {
            hx(xx)
          }), Hx, Ox, rx, ((xx, Hx) => {
            cx(Hx)
          }), Kx)
        }))
      }
      async _loadDelayedFileAsync(xx, Hx, Ox) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const rx = `${xx}|${Hx?"binary":"string"}`;
        let Kx = this._delayedFileRequests.get(rx);
        if (!Kx) {
          Kx = Hx ? this._loadFileAsync(xx, void 0, Ox, !0) : this._loadFileAsync(xx, void 0, Ox, !1);
          const hx = Kx;
          (async () => {
            try {
              await hx
            } catch {}
            this._delayedFileRequests?.delete(rx)
          })(), this._delayedFileRequests.set(rx, Kx)
        }
        return await Kx
      }
      _requestFile(xx, Hx, Ox, rx, Kx, hx, cx) {
        const Jx = (0, gx.w)(xx, Hx, Ox, rx ? this.offlineProvider : void 0, Kx, hx, cx);
        return this._activeRequests.push(Jx), Jx.onCompleteObservable.add((xx => {
          this._activeRequests.splice(this._activeRequests.indexOf(xx), 1)
        })), Jx
      }
      async _requestFileAsync(xx, Hx, Ox, rx, Kx) {
        return await new Promise(((hx, cx) => {
          this._requestFile(xx, (xx => {
            hx(xx)
          }), Hx, Ox, rx, (xx => {
            cx(xx)
          }), Kx)
        }))
      }
      _readFile(xx, Hx, Ox, rx, Kx) {
        const hx = (0, gx.s)(xx, Hx, Ox, rx, Kx);
        return this._activeRequests.push(hx), hx.onCompleteObservable.add((xx => {
          this._activeRequests.splice(this._activeRequests.indexOf(xx), 1)
        })), hx
      }
      async _readFileAsync(xx, Hx, Ox) {
        return await new Promise(((rx, Kx) => {
          this._readFile(xx, (xx => {
            rx(xx)
          }), Hx, Ox, (xx => {
            Kx(xx)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, Px.k)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(xx) {
        return this.setActiveCameraById(xx)
      }
      getMaterialByID(xx) {
        return this.getMaterialById(xx)
      }
      getLastMaterialByID(xx) {
        return this.getLastMaterialById(xx)
      }
      getTextureByUniqueID(xx) {
        return this.getTextureByUniqueId(xx)
      }
      getCameraByID(xx) {
        return this.getCameraById(xx)
      }
      getCameraByUniqueID(xx) {
        return this.getCameraByUniqueId(xx)
      }
      getBoneByID(xx) {
        return this.getBoneById(xx)
      }
      getLightByID(xx) {
        return this.getLightById(xx)
      }
      getLightByUniqueID(xx) {
        return this.getLightByUniqueId(xx)
      }
      getParticleSystemByID(xx) {
        return this.getParticleSystemById(xx)
      }
      getGeometryByID(xx) {
        return this.getGeometryById(xx)
      }
      getMeshByID(xx) {
        return this.getMeshById(xx)
      }
      getMeshByUniqueID(xx) {
        return this.getMeshByUniqueId(xx)
      }
      getLastMeshByID(xx) {
        return this.getLastMeshById(xx)
      }
      getMeshesByID(xx) {
        return this.getMeshesById(xx)
      }
      getTransformNodeByID(xx) {
        return this.getTransformNodeById(xx)
      }
      getTransformNodeByUniqueID(xx) {
        return this.getTransformNodeByUniqueId(xx)
      }
      getTransformNodesByID(xx) {
        return this.getTransformNodesById(xx)
      }
      getNodeByID(xx) {
        return this.getNodeById(xx)
      }
      getLastEntryByID(xx) {
        return this.getLastEntryById(xx)
      }
      getLastSkeletonByID(xx) {
        return this.getLastSkeletonById(xx)
      }
    }
    hO.FOGMODE_NONE = 0, hO.FOGMODE_EXP = 1, hO.FOGMODE_EXP2 = 2, hO.FOGMODE_LINEAR = 3, hO.MinDeltaTime = 1, hO.MaxDeltaTime = 1e3, hO._OriginalDefaultMaterialFactory = hO.DefaultMaterialFactory;
    let cO = !1;

    function JO() {
      cO || (cO = !0, (0, HO.f)("BABYLON.Scene", hO))
    }(vx = hO.prototype).sortActiveAnimatables ?? (vx.sortActiveAnimatables = (0, Px.j)("Scene", "sortActiveAnimatables")), (xH = hO.prototype).beginWeightedAnimation ?? (xH.beginWeightedAnimation = (0, Px.j)("Scene", "beginWeightedAnimation")), (HH = hO.prototype).beginAnimation ?? (HH.beginAnimation = (0, Px.j)("Scene", "beginAnimation")), (OH = hO.prototype).beginHierarchyAnimation ?? (OH.beginHierarchyAnimation = (0, Px.j)("Scene", "beginHierarchyAnimation")), (rH = hO.prototype).beginDirectAnimation ?? (rH.beginDirectAnimation = (0, Px.j)("Scene", "beginDirectAnimation")), (KH = hO.prototype).beginDirectHierarchyAnimation ?? (KH.beginDirectHierarchyAnimation = (0, Px.j)("Scene", "beginDirectHierarchyAnimation")), (hH = hO.prototype).getAnimatableByTarget ?? (hH.getAnimatableByTarget = (0, Px.j)("Scene", "getAnimatableByTarget")), (cH = hO.prototype).getAllAnimatablesByTarget ?? (cH.getAllAnimatablesByTarget = (0, Px.j)("Scene", "getAllAnimatablesByTarget")), (JH = hO.prototype).stopAllAnimations ?? (JH.stopAllAnimations = (0, Px.j)("Scene", "stopAllAnimations")), (tH = hO.prototype).getSoundByName ?? (tH.getSoundByName = (0, Px.j)("Scene", "getSoundByName")), (SH = hO.prototype).createOrUpdateSelectionOctree ?? (SH.createOrUpdateSelectionOctree = (0, Px.j)("Scene", "createOrUpdateSelectionOctree")), (DH = hO.prototype).createDefaultLight ?? (DH.createDefaultLight = (0, Px.j)("Scene", "createDefaultLight")), (oH = hO.prototype).createDefaultCamera ?? (oH.createDefaultCamera = (0, Px.j)("Scene", "createDefaultCamera")), (iH = hO.prototype).createDefaultCameraOrLight ?? (iH.createDefaultCameraOrLight = (0, Px.j)("Scene", "createDefaultCameraOrLight")), (XH = hO.prototype).createDefaultSkybox ?? (XH.createDefaultSkybox = (0, Px.j)("Scene", "createDefaultSkybox")), (IH = hO.prototype).createDefaultEnvironment ?? (IH.createDefaultEnvironment = (0, Px.j)("Scene", "createDefaultEnvironment")), (jH = hO.prototype).createDefaultVRExperience ?? (jH.createDefaultVRExperience = (0, Px.j)("Scene", "createDefaultVRExperience")), (NH = hO.prototype).createDefaultXRExperienceAsync ?? (NH.createDefaultXRExperienceAsync = (0, Px.j)("Scene", "createDefaultXRExperienceAsync")), (AH = hO.prototype).getGlowLayerByName ?? (AH.getGlowLayerByName = (0, Px.j)("Scene", "getGlowLayerByName")), (fH = hO.prototype).getHighlightLayerByName ?? (fH.getHighlightLayerByName = (0, Px.j)("Scene", "getHighlightLayerByName")), (TH = hO.prototype).getSelectionOutlineLayerByName ?? (TH.getSelectionOutlineLayerByName = (0, Px.j)("Scene", "getSelectionOutlineLayerByName")), (aH = hO.prototype).removeLensFlareSystem ?? (aH.removeLensFlareSystem = (0, Px.j)("Scene", "removeLensFlareSystem")), (PH = hO.prototype).addLensFlareSystem ?? (PH.addLensFlareSystem = (0, Px.j)("Scene", "addLensFlareSystem")), (zH = hO.prototype).getLensFlareSystemByName ?? (zH.getLensFlareSystemByName = (0, Px.j)("Scene", "getLensFlareSystemByName")), (WH = hO.prototype).getLensFlareSystemByID ?? (WH.getLensFlareSystemByID = (0, Px.j)("Scene", "getLensFlareSystemByID")), (YH = hO.prototype).getLensFlareSystemById ?? (YH.getLensFlareSystemById = (0, Px.j)("Scene", "getLensFlareSystemById")), (FH = hO.prototype).getPhysicsEngine ?? (FH.getPhysicsEngine = (0, Px.j)("Scene", "getPhysicsEngine")), (uH = hO.prototype).enablePhysics ?? (uH.enablePhysics = (0, Px.j)("Scene", "enablePhysics")), (dH = hO.prototype).disablePhysicsEngine ?? (dH.disablePhysicsEngine = (0, Px.j)("Scene", "disablePhysicsEngine")), (GH = hO.prototype).isPhysicsEnabled ?? (GH.isPhysicsEnabled = (0, Px.j)("Scene", "isPhysicsEnabled")), (bH = hO.prototype).deleteCompoundImpostor ?? (bH.deleteCompoundImpostor = (0, Px.j)("Scene", "deleteCompoundImpostor")), (MH = hO.prototype).removeReflectionProbe ?? (MH.removeReflectionProbe = (0, Px.j)("Scene", "removeReflectionProbe")), (QH = hO.prototype).addReflectionProbe ?? (QH.addReflectionProbe = (0, Px.j)("Scene", "addReflectionProbe")), (mH = hO.prototype).getBoundingBoxRenderer ?? (mH.getBoundingBoxRenderer = (0, Px.j)("Scene", "getBoundingBoxRenderer")), (sH = hO.prototype).enableDepthRenderer ?? (sH.enableDepthRenderer = (0, Px.j)("Scene", "enableDepthRenderer")), (nH = hO.prototype).disableDepthRenderer ?? (nH.disableDepthRenderer = (0, Px.j)("Scene", "disableDepthRenderer")), (lH = hO.prototype).enableFluidRenderer ?? (lH.enableFluidRenderer = (0, Px.j)("Scene", "enableFluidRenderer")), (eH = hO.prototype).disableFluidRenderer ?? (eH.disableFluidRenderer = (0, Px.j)("Scene", "disableFluidRenderer")), (pH = hO.prototype).enableGeometryBufferRenderer ?? (pH.enableGeometryBufferRenderer = (0, Px.j)("Scene", "enableGeometryBufferRenderer")), (EH = hO.prototype).disableGeometryBufferRenderer ?? (EH.disableGeometryBufferRenderer = (0, Px.j)("Scene", "disableGeometryBufferRenderer")), (RH = hO.prototype).enableIblCdfGenerator ?? (RH.enableIblCdfGenerator = (0, Px.j)("Scene", "enableIblCdfGenerator")), (UH = hO.prototype).disableIblCdfGenerator ?? (UH.disableIblCdfGenerator = (0, Px.j)("Scene", "disableIblCdfGenerator")), (qH = hO.prototype).getOutlineRenderer ?? (qH.getOutlineRenderer = (0, Px.j)("Scene", "getOutlineRenderer")), (LH = hO.prototype).enablePrePassRenderer ?? (LH.enablePrePassRenderer = (0, Px.j)("Scene", "enablePrePassRenderer")), (VH = hO.prototype).disablePrePassRenderer ?? (VH.disablePrePassRenderer = (0, Px.j)("Scene", "disablePrePassRenderer")), (wH = hO.prototype).enableSubSurfaceForPrePass ?? (wH.enableSubSurfaceForPrePass = (0, Px.j)("Scene", "enableSubSurfaceForPrePass")), (BH = hO.prototype).disableSubSurfaceForPrePass ?? (BH.disableSubSurfaceForPrePass = (0, Px.j)("Scene", "disableSubSurfaceForPrePass")), (ZH = hO.prototype).pickSprite ?? (ZH.pickSprite = (0, Px.j)("Scene", "pickSprite")), (gH = hO.prototype).pickSpriteWithRay ?? (gH.pickSpriteWithRay = (0, Px.j)("Scene", "pickSpriteWithRay")), (CH = hO.prototype).multiPickSprite ?? (CH.multiPickSprite = (0, Px.j)("Scene", "multiPickSprite")), (kH = hO.prototype).multiPickSpriteWithRay ?? (kH.multiPickSpriteWithRay = (0, Px.j)("Scene", "multiPickSpriteWithRay")), (yH = hO.prototype).setPointerOverSprite ?? (yH.setPointerOverSprite = (0, Px.j)("Scene", "setPointerOverSprite")), (vH = hO.prototype).getPointerOverSprite ?? (vH.getPointerOverSprite = (0, Px.j)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(hO.prototype, "mainSoundTrack") || Object.defineProperty(hO.prototype, "mainSoundTrack", (0, Px.f)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(hO.prototype, "soundTracks") || Object.defineProperty(hO.prototype, "soundTracks", (0, Px.f)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(hO.prototype, "audioEnabled") || Object.defineProperty(hO.prototype, "audioEnabled", (0, Px.f)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(hO.prototype, "headphone") || Object.defineProperty(hO.prototype, "headphone", (0, Px.f)("Scene", "headphone")), Object.getOwnPropertyDescriptor(hO.prototype, "audioListenerPositionProvider") || Object.defineProperty(hO.prototype, "audioListenerPositionProvider", (0, Px.f)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(hO.prototype, "audioListenerRotationProvider") || Object.defineProperty(hO.prototype, "audioListenerRotationProvider", (0, Px.f)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(hO.prototype, "audioPositioningRefreshRate") || Object.defineProperty(hO.prototype, "audioPositioningRefreshRate", (0, Px.f)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(hO.prototype, "selectionOctree") || Object.defineProperty(hO.prototype, "selectionOctree", (0, Px.f)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(hO.prototype, "debugLayer") || Object.defineProperty(hO.prototype, "debugLayer", (0, Px.f)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(hO.prototype, "gamepadManager") || Object.defineProperty(hO.prototype, "gamepadManager", (0, Px.f)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(hO.prototype, "simplificationQueue") || Object.defineProperty(hO.prototype, "simplificationQueue", (0, Px.f)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(hO.prototype, "onBeforePhysicsObservable") || Object.defineProperty(hO.prototype, "onBeforePhysicsObservable", (0, Px.f)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(hO.prototype, "onAfterPhysicsObservable") || Object.defineProperty(hO.prototype, "onAfterPhysicsObservable", (0, Px.f)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(hO.prototype, "reflectionProbes") || Object.defineProperty(hO.prototype, "reflectionProbes", (0, Px.f)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(hO.prototype, "forceShowBoundingBoxes") || Object.defineProperty(hO.prototype, "forceShowBoundingBoxes", (0, Px.f)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(hO.prototype, "depthPeelingRenderer") || Object.defineProperty(hO.prototype, "depthPeelingRenderer", (0, Px.f)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(hO.prototype, "useOrderIndependentTransparency") || Object.defineProperty(hO.prototype, "useOrderIndependentTransparency", (0, Px.f)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(hO.prototype, "fluidRenderer") || Object.defineProperty(hO.prototype, "fluidRenderer", (0, Px.f)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(hO.prototype, "geometryBufferRenderer") || Object.defineProperty(hO.prototype, "geometryBufferRenderer", (0, Px.f)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(hO.prototype, "iblCdfGenerator") || Object.defineProperty(hO.prototype, "iblCdfGenerator", (0, Px.f)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(hO.prototype, "prePassRenderer") || Object.defineProperty(hO.prototype, "prePassRenderer", (0, Px.f)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(hO.prototype, "subSurfaceConfiguration") || Object.defineProperty(hO.prototype, "subSurfaceConfiguration", (0, Px.f)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(hO.prototype, "spriteManagers") || Object.defineProperty(hO.prototype, "spriteManagers", (0, Px.f)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(hO.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(hO.prototype, "onBeforeSpritesRenderingObservable", (0, Px.f)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(hO.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(hO.prototype, "onAfterSpritesRenderingObservable", (0, Px.f)("Scene", "onAfterSpritesRenderingObservable"))
  },
  42937: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      f: () => Kx
    });
    class rx {}
    rx.NAME_EFFECTLAYER = "EffectLayer", rx.NAME_LAYER = "Layer", rx.NAME_LENSFLARESYSTEM = "LensFlareSystem", rx.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", rx.NAME_PARTICLESYSTEM = "ParticleSystem", rx.NAME_GAMEPAD = "Gamepad", rx.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", rx.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", rx.NAME_PREPASSRENDERER = "PrePassRenderer", rx.NAME_DEPTHRENDERER = "DepthRenderer", rx.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", rx.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", rx.NAME_SPRITE = "Sprite", rx.NAME_SUBSURFACE = "SubSurface", rx.NAME_OUTLINERENDERER = "Outline", rx.NAME_PROCEDURALTEXTURE = "ProceduralTexture", rx.NAME_SHADOWGENERATOR = "ShadowGenerator", rx.NAME_OCTREE = "gJx", rx.NAME_PHYSICSENGINE = "PhysicsEngine", rx.NAME_AUDIO = "Audio", rx.NAME_FLUIDRENDERER = "FluidRenderer", rx.NAME_IBLCDFGENERATOR = "iblCDFGenerator", rx.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", rx.STEP_ISREADYFORMESH_EFFECTLAYER = 0, rx.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, rx.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, rx.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, rx.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, rx.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, rx.STEP_BEFORECAMERADRAW_PREPASS = 0, rx.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, rx.STEP_BEFORECAMERADRAW_LAYER = 2, rx.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, rx.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, rx.STEP_BEFORERENDERINGMESH_PREPASS = 0, rx.STEP_BEFORERENDERINGMESH_OUTLINE = 1, rx.STEP_AFTERRENDERINGMESH_PREPASS = 0, rx.STEP_AFTERRENDERINGMESH_OUTLINE = 1, rx.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, rx.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, rx.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, rx.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, rx.STEP_BEFORECLEAR_PREPASS = 1, rx.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, rx.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, rx.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, rx.STEP_AFTERCAMERADRAW_PREPASS = 0, rx.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, rx.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, rx.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, rx.STEP_AFTERCAMERADRAW_LAYER = 4, rx.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, rx.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, rx.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, rx.STEP_AFTERRENDER_AUDIO = 0, rx.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, rx.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, rx.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, rx.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, rx.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, rx.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, rx.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, rx.STEP_POINTERMOVE_SPRITE = 0, rx.STEP_POINTERDOWN_SPRITE = 0, rx.STEP_POINTERUP_SPRITE = 0;
    class Kx extends Array {
      constructor(xx) {
        super(...xx)
      }
      static Create() {
        return Object.create(Kx.prototype)
      }
      registerStep(xx, Hx, Ox) {
        let rx, Kx = 0;
        for (; Kx < this.length; Kx++) {
          if (rx = this[Kx].index, xx < rx) break
        }
        this.splice(Kx, 0, {
          index: xx,
          component: Hx,
          action: Ox.bind(Hx)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  42735: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      e: () => Jx,
      h: () => rx,
      k: () => Kx,
      n: () => hx
    });

    function rx(xx, Hx, Ox, rx, Kx, hx) {
      function cx(xx) {
        if (void 0 !== xx && "function" !== typeof xx) throw new TypeError("Function expected");
        return xx
      }
      for (var Jx, tx = rx.kind, Sx = "getter" === tx ? "get" : "setter" === tx ? "set" : "value", Dx = !Hx && xx ? rx.static ? xx : xx.prototype : null, ox = Hx || (Dx ? Object.getOwnPropertyDescriptor(Dx, rx.name) : {}), ix = !1, Xx = Ox.length - 1; Xx >= 0; Xx--) {
        var Ix = {};
        for (var jx in rx) Ix[jx] = "access" === jx ? {} : rx[jx];
        for (var jx in rx.access) Ix.access[jx] = rx.access[jx];
        Ix.addInitializer = function(xx) {
          if (ix) throw new TypeError("Cannot add initializers after decoration has completed");
          hx.push(cx(xx || null))
        };
        var Nx = (0, Ox[Xx])("accessor" === tx ? {
          get: ox.get,
          set: ox.set
        } : ox[Sx], Ix);
        if ("accessor" === tx) {
          if (void 0 === Nx) continue;
          if (null === Nx || "object" !== typeof Nx) throw new TypeError("Object expected");
          (Jx = cx(Nx.get)) && (ox.get = Jx), (Jx = cx(Nx.set)) && (ox.set = Jx), (Jx = cx(Nx.init)) && Kx.unshift(Jx)
        } else(Jx = cx(Nx)) && ("field" === tx ? Kx.unshift(Jx) : ox[Sx] = Jx)
      }
      Dx && Object.defineProperty(Dx, rx.name, ox), ix = !0
    }

    function Kx(xx, Hx, Ox) {
      for (var rx = arguments.length > 2, Kx = 0; Kx < Hx.length; Kx++) Ox = rx ? Hx[Kx].call(xx, Ox) : Hx[Kx].call(xx);
      return rx ? Ox : void 0
    }

    function hx(xx, Hx, Ox) {
      return "symbol" === typeof Hx && (Hx = Hx.description ? "[".concat(Hx.description, "]") : ""), Object.defineProperty(xx, "name", {
        configurable: !0,
        value: Ox ? "".concat(Ox, " ", Hx) : Hx
      })
    }
    Object.create;
    Object.create;

    function cx(xx, Hx, Ox, rx) {
      if ("a" === Ox && !rx) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Hx ? xx !== Hx || !rx : !Hx.has(xx)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Ox ? rx : "a" === Ox ? rx.call(xx) : rx ? rx.value : Hx.get(xx)
    }

    function Jx(xx, Hx, Ox, rx, Kx) {
      if ("m" === rx) throw new TypeError("Private method is not writable");
      if ("a" === rx && !Kx) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Hx ? xx !== Hx || !Kx : !Hx.has(xx)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === rx ? Kx.call(xx, Ox) : Kx ? Kx.value = Ox : Hx.set(xx, Ox), Ox
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);