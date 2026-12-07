export const id = 320;
export const ids = [320];
export const modules = {
  44259: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      e: () => lx,
      g: () => zx,
      h: () => fx
    });
    var Zx = gx(44047),
      Px = gx(42401),
      Ux = gx(44181),
      bx = gx(44085);
    class Fx {
      get Iy() {
        return this._isDisposed
      }
      constructor(xx, px, gx) {
        let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Fx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          zx = arguments.length > 7 ? arguments[7] : void 0,
          kx = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, bx.d)(), xx && xx.pG ? this._engine = xx.pG().uN() : this._engine = xx, this._updatable = gx, this._instanced = Fx, this._divisor = zx || 1, this._label = kx, px instanceof Zx.b ? (this._data = null, this._buffer = px) : (this._data = px, this._buffer = null), this.byteStride = fx ? Px : Px * Float32Array.BYTES_PER_ELEMENT, Ux || this.create()
      }
      createVertexBuffer(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          bx = arguments.length > 6 ? arguments[6] : void 0;
        const Fx = Ux ? px : px * Float32Array.BYTES_PER_ELEMENT,
          zx = Zx ? Ux ? Zx : Zx * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new fx(this._engine, this, xx, this._updatable, !0, zx, void 0 === Px ? this._instanced : Px, Fx, gx, void 0, void 0, !0, this._divisor || bx)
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
          if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
          Px.c.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(xx) {
        this.create(xx)
      }
      updateDirectly(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, xx, Zx ? px : px * Float32Array.BYTES_PER_ELEMENT, gx ? gx * this.byteStride : void 0), this._data = 0 === px && void 0 === gx ? xx : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class fx {
      get Iy() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(xx) {
        const px = 0 != xx;
        this._instanceDivisor = xx, px !== this._instanced && (this._instanced = px, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const xx = this.getData();
        return xx ? Array.isArray(xx) ? xx.length / (this.byteStride / 4) - this.byteOffset / 4 : (xx.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(xx, px, gx, Zx, Px, bx, sx, ax, wx, Nx) {
        let lx, Ix = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          cx = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          vx = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          dx = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = xx, "object" === typeof Zx && null !== Zx ? (lx = Zx.updatable ?? !1, Px = Zx.postponeInternalCreation, bx = Zx.stride, sx = Zx.instanced, ax = Zx.offset, wx = Zx.size, Nx = Zx.type, Ix = Zx.normalized ?? !1, cx = Zx.useBytes ?? !1, vx = Zx.divisor ?? 1, dx = Zx.takeBufferOwnership ?? !1, this._label = Zx.label) : lx = !!Zx, px instanceof Fx ? (this._buffer = px, this._ownsBuffer = dx) : (this._buffer = new Fx(xx, px, lx, bx, Px, sx, cx, vx, this._label), this._ownsBuffer = !0), this.uniqueId = fx._Counter++, this._kind = gx, void 0 === Nx) {
          const xx = this.getData();
          this.type = xx ? kx(xx) : fx.FLOAT
        } else this.type = Nx;
        const Yx = (0, Ux.n)(this.type);
        cx ? (this._size = wx || (bx ? bx / Yx : zx(gx)), this.byteStride = bx || this._buffer.byteStride || this._size * Yx, this.byteOffset = ax || 0) : (this._size = wx || bx || zx(gx), this.byteStride = bx ? bx * Yx : this._buffer.byteStride || this._size * Yx, this.byteOffset = (ax || 0) * Yx), this.normalized = Ix, this._instanced = void 0 !== sx && sx, this._instanceDivisor = sx ? vx : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(xx) {
        switch (xx) {
          case fx.BYTE:
            return 0;
          case fx.UNSIGNED_BYTE:
            return 1;
          case fx.SHORT:
            return 2;
          case fx.UNSIGNED_SHORT:
            return 3;
          case fx.INT:
            return 4;
          case fx.UNSIGNED_INT:
            return 5;
          case fx.FLOAT:
            return 6;
          case fx.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${xx}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (fx._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(xx, px) {
        const gx = this.getData();
        return gx ? (0, Ux.l)(gx, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, xx, px) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, Ux.n)(this.type)
      }
      zUx() {
        return this.byteOffset / (0, Ux.n)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Ux.n)(this.type) : this._size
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
      updateDirectly(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(xx, px, void 0, gx), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(xx, px) {
        (0, Ux.g)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, xx, this.normalized, ((xx, gx) => {
          for (let Zx = 0; Zx < this._size; Zx++) px(xx[Zx], gx + Zx)
        }))
      }
      _alignBuffer() {}
    }

    function zx(xx) {
      switch (xx) {
        case fx.UVKind:
        case fx.UV2Kind:
        case fx.UV3Kind:
        case fx.UV4Kind:
        case fx.UV5Kind:
        case fx.UV6Kind:
          return 2;
        case fx.NormalKind:
        case fx.PositionKind:
          return 3;
        case fx.ColorKind:
        case fx.ColorInstanceKind:
        case fx.MatricesIndicesKind:
        case fx.MatricesIndicesExtraKind:
        case fx.MatricesWeightsKind:
        case fx.MatricesWeightsExtraKind:
        case fx.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + xx + "'")
      }
    }

    function kx(xx) {
      return xx instanceof Int8Array ? fx.BYTE : xx instanceof Uint8Array ? fx.UNSIGNED_BYTE : xx instanceof Int16Array ? fx.SHORT : xx instanceof Uint16Array ? fx.UNSIGNED_SHORT : xx instanceof Int32Array ? fx.INT : xx instanceof Uint32Array ? fx.UNSIGNED_INT : fx.FLOAT
    }

    function sx(xx) {
      return (0, Ux.n)(xx)
    }

    function ax(xx, px, gx, Zx, Px, bx, Fx, fx) {
      (0, Ux.g)(xx, px, gx, Zx, Px, bx, Fx, ((xx, px) => {
        for (let gx = 0; gx < Zx; gx++) fx(xx[gx], px + gx)
      }))
    }

    function wx(xx, px, gx, Zx, Px, bx, Fx, fx) {
      return (0, Ux.l)(xx, px, gx, Zx, Px, bx, Fx, fx)
    }
    fx._Counter = 0, fx.BYTE = 5120, fx.UNSIGNED_BYTE = 5121, fx.SHORT = 5122, fx.UNSIGNED_SHORT = 5123, fx.INT = 5124, fx.UNSIGNED_INT = 5125, fx.FLOAT = 5126, fx.HALF_FLOAT = 5131, fx.PositionKind = "position", fx.NormalKind = "normal", fx.TangentKind = "tangent", fx.UVKind = "uv", fx.UV2Kind = "uv2", fx.UV3Kind = "uv3", fx.UV4Kind = "uv4", fx.UV5Kind = "uv5", fx.UV6Kind = "uv6", fx.ColorKind = "color", fx.ColorInstanceKind = "instanceColor", fx.MatricesIndicesKind = "matricesIndices", fx.MatricesWeightsKind = "matricesWeights", fx.MatricesIndicesExtraKind = "matricesIndicesExtra", fx.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let Nx = !1;

    function lx() {
      Nx || (Nx = !0, fx.DeduceStride = zx, fx.GetDataType = kx, fx.GetTypeByteLength = sx, fx.ForEach = ax, fx.GetFloatData = wx)
    }
  },
  44047: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    class Zx {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = Zx._Counter++
      }
    }
    Zx._Counter = 0
  },
  44254: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(40666),
      Px = gx(44259);
    class Ux {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || px && !this.pickedMesh.isVerticesDataPresent(Px.h.NormalKind)) return null;
        let gx, Ux = this.pickedMesh.qbx();
        0 === Ux?.length && (Ux = null);
        const bx = Zx.i.rN[0],
          Fx = Zx.i.rN[1],
          fx = Zx.i.rN[2];
        if (px) {
          const xx = this.pickedMesh.getVerticesData(Px.h.NormalKind);
          let px = Ux ? Zx.o.FromArrayToRef(xx, 3 * Ux[3 * this.faceId], bx) : bx.Egx(xx[3 * this.faceId * 3], xx[3 * this.faceId * 3 + 1], xx[3 * this.faceId * 3 + 2]),
            zx = Ux ? Zx.o.FromArrayToRef(xx, 3 * Ux[3 * this.faceId + 1], Fx) : Fx.Egx(xx[3 * (3 * this.faceId + 1)], xx[3 * (3 * this.faceId + 1) + 1], xx[3 * (3 * this.faceId + 1) + 2]),
            kx = Ux ? Zx.o.FromArrayToRef(xx, 3 * Ux[3 * this.faceId + 2], fx) : fx.Egx(xx[3 * (3 * this.faceId + 2)], xx[3 * (3 * this.faceId + 2) + 1], xx[3 * (3 * this.faceId + 2) + 2]);
          px = px.scale(this.bu), zx = zx.scale(this.bv), kx = kx.scale(1 - this.bu - this.bv), gx = new Zx.o(px.x + zx.x + kx.x, px.y + zx.y + kx.y, px.z + zx.z + kx.z)
        } else {
          const xx = this.pickedMesh.getVerticesData(Px.h.PositionKind),
            px = Ux ? Zx.o.FromArrayToRef(xx, 3 * Ux[3 * this.faceId], bx) : bx.Egx(xx[3 * this.faceId * 3], xx[3 * this.faceId * 3 + 1], xx[3 * this.faceId * 3 + 2]),
            zx = Ux ? Zx.o.FromArrayToRef(xx, 3 * Ux[3 * this.faceId + 1], Fx) : Fx.Egx(xx[3 * (3 * this.faceId + 1)], xx[3 * (3 * this.faceId + 1) + 1], xx[3 * (3 * this.faceId + 1) + 2]),
            kx = Ux ? Zx.o.FromArrayToRef(xx, 3 * Ux[3 * this.faceId + 2], fx) : fx.Egx(xx[3 * (3 * this.faceId + 2)], xx[3 * (3 * this.faceId + 2) + 1], xx[3 * (3 * this.faceId + 2) + 2]),
            sx = px.subtract(zx),
            ax = kx.subtract(zx);
          gx = Zx.o.Cross(sx, ax)
        }
        const zx = (xx, px) => {
          if (-1 !== this.thinInstanceIndex) {
            const gx = xx._thinInstanceDataStorage.matrixData,
              Px = this.thinInstanceIndex << 4;
            if (gx && gx.length > Px) {
              const xx = Zx.i.Matrix[0];
              Zx.b.FromArrayToRef(gx, Px, xx), Zx.o.TransformNormalToRef(px, xx, px)
            }
          }
          let gx = xx.getWorldMatrix();
          xx.nonUniformScaling && (Zx.i.Matrix[0].iJ(gx), gx = Zx.i.Matrix[0], gx.setTranslationFromFloats(0, 0, 0), gx.invert(), gx.transposeToRef(Zx.i.Matrix[1]), gx = Zx.i.Matrix[1]), Zx.o.TransformNormalToRef(px, gx, px)
        };
        if (xx && zx(this.pickedMesh, gx), this.ray) {
          const px = Zx.i.rN[0].iJ(gx);
          xx || zx(this.pickedMesh, px), Zx.o.Dot(px, this.ray.direction) > 0 && gx.negateInPlace()
        }
        return gx.normalize(), gx
      }
      getTextureCoordinates() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Px.h.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(xx)) return null;
        const px = this.pickedMesh.qbx();
        if (!px) return null;
        const gx = this.pickedMesh.getVerticesData(xx);
        if (!gx) return null;
        let Ux = Zx.m.FromArray(gx, 2 * px[3 * this.faceId]),
          bx = Zx.m.FromArray(gx, 2 * px[3 * this.faceId + 1]),
          Fx = Zx.m.FromArray(gx, 2 * px[3 * this.faceId + 2]);
        return Ux = Ux.scale(this.bu), bx = bx.scale(this.bv), Fx = Fx.scale(1 - this.bu - this.bv), new Zx.m(Ux.x + bx.x + Fx.x, Ux.y + bx.y + Fx.y)
      }
    }
  },
  44085: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(43970);
    let Px = !1;

    function Ux() {
      Px || (Px = !0, Zx.ThinEngine.prototype.updateDynamicIndexBuffer = function(xx, px) {
        let gx;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(xx), gx = xx.is32Bits ? px instanceof Uint32Array ? px : new Uint32Array(px) : px instanceof Uint16Array ? px : new Uint16Array(px), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, gx, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, Zx.ThinEngine.prototype.updateDynamicVertexBuffer = function(xx, px, gx, Zx) {
        this.bindArrayBuffer(xx), void 0 === gx && (gx = 0);
        const Px = px.byteLength || px.length;
        void 0 === Zx || Zx >= Px && 0 === gx ? px instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, gx, new Float32Array(px)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, gx, px) : px instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, gx, new Float32Array(px).subarray(0, Zx / 4)) : (px = ArrayBuffer.isView(px) ? new Uint8Array(px.buffer, px.byteOffset, Zx) : new Uint8Array(px, 0, Zx), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, gx, px)), this._resetVertexBufferBinding()
      })
    }
  },
  44053: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    class Zx {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          px = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = px, !xx && (xx = px.createTexture(), !xx)) throw new Error("Unable to create webGL texture");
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
  44021: (xx, px, gx) => {
    gx.d(px, {
      c: () => vx
    });
    var Zx = gx(40693),
      Px = gx(43973),
      Ux = gx(40687),
      bx = gx(42401),
      Fx = gx(40681),
      fx = gx(44025);
    class zx {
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
    class kx {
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
        const px = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = px ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = px ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = px ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = px ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = px ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = px ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = px ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = px ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = px ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = px ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = px ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = px ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? xx.enable(xx.STENCIL_TEST) : xx.disable(xx.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (xx.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (xx.stencilFuncSeparate(xx.FRONT, this.func, this.funcRef, this.funcMask), xx.stencilFuncSeparate(xx.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (xx.stencilOpSeparate(xx.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), xx.stencilOpSeparate(xx.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class sx {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = sx.ALWAYS, this.opStencilFail = sx.KEEP, this.opDepthFail = sx.KEEP, this.opStencilDepthPass = sx.REPLACE, this.backFunc = sx.ALWAYS, this.backOpStencilFail = sx.KEEP, this.backOpDepthFail = sx.KEEP, this.backOpStencilDepthPass = sx.REPLACE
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
    sx.ALWAYS = 519, sx.KEEP = 7680, sx.REPLACE = 7681;
    var ax = gx(44029),
      wx = gx(44002),
      Nx = gx(43959),
      lx = gx(43985),
      Ix = gx(43995);

    function cx(xx, px) {
      if (px) {
        const {
          requestAnimationFrame: gx
        } = px;
        if ("function" === typeof gx) return gx(xx)
      }
      if ((0, lx.o)()) {
        const {
          requestAnimationFrame: gx
        } = px || window;
        if ("function" === typeof gx) return gx(xx)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(xx);
      return setTimeout(xx, 16)
    }
    class vx {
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
      get cbx() {
        return this._useReverseDepthBuffer
      }
      set cbx(xx) {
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
        if (xx) return this.isNDCHalfZRange ? xx.IS_NDC_HALF_ZRANGE = "" : delete xx.IS_NDC_HALF_ZRANGE, this.cbx ? xx.USE_REVERSE_DEPTHBUFFER = "" : delete xx.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? xx.USE_EXACT_SRGB_CONVERSIONS = "" : delete xx.USE_EXACT_SRGB_CONVERSIONS);
        {
          let xx = "";
          return this.isNDCHalfZRange && (xx += "#define IS_NDC_HALF_ZRANGE"), this.cbx && (xx && (xx += "\n"), xx += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (xx && (xx += "\n"), xx += "#define USE_EXACT_SRGB_CONVERSIONS"), xx
        }
      }
      _rebuildInternalTextures() {
        const xx = this._internalTexturesCache.slice();
        for (const px of xx) px._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const xx = this._renderTargetWrapperCache.slice();
        for (const px of xx) px.textures?.some((xx => 15 === xx.source)) || px._rebuild()
      }
      _rebuildEffects() {
        for (const xx in this._compiledEffects) {
          const px = this._compiledEffects[xx];
          px._pipelineContext = null, px._prepareEffect()
        }
        Px.e.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        bx.c.Warn(this.name + " context successfully restored."), this.SN.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(xx) {
        setTimeout((() => {
          this._clearEmptyResources();
          const px = this._depthCullingState.depthTest,
            gx = this._depthCullingState.depthFunc,
            Zx = this._depthCullingState.depthMask,
            Px = this._stencilState.stencilTest;
          xx(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = px, this._depthCullingState.depthFunc = gx, this._depthCullingState.depthMask = Zx, this._stencilState.stencilTest = Px, this._flagContextRestored()
        }), 0)
      }
      get Iy() {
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
            px = [xx, xx, xx, xx, xx, xx];
          this._emptyCubeTexture = this.createRawCubeTexture(px, 1, 5, 0, !1, !1, 1)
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
        const px = this._activeRenderLoops.indexOf(xx);
        px >= 0 && (this._activeRenderLoops.splice(px, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: xx
            } = this.customAnimationFrameRequester;
            xx && xx(this.customAnimationFrameRequester.mN), delete this.customAnimationFrameRequester.mN
          }
        } else if (0 !== this._frameHandler) {
          const xx = this._frameHandler;
          if (this._frameHandler = 0, (0, lx.o)()) {
            const {
              cancelAnimationFrame: px
            } = this.getHostWindow() || window;
            if ("function" === typeof px) return px(xx)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(xx);
          return clearTimeout(xx)
        }
      }
      IH() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      hs() {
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
        const px = xx - this._lastFrameTime;
        return this._lastFrameTime = xx, this._renderAccumulator += px, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(xx) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(xx)) {
          let xx = !0;
          (this.Iy || !this.renderEvenInBackground && this._windowIsBackground) && (xx = !1), xx && (this.IH(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.hs())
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
      _queueNewFrame(xx, px) {
        return cx(xx, px)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.mN = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.mN) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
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
        this._depthCullingState.zOffset = this.cbx ? -xx : xx
      }
      getZOffset() {
        const xx = this._depthCullingState.zOffset;
        return this.cbx ? -xx : xx
      }
      setZOffsetUnits(xx) {
        this._depthCullingState.zOffsetUnits = this.cbx ? -xx : xx
      }
      getZOffsetUnits() {
        const xx = this._depthCullingState.zOffsetUnits;
        return this.cbx ? -xx : xx
      }
      getHostWindow() {
        return (0, lx.o)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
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
        const px = this._renderTargetWrapperCache.indexOf(xx); - 1 !== px && this._renderTargetWrapperCache.splice(px, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(xx, px, gx) {
        const Zx = px || this.getRenderWidth(),
          Px = gx || this.getRenderHeight(),
          Ux = xx.x || 0,
          bx = xx.y || 0;
        this._cachedViewport = xx, this._viewport(Ux * Zx, bx * Px, Zx * xx.width, Px * xx.height)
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
      _createTextureBase(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          zx = arguments.length > 7 ? arguments[7] : void 0,
          kx = arguments.length > 8 ? arguments[8] : void 0,
          sx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          ax = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          wx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          lx = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          Ix = arguments.length > 13 ? arguments[13] : void 0,
          cx = arguments.length > 14 ? arguments[14] : void 0,
          dx = arguments.length > 15 ? arguments[15] : void 0;
        const Yx = "data:" === (xx = xx || "").substring(0, 5),
          qx = "blob:" === xx.substring(0, 5),
          hx = Yx && -1 !== xx.indexOf(";base64,"),
          nx = ax || new Nx.d(this, 1);
        nx !== ax && (nx.label = xx.substring(0, 60));
        const ox = xx;
        !this._transformTextureUrl || hx || ax || sx || (xx = this._transformTextureUrl(xx)), ox !== xx && (nx._originalUrl = ox);
        const Lx = xx.lastIndexOf(".");
        let Tx = lx || (Lx > -1 ? xx.substring(Lx).toLowerCase() : "");
        Tx.indexOf("?") > -1 && (Tx = Tx.split("?")[0]);
        const Cx = vx.GetCompatibleTextureLoader(Tx, Ix);
        Zx && Zx.addPendingData(nx), nx.url = xx, nx.generateMipMaps = !px, nx.samplingMode = Px, nx.invertY = gx, nx._useSRGBBuffer = this._getUseSRGBBuffer(!!dx, px), this._doNotHandleContextLost || (nx._buffer = sx);
        let Hx = null;
        Fx && !ax && (Hx = nx.onLoadedObservable.add(Fx)), ax || this._internalTexturesCache.push(nx);
        const Bx = (gx, ax) => {
          Zx && Zx.removePendingData(nx), xx === ox ? (Hx && nx.onLoadedObservable.remove(Hx), Ux.b.UseFallbackTexture && xx !== Ux.b.FallbackTexture && this._createTextureBase(Ux.b.FallbackTexture, px, nx.invertY, Zx, Px, null, fx, zx, kx, sx, nx), gx = (gx || "Unknown error") + (Ux.b.UseFallbackTexture ? " - Fallback texture was used" : ""), nx.onErrorObservable.notifyObservers({
            message: gx,
            exception: ax
          }), fx && fx(gx, ax)) : (bx.c.Warn(`Failed to load ${xx}, falling back to ${ox}`), this._createTextureBase(ox, px, nx.invertY, Zx, Px, Fx, fx, zx, kx, sx, nx, wx, lx, Ix, cx, dx))
        };
        if (Cx) {
          const px = async xx => {
            (await Cx).loadData(xx, nx, ((xx, px, gx, Ux, bx, Fx) => {
              Fx ? Bx("TextureLoader failed to load data") : zx(nx, Tx, Zx, {
                width: xx,
                height: px
              }, nx.invertY, !gx, Ux, (() => (bx(), !1)), Px)
            }), cx)
          };
          if (sx) {
            const xx = async xx => {
              try {
                await px(xx)
              } catch (gx) {
                Bx("Failed to parse texture data", gx)
              }
            };
            sx instanceof ArrayBuffer ? xx(new Uint8Array(sx)) : ArrayBuffer.isView(sx) ? xx(sx) : fx && fx("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(xx, (async xx => {
            try {
              await px(new Uint8Array(xx))
            } catch (gx) {
              Bx("Failed to parse texture data", gx)
            }
          }), void 0, Zx ? Zx.offlineProvider : void 0, !0, ((xx, px) => {
            Bx("Unable to load " + (xx && xx.responseURL, px))
          }))
        } else {
          const gx = xx => {
            qx && !this._doNotHandleContextLost && (nx._buffer = xx), zx(nx, Tx, Zx, xx, nx.invertY, px, !1, kx, Px)
          };
          !Yx || hx ? sx && ("string" === typeof sx.decoding || sx.close) ? gx(sx) : vx._FileToolsLoadImage(xx || "", gx, Bx, Zx ? Zx.offlineProvider : null, Ix, nx.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof sx || sx instanceof ArrayBuffer || ArrayBuffer.isView(sx) || sx instanceof Blob ? vx._FileToolsLoadImage(sx, gx, Bx, Zx ? Zx.offlineProvider : null, Ix, nx.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : sx && gx(sx)
        }
        return nx
      }
      _rebuildBuffers() {
        for (const xx of this._uniformBuffers) xx._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, lx.h)() ? document : null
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
      constructor(xx, px, gx) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new zx, this._stencilStateComposer = new kx, this._stencilState = new sx, this._alphaState = new ax.b(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new Zx.d, this.onCanvasFocusObservable = new Zx.d, this.onNewSceneAddedObservable = new Zx.d, this.onResizeObservable = new Zx.d, this.onCanvasPointerOutObservable = new Zx.d, this.onEffectErrorObservable = new Zx.d, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new Zx.d, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = xx => this._renderLoop(xx), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new Zx.d, this.onAfterShaderCompilationObservable = new Zx.d, this.onBeginFrameObservable = new Zx.d, this.onEndFrameObservable = new Zx.d, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new Zx.d, this.SN = new Zx.d, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.sG = new Zx.d, this.onReleaseEffectsObservable = new Zx.d, Ux.b.Instances.push(this), this.startTime = fx.d.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, Fx.e.SetMatrixPrecision(!!px.useLargeWorldRendering || !!px.useHighPrecisionMatrix), (0, lx.k)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), px.antialias = xx ?? px.antialias, px.deterministicLockstep = px.deterministicLockstep ?? !1, px.lockstepMaxSteps = px.lockstepMaxSteps ?? 4, px.timeStep = px.timeStep ?? 1 / 60, px.stencil = px.stencil ?? !0, this._audioContext = px.audioEngineOptions?.audioContext ?? null, this._audioDestination = px.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = px.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!px.doNotHandleContextLost, this._isStencilEnable = !!px.stencil, this.useExactSrgbConversions = px.useExactSrgbConversions ?? !1, this.canvasTabIndex = px.canvasTabIndex ?? this.canvasTabIndex;
        const Px = (0, lx.o)() && window.devicePixelRatio || 1,
          bx = px.limitDeviceRatio || Px;
        gx = gx || px.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = gx, this._hardwareScalingLevel = gx ? 1 / Math.min(bx, Px) : 1, this._lastDevicePixelRatio = Px, this._creationOptions = px
      }
      resize() {
        let xx, px, gx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const xx = (0, lx.o)() && window.devicePixelRatio || 1,
            px = this._lastDevicePixelRatio / xx;
          this._lastDevicePixelRatio = xx, this._hardwareScalingLevel *= px
        }
        if ((0, lx.o)() && (0, lx.h)())
          if (this._renderingCanvas) {
            const gx = this._renderingCanvas.getBoundingClientRect?.();
            xx = this._renderingCanvas.clientWidth || gx?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, px = this._renderingCanvas.clientHeight || gx?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else xx = window.innerWidth, px = window.innerHeight;
        else xx = this._renderingCanvas ? this._renderingCanvas.width : 100, px = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(xx / this._hardwareScalingLevel, px / this._hardwareScalingLevel, gx)
      }
      setSize(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (xx |= 0, px |= 0, !gx && this._renderingCanvas.width === xx && this._renderingCanvas.height === px) return !1;
        if (this._renderingCanvas.width = xx, this._renderingCanvas.height = px, this.scenes) {
          for (let xx = 0; xx < this.scenes.length; xx++) {
            const px = this.scenes[xx];
            for (let xx = 0; xx < px.cameras.length; xx++) {
              px.cameras[xx]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx) {
        throw (0, wx.m)("engine.rawTexture")
      }
      createRawCubeTexture(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        throw (0, wx.m)("engine.rawTexture")
      }
      createRawTexture3D(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
        throw (0, wx.m)("engine.rawTexture")
      }
      createRawTexture2DArray(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx) {
        throw (0, wx.m)("engine.rawTexture")
      }
      _sharedInit(xx) {
        this._renderingCanvas = xx
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const xx = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== xx.indexOf("Mobile") || -1 !== xx.indexOf("Mac") && (0, lx.h)() && "ontouchend" in document
        }, this._checkForMobile(), (0, lx.o)() && window.addEventListener("resize", this._checkForMobile))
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
      _createImageBitmapFromSource(xx, px) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(xx, px) {
        return createImageBitmap(xx, px)
      }
      resizeImageBitmap(xx, px, gx) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(xx) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(xx, px) {
        if ("undefined" === typeof document) return new OffscreenCanvas(xx, px);
        const gx = document.createElement("canvas");
        return gx.width = xx, gx.height = px, gx
      }
      createCanvas(xx, px) {
        return vx._CreateCanvas(xx, px)
      }
      static _FileToolsLoadImage(xx, px, gx, Zx, Px, Ux, bx) {
        if (!Ix.e.loadImage) throw (0, wx.m)("FileTools");
        return Ix.e.loadImage(xx, px, gx, Zx, Px, Ux, bx)
      }
      _loadFile(xx, px, gx, Zx, Px, Ux) {
        const bx = (0, Ix.l)(xx, px, gx, Zx, Px, Ux);
        return this._activeRequests.push(bx), bx.onCompleteObservable.add((() => {
          const xx = this._activeRequests.indexOf(bx); - 1 !== xx && this._activeRequests.splice(xx, 1)
        })), bx
      }
      static _FileToolsLoadFile(xx, px, gx, Zx, Px, Ux) {
        if (Ix.e.loadFile) return Ix.e.loadFile(xx, px, gx, Zx, Px, Ux);
        throw (0, wx.m)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), Px.e.ResetCache();
        for (const px of this._activeRequests) px.abort();
        this._boundRenderFunction = null, this.sG.notifyObservers(this), this.sG.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, lx.o)() && window.removeEventListener("resize", this._checkForMobile);
        const xx = Ux.b.Instances.indexOf(this);
        xx >= 0 && Ux.b.Instances.splice(xx, 1), Ux.b.Instances.length || (Ux.b.OnEnginesDisposedObservable.notifyObservers(this), Ux.b.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(xx) {
        throw (0, wx.m)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(xx, px) {
        for (let gx = 0; gx < Ux.b.Instances.length; gx++) {
          const Zx = Ux.b.Instances[gx];
          for (let gx = 0; gx < Zx.scenes.length; gx++) Zx.scenes[gx].markAllMaterialsAsDirty(xx, px)
        }
      }
      static GetCompatibleTextureLoader(xx, px) {
        return null
      }
    }
    vx._RenderPassIdCounter = 0, vx._RescalePostProcessFactory = null, vx.CollisionsEpsilon = .001, vx.QueueNewFrame = cx
  },
  43975: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx
    });
    class Zx {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.ShadersRepository : Zx.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.ShadersStore : Zx.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.IncludesShadersStore : Zx.IncludesShadersStoreWGSL
      }
    }
    Zx.ShadersRepository = "src/Shaders/", Zx.ShadersStore = {}, Zx.IncludesShadersStore = {}, Zx.ShadersRepositoryWGSL = "src/ShadersWGSL/", Zx.ShadersStoreWGSL = {}, Zx.IncludesShadersStoreWGSL = {}
  },
  43989: (xx, px, gx) => {
    gx.d(px, {
      c: () => ax,
      d: () => dx,
      h: () => Nx,
      i: () => wx,
      j: () => lx,
      n: () => vx,
      o: () => sx,
      s: () => zx,
      t: () => kx,
      w: () => fx,
      x: () => Fx
    });
    class Zx {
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
      _fillEffectInformation(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        const fx = this.engine;
        if (fx.supportsUniformBuffers)
          for (const kx in px) xx.bindUniformBlock(kx, px[kx]);
        let zx;
        for (this.engine.getUniforms(this, gx).forEach(((xx, px) => {
            Zx[gx[px]] = xx
          })), this._uniforms = Zx, zx = 0; zx < Px.length; zx++) {
          null == xx.getUniform(Px[zx]) && (Px.splice(zx, 1), zx--)
        }
        Px.forEach(((xx, px) => {
          Ux[xx] = px
        }));
        for (const kx of fx.getAttributes(this, bx)) Fx.push(kx)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(xx, px) {
        const gx = this._valueCache[xx],
          Zx = px.updateFlag;
        if (void 0 !== gx && gx === Zx) return !1;
        const Px = px.dbx();
        let Ux = this._matrixValueCache[xx];
        if (void 0 !== gx && null !== gx && void 0 !== Ux) {
          let px = !0;
          for (let xx = 15; xx >= 0; xx--)
            if (Ux[xx] !== Px[xx]) {
              px = !1;
              break
            } if (px) return this._valueCache[xx] = Zx, !1
        }
        return void 0 === Ux && (Ux = this._matrixValueCache[xx] = new Float32Array(16)), Ux.set(Px), this._valueCache[xx] = Zx, !0
      }
      _cacheFloat2(xx, px, gx) {
        let Zx = this._valueCache[xx];
        if (!Zx || 2 !== Zx.length) return Zx = [px, gx], this._valueCache[xx] = Zx, !0;
        let Px = !1;
        return Zx[0] !== px && (Zx[0] = px, Px = !0), Zx[1] !== gx && (Zx[1] = gx, Px = !0), Px
      }
      _cacheFloat3(xx, px, gx, Zx) {
        let Px = this._valueCache[xx];
        if (!Px || 3 !== Px.length) return Px = [px, gx, Zx], this._valueCache[xx] = Px, !0;
        let Ux = !1;
        return Px[0] !== px && (Px[0] = px, Ux = !0), Px[1] !== gx && (Px[1] = gx, Ux = !0), Px[2] !== Zx && (Px[2] = Zx, Ux = !0), Ux
      }
      _cacheFloat4(xx, px, gx, Zx, Px) {
        let Ux = this._valueCache[xx];
        if (!Ux || 4 !== Ux.length) return Ux = [px, gx, Zx, Px], this._valueCache[xx] = Ux, !0;
        let bx = !1;
        return Ux[0] !== px && (Ux[0] = px, bx = !0), Ux[1] !== gx && (Ux[1] = gx, bx = !0), Ux[2] !== Zx && (Ux[2] = Zx, bx = !0), Ux[3] !== Px && (Ux[3] = Px, bx = !0), bx
      }
      setInt(xx, px) {
        const gx = this._valueCache[xx];
        void 0 !== gx && gx === px || this.engine.setInt(this._uniforms[xx], px) && (this._valueCache[xx] = px)
      }
      setInt2(xx, px, gx) {
        this._cacheFloat2(xx, px, gx) && (this.engine.setInt2(this._uniforms[xx], px, gx) || (this._valueCache[xx] = null))
      }
      setInt3(xx, px, gx, Zx) {
        this._cacheFloat3(xx, px, gx, Zx) && (this.engine.setInt3(this._uniforms[xx], px, gx, Zx) || (this._valueCache[xx] = null))
      }
      setInt4(xx, px, gx, Zx, Px) {
        this._cacheFloat4(xx, px, gx, Zx, Px) && (this.engine.setInt4(this._uniforms[xx], px, gx, Zx, Px) || (this._valueCache[xx] = null))
      }
      setIntArray(xx, px) {
        this._valueCache[xx] = null, this.engine.setIntArray(this._uniforms[xx], px)
      }
      setIntArray2(xx, px) {
        this._valueCache[xx] = null, this.engine.setIntArray2(this._uniforms[xx], px)
      }
      setIntArray3(xx, px) {
        this._valueCache[xx] = null, this.engine.setIntArray3(this._uniforms[xx], px)
      }
      setIntArray4(xx, px) {
        this._valueCache[xx] = null, this.engine.setIntArray4(this._uniforms[xx], px)
      }
      setUInt(xx, px) {
        const gx = this._valueCache[xx];
        void 0 !== gx && gx === px || this.engine.setUInt(this._uniforms[xx], px) && (this._valueCache[xx] = px)
      }
      setUInt2(xx, px, gx) {
        this._cacheFloat2(xx, px, gx) && (this.engine.setUInt2(this._uniforms[xx], px, gx) || (this._valueCache[xx] = null))
      }
      setUInt3(xx, px, gx, Zx) {
        this._cacheFloat3(xx, px, gx, Zx) && (this.engine.setUInt3(this._uniforms[xx], px, gx, Zx) || (this._valueCache[xx] = null))
      }
      setUInt4(xx, px, gx, Zx, Px) {
        this._cacheFloat4(xx, px, gx, Zx, Px) && (this.engine.setUInt4(this._uniforms[xx], px, gx, Zx, Px) || (this._valueCache[xx] = null))
      }
      setUIntArray(xx, px) {
        this._valueCache[xx] = null, this.engine.setUIntArray(this._uniforms[xx], px)
      }
      setUIntArray2(xx, px) {
        this._valueCache[xx] = null, this.engine.setUIntArray2(this._uniforms[xx], px)
      }
      setUIntArray3(xx, px) {
        this._valueCache[xx] = null, this.engine.setUIntArray3(this._uniforms[xx], px)
      }
      setUIntArray4(xx, px) {
        this._valueCache[xx] = null, this.engine.setUIntArray4(this._uniforms[xx], px)
      }
      setArray(xx, px) {
        this._valueCache[xx] = null, this.engine.setArray(this._uniforms[xx], px)
      }
      setArray2(xx, px) {
        this._valueCache[xx] = null, this.engine.setArray2(this._uniforms[xx], px)
      }
      setArray3(xx, px) {
        this._valueCache[xx] = null, this.engine.setArray3(this._uniforms[xx], px)
      }
      setArray4(xx, px) {
        this._valueCache[xx] = null, this.engine.setArray4(this._uniforms[xx], px)
      }
      setMatrices(xx, px) {
        px && (this._valueCache[xx] = null, this.engine.setMatrices(this._uniforms[xx], px))
      }
      setMatrix(xx, px) {
        this._cacheMatrix(xx, px) && (this.engine.setMatrices(this._uniforms[xx], px.dbx()) || (this._valueCache[xx] = null))
      }
      setMatrix3x3(xx, px) {
        this._valueCache[xx] = null, this.engine.setMatrix3x3(this._uniforms[xx], px)
      }
      setMatrix2x2(xx, px) {
        this._valueCache[xx] = null, this.engine.setMatrix2x2(this._uniforms[xx], px)
      }
      setFloat(xx, px) {
        const gx = this._valueCache[xx];
        void 0 !== gx && gx === px || this.engine.setFloat(this._uniforms[xx], px) && (this._valueCache[xx] = px)
      }
      setVector2(xx, px) {
        this._cacheFloat2(xx, px.x, px.y) && (this.engine.setFloat2(this._uniforms[xx], px.x, px.y) || (this._valueCache[xx] = null))
      }
      setFloat2(xx, px, gx) {
        this._cacheFloat2(xx, px, gx) && (this.engine.setFloat2(this._uniforms[xx], px, gx) || (this._valueCache[xx] = null))
      }
      setVector3(xx, px) {
        this._cacheFloat3(xx, px.x, px.y, px.z) && (this.engine.setFloat3(this._uniforms[xx], px.x, px.y, px.z) || (this._valueCache[xx] = null))
      }
      setFloat3(xx, px, gx, Zx) {
        this._cacheFloat3(xx, px, gx, Zx) && (this.engine.setFloat3(this._uniforms[xx], px, gx, Zx) || (this._valueCache[xx] = null))
      }
      setVector4(xx, px) {
        this._cacheFloat4(xx, px.x, px.y, px.z, px.w) && (this.engine.setFloat4(this._uniforms[xx], px.x, px.y, px.z, px.w) || (this._valueCache[xx] = null))
      }
      setQuaternion(xx, px) {
        this._cacheFloat4(xx, px.x, px.y, px.z, px.w) && (this.engine.setFloat4(this._uniforms[xx], px.x, px.y, px.z, px.w) || (this._valueCache[xx] = null))
      }
      setFloat4(xx, px, gx, Zx, Px) {
        this._cacheFloat4(xx, px, gx, Zx, Px) && (this.engine.setFloat4(this._uniforms[xx], px, gx, Zx, Px) || (this._valueCache[xx] = null))
      }
      setColor3(xx, px) {
        this._cacheFloat3(xx, px.r, px.g, px.b) && (this.engine.setFloat3(this._uniforms[xx], px.r, px.g, px.b) || (this._valueCache[xx] = null))
      }
      setColor4(xx, px, gx) {
        this._cacheFloat4(xx, px.r, px.g, px.b, gx) && (this.engine.setFloat4(this._uniforms[xx], px.r, px.g, px.b, gx) || (this._valueCache[xx] = null))
      }
      setDirectColor4(xx, px) {
        this._cacheFloat4(xx, px.r, px.g, px.b, px.a) && (this.engine.setFloat4(this._uniforms[xx], px.r, px.g, px.b, px.a) || (this._valueCache[xx] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var Px = gx(43995);
    const Ux = new WeakMap,
      bx = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function Fx(xx) {
      let px = Ux.get(xx);
      if (!px) {
        if (!xx) return bx;
        px = {
          _webGLVersion: xx.TEXTURE_BINDING_3D ? 2 : 1,
          _context: xx,
          parallelShaderCompile: xx.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, Ux.set(xx, px)
      }
      return px
    }

    function fx(xx) {
      Ux.delete(xx)
    }

    function zx(xx, px, gx, Zx, Px, Ux) {
      const bx = Fx(Zx);
      Ux || (Ux = bx._createShaderProgramInjection ?? ax);
      return Ux(xx, cx(px, "vertex", Zx, bx._contextWasLost), cx(gx, "fragment", Zx, bx._contextWasLost), Zx, Px, bx.validateShaderPrograms)
    }

    function kx(xx, px, gx, Zx, Px) {
      let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bx = arguments.length > 6 ? arguments[6] : void 0;
      const fx = Fx(Px);
      bx || (bx = fx._createShaderProgramInjection ?? ax);
      const zx = fx._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return bx(xx, Ix(px, "vertex", Zx, zx, Px, fx._contextWasLost), Ix(gx, "fragment", Zx, zx, Px, fx._contextWasLost), Px, Ux, fx.validateShaderPrograms)
    }

    function sx(xx, px) {
      const gx = new Zx,
        Px = Fx(xx);
      return Px.parallelShaderCompile && !Px.disableParallelShaderCompile && (gx.isParallelCompiled = !0), gx.context = Px._context, gx
    }

    function ax(xx, px, gx, Zx) {
      let Px = arguments.length > 5 ? arguments[5] : void 0;
      const Ux = Zx.createProgram();
      if (xx.program = Ux, !Ux) throw new Error("Unable to create program");
      return Zx.attachShader(Ux, px), Zx.attachShader(Ux, gx), Zx.linkProgram(Ux), xx.context = Zx, xx.vertexShader = px, xx.fragmentShader = gx, xx.isParallelCompiled || Nx(xx, Zx, Px), Ux
    }

    function wx(xx, px, gx) {
      const Zx = xx;
      if (Zx._isDisposed) return !1;
      const Px = Fx(px);
      return !!(Px && Px.parallelShaderCompile && Px.parallelShaderCompile.COMPLETION_STATUS_KHR && Zx.program && px.getProgramParameter(Zx.program, Px.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (Nx(Zx, px, gx), !0)
    }

    function Nx(xx, px, gx) {
      const Zx = xx.context,
        Px = xx.vertexShader,
        Ux = xx.fragmentShader,
        bx = xx.program;
      if (!Zx.getProgramParameter(bx, Zx.LINK_STATUS)) {
        if (!px.getShaderParameter(Px, px.COMPILE_STATUS)) {
          const gx = px.getShaderInfoLog(Px);
          if (gx) throw xx.vertexCompilationError = gx, new Error("VERTEX SHADER " + gx)
        }
        if (!px.getShaderParameter(Ux, px.COMPILE_STATUS)) {
          const gx = px.getShaderInfoLog(Ux);
          if (gx) throw xx.fragmentCompilationError = gx, new Error("FRAGMENT SHADER " + gx)
        }
        const gx = Zx.getProgramInfoLog(bx);
        if (gx) throw xx.programLinkError = gx, new Error(gx)
      }
      if (gx) {
        Zx.validateProgram(bx);
        if (!Zx.getProgramParameter(bx, Zx.VALIDATE_STATUS)) {
          const px = Zx.getProgramInfoLog(bx);
          if (px) throw xx.programValidationError = px, new Error(px)
        }
      }
      Zx.deleteShader(Px), Zx.deleteShader(Ux), xx.vertexShader = void 0, xx.fragmentShader = void 0, xx.onCompiled && (xx.onCompiled(), xx.onCompiled = void 0)
    }

    function lx(xx, px, gx, Zx, Px, Ux, bx, fx, sx) {
      let ax = arguments.length > 10 ? arguments[10] : void 0,
        wx = arguments.length > 11 ? arguments[11] : void 0,
        Nx = arguments.length > 12 ? arguments[12] : void 0;
      const lx = Fx(xx.context);
      wx || (wx = lx.createRawShaderProgramInjection ?? zx), Nx || (Nx = lx.createShaderProgramInjection ?? kx);
      const Ix = xx;
      Ix.program = Zx ? wx(Ix, px, gx, Ix.context, sx) : Nx(Ix, px, gx, fx, Ix.context, sx), Ix.program.__SPECTOR_rebuildProgram = bx, ax()
    }

    function Ix(xx, px, gx, Zx, Ux, bx) {
      return cx((0, Px.f)(xx, gx, Zx), px, Ux, bx)
    }

    function cx(xx, px, gx, Zx) {
      const Px = gx.createShader("vertex" === px ? gx.VERTEX_SHADER : gx.FRAGMENT_SHADER);
      if (!Px) {
        let xx, Px = gx.NO_ERROR;
        for (;
          (xx = gx.getError()) !== gx.NO_ERROR;) Px = xx;
        throw new Error(`Something went wrong while creating a gl ${px} shader object. gl error=${Px}, gl isContextLost=${gx.isContextLost()}, _contextWasLost=${Zx}`)
      }
      return gx.shaderSource(Px, xx), gx.compileShader(Px), Px
    }

    function vx(xx, px) {
      px.useProgram(xx)
    }

    function dx(xx, px) {
      const gx = xx;
      if (!gx.isParallelCompiled) return void px(xx);
      const Zx = gx.onCompiled;
      gx.onCompiled = () => {
        Zx?.(), px(xx)
      }
    }
  },
  43970: (xx, px, gx) => {
    gx.d(px, {
      ThinEngine: () => qx
    });
    var Zx = gx(43973),
      Px = gx(43989),
      Ux = gx(44021),
      bx = gx(44036),
      Fx = gx(42401),
      fx = gx(43985);
    class zx {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(xx, px, gx, Zx, Px) {
        if (Px.drawBuffersExtensionDisabled) {
          const px = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          xx = xx.replace(px, "")
        }
        return xx
      }
    }
    const kx = /(flat\s)?\s*varying\s*.*/;
    class sx {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(xx) {
        return xx.replace("attribute", "in")
      }
      varyingCheck(xx, px) {
        return kx.test(xx)
      }
      varyingProcessor(xx, px) {
        return xx.replace("varying", px ? "in" : "out")
      }
      postProcessor(xx, px, gx) {
        const Zx = -1 !== xx.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (xx = (xx = xx.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), gx) {
          const gx = -1 !== xx.search(/layout *\(location *= *0\) *out/g),
            Px = -1 !== px.indexOf("#define DUAL_SOURCE_BLENDING"),
            Ux = Px ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          Px && (xx = "#extension GL_EXT_blend_func_extended : require\n" + xx), xx = (xx = (xx = (xx = (xx = (xx = (xx = xx.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (Zx || gx ? "" : Ux) + "void main(")
        } else {
          px.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (xx = "invariant gl_Position;\n" + xx);
          if (-1 !== px.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + xx
        }
        return xx
      }
    }
    var ax = gx(44041),
      wx = gx(44051),
      Nx = gx(44053),
      lx = gx(43959),
      Ix = gx(43995),
      cx = gx(43978),
      vx = gx(44058),
      dx = gx(44029);
    class Yx {}
    class qx extends Ux.c {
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
        return Zx.e.ShadersRepository
      }
      static set ShadersRepository(xx) {
        Zx.e.ShadersRepository = xx
      }
      get supportsUniformBuffers() {
        return this.dl > 1 && !this.disableUniformBuffers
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
      constructor(xx, px, gx, Zx) {
        if (gx = gx || {}, super(px ?? gx.antialias, gx, Zx), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !xx) return;
        let Ux;
        if (xx.getContext) {
          if (Ux = xx, void 0 === gx.preserveDrawingBuffer && (gx.preserveDrawingBuffer = !1), void 0 === gx.xrCompatible && (gx.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const xx = navigator.userAgent;
            for (const px of qx.ExceptionList) {
              const Zx = px.key,
                Px = px.targets;
              if (new RegExp(Zx).test(xx)) {
                if (px.capture && px.captureConstraint) {
                  const gx = px.capture,
                    Zx = px.captureConstraint,
                    Px = new RegExp(gx).exec(xx);
                  if (Px && Px.length > 0) {
                    if (parseInt(Px[Px.length - 1]) >= Zx) continue
                  }
                }
                for (const xx of Px) switch (xx) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    gx.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, Px.w)(this._gl)
            } : (this._onContextLost = xx => {
              xx.preventDefault(), this._contextWasLost = !0, (0, Px.w)(this._gl), Fx.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, Ux.addEventListener("webglcontextrestored", this._onContextRestored, !1), gx.powerPreference = gx.powerPreference || "high-performance"), Ux.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (gx.xrCompatible = !1), !gx.disableWebGL2Support) try {
            this._gl = Ux.getContext("webgl2", gx) || Ux.getContext("experimental-webgl2", gx), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (kx) {}
          if (!this._gl) {
            if (!Ux) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = Ux.getContext("webgl", gx) || Ux.getContext("experimental-webgl", gx)
            } catch (kx) {
              throw new Error("WebGL not supported", {
                cause: kx
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = xx, Ux = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const px = this._gl.getContextAttributes();
          px && (gx.stencil = px.stencil)
        }
        this._sharedInit(Ux), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== gx.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = gx.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let Px = 0; Px < this._caps.maxVertexAttribs; Px++) this._currentBufferPointers[Px] = new Yx;
        this._shaderProcessor = this.dl > 1 ? new sx : new zx;
        const bx = `Babylon.js v${qx.Version}`;
        Fx.c.Log(bx + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", bx);
        const fx = (0, Px.x)(this._gl);
        fx.validateShaderPrograms = this.validateShaderPrograms, fx.parallelShaderCompile = this._caps.parallelShaderCompile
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
        const px = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!px, this._alphaState = new dx.b(this._caps.blendParametersPerTarget), px && (this._gl.blendEquationSeparateIndexed = px.blendEquationSeparateiOES.bind(px), this._gl.blendEquationIndexed = px.blendEquationiOES.bind(px), this._gl.blendFuncSeparateIndexed = px.blendFuncSeparateiOES.bind(px), this._gl.blendFuncIndexed = px.blendFunciOES.bind(px), this._gl.colorMaskIndexed = px.colorMaskiOES.bind(px), this._gl.disableIndexed = px.disableiOES.bind(px), this._gl.enableIndexed = px.enableiOES.bind(px)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const xx = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== xx) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = xx.drawBuffersWEBGL.bind(xx), this._caps.maxDrawBuffers = this._gl.getParameter(xx.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let px = 0; px < 16; px++) this._gl["COLOR_ATTACHMENT" + px + "_WEBGL"] = xx["COLOR_ATTACHMENT" + px + "_WEBGL"]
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
            px = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (xx && px && (this._caps.highPrecisionShaderSupported = 0 !== xx.precision && 0 !== px.precision, this._caps.shaderFloatPrecision = Math.min(xx.precision, px.precision)), !this._shouldUseHighPrecisionShader) {
            const xx = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              px = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            xx && px && (this._caps.shaderFloatPrecision = Math.min(xx.precision, px.precision))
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
        for (let gx = 0; gx < this._maxSimultaneousTextures; gx++) this._nextFreeTextureSlots.push(gx);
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
      get dl() {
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
      clear(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Ux = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Ux;
        let bx = 0;
        if (px && xx) {
          let px = !0;
          if (this._currentRenderTarget) {
            const gx = this._currentRenderTarget.texture?.format;
            if (void 0 !== gx && (0, vx.d)(gx)) {
              const gx = this._currentRenderTarget.texture?.type;
              void 0 !== gx && (0, vx.f)(gx) ? (qx._TempClearColorUint32[0] = 255 * xx.r, qx._TempClearColorUint32[1] = 255 * xx.g, qx._TempClearColorUint32[2] = 255 * xx.b, qx._TempClearColorUint32[3] = 255 * xx.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, qx._TempClearColorUint32), px = !1) : (qx._TempClearColorInt32[0] = 255 * xx.r, qx._TempClearColorInt32[1] = 255 * xx.g, qx._TempClearColorInt32[2] = 255 * xx.b, qx._TempClearColorInt32[3] = 255 * xx.a, this._gl.clearBufferiv(this._gl.COLOR, 0, qx._TempClearColorInt32), px = !1)
            }
          }
          px && (this._gl.clearColor(xx.r, xx.g, xx.b, void 0 !== xx.a ? xx.a : 1), bx |= this._gl.COLOR_BUFFER_BIT)
        }
        gx && (this.cbx ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), bx |= this._gl.DEPTH_BUFFER_BIT), Zx && (this._gl.clearStencil(Px), bx |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(bx)
      }
      _clearColorAttachment(xx, px, gx, Zx) {
        if ((0, vx.d)(gx)) {
          const gx = (0, vx.f)(Zx),
            Px = gx ? qx._TempClearColorUint32 : qx._TempClearColorInt32;
          return Px[0] = px.r, Px[1] = px.g, Px[2] = px.b, Px[3] = px.a, void(gx ? this._gl.clearBufferuiv(this._gl.COLOR, xx, Px) : this._gl.clearBufferiv(this._gl.COLOR, xx, Px))
        }
        qx._TempClearColorFloat32[0] = px.r, qx._TempClearColorFloat32[1] = px.g, qx._TempClearColorFloat32[2] = px.b, qx._TempClearColorFloat32[3] = px.a, this._gl.clearBufferfv(this._gl.COLOR, xx, qx._TempClearColorFloat32)
      }
      _viewport(xx, px, gx, Zx) {
        xx === this._viewportCached.x && px === this._viewportCached.y && gx === this._viewportCached.z && Zx === this._viewportCached.w || (this._viewportCached.x = xx, this._viewportCached.y = px, this._viewportCached.z = gx, this._viewportCached.w = Zx, this._gl.viewport(xx, px, gx, Zx))
      }
      hs() {
        super.hs(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0,
          Px = arguments.length > 4 ? arguments[4] : void 0,
          Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const fx = xx;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = xx, this._integerMRTAttachmentsMask = !xx.isMulti && xx.texture && (0, vx.d)(xx.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(fx._framebuffer);
        const zx = this._gl;
        xx.isMulti || (xx.is2DArray || xx.is3D ? (zx.framebufferTextureLayer(zx.FRAMEBUFFER, zx.COLOR_ATTACHMENT0, xx.texture._hardwareTexture?.underlyingResource, Ux, bx), fx._currentLOD = Ux) : xx.isCube ? zx.framebufferTexture2D(zx.FRAMEBUFFER, zx.COLOR_ATTACHMENT0, zx.TEXTURE_CUBE_MAP_POSITIVE_X + px, xx.texture._hardwareTexture?.underlyingResource, Ux) : fx._currentLOD !== Ux && (zx.framebufferTexture2D(zx.FRAMEBUFFER, zx.COLOR_ATTACHMENT0, zx.TEXTURE_2D, xx.texture._hardwareTexture?.underlyingResource, Ux), fx._currentLOD = Ux));
        const kx = xx._depthStencilTexture;
        if (kx) {
          xx.is3D && (xx.texture.width === kx.width && xx.texture.height === kx.height && xx.texture.depth === kx.depth || Fx.c.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const gx = xx._depthStencilTextureWithStencil ? zx.DEPTH_STENCIL_ATTACHMENT : zx.DEPTH_ATTACHMENT;
          xx.is2DArray || xx.is3D ? zx.framebufferTextureLayer(zx.FRAMEBUFFER, gx, kx._hardwareTexture?.underlyingResource, Ux, bx) : xx.isCube ? zx.framebufferTexture2D(zx.FRAMEBUFFER, gx, zx.TEXTURE_CUBE_MAP_POSITIVE_X + px, kx._hardwareTexture?.underlyingResource, Ux) : zx.framebufferTexture2D(zx.FRAMEBUFFER, gx, zx.TEXTURE_2D, kx._hardwareTexture?.underlyingResource, Ux)
        }
        fx._MSAAFramebuffer && this._bindUnboundFramebuffer(fx._MSAAFramebuffer), this._cachedViewport && !Px ? this.setViewport(this._cachedViewport, gx, Zx) : (gx || (gx = xx.width, Ux && (gx /= Math.pow(2, Ux))), Zx || (Zx = xx.height, Ux && (Zx /= Math.pow(2, Ux))), this._viewport(0, 0, gx, Zx)), this.wipeCaches()
      }
      setStateCullFaceType(xx, px) {
        const gx = this.cullBackFaces ?? xx ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== gx || px) && (this._depthCullingState.cullFace = gx)
      }
      setState(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Px = arguments.length > 4 ? arguments[4] : void 0,
          Ux = arguments.length > 5 ? arguments[5] : void 0,
          bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== xx || gx) && (this._depthCullingState.cull = xx), this.setStateCullFaceType(Px, gx), this.setZOffset(px), this.setZOffsetUnits(bx);
        const Fx = Zx ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== Fx || gx) && (this._depthCullingState.frontFace = Fx), this._stencilStateComposer.stencilMaterial = Ux
      }
      _resolveAndGenerateMipMapsFramebuffer(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        xx.disableAutomaticMSAAResolve || (xx.isMulti ? this.resolveMultiFramebuffer(xx) : this.resolveFramebuffer(xx)), px || (xx.isMulti ? this.generateMipMapsMultiFramebuffer(xx) : this.generateMipMapsFramebuffer(xx))
      }
      _bindUnboundFramebuffer(xx) {
        this._currentFramebuffer !== xx && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, xx), this._currentFramebuffer = xx)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(xx) {
        const px = this._getTextureTarget(xx);
        this._bindTextureDirectly(px, xx, !0), this._gl.generateMipmap(px), this._bindTextureDirectly(px, null)
      }
      unBindFramebuffer(xx, px, gx) {
        const Zx = xx;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(xx, px), gx && (Zx._MSAAFramebuffer && this._bindUnboundFramebuffer(Zx._framebuffer), gx()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(xx) {
        xx.isMulti || !xx.texture?.generateMipMaps || xx.isCube || this.generateMipmaps(xx.texture)
      }
      resolveFramebuffer(xx) {
        const px = xx,
          gx = this._gl;
        if (!px._MSAAFramebuffer || px.isMulti) return;
        let Zx = px.resolveMSAAColors ? gx.COLOR_BUFFER_BIT : 0;
        Zx |= px._generateDepthBuffer && px.resolveMSAADepth ? gx.DEPTH_BUFFER_BIT : 0, Zx |= px._generateStencilBuffer && px.resolveMSAAStencil ? gx.STENCIL_BUFFER_BIT : 0, gx.bindFramebuffer(gx.READ_FRAMEBUFFER, px._MSAAFramebuffer), gx.bindFramebuffer(gx.DRAW_FRAMEBUFFER, px._framebuffer), gx.blitFramebuffer(0, 0, xx.width, xx.height, 0, 0, xx.width, xx.height, Zx, gx.NEAREST)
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
      createVertexBuffer(xx, px, gx) {
        return this._createVertexBuffer(xx, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(xx, px) {
        const gx = this._gl.createBuffer();
        if (!gx) throw new Error("Unable to create vertex buffer");
        const Zx = new ax.c(gx);
        return this.bindArrayBuffer(Zx), "number" !== typeof xx ? xx instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(xx), px), Zx.capacity = 4 * xx.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, xx, px), Zx.capacity = xx.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(xx), px), Zx.capacity = xx), this._resetVertexBufferBinding(), Zx.references = 1, Zx
      }
      createDynamicVertexBuffer(xx, px) {
        return this._createVertexBuffer(xx, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(xx, px, gx) {
        const Zx = this._gl.createBuffer(),
          Px = new ax.c(Zx);
        if (!Zx) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(Px);
        const Ux = this._normalizeIndexData(xx);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Ux, px ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), Px.references = 1, Px.is32Bits = 4 === Ux.BYTES_PER_ELEMENT, Px
      }
      _normalizeIndexData(xx) {
        if (2 === xx.BYTES_PER_ELEMENT) return xx;
        if (this._caps.uintIndices) {
          if (xx instanceof Uint32Array) return xx;
          for (let px = 0; px < xx.length; px++)
            if (xx[px] >= 65535) return new Uint32Array(xx);
          return new Uint16Array(xx)
        }
        return new Uint16Array(xx)
      }
      bindArrayBuffer(xx) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(xx, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(xx, px, gx) {
        const Zx = xx.program,
          Px = this._gl.getUniformBlockIndex(Zx, px);
        this._gl.uniformBlockBinding(Zx, Px, gx)
      }
      bindIndexBuffer(xx) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(xx, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(xx, px) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[px] !== xx) && (this._gl.bindBuffer(px, xx ? xx.underlyingResource : null), this._currentBoundBuffer[px] = xx)
      }
      updateArrayBuffer(xx) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, xx)
      }
      _vertexAttribPointer(xx, px, gx, Zx, Px, Ux, bx) {
        const Fx = this._currentBufferPointers[px];
        if (!Fx) return;
        let fx = !1;
        Fx.active ? (Fx.buffer !== xx && (Fx.buffer = xx, fx = !0), Fx.size !== gx && (Fx.size = gx, fx = !0), Fx.type !== Zx && (Fx.type = Zx, fx = !0), Fx.normalized !== Px && (Fx.normalized = Px, fx = !0), Fx.stride !== Ux && (Fx.stride = Ux, fx = !0), Fx.offset !== bx && (Fx.offset = bx, fx = !0)) : (fx = !0, Fx.active = !0, Fx.index = px, Fx.size = gx, Fx.type = Zx, Fx.normalized = Px, Fx.stride = Ux, Fx.offset = bx, Fx.buffer = xx), (fx || this._vaoRecordInProgress) && (this.bindArrayBuffer(xx), Zx === this._gl.UNSIGNED_INT || Zx === this._gl.INT ? this._gl.vertexAttribIPointer(px, gx, Zx, Ux, bx) : this._gl.vertexAttribPointer(px, gx, Zx, Px, Ux, bx))
      }
      _bindIndexBufferWithCache(xx) {
        null != xx && this._cachedIndexBuffer !== xx && (this._cachedIndexBuffer = xx, this.bindIndexBuffer(xx), this._uintIndicesCurrentlySet = xx.is32Bits)
      }
      _bindVertexBuffersAttributes(xx, px, gx) {
        const Zx = px.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let Px = 0; Px < Zx.length; Px++) {
          const Ux = px.getAttributeLocation(Px);
          if (Ux >= 0) {
            const px = Zx[Px];
            let bx = null;
            if (gx && (bx = gx[px]), bx || (bx = xx[px]), !bx) continue;
            this._gl.enableVertexAttribArray(Ux), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[Ux] = !0);
            const Fx = bx.getBuffer();
            Fx && (this._vertexAttribPointer(Fx, Ux, bx.getSize(), bx.type, bx.normalized, bx.byteStride, bx.byteOffset), bx.getIsInstanced() && (this._gl.vertexAttribDivisor(Ux, bx.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(Ux), this._currentInstanceBuffers.push(Fx))))
          }
        }
      }
      recordVertexArrayObject(xx, px, gx, Zx) {
        const Px = this._gl.createVertexArray();
        if (!Px) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(Px), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(xx, gx, Zx), this.bindIndexBuffer(px), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), Px
      }
      bindVertexArrayObject(xx, px) {
        this._cachedVertexArrayObject !== xx && (this._cachedVertexArrayObject = xx, this._gl.bindVertexArray(xx), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != px && px.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(xx, px, gx, Zx, Px) {
        if (this._cachedVertexBuffers !== xx || this._cachedEffectForVertexBuffers !== Px) {
          this._cachedVertexBuffers = xx, this._cachedEffectForVertexBuffers = Px;
          const px = Px.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let Ux = 0;
          for (let bx = 0; bx < px; bx++)
            if (bx < gx.length) {
              const px = Px.getAttributeLocation(bx);
              px >= 0 && (this._gl.enableVertexAttribArray(px), this._vertexAttribArraysEnabled[px] = !0, this._vertexAttribPointer(xx, px, gx[bx], this._gl.FLOAT, !1, Zx, Ux)), Ux += 4 * gx[bx]
            }
        }
        this._bindIndexBufferWithCache(px)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(xx, px, gx, Zx) {
        this._cachedVertexBuffers === xx && this._cachedEffectForVertexBuffers === gx || (this._cachedVertexBuffers = xx, this._cachedEffectForVertexBuffers = gx, this._bindVertexBuffersAttributes(xx, gx, Zx)), this._bindIndexBufferWithCache(px)
      }
      unbindInstanceAttributes() {
        let xx;
        for (let px = 0, gx = this._currentInstanceLocations.length; px < gx; px++) {
          const gx = this._currentInstanceBuffers[px];
          xx != gx && gx.references && (xx = gx, this.bindArrayBuffer(gx));
          const Zx = this._currentInstanceLocations[px];
          this._gl.vertexAttribDivisor(Zx, 0)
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
      updateAndBindInstancesBuffer(xx, px, gx) {
        if (this.bindArrayBuffer(xx), px && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, px), void 0 !== gx[0].index) this.bindInstancesBuffer(xx, gx, !0);
        else
          for (let Zx = 0; Zx < 4; Zx++) {
            const px = gx[Zx];
            this._vertexAttribArraysEnabled[px] || (this._gl.enableVertexAttribArray(px), this._vertexAttribArraysEnabled[px] = !0), this._vertexAttribPointer(xx, px, 4, this._gl.FLOAT, !1, 64, 16 * Zx), this._gl.vertexAttribDivisor(px, 1), this._currentInstanceLocations.push(px), this._currentInstanceBuffers.push(xx)
          }
      }
      bindInstancesBuffer(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(xx);
        let Zx = 0;
        if (gx)
          for (let Px = 0; Px < px.length; Px++) {
            Zx += 4 * px[Px].attributeSize
          }
        for (let Px = 0; Px < px.length; Px++) {
          const gx = px[Px];
          void 0 === gx.index && (gx.index = this._currentEffect.getAttributeLocationByName(gx.attributeName)), gx.index < 0 || (this._vertexAttribArraysEnabled[gx.index] || (this._gl.enableVertexAttribArray(gx.index), this._vertexAttribArraysEnabled[gx.index] = !0), this._vertexAttribPointer(xx, gx.index, gx.attributeSize, gx.attributeType || this._gl.FLOAT, gx.normalized || !1, Zx, gx.offset), this._gl.vertexAttribDivisor(gx.index, void 0 === gx.divisor ? 1 : gx.divisor), this._currentInstanceLocations.push(gx.index), this._currentInstanceBuffers.push(xx))
        }
      }
      disableInstanceAttributeByName(xx) {
        if (!this._currentEffect) return;
        const px = this._currentEffect.getAttributeLocationByName(xx);
        this.disableInstanceAttribute(px)
      }
      disableInstanceAttribute(xx) {
        let px, gx = !1;
        for (; - 1 !== (px = this._currentInstanceLocations.indexOf(xx));) this._currentInstanceLocations.splice(px, 1), this._currentInstanceBuffers.splice(px, 1), gx = !0;
        gx && (this._gl.vertexAttribDivisor(xx, 0), this.disableAttributeByIndex(xx))
      }
      disableAttributeByIndex(xx) {
        this._gl.disableVertexAttribArray(xx), this._vertexAttribArraysEnabled[xx] = !1, this._currentBufferPointers[xx].active = !1
      }
      draw(xx, px, gx, Zx) {
        this.drawElementsType(xx ? 0 : 1, px, gx, Zx)
      }
      drawPointClouds(xx, px, gx) {
        this.drawArraysType(2, xx, px, gx)
      }
      drawUnIndexed(xx, px, gx, Zx) {
        this.drawArraysType(xx ? 0 : 1, px, gx, Zx)
      }
      drawElementsType(xx, px, gx, Zx) {
        this.applyStates(), this._reportDrawCall();
        const Px = this._drawMode(xx),
          Ux = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          bx = this._uintIndicesCurrentlySet ? 4 : 2;
        Zx ? this._gl.drawElementsInstanced(Px, gx, Ux, px * bx, Zx) : this._gl.drawElements(Px, gx, Ux, px * bx)
      }
      drawArraysType(xx, px, gx, Zx) {
        this.applyStates(), this._reportDrawCall();
        const Px = this._drawMode(xx);
        Zx ? this._gl.drawArraysInstanced(Px, px, gx, Zx) : this._gl.drawArrays(Px, px, gx)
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
        const px = xx.getPipelineContext();
        px && this._deletePipelineContext(px)
      }
      _deletePipelineContext(xx) {
        const px = xx;
        px && px.program && (px.program.__SPECTOR_rebuildProgram = null, (0, cx.i)(px), this._gl && (this._currentProgram === px.program && this._setProgram(null), this._gl.deleteProgram(px.program)))
      }
      _getGlobalDefines(xx) {
        return (0, Ix.i)(xx, this.isNDCHalfZRange, this.cbx, this.useExactSrgbConversions)
      }
      createEffect(xx, px, gx, Ux, bx, Fx, fx, zx, kx) {
        let sx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          ax = arguments.length > 10 ? arguments[10] : void 0;
        const wx = "string" === typeof xx ? xx : xx.vertexToken || xx.vertexSource || xx.vertexElement || xx.vertex,
          Nx = "string" === typeof xx ? xx : xx.fragmentToken || xx.fragmentSource || xx.fragmentElement || xx.fragment,
          lx = this._getGlobalDefines(),
          Ix = void 0 !== px.attributes;
        let cx = bx ?? px.defines ?? "";
        lx && (cx += lx);
        const vx = wx + "+" + Nx + "@" + cx;
        if (this._compiledEffects[vx]) {
          const xx = this._compiledEffects[vx];
          return fx && xx.isReady() && fx(xx), xx._refCount++, xx
        }
        this._gl && (0, Px.x)(this._gl);
        const dx = new Zx.e(xx, px, Ix ? this : gx, Ux, this, bx, Fx, fx, zx, kx, vx, px.shaderLanguage ?? sx, px.extraInitializationsAsync ?? ax);
        return this._compiledEffects[vx] = dx, dx
      }
      _getShaderSource(xx) {
        return this._gl.getShaderSource(xx)
      }
      createRawShaderProgram(xx, px, gx, Zx) {
        let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const bx = (0, Px.x)(this._gl);
        return bx._contextWasLost = this._contextWasLost, bx.validateShaderPrograms = this.validateShaderPrograms, (0, Px.s)(xx, px, gx, Zx || this._gl, Ux)
      }
      createShaderProgram(xx, px, gx, Zx, Ux) {
        let bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const Fx = (0, Px.x)(this._gl);
        return Fx._contextWasLost = this._contextWasLost, Fx.validateShaderPrograms = this.validateShaderPrograms, (0, Px.t)(xx, px, gx, Zx, Ux || this._gl, bx)
      }
      inlineShaderCode(xx) {
        return xx
      }
      createPipelineContext(xx) {
        if (this._gl) {
          (0, Px.x)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const px = (0, Px.o)(this._gl, xx);
        return px.engine = this, px
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(xx) {
        return (0, Px.h)(xx, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(xx, px, gx, Zx, Ux, bx, Fx, fx, zx, kx, sx) {
        const ax = (0, Px.x)(this._gl);
        return ax._contextWasLost = this._contextWasLost, ax.validateShaderPrograms = this.validateShaderPrograms, ax._createShaderProgramInjection = this._createShaderProgram.bind(this), ax.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), ax.createShaderProgramInjection = this.createShaderProgram.bind(this), ax.loadFileInjection = this._loadFile.bind(this), (0, Px.j)(xx, px, gx, Zx, Ux, bx, Fx, fx, zx, kx, sx)
      }
      _createShaderProgram(xx, px, gx, Zx) {
        let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, Px.c)(xx, px, gx, Zx, Ux)
      }
      _isRenderingStateCompiled(xx) {
        return !this._isDisposed && (0, Px.i)(xx, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(xx, px) {
        (0, Px.d)(xx, px)
      }
      getUniforms(xx, px) {
        const gx = new Array,
          Zx = xx;
        for (let Px = 0; Px < px.length; Px++) gx.push(this._gl.getUniformLocation(Zx.program, px[Px]));
        return gx
      }
      getAttributes(xx, px) {
        const gx = [],
          Zx = xx;
        for (let Ux = 0; Ux < px.length; Ux++) try {
          gx.push(this._gl.getAttribLocation(Zx.program, px[Ux]))
        } catch (Px) {
          gx.push(-1)
        }
        return gx
      }
      enableEffect(xx) {
        (xx = null !== xx && (0, bx.b)(xx) ? xx.effect : xx) && xx !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(xx), this._currentEffect = xx, xx.onBind && xx.onBind(xx), xx._onBindObservable && xx._onBindObservable.notifyObservers(xx))
      }
      setInt(xx, px) {
        return !!xx && (this._gl.uniform1i(xx, px), !0)
      }
      setInt2(xx, px, gx) {
        return !!xx && (this._gl.uniform2i(xx, px, gx), !0)
      }
      setInt3(xx, px, gx, Zx) {
        return !!xx && (this._gl.uniform3i(xx, px, gx, Zx), !0)
      }
      setInt4(xx, px, gx, Zx, Px) {
        return !!xx && (this._gl.uniform4i(xx, px, gx, Zx, Px), !0)
      }
      setIntArray(xx, px) {
        return !!xx && (this._gl.uniform1iv(xx, px), !0)
      }
      setIntArray2(xx, px) {
        return !(!xx || px.length % 2 !== 0) && (this._gl.uniform2iv(xx, px), !0)
      }
      setIntArray3(xx, px) {
        return !(!xx || px.length % 3 !== 0) && (this._gl.uniform3iv(xx, px), !0)
      }
      setIntArray4(xx, px) {
        return !(!xx || px.length % 4 !== 0) && (this._gl.uniform4iv(xx, px), !0)
      }
      setUInt(xx, px) {
        return !!xx && (this._gl.uniform1ui(xx, px), !0)
      }
      setUInt2(xx, px, gx) {
        return !!xx && (this._gl.uniform2ui(xx, px, gx), !0)
      }
      setUInt3(xx, px, gx, Zx) {
        return !!xx && (this._gl.uniform3ui(xx, px, gx, Zx), !0)
      }
      setUInt4(xx, px, gx, Zx, Px) {
        return !!xx && (this._gl.uniform4ui(xx, px, gx, Zx, Px), !0)
      }
      setUIntArray(xx, px) {
        return !!xx && (this._gl.uniform1uiv(xx, px), !0)
      }
      setUIntArray2(xx, px) {
        return !(!xx || px.length % 2 !== 0) && (this._gl.uniform2uiv(xx, px), !0)
      }
      setUIntArray3(xx, px) {
        return !(!xx || px.length % 3 !== 0) && (this._gl.uniform3uiv(xx, px), !0)
      }
      setUIntArray4(xx, px) {
        return !(!xx || px.length % 4 !== 0) && (this._gl.uniform4uiv(xx, px), !0)
      }
      setArray(xx, px) {
        return !!xx && (!(px.length < 1) && (this._gl.uniform1fv(xx, px), !0))
      }
      setArray2(xx, px) {
        return !(!xx || px.length % 2 !== 0) && (this._gl.uniform2fv(xx, px), !0)
      }
      setArray3(xx, px) {
        return !(!xx || px.length % 3 !== 0) && (this._gl.uniform3fv(xx, px), !0)
      }
      setArray4(xx, px) {
        return !(!xx || px.length % 4 !== 0) && (this._gl.uniform4fv(xx, px), !0)
      }
      setMatrices(xx, px) {
        return !!xx && (this._gl.uniformMatrix4fv(xx, !1, px), !0)
      }
      setMatrix3x3(xx, px) {
        return !!xx && (this._gl.uniformMatrix3fv(xx, !1, px), !0)
      }
      setMatrix2x2(xx, px) {
        return !!xx && (this._gl.uniformMatrix2fv(xx, !1, px), !0)
      }
      setFloat(xx, px) {
        return !!xx && (this._gl.uniform1f(xx, px), !0)
      }
      setFloat2(xx, px, gx) {
        return !!xx && (this._gl.uniform2f(xx, px, gx), !0)
      }
      setFloat3(xx, px, gx, Zx) {
        return !!xx && (this._gl.uniform3f(xx, px, gx, Zx), !0)
      }
      setFloat4(xx, px, gx, Zx, Px) {
        return !!xx && (this._gl.uniform4f(xx, px, gx, Zx, Px), !0)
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
      _getSamplingParameters(xx, px) {
        const gx = this._gl;
        let Zx = gx.NEAREST,
          Px = gx.NEAREST,
          Ux = !1;
        switch (xx) {
          case 11:
            Zx = gx.LINEAR, Px = px ? gx.LINEAR_MIPMAP_NEAREST : gx.LINEAR;
            break;
          case 3:
            Zx = gx.LINEAR, Ux = !0, Px = px ? gx.LINEAR_MIPMAP_LINEAR : gx.LINEAR;
            break;
          case 8:
            Ux = !0, Zx = gx.NEAREST, Px = px ? gx.NEAREST_MIPMAP_LINEAR : gx.NEAREST;
            break;
          case 4:
            Zx = gx.NEAREST, Px = px ? gx.NEAREST_MIPMAP_NEAREST : gx.NEAREST;
            break;
          case 5:
            Zx = gx.NEAREST, Px = px ? gx.LINEAR_MIPMAP_NEAREST : gx.LINEAR;
            break;
          case 6:
            Ux = !0, Zx = gx.NEAREST, Px = px ? gx.LINEAR_MIPMAP_LINEAR : gx.LINEAR;
            break;
          case 7:
            Zx = gx.NEAREST, Px = gx.LINEAR;
            break;
          case 1:
            Zx = gx.NEAREST, Px = gx.NEAREST;
            break;
          case 9:
            Zx = gx.LINEAR, Px = px ? gx.NEAREST_MIPMAP_NEAREST : gx.NEAREST;
            break;
          case 10:
            Ux = !0, Zx = gx.LINEAR, Px = px ? gx.NEAREST_MIPMAP_LINEAR : gx.NEAREST;
            break;
          case 2:
            Zx = gx.LINEAR, Px = gx.LINEAR;
            break;
          case 12:
            Zx = gx.LINEAR, Px = gx.NEAREST
        }
        return {
          min: Px,
          mag: Zx,
          hasMipMaps: Ux
        }
      }
      _createTexture() {
        const xx = this._gl.createTexture();
        if (!xx) throw new Error("Unable to create texture");
        return xx
      }
      _createHardwareTexture() {
        return new Nx.b(this._createTexture(), this._gl)
      }
      _createInternalTexture(xx, px) {
        let gx, Zx, Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ux = !1,
          bx = 0,
          fx = 3,
          zx = 5,
          kx = !1,
          sx = 1,
          ax = !1,
          wx = 0,
          Nx = !1;
        void 0 !== px && "object" === typeof px ? (gx = !!px.generateMipMaps, Ux = !!px.createMipMaps, bx = void 0 === px.type ? 0 : px.type, fx = void 0 === px.samplingMode ? 3 : px.samplingMode, zx = void 0 === px.format ? 5 : px.format, kx = void 0 !== px.useSRGBBuffer && px.useSRGBBuffer, sx = px.samples ?? 1, Zx = px.label, ax = !!px.createMSAATexture, wx = px.comparisonFunction || 0, Nx = !!px.isCube) : gx = !!px, kx && (kx = this._caps.supportSRGBBuffers && (this.dl > 1 || this.isWebGPU)), (1 !== bx || this._caps.textureFloatLinearFiltering) && (2 !== bx || this._caps.textureHalfFloatLinearFiltering) || (fx = 1), 1 !== bx || this._caps.textureFloat || (bx = 0, Fx.c.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const Ix = (0, vx.c)(zx),
          cx = (0, vx.b)(zx),
          dx = this._gl,
          Yx = new lx.d(this, Px),
          qx = xx.width || xx,
          hx = xx.height || xx,
          nx = xx.depth || 0,
          ox = xx.layers || 0,
          Lx = this._getSamplingParameters(fx, (gx || Ux) && !Ix),
          Tx = 0 !== ox ? dx.TEXTURE_2D_ARRAY : 0 !== nx ? dx.TEXTURE_3D : Nx ? dx.TEXTURE_CUBE_MAP : dx.TEXTURE_2D,
          Cx = Ix ? this._getInternalFormatFromDepthTextureFormat(zx, !0, cx) : this._getRGBABufferInternalSizedFormat(bx, zx, kx),
          Hx = Ix ? cx ? dx.DEPTH_STENCIL : dx.DEPTH_COMPONENT : this._getInternalFormat(zx),
          Bx = Ix ? this._getWebGLTextureTypeFromDepthTextureFormat(zx) : this._getWebGLTextureType(bx);
        if (this._bindTextureDirectly(Tx, Yx), 0 !== ox) Yx.is2DArray = !0, dx.texImage3D(Tx, 0, Cx, qx, hx, ox, 0, Hx, Bx, null);
        else if (0 !== nx) Yx.is3D = !0, dx.texImage3D(Tx, 0, Cx, qx, hx, nx, 0, Hx, Bx, null);
        else if (Nx) {
          Yx.isCube = !0;
          for (let xx = 0; xx < 6; xx++) dx.texImage2D(dx.TEXTURE_CUBE_MAP_POSITIVE_X + xx, 0, Cx, qx, hx, 0, Hx, Bx, null)
        } else dx.texImage2D(Tx, 0, Cx, qx, hx, 0, Hx, Bx, null);
        if (dx.texParameteri(Tx, dx.TEXTURE_MAG_FILTER, Lx.mag), dx.texParameteri(Tx, dx.TEXTURE_MIN_FILTER, Lx.min), dx.texParameteri(Tx, dx.TEXTURE_WRAP_S, dx.CLAMP_TO_EDGE), dx.texParameteri(Tx, dx.TEXTURE_WRAP_T, dx.CLAMP_TO_EDGE), Ix && this.dl > 1 && (0 === wx ? (dx.texParameteri(Tx, dx.TEXTURE_COMPARE_FUNC, 515), dx.texParameteri(Tx, dx.TEXTURE_COMPARE_MODE, dx.NONE)) : (dx.texParameteri(Tx, dx.TEXTURE_COMPARE_FUNC, wx), dx.texParameteri(Tx, dx.TEXTURE_COMPARE_MODE, dx.COMPARE_REF_TO_TEXTURE))), (gx || Ux) && this._gl.generateMipmap(Tx), this._bindTextureDirectly(Tx, null), Yx._useSRGBBuffer = kx, Yx.baseWidth = qx, Yx.baseHeight = hx, Yx.width = qx, Yx.height = hx, Yx.depth = ox || nx, Yx.isReady = !0, Yx.samples = sx, Yx.generateMipMaps = gx, Yx.samplingMode = fx, Yx.type = bx, Yx.format = zx, Yx.label = Zx, Yx.comparisonFunction = wx, this._internalTexturesCache.push(Yx), ax) {
          let xx;
          if (xx = (0, vx.c)(Yx.format) ? this._setupFramebufferDepthAttachments((0, vx.b)(Yx.format), 19 !== Yx.format, Yx.width, Yx.height, sx, Yx.format, !0) : this._createRenderBuffer(Yx.width, Yx.height, sx, -1, this._getRGBABufferInternalSizedFormat(Yx.type, Yx.format, Yx._useSRGBBuffer), -1), !xx) throw new Error("Unable to create render buffer");
          Yx._autoMSAAManagement = !0;
          let px = Yx._hardwareTexture;
          px || (px = Yx._hardwareTexture = this._createHardwareTexture()), px.addMSAARenderBuffer(xx)
        }
        return Yx
      }
      _getUseSRGBBuffer(xx, px) {
        return xx && this._caps.supportSRGBBuffers && (this.dl > 1 || px)
      }
      createTexture(xx, px, gx, Zx) {
        var Px = this;
        let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          zx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          kx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          sx = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          ax = arguments.length > 11 ? arguments[11] : void 0,
          wx = arguments.length > 12 ? arguments[12] : void 0,
          Nx = arguments.length > 13 ? arguments[13] : void 0,
          Ix = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(xx, px, gx, Zx, Ux, bx, Fx, (function() {
          for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
          return Px._prepareWebGLTexture(...px, kx)
        }), ((xx, px, gx, Px, Ux, bx) => {
          const Fx = this._gl,
            fx = gx.width === xx && gx.height === px;
          Ux._creationFlags = Nx ?? 0;
          const zx = this._getTexImageParametersForCreateTexture(Ux.format, Ux._useSRGBBuffer);
          if (fx) return Fx.texImage2D(Fx.TEXTURE_2D, 0, zx.internalFormat, zx.format, zx.type, gx), !1;
          const kx = this._caps.maxTextureSize;
          if (gx.width > kx || gx.height > kx || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = xx, this._workingCanvas.height = px, this._workingContext.drawImage(gx, 0, 0, gx.width, gx.height, 0, 0, xx, px), Fx.texImage2D(Fx.TEXTURE_2D, 0, zx.internalFormat, zx.format, zx.type, this._workingCanvas), Ux.width = xx, Ux.height = px, !1);
          {
            const xx = new lx.d(this, 2);
            this._bindTextureDirectly(Fx.TEXTURE_2D, xx, !0), Fx.texImage2D(Fx.TEXTURE_2D, 0, zx.internalFormat, zx.format, zx.type, gx), this._rescaleTexture(xx, Ux, Zx, zx.format, (() => {
              this._releaseTexture(xx), this._bindTextureDirectly(Fx.TEXTURE_2D, Ux, !0), bx()
            }))
          }
          return !0
        }), fx, zx, kx, sx, ax, wx, Ix)
      }
      _getTexImageParametersForCreateTexture(xx, px) {
        let gx, Zx;
        return 1 === this.dl ? (gx = this._getInternalFormat(xx, px), Zx = gx) : (gx = this._getInternalFormat(xx, !1), Zx = this._getRGBABufferInternalSizedFormat(0, xx, px)), {
          internalFormat: Zx,
          format: gx,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(xx, px, gx, Zx, Px) {}
      _unpackFlipY(xx) {
        this._unpackFlipYCached !== xx && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, xx ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = xx))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(xx) {
        return xx.isCube ? this._gl.TEXTURE_CUBE_MAP : xx.is3D ? this._gl.TEXTURE_3D : xx.is2DArray || xx.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = this._getTextureTarget(px),
          Px = this._getSamplingParameters(xx, px.useMipMaps || gx);
        this._setTextureParameterInteger(Zx, this._gl.TEXTURE_MAG_FILTER, Px.mag, px), this._setTextureParameterInteger(Zx, this._gl.TEXTURE_MIN_FILTER, Px.min), gx && Px.hasMipMaps && (px.generateMipMaps = !0, this._gl.generateMipmap(Zx)), this._bindTextureDirectly(Zx, null), px.samplingMode = xx
      }
      updateTextureDimensions(xx, px, gx) {}
      updateTextureWrappingMode(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Px = this._getTextureTarget(xx);
        null !== px && (this._setTextureParameterInteger(Px, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(px), xx), xx._cachedWrapU = px), null !== gx && (this._setTextureParameterInteger(Px, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(gx), xx), xx._cachedWrapV = gx), (xx.is2DArray || xx.is3D) && null !== Zx && (this._setTextureParameterInteger(Px, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Zx), xx), xx._cachedWrapR = Zx), this._bindTextureDirectly(Px, null)
      }
      _uploadCompressedDataToTextureDirectly(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Fx = this._gl;
        let fx = Fx.TEXTURE_2D;
        if (xx.isCube && (fx = Fx.TEXTURE_CUBE_MAP_POSITIVE_X + Ux), xx._useSRGBBuffer) switch (px) {
          case 37492:
          case 36196:
            this._caps.etc2 ? px = Fx.COMPRESSED_SRGB8_ETC2 : xx._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? px = Fx.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : xx._useSRGBBuffer = !1;
            break;
          case 36492:
            px = Fx.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            px = Fx.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? px = Fx.COMPRESSED_SRGB_S3TC_DXT1_EXT : xx._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? px = Fx.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : xx._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? px = Fx.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : xx._useSRGBBuffer = !1;
            break;
          default:
            xx._useSRGBBuffer = !1
        }
        if (xx.generateMipMaps) {
          const Ux = xx._hardwareTexture;
          Ux.memoryAllocated || (Fx.texStorage2D(xx.isCube ? Fx.TEXTURE_CUBE_MAP : Fx.TEXTURE_2D, Math.floor(Math.log2(Math.max(gx, Zx))) + 1, px, xx.width, xx.height), Ux.memoryAllocated = !0), this._gl.compressedTexSubImage2D(fx, bx, 0, 0, gx, Zx, px, Px)
        } else this._gl.compressedTexImage2D(fx, bx, px, gx, Zx, 0, Px)
      }
      _uploadDataToTextureDirectly(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Px = arguments.length > 4 ? arguments[4] : void 0,
          Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const bx = this._gl,
          Fx = this._getWebGLTextureType(xx.type),
          fx = this._getInternalFormat(xx.format),
          zx = void 0 === Px ? this._getRGBABufferInternalSizedFormat(xx.type, xx.format, xx._useSRGBBuffer) : this._getInternalFormat(Px, xx._useSRGBBuffer);
        this._unpackFlipY(xx.invertY);
        let kx = bx.TEXTURE_2D;
        xx.isCube && (kx = bx.TEXTURE_CUBE_MAP_POSITIVE_X + gx);
        const sx = Math.round(Math.log(xx.width) * Math.LOG2E),
          ax = Math.round(Math.log(xx.height) * Math.LOG2E),
          wx = Ux ? xx.width : Math.pow(2, Math.max(sx - Zx, 0)),
          Nx = Ux ? xx.height : Math.pow(2, Math.max(ax - Zx, 0));
        bx.texImage2D(kx, Zx, zx, wx, Nx, 0, fx, Fx, px)
      }
      updateTextureData(xx, px, gx, Zx, Px, Ux) {
        let bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const zx = this._gl,
          kx = this._getWebGLTextureType(xx.type),
          sx = this._getInternalFormat(xx.format);
        this._unpackFlipY(xx.invertY);
        let ax = zx.TEXTURE_2D,
          wx = zx.TEXTURE_2D;
        xx.isCube && (wx = zx.TEXTURE_CUBE_MAP_POSITIVE_X + bx, ax = zx.TEXTURE_CUBE_MAP), this._bindTextureDirectly(ax, xx, !0), zx.texSubImage2D(wx, Fx, gx, Zx, Px, Ux, sx, kx, px), fx && this._gl.generateMipmap(wx), this._bindTextureDirectly(ax, null)
      }
      _uploadArrayBufferViewToTexture(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Px = this._gl,
          Ux = xx.isCube ? Px.TEXTURE_CUBE_MAP : Px.TEXTURE_2D;
        this._bindTextureDirectly(Ux, xx, !0), this._uploadDataToTextureDirectly(xx, px, gx, Zx), this._bindTextureDirectly(Ux, null, !0)
      }
      _prepareWebGLTextureContinuation(xx, px, gx, Zx, Px) {
        const Ux = this._gl;
        if (!Ux) return;
        const bx = this._getSamplingParameters(Px, !gx);
        Ux.texParameteri(Ux.TEXTURE_2D, Ux.TEXTURE_MAG_FILTER, bx.mag), Ux.texParameteri(Ux.TEXTURE_2D, Ux.TEXTURE_MIN_FILTER, bx.min), gx || Zx || Ux.generateMipmap(Ux.TEXTURE_2D), this._bindTextureDirectly(Ux.TEXTURE_2D, null), px && px.removePendingData(xx), xx.onLoadedObservable.notifyObservers(xx), xx.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
        const kx = this.getCaps().maxTextureSize,
          sx = Math.min(kx, this.needPOTTextures ? (0, wx.g)(Zx.width, kx) : Zx.width),
          ax = Math.min(kx, this.needPOTTextures ? (0, wx.g)(Zx.height, kx) : Zx.height),
          Nx = this._gl;
        Nx && (xx._hardwareTexture ? (this._bindTextureDirectly(Nx.TEXTURE_2D, xx, !0), this._unpackFlipY(void 0 === Px || !!Px), xx.baseWidth = Zx.width, xx.baseHeight = Zx.height, xx.width = sx, xx.height = ax, xx.isReady = !0, xx.type = -1 !== xx.type ? xx.type : 0, xx.format = -1 !== xx.format ? xx.format : zx ?? (".jpg" !== px || xx._useSRGBBuffer ? 5 : 4), Fx(sx, ax, Zx, px, xx, (() => {
          this._prepareWebGLTextureContinuation(xx, gx, Ux, bx, fx)
        })) || this._prepareWebGLTextureContinuation(xx, gx, Ux, bx, fx)) : gx && gx.removePendingData(xx))
      }
      _getInternalFormatFromDepthTextureFormat(xx, px, gx) {
        const Zx = this._gl;
        if (!px) return Zx.STENCIL_INDEX8;
        let Px = gx ? Zx.DEPTH_STENCIL : Zx.DEPTH_COMPONENT;
        return this.dl > 1 ? 15 === xx ? Px = Zx.DEPTH_COMPONENT16 : 16 === xx ? Px = Zx.DEPTH_COMPONENT24 : 17 === xx || 13 === xx ? Px = gx ? Zx.DEPTH24_STENCIL8 : Zx.DEPTH_COMPONENT24 : 14 === xx ? Px = Zx.DEPTH_COMPONENT32F : 18 === xx && (Px = gx ? Zx.DEPTH32F_STENCIL8 : Zx.DEPTH_COMPONENT32F) : Px = Zx.DEPTH_COMPONENT16, Px
      }
      _getWebGLTextureTypeFromDepthTextureFormat(xx) {
        const px = this._gl;
        let gx = px.UNSIGNED_INT;
        return 15 === xx ? gx = px.UNSIGNED_SHORT : 17 === xx || 13 === xx ? gx = px.UNSIGNED_INT_24_8 : 14 === xx ? gx = px.FLOAT : 18 === xx ? gx = px.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === xx && (gx = px.UNSIGNED_BYTE), gx
      }
      _setupFramebufferDepthAttachments(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Ux = arguments.length > 5 ? arguments[5] : void 0,
          bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Fx = this._gl;
        Ux = Ux ?? (xx ? 13 : 14);
        const fx = this._getInternalFormatFromDepthTextureFormat(Ux, px, xx);
        return xx && px ? this._createRenderBuffer(gx, Zx, Px, Fx.DEPTH_STENCIL, fx, bx ? -1 : Fx.DEPTH_STENCIL_ATTACHMENT) : px ? this._createRenderBuffer(gx, Zx, Px, fx, fx, bx ? -1 : Fx.DEPTH_ATTACHMENT) : xx ? this._createRenderBuffer(gx, Zx, Px, fx, fx, bx ? -1 : Fx.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(xx, px, gx, Zx, Px, Ux) {
        let bx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const Fx = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(Fx, xx, px, gx, Zx, Px, Ux, bx)
      }
      _updateRenderBuffer(xx, px, gx, Zx, Px, Ux, bx) {
        let Fx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const fx = this._gl;
        return fx.bindRenderbuffer(fx.RENDERBUFFER, xx), Zx > 1 && fx.renderbufferStorageMultisample ? fx.renderbufferStorageMultisample(fx.RENDERBUFFER, Zx, Ux, px, gx) : fx.renderbufferStorage(fx.RENDERBUFFER, Px, px, gx), -1 !== bx && fx.framebufferRenderbuffer(fx.FRAMEBUFFER, bx, fx.RENDERBUFFER, xx), Fx && fx.bindRenderbuffer(fx.RENDERBUFFER, null), xx
      }
      _releaseTexture(xx) {
        this._deleteTexture(xx._hardwareTexture), this.unbindAllTextures();
        const px = this._internalTexturesCache.indexOf(xx); - 1 !== px && this._internalTexturesCache.splice(px, 1), xx._lodTextureHigh && xx._lodTextureHigh.dispose(), xx._lodTextureMid && xx._lodTextureMid.dispose(), xx._lodTextureLow && xx._lodTextureLow.dispose(), xx._irradianceTexture && xx._irradianceTexture.dispose()
      }
      _deleteTexture(xx) {
        xx?.release()
      }
      _setProgram(xx) {
        this._currentProgram !== xx && ((0, Px.n)(xx, this._gl), this._currentProgram = xx)
      }
      bindSamplers(xx) {
        const px = xx.getPipelineContext();
        this._setProgram(px.program);
        const gx = xx.getSamplers();
        for (let Zx = 0; Zx < gx.length; Zx++) {
          const px = xx.getUniform(gx[Zx]);
          px && (this._boundUniforms[Zx] = px)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Px = !1;
        const Ux = px && px._associatedChannel > -1;
        gx && Ux && (this._activeChannel = px._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== px || Zx) {
          if (this._activateCurrentTexture(), px && px.isMultiview) throw Fx.c.Error(["_bindTextureDirectly called with a multiview texture!", xx, px]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(xx, px?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = px, px && (px._associatedChannel = this._activeChannel)
        } else gx && (Px = !0, this._activateCurrentTexture());
        return Ux && !gx && this._bindSamplerUniformToChannel(px._associatedChannel, this._activeChannel), Px
      }
      _bindTexture(xx, px, gx) {
        if (void 0 === xx) return;
        px && (px._associatedChannel = xx), this._activeChannel = xx;
        const Zx = px ? this._getTextureTarget(px) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(Zx, px)
      }
      unbindAllTextures() {
        for (let xx = 0; xx < this._maxSimultaneousTextures; xx++) this._activeChannel = xx, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.dl > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(xx, px, gx, Zx) {
        void 0 !== xx && (px && (this._boundUniforms[xx] = px), this._setTexture(xx, gx))
      }
      _bindSamplerUniformToChannel(xx, px) {
        const gx = this._boundUniforms[xx];
        gx && gx._currentState !== px && (this._gl.uniform1i(gx, px), gx._currentState = px)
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
      _setTexture(xx, px) {
        let gx, Zx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!px) return null != this._boundTexturesCache[xx] && (this._activeChannel = xx, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.dl > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (px.video) {
          this._activeChannel = xx;
          const gx = px.getInternalTexture();
          gx && (gx._associatedChannel = xx), px.update()
        } else if (4 === px.delayLoadState) return px.delayLoad(), !1;
        gx = Px ? px.depthStencilTexture : px.isReady() ? px.getInternalTexture() : px.isCube ? this.emptyCubeTexture : px.is3D ? this.emptyTexture3D : px.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !Zx && gx && (gx._associatedChannel = xx);
        let Ux = !0;
        this._boundTexturesCache[xx] === gx && (Zx || this._bindSamplerUniformToChannel(gx._associatedChannel, xx), Ux = !1), this._activeChannel = xx;
        const bx = this._getTextureTarget(gx);
        if (Ux && this._bindTextureDirectly(bx, gx, Zx), gx && !gx.isMultiview) {
          if (gx.isCube && gx._cachedCoordinatesMode !== px.coordinatesMode) {
            gx._cachedCoordinatesMode = px.coordinatesMode;
            const xx = 3 !== px.coordinatesMode && 5 !== px.coordinatesMode ? 1 : 0;
            px.wrapU = xx, px.wrapV = xx
          }
          gx._cachedWrapU !== px.wrapU && (gx._cachedWrapU = px.wrapU, this._setTextureParameterInteger(bx, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(px.wrapU), gx)), gx._cachedWrapV !== px.wrapV && (gx._cachedWrapV = px.wrapV, this._setTextureParameterInteger(bx, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(px.wrapV), gx)), gx.is3D && gx._cachedWrapR !== px.wrapR && (gx._cachedWrapR = px.wrapR, this._setTextureParameterInteger(bx, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(px.wrapR), gx)), this._setAnisotropicLevel(bx, gx, px.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(xx, px, gx, Zx) {
        if (void 0 !== xx && px) {
          this._textureUnits && this._textureUnits.length === gx.length || (this._textureUnits = new Int32Array(gx.length));
          for (let px = 0; px < gx.length; px++) {
            const Zx = gx[px].getInternalTexture();
            Zx ? (this._textureUnits[px] = xx + px, Zx._associatedChannel = xx + px) : this._textureUnits[px] = -1
          }
          this._gl.uniform1iv(px, this._textureUnits);
          for (let xx = 0; xx < gx.length; xx++) this._setTexture(this._textureUnits[xx], gx[xx], !0)
        }
      }
      _setAnisotropicLevel(xx, px, gx) {
        const Zx = this._caps.textureAnisotropicFilterExtension;
        11 !== px.samplingMode && 3 !== px.samplingMode && 2 !== px.samplingMode && (gx = 1), Zx && px._cachedAnisotropicFilteringLevel !== gx && (this._setTextureParameterFloat(xx, Zx.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(gx, this._caps.maxAnisotropy), px), px._cachedAnisotropicFilteringLevel = gx)
      }
      _setTextureParameterFloat(xx, px, gx, Zx) {
        this._bindTextureDirectly(xx, Zx, !0, !0), this._gl.texParameterf(xx, px, gx)
      }
      _setTextureParameterInteger(xx, px, gx, Zx) {
        Zx && this._bindTextureDirectly(xx, Zx, !0, !0), this._gl.texParameteri(xx, px, gx)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let xx = 0; xx < this._caps.maxVertexAttribs; xx++) this.disableAttributeByIndex(xx)
        } else
          for (let xx = 0, px = this._vertexAttribArraysEnabled.length; xx < px; xx++) xx >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[xx] || this.disableAttributeByIndex(xx)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, fx.o)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, Px.w)(this._gl)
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
        const px = this._gl;
        for (; px.getError() !== px.NO_ERROR;);
        let gx = !0;
        const Zx = px.createTexture();
        px.bindTexture(px.TEXTURE_2D, Zx), px.texImage2D(px.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(xx), 1, 1, 0, px.RGBA, this._getWebGLTextureType(xx), null), px.texParameteri(px.TEXTURE_2D, px.TEXTURE_MIN_FILTER, px.NEAREST), px.texParameteri(px.TEXTURE_2D, px.TEXTURE_MAG_FILTER, px.NEAREST);
        const Px = px.createFramebuffer();
        px.bindFramebuffer(px.FRAMEBUFFER, Px), px.framebufferTexture2D(px.FRAMEBUFFER, px.COLOR_ATTACHMENT0, px.TEXTURE_2D, Zx, 0);
        const Ux = px.checkFramebufferStatus(px.FRAMEBUFFER);
        if (gx = gx && Ux === px.FRAMEBUFFER_COMPLETE, gx = gx && px.getError() === px.NO_ERROR, gx && (px.clear(px.COLOR_BUFFER_BIT), gx = gx && px.getError() === px.NO_ERROR), gx) {
          px.bindFramebuffer(px.FRAMEBUFFER, null);
          const xx = px.RGBA,
            Zx = px.UNSIGNED_BYTE,
            Px = new Uint8Array(4);
          px.readPixels(0, 0, 1, 1, xx, Zx, Px), gx = gx && px.getError() === px.NO_ERROR
        }
        for (px.deleteTexture(Zx), px.deleteFramebuffer(Px), px.bindFramebuffer(px.FRAMEBUFFER, null); !gx && px.getError() !== px.NO_ERROR;);
        return gx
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
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = px ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (xx) {
          case 0:
            gx = this._gl.ALPHA;
            break;
          case 1:
            gx = this._gl.LUMINANCE;
            break;
          case 2:
            gx = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            gx = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            gx = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            gx = px ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            gx = px ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (xx) {
          case 8:
            gx = this._gl.RED_INTEGER;
            break;
          case 9:
            gx = this._gl.RG_INTEGER;
            break;
          case 10:
            gx = this._gl.RGB_INTEGER;
            break;
          case 11:
            gx = this._gl.RGBA_INTEGER
        }
        return gx
      }
      _getRGBABufferInternalSizedFormat(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== px) switch (px) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return gx ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (xx) {
          case 3:
            switch (px) {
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
            switch (px) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return gx ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return gx ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (px) {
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
            switch (px) {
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
            switch (px) {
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
            switch (px) {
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
            switch (px) {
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
            switch (px) {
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
            switch (px) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return gx ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(xx, px, gx, Zx) {
        let Px = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const fx = Px ? 4 : 3,
          zx = Px ? this._gl.RGBA : this._gl.RGB,
          kx = gx * Zx * fx;
        if (bx) {
          if (bx.length < kx) return Fx.c.Error(`Data buffer is too small to store the read pixels (${bx.length} should be more than ${kx})`), Promise.resolve(bx)
        } else bx = new Uint8Array(kx);
        return Ux && this.flushFramebuffer(), this._gl.readPixels(xx, px, gx, Zx, zx, this._gl.UNSIGNED_BYTE, bx), Promise.resolve(bx)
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
          const xx = Ux.c._CreateCanvas(1, 1),
            px = xx.getContext("webgl") || xx.getContext("experimental-webgl");
          this._IsSupported = null != px && !!globalThis.WebGLRenderingContext
        } catch (xx) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const xx = Ux.c._CreateCanvas(1, 1),
            px = xx.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || xx.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !px
        } catch (xx) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    qx._TempClearColorUint32 = new Uint32Array(4), qx._TempClearColorInt32 = new Int32Array(4), qx._TempClearColorFloat32 = new Float32Array(4), qx.ExceptionList = [{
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
    }], qx._ConcatenateShader = Ix.f, qx._IsSupported = null, qx._HasMajorPerformanceCaveat = null
  },
  44303: (xx, px, gx) => {
    var Zx;
    gx.d(px, {
        b: () => Px
      }),
      function(xx) {
        xx[xx.PointerMove = 0] = "PointerMove", xx[xx.PointerDown = 1] = "PointerDown", xx[xx.PointerUp = 2] = "PointerUp"
      }(Zx || (Zx = {}));
    class Px {}
    Px.DOM_DELTA_PIXEL = 0, Px.DOM_DELTA_LINE = 1, Px.DOM_DELTA_PAGE = 2
  },
  44295: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      f: () => Ux,
      g: () => Px
    });
    class Zx {}
    Zx.KEYDOWN = 1, Zx.KEYUP = 2;
    class Px {
      constructor(xx, px) {
        this.type = xx, this.event = px
      }
    }
    class Ux extends Px {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(xx) {
        this.skipOnKeyboardObservable = xx
      }
      constructor(xx, px) {
        super(xx, px), this.type = xx, this.event = px, this.skipOnKeyboardObservable = !1
      }
    }
  },
  44288: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => bx,
      h: () => Fx
    });
    var Zx = gx(40666);
    class Px {}
    Px.POINTERDOWN = 1, Px.POINTERUP = 2, Px.POINTERMOVE = 4, Px.POINTERWHEEL = 8, Px.POINTERPICK = 16, Px.POINTERTAP = 32, Px.POINTERDOUBLETAP = 64;
    class Ux {
      constructor(xx, px) {
        this.type = xx, this.event = px
      }
    }
    class bx extends Ux {
      constructor(xx, px, gx, Px) {
        super(xx, px), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new Zx.m(gx, Px)
      }
    }
    class Fx extends Ux {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(xx, px), this._pickInfo = gx, this._inputManager = Zx
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  44308: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    class Zx {
      static CompareLightsPriority(xx, px) {
        return xx.shadowEnabled !== px.shadowEnabled ? (px.shadowEnabled ? 1 : 0) - (xx.shadowEnabled ? 1 : 0) : px.renderPriority - xx.renderPriority
      }
    }
    Zx.FALLOFF_DEFAULT = 0, Zx.FALLOFF_PHYSICAL = 1, Zx.FALLOFF_GLTF = 2, Zx.FALLOFF_STANDARD = 3, Zx.LIGHTMAP_DEFAULT = 0, Zx.LIGHTMAP_SPECULAR = 1, Zx.LIGHTMAP_SHADOWSONLY = 2, Zx.INTENSITYMODE_AUTOMATIC = 0, Zx.INTENSITYMODE_LUMINOUSPOWER = 1, Zx.INTENSITYMODE_LUMINOUSINTENSITY = 2, Zx.INTENSITYMODE_ILLUMINANCE = 3, Zx.INTENSITYMODE_LUMINANCE = 4, Zx.LIGHTTYPEID_POINTLIGHT = 0, Zx.LIGHTTYPEID_DIRECTIONALLIGHT = 1, Zx.LIGHTTYPEID_SPOTLIGHT = 2, Zx.LIGHTTYPEID_HEMISPHERICLIGHT = 3, Zx.LIGHTTYPEID_RECT_AREALIGHT = 4, Zx.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  43959: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx
    });
    var Zx, Px = gx(40693),
      Ux = gx(43965);
    ! function(xx) {
      xx[xx.Unknown = 0] = "Unknown", xx[xx.Url = 1] = "Url", xx[xx.Temp = 2] = "Temp", xx[xx.Raw = 3] = "Raw", xx[xx.Dynamic = 4] = "Dynamic", xx[xx.RenderTarget = 5] = "RenderTarget", xx[xx.MultiRenderTarget = 6] = "MultiRenderTarget", xx[xx.Cube = 7] = "Cube", xx[xx.CubeRaw = 8] = "CubeRaw", xx[xx.CubePrefiltered = 9] = "CubePrefiltered", xx[xx.Raw3D = 10] = "Raw3D", xx[xx.Raw2DArray = 11] = "Raw2DArray", xx[xx.DepthStencil = 12] = "DepthStencil", xx[xx.CubeRawRGBD = 13] = "CubeRawRGBD", xx[xx.Depth = 14] = "Depth", xx[xx.External = 15] = "External"
    }(Zx || (Zx = {}));
    class bx extends Ux.b {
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
      uN() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new Px.d, this.onErrorObservable = new Px.d, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = xx, this._source = px, this._uniqueId = bx._Counter++, gx || (this._hardwareTexture = xx._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, xx, px, gx), this.width = xx, this.height = px, this.depth = gx, this.baseWidth = xx, this.baseHeight = px, this.baseDepth = gx, this._size = xx * px * gx
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const xx = this.onRebuildCallback(this),
            px = px => {
              px._swapAndDie(this, !1), this.isReady = xx.isReady
            };
          return void(xx.isAsync ? xx.proxy.then(px) : px(xx.proxy))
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
                const px = this._bufferViewArray[xx];
                px && this._engine.updateRawTexture(this, px, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, xx)
              }
            this.isReady = !0;
            break;
          case 10:
            xx = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), xx._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (xx = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), xx._swapAndDie(this, !1), this._bufferViewArray)
              for (let xx = 0; xx < this._bufferViewArray.length; xx++) {
                const px = this._bufferViewArray[xx];
                px && this._engine.updateRawTexture2DArray(this, px, this.format, this.invertY, this._compression, this.type, xx)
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
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(xx._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), xx._hardwareTexture = this._hardwareTexture, xx._setUniqueId(bx._Counter++), px && (xx._isRGBD = this._isRGBD), this._lodTextureHigh && (xx._lodTextureHigh && xx._lodTextureHigh.dispose(), xx._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (xx._lodTextureMid && xx._lodTextureMid.dispose(), xx._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (xx._lodTextureLow && xx._lodTextureLow.dispose(), xx._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (xx._irradianceTexture && xx._irradianceTexture.dispose(), xx._irradianceTexture = this._irradianceTexture);
        const gx = this._engine.getLoadedTexturesCache();
        let Zx = gx.indexOf(this); - 1 !== Zx && gx.splice(Zx, 1), Zx = gx.indexOf(xx), -1 === Zx && gx.push(xx)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    bx._Counter = 0
  },
  44058: (xx, px, gx) => {
    function Zx(xx) {
      return 13 === xx || 14 === xx || 15 === xx || 16 === xx || 17 === xx || 18 === xx || 19 === xx
    }

    function Px(xx) {
      return 8 === xx || 9 === xx || 10 === xx || 11 === xx
    }

    function Ux(xx) {
      return 0 === xx || 5 === xx || 7 === xx || 11 === xx
    }

    function bx(xx) {
      return 13 === xx || 17 === xx || 18 === xx || 19 === xx
    }
    gx.d(px, {
      b: () => bx,
      c: () => Zx,
      d: () => Px,
      f: () => Ux
    })
  },
  43965: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    class Zx {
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
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = xx, this._cachedWrapV = px, this._cachedWrapR = gx, this._cachedAnisotropicFilteringLevel = Zx, this.samplingMode = Px, this._comparisonFunction = Ux, this
      }
      compareSampler(xx) {
        return this._cachedWrapU === xx._cachedWrapU && this._cachedWrapV === xx._cachedWrapV && this._cachedWrapR === xx._cachedWrapR && this._cachedAnisotropicFilteringLevel === xx._cachedAnisotropicFilteringLevel && this.samplingMode === xx.samplingMode && this._comparisonFunction === xx._comparisonFunction && this._useMipMaps === xx._useMipMaps
      }
    }
  },
  44238: (xx, px, gx) => {
    function Zx(xx) {
      xx.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  44036: (xx, px, gx) => {
    function Zx(xx) {
      return void 0 === xx.getPipelineContext
    }
    gx.d(px, {
      b: () => Zx
    })
  },
  44422: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px
    });
    var Zx = gx(44018);
    class Px {
      static GetEffect(xx) {
        return void 0 === xx.getPipelineContext ? xx.effect : xx
      }
      constructor(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = xx.createDrawContext(), px && (this.materialContext = xx.createMaterialContext())
      }
      setEffect(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        gx || this.effect === xx || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = xx, void 0 !== px && (this.defines = px), gx && this.drawContext?.reset()
      }
      dispose() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const px = this.effect;
          xx ? px.dispose() : Zx.b.SetImmediate((() => {
            px.uN().onEndFrameObservable.addOnce((() => {
              px.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  43978: (xx, px, gx) => {
    gx.d(px, {
      c: () => sx,
      f: () => wx,
      h: () => zx,
      i: () => kx
    });
    var Zx = gx(43985),
      Px = gx(43989),
      Ux = gx(43975),
      bx = gx(42401),
      Fx = gx(44010),
      fx = gx(43995);

    function zx(xx, px) {
      return (0, Px.x)(px).cachedPipelines[xx]
    }

    function kx(xx) {
      const px = xx._name,
        gx = xx.context;
      if (px && gx) {
        const xx = (0, Px.x)(gx),
          Zx = xx.cachedPipelines[px];
        Zx?.dispose(), delete xx.cachedPipelines[px]
      }
    }

    function sx(xx, px, gx, Px, Ux, bx, fx) {
      let zx, kx;
      const sx = (0, Zx.o)() ? bx?.getHostDocument() : null;
      zx = "string" === typeof px ? px : "string" === typeof px.vertexSource ? "source:" + px.vertexSource : "string" === typeof px.vertexElement ? sx?.getElementById(px.vertexElement) || px.vertexElement : px.vertex || px, kx = "string" === typeof px ? px : "string" === typeof px.fragmentSource ? "source:" + px.fragmentSource : "string" === typeof px.fragmentElement ? sx?.getElementById(px.fragmentElement) || px.fragmentElement : px.fragment || px;
      const wx = [void 0, void 0],
        Nx = () => {
          if (wx[0] && wx[1]) {
            const [Zx, zx] = wx;
            (0, Fx.f)(xx), (0, Fx.j)(Zx, xx, ((Zx, kx) => {
              fx && (fx._vertexSourceCodeBeforeMigration = kx), gx && (Zx = gx("vertex", Zx)), xx.isFragment = !0, (0, Fx.j)(zx, xx, ((bx, zx) => {
                fx && (fx._fragmentSourceCodeBeforeMigration = zx), gx && (bx = gx("fragment", bx));
                const kx = (0, Fx.c)(Zx, bx, xx);
                xx = null;
                const sx = function(xx, px, gx, Zx) {
                  if (gx) {
                    return {
                      vertexSourceCode: (1 === Zx ? "//" : "") + "#define SHADER_NAME vertex:" + (gx.vertexElement || gx.vertex || gx.spectorName || gx) + "\n" + xx,
                      fragmentSourceCode: (1 === Zx ? "//" : "") + "#define SHADER_NAME fragment:" + (gx.fragmentElement || gx.fragment || gx.spectorName || gx) + "\n" + px
                    }
                  }
                  return {
                    vertexSourceCode: xx,
                    fragmentSourceCode: px
                  }
                }(kx.vertexCode, kx.fragmentCode, px, Ux);
                Px?.(sx.vertexSourceCode, sx.fragmentSourceCode)
              }), bx)
            }), bx)
          }
        };
      ax(zx, "Vertex", "", (xx => {
        fx && (fx._rawVertexSourceCode = xx), wx[0] = xx, Nx()
      }), Ux), ax(kx, "Fragment", "Pixel", (xx => {
        fx && (fx._rawFragmentSourceCode = xx), wx[1] = xx, Nx()
      }), Ux)
    }

    function ax(xx, px, gx, Px, bx, Fx) {
      if ("undefined" !== typeof HTMLElement && xx instanceof HTMLElement) {
        return void Px((0, Zx.e)(xx))
      }
      if ("source:" === xx.substring(0, 7)) return void Px(xx.substring(7));
      if ("base64:" === xx.substring(0, 7)) {
        return void Px(window.atob(xx.substring(7)))
      }
      const zx = Ux.e.GetShadersStore(bx);
      if (zx[xx + px + "Shader"]) return void Px(zx[xx + px + "Shader"]);
      if (gx && zx[xx + gx + "Shader"]) return void Px(zx[xx + gx + "Shader"]);
      let kx;
      if (kx = "." === xx[0] || "/" === xx[0] || xx.indexOf("http") > -1 ? xx : Ux.e.GetShadersRepository(bx) + xx, !(Fx = Fx || fx.l)) throw new Error("loadFileInjection is not defined");
      Fx(kx + "." + px.toLowerCase() + ".fx", Px)
    }
    const wx = (xx, px, gx, Zx) => {
      try {
        const Ux = xx.context ? (0, Px.x)(xx.context) : null;
        Ux && (Ux.disableParallelShaderCompile = xx.disableParallelCompilation);
        const bx = xx.existingPipelineContext || px(xx.shaderProcessingContext);
        return bx._name = xx.name, xx.name && Ux && (Ux.cachedPipelines[xx.name] = bx), gx(bx, xx.vertex, xx.fragment, !!xx.createAsRaw, "", "", xx.rebuildRebind, xx.defines, xx.transformFeedbackVaryings, "", (() => {
          Zx(bx, (() => {
            xx.onRenderingStateCompiled?.(bx)
          }))
        })), bx
      } catch (Ux) {
        throw bx.c.Error("Error compiling effect"), Ux
      }
    }
  },
  43973: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx
    });
    var Zx = gx(40693),
      Px = gx(42401),
      Ux = gx(43975),
      bx = gx(43978),
      Fx = gx(44018);
    class fx {
      static get ShadersRepository() {
        return Ux.e.ShadersRepository
      }
      static set ShadersRepository(xx) {
        Ux.e.ShadersRepository = xx
      }
      get Iy() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new Zx.d), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(xx, px, gx) {
        let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ux = arguments.length > 4 ? arguments[4] : void 0,
          Fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          zx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          kx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          sx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          ax = arguments.length > 9 ? arguments[9] : void 0,
          wx = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          Nx = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          lx = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new Zx.d, this.onErrorObservable = new Zx.d, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = xx, this._key = wx;
        const Ix = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let cx;
        if (px.attributes) {
          const xx = px;
          if (this._engine = gx, this._attributesNames = xx.attributes, this._uniformsNames = xx.uniformsNames.concat(xx.samplers), this._samplerList = xx.samplers.slice(), this.defines = xx.defines, this.onError = xx.onError, this.onCompiled = xx.onCompiled, this._fallbacks = xx.fallbacks, this._indexParameters = xx.indexParameters, this._transformFeedbackVaryings = xx.transformFeedbackVaryings || null, this._multiTarget = !!xx.multiTarget, this._shaderLanguage = xx.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!xx.disableParallelShaderCompilation, xx.uniformBuffersNames) {
            this._uniformBuffersNamesList = xx.uniformBuffersNames.slice();
            for (let px = 0; px < xx.uniformBuffersNames.length; px++) this._uniformBuffersNames[xx.uniformBuffersNames[px]] = px
          }
          this._processFinalCode = xx.processFinalCode ?? null, this._processCodeAfterIncludes = xx.processCodeAfterIncludes ?? void 0, lx = xx.extraInitializationsAsync, cx = xx.existingPipelineContext
        } else this._engine = Ux, this.defines = null == Fx ? "" : Fx, this._uniformsNames = gx.concat(Px), this._samplerList = Px ? Px.slice() : [], this._attributesNames = px, this._uniformBuffersNamesList = [], this._shaderLanguage = Nx, this.onError = sx, this.onCompiled = kx, this._indexParameters = ax, this._fallbacks = zx;
        "WEBGL2" === this._engine.shaderPlatformName && (cx = (0, bx.h)(Ix, this._engine._gl) ?? cx), this._attributeLocationByName = {}, this.uniqueId = fx._UniqueIdSeed++, cx ? (this._pipelineContext = cx, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, lx).catch((xx => {
          const px = xx?.message ?? String(xx),
            gx = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${px}`);
          xx && "string" === typeof xx.stack && (gx.stack = `${gx.message}\nCaused by: ${xx.stack}`), this._processCompilationErrors(gx)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.Iy || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        Zx && await Zx(), this._processingContext = gx || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const Px = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: xx ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: Ux.e.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: Ux.e.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          cbx: this._engine.cbx,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, bx.c)(Px, this.name, this._processFinalCode, ((xx, gx) => {
          this._vertexSourceCode = xx, this._fragmentSourceCode = gx, this._prepareEffect(px)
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
        return !!this._engine.Iy || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      uN() {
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
        this.isReady() ? xx(this) : (this.onCompileObservable.add((px => {
          xx(px)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(xx) {
        (0, Fx.c)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (px => {
          this._processCompilationErrors(px, xx)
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
            cbx: this._engine.cbx,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(xx, px, gx, Zx) {
        this._isReady = !1, this._vertexSourceCodeOverride = xx, this._fragmentSourceCodeOverride = px, this.onError = (xx, px) => {
          Zx && Zx(px)
        }, this.onCompiled = () => {
          const xx = this.uN().scenes;
          if (xx)
            for (let px = 0; px < xx.length; px++) xx[px].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(gx)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(xx) {
        if (this._pipelineContext = xx, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let px = 0; px < this._attributesNames.length; px++) {
            const xx = this._attributesNames[px];
            this._attributeLocationByName[xx] = this._attributes[px]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), fx.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = this._pipelineContext;
        this._isReady = !1;
        try {
          const gx = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            Zx = gx ? null : this.defines,
            Px = gx ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            Ux = gx ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            Fx = this._engine;
          this._pipelineContext = (0, bx.f)({
            existingPipelineContext: xx ? px : null,
            vertex: Px,
            fragment: Ux,
            context: "WEBGL2" === Fx.shaderPlatformName || "WEBGL1" === Fx.shaderPlatformName ? Fx._gl : void 0,
            rebuildRebind: (xx, px, gx, Zx) => this._rebuildProgram(xx, px, gx, Zx),
            defines: Zx,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: gx,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: gx => {
              px && !xx && this._engine._deletePipelineContext(px), gx && this._onRenderingStateCompiled(gx)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(px)
        } catch (gx) {
          this._processCompilationErrors(gx, px)
        }
      }
      _getShaderCodeAndErrorLine(xx, px, gx) {
        const Zx = gx ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let Px = null;
        if (px && xx) {
          const Ux = px.match(Zx);
          if (Ux && 2 === Ux.length) {
            const px = parseInt(Ux[1]),
              Zx = xx.split("\n", -1);
            Zx.length >= px && (Px = `Offending line [${px}] in ${gx?"fragment":"vertex"} code: ${Zx[px-1]}`)
          }
        }
        return [xx, Px]
      }
      _processCompilationErrors(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof xx?.stack ? xx.stack : xx?.message ?? String(xx);
        const gx = this._attributesNames,
          Zx = this._fallbacks;
        if (Px.c.Error("Unable to compile effect:"), Px.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), Px.c.Error(`Attributes: ${gx.join(" ")}`), Px.c.Error("Defines:\n" + this.defines), fx.LogShaderCodeOnCompilationError) {
          let xx, px = null,
            gx = null;
          this._pipelineContext?._getVertexShaderCode() && ([xx, px] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), xx && (Px.c.Error("Vertex code:"), Px.c.Error(xx))), this._pipelineContext?._getFragmentShaderCode() && ([xx, gx] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), xx && (Px.c.Error("Fragment code:"), Px.c.Error(xx))), px && Px.c.Error(px), gx && Px.c.Error(gx)
        }
        Px.c.Error("Error: " + this._compilationError);
        const Ux = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        px && (this._pipelineContext = px, this._isReady = !0, Ux()), Zx ? (this._pipelineContext = null, Zx.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, Px.c.Error("Trying next fallback."), this.defines = Zx.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, Ux(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, px || Ux())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(xx, px) {
        this._engine._bindTexture(this._samplers[xx], px, xx)
      }
      setTexture(xx, px) {
        this._engine.setTexture(this._samplers[xx], this._uniforms[xx], px, xx)
      }
      setTextureArray(xx, px) {
        const gx = xx + "Ex";
        if (-1 === this._samplerList.indexOf(gx + "0")) {
          const Zx = this._samplerList.indexOf(xx);
          for (let xx = 1; xx < px.length; xx++) {
            const px = gx + (xx - 1).toString();
            this._samplerList.splice(Zx + xx, 0, px)
          }
          let Px = 0;
          for (const xx of this._samplerList) this._samplers[xx] = Px, Px += 1
        }
        this._engine.setTextureArray(this._samplers[xx], this._uniforms[xx], px, xx)
      }
      bindUniformBuffer(xx, px) {
        const gx = this._uniformBuffersNames[px];
        void 0 === gx || fx._BaseCache[gx] === xx && this._engine._features.useUBOBindingCache || (fx._BaseCache[gx] = xx, this._engine.bindUniformBufferBase(xx, gx, px))
      }
      bindUniformBlock(xx, px) {
        this._engine.bindUniformBlock(this._pipelineContext, xx, px)
      }
      setInt(xx, px) {
        return this._pipelineContext.setInt(xx, px), this
      }
      setInt2(xx, px, gx) {
        return this._pipelineContext.setInt2(xx, px, gx), this
      }
      setInt3(xx, px, gx, Zx) {
        return this._pipelineContext.setInt3(xx, px, gx, Zx), this
      }
      setInt4(xx, px, gx, Zx, Px) {
        return this._pipelineContext.setInt4(xx, px, gx, Zx, Px), this
      }
      setIntArray(xx, px) {
        return this._pipelineContext.setIntArray(xx, px), this
      }
      setIntArray2(xx, px) {
        return this._pipelineContext.setIntArray2(xx, px), this
      }
      setIntArray3(xx, px) {
        return this._pipelineContext.setIntArray3(xx, px), this
      }
      setIntArray4(xx, px) {
        return this._pipelineContext.setIntArray4(xx, px), this
      }
      setUInt(xx, px) {
        return this._pipelineContext.setUInt(xx, px), this
      }
      setUInt2(xx, px, gx) {
        return this._pipelineContext.setUInt2(xx, px, gx), this
      }
      setUInt3(xx, px, gx, Zx) {
        return this._pipelineContext.setUInt3(xx, px, gx, Zx), this
      }
      setUInt4(xx, px, gx, Zx, Px) {
        return this._pipelineContext.setUInt4(xx, px, gx, Zx, Px), this
      }
      setUIntArray(xx, px) {
        return this._pipelineContext.setUIntArray(xx, px), this
      }
      setUIntArray2(xx, px) {
        return this._pipelineContext.setUIntArray2(xx, px), this
      }
      setUIntArray3(xx, px) {
        return this._pipelineContext.setUIntArray3(xx, px), this
      }
      setUIntArray4(xx, px) {
        return this._pipelineContext.setUIntArray4(xx, px), this
      }
      setFloatArray(xx, px) {
        return this._pipelineContext.setArray(xx, px), this
      }
      setFloatArray2(xx, px) {
        return this._pipelineContext.setArray2(xx, px), this
      }
      setFloatArray3(xx, px) {
        return this._pipelineContext.setArray3(xx, px), this
      }
      setFloatArray4(xx, px) {
        return this._pipelineContext.setArray4(xx, px), this
      }
      setArray(xx, px) {
        return this._pipelineContext.setArray(xx, px), this
      }
      setArray2(xx, px) {
        return this._pipelineContext.setArray2(xx, px), this
      }
      setArray3(xx, px) {
        return this._pipelineContext.setArray3(xx, px), this
      }
      setArray4(xx, px) {
        return this._pipelineContext.setArray4(xx, px), this
      }
      setMatrices(xx, px) {
        return this._pipelineContext.setMatrices(xx, px), this
      }
      setMatrix(xx, px) {
        return this._pipelineContext.setMatrix(xx, px), this
      }
      setMatrix3x3(xx, px) {
        return this._pipelineContext.setMatrix3x3(xx, px), this
      }
      setMatrix2x2(xx, px) {
        return this._pipelineContext.setMatrix2x2(xx, px), this
      }
      setFloat(xx, px) {
        return this._pipelineContext.setFloat(xx, px), this
      }
      setBool(xx, px) {
        return this._pipelineContext.setInt(xx, px ? 1 : 0), this
      }
      setVector2(xx, px) {
        return this._pipelineContext.setVector2(xx, px), this
      }
      setFloat2(xx, px, gx) {
        return this._pipelineContext.setFloat2(xx, px, gx), this
      }
      setVector3(xx, px) {
        return this._pipelineContext.setVector3(xx, px), this
      }
      setFloat3(xx, px, gx, Zx) {
        return this._pipelineContext.setFloat3(xx, px, gx, Zx), this
      }
      setVector4(xx, px) {
        return this._pipelineContext.setVector4(xx, px), this
      }
      setQuaternion(xx, px) {
        return this._pipelineContext.setQuaternion(xx, px), this
      }
      setFloat4(xx, px, gx, Zx, Px) {
        return this._pipelineContext.setFloat4(xx, px, gx, Zx, Px), this
      }
      setColor3(xx, px) {
        return this._pipelineContext.setColor3(xx, px), this
      }
      setColor4(xx, px, gx) {
        return this._pipelineContext.setColor4(xx, px, gx), this
      }
      setDirectColor4(xx, px) {
        return this._pipelineContext.setDirectColor4(xx, px), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (fx.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, bx.i)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        px && (Ux.e.GetShadersStore(Zx)[`${xx}PixelShader`] = px), gx && (Ux.e.GetShadersStore(Zx)[`${xx}VertexShader`] = gx)
      }
      static ResetCache() {
        fx._BaseCache = {}
      }
    }
    fx.LogShaderCodeOnCompilationError = !0, fx.PersistentMode = !1, fx.AutomaticallyClearCodeCache = !1, fx._UniqueIdSeed = 0, fx._BaseCache = {}, fx.ShadersStore = Ux.e.ShadersStore, fx.IncludesShadersStore = Ux.e.IncludesShadersStore
  },
  44264: (xx, px, gx) => {
    gx.d(px, {
      c: () => kx,
      d: () => nx,
      h: () => hx
    });
    var Zx = gx(43973),
      Px = gx(40666),
      Ux = gx(40703),
      bx = gx(44252);
    const Fx = new Px.b,
      fx = new Px.b,
      zx = new Px.b,
      kx = {
        pG: () => {},
        eyeAtCamera: !0
      };

    function sx(xx, px, gx) {
      const Zx = gx.dbx(),
        Px = px.dbx();
      for (let Ux = 0; Ux < 16; Ux++) Zx[Ux] = Px[Ux];
      return Zx[12] -= xx.x, Zx[13] -= xx.y, Zx[14] -= xx.z, gx.markAsUpdated(), gx
    }

    function ax(xx, px, gx) {
      return (0, Ux.k)(px, fx), sx(xx, fx, zx), (0, Ux.k)(zx, gx), gx
    }

    function wx(xx, px, gx) {
      if (!kx.eyeAtCamera) return ax(xx, px, gx);
      const Zx = gx.dbx(),
        Px = px.dbx();
      for (let Ux = 0; Ux < 16; Ux++) Zx[Ux] = Px[Ux];
      return Zx[12] = 0, Zx[13] = 0, Zx[14] = 0, gx.markAsUpdated(), gx
    }

    function Nx(xx, px, gx, Zx) {
      return (0, Ux.q)(wx(xx, px, Zx), gx, Zx), Zx
    }

    function lx(xx, px, gx, Zx) {
      return (0, Ux.k)(gx, fx), (0, Ux.q)(px, fx, zx), sx(xx, zx, fx), wx(xx, gx, zx), (0, Ux.q)(fx, zx, Zx), Zx
    }

    function Ix(xx, px, gx, Zx, Px, bx) {
      return (0, Ux.k)(gx, fx), (0, Ux.q)(px, fx, zx), sx(xx, zx, fx), Nx(xx, Zx, Px, zx), (0, Ux.q)(fx, zx, bx), bx
    }

    function cx(xx, px) {
      const gx = kx.pG();
      if (!gx || Fx === px) return px;
      Fx.updateFlag = px.updateFlag;
      const Zx = gx.floatingOriginOffset;
      switch (xx) {
        case "world":
          return sx(Zx, px, Fx);
        case "view":
          return wx(Zx, px, Fx);
        case "worldView":
          return lx(Zx, px, gx.getViewMatrix(), Fx);
        case "viewProjection":
          return Nx(Zx, gx.getViewMatrix(), gx.getProjectionMatrix(), Fx);
        case "worldViewProjection":
          return Ix(Zx, px, gx.getTransformMatrix(), gx.getViewMatrix(), gx.getProjectionMatrix(), Fx);
        default:
          if (xx.startsWith("u_")) {
            const Px = xx.toLowerCase();
            if (Px.startsWith("u_worldviewprojection")) return Ix(Zx, px, gx.getTransformMatrix(), gx.getViewMatrix(), gx.getProjectionMatrix(), Fx);
            if (Px.startsWith("u_viewprojection")) return Nx(Zx, gx.getViewMatrix(), gx.getProjectionMatrix(), Fx);
            if (Px.startsWith("u_worldview")) return lx(Zx, px, gx.getViewMatrix(), Fx);
            if (Px.startsWith("u_world")) return sx(Zx, px, Fx);
            if (Px.startsWith("u_view")) return wx(Zx, px, Fx)
          }
          return px
      }
    }
    const vx = bx.b,
      dx = Zx.e,
      Yx = vx.prototype._updateMatrixForUniform,
      qx = Zx.e.prototype.setMatrix;

    function hx() {
      Zx.e.prototype.setMatrix = qx, dx._setMatrixOverride = void 0, vx.prototype._updateMatrixForUniform = Yx, vx.prototype._updateMatrixForUniformOverride = void 0
    }

    function nx() {
      dx.prototype._setMatrixOverride = qx, dx.prototype.setMatrix = function(xx, px) {
        return this._setMatrixOverride(xx, cx(xx, px)), this
      }, vx.prototype._updateMatrixForUniformOverride = Yx, vx.prototype._updateMatrixForUniform = function(xx, px) {
        this._updateMatrixForUniformOverride(xx, cx(xx, px))
      }
    }
  },
  44243: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      e: () => Px
    });
    var Zx = gx(44238);

    function Px(xx, px) {
      px.WHITEBALANCE && xx.push("whiteBalanceMatrix"), px.EXPOSURE && xx.push("exposureLinear"), px.CONTRAST && xx.push("contrast"), px.COLORGRADING && xx.push("colorTransformSettings"), (px.VIGNETTE || px.DITHER) && xx.push("vInverseScreenSize"), px.VIGNETTE && (xx.push("vignetteSettings1"), xx.push("vignetteSettings2")), px.COLORCURVES && (0, Zx.d)(xx), px.DITHER && xx.push("ditherIntensity")
    }

    function Ux(xx, px) {
      px.COLORGRADING && xx.push("txColorTransform")
    }
  },
  44231: (xx, px, gx) => {
    gx.d(px, {
      d: () => Hx,
      g: () => Xx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(40693),
      bx = gx(40779),
      Fx = gx(40700),
      fx = gx(40666);
    const zx = [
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
      kx = 1e6 / zx[zx.length - 1][0],
      sx = 150;

    function ax(xx, px) {
      const gx = Number.isNaN(xx) ? kx : Math.max(xx, kx),
        Zx = (0, Fx.Clamp)(1e6 / gx, zx[0][0], zx[zx.length - 1][0]);
      let Px = 0,
        Ux = zx.length - 1;
      for (; Ux - Px > 1;) {
        const xx = Px + Ux >> 1;
        zx[xx][0] <= Zx ? Px = xx : Ux = xx
      }
      const bx = Px,
        [ax, wx, Nx, lx] = zx[bx],
        [Ix, cx, vx, dx] = zx[bx + 1],
        Yx = (Zx - ax) / (Ix - ax),
        qx = fx.m.Lerp(new fx.m(wx, Nx), new fx.m(cx, vx), Yx),
        hx = fx.m.Normalize(new fx.m(1, lx)),
        nx = fx.m.Normalize(new fx.m(1, dx)),
        ox = fx.m.Normalize(fx.m.Lerp(hx, nx, Yx)),
        Lx = (0, Fx.Clamp)(px, -150, sx);
      qx.wzx(ox.scale(Lx / 3e3));
      const Tx = 2 * qx.x - 8 * qx.y + 4,
        Cx = 3 * qx.x / Tx,
        Hx = 2 * qx.y / Tx;
      return new fx.o(Cx / Hx, 1, (1 - Cx - Hx) / Hx)
    }
    const wx = fx.b.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      Nx = fx.b.Invert(wx);

    function lx(xx, px) {
      const gx = px > 0 ? xx / px : 10;
      return (0, Fx.Clamp)(gx, .1, 10)
    }

    function Ix(xx, px) {
      const gx = fx.o.TransformNormal(xx, wx),
        Zx = fx.o.TransformNormal(px, wx),
        Px = fx.b.FromArray([lx(Zx.x, gx.x), 0, 0, 0, 0, lx(Zx.y, gx.y), 0, 0, 0, 0, lx(Zx.z, gx.z), 0, 0, 0, 0, 1]);
      return wx.multiply(Px).multiply(Nx)
    }
    const cx = new fx.o(.95047, 1, 1.08883),
      vx = fx.b.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Ix(cx, ax(6500, 0))),
      dx = fx.b.Invert(vx),
      Yx = fx.o.TransformNormal(new fx.o(1, 1, 1), vx);
    var qx = gx(44143),
      hx = gx(44238);
    let nx = (() => {
      var xx;
      let px, gx, Ux, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix = [],
        cx = [],
        vx = [],
        dx = [],
        Yx = [],
        nx = [],
        ox = [],
        Lx = [],
        Tx = [],
        Cx = [],
        Hx = [],
        Bx = [],
        ex = [],
        Xx = [],
        yx = [],
        Dx = [],
        Jx = [],
        Qx = [],
        Kx = [],
        Wx = [],
        tx = [],
        Ox = [],
        Vx = [],
        Mx = [];
      return xx = class {
        constructor() {
          this._dirty = !0, this._tempColor = new bx.c(0, 0, 0, 0), this._globalCurve = new bx.c(0, 0, 0, 0), this._highlightsCurve = new bx.c(0, 0, 0, 0), this._midtonesCurve = new bx.c(0, 0, 0, 0), this._shadowsCurve = new bx.c(0, 0, 0, 0), this._positiveCurve = new bx.c(0, 0, 0, 0), this._negativeCurve = new bx.c(0, 0, 0, 0), this._globalHue = (0, Zx.l)(this, Ix, 30), this._globalDensity = ((0, Zx.l)(this, cx), (0, Zx.l)(this, vx, 0)), this._globalSaturation = ((0, Zx.l)(this, dx), (0, Zx.l)(this, Yx, 0)), this._globalExposure = ((0, Zx.l)(this, nx), (0, Zx.l)(this, ox, 0)), this._highlightsHue = ((0, Zx.l)(this, Lx), (0, Zx.l)(this, Tx, 30)), this._highlightsDensity = ((0, Zx.l)(this, Cx), (0, Zx.l)(this, Hx, 0)), this._highlightsSaturation = ((0, Zx.l)(this, Bx), (0, Zx.l)(this, ex, 0)), this._highlightsExposure = ((0, Zx.l)(this, Xx), (0, Zx.l)(this, yx, 0)), this._midtonesHue = ((0, Zx.l)(this, Dx), (0, Zx.l)(this, Jx, 30)), this._midtonesDensity = ((0, Zx.l)(this, Qx), (0, Zx.l)(this, Kx, 0)), this._midtonesSaturation = ((0, Zx.l)(this, Wx), (0, Zx.l)(this, tx, 0)), this._midtonesExposure = ((0, Zx.l)(this, Ox), (0, Zx.l)(this, Vx, 0)), this._shadowsHue = ((0, Zx.l)(this, Mx), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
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
        _getColorGradingDataToRef(px, gx, Zx, Px, Ux) {
          null != px && (px = xx._Clamp(px, 0, 360), gx = xx._Clamp(gx, -100, 100), Zx = xx._Clamp(Zx, -100, 100), Px = xx._Clamp(Px, -100, 100), gx = xx._ApplyColorGradingSliderNonlinear(gx), gx *= .5, Px = xx._ApplyColorGradingSliderNonlinear(Px), gx < 0 && (gx *= -1, px = (px + 180) % 360), xx._FromHSBToRef(px, gx, 50 + .25 * Px, Ux), Ux.scaleToRef(2, Ux), Ux.a = 1 + .01 * Zx)
        }
        static _ApplyColorGradingSliderNonlinear(xx) {
          xx /= 100;
          let px = Math.abs(xx);
          return px = Math.pow(px, 2), xx < 0 && (px *= -1), px *= 100, px
        }
        static _FromHSBToRef(px, gx, Zx, Px) {
          let Ux = xx._Clamp(px, 0, 360);
          const bx = xx._Clamp(gx / 100, 0, 1),
            Fx = xx._Clamp(Zx / 100, 0, 1);
          if (0 === bx) Px.r = Fx, Px.g = Fx, Px.b = Fx;
          else {
            Ux /= 60;
            const xx = Math.floor(Ux),
              px = Ux - xx,
              gx = Fx * (1 - bx),
              Zx = Fx * (1 - bx * px),
              fx = Fx * (1 - bx * (1 - px));
            switch (xx) {
              case 0:
                Px.r = Fx, Px.g = fx, Px.b = gx;
                break;
              case 1:
                Px.r = Zx, Px.g = Fx, Px.b = gx;
                break;
              case 2:
                Px.r = gx, Px.g = Fx, Px.b = fx;
                break;
              case 3:
                Px.r = gx, Px.g = Zx, Px.b = Fx;
                break;
              case 4:
                Px.r = fx, Px.g = gx, Px.b = Fx;
                break;
              default:
                Px.r = Fx, Px.g = gx, Px.b = Zx
            }
          }
          Px.a = 1
        }
        static _Clamp(xx, px, gx) {
          return Math.min(Math.max(xx, px), gx)
        }
        clone() {
          return qx.e.Clone((() => new xx), this)
        }
        serialize() {
          return qx.e.Serialize(this)
        }
        _bind(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), xx && (xx.setFloat4(px, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), xx.setFloat4(gx, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), xx.setFloat4(Zx, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const bx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [(0, Px.L)()], gx = [(0, Px.L)()], Ux = [(0, Px.L)()], Fx = [(0, Px.L)()], fx = [(0, Px.L)()], zx = [(0, Px.L)()], kx = [(0, Px.L)()], sx = [(0, Px.L)()], ax = [(0, Px.L)()], wx = [(0, Px.L)()], Nx = [(0, Px.L)()], lx = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: xx => "_globalHue" in xx,
            get: xx => xx._globalHue,
            set: (xx, px) => {
              xx._globalHue = px
            }
          },
          metadata: bx
        }, Ix, cx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "_globalDensity" in xx,
            get: xx => xx._globalDensity,
            set: (xx, px) => {
              xx._globalDensity = px
            }
          },
          metadata: bx
        }, vx, dx), (0, Zx.h)(null, null, Ux, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: xx => "_globalSaturation" in xx,
            get: xx => xx._globalSaturation,
            set: (xx, px) => {
              xx._globalSaturation = px
            }
          },
          metadata: bx
        }, Yx, nx), (0, Zx.h)(null, null, Fx, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: xx => "_globalExposure" in xx,
            get: xx => xx._globalExposure,
            set: (xx, px) => {
              xx._globalExposure = px
            }
          },
          metadata: bx
        }, ox, Lx), (0, Zx.h)(null, null, fx, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: xx => "_highlightsHue" in xx,
            get: xx => xx._highlightsHue,
            set: (xx, px) => {
              xx._highlightsHue = px
            }
          },
          metadata: bx
        }, Tx, Cx), (0, Zx.h)(null, null, zx, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "_highlightsDensity" in xx,
            get: xx => xx._highlightsDensity,
            set: (xx, px) => {
              xx._highlightsDensity = px
            }
          },
          metadata: bx
        }, Hx, Bx), (0, Zx.h)(null, null, kx, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: xx => "_highlightsSaturation" in xx,
            get: xx => xx._highlightsSaturation,
            set: (xx, px) => {
              xx._highlightsSaturation = px
            }
          },
          metadata: bx
        }, ex, Xx), (0, Zx.h)(null, null, sx, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: xx => "_highlightsExposure" in xx,
            get: xx => xx._highlightsExposure,
            set: (xx, px) => {
              xx._highlightsExposure = px
            }
          },
          metadata: bx
        }, yx, Dx), (0, Zx.h)(null, null, ax, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: xx => "_midtonesHue" in xx,
            get: xx => xx._midtonesHue,
            set: (xx, px) => {
              xx._midtonesHue = px
            }
          },
          metadata: bx
        }, Jx, Qx), (0, Zx.h)(null, null, wx, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: xx => "_midtonesDensity" in xx,
            get: xx => xx._midtonesDensity,
            set: (xx, px) => {
              xx._midtonesDensity = px
            }
          },
          metadata: bx
        }, Kx, Wx), (0, Zx.h)(null, null, Nx, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: xx => "_midtonesSaturation" in xx,
            get: xx => xx._midtonesSaturation,
            set: (xx, px) => {
              xx._midtonesSaturation = px
            }
          },
          metadata: bx
        }, tx, Ox), (0, Zx.h)(null, null, lx, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: xx => "_midtonesExposure" in xx,
            get: xx => xx._midtonesExposure,
            set: (xx, px) => {
              xx._midtonesExposure = px
            }
          },
          metadata: bx
        }, Vx, Mx), bx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bx
        })
      })(), xx.PrepareUniforms = hx.d, xx
    })();

    function ox(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      xx._bind(px, gx, Zx, Px)
    }
    var Lx = gx(44051),
      Tx = gx(44243),
      Cx = gx(40711);
    let Hx = (() => {
        var xx;
        let px, gx, zx, wx, Nx, lx, cx, hx, Cx, Hx, Bx, ex, Xx, yx, Dx, Jx, Qx, Kx, Wx, tx, Ox, Vx, Mx, Gx, Sx, ux, ix, rx, mx = [],
          Ex = [],
          jx = [],
          Rx = [],
          Ax = [],
          xp = [],
          pp = [],
          gp = [],
          Zp = [],
          Pp = [],
          Up = [],
          bp = [],
          Fp = [],
          fp = [],
          zp = [],
          kp = [],
          sp = [],
          ap = [],
          wp = [],
          Np = [],
          lp = [],
          Ip = [],
          cp = [],
          vp = [],
          dp = [],
          Yp = [],
          qp = [],
          hp = [],
          np = [],
          op = [],
          Lp = [],
          Tp = [],
          Cp = [],
          Hp = [],
          Bp = [],
          ep = [],
          Xp = [],
          yp = [],
          Dp = [],
          Jp = [],
          Qp = [],
          Kp = [],
          Wp = [],
          tp = [],
          Op = [],
          Vp = [],
          Mp = [],
          Gp = [],
          Sp = [],
          ip = [],
          rp = [],
          mp = [],
          Ep = [],
          jp = [],
          Rp = [],
          Ap = [];
        return xx = class {
          constructor() {
            this.colorCurves = (0, Zx.l)(this, mx, new nx), this._colorCurvesEnabled = ((0, Zx.l)(this, Ex), (0, Zx.l)(this, jx, !1)), this._colorGradingTexture = ((0, Zx.l)(this, Rx), (0, Zx.l)(this, Ax, void 0)), this._colorGradingEnabled = ((0, Zx.l)(this, xp), (0, Zx.l)(this, pp, !1)), this._colorGradingWithGreenDepth = ((0, Zx.l)(this, gp), (0, Zx.l)(this, Zp, !0)), this._colorGradingBGR = ((0, Zx.l)(this, Pp), (0, Zx.l)(this, Up, !0)), this._exposure = ((0, Zx.l)(this, bp), (0, Zx.l)(this, Fp, 1)), this._toneMappingEnabled = ((0, Zx.l)(this, fp), (0, Zx.l)(this, zp, !1)), this._toneMappingType = ((0, Zx.l)(this, kp), (0, Zx.l)(this, sp, xx.TONEMAPPING_STANDARD)), this._contrast = ((0, Zx.l)(this, ap), (0, Zx.l)(this, wp, 1)), this._whiteBalanceEnabled = ((0, Zx.l)(this, Np), (0, Zx.l)(this, lp, !1)), this._temperature = ((0, Zx.l)(this, Ip), (0, Zx.l)(this, cp, 6500)), this._tint = ((0, Zx.l)(this, vp), (0, Zx.l)(this, dp, 0)), this._whiteBalanceMatrix = ((0, Zx.l)(this, Yp), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, Zx.l)(this, qp, 0), this.vignetteCenterX = ((0, Zx.l)(this, hp), (0, Zx.l)(this, np, 0)), this.vignetteCenterY = ((0, Zx.l)(this, op), (0, Zx.l)(this, Lp, 0)), this.vignetteWeight = ((0, Zx.l)(this, Tp), (0, Zx.l)(this, Cp, 1.5)), this.vignetteColor = ((0, Zx.l)(this, Hp), (0, Zx.l)(this, Bp, new bx.c(0, 0, 0, 0))), this.vignetteCameraFov = ((0, Zx.l)(this, ep), (0, Zx.l)(this, Xp, .5)), this._vignetteBlendMode = ((0, Zx.l)(this, yp), (0, Zx.l)(this, Dp, xx.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, Zx.l)(this, Jp), (0, Zx.l)(this, Qp, !1)), this._ditheringEnabled = ((0, Zx.l)(this, Kp), (0, Zx.l)(this, Wp, !1)), this._ditheringIntensity = ((0, Zx.l)(this, tp), (0, Zx.l)(this, Op, 1 / 255)), this._skipFinalColorClamp = ((0, Zx.l)(this, Vp), (0, Zx.l)(this, Mp, !1)), this._applyByPostProcess = ((0, Zx.l)(this, Gp), (0, Zx.l)(this, Sp, !1)), this._isEnabled = ((0, Zx.l)(this, ip), (0, Zx.l)(this, rp, !0)), this.outputTextureWidth = ((0, Zx.l)(this, mp), (0, Zx.l)(this, Ep, 0)), this.outputTextureHeight = ((0, Zx.l)(this, jp), (0, Zx.l)(this, Rp, 0)), this.onUpdateParameters = ((0, Zx.l)(this, Ap), new Ux.d)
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
            xx = Number.isNaN(xx) ? kx : Math.max(xx, kx), this._temperature !== xx && (this._temperature = xx, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(xx) {
            xx = (0, Fx.Clamp)(xx, -150, sx), this._tint !== xx && (this._tint = xx, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(xx, px) {
              const gx = Ix(ax(xx, px), Yx),
                Zx = vx.multiply(gx).multiply(dx);
              return fx.b.GetAsMatrix3x3(Zx)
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
          prepareDefines(px) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return px.WHITEBALANCE = !1, px.VIGNETTE = !1, px.TONEMAPPING = 0, px.CONTRAST = !1, px.EXPOSURE = !1, px.COLORCURVES = !1, px.COLORGRADING = !1, px.COLORGRADING3D = !1, px.DITHER = !1, px.IMAGEPROCESSING = !1, px.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(px.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (px.WHITEBALANCE = this._whiteBalanceEnabled, px.VIGNETTE = this.vignetteEnabled, px.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === xx._VIGNETTEMODE_MULTIPLY, px.VIGNETTEBLENDMODEOPAQUE = !px.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case xx.TONEMAPPING_KHR_PBR_NEUTRAL:
                px.TONEMAPPING = 3;
                break;
              case xx.TONEMAPPING_ACES:
                px.TONEMAPPING = 2;
                break;
              default:
                px.TONEMAPPING = 1
            } else px.TONEMAPPING = 0;
            px.CONTRAST = 1 !== this.contrast, px.EXPOSURE = 1 !== this.exposure, px.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, px.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, px.COLORGRADING ? px.COLORGRADING3D = this.colorGradingTexture.is3D : px.COLORGRADING3D = !1, px.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, px.SAMPLER3DBGRMAP = this.colorGradingBGR, px.DITHER = this._ditheringEnabled, px.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, px.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, px.IMAGEPROCESSING = px.WHITEBALANCE || px.VIGNETTE || !!px.TONEMAPPING || px.CONTRAST || px.EXPOSURE || px.COLORCURVES || px.COLORGRADING || px.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(xx, px) {
            if (this._whiteBalanceEnabled && xx.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && ox(this.colorCurves, xx), this._vignetteEnabled || this._ditheringEnabled) {
              const gx = 1 / (this.outputTextureWidth || xx.uN().getRenderWidth()),
                Zx = 1 / (this.outputTextureHeight || xx.uN().getRenderHeight());
              if (xx.setFloat2("vInverseScreenSize", gx, Zx), this._ditheringEnabled && xx.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const Px = null != px ? px : Zx / gx;
                let Ux = Math.tan(.5 * this.vignetteCameraFov),
                  bx = Ux * Px;
                const Fx = Math.sqrt(bx * Ux);
                bx = (0, Lx.k)(bx, Fx, this.vignetteStretch), Ux = (0, Lx.k)(Ux, Fx, this.vignetteStretch), xx.setFloat4("vignetteSettings1", bx, Ux, -bx * this.vignetteCenterX, -Ux * this.vignetteCenterY);
                const fx = -2 * this.vignetteWeight;
                xx.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, fx)
              }
            }
            if (xx.setFloat("exposureLinear", this.exposure), xx.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              xx.setTexture("txColorTransform", this.colorGradingTexture);
              const px = this.colorGradingTexture.getSize().height;
              xx.setFloat4("colorTransformSettings", (px - 1) / px, .5 / px, px, this.colorGradingTexture.level)
            }
          }
          clone() {
            return qx.e.Clone((() => new xx), this)
          }
          serialize() {
            return qx.e.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          px = [(0, Px.m)()], gx = [(0, Px.L)()], zx = [(0, Px.C)("colorGradingTexture")], wx = [(0, Px.L)()], Nx = [(0, Px.L)()], lx = [(0, Px.L)()], cx = [(0, Px.L)()], hx = [(0, Px.L)()], Cx = [(0, Px.L)()], Hx = [(0, Px.L)()], Bx = [(0, Px.L)()], ex = [(0, Px.L)()], Xx = [(0, Px.L)()], yx = [(0, Px.L)()], Dx = [(0, Px.L)()], Jx = [(0, Px.L)()], Qx = [(0, Px.L)()], Kx = [(0, Px.q)()], Wx = [(0, Px.L)()], tx = [(0, Px.L)()], Ox = [(0, Px.L)()], Vx = [(0, Px.L)()], Mx = [(0, Px.L)()], Gx = [(0, Px.L)()], Sx = [(0, Px.L)()], ux = [(0, Px.L)()], ix = [(0, Px.L)()], rx = [(0, Px.L)()], (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: xx => "colorCurves" in xx,
              get: xx => xx.colorCurves,
              set: (xx, px) => {
                xx.colorCurves = px
              }
            },
            metadata: Ux
          }, mx, Ex), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_colorCurvesEnabled" in xx,
              get: xx => xx._colorCurvesEnabled,
              set: (xx, px) => {
                xx._colorCurvesEnabled = px
              }
            },
            metadata: Ux
          }, jx, Rx), (0, Zx.h)(null, null, zx, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: xx => "_colorGradingTexture" in xx,
              get: xx => xx._colorGradingTexture,
              set: (xx, px) => {
                xx._colorGradingTexture = px
              }
            },
            metadata: Ux
          }, Ax, xp), (0, Zx.h)(null, null, wx, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_colorGradingEnabled" in xx,
              get: xx => xx._colorGradingEnabled,
              set: (xx, px) => {
                xx._colorGradingEnabled = px
              }
            },
            metadata: Ux
          }, pp, gp), (0, Zx.h)(null, null, Nx, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: xx => "_colorGradingWithGreenDepth" in xx,
              get: xx => xx._colorGradingWithGreenDepth,
              set: (xx, px) => {
                xx._colorGradingWithGreenDepth = px
              }
            },
            metadata: Ux
          }, Zp, Pp), (0, Zx.h)(null, null, lx, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: xx => "_colorGradingBGR" in xx,
              get: xx => xx._colorGradingBGR,
              set: (xx, px) => {
                xx._colorGradingBGR = px
              }
            },
            metadata: Ux
          }, Up, bp), (0, Zx.h)(null, null, cx, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: xx => "_exposure" in xx,
              get: xx => xx._exposure,
              set: (xx, px) => {
                xx._exposure = px
              }
            },
            metadata: Ux
          }, Fp, fp), (0, Zx.h)(null, null, hx, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_toneMappingEnabled" in xx,
              get: xx => xx._toneMappingEnabled,
              set: (xx, px) => {
                xx._toneMappingEnabled = px
              }
            },
            metadata: Ux
          }, zp, kp), (0, Zx.h)(null, null, Cx, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: xx => "_toneMappingType" in xx,
              get: xx => xx._toneMappingType,
              set: (xx, px) => {
                xx._toneMappingType = px
              }
            },
            metadata: Ux
          }, sp, ap), (0, Zx.h)(null, null, Hx, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: xx => "_contrast" in xx,
              get: xx => xx._contrast,
              set: (xx, px) => {
                xx._contrast = px
              }
            },
            metadata: Ux
          }, wp, Np), (0, Zx.h)(null, null, Bx, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_whiteBalanceEnabled" in xx,
              get: xx => xx._whiteBalanceEnabled,
              set: (xx, px) => {
                xx._whiteBalanceEnabled = px
              }
            },
            metadata: Ux
          }, lp, Ip), (0, Zx.h)(null, null, ex, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: xx => "_temperature" in xx,
              get: xx => xx._temperature,
              set: (xx, px) => {
                xx._temperature = px
              }
            },
            metadata: Ux
          }, cp, vp), (0, Zx.h)(null, null, Xx, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: xx => "_tint" in xx,
              get: xx => xx._tint,
              set: (xx, px) => {
                xx._tint = px
              }
            },
            metadata: Ux
          }, dp, Yp), (0, Zx.h)(null, null, yx, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteStretch" in xx,
              get: xx => xx.vignetteStretch,
              set: (xx, px) => {
                xx.vignetteStretch = px
              }
            },
            metadata: Ux
          }, qp, hp), (0, Zx.h)(null, null, Dx, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteCenterX" in xx,
              get: xx => xx.vignetteCenterX,
              set: (xx, px) => {
                xx.vignetteCenterX = px
              }
            },
            metadata: Ux
          }, np, op), (0, Zx.h)(null, null, Jx, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteCenterY" in xx,
              get: xx => xx.vignetteCenterY,
              set: (xx, px) => {
                xx.vignetteCenterY = px
              }
            },
            metadata: Ux
          }, Lp, Tp), (0, Zx.h)(null, null, Qx, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteWeight" in xx,
              get: xx => xx.vignetteWeight,
              set: (xx, px) => {
                xx.vignetteWeight = px
              }
            },
            metadata: Ux
          }, Cp, Hp), (0, Zx.h)(null, null, Kx, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteColor" in xx,
              get: xx => xx.vignetteColor,
              set: (xx, px) => {
                xx.vignetteColor = px
              }
            },
            metadata: Ux
          }, Bp, ep), (0, Zx.h)(null, null, Wx, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: xx => "vignetteCameraFov" in xx,
              get: xx => xx.vignetteCameraFov,
              set: (xx, px) => {
                xx.vignetteCameraFov = px
              }
            },
            metadata: Ux
          }, Xp, yp), (0, Zx.h)(null, null, tx, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: xx => "_vignetteBlendMode" in xx,
              get: xx => xx._vignetteBlendMode,
              set: (xx, px) => {
                xx._vignetteBlendMode = px
              }
            },
            metadata: Ux
          }, Dp, Jp), (0, Zx.h)(null, null, Ox, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_vignetteEnabled" in xx,
              get: xx => xx._vignetteEnabled,
              set: (xx, px) => {
                xx._vignetteEnabled = px
              }
            },
            metadata: Ux
          }, Qp, Kp), (0, Zx.h)(null, null, Vx, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_ditheringEnabled" in xx,
              get: xx => xx._ditheringEnabled,
              set: (xx, px) => {
                xx._ditheringEnabled = px
              }
            },
            metadata: Ux
          }, Wp, tp), (0, Zx.h)(null, null, Mx, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: xx => "_ditheringIntensity" in xx,
              get: xx => xx._ditheringIntensity,
              set: (xx, px) => {
                xx._ditheringIntensity = px
              }
            },
            metadata: Ux
          }, Op, Vp), (0, Zx.h)(null, null, Gx, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: xx => "_skipFinalColorClamp" in xx,
              get: xx => xx._skipFinalColorClamp,
              set: (xx, px) => {
                xx._skipFinalColorClamp = px
              }
            },
            metadata: Ux
          }, Mp, Gp), (0, Zx.h)(null, null, Sx, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: xx => "_applyByPostProcess" in xx,
              get: xx => xx._applyByPostProcess,
              set: (xx, px) => {
                xx._applyByPostProcess = px
              }
            },
            metadata: Ux
          }, Sp, ip), (0, Zx.h)(null, null, ux, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: xx => "_isEnabled" in xx,
              get: xx => xx._isEnabled,
              set: (xx, px) => {
                xx._isEnabled = px
              }
            },
            metadata: Ux
          }, rp, mp), (0, Zx.h)(null, null, ix, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: xx => "outputTextureWidth" in xx,
              get: xx => xx.outputTextureWidth,
              set: (xx, px) => {
                xx.outputTextureWidth = px
              }
            },
            metadata: Ux
          }, Ep, jp), (0, Zx.h)(null, null, rx, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: xx => "outputTextureHeight" in xx,
              get: xx => xx.outputTextureHeight,
              set: (xx, px) => {
                xx.outputTextureHeight = px
              }
            },
            metadata: Ux
          }, Rp, Ap), Ux && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ux
          })
        })(), xx.TONEMAPPING_STANDARD = 0, xx.TONEMAPPING_ACES = 1, xx.TONEMAPPING_KHR_PBR_NEUTRAL = 2, xx.PrepareUniforms = Tx.e, xx.PrepareSamplers = Tx.d, xx._VIGNETTEMODE_MULTIPLY = 0, xx._VIGNETTEMODE_OPAQUE = 1, xx
      })(),
      Bx = !1;

    function ex(xx) {
      const px = qx.e.Parse((() => new Hx), xx, null, null);
      return void 0 !== xx.vignetteCentreX && (px.vignetteCenterX = xx.vignetteCentreX), void 0 !== xx.vignetteCentreY && (px.vignetteCenterY = xx.vignetteCentreY), px
    }

    function Xx() {
      Bx || (Bx = !0, Hx.Parse = ex, qx.e._ImageProcessingConfigurationParser = ex, (0, Cx.f)("BABYLON.ImageProcessingConfiguration", Hx))
    }
  },
  44252: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(42401),
      Px = gx(44214);
    class Ux {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 ? arguments[3] : void 0,
          Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ux = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = xx, this._noUBO = !xx.supportsUniformBuffers || Px, this._dynamic = gx, this._name = Zx ?? "no-name", this._data = px || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === Ux && this._engine._features.trackUbosInFrame || !0 === Ux) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.Dgx = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.Dgx = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
        let px;
        if (px = xx <= 2 ? xx : 4, this._uniformLocationPointer % px !== 0) {
          const xx = this._uniformLocationPointer;
          this._uniformLocationPointer += px - this._uniformLocationPointer % px;
          const gx = this._uniformLocationPointer - xx;
          for (let px = 0; px < gx; px++) this._data.push(0)
        }
      }
      addUniform(xx, px) {
        let gx, Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (Zx > 0 && "number" === typeof px && (this._uniformArraySizes[xx] = {
            strideSize: px,
            arraySize: Zx
          }), void 0 === this._uniformLocations[xx] && (this._uniformNames.push(xx), !this._noUBO)) {
          if (Zx > 0) {
            if (px instanceof Array) throw "addUniform should not be use with Array in UBO: " + xx;
            if (this._fillAlignment(4), 16 == px) px *= Zx;
            else {
              px = px * Zx + (4 - px) * Zx
            }
            gx = [];
            for (let xx = 0; xx < px; xx++) gx.push(0)
          } else {
            if (px instanceof Array) gx = px, px = gx.length;
            else {
              gx = [];
              for (let xx = 0; xx < px; xx++) gx.push(0)
            }
            this._fillAlignment(px)
          }
          this._uniformSizes[xx] = px, this._uniformLocations[xx] = this._uniformLocationPointer, this._uniformLocationPointer += px;
          for (let xx = 0; xx < px; xx++) this._data.push(gx[xx]);
          this._needSync = !0
        }
      }
      addMatrix(xx, px) {
        this.addUniform(xx, Array.prototype.slice.call(px.dbx()))
      }
      addFloat2(xx, px, gx) {
        const Zx = [px, gx];
        this.addUniform(xx, Zx)
      }
      addFloat3(xx, px, gx, Zx) {
        const Px = [px, gx, Zx];
        this.addUniform(xx, Px)
      }
      addColor3(xx, px) {
        const gx = [px.r, px.g, px.b];
        this.addUniform(xx, gx)
      }
      addColor4(xx, px, gx) {
        const Zx = [px.r, px.g, px.b, gx];
        this.addUniform(xx, Zx)
      }
      addVector3(xx, px) {
        const gx = [px.x, px.y, px.z];
        this.addUniform(xx, gx)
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
        let px = 0;
        for (const gx in this._uniformLocations)
          if (xx.push(gx), 10 === ++px) break;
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
      _buffersEqual(xx, px) {
        for (let gx = 0; gx < xx.length; ++gx)
          if (xx[gx] !== px[gx]) return !1;
        return !0
      }
      _copyBuffer(xx, px) {
        for (let gx = 0; gx < xx.length; ++gx) px[gx] = xx[gx]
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
        let px = this._slotByOwner.get(xx);
        if (void 0 === px && (px = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(xx, px), this._ownerCount++, xx._uniformBuffersWithOwnedSlot || (xx._uniformBuffersWithOwnedSlot = []), xx._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(px, xx._uniformBuffersWithOwnedSlot)), this._slotGeneration[px] === this._dataGeneration) return this._bufferIndex = px, this._buffer = this._buffers[px][0], this.bindUniformBuffer(), this._slotFrameId[px] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const gx = this._buffers[px][1];
        this._slotFrameId[px] === this._currentFrameId && gx && !this._buffersEqual(this._bufferData, gx) && (px = this._takeFreeSlot(!1)), this._bufferIndex = px, this._buffer = this._buffers[px][0], this.bindUniformBuffer();
        const Zx = this._buffers[px][1];
        Zx && this._buffersEqual(this._bufferData, Zx) || (Zx && this._copyBuffer(this._bufferData, Zx), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[px] = this._currentFrameId, this._slotGeneration[px] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(xx) {
        for (let gx = 0; gx < this._freeSlots.length; ++gx) {
          const px = this._freeSlots[gx];
          if (this._slotFrameId[px] !== this._currentFrameId) return xx && (this._freeSlots[gx] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), px
        }
        this._rebuild();
        const px = this._buffers.length - 1;
        return xx || this._freeSlots.push(px), px
      }
      _releaseOwnerSlot(xx) {
        const px = this._slotByOwner?.get(xx);
        if (void 0 === px) return;
        this._slotByOwner.delete(xx);
        const gx = this._ownerListsBySlot.get(px);
        gx && (this._removeOwnerBacklink(gx), this._ownerListsBySlot.delete(px)), this._ownerCount--, this._freeSlots.push(px)
      }
      _removeOwnerBacklink(xx) {
        const px = xx.indexOf(this); - 1 !== px && (xx[px] = xx[xx.length - 1], xx.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(xx, px, gx) {
        this._checkNewFrame();
        let Px = this._uniformLocations[xx];
        if (void 0 === Px) {
          if (this._buffer) return void Zx.c.Error("Cannot add an uniform after UBO has been created. uniformName=" + xx);
          this.addUniform(xx, gx), Px = this._uniformLocations[xx]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let xx = 0; xx < gx; xx++) this._bufferData[Px + xx] = px[xx];
          this._dataGeneration++
        } else {
          let xx = !1;
          for (let Zx = 0; Zx < gx; Zx++)(16 === gx && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[Px + Zx] !== Math.fround(px[Zx])) && (xx = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Px + Zx] = px[Zx]);
          this._needSync = this._needSync || xx, xx && this._dataGeneration++
        }
      }
      updateUniformArray(xx, px, gx) {
        this._checkNewFrame();
        const Ux = this._uniformLocations[xx];
        if (void 0 === Ux) return void Zx.c.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const bx = this._uniformArraySizes[xx];
        if (this._dynamic) {
          for (let xx = 0; xx < gx; xx++) this._bufferData[Ux + xx] = px[xx];
          this._dataGeneration++
        } else {
          let xx = !1,
            Zx = 0,
            Fx = 0;
          for (let fx = 0; fx < gx; fx++)
            if (this._bufferData[Ux + 4 * Fx + Zx] !== Px.e.FloatRound(px[fx]) && (xx = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Ux + 4 * Fx + Zx] = px[fx]), Zx++, Zx === bx.strideSize) {
              for (; Zx < 4; Zx++) this._bufferData[Ux + 4 * Fx + Zx] = 0;
              Zx = 0, Fx++
            } this._needSync = this._needSync || xx, xx && this._dataGeneration++
        }
      }
      _cacheMatrix(xx, px) {
        this._checkNewFrame();
        const gx = this._valueCache[xx],
          Zx = px.updateFlag;
        return (void 0 === gx || gx !== Zx) && (this._valueCache[xx] = Zx, !0)
      }
      _updateMatrix3x3ForUniform(xx, px) {
        for (let gx = 0; gx < 3; gx++) Ux._TempBuffer[4 * gx] = px[3 * gx], Ux._TempBuffer[4 * gx + 1] = px[3 * gx + 1], Ux._TempBuffer[4 * gx + 2] = px[3 * gx + 2], Ux._TempBuffer[4 * gx + 3] = 0;
        this.updateUniform(xx, Ux._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(xx, px) {
        this._currentEffect.setMatrix3x3(xx, px)
      }
      _updateMatrix2x2ForEffect(xx, px) {
        this._currentEffect.setMatrix2x2(xx, px)
      }
      _updateMatrix2x2ForUniform(xx, px) {
        for (let gx = 0; gx < 2; gx++) Ux._TempBuffer[4 * gx] = px[2 * gx], Ux._TempBuffer[4 * gx + 1] = px[2 * gx + 1], Ux._TempBuffer[4 * gx + 2] = 0, Ux._TempBuffer[4 * gx + 3] = 0;
        this.updateUniform(xx, Ux._TempBuffer, 8)
      }
      _updateFloatForEffect(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(xx + gx, px)
      }
      _updateFloatForUniform(xx, px) {
        Ux._TempBuffer[0] = px, this.updateUniform(xx, Ux._TempBuffer, 1)
      }
      _updateFloat2ForEffect(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(xx + Zx, px, gx)
      }
      _updateFloat2ForUniform(xx, px, gx) {
        Ux._TempBuffer[0] = px, Ux._TempBuffer[1] = gx, this.updateUniform(xx, Ux._TempBuffer, 2)
      }
      _updateFloat3ForEffect(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(xx + Px, px, gx, Zx)
      }
      _updateFloat3ForUniform(xx, px, gx, Zx) {
        Ux._TempBuffer[0] = px, Ux._TempBuffer[1] = gx, Ux._TempBuffer[2] = Zx, this.updateUniform(xx, Ux._TempBuffer, 3)
      }
      _updateFloat4ForEffect(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(xx + Ux, px, gx, Zx, Px)
      }
      _updateFloat4ForUniform(xx, px, gx, Zx, Px) {
        Ux._TempBuffer[0] = px, Ux._TempBuffer[1] = gx, Ux._TempBuffer[2] = Zx, Ux._TempBuffer[3] = Px, this.updateUniform(xx, Ux._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[xx]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(xx + gx, px);
            break;
          case 3:
            this._currentEffect.setFloatArray3(xx + gx, px);
            break;
          case 4:
            this._currentEffect.setFloatArray4(xx + gx, px);
            break;
          default:
            this._currentEffect.setFloatArray(xx + gx, px)
        }
      }
      _updateFloatArrayForUniform(xx, px) {
        this.updateUniformArray(xx, px, px.length)
      }
      _updateArrayForEffect(xx, px) {
        this._currentEffect.setArray(xx, px)
      }
      _updateArrayForUniform(xx, px) {
        this.updateUniformArray(xx, px, px.length)
      }
      _updateIntArrayForEffect(xx, px) {
        this._currentEffect.setIntArray(xx, px)
      }
      _updateIntArrayForUniform(xx, px) {
        Ux._TempBufferInt32View.set(px), this.updateUniformArray(xx, Ux._TempBuffer, px.length)
      }
      _updateUIntArrayForEffect(xx, px) {
        this._currentEffect.setUIntArray(xx, px)
      }
      _updateUIntArrayForUniform(xx, px) {
        Ux._TempBufferUInt32View.set(px), this.updateUniformArray(xx, Ux._TempBuffer, px.length)
      }
      _updateMatrixForEffect(xx, px) {
        this._currentEffect.setMatrix(xx, px)
      }
      _updateMatrixForUniform(xx, px) {
        this._cacheMatrix(xx, px) && this.updateUniform(xx, px.dbx(), 16)
      }
      _updateMatricesForEffect(xx, px) {
        this._currentEffect.setMatrices(xx, px)
      }
      _updateMatricesForUniform(xx, px) {
        this.updateUniform(xx, px, px.length)
      }
      _updateVector3ForEffect(xx, px) {
        this._currentEffect.setVector3(xx, px)
      }
      _updateVector3ForUniform(xx, px) {
        Ux._TempBuffer[0] = px.x, Ux._TempBuffer[1] = px.y, Ux._TempBuffer[2] = px.z, this.updateUniform(xx, Ux._TempBuffer, 3)
      }
      _updateVector4ForEffect(xx, px) {
        this._currentEffect.setVector4(xx, px)
      }
      _updateVector4ForUniform(xx, px) {
        Ux._TempBuffer[0] = px.x, Ux._TempBuffer[1] = px.y, Ux._TempBuffer[2] = px.z, Ux._TempBuffer[3] = px.w, this.updateUniform(xx, Ux._TempBuffer, 4)
      }
      _updateColor3ForEffect(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(xx + gx, px)
      }
      _updateColor3ForUniform(xx, px) {
        Ux._TempBuffer[0] = px.r, Ux._TempBuffer[1] = px.g, Ux._TempBuffer[2] = px.b, this.updateUniform(xx, Ux._TempBuffer, 3)
      }
      _updateColor4ForEffect(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(xx + Zx, px, gx)
      }
      _updateDirectColor4ForEffect(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(xx + gx, px)
      }
      _updateColor4ForUniform(xx, px, gx) {
        Ux._TempBuffer[0] = px.r, Ux._TempBuffer[1] = px.g, Ux._TempBuffer[2] = px.b, Ux._TempBuffer[3] = gx, this.updateUniform(xx, Ux._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(xx, px) {
        Ux._TempBuffer[0] = px.r, Ux._TempBuffer[1] = px.g, Ux._TempBuffer[2] = px.b, Ux._TempBuffer[3] = px.a, this.updateUniform(xx, Ux._TempBuffer, 4)
      }
      _updateIntForEffect(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(xx + gx, px)
      }
      _updateIntForUniform(xx, px) {
        Ux._TempBufferInt32View[0] = px, this.updateUniform(xx, Ux._TempBuffer, 1)
      }
      _updateInt2ForEffect(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(xx + Zx, px, gx)
      }
      _updateInt2ForUniform(xx, px, gx) {
        Ux._TempBufferInt32View[0] = px, Ux._TempBufferInt32View[1] = gx, this.updateUniform(xx, Ux._TempBuffer, 2)
      }
      _updateInt3ForEffect(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(xx + Px, px, gx, Zx)
      }
      _updateInt3ForUniform(xx, px, gx, Zx) {
        Ux._TempBufferInt32View[0] = px, Ux._TempBufferInt32View[1] = gx, Ux._TempBufferInt32View[2] = Zx, this.updateUniform(xx, Ux._TempBuffer, 3)
      }
      _updateInt4ForEffect(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(xx + Ux, px, gx, Zx, Px)
      }
      _updateInt4ForUniform(xx, px, gx, Zx, Px) {
        Ux._TempBufferInt32View[0] = px, Ux._TempBufferInt32View[1] = gx, Ux._TempBufferInt32View[2] = Zx, Ux._TempBufferInt32View[3] = Px, this.updateUniform(xx, Ux._TempBuffer, 4)
      }
      _updateUIntForEffect(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(xx + gx, px)
      }
      _updateUIntForUniform(xx, px) {
        Ux._TempBufferUInt32View[0] = px, this.updateUniform(xx, Ux._TempBuffer, 1)
      }
      _updateUInt2ForEffect(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(xx + Zx, px, gx)
      }
      _updateUInt2ForUniform(xx, px, gx) {
        Ux._TempBufferUInt32View[0] = px, Ux._TempBufferUInt32View[1] = gx, this.updateUniform(xx, Ux._TempBuffer, 2)
      }
      _updateUInt3ForEffect(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(xx + Px, px, gx, Zx)
      }
      _updateUInt3ForUniform(xx, px, gx, Zx) {
        Ux._TempBufferUInt32View[0] = px, Ux._TempBufferUInt32View[1] = gx, Ux._TempBufferUInt32View[2] = Zx, this.updateUniform(xx, Ux._TempBuffer, 3)
      }
      _updateUInt4ForEffect(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(xx + Ux, px, gx, Zx, Px)
      }
      _updateUInt4ForUniform(xx, px, gx, Zx, Px) {
        Ux._TempBufferUInt32View[0] = px, Ux._TempBufferUInt32View[1] = gx, Ux._TempBufferUInt32View[2] = Zx, Ux._TempBufferUInt32View[3] = Px, this.updateUniform(xx, Ux._TempBuffer, 4)
      }
      setTexture(xx, px) {
        this._currentEffect.setTexture(xx, px)
      }
      setTextureArray(xx, px) {
        this._currentEffect.setTextureArray(xx, px)
      }
      bindTexture(xx, px) {
        this._currentEffect._bindTexture(xx, px)
      }
      updateUniformDirectly(xx, px) {
        this.updateUniform(xx, px, px.length), this.update()
      }
      bindToEffect(xx, px) {
        this._currentEffect = xx, this._currentEffectName = px
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(xx) {
        if (!this._buffers) return this._buffer === xx;
        for (let px = 0; px < this._buffers.length; ++px) {
          if (this._buffers[px][0] === xx) return this._bufferIndex = px, this._buffer = xx, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[px][1] && (this._bufferData.set(this._buffers[px][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(xx) {
        return void 0 !== this._uniformLocations[xx]
      }
      dispose() {
        if (this._noUBO) return;
        const xx = this._engine._uniformBuffers,
          px = xx.indexOf(this);
        if (-1 !== px && (xx[px] = xx[xx.length - 1], xx.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let xx = 0; xx < this._buffers.length; ++xx) {
            const px = this._buffers[xx][0];
            this._engine._releaseBuffer(px)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    Ux._MAX_UNIFORM_SIZE = 256, Ux._TempBuffer = new Float32Array(Ux._MAX_UNIFORM_SIZE), Ux._TempBufferInt32View = new Int32Array(Ux._TempBuffer.buffer), Ux._TempBufferUInt32View = new Uint32Array(Ux._TempBuffer.buffer)
  },
  44041: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px
    });
    var Zx = gx(44047);
    class Px extends Zx.b {
      constructor(xx) {
        super(), this._buffer = xx
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  44126: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      g: () => zx
    });
    const Zx = "__bjs_serializable__",
      Px = new WeakMap;

    function Ux(xx, px) {
      return Object.prototype.hasOwnProperty.call(xx, px)
    }
    const bx = function() {
      let xx = Symbol.metadata;
      return xx || (xx = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: xx
      })), xx
    }();

    function Fx(xx) {
      return "function" === typeof xx ? xx : xx?.constructor
    }

    function fx(xx) {
      if (!xx) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(bx)}) polyfill must run before decorated classes are evaluated.`);
      return Ux(xx, Zx) || (xx[Zx] = {}), xx[Zx]
    }

    function zx(xx) {
      const px = Fx(xx),
        gx = px ? px[bx] : void 0;
      if (!gx) return {};
      const fx = Px.get(gx);
      if (fx) return fx;
      const zx = {},
        kx = [];
      let sx = gx;
      for (; sx;) kx.push(sx), sx = Object.getPrototypeOf(sx);
      for (const Px of kx)
        if (Ux(Px, Zx)) {
          const xx = Px[Zx];
          for (const px in xx) zx[px] = xx[px]
        } return Px.set(gx, zx), zx
    }
  },
  44122: (xx, px, gx) => {
    gx.d(px, {
      C: () => Fx,
      D: () => kx,
      H: () => sx,
      L: () => bx,
      e: () => dx,
      h: () => Ux,
      j: () => vx,
      m: () => wx,
      p: () => fx,
      q: () => Nx,
      t: () => zx,
      v: () => Ix,
      w: () => ax,
      z: () => lx
    });
    var Zx = gx(44126);

    function Px(xx, px) {
      return (gx, Px) => {
        if (!Px.metadata) return;
        const Ux = String(Px.name),
          bx = (0, Zx.c)(Px.metadata);
        bx[Ux] || (bx[Ux] = {
          type: xx,
          sourceName: px
        })
      }
    }

    function Ux(xx) {
      return function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (gx, Zx) => {
          const Px = px || "_" + String(Zx.name);
          return {
            init(xx) {
              return void 0 === xx && Px in this || (this[Px] = xx), xx
            },
            get() {
              return this[Px]
            },
            set(px) {
              "function" === typeof this[Px]?.equals && this[Px].equals(px) || this[Px] !== px && (this[Px] = px, this[xx]())
            }
          }
        }
      }(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function bx(xx) {
      return Px(0, xx)
    }

    function Fx(xx) {
      return Px(1, xx)
    }

    function fx(xx) {
      return Px(2, xx)
    }

    function zx(xx) {
      return Px(3, xx)
    }

    function kx(xx) {
      return Px(4, xx)
    }

    function sx(xx) {
      return Px(5, xx)
    }

    function ax(xx) {
      return Px(6, xx)
    }

    function wx(xx) {
      return Px(7, xx)
    }

    function Nx(xx) {
      return Px(8, xx)
    }

    function lx(xx) {
      return Px(10, xx)
    }

    function Ix(xx) {
      return Px(12, xx)
    }

    function cx(xx, px, gx) {
      const Zx = String(px.name);
      let Px = null;
      const Ux = function() {
        if (null === Px) {
          Px = xx, "undefined" !== typeof _native && _native[Zx] && (Px = gx(_native[Zx], xx));
          const bx = this && (px.static ? this : Object.getPrototypeOf(this));
          bx?.[Zx] === Ux && (bx[Zx] = Px)
        }
        for (var bx = arguments.length, Fx = new Array(bx), fx = 0; fx < bx; fx++) Fx[fx] = arguments[fx];
        return Px.apply(this, Fx)
      };
      return Ux
    }

    function vx(xx, px) {
      return cx(xx, px, (xx => xx))
    }

    function dx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (gx, Zx) => {
        const Px = px || "_" + String(Zx.name);
        return {
          get() {
            return this[Px]?.value
          },
          set(px) {
            "function" === typeof this[Px]?.value?.equals && this[Px].value.equals(px) || this[Px].value !== px && (this[Px].value = px, this[xx]())
          }
        }
      }
    }
    vx.filter = function(xx) {
      return (px, gx) => cx(px, gx, ((px, gx) => function() {
        for (var Zx = arguments.length, Px = new Array(Zx), Ux = 0; Ux < Zx; Ux++) Px[Ux] = arguments[Ux];
        return xx(...Px) ? px(...Px) : gx.apply(this, Px)
      }))
    }
  },
  44143: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx
    });
    var Zx = gx(44002),
      Px = gx(44146),
      Ux = gx(40779),
      bx = gx(40666),
      Fx = gx(44126);
    const fx = function(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ux = xx();
      Px.e && Px.e.HasTags(px) && Px.e.AddTagsTo(Ux, Px.e.GetTags(px, !0));
      const bx = (0, Fx.g)(Ux),
        fx = {};
      for (const Px in bx) {
        const xx = bx[Px],
          Fx = px[Px],
          kx = xx.type;
        if (void 0 !== Fx && null !== Fx && ("uniqueId" !== Px || zx.AllowLoadingUniqueId)) switch (kx) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof Fx.slice ? Ux[Px] = Fx.slice() : Ux[Px] = Fx;
            break;
          case 1:
            Zx.cloneTexturesOnlyOnce && fx[Fx.uniqueId] ? Ux[Px] = fx[Fx.uniqueId] : (Ux[Px] = gx || Fx.isRenderTarget ? Fx : Fx.clone(), fx[Fx.uniqueId] = Ux[Px]);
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
            Ux[Px] = gx ? Fx : Fx.clone()
        }
      }
      return Ux
    };
    class zx {
      static AppendSerializedAnimations(xx, px) {
        if (xx.animations) {
          px.animations = [];
          for (let gx = 0; gx < xx.animations.length; gx++) {
            const Zx = xx.animations[gx];
            px.animations.push(Zx.serialize())
          }
        }
      }
      static Serialize(xx, px) {
        px || (px = {}), Px.e && (px.tags = Px.e.GetTags(xx));
        const gx = (0, Fx.g)(xx);
        for (const Zx in gx) {
          const Px = gx[Zx],
            Ux = Px.sourceName || Zx,
            bx = Px.type,
            Fx = xx[Zx];
          if (void 0 !== Fx && null !== Fx && ("uniqueId" !== Zx || zx.AllowLoadingUniqueId)) switch (bx) {
            case 0:
              Array.isArray(Fx) ? px[Ux] = Fx.slice() : px[Ux] = Fx;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              px[Ux] = Fx.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              px[Ux] = Fx.dbx();
              break;
            case 6:
            case 11:
              px[Ux] = Fx.id
          }
        }
        return px
      }
      static ParseProperties(xx, px, gx, Zx) {
        Zx || (Zx = "");
        const Px = (0, Fx.g)(px);
        for (const Fx in Px) {
          const fx = Px[Fx],
            kx = xx[fx.sourceName || Fx],
            sx = fx.type;
          if (void 0 !== kx && null !== kx && ("uniqueId" !== Fx || zx.AllowLoadingUniqueId)) {
            const xx = px;
            switch (sx) {
              case 0:
                xx[Fx] = kx;
                break;
              case 1:
                gx && (xx[Fx] = zx._TextureParser(kx, gx, Zx));
                break;
              case 2:
                xx[Fx] = Ux.b.FromArray(kx);
                break;
              case 3:
                xx[Fx] = zx._FresnelParametersParser(kx);
                break;
              case 4:
                xx[Fx] = bx.m.FromArray(kx);
                break;
              case 5:
                xx[Fx] = bx.o.FromArray(kx);
                break;
              case 6:
                gx && (xx[Fx] = gx.getLastMeshById(kx));
                break;
              case 7:
                xx[Fx] = zx._ColorCurvesParser(kx);
                break;
              case 8:
                xx[Fx] = Ux.c.FromArray(kx);
                break;
              case 9:
                xx[Fx] = zx._ImageProcessingConfigurationParser(kx);
                break;
              case 10:
                xx[Fx] = bx.d.FromArray(kx);
                break;
              case 11:
                gx && (xx[Fx] = gx.getCameraById(kx));
                break;
              case 12:
                xx[Fx] = bx.b.FromArray(kx);
                break;
              case 13:
                xx[Fx] = bx.s.FromArray(kx)
            }
          }
        }
      }
      static Parse(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Ux = xx();
        return Px.e && Px.e.AddTagsTo(Ux, px.tags), zx.ParseProperties(px, Ux, gx, Zx), Ux
      }
      static Clone(xx, px) {
        return fx(xx, px, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(xx, px) {
        return fx(xx, px, !0)
      }
    }
    zx.AllowLoadingUniqueId = !1, zx._ImageProcessingConfigurationParser = xx => {
      throw (0, Zx.m)("ImageProcessingConfiguration")
    }, zx._FresnelParametersParser = xx => {
      throw (0, Zx.m)("FresnelParameters")
    }, zx._ColorCurvesParser = xx => {
      throw (0, Zx.m)("ColorCurves")
    }, zx._TextureParser = (xx, px, gx) => {
      throw (0, Zx.m)("Texture")
    }
  },
  44065: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px
    });
    var Zx = gx(44025);
    class Px {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = Px.Enabled, this._lastSecValueCount++
      }
      addCount(xx, px) {
        Px.Enabled && (this._current += xx, this._hasCurrentValue = !0, px && this._fetchResult())
      }
      beginMonitoring() {
        Px.Enabled && (this._startMonitoringTime = Zx.d.Now)
      }
      endMonitoring() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!Px.Enabled) return;
        xx && this.fetchNewFrame();
        const px = Zx.d.Now;
        this._current = px - this._startMonitoringTime, this._hasCurrentValue = !0, xx && this._fetchResult()
      }
      hs() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const xx = Zx.d.Now;
        xx - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = xx, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    Px.Enabled = !0
  },
  44223: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      i: () => Zx
    });
    class Zx {
      constructor(xx) {
        this.length = 0, this.data = new Array(xx), this._id = Zx._GlobalId++
      }
      push(xx) {
        this.data[this.length++] = xx, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(xx) {
        for (let px = 0; px < this.length; px++) xx(this.data[px])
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
          for (let px = 0; px < xx.length; px++) this.data[this.length++] = (xx.data || xx)[px]
        }
      }
      indexOf(xx) {
        const px = this.data.indexOf(xx);
        return px >= this.length ? -1 : px
      }
      contains(xx) {
        return -1 !== this.indexOf(xx)
      }
    }
    Zx._GlobalId = 0;
    class Px extends Zx {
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
          for (let px = 0; px < xx.length; px++) {
            const gx = (xx.data || xx)[px];
            this.pushNoDuplicate(gx)
          }
        }
      }
    }
  },
  44146: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px
    });
    class Zx {
      static Eval(xx, px) {
        return "true" === (xx = xx.match(/\([^()]*\)/g) ? xx.replace(/\([^()]*\)/g, (xx => (xx = xx.slice(1, xx.length - 1), Zx._HandleParenthesisContent(xx, px)))) : Zx._HandleParenthesisContent(xx, px)) || "false" !== xx && Zx.Eval(xx, px)
      }
      static _HandleParenthesisContent(xx, px) {
        let gx;
        px = px || (xx => "true" === xx);
        const Px = xx.split("||");
        for (const Ux in Px)
          if (Object.prototype.hasOwnProperty.call(Px, Ux)) {
            let xx = Zx._SimplifyNegation(Px[Ux].trim());
            const bx = xx.split("&&");
            if (bx.length > 1)
              for (let Px = 0; Px < bx.length; ++Px) {
                const Ux = Zx._SimplifyNegation(bx[Px].trim());
                if (gx = "true" !== Ux && "false" !== Ux ? "!" === Ux[0] ? !px(Ux.substring(1)) : px(Ux) : "true" === Ux, !gx) {
                  xx = "false";
                  break
                }
              }
            if (gx || "true" === xx) {
              gx = !0;
              break
            }
            gx = "true" !== xx && "false" !== xx ? "!" === xx[0] ? !px(xx.substring(1)) : px(xx) : "true" === xx
          } return gx ? "true" : "false"
      }
      static _SimplifyNegation(xx) {
        return "!true" === (xx = (xx = xx.replace(/^[\s!]+/, (xx => (xx = xx.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? xx = "false" : "!false" === xx && (xx = "true"), xx
      }
    }
    class Px {
      static EnableFor(xx) {
        xx._tags = xx._tags || {}, xx.hasTags = () => Px.HasTags(xx), xx.addTags = px => Px.AddTagsTo(xx, px), xx.removeTags = px => Px.RemoveTagsFrom(xx, px), xx.matchesTagsQuery = px => Px.MatchesQuery(xx, px)
      }
      static DisableFor(xx) {
        delete xx._tags, delete xx.hasTags, delete xx.addTags, delete xx.removeTags, delete xx.matchesTagsQuery
      }
      static HasTags(xx) {
        if (!xx._tags) return !1;
        const px = xx._tags;
        for (const gx in px)
          if (Object.prototype.hasOwnProperty.call(px, gx)) return !0;
        return !1
      }
      static GetTags(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!xx._tags) return null;
        if (px) {
          const px = [];
          for (const gx in xx._tags) Object.prototype.hasOwnProperty.call(xx._tags, gx) && !0 === xx._tags[gx] && px.push(gx);
          return px.join(" ")
        }
        return xx._tags
      }
      static AddTagsTo(xx, px) {
        if (!px) return;
        if ("string" !== typeof px) return;
        const gx = px.split(" ");
        for (const Zx of gx) Px._AddTagTo(xx, Zx)
      }
      static _AddTagTo(xx, px) {
        "" !== (px = px.trim()) && "true" !== px && "false" !== px && (px.match(/[\s]/) || px.match(/^([!]|([|]|[&]){2})/) || (Px.EnableFor(xx), xx._tags[px] = !0))
      }
      static RemoveTagsFrom(xx, px) {
        if (!Px.HasTags(xx)) return;
        const gx = px.split(" ");
        for (const Zx in gx) Px._RemoveTagFrom(xx, gx[Zx])
      }
      static _RemoveTagFrom(xx, px) {
        delete xx._tags[px]
      }
      static MatchesQuery(xx, px) {
        return void 0 === px || ("" === px ? Px.HasTags(xx) : Zx.Eval(px, (px => Px.HasTags(xx) && xx._tags[px])))
      }
    }
  },
  44261: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(44259),
      Px = gx(40693);
    class Ux {
      constructor(xx) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new Px.d, this._scene = xx
      }
      _prepareBuffers() {
        if (this._vertexBuffers[Zx.h.PositionKind]) return;
        const xx = [];
        xx.push(1, 1), xx.push(-1, 1), xx.push(-1, -1), xx.push(1, -1), this._vertexBuffers[Zx.h.PositionKind] = new Zx.h(this._scene.uN(), xx, Zx.h.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const xx = [];
        xx.push(0), xx.push(1), xx.push(2), xx.push(0), xx.push(2), xx.push(3), this._indexBuffer = this._scene.uN().createIndexBuffer(xx)
      }
      _getActivePostProcesses(xx) {
        const px = this._activePostProcesses;
        px.length = 0;
        for (let gx = 0; gx < xx.length; gx++) {
          const Zx = xx[gx];
          Zx && px.push(Zx)
        }
        return px
      }
      _rebuild() {
        const xx = this._vertexBuffers[Zx.h.PositionKind];
        xx && (xx._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gx = this._scene.activeCamera;
        return !!gx && (px = px || this._getActivePostProcesses(gx._postProcesses), !(!px || 0 === px.length || !this._scene.postProcessesEnabled) && (px[0].activate(gx, xx, null !== px && void 0 !== px), !0))
      }
      directRender(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : xx.length;
        const Fx = this._scene.uN();
        for (let fx = 0; fx < bx; fx++) {
          fx < xx.length - 1 ? xx[fx + 1].activate(this._scene.activeCamera || this._scene, px?.texture) : (px ? Fx.bindFramebuffer(px, Zx, void 0, void 0, gx, Px) : Ux || Fx.restoreDefaultFramebuffer(), Fx._debugInsertMarker?.(`post process ${xx[fx].name} output`));
          const bx = xx[fx],
            zx = bx.apply();
          zx && (bx.onBeforeRenderObservable.notifyObservers(zx), this._prepareBuffers(), Fx.bindBuffers(this._vertexBuffers, this._indexBuffer, zx), Fx.drawElementsType(0, 0, 6), bx.onAfterRenderObservable.notifyObservers(zx))
        }
        Fx.setDepthBuffer(!0), Fx.setDepthWrite(!0)
      }
      _finalizeFrame(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ux = this._scene.activeCamera;
        if (!Ux) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (Zx = Zx || this._getActivePostProcesses(Ux._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const bx = this._scene.uN();
        for (let Fx = 0, fx = Zx.length; Fx < fx; Fx++) {
          const zx = Zx[Fx];
          if (Fx < fx - 1 ? zx._outputTexture = Zx[Fx + 1].activate(Ux, px?.texture) : (px ? (bx.bindFramebuffer(px, gx, void 0, void 0, Px), zx._outputTexture = px) : (bx.restoreDefaultFramebuffer(), zx._outputTexture = null), bx._debugInsertMarker?.(`post process ${Zx[Fx].name} output`)), xx) break;
          const kx = zx.apply();
          kx && (zx.onBeforeRenderObservable.notifyObservers(kx), this._prepareBuffers(), bx.bindBuffers(this._vertexBuffers, this._indexBuffer, kx), bx.drawElementsType(0, 0, 6), zx.onAfterRenderObservable.notifyObservers(kx))
        }
        bx.setDepthBuffer(!0), bx.setDepthWrite(!0), bx.setAlphaMode(0)
      }
      dispose() {
        const xx = this._vertexBuffers[Zx.h.PositionKind];
        xx && (xx.dispose(), this._vertexBuffers[Zx.h.PositionKind] = null), this._indexBuffer && (this._scene.uN()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  44275: (xx, px, gx) => {
    gx.d(px, {
      d: () => zx
    });
    var Zx = gx(44223),
      Px = gx(40666);
    const Ux = [],
      bx = [];
    let Fx = !1;

    function fx(xx, px) {
      for (; xx.length < px;) xx.push(void 0)
    }
    class zx {
      set opaqueSortCompareFn(xx) {
        this._opaqueSortCompareFn = xx || zx.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(xx) {
        this._alphaTestSortCompareFn = xx || zx.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(xx) {
        this._transparentSortCompareFn = xx || zx.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = xx, this._opaqueSubMeshes = new Zx.i(256), this._transparentSubMeshes = new Zx.i(256), this._alphaTestSubMeshes = new Zx.i(256), this._depthOnlySubMeshes = new Zx.i(256), this._particleSystems = new Zx.i(256), this._spriteManagers = new Zx.i(256), this._empty = !0, this._edgesRenderers = new Zx.e(16), this.disableDepthPrePass = !1, this._scene = px, this.opaqueSortCompareFn = gx, this.alphaTestSortCompareFn = Px, this.transparentSortCompareFn = Ux
      }
      render(xx, px, gx, Zx) {
        let Px = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Fx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          fx = arguments.length > 8 ? arguments[8] : void 0;
        if (xx) return void xx(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const zx = this._scene.uN();
        Px && 0 !== this._depthOnlySubMeshes.length && (zx.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), zx.setColorWrite(!0)), Ux && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), bx && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const kx = zx.getStencilBuffer();
        if (zx.setStencilBuffer(!1), px && this._renderSprites(), gx && this._renderParticles(Zx), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), Fx && (fx || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (zx.setStencilBuffer(kx), fx) fx(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const xx = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            xx.length && this._renderTransparent(xx)
          } else this._renderTransparent(this._transparentSubMeshes);
          zx.setAlphaMode(0)
        }
        if (zx.setStencilBuffer(!1), Ux && this._edgesRenderers.length) {
          for (let xx = 0; xx < this._edgesRenderers.length; xx++) this._edgesRenderers.data[xx].render();
          zx.setAlphaMode(0)
        }
        zx.setStencilBuffer(kx)
      }
      _renderOpaqueSorted(xx) {
        zx._RenderSorted(xx, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(xx) {
        zx._RenderSorted(xx, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(xx) {
        zx._RenderSorted(xx, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(xx, px, gx, Zx, Ux) {
        let kx, sx = 0;
        const ax = gx ? gx.globalPosition : zx._ZeroVector;
        if (Zx && px !== zx.PainterSortCompare)
          for (; sx < xx.length; sx++) kx = xx.data[sx], kx._alphaIndex = kx.getMesh().alphaIndex, kx._distanceToCamera = Px.o.Distance(kx.Wm().vzx.centerWorld, ax);
        const wx = xx.length;
        let Nx = xx.data;
        const lx = wx !== Nx.length && !Fx;
        if (lx) {
          for (Fx = !0, fx(bx, wx), sx = 0; sx < wx; sx++) bx[sx] = Nx[sx];
          Nx = bx
        } else wx !== Nx.length && (Nx = Nx.slice(0, wx));
        try {
          px && zx._StableSort(Nx, wx, px), zx._DrawSorted(Nx, wx, Zx, Ux)
        } finally {
          lx && (bx.fill(void 0, 0, wx), Fx = !1)
        }
      }
      static _DrawSorted(xx, px, gx, Zx) {
        let Px;
        const Ux = xx[0].getMesh().pG();
        for (let bx = 0; bx < px; bx++) {
          if (Px = xx[bx], Ux._activeMeshesFrozenButKeepClipping && !Px.isInFrustum(Ux._frustumPlanes)) continue;
          let px = !1;
          if (gx) {
            const xx = Px.jN();
            if (xx && xx.needDepthPrePass && !Zx) {
              px = !0;
              const gx = xx.pG().uN();
              gx.setColorWrite(!1), gx.setAlphaMode(0), Px.render(!1), gx.setColorWrite(!0)
            }
          }
          const Fx = Px._renderingMesh;
          !px && Fx._renderRunFollower(Px, gx) || Px.render(gx)
        }
      }
      static _StableSort(xx, px, gx) {
        for (let Zx = 0; Zx < px; Zx += 16) {
          const Px = Math.min(Zx + 16, px);
          for (let px = Zx + 1; px < Px; px++) {
            const Px = xx[px];
            let Ux = Zx,
              bx = px;
            for (; Ux < bx;) {
              const px = Ux + bx >>> 1;
              gx(Px, xx[px]) < 0 ? bx = px : Ux = px + 1
            }
            for (let gx = px; gx > Ux; gx--) xx[gx] = xx[gx - 1];
            xx[Ux] = Px
          }
        }
        if (!(px <= 16)) {
          fx(Ux, px);
          try {
            let Zx = xx,
              Px = Ux;
            for (let xx = 16; xx < px; xx *= 2) {
              for (let bx = 0; bx < px; bx += 2 * xx) {
                const Ux = Math.min(bx + xx, px),
                  Fx = Math.min(bx + 2 * xx, px);
                let fx = bx,
                  zx = Ux,
                  kx = bx;
                if (Ux < Fx && gx(Zx[Ux], Zx[Ux - 1]) < 0)
                  for (; fx < Ux && zx < Fx;) Px[kx++] = gx(Zx[zx], Zx[fx]) < 0 ? Zx[zx++] : Zx[fx++];
                for (; fx < Ux;) Px[kx++] = Zx[fx++];
                for (; zx < Fx;) Px[kx++] = Zx[zx++]
              }
              const Ux = Px;
              Px = Zx, Zx = Ux
            }
            if (Zx !== xx)
              for (let gx = 0; gx < px; gx++) xx[gx] = Zx[gx]
          } finally {
            Ux.fill(void 0, 0, px)
          }
        }
      }
      static defaultTransparentSortCompare(xx, px) {
        return xx._alphaIndex > px._alphaIndex ? 1 : xx._alphaIndex < px._alphaIndex ? -1 : zx.backToFrontSortCompare(xx, px)
      }
      static backToFrontSortCompare(xx, px) {
        return xx._distanceToCamera < px._distanceToCamera ? 1 : xx._distanceToCamera > px._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(xx, px) {
        return xx._distanceToCamera < px._distanceToCamera ? -1 : xx._distanceToCamera > px._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(xx, px) {
        const gx = xx.getMesh(),
          Zx = px.getMesh();
        return gx.material && Zx.material ? gx.material.uniqueId - Zx.material.uniqueId : gx.uniqueId - Zx.uniqueId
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
      dispatch(xx, px, gx) {
        void 0 === px && (px = xx.getMesh()), void 0 === gx && (gx = xx.jN()), null !== gx && void 0 !== gx && (gx.needAlphaBlendingForMesh(px) ? this._transparentSubMeshes.push(xx) : gx.needAlphaTestingForMesh(px) ? (gx.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(xx), this._alphaTestSubMeshes.push(xx)) : (gx.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(xx), this._opaqueSubMeshes.push(xx)), px._renderingGroup = this, px._edgesRenderer && px.isEnabled() && px.isVisible && px._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(px._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(xx) {
        this._spriteManagers.push(xx), this._empty = !1
      }
      dispatchParticles(xx) {
        this._particleSystems.push(xx), this._empty = !1
      }
      _renderParticles(xx) {
        if (0 === this._particleSystems.length) return;
        const px = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let gx = 0; gx < this._particleSystems.length; gx++) {
          const Zx = this._particleSystems.data[gx];
          if (0 === (px && px.layerMask & Zx.layerMask)) continue;
          const Px = Zx.emitter;
          Px.position && xx && -1 === xx.indexOf(Px) || this._scene._activeParticles.addCount(Zx.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const xx = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let px = 0; px < this._spriteManagers.length; px++) {
          const gx = this._spriteManagers.data[px];
          0 !== (xx && xx.layerMask & gx.layerMask) && gx.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    zx._ZeroVector = Px.o.Zero()
  },
  44271: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(44275);
    class Px {}
    class Ux {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(xx) {
        this._disableDepthPrePass = xx;
        for (const px of this._renderingGroups) px.disableDepthPrePass = xx
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(xx) {
        xx !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = xx, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const xx of this._scene.meshes)
          if (xx.iH)
            for (const px of xx.iH) px._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const xx of this._scene.spriteManagers) xx._wasDispatched = !1;
        for (const xx of this._scene.jH) xx._wasDispatched = !1
      }
      constructor(xx) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new Px, this._maintainStateBetweenFrames = !1, this._scene = xx;
        for (let px = Ux.MIN_RENDERINGGROUPS; px < Ux.MAX_RENDERINGGROUPS; px++) this._autoClearDepthStencil[px] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(xx) {
        const px = xx || 0;
        return this._prepareRenderingGroup(px), this._renderingGroups[px]
      }
      _clearDepthStencilBuffer() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.uN().clear(null, !1, xx, px), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(xx, px, gx, Zx) {
        let Px = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Fx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          fx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          zx = arguments.length > 8 ? arguments[8] : void 0,
          kx = arguments.length > 9 ? arguments[9] : void 0;
        const sx = this._renderingGroupInfo;
        sx.Rl = this._scene, sx.camera = this._scene.activeCamera, sx.renderingManager = this;
        const ax = kx ?? this._scene.spriteManagers;
        if (ax && Zx)
          for (let Ux = 0; Ux < ax.length; Ux++) {
            const xx = ax[Ux];
            this.dispatchSprites(xx)
          }
        for (let wx = Ux.MIN_RENDERINGGROUPS; wx < Ux.MAX_RENDERINGGROUPS; wx++) {
          this._depthStencilBufferAlreadyCleaned = wx === Ux.MIN_RENDERINGGROUPS;
          const kx = this._renderingGroups[wx];
          if (!kx || kx._empty) continue;
          const ax = 1 << wx;
          if (sx.renderingGroupId = wx, this._scene.onBeforeRenderingGroupObservable.notifyObservers(sx, ax), Ux.AUTOCLEAR) {
            const xx = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(wx) : this._autoClearDepthStencil[wx];
            xx && xx.autoClear && this._clearDepthStencilBuffer(xx.depth, xx.stencil)
          }
          for (let xx = 0, px = this._scene._beforeRenderingGroupDrawStage; xx < px.length; xx++) {
            px[xx].action(wx)
          }
          kx.render(xx, Zx, gx, px, Px, bx, Fx, fx, zx);
          for (let xx = 0, px = this._scene._afterRenderingGroupDrawStage; xx < px.length; xx++) {
            px[xx].action(wx)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(sx, ax)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let xx = Ux.MIN_RENDERINGGROUPS; xx < Ux.MAX_RENDERINGGROUPS; xx++) {
            const px = this._renderingGroups[xx];
            px && px.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let xx = Ux.MIN_RENDERINGGROUPS; xx < Ux.MAX_RENDERINGGROUPS; xx++) {
            const px = this._renderingGroups[xx];
            px && px.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let xx = Ux.MIN_RENDERINGGROUPS; xx < Ux.MAX_RENDERINGGROUPS; xx++) {
          const px = this._renderingGroups[xx];
          px && px.dispose()
        }
      }
      _prepareRenderingGroup(xx) {
        void 0 === this._renderingGroups[xx] && (this._renderingGroups[xx] = new Zx.d(xx, this._scene, this._customOpaqueSortCompareFn[xx], this._customAlphaTestSortCompareFn[xx], this._customTransparentSortCompareFn[xx]), this._renderingGroups[xx].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(xx) {
        this.maintainStateBetweenFrames && xx._wasDispatched || (xx._wasDispatched = !0, this.getRenderingGroup(xx.renderingGroupId).dispatchSprites(xx))
      }
      dispatchParticles(xx) {
        this.maintainStateBetweenFrames && xx._wasDispatched || (xx._wasDispatched = !0, this.getRenderingGroup(xx.renderingGroupId).dispatchParticles(xx))
      }
      dispatch(xx, px, gx) {
        void 0 === px && (px = xx.getMesh()), this.maintainStateBetweenFrames && xx._wasDispatched || (xx._wasDispatched = !0, this.getRenderingGroup(px.renderingGroupId).dispatch(xx, px, gx))
      }
      setRenderingOrder(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[xx] = px, this._customAlphaTestSortCompareFn[xx] = gx, this._customTransparentSortCompareFn[xx] = Zx, this._renderingGroups[xx]) {
          const px = this._renderingGroups[xx];
          px.opaqueSortCompareFn = this._customOpaqueSortCompareFn[xx], px.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[xx], px.transparentSortCompareFn = this._customTransparentSortCompareFn[xx]
        }
      }
      setRenderingAutoClearDepthStencil(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[xx] = {
          autoClear: px,
          depth: gx,
          stencil: Zx
        }
      }
      getAutoClearDepthStencilSetup(xx) {
        return this._autoClearDepthStencil[xx]
      }
    }
    Ux.MAX_RENDERINGGROUPS = 4, Ux.MIN_RENDERINGGROUPS = 0, Ux.AUTOCLEAR = !0
  },
  44029: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    class Zx {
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
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[px] !== xx && (xx ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[px] = xx, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(xx, px, gx, Zx) {
        this._blendConstants[0] === xx && this._blendConstants[1] === px && this._blendConstants[2] === gx && this._blendConstants[3] === Zx || (this._blendConstants[0] = xx, this._blendConstants[1] = px, this._blendConstants[2] = gx, this._blendConstants[3] = Zx, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(xx, px, gx, Zx) {
        const Px = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[Px + 0] === xx && this._blendFunctionParameters[Px + 1] === px && this._blendFunctionParameters[Px + 2] === gx && this._blendFunctionParameters[Px + 3] === Zx || (this._blendFunctionParameters[Px + 0] = xx, this._blendFunctionParameters[Px + 1] = px, this._blendFunctionParameters[Px + 2] = gx, this._blendFunctionParameters[Px + 3] = Zx, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(xx, px) {
        const gx = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[gx + 0] === xx && this._blendEquationParameters[gx + 1] === px || (this._blendEquationParameters[gx + 0] = xx, this._blendEquationParameters[gx + 1] = px, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== px && (this._numTargets = px, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== gx && (this._blendDisabledTargetsMask = gx, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (xx.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === px || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (px > 1 && 0 !== gx && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & gx) ? xx.enable(xx.BLEND) : xx.disable(xx.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (xx.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (xx.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const Zx = xx;
        if (this._isAlphaBlendDirty) {
          for (let Px = 0; Px < px; Px++) {
            const px = Px < this._numTargetEnabled ? Px : 0;
            this._alphaBlend[px] && 0 === (gx & 1 << Px) ? Zx.enableIndexed(xx.BLEND, Px) : Zx.disableIndexed(xx.BLEND, Px)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let xx = 0; xx < px; xx++) {
            const px = xx < this._numTargetEnabled ? 4 * xx : 0;
            Zx.blendFuncSeparateIndexed(xx, this._blendFunctionParameters[px + 0], this._blendFunctionParameters[px + 1], this._blendFunctionParameters[px + 2], this._blendFunctionParameters[px + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let xx = 0; xx < px; xx++) {
            const px = xx < this._numTargetEnabled ? 2 * xx : 0;
            Zx.blendEquationSeparateIndexed(xx, this._blendEquationParameters[px + 0], this._blendEquationParameters[px + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(xx, px) {
        let gx = 32774;
        switch (xx) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, px);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, px);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, px);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, px);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, px);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, px);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, px);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, px);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, px);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, px);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, px);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, px);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, px);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, px);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, px);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, px);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, px), gx = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, px), gx = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, px);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, px)
        }
        this.setAlphaEquationParameters(gx, gx, px)
      }
    }
  },
  44306: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx
    });
    class Zx {}
    Zx._IsPickingAvailable = !1
  },
  44208: (xx, px, gx) => {
    gx.d(px, {
      b: () => fg,
      d: () => bg
    });
    var Zx = gx(44214),
      Px = gx(44018),
      Ux = gx(44025),
      bx = gx(40693),
      Fx = gx(44223);
    class fx {
      constructor() {
        this._count = 0, this._data = {}
      }
      iJ(xx) {
        this.clear(), xx.forEach(((xx, px) => this.add(xx, px)))
      }
      get(xx) {
        const px = this._data[xx];
        if (void 0 !== px) return px
      }
      getOrAddWithFactory(xx, px) {
        let gx = this.get(xx);
        return void 0 !== gx || (gx = px(xx), gx && this.add(xx, gx)), gx
      }
      getOrAdd(xx, px) {
        const gx = this.get(xx);
        return void 0 !== gx ? gx : (this.add(xx, px), px)
      }
      contains(xx) {
        return void 0 !== this._data[xx]
      }
      add(xx, px) {
        return void 0 === this._data[xx] && (this._data[xx] = px, ++this._count, !0)
      }
      set(xx, px) {
        return void 0 !== this._data[xx] && (this._data[xx] = px, !0)
      }
      getAndRemove(xx) {
        const px = this.get(xx);
        return void 0 !== px ? (delete this._data[xx], --this._count, px) : null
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
        for (const px in this._data) {
          xx(px, this._data[px])
        }
      }
      first(xx) {
        for (const px in this._data) {
          const gx = xx(px, this._data[px]);
          if (gx) return gx
        }
        return null
      }
    }
    var zx = gx(44146),
      kx = gx(40666),
      sx = gx(44231),
      ax = gx(44252),
      wx = gx(44254);
    class Nx {
      constructor(xx, px, gx, Zx, Px, Ux) {
        this.source = xx, this.pointerX = px, this.pointerY = gx, this.meshUnderPointer = Zx, this.sourceEvent = Px, this.additionalData = Ux
      }
      static CreateNew(xx, px, gx) {
        const Zx = xx.pG();
        return new Nx(xx, Zx.pointerX, Zx.pointerY, Zx.meshUnderPointer || xx, px, gx)
      }
      static CreateNewFromSprite(xx, px, gx, Zx) {
        return new Nx(xx, px.pointerX, px.pointerY, px.meshUnderPointer, gx, Zx)
      }
      static CreateNewFromScene(xx, px) {
        return new Nx(null, xx.pointerX, xx.pointerY, xx.meshUnderPointer, px)
      }
      static CreateNewFromPrimitive(xx, px, gx, Zx) {
        return new Nx(xx, px.x, px.y, null, gx, Zx)
      }
    }
    var lx = gx(44261),
      Ix = gx(44264),
      cx = gx(44271),
      vx = gx(44281),
      dx = gx(43985),
      Yx = gx(40687),
      qx = gx(44002),
      hx = gx(44288);
    class nx {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const xx in nx.Triggers)
          if (Object.prototype.hasOwnProperty.call(nx.Triggers, xx)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const xx in nx.Triggers)
          if (Object.prototype.hasOwnProperty.call(nx.Triggers, xx)) {
            const px = parseInt(xx);
            if (px >= 1 && px <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(xx) {
        for (const px in nx.Triggers)
          if (Object.prototype.hasOwnProperty.call(nx.Triggers, px)) {
            if (parseInt(px) === xx) return !0
          } return !1
      }
    }
    nx.Triggers = {};
    var ox, Lx, Tx, Cx, Hx, Bx, ex, Xx = gx(44295);
    ! function(xx) {
      xx[xx.Generic = 0] = "Generic", xx[xx.Keyboard = 1] = "Keyboard", xx[xx.Mouse = 2] = "Mouse", xx[xx.Touch = 3] = "Touch", xx[xx.DualShock = 4] = "DualShock", xx[xx.Xbox = 5] = "Xbox", xx[xx.Switch = 6] = "Switch", xx[xx.DualSense = 7] = "DualSense"
    }(ox || (ox = {})),
    function(xx) {
      xx[xx.Horizontal = 0] = "Horizontal", xx[xx.Vertical = 1] = "Vertical", xx[xx.LeftClick = 2] = "LeftClick", xx[xx.MiddleClick = 3] = "MiddleClick", xx[xx.RightClick = 4] = "RightClick", xx[xx.BrowserBack = 5] = "BrowserBack", xx[xx.BrowserForward = 6] = "BrowserForward", xx[xx.MouseWheelX = 7] = "MouseWheelX", xx[xx.MouseWheelY = 8] = "MouseWheelY", xx[xx.MouseWheelZ = 9] = "MouseWheelZ", xx[xx.Move = 12] = "Move"
    }(Lx || (Lx = {})),
    function(xx) {
      xx[xx.Horizontal = 0] = "Horizontal", xx[xx.Vertical = 1] = "Vertical", xx[xx.LeftClick = 2] = "LeftClick", xx[xx.MiddleClick = 3] = "MiddleClick", xx[xx.RightClick = 4] = "RightClick", xx[xx.BrowserBack = 5] = "BrowserBack", xx[xx.BrowserForward = 6] = "BrowserForward", xx[xx.MouseWheelX = 7] = "MouseWheelX", xx[xx.MouseWheelY = 8] = "MouseWheelY", xx[xx.MouseWheelZ = 9] = "MouseWheelZ", xx[xx.DeltaHorizontal = 10] = "DeltaHorizontal", xx[xx.DeltaVertical = 11] = "DeltaVertical"
    }(Tx || (Tx = {})),
    function(xx) {
      xx[xx.Cross = 0] = "Cross", xx[xx.Circle = 1] = "Circle", xx[xx.Square = 2] = "Square", xx[xx.Triangle = 3] = "Triangle", xx[xx.L1 = 4] = "L1", xx[xx.R1 = 5] = "R1", xx[xx.L2 = 6] = "L2", xx[xx.R2 = 7] = "R2", xx[xx.Share = 8] = "Share", xx[xx.Options = 9] = "Options", xx[xx.L3 = 10] = "L3", xx[xx.R3 = 11] = "R3", xx[xx.DPadUp = 12] = "DPadUp", xx[xx.DPadDown = 13] = "DPadDown", xx[xx.DPadLeft = 14] = "DPadLeft", xx[xx.DPadRight = 15] = "DPadRight", xx[xx.Home = 16] = "Home", xx[xx.TouchPad = 17] = "TouchPad", xx[xx.LStickXAxis = 18] = "LStickXAxis", xx[xx.LStickYAxis = 19] = "LStickYAxis", xx[xx.RStickXAxis = 20] = "RStickXAxis", xx[xx.RStickYAxis = 21] = "RStickYAxis"
    }(Cx || (Cx = {})),
    function(xx) {
      xx[xx.Cross = 0] = "Cross", xx[xx.Circle = 1] = "Circle", xx[xx.Square = 2] = "Square", xx[xx.Triangle = 3] = "Triangle", xx[xx.L1 = 4] = "L1", xx[xx.R1 = 5] = "R1", xx[xx.L2 = 6] = "L2", xx[xx.R2 = 7] = "R2", xx[xx.Create = 8] = "Create", xx[xx.Options = 9] = "Options", xx[xx.L3 = 10] = "L3", xx[xx.R3 = 11] = "R3", xx[xx.DPadUp = 12] = "DPadUp", xx[xx.DPadDown = 13] = "DPadDown", xx[xx.DPadLeft = 14] = "DPadLeft", xx[xx.DPadRight = 15] = "DPadRight", xx[xx.Home = 16] = "Home", xx[xx.TouchPad = 17] = "TouchPad", xx[xx.LStickXAxis = 18] = "LStickXAxis", xx[xx.LStickYAxis = 19] = "LStickYAxis", xx[xx.RStickXAxis = 20] = "RStickXAxis", xx[xx.RStickYAxis = 21] = "RStickYAxis"
    }(Hx || (Hx = {})),
    function(xx) {
      xx[xx.A = 0] = "A", xx[xx.B = 1] = "B", xx[xx.X = 2] = "X", xx[xx.Y = 3] = "Y", xx[xx.LB = 4] = "LB", xx[xx.RB = 5] = "RB", xx[xx.LT = 6] = "LT", xx[xx.RT = 7] = "RT", xx[xx.Back = 8] = "Back", xx[xx.Start = 9] = "Start", xx[xx.LS = 10] = "LS", xx[xx.RS = 11] = "RS", xx[xx.DPadUp = 12] = "DPadUp", xx[xx.DPadDown = 13] = "DPadDown", xx[xx.DPadLeft = 14] = "DPadLeft", xx[xx.DPadRight = 15] = "DPadRight", xx[xx.Home = 16] = "Home", xx[xx.LStickXAxis = 17] = "LStickXAxis", xx[xx.LStickYAxis = 18] = "LStickYAxis", xx[xx.RStickXAxis = 19] = "RStickXAxis", xx[xx.RStickYAxis = 20] = "RStickYAxis"
    }(Bx || (Bx = {})),
    function(xx) {
      xx[xx.B = 0] = "B", xx[xx.A = 1] = "A", xx[xx.Y = 2] = "Y", xx[xx.X = 3] = "X", xx[xx.L = 4] = "L", xx[xx.R = 5] = "R", xx[xx.ZL = 6] = "ZL", xx[xx.ZR = 7] = "ZR", xx[xx.Minus = 8] = "Minus", xx[xx.Plus = 9] = "Plus", xx[xx.LS = 10] = "LS", xx[xx.RS = 11] = "RS", xx[xx.DPadUp = 12] = "DPadUp", xx[xx.DPadDown = 13] = "DPadDown", xx[xx.DPadLeft = 14] = "DPadLeft", xx[xx.DPadRight = 15] = "DPadRight", xx[xx.Home = 16] = "Home", xx[xx.Capture = 17] = "Capture", xx[xx.LStickXAxis = 18] = "LStickXAxis", xx[xx.LStickYAxis = 19] = "LStickYAxis", xx[xx.RStickXAxis = 20] = "RStickXAxis", xx[xx.RStickYAxis = 21] = "RStickYAxis"
    }(ex || (ex = {}));
    var yx = gx(44303);
    class Dx {
      static CreateDeviceEvent(xx, px, gx, Zx, Px, Ux, bx) {
        switch (xx) {
          case ox.Keyboard:
            return this._CreateKeyboardEvent(gx, Zx, Px, Ux);
          case ox.Mouse:
            if (gx === Lx.MouseWheelX || gx === Lx.MouseWheelY || gx === Lx.MouseWheelZ) return this._CreateWheelEvent(xx, px, gx, Zx, Px, Ux);
          case ox.Touch:
            return this._CreatePointerEvent(xx, px, gx, Zx, Px, Ux, bx);
          default:
            throw `Unable to generate event for device ${ox[xx]}`
        }
      }
      static _CreatePointerEvent(xx, px, gx, Zx, Px, Ux, bx) {
        const Fx = this._CreateMouseEvent(xx, px, gx, Zx, Px, Ux);
        xx === ox.Mouse ? (Fx.deviceType = ox.Mouse, Fx.pointerId = 1, Fx.pointerType = "mouse") : (Fx.deviceType = ox.Touch, Fx.pointerId = bx ?? px, Fx.pointerType = "touch");
        let fx = 0;
        return fx += Px.pollInput(xx, px, Lx.LeftClick), fx += 2 * Px.pollInput(xx, px, Lx.RightClick), fx += 4 * Px.pollInput(xx, px, Lx.MiddleClick), Fx.buttons = fx, gx === Lx.Move ? Fx.type = "pointermove" : gx >= Lx.LeftClick && gx <= Lx.RightClick && (Fx.type = 1 === Zx ? "pointerdown" : "pointerup", Fx.button = gx - 2), Fx
      }
      static _CreateWheelEvent(xx, px, gx, Zx, Px, Ux) {
        const bx = this._CreateMouseEvent(xx, px, gx, Zx, Px, Ux);
        switch (bx.pointerId = 1, bx.type = "wheel", bx.deltaMode = yx.b.DOM_DELTA_PIXEL, bx.deltaX = 0, bx.deltaY = 0, bx.deltaZ = 0, gx) {
          case Lx.MouseWheelX:
            bx.deltaX = Zx;
            break;
          case Lx.MouseWheelY:
            bx.deltaY = Zx;
            break;
          case Lx.MouseWheelZ:
            bx.deltaZ = Zx
        }
        return bx
      }
      static _CreateMouseEvent(xx, px, gx, Zx, Px, Ux) {
        const bx = this._CreateEvent(Ux),
          Fx = Px.pollInput(xx, px, Lx.Horizontal),
          fx = Px.pollInput(xx, px, Lx.Vertical);
        return Ux ? (bx.movementX = 0, bx.movementY = 0, bx.offsetX = bx.movementX - Ux.getBoundingClientRect().x, bx.offsetY = bx.movementY - Ux.getBoundingClientRect().y) : (bx.movementX = Px.pollInput(xx, px, 10), bx.movementY = Px.pollInput(xx, px, 11), bx.offsetX = 0, bx.offsetY = 0), this._CheckNonCharacterKeys(bx, Px), bx.clientX = Fx, bx.clientY = fx, bx.x = Fx, bx.y = fx, bx.deviceType = xx, bx.deviceSlot = px, bx.inputIndex = gx, bx
      }
      static _CreateKeyboardEvent(xx, px, gx, Zx) {
        const Px = this._CreateEvent(Zx);
        return this._CheckNonCharacterKeys(Px, gx), Px.deviceType = ox.Keyboard, Px.deviceSlot = 0, Px.inputIndex = xx, Px.type = 1 === px ? "keydown" : "keyup", Px.key = String.fromCharCode(xx), Px.keyCode = xx, Px
      }
      static _CheckNonCharacterKeys(xx, px) {
        const gx = px.isDeviceAvailable(ox.Keyboard),
          Zx = gx && 1 === px.pollInput(ox.Keyboard, 0, 18),
          Px = gx && 1 === px.pollInput(ox.Keyboard, 0, 17),
          Ux = gx && (1 === px.pollInput(ox.Keyboard, 0, 91) || 1 === px.pollInput(ox.Keyboard, 0, 92) || 1 === px.pollInput(ox.Keyboard, 0, 93)),
          bx = gx && 1 === px.pollInput(ox.Keyboard, 0, 16);
        xx.altKey = Zx, xx.ctrlKey = Px, xx.metaKey = Ux, xx.shiftKey = bx
      }
      static _CreateEvent(xx) {
        const px = {
          preventDefault: () => {}
        };
        return px.target = xx, px
      }
    }
    class Jx {
      constructor(xx, px, gx) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(xx, px, ((xx, px, Zx, Px) => {
          const Ux = Dx.CreateDeviceEvent(xx, px, Zx, Px, this);
          gx(xx, px, Ux)
        })) : this._createDummyNativeInput()
      }
      pollInput(xx, px, gx) {
        return this._nativeInput.pollInput(xx, px, gx)
      }
      isDeviceAvailable(xx) {
        return xx === ox.Mouse || xx === ox.Touch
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
    const Qx = Object.keys(Lx).length / 2;
    class Kx {
      constructor(xx, px, gx, Px) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = Zx.e.IsSafari(), this._usingMacOs = (0, dx.k)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = xx => {}, this._keyboardUpEvent = xx => {}, this._keyboardBlurEvent = xx => {}, this._pointerMoveEvent = xx => {}, this._pointerDownEvent = xx => {}, this._pointerUpEvent = xx => {}, this._pointerCancelEvent = xx => {}, this._pointerCancelTouch = xx => {}, this._pointerLeaveEvent = xx => {}, this._pointerWheelEvent = xx => {}, this._pointerBlurEvent = xx => {}, this._pointerMacOsChromeOutEvent = xx => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, dx.k)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, dx.k)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = xx => {}, this._gamepadDisconnectedEvent = xx => {}, this._eventPrefix = Zx.e.GetPointerPrefix(xx), this._engine = xx, this._onDeviceConnected = px, this._onDeviceDisconnected = gx, this._onInputChanged = Px, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(xx, px, gx) {
        const Px = this._inputs[xx][px];
        if (!Px) throw `Unable to find device ${ox[xx]}`;
        xx >= ox.DualShock && xx <= ox.DualSense && this._updateDevice(xx, px, gx);
        const Ux = Px[gx];
        if (void 0 === Ux) throw `Unable to find input ${gx} for device ${ox[xx]} in slot ${px}`;
        return gx === Lx.Move && Zx.e.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Ux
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
                for (const px in xx) {
                  const gx = xx[+px];
                  if (gx)
                    for (let xx = 0; xx < gx.length; xx++) gx[xx] = 0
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
          for (const px of xx) px && this._addGamePad(px)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(ox.Mouse, 0, 0, 0)
      }
      _addGamePad(xx) {
        const px = this._getGamepadDeviceType(xx.id),
          gx = xx.index;
        this._gamepads = this._gamepads || new Array(xx.index + 1), this._registerDevice(px, gx, xx.buttons.length + xx.axes.length), this._gamepads[gx] = px
      }
      _addPointerDevice(xx, px, gx, Zx) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(xx, px, Qx);
        const Px = this._inputs[xx][px];
        Px[0] = gx, Px[1] = Zx
      }
      _registerDevice(xx, px, gx) {
        if (void 0 === px) throw `Unable to register device ${ox[xx]} to undefined slot.`;
        if (this._inputs[xx] || (this._inputs[xx] = {}), !this._inputs[xx][px]) {
          const Zx = new Array(gx);
          Zx.fill(0), this._inputs[xx][px] = Zx, this._onDeviceConnected(xx, px)
        }
      }
      _unregisterDevice(xx, px) {
        this._inputs[xx][px] && (delete this._inputs[xx][px], this._onDeviceDisconnected(xx, px))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = xx => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(ox.Keyboard, 0, 255));
          const px = this._inputs[ox.Keyboard][0];
          if (px) {
            px[xx.keyCode] = 1;
            const gx = xx;
            gx.inputIndex = xx.keyCode, this._usingMacOs && xx.metaKey && "Meta" !== xx.key && (this._metaKeys.includes(xx.keyCode) || this._metaKeys.push(xx.keyCode)), this._onInputChanged(ox.Keyboard, 0, gx)
          }
        }, this._keyboardUpEvent = xx => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(ox.Keyboard, 0, 255));
          const px = this._inputs[ox.Keyboard][0];
          if (px) {
            px[xx.keyCode] = 0;
            const gx = xx;
            if (gx.inputIndex = xx.keyCode, this._usingMacOs && "Meta" === xx.key && this._metaKeys.length > 0) {
              for (const xx of this._metaKeys) {
                const gx = Dx.CreateDeviceEvent(ox.Keyboard, 0, xx, 0, this, this._elementToAttachTo);
                px[xx] = 0, this._onInputChanged(ox.Keyboard, 0, gx)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(ox.Keyboard, 0, gx)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const xx = this._inputs[ox.Keyboard][0];
            for (let px = 0; px < xx.length; px++)
              if (0 !== xx[px]) {
                xx[px] = 0;
                const gx = Dx.CreateDeviceEvent(ox.Keyboard, 0, px, 0, this, this._elementToAttachTo);
                this._onInputChanged(ox.Keyboard, 0, gx)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, dx.k)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let Zx = 0; Zx < this._maxTouchPoints; Zx++) this._activeTouchIds[Zx] = -1;
        this._pointerMoveEvent = xx => {
          const px = this._getPointerType(xx);
          let gx = px === ox.Mouse ? 0 : this._activeTouchIds.indexOf(xx.pointerId);
          if (px === ox.Touch && -1 === gx) {
            if (0 === xx.buttons) return;
            const Px = this._activeTouchIds.indexOf(-1);
            if (!(Px >= 0)) return void Zx.e.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            gx = Px, this._activeTouchIds[Px] = xx.pointerId, this._onDeviceConnected(px, gx)
          }
          this._inputs[px] || (this._inputs[px] = {}), this._inputs[px][gx] || this._addPointerDevice(px, gx, xx.clientX, xx.clientY);
          const Px = this._inputs[px][gx];
          if (Px) {
            const Zx = xx;
            Zx.inputIndex = Lx.Move, Px[Lx.Horizontal] = xx.clientX, Px[Lx.Vertical] = xx.clientY, px === ox.Touch && 0 === Px[Lx.LeftClick] && (Px[Lx.LeftClick] = 1), void 0 === xx.pointerId && (xx.pointerId = this._mouseId), this._onInputChanged(px, gx, Zx), this._usingSafari || -1 === xx.button || (Zx.inputIndex = xx.button + 2, Px[xx.button + 2] = Px[xx.button + 2] ? 0 : 1, this._onInputChanged(px, gx, Zx))
          }
        }, this._pointerDownEvent = xx => {
          const px = this._getPointerType(xx);
          let gx = px === ox.Mouse ? 0 : xx.pointerId;
          if (px === ox.Touch) {
            let px = this._activeTouchIds.indexOf(xx.pointerId);
            if (-1 === px && (px = this._activeTouchIds.indexOf(-1)), !(px >= 0)) return void Zx.e.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            gx = px, this._activeTouchIds[px] = xx.pointerId
          }
          this._inputs[px] || (this._inputs[px] = {}), this._inputs[px][gx] ? px === ox.Touch && this._onDeviceConnected(px, gx) : this._addPointerDevice(px, gx, xx.clientX, xx.clientY);
          const Px = this._inputs[px][gx];
          if (Px) {
            const Zx = Px[Lx.Horizontal],
              bx = Px[Lx.Vertical];
            if (px === ox.Mouse) {
              if (void 0 === xx.pointerId && (xx.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (Ux) {}
            } else if (xx.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(xx.pointerId)
            } catch (Ux) {}
            Px[Lx.Horizontal] = xx.clientX, Px[Lx.Vertical] = xx.clientY, Px[xx.button + 2] = 1;
            const Fx = xx;
            Fx.inputIndex = xx.button + 2, this._onInputChanged(px, gx, Fx), Zx === xx.clientX && bx === xx.clientY || (Fx.inputIndex = Lx.Move, this._onInputChanged(px, gx, Fx))
          }
        }, this._pointerUpEvent = xx => {
          const px = this._getPointerType(xx),
            gx = px === ox.Mouse ? 0 : this._activeTouchIds.indexOf(xx.pointerId);
          if (px === ox.Touch) {
            if (-1 === gx) return;
            this._activeTouchIds[gx] = -1
          }
          const Zx = this._inputs[px]?.[gx];
          let Px = xx.button,
            Ux = Zx && 0 !== Zx[Px + 2];
          if (!Ux && this._isUsingFirefox && this._usingMacOs && Zx && (Px = 2 === Px ? 0 : 2, Ux = 0 !== Zx[Px + 2]), Ux) {
            const Ux = Zx[Lx.Horizontal],
              bx = Zx[Lx.Vertical];
            Zx[Lx.Horizontal] = xx.clientX, Zx[Lx.Vertical] = xx.clientY, Zx[Px + 2] = 0;
            const Fx = xx;
            void 0 === xx.pointerId && (xx.pointerId = this._mouseId), Ux === xx.clientX && bx === xx.clientY || (Fx.inputIndex = Lx.Move, this._onInputChanged(px, gx, Fx)), Fx.inputIndex = Px + 2, px === ox.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : xx.pointerId && this._elementToAttachTo.hasPointerCapture?.(xx.pointerId) && this._elementToAttachTo.releasePointerCapture(xx.pointerId), this._onInputChanged(px, gx, Fx), px === ox.Touch && this._onDeviceDisconnected(px, gx)
          }
        }, this._pointerCancelTouch = xx => {
          const px = this._activeTouchIds.indexOf(xx);
          if (-1 === px) return;
          this._elementToAttachTo.hasPointerCapture?.(xx) && this._elementToAttachTo.releasePointerCapture(xx), this._inputs[ox.Touch][px][Lx.LeftClick] = 0;
          const gx = Dx.CreateDeviceEvent(ox.Touch, px, Lx.LeftClick, 0, this, this._elementToAttachTo, xx);
          this._onInputChanged(ox.Touch, px, gx), this._activeTouchIds[px] = -1, this._onDeviceDisconnected(ox.Touch, px)
        }, this._pointerCancelEvent = xx => {
          if ("mouse" === xx.pointerType) {
            const xx = this._inputs[ox.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let px = Lx.LeftClick; px <= Lx.BrowserForward; px++)
              if (1 === xx[px]) {
                xx[px] = 0;
                const gx = Dx.CreateDeviceEvent(ox.Mouse, 0, px, 0, this, this._elementToAttachTo);
                this._onInputChanged(ox.Mouse, 0, gx)
              }
          } else this._pointerCancelTouch(xx.pointerId)
        }, this._pointerLeaveEvent = xx => {
          "pen" === xx.pointerType && this._pointerCancelTouch(xx.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let xx = !1;
        const px = function() {};
        try {
          const gx = Object.defineProperty({}, "passive", {
            get: function() {
              xx = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", px, gx), this._elementToAttachTo.removeEventListener("test", px, gx)
        } catch (gx) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(ox.Mouse)) {
            const xx = this._inputs[ox.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let px = Lx.LeftClick; px <= Lx.BrowserForward; px++)
              if (1 === xx[px]) {
                xx[px] = 0;
                const gx = Dx.CreateDeviceEvent(ox.Mouse, 0, px, 0, this, this._elementToAttachTo);
                this._onInputChanged(ox.Mouse, 0, gx)
              }
          }
          if (this.isDeviceAvailable(ox.Touch)) {
            const xx = this._inputs[ox.Touch];
            for (let px = 0; px < this._activeTouchIds.length; px++) {
              const gx = this._activeTouchIds[px];
              if (this._elementToAttachTo.hasPointerCapture?.(gx) && this._elementToAttachTo.releasePointerCapture(gx), -1 !== gx && 1 === xx[px]?.[Lx.LeftClick]) {
                xx[px][Lx.LeftClick] = 0;
                const Zx = Dx.CreateDeviceEvent(ox.Touch, px, Lx.LeftClick, 0, this, this._elementToAttachTo, gx);
                this._onInputChanged(ox.Touch, px, Zx), this._activeTouchIds[px] = -1, this._onDeviceDisconnected(ox.Touch, px)
              }
            }
          }
        }, this._pointerWheelEvent = xx => {
          const px = ox.Mouse;
          this._inputs[px] || (this._inputs[px] = []), this._inputs[px][0] || (this._pointerActive = !0, this._registerDevice(px, 0, Qx));
          const gx = this._inputs[px][0];
          if (gx) {
            gx[Lx.MouseWheelX] = xx.deltaX || 0, gx[Lx.MouseWheelY] = xx.deltaY || xx.wheelDelta || 0, gx[Lx.MouseWheelZ] = xx.deltaZ || 0;
            const Zx = xx;
            void 0 === xx.pointerId && (xx.pointerId = this._mouseId), 0 !== gx[Lx.MouseWheelX] && (Zx.inputIndex = Lx.MouseWheelX, this._onInputChanged(px, 0, Zx)), 0 !== gx[Lx.MouseWheelY] && (Zx.inputIndex = Lx.MouseWheelY, this._onInputChanged(px, 0, Zx)), 0 !== gx[Lx.MouseWheelZ] && (Zx.inputIndex = Lx.MouseWheelZ, this._onInputChanged(px, 0, Zx))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = xx => {
          xx.buttons > 1 && this._pointerCancelEvent(xx)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!xx && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(ox.Mouse)) {
            const xx = this._inputs[ox.Mouse][0];
            xx[Lx.MouseWheelX] = 0, xx[Lx.MouseWheelY] = 0, xx[Lx.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = xx => {
          this._addGamePad(xx.gamepad)
        }, this._gamepadDisconnectedEvent = xx => {
          if (this._gamepads) {
            const px = this._getGamepadDeviceType(xx.gamepad.id),
              gx = xx.gamepad.index;
            this._unregisterDevice(px, gx), delete this._gamepads[gx]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(xx, px, gx) {
        const Zx = navigator.getGamepads()[px];
        if (Zx && xx === this._gamepads[px]) {
          const Px = this._inputs[xx][px];
          gx >= Zx.buttons.length ? Px[gx] = Zx.axes[gx - Zx.buttons.length].valueOf() : Px[gx] = Zx.buttons[gx].value
        }
      }
      _getGamepadDeviceType(xx) {
        return -1 !== xx.indexOf("054c") ? -1 !== xx.indexOf("0ce6") ? ox.DualSense : ox.DualShock : -1 !== xx.indexOf("Xbox One") || -1 !== xx.search("Xbox 360") || -1 !== xx.search("xinput") || -1 !== xx.indexOf("045e") && -1 === xx.indexOf("Surface Dock") ? ox.Xbox : -1 !== xx.indexOf("057e") ? ox.Switch : ox.Generic
      }
      _getPointerType(xx) {
        let px = ox.Mouse;
        return ("touch" === xx.pointerType || "pen" === xx.pointerType || xx.touches) && (px = ox.Touch), px
      }
    }
    class Wx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = px, this.deviceSlot = gx, this.onInputChangedObservable = new bx.d, this._deviceInputSystem = xx
      }
      getInput(xx) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, xx)
      }
    }
    class tx {
      constructor(xx) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = xx => {
          for (let px = 0; px < this._devices.length; px++) {
            const gx = this._devices[px];
            for (const Zx in gx) {
              const gx = +Zx;
              xx._addDevice(new Wx(this._deviceInputSystem, px, gx))
            }
          }
          this._registeredManagers.push(xx)
        }, this.unregisterManager = xx => {
          const px = this._registeredManagers.indexOf(xx);
          px > -1 && this._registeredManagers.splice(px, 1)
        };
        const px = Object.keys(ox).length / 2;
        this._devices = new Array(px);
        const gx = (xx, px) => {
            this._devices[xx] || (this._devices[xx] = new Array), this._devices[xx][px] || (this._devices[xx][px] = px);
            for (const gx of this._registeredManagers) {
              const Zx = new Wx(this._deviceInputSystem, xx, px);
              gx._addDevice(Zx)
            }
          },
          Zx = (xx, px) => {
            this._devices[xx]?.[px] && delete this._devices[xx][px];
            for (const gx of this._registeredManagers) gx._removeDevice(xx, px)
          },
          Px = (xx, px, gx) => {
            if (gx)
              for (const Zx of this._registeredManagers) Zx._onInputChanged(xx, px, gx)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new Jx(gx, Zx, Px) : this._deviceInputSystem = new Kx(xx, gx, Zx, Px)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class Ox {
      getDeviceSource(xx, px) {
        if (void 0 === px) {
          if (void 0 === this._firstDevice[xx]) return null;
          px = this._firstDevice[xx]
        }
        return this._devices[xx] && void 0 !== this._devices[xx][px] ? this._devices[xx][px] : null
      }
      getDeviceSources(xx) {
        return this._devices[xx] ? this._devices[xx].filter((xx => !!xx)) : []
      }
      constructor(xx) {
        const px = Object.keys(ox).length / 2;
        this._devices = new Array(px), this._firstDevice = new Array(px), this._engine = xx, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new tx(xx)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new bx.d((xx => {
          for (const px of this._devices)
            if (px)
              for (const gx of px) gx && this.onDeviceConnectedObservable.notifyObserver(xx, gx)
        })), this.onDeviceDisconnectedObservable = new bx.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = xx.sG.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.sG.remove(this._onDisposeObserver)
      }
      _addDevice(xx) {
        this._devices[xx.deviceType] || (this._devices[xx.deviceType] = []), this._devices[xx.deviceType][xx.deviceSlot] || (this._devices[xx.deviceType][xx.deviceSlot] = xx, this._updateFirstDevices(xx.deviceType)), this.onDeviceConnectedObservable.notifyObservers(xx)
      }
      _removeDevice(xx, px) {
        const gx = this._devices[xx]?.[px];
        this.onDeviceDisconnectedObservable.notifyObservers(gx), this._devices[xx]?.[px] && delete this._devices[xx][px], this._updateFirstDevices(xx)
      }
      _onInputChanged(xx, px, gx) {
        this._devices[xx]?.[px]?.onInputChangedObservable.notifyObservers(gx)
      }
      _updateFirstDevices(xx) {
        switch (xx) {
          case ox.Keyboard:
          case ox.Mouse:
            this._firstDevice[xx] = 0;
            break;
          case ox.Touch:
          case ox.DualSense:
          case ox.DualShock:
          case ox.Xbox:
          case ox.Switch:
          case ox.Generic: {
            delete this._firstDevice[xx];
            const px = this._devices[xx];
            if (px)
              for (let gx = 0; gx < px.length; gx++)
                if (px[gx]) {
                  this._firstDevice[xx] = gx;
                  break
                } break
          }
        }
      }
    }
    var Vx = gx(44306);
    class Mx {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get hb() {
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
      set hb(xx) {
        this._doubleClick = xx
      }
      set hasSwiped(xx) {
        this._hasSwiped = xx
      }
      set ignore(xx) {
        this._ignore = xx
      }
    }
    class Gx {
      constructor(xx) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new kx.m(0, 0), this._previousStartingPointerPosition = new kx.m(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = xx || Yx.b.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(xx) {
        return this._meshUnderPointerId[xx] || null
      }
      get unTranslatedPointer() {
        return new kx.m(this._unTranslatedPointerX, this._unTranslatedPointerY)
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
        const px = this._scene.uN().getInputElementClientRect();
        px && (this._pointerX = xx.clientX - px.left, this._pointerY = xx.clientY - px.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(xx, px) {
        const gx = this._scene,
          Zx = gx.uN(),
          Px = Zx.getInputElement();
        Px && (Px.tabIndex = Zx.canvasTabIndex, gx.doNotHandleCursors || (Px.style.cursor = gx.defaultCursor)), this._setCursorAndPointerOverMesh(xx, px, gx);
        for (const Fx of gx._pointerMoveStage) {
          xx = xx || this._pickMove(px);
          const gx = !!xx?.pickedMesh;
          xx = Fx.action(this._unTranslatedPointerX, this._unTranslatedPointerY, xx, gx, Px)
        }
        const Ux = px.inputIndex >= Lx.MouseWheelX && px.inputIndex <= Lx.MouseWheelZ ? hx.e.POINTERWHEEL : hx.e.POINTERMOVE;
        let bx;
        gx.onPointerMove && (xx = xx || this._pickMove(px), gx.onPointerMove(px, xx, Ux)), xx ? (bx = new hx.h(Ux, px, xx), this._setRayOnPointerInfo(xx, px)) : (bx = new hx.h(Ux, px, null, this), this._movePointerInfo = bx), gx.onPointerObservable.hasObservers() && gx.onPointerObservable.notifyObservers(bx, Ux)
      }
      _setRayOnPointerInfo(xx, px) {
        const gx = this._scene;
        xx && Vx.e._IsPickingAvailable && (xx.ray || (xx.ray = gx.createPickingRay(px.offsetX, px.offsetY, kx.b.Identity(), gx.activeCamera)))
      }
      _addCameraPointerObserver(xx, px) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(xx, px)
      }
      _removeCameraPointerObserver(xx) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(xx)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(xx, px, gx) {
        const Zx = this._scene,
          Px = new hx.g(gx, px, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return xx && (Px.originalPickingInfo = xx, Px.ray = xx.ray, "xr-near" === px.pointerType && xx.originMesh && (Px.nearInteractionPickingInfo = xx)), Zx.onPrePointerObservable.notifyObservers(Px, gx), !!Px.skipOnPointerObservable
      }
      _pickMove(xx) {
        const px = this._scene,
          gx = px.Cw(this._unTranslatedPointerX, this._unTranslatedPointerY, px.pointerMovePredicate, px.pointerMoveFastCheck, px.cameraToUseForPointers, px.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(gx, xx, px), gx
      }
      _updateMeshUnderPointer() {
        const xx = this._scene;
        if (!xx.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || xx.skipPointerMovePicking || !xx.cameraToUseForPointers && !xx.activeCamera) return;
        this._ensurePointerMovePredicate();
        const px = this._pointerX,
          gx = this._pointerY,
          Zx = this._unTranslatedPointerX,
          Px = this._unTranslatedPointerY;
        for (const Ux of this._latestPointerMoveEvents.values()) this._pointerX = Ux.pointerX, this._pointerY = Ux.pointerY, this._unTranslatedPointerX = Ux.unTranslatedPointerX, this._unTranslatedPointerY = Ux.unTranslatedPointerY, this._pickMove(Ux.event);
        this._pointerX = px, this._pointerY = gx, this._unTranslatedPointerX = Zx, this._unTranslatedPointerY = Px
      }
      _ensurePointerMovePredicate() {
        const xx = this._scene;
        xx.pointerMovePredicate || (xx.pointerMovePredicate = px => (px._isPointerMovePickable ?? px.xI) && px.isVisible && px.isReady() && px.isEnabled() && (px.enablePointerMoveEvents || xx.constantlyUpdateMeshUnderPointer || null !== px._getActionManagerForTrigger()) && (!xx.cameraToUseForPointers || 0 !== (xx.cameraToUseForPointers.layerMask & px.layerMask)))
      }
      _setCursorAndPointerOverMesh(xx, px, gx) {
        const Zx = gx.uN().getInputElement();
        if (xx?.pickedMesh) {
          if (this.setPointerOverMesh(xx.pickedMesh, px.pointerId, xx, px), !gx.doNotHandleCursors && Zx && this._pointerOverMesh) {
            const xx = this._pointerOverMesh._getActionManagerForTrigger();
            xx && xx.hasPointerTriggers && (Zx.style.cursor = xx.hoverCursor || gx.hoverCursor)
          }
        } else this.setPointerOverMesh(null, px.pointerId, xx, px)
      }
      simulatePointerMove(xx, px) {
        const gx = new PointerEvent("pointermove", px);
        gx.inputIndex = Lx.Move, this._checkPrePointerObservable(xx, gx, hx.e.POINTERMOVE) || this._processPointerMove(xx, gx)
      }
      simulatePointerDown(xx, px) {
        const gx = new PointerEvent("pointerdown", px);
        gx.inputIndex = gx.button + 2, this._checkPrePointerObservable(xx, gx, hx.e.POINTERDOWN) || this._processPointerDown(xx, gx)
      }
      _processPointerDown(xx, px) {
        const gx = this._scene;
        if (xx?.pickedMesh) {
          this._pickedDownMesh = xx.pickedMesh;
          const Zx = xx.pickedMesh._getActionManagerForTrigger();
          if (Zx) {
            if (Zx.hasPickTriggers) switch (Zx.processTrigger(5, new Nx(xx.pickedMesh, gx.pointerX, gx.pointerY, xx.pickedMesh, px, xx)), px.button) {
              case 0:
                Zx.processTrigger(2, new Nx(xx.pickedMesh, gx.pointerX, gx.pointerY, xx.pickedMesh, px, xx));
                break;
              case 1:
                Zx.processTrigger(4, new Nx(xx.pickedMesh, gx.pointerX, gx.pointerY, xx.pickedMesh, px, xx));
                break;
              case 2:
                Zx.processTrigger(3, new Nx(xx.pickedMesh, gx.pointerX, gx.pointerY, xx.pickedMesh, px, xx))
            }
            Zx.hasSpecificTrigger(8) && window.setTimeout((() => {
              const xx = gx.Cw(this._unTranslatedPointerX, this._unTranslatedPointerY, (xx => xx.xI && xx.isVisible && xx.isReady() && xx.actionManager && xx.actionManager.hasSpecificTrigger(8) && xx === this._pickedDownMesh), !1, gx.cameraToUseForPointers);
              xx?.pickedMesh && Zx && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > Gx.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, Zx.processTrigger(8, Nx.CreateNew(xx.pickedMesh, px)))
            }), Gx.LongPressDelay)
          }
        } else
          for (const Ux of gx._pointerDownStage) xx = Ux.action(this._unTranslatedPointerX, this._unTranslatedPointerY, xx, px, !1);
        let Zx;
        const Px = hx.e.POINTERDOWN;
        xx ? (gx.onPointerDown && gx.onPointerDown(px, xx, Px), Zx = new hx.h(Px, px, xx), this._setRayOnPointerInfo(xx, px)) : Zx = new hx.h(Px, px, null, this), gx.onPointerObservable.hasObservers() && gx.onPointerObservable.notifyObservers(Zx, Px)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(xx, px, gx) {
        const Zx = new PointerEvent("pointerup", px);
        Zx.inputIndex = Lx.Move;
        const Px = new Mx;
        gx ? Px.hb = !0 : Px.singleClick = !0, this._checkPrePointerObservable(xx, Zx, hx.e.POINTERUP) || this._processPointerUp(xx, Zx, Px)
      }
      _processPointerUp(xx, px, gx) {
        const Zx = this._scene;
        if (xx?.pickedMesh) {
          if (this._pickedUpMesh = xx.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (Zx.onPointerPick && Zx.onPointerPick(px, xx), gx.singleClick && !gx.ignore && Zx.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const gx = hx.e.POINTERPICK,
              Px = new hx.h(gx, px, xx);
            this._setRayOnPointerInfo(xx, px), Zx.onPointerObservable.notifyObservers(Px, gx)
          }
          const Px = xx.pickedMesh._getActionManagerForTrigger();
          if (Px && !gx.ignore) {
            Px.processTrigger(7, Nx.CreateNew(xx.pickedMesh, px, xx)), !gx.hasSwiped && gx.singleClick && Px.processTrigger(1, Nx.CreateNew(xx.pickedMesh, px, xx));
            const Zx = xx.pickedMesh._getActionManagerForTrigger(6);
            gx.hb && Zx && Zx.processTrigger(6, Nx.CreateNew(xx.pickedMesh, px, xx))
          }
        } else if (!gx.ignore)
          for (const Px of Zx._pointerUpStage) xx = Px.action(this._unTranslatedPointerX, this._unTranslatedPointerY, xx, px, gx.hb);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const xx = this._pickedDownMesh._getActionManagerForTrigger(16);
          xx && xx.processTrigger(16, Nx.CreateNew(this._pickedDownMesh, px))
        }
        if (!gx.ignore) {
          const Px = new hx.h(hx.e.POINTERUP, px, xx);
          if (this._setRayOnPointerInfo(xx, px), Zx.onPointerObservable.notifyObservers(Px, hx.e.POINTERUP), Zx.onPointerUp && Zx.onPointerUp(px, xx, hx.e.POINTERUP), !gx.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let Px = 0;
            if (gx.singleClick ? Px = hx.e.POINTERTAP : gx.hb && (Px = hx.e.POINTERDOUBLETAP), Px) {
              const gx = new hx.h(Px, px, xx);
              Zx.onPointerObservable.hasObservers() && Zx.onPointerObservable.hasSpecificMask(Px) && Zx.onPointerObservable.notifyObservers(gx, Px)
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
          px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Px = this._scene,
          Ux = Px.uN();
        Zx || (Zx = Ux.getInputElement()), this._alreadyAttached && this.detachControl(), Zx && (this._alreadyAttachedTo = Zx), this._deviceSourceManager = new Ox(Ux), this._initActionManager = xx => {
          if (!this._meshPickProceed) {
            const px = Px.skipPointerUpPicking || 0 === Px._registeredActions && !this._checkForPicking() && !Px.onPointerUp ? null : Px.Cw(this._unTranslatedPointerX, this._unTranslatedPointerY, Px.pointerUpPredicate, Px.pointerUpFastCheck, Px.cameraToUseForPointers, Px.pointerUpTrianglePredicate);
            this._currentPickResult = px, px && (xx = px.hit && px.pickedMesh ? px.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return xx
        }, this._delayedSimpleClick = (xx, px, gx) => {
          if ((Date.now() - this._previousStartingPointerTime > Gx.DoubleClickDelay && !this._doubleClickOccured || xx !== this._previousButtonPressed) && (this._doubleClickOccured = !1, px.singleClick = !0, px.ignore = !1, this._delayedClicks[xx])) {
            const px = this._delayedClicks[xx].evt,
              gx = hx.e.POINTERTAP,
              Zx = new hx.h(gx, px, this._currentPickResult);
            Px.onPointerObservable.hasObservers() && Px.onPointerObservable.hasSpecificMask(gx) && Px.onPointerObservable.notifyObservers(Zx, gx), this._delayedClicks[xx] = null
          }
        }, this._initClickEvent = (xx, px, gx, Zx) => {
          const Px = new Mx;
          this._currentPickResult = null;
          let Ux = null,
            bx = xx.hasSpecificMask(hx.e.POINTERPICK) || px.hasSpecificMask(hx.e.POINTERPICK) || xx.hasSpecificMask(hx.e.POINTERTAP) || px.hasSpecificMask(hx.e.POINTERTAP) || xx.hasSpecificMask(hx.e.POINTERDOUBLETAP) || px.hasSpecificMask(hx.e.POINTERDOUBLETAP);
          !bx && nx && (Ux = this._initActionManager(Ux, Px), Ux && (bx = Ux.hasPickTriggers));
          let Fx = !1;
          if (bx = bx && !this._isMultiTouchGesture, bx) {
            const bx = gx.button;
            if (Px.hasSwiped = this._isPointerSwiping(), !Px.hasSwiped) {
              let fx = !Gx.ExclusiveDoubleClickMode;
              if (fx || (fx = !xx.hasSpecificMask(hx.e.POINTERDOUBLETAP) && !px.hasSpecificMask(hx.e.POINTERDOUBLETAP), fx && !nx.HasSpecificTrigger(6) && (Ux = this._initActionManager(Ux, Px), Ux && (fx = !Ux.hasSpecificTrigger(6)))), fx)(Date.now() - this._previousStartingPointerTime > Gx.DoubleClickDelay || bx !== this._previousButtonPressed) && (Px.singleClick = !0, Zx(Px, this._currentPickResult), Fx = !0);
              else {
                const xx = {
                  evt: gx,
                  clickInfo: Px,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, bx, Px, Zx), Gx.DoubleClickDelay)
                };
                this._delayedClicks[bx] = xx
              }
              let zx = xx.hasSpecificMask(hx.e.POINTERDOUBLETAP) || px.hasSpecificMask(hx.e.POINTERDOUBLETAP);
              !zx && nx.HasSpecificTrigger(6) && (Ux = this._initActionManager(Ux, Px), Ux && (zx = Ux.hasSpecificTrigger(6))), zx && (bx === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < Gx.DoubleClickDelay && !this._doubleClickOccured ? (Px.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = bx, Gx.ExclusiveDoubleClickMode ? (this._delayedClicks[bx] && (clearTimeout(this._delayedClicks[bx]?.timeoutId), this._delayedClicks[bx] = null), Zx(Px, this._previousPickResult)) : Zx(Px, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, Px.hb = !0, Px.ignore = !1, Gx.ExclusiveDoubleClickMode && this._delayedClicks[bx] && (clearTimeout(this._delayedClicks[bx]?.timeoutId), this._delayedClicks[bx] = null), Zx(Px, this._currentPickResult)), Fx = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = bx))
            }
          }
          Fx || Zx(Px, this._currentPickResult)
        }, this._onPointerMove = xx => {
          if (this._updatePointerPosition(xx), this._latestPointerMoveEvents.set(xx.pointerId, {
              event: xx,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > Gx.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > Gx.DragMovementThreshold), Ux.isPointerLock && Ux._verifyPointerLock(), this._checkPrePointerObservable(null, xx, xx.inputIndex >= Lx.MouseWheelX && xx.inputIndex <= Lx.MouseWheelZ ? hx.e.POINTERWHEEL : hx.e.POINTERMOVE)) return;
          if (!Px.cameraToUseForPointers && !Px.activeCamera) return;
          if (Px.skipPointerMovePicking) return void this._processPointerMove(new wx.d, xx);
          this._ensurePointerMovePredicate();
          const px = Px._registeredActions > 0 || Px.constantlyUpdateMeshUnderPointer ? this._pickMove(xx) : null;
          this._processPointerMove(px, xx)
        }, this._onPointerDown = xx => {
          const px = this._activePointerIds.indexOf(-1);
          if (-1 === px ? this._activePointerIds.push(xx.pointerId) : this._activePointerIds[px] = xx.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, Gx.ExclusiveDoubleClickMode)
            for (let Zx = 0; Zx < this._delayedClicks.length; Zx++)
              if (this._delayedClicks[Zx])
                if (xx.button === Zx) clearTimeout(this._delayedClicks[Zx]?.timeoutId);
                else {
                  const xx = this._delayedClicks[Zx].clickInfo;
                  this._doubleClickOccured = !1, xx.singleClick = !0, xx.ignore = !1;
                  const px = this._delayedClicks[Zx].evt,
                    gx = hx.e.POINTERTAP,
                    Ux = new hx.h(gx, px, this._currentPickResult);
                  Px.onPointerObservable.hasObservers() && Px.onPointerObservable.hasSpecificMask(gx) && Px.onPointerObservable.notifyObservers(Ux, gx), this._delayedClicks[Zx] = null
                } if (this._updatePointerPosition(xx), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = xx.button), Px.preventDefaultOnPointerDown && Zx && (xx.preventDefault(), Zx.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, xx, hx.e.POINTERDOWN)) return;
          if (!Px.cameraToUseForPointers && !Px.activeCamera) return;
          let gx;
          this._pointerCaptures[xx.pointerId] = !0, Px.pointerDownPredicate || (Px.pointerDownPredicate = xx => xx.xI && xx.isVisible && xx.isReady() && xx.isEnabled() && (!Px.cameraToUseForPointers || 0 !== (Px.cameraToUseForPointers.layerMask & xx.layerMask))), this._pickedDownMesh = null, gx = Px.skipPointerDownPicking || 0 === Px._registeredActions && !this._checkForPicking() && !Px.onPointerDown ? new wx.d : Px.Cw(this._unTranslatedPointerX, this._unTranslatedPointerY, Px.pointerDownPredicate, Px.pointerDownFastCheck, Px.cameraToUseForPointers, Px.pointerDownTrianglePredicate), this._processPointerDown(gx, xx)
        }, this._onPointerUp = xx => {
          const px = this._activePointerIds.indexOf(xx.pointerId); - 1 !== px && (this._activePointerIds[px] = -1, this._activePointerIdsCount--, "touch" === xx.pointerType && this._latestPointerMoveEvents.delete(xx.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(xx), Px.preventDefaultOnPointerUp && Zx && (xx.preventDefault(), Zx.focus()), this._initClickEvent(Px.onPrePointerObservable, Px.onPointerObservable, xx, ((px, gx) => {
            if (Px.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !px.ignore)) {
              if (this._checkPrePointerObservable(null, xx, hx.e.POINTERUP)) return this._swipeButtonPressed === xx.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === xx.buttons && (this._pointerCaptures[xx.pointerId] = !1));
              px.hasSwiped || (px.singleClick && Px.onPrePointerObservable.hasSpecificMask(hx.e.POINTERTAP) && this._checkPrePointerObservable(null, xx, hx.e.POINTERTAP) && (this._skipPointerTap = !0), px.hb && Px.onPrePointerObservable.hasSpecificMask(hx.e.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, xx, hx.e.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[xx.pointerId] ? (0 === xx.buttons && (this._pointerCaptures[xx.pointerId] = !1), (Px.cameraToUseForPointers || Px.activeCamera) && (Px.pointerUpPredicate || (Px.pointerUpPredicate = xx => xx.xI && xx.isVisible && xx.isReady() && xx.isEnabled() && (!Px.cameraToUseForPointers || 0 !== (Px.cameraToUseForPointers.layerMask & xx.layerMask))), !this._meshPickProceed && (nx && nx.HasTriggers || this._checkForPicking() || Px.onPointerUp) && this._initActionManager(null, px), gx || (gx = this._currentPickResult), this._processPointerUp(gx, xx, px), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === xx.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === xx.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = xx => {
          const px = Xx.b.KEYDOWN;
          if (Px.onPreKeyboardObservable.hasObservers()) {
            const gx = new Xx.f(px, xx);
            if (Px.onPreKeyboardObservable.notifyObservers(gx, px), gx.skipOnKeyboardObservable) return
          }
          if (Px.onKeyboardObservable.hasObservers()) {
            const gx = new Xx.g(px, xx);
            Px.onKeyboardObservable.notifyObservers(gx, px)
          }
          Px.actionManager && Px.actionManager.processTrigger(14, Nx.CreateNewFromScene(Px, xx))
        }, this._onKeyUp = xx => {
          const px = Xx.b.KEYUP;
          if (Px.onPreKeyboardObservable.hasObservers()) {
            const gx = new Xx.f(px, xx);
            if (Px.onPreKeyboardObservable.notifyObservers(gx, px), gx.skipOnKeyboardObservable) return
          }
          if (Px.onKeyboardObservable.hasObservers()) {
            const gx = new Xx.g(px, xx);
            Px.onKeyboardObservable.notifyObservers(gx, px)
          }
          Px.actionManager && Px.actionManager.processTrigger(15, Nx.CreateNewFromScene(Px, xx))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((Zx => {
          Zx.deviceType === ox.Mouse ? Zx.onInputChangedObservable.add((Px => {
            this._originMouseEvent = Px, Px.inputIndex === Lx.LeftClick || Px.inputIndex === Lx.MiddleClick || Px.inputIndex === Lx.RightClick || Px.inputIndex === Lx.BrowserBack || Px.inputIndex === Lx.BrowserForward ? px && 1 === Zx.getInput(Px.inputIndex) ? this._onPointerDown(Px) : xx && 0 === Zx.getInput(Px.inputIndex) && this._onPointerUp(Px) : gx && (Px.inputIndex === Lx.Move ? this._onPointerMove(Px) : Px.inputIndex !== Lx.MouseWheelX && Px.inputIndex !== Lx.MouseWheelY && Px.inputIndex !== Lx.MouseWheelZ || this._onPointerMove(Px))
          })) : Zx.deviceType === ox.Touch ? Zx.onInputChangedObservable.add((Px => {
            Px.inputIndex === Lx.LeftClick && (px && 1 === Zx.getInput(Px.inputIndex) ? (this._onPointerDown(Px), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : xx && 0 === Zx.getInput(Px.inputIndex) && (this._onPointerUp(Px), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), gx && Px.inputIndex === Lx.Move && this._onPointerMove(Px)
          })) : Zx.deviceType === ox.Keyboard && Zx.onInputChangedObservable.add((xx => {
            "keydown" === xx.type ? this._onKeyDown(xx) : "keyup" === xx.type && this._onKeyUp(xx)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[px] === xx && (!xx || !xx._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const Px = this._meshUnderPointerId[px];
        let Ux;
        Px && (Ux = Px._getActionManagerForTrigger(10), Ux && Ux.processTrigger(10, new Nx(Px, this._pointerX, this._pointerY, xx, Zx, {
          pointerId: px
        }))), xx ? (this._meshUnderPointerId[px] = xx, this._pointerOverMesh = xx, Ux = xx._getActionManagerForTrigger(9), Ux && Ux.processTrigger(9, new Nx(xx, this._pointerX, this._pointerY, xx, Zx, {
          pointerId: px,
          pickResult: gx
        }))) : (delete this._meshUnderPointerId[px], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: xx,
          pointerId: px
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(xx) {
        this._pointerOverMesh === xx && (this._pointerOverMesh = null), this._pickedDownMesh === xx && (this._pickedDownMesh = null), this._pickedUpMesh === xx && (this._pickedUpMesh = null);
        for (const px in this._meshUnderPointerId) this._meshUnderPointerId[px] === xx && delete this._meshUnderPointerId[px]
      }
    }
    Gx.DragMovementThreshold = 10, Gx.LongPressDelay = 500, Gx.DoubleClickDelay = 300, Gx.ExclusiveDoubleClickMode = !1;
    var Sx = gx(44065),
      ux = gx(40779),
      ix = gx(41373);
    class rx {
      static get UniqueId() {
        const xx = this._UniqueIdCounter;
        return this._UniqueIdCounter++, xx
      }
    }
    rx._UniqueIdCounter = 1;
    var mx = gx(44160),
      Ex = gx(44308),
      jx = gx(40677);
    class Rx {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var Ax, xp, pp, gp, Zp, Pp, Up, bp, Fp, fp, zp, kp, sp, ap, wp, Np, lp, Ip, cp, vp, dp, Yp, qp, hp, np, op, Lp, Tp, Cp, Hp, Bp, ep, Xp, yp, Dp, Jp, Qp, Kp, Wp, tp, Op, Vp, Mp, Gp, Sp, ip, rp, mp, Ep, jp, Rp, Ap, xg, pg = gx(42401),
      gg = gx(40711);
    const Zg = new kx.s,
      Pg = new kx.s;
    var Ug;
    ! function(xx) {
      xx[xx.BackwardCompatible = 0] = "BackwardCompatible", xx[xx.Intermediate = 1] = "Intermediate", xx[xx.Aggressive = 2] = "Aggressive"
    }(Ug || (Ug = {}));
    class bg {
      static DefaultMaterialFactory(xx) {
        throw (0, qx.m)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, qx.m)("DefaultCollisionCoordinator")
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
        for (const px of this.skeletons) xx = xx.concat(px.bones);
        return xx
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(xx) {
        this._animationPropertiesOverride = xx
      }
      set onDispose(xx) {
        this._onDisposeObserver && this.sG.remove(this._onDisposeObserver), this._onDisposeObserver = this.sG.add(xx)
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
        return Gx.DragMovementThreshold
      }
      static set DragMovementThreshold(xx) {
        Gx.DragMovementThreshold = xx
      }
      static get LongPressDelay() {
        return Gx.LongPressDelay
      }
      static set LongPressDelay(xx) {
        Gx.LongPressDelay = xx
      }
      static get DoubleClickDelay() {
        return Gx.DoubleClickDelay
      }
      static set DoubleClickDelay(xx) {
        Gx.DoubleClickDelay = xx
      }
      static get ExclusiveDoubleClickMode() {
        return Gx.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(xx) {
        Gx.ExclusiveDoubleClickMode = xx
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? kx.o.ZeroReadOnly
      }
      bindEyePosition(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = this._eyePosition,
          Px = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          Ux = this.floatingOriginOffset,
          bx = Zg.set(Zx.x, Zx.y, Zx.z, Px ? -1 : 1),
          Fx = bx.subtractFromFloatsToRef(Ux.x, Ux.y, Ux.z, 0, Pg);
        return xx && (gx ? xx.setFloat3(px, Fx.x, Fx.y, Fx.z) : xx.setVector4(px, Fx)), bx
      }
      finalizeSceneUbo() {
        const xx = this.getSceneUniformBuffer(),
          px = this.bindEyePosition(null),
          gx = this.floatingOriginOffset;
        return xx.updateFloat4("vEyePosition", px.x - gx.x, px.y - gx.y, px.z - gx.z, px.w), xx.update(), xx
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
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), xx && (this._unObserveActiveCameras = (0, jx.g)(xx, (() => {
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
        return bg.DefaultMaterialFactory !== bg._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = bg.DefaultMaterialFactory(this)), this._defaultMaterial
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
        return this._collisionCoordinator || (this._collisionCoordinator = bg.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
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
      iUx(xx) {
        this._components.push(xx), this._transientComponents.push(xx);
        const px = xx;
        px.addFromContainer && px.serialize && this._serializableComponents.push(px)
      }
      _getComponent(xx) {
        for (const px of this._components)
          if (px.name === xx) return px;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(xx, px) {
        this._inputManager = new Gx(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new ux.c(.2, .2, .3, 1), this.onClearColorChangedObservable = new bx.d, this.ambientColor = new ux.b(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new bx.d, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.jH = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.sG = new bx.d, this._onDisposeObserver = null, this.onBeforeRenderObservable = new bx.d, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new bx.d, this.onAfterRenderCameraObservable = new bx.d, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new bx.d, this.onAfterAnimationsObservable = new bx.d, this.onBeforeDrawPhaseObservable = new bx.d, this.onAfterDrawPhaseObservable = new bx.d, this.onReadyObservable = new bx.d, this.onBeforeCameraRenderObservable = new bx.d, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new bx.d, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new bx.d, this.onAfterActiveMeshesEvaluationObservable = new bx.d, this.onBeforeParticlesRenderingObservable = new bx.d, this.onAfterParticlesRenderingObservable = new bx.d, this.onDataLoadedObservable = new bx.d, this.onNewCameraAddedObservable = new bx.d, this.onCameraRemovedObservable = new bx.d, this.onNewLightAddedObservable = new bx.d, this.onLightRemovedObservable = new bx.d, this.onNewGeometryAddedObservable = new bx.d, this.onGeometryRemovedObservable = new bx.d, this.onNewTransformNodeAddedObservable = new bx.d, this.onTransformNodeRemovedObservable = new bx.d, this.onNewMeshAddedObservable = new bx.d, this.onMeshRemovedObservable = new bx.d, this.onNewSkeletonAddedObservable = new bx.d, this.onSkeletonRemovedObservable = new bx.d, this.onNewParticleSystemAddedObservable = new bx.d, this.onParticleSystemRemovedObservable = new bx.d, this.onNewAnimationGroupAddedObservable = new bx.d, this.onAnimationGroupRemovedObservable = new bx.d, this.onNewMaterialAddedObservable = new bx.d, this.onNewMultiMaterialAddedObservable = new bx.d, this.onMaterialRemovedObservable = new bx.d, this.onMultiMaterialRemovedObservable = new bx.d, this.onNewTextureAddedObservable = new bx.d, this.onTextureRemovedObservable = new bx.d, this.onNewFrameGraphAddedObservable = new bx.d, this.onFrameGraphRemovedObservable = new bx.d, this.onNewObjectRendererAddedObservable = new bx.d, this.onObjectRendererRemovedObservable = new bx.d, this.onNewPostProcessAddedObservable = new bx.d, this.onPostProcessRemovedObservable = new bx.d, this.onNewEffectLayerAddedObservable = new bx.d, this.onEffectLayerRemovedObservable = new bx.d, this.onBeforeRenderTargetsRenderObservable = new bx.d, this.onAfterRenderTargetsRenderObservable = new bx.d, this.onBeforeStepObservable = new bx.d, this.onAfterStepObservable = new bx.d, this.onActiveCameraChanged = new bx.d, this.onActiveCamerasChanged = new bx.d, this.onBeforeRenderingGroupObservable = new bx.d, this.onAfterRenderingGroupObservable = new bx.d, this.onMeshImportedObservable = new bx.d, this.onAnimationFileImportedObservable = new bx.d, this.onEnvironmentTextureChangedObservable = new bx.d, this.onMeshUnderPointerUpdatedObservable = new bx.d, this._registeredForLateAnimationBindings = new Fx.e(256), this._pointerPickingConfiguration = new Rx, this.onPrePointerObservable = new bx.d, this.onPointerObservable = new bx.d, this.onPreKeyboardObservable = new bx.d, this.onKeyboardObservable = new bx.d, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = bg.FOGMODE_NONE, this.fogColor = new ux.b(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.f4 = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new kx.o(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new Fx.e(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new Sx.c, this._activeIndices = new Sx.c, this._activeParticles = new Sx.c, this._activeBones = new Sx.c, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new Fx.i(256), this._processedMaterials = new Fx.i(256), this._renderTargets = new Fx.e(256), this._materialsRenderTargets = new Fx.e(256), this._activeParticleSystems = new Fx.i(256), this._activeSkeletons = new Fx.e(32), this._softwareSkinnedMeshes = new Fx.e(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = kx.b.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = vx.i.Create(), this._beforeClearStage = vx.i.Create(), this._beforeRenderTargetClearStage = vx.i.Create(), this._gatherRenderTargetsStage = vx.i.Create(), this._gatherActiveCameraRenderTargetsStage = vx.i.Create(), this._isReadyForMeshStage = vx.i.Create(), this._beforeEvaluateActiveMeshStage = vx.i.Create(), this._evaluateSubMeshStage = vx.i.Create(), this._preActiveMeshStage = vx.i.Create(), this._cameraDrawRenderTargetStage = vx.i.Create(), this._beforeCameraDrawStage = vx.i.Create(), this._beforeRenderTargetDrawStage = vx.i.Create(), this._beforeRenderingGroupDrawStage = vx.i.Create(), this._beforeRenderingMeshStage = vx.i.Create(), this._afterRenderingMeshStage = vx.i.Create(), this._afterRenderingGroupDrawStage = vx.i.Create(), this._afterCameraDrawStage = vx.i.Create(), this._afterCameraPostProcessStage = vx.i.Create(), this._afterRenderTargetDrawStage = vx.i.Create(), this._afterRenderTargetPostProcessStage = vx.i.Create(), this._afterRenderStage = vx.i.Create(), this._pointerMoveStage = vx.i.Create(), this._pointerDownStage = vx.i.Create(), this._pointerUpStage = vx.i.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new bx.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const gx = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...px
        };
        this.defaultCameraLayerMask = gx.defaultCameraLayerMask, this.defaultRenderableLayerMask = gx.defaultRenderableLayerMask, xx = this._engine = xx || Yx.b.LastCreatedEngine, gx.virtual ? xx._virtualScenes.push(this) : (Yx.b._LastCreatedScene = this, xx.scenes.push(this)), (xx.getCreationOptions().useLargeWorldRendering || px?.useFloatingOrigin) && ((0, Ix.d)(), this._floatingOriginScene = this, Ix.c.pG = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new cx.d(this), lx.d && (this.postProcessManager = new lx.d(this)), (0, dx.o)() && this.attachControl(), this._createUbo(), sx.d && (this._imageProcessingConfiguration = new sx.d), this.setDefaultCandidateProviders(), gx.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = gx.useMaterialMeshMap, this.useClonedMeshMap = gx.useClonedMeshMap, px && px.virtual || xx.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(xx) {
        return this._defaultSubMeshCandidates.data = xx.iH, this._defaultSubMeshCandidates.length = xx.iH.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = xx => this._getDefaultSubMeshCandidates(xx), this.getIntersectingSubMeshCandidates = (xx, px) => this._getDefaultSubMeshCandidates(xx), this.getCollidingSubMeshCandidates = (xx, px) => this._getDefaultSubMeshCandidates(xx)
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
      isCachedMaterialInvalid(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== px || this._cachedMaterial !== xx || this._cachedVisibility !== gx
      }
      uN() {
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
      simulatePointerMove(xx, px) {
        return this._inputManager.simulatePointerMove(xx, px), this
      }
      simulatePointerDown(xx, px) {
        return this._inputManager.simulatePointerDown(xx, px), this
      }
      simulatePointerUp(xx, px, gx) {
        return this._inputManager.simulatePointerUp(xx, px, gx), this
      }
      isPointerCaptured() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(xx)
      }
      attachControl() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(xx, px, gx)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let xx, px = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const gx = this.uN(),
          Zx = gx.currentRenderPassId;
        gx.currentRenderPassId = this.activeCamera?.renderPassId ?? Zx;
        let Px = !0;
        for (this._pendingData.length > 0 && (Px = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && Px && (Px = this.depthPeelingRenderer.isReady()), px && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), xx = 0; xx < this.meshes.length; xx++) {
          const Zx = this.meshes[xx];
          if (!Zx.iH || 0 === Zx.iH.length) continue;
          if (!Zx.isReady(!0)) {
            Px = !1;
            continue
          }
          const Ux = Zx.hasThinInstances || "InstancedMesh" === Zx.getClassName() || "InstancedLinesMesh" === Zx.getClassName() || gx.getCaps().instancedArrays && Zx.instances.length > 0;
          for (let xx = 0, px = this._isReadyForMeshStage; xx < px.length; xx++) {
            px[xx].action(Zx, Ux) || (Px = !1)
          }
          if (!px) continue;
          const bx = Zx.material || this.defaultMaterial;
          if (bx)
            if (bx._storeEffectOnSubMeshes)
              for (const xx of Zx.iH) {
                const px = xx.jN();
                px && px.hasRenderTargetTextures && null != px.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(px) && (this._processedMaterials.push(px), this._materialsRenderTargets.concatWithNoDuplicate(px.getRenderTargetTextures()))
              } else bx.hasRenderTargetTextures && null != bx.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(bx) && (this._processedMaterials.push(bx), this._materialsRenderTargets.concatWithNoDuplicate(bx.getRenderTargetTextures()))
        }
        if (px) {
          for (xx = 0; xx < this._materialsRenderTargets.length; ++xx) {
            this._materialsRenderTargets.data[xx].isReadyForRendering() || (Px = !1)
          }
          for (xx = 0; xx < this.customRenderTargets.length; ++xx) {
            this.customRenderTargets[xx].isReadyForRendering() || (Px = !1)
          }
        }
        for (xx = 0; xx < this.geometries.length; xx++) {
          2 === this.geometries[xx].delayLoadState && (Px = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const Ux of this.activeCameras) Ux.isReady(!0) || (Px = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (Px = !1));
        for (const Ux of this.jH) Ux.isReady() || (Px = !1);
        if (this.proceduralTexturesEnabled)
          for (const Ux of this.proceduralTextures) Ux.isReady() || (Px = !1);
        if (this.layers)
          for (const Ux of this.layers) Ux.isReady() || (Px = !1);
        if (this.effectLayers)
          for (const Ux of this.effectLayers) Ux.isLayerReady() || (Px = !1);
        for (const Ux of this._isReadyChecks) Ux.isReady() || (Px = !1);
        return gx.areAllEffectsReady() || (Px = !1), gx.currentRenderPassId = Zx, Px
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
        const px = () => {
          xx(), setTimeout((() => {
            this.unregisterBeforeRender(px)
          }))
        };
        this.registerBeforeRender(px)
      }
      executeOnceBeforeRender(xx, px) {
        void 0 !== px ? setTimeout((() => {
          this._executeOnceBeforeRender(xx)
        }), px) : this._executeOnceBeforeRender(xx)
      }
      addPendingData(xx) {
        this._pendingData.push(xx)
      }
      removePendingData(xx) {
        const px = this.isLoading,
          gx = this._pendingData.indexOf(xx); - 1 !== gx && this._pendingData.splice(gx, 1), px && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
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
        const px = this._isReadyChecks.indexOf(xx); - 1 !== px && this._isReadyChecks.splice(px, 1)
      }
      executeWhenReady(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(xx), null === this._executeWhenReadyTimeoutId && this._checkIsReady(px)
      }
      async whenReadyAsync() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((px => {
          this.executeWhenReady((() => {
            px()
          }), xx)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Ux.d.Now;
        else if (this.onReadyTimeoutDuration > 0 && Ux.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(xx)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(xx)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = Ux.d.Now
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
      setTransformMatrix(xx, px, gx, Zx) {
        this._multiviewSceneUboIsActive = !!(gx && Zx && this._multiviewSceneUbo), this._viewUpdateFlag === xx.updateFlag && this._projectionUpdateFlag === px.updateFlag || (this._viewUpdateFlag = xx.updateFlag, this._projectionUpdateFlag = px.updateFlag, this._viewMatrix = xx, this._projectionMatrix = px, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new kx.b), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? ix.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = ix.d.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(gx, Zx) : this._sceneUbo.useUbo && (this._sceneUbo.Dgx("viewProjection", this._transformMatrix), this._sceneUbo.Dgx("view", this._viewMatrix), this._sceneUbo.Dgx("projection", this._projectionMatrix), this._sceneUbo.Dgx("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(xx, px) {
        const gx = "boolean" === typeof px ? px : px?.trackUBOsInFrame,
          Zx = new ax.b(this._engine, void 0, !1, xx ?? "Rl", void 0, gx);
        return Zx.addUniform("viewProjection", 16), Zx.addUniform("view", 16), Zx.addUniform("projection", 16), Zx.addUniform("vEyePosition", 4), Zx.addUniform("inverseProjection", 16), Zx
      }
      setSceneUniformBuffer(xx) {
        this._sceneUbo = xx, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : kx.o.ZeroReadOnly
      }
      getUniqueId() {
        return rx.UniqueId
      }
      Ibx(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(xx), xx._resyncLightSources(), xx.parent || xx._addToSceneRootNodes(), Px.b.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(xx)
          })), px)) {
          const px = xx.getChildMeshes();
          for (const xx of px) this.Ibx(xx)
        }
      }
      nG(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = this.meshes.indexOf(xx);
        if (-1 !== gx && (this.meshes.splice(gx, 1), xx.parent || xx._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(xx), this.onMeshRemovedObservable.notifyObservers(xx), px) {
          const px = xx.getChildMeshes();
          for (const xx of px) this.nG(xx)
        }
        return gx
      }
      addTransformNode(xx) {
        this._blockEntityCollection || xx.pG() === this && -1 !== xx._indexInSceneTransformNodesArray || (xx._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(xx), xx.parent || xx._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(xx))
      }
      removeTransformNode(xx) {
        const px = xx._indexInSceneTransformNodesArray;
        if (-1 !== px) {
          if (px !== this.transformNodes.length - 1) {
            const xx = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[px] = xx, xx._indexInSceneTransformNodesArray = px
          }
          xx._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), xx.parent || xx._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(xx), px
      }
      removeSkeleton(xx) {
        const px = this.skeletons.indexOf(xx);
        return -1 !== px && (this.skeletons.splice(px, 1), this.onSkeletonRemovedObservable.notifyObservers(xx), this._executeActiveContainerCleanup(this._activeSkeletons)), px
      }
      removeMorphTargetManager(xx) {
        const px = this.morphTargetManagers.indexOf(xx);
        return -1 !== px && this.morphTargetManagers.splice(px, 1), px
      }
      removeLight(xx) {
        const px = this.lights.indexOf(xx);
        if (-1 !== px) {
          for (const px of this.meshes) px._removeLightSource(xx, !1);
          this.lights.splice(px, 1), this.sortLightsByPriority(), xx.parent || xx._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(xx)
        }
        return px
      }
      removeCamera(xx) {
        const px = this.cameras.indexOf(xx);
        if (-1 !== px && (this.cameras.splice(px, 1), xx.parent || xx._removeFromSceneRootNodes()), this.activeCameras) {
          const px = this.activeCameras.indexOf(xx); - 1 !== px && this.activeCameras.splice(px, 1)
        }
        return this.activeCamera === xx && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(xx), px
      }
      removeParticleSystem(xx) {
        const px = this.jH.indexOf(xx);
        return -1 !== px && (this.jH.splice(px, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(xx), px
      }
      removeAnimation(xx) {
        const px = this.animations.indexOf(xx);
        return -1 !== px && this.animations.splice(px, 1), px
      }
      stopAnimation(xx, px, gx) {}
      removeAnimationGroup(xx) {
        const px = this.animationGroups.indexOf(xx);
        return -1 !== px && this.animationGroups.splice(px, 1), this.onAnimationGroupRemovedObservable.notifyObservers(xx), px
      }
      removeMultiMaterial(xx) {
        const px = this.multiMaterials.indexOf(xx);
        return -1 !== px && this.multiMaterials.splice(px, 1), this.onMultiMaterialRemovedObservable.notifyObservers(xx), px
      }
      removeMaterial(xx) {
        const px = xx._indexInSceneMaterialArray;
        if (-1 !== px && px < this.materials.length) {
          if (px !== this.materials.length - 1) {
            const xx = this.materials[this.materials.length - 1];
            this.materials[px] = xx, xx._indexInSceneMaterialArray = px
          }
          xx._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(xx), px
      }
      removeActionManager(xx) {
        const px = this.actionManagers.indexOf(xx);
        return -1 !== px && this.actionManagers.splice(px, 1), px
      }
      removeTexture(xx) {
        const px = this.textures.indexOf(xx);
        return -1 !== px && this.textures.splice(px, 1), this.onTextureRemovedObservable.notifyObservers(xx), px
      }
      removeFrameGraph(xx) {
        const px = this.frameGraphs.indexOf(xx);
        return -1 !== px && this.frameGraphs.splice(px, 1), this.onFrameGraphRemovedObservable.notifyObservers(xx), px
      }
      removeObjectRenderer(xx) {
        const px = this.objectRenderers.indexOf(xx);
        return -1 !== px && this.objectRenderers.splice(px, 1), this.onObjectRendererRemovedObservable.notifyObservers(xx), px
      }
      removePostProcess(xx) {
        const px = this.postProcesses.indexOf(xx);
        return -1 !== px && this.postProcesses.splice(px, 1), this.onPostProcessRemovedObservable.notifyObservers(xx), px
      }
      removeEffectLayer(xx) {
        const px = this.effectLayers.indexOf(xx);
        return -1 !== px && this.effectLayers.splice(px, 1), this.onEffectLayerRemovedObservable.notifyObservers(xx), px
      }
      addLight(xx) {
        if (!this._blockEntityCollection) {
          this.lights.push(xx), this.sortLightsByPriority(), xx.parent || xx._addToSceneRootNodes();
          for (const px of this.meshes) - 1 === px.lightSources.indexOf(xx) && (px.lightSources.push(xx), px._resyncLightSources());
          Px.b.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(xx)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(Ex.b.CompareLightsPriority)
      }
      addCamera(xx) {
        this._blockEntityCollection || (this.cameras.push(xx), Px.b.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(xx)
        })), xx.parent || xx._addToSceneRootNodes())
      }
      addSkeleton(xx) {
        this._blockEntityCollection || (this.skeletons.push(xx), Px.b.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(xx)
        })))
      }
      addParticleSystem(xx) {
        this._blockEntityCollection || (this.jH.push(xx), Px.b.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(xx)
        })))
      }
      addAnimation(xx) {
        this._blockEntityCollection || this.animations.push(xx)
      }
      addAnimationGroup(xx) {
        this._blockEntityCollection || (this.animationGroups.push(xx), Px.b.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(xx)
        })))
      }
      addMultiMaterial(xx) {
        this._blockEntityCollection || (this.multiMaterials.push(xx), Px.b.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(xx)
        })))
      }
      addMaterial(xx) {
        this._blockEntityCollection || xx.pG() === this && -1 !== xx._indexInSceneMaterialArray || (xx._indexInSceneMaterialArray = this.materials.length, this.materials.push(xx), Px.b.SetImmediate((() => {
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
        this.frameGraphs.push(xx), Px.b.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(xx)
        }))
      }
      addObjectRenderer(xx) {
        this.objectRenderers.push(xx), Px.b.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(xx)
        }))
      }
      addPostProcess(xx) {
        this._blockEntityCollection || (this.postProcesses.push(xx), Px.b.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(xx)
        })))
      }
      addEffectLayer(xx) {
        this._blockEntityCollection || (this.effectLayers.push(xx), Px.b.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(xx)
        })))
      }
      switchActiveCamera(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = xx, px && xx.attachControl())
      }
      setActiveCameraById(xx) {
        const px = this.getCameraById(xx);
        return px ? (this.activeCamera = px, px) : null
      }
      setActiveCameraByName(xx) {
        const px = this.getCameraByName(xx);
        return px ? (this.activeCamera = px, px) : null
      }
      getAnimationGroupByName(xx) {
        for (let px = 0; px < this.animationGroups.length; px++)
          if (this.animationGroups[px].name === xx) return this.animationGroups[px];
        return null
      }
      _getMaterial(xx, px) {
        for (let gx = 0; gx < this.materials.length; gx++) {
          const xx = this.materials[gx];
          if (px(xx)) return xx
        }
        if (xx)
          for (let gx = 0; gx < this.multiMaterials.length; gx++) {
            const xx = this.multiMaterials[gx];
            if (px(xx)) return xx
          }
        return null
      }
      getMaterialByUniqueID(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(xx, px)
      }
      getMaterialByUniqueId(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(px, (px => px.uniqueId === xx))
      }
      getMaterialById(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(px, (px => px.id === xx))
      }
      getMaterialByName(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(px, (px => px.name === xx))
      }
      getLastMaterialById(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let gx = this.materials.length - 1; gx >= 0; gx--)
          if (this.materials[gx].id === xx) return this.materials[gx];
        if (px)
          for (let gx = this.multiMaterials.length - 1; gx >= 0; gx--)
            if (this.multiMaterials[gx].id === xx) return this.multiMaterials[gx];
        return null
      }
      getTextureByUniqueId(xx) {
        for (let px = 0; px < this.textures.length; px++)
          if (this.textures[px].uniqueId === xx) return this.textures[px];
        return null
      }
      getTextureByName(xx) {
        for (let px = 0; px < this.textures.length; px++)
          if (this.textures[px].name === xx) return this.textures[px];
        return null
      }
      getCameraById(xx) {
        for (let px = 0; px < this.cameras.length; px++)
          if (this.cameras[px].id === xx) return this.cameras[px];
        return null
      }
      getCameraByUniqueId(xx) {
        for (let px = 0; px < this.cameras.length; px++)
          if (this.cameras[px].uniqueId === xx) return this.cameras[px];
        return null
      }
      getCameraByName(xx) {
        for (let px = 0; px < this.cameras.length; px++)
          if (this.cameras[px].name === xx) return this.cameras[px];
        return null
      }
      getBoneById(xx) {
        for (let px = 0; px < this.skeletons.length; px++) {
          const gx = this.skeletons[px];
          for (let px = 0; px < gx.bones.length; px++)
            if (gx.bones[px].id === xx) return gx.bones[px]
        }
        return null
      }
      getBoneByName(xx) {
        for (let px = 0; px < this.skeletons.length; px++) {
          const gx = this.skeletons[px];
          for (let px = 0; px < gx.bones.length; px++)
            if (gx.bones[px].name === xx) return gx.bones[px]
        }
        return null
      }
      getLightByName(xx) {
        for (let px = 0; px < this.lights.length; px++)
          if (this.lights[px].name === xx) return this.lights[px];
        return null
      }
      getLightById(xx) {
        for (let px = 0; px < this.lights.length; px++)
          if (this.lights[px].id === xx) return this.lights[px];
        return null
      }
      getLightByUniqueId(xx) {
        for (let px = 0; px < this.lights.length; px++)
          if (this.lights[px].uniqueId === xx) return this.lights[px];
        return null
      }
      getParticleSystemById(xx) {
        for (let px = 0; px < this.jH.length; px++)
          if (this.jH[px].id === xx) return this.jH[px];
        return null
      }
      getGeometryById(xx) {
        for (let px = 0; px < this.geometries.length; px++)
          if (this.geometries[px].id === xx) return this.geometries[px];
        return null
      }
      _getGeometryByUniqueId(xx) {
        if (this._geometriesByUniqueId) {
          const px = this._geometriesByUniqueId[xx];
          if (void 0 !== px) return this.geometries[px]
        } else
          for (let px = 0; px < this.geometries.length; px++)
            if (this.geometries[px].uniqueId === xx) return this.geometries[px];
        return null
      }
      getFrameGraphByName(xx) {
        for (let px = 0; px < this.frameGraphs.length; px++)
          if (this.frameGraphs[px].name === xx) return this.frameGraphs[px];
        return null
      }
      pushGeometry(xx, px) {
        return !(!px && this._getGeometryByUniqueId(xx.uniqueId)) && (this.addGeometry(xx), Px.b.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(xx)
        })), !0)
      }
      removeGeometry(xx) {
        let px;
        if (this._geometriesByUniqueId) {
          if (px = this._geometriesByUniqueId[xx.uniqueId], void 0 === px) return !1
        } else if (px = this.geometries.indexOf(xx), px < 0) return !1;
        if (px !== this.geometries.length - 1) {
          const xx = this.geometries[this.geometries.length - 1];
          xx && (this.geometries[px] = xx, this._geometriesByUniqueId && (this._geometriesByUniqueId[xx.uniqueId] = px))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[xx.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(xx), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(xx) {
        for (let px = 0; px < this.meshes.length; px++)
          if (this.meshes[px].id === xx) return this.meshes[px];
        return null
      }
      getMeshesById(xx) {
        return this.meshes.filter((function(px) {
          return px.id === xx
        }))
      }
      getTransformNodeById(xx) {
        for (let px = 0; px < this.transformNodes.length; px++)
          if (this.transformNodes[px].id === xx) return this.transformNodes[px];
        return null
      }
      getTransformNodeByUniqueId(xx) {
        for (let px = 0; px < this.transformNodes.length; px++)
          if (this.transformNodes[px].uniqueId === xx) return this.transformNodes[px];
        return null
      }
      getTransformNodesById(xx) {
        return this.transformNodes.filter((function(px) {
          return px.id === xx
        }))
      }
      getMeshByUniqueId(xx) {
        for (let px = 0; px < this.meshes.length; px++)
          if (this.meshes[px].uniqueId === xx) return this.meshes[px];
        return null
      }
      getLastMeshById(xx) {
        for (let px = this.meshes.length - 1; px >= 0; px--)
          if (this.meshes[px].id === xx) return this.meshes[px];
        return null
      }
      getLastTransformNodeById(xx) {
        for (let px = this.transformNodes.length - 1; px >= 0; px--)
          if (this.transformNodes[px].id === xx) return this.transformNodes[px];
        return null
      }
      getLastEntryById(xx) {
        let px;
        for (px = this.meshes.length - 1; px >= 0; px--)
          if (this.meshes[px].id === xx) return this.meshes[px];
        for (px = this.transformNodes.length - 1; px >= 0; px--)
          if (this.transformNodes[px].id === xx) return this.transformNodes[px];
        for (px = this.cameras.length - 1; px >= 0; px--)
          if (this.cameras[px].id === xx) return this.cameras[px];
        for (px = this.lights.length - 1; px >= 0; px--)
          if (this.lights[px].id === xx) return this.lights[px];
        for (px = this.skeletons.length - 1; px >= 0; px--) {
          const gx = this.skeletons[px];
          for (let px = gx.bones.length - 1; px >= 0; px--)
            if (gx.bones[px].id === xx) return gx.bones[px]
        }
        return null
      }
      getNodeById(xx) {
        const px = this.getMeshById(xx);
        if (px) return px;
        const gx = this.getTransformNodeById(xx);
        if (gx) return gx;
        const Zx = this.getLightById(xx);
        if (Zx) return Zx;
        const Px = this.getCameraById(xx);
        if (Px) return Px;
        const Ux = this.getBoneById(xx);
        return Ux || null
      }
      getNodeByName(xx) {
        const px = this.getMeshByName(xx);
        if (px) return px;
        const gx = this.getTransformNodeByName(xx);
        if (gx) return gx;
        const Zx = this.getLightByName(xx);
        if (Zx) return Zx;
        const Px = this.getCameraByName(xx);
        if (Px) return Px;
        const Ux = this.getBoneByName(xx);
        return Ux || null
      }
      getMeshByName(xx) {
        for (let px = 0; px < this.meshes.length; px++)
          if (this.meshes[px].name === xx) return this.meshes[px];
        return null
      }
      getTransformNodeByName(xx) {
        for (let px = 0; px < this.transformNodes.length; px++)
          if (this.transformNodes[px].name === xx) return this.transformNodes[px];
        return null
      }
      getLastSkeletonById(xx) {
        for (let px = this.skeletons.length - 1; px >= 0; px--)
          if (this.skeletons[px].id === xx) return this.skeletons[px];
        return null
      }
      getSkeletonByUniqueId(xx) {
        for (let px = 0; px < this.skeletons.length; px++)
          if (this.skeletons[px].uniqueId === xx) return this.skeletons[px];
        return null
      }
      getSkeletonById(xx) {
        for (let px = 0; px < this.skeletons.length; px++)
          if (this.skeletons[px].id === xx) return this.skeletons[px];
        return null
      }
      getSkeletonByName(xx) {
        for (let px = 0; px < this.skeletons.length; px++)
          if (this.skeletons[px].name === xx) return this.skeletons[px];
        return null
      }
      getMorphTargetManagerById(xx) {
        for (let px = 0; px < this.morphTargetManagers.length; px++)
          if (this.morphTargetManagers[px].uniqueId === xx) return this.morphTargetManagers[px];
        return null
      }
      getMorphTargetById(xx) {
        for (let px = 0; px < this.morphTargetManagers.length; ++px) {
          const gx = this.morphTargetManagers[px];
          for (let px = 0; px < gx.numTargets; ++px) {
            const Zx = gx.getTarget(px);
            if (Zx.id === xx) return Zx
          }
        }
        return null
      }
      getMorphTargetByName(xx) {
        for (let px = 0; px < this.morphTargetManagers.length; ++px) {
          const gx = this.morphTargetManagers[px];
          for (let px = 0; px < gx.numTargets; ++px) {
            const Zx = gx.getTarget(px);
            if (Zx.name === xx) return Zx
          }
        }
        return null
      }
      getPostProcessByName(xx) {
        for (let px = 0; px < this.postProcesses.length; ++px) {
          const gx = this.postProcesses[px];
          if (gx.name === xx) return gx
        }
        return null
      }
      isActiveMesh(xx) {
        return -1 !== this._activeMeshes.indexOf(xx)
      }
      get uid() {
        return this._uid || (this._uid = Zx.e.RandomId()), this._uid
      }
      addExternalData(xx, px) {
        return this._externalData || (this._externalData = new fx), this._externalData.add(xx, px)
      }
      getExternalData(xx) {
        return this._externalData ? this._externalData.get(xx) : null
      }
      getOrAddExternalDataWithFactory(xx, px) {
        return this._externalData || (this._externalData = new fx), this._externalData.getOrAddWithFactory(xx, px)
      }
      removeExternalData(xx) {
        return this._externalData.remove(xx)
      }
      _evaluateSubMesh(xx, px, gx, Zx) {
        if (Zx || xx.isInFrustum(this._frustumPlanes)) {
          for (let Zx = 0, Px = this._evaluateSubMeshStage; Zx < Px.length; Zx++) {
            Px[Zx].action(px, xx)
          }
          const gx = xx.jN();
          null !== gx && void 0 !== gx && (gx.hasRenderTargetTextures && null != gx.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(gx) && (this._processedMaterials.push(gx), this._materialsRenderTargets.concatWithNoDuplicate(gx.getRenderTargetTextures())), this._renderingManager.dispatch(xx, px, gx))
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
            const px = this.activeCameras[xx];
            px && px._activeMeshes && px._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let xx = 0; xx < this.textures.length; xx++) {
            const px = this.textures[xx];
            px && px.renderList && px.freeRenderingGroups()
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
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const bx = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const xx of bx) xx.objectRenderer._freezeActiveMeshes(Zx);
          return this._freezeActiveMeshesCancel = (0, Px.c)((() => {
            let xx = !0,
              px = !0;
            for (const gx of bx) xx && (xx = gx.objectRenderer._isFrozen), px && (px = null !== gx.objectRenderer._freezeActiveMeshesCancel);
            if (xx) return !0;
            if (!px) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Ux, this._skipEvaluateActiveMeshesCompletely = xx, px?.()
          }), ((xx, px) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), px) {
              const px = "Scene: Timeout while waiting for meshes to be frozen.";
              gx ? gx(px) : (pg.c.Error(px), xx && pg.c.Error(xx))
            } else {
              const px = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              gx ? gx(px) : (pg.c.Error(px), xx && (pg.c.Error(xx), xx.stack && pg.c.Error(xx.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Ux, this._skipEvaluateActiveMeshesCompletely = xx, Zx)
              for (let xx = 0; xx < this._activeMeshes.length; xx++) this._activeMeshes.data[xx]._freeze();
            px && px()
          } else gx && gx("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let xx = 0; xx < this.meshes.length; xx++) {
          const px = this.meshes[xx];
          px._internalAbstractMeshDataInfo && (px._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const xx = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const px of xx) px.objectRenderer._unfreezeActiveMeshes()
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
            for (let px = 0; px < xx; px++) {
              this._activeMeshes.data[px].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const xx = this._activeParticleSystems.length;
            for (let px = 0; px < xx; px++) this._activeParticleSystems.data[px].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let Px = 0, Ux = this._beforeEvaluateActiveMeshStage; Px < Ux.length; Px++) {
          Ux[Px].action()
        }
        const xx = this.getActiveMeshCandidates(),
          px = xx.length,
          gx = Sx.c.Enabled,
          Zx = this.customLODSelector;
        for (let Px = 0; Px < px; Px++) {
          const px = xx.data[Px],
            Ux = !Zx && !px.wG && !px._internalMeshDataInfo?._LODLevels.length;
          let bx, Fx;
          if ((Ux || (bx = px._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), bx ? bx[1] = -1 : (bx = [px, -1], px._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, bx))), !px.isBlocked) && (gx && this._totalVertices.addCount(px.getTotalVertices(), !1), px.isReady() && px.isEnabled() && !px.os.hasAZeroComponent)) {
            if (px.computeWorldMatrix(), px.actionManager && px.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(px), Ux) Fx = px;
            else if (Fx = Zx ? Zx(px, this.activeCamera) : px.getLOD(this.activeCamera), bx[0] = Fx, bx[1] = this._frameId, void 0 === Fx || null === Fx) continue;
            if (Fx !== px && 0 !== Fx.billboardMode && Fx.computeWorldMatrix(), px._preActivate(), px.isVisible && px.visibility > 0 && 0 !== (px.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || px.iN || px.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(px), this.activeCamera._activeMeshes.push(px), Fx !== px && Fx._activate(this._renderId, !1);
              for (let xx = 0, gx = this._preActiveMeshStage; xx < gx.length; xx++) {
                gx[xx].action(px)
              }
              px._activate(this._renderId, !1) && (px.wG ? px._internalAbstractMeshDataInfo._actAsRegularMesh && (Fx = px) : Fx._internalAbstractMeshDataInfo._onlyForInstances = !1, Fx._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(px, Fx)), px._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let xx = 0; xx < this.jH.length; xx++) {
            const px = this.jH[xx];
            if (!px.isStarted() || !px.emitter) continue;
            const gx = px.emitter;
            gx.position && !gx.isEnabled() || (this._activeParticleSystems.push(px), px.animate(), this._renderingManager.dispatchParticles(px))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(xx) {
        this._skeletonsEnabled && xx.skeleton && (this._activeSkeletons.pushNoDuplicate(xx.skeleton) && (xx.skeleton.prepare(), this._activeBones.addCount(xx.skeleton.bones.length, !1)), xx.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(xx) && this.frameGraph && xx.applySkeleton(xx.skeleton))
      }
      _activeMesh(xx, px) {
        this._prepareSkeleton(px);
        let gx = xx.Vzx || xx.wG || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || px.iN;
        if (px && px.iH && px.iH.length > 0) {
          const Zx = this.getActiveSubMeshCandidates(px),
            Px = Zx.length;
          gx = gx || 1 === Px;
          for (let Ux = 0; Ux < Px; Ux++) {
            const Px = Zx.data[Ux];
            this._evaluateSubMesh(Px, px, xx, gx)
          }
        }
      }
      updateTransformMatrix(xx) {
        const px = this.activeCamera;
        if (px)
          if (px._renderingMultiview) {
            const gx = px._rigCameras[0],
              Zx = px._rigCameras[1];
            this.setTransformMatrix(gx.getViewMatrix(), gx.getProjectionMatrix(xx), Zx.getViewMatrix(), Zx.getProjectionMatrix(xx))
          } else this.setTransformMatrix(px.getViewMatrix(), px.getProjectionMatrix(xx))
      }
      _bindFrameBuffer(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (xx && xx._multiviewTexture ? xx._multiviewTexture._bindFrameBuffer() : xx && xx.outputRenderTarget ? xx.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), px && this._clearFrameBuffer(xx)
      }
      _clearFrameBuffer(xx) {
        if (xx && xx._multiviewTexture);
        else if (xx && xx.outputRenderTarget && !xx._renderingMultiview) {
          const px = xx.outputRenderTarget;
          px.onClearObservable.hasObservers() ? px.onClearObservable.notifyObservers(this._engine) : px.skipInitialClear || xx.isRightCamera || (this.autoClear && this._engine.clear(px.clearColor || this._clearColor, !px._cleared, !0, !0), px._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (xx && xx._skipRendering) return;
        const Px = this._engine;
        if (this._activeCamera = xx, !this.activeCamera) throw new Error("Active camera not set");
        if (Px.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && gx) {
          let px = !0;
          xx._renderingMultiview && xx.outputRenderTarget && (px = xx.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, xx.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), xx._renderingMultiview && xx.outputRenderTarget && (xx.outputRenderTarget.skipInitialClear = px)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = xx.outputRenderTarget?.renderPassId ?? xx.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let Zx = 0; Zx < this._softwareSkinnedMeshes.length; Zx++) {
          const xx = this._softwareSkinnedMeshes.data[Zx];
          xx.applySkeleton(xx.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), xx.customRenderTargets && xx.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(xx.customRenderTargets), px && px.customRenderTargets && px.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(px.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let Zx = 0, Fx = this._gatherActiveCameraRenderTargetsStage; Zx < Fx.length; Zx++) {
          Fx[Zx].action(this._renderTargets)
        }
        let Ux = !1;
        if (this.renderTargetsEnabled) {
          let xx;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            Zx.e.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const px = this.getBoundingBoxRenderer?.();
            for (let gx = 0; gx < this._renderTargets.length; gx++) {
              const Zx = this._renderTargets.data[gx];
              if (Zx._shouldRender()) {
                this._renderId++;
                const gx = Zx.activeCamera && Zx.activeCamera !== this.activeCamera;
                px && !xx && (xx = px.renderList.length > 0 ? px.renderList.data.slice() : [], xx.length = px.renderList.length), Zx.render(gx, this.dumpNextRenderTargets), Ux = !0
              }
            }
            px && xx && (px.renderList.data = xx, px.renderList.length = xx.length), Zx.e.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const px = this.getBoundingBoxRenderer?.();
            px && !xx && (xx = px.renderList.length > 0 ? px.renderList.data.slice() : [], xx.length = px.renderList.length);
            for (let xx = 0, gx = this._cameraDrawRenderTargetStage; xx < gx.length; xx++) {
              Ux = gx[xx].action(this.activeCamera) || Ux
            }
            px && xx && (px.renderList.data = xx, px.renderList.length = xx.length)
          }
          this._intermediateRendering = !1
        }
        Ux && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || xx._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let Zx = 0, Fx = this._beforeCameraDrawStage; Zx < Fx.length; Zx++) {
          Fx[Zx].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const bx = Px.snapshotRendering && 1 === Px.snapshotRenderingMode;
        bx && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !bx), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let Zx = 0, Fx = this._afterCameraDrawStage; Zx < Fx.length; Zx++) {
          Fx[Zx].action(this.activeCamera)
        }
        if (this.postProcessManager && !xx._multiviewTexture) {
          const px = xx.outputRenderTarget ? xx.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(xx.isIntermediate, px)
        }
        for (let Zx = 0, Fx = this._afterCameraPostProcessStage; Zx < Fx.length; Zx++) {
          Fx[Zx].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === xx.cameraRigMode || xx._renderingMultiview) return xx._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(xx, void 0, px), void this.onAfterRenderCameraObservable.notifyObservers(xx);
        if (xx._useMultiviewToSingleView) this._renderMultiviewToSingleView(xx);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(xx);
          for (let px = 0; px < xx._rigCameras.length; px++) this._renderForCamera(xx._rigCameras[px], xx)
        }
        this._activeCamera = xx, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(xx)
      }
      _checkIntersections() {
        for (let xx = 0; xx < this._meshesForIntersections.length; xx++) {
          const px = this._meshesForIntersections.data[xx];
          if (px.actionManager)
            for (let xx = 0; px.actionManager && xx < px.actionManager.actions.length; xx++) {
              const gx = px.actionManager.actions[xx];
              if (12 === gx.trigger || 13 === gx.trigger) {
                const xx = gx.getTriggerParameter(),
                  Zx = xx.mesh ? xx.mesh : xx,
                  Px = Zx.Kzx(px, xx.usePreciseIntersection),
                  Ux = px._intersectionsInProgress.indexOf(Zx);
                Px && -1 === Ux ? 12 === gx.trigger ? (gx._executeCurrent(Nx.CreateNew(px, void 0, Zx)), px._intersectionsInProgress.push(Zx)) : 13 === gx.trigger && px._intersectionsInProgress.push(Zx) : !Px && Ux > -1 && (13 === gx.trigger && gx._executeCurrent(Nx.CreateNew(px, void 0, Zx)), px.actionManager.hasSpecificTrigger(13, (xx => {
                  const px = xx.mesh ? xx.mesh : xx;
                  return Zx === px
                })) && 13 !== gx.trigger || px._intersectionsInProgress.splice(Ux, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(xx) {}
      _animate(xx) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let xx = Math.max(bg.MinDeltaTime, Math.min(this._engine.getDeltaTime(), bg.MaxDeltaTime)) + this._timeAccumulator;
          const px = this._engine.getTimeStep(),
            gx = 1e3 / px / 1e3;
          let Zx = 0;
          const Px = this._engine.getLockstepMaxSteps();
          let Ux = Math.floor(xx / px);
          for (Ux = Math.min(Ux, Px); xx > 0 && Zx < Ux;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = px * gx, this._animate(px), this.onAfterAnimationsObservable.notifyObservers(this), this.f4 && this._advancePhysicsEngineStep(px), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, Zx++, xx -= px;
          this._timeAccumulator = xx < 0 ? 0 : xx
        } else {
          const xx = this.useConstantAnimationDeltaTime ? 16 : Math.max(bg.MinDeltaTime, Math.min(this._engine.getDeltaTime(), bg.MaxDeltaTime));
          this._animationRatio = .06 * xx, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.f4 && this._advancePhysicsEngineStep(xx)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(xx) {
        if (xx?.outputRenderTarget && !xx?.isRigCamera && (xx.outputRenderTarget._cleared = !1), xx?.rigCameras?.length)
          for (let px = 0; px < xx.rigCameras.length; ++px) {
            const gx = xx.rigCameras[px].outputRenderTarget;
            gx && (gx._cleared = !1)
          }
      }
      resetDrawCache(xx) {
        if (this.meshes)
          for (const px of this.meshes) px.resetDrawCache(xx)
      }
      _renderWithFrameGraph() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          px = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, xx)
          for (const gx of this.cameras)
            if (gx.update(), 0 !== gx.cameraRigMode)
              for (let xx = 0; xx < gx._rigCameras.length; xx++) gx._rigCameras[xx].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(px)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(xx) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const px = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Zx.e.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let xx = 0; xx < this._renderTargets.length; xx++) {
            const gx = this._renderTargets.data[xx],
              Zx = gx.activeCamera || px;
            this._renderRenderTarget(gx, Zx, !0, this.dumpNextRenderTargets)
          }
          Zx.e.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let gx = 0, Zx = this._beforeClearStage; gx < Zx.length; gx++) {
          Zx[gx].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const px = this.getActiveMeshCandidates(),
            gx = px.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let xx = 0; xx < gx; xx++) {
                const gx = px.data[xx];
                gx._internalAbstractMeshDataInfo._wasActiveLastFrame && gx.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const xx = this._activeParticleSystems.length;
              for (let px = 0; px < xx; px++) this._activeParticleSystems.data[px].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let Zx = 0; Zx < gx; Zx++) {
              const gx = px.data[Zx];
              gx._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, gx.isBlocked || (this._totalVertices.addCount(gx.getTotalVertices(), !1), gx.isReady() && gx.isEnabled() && !gx.os.hasAZeroComponent && (gx.computeWorldMatrix(xx), gx.actionManager && gx.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(gx)))
            }
            if (this.particlesEnabled)
              for (let xx = 0; xx < this.jH.length; xx++) {
                const px = this.jH[xx];
                if (!px.isStarted() || !px.emitter) continue;
                const gx = px.emitter;
                gx.position && !gx.isEnabled() || (this._activeParticleSystems.push(px), px.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, xx._shouldRender()) {
          if (this._renderId++, this.activeCamera = px, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), xx.render(gx, Zx)
        }
        this._intermediateRendering = !1
      }
      render() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Iy) return;
        const gx = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(xx, px)
        } finally {
          this._renderingMeshEvaluationDepth = gx
        }
      }
      _renderFrame(xx, px) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Ix.c.pG = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const gx of this.activeCameras) this._checkCameraRenderTarget(gx);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), px || this.animate();
        for (let gx = 0, Zx = this._beforeCameraUpdateStage; gx < Zx.length; gx++) {
          Zx[gx].action()
        }
        if (xx)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let gx = 0; gx < this.activeCameras.length; gx++) {
              const xx = this.activeCameras[gx];
              if (xx.update(), 0 !== xx.cameraRigMode)
                for (let px = 0; px < xx._rigCameras.length; px++) xx._rigCameras[px].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let gx = 0; gx < this.activeCamera._rigCameras.length; gx++) this.activeCamera._rigCameras[gx].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(xx, px);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const xx = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            Zx.e.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let px = 0; px < this.customRenderTargets.length; px++) {
              const gx = this.customRenderTargets[px],
                Zx = gx.activeCamera || this.activeCamera;
              this._renderRenderTarget(gx, Zx, xx !== Zx, this.dumpNextRenderTargets)
            }
            Zx.e.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = xx?.renderPassId ?? 0, this.activeCamera = xx, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let px = 0, gx = this._beforeClearStage; px < gx.length; px++) {
            gx[px].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let px = 0, gx = this._gatherRenderTargetsStage; px < gx.length; px++) {
            gx[px].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let px = 0; px < this.activeCameras.length; px++) this._processSubCameras(this.activeCameras[px], px > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let gx = 0, Zx = this._afterRenderStage; gx < Zx.length; gx++) {
          Zx[gx].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let xx = 0; xx < this._toBeDisposed.length; xx++) {
            const px = this._toBeDisposed[xx];
            px && px.dispose()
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
        if (this.Iy) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, qx.d)(this.stopAllAnimations)) {
          for (const xx of this._activeAnimatables) xx.onAnimationEndObservable.clear(), xx.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const xx = this._activeRequests.slice();
        for (const Ux of xx) Ux.abort();
        this._activeRequests.length = 0;
        try {
          this.sG.notifyObservers(this)
        } catch (Px) {
          pg.c.Error("An error occurred while calling onDisposeObservable!", Px)
        }
        this.detachControl();
        const px = this._engine.getInputElement?.();
        if (px)
          for (let Ux = 0; Ux < this.cameras.length; Ux++) this.cameras[Ux].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (xx => xx.dispose(!0))), this._disposeList(this.transformNodes, (xx => xx.dispose(!0)));
        const gx = this.cameras;
        this._disposeList(gx), this._disposeList(this.jH), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let Zx = this._engine.scenes.indexOf(this);
        if (Zx > -1 && this._engine.scenes.splice(Zx, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Ix.h)(), Yx.b._LastCreatedScene === this) {
          Yx.b._LastCreatedScene = null;
          let xx = Yx.b.Instances.length - 1;
          for (; xx >= 0;) {
            const px = Yx.b.Instances[xx];
            if (px.scenes.length > 0) {
              Yx.b._LastCreatedScene = px.scenes[this._engine.scenes.length - 1];
              break
            }
            xx--
          }
        }
        Zx = this._engine._virtualScenes.indexOf(this), Zx > -1 && this._engine._virtualScenes.splice(Zx, 1), this._engine.wipeCaches(!0), this.sG.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(xx, px) {
        const gx = xx.slice(0);
        px = px ?? (xx => xx.dispose());
        for (const Zx of gx) px(Zx);
        xx.length = 0
      }
      get Iy() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let xx = 0; xx < this.meshes.length; xx++) {
          const px = this.meshes[xx].geometry;
          px && px.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const xx of this.textures) {
          xx._buffer && (xx._buffer = null)
        }
      }
      getWorldExtends(xx) {
        const px = new kx.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          gx = new kx.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        xx = xx || (() => !0);
        const Zx = this.meshes.filter(xx);
        for (const Px of Zx) {
          if (Px.computeWorldMatrix(!0), !Px.iH || 0 === Px.iH.length || Px.infiniteDistance) continue;
          const xx = Px.Wm(),
            Zx = xx.boundingBox.minimumWorld,
            Ux = xx.boundingBox.maximumWorld;
          kx.o.CheckExtends(Zx, px, gx), kx.o.CheckExtends(Ux, px, gx)
        }
        return px.x === Number.MAX_VALUE ? {
          min: kx.o.Zero(),
          max: kx.o.Zero()
        } : {
          min: px,
          max: gx
        }
      }
      createPickingRay(xx, px, gx, Zx) {
        throw (0, qx.m)("Ray")
      }
      createPickingRayToRef(xx, px, gx, Zx, Px) {
        throw (0, qx.m)("Ray")
      }
      createPickingRayInCameraSpace(xx, px, gx) {
        throw (0, qx.m)("Ray")
      }
      createPickingRayInCameraSpaceToRef(xx, px, gx, Zx) {
        throw (0, qx.m)("Ray")
      }
      Cw(xx, px, gx, Zx, Px, Ux) {
        const bx = (0, qx.m)("Ray", !0);
        return bx && pg.c.Warn(bx), new wx.d
      }
      pickWithBoundingInfo(xx, px, gx, Zx, Px) {
        const Ux = (0, qx.m)("Ray", !0);
        return Ux && pg.c.Warn(Ux), new wx.d
      }
      pickWithRay(xx, px, gx, Zx) {
        throw (0, qx.m)("Ray")
      }
      multiPick(xx, px, gx, Zx, Px) {
        throw (0, qx.m)("Ray")
      }
      multiPickWithRay(xx, px, gx) {
        throw (0, qx.m)("Ray")
      }
      setPointerOverMesh(xx, px, gx) {
        this._inputManager.setPointerOverMesh(xx, px, gx)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const xx of this.geometries) xx._rebuild();
        for (const xx of this.meshes) xx._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const xx of this._components) xx.rebuild();
        for (const xx of this.jH) xx.rebuild();
        if (this.spriteManagers)
          for (const xx of this.spriteManagers) xx.rebuild()
      }
      _rebuildTextures() {
        for (const xx of this.textures) xx._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(xx, px, gx) {
        if (void 0 === px) return xx;
        const Zx = [];
        for (const Px in xx) {
          const Ux = xx[Px];
          zx.e && zx.e.MatchesQuery(Ux, px) && (!gx || gx(Ux)) && Zx.push(Ux)
        }
        return Zx
      }
      getMeshesByTags(xx, px) {
        return this._getByTags(this.meshes, xx, px)
      }
      getCamerasByTags(xx, px) {
        return this._getByTags(this.cameras, xx, px)
      }
      getLightsByTags(xx, px) {
        return this._getByTags(this.lights, xx, px)
      }
      getMaterialByTags(xx, px) {
        return this._getByTags(this.materials, xx, px).concat(this._getByTags(this.multiMaterials, xx, px))
      }
      getTransformNodesByTags(xx, px) {
        return this._getByTags(this.transformNodes, xx, px)
      }
      setRenderingOrder(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(xx, px, gx, Zx)
      }
      setRenderingAutoClearDepthStencil(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(xx, px, gx, Zx)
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
      markAllMaterialsAsDirty(xx, px) {
        if (!this._blockMaterialDirtyMechanism)
          for (const gx of this.materials) px && !px(gx) || gx.KPx(xx)
      }
      _loadFile(xx, px, gx, Zx, Px, Ux, bx) {
        const Fx = (0, mx.p)(xx, px, gx, Zx ? this.offlineProvider : void 0, Px, Ux, bx);
        return this._activeRequests.push(Fx), Fx.onCompleteObservable.add((xx => {
          this._activeRequests.splice(this._activeRequests.indexOf(xx), 1)
        })), Fx
      }
      async _loadFileAsync(xx, px, gx, Zx, Px) {
        return await new Promise(((Ux, bx) => {
          this._loadFile(xx, (xx => {
            Ux(xx)
          }), px, gx, Zx, ((xx, px) => {
            bx(px)
          }), Px)
        }))
      }
      async _loadDelayedFileAsync(xx, px, gx) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const Zx = `${xx}|${px?"binary":"string"}`;
        let Px = this._delayedFileRequests.get(Zx);
        if (!Px) {
          Px = px ? this._loadFileAsync(xx, void 0, gx, !0) : this._loadFileAsync(xx, void 0, gx, !1);
          const Ux = Px;
          (async () => {
            try {
              await Ux
            } catch {}
            this._delayedFileRequests?.delete(Zx)
          })(), this._delayedFileRequests.set(Zx, Px)
        }
        return await Px
      }
      _requestFile(xx, px, gx, Zx, Px, Ux, bx) {
        const Fx = (0, mx.v)(xx, px, gx, Zx ? this.offlineProvider : void 0, Px, Ux, bx);
        return this._activeRequests.push(Fx), Fx.onCompleteObservable.add((xx => {
          this._activeRequests.splice(this._activeRequests.indexOf(xx), 1)
        })), Fx
      }
      async _requestFileAsync(xx, px, gx, Zx, Px) {
        return await new Promise(((Ux, bx) => {
          this._requestFile(xx, (xx => {
            Ux(xx)
          }), px, gx, Zx, (xx => {
            bx(xx)
          }), Px)
        }))
      }
      _readFile(xx, px, gx, Zx, Px) {
        const Ux = (0, mx.s)(xx, px, gx, Zx, Px);
        return this._activeRequests.push(Ux), Ux.onCompleteObservable.add((xx => {
          this._activeRequests.splice(this._activeRequests.indexOf(xx), 1)
        })), Ux
      }
      async _readFileAsync(xx, px, gx) {
        return await new Promise(((Zx, Px) => {
          this._readFile(xx, (xx => {
            Zx(xx)
          }), px, gx, (xx => {
            Px(xx)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, qx.m)("performanceViewerSceneExtension")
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
    bg.FOGMODE_NONE = 0, bg.FOGMODE_EXP = 1, bg.FOGMODE_EXP2 = 2, bg.FOGMODE_LINEAR = 3, bg.MinDeltaTime = 1, bg.MaxDeltaTime = 1e3, bg._OriginalDefaultMaterialFactory = bg.DefaultMaterialFactory;
    let Fg = !1;

    function fg() {
      Fg || (Fg = !0, (0, gg.f)("BABYLON.Scene", bg))
    }(Ax = bg.prototype).sortActiveAnimatables ?? (Ax.sortActiveAnimatables = (0, qx.l)("Scene", "sortActiveAnimatables")), (xp = bg.prototype).beginWeightedAnimation ?? (xp.beginWeightedAnimation = (0, qx.l)("Scene", "beginWeightedAnimation")), (pp = bg.prototype).beginAnimation ?? (pp.beginAnimation = (0, qx.l)("Scene", "beginAnimation")), (gp = bg.prototype).beginHierarchyAnimation ?? (gp.beginHierarchyAnimation = (0, qx.l)("Scene", "beginHierarchyAnimation")), (Zp = bg.prototype).beginDirectAnimation ?? (Zp.beginDirectAnimation = (0, qx.l)("Scene", "beginDirectAnimation")), (Pp = bg.prototype).beginDirectHierarchyAnimation ?? (Pp.beginDirectHierarchyAnimation = (0, qx.l)("Scene", "beginDirectHierarchyAnimation")), (Up = bg.prototype).getAnimatableByTarget ?? (Up.getAnimatableByTarget = (0, qx.l)("Scene", "getAnimatableByTarget")), (bp = bg.prototype).getAllAnimatablesByTarget ?? (bp.getAllAnimatablesByTarget = (0, qx.l)("Scene", "getAllAnimatablesByTarget")), (Fp = bg.prototype).stopAllAnimations ?? (Fp.stopAllAnimations = (0, qx.l)("Scene", "stopAllAnimations")), (fp = bg.prototype).getSoundByName ?? (fp.getSoundByName = (0, qx.l)("Scene", "getSoundByName")), (zp = bg.prototype).createOrUpdateSelectionOctree ?? (zp.createOrUpdateSelectionOctree = (0, qx.l)("Scene", "createOrUpdateSelectionOctree")), (kp = bg.prototype).createDefaultLight ?? (kp.createDefaultLight = (0, qx.l)("Scene", "createDefaultLight")), (sp = bg.prototype).createDefaultCamera ?? (sp.createDefaultCamera = (0, qx.l)("Scene", "createDefaultCamera")), (ap = bg.prototype).createDefaultCameraOrLight ?? (ap.createDefaultCameraOrLight = (0, qx.l)("Scene", "createDefaultCameraOrLight")), (wp = bg.prototype).createDefaultSkybox ?? (wp.createDefaultSkybox = (0, qx.l)("Scene", "createDefaultSkybox")), (Np = bg.prototype).createDefaultEnvironment ?? (Np.createDefaultEnvironment = (0, qx.l)("Scene", "createDefaultEnvironment")), (lp = bg.prototype).createDefaultVRExperience ?? (lp.createDefaultVRExperience = (0, qx.l)("Scene", "createDefaultVRExperience")), (Ip = bg.prototype).createDefaultXRExperienceAsync ?? (Ip.createDefaultXRExperienceAsync = (0, qx.l)("Scene", "createDefaultXRExperienceAsync")), (cp = bg.prototype).getGlowLayerByName ?? (cp.getGlowLayerByName = (0, qx.l)("Scene", "getGlowLayerByName")), (vp = bg.prototype).getHighlightLayerByName ?? (vp.getHighlightLayerByName = (0, qx.l)("Scene", "getHighlightLayerByName")), (dp = bg.prototype).getSelectionOutlineLayerByName ?? (dp.getSelectionOutlineLayerByName = (0, qx.l)("Scene", "getSelectionOutlineLayerByName")), (Yp = bg.prototype).removeLensFlareSystem ?? (Yp.removeLensFlareSystem = (0, qx.l)("Scene", "removeLensFlareSystem")), (qp = bg.prototype).addLensFlareSystem ?? (qp.addLensFlareSystem = (0, qx.l)("Scene", "addLensFlareSystem")), (hp = bg.prototype).getLensFlareSystemByName ?? (hp.getLensFlareSystemByName = (0, qx.l)("Scene", "getLensFlareSystemByName")), (np = bg.prototype).getLensFlareSystemByID ?? (np.getLensFlareSystemByID = (0, qx.l)("Scene", "getLensFlareSystemByID")), (op = bg.prototype).getLensFlareSystemById ?? (op.getLensFlareSystemById = (0, qx.l)("Scene", "getLensFlareSystemById")), (Lp = bg.prototype).getPhysicsEngine ?? (Lp.getPhysicsEngine = (0, qx.l)("Scene", "getPhysicsEngine")), (Tp = bg.prototype).enablePhysics ?? (Tp.enablePhysics = (0, qx.l)("Scene", "enablePhysics")), (Cp = bg.prototype).disablePhysicsEngine ?? (Cp.disablePhysicsEngine = (0, qx.l)("Scene", "disablePhysicsEngine")), (Hp = bg.prototype).isPhysicsEnabled ?? (Hp.isPhysicsEnabled = (0, qx.l)("Scene", "isPhysicsEnabled")), (Bp = bg.prototype).deleteCompoundImpostor ?? (Bp.deleteCompoundImpostor = (0, qx.l)("Scene", "deleteCompoundImpostor")), (ep = bg.prototype).removeReflectionProbe ?? (ep.removeReflectionProbe = (0, qx.l)("Scene", "removeReflectionProbe")), (Xp = bg.prototype).addReflectionProbe ?? (Xp.addReflectionProbe = (0, qx.l)("Scene", "addReflectionProbe")), (yp = bg.prototype).getBoundingBoxRenderer ?? (yp.getBoundingBoxRenderer = (0, qx.l)("Scene", "getBoundingBoxRenderer")), (Dp = bg.prototype).enableDepthRenderer ?? (Dp.enableDepthRenderer = (0, qx.l)("Scene", "enableDepthRenderer")), (Jp = bg.prototype).disableDepthRenderer ?? (Jp.disableDepthRenderer = (0, qx.l)("Scene", "disableDepthRenderer")), (Qp = bg.prototype).enableFluidRenderer ?? (Qp.enableFluidRenderer = (0, qx.l)("Scene", "enableFluidRenderer")), (Kp = bg.prototype).disableFluidRenderer ?? (Kp.disableFluidRenderer = (0, qx.l)("Scene", "disableFluidRenderer")), (Wp = bg.prototype).enableGeometryBufferRenderer ?? (Wp.enableGeometryBufferRenderer = (0, qx.l)("Scene", "enableGeometryBufferRenderer")), (tp = bg.prototype).disableGeometryBufferRenderer ?? (tp.disableGeometryBufferRenderer = (0, qx.l)("Scene", "disableGeometryBufferRenderer")), (Op = bg.prototype).enableIblCdfGenerator ?? (Op.enableIblCdfGenerator = (0, qx.l)("Scene", "enableIblCdfGenerator")), (Vp = bg.prototype).disableIblCdfGenerator ?? (Vp.disableIblCdfGenerator = (0, qx.l)("Scene", "disableIblCdfGenerator")), (Mp = bg.prototype).getOutlineRenderer ?? (Mp.getOutlineRenderer = (0, qx.l)("Scene", "getOutlineRenderer")), (Gp = bg.prototype).enablePrePassRenderer ?? (Gp.enablePrePassRenderer = (0, qx.l)("Scene", "enablePrePassRenderer")), (Sp = bg.prototype).disablePrePassRenderer ?? (Sp.disablePrePassRenderer = (0, qx.l)("Scene", "disablePrePassRenderer")), (ip = bg.prototype).enableSubSurfaceForPrePass ?? (ip.enableSubSurfaceForPrePass = (0, qx.l)("Scene", "enableSubSurfaceForPrePass")), (rp = bg.prototype).disableSubSurfaceForPrePass ?? (rp.disableSubSurfaceForPrePass = (0, qx.l)("Scene", "disableSubSurfaceForPrePass")), (mp = bg.prototype).pickSprite ?? (mp.pickSprite = (0, qx.l)("Scene", "pickSprite")), (Ep = bg.prototype).pickSpriteWithRay ?? (Ep.pickSpriteWithRay = (0, qx.l)("Scene", "pickSpriteWithRay")), (jp = bg.prototype).multiPickSprite ?? (jp.multiPickSprite = (0, qx.l)("Scene", "multiPickSprite")), (Rp = bg.prototype).multiPickSpriteWithRay ?? (Rp.multiPickSpriteWithRay = (0, qx.l)("Scene", "multiPickSpriteWithRay")), (Ap = bg.prototype).setPointerOverSprite ?? (Ap.setPointerOverSprite = (0, qx.l)("Scene", "setPointerOverSprite")), (xg = bg.prototype).getPointerOverSprite ?? (xg.getPointerOverSprite = (0, qx.l)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(bg.prototype, "mainSoundTrack") || Object.defineProperty(bg.prototype, "mainSoundTrack", (0, qx.h)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(bg.prototype, "soundTracks") || Object.defineProperty(bg.prototype, "soundTracks", (0, qx.h)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(bg.prototype, "audioEnabled") || Object.defineProperty(bg.prototype, "audioEnabled", (0, qx.h)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(bg.prototype, "headphone") || Object.defineProperty(bg.prototype, "headphone", (0, qx.h)("Scene", "headphone")), Object.getOwnPropertyDescriptor(bg.prototype, "audioListenerPositionProvider") || Object.defineProperty(bg.prototype, "audioListenerPositionProvider", (0, qx.h)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(bg.prototype, "audioListenerRotationProvider") || Object.defineProperty(bg.prototype, "audioListenerRotationProvider", (0, qx.h)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(bg.prototype, "audioPositioningRefreshRate") || Object.defineProperty(bg.prototype, "audioPositioningRefreshRate", (0, qx.h)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(bg.prototype, "selectionOctree") || Object.defineProperty(bg.prototype, "selectionOctree", (0, qx.h)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(bg.prototype, "debugLayer") || Object.defineProperty(bg.prototype, "debugLayer", (0, qx.h)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(bg.prototype, "gamepadManager") || Object.defineProperty(bg.prototype, "gamepadManager", (0, qx.h)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(bg.prototype, "simplificationQueue") || Object.defineProperty(bg.prototype, "simplificationQueue", (0, qx.h)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(bg.prototype, "onBeforePhysicsObservable") || Object.defineProperty(bg.prototype, "onBeforePhysicsObservable", (0, qx.h)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(bg.prototype, "onAfterPhysicsObservable") || Object.defineProperty(bg.prototype, "onAfterPhysicsObservable", (0, qx.h)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(bg.prototype, "reflectionProbes") || Object.defineProperty(bg.prototype, "reflectionProbes", (0, qx.h)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(bg.prototype, "forceShowBoundingBoxes") || Object.defineProperty(bg.prototype, "forceShowBoundingBoxes", (0, qx.h)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(bg.prototype, "depthPeelingRenderer") || Object.defineProperty(bg.prototype, "depthPeelingRenderer", (0, qx.h)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(bg.prototype, "useOrderIndependentTransparency") || Object.defineProperty(bg.prototype, "useOrderIndependentTransparency", (0, qx.h)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(bg.prototype, "fluidRenderer") || Object.defineProperty(bg.prototype, "fluidRenderer", (0, qx.h)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(bg.prototype, "geometryBufferRenderer") || Object.defineProperty(bg.prototype, "geometryBufferRenderer", (0, qx.h)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(bg.prototype, "iblCdfGenerator") || Object.defineProperty(bg.prototype, "iblCdfGenerator", (0, qx.h)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(bg.prototype, "prePassRenderer") || Object.defineProperty(bg.prototype, "prePassRenderer", (0, qx.h)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(bg.prototype, "subSurfaceConfiguration") || Object.defineProperty(bg.prototype, "subSurfaceConfiguration", (0, qx.h)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(bg.prototype, "spriteManagers") || Object.defineProperty(bg.prototype, "spriteManagers", (0, qx.h)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(bg.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(bg.prototype, "onBeforeSpritesRenderingObservable", (0, qx.h)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(bg.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(bg.prototype, "onAfterSpritesRenderingObservable", (0, qx.h)("Scene", "onAfterSpritesRenderingObservable"))
  },
  44281: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      i: () => Px
    });
    class Zx {}
    Zx.NAME_EFFECTLAYER = "EffectLayer", Zx.NAME_LAYER = "Layer", Zx.NAME_LENSFLARESYSTEM = "LensFlareSystem", Zx.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Zx.NAME_PARTICLESYSTEM = "ParticleSystem", Zx.NAME_GAMEPAD = "Gamepad", Zx.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", Zx.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", Zx.NAME_PREPASSRENDERER = "PrePassRenderer", Zx.NAME_DEPTHRENDERER = "DepthRenderer", Zx.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", Zx.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", Zx.NAME_SPRITE = "Sprite", Zx.NAME_SUBSURFACE = "SubSurface", Zx.NAME_OUTLINERENDERER = "Outline", Zx.NAME_PROCEDURALTEXTURE = "ProceduralTexture", Zx.NAME_SHADOWGENERATOR = "ShadowGenerator", Zx.NAME_OCTREE = "Pzx", Zx.NAME_PHYSICSENGINE = "PhysicsEngine", Zx.NAME_AUDIO = "Audio", Zx.NAME_FLUIDRENDERER = "FluidRenderer", Zx.NAME_IBLCDFGENERATOR = "iblCDFGenerator", Zx.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", Zx.STEP_ISREADYFORMESH_EFFECTLAYER = 0, Zx.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, Zx.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, Zx.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, Zx.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, Zx.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, Zx.STEP_BEFORECAMERADRAW_PREPASS = 0, Zx.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, Zx.STEP_BEFORECAMERADRAW_LAYER = 2, Zx.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, Zx.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, Zx.STEP_BEFORERENDERINGMESH_PREPASS = 0, Zx.STEP_BEFORERENDERINGMESH_OUTLINE = 1, Zx.STEP_AFTERRENDERINGMESH_PREPASS = 0, Zx.STEP_AFTERRENDERINGMESH_OUTLINE = 1, Zx.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, Zx.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, Zx.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, Zx.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, Zx.STEP_BEFORECLEAR_PREPASS = 1, Zx.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, Zx.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, Zx.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, Zx.STEP_AFTERCAMERADRAW_PREPASS = 0, Zx.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, Zx.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, Zx.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, Zx.STEP_AFTERCAMERADRAW_LAYER = 4, Zx.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, Zx.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, Zx.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, Zx.STEP_AFTERRENDER_AUDIO = 0, Zx.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, Zx.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, Zx.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, Zx.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, Zx.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, Zx.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, Zx.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, Zx.STEP_POINTERMOVE_SPRITE = 0, Zx.STEP_POINTERDOWN_SPRITE = 0, Zx.STEP_POINTERUP_SPRITE = 0;
    class Px extends Array {
      constructor(xx) {
        super(...xx)
      }
      static Create() {
        return Object.create(Px.prototype)
      }
      registerStep(xx, px, gx) {
        let Zx, Px = 0;
        for (; Px < this.length; Px++) {
          if (Zx = this[Px].index, xx < Zx) break
        }
        this.splice(Px, 0, {
          index: xx,
          component: px,
          action: gx.bind(px)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  44117: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      d: () => Fx,
      h: () => Zx,
      l: () => Px,
      o: () => Ux
    });

    function Zx(xx, px, gx, Zx, Px, Ux) {
      function bx(xx) {
        if (void 0 !== xx && "function" !== typeof xx) throw new TypeError("Function expected");
        return xx
      }
      for (var Fx, fx = Zx.kind, zx = "getter" === fx ? "get" : "setter" === fx ? "set" : "value", kx = !px && xx ? Zx.static ? xx : xx.prototype : null, sx = px || (kx ? Object.getOwnPropertyDescriptor(kx, Zx.name) : {}), ax = !1, wx = gx.length - 1; wx >= 0; wx--) {
        var Nx = {};
        for (var lx in Zx) Nx[lx] = "access" === lx ? {} : Zx[lx];
        for (var lx in Zx.access) Nx.access[lx] = Zx.access[lx];
        Nx.addInitializer = function(xx) {
          if (ax) throw new TypeError("Cannot add initializers after decoration has completed");
          Ux.push(bx(xx || null))
        };
        var Ix = (0, gx[wx])("accessor" === fx ? {
          get: sx.get,
          set: sx.set
        } : sx[zx], Nx);
        if ("accessor" === fx) {
          if (void 0 === Ix) continue;
          if (null === Ix || "object" !== typeof Ix) throw new TypeError("Object expected");
          (Fx = bx(Ix.get)) && (sx.get = Fx), (Fx = bx(Ix.set)) && (sx.set = Fx), (Fx = bx(Ix.init)) && Px.unshift(Fx)
        } else(Fx = bx(Ix)) && ("field" === fx ? Px.unshift(Fx) : sx[zx] = Fx)
      }
      kx && Object.defineProperty(kx, Zx.name, sx), ax = !0
    }

    function Px(xx, px, gx) {
      for (var Zx = arguments.length > 2, Px = 0; Px < px.length; Px++) gx = Zx ? px[Px].call(xx, gx) : px[Px].call(xx);
      return Zx ? gx : void 0
    }

    function Ux(xx, px, gx) {
      return "symbol" === typeof px && (px = px.description ? "[".concat(px.description, "]") : ""), Object.defineProperty(xx, "name", {
        configurable: !0,
        value: gx ? "".concat(gx, " ", px) : px
      })
    }
    Object.create;
    Object.create;

    function bx(xx, px, gx, Zx) {
      if ("a" === gx && !Zx) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof px ? xx !== px || !Zx : !px.has(xx)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === gx ? Zx : "a" === gx ? Zx.call(xx) : Zx ? Zx.value : px.get(xx)
    }

    function Fx(xx, px, gx, Zx, Px) {
      if ("m" === Zx) throw new TypeError("Private method is not writable");
      if ("a" === Zx && !Px) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof px ? xx !== px || !Px : !px.has(xx)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Zx ? Px.call(xx, gx) : Px ? Px.value = gx : px.set(xx, gx), gx
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);