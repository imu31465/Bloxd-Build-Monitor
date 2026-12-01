export const id = 301;
export const ids = [301];
export const modules = {
  42911: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      h: () => ar,
      k: () => Sr,
      m: () => kr
    });
    var pr = tr(42702),
      sr = tr(41029),
      Kr = tr(42830),
      Cr = tr(42746);
    class br {
      get fn() {
        return this._isDisposed
      }
      constructor(rr, Lr, tr) {
        let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          br = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          kr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Sr = arguments.length > 7 ? arguments[7] : void 0,
          Rr = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Cr.e)(), rr && rr.rM ? this._engine = rr.rM().zB() : this._engine = rr, this._updatable = tr, this._instanced = br, this._divisor = Sr || 1, this._label = Rr, Lr instanceof pr.b ? (this._data = null, this._buffer = Lr) : (this._data = Lr, this._buffer = null), this.byteStride = kr ? sr : sr * Float32Array.BYTES_PER_ELEMENT, Kr || this.create()
      }
      createVertexBuffer(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Cr = arguments.length > 6 ? arguments[6] : void 0;
        const br = Kr ? Lr : Lr * Float32Array.BYTES_PER_ELEMENT,
          Sr = pr ? Kr ? pr : pr * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new kr(this._engine, this, rr, this._updatable, !0, Sr, void 0 === sr ? this._instanced : sr, br, tr, void 0, void 0, !0, this._divisor || Cr)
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
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !rr && this._buffer || (rr = rr || this._data, rr && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, rr), this._data = rr) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(rr, this._label), this._data = rr) : this._buffer = this._engine.createVertexBuffer(rr, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.Ky > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.Ky, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.Ky, void 0, this._label));
          sr.b.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(rr) {
        this.create(rr)
      }
      updateDirectly(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, rr, pr ? Lr : Lr * Float32Array.BYTES_PER_ELEMENT, tr ? tr * this.byteStride : void 0), this._data = 0 === Lr && void 0 === tr ? rr : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class kr {
      get fn() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(rr) {
        const Lr = 0 != rr;
        this._instanceDivisor = rr, Lr !== this._instanced && (this._instanced = Lr, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const rr = this.getData();
        return rr ? Array.isArray(rr) ? rr.length / (this.byteStride / 4) - this.byteOffset / 4 : (rr.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(rr, Lr, tr, pr, sr, Cr, Nr, yr, qr, Br) {
        let ar, er = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Zr = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          vr = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          wr = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = rr, "object" === typeof pr && null !== pr ? (ar = pr.updatable ?? !1, sr = pr.postponeInternalCreation, Cr = pr.stride, Nr = pr.instanced, yr = pr.offset, qr = pr.size, Br = pr.type, er = pr.normalized ?? !1, Zr = pr.useBytes ?? !1, vr = pr.divisor ?? 1, wr = pr.takeBufferOwnership ?? !1, this._label = pr.label) : ar = !!pr, Lr instanceof br ? (this._buffer = Lr, this._ownsBuffer = wr) : (this._buffer = new br(rr, Lr, ar, Cr, sr, Nr, Zr, vr, this._label), this._ownsBuffer = !0), this.uniqueId = kr._Counter++, this._kind = tr, void 0 === Br) {
          const rr = this.getData();
          this.type = rr ? Rr(rr) : kr.FLOAT
        } else this.type = Br;
        const xr = (0, Kr.s)(this.type);
        Zr ? (this._size = qr || (Cr ? Cr / xr : Sr(tr)), this.byteStride = Cr || this._buffer.byteStride || this._size * xr, this.byteOffset = yr || 0) : (this._size = qr || Cr || Sr(tr), this.byteStride = Cr ? Cr * xr : this._buffer.byteStride || this._size * xr, this.byteOffset = (yr || 0) * xr), this.normalized = er, this._instanced = void 0 !== Nr && Nr, this._instanceDivisor = Nr ? vr : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(rr) {
        switch (rr) {
          case kr.BYTE:
            return 0;
          case kr.UNSIGNED_BYTE:
            return 1;
          case kr.SHORT:
            return 2;
          case kr.UNSIGNED_SHORT:
            return 3;
          case kr.INT:
            return 4;
          case kr.UNSIGNED_INT:
            return 5;
          case kr.FLOAT:
            return 6;
          case kr.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${rr}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (kr._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(rr, Lr) {
        const tr = this.getData();
        return tr ? (0, Kr.o)(tr, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, rr, Lr) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, Kr.s)(this.type)
      }
      Msr() {
        return this.byteOffset / (0, Kr.s)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Kr.s)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(rr) {
        this._buffer.create(rr), this._alignBuffer()
      }
      update(rr) {
        this._buffer.update(rr), this._alignBuffer()
      }
      updateDirectly(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(rr, Lr, void 0, tr), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(rr, Lr) {
        (0, Kr.k)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, rr, this.normalized, ((rr, tr) => {
          for (let pr = 0; pr < this._size; pr++) Lr(rr[pr], tr + pr)
        }))
      }
      _alignBuffer() {}
    }

    function Sr(rr) {
      switch (rr) {
        case kr.UVKind:
        case kr.UV2Kind:
        case kr.UV3Kind:
        case kr.UV4Kind:
        case kr.UV5Kind:
        case kr.UV6Kind:
          return 2;
        case kr.NormalKind:
        case kr.PositionKind:
          return 3;
        case kr.ColorKind:
        case kr.ColorInstanceKind:
        case kr.MatricesIndicesKind:
        case kr.MatricesIndicesExtraKind:
        case kr.MatricesWeightsKind:
        case kr.MatricesWeightsExtraKind:
        case kr.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + rr + "'")
      }
    }

    function Rr(rr) {
      return rr instanceof Int8Array ? kr.BYTE : rr instanceof Uint8Array ? kr.UNSIGNED_BYTE : rr instanceof Int16Array ? kr.SHORT : rr instanceof Uint16Array ? kr.UNSIGNED_SHORT : rr instanceof Int32Array ? kr.INT : rr instanceof Uint32Array ? kr.UNSIGNED_INT : kr.FLOAT
    }

    function Nr(rr) {
      return (0, Kr.s)(rr)
    }

    function yr(rr, Lr, tr, pr, sr, Cr, br, kr) {
      (0, Kr.k)(rr, Lr, tr, pr, sr, Cr, br, ((rr, Lr) => {
        for (let tr = 0; tr < pr; tr++) kr(rr[tr], Lr + tr)
      }))
    }

    function qr(rr, Lr, tr, pr, sr, Cr, br, kr) {
      return (0, Kr.o)(rr, Lr, tr, pr, sr, Cr, br, kr)
    }
    kr._Counter = 0, kr.BYTE = 5120, kr.UNSIGNED_BYTE = 5121, kr.SHORT = 5122, kr.UNSIGNED_SHORT = 5123, kr.INT = 5124, kr.UNSIGNED_INT = 5125, kr.FLOAT = 5126, kr.HALF_FLOAT = 5131, kr.PositionKind = "position", kr.NormalKind = "normal", kr.TangentKind = "tangent", kr.UVKind = "uv", kr.UV2Kind = "uv2", kr.UV3Kind = "uv3", kr.UV4Kind = "uv4", kr.UV5Kind = "uv5", kr.UV6Kind = "uv6", kr.ColorKind = "color", kr.ColorInstanceKind = "instanceColor", kr.MatricesIndicesKind = "matricesIndices", kr.MatricesWeightsKind = "matricesWeights", kr.MatricesIndicesExtraKind = "matricesIndicesExtra", kr.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let Br = !1;

    function ar() {
      Br || (Br = !0, kr.DeduceStride = Sr, kr.GetDataType = Rr, kr.GetTypeByteLength = Nr, kr.ForEach = yr, kr.GetFloatData = qr)
    }
  },
  42702: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.Ky = 0, this.is32Bits = !1, this.uniqueId = pr._Counter++
      }
    }
    pr._Counter = 0
  },
  42903: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(39282),
      sr = tr(42911);
    class Kr {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || Lr && !this.pickedMesh.isVerticesDataPresent(sr.m.NormalKind)) return null;
        let tr, Kr = this.pickedMesh.zKr();
        0 === Kr?.length && (Kr = null);
        const Cr = pr.k.ra[0],
          br = pr.k.ra[1],
          kr = pr.k.ra[2];
        if (Lr) {
          const rr = this.pickedMesh.getVerticesData(sr.m.NormalKind);
          let Lr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId], Cr) : Cr.jtr(rr[3 * this.faceId * 3], rr[3 * this.faceId * 3 + 1], rr[3 * this.faceId * 3 + 2]),
            Sr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId + 1], br) : br.jtr(rr[3 * (3 * this.faceId + 1)], rr[3 * (3 * this.faceId + 1) + 1], rr[3 * (3 * this.faceId + 1) + 2]),
            Rr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId + 2], kr) : kr.jtr(rr[3 * (3 * this.faceId + 2)], rr[3 * (3 * this.faceId + 2) + 1], rr[3 * (3 * this.faceId + 2) + 2]);
          Lr = Lr.scale(this.bu), Sr = Sr.scale(this.bv), Rr = Rr.scale(1 - this.bu - this.bv), tr = new pr.r(Lr.x + Sr.x + Rr.x, Lr.y + Sr.y + Rr.y, Lr.z + Sr.z + Rr.z)
        } else {
          const rr = this.pickedMesh.getVerticesData(sr.m.PositionKind),
            Lr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId], Cr) : Cr.jtr(rr[3 * this.faceId * 3], rr[3 * this.faceId * 3 + 1], rr[3 * this.faceId * 3 + 2]),
            Sr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId + 1], br) : br.jtr(rr[3 * (3 * this.faceId + 1)], rr[3 * (3 * this.faceId + 1) + 1], rr[3 * (3 * this.faceId + 1) + 2]),
            Rr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId + 2], kr) : kr.jtr(rr[3 * (3 * this.faceId + 2)], rr[3 * (3 * this.faceId + 2) + 1], rr[3 * (3 * this.faceId + 2) + 2]),
            Nr = Lr.subtract(Sr),
            yr = Rr.subtract(Sr);
          tr = pr.r.Cross(Nr, yr)
        }
        const Sr = (rr, Lr) => {
          if (-1 !== this.thinInstanceIndex) {
            const tr = rr._thinInstanceDataStorage.matrixData,
              sr = this.thinInstanceIndex << 4;
            if (tr && tr.length > sr) {
              const rr = pr.k.Matrix[0];
              pr.c.FromArrayToRef(tr, sr, rr), pr.r.TransformNormalToRef(Lr, rr, Lr)
            }
          }
          let tr = rr.getWorldMatrix();
          rr.nonUniformScaling && (pr.k.Matrix[0].gJ(tr), tr = pr.k.Matrix[0], tr.setTranslationFromFloats(0, 0, 0), tr.invert(), tr.transposeToRef(pr.k.Matrix[1]), tr = pr.k.Matrix[1]), pr.r.TransformNormalToRef(Lr, tr, Lr)
        };
        if (rr && Sr(this.pickedMesh, tr), this.ray) {
          const Lr = pr.k.ra[0].gJ(tr);
          rr || Sr(this.pickedMesh, Lr), pr.r.Dot(Lr, this.ray.direction) > 0 && tr.negateInPlace()
        }
        return tr.normalize(), tr
      }
      getTextureCoordinates() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sr.m.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(rr)) return null;
        const Lr = this.pickedMesh.zKr();
        if (!Lr) return null;
        const tr = this.pickedMesh.getVerticesData(rr);
        if (!tr) return null;
        let Kr = pr.n.FromArray(tr, 2 * Lr[3 * this.faceId]),
          Cr = pr.n.FromArray(tr, 2 * Lr[3 * this.faceId + 1]),
          br = pr.n.FromArray(tr, 2 * Lr[3 * this.faceId + 2]);
        return Kr = Kr.scale(this.bu), Cr = Cr.scale(this.bv), br = br.scale(1 - this.bu - this.bv), new pr.n(Kr.x + Cr.x + br.x, Kr.y + Cr.y + br.y)
      }
    }
  },
  42746: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(42622);
    let sr = !1;

    function Kr() {
      sr || (sr = !0, pr.ThinEngine.prototype.updateDynamicIndexBuffer = function(rr, Lr) {
        let tr;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(rr), tr = rr.is32Bits ? Lr instanceof Uint32Array ? Lr : new Uint32Array(Lr) : Lr instanceof Uint16Array ? Lr : new Uint16Array(Lr), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, tr, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, pr.ThinEngine.prototype.updateDynamicVertexBuffer = function(rr, Lr, tr, pr) {
        this.bindArrayBuffer(rr), void 0 === tr && (tr = 0);
        const sr = Lr.byteLength || Lr.length;
        void 0 === pr || pr >= sr && 0 === tr ? Lr instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, tr, new Float32Array(Lr)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, tr, Lr) : Lr instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, tr, new Float32Array(Lr).subarray(0, pr / 4)) : (Lr = ArrayBuffer.isView(Lr) ? new Uint8Array(Lr.buffer, Lr.byteOffset, pr) : new Uint8Array(Lr, 0, pr), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, tr, Lr)), this._resetVertexBufferBinding()
      })
    }
  },
  42710: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr
    });
    class pr {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lr = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = Lr, !rr && (rr = Lr.createTexture(), !rr)) throw new Error("Unable to create webGL texture");
        this.set(rr)
      }
      setUsage() {}
      set(rr) {
        this._webGLTexture = rr
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(rr) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(rr)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const rr of this._MSAARenderBuffers) this._context.deleteRenderbuffer(rr);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[rr] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  42680: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => vr
    });
    var pr = tr(39312),
      sr = tr(42631),
      Kr = tr(39303),
      Cr = tr(41029),
      br = tr(39301),
      kr = tr(42683);
    class Sr {
      constructor() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, rr && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(rr) {
        this._zOffset !== rr && (this._zOffset = rr, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(rr) {
        this._zOffsetUnits !== rr && (this._zOffsetUnits = rr, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(rr) {
        this._cullFace !== rr && (this._cullFace = rr, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(rr) {
        this._cull !== rr && (this._cull = rr, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(rr) {
        this._depthFunc !== rr && (this._depthFunc = rr, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(rr) {
        this._depthMask !== rr && (this._depthMask = rr, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(rr) {
        this._depthTest !== rr && (this._depthTest = rr, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(rr) {
        this._frontFace !== rr && (this._frontFace = rr, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(rr) {
        this.isDirty && (this._isCullDirty && (this.cull ? rr.enable(rr.CULL_FACE) : rr.disable(rr.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (rr.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (rr.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? rr.enable(rr.DEPTH_TEST) : rr.disable(rr.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (rr.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (rr.enable(rr.POLYGON_OFFSET_FILL), rr.polygonOffset(this.zOffset, this.zOffsetUnits)) : rr.disable(rr.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (rr.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class Rr {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(rr) {
        this._func !== rr && (this._func = rr, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(rr) {
        this._backFunc !== rr && (this._backFunc = rr, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(rr) {
        this._funcRef !== rr && (this._funcRef = rr, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(rr) {
        this._funcMask !== rr && (this._funcMask = rr, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(rr) {
        this._opStencilFail !== rr && (this._opStencilFail = rr, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(rr) {
        this._opDepthFail !== rr && (this._opDepthFail = rr, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(rr) {
        this._opStencilDepthPass !== rr && (this._opStencilDepthPass = rr, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(rr) {
        this._backOpStencilFail !== rr && (this._backOpStencilFail = rr, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(rr) {
        this._backOpDepthFail !== rr && (this._backOpDepthFail = rr, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(rr) {
        this._backOpStencilDepthPass !== rr && (this._backOpStencilDepthPass = rr, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(rr) {
        this._mask !== rr && (this._mask = rr, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(rr) {
        this._enabled !== rr && (this._enabled = rr, this._isStencilTestDirty = !0)
      }
      constructor() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, rr && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(rr) {
        if (!rr) return;
        const Lr = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = Lr ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = Lr ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = Lr ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = Lr ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = Lr ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = Lr ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = Lr ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = Lr ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = Lr ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = Lr ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = Lr ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = Lr ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? rr.enable(rr.STENCIL_TEST) : rr.disable(rr.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (rr.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (rr.stencilFuncSeparate(rr.FRONT, this.func, this.funcRef, this.funcMask), rr.stencilFuncSeparate(rr.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (rr.stencilOpSeparate(rr.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), rr.stencilOpSeparate(rr.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class Nr {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = Nr.ALWAYS, this.opStencilFail = Nr.KEEP, this.opDepthFail = Nr.KEEP, this.opStencilDepthPass = Nr.REPLACE, this.backFunc = Nr.ALWAYS, this.backOpStencilFail = Nr.KEEP, this.backOpDepthFail = Nr.KEEP, this.backOpStencilDepthPass = Nr.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(rr) {
        this.func = rr
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(rr) {
        this.backFunc = rr
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(rr) {
        this.funcRef = rr
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(rr) {
        this.funcMask = rr
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(rr) {
        this.opStencilFail = rr
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(rr) {
        this.opDepthFail = rr
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(rr) {
        this.opStencilDepthPass = rr
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(rr) {
        this.backOpStencilFail = rr
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(rr) {
        this.backOpDepthFail = rr
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(rr) {
        this.backOpStencilDepthPass = rr
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(rr) {
        this.mask = rr
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(rr) {
        this.enabled = rr
      }
    }
    Nr.ALWAYS = 519, Nr.KEEP = 7680, Nr.REPLACE = 7681;
    var yr = tr(42686),
      qr = tr(42666),
      Br = tr(42611),
      ar = tr(42648),
      er = tr(42664);

    function Zr(rr, Lr) {
      if (Lr) {
        const {
          requestAnimationFrame: tr
        } = Lr;
        if ("function" === typeof tr) return tr(rr)
      }
      if ((0, ar.n)()) {
        const {
          requestAnimationFrame: tr
        } = Lr || window;
        if ("function" === typeof tr) return tr(rr)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(rr);
      return setTimeout(rr, 16)
    }
    class vr {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(rr) {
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
      get GKr() {
        return this._useReverseDepthBuffer
      }
      set GKr(rr) {
        rr !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = rr, this._depthCullingState.depthFunc = rr ? 518 : 515)
      }
      setColorWrite(rr) {
        rr !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = rr)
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
      _getGlobalDefines(rr) {
        if (rr) return this.isNDCHalfZRange ? rr.IS_NDC_HALF_ZRANGE = "" : delete rr.IS_NDC_HALF_ZRANGE, this.GKr ? rr.USE_REVERSE_DEPTHBUFFER = "" : delete rr.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? rr.USE_EXACT_SRGB_CONVERSIONS = "" : delete rr.USE_EXACT_SRGB_CONVERSIONS);
        {
          let rr = "";
          return this.isNDCHalfZRange && (rr += "#define IS_NDC_HALF_ZRANGE"), this.GKr && (rr && (rr += "\n"), rr += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (rr && (rr += "\n"), rr += "#define USE_EXACT_SRGB_CONVERSIONS"), rr
        }
      }
      _rebuildInternalTextures() {
        const rr = this._internalTexturesCache.slice();
        for (const Lr of rr) Lr._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const rr = this._renderTargetWrapperCache.slice();
        for (const Lr of rr) Lr.textures?.some((rr => 15 === rr.source)) || Lr._rebuild()
      }
      _rebuildEffects() {
        for (const rr in this._compiledEffects) {
          const Lr = this._compiledEffects[rr];
          Lr._pipelineContext = null, Lr._prepareEffect()
        }
        sr.b.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        Cr.b.Warn(this.name + " context successfully restored."), this.VB.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(rr) {
        setTimeout((() => {
          this._clearEmptyResources();
          const Lr = this._depthCullingState.depthTest,
            tr = this._depthCullingState.depthFunc,
            pr = this._depthCullingState.depthMask,
            sr = this._stencilState.stencilTest;
          rr(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = Lr, this._depthCullingState.depthFunc = tr, this._depthCullingState.depthMask = pr, this._stencilState.stencilTest = sr, this._flagContextRestored()
        }), 0)
      }
      get fn() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(rr) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(rr) {}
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
          const rr = new Uint8Array(4),
            Lr = [rr, rr, rr, rr, rr, rr];
          this._emptyCubeTexture = this.createRawCubeTexture(Lr, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(rr) {
        this._framebufferDimensionsObject = rr
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(rr) {
        if (!rr) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const Lr = this._activeRenderLoops.indexOf(rr);
        Lr >= 0 && (this._activeRenderLoops.splice(Lr, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: rr
            } = this.customAnimationFrameRequester;
            rr && rr(this.customAnimationFrameRequester.La), delete this.customAnimationFrameRequester.La
          }
        } else if (0 !== this._frameHandler) {
          const rr = this._frameHandler;
          if (this._frameHandler = 0, (0, ar.n)()) {
            const {
              cancelAnimationFrame: Lr
            } = this.getHostWindow() || window;
            if ("function" === typeof Lr) return Lr(rr)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(rr);
          return clearTimeout(rr)
        }
      }
      EY() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      TN() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(rr) {
        this._maxFPS = rr, void 0 !== rr && (this._minFrameTime = rr <= 0 ? Number.MAX_VALUE : 1e3 / rr)
      }
      _isOverFrameTime(rr) {
        if (!rr || void 0 === this._maxFPS) return !1;
        const Lr = rr - this._lastFrameTime;
        return this._lastFrameTime = rr, this._renderAccumulator += Lr, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(rr) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(rr)) {
          let rr = !0;
          (this.fn || !this.renderEvenInBackground && this._windowIsBackground) && (rr = !1), rr && (this.EY(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.TN())
        }
      }
      _renderLoop(rr) {
        this._processFrame(rr), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let rr = 0; rr < this._activeRenderLoops.length; rr++) {
          (0, this._activeRenderLoops[rr])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(rr, Lr) {
        return Zr(rr, Lr)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.La = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.La) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(rr) {
        -1 === this._activeRenderLoops.indexOf(rr) && (this._activeRenderLoops.push(rr), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(rr) {
        this._depthCullingState.depthTest = rr
      }
      setZOffset(rr) {
        this._depthCullingState.zOffset = this.GKr ? -rr : rr
      }
      getZOffset() {
        const rr = this._depthCullingState.zOffset;
        return this.GKr ? -rr : rr
      }
      setZOffsetUnits(rr) {
        this._depthCullingState.zOffsetUnits = this.GKr ? -rr : rr
      }
      getZOffsetUnits() {
        const rr = this._depthCullingState.zOffsetUnits;
        return this.GKr ? -rr : rr
      }
      getHostWindow() {
        return (0, ar.n)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(rr) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const rr of this.scenes) rr._rebuildTextures();
        for (const rr of this._virtualScenes) rr._rebuildTextures()
      }
      _releaseRenderTargetWrapper(rr) {
        const Lr = this._renderTargetWrapperCache.indexOf(rr); - 1 !== Lr && this._renderTargetWrapperCache.splice(Lr, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(rr, Lr, tr) {
        const pr = Lr || this.getRenderWidth(),
          sr = tr || this.getRenderHeight(),
          Kr = rr.x || 0,
          Cr = rr.y || 0;
        this._cachedViewport = rr, this._viewport(Kr * pr, Cr * sr, pr * rr.width, sr * rr.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(rr) {
        return new Path2D(rr)
      }
      get description() {
        let rr = this.name + this.version;
        return this._caps.parallelShaderCompile && (rr += " - Parallel shader compilation"), rr
      }
      _createTextureBase(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          br = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          kr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Sr = arguments.length > 7 ? arguments[7] : void 0,
          Rr = arguments.length > 8 ? arguments[8] : void 0,
          Nr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          yr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          qr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          ar = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          er = arguments.length > 13 ? arguments[13] : void 0,
          Zr = arguments.length > 14 ? arguments[14] : void 0,
          wr = arguments.length > 15 ? arguments[15] : void 0;
        const xr = "data:" === (rr = rr || "").substring(0, 5),
          jr = "blob:" === rr.substring(0, 5),
          gr = xr && -1 !== rr.indexOf(";base64,"),
          cr = yr || new Br.b(this, 1);
        cr !== yr && (cr.label = rr.substring(0, 60));
        const lr = rr;
        !this._transformTextureUrl || gr || yr || Nr || (rr = this._transformTextureUrl(rr)), lr !== rr && (cr._originalUrl = lr);
        const fr = rr.lastIndexOf(".");
        let ur = ar || (fr > -1 ? rr.substring(fr).toLowerCase() : "");
        ur.indexOf("?") > -1 && (ur = ur.split("?")[0]);
        const Hr = vr.GetCompatibleTextureLoader(ur, er);
        pr && pr.addPendingData(cr), cr.url = rr, cr.generateMipMaps = !Lr, cr.samplingMode = sr, cr.invertY = tr, cr._useSRGBBuffer = this._getUseSRGBBuffer(!!wr, Lr), this._doNotHandleContextLost || (cr._buffer = Nr);
        let Er = null;
        br && !yr && (Er = cr.onLoadedObservable.add(br)), yr || this._internalTexturesCache.push(cr);
        const Yr = (tr, yr) => {
          pr && pr.removePendingData(cr), rr === lr ? (Er && cr.onLoadedObservable.remove(Er), Kr.c.UseFallbackTexture && rr !== Kr.c.FallbackTexture && this._createTextureBase(Kr.c.FallbackTexture, Lr, cr.invertY, pr, sr, null, kr, Sr, Rr, Nr, cr), tr = (tr || "Unknown error") + (Kr.c.UseFallbackTexture ? " - Fallback texture was used" : ""), cr.onErrorObservable.notifyObservers({
            message: tr,
            exception: yr
          }), kr && kr(tr, yr)) : (Cr.b.Warn(`Failed to load ${rr}, falling back to ${lr}`), this._createTextureBase(lr, Lr, cr.invertY, pr, sr, br, kr, Sr, Rr, Nr, cr, qr, ar, er, Zr, wr))
        };
        if (Hr) {
          const Lr = async rr => {
            (await Hr).loadData(rr, cr, ((rr, Lr, tr, Kr, Cr, br) => {
              br ? Yr("TextureLoader failed to load data") : Sr(cr, ur, pr, {
                width: rr,
                height: Lr
              }, cr.invertY, !tr, Kr, (() => (Cr(), !1)), sr)
            }), Zr)
          };
          if (Nr) {
            const rr = async rr => {
              try {
                await Lr(rr)
              } catch (tr) {
                Yr("Failed to parse texture data", tr)
              }
            };
            Nr instanceof ArrayBuffer ? rr(new Uint8Array(Nr)) : ArrayBuffer.isView(Nr) ? rr(Nr) : kr && kr("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(rr, (async rr => {
            try {
              await Lr(new Uint8Array(rr))
            } catch (tr) {
              Yr("Failed to parse texture data", tr)
            }
          }), void 0, pr ? pr.offlineProvider : void 0, !0, ((rr, Lr) => {
            Yr("Unable to load " + (rr && rr.responseURL, Lr))
          }))
        } else {
          const tr = rr => {
            jr && !this._doNotHandleContextLost && (cr._buffer = rr), Sr(cr, ur, pr, rr, cr.invertY, Lr, !1, Rr, sr)
          };
          !xr || gr ? Nr && ("string" === typeof Nr.decoding || Nr.close) ? tr(Nr) : vr._FileToolsLoadImage(rr || "", tr, Yr, pr ? pr.offlineProvider : null, er, cr.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof Nr || Nr instanceof ArrayBuffer || ArrayBuffer.isView(Nr) || Nr instanceof Blob ? vr._FileToolsLoadImage(Nr, tr, Yr, pr ? pr.offlineProvider : null, er, cr.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : Nr && tr(Nr)
        }
        return cr
      }
      _rebuildBuffers() {
        for (const rr of this._uniformBuffers) rr._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, ar.h)() ? document : null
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
        for (const rr in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, rr) && (this._boundTexturesCache[rr] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(rr) {
        this._name = rr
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
      setHardwareScalingLevel(rr) {
        this._hardwareScalingLevel = rr, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(rr) {
        this._doNotHandleContextLost = rr
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(rr, Lr, tr) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new Sr, this._stencilStateComposer = new Rr, this._stencilState = new Nr, this._alphaState = new yr.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new pr.c, this.onCanvasFocusObservable = new pr.c, this.onNewSceneAddedObservable = new pr.c, this.onResizeObservable = new pr.c, this.onCanvasPointerOutObservable = new pr.c, this.onEffectErrorObservable = new pr.c, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new pr.c, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = rr => this._renderLoop(rr), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new pr.c, this.onAfterShaderCompilationObservable = new pr.c, this.onBeginFrameObservable = new pr.c, this.onEndFrameObservable = new pr.c, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new pr.c, this.VB = new pr.c, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.pM = new pr.c, this.onReleaseEffectsObservable = new pr.c, Kr.c.Instances.push(this), this.startTime = kr.b.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, br.c.SetMatrixPrecision(!!Lr.useLargeWorldRendering || !!Lr.useHighPrecisionMatrix), (0, ar.j)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), Lr.antialias = rr ?? Lr.antialias, Lr.deterministicLockstep = Lr.deterministicLockstep ?? !1, Lr.lockstepMaxSteps = Lr.lockstepMaxSteps ?? 4, Lr.timeStep = Lr.timeStep ?? 1 / 60, Lr.stencil = Lr.stencil ?? !0, this._audioContext = Lr.audioEngineOptions?.audioContext ?? null, this._audioDestination = Lr.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = Lr.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!Lr.doNotHandleContextLost, this._isStencilEnable = !!Lr.stencil, this.useExactSrgbConversions = Lr.useExactSrgbConversions ?? !1, this.canvasTabIndex = Lr.canvasTabIndex ?? this.canvasTabIndex;
        const sr = (0, ar.n)() && window.devicePixelRatio || 1,
          Cr = Lr.limitDeviceRatio || sr;
        tr = tr || Lr.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = tr, this._hardwareScalingLevel = tr ? 1 / Math.min(Cr, sr) : 1, this._lastDevicePixelRatio = sr, this._creationOptions = Lr
      }
      resize() {
        let rr, Lr, tr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const rr = (0, ar.n)() && window.devicePixelRatio || 1,
            Lr = this._lastDevicePixelRatio / rr;
          this._lastDevicePixelRatio = rr, this._hardwareScalingLevel *= Lr
        }
        if ((0, ar.n)() && (0, ar.h)())
          if (this._renderingCanvas) {
            const tr = this._renderingCanvas.getBoundingClientRect?.();
            rr = this._renderingCanvas.clientWidth || tr?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, Lr = this._renderingCanvas.clientHeight || tr?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else rr = window.innerWidth, Lr = window.innerHeight;
        else rr = this._renderingCanvas ? this._renderingCanvas.width : 100, Lr = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(rr / this._hardwareScalingLevel, Lr / this._hardwareScalingLevel, tr)
      }
      setSize(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (rr |= 0, Lr |= 0, !tr && this._renderingCanvas.width === rr && this._renderingCanvas.height === Lr) return !1;
        if (this._renderingCanvas.width = rr, this._renderingCanvas.height = Lr, this.scenes) {
          for (let rr = 0; rr < this.scenes.length; rr++) {
            const Lr = this.scenes[rr];
            for (let rr = 0; rr < Lr.cameras.length; rr++) {
              Lr.cameras[rr]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr) {
        throw (0, qr.k)("engine.rawTexture")
      }
      createRawCubeTexture(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        throw (0, qr.k)("engine.rawTexture")
      }
      createRawTexture3D(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
        throw (0, qr.k)("engine.rawTexture")
      }
      createRawTexture2DArray(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr) {
        throw (0, qr.k)("engine.rawTexture")
      }
      _sharedInit(rr) {
        this._renderingCanvas = rr
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const rr = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== rr.indexOf("Mobile") || -1 !== rr.indexOf("Mac") && (0, ar.h)() && "ontouchend" in document
        }, this._checkForMobile(), (0, ar.n)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(rr) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(rr, !1)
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
      _createImageBitmapFromSource(rr, Lr) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(rr, Lr) {
        return createImageBitmap(rr, Lr)
      }
      resizeImageBitmap(rr, Lr, tr) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(rr) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(rr, Lr) {
        if ("undefined" === typeof document) return new OffscreenCanvas(rr, Lr);
        const tr = document.createElement("canvas");
        return tr.width = rr, tr.height = Lr, tr
      }
      createCanvas(rr, Lr) {
        return vr._CreateCanvas(rr, Lr)
      }
      static _FileToolsLoadImage(rr, Lr, tr, pr, sr, Kr, Cr) {
        if (!er.c.loadImage) throw (0, qr.k)("FileTools");
        return er.c.loadImage(rr, Lr, tr, pr, sr, Kr, Cr)
      }
      _loadFile(rr, Lr, tr, pr, sr, Kr) {
        const Cr = (0, er.n)(rr, Lr, tr, pr, sr, Kr);
        return this._activeRequests.push(Cr), Cr.onCompleteObservable.add((() => {
          const rr = this._activeRequests.indexOf(Cr); - 1 !== rr && this._activeRequests.splice(rr, 1)
        })), Cr
      }
      static _FileToolsLoadFile(rr, Lr, tr, pr, sr, Kr) {
        if (er.c.loadFile) return er.c.loadFile(rr, Lr, tr, pr, sr, Kr);
        throw (0, qr.k)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), sr.b.ResetCache();
        for (const Lr of this._activeRequests) Lr.abort();
        this._boundRenderFunction = null, this.pM.notifyObservers(this), this.pM.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, ar.n)() && window.removeEventListener("resize", this._checkForMobile);
        const rr = Kr.c.Instances.indexOf(this);
        rr >= 0 && Kr.c.Instances.splice(rr, 1), Kr.c.Instances.length || (Kr.c.OnEnginesDisposedObservable.notifyObservers(this), Kr.c.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(rr) {
        throw (0, qr.k)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(rr, Lr) {
        for (let tr = 0; tr < Kr.c.Instances.length; tr++) {
          const pr = Kr.c.Instances[tr];
          for (let tr = 0; tr < pr.scenes.length; tr++) pr.scenes[tr].markAllMaterialsAsDirty(rr, Lr)
        }
      }
      static GetCompatibleTextureLoader(rr, Lr) {
        return null
      }
    }
    vr._RenderPassIdCounter = 0, vr._RescalePostProcessFactory = null, vr.CollisionsEpsilon = .001, vr.QueueNewFrame = Zr
  },
  42634: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersRepository : pr.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersStore : pr.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.IncludesShadersStore : pr.IncludesShadersStoreWGSL
      }
    }
    pr.ShadersRepository = "src/Shaders/", pr.ShadersStore = {}, pr.IncludesShadersStore = {}, pr.ShadersRepositoryWGSL = "src/ShadersWGSL/", pr.ShadersStoreWGSL = {}, pr.IncludesShadersStoreWGSL = {}
  },
  42656: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => yr,
      g: () => wr,
      k: () => Br,
      l: () => qr,
      n: () => ar,
      q: () => vr,
      t: () => Nr,
      x: () => Sr,
      z: () => Rr,
      B: () => kr,
      D: () => br
    });
    class pr {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(rr) {
        rr && this.program && rr(this.program)
      }
      setEngine(rr) {
        this.engine = rr
      }
      _fillEffectInformation(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        const kr = this.engine;
        if (kr.supportsUniformBuffers)
          for (const Rr in Lr) rr.bindUniformBlock(Rr, Lr[Rr]);
        let Sr;
        for (this.engine.getUniforms(this, tr).forEach(((rr, Lr) => {
            pr[tr[Lr]] = rr
          })), this._uniforms = pr, Sr = 0; Sr < sr.length; Sr++) {
          null == rr.getUniform(sr[Sr]) && (sr.splice(Sr, 1), Sr--)
        }
        sr.forEach(((rr, Lr) => {
          Kr[rr] = Lr
        }));
        for (const Rr of kr.getAttributes(this, Cr)) br.push(Rr)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(rr, Lr) {
        const tr = this._valueCache[rr],
          pr = Lr.updateFlag;
        if (void 0 !== tr && tr === pr) return !1;
        const sr = Lr.VKr();
        let Kr = this._matrixValueCache[rr];
        if (void 0 !== tr && null !== tr && void 0 !== Kr) {
          let Lr = !0;
          for (let rr = 15; rr >= 0; rr--)
            if (Kr[rr] !== sr[rr]) {
              Lr = !1;
              break
            } if (Lr) return this._valueCache[rr] = pr, !1
        }
        return void 0 === Kr && (Kr = this._matrixValueCache[rr] = new Float32Array(16)), Kr.set(sr), this._valueCache[rr] = pr, !0
      }
      _cacheFloat2(rr, Lr, tr) {
        let pr = this._valueCache[rr];
        if (!pr || 2 !== pr.length) return pr = [Lr, tr], this._valueCache[rr] = pr, !0;
        let sr = !1;
        return pr[0] !== Lr && (pr[0] = Lr, sr = !0), pr[1] !== tr && (pr[1] = tr, sr = !0), sr
      }
      _cacheFloat3(rr, Lr, tr, pr) {
        let sr = this._valueCache[rr];
        if (!sr || 3 !== sr.length) return sr = [Lr, tr, pr], this._valueCache[rr] = sr, !0;
        let Kr = !1;
        return sr[0] !== Lr && (sr[0] = Lr, Kr = !0), sr[1] !== tr && (sr[1] = tr, Kr = !0), sr[2] !== pr && (sr[2] = pr, Kr = !0), Kr
      }
      _cacheFloat4(rr, Lr, tr, pr, sr) {
        let Kr = this._valueCache[rr];
        if (!Kr || 4 !== Kr.length) return Kr = [Lr, tr, pr, sr], this._valueCache[rr] = Kr, !0;
        let Cr = !1;
        return Kr[0] !== Lr && (Kr[0] = Lr, Cr = !0), Kr[1] !== tr && (Kr[1] = tr, Cr = !0), Kr[2] !== pr && (Kr[2] = pr, Cr = !0), Kr[3] !== sr && (Kr[3] = sr, Cr = !0), Cr
      }
      setInt(rr, Lr) {
        const tr = this._valueCache[rr];
        void 0 !== tr && tr === Lr || this.engine.setInt(this._uniforms[rr], Lr) && (this._valueCache[rr] = Lr)
      }
      setInt2(rr, Lr, tr) {
        this._cacheFloat2(rr, Lr, tr) && (this.engine.setInt2(this._uniforms[rr], Lr, tr) || (this._valueCache[rr] = null))
      }
      setInt3(rr, Lr, tr, pr) {
        this._cacheFloat3(rr, Lr, tr, pr) && (this.engine.setInt3(this._uniforms[rr], Lr, tr, pr) || (this._valueCache[rr] = null))
      }
      setInt4(rr, Lr, tr, pr, sr) {
        this._cacheFloat4(rr, Lr, tr, pr, sr) && (this.engine.setInt4(this._uniforms[rr], Lr, tr, pr, sr) || (this._valueCache[rr] = null))
      }
      setIntArray(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setIntArray(this._uniforms[rr], Lr)
      }
      setIntArray2(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setIntArray2(this._uniforms[rr], Lr)
      }
      setIntArray3(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setIntArray3(this._uniforms[rr], Lr)
      }
      setIntArray4(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setIntArray4(this._uniforms[rr], Lr)
      }
      setUInt(rr, Lr) {
        const tr = this._valueCache[rr];
        void 0 !== tr && tr === Lr || this.engine.setUInt(this._uniforms[rr], Lr) && (this._valueCache[rr] = Lr)
      }
      setUInt2(rr, Lr, tr) {
        this._cacheFloat2(rr, Lr, tr) && (this.engine.setUInt2(this._uniforms[rr], Lr, tr) || (this._valueCache[rr] = null))
      }
      setUInt3(rr, Lr, tr, pr) {
        this._cacheFloat3(rr, Lr, tr, pr) && (this.engine.setUInt3(this._uniforms[rr], Lr, tr, pr) || (this._valueCache[rr] = null))
      }
      setUInt4(rr, Lr, tr, pr, sr) {
        this._cacheFloat4(rr, Lr, tr, pr, sr) && (this.engine.setUInt4(this._uniforms[rr], Lr, tr, pr, sr) || (this._valueCache[rr] = null))
      }
      setUIntArray(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setUIntArray(this._uniforms[rr], Lr)
      }
      setUIntArray2(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setUIntArray2(this._uniforms[rr], Lr)
      }
      setUIntArray3(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setUIntArray3(this._uniforms[rr], Lr)
      }
      setUIntArray4(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setUIntArray4(this._uniforms[rr], Lr)
      }
      setArray(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setArray(this._uniforms[rr], Lr)
      }
      setArray2(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setArray2(this._uniforms[rr], Lr)
      }
      setArray3(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setArray3(this._uniforms[rr], Lr)
      }
      setArray4(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setArray4(this._uniforms[rr], Lr)
      }
      setMatrices(rr, Lr) {
        Lr && (this._valueCache[rr] = null, this.engine.setMatrices(this._uniforms[rr], Lr))
      }
      setMatrix(rr, Lr) {
        this._cacheMatrix(rr, Lr) && (this.engine.setMatrices(this._uniforms[rr], Lr.VKr()) || (this._valueCache[rr] = null))
      }
      setMatrix3x3(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setMatrix3x3(this._uniforms[rr], Lr)
      }
      setMatrix2x2(rr, Lr) {
        this._valueCache[rr] = null, this.engine.setMatrix2x2(this._uniforms[rr], Lr)
      }
      setFloat(rr, Lr) {
        const tr = this._valueCache[rr];
        void 0 !== tr && tr === Lr || this.engine.setFloat(this._uniforms[rr], Lr) && (this._valueCache[rr] = Lr)
      }
      setVector2(rr, Lr) {
        this._cacheFloat2(rr, Lr.x, Lr.y) && (this.engine.setFloat2(this._uniforms[rr], Lr.x, Lr.y) || (this._valueCache[rr] = null))
      }
      setFloat2(rr, Lr, tr) {
        this._cacheFloat2(rr, Lr, tr) && (this.engine.setFloat2(this._uniforms[rr], Lr, tr) || (this._valueCache[rr] = null))
      }
      setVector3(rr, Lr) {
        this._cacheFloat3(rr, Lr.x, Lr.y, Lr.z) && (this.engine.setFloat3(this._uniforms[rr], Lr.x, Lr.y, Lr.z) || (this._valueCache[rr] = null))
      }
      setFloat3(rr, Lr, tr, pr) {
        this._cacheFloat3(rr, Lr, tr, pr) && (this.engine.setFloat3(this._uniforms[rr], Lr, tr, pr) || (this._valueCache[rr] = null))
      }
      setVector4(rr, Lr) {
        this._cacheFloat4(rr, Lr.x, Lr.y, Lr.z, Lr.w) && (this.engine.setFloat4(this._uniforms[rr], Lr.x, Lr.y, Lr.z, Lr.w) || (this._valueCache[rr] = null))
      }
      setQuaternion(rr, Lr) {
        this._cacheFloat4(rr, Lr.x, Lr.y, Lr.z, Lr.w) && (this.engine.setFloat4(this._uniforms[rr], Lr.x, Lr.y, Lr.z, Lr.w) || (this._valueCache[rr] = null))
      }
      setFloat4(rr, Lr, tr, pr, sr) {
        this._cacheFloat4(rr, Lr, tr, pr, sr) && (this.engine.setFloat4(this._uniforms[rr], Lr, tr, pr, sr) || (this._valueCache[rr] = null))
      }
      setColor3(rr, Lr) {
        this._cacheFloat3(rr, Lr.r, Lr.g, Lr.b) && (this.engine.setFloat3(this._uniforms[rr], Lr.r, Lr.g, Lr.b) || (this._valueCache[rr] = null))
      }
      setColor4(rr, Lr, tr) {
        this._cacheFloat4(rr, Lr.r, Lr.g, Lr.b, tr) && (this.engine.setFloat4(this._uniforms[rr], Lr.r, Lr.g, Lr.b, tr) || (this._valueCache[rr] = null))
      }
      setDirectColor4(rr, Lr) {
        this._cacheFloat4(rr, Lr.r, Lr.g, Lr.b, Lr.a) && (this.engine.setFloat4(this._uniforms[rr], Lr.r, Lr.g, Lr.b, Lr.a) || (this._valueCache[rr] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var sr = tr(42664);
    const Kr = new WeakMap,
      Cr = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function br(rr) {
      let Lr = Kr.get(rr);
      if (!Lr) {
        if (!rr) return Cr;
        Lr = {
          _webGLVersion: rr.TEXTURE_BINDING_3D ? 2 : 1,
          _context: rr,
          parallelShaderCompile: rr.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, Kr.set(rr, Lr)
      }
      return Lr
    }

    function kr(rr) {
      Kr.delete(rr)
    }

    function Sr(rr, Lr, tr, pr, sr, Kr) {
      const Cr = br(pr);
      Kr || (Kr = Cr._createShaderProgramInjection ?? yr);
      return Kr(rr, Zr(Lr, "vertex", pr, Cr._contextWasLost), Zr(tr, "fragment", pr, Cr._contextWasLost), pr, sr, Cr.validateShaderPrograms)
    }

    function Rr(rr, Lr, tr, pr, sr) {
      let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Cr = arguments.length > 6 ? arguments[6] : void 0;
      const kr = br(sr);
      Cr || (Cr = kr._createShaderProgramInjection ?? yr);
      const Sr = kr._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return Cr(rr, er(Lr, "vertex", pr, Sr, sr, kr._contextWasLost), er(tr, "fragment", pr, Sr, sr, kr._contextWasLost), sr, Kr, kr.validateShaderPrograms)
    }

    function Nr(rr, Lr) {
      const tr = new pr,
        sr = br(rr);
      return sr.parallelShaderCompile && !sr.disableParallelShaderCompile && (tr.isParallelCompiled = !0), tr.context = sr._context, tr
    }

    function yr(rr, Lr, tr, pr) {
      let sr = arguments.length > 5 ? arguments[5] : void 0;
      const Kr = pr.createProgram();
      if (rr.program = Kr, !Kr) throw new Error("Unable to create program");
      return pr.attachShader(Kr, Lr), pr.attachShader(Kr, tr), pr.linkProgram(Kr), rr.context = pr, rr.vertexShader = Lr, rr.fragmentShader = tr, rr.isParallelCompiled || Br(rr, pr, sr), Kr
    }

    function qr(rr, Lr, tr) {
      const pr = rr;
      if (pr._isDisposed) return !1;
      const sr = br(Lr);
      return !!(sr && sr.parallelShaderCompile && sr.parallelShaderCompile.COMPLETION_STATUS_KHR && pr.program && Lr.getProgramParameter(pr.program, sr.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (Br(pr, Lr, tr), !0)
    }

    function Br(rr, Lr, tr) {
      const pr = rr.context,
        sr = rr.vertexShader,
        Kr = rr.fragmentShader,
        Cr = rr.program;
      if (!pr.getProgramParameter(Cr, pr.LINK_STATUS)) {
        if (!Lr.getShaderParameter(sr, Lr.COMPILE_STATUS)) {
          const tr = Lr.getShaderInfoLog(sr);
          if (tr) throw rr.vertexCompilationError = tr, new Error("VERTEX SHADER " + tr)
        }
        if (!Lr.getShaderParameter(Kr, Lr.COMPILE_STATUS)) {
          const tr = Lr.getShaderInfoLog(Kr);
          if (tr) throw rr.fragmentCompilationError = tr, new Error("FRAGMENT SHADER " + tr)
        }
        const tr = pr.getProgramInfoLog(Cr);
        if (tr) throw rr.programLinkError = tr, new Error(tr)
      }
      if (tr) {
        pr.validateProgram(Cr);
        if (!pr.getProgramParameter(Cr, pr.VALIDATE_STATUS)) {
          const Lr = pr.getProgramInfoLog(Cr);
          if (Lr) throw rr.programValidationError = Lr, new Error(Lr)
        }
      }
      pr.deleteShader(sr), pr.deleteShader(Kr), rr.vertexShader = void 0, rr.fragmentShader = void 0, rr.onCompiled && (rr.onCompiled(), rr.onCompiled = void 0)
    }

    function ar(rr, Lr, tr, pr, sr, Kr, Cr, kr, Nr) {
      let yr = arguments.length > 10 ? arguments[10] : void 0,
        qr = arguments.length > 11 ? arguments[11] : void 0,
        Br = arguments.length > 12 ? arguments[12] : void 0;
      const ar = br(rr.context);
      qr || (qr = ar.createRawShaderProgramInjection ?? Sr), Br || (Br = ar.createShaderProgramInjection ?? Rr);
      const er = rr;
      er.program = pr ? qr(er, Lr, tr, er.context, Nr) : Br(er, Lr, tr, kr, er.context, Nr), er.program.__SPECTOR_rebuildProgram = Cr, yr()
    }

    function er(rr, Lr, tr, pr, Kr, Cr) {
      return Zr((0, sr.f)(rr, tr, pr), Lr, Kr, Cr)
    }

    function Zr(rr, Lr, tr, pr) {
      const sr = tr.createShader("vertex" === Lr ? tr.VERTEX_SHADER : tr.FRAGMENT_SHADER);
      if (!sr) {
        let rr, sr = tr.NO_ERROR;
        for (;
          (rr = tr.getError()) !== tr.NO_ERROR;) sr = rr;
        throw new Error(`Something went wrong while creating a gl ${Lr} shader object. gl error=${sr}, gl isContextLost=${tr.isContextLost()}, _contextWasLost=${pr}`)
      }
      return tr.shaderSource(sr, rr), tr.compileShader(sr), sr
    }

    function vr(rr, Lr) {
      Lr.useProgram(rr)
    }

    function wr(rr, Lr) {
      const tr = rr;
      if (!tr.isParallelCompiled) return void Lr(rr);
      const pr = tr.onCompiled;
      tr.onCompiled = () => {
        pr?.(), Lr(rr)
      }
    }
  },
  42622: (rr, Lr, tr) => {
    tr.d(Lr, {
      ThinEngine: () => jr
    });
    var pr = tr(42631),
      sr = tr(42656),
      Kr = tr(42680),
      Cr = tr(42690),
      br = tr(41029),
      kr = tr(42648);
    class Sr {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(rr, Lr, tr, pr, sr) {
        if (sr.drawBuffersExtensionDisabled) {
          const Lr = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          rr = rr.replace(Lr, "")
        }
        return rr
      }
    }
    const Rr = /(flat\s)?\s*varying\s*.*/;
    class Nr {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(rr) {
        return rr.replace("attribute", "in")
      }
      varyingCheck(rr, Lr) {
        return Rr.test(rr)
      }
      varyingProcessor(rr, Lr) {
        return rr.replace("varying", Lr ? "in" : "out")
      }
      postProcessor(rr, Lr, tr) {
        const pr = -1 !== rr.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (rr = (rr = rr.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), tr) {
          const tr = -1 !== rr.search(/layout *\(location *= *0\) *out/g),
            sr = -1 !== Lr.indexOf("#define DUAL_SOURCE_BLENDING"),
            Kr = sr ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          sr && (rr = "#extension GL_EXT_blend_func_extended : require\n" + rr), rr = (rr = (rr = (rr = (rr = (rr = (rr = rr.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (pr || tr ? "" : Kr) + "void main(")
        } else {
          Lr.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (rr = "invariant gl_Position;\n" + rr);
          if (-1 !== Lr.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + rr
        }
        return rr
      }
    }
    var yr = tr(42697),
      qr = tr(42704),
      Br = tr(42710),
      ar = tr(42611),
      er = tr(42664),
      Zr = tr(42642),
      vr = tr(42717),
      wr = tr(42686);
    class xr {}
    class jr extends Kr.e {
      get name() {
        return this._name
      }
      set name(rr) {
        this._name = rr
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return pr.b.ShadersRepository
      }
      static set ShadersRepository(rr) {
        pr.b.ShadersRepository = rr
      }
      get supportsUniformBuffers() {
        return this.Ea > 1 && !this.disableUniformBuffers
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
      constructor(rr, Lr, tr, pr) {
        if (tr = tr || {}, super(Lr ?? tr.antialias, tr, pr), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !rr) return;
        let Kr;
        if (rr.getContext) {
          if (Kr = rr, void 0 === tr.preserveDrawingBuffer && (tr.preserveDrawingBuffer = !1), void 0 === tr.xrCompatible && (tr.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const rr = navigator.userAgent;
            for (const Lr of jr.ExceptionList) {
              const pr = Lr.key,
                sr = Lr.targets;
              if (new RegExp(pr).test(rr)) {
                if (Lr.capture && Lr.captureConstraint) {
                  const tr = Lr.capture,
                    pr = Lr.captureConstraint,
                    sr = new RegExp(tr).exec(rr);
                  if (sr && sr.length > 0) {
                    if (parseInt(sr[sr.length - 1]) >= pr) continue
                  }
                }
                for (const rr of sr) switch (rr) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    tr.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, sr.B)(this._gl)
            } : (this._onContextLost = rr => {
              rr.preventDefault(), this._contextWasLost = !0, (0, sr.B)(this._gl), br.b.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, Kr.addEventListener("webglcontextrestored", this._onContextRestored, !1), tr.powerPreference = tr.powerPreference || "high-performance"), Kr.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (tr.xrCompatible = !1), !tr.disableWebGL2Support) try {
            this._gl = Kr.getContext("webgl2", tr) || Kr.getContext("experimental-webgl2", tr), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (Rr) {}
          if (!this._gl) {
            if (!Kr) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = Kr.getContext("webgl", tr) || Kr.getContext("experimental-webgl", tr)
            } catch (Rr) {
              throw new Error("WebGL not supported", {
                cause: Rr
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = rr, Kr = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const Lr = this._gl.getContextAttributes();
          Lr && (tr.stencil = Lr.stencil)
        }
        this._sharedInit(Kr), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== tr.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = tr.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let sr = 0; sr < this._caps.maxVertexAttribs; sr++) this._currentBufferPointers[sr] = new xr;
        this._shaderProcessor = this.Ea > 1 ? new Nr : new Sr;
        const Cr = `Babylon.js v${jr.Version}`;
        br.b.Log(Cr + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Cr);
        const kr = (0, sr.D)(this._gl);
        kr.validateShaderPrograms = this.validateShaderPrograms, kr.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(rr) {
        return null
      }
      areAllEffectsReady() {
        for (const rr in this._compiledEffects) {
          if (!this._compiledEffects[rr].isReady()) return !1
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
        const rr = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != rr && (this._glRenderer = this._gl.getParameter(rr.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(rr.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const Lr = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!Lr, this._alphaState = new wr.c(this._caps.blendParametersPerTarget), Lr && (this._gl.blendEquationSeparateIndexed = Lr.blendEquationSeparateiOES.bind(Lr), this._gl.blendEquationIndexed = Lr.blendEquationiOES.bind(Lr), this._gl.blendFuncSeparateIndexed = Lr.blendFuncSeparateiOES.bind(Lr), this._gl.blendFuncIndexed = Lr.blendFunciOES.bind(Lr), this._gl.colorMaskIndexed = Lr.colorMaskiOES.bind(Lr), this._gl.disableIndexed = Lr.disableiOES.bind(Lr), this._gl.enableIndexed = Lr.enableiOES.bind(Lr)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const rr = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== rr) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = rr.drawBuffersWEBGL.bind(rr), this._caps.maxDrawBuffers = this._gl.getParameter(rr.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let Lr = 0; Lr < 16; Lr++) this._gl["COLOR_ATTACHMENT" + Lr + "_WEBGL"] = rr["COLOR_ATTACHMENT" + Lr + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const rr = this._gl.getExtension("WEBGL_depth_texture");
          null != rr && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = rr.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const rr = this._gl.getExtension("OES_vertex_array_object");
          null != rr && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = rr.createVertexArrayOES.bind(rr), this._gl.bindVertexArray = rr.bindVertexArrayOES.bind(rr), this._gl.deleteVertexArray = rr.deleteVertexArrayOES.bind(rr))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const rr = this._gl.getExtension("ANGLE_instanced_arrays");
          null != rr ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = rr.drawArraysInstancedANGLE.bind(rr), this._gl.drawElementsInstanced = rr.drawElementsInstancedANGLE.bind(rr), this._gl.vertexAttribDivisor = rr.vertexAttribDivisorANGLE.bind(rr)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const rr = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            Lr = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (rr && Lr && (this._caps.highPrecisionShaderSupported = 0 !== rr.precision && 0 !== Lr.precision, this._caps.shaderFloatPrecision = Math.min(rr.precision, Lr.precision)), !this._shouldUseHighPrecisionShader) {
            const rr = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              Lr = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            rr && Lr && (this._caps.shaderFloatPrecision = Math.min(rr.precision, Lr.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const rr = this._gl.getExtension("EXT_blend_minmax");
          null != rr && (this._caps.blendMinMax = !0, this._gl.MAX = rr.MAX_EXT, this._gl.MIN = rr.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const rr = this._gl.getExtension("EXT_sRGB");
            null != rr && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: rr.SRGB_EXT,
              SRGB8: rr.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: rr.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const rr = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== rr && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && rr)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let tr = 0; tr < this._maxSimultaneousTextures; tr++) this._nextFreeTextureSlots.push(tr);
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
      get Ea() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const rr = this._workingCanvas.getContext("2d");
        rr && (this._workingContext = rr)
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
        const rr = this.getGlInfo();
        return rr && rr.renderer ? rr.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Kr = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Kr;
        let Cr = 0;
        if (Lr && rr) {
          let Lr = !0;
          if (this._currentRenderTarget) {
            const tr = this._currentRenderTarget.texture?.format;
            if (void 0 !== tr && (0, vr.h)(tr)) {
              const tr = this._currentRenderTarget.texture?.type;
              void 0 !== tr && (0, vr.j)(tr) ? (jr._TempClearColorUint32[0] = 255 * rr.r, jr._TempClearColorUint32[1] = 255 * rr.g, jr._TempClearColorUint32[2] = 255 * rr.b, jr._TempClearColorUint32[3] = 255 * rr.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, jr._TempClearColorUint32), Lr = !1) : (jr._TempClearColorInt32[0] = 255 * rr.r, jr._TempClearColorInt32[1] = 255 * rr.g, jr._TempClearColorInt32[2] = 255 * rr.b, jr._TempClearColorInt32[3] = 255 * rr.a, this._gl.clearBufferiv(this._gl.COLOR, 0, jr._TempClearColorInt32), Lr = !1)
            }
          }
          Lr && (this._gl.clearColor(rr.r, rr.g, rr.b, void 0 !== rr.a ? rr.a : 1), Cr |= this._gl.COLOR_BUFFER_BIT)
        }
        tr && (this.GKr ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Cr |= this._gl.DEPTH_BUFFER_BIT), pr && (this._gl.clearStencil(sr), Cr |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Cr)
      }
      _clearColorAttachment(rr, Lr, tr, pr) {
        if ((0, vr.h)(tr)) {
          const tr = (0, vr.j)(pr),
            sr = tr ? jr._TempClearColorUint32 : jr._TempClearColorInt32;
          return sr[0] = Lr.r, sr[1] = Lr.g, sr[2] = Lr.b, sr[3] = Lr.a, void(tr ? this._gl.clearBufferuiv(this._gl.COLOR, rr, sr) : this._gl.clearBufferiv(this._gl.COLOR, rr, sr))
        }
        jr._TempClearColorFloat32[0] = Lr.r, jr._TempClearColorFloat32[1] = Lr.g, jr._TempClearColorFloat32[2] = Lr.b, jr._TempClearColorFloat32[3] = Lr.a, this._gl.clearBufferfv(this._gl.COLOR, rr, jr._TempClearColorFloat32)
      }
      _viewport(rr, Lr, tr, pr) {
        rr === this._viewportCached.x && Lr === this._viewportCached.y && tr === this._viewportCached.z && pr === this._viewportCached.w || (this._viewportCached.x = rr, this._viewportCached.y = Lr, this._viewportCached.z = tr, this._viewportCached.w = pr, this._gl.viewport(rr, Lr, tr, pr))
      }
      TN() {
        super.TN(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 ? arguments[3] : void 0,
          sr = arguments.length > 4 ? arguments[4] : void 0,
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const kr = rr;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = rr, this._integerMRTAttachmentsMask = !rr.isMulti && rr.texture && (0, vr.h)(rr.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(kr._framebuffer);
        const Sr = this._gl;
        rr.isMulti || (rr.is2DArray || rr.is3D ? (Sr.framebufferTextureLayer(Sr.FRAMEBUFFER, Sr.COLOR_ATTACHMENT0, rr.texture._hardwareTexture?.underlyingResource, Kr, Cr), kr._currentLOD = Kr) : rr.isCube ? Sr.framebufferTexture2D(Sr.FRAMEBUFFER, Sr.COLOR_ATTACHMENT0, Sr.TEXTURE_CUBE_MAP_POSITIVE_X + Lr, rr.texture._hardwareTexture?.underlyingResource, Kr) : kr._currentLOD !== Kr && (Sr.framebufferTexture2D(Sr.FRAMEBUFFER, Sr.COLOR_ATTACHMENT0, Sr.TEXTURE_2D, rr.texture._hardwareTexture?.underlyingResource, Kr), kr._currentLOD = Kr));
        const Rr = rr._depthStencilTexture;
        if (Rr) {
          rr.is3D && (rr.texture.width === Rr.width && rr.texture.height === Rr.height && rr.texture.depth === Rr.depth || br.b.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const tr = rr._depthStencilTextureWithStencil ? Sr.DEPTH_STENCIL_ATTACHMENT : Sr.DEPTH_ATTACHMENT;
          rr.is2DArray || rr.is3D ? Sr.framebufferTextureLayer(Sr.FRAMEBUFFER, tr, Rr._hardwareTexture?.underlyingResource, Kr, Cr) : rr.isCube ? Sr.framebufferTexture2D(Sr.FRAMEBUFFER, tr, Sr.TEXTURE_CUBE_MAP_POSITIVE_X + Lr, Rr._hardwareTexture?.underlyingResource, Kr) : Sr.framebufferTexture2D(Sr.FRAMEBUFFER, tr, Sr.TEXTURE_2D, Rr._hardwareTexture?.underlyingResource, Kr)
        }
        kr._MSAAFramebuffer && this._bindUnboundFramebuffer(kr._MSAAFramebuffer), this._cachedViewport && !sr ? this.setViewport(this._cachedViewport, tr, pr) : (tr || (tr = rr.width, Kr && (tr /= Math.pow(2, Kr))), pr || (pr = rr.height, Kr && (pr /= Math.pow(2, Kr))), this._viewport(0, 0, tr, pr)), this.wipeCaches()
      }
      setStateCullFaceType(rr, Lr) {
        const tr = this.cullBackFaces ?? rr ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== tr || Lr) && (this._depthCullingState.cullFace = tr)
      }
      setState(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sr = arguments.length > 4 ? arguments[4] : void 0,
          Kr = arguments.length > 5 ? arguments[5] : void 0,
          Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== rr || tr) && (this._depthCullingState.cull = rr), this.setStateCullFaceType(sr, tr), this.setZOffset(Lr), this.setZOffsetUnits(Cr);
        const br = pr ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== br || tr) && (this._depthCullingState.frontFace = br), this._stencilStateComposer.stencilMaterial = Kr
      }
      _resolveAndGenerateMipMapsFramebuffer(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        rr.disableAutomaticMSAAResolve || (rr.isMulti ? this.resolveMultiFramebuffer(rr) : this.resolveFramebuffer(rr)), Lr || (rr.isMulti ? this.generateMipMapsMultiFramebuffer(rr) : this.generateMipMapsFramebuffer(rr))
      }
      _bindUnboundFramebuffer(rr) {
        this._currentFramebuffer !== rr && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, rr), this._currentFramebuffer = rr)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(rr) {
        const Lr = this._getTextureTarget(rr);
        this._bindTextureDirectly(Lr, rr, !0), this._gl.generateMipmap(Lr), this._bindTextureDirectly(Lr, null)
      }
      unBindFramebuffer(rr, Lr, tr) {
        const pr = rr;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(rr, Lr), tr && (pr._MSAAFramebuffer && this._bindUnboundFramebuffer(pr._framebuffer), tr()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(rr) {
        rr.isMulti || !rr.texture?.generateMipMaps || rr.isCube || this.generateMipmaps(rr.texture)
      }
      resolveFramebuffer(rr) {
        const Lr = rr,
          tr = this._gl;
        if (!Lr._MSAAFramebuffer || Lr.isMulti) return;
        let pr = Lr.resolveMSAAColors ? tr.COLOR_BUFFER_BIT : 0;
        pr |= Lr._generateDepthBuffer && Lr.resolveMSAADepth ? tr.DEPTH_BUFFER_BIT : 0, pr |= Lr._generateStencilBuffer && Lr.resolveMSAAStencil ? tr.STENCIL_BUFFER_BIT : 0, tr.bindFramebuffer(tr.READ_FRAMEBUFFER, Lr._MSAAFramebuffer), tr.bindFramebuffer(tr.DRAW_FRAMEBUFFER, Lr._framebuffer), tr.blitFramebuffer(0, 0, rr.width, rr.height, 0, 0, rr.width, rr.height, pr, tr.NEAREST)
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
      createVertexBuffer(rr, Lr, tr) {
        return this._createVertexBuffer(rr, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(rr, Lr) {
        const tr = this._gl.createBuffer();
        if (!tr) throw new Error("Unable to create vertex buffer");
        const pr = new yr.c(tr);
        return this.bindArrayBuffer(pr), "number" !== typeof rr ? rr instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(rr), Lr), pr.Ky = 4 * rr.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, rr, Lr), pr.Ky = rr.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(rr), Lr), pr.Ky = rr), this._resetVertexBufferBinding(), pr.references = 1, pr
      }
      createDynamicVertexBuffer(rr, Lr) {
        return this._createVertexBuffer(rr, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(rr, Lr, tr) {
        const pr = this._gl.createBuffer(),
          sr = new yr.c(pr);
        if (!pr) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(sr);
        const Kr = this._normalizeIndexData(rr);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Kr, Lr ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), sr.references = 1, sr.is32Bits = 4 === Kr.BYTES_PER_ELEMENT, sr
      }
      _normalizeIndexData(rr) {
        if (2 === rr.BYTES_PER_ELEMENT) return rr;
        if (this._caps.uintIndices) {
          if (rr instanceof Uint32Array) return rr;
          for (let Lr = 0; Lr < rr.length; Lr++)
            if (rr[Lr] >= 65535) return new Uint32Array(rr);
          return new Uint16Array(rr)
        }
        return new Uint16Array(rr)
      }
      bindArrayBuffer(rr) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(rr, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(rr, Lr, tr) {
        const pr = rr.program,
          sr = this._gl.getUniformBlockIndex(pr, Lr);
        this._gl.uniformBlockBinding(pr, sr, tr)
      }
      bindIndexBuffer(rr) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(rr, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(rr, Lr) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[Lr] !== rr) && (this._gl.bindBuffer(Lr, rr ? rr.underlyingResource : null), this._currentBoundBuffer[Lr] = rr)
      }
      updateArrayBuffer(rr) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, rr)
      }
      _vertexAttribPointer(rr, Lr, tr, pr, sr, Kr, Cr) {
        const br = this._currentBufferPointers[Lr];
        if (!br) return;
        let kr = !1;
        br.active ? (br.buffer !== rr && (br.buffer = rr, kr = !0), br.size !== tr && (br.size = tr, kr = !0), br.type !== pr && (br.type = pr, kr = !0), br.normalized !== sr && (br.normalized = sr, kr = !0), br.stride !== Kr && (br.stride = Kr, kr = !0), br.offset !== Cr && (br.offset = Cr, kr = !0)) : (kr = !0, br.active = !0, br.index = Lr, br.size = tr, br.type = pr, br.normalized = sr, br.stride = Kr, br.offset = Cr, br.buffer = rr), (kr || this._vaoRecordInProgress) && (this.bindArrayBuffer(rr), pr === this._gl.UNSIGNED_INT || pr === this._gl.INT ? this._gl.vertexAttribIPointer(Lr, tr, pr, Kr, Cr) : this._gl.vertexAttribPointer(Lr, tr, pr, sr, Kr, Cr))
      }
      _bindIndexBufferWithCache(rr) {
        null != rr && this._cachedIndexBuffer !== rr && (this._cachedIndexBuffer = rr, this.bindIndexBuffer(rr), this._uintIndicesCurrentlySet = rr.is32Bits)
      }
      _bindVertexBuffersAttributes(rr, Lr, tr) {
        const pr = Lr.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let sr = 0; sr < pr.length; sr++) {
          const Kr = Lr.getAttributeLocation(sr);
          if (Kr >= 0) {
            const Lr = pr[sr];
            let Cr = null;
            if (tr && (Cr = tr[Lr]), Cr || (Cr = rr[Lr]), !Cr) continue;
            this._gl.enableVertexAttribArray(Kr), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[Kr] = !0);
            const br = Cr.getBuffer();
            br && (this._vertexAttribPointer(br, Kr, Cr.getSize(), Cr.type, Cr.normalized, Cr.byteStride, Cr.byteOffset), Cr.getIsInstanced() && (this._gl.vertexAttribDivisor(Kr, Cr.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(Kr), this._currentInstanceBuffers.push(br))))
          }
        }
      }
      recordVertexArrayObject(rr, Lr, tr, pr) {
        const sr = this._gl.createVertexArray();
        if (!sr) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(sr), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(rr, tr, pr), this.bindIndexBuffer(Lr), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), sr
      }
      bindVertexArrayObject(rr, Lr) {
        this._cachedVertexArrayObject !== rr && (this._cachedVertexArrayObject = rr, this._gl.bindVertexArray(rr), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != Lr && Lr.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(rr, Lr, tr, pr, sr) {
        if (this._cachedVertexBuffers !== rr || this._cachedEffectForVertexBuffers !== sr) {
          this._cachedVertexBuffers = rr, this._cachedEffectForVertexBuffers = sr;
          const Lr = sr.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let Kr = 0;
          for (let Cr = 0; Cr < Lr; Cr++)
            if (Cr < tr.length) {
              const Lr = sr.getAttributeLocation(Cr);
              Lr >= 0 && (this._gl.enableVertexAttribArray(Lr), this._vertexAttribArraysEnabled[Lr] = !0, this._vertexAttribPointer(rr, Lr, tr[Cr], this._gl.FLOAT, !1, pr, Kr)), Kr += 4 * tr[Cr]
            }
        }
        this._bindIndexBufferWithCache(Lr)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(rr, Lr, tr, pr) {
        this._cachedVertexBuffers === rr && this._cachedEffectForVertexBuffers === tr || (this._cachedVertexBuffers = rr, this._cachedEffectForVertexBuffers = tr, this._bindVertexBuffersAttributes(rr, tr, pr)), this._bindIndexBufferWithCache(Lr)
      }
      unbindInstanceAttributes() {
        let rr;
        for (let Lr = 0, tr = this._currentInstanceLocations.length; Lr < tr; Lr++) {
          const tr = this._currentInstanceBuffers[Lr];
          rr != tr && tr.references && (rr = tr, this.bindArrayBuffer(tr));
          const pr = this._currentInstanceLocations[Lr];
          this._gl.vertexAttribDivisor(pr, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(rr) {
        this._gl.deleteVertexArray(rr)
      }
      _releaseBuffer(rr) {
        return rr.references--, 0 === rr.references && (this._deleteBuffer(rr), !0)
      }
      _deleteBuffer(rr) {
        this._gl.deleteBuffer(rr.underlyingResource)
      }
      updateAndBindInstancesBuffer(rr, Lr, tr) {
        if (this.bindArrayBuffer(rr), Lr && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Lr), void 0 !== tr[0].index) this.bindInstancesBuffer(rr, tr, !0);
        else
          for (let pr = 0; pr < 4; pr++) {
            const Lr = tr[pr];
            this._vertexAttribArraysEnabled[Lr] || (this._gl.enableVertexAttribArray(Lr), this._vertexAttribArraysEnabled[Lr] = !0), this._vertexAttribPointer(rr, Lr, 4, this._gl.FLOAT, !1, 64, 16 * pr), this._gl.vertexAttribDivisor(Lr, 1), this._currentInstanceLocations.push(Lr), this._currentInstanceBuffers.push(rr)
          }
      }
      bindInstancesBuffer(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(rr);
        let pr = 0;
        if (tr)
          for (let sr = 0; sr < Lr.length; sr++) {
            pr += 4 * Lr[sr].attributeSize
          }
        for (let sr = 0; sr < Lr.length; sr++) {
          const tr = Lr[sr];
          void 0 === tr.index && (tr.index = this._currentEffect.getAttributeLocationByName(tr.attributeName)), tr.index < 0 || (this._vertexAttribArraysEnabled[tr.index] || (this._gl.enableVertexAttribArray(tr.index), this._vertexAttribArraysEnabled[tr.index] = !0), this._vertexAttribPointer(rr, tr.index, tr.attributeSize, tr.attributeType || this._gl.FLOAT, tr.normalized || !1, pr, tr.offset), this._gl.vertexAttribDivisor(tr.index, void 0 === tr.divisor ? 1 : tr.divisor), this._currentInstanceLocations.push(tr.index), this._currentInstanceBuffers.push(rr))
        }
      }
      disableInstanceAttributeByName(rr) {
        if (!this._currentEffect) return;
        const Lr = this._currentEffect.getAttributeLocationByName(rr);
        this.disableInstanceAttribute(Lr)
      }
      disableInstanceAttribute(rr) {
        let Lr, tr = !1;
        for (; - 1 !== (Lr = this._currentInstanceLocations.indexOf(rr));) this._currentInstanceLocations.splice(Lr, 1), this._currentInstanceBuffers.splice(Lr, 1), tr = !0;
        tr && (this._gl.vertexAttribDivisor(rr, 0), this.disableAttributeByIndex(rr))
      }
      disableAttributeByIndex(rr) {
        this._gl.disableVertexAttribArray(rr), this._vertexAttribArraysEnabled[rr] = !1, this._currentBufferPointers[rr].active = !1
      }
      draw(rr, Lr, tr, pr) {
        this.drawElementsType(rr ? 0 : 1, Lr, tr, pr)
      }
      drawPointClouds(rr, Lr, tr) {
        this.drawArraysType(2, rr, Lr, tr)
      }
      drawUnIndexed(rr, Lr, tr, pr) {
        this.drawArraysType(rr ? 0 : 1, Lr, tr, pr)
      }
      drawElementsType(rr, Lr, tr, pr) {
        this.applyStates(), this._reportDrawCall();
        const sr = this._drawMode(rr),
          Kr = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          Cr = this._uintIndicesCurrentlySet ? 4 : 2;
        pr ? this._gl.drawElementsInstanced(sr, tr, Kr, Lr * Cr, pr) : this._gl.drawElements(sr, tr, Kr, Lr * Cr)
      }
      drawArraysType(rr, Lr, tr, pr) {
        this.applyStates(), this._reportDrawCall();
        const sr = this._drawMode(rr);
        pr ? this._gl.drawArraysInstanced(sr, Lr, tr, pr) : this._gl.drawArrays(sr, Lr, tr)
      }
      _drawMode(rr) {
        switch (rr) {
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
      _releaseEffect(rr) {
        this._compiledEffects[rr._key] && delete this._compiledEffects[rr._key];
        const Lr = rr.getPipelineContext();
        Lr && this._deletePipelineContext(Lr)
      }
      _deletePipelineContext(rr) {
        const Lr = rr;
        Lr && Lr.program && (Lr.program.__SPECTOR_rebuildProgram = null, (0, Zr.m)(Lr), this._gl && (this._currentProgram === Lr.program && this._setProgram(null), this._gl.deleteProgram(Lr.program)))
      }
      _getGlobalDefines(rr) {
        return (0, er.j)(rr, this.isNDCHalfZRange, this.GKr, this.useExactSrgbConversions)
      }
      createEffect(rr, Lr, tr, Kr, Cr, br, kr, Sr, Rr) {
        let Nr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          yr = arguments.length > 10 ? arguments[10] : void 0;
        const qr = "string" === typeof rr ? rr : rr.vertexToken || rr.vertexSource || rr.vertexElement || rr.vertex,
          Br = "string" === typeof rr ? rr : rr.fragmentToken || rr.fragmentSource || rr.fragmentElement || rr.fragment,
          ar = this._getGlobalDefines(),
          er = void 0 !== Lr.attributes;
        let Zr = Cr ?? Lr.defines ?? "";
        ar && (Zr += ar);
        const vr = qr + "+" + Br + "@" + Zr;
        if (this._compiledEffects[vr]) {
          const rr = this._compiledEffects[vr];
          return kr && rr.isReady() && kr(rr), rr._refCount++, rr
        }
        this._gl && (0, sr.D)(this._gl);
        const wr = new pr.b(rr, Lr, er ? this : tr, Kr, this, Cr, br, kr, Sr, Rr, vr, Lr.shaderLanguage ?? Nr, Lr.extraInitializationsAsync ?? yr);
        return this._compiledEffects[vr] = wr, wr
      }
      _getShaderSource(rr) {
        return this._gl.getShaderSource(rr)
      }
      createRawShaderProgram(rr, Lr, tr, pr) {
        let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Cr = (0, sr.D)(this._gl);
        return Cr._contextWasLost = this._contextWasLost, Cr.validateShaderPrograms = this.validateShaderPrograms, (0, sr.x)(rr, Lr, tr, pr || this._gl, Kr)
      }
      createShaderProgram(rr, Lr, tr, pr, Kr) {
        let Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const br = (0, sr.D)(this._gl);
        return br._contextWasLost = this._contextWasLost, br.validateShaderPrograms = this.validateShaderPrograms, (0, sr.z)(rr, Lr, tr, pr, Kr || this._gl, Cr)
      }
      inlineShaderCode(rr) {
        return rr
      }
      createPipelineContext(rr) {
        if (this._gl) {
          (0, sr.D)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const Lr = (0, sr.t)(this._gl, rr);
        return Lr.engine = this, Lr
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(rr) {
        return (0, sr.k)(rr, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(rr, Lr, tr, pr, Kr, Cr, br, kr, Sr, Rr, Nr) {
        const yr = (0, sr.D)(this._gl);
        return yr._contextWasLost = this._contextWasLost, yr.validateShaderPrograms = this.validateShaderPrograms, yr._createShaderProgramInjection = this._createShaderProgram.bind(this), yr.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), yr.createShaderProgramInjection = this.createShaderProgram.bind(this), yr.loadFileInjection = this._loadFile.bind(this), (0, sr.n)(rr, Lr, tr, pr, Kr, Cr, br, kr, Sr, Rr, Nr)
      }
      _createShaderProgram(rr, Lr, tr, pr) {
        let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, sr.c)(rr, Lr, tr, pr, Kr)
      }
      _isRenderingStateCompiled(rr) {
        return !this._isDisposed && (0, sr.l)(rr, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(rr, Lr) {
        (0, sr.g)(rr, Lr)
      }
      getUniforms(rr, Lr) {
        const tr = new Array,
          pr = rr;
        for (let sr = 0; sr < Lr.length; sr++) tr.push(this._gl.getUniformLocation(pr.program, Lr[sr]));
        return tr
      }
      getAttributes(rr, Lr) {
        const tr = [],
          pr = rr;
        for (let Kr = 0; Kr < Lr.length; Kr++) try {
          tr.push(this._gl.getAttribLocation(pr.program, Lr[Kr]))
        } catch (sr) {
          tr.push(-1)
        }
        return tr
      }
      enableEffect(rr) {
        (rr = null !== rr && (0, Cr.e)(rr) ? rr.effect : rr) && rr !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(rr), this._currentEffect = rr, rr.onBind && rr.onBind(rr), rr._onBindObservable && rr._onBindObservable.notifyObservers(rr))
      }
      setInt(rr, Lr) {
        return !!rr && (this._gl.uniform1i(rr, Lr), !0)
      }
      setInt2(rr, Lr, tr) {
        return !!rr && (this._gl.uniform2i(rr, Lr, tr), !0)
      }
      setInt3(rr, Lr, tr, pr) {
        return !!rr && (this._gl.uniform3i(rr, Lr, tr, pr), !0)
      }
      setInt4(rr, Lr, tr, pr, sr) {
        return !!rr && (this._gl.uniform4i(rr, Lr, tr, pr, sr), !0)
      }
      setIntArray(rr, Lr) {
        return !!rr && (this._gl.uniform1iv(rr, Lr), !0)
      }
      setIntArray2(rr, Lr) {
        return !(!rr || Lr.length % 2 !== 0) && (this._gl.uniform2iv(rr, Lr), !0)
      }
      setIntArray3(rr, Lr) {
        return !(!rr || Lr.length % 3 !== 0) && (this._gl.uniform3iv(rr, Lr), !0)
      }
      setIntArray4(rr, Lr) {
        return !(!rr || Lr.length % 4 !== 0) && (this._gl.uniform4iv(rr, Lr), !0)
      }
      setUInt(rr, Lr) {
        return !!rr && (this._gl.uniform1ui(rr, Lr), !0)
      }
      setUInt2(rr, Lr, tr) {
        return !!rr && (this._gl.uniform2ui(rr, Lr, tr), !0)
      }
      setUInt3(rr, Lr, tr, pr) {
        return !!rr && (this._gl.uniform3ui(rr, Lr, tr, pr), !0)
      }
      setUInt4(rr, Lr, tr, pr, sr) {
        return !!rr && (this._gl.uniform4ui(rr, Lr, tr, pr, sr), !0)
      }
      setUIntArray(rr, Lr) {
        return !!rr && (this._gl.uniform1uiv(rr, Lr), !0)
      }
      setUIntArray2(rr, Lr) {
        return !(!rr || Lr.length % 2 !== 0) && (this._gl.uniform2uiv(rr, Lr), !0)
      }
      setUIntArray3(rr, Lr) {
        return !(!rr || Lr.length % 3 !== 0) && (this._gl.uniform3uiv(rr, Lr), !0)
      }
      setUIntArray4(rr, Lr) {
        return !(!rr || Lr.length % 4 !== 0) && (this._gl.uniform4uiv(rr, Lr), !0)
      }
      setArray(rr, Lr) {
        return !!rr && (!(Lr.length < 1) && (this._gl.uniform1fv(rr, Lr), !0))
      }
      setArray2(rr, Lr) {
        return !(!rr || Lr.length % 2 !== 0) && (this._gl.uniform2fv(rr, Lr), !0)
      }
      setArray3(rr, Lr) {
        return !(!rr || Lr.length % 3 !== 0) && (this._gl.uniform3fv(rr, Lr), !0)
      }
      setArray4(rr, Lr) {
        return !(!rr || Lr.length % 4 !== 0) && (this._gl.uniform4fv(rr, Lr), !0)
      }
      setMatrices(rr, Lr) {
        return !!rr && (this._gl.uniformMatrix4fv(rr, !1, Lr), !0)
      }
      setMatrix3x3(rr, Lr) {
        return !!rr && (this._gl.uniformMatrix3fv(rr, !1, Lr), !0)
      }
      setMatrix2x2(rr, Lr) {
        return !!rr && (this._gl.uniformMatrix2fv(rr, !1, Lr), !0)
      }
      setFloat(rr, Lr) {
        return !!rr && (this._gl.uniform1f(rr, Lr), !0)
      }
      setFloat2(rr, Lr, tr) {
        return !!rr && (this._gl.uniform2f(rr, Lr, tr), !0)
      }
      setFloat3(rr, Lr, tr, pr) {
        return !!rr && (this._gl.uniform3f(rr, Lr, tr, pr), !0)
      }
      setFloat4(rr, Lr, tr, pr, sr) {
        return !!rr && (this._gl.uniform4f(rr, Lr, tr, pr, sr), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const rr = this._colorWrite;
          this._gl.colorMask(rr, rr, rr, rr)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(rr) {
        this.preventCacheWipeBetweenFrames && !rr || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), rr && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(rr, Lr) {
        const tr = this._gl;
        let pr = tr.NEAREST,
          sr = tr.NEAREST,
          Kr = !1;
        switch (rr) {
          case 11:
            pr = tr.LINEAR, sr = Lr ? tr.LINEAR_MIPMAP_NEAREST : tr.LINEAR;
            break;
          case 3:
            pr = tr.LINEAR, Kr = !0, sr = Lr ? tr.LINEAR_MIPMAP_LINEAR : tr.LINEAR;
            break;
          case 8:
            Kr = !0, pr = tr.NEAREST, sr = Lr ? tr.NEAREST_MIPMAP_LINEAR : tr.NEAREST;
            break;
          case 4:
            pr = tr.NEAREST, sr = Lr ? tr.NEAREST_MIPMAP_NEAREST : tr.NEAREST;
            break;
          case 5:
            pr = tr.NEAREST, sr = Lr ? tr.LINEAR_MIPMAP_NEAREST : tr.LINEAR;
            break;
          case 6:
            Kr = !0, pr = tr.NEAREST, sr = Lr ? tr.LINEAR_MIPMAP_LINEAR : tr.LINEAR;
            break;
          case 7:
            pr = tr.NEAREST, sr = tr.LINEAR;
            break;
          case 1:
            pr = tr.NEAREST, sr = tr.NEAREST;
            break;
          case 9:
            pr = tr.LINEAR, sr = Lr ? tr.NEAREST_MIPMAP_NEAREST : tr.NEAREST;
            break;
          case 10:
            Kr = !0, pr = tr.LINEAR, sr = Lr ? tr.NEAREST_MIPMAP_LINEAR : tr.NEAREST;
            break;
          case 2:
            pr = tr.LINEAR, sr = tr.LINEAR;
            break;
          case 12:
            pr = tr.LINEAR, sr = tr.NEAREST
        }
        return {
          min: sr,
          mag: pr,
          hasMipMaps: Kr
        }
      }
      _createTexture() {
        const rr = this._gl.createTexture();
        if (!rr) throw new Error("Unable to create texture");
        return rr
      }
      _createHardwareTexture() {
        return new Br.e(this._createTexture(), this._gl)
      }
      _createInternalTexture(rr, Lr) {
        let tr, pr, sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kr = !1,
          Cr = 0,
          kr = 3,
          Sr = 5,
          Rr = !1,
          Nr = 1,
          yr = !1,
          qr = 0,
          Br = !1;
        void 0 !== Lr && "object" === typeof Lr ? (tr = !!Lr.generateMipMaps, Kr = !!Lr.createMipMaps, Cr = void 0 === Lr.type ? 0 : Lr.type, kr = void 0 === Lr.samplingMode ? 3 : Lr.samplingMode, Sr = void 0 === Lr.format ? 5 : Lr.format, Rr = void 0 !== Lr.useSRGBBuffer && Lr.useSRGBBuffer, Nr = Lr.samples ?? 1, pr = Lr.label, yr = !!Lr.createMSAATexture, qr = Lr.comparisonFunction || 0, Br = !!Lr.isCube) : tr = !!Lr, Rr && (Rr = this._caps.supportSRGBBuffers && (this.Ea > 1 || this.isWebGPU)), (1 !== Cr || this._caps.textureFloatLinearFiltering) && (2 !== Cr || this._caps.textureHalfFloatLinearFiltering) || (kr = 1), 1 !== Cr || this._caps.textureFloat || (Cr = 0, br.b.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const er = (0, vr.g)(Sr),
          Zr = (0, vr.c)(Sr),
          wr = this._gl,
          xr = new ar.b(this, sr),
          jr = rr.width || rr,
          gr = rr.height || rr,
          cr = rr.depth || 0,
          lr = rr.layers || 0,
          fr = this._getSamplingParameters(kr, (tr || Kr) && !er),
          ur = 0 !== lr ? wr.TEXTURE_2D_ARRAY : 0 !== cr ? wr.TEXTURE_3D : Br ? wr.TEXTURE_CUBE_MAP : wr.TEXTURE_2D,
          Hr = er ? this._getInternalFormatFromDepthTextureFormat(Sr, !0, Zr) : this._getRGBABufferInternalSizedFormat(Cr, Sr, Rr),
          Er = er ? Zr ? wr.DEPTH_STENCIL : wr.DEPTH_COMPONENT : this._getInternalFormat(Sr),
          Yr = er ? this._getWebGLTextureTypeFromDepthTextureFormat(Sr) : this._getWebGLTextureType(Cr);
        if (this._bindTextureDirectly(ur, xr), 0 !== lr) xr.is2DArray = !0, wr.texImage3D(ur, 0, Hr, jr, gr, lr, 0, Er, Yr, null);
        else if (0 !== cr) xr.is3D = !0, wr.texImage3D(ur, 0, Hr, jr, gr, cr, 0, Er, Yr, null);
        else if (Br) {
          xr.isCube = !0;
          for (let rr = 0; rr < 6; rr++) wr.texImage2D(wr.TEXTURE_CUBE_MAP_POSITIVE_X + rr, 0, Hr, jr, gr, 0, Er, Yr, null)
        } else wr.texImage2D(ur, 0, Hr, jr, gr, 0, Er, Yr, null);
        if (wr.texParameteri(ur, wr.TEXTURE_MAG_FILTER, fr.mag), wr.texParameteri(ur, wr.TEXTURE_MIN_FILTER, fr.min), wr.texParameteri(ur, wr.TEXTURE_WRAP_S, wr.CLAMP_TO_EDGE), wr.texParameteri(ur, wr.TEXTURE_WRAP_T, wr.CLAMP_TO_EDGE), er && this.Ea > 1 && (0 === qr ? (wr.texParameteri(ur, wr.TEXTURE_COMPARE_FUNC, 515), wr.texParameteri(ur, wr.TEXTURE_COMPARE_MODE, wr.NONE)) : (wr.texParameteri(ur, wr.TEXTURE_COMPARE_FUNC, qr), wr.texParameteri(ur, wr.TEXTURE_COMPARE_MODE, wr.COMPARE_REF_TO_TEXTURE))), (tr || Kr) && this._gl.generateMipmap(ur), this._bindTextureDirectly(ur, null), xr._useSRGBBuffer = Rr, xr.baseWidth = jr, xr.baseHeight = gr, xr.width = jr, xr.height = gr, xr.depth = lr || cr, xr.isReady = !0, xr.samples = Nr, xr.generateMipMaps = tr, xr.samplingMode = kr, xr.type = Cr, xr.format = Sr, xr.label = pr, xr.comparisonFunction = qr, this._internalTexturesCache.push(xr), yr) {
          let rr;
          if (rr = (0, vr.g)(xr.format) ? this._setupFramebufferDepthAttachments((0, vr.c)(xr.format), 19 !== xr.format, xr.width, xr.height, Nr, xr.format, !0) : this._createRenderBuffer(xr.width, xr.height, Nr, -1, this._getRGBABufferInternalSizedFormat(xr.type, xr.format, xr._useSRGBBuffer), -1), !rr) throw new Error("Unable to create render buffer");
          xr._autoMSAAManagement = !0;
          let Lr = xr._hardwareTexture;
          Lr || (Lr = xr._hardwareTexture = this._createHardwareTexture()), Lr.addMSAARenderBuffer(rr)
        }
        return xr
      }
      _getUseSRGBBuffer(rr, Lr) {
        return rr && this._caps.supportSRGBBuffers && (this.Ea > 1 || Lr)
      }
      createTexture(rr, Lr, tr, pr) {
        var sr = this;
        let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          kr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Sr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Rr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Nr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          yr = arguments.length > 11 ? arguments[11] : void 0,
          qr = arguments.length > 12 ? arguments[12] : void 0,
          Br = arguments.length > 13 ? arguments[13] : void 0,
          er = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(rr, Lr, tr, pr, Kr, Cr, br, (function() {
          for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
          return sr._prepareWebGLTexture(...Lr, Rr)
        }), ((rr, Lr, tr, sr, Kr, Cr) => {
          const br = this._gl,
            kr = tr.width === rr && tr.height === Lr;
          Kr._creationFlags = Br ?? 0;
          const Sr = this._getTexImageParametersForCreateTexture(Kr.format, Kr._useSRGBBuffer);
          if (kr) return br.texImage2D(br.TEXTURE_2D, 0, Sr.internalFormat, Sr.format, Sr.type, tr), !1;
          const Rr = this._caps.maxTextureSize;
          if (tr.width > Rr || tr.height > Rr || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = rr, this._workingCanvas.height = Lr, this._workingContext.drawImage(tr, 0, 0, tr.width, tr.height, 0, 0, rr, Lr), br.texImage2D(br.TEXTURE_2D, 0, Sr.internalFormat, Sr.format, Sr.type, this._workingCanvas), Kr.width = rr, Kr.height = Lr, !1);
          {
            const rr = new ar.b(this, 2);
            this._bindTextureDirectly(br.TEXTURE_2D, rr, !0), br.texImage2D(br.TEXTURE_2D, 0, Sr.internalFormat, Sr.format, Sr.type, tr), this._rescaleTexture(rr, Kr, pr, Sr.format, (() => {
              this._releaseTexture(rr), this._bindTextureDirectly(br.TEXTURE_2D, Kr, !0), Cr()
            }))
          }
          return !0
        }), kr, Sr, Rr, Nr, yr, qr, er)
      }
      _getTexImageParametersForCreateTexture(rr, Lr) {
        let tr, pr;
        return 1 === this.Ea ? (tr = this._getInternalFormat(rr, Lr), pr = tr) : (tr = this._getInternalFormat(rr, !1), pr = this._getRGBABufferInternalSizedFormat(0, rr, Lr)), {
          internalFormat: pr,
          format: tr,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(rr, Lr, tr, pr, sr) {}
      _unpackFlipY(rr) {
        this._unpackFlipYCached !== rr && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, rr ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = rr))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(rr) {
        return rr.isCube ? this._gl.TEXTURE_CUBE_MAP : rr.is3D ? this._gl.TEXTURE_3D : rr.is2DArray || rr.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = this._getTextureTarget(Lr),
          sr = this._getSamplingParameters(rr, Lr.useMipMaps || tr);
        this._setTextureParameterInteger(pr, this._gl.TEXTURE_MAG_FILTER, sr.mag, Lr), this._setTextureParameterInteger(pr, this._gl.TEXTURE_MIN_FILTER, sr.min), tr && sr.hasMipMaps && (Lr.generateMipMaps = !0, this._gl.generateMipmap(pr)), this._bindTextureDirectly(pr, null), Lr.samplingMode = rr
      }
      updateTextureDimensions(rr, Lr, tr) {}
      updateTextureWrappingMode(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const sr = this._getTextureTarget(rr);
        null !== Lr && (this._setTextureParameterInteger(sr, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Lr), rr), rr._cachedWrapU = Lr), null !== tr && (this._setTextureParameterInteger(sr, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(tr), rr), rr._cachedWrapV = tr), (rr.is2DArray || rr.is3D) && null !== pr && (this._setTextureParameterInteger(sr, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(pr), rr), rr._cachedWrapR = pr), this._bindTextureDirectly(sr, null)
      }
      _uploadCompressedDataToTextureDirectly(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const br = this._gl;
        let kr = br.TEXTURE_2D;
        if (rr.isCube && (kr = br.TEXTURE_CUBE_MAP_POSITIVE_X + Kr), rr._useSRGBBuffer) switch (Lr) {
          case 37492:
          case 36196:
            this._caps.etc2 ? Lr = br.COMPRESSED_SRGB8_ETC2 : rr._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? Lr = br.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : rr._useSRGBBuffer = !1;
            break;
          case 36492:
            Lr = br.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            Lr = br.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? Lr = br.COMPRESSED_SRGB_S3TC_DXT1_EXT : rr._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? Lr = br.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : rr._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? Lr = br.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : rr._useSRGBBuffer = !1;
            break;
          default:
            rr._useSRGBBuffer = !1
        }
        if (rr.generateMipMaps) {
          const Kr = rr._hardwareTexture;
          Kr.memoryAllocated || (br.texStorage2D(rr.isCube ? br.TEXTURE_CUBE_MAP : br.TEXTURE_2D, Math.floor(Math.log2(Math.max(tr, pr))) + 1, Lr, rr.width, rr.height), Kr.memoryAllocated = !0), this._gl.compressedTexSubImage2D(kr, Cr, 0, 0, tr, pr, Lr, sr)
        } else this._gl.compressedTexImage2D(kr, Cr, Lr, tr, pr, 0, sr)
      }
      _uploadDataToTextureDirectly(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sr = arguments.length > 4 ? arguments[4] : void 0,
          Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Cr = this._gl,
          br = this._getWebGLTextureType(rr.type),
          kr = this._getInternalFormat(rr.format),
          Sr = void 0 === sr ? this._getRGBABufferInternalSizedFormat(rr.type, rr.format, rr._useSRGBBuffer) : this._getInternalFormat(sr, rr._useSRGBBuffer);
        this._unpackFlipY(rr.invertY);
        let Rr = Cr.TEXTURE_2D;
        rr.isCube && (Rr = Cr.TEXTURE_CUBE_MAP_POSITIVE_X + tr);
        const Nr = Math.round(Math.log(rr.width) * Math.LOG2E),
          yr = Math.round(Math.log(rr.height) * Math.LOG2E),
          qr = Kr ? rr.width : Math.pow(2, Math.max(Nr - pr, 0)),
          Br = Kr ? rr.height : Math.pow(2, Math.max(yr - pr, 0));
        Cr.texImage2D(Rr, pr, Sr, qr, Br, 0, kr, br, Lr)
      }
      updateTextureData(rr, Lr, tr, pr, sr, Kr) {
        let Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Sr = this._gl,
          Rr = this._getWebGLTextureType(rr.type),
          Nr = this._getInternalFormat(rr.format);
        this._unpackFlipY(rr.invertY);
        let yr = Sr.TEXTURE_2D,
          qr = Sr.TEXTURE_2D;
        rr.isCube && (qr = Sr.TEXTURE_CUBE_MAP_POSITIVE_X + Cr, yr = Sr.TEXTURE_CUBE_MAP), this._bindTextureDirectly(yr, rr, !0), Sr.texSubImage2D(qr, br, tr, pr, sr, Kr, Nr, Rr, Lr), kr && this._gl.generateMipmap(qr), this._bindTextureDirectly(yr, null)
      }
      _uploadArrayBufferViewToTexture(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sr = this._gl,
          Kr = rr.isCube ? sr.TEXTURE_CUBE_MAP : sr.TEXTURE_2D;
        this._bindTextureDirectly(Kr, rr, !0), this._uploadDataToTextureDirectly(rr, Lr, tr, pr), this._bindTextureDirectly(Kr, null, !0)
      }
      _prepareWebGLTextureContinuation(rr, Lr, tr, pr, sr) {
        const Kr = this._gl;
        if (!Kr) return;
        const Cr = this._getSamplingParameters(sr, !tr);
        Kr.texParameteri(Kr.TEXTURE_2D, Kr.TEXTURE_MAG_FILTER, Cr.mag), Kr.texParameteri(Kr.TEXTURE_2D, Kr.TEXTURE_MIN_FILTER, Cr.min), tr || pr || Kr.generateMipmap(Kr.TEXTURE_2D), this._bindTextureDirectly(Kr.TEXTURE_2D, null), Lr && Lr.removePendingData(rr), rr.onLoadedObservable.notifyObservers(rr), rr.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
        const Rr = this.getCaps().maxTextureSize,
          Nr = Math.min(Rr, this.needPOTTextures ? (0, qr.d)(pr.width, Rr) : pr.width),
          yr = Math.min(Rr, this.needPOTTextures ? (0, qr.d)(pr.height, Rr) : pr.height),
          Br = this._gl;
        Br && (rr._hardwareTexture ? (this._bindTextureDirectly(Br.TEXTURE_2D, rr, !0), this._unpackFlipY(void 0 === sr || !!sr), rr.baseWidth = pr.width, rr.baseHeight = pr.height, rr.width = Nr, rr.height = yr, rr.isReady = !0, rr.type = -1 !== rr.type ? rr.type : 0, rr.format = -1 !== rr.format ? rr.format : Sr ?? (".jpg" !== Lr || rr._useSRGBBuffer ? 5 : 4), br(Nr, yr, pr, Lr, rr, (() => {
          this._prepareWebGLTextureContinuation(rr, tr, Kr, Cr, kr)
        })) || this._prepareWebGLTextureContinuation(rr, tr, Kr, Cr, kr)) : tr && tr.removePendingData(rr))
      }
      _getInternalFormatFromDepthTextureFormat(rr, Lr, tr) {
        const pr = this._gl;
        if (!Lr) return pr.STENCIL_INDEX8;
        let sr = tr ? pr.DEPTH_STENCIL : pr.DEPTH_COMPONENT;
        return this.Ea > 1 ? 15 === rr ? sr = pr.DEPTH_COMPONENT16 : 16 === rr ? sr = pr.DEPTH_COMPONENT24 : 17 === rr || 13 === rr ? sr = tr ? pr.DEPTH24_STENCIL8 : pr.DEPTH_COMPONENT24 : 14 === rr ? sr = pr.DEPTH_COMPONENT32F : 18 === rr && (sr = tr ? pr.DEPTH32F_STENCIL8 : pr.DEPTH_COMPONENT32F) : sr = pr.DEPTH_COMPONENT16, sr
      }
      _getWebGLTextureTypeFromDepthTextureFormat(rr) {
        const Lr = this._gl;
        let tr = Lr.UNSIGNED_INT;
        return 15 === rr ? tr = Lr.UNSIGNED_SHORT : 17 === rr || 13 === rr ? tr = Lr.UNSIGNED_INT_24_8 : 14 === rr ? tr = Lr.FLOAT : 18 === rr ? tr = Lr.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === rr && (tr = Lr.UNSIGNED_BYTE), tr
      }
      _setupFramebufferDepthAttachments(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Kr = arguments.length > 5 ? arguments[5] : void 0,
          Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const br = this._gl;
        Kr = Kr ?? (rr ? 13 : 14);
        const kr = this._getInternalFormatFromDepthTextureFormat(Kr, Lr, rr);
        return rr && Lr ? this._createRenderBuffer(tr, pr, sr, br.DEPTH_STENCIL, kr, Cr ? -1 : br.DEPTH_STENCIL_ATTACHMENT) : Lr ? this._createRenderBuffer(tr, pr, sr, kr, kr, Cr ? -1 : br.DEPTH_ATTACHMENT) : rr ? this._createRenderBuffer(tr, pr, sr, kr, kr, Cr ? -1 : br.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(rr, Lr, tr, pr, sr, Kr) {
        let Cr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const br = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(br, rr, Lr, tr, pr, sr, Kr, Cr)
      }
      _updateRenderBuffer(rr, Lr, tr, pr, sr, Kr, Cr) {
        let br = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const kr = this._gl;
        return kr.bindRenderbuffer(kr.RENDERBUFFER, rr), pr > 1 && kr.renderbufferStorageMultisample ? kr.renderbufferStorageMultisample(kr.RENDERBUFFER, pr, Kr, Lr, tr) : kr.renderbufferStorage(kr.RENDERBUFFER, sr, Lr, tr), -1 !== Cr && kr.framebufferRenderbuffer(kr.FRAMEBUFFER, Cr, kr.RENDERBUFFER, rr), br && kr.bindRenderbuffer(kr.RENDERBUFFER, null), rr
      }
      _releaseTexture(rr) {
        this._deleteTexture(rr._hardwareTexture), this.unbindAllTextures();
        const Lr = this._internalTexturesCache.indexOf(rr); - 1 !== Lr && this._internalTexturesCache.splice(Lr, 1), rr._lodTextureHigh && rr._lodTextureHigh.dispose(), rr._lodTextureMid && rr._lodTextureMid.dispose(), rr._lodTextureLow && rr._lodTextureLow.dispose(), rr._irradianceTexture && rr._irradianceTexture.dispose()
      }
      _deleteTexture(rr) {
        rr?.release()
      }
      _setProgram(rr) {
        this._currentProgram !== rr && ((0, sr.q)(rr, this._gl), this._currentProgram = rr)
      }
      bindSamplers(rr) {
        const Lr = rr.getPipelineContext();
        this._setProgram(Lr.program);
        const tr = rr.getSamplers();
        for (let pr = 0; pr < tr.length; pr++) {
          const Lr = rr.getUniform(tr[pr]);
          Lr && (this._boundUniforms[pr] = Lr)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sr = !1;
        const Kr = Lr && Lr._associatedChannel > -1;
        tr && Kr && (this._activeChannel = Lr._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== Lr || pr) {
          if (this._activateCurrentTexture(), Lr && Lr.isMultiview) throw br.b.Error(["_bindTextureDirectly called with a multiview texture!", rr, Lr]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(rr, Lr?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = Lr, Lr && (Lr._associatedChannel = this._activeChannel)
        } else tr && (sr = !0, this._activateCurrentTexture());
        return Kr && !tr && this._bindSamplerUniformToChannel(Lr._associatedChannel, this._activeChannel), sr
      }
      _bindTexture(rr, Lr, tr) {
        if (void 0 === rr) return;
        Lr && (Lr._associatedChannel = rr), this._activeChannel = rr;
        const pr = Lr ? this._getTextureTarget(Lr) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(pr, Lr)
      }
      unbindAllTextures() {
        for (let rr = 0; rr < this._maxSimultaneousTextures; rr++) this._activeChannel = rr, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Ea > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(rr, Lr, tr, pr) {
        void 0 !== rr && (Lr && (this._boundUniforms[rr] = Lr), this._setTexture(rr, tr))
      }
      _bindSamplerUniformToChannel(rr, Lr) {
        const tr = this._boundUniforms[rr];
        tr && tr._currentState !== Lr && (this._gl.uniform1i(tr, Lr), tr._currentState = Lr)
      }
      _getTextureWrapMode(rr) {
        switch (rr) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(rr, Lr) {
        let tr, pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Lr) return null != this._boundTexturesCache[rr] && (this._activeChannel = rr, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Ea > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (Lr.video) {
          this._activeChannel = rr;
          const tr = Lr.getInternalTexture();
          tr && (tr._associatedChannel = rr), Lr.update()
        } else if (4 === Lr.delayLoadState) return Lr.delayLoad(), !1;
        tr = sr ? Lr.depthStencilTexture : Lr.isReady() ? Lr.getInternalTexture() : Lr.isCube ? this.emptyCubeTexture : Lr.is3D ? this.emptyTexture3D : Lr.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !pr && tr && (tr._associatedChannel = rr);
        let Kr = !0;
        this._boundTexturesCache[rr] === tr && (pr || this._bindSamplerUniformToChannel(tr._associatedChannel, rr), Kr = !1), this._activeChannel = rr;
        const Cr = this._getTextureTarget(tr);
        if (Kr && this._bindTextureDirectly(Cr, tr, pr), tr && !tr.isMultiview) {
          if (tr.isCube && tr._cachedCoordinatesMode !== Lr.coordinatesMode) {
            tr._cachedCoordinatesMode = Lr.coordinatesMode;
            const rr = 3 !== Lr.coordinatesMode && 5 !== Lr.coordinatesMode ? 1 : 0;
            Lr.wrapU = rr, Lr.wrapV = rr
          }
          tr._cachedWrapU !== Lr.wrapU && (tr._cachedWrapU = Lr.wrapU, this._setTextureParameterInteger(Cr, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Lr.wrapU), tr)), tr._cachedWrapV !== Lr.wrapV && (tr._cachedWrapV = Lr.wrapV, this._setTextureParameterInteger(Cr, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Lr.wrapV), tr)), tr.is3D && tr._cachedWrapR !== Lr.wrapR && (tr._cachedWrapR = Lr.wrapR, this._setTextureParameterInteger(Cr, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Lr.wrapR), tr)), this._setAnisotropicLevel(Cr, tr, Lr.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(rr, Lr, tr, pr) {
        if (void 0 !== rr && Lr) {
          this._textureUnits && this._textureUnits.length === tr.length || (this._textureUnits = new Int32Array(tr.length));
          for (let Lr = 0; Lr < tr.length; Lr++) {
            const pr = tr[Lr].getInternalTexture();
            pr ? (this._textureUnits[Lr] = rr + Lr, pr._associatedChannel = rr + Lr) : this._textureUnits[Lr] = -1
          }
          this._gl.uniform1iv(Lr, this._textureUnits);
          for (let rr = 0; rr < tr.length; rr++) this._setTexture(this._textureUnits[rr], tr[rr], !0)
        }
      }
      _setAnisotropicLevel(rr, Lr, tr) {
        const pr = this._caps.textureAnisotropicFilterExtension;
        11 !== Lr.samplingMode && 3 !== Lr.samplingMode && 2 !== Lr.samplingMode && (tr = 1), pr && Lr._cachedAnisotropicFilteringLevel !== tr && (this._setTextureParameterFloat(rr, pr.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(tr, this._caps.maxAnisotropy), Lr), Lr._cachedAnisotropicFilteringLevel = tr)
      }
      _setTextureParameterFloat(rr, Lr, tr, pr) {
        this._bindTextureDirectly(rr, pr, !0, !0), this._gl.texParameterf(rr, Lr, tr)
      }
      _setTextureParameterInteger(rr, Lr, tr, pr) {
        pr && this._bindTextureDirectly(rr, pr, !0, !0), this._gl.texParameteri(rr, Lr, tr)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let rr = 0; rr < this._caps.maxVertexAttribs; rr++) this.disableAttributeByIndex(rr)
        } else
          for (let rr = 0, Lr = this._vertexAttribArraysEnabled.length; rr < Lr; rr++) rr >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[rr] || this.disableAttributeByIndex(rr)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, kr.n)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, sr.B)(this._gl)
      }
      attachContextLostEvent(rr) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", rr, !1)
      }
      attachContextRestoredEvent(rr) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", rr, !1)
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
      _canRenderToFramebuffer(rr) {
        const Lr = this._gl;
        for (; Lr.getError() !== Lr.NO_ERROR;);
        let tr = !0;
        const pr = Lr.createTexture();
        Lr.bindTexture(Lr.TEXTURE_2D, pr), Lr.texImage2D(Lr.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(rr), 1, 1, 0, Lr.RGBA, this._getWebGLTextureType(rr), null), Lr.texParameteri(Lr.TEXTURE_2D, Lr.TEXTURE_MIN_FILTER, Lr.NEAREST), Lr.texParameteri(Lr.TEXTURE_2D, Lr.TEXTURE_MAG_FILTER, Lr.NEAREST);
        const sr = Lr.createFramebuffer();
        Lr.bindFramebuffer(Lr.FRAMEBUFFER, sr), Lr.framebufferTexture2D(Lr.FRAMEBUFFER, Lr.COLOR_ATTACHMENT0, Lr.TEXTURE_2D, pr, 0);
        const Kr = Lr.checkFramebufferStatus(Lr.FRAMEBUFFER);
        if (tr = tr && Kr === Lr.FRAMEBUFFER_COMPLETE, tr = tr && Lr.getError() === Lr.NO_ERROR, tr && (Lr.clear(Lr.COLOR_BUFFER_BIT), tr = tr && Lr.getError() === Lr.NO_ERROR), tr) {
          Lr.bindFramebuffer(Lr.FRAMEBUFFER, null);
          const rr = Lr.RGBA,
            pr = Lr.UNSIGNED_BYTE,
            sr = new Uint8Array(4);
          Lr.readPixels(0, 0, 1, 1, rr, pr, sr), tr = tr && Lr.getError() === Lr.NO_ERROR
        }
        for (Lr.deleteTexture(pr), Lr.deleteFramebuffer(sr), Lr.bindFramebuffer(Lr.FRAMEBUFFER, null); !tr && Lr.getError() !== Lr.NO_ERROR;);
        return tr
      }
      _getWebGLTextureType(rr) {
        if (1 === this._webGLVersion) {
          switch (rr) {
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
        switch (rr) {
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
      _getInternalFormat(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = Lr ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (rr) {
          case 0:
            tr = this._gl.ALPHA;
            break;
          case 1:
            tr = this._gl.LUMINANCE;
            break;
          case 2:
            tr = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            tr = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            tr = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            tr = Lr ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            tr = Lr ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (rr) {
          case 8:
            tr = this._gl.RED_INTEGER;
            break;
          case 9:
            tr = this._gl.RG_INTEGER;
            break;
          case 10:
            tr = this._gl.RGB_INTEGER;
            break;
          case 11:
            tr = this._gl.RGBA_INTEGER
        }
        return tr
      }
      _getRGBABufferInternalSizedFormat(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== Lr) switch (Lr) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return tr ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (rr) {
          case 3:
            switch (Lr) {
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
            switch (Lr) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return tr ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return tr ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (Lr) {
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
            switch (Lr) {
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
            switch (Lr) {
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
            switch (Lr) {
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
            switch (Lr) {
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
            switch (Lr) {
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
            switch (Lr) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return tr ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(rr, Lr, tr, pr) {
        let sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const kr = sr ? 4 : 3,
          Sr = sr ? this._gl.RGBA : this._gl.RGB,
          Rr = tr * pr * kr;
        if (Cr) {
          if (Cr.length < Rr) return br.b.Error(`Data buffer is too small to store the read pixels (${Cr.length} should be more than ${Rr})`), Promise.resolve(Cr)
        } else Cr = new Uint8Array(Rr);
        return Kr && this.flushFramebuffer(), this._gl.readPixels(rr, Lr, tr, pr, Sr, this._gl.UNSIGNED_BYTE, Cr), Promise.resolve(Cr)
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
          const rr = Kr.e._CreateCanvas(1, 1),
            Lr = rr.getContext("webgl") || rr.getContext("experimental-webgl");
          this._IsSupported = null != Lr && !!globalThis.WebGLRenderingContext
        } catch (rr) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const rr = Kr.e._CreateCanvas(1, 1),
            Lr = rr.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || rr.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !Lr
        } catch (rr) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    jr._TempClearColorUint32 = new Uint32Array(4), jr._TempClearColorInt32 = new Int32Array(4), jr._TempClearColorFloat32 = new Float32Array(4), jr.ExceptionList = [{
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
    }], jr._ConcatenateShader = er.f, jr._IsSupported = null, jr._HasMajorPerformanceCaveat = null
  },
  42949: (rr, Lr, tr) => {
    var pr;
    tr.d(Lr, {
        e: () => sr
      }),
      function(rr) {
        rr[rr.PointerMove = 0] = "PointerMove", rr[rr.PointerDown = 1] = "PointerDown", rr[rr.PointerUp = 2] = "PointerUp"
      }(pr || (pr = {}));
    class sr {}
    sr.DOM_DELTA_PIXEL = 0, sr.DOM_DELTA_LINE = 1, sr.DOM_DELTA_PAGE = 2
  },
  42942: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      i: () => Kr,
      m: () => sr
    });
    class pr {}
    pr.KEYDOWN = 1, pr.KEYUP = 2;
    class sr {
      constructor(rr, Lr) {
        this.type = rr, this.event = Lr
      }
    }
    class Kr extends sr {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(rr) {
        this.skipOnKeyboardObservable = rr
      }
      constructor(rr, Lr) {
        super(rr, Lr), this.type = rr, this.event = Lr, this.skipOnKeyboardObservable = !1
      }
    }
  },
  42940: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      g: () => Cr,
      h: () => br
    });
    var pr = tr(39282);
    class sr {}
    sr.POINTERDOWN = 1, sr.POINTERUP = 2, sr.POINTERMOVE = 4, sr.POINTERWHEEL = 8, sr.POINTERPICK = 16, sr.POINTERTAP = 32, sr.POINTERDOUBLETAP = 64;
    class Kr {
      constructor(rr, Lr) {
        this.type = rr, this.event = Lr
      }
    }
    class Cr extends Kr {
      constructor(rr, Lr, tr, sr) {
        super(rr, Lr), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new pr.n(tr, sr)
      }
    }
    class br extends Kr {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(rr, Lr), this._pickInfo = tr, this._inputManager = pr
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  42961: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr
    });
    class pr {
      static CompareLightsPriority(rr, Lr) {
        return rr.shadowEnabled !== Lr.shadowEnabled ? (Lr.shadowEnabled ? 1 : 0) - (rr.shadowEnabled ? 1 : 0) : Lr.renderPriority - rr.renderPriority
      }
    }
    pr.FALLOFF_DEFAULT = 0, pr.FALLOFF_PHYSICAL = 1, pr.FALLOFF_GLTF = 2, pr.FALLOFF_STANDARD = 3, pr.LIGHTMAP_DEFAULT = 0, pr.LIGHTMAP_SPECULAR = 1, pr.LIGHTMAP_SHADOWSONLY = 2, pr.INTENSITYMODE_AUTOMATIC = 0, pr.INTENSITYMODE_LUMINOUSPOWER = 1, pr.INTENSITYMODE_LUMINOUSINTENSITY = 2, pr.INTENSITYMODE_ILLUMINANCE = 3, pr.INTENSITYMODE_LUMINANCE = 4, pr.LIGHTTYPEID_POINTLIGHT = 0, pr.LIGHTTYPEID_DIRECTIONALLIGHT = 1, pr.LIGHTTYPEID_SPOTLIGHT = 2, pr.LIGHTTYPEID_HEMISPHERICLIGHT = 3, pr.LIGHTTYPEID_RECT_AREALIGHT = 4, pr.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  42611: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr
    });
    var pr, sr = tr(39312),
      Kr = tr(42613);
    ! function(rr) {
      rr[rr.Unknown = 0] = "Unknown", rr[rr.Url = 1] = "Url", rr[rr.Temp = 2] = "Temp", rr[rr.Raw = 3] = "Raw", rr[rr.Dynamic = 4] = "Dynamic", rr[rr.RenderTarget = 5] = "RenderTarget", rr[rr.MultiRenderTarget = 6] = "MultiRenderTarget", rr[rr.Cube = 7] = "Cube", rr[rr.CubeRaw = 8] = "CubeRaw", rr[rr.CubePrefiltered = 9] = "CubePrefiltered", rr[rr.Raw3D = 10] = "Raw3D", rr[rr.Raw2DArray = 11] = "Raw2DArray", rr[rr.DepthStencil = 12] = "DepthStencil", rr[rr.CubeRawRGBD = 13] = "CubeRawRGBD", rr[rr.Depth = 14] = "Depth", rr[rr.External = 15] = "External"
    }(pr || (pr = {}));
    class Cr extends Kr.d {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(rr) {
        this._useMipMaps = rr
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(rr) {
        this._uniqueId = rr
      }
      zB() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new sr.c, this.onErrorObservable = new sr.c, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = rr, this._source = Lr, this._uniqueId = Cr._Counter++, tr || (this._hardwareTexture = rr._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, rr, Lr, tr), this.width = rr, this.height = Lr, this.depth = tr, this.baseWidth = rr, this.baseHeight = Lr, this.baseDepth = tr, this._size = rr * Lr * tr
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const rr = this.onRebuildCallback(this),
            Lr = Lr => {
              Lr._swapAndDie(this, !1), this.isReady = rr.isReady
            };
          return void(rr.isAsync ? rr.proxy.then(Lr) : Lr(rr.proxy))
        }
        let rr;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(rr = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (rr => {
              rr._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (rr = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), rr._swapAndDie(this, !1), this._bufferViewArray)
              for (let rr = 0; rr < this._bufferViewArray.length; rr++) {
                const Lr = this._bufferViewArray[rr];
                Lr && this._engine.updateRawTexture(this, Lr, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, rr)
              }
            this.isReady = !0;
            break;
          case 10:
            rr = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), rr._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (rr = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), rr._swapAndDie(this, !1), this._bufferViewArray)
              for (let rr = 0; rr < this._bufferViewArray.length; rr++) {
                const Lr = this._bufferViewArray[rr];
                Lr && this._engine.updateRawTexture2DArray(this, Lr, this.format, this.invertY, this._compression, this.type, rr)
              }
            this.isReady = !0;
            break;
          case 4:
            rr = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), rr._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(rr = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              rr._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            rr = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), rr._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return rr = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (rr => {
              rr && rr._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(rr._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(rr._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), rr._hardwareTexture = this._hardwareTexture, rr._setUniqueId(Cr._Counter++), Lr && (rr._isRGBD = this._isRGBD), this._lodTextureHigh && (rr._lodTextureHigh && rr._lodTextureHigh.dispose(), rr._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (rr._lodTextureMid && rr._lodTextureMid.dispose(), rr._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (rr._lodTextureLow && rr._lodTextureLow.dispose(), rr._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (rr._irradianceTexture && rr._irradianceTexture.dispose(), rr._irradianceTexture = this._irradianceTexture);
        const tr = this._engine.getLoadedTexturesCache();
        let pr = tr.indexOf(this); - 1 !== pr && tr.splice(pr, 1), pr = tr.indexOf(rr), -1 === pr && tr.push(rr)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    Cr._Counter = 0
  },
  42717: (rr, Lr, tr) => {
    function pr(rr) {
      return 13 === rr || 14 === rr || 15 === rr || 16 === rr || 17 === rr || 18 === rr || 19 === rr
    }

    function sr(rr) {
      return 8 === rr || 9 === rr || 10 === rr || 11 === rr
    }

    function Kr(rr) {
      return 0 === rr || 5 === rr || 7 === rr || 11 === rr
    }

    function Cr(rr) {
      return 13 === rr || 17 === rr || 18 === rr || 19 === rr
    }
    tr.d(Lr, {
      c: () => Cr,
      g: () => pr,
      h: () => sr,
      j: () => Kr
    })
  },
  42613: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    class pr {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(rr) {
        this._cachedWrapU = rr
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(rr) {
        this._cachedWrapV = rr
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(rr) {
        this._cachedWrapR = rr
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(rr) {
        this._cachedAnisotropicFilteringLevel = rr
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(rr) {
        this._comparisonFunction = rr
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(rr) {
        this._useMipMaps = rr
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = rr, this._cachedWrapV = Lr, this._cachedWrapR = tr, this._cachedAnisotropicFilteringLevel = pr, this.samplingMode = sr, this._comparisonFunction = Kr, this
      }
      compareSampler(rr) {
        return this._cachedWrapU === rr._cachedWrapU && this._cachedWrapV === rr._cachedWrapV && this._cachedWrapR === rr._cachedWrapR && this._cachedAnisotropicFilteringLevel === rr._cachedAnisotropicFilteringLevel && this.samplingMode === rr.samplingMode && this._comparisonFunction === rr._comparisonFunction && this._useMipMaps === rr._useMipMaps
      }
    }
  },
  42888: (rr, Lr, tr) => {
    function pr(rr) {
      rr.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    tr.d(Lr, {
      b: () => pr
    })
  },
  42690: (rr, Lr, tr) => {
    function pr(rr) {
      return void 0 === rr.getPipelineContext
    }
    tr.d(Lr, {
      e: () => pr
    })
  },
  43106: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(42678);
    class sr {
      static GetEffect(rr) {
        return void 0 === rr.getPipelineContext ? rr.effect : rr
      }
      constructor(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = rr.createDrawContext(), Lr && (this.materialContext = rr.createMaterialContext())
      }
      setEffect(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        tr || this.effect === rr || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = rr, void 0 !== Lr && (this.defines = Lr), tr && this.drawContext?.reset()
      }
      dispose() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const Lr = this.effect;
          rr ? Lr.dispose() : pr.c.SetImmediate((() => {
            Lr.zB().onEndFrameObservable.addOnce((() => {
              Lr.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  42642: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Nr,
      h: () => qr,
      l: () => Sr,
      m: () => Rr
    });
    var pr = tr(42648),
      sr = tr(42656),
      Kr = tr(42634),
      Cr = tr(41029),
      br = tr(42670),
      kr = tr(42664);

    function Sr(rr, Lr) {
      return (0, sr.D)(Lr).cachedPipelines[rr]
    }

    function Rr(rr) {
      const Lr = rr._name,
        tr = rr.context;
      if (Lr && tr) {
        const rr = (0, sr.D)(tr),
          pr = rr.cachedPipelines[Lr];
        pr?.dispose(), delete rr.cachedPipelines[Lr]
      }
    }

    function Nr(rr, Lr, tr, sr, Kr, Cr, kr) {
      let Sr, Rr;
      const Nr = (0, pr.n)() ? Cr?.getHostDocument() : null;
      Sr = "string" === typeof Lr ? Lr : "string" === typeof Lr.vertexSource ? "source:" + Lr.vertexSource : "string" === typeof Lr.vertexElement ? Nr?.getElementById(Lr.vertexElement) || Lr.vertexElement : Lr.vertex || Lr, Rr = "string" === typeof Lr ? Lr : "string" === typeof Lr.fragmentSource ? "source:" + Lr.fragmentSource : "string" === typeof Lr.fragmentElement ? Nr?.getElementById(Lr.fragmentElement) || Lr.fragmentElement : Lr.fragment || Lr;
      const qr = [void 0, void 0],
        Br = () => {
          if (qr[0] && qr[1]) {
            const [pr, Sr] = qr;
            (0, br.d)(rr), (0, br.h)(pr, rr, ((pr, Rr) => {
              kr && (kr._vertexSourceCodeBeforeMigration = Rr), tr && (pr = tr("vertex", pr)), rr.isFragment = !0, (0, br.h)(Sr, rr, ((Cr, Sr) => {
                kr && (kr._fragmentSourceCodeBeforeMigration = Sr), tr && (Cr = tr("fragment", Cr));
                const Rr = (0, br.b)(pr, Cr, rr);
                rr = null;
                const Nr = function(rr, Lr, tr, pr) {
                  if (tr) {
                    return {
                      vertexSourceCode: (1 === pr ? "//" : "") + "#define SHADER_NAME vertex:" + (tr.vertexElement || tr.vertex || tr.spectorName || tr) + "\n" + rr,
                      fragmentSourceCode: (1 === pr ? "//" : "") + "#define SHADER_NAME fragment:" + (tr.fragmentElement || tr.fragment || tr.spectorName || tr) + "\n" + Lr
                    }
                  }
                  return {
                    vertexSourceCode: rr,
                    fragmentSourceCode: Lr
                  }
                }(Rr.vertexCode, Rr.fragmentCode, Lr, Kr);
                sr?.(Nr.vertexSourceCode, Nr.fragmentSourceCode)
              }), Cr)
            }), Cr)
          }
        };
      yr(Sr, "Vertex", "", (rr => {
        kr && (kr._rawVertexSourceCode = rr), qr[0] = rr, Br()
      }), Kr), yr(Rr, "Fragment", "Pixel", (rr => {
        kr && (kr._rawFragmentSourceCode = rr), qr[1] = rr, Br()
      }), Kr)
    }

    function yr(rr, Lr, tr, sr, Cr, br) {
      if ("undefined" !== typeof HTMLElement && rr instanceof HTMLElement) {
        return void sr((0, pr.e)(rr))
      }
      if ("source:" === rr.substring(0, 7)) return void sr(rr.substring(7));
      if ("base64:" === rr.substring(0, 7)) {
        return void sr(window.atob(rr.substring(7)))
      }
      const Sr = Kr.b.GetShadersStore(Cr);
      if (Sr[rr + Lr + "Shader"]) return void sr(Sr[rr + Lr + "Shader"]);
      if (tr && Sr[rr + tr + "Shader"]) return void sr(Sr[rr + tr + "Shader"]);
      let Rr;
      if (Rr = "." === rr[0] || "/" === rr[0] || rr.indexOf("http") > -1 ? rr : Kr.b.GetShadersRepository(Cr) + rr, !(br = br || kr.n)) throw new Error("loadFileInjection is not defined");
      br(Rr + "." + Lr.toLowerCase() + ".fx", sr)
    }
    const qr = (rr, Lr, tr, pr) => {
      try {
        const Kr = rr.context ? (0, sr.D)(rr.context) : null;
        Kr && (Kr.disableParallelShaderCompile = rr.disableParallelCompilation);
        const Cr = rr.existingPipelineContext || Lr(rr.shaderProcessingContext);
        return Cr._name = rr.name, rr.name && Kr && (Kr.cachedPipelines[rr.name] = Cr), tr(Cr, rr.vertex, rr.fragment, !!rr.createAsRaw, "", "", rr.rebuildRebind, rr.defines, rr.transformFeedbackVaryings, "", (() => {
          pr(Cr, (() => {
            rr.onRenderingStateCompiled?.(Cr)
          }))
        })), Cr
      } catch (Kr) {
        throw Cr.b.Error("Error compiling effect"), Kr
      }
    }
  },
  42631: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => kr
    });
    var pr = tr(39312),
      sr = tr(41029),
      Kr = tr(42634),
      Cr = tr(42642),
      br = tr(42678);
    class kr {
      static get ShadersRepository() {
        return Kr.b.ShadersRepository
      }
      static set ShadersRepository(rr) {
        Kr.b.ShadersRepository = rr
      }
      get fn() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new pr.c), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(rr, Lr, tr) {
        let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Kr = arguments.length > 4 ? arguments[4] : void 0,
          br = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Sr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Rr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Nr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          yr = arguments.length > 9 ? arguments[9] : void 0,
          qr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          Br = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          ar = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new pr.c, this.onErrorObservable = new pr.c, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = rr, this._key = qr;
        const er = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let Zr;
        if (Lr.attributes) {
          const rr = Lr;
          if (this._engine = tr, this._attributesNames = rr.attributes, this._uniformsNames = rr.uniformsNames.concat(rr.samplers), this._samplerList = rr.samplers.slice(), this.defines = rr.defines, this.onError = rr.onError, this.onCompiled = rr.onCompiled, this._fallbacks = rr.fallbacks, this._indexParameters = rr.indexParameters, this._transformFeedbackVaryings = rr.transformFeedbackVaryings || null, this._multiTarget = !!rr.multiTarget, this._shaderLanguage = rr.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!rr.disableParallelShaderCompilation, rr.uniformBuffersNames) {
            this._uniformBuffersNamesList = rr.uniformBuffersNames.slice();
            for (let Lr = 0; Lr < rr.uniformBuffersNames.length; Lr++) this._uniformBuffersNames[rr.uniformBuffersNames[Lr]] = Lr
          }
          this._processFinalCode = rr.processFinalCode ?? null, this._processCodeAfterIncludes = rr.processCodeAfterIncludes ?? void 0, ar = rr.extraInitializationsAsync, Zr = rr.existingPipelineContext
        } else this._engine = Kr, this.defines = null == br ? "" : br, this._uniformsNames = tr.concat(sr), this._samplerList = sr ? sr.slice() : [], this._attributesNames = Lr, this._uniformBuffersNamesList = [], this._shaderLanguage = Br, this.onError = Nr, this.onCompiled = Rr, this._indexParameters = yr, this._fallbacks = Sr;
        "WEBGL2" === this._engine.shaderPlatformName && (Zr = (0, Cr.l)(er, this._engine._gl) ?? Zr), this._attributeLocationByName = {}, this.uniqueId = kr._UniqueIdSeed++, Zr ? (this._pipelineContext = Zr, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, ar).catch((rr => {
          const Lr = rr?.message ?? String(rr),
            tr = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Lr}`);
          rr && "string" === typeof rr.stack && (tr.stack = `${tr.message}\nCaused by: ${rr.stack}`), this._processCompilationErrors(tr)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.fn || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pr = arguments.length > 3 ? arguments[3] : void 0;
        pr && await pr(), this._processingContext = tr || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const sr = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: rr ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: Kr.b.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: Kr.b.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          GKr: this._engine.GKr,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, Cr.e)(sr, this.name, this._processFinalCode, ((rr, tr) => {
          this._vertexSourceCode = rr, this._fragmentSourceCode = tr, this._prepareEffect(Lr)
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
        return !!this._engine.fn || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      zB() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(rr) {
        return this._attributes[rr]
      }
      getAttributeLocationByName(rr) {
        return this._attributeLocationByName[rr]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(rr) {
        return this._uniformsNames.indexOf(rr)
      }
      getUniform(rr) {
        return this._uniforms[rr]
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
        return await new Promise((rr => {
          this.executeWhenCompiled(rr)
        }))
      }
      executeWhenCompiled(rr) {
        this.isReady() ? rr(this) : (this.onCompileObservable.add((Lr => {
          rr(Lr)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(rr) {
        (0, br.f)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (Lr => {
          this._processCompilationErrors(Lr, rr)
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
            GKr: this._engine.GKr,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(rr, Lr, tr, pr) {
        this._isReady = !1, this._vertexSourceCodeOverride = rr, this._fragmentSourceCodeOverride = Lr, this.onError = (rr, Lr) => {
          pr && pr(Lr)
        }, this.onCompiled = () => {
          const rr = this.zB().scenes;
          if (rr)
            for (let Lr = 0; Lr < rr.length; Lr++) rr[Lr].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(tr)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(rr) {
        if (this._pipelineContext = rr, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let Lr = 0; Lr < this._attributesNames.length; Lr++) {
            const rr = this._attributesNames[Lr];
            this._attributeLocationByName[rr] = this._attributes[Lr]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), kr.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = this._pipelineContext;
        this._isReady = !1;
        try {
          const tr = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            pr = tr ? null : this.defines,
            sr = tr ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            Kr = tr ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            br = this._engine;
          this._pipelineContext = (0, Cr.h)({
            existingPipelineContext: rr ? Lr : null,
            vertex: sr,
            fragment: Kr,
            context: "WEBGL2" === br.shaderPlatformName || "WEBGL1" === br.shaderPlatformName ? br._gl : void 0,
            rebuildRebind: (rr, Lr, tr, pr) => this._rebuildProgram(rr, Lr, tr, pr),
            defines: pr,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: tr,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: tr => {
              Lr && !rr && this._engine._deletePipelineContext(Lr), tr && this._onRenderingStateCompiled(tr)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(Lr)
        } catch (tr) {
          this._processCompilationErrors(tr, Lr)
        }
      }
      _getShaderCodeAndErrorLine(rr, Lr, tr) {
        const pr = tr ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let sr = null;
        if (Lr && rr) {
          const Kr = Lr.match(pr);
          if (Kr && 2 === Kr.length) {
            const Lr = parseInt(Kr[1]),
              pr = rr.split("\n", -1);
            pr.length >= Lr && (sr = `Offending line [${Lr}] in ${tr?"fragment":"vertex"} code: ${pr[Lr-1]}`)
          }
        }
        return [rr, sr]
      }
      _processCompilationErrors(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof rr?.stack ? rr.stack : rr?.message ?? String(rr);
        const tr = this._attributesNames,
          pr = this._fallbacks;
        if (sr.b.Error("Unable to compile effect:"), sr.b.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), sr.b.Error(`Attributes: ${tr.join(" ")}`), sr.b.Error("Defines:\n" + this.defines), kr.LogShaderCodeOnCompilationError) {
          let rr, Lr = null,
            tr = null;
          this._pipelineContext?._getVertexShaderCode() && ([rr, Lr] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), rr && (sr.b.Error("Vertex code:"), sr.b.Error(rr))), this._pipelineContext?._getFragmentShaderCode() && ([rr, tr] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), rr && (sr.b.Error("Fragment code:"), sr.b.Error(rr))), Lr && sr.b.Error(Lr), tr && sr.b.Error(tr)
        }
        sr.b.Error("Error: " + this._compilationError);
        const Kr = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        Lr && (this._pipelineContext = Lr, this._isReady = !0, Kr()), pr ? (this._pipelineContext = null, pr.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, sr.b.Error("Trying next fallback."), this.defines = pr.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, Kr(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, Lr || Kr())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(rr, Lr) {
        this._engine._bindTexture(this._samplers[rr], Lr, rr)
      }
      setTexture(rr, Lr) {
        this._engine.setTexture(this._samplers[rr], this._uniforms[rr], Lr, rr)
      }
      setTextureArray(rr, Lr) {
        const tr = rr + "Ex";
        if (-1 === this._samplerList.indexOf(tr + "0")) {
          const pr = this._samplerList.indexOf(rr);
          for (let rr = 1; rr < Lr.length; rr++) {
            const Lr = tr + (rr - 1).toString();
            this._samplerList.splice(pr + rr, 0, Lr)
          }
          let sr = 0;
          for (const rr of this._samplerList) this._samplers[rr] = sr, sr += 1
        }
        this._engine.setTextureArray(this._samplers[rr], this._uniforms[rr], Lr, rr)
      }
      bindUniformBuffer(rr, Lr) {
        const tr = this._uniformBuffersNames[Lr];
        void 0 === tr || kr._BaseCache[tr] === rr && this._engine._features.useUBOBindingCache || (kr._BaseCache[tr] = rr, this._engine.bindUniformBufferBase(rr, tr, Lr))
      }
      bindUniformBlock(rr, Lr) {
        this._engine.bindUniformBlock(this._pipelineContext, rr, Lr)
      }
      setInt(rr, Lr) {
        return this._pipelineContext.setInt(rr, Lr), this
      }
      setInt2(rr, Lr, tr) {
        return this._pipelineContext.setInt2(rr, Lr, tr), this
      }
      setInt3(rr, Lr, tr, pr) {
        return this._pipelineContext.setInt3(rr, Lr, tr, pr), this
      }
      setInt4(rr, Lr, tr, pr, sr) {
        return this._pipelineContext.setInt4(rr, Lr, tr, pr, sr), this
      }
      setIntArray(rr, Lr) {
        return this._pipelineContext.setIntArray(rr, Lr), this
      }
      setIntArray2(rr, Lr) {
        return this._pipelineContext.setIntArray2(rr, Lr), this
      }
      setIntArray3(rr, Lr) {
        return this._pipelineContext.setIntArray3(rr, Lr), this
      }
      setIntArray4(rr, Lr) {
        return this._pipelineContext.setIntArray4(rr, Lr), this
      }
      setUInt(rr, Lr) {
        return this._pipelineContext.setUInt(rr, Lr), this
      }
      setUInt2(rr, Lr, tr) {
        return this._pipelineContext.setUInt2(rr, Lr, tr), this
      }
      setUInt3(rr, Lr, tr, pr) {
        return this._pipelineContext.setUInt3(rr, Lr, tr, pr), this
      }
      setUInt4(rr, Lr, tr, pr, sr) {
        return this._pipelineContext.setUInt4(rr, Lr, tr, pr, sr), this
      }
      setUIntArray(rr, Lr) {
        return this._pipelineContext.setUIntArray(rr, Lr), this
      }
      setUIntArray2(rr, Lr) {
        return this._pipelineContext.setUIntArray2(rr, Lr), this
      }
      setUIntArray3(rr, Lr) {
        return this._pipelineContext.setUIntArray3(rr, Lr), this
      }
      setUIntArray4(rr, Lr) {
        return this._pipelineContext.setUIntArray4(rr, Lr), this
      }
      setFloatArray(rr, Lr) {
        return this._pipelineContext.setArray(rr, Lr), this
      }
      setFloatArray2(rr, Lr) {
        return this._pipelineContext.setArray2(rr, Lr), this
      }
      setFloatArray3(rr, Lr) {
        return this._pipelineContext.setArray3(rr, Lr), this
      }
      setFloatArray4(rr, Lr) {
        return this._pipelineContext.setArray4(rr, Lr), this
      }
      setArray(rr, Lr) {
        return this._pipelineContext.setArray(rr, Lr), this
      }
      setArray2(rr, Lr) {
        return this._pipelineContext.setArray2(rr, Lr), this
      }
      setArray3(rr, Lr) {
        return this._pipelineContext.setArray3(rr, Lr), this
      }
      setArray4(rr, Lr) {
        return this._pipelineContext.setArray4(rr, Lr), this
      }
      setMatrices(rr, Lr) {
        return this._pipelineContext.setMatrices(rr, Lr), this
      }
      setMatrix(rr, Lr) {
        return this._pipelineContext.setMatrix(rr, Lr), this
      }
      setMatrix3x3(rr, Lr) {
        return this._pipelineContext.setMatrix3x3(rr, Lr), this
      }
      setMatrix2x2(rr, Lr) {
        return this._pipelineContext.setMatrix2x2(rr, Lr), this
      }
      setFloat(rr, Lr) {
        return this._pipelineContext.setFloat(rr, Lr), this
      }
      setBool(rr, Lr) {
        return this._pipelineContext.setInt(rr, Lr ? 1 : 0), this
      }
      setVector2(rr, Lr) {
        return this._pipelineContext.setVector2(rr, Lr), this
      }
      setFloat2(rr, Lr, tr) {
        return this._pipelineContext.setFloat2(rr, Lr, tr), this
      }
      setVector3(rr, Lr) {
        return this._pipelineContext.setVector3(rr, Lr), this
      }
      setFloat3(rr, Lr, tr, pr) {
        return this._pipelineContext.setFloat3(rr, Lr, tr, pr), this
      }
      setVector4(rr, Lr) {
        return this._pipelineContext.setVector4(rr, Lr), this
      }
      setQuaternion(rr, Lr) {
        return this._pipelineContext.setQuaternion(rr, Lr), this
      }
      setFloat4(rr, Lr, tr, pr, sr) {
        return this._pipelineContext.setFloat4(rr, Lr, tr, pr, sr), this
      }
      setColor3(rr, Lr) {
        return this._pipelineContext.setColor3(rr, Lr), this
      }
      setColor4(rr, Lr, tr) {
        return this._pipelineContext.setColor4(rr, Lr, tr), this
      }
      setDirectColor4(rr, Lr) {
        return this._pipelineContext.setDirectColor4(rr, Lr), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (kr.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Cr.m)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        Lr && (Kr.b.GetShadersStore(pr)[`${rr}PixelShader`] = Lr), tr && (Kr.b.GetShadersStore(pr)[`${rr}VertexShader`] = tr)
      }
      static ResetCache() {
        kr._BaseCache = {}
      }
    }
    kr.LogShaderCodeOnCompilationError = !0, kr.PersistentMode = !1, kr.AutomaticallyClearCodeCache = !1, kr._UniqueIdSeed = 0, kr._BaseCache = {}, kr.ShadersStore = Kr.b.ShadersStore, kr.IncludesShadersStore = Kr.b.IncludesShadersStore
  },
  42916: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr,
      f: () => cr,
      i: () => gr
    });
    var pr = tr(42631),
      sr = tr(39282),
      Kr = tr(39327),
      Cr = tr(42901);
    const br = new sr.c,
      kr = new sr.c,
      Sr = new sr.c,
      Rr = {
        rM: () => {},
        eyeAtCamera: !0
      };

    function Nr(rr, Lr, tr) {
      const pr = tr.VKr(),
        sr = Lr.VKr();
      for (let Kr = 0; Kr < 16; Kr++) pr[Kr] = sr[Kr];
      return pr[12] -= rr.x, pr[13] -= rr.y, pr[14] -= rr.z, tr.markAsUpdated(), tr
    }

    function yr(rr, Lr, tr) {
      return (0, Kr.g)(Lr, kr), Nr(rr, kr, Sr), (0, Kr.g)(Sr, tr), tr
    }

    function qr(rr, Lr, tr) {
      if (!Rr.eyeAtCamera) return yr(rr, Lr, tr);
      const pr = tr.VKr(),
        sr = Lr.VKr();
      for (let Kr = 0; Kr < 16; Kr++) pr[Kr] = sr[Kr];
      return pr[12] = 0, pr[13] = 0, pr[14] = 0, tr.markAsUpdated(), tr
    }

    function Br(rr, Lr, tr, pr) {
      return (0, Kr.m)(qr(rr, Lr, pr), tr, pr), pr
    }

    function ar(rr, Lr, tr, pr) {
      return (0, Kr.g)(tr, kr), (0, Kr.m)(Lr, kr, Sr), Nr(rr, Sr, kr), qr(rr, tr, Sr), (0, Kr.m)(kr, Sr, pr), pr
    }

    function er(rr, Lr, tr, pr, sr, Cr) {
      return (0, Kr.g)(tr, kr), (0, Kr.m)(Lr, kr, Sr), Nr(rr, Sr, kr), Br(rr, pr, sr, Sr), (0, Kr.m)(kr, Sr, Cr), Cr
    }

    function Zr(rr, Lr) {
      const tr = Rr.rM();
      if (!tr || br === Lr) return Lr;
      br.updateFlag = Lr.updateFlag;
      const pr = tr.floatingOriginOffset;
      switch (rr) {
        case "world":
          return Nr(pr, Lr, br);
        case "view":
          return qr(pr, Lr, br);
        case "worldView":
          return ar(pr, Lr, tr.getViewMatrix(), br);
        case "viewProjection":
          return Br(pr, tr.getViewMatrix(), tr.getProjectionMatrix(), br);
        case "worldViewProjection":
          return er(pr, Lr, tr.getTransformMatrix(), tr.getViewMatrix(), tr.getProjectionMatrix(), br);
        default:
          if (rr.startsWith("u_")) {
            const sr = rr.toLowerCase();
            if (sr.startsWith("u_worldviewprojection")) return er(pr, Lr, tr.getTransformMatrix(), tr.getViewMatrix(), tr.getProjectionMatrix(), br);
            if (sr.startsWith("u_viewprojection")) return Br(pr, tr.getViewMatrix(), tr.getProjectionMatrix(), br);
            if (sr.startsWith("u_worldview")) return ar(pr, Lr, tr.getViewMatrix(), br);
            if (sr.startsWith("u_world")) return Nr(pr, Lr, br);
            if (sr.startsWith("u_view")) return qr(pr, Lr, br)
          }
          return Lr
      }
    }
    const vr = Cr.e,
      wr = pr.b,
      xr = vr.prototype._updateMatrixForUniform,
      jr = pr.b.prototype.setMatrix;

    function gr() {
      pr.b.prototype.setMatrix = jr, wr._setMatrixOverride = void 0, vr.prototype._updateMatrixForUniform = xr, vr.prototype._updateMatrixForUniformOverride = void 0
    }

    function cr() {
      wr.prototype._setMatrixOverride = jr, wr.prototype.setMatrix = function(rr, Lr) {
        return this._setMatrixOverride(rr, Zr(rr, Lr)), this
      }, vr.prototype._updateMatrixForUniformOverride = xr, vr.prototype._updateMatrixForUniform = function(rr, Lr) {
        this._updateMatrixForUniformOverride(rr, Zr(rr, Lr))
      }
    }
  },
  42897: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      g: () => sr
    });
    var pr = tr(42888);

    function sr(rr, Lr) {
      Lr.WHITEBALANCE && rr.push("whiteBalanceMatrix"), Lr.EXPOSURE && rr.push("exposureLinear"), Lr.CONTRAST && rr.push("contrast"), Lr.COLORGRADING && rr.push("colorTransformSettings"), (Lr.VIGNETTE || Lr.DITHER) && rr.push("vInverseScreenSize"), Lr.VIGNETTE && (rr.push("vignetteSettings1"), rr.push("vignetteSettings2")), Lr.COLORCURVES && (0, pr.b)(rr), Lr.DITHER && rr.push("ditherIntensity")
    }

    function Kr(rr, Lr) {
      Lr.COLORGRADING && rr.push("txColorTransform")
    }
  },
  42884: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Er,
      h: () => ir
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(39312),
      Cr = tr(39406),
      br = tr(39319),
      kr = tr(39282);
    const Sr = [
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
      Rr = 1e6 / Sr[Sr.length - 1][0],
      Nr = 150;

    function yr(rr, Lr) {
      const tr = Number.isNaN(rr) ? Rr : Math.max(rr, Rr),
        pr = (0, br.Clamp)(1e6 / tr, Sr[0][0], Sr[Sr.length - 1][0]);
      let sr = 0,
        Kr = Sr.length - 1;
      for (; Kr - sr > 1;) {
        const rr = sr + Kr >> 1;
        Sr[rr][0] <= pr ? sr = rr : Kr = rr
      }
      const Cr = sr,
        [yr, qr, Br, ar] = Sr[Cr],
        [er, Zr, vr, wr] = Sr[Cr + 1],
        xr = (pr - yr) / (er - yr),
        jr = kr.n.Lerp(new kr.n(qr, Br), new kr.n(Zr, vr), xr),
        gr = kr.n.Normalize(new kr.n(1, ar)),
        cr = kr.n.Normalize(new kr.n(1, wr)),
        lr = kr.n.Normalize(kr.n.Lerp(gr, cr, xr)),
        fr = (0, br.Clamp)(Lr, -150, Nr);
      jr.rSr(lr.scale(fr / 3e3));
      const ur = 2 * jr.x - 8 * jr.y + 4,
        Hr = 3 * jr.x / ur,
        Er = 2 * jr.y / ur;
      return new kr.r(Hr / Er, 1, (1 - Hr - Er) / Er)
    }
    const qr = kr.c.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      Br = kr.c.Invert(qr);

    function ar(rr, Lr) {
      const tr = Lr > 0 ? rr / Lr : 10;
      return (0, br.Clamp)(tr, .1, 10)
    }

    function er(rr, Lr) {
      const tr = kr.r.TransformNormal(rr, qr),
        pr = kr.r.TransformNormal(Lr, qr),
        sr = kr.c.FromArray([ar(pr.x, tr.x), 0, 0, 0, 0, ar(pr.y, tr.y), 0, 0, 0, 0, ar(pr.z, tr.z), 0, 0, 0, 0, 1]);
      return qr.multiply(sr).multiply(Br)
    }
    const Zr = new kr.r(.95047, 1, 1.08883),
      vr = kr.c.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(er(Zr, yr(6500, 0))),
      wr = kr.c.Invert(vr),
      xr = kr.r.TransformNormal(new kr.r(1, 1, 1), vr);
    var jr = tr(42797),
      gr = tr(42888);
    let cr = (() => {
      var rr;
      let Lr, tr, Kr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er = [],
        Zr = [],
        vr = [],
        wr = [],
        xr = [],
        cr = [],
        lr = [],
        fr = [],
        ur = [],
        Hr = [],
        Er = [],
        Yr = [],
        Fr = [],
        ir = [],
        nr = [],
        Dr = [],
        Tr = [],
        Jr = [],
        Wr = [],
        Pr = [],
        or = [],
        Or = [],
        Ar = [],
        dr = [];
      return rr = class {
        constructor() {
          this._dirty = !0, this._tempColor = new Cr.f(0, 0, 0, 0), this._globalCurve = new Cr.f(0, 0, 0, 0), this._highlightsCurve = new Cr.f(0, 0, 0, 0), this._midtonesCurve = new Cr.f(0, 0, 0, 0), this._shadowsCurve = new Cr.f(0, 0, 0, 0), this._positiveCurve = new Cr.f(0, 0, 0, 0), this._negativeCurve = new Cr.f(0, 0, 0, 0), this._globalHue = (0, pr.j)(this, er, 30), this._globalDensity = ((0, pr.j)(this, Zr), (0, pr.j)(this, vr, 0)), this._globalSaturation = ((0, pr.j)(this, wr), (0, pr.j)(this, xr, 0)), this._globalExposure = ((0, pr.j)(this, cr), (0, pr.j)(this, lr, 0)), this._highlightsHue = ((0, pr.j)(this, fr), (0, pr.j)(this, ur, 30)), this._highlightsDensity = ((0, pr.j)(this, Hr), (0, pr.j)(this, Er, 0)), this._highlightsSaturation = ((0, pr.j)(this, Yr), (0, pr.j)(this, Fr, 0)), this._highlightsExposure = ((0, pr.j)(this, ir), (0, pr.j)(this, nr, 0)), this._midtonesHue = ((0, pr.j)(this, Dr), (0, pr.j)(this, Tr, 30)), this._midtonesDensity = ((0, pr.j)(this, Jr), (0, pr.j)(this, Wr, 0)), this._midtonesSaturation = ((0, pr.j)(this, Pr), (0, pr.j)(this, or, 0)), this._midtonesExposure = ((0, pr.j)(this, Or), (0, pr.j)(this, Ar, 0)), this._shadowsHue = ((0, pr.j)(this, dr), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(rr) {
          this._globalHue = rr, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(rr) {
          this._globalDensity = rr, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(rr) {
          this._globalSaturation = rr, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(rr) {
          this._globalExposure = rr, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(rr) {
          this._highlightsHue = rr, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(rr) {
          this._highlightsDensity = rr, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(rr) {
          this._highlightsSaturation = rr, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(rr) {
          this._highlightsExposure = rr, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(rr) {
          this._midtonesHue = rr, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(rr) {
          this._midtonesDensity = rr, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(rr) {
          this._midtonesSaturation = rr, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(rr) {
          this._midtonesExposure = rr, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(rr) {
          this._shadowsHue = rr, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(rr) {
          this._shadowsDensity = rr, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(rr) {
          this._shadowsSaturation = rr, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(rr) {
          this._shadowsExposure = rr, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(Lr, tr, pr, sr, Kr) {
          null != Lr && (Lr = rr._Clamp(Lr, 0, 360), tr = rr._Clamp(tr, -100, 100), pr = rr._Clamp(pr, -100, 100), sr = rr._Clamp(sr, -100, 100), tr = rr._ApplyColorGradingSliderNonlinear(tr), tr *= .5, sr = rr._ApplyColorGradingSliderNonlinear(sr), tr < 0 && (tr *= -1, Lr = (Lr + 180) % 360), rr._FromHSBToRef(Lr, tr, 50 + .25 * sr, Kr), Kr.scaleToRef(2, Kr), Kr.a = 1 + .01 * pr)
        }
        static _ApplyColorGradingSliderNonlinear(rr) {
          rr /= 100;
          let Lr = Math.abs(rr);
          return Lr = Math.pow(Lr, 2), rr < 0 && (Lr *= -1), Lr *= 100, Lr
        }
        static _FromHSBToRef(Lr, tr, pr, sr) {
          let Kr = rr._Clamp(Lr, 0, 360);
          const Cr = rr._Clamp(tr / 100, 0, 1),
            br = rr._Clamp(pr / 100, 0, 1);
          if (0 === Cr) sr.r = br, sr.g = br, sr.b = br;
          else {
            Kr /= 60;
            const rr = Math.floor(Kr),
              Lr = Kr - rr,
              tr = br * (1 - Cr),
              pr = br * (1 - Cr * Lr),
              kr = br * (1 - Cr * (1 - Lr));
            switch (rr) {
              case 0:
                sr.r = br, sr.g = kr, sr.b = tr;
                break;
              case 1:
                sr.r = pr, sr.g = br, sr.b = tr;
                break;
              case 2:
                sr.r = tr, sr.g = br, sr.b = kr;
                break;
              case 3:
                sr.r = tr, sr.g = pr, sr.b = br;
                break;
              case 4:
                sr.r = kr, sr.g = tr, sr.b = br;
                break;
              default:
                sr.r = br, sr.g = tr, sr.b = pr
            }
          }
          sr.a = 1
        }
        static _Clamp(rr, Lr, tr) {
          return Math.min(Math.max(rr, Lr), tr)
        }
        clone() {
          return jr.e.Clone((() => new rr), this)
        }
        serialize() {
          return jr.e.Serialize(this)
        }
        _bind(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), rr && (rr.setFloat4(Lr, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), rr.setFloat4(tr, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), rr.setFloat4(pr, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const Cr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Kr = [(0, sr.T)()], br = [(0, sr.T)()], kr = [(0, sr.T)()], Sr = [(0, sr.T)()], Rr = [(0, sr.T)()], Nr = [(0, sr.T)()], yr = [(0, sr.T)()], qr = [(0, sr.T)()], Br = [(0, sr.T)()], ar = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: rr => "_globalHue" in rr,
            get: rr => rr._globalHue,
            set: (rr, Lr) => {
              rr._globalHue = Lr
            }
          },
          metadata: Cr
        }, er, Zr), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "_globalDensity" in rr,
            get: rr => rr._globalDensity,
            set: (rr, Lr) => {
              rr._globalDensity = Lr
            }
          },
          metadata: Cr
        }, vr, wr), (0, pr.h)(null, null, Kr, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: rr => "_globalSaturation" in rr,
            get: rr => rr._globalSaturation,
            set: (rr, Lr) => {
              rr._globalSaturation = Lr
            }
          },
          metadata: Cr
        }, xr, cr), (0, pr.h)(null, null, br, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: rr => "_globalExposure" in rr,
            get: rr => rr._globalExposure,
            set: (rr, Lr) => {
              rr._globalExposure = Lr
            }
          },
          metadata: Cr
        }, lr, fr), (0, pr.h)(null, null, kr, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: rr => "_highlightsHue" in rr,
            get: rr => rr._highlightsHue,
            set: (rr, Lr) => {
              rr._highlightsHue = Lr
            }
          },
          metadata: Cr
        }, ur, Hr), (0, pr.h)(null, null, Sr, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "_highlightsDensity" in rr,
            get: rr => rr._highlightsDensity,
            set: (rr, Lr) => {
              rr._highlightsDensity = Lr
            }
          },
          metadata: Cr
        }, Er, Yr), (0, pr.h)(null, null, Rr, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: rr => "_highlightsSaturation" in rr,
            get: rr => rr._highlightsSaturation,
            set: (rr, Lr) => {
              rr._highlightsSaturation = Lr
            }
          },
          metadata: Cr
        }, Fr, ir), (0, pr.h)(null, null, Nr, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: rr => "_highlightsExposure" in rr,
            get: rr => rr._highlightsExposure,
            set: (rr, Lr) => {
              rr._highlightsExposure = Lr
            }
          },
          metadata: Cr
        }, nr, Dr), (0, pr.h)(null, null, yr, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: rr => "_midtonesHue" in rr,
            get: rr => rr._midtonesHue,
            set: (rr, Lr) => {
              rr._midtonesHue = Lr
            }
          },
          metadata: Cr
        }, Tr, Jr), (0, pr.h)(null, null, qr, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "_midtonesDensity" in rr,
            get: rr => rr._midtonesDensity,
            set: (rr, Lr) => {
              rr._midtonesDensity = Lr
            }
          },
          metadata: Cr
        }, Wr, Pr), (0, pr.h)(null, null, Br, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: rr => "_midtonesSaturation" in rr,
            get: rr => rr._midtonesSaturation,
            set: (rr, Lr) => {
              rr._midtonesSaturation = Lr
            }
          },
          metadata: Cr
        }, or, Or), (0, pr.h)(null, null, ar, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: rr => "_midtonesExposure" in rr,
            get: rr => rr._midtonesExposure,
            set: (rr, Lr) => {
              rr._midtonesExposure = Lr
            }
          },
          metadata: Cr
        }, Ar, dr), Cr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cr
        })
      })(), rr.PrepareUniforms = gr.b, rr
    })();

    function lr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      rr._bind(Lr, tr, pr, sr)
    }
    var fr = tr(42704),
      ur = tr(42897),
      Hr = tr(39332);
    let Er = (() => {
        var rr;
        let Lr, tr, Sr, qr, Br, ar, Zr, gr, Hr, Er, Yr, Fr, ir, nr, Dr, Tr, Jr, Wr, Pr, or, Or, Ar, dr, Ir, Xr, Mr, hr, mr, Gr = [],
          Qr = [],
          Vr = [],
          zr = [],
          Ur = [],
          rL = [],
          LL = [],
          tL = [],
          pL = [],
          sL = [],
          KL = [],
          CL = [],
          bL = [],
          kL = [],
          SL = [],
          RL = [],
          NL = [],
          yL = [],
          qL = [],
          BL = [],
          aL = [],
          eL = [],
          ZL = [],
          vL = [],
          wL = [],
          xL = [],
          jL = [],
          gL = [],
          cL = [],
          lL = [],
          fL = [],
          uL = [],
          HL = [],
          EL = [],
          YL = [],
          FL = [],
          iL = [],
          nL = [],
          DL = [],
          TL = [],
          JL = [],
          WL = [],
          PL = [],
          oL = [],
          OL = [],
          AL = [],
          dL = [],
          IL = [],
          XL = [],
          ML = [],
          hL = [],
          mL = [],
          GL = [],
          QL = [],
          VL = [],
          zL = [];
        return rr = class {
          constructor() {
            this.colorCurves = (0, pr.j)(this, Gr, new cr), this._colorCurvesEnabled = ((0, pr.j)(this, Qr), (0, pr.j)(this, Vr, !1)), this._colorGradingTexture = ((0, pr.j)(this, zr), (0, pr.j)(this, Ur, void 0)), this._colorGradingEnabled = ((0, pr.j)(this, rL), (0, pr.j)(this, LL, !1)), this._colorGradingWithGreenDepth = ((0, pr.j)(this, tL), (0, pr.j)(this, pL, !0)), this._colorGradingBGR = ((0, pr.j)(this, sL), (0, pr.j)(this, KL, !0)), this._exposure = ((0, pr.j)(this, CL), (0, pr.j)(this, bL, 1)), this._toneMappingEnabled = ((0, pr.j)(this, kL), (0, pr.j)(this, SL, !1)), this._toneMappingType = ((0, pr.j)(this, RL), (0, pr.j)(this, NL, rr.TONEMAPPING_STANDARD)), this._contrast = ((0, pr.j)(this, yL), (0, pr.j)(this, qL, 1)), this._whiteBalanceEnabled = ((0, pr.j)(this, BL), (0, pr.j)(this, aL, !1)), this._temperature = ((0, pr.j)(this, eL), (0, pr.j)(this, ZL, 6500)), this._tint = ((0, pr.j)(this, vL), (0, pr.j)(this, wL, 0)), this._whiteBalanceMatrix = ((0, pr.j)(this, xL), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, pr.j)(this, jL, 0), this.vignetteCenterX = ((0, pr.j)(this, gL), (0, pr.j)(this, cL, 0)), this.vignetteCenterY = ((0, pr.j)(this, lL), (0, pr.j)(this, fL, 0)), this.vignetteWeight = ((0, pr.j)(this, uL), (0, pr.j)(this, HL, 1.5)), this.vignetteColor = ((0, pr.j)(this, EL), (0, pr.j)(this, YL, new Cr.f(0, 0, 0, 0))), this.vignetteCameraFov = ((0, pr.j)(this, FL), (0, pr.j)(this, iL, .5)), this._vignetteBlendMode = ((0, pr.j)(this, nL), (0, pr.j)(this, DL, rr.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, pr.j)(this, TL), (0, pr.j)(this, JL, !1)), this._ditheringEnabled = ((0, pr.j)(this, WL), (0, pr.j)(this, PL, !1)), this._ditheringIntensity = ((0, pr.j)(this, oL), (0, pr.j)(this, OL, 1 / 255)), this._skipFinalColorClamp = ((0, pr.j)(this, AL), (0, pr.j)(this, dL, !1)), this._applyByPostProcess = ((0, pr.j)(this, IL), (0, pr.j)(this, XL, !1)), this._isEnabled = ((0, pr.j)(this, ML), (0, pr.j)(this, hL, !0)), this.outputTextureWidth = ((0, pr.j)(this, mL), (0, pr.j)(this, GL, 0)), this.outputTextureHeight = ((0, pr.j)(this, QL), (0, pr.j)(this, VL, 0)), this.onUpdateParameters = ((0, pr.j)(this, zL), new Kr.c)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(rr) {
            this._colorCurvesEnabled !== rr && (this._colorCurvesEnabled = rr, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(rr) {
            this._colorGradingTexture !== rr && (this._colorGradingTexture = rr, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(rr) {
            this._colorGradingEnabled !== rr && (this._colorGradingEnabled = rr, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(rr) {
            this._colorGradingWithGreenDepth !== rr && (this._colorGradingWithGreenDepth = rr, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(rr) {
            this._colorGradingBGR !== rr && (this._colorGradingBGR = rr, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(rr) {
            this._exposure !== rr && (this._exposure = rr, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(rr) {
            this._toneMappingEnabled !== rr && (this._toneMappingEnabled = rr, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(rr) {
            this._toneMappingType !== rr && (this._toneMappingType = rr, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(rr) {
            this._contrast !== rr && (this._contrast = rr, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(rr) {
            this._whiteBalanceEnabled !== rr && (this._whiteBalanceEnabled = rr, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(rr) {
            rr = Number.isNaN(rr) ? Rr : Math.max(rr, Rr), this._temperature !== rr && (this._temperature = rr, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(rr) {
            rr = (0, br.Clamp)(rr, -150, Nr), this._tint !== rr && (this._tint = rr, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(rr, Lr) {
              const tr = er(yr(rr, Lr), xr),
                pr = vr.multiply(tr).multiply(wr);
              return kr.c.GetAsMatrix3x3(pr)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(rr) {
            this.vignetteCenterY = rr
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(rr) {
            this.vignetteCenterX = rr
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(rr) {
            this._vignetteBlendMode !== rr && (this._vignetteBlendMode = rr, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(rr) {
            this._vignetteEnabled !== rr && (this._vignetteEnabled = rr, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(rr) {
            this._ditheringEnabled !== rr && (this._ditheringEnabled = rr, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(rr) {
            this._ditheringIntensity !== rr && (this._ditheringIntensity = rr, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(rr) {
            this._skipFinalColorClamp !== rr && (this._skipFinalColorClamp = rr, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(rr) {
            this._applyByPostProcess !== rr && (this._applyByPostProcess = rr, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(rr) {
            this._isEnabled !== rr && (this._isEnabled = rr, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(Lr) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return Lr.WHITEBALANCE = !1, Lr.VIGNETTE = !1, Lr.TONEMAPPING = 0, Lr.CONTRAST = !1, Lr.EXPOSURE = !1, Lr.COLORCURVES = !1, Lr.COLORGRADING = !1, Lr.COLORGRADING3D = !1, Lr.DITHER = !1, Lr.IMAGEPROCESSING = !1, Lr.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(Lr.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (Lr.WHITEBALANCE = this._whiteBalanceEnabled, Lr.VIGNETTE = this.vignetteEnabled, Lr.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === rr._VIGNETTEMODE_MULTIPLY, Lr.VIGNETTEBLENDMODEOPAQUE = !Lr.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case rr.TONEMAPPING_KHR_PBR_NEUTRAL:
                Lr.TONEMAPPING = 3;
                break;
              case rr.TONEMAPPING_ACES:
                Lr.TONEMAPPING = 2;
                break;
              default:
                Lr.TONEMAPPING = 1
            } else Lr.TONEMAPPING = 0;
            Lr.CONTRAST = 1 !== this.contrast, Lr.EXPOSURE = 1 !== this.exposure, Lr.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, Lr.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, Lr.COLORGRADING ? Lr.COLORGRADING3D = this.colorGradingTexture.is3D : Lr.COLORGRADING3D = !1, Lr.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, Lr.SAMPLER3DBGRMAP = this.colorGradingBGR, Lr.DITHER = this._ditheringEnabled, Lr.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, Lr.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, Lr.IMAGEPROCESSING = Lr.WHITEBALANCE || Lr.VIGNETTE || !!Lr.TONEMAPPING || Lr.CONTRAST || Lr.EXPOSURE || Lr.COLORCURVES || Lr.COLORGRADING || Lr.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(rr, Lr) {
            if (this._whiteBalanceEnabled && rr.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && lr(this.colorCurves, rr), this._vignetteEnabled || this._ditheringEnabled) {
              const tr = 1 / (this.outputTextureWidth || rr.zB().getRenderWidth()),
                pr = 1 / (this.outputTextureHeight || rr.zB().getRenderHeight());
              if (rr.setFloat2("vInverseScreenSize", tr, pr), this._ditheringEnabled && rr.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const sr = null != Lr ? Lr : pr / tr;
                let Kr = Math.tan(.5 * this.vignetteCameraFov),
                  Cr = Kr * sr;
                const br = Math.sqrt(Cr * Kr);
                Cr = (0, fr.i)(Cr, br, this.vignetteStretch), Kr = (0, fr.i)(Kr, br, this.vignetteStretch), rr.setFloat4("vignetteSettings1", Cr, Kr, -Cr * this.vignetteCenterX, -Kr * this.vignetteCenterY);
                const kr = -2 * this.vignetteWeight;
                rr.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, kr)
              }
            }
            if (rr.setFloat("exposureLinear", this.exposure), rr.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              rr.setTexture("txColorTransform", this.colorGradingTexture);
              const Lr = this.colorGradingTexture.getSize().height;
              rr.setFloat4("colorTransformSettings", (Lr - 1) / Lr, .5 / Lr, Lr, this.colorGradingTexture.level)
            }
          }
          clone() {
            return jr.e.Clone((() => new rr), this)
          }
          serialize() {
            return jr.e.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Lr = [(0, sr.k)()], tr = [(0, sr.T)()], Sr = [(0, sr.H)("colorGradingTexture")], qr = [(0, sr.T)()], Br = [(0, sr.T)()], ar = [(0, sr.T)()], Zr = [(0, sr.T)()], gr = [(0, sr.T)()], Hr = [(0, sr.T)()], Er = [(0, sr.T)()], Yr = [(0, sr.T)()], Fr = [(0, sr.T)()], ir = [(0, sr.T)()], nr = [(0, sr.T)()], Dr = [(0, sr.T)()], Tr = [(0, sr.T)()], Jr = [(0, sr.T)()], Wr = [(0, sr.r)()], Pr = [(0, sr.T)()], or = [(0, sr.T)()], Or = [(0, sr.T)()], Ar = [(0, sr.T)()], dr = [(0, sr.T)()], Ir = [(0, sr.T)()], Xr = [(0, sr.T)()], Mr = [(0, sr.T)()], hr = [(0, sr.T)()], mr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: rr => "colorCurves" in rr,
              get: rr => rr.colorCurves,
              set: (rr, Lr) => {
                rr.colorCurves = Lr
              }
            },
            metadata: Kr
          }, Gr, Qr), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: rr => "_colorCurvesEnabled" in rr,
              get: rr => rr._colorCurvesEnabled,
              set: (rr, Lr) => {
                rr._colorCurvesEnabled = Lr
              }
            },
            metadata: Kr
          }, Vr, zr), (0, pr.h)(null, null, Sr, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "_colorGradingTexture" in rr,
              get: rr => rr._colorGradingTexture,
              set: (rr, Lr) => {
                rr._colorGradingTexture = Lr
              }
            },
            metadata: Kr
          }, Ur, rL), (0, pr.h)(null, null, qr, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: rr => "_colorGradingEnabled" in rr,
              get: rr => rr._colorGradingEnabled,
              set: (rr, Lr) => {
                rr._colorGradingEnabled = Lr
              }
            },
            metadata: Kr
          }, LL, tL), (0, pr.h)(null, null, Br, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: rr => "_colorGradingWithGreenDepth" in rr,
              get: rr => rr._colorGradingWithGreenDepth,
              set: (rr, Lr) => {
                rr._colorGradingWithGreenDepth = Lr
              }
            },
            metadata: Kr
          }, pL, sL), (0, pr.h)(null, null, ar, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: rr => "_colorGradingBGR" in rr,
              get: rr => rr._colorGradingBGR,
              set: (rr, Lr) => {
                rr._colorGradingBGR = Lr
              }
            },
            metadata: Kr
          }, KL, CL), (0, pr.h)(null, null, Zr, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: rr => "_exposure" in rr,
              get: rr => rr._exposure,
              set: (rr, Lr) => {
                rr._exposure = Lr
              }
            },
            metadata: Kr
          }, bL, kL), (0, pr.h)(null, null, gr, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: rr => "_toneMappingEnabled" in rr,
              get: rr => rr._toneMappingEnabled,
              set: (rr, Lr) => {
                rr._toneMappingEnabled = Lr
              }
            },
            metadata: Kr
          }, SL, RL), (0, pr.h)(null, null, Hr, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: rr => "_toneMappingType" in rr,
              get: rr => rr._toneMappingType,
              set: (rr, Lr) => {
                rr._toneMappingType = Lr
              }
            },
            metadata: Kr
          }, NL, yL), (0, pr.h)(null, null, Er, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: rr => "_contrast" in rr,
              get: rr => rr._contrast,
              set: (rr, Lr) => {
                rr._contrast = Lr
              }
            },
            metadata: Kr
          }, qL, BL), (0, pr.h)(null, null, Yr, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: rr => "_whiteBalanceEnabled" in rr,
              get: rr => rr._whiteBalanceEnabled,
              set: (rr, Lr) => {
                rr._whiteBalanceEnabled = Lr
              }
            },
            metadata: Kr
          }, aL, eL), (0, pr.h)(null, null, Fr, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: rr => "_temperature" in rr,
              get: rr => rr._temperature,
              set: (rr, Lr) => {
                rr._temperature = Lr
              }
            },
            metadata: Kr
          }, ZL, vL), (0, pr.h)(null, null, ir, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: rr => "_tint" in rr,
              get: rr => rr._tint,
              set: (rr, Lr) => {
                rr._tint = Lr
              }
            },
            metadata: Kr
          }, wL, xL), (0, pr.h)(null, null, nr, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: rr => "vignetteStretch" in rr,
              get: rr => rr.vignetteStretch,
              set: (rr, Lr) => {
                rr.vignetteStretch = Lr
              }
            },
            metadata: Kr
          }, jL, gL), (0, pr.h)(null, null, Dr, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: rr => "vignetteCenterX" in rr,
              get: rr => rr.vignetteCenterX,
              set: (rr, Lr) => {
                rr.vignetteCenterX = Lr
              }
            },
            metadata: Kr
          }, cL, lL), (0, pr.h)(null, null, Tr, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: rr => "vignetteCenterY" in rr,
              get: rr => rr.vignetteCenterY,
              set: (rr, Lr) => {
                rr.vignetteCenterY = Lr
              }
            },
            metadata: Kr
          }, fL, uL), (0, pr.h)(null, null, Jr, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: rr => "vignetteWeight" in rr,
              get: rr => rr.vignetteWeight,
              set: (rr, Lr) => {
                rr.vignetteWeight = Lr
              }
            },
            metadata: Kr
          }, HL, EL), (0, pr.h)(null, null, Wr, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "vignetteColor" in rr,
              get: rr => rr.vignetteColor,
              set: (rr, Lr) => {
                rr.vignetteColor = Lr
              }
            },
            metadata: Kr
          }, YL, FL), (0, pr.h)(null, null, Pr, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: rr => "vignetteCameraFov" in rr,
              get: rr => rr.vignetteCameraFov,
              set: (rr, Lr) => {
                rr.vignetteCameraFov = Lr
              }
            },
            metadata: Kr
          }, iL, nL), (0, pr.h)(null, null, or, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "_vignetteBlendMode" in rr,
              get: rr => rr._vignetteBlendMode,
              set: (rr, Lr) => {
                rr._vignetteBlendMode = Lr
              }
            },
            metadata: Kr
          }, DL, TL), (0, pr.h)(null, null, Or, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: rr => "_vignetteEnabled" in rr,
              get: rr => rr._vignetteEnabled,
              set: (rr, Lr) => {
                rr._vignetteEnabled = Lr
              }
            },
            metadata: Kr
          }, JL, WL), (0, pr.h)(null, null, Ar, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: rr => "_ditheringEnabled" in rr,
              get: rr => rr._ditheringEnabled,
              set: (rr, Lr) => {
                rr._ditheringEnabled = Lr
              }
            },
            metadata: Kr
          }, PL, oL), (0, pr.h)(null, null, dr, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: rr => "_ditheringIntensity" in rr,
              get: rr => rr._ditheringIntensity,
              set: (rr, Lr) => {
                rr._ditheringIntensity = Lr
              }
            },
            metadata: Kr
          }, OL, AL), (0, pr.h)(null, null, Ir, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: rr => "_skipFinalColorClamp" in rr,
              get: rr => rr._skipFinalColorClamp,
              set: (rr, Lr) => {
                rr._skipFinalColorClamp = Lr
              }
            },
            metadata: Kr
          }, dL, IL), (0, pr.h)(null, null, Xr, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: rr => "_applyByPostProcess" in rr,
              get: rr => rr._applyByPostProcess,
              set: (rr, Lr) => {
                rr._applyByPostProcess = Lr
              }
            },
            metadata: Kr
          }, XL, ML), (0, pr.h)(null, null, Mr, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: rr => "_isEnabled" in rr,
              get: rr => rr._isEnabled,
              set: (rr, Lr) => {
                rr._isEnabled = Lr
              }
            },
            metadata: Kr
          }, hL, mL), (0, pr.h)(null, null, hr, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: rr => "outputTextureWidth" in rr,
              get: rr => rr.outputTextureWidth,
              set: (rr, Lr) => {
                rr.outputTextureWidth = Lr
              }
            },
            metadata: Kr
          }, GL, QL), (0, pr.h)(null, null, mr, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: rr => "outputTextureHeight" in rr,
              get: rr => rr.outputTextureHeight,
              set: (rr, Lr) => {
                rr.outputTextureHeight = Lr
              }
            },
            metadata: Kr
          }, VL, zL), Kr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kr
          })
        })(), rr.TONEMAPPING_STANDARD = 0, rr.TONEMAPPING_ACES = 1, rr.TONEMAPPING_KHR_PBR_NEUTRAL = 2, rr.PrepareUniforms = ur.g, rr.PrepareSamplers = ur.e, rr._VIGNETTEMODE_MULTIPLY = 0, rr._VIGNETTEMODE_OPAQUE = 1, rr
      })(),
      Yr = !1;

    function Fr(rr) {
      const Lr = jr.e.Parse((() => new Er), rr, null, null);
      return void 0 !== rr.vignetteCentreX && (Lr.vignetteCenterX = rr.vignetteCentreX), void 0 !== rr.vignetteCentreY && (Lr.vignetteCenterY = rr.vignetteCentreY), Lr
    }

    function ir() {
      Yr || (Yr = !0, Er.Parse = Fr, jr.e._ImageProcessingConfigurationParser = Fr, (0, Hr.h)("BABYLON.ImageProcessingConfiguration", Er))
    }
  },
  42901: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(41029),
      sr = tr(42866);
    class Kr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 ? arguments[3] : void 0,
          sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Kr = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = rr, this._noUBO = !rr.supportsUniformBuffers || sr, this._dynamic = tr, this._name = pr ?? "no-name", this._data = Lr || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === Kr && this._engine._features.trackUbosInFrame || !0 === Kr) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.Ctr = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.Ctr = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(rr) {
        let Lr;
        if (Lr = rr <= 2 ? rr : 4, this._uniformLocationPointer % Lr !== 0) {
          const rr = this._uniformLocationPointer;
          this._uniformLocationPointer += Lr - this._uniformLocationPointer % Lr;
          const tr = this._uniformLocationPointer - rr;
          for (let Lr = 0; Lr < tr; Lr++) this._data.push(0)
        }
      }
      addUniform(rr, Lr) {
        let tr, pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (pr > 0 && "number" === typeof Lr && (this._uniformArraySizes[rr] = {
            strideSize: Lr,
            arraySize: pr
          }), void 0 === this._uniformLocations[rr] && (this._uniformNames.push(rr), !this._noUBO)) {
          if (pr > 0) {
            if (Lr instanceof Array) throw "addUniform should not be use with Array in UBO: " + rr;
            if (this._fillAlignment(4), 16 == Lr) Lr *= pr;
            else {
              Lr = Lr * pr + (4 - Lr) * pr
            }
            tr = [];
            for (let rr = 0; rr < Lr; rr++) tr.push(0)
          } else {
            if (Lr instanceof Array) tr = Lr, Lr = tr.length;
            else {
              tr = [];
              for (let rr = 0; rr < Lr; rr++) tr.push(0)
            }
            this._fillAlignment(Lr)
          }
          this._uniformSizes[rr] = Lr, this._uniformLocations[rr] = this._uniformLocationPointer, this._uniformLocationPointer += Lr;
          for (let rr = 0; rr < Lr; rr++) this._data.push(tr[rr]);
          this._needSync = !0
        }
      }
      addMatrix(rr, Lr) {
        this.addUniform(rr, Array.prototype.slice.call(Lr.VKr()))
      }
      addFloat2(rr, Lr, tr) {
        const pr = [Lr, tr];
        this.addUniform(rr, pr)
      }
      addFloat3(rr, Lr, tr, pr) {
        const sr = [Lr, tr, pr];
        this.addUniform(rr, sr)
      }
      addColor3(rr, Lr) {
        const tr = [Lr.r, Lr.g, Lr.b];
        this.addUniform(rr, tr)
      }
      addColor4(rr, Lr, tr) {
        const pr = [Lr.r, Lr.g, Lr.b, tr];
        this.addUniform(rr, pr)
      }
      addVector3(rr, Lr) {
        const tr = [Lr.x, Lr.y, Lr.z];
        this.addUniform(rr, tr)
      }
      addMatrix3x3(rr) {
        this.addUniform(rr, 12)
      }
      addMatrix2x2(rr) {
        this.addUniform(rr, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const rr = [];
        let Lr = 0;
        for (const tr in this._uniformLocations)
          if (rr.push(tr), 10 === ++Lr) break;
        return rr.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const rr of this._ownerListsBySlot.values()) this._removeOwnerBacklink(rr);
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
      set name(rr) {
        this._name = rr
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(rr, Lr) {
        for (let tr = 0; tr < rr.length; ++tr)
          if (rr[tr] !== Lr[tr]) return !1;
        return !0
      }
      _copyBuffer(rr, Lr) {
        for (let tr = 0; tr < rr.length; ++tr) Lr[tr] = rr[tr]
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
      _updateOwnerKeyed(rr) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let Lr = this._slotByOwner.get(rr);
        if (void 0 === Lr && (Lr = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(rr, Lr), this._ownerCount++, rr._uniformBuffersWithOwnedSlot || (rr._uniformBuffersWithOwnedSlot = []), rr._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(Lr, rr._uniformBuffersWithOwnedSlot)), this._slotGeneration[Lr] === this._dataGeneration) return this._bufferIndex = Lr, this._buffer = this._buffers[Lr][0], this.bindUniformBuffer(), this._slotFrameId[Lr] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const tr = this._buffers[Lr][1];
        this._slotFrameId[Lr] === this._currentFrameId && tr && !this._buffersEqual(this._bufferData, tr) && (Lr = this._takeFreeSlot(!1)), this._bufferIndex = Lr, this._buffer = this._buffers[Lr][0], this.bindUniformBuffer();
        const pr = this._buffers[Lr][1];
        pr && this._buffersEqual(this._bufferData, pr) || (pr && this._copyBuffer(this._bufferData, pr), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[Lr] = this._currentFrameId, this._slotGeneration[Lr] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(rr) {
        for (let tr = 0; tr < this._freeSlots.length; ++tr) {
          const Lr = this._freeSlots[tr];
          if (this._slotFrameId[Lr] !== this._currentFrameId) return rr && (this._freeSlots[tr] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), Lr
        }
        this._rebuild();
        const Lr = this._buffers.length - 1;
        return rr || this._freeSlots.push(Lr), Lr
      }
      _releaseOwnerSlot(rr) {
        const Lr = this._slotByOwner?.get(rr);
        if (void 0 === Lr) return;
        this._slotByOwner.delete(rr);
        const tr = this._ownerListsBySlot.get(Lr);
        tr && (this._removeOwnerBacklink(tr), this._ownerListsBySlot.delete(Lr)), this._ownerCount--, this._freeSlots.push(Lr)
      }
      _removeOwnerBacklink(rr) {
        const Lr = rr.indexOf(this); - 1 !== Lr && (rr[Lr] = rr[rr.length - 1], rr.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(rr, Lr, tr) {
        this._checkNewFrame();
        let sr = this._uniformLocations[rr];
        if (void 0 === sr) {
          if (this._buffer) return void pr.b.Error("Cannot add an uniform after UBO has been created. uniformName=" + rr);
          this.addUniform(rr, tr), sr = this._uniformLocations[rr]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let rr = 0; rr < tr; rr++) this._bufferData[sr + rr] = Lr[rr];
          this._dataGeneration++
        } else {
          let rr = !1;
          for (let pr = 0; pr < tr; pr++)(16 === tr && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[sr + pr] !== Math.fround(Lr[pr])) && (rr = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[sr + pr] = Lr[pr]);
          this._needSync = this._needSync || rr, rr && this._dataGeneration++
        }
      }
      updateUniformArray(rr, Lr, tr) {
        this._checkNewFrame();
        const Kr = this._uniformLocations[rr];
        if (void 0 === Kr) return void pr.b.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const Cr = this._uniformArraySizes[rr];
        if (this._dynamic) {
          for (let rr = 0; rr < tr; rr++) this._bufferData[Kr + rr] = Lr[rr];
          this._dataGeneration++
        } else {
          let rr = !1,
            pr = 0,
            br = 0;
          for (let kr = 0; kr < tr; kr++)
            if (this._bufferData[Kr + 4 * br + pr] !== sr.j.FloatRound(Lr[kr]) && (rr = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Kr + 4 * br + pr] = Lr[kr]), pr++, pr === Cr.strideSize) {
              for (; pr < 4; pr++) this._bufferData[Kr + 4 * br + pr] = 0;
              pr = 0, br++
            } this._needSync = this._needSync || rr, rr && this._dataGeneration++
        }
      }
      _cacheMatrix(rr, Lr) {
        this._checkNewFrame();
        const tr = this._valueCache[rr],
          pr = Lr.updateFlag;
        return (void 0 === tr || tr !== pr) && (this._valueCache[rr] = pr, !0)
      }
      _updateMatrix3x3ForUniform(rr, Lr) {
        for (let tr = 0; tr < 3; tr++) Kr._TempBuffer[4 * tr] = Lr[3 * tr], Kr._TempBuffer[4 * tr + 1] = Lr[3 * tr + 1], Kr._TempBuffer[4 * tr + 2] = Lr[3 * tr + 2], Kr._TempBuffer[4 * tr + 3] = 0;
        this.updateUniform(rr, Kr._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(rr, Lr) {
        this._currentEffect.setMatrix3x3(rr, Lr)
      }
      _updateMatrix2x2ForEffect(rr, Lr) {
        this._currentEffect.setMatrix2x2(rr, Lr)
      }
      _updateMatrix2x2ForUniform(rr, Lr) {
        for (let tr = 0; tr < 2; tr++) Kr._TempBuffer[4 * tr] = Lr[2 * tr], Kr._TempBuffer[4 * tr + 1] = Lr[2 * tr + 1], Kr._TempBuffer[4 * tr + 2] = 0, Kr._TempBuffer[4 * tr + 3] = 0;
        this.updateUniform(rr, Kr._TempBuffer, 8)
      }
      _updateFloatForEffect(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(rr + tr, Lr)
      }
      _updateFloatForUniform(rr, Lr) {
        Kr._TempBuffer[0] = Lr, this.updateUniform(rr, Kr._TempBuffer, 1)
      }
      _updateFloat2ForEffect(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(rr + pr, Lr, tr)
      }
      _updateFloat2ForUniform(rr, Lr, tr) {
        Kr._TempBuffer[0] = Lr, Kr._TempBuffer[1] = tr, this.updateUniform(rr, Kr._TempBuffer, 2)
      }
      _updateFloat3ForEffect(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(rr + sr, Lr, tr, pr)
      }
      _updateFloat3ForUniform(rr, Lr, tr, pr) {
        Kr._TempBuffer[0] = Lr, Kr._TempBuffer[1] = tr, Kr._TempBuffer[2] = pr, this.updateUniform(rr, Kr._TempBuffer, 3)
      }
      _updateFloat4ForEffect(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(rr + Kr, Lr, tr, pr, sr)
      }
      _updateFloat4ForUniform(rr, Lr, tr, pr, sr) {
        Kr._TempBuffer[0] = Lr, Kr._TempBuffer[1] = tr, Kr._TempBuffer[2] = pr, Kr._TempBuffer[3] = sr, this.updateUniform(rr, Kr._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[rr]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(rr + tr, Lr);
            break;
          case 3:
            this._currentEffect.setFloatArray3(rr + tr, Lr);
            break;
          case 4:
            this._currentEffect.setFloatArray4(rr + tr, Lr);
            break;
          default:
            this._currentEffect.setFloatArray(rr + tr, Lr)
        }
      }
      _updateFloatArrayForUniform(rr, Lr) {
        this.updateUniformArray(rr, Lr, Lr.length)
      }
      _updateArrayForEffect(rr, Lr) {
        this._currentEffect.setArray(rr, Lr)
      }
      _updateArrayForUniform(rr, Lr) {
        this.updateUniformArray(rr, Lr, Lr.length)
      }
      _updateIntArrayForEffect(rr, Lr) {
        this._currentEffect.setIntArray(rr, Lr)
      }
      _updateIntArrayForUniform(rr, Lr) {
        Kr._TempBufferInt32View.set(Lr), this.updateUniformArray(rr, Kr._TempBuffer, Lr.length)
      }
      _updateUIntArrayForEffect(rr, Lr) {
        this._currentEffect.setUIntArray(rr, Lr)
      }
      _updateUIntArrayForUniform(rr, Lr) {
        Kr._TempBufferUInt32View.set(Lr), this.updateUniformArray(rr, Kr._TempBuffer, Lr.length)
      }
      _updateMatrixForEffect(rr, Lr) {
        this._currentEffect.setMatrix(rr, Lr)
      }
      _updateMatrixForUniform(rr, Lr) {
        this._cacheMatrix(rr, Lr) && this.updateUniform(rr, Lr.VKr(), 16)
      }
      _updateMatricesForEffect(rr, Lr) {
        this._currentEffect.setMatrices(rr, Lr)
      }
      _updateMatricesForUniform(rr, Lr) {
        this.updateUniform(rr, Lr, Lr.length)
      }
      _updateVector3ForEffect(rr, Lr) {
        this._currentEffect.setVector3(rr, Lr)
      }
      _updateVector3ForUniform(rr, Lr) {
        Kr._TempBuffer[0] = Lr.x, Kr._TempBuffer[1] = Lr.y, Kr._TempBuffer[2] = Lr.z, this.updateUniform(rr, Kr._TempBuffer, 3)
      }
      _updateVector4ForEffect(rr, Lr) {
        this._currentEffect.setVector4(rr, Lr)
      }
      _updateVector4ForUniform(rr, Lr) {
        Kr._TempBuffer[0] = Lr.x, Kr._TempBuffer[1] = Lr.y, Kr._TempBuffer[2] = Lr.z, Kr._TempBuffer[3] = Lr.w, this.updateUniform(rr, Kr._TempBuffer, 4)
      }
      _updateColor3ForEffect(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(rr + tr, Lr)
      }
      _updateColor3ForUniform(rr, Lr) {
        Kr._TempBuffer[0] = Lr.r, Kr._TempBuffer[1] = Lr.g, Kr._TempBuffer[2] = Lr.b, this.updateUniform(rr, Kr._TempBuffer, 3)
      }
      _updateColor4ForEffect(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(rr + pr, Lr, tr)
      }
      _updateDirectColor4ForEffect(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(rr + tr, Lr)
      }
      _updateColor4ForUniform(rr, Lr, tr) {
        Kr._TempBuffer[0] = Lr.r, Kr._TempBuffer[1] = Lr.g, Kr._TempBuffer[2] = Lr.b, Kr._TempBuffer[3] = tr, this.updateUniform(rr, Kr._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(rr, Lr) {
        Kr._TempBuffer[0] = Lr.r, Kr._TempBuffer[1] = Lr.g, Kr._TempBuffer[2] = Lr.b, Kr._TempBuffer[3] = Lr.a, this.updateUniform(rr, Kr._TempBuffer, 4)
      }
      _updateIntForEffect(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(rr + tr, Lr)
      }
      _updateIntForUniform(rr, Lr) {
        Kr._TempBufferInt32View[0] = Lr, this.updateUniform(rr, Kr._TempBuffer, 1)
      }
      _updateInt2ForEffect(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(rr + pr, Lr, tr)
      }
      _updateInt2ForUniform(rr, Lr, tr) {
        Kr._TempBufferInt32View[0] = Lr, Kr._TempBufferInt32View[1] = tr, this.updateUniform(rr, Kr._TempBuffer, 2)
      }
      _updateInt3ForEffect(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(rr + sr, Lr, tr, pr)
      }
      _updateInt3ForUniform(rr, Lr, tr, pr) {
        Kr._TempBufferInt32View[0] = Lr, Kr._TempBufferInt32View[1] = tr, Kr._TempBufferInt32View[2] = pr, this.updateUniform(rr, Kr._TempBuffer, 3)
      }
      _updateInt4ForEffect(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(rr + Kr, Lr, tr, pr, sr)
      }
      _updateInt4ForUniform(rr, Lr, tr, pr, sr) {
        Kr._TempBufferInt32View[0] = Lr, Kr._TempBufferInt32View[1] = tr, Kr._TempBufferInt32View[2] = pr, Kr._TempBufferInt32View[3] = sr, this.updateUniform(rr, Kr._TempBuffer, 4)
      }
      _updateUIntForEffect(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(rr + tr, Lr)
      }
      _updateUIntForUniform(rr, Lr) {
        Kr._TempBufferUInt32View[0] = Lr, this.updateUniform(rr, Kr._TempBuffer, 1)
      }
      _updateUInt2ForEffect(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(rr + pr, Lr, tr)
      }
      _updateUInt2ForUniform(rr, Lr, tr) {
        Kr._TempBufferUInt32View[0] = Lr, Kr._TempBufferUInt32View[1] = tr, this.updateUniform(rr, Kr._TempBuffer, 2)
      }
      _updateUInt3ForEffect(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(rr + sr, Lr, tr, pr)
      }
      _updateUInt3ForUniform(rr, Lr, tr, pr) {
        Kr._TempBufferUInt32View[0] = Lr, Kr._TempBufferUInt32View[1] = tr, Kr._TempBufferUInt32View[2] = pr, this.updateUniform(rr, Kr._TempBuffer, 3)
      }
      _updateUInt4ForEffect(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(rr + Kr, Lr, tr, pr, sr)
      }
      _updateUInt4ForUniform(rr, Lr, tr, pr, sr) {
        Kr._TempBufferUInt32View[0] = Lr, Kr._TempBufferUInt32View[1] = tr, Kr._TempBufferUInt32View[2] = pr, Kr._TempBufferUInt32View[3] = sr, this.updateUniform(rr, Kr._TempBuffer, 4)
      }
      setTexture(rr, Lr) {
        this._currentEffect.setTexture(rr, Lr)
      }
      setTextureArray(rr, Lr) {
        this._currentEffect.setTextureArray(rr, Lr)
      }
      bindTexture(rr, Lr) {
        this._currentEffect._bindTexture(rr, Lr)
      }
      updateUniformDirectly(rr, Lr) {
        this.updateUniform(rr, Lr, Lr.length), this.update()
      }
      bindToEffect(rr, Lr) {
        this._currentEffect = rr, this._currentEffectName = Lr
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(rr) {
        if (!this._buffers) return this._buffer === rr;
        for (let Lr = 0; Lr < this._buffers.length; ++Lr) {
          if (this._buffers[Lr][0] === rr) return this._bufferIndex = Lr, this._buffer = rr, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[Lr][1] && (this._bufferData.set(this._buffers[Lr][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(rr) {
        return void 0 !== this._uniformLocations[rr]
      }
      dispose() {
        if (this._noUBO) return;
        const rr = this._engine._uniformBuffers,
          Lr = rr.indexOf(this);
        if (-1 !== Lr && (rr[Lr] = rr[rr.length - 1], rr.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let rr = 0; rr < this._buffers.length; ++rr) {
            const Lr = this._buffers[rr][0];
            this._engine._releaseBuffer(Lr)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    Kr._MAX_UNIFORM_SIZE = 256, Kr._TempBuffer = new Float32Array(Kr._MAX_UNIFORM_SIZE), Kr._TempBufferInt32View = new Int32Array(Kr._TempBuffer.buffer), Kr._TempBufferUInt32View = new Uint32Array(Kr._TempBuffer.buffer)
  },
  42697: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(42702);
    class sr extends pr.b {
      constructor(rr) {
        super(), this._buffer = rr
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  42787: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr,
      f: () => Sr
    });
    const pr = "__bjs_serializable__",
      sr = new WeakMap;

    function Kr(rr, Lr) {
      return Object.prototype.hasOwnProperty.call(rr, Lr)
    }
    const Cr = function() {
      let rr = Symbol.metadata;
      return rr || (rr = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: rr
      })), rr
    }();

    function br(rr) {
      return "function" === typeof rr ? rr : rr?.constructor
    }

    function kr(rr) {
      if (!rr) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Cr)}) polyfill must run before decorated classes are evaluated.`);
      return Kr(rr, pr) || (rr[pr] = {}), rr[pr]
    }

    function Sr(rr) {
      const Lr = br(rr),
        tr = Lr ? Lr[Cr] : void 0;
      if (!tr) return {};
      const kr = sr.get(tr);
      if (kr) return kr;
      const Sr = {},
        Rr = [];
      let Nr = tr;
      for (; Nr;) Rr.push(Nr), Nr = Object.getPrototypeOf(Nr);
      for (const sr of Rr)
        if (Kr(sr, pr)) {
          const rr = sr[pr];
          for (const Lr in rr) Sr[Lr] = rr[Lr]
        } return sr.set(tr, Sr), Sr
    }
  },
  42784: (rr, Lr, tr) => {
    tr.d(Lr, {
      B: () => yr,
      E: () => ar,
      H: () => br,
      L: () => Rr,
      P: () => Nr,
      T: () => Cr,
      d: () => wr,
      h: () => Kr,
      j: () => vr,
      k: () => qr,
      o: () => kr,
      r: () => Br,
      u: () => Sr,
      y: () => er
    });
    var pr = tr(42787);

    function sr(rr, Lr) {
      return (tr, sr) => {
        if (!sr.metadata) return;
        const Kr = String(sr.name),
          Cr = (0, pr.d)(sr.metadata);
        Cr[Kr] || (Cr[Kr] = {
          type: rr,
          sourceName: Lr
        })
      }
    }

    function Kr(rr) {
      return function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (tr, pr) => {
          const sr = Lr || "_" + String(pr.name);
          return {
            init(rr) {
              return void 0 === rr && sr in this || (this[sr] = rr), rr
            },
            get() {
              return this[sr]
            },
            set(Lr) {
              "function" === typeof this[sr]?.equals && this[sr].equals(Lr) || this[sr] !== Lr && (this[sr] = Lr, this[rr]())
            }
          }
        }
      }(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Cr(rr) {
      return sr(0, rr)
    }

    function br(rr) {
      return sr(1, rr)
    }

    function kr(rr) {
      return sr(2, rr)
    }

    function Sr(rr) {
      return sr(3, rr)
    }

    function Rr(rr) {
      return sr(4, rr)
    }

    function Nr(rr) {
      return sr(5, rr)
    }

    function yr(rr) {
      return sr(6, rr)
    }

    function qr(rr) {
      return sr(7, rr)
    }

    function Br(rr) {
      return sr(8, rr)
    }

    function ar(rr) {
      return sr(10, rr)
    }

    function er(rr) {
      return sr(12, rr)
    }

    function Zr(rr, Lr, tr) {
      const pr = String(Lr.name);
      let sr = null;
      const Kr = function() {
        if (null === sr) {
          sr = rr, "undefined" !== typeof _native && _native[pr] && (sr = tr(_native[pr], rr));
          const Cr = this && (Lr.static ? this : Object.getPrototypeOf(this));
          Cr?.[pr] === Kr && (Cr[pr] = sr)
        }
        for (var Cr = arguments.length, br = new Array(Cr), kr = 0; kr < Cr; kr++) br[kr] = arguments[kr];
        return sr.apply(this, br)
      };
      return Kr
    }

    function vr(rr, Lr) {
      return Zr(rr, Lr, (rr => rr))
    }

    function wr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (tr, pr) => {
        const sr = Lr || "_" + String(pr.name);
        return {
          get() {
            return this[sr]?.value
          },
          set(Lr) {
            "function" === typeof this[sr]?.value?.equals && this[sr].value.equals(Lr) || this[sr].value !== Lr && (this[sr].value = Lr, this[rr]())
          }
        }
      }
    }
    vr.filter = function(rr) {
      return (Lr, tr) => Zr(Lr, tr, ((Lr, tr) => function() {
        for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
        return rr(...sr) ? Lr(...sr) : tr.apply(this, sr)
      }))
    }
  },
  42797: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Sr
    });
    var pr = tr(42666),
      sr = tr(42800),
      Kr = tr(39406),
      Cr = tr(39282),
      br = tr(42787);
    const kr = function(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Kr = rr();
      sr.e && sr.e.HasTags(Lr) && sr.e.AddTagsTo(Kr, sr.e.GetTags(Lr, !0));
      const Cr = (0, br.f)(Kr),
        kr = {};
      for (const sr in Cr) {
        const rr = Cr[sr],
          br = Lr[sr],
          Rr = rr.type;
        if (void 0 !== br && null !== br && ("uniqueId" !== sr || Sr.AllowLoadingUniqueId)) switch (Rr) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof br.slice ? Kr[sr] = br.slice() : Kr[sr] = br;
            break;
          case 1:
            pr.cloneTexturesOnlyOnce && kr[br.uniqueId] ? Kr[sr] = kr[br.uniqueId] : (Kr[sr] = tr || br.isRenderTarget ? br : br.clone(), kr[br.uniqueId] = Kr[sr]);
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
            Kr[sr] = tr ? br : br.clone()
        }
      }
      return Kr
    };
    class Sr {
      static AppendSerializedAnimations(rr, Lr) {
        if (rr.animations) {
          Lr.animations = [];
          for (let tr = 0; tr < rr.animations.length; tr++) {
            const pr = rr.animations[tr];
            Lr.animations.push(pr.serialize())
          }
        }
      }
      static Serialize(rr, Lr) {
        Lr || (Lr = {}), sr.e && (Lr.tags = sr.e.GetTags(rr));
        const tr = (0, br.f)(rr);
        for (const pr in tr) {
          const sr = tr[pr],
            Kr = sr.sourceName || pr,
            Cr = sr.type,
            br = rr[pr];
          if (void 0 !== br && null !== br && ("uniqueId" !== pr || Sr.AllowLoadingUniqueId)) switch (Cr) {
            case 0:
              Array.isArray(br) ? Lr[Kr] = br.slice() : Lr[Kr] = br;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              Lr[Kr] = br.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              Lr[Kr] = br.VKr();
              break;
            case 6:
            case 11:
              Lr[Kr] = br.id
          }
        }
        return Lr
      }
      static ParseProperties(rr, Lr, tr, pr) {
        pr || (pr = "");
        const sr = (0, br.f)(Lr);
        for (const br in sr) {
          const kr = sr[br],
            Rr = rr[kr.sourceName || br],
            Nr = kr.type;
          if (void 0 !== Rr && null !== Rr && ("uniqueId" !== br || Sr.AllowLoadingUniqueId)) {
            const rr = Lr;
            switch (Nr) {
              case 0:
                rr[br] = Rr;
                break;
              case 1:
                tr && (rr[br] = Sr._TextureParser(Rr, tr, pr));
                break;
              case 2:
                rr[br] = Kr.d.FromArray(Rr);
                break;
              case 3:
                rr[br] = Sr._FresnelParametersParser(Rr);
                break;
              case 4:
                rr[br] = Cr.n.FromArray(Rr);
                break;
              case 5:
                rr[br] = Cr.r.FromArray(Rr);
                break;
              case 6:
                tr && (rr[br] = tr.getLastMeshById(Rr));
                break;
              case 7:
                rr[br] = Sr._ColorCurvesParser(Rr);
                break;
              case 8:
                rr[br] = Kr.f.FromArray(Rr);
                break;
              case 9:
                rr[br] = Sr._ImageProcessingConfigurationParser(Rr);
                break;
              case 10:
                rr[br] = Cr.e.FromArray(Rr);
                break;
              case 11:
                tr && (rr[br] = tr.getCameraById(Rr));
                break;
              case 12:
                rr[br] = Cr.c.FromArray(Rr);
                break;
              case 13:
                rr[br] = Cr.u.FromArray(Rr)
            }
          }
        }
      }
      static Parse(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Kr = rr();
        return sr.e && sr.e.AddTagsTo(Kr, Lr.tags), Sr.ParseProperties(Lr, Kr, tr, pr), Kr
      }
      static Clone(rr, Lr) {
        return kr(rr, Lr, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(rr, Lr) {
        return kr(rr, Lr, !0)
      }
    }
    Sr.AllowLoadingUniqueId = !1, Sr._ImageProcessingConfigurationParser = rr => {
      throw (0, pr.k)("ImageProcessingConfiguration")
    }, Sr._FresnelParametersParser = rr => {
      throw (0, pr.k)("FresnelParameters")
    }, Sr._ColorCurvesParser = rr => {
      throw (0, pr.k)("ColorCurves")
    }, Sr._TextureParser = (rr, Lr, tr) => {
      throw (0, pr.k)("Texture")
    }
  },
  42726: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr
    });
    var pr = tr(42683);
    class sr {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = sr.Enabled, this._lastSecValueCount++
      }
      addCount(rr, Lr) {
        sr.Enabled && (this._current += rr, this._hasCurrentValue = !0, Lr && this._fetchResult())
      }
      beginMonitoring() {
        sr.Enabled && (this._startMonitoringTime = pr.b.Now)
      }
      endMonitoring() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!sr.Enabled) return;
        rr && this.fetchNewFrame();
        const Lr = pr.b.Now;
        this._current = Lr - this._startMonitoringTime, this._hasCurrentValue = !0, rr && this._fetchResult()
      }
      TN() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const rr = pr.b.Now;
        rr - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = rr, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    sr.Enabled = !0
  },
  42879: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      f: () => pr
    });
    class pr {
      constructor(rr) {
        this.length = 0, this.data = new Array(rr), this._id = pr._GlobalId++
      }
      push(rr) {
        this.data[this.length++] = rr, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(rr) {
        for (let Lr = 0; Lr < this.length; Lr++) rr(this.data[Lr])
      }
      sort(rr) {
        this.data.sort(rr)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(rr) {
        if (0 !== rr.length) {
          this.length + rr.length > this.data.length && (this.data.length = 2 * (this.length + rr.length));
          for (let Lr = 0; Lr < rr.length; Lr++) this.data[this.length++] = (rr.data || rr)[Lr]
        }
      }
      indexOf(rr) {
        const Lr = this.data.indexOf(rr);
        return Lr >= this.length ? -1 : Lr
      }
      contains(rr) {
        return -1 !== this.indexOf(rr)
      }
    }
    pr._GlobalId = 0;
    class sr extends pr {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(rr) {
        super.push(rr), rr.__smartArrayFlags || (rr.__smartArrayFlags = {}), rr.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(rr) {
        return (!rr.__smartArrayFlags || rr.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(rr), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(rr) {
        if (0 !== rr.length) {
          this.length + rr.length > this.data.length && (this.data.length = 2 * (this.length + rr.length));
          for (let Lr = 0; Lr < rr.length; Lr++) {
            const tr = (rr.data || rr)[Lr];
            this.pushNoDuplicate(tr)
          }
        }
      }
    }
  },
  42800: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    class pr {
      static Eval(rr, Lr) {
        return "true" === (rr = rr.match(/\([^()]*\)/g) ? rr.replace(/\([^()]*\)/g, (rr => (rr = rr.slice(1, rr.length - 1), pr._HandleParenthesisContent(rr, Lr)))) : pr._HandleParenthesisContent(rr, Lr)) || "false" !== rr && pr.Eval(rr, Lr)
      }
      static _HandleParenthesisContent(rr, Lr) {
        let tr;
        Lr = Lr || (rr => "true" === rr);
        const sr = rr.split("||");
        for (const Kr in sr)
          if (Object.prototype.hasOwnProperty.call(sr, Kr)) {
            let rr = pr._SimplifyNegation(sr[Kr].trim());
            const Cr = rr.split("&&");
            if (Cr.length > 1)
              for (let sr = 0; sr < Cr.length; ++sr) {
                const Kr = pr._SimplifyNegation(Cr[sr].trim());
                if (tr = "true" !== Kr && "false" !== Kr ? "!" === Kr[0] ? !Lr(Kr.substring(1)) : Lr(Kr) : "true" === Kr, !tr) {
                  rr = "false";
                  break
                }
              }
            if (tr || "true" === rr) {
              tr = !0;
              break
            }
            tr = "true" !== rr && "false" !== rr ? "!" === rr[0] ? !Lr(rr.substring(1)) : Lr(rr) : "true" === rr
          } return tr ? "true" : "false"
      }
      static _SimplifyNegation(rr) {
        return "!true" === (rr = (rr = rr.replace(/^[\s!]+/, (rr => (rr = rr.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? rr = "false" : "!false" === rr && (rr = "true"), rr
      }
    }
    class sr {
      static EnableFor(rr) {
        rr._tags = rr._tags || {}, rr.hasTags = () => sr.HasTags(rr), rr.addTags = Lr => sr.AddTagsTo(rr, Lr), rr.removeTags = Lr => sr.RemoveTagsFrom(rr, Lr), rr.matchesTagsQuery = Lr => sr.MatchesQuery(rr, Lr)
      }
      static DisableFor(rr) {
        delete rr._tags, delete rr.hasTags, delete rr.addTags, delete rr.removeTags, delete rr.matchesTagsQuery
      }
      static HasTags(rr) {
        if (!rr._tags) return !1;
        const Lr = rr._tags;
        for (const tr in Lr)
          if (Object.prototype.hasOwnProperty.call(Lr, tr)) return !0;
        return !1
      }
      static GetTags(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!rr._tags) return null;
        if (Lr) {
          const Lr = [];
          for (const tr in rr._tags) Object.prototype.hasOwnProperty.call(rr._tags, tr) && !0 === rr._tags[tr] && Lr.push(tr);
          return Lr.join(" ")
        }
        return rr._tags
      }
      static AddTagsTo(rr, Lr) {
        if (!Lr) return;
        if ("string" !== typeof Lr) return;
        const tr = Lr.split(" ");
        for (const pr of tr) sr._AddTagTo(rr, pr)
      }
      static _AddTagTo(rr, Lr) {
        "" !== (Lr = Lr.trim()) && "true" !== Lr && "false" !== Lr && (Lr.match(/[\s]/) || Lr.match(/^([!]|([|]|[&]){2})/) || (sr.EnableFor(rr), rr._tags[Lr] = !0))
      }
      static RemoveTagsFrom(rr, Lr) {
        if (!sr.HasTags(rr)) return;
        const tr = Lr.split(" ");
        for (const pr in tr) sr._RemoveTagFrom(rr, tr[pr])
      }
      static _RemoveTagFrom(rr, Lr) {
        delete rr._tags[Lr]
      }
      static MatchesQuery(rr, Lr) {
        return void 0 === Lr || ("" === Lr ? sr.HasTags(rr) : pr.Eval(Lr, (Lr => sr.HasTags(rr) && rr._tags[Lr])))
      }
    }
  },
  42913: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(42911),
      sr = tr(39312);
    class Kr {
      constructor(rr) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new sr.c, this._scene = rr
      }
      _prepareBuffers() {
        if (this._vertexBuffers[pr.m.PositionKind]) return;
        const rr = [];
        rr.push(1, 1), rr.push(-1, 1), rr.push(-1, -1), rr.push(1, -1), this._vertexBuffers[pr.m.PositionKind] = new pr.m(this._scene.zB(), rr, pr.m.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const rr = [];
        rr.push(0), rr.push(1), rr.push(2), rr.push(0), rr.push(2), rr.push(3), this._indexBuffer = this._scene.zB().createIndexBuffer(rr)
      }
      _getActivePostProcesses(rr) {
        const Lr = this._activePostProcesses;
        Lr.length = 0;
        for (let tr = 0; tr < rr.length; tr++) {
          const pr = rr[tr];
          pr && Lr.push(pr)
        }
        return Lr
      }
      _rebuild() {
        const rr = this._vertexBuffers[pr.m.PositionKind];
        rr && (rr._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const tr = this._scene.activeCamera;
        return !!tr && (Lr = Lr || this._getActivePostProcesses(tr._postProcesses), !(!Lr || 0 === Lr.length || !this._scene.postProcessesEnabled) && (Lr[0].activate(tr, rr, null !== Lr && void 0 !== Lr), !0))
      }
      directRender(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : rr.length;
        const br = this._scene.zB();
        for (let kr = 0; kr < Cr; kr++) {
          kr < rr.length - 1 ? rr[kr + 1].activate(this._scene.activeCamera || this._scene, Lr?.texture) : (Lr ? br.bindFramebuffer(Lr, pr, void 0, void 0, tr, sr) : Kr || br.restoreDefaultFramebuffer(), br._debugInsertMarker?.(`post process ${rr[kr].name} output`));
          const Cr = rr[kr],
            Sr = Cr.apply();
          Sr && (Cr.onBeforeRenderObservable.notifyObservers(Sr), this._prepareBuffers(), br.bindBuffers(this._vertexBuffers, this._indexBuffer, Sr), br.drawElementsType(0, 0, 6), Cr.onAfterRenderObservable.notifyObservers(Sr))
        }
        br.setDepthBuffer(!0), br.setDepthWrite(!0)
      }
      _finalizeFrame(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Kr = this._scene.activeCamera;
        if (!Kr) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (pr = pr || this._getActivePostProcesses(Kr._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const Cr = this._scene.zB();
        for (let br = 0, kr = pr.length; br < kr; br++) {
          const Sr = pr[br];
          if (br < kr - 1 ? Sr._outputTexture = pr[br + 1].activate(Kr, Lr?.texture) : (Lr ? (Cr.bindFramebuffer(Lr, tr, void 0, void 0, sr), Sr._outputTexture = Lr) : (Cr.restoreDefaultFramebuffer(), Sr._outputTexture = null), Cr._debugInsertMarker?.(`post process ${pr[br].name} output`)), rr) break;
          const Rr = Sr.apply();
          Rr && (Sr.onBeforeRenderObservable.notifyObservers(Rr), this._prepareBuffers(), Cr.bindBuffers(this._vertexBuffers, this._indexBuffer, Rr), Cr.drawElementsType(0, 0, 6), Sr.onAfterRenderObservable.notifyObservers(Rr))
        }
        Cr.setDepthBuffer(!0), Cr.setDepthWrite(!0), Cr.setAlphaMode(0)
      }
      dispose() {
        const rr = this._vertexBuffers[pr.m.PositionKind];
        rr && (rr.dispose(), this._vertexBuffers[pr.m.PositionKind] = null), this._indexBuffer && (this._scene.zB()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  42929: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr
    });
    var pr = tr(42879),
      sr = tr(39282);
    const Kr = [],
      Cr = [];
    let br = !1;

    function kr(rr, Lr) {
      for (; rr.length < Lr;) rr.push(void 0)
    }
    class Sr {
      set opaqueSortCompareFn(rr) {
        this._opaqueSortCompareFn = rr || Sr.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(rr) {
        this._alphaTestSortCompareFn = rr || Sr.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(rr) {
        this._transparentSortCompareFn = rr || Sr.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = rr, this._opaqueSubMeshes = new pr.f(256), this._transparentSubMeshes = new pr.f(256), this._alphaTestSubMeshes = new pr.f(256), this._depthOnlySubMeshes = new pr.f(256), this._particleSystems = new pr.f(256), this._spriteManagers = new pr.f(256), this._empty = !0, this._edgesRenderers = new pr.b(16), this.disableDepthPrePass = !1, this._scene = Lr, this.opaqueSortCompareFn = tr, this.alphaTestSortCompareFn = sr, this.transparentSortCompareFn = Kr
      }
      render(rr, Lr, tr, pr) {
        let sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Cr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          br = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          kr = arguments.length > 8 ? arguments[8] : void 0;
        if (rr) return void rr(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const Sr = this._scene.zB();
        sr && 0 !== this._depthOnlySubMeshes.length && (Sr.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), Sr.setColorWrite(!0)), Kr && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), Cr && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const Rr = Sr.getStencilBuffer();
        if (Sr.setStencilBuffer(!1), Lr && this._renderSprites(), tr && this._renderParticles(pr), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), br && (kr || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (Sr.setStencilBuffer(Rr), kr) kr(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const rr = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            rr.length && this._renderTransparent(rr)
          } else this._renderTransparent(this._transparentSubMeshes);
          Sr.setAlphaMode(0)
        }
        if (Sr.setStencilBuffer(!1), Kr && this._edgesRenderers.length) {
          for (let rr = 0; rr < this._edgesRenderers.length; rr++) this._edgesRenderers.data[rr].render();
          Sr.setAlphaMode(0)
        }
        Sr.setStencilBuffer(Rr)
      }
      _renderOpaqueSorted(rr) {
        Sr._RenderSorted(rr, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(rr) {
        Sr._RenderSorted(rr, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(rr) {
        Sr._RenderSorted(rr, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(rr, Lr, tr, pr, Kr) {
        let Rr, Nr = 0;
        const yr = tr ? tr.globalPosition : Sr._ZeroVector;
        if (pr && Lr !== Sr.PainterSortCompare)
          for (; Nr < rr.length; Nr++) Rr = rr.data[Nr], Rr._alphaIndex = Rr.getMesh().alphaIndex, Rr._distanceToCamera = sr.r.Distance(Rr.YG().sSr.centerWorld, yr);
        const qr = rr.length;
        let Br = rr.data;
        const ar = qr !== Br.length && !br;
        if (ar) {
          for (br = !0, kr(Cr, qr), Nr = 0; Nr < qr; Nr++) Cr[Nr] = Br[Nr];
          Br = Cr
        } else qr !== Br.length && (Br = Br.slice(0, qr));
        try {
          Lr && Sr._StableSort(Br, qr, Lr), Sr._DrawSorted(Br, qr, pr, Kr)
        } finally {
          ar && (Cr.fill(void 0, 0, qr), br = !1)
        }
      }
      static _DrawSorted(rr, Lr, tr, pr) {
        let sr;
        const Kr = rr[0].getMesh().rM();
        for (let Cr = 0; Cr < Lr; Cr++) {
          if (sr = rr[Cr], Kr._activeMeshesFrozenButKeepClipping && !sr.isInFrustum(Kr._frustumPlanes)) continue;
          let Lr = !1;
          if (tr) {
            const rr = sr.Ka();
            if (rr && rr.needDepthPrePass && !pr) {
              Lr = !0;
              const tr = rr.rM().zB();
              tr.setColorWrite(!1), tr.setAlphaMode(0), sr.render(!1), tr.setColorWrite(!0)
            }
          }
          const br = sr._renderingMesh;
          !Lr && br._renderRunFollower(sr, tr) || sr.render(tr)
        }
      }
      static _StableSort(rr, Lr, tr) {
        for (let pr = 0; pr < Lr; pr += 16) {
          const sr = Math.min(pr + 16, Lr);
          for (let Lr = pr + 1; Lr < sr; Lr++) {
            const sr = rr[Lr];
            let Kr = pr,
              Cr = Lr;
            for (; Kr < Cr;) {
              const Lr = Kr + Cr >>> 1;
              tr(sr, rr[Lr]) < 0 ? Cr = Lr : Kr = Lr + 1
            }
            for (let tr = Lr; tr > Kr; tr--) rr[tr] = rr[tr - 1];
            rr[Kr] = sr
          }
        }
        if (!(Lr <= 16)) {
          kr(Kr, Lr);
          try {
            let pr = rr,
              sr = Kr;
            for (let rr = 16; rr < Lr; rr *= 2) {
              for (let Cr = 0; Cr < Lr; Cr += 2 * rr) {
                const Kr = Math.min(Cr + rr, Lr),
                  br = Math.min(Cr + 2 * rr, Lr);
                let kr = Cr,
                  Sr = Kr,
                  Rr = Cr;
                if (Kr < br && tr(pr[Kr], pr[Kr - 1]) < 0)
                  for (; kr < Kr && Sr < br;) sr[Rr++] = tr(pr[Sr], pr[kr]) < 0 ? pr[Sr++] : pr[kr++];
                for (; kr < Kr;) sr[Rr++] = pr[kr++];
                for (; Sr < br;) sr[Rr++] = pr[Sr++]
              }
              const Kr = sr;
              sr = pr, pr = Kr
            }
            if (pr !== rr)
              for (let tr = 0; tr < Lr; tr++) rr[tr] = pr[tr]
          } finally {
            Kr.fill(void 0, 0, Lr)
          }
        }
      }
      static defaultTransparentSortCompare(rr, Lr) {
        return rr._alphaIndex > Lr._alphaIndex ? 1 : rr._alphaIndex < Lr._alphaIndex ? -1 : Sr.backToFrontSortCompare(rr, Lr)
      }
      static backToFrontSortCompare(rr, Lr) {
        return rr._distanceToCamera < Lr._distanceToCamera ? 1 : rr._distanceToCamera > Lr._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(rr, Lr) {
        return rr._distanceToCamera < Lr._distanceToCamera ? -1 : rr._distanceToCamera > Lr._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(rr, Lr) {
        const tr = rr.getMesh(),
          pr = Lr.getMesh();
        return tr.material && pr.material ? tr.material.uniqueId - pr.material.uniqueId : tr.uniqueId - pr.uniqueId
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
      dispatch(rr, Lr, tr) {
        void 0 === Lr && (Lr = rr.getMesh()), void 0 === tr && (tr = rr.Ka()), null !== tr && void 0 !== tr && (tr.needAlphaBlendingForMesh(Lr) ? this._transparentSubMeshes.push(rr) : tr.needAlphaTestingForMesh(Lr) ? (tr.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(rr), this._alphaTestSubMeshes.push(rr)) : (tr.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(rr), this._opaqueSubMeshes.push(rr)), Lr._renderingGroup = this, Lr._edgesRenderer && Lr.isEnabled() && Lr.isVisible && Lr._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(Lr._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(rr) {
        this._spriteManagers.push(rr), this._empty = !1
      }
      dispatchParticles(rr) {
        this._particleSystems.push(rr), this._empty = !1
      }
      _renderParticles(rr) {
        if (0 === this._particleSystems.length) return;
        const Lr = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let tr = 0; tr < this._particleSystems.length; tr++) {
          const pr = this._particleSystems.data[tr];
          if (0 === (Lr && Lr.layerMask & pr.layerMask)) continue;
          const sr = pr.emitter;
          sr.position && rr && -1 === rr.indexOf(sr) || this._scene._activeParticles.addCount(pr.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const rr = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let Lr = 0; Lr < this._spriteManagers.length; Lr++) {
          const tr = this._spriteManagers.data[Lr];
          0 !== (rr && rr.layerMask & tr.layerMask) && tr.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    Sr._ZeroVector = sr.r.Zero()
  },
  42925: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr
    });
    var pr = tr(42929);
    class sr {}
    class Kr {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(rr) {
        this._disableDepthPrePass = rr;
        for (const Lr of this._renderingGroups) Lr.disableDepthPrePass = rr
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(rr) {
        rr !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = rr, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const rr of this._scene.meshes)
          if (rr.hY)
            for (const Lr of rr.hY) Lr._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const rr of this._scene.spriteManagers) rr._wasDispatched = !1;
        for (const rr of this._scene.mY) rr._wasDispatched = !1
      }
      constructor(rr) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new sr, this._maintainStateBetweenFrames = !1, this._scene = rr;
        for (let Lr = Kr.MIN_RENDERINGGROUPS; Lr < Kr.MAX_RENDERINGGROUPS; Lr++) this._autoClearDepthStencil[Lr] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(rr) {
        const Lr = rr || 0;
        return this._prepareRenderingGroup(Lr), this._renderingGroups[Lr]
      }
      _clearDepthStencilBuffer() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.zB().clear(null, !1, rr, Lr), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(rr, Lr, tr, pr) {
        let sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Cr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          br = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          kr = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Sr = arguments.length > 8 ? arguments[8] : void 0,
          Rr = arguments.length > 9 ? arguments[9] : void 0;
        const Nr = this._renderingGroupInfo;
        Nr.Se = this._scene, Nr.camera = this._scene.activeCamera, Nr.renderingManager = this;
        const yr = Rr ?? this._scene.spriteManagers;
        if (yr && pr)
          for (let Kr = 0; Kr < yr.length; Kr++) {
            const rr = yr[Kr];
            this.dispatchSprites(rr)
          }
        for (let qr = Kr.MIN_RENDERINGGROUPS; qr < Kr.MAX_RENDERINGGROUPS; qr++) {
          this._depthStencilBufferAlreadyCleaned = qr === Kr.MIN_RENDERINGGROUPS;
          const Rr = this._renderingGroups[qr];
          if (!Rr || Rr._empty) continue;
          const yr = 1 << qr;
          if (Nr.renderingGroupId = qr, this._scene.onBeforeRenderingGroupObservable.notifyObservers(Nr, yr), Kr.AUTOCLEAR) {
            const rr = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(qr) : this._autoClearDepthStencil[qr];
            rr && rr.autoClear && this._clearDepthStencilBuffer(rr.depth, rr.stencil)
          }
          for (let rr = 0, Lr = this._scene._beforeRenderingGroupDrawStage; rr < Lr.length; rr++) {
            Lr[rr].action(qr)
          }
          Rr.render(rr, pr, tr, Lr, sr, Cr, br, kr, Sr);
          for (let rr = 0, Lr = this._scene._afterRenderingGroupDrawStage; rr < Lr.length; rr++) {
            Lr[rr].action(qr)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(Nr, yr)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let rr = Kr.MIN_RENDERINGGROUPS; rr < Kr.MAX_RENDERINGGROUPS; rr++) {
            const Lr = this._renderingGroups[rr];
            Lr && Lr.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let rr = Kr.MIN_RENDERINGGROUPS; rr < Kr.MAX_RENDERINGGROUPS; rr++) {
            const Lr = this._renderingGroups[rr];
            Lr && Lr.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let rr = Kr.MIN_RENDERINGGROUPS; rr < Kr.MAX_RENDERINGGROUPS; rr++) {
          const Lr = this._renderingGroups[rr];
          Lr && Lr.dispose()
        }
      }
      _prepareRenderingGroup(rr) {
        void 0 === this._renderingGroups[rr] && (this._renderingGroups[rr] = new pr.c(rr, this._scene, this._customOpaqueSortCompareFn[rr], this._customAlphaTestSortCompareFn[rr], this._customTransparentSortCompareFn[rr]), this._renderingGroups[rr].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(rr) {
        this.maintainStateBetweenFrames && rr._wasDispatched || (rr._wasDispatched = !0, this.getRenderingGroup(rr.renderingGroupId).dispatchSprites(rr))
      }
      dispatchParticles(rr) {
        this.maintainStateBetweenFrames && rr._wasDispatched || (rr._wasDispatched = !0, this.getRenderingGroup(rr.renderingGroupId).dispatchParticles(rr))
      }
      dispatch(rr, Lr, tr) {
        void 0 === Lr && (Lr = rr.getMesh()), this.maintainStateBetweenFrames && rr._wasDispatched || (rr._wasDispatched = !0, this.getRenderingGroup(Lr.renderingGroupId).dispatch(rr, Lr, tr))
      }
      setRenderingOrder(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[rr] = Lr, this._customAlphaTestSortCompareFn[rr] = tr, this._customTransparentSortCompareFn[rr] = pr, this._renderingGroups[rr]) {
          const Lr = this._renderingGroups[rr];
          Lr.opaqueSortCompareFn = this._customOpaqueSortCompareFn[rr], Lr.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[rr], Lr.transparentSortCompareFn = this._customTransparentSortCompareFn[rr]
        }
      }
      setRenderingAutoClearDepthStencil(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[rr] = {
          autoClear: Lr,
          depth: tr,
          stencil: pr
        }
      }
      getAutoClearDepthStencilSetup(rr) {
        return this._autoClearDepthStencil[rr]
      }
    }
    Kr.MAX_RENDERINGGROUPS = 4, Kr.MIN_RENDERINGGROUPS = 0, Kr.AUTOCLEAR = !0
  },
  42686: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr
    });
    class pr {
      constructor(rr) {
        this._supportBlendParametersPerTarget = rr, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(rr) {
        this.setAlphaBlend(rr)
      }
      setAlphaBlend(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[Lr] !== rr && (rr ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[Lr] = rr, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(rr, Lr, tr, pr) {
        this._blendConstants[0] === rr && this._blendConstants[1] === Lr && this._blendConstants[2] === tr && this._blendConstants[3] === pr || (this._blendConstants[0] = rr, this._blendConstants[1] = Lr, this._blendConstants[2] = tr, this._blendConstants[3] = pr, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(rr, Lr, tr, pr) {
        const sr = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[sr + 0] === rr && this._blendFunctionParameters[sr + 1] === Lr && this._blendFunctionParameters[sr + 2] === tr && this._blendFunctionParameters[sr + 3] === pr || (this._blendFunctionParameters[sr + 0] = rr, this._blendFunctionParameters[sr + 1] = Lr, this._blendFunctionParameters[sr + 2] = tr, this._blendFunctionParameters[sr + 3] = pr, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(rr, Lr) {
        const tr = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[tr + 0] === rr && this._blendEquationParameters[tr + 1] === Lr || (this._blendEquationParameters[tr + 0] = rr, this._blendEquationParameters[tr + 1] = Lr, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== Lr && (this._numTargets = Lr, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== tr && (this._blendDisabledTargetsMask = tr, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (rr.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === Lr || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (Lr > 1 && 0 !== tr && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & tr) ? rr.enable(rr.BLEND) : rr.disable(rr.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (rr.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (rr.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const pr = rr;
        if (this._isAlphaBlendDirty) {
          for (let sr = 0; sr < Lr; sr++) {
            const Lr = sr < this._numTargetEnabled ? sr : 0;
            this._alphaBlend[Lr] && 0 === (tr & 1 << sr) ? pr.enableIndexed(rr.BLEND, sr) : pr.disableIndexed(rr.BLEND, sr)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let rr = 0; rr < Lr; rr++) {
            const Lr = rr < this._numTargetEnabled ? 4 * rr : 0;
            pr.blendFuncSeparateIndexed(rr, this._blendFunctionParameters[Lr + 0], this._blendFunctionParameters[Lr + 1], this._blendFunctionParameters[Lr + 2], this._blendFunctionParameters[Lr + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let rr = 0; rr < Lr; rr++) {
            const Lr = rr < this._numTargetEnabled ? 2 * rr : 0;
            pr.blendEquationSeparateIndexed(rr, this._blendEquationParameters[Lr + 0], this._blendEquationParameters[Lr + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(rr, Lr) {
        let tr = 32774;
        switch (rr) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Lr);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Lr);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, Lr);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, Lr);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, Lr);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, Lr);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, Lr);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, Lr);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, Lr);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, Lr);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Lr);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, Lr);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, Lr);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, Lr);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, Lr);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, Lr);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Lr), tr = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Lr), tr = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, Lr);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, Lr)
        }
        this.setAlphaEquationParameters(tr, tr, Lr)
      }
    }
  },
  42955: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr
    });
    class pr {}
    pr._IsPickingAvailable = !1
  },
  42863: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => bt,
      f: () => Kt
    });
    var pr = tr(42866),
      sr = tr(42678),
      Kr = tr(42683),
      Cr = tr(39312),
      br = tr(42879);
    class kr {
      constructor() {
        this._count = 0, this._data = {}
      }
      gJ(rr) {
        this.clear(), rr.forEach(((rr, Lr) => this.add(rr, Lr)))
      }
      get(rr) {
        const Lr = this._data[rr];
        if (void 0 !== Lr) return Lr
      }
      getOrAddWithFactory(rr, Lr) {
        let tr = this.get(rr);
        return void 0 !== tr || (tr = Lr(rr), tr && this.add(rr, tr)), tr
      }
      getOrAdd(rr, Lr) {
        const tr = this.get(rr);
        return void 0 !== tr ? tr : (this.add(rr, Lr), Lr)
      }
      contains(rr) {
        return void 0 !== this._data[rr]
      }
      add(rr, Lr) {
        return void 0 === this._data[rr] && (this._data[rr] = Lr, ++this._count, !0)
      }
      set(rr, Lr) {
        return void 0 !== this._data[rr] && (this._data[rr] = Lr, !0)
      }
      getAndRemove(rr) {
        const Lr = this.get(rr);
        return void 0 !== Lr ? (delete this._data[rr], --this._count, Lr) : null
      }
      remove(rr) {
        return !!this.contains(rr) && (delete this._data[rr], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(rr) {
        for (const Lr in this._data) {
          rr(Lr, this._data[Lr])
        }
      }
      first(rr) {
        for (const Lr in this._data) {
          const tr = rr(Lr, this._data[Lr]);
          if (tr) return tr
        }
        return null
      }
    }
    var Sr = tr(42800),
      Rr = tr(39282),
      Nr = tr(42884),
      yr = tr(42901),
      qr = tr(42903);
    class Br {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        this.source = rr, this.pointerX = Lr, this.pointerY = tr, this.meshUnderPointer = pr, this.sourceEvent = sr, this.additionalData = Kr
      }
      static CreateNew(rr, Lr, tr) {
        const pr = rr.rM();
        return new Br(rr, pr.pointerX, pr.pointerY, pr.meshUnderPointer || rr, Lr, tr)
      }
      static CreateNewFromSprite(rr, Lr, tr, pr) {
        return new Br(rr, Lr.pointerX, Lr.pointerY, Lr.meshUnderPointer, tr, pr)
      }
      static CreateNewFromScene(rr, Lr) {
        return new Br(null, rr.pointerX, rr.pointerY, rr.meshUnderPointer, Lr)
      }
      static CreateNewFromPrimitive(rr, Lr, tr, pr) {
        return new Br(rr, Lr.x, Lr.y, null, tr, pr)
      }
    }
    var ar = tr(42913),
      er = tr(42916),
      Zr = tr(42925),
      vr = tr(42935),
      wr = tr(42648),
      xr = tr(39303),
      jr = tr(42666),
      gr = tr(42940);
    class cr {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const rr in cr.Triggers)
          if (Object.prototype.hasOwnProperty.call(cr.Triggers, rr)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const rr in cr.Triggers)
          if (Object.prototype.hasOwnProperty.call(cr.Triggers, rr)) {
            const Lr = parseInt(rr);
            if (Lr >= 1 && Lr <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(rr) {
        for (const Lr in cr.Triggers)
          if (Object.prototype.hasOwnProperty.call(cr.Triggers, Lr)) {
            if (parseInt(Lr) === rr) return !0
          } return !1
      }
    }
    cr.Triggers = {};
    var lr, fr, ur, Hr, Er, Yr, Fr, ir = tr(42942);
    ! function(rr) {
      rr[rr.Generic = 0] = "Generic", rr[rr.Keyboard = 1] = "Keyboard", rr[rr.Mouse = 2] = "Mouse", rr[rr.Touch = 3] = "Touch", rr[rr.DualShock = 4] = "DualShock", rr[rr.Xbox = 5] = "Xbox", rr[rr.Switch = 6] = "Switch", rr[rr.DualSense = 7] = "DualSense"
    }(lr || (lr = {})),
    function(rr) {
      rr[rr.Horizontal = 0] = "Horizontal", rr[rr.Vertical = 1] = "Vertical", rr[rr.LeftClick = 2] = "LeftClick", rr[rr.MiddleClick = 3] = "MiddleClick", rr[rr.RightClick = 4] = "RightClick", rr[rr.BrowserBack = 5] = "BrowserBack", rr[rr.BrowserForward = 6] = "BrowserForward", rr[rr.MouseWheelX = 7] = "MouseWheelX", rr[rr.MouseWheelY = 8] = "MouseWheelY", rr[rr.MouseWheelZ = 9] = "MouseWheelZ", rr[rr.Move = 12] = "Move"
    }(fr || (fr = {})),
    function(rr) {
      rr[rr.Horizontal = 0] = "Horizontal", rr[rr.Vertical = 1] = "Vertical", rr[rr.LeftClick = 2] = "LeftClick", rr[rr.MiddleClick = 3] = "MiddleClick", rr[rr.RightClick = 4] = "RightClick", rr[rr.BrowserBack = 5] = "BrowserBack", rr[rr.BrowserForward = 6] = "BrowserForward", rr[rr.MouseWheelX = 7] = "MouseWheelX", rr[rr.MouseWheelY = 8] = "MouseWheelY", rr[rr.MouseWheelZ = 9] = "MouseWheelZ", rr[rr.DeltaHorizontal = 10] = "DeltaHorizontal", rr[rr.DeltaVertical = 11] = "DeltaVertical"
    }(ur || (ur = {})),
    function(rr) {
      rr[rr.Cross = 0] = "Cross", rr[rr.Circle = 1] = "Circle", rr[rr.Square = 2] = "Square", rr[rr.Triangle = 3] = "Triangle", rr[rr.L1 = 4] = "L1", rr[rr.R1 = 5] = "R1", rr[rr.L2 = 6] = "L2", rr[rr.R2 = 7] = "R2", rr[rr.Share = 8] = "Share", rr[rr.Options = 9] = "Options", rr[rr.L3 = 10] = "L3", rr[rr.R3 = 11] = "R3", rr[rr.DPadUp = 12] = "DPadUp", rr[rr.DPadDown = 13] = "DPadDown", rr[rr.DPadLeft = 14] = "DPadLeft", rr[rr.DPadRight = 15] = "DPadRight", rr[rr.Home = 16] = "Home", rr[rr.TouchPad = 17] = "TouchPad", rr[rr.LStickXAxis = 18] = "LStickXAxis", rr[rr.LStickYAxis = 19] = "LStickYAxis", rr[rr.RStickXAxis = 20] = "RStickXAxis", rr[rr.RStickYAxis = 21] = "RStickYAxis"
    }(Hr || (Hr = {})),
    function(rr) {
      rr[rr.Cross = 0] = "Cross", rr[rr.Circle = 1] = "Circle", rr[rr.Square = 2] = "Square", rr[rr.Triangle = 3] = "Triangle", rr[rr.L1 = 4] = "L1", rr[rr.R1 = 5] = "R1", rr[rr.L2 = 6] = "L2", rr[rr.R2 = 7] = "R2", rr[rr.Create = 8] = "Create", rr[rr.Options = 9] = "Options", rr[rr.L3 = 10] = "L3", rr[rr.R3 = 11] = "R3", rr[rr.DPadUp = 12] = "DPadUp", rr[rr.DPadDown = 13] = "DPadDown", rr[rr.DPadLeft = 14] = "DPadLeft", rr[rr.DPadRight = 15] = "DPadRight", rr[rr.Home = 16] = "Home", rr[rr.TouchPad = 17] = "TouchPad", rr[rr.LStickXAxis = 18] = "LStickXAxis", rr[rr.LStickYAxis = 19] = "LStickYAxis", rr[rr.RStickXAxis = 20] = "RStickXAxis", rr[rr.RStickYAxis = 21] = "RStickYAxis"
    }(Er || (Er = {})),
    function(rr) {
      rr[rr.A = 0] = "A", rr[rr.B = 1] = "B", rr[rr.X = 2] = "X", rr[rr.Y = 3] = "Y", rr[rr.LB = 4] = "LB", rr[rr.RB = 5] = "RB", rr[rr.LT = 6] = "LT", rr[rr.RT = 7] = "RT", rr[rr.Back = 8] = "Back", rr[rr.Start = 9] = "Start", rr[rr.LS = 10] = "LS", rr[rr.RS = 11] = "RS", rr[rr.DPadUp = 12] = "DPadUp", rr[rr.DPadDown = 13] = "DPadDown", rr[rr.DPadLeft = 14] = "DPadLeft", rr[rr.DPadRight = 15] = "DPadRight", rr[rr.Home = 16] = "Home", rr[rr.LStickXAxis = 17] = "LStickXAxis", rr[rr.LStickYAxis = 18] = "LStickYAxis", rr[rr.RStickXAxis = 19] = "RStickXAxis", rr[rr.RStickYAxis = 20] = "RStickYAxis"
    }(Yr || (Yr = {})),
    function(rr) {
      rr[rr.B = 0] = "B", rr[rr.A = 1] = "A", rr[rr.Y = 2] = "Y", rr[rr.X = 3] = "X", rr[rr.L = 4] = "L", rr[rr.R = 5] = "R", rr[rr.ZL = 6] = "ZL", rr[rr.ZR = 7] = "ZR", rr[rr.Minus = 8] = "Minus", rr[rr.Plus = 9] = "Plus", rr[rr.LS = 10] = "LS", rr[rr.RS = 11] = "RS", rr[rr.DPadUp = 12] = "DPadUp", rr[rr.DPadDown = 13] = "DPadDown", rr[rr.DPadLeft = 14] = "DPadLeft", rr[rr.DPadRight = 15] = "DPadRight", rr[rr.Home = 16] = "Home", rr[rr.Capture = 17] = "Capture", rr[rr.LStickXAxis = 18] = "LStickXAxis", rr[rr.LStickYAxis = 19] = "LStickYAxis", rr[rr.RStickXAxis = 20] = "RStickXAxis", rr[rr.RStickYAxis = 21] = "RStickYAxis"
    }(Fr || (Fr = {}));
    var nr = tr(42949);
    class Dr {
      static CreateDeviceEvent(rr, Lr, tr, pr, sr, Kr, Cr) {
        switch (rr) {
          case lr.Keyboard:
            return this._CreateKeyboardEvent(tr, pr, sr, Kr);
          case lr.Mouse:
            if (tr === fr.MouseWheelX || tr === fr.MouseWheelY || tr === fr.MouseWheelZ) return this._CreateWheelEvent(rr, Lr, tr, pr, sr, Kr);
          case lr.Touch:
            return this._CreatePointerEvent(rr, Lr, tr, pr, sr, Kr, Cr);
          default:
            throw `Unable to generate event for device ${lr[rr]}`
        }
      }
      static _CreatePointerEvent(rr, Lr, tr, pr, sr, Kr, Cr) {
        const br = this._CreateMouseEvent(rr, Lr, tr, pr, sr, Kr);
        rr === lr.Mouse ? (br.deviceType = lr.Mouse, br.pointerId = 1, br.pointerType = "mouse") : (br.deviceType = lr.Touch, br.pointerId = Cr ?? Lr, br.pointerType = "touch");
        let kr = 0;
        return kr += sr.pollInput(rr, Lr, fr.LeftClick), kr += 2 * sr.pollInput(rr, Lr, fr.RightClick), kr += 4 * sr.pollInput(rr, Lr, fr.MiddleClick), br.buttons = kr, tr === fr.Move ? br.type = "pointermove" : tr >= fr.LeftClick && tr <= fr.RightClick && (br.type = 1 === pr ? "pointerdown" : "pointerup", br.button = tr - 2), br
      }
      static _CreateWheelEvent(rr, Lr, tr, pr, sr, Kr) {
        const Cr = this._CreateMouseEvent(rr, Lr, tr, pr, sr, Kr);
        switch (Cr.pointerId = 1, Cr.type = "wheel", Cr.deltaMode = nr.e.DOM_DELTA_PIXEL, Cr.deltaX = 0, Cr.deltaY = 0, Cr.deltaZ = 0, tr) {
          case fr.MouseWheelX:
            Cr.deltaX = pr;
            break;
          case fr.MouseWheelY:
            Cr.deltaY = pr;
            break;
          case fr.MouseWheelZ:
            Cr.deltaZ = pr
        }
        return Cr
      }
      static _CreateMouseEvent(rr, Lr, tr, pr, sr, Kr) {
        const Cr = this._CreateEvent(Kr),
          br = sr.pollInput(rr, Lr, fr.Horizontal),
          kr = sr.pollInput(rr, Lr, fr.Vertical);
        return Kr ? (Cr.movementX = 0, Cr.movementY = 0, Cr.offsetX = Cr.movementX - Kr.getBoundingClientRect().x, Cr.offsetY = Cr.movementY - Kr.getBoundingClientRect().y) : (Cr.movementX = sr.pollInput(rr, Lr, 10), Cr.movementY = sr.pollInput(rr, Lr, 11), Cr.offsetX = 0, Cr.offsetY = 0), this._CheckNonCharacterKeys(Cr, sr), Cr.clientX = br, Cr.clientY = kr, Cr.x = br, Cr.y = kr, Cr.deviceType = rr, Cr.deviceSlot = Lr, Cr.inputIndex = tr, Cr
      }
      static _CreateKeyboardEvent(rr, Lr, tr, pr) {
        const sr = this._CreateEvent(pr);
        return this._CheckNonCharacterKeys(sr, tr), sr.deviceType = lr.Keyboard, sr.deviceSlot = 0, sr.inputIndex = rr, sr.type = 1 === Lr ? "keydown" : "keyup", sr.key = String.fromCharCode(rr), sr.keyCode = rr, sr
      }
      static _CheckNonCharacterKeys(rr, Lr) {
        const tr = Lr.isDeviceAvailable(lr.Keyboard),
          pr = tr && 1 === Lr.pollInput(lr.Keyboard, 0, 18),
          sr = tr && 1 === Lr.pollInput(lr.Keyboard, 0, 17),
          Kr = tr && (1 === Lr.pollInput(lr.Keyboard, 0, 91) || 1 === Lr.pollInput(lr.Keyboard, 0, 92) || 1 === Lr.pollInput(lr.Keyboard, 0, 93)),
          Cr = tr && 1 === Lr.pollInput(lr.Keyboard, 0, 16);
        rr.altKey = pr, rr.ctrlKey = sr, rr.metaKey = Kr, rr.shiftKey = Cr
      }
      static _CreateEvent(rr) {
        const Lr = {
          preventDefault: () => {}
        };
        return Lr.target = rr, Lr
      }
    }
    class Tr {
      constructor(rr, Lr, tr) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(rr, Lr, ((rr, Lr, pr, sr) => {
          const Kr = Dr.CreateDeviceEvent(rr, Lr, pr, sr, this);
          tr(rr, Lr, Kr)
        })) : this._createDummyNativeInput()
      }
      pollInput(rr, Lr, tr) {
        return this._nativeInput.pollInput(rr, Lr, tr)
      }
      isDeviceAvailable(rr) {
        return rr === lr.Mouse || rr === lr.Touch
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
    const Jr = Object.keys(fr).length / 2;
    class Wr {
      constructor(rr, Lr, tr, sr) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = pr.j.IsSafari(), this._usingMacOs = (0, wr.j)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = rr => {}, this._keyboardUpEvent = rr => {}, this._keyboardBlurEvent = rr => {}, this._pointerMoveEvent = rr => {}, this._pointerDownEvent = rr => {}, this._pointerUpEvent = rr => {}, this._pointerCancelEvent = rr => {}, this._pointerCancelTouch = rr => {}, this._pointerLeaveEvent = rr => {}, this._pointerWheelEvent = rr => {}, this._pointerBlurEvent = rr => {}, this._pointerMacOsChromeOutEvent = rr => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, wr.j)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, wr.j)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = rr => {}, this._gamepadDisconnectedEvent = rr => {}, this._eventPrefix = pr.j.GetPointerPrefix(rr), this._engine = rr, this._onDeviceConnected = Lr, this._onDeviceDisconnected = tr, this._onInputChanged = sr, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(rr, Lr, tr) {
        const sr = this._inputs[rr][Lr];
        if (!sr) throw `Unable to find device ${lr[rr]}`;
        rr >= lr.DualShock && rr <= lr.DualSense && this._updateDevice(rr, Lr, tr);
        const Kr = sr[tr];
        if (void 0 === Kr) throw `Unable to find input ${tr} for device ${lr[rr]} in slot ${Lr}`;
        return tr === fr.Move && pr.j.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Kr
      }
      isDeviceAvailable(rr) {
        return void 0 !== this._inputs[rr]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const rr = this?._engine.getInputElement();
        if (rr && (!this._eventsAttached || this._elementToAttachTo !== rr)) {
          if (this._disableEvents(), this._inputs)
            for (const rr of this._inputs)
              if (rr)
                for (const Lr in rr) {
                  const tr = rr[+Lr];
                  if (tr)
                    for (let rr = 0; rr < tr.length; rr++) tr[rr] = 0
                }
          this._elementToAttachTo = rr, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const rr = navigator.getGamepads();
          for (const Lr of rr) Lr && this._addGamePad(Lr)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(lr.Mouse, 0, 0, 0)
      }
      _addGamePad(rr) {
        const Lr = this._getGamepadDeviceType(rr.id),
          tr = rr.index;
        this._gamepads = this._gamepads || new Array(rr.index + 1), this._registerDevice(Lr, tr, rr.buttons.length + rr.axes.length), this._gamepads[tr] = Lr
      }
      _addPointerDevice(rr, Lr, tr, pr) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(rr, Lr, Jr);
        const sr = this._inputs[rr][Lr];
        sr[0] = tr, sr[1] = pr
      }
      _registerDevice(rr, Lr, tr) {
        if (void 0 === Lr) throw `Unable to register device ${lr[rr]} to undefined slot.`;
        if (this._inputs[rr] || (this._inputs[rr] = {}), !this._inputs[rr][Lr]) {
          const pr = new Array(tr);
          pr.fill(0), this._inputs[rr][Lr] = pr, this._onDeviceConnected(rr, Lr)
        }
      }
      _unregisterDevice(rr, Lr) {
        this._inputs[rr][Lr] && (delete this._inputs[rr][Lr], this._onDeviceDisconnected(rr, Lr))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = rr => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(lr.Keyboard, 0, 255));
          const Lr = this._inputs[lr.Keyboard][0];
          if (Lr) {
            Lr[rr.keyCode] = 1;
            const tr = rr;
            tr.inputIndex = rr.keyCode, this._usingMacOs && rr.metaKey && "Meta" !== rr.key && (this._metaKeys.includes(rr.keyCode) || this._metaKeys.push(rr.keyCode)), this._onInputChanged(lr.Keyboard, 0, tr)
          }
        }, this._keyboardUpEvent = rr => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(lr.Keyboard, 0, 255));
          const Lr = this._inputs[lr.Keyboard][0];
          if (Lr) {
            Lr[rr.keyCode] = 0;
            const tr = rr;
            if (tr.inputIndex = rr.keyCode, this._usingMacOs && "Meta" === rr.key && this._metaKeys.length > 0) {
              for (const rr of this._metaKeys) {
                const tr = Dr.CreateDeviceEvent(lr.Keyboard, 0, rr, 0, this, this._elementToAttachTo);
                Lr[rr] = 0, this._onInputChanged(lr.Keyboard, 0, tr)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(lr.Keyboard, 0, tr)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const rr = this._inputs[lr.Keyboard][0];
            for (let Lr = 0; Lr < rr.length; Lr++)
              if (0 !== rr[Lr]) {
                rr[Lr] = 0;
                const tr = Dr.CreateDeviceEvent(lr.Keyboard, 0, Lr, 0, this, this._elementToAttachTo);
                this._onInputChanged(lr.Keyboard, 0, tr)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, wr.j)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let pr = 0; pr < this._maxTouchPoints; pr++) this._activeTouchIds[pr] = -1;
        this._pointerMoveEvent = rr => {
          const Lr = this._getPointerType(rr);
          let tr = Lr === lr.Mouse ? 0 : this._activeTouchIds.indexOf(rr.pointerId);
          if (Lr === lr.Touch && -1 === tr) {
            if (0 === rr.buttons) return;
            const sr = this._activeTouchIds.indexOf(-1);
            if (!(sr >= 0)) return void pr.j.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            tr = sr, this._activeTouchIds[sr] = rr.pointerId, this._onDeviceConnected(Lr, tr)
          }
          this._inputs[Lr] || (this._inputs[Lr] = {}), this._inputs[Lr][tr] || this._addPointerDevice(Lr, tr, rr.clientX, rr.clientY);
          const sr = this._inputs[Lr][tr];
          if (sr) {
            const pr = rr;
            pr.inputIndex = fr.Move, sr[fr.Horizontal] = rr.clientX, sr[fr.Vertical] = rr.clientY, Lr === lr.Touch && 0 === sr[fr.LeftClick] && (sr[fr.LeftClick] = 1), void 0 === rr.pointerId && (rr.pointerId = this._mouseId), this._onInputChanged(Lr, tr, pr), this._usingSafari || -1 === rr.button || (pr.inputIndex = rr.button + 2, sr[rr.button + 2] = sr[rr.button + 2] ? 0 : 1, this._onInputChanged(Lr, tr, pr))
          }
        }, this._pointerDownEvent = rr => {
          const Lr = this._getPointerType(rr);
          let tr = Lr === lr.Mouse ? 0 : rr.pointerId;
          if (Lr === lr.Touch) {
            let Lr = this._activeTouchIds.indexOf(rr.pointerId);
            if (-1 === Lr && (Lr = this._activeTouchIds.indexOf(-1)), !(Lr >= 0)) return void pr.j.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            tr = Lr, this._activeTouchIds[Lr] = rr.pointerId
          }
          this._inputs[Lr] || (this._inputs[Lr] = {}), this._inputs[Lr][tr] ? Lr === lr.Touch && this._onDeviceConnected(Lr, tr) : this._addPointerDevice(Lr, tr, rr.clientX, rr.clientY);
          const sr = this._inputs[Lr][tr];
          if (sr) {
            const pr = sr[fr.Horizontal],
              Cr = sr[fr.Vertical];
            if (Lr === lr.Mouse) {
              if (void 0 === rr.pointerId && (rr.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (Kr) {}
            } else if (rr.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(rr.pointerId)
            } catch (Kr) {}
            sr[fr.Horizontal] = rr.clientX, sr[fr.Vertical] = rr.clientY, sr[rr.button + 2] = 1;
            const br = rr;
            br.inputIndex = rr.button + 2, this._onInputChanged(Lr, tr, br), pr === rr.clientX && Cr === rr.clientY || (br.inputIndex = fr.Move, this._onInputChanged(Lr, tr, br))
          }
        }, this._pointerUpEvent = rr => {
          const Lr = this._getPointerType(rr),
            tr = Lr === lr.Mouse ? 0 : this._activeTouchIds.indexOf(rr.pointerId);
          if (Lr === lr.Touch) {
            if (-1 === tr) return;
            this._activeTouchIds[tr] = -1
          }
          const pr = this._inputs[Lr]?.[tr];
          let sr = rr.button,
            Kr = pr && 0 !== pr[sr + 2];
          if (!Kr && this._isUsingFirefox && this._usingMacOs && pr && (sr = 2 === sr ? 0 : 2, Kr = 0 !== pr[sr + 2]), Kr) {
            const Kr = pr[fr.Horizontal],
              Cr = pr[fr.Vertical];
            pr[fr.Horizontal] = rr.clientX, pr[fr.Vertical] = rr.clientY, pr[sr + 2] = 0;
            const br = rr;
            void 0 === rr.pointerId && (rr.pointerId = this._mouseId), Kr === rr.clientX && Cr === rr.clientY || (br.inputIndex = fr.Move, this._onInputChanged(Lr, tr, br)), br.inputIndex = sr + 2, Lr === lr.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : rr.pointerId && this._elementToAttachTo.hasPointerCapture?.(rr.pointerId) && this._elementToAttachTo.releasePointerCapture(rr.pointerId), this._onInputChanged(Lr, tr, br), Lr === lr.Touch && this._onDeviceDisconnected(Lr, tr)
          }
        }, this._pointerCancelTouch = rr => {
          const Lr = this._activeTouchIds.indexOf(rr);
          if (-1 === Lr) return;
          this._elementToAttachTo.hasPointerCapture?.(rr) && this._elementToAttachTo.releasePointerCapture(rr), this._inputs[lr.Touch][Lr][fr.LeftClick] = 0;
          const tr = Dr.CreateDeviceEvent(lr.Touch, Lr, fr.LeftClick, 0, this, this._elementToAttachTo, rr);
          this._onInputChanged(lr.Touch, Lr, tr), this._activeTouchIds[Lr] = -1, this._onDeviceDisconnected(lr.Touch, Lr)
        }, this._pointerCancelEvent = rr => {
          if ("mouse" === rr.pointerType) {
            const rr = this._inputs[lr.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Lr = fr.LeftClick; Lr <= fr.BrowserForward; Lr++)
              if (1 === rr[Lr]) {
                rr[Lr] = 0;
                const tr = Dr.CreateDeviceEvent(lr.Mouse, 0, Lr, 0, this, this._elementToAttachTo);
                this._onInputChanged(lr.Mouse, 0, tr)
              }
          } else this._pointerCancelTouch(rr.pointerId)
        }, this._pointerLeaveEvent = rr => {
          "pen" === rr.pointerType && this._pointerCancelTouch(rr.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let rr = !1;
        const Lr = function() {};
        try {
          const tr = Object.defineProperty({}, "passive", {
            get: function() {
              rr = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", Lr, tr), this._elementToAttachTo.removeEventListener("test", Lr, tr)
        } catch (tr) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(lr.Mouse)) {
            const rr = this._inputs[lr.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Lr = fr.LeftClick; Lr <= fr.BrowserForward; Lr++)
              if (1 === rr[Lr]) {
                rr[Lr] = 0;
                const tr = Dr.CreateDeviceEvent(lr.Mouse, 0, Lr, 0, this, this._elementToAttachTo);
                this._onInputChanged(lr.Mouse, 0, tr)
              }
          }
          if (this.isDeviceAvailable(lr.Touch)) {
            const rr = this._inputs[lr.Touch];
            for (let Lr = 0; Lr < this._activeTouchIds.length; Lr++) {
              const tr = this._activeTouchIds[Lr];
              if (this._elementToAttachTo.hasPointerCapture?.(tr) && this._elementToAttachTo.releasePointerCapture(tr), -1 !== tr && 1 === rr[Lr]?.[fr.LeftClick]) {
                rr[Lr][fr.LeftClick] = 0;
                const pr = Dr.CreateDeviceEvent(lr.Touch, Lr, fr.LeftClick, 0, this, this._elementToAttachTo, tr);
                this._onInputChanged(lr.Touch, Lr, pr), this._activeTouchIds[Lr] = -1, this._onDeviceDisconnected(lr.Touch, Lr)
              }
            }
          }
        }, this._pointerWheelEvent = rr => {
          const Lr = lr.Mouse;
          this._inputs[Lr] || (this._inputs[Lr] = []), this._inputs[Lr][0] || (this._pointerActive = !0, this._registerDevice(Lr, 0, Jr));
          const tr = this._inputs[Lr][0];
          if (tr) {
            tr[fr.MouseWheelX] = rr.deltaX || 0, tr[fr.MouseWheelY] = rr.deltaY || rr.wheelDelta || 0, tr[fr.MouseWheelZ] = rr.deltaZ || 0;
            const pr = rr;
            void 0 === rr.pointerId && (rr.pointerId = this._mouseId), 0 !== tr[fr.MouseWheelX] && (pr.inputIndex = fr.MouseWheelX, this._onInputChanged(Lr, 0, pr)), 0 !== tr[fr.MouseWheelY] && (pr.inputIndex = fr.MouseWheelY, this._onInputChanged(Lr, 0, pr)), 0 !== tr[fr.MouseWheelZ] && (pr.inputIndex = fr.MouseWheelZ, this._onInputChanged(Lr, 0, pr))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = rr => {
          rr.buttons > 1 && this._pointerCancelEvent(rr)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!rr && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(lr.Mouse)) {
            const rr = this._inputs[lr.Mouse][0];
            rr[fr.MouseWheelX] = 0, rr[fr.MouseWheelY] = 0, rr[fr.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = rr => {
          this._addGamePad(rr.gamepad)
        }, this._gamepadDisconnectedEvent = rr => {
          if (this._gamepads) {
            const Lr = this._getGamepadDeviceType(rr.gamepad.id),
              tr = rr.gamepad.index;
            this._unregisterDevice(Lr, tr), delete this._gamepads[tr]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(rr, Lr, tr) {
        const pr = navigator.getGamepads()[Lr];
        if (pr && rr === this._gamepads[Lr]) {
          const sr = this._inputs[rr][Lr];
          tr >= pr.buttons.length ? sr[tr] = pr.axes[tr - pr.buttons.length].valueOf() : sr[tr] = pr.buttons[tr].value
        }
      }
      _getGamepadDeviceType(rr) {
        return -1 !== rr.indexOf("054c") ? -1 !== rr.indexOf("0ce6") ? lr.DualSense : lr.DualShock : -1 !== rr.indexOf("Xbox One") || -1 !== rr.search("Xbox 360") || -1 !== rr.search("xinput") || -1 !== rr.indexOf("045e") && -1 === rr.indexOf("Surface Dock") ? lr.Xbox : -1 !== rr.indexOf("057e") ? lr.Switch : lr.Generic
      }
      _getPointerType(rr) {
        let Lr = lr.Mouse;
        return ("touch" === rr.pointerType || "pen" === rr.pointerType || rr.touches) && (Lr = lr.Touch), Lr
      }
    }
    class Pr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = Lr, this.deviceSlot = tr, this.onInputChangedObservable = new Cr.c, this._deviceInputSystem = rr
      }
      getInput(rr) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, rr)
      }
    }
    class or {
      constructor(rr) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = rr => {
          for (let Lr = 0; Lr < this._devices.length; Lr++) {
            const tr = this._devices[Lr];
            for (const pr in tr) {
              const tr = +pr;
              rr._addDevice(new Pr(this._deviceInputSystem, Lr, tr))
            }
          }
          this._registeredManagers.push(rr)
        }, this.unregisterManager = rr => {
          const Lr = this._registeredManagers.indexOf(rr);
          Lr > -1 && this._registeredManagers.splice(Lr, 1)
        };
        const Lr = Object.keys(lr).length / 2;
        this._devices = new Array(Lr);
        const tr = (rr, Lr) => {
            this._devices[rr] || (this._devices[rr] = new Array), this._devices[rr][Lr] || (this._devices[rr][Lr] = Lr);
            for (const tr of this._registeredManagers) {
              const pr = new Pr(this._deviceInputSystem, rr, Lr);
              tr._addDevice(pr)
            }
          },
          pr = (rr, Lr) => {
            this._devices[rr]?.[Lr] && delete this._devices[rr][Lr];
            for (const tr of this._registeredManagers) tr._removeDevice(rr, Lr)
          },
          sr = (rr, Lr, tr) => {
            if (tr)
              for (const pr of this._registeredManagers) pr._onInputChanged(rr, Lr, tr)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new Tr(tr, pr, sr) : this._deviceInputSystem = new Wr(rr, tr, pr, sr)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class Or {
      getDeviceSource(rr, Lr) {
        if (void 0 === Lr) {
          if (void 0 === this._firstDevice[rr]) return null;
          Lr = this._firstDevice[rr]
        }
        return this._devices[rr] && void 0 !== this._devices[rr][Lr] ? this._devices[rr][Lr] : null
      }
      getDeviceSources(rr) {
        return this._devices[rr] ? this._devices[rr].filter((rr => !!rr)) : []
      }
      constructor(rr) {
        const Lr = Object.keys(lr).length / 2;
        this._devices = new Array(Lr), this._firstDevice = new Array(Lr), this._engine = rr, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new or(rr)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Cr.c((rr => {
          for (const Lr of this._devices)
            if (Lr)
              for (const tr of Lr) tr && this.onDeviceConnectedObservable.notifyObserver(rr, tr)
        })), this.onDeviceDisconnectedObservable = new Cr.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = rr.pM.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.pM.remove(this._onDisposeObserver)
      }
      _addDevice(rr) {
        this._devices[rr.deviceType] || (this._devices[rr.deviceType] = []), this._devices[rr.deviceType][rr.deviceSlot] || (this._devices[rr.deviceType][rr.deviceSlot] = rr, this._updateFirstDevices(rr.deviceType)), this.onDeviceConnectedObservable.notifyObservers(rr)
      }
      _removeDevice(rr, Lr) {
        const tr = this._devices[rr]?.[Lr];
        this.onDeviceDisconnectedObservable.notifyObservers(tr), this._devices[rr]?.[Lr] && delete this._devices[rr][Lr], this._updateFirstDevices(rr)
      }
      _onInputChanged(rr, Lr, tr) {
        this._devices[rr]?.[Lr]?.onInputChangedObservable.notifyObservers(tr)
      }
      _updateFirstDevices(rr) {
        switch (rr) {
          case lr.Keyboard:
          case lr.Mouse:
            this._firstDevice[rr] = 0;
            break;
          case lr.Touch:
          case lr.DualSense:
          case lr.DualShock:
          case lr.Xbox:
          case lr.Switch:
          case lr.Generic: {
            delete this._firstDevice[rr];
            const Lr = this._devices[rr];
            if (Lr)
              for (let tr = 0; tr < Lr.length; tr++)
                if (Lr[tr]) {
                  this._firstDevice[rr] = tr;
                  break
                } break
          }
        }
      }
    }
    var Ar = tr(42955);
    class dr {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get Eb() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(rr) {
        this._singleClick = rr
      }
      set Eb(rr) {
        this._doubleClick = rr
      }
      set hasSwiped(rr) {
        this._hasSwiped = rr
      }
      set ignore(rr) {
        this._ignore = rr
      }
    }
    class Ir {
      constructor(rr) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new Rr.n(0, 0), this._previousStartingPointerPosition = new Rr.n(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = rr || xr.c.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(rr) {
        return this._meshUnderPointerId[rr] || null
      }
      get unTranslatedPointer() {
        return new Rr.n(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(rr) {
        this._pointerX = rr
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(rr) {
        this._pointerY = rr
      }
      _updatePointerPosition(rr) {
        const Lr = this._scene.zB().getInputElementClientRect();
        Lr && (this._pointerX = rr.clientX - Lr.left, this._pointerY = rr.clientY - Lr.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(rr, Lr) {
        const tr = this._scene,
          pr = tr.zB(),
          sr = pr.getInputElement();
        sr && (sr.tabIndex = pr.canvasTabIndex, tr.doNotHandleCursors || (sr.style.cursor = tr.defaultCursor)), this._setCursorAndPointerOverMesh(rr, Lr, tr);
        for (const br of tr._pointerMoveStage) {
          rr = rr || this._pickMove(Lr);
          const tr = !!rr?.pickedMesh;
          rr = br.action(this._unTranslatedPointerX, this._unTranslatedPointerY, rr, tr, sr)
        }
        const Kr = Lr.inputIndex >= fr.MouseWheelX && Lr.inputIndex <= fr.MouseWheelZ ? gr.e.POINTERWHEEL : gr.e.POINTERMOVE;
        let Cr;
        tr.onPointerMove && (rr = rr || this._pickMove(Lr), tr.onPointerMove(Lr, rr, Kr)), rr ? (Cr = new gr.h(Kr, Lr, rr), this._setRayOnPointerInfo(rr, Lr)) : (Cr = new gr.h(Kr, Lr, null, this), this._movePointerInfo = Cr), tr.onPointerObservable.hasObservers() && tr.onPointerObservable.notifyObservers(Cr, Kr)
      }
      _setRayOnPointerInfo(rr, Lr) {
        const tr = this._scene;
        rr && Ar.c._IsPickingAvailable && (rr.ray || (rr.ray = tr.createPickingRay(Lr.offsetX, Lr.offsetY, Rr.c.Identity(), tr.activeCamera)))
      }
      _addCameraPointerObserver(rr, Lr) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(rr, Lr)
      }
      _removeCameraPointerObserver(rr) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(rr)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(rr, Lr, tr) {
        const pr = this._scene,
          sr = new gr.g(tr, Lr, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return rr && (sr.originalPickingInfo = rr, sr.ray = rr.ray, "xr-near" === Lr.pointerType && rr.originMesh && (sr.nearInteractionPickingInfo = rr)), pr.onPrePointerObservable.notifyObservers(sr, tr), !!sr.skipOnPointerObservable
      }
      _pickMove(rr) {
        const Lr = this._scene,
          tr = Lr.iq(this._unTranslatedPointerX, this._unTranslatedPointerY, Lr.pointerMovePredicate, Lr.pointerMoveFastCheck, Lr.cameraToUseForPointers, Lr.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(tr, rr, Lr), tr
      }
      _updateMeshUnderPointer() {
        const rr = this._scene;
        if (!rr.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || rr.skipPointerMovePicking || !rr.cameraToUseForPointers && !rr.activeCamera) return;
        this._ensurePointerMovePredicate();
        const Lr = this._pointerX,
          tr = this._pointerY,
          pr = this._unTranslatedPointerX,
          sr = this._unTranslatedPointerY;
        for (const Kr of this._latestPointerMoveEvents.values()) this._pointerX = Kr.pointerX, this._pointerY = Kr.pointerY, this._unTranslatedPointerX = Kr.unTranslatedPointerX, this._unTranslatedPointerY = Kr.unTranslatedPointerY, this._pickMove(Kr.event);
        this._pointerX = Lr, this._pointerY = tr, this._unTranslatedPointerX = pr, this._unTranslatedPointerY = sr
      }
      _ensurePointerMovePredicate() {
        const rr = this._scene;
        rr.pointerMovePredicate || (rr.pointerMovePredicate = Lr => (Lr._isPointerMovePickable ?? Lr.ye) && Lr.isVisible && Lr.isReady() && Lr.isEnabled() && (Lr.enablePointerMoveEvents || rr.constantlyUpdateMeshUnderPointer || null !== Lr._getActionManagerForTrigger()) && (!rr.cameraToUseForPointers || 0 !== (rr.cameraToUseForPointers.layerMask & Lr.layerMask)))
      }
      _setCursorAndPointerOverMesh(rr, Lr, tr) {
        const pr = tr.zB().getInputElement();
        if (rr?.pickedMesh) {
          if (this.setPointerOverMesh(rr.pickedMesh, Lr.pointerId, rr, Lr), !tr.doNotHandleCursors && pr && this._pointerOverMesh) {
            const rr = this._pointerOverMesh._getActionManagerForTrigger();
            rr && rr.hasPointerTriggers && (pr.style.cursor = rr.hoverCursor || tr.hoverCursor)
          }
        } else this.setPointerOverMesh(null, Lr.pointerId, rr, Lr)
      }
      simulatePointerMove(rr, Lr) {
        const tr = new PointerEvent("pointermove", Lr);
        tr.inputIndex = fr.Move, this._checkPrePointerObservable(rr, tr, gr.e.POINTERMOVE) || this._processPointerMove(rr, tr)
      }
      simulatePointerDown(rr, Lr) {
        const tr = new PointerEvent("pointerdown", Lr);
        tr.inputIndex = tr.button + 2, this._checkPrePointerObservable(rr, tr, gr.e.POINTERDOWN) || this._processPointerDown(rr, tr)
      }
      _processPointerDown(rr, Lr) {
        const tr = this._scene;
        if (rr?.pickedMesh) {
          this._pickedDownMesh = rr.pickedMesh;
          const pr = rr.pickedMesh._getActionManagerForTrigger();
          if (pr) {
            if (pr.hasPickTriggers) switch (pr.processTrigger(5, new Br(rr.pickedMesh, tr.pointerX, tr.pointerY, rr.pickedMesh, Lr, rr)), Lr.button) {
              case 0:
                pr.processTrigger(2, new Br(rr.pickedMesh, tr.pointerX, tr.pointerY, rr.pickedMesh, Lr, rr));
                break;
              case 1:
                pr.processTrigger(4, new Br(rr.pickedMesh, tr.pointerX, tr.pointerY, rr.pickedMesh, Lr, rr));
                break;
              case 2:
                pr.processTrigger(3, new Br(rr.pickedMesh, tr.pointerX, tr.pointerY, rr.pickedMesh, Lr, rr))
            }
            pr.hasSpecificTrigger(8) && window.setTimeout((() => {
              const rr = tr.iq(this._unTranslatedPointerX, this._unTranslatedPointerY, (rr => rr.ye && rr.isVisible && rr.isReady() && rr.actionManager && rr.actionManager.hasSpecificTrigger(8) && rr === this._pickedDownMesh), !1, tr.cameraToUseForPointers);
              rr?.pickedMesh && pr && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > Ir.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, pr.processTrigger(8, Br.CreateNew(rr.pickedMesh, Lr)))
            }), Ir.LongPressDelay)
          }
        } else
          for (const Kr of tr._pointerDownStage) rr = Kr.action(this._unTranslatedPointerX, this._unTranslatedPointerY, rr, Lr, !1);
        let pr;
        const sr = gr.e.POINTERDOWN;
        rr ? (tr.onPointerDown && tr.onPointerDown(Lr, rr, sr), pr = new gr.h(sr, Lr, rr), this._setRayOnPointerInfo(rr, Lr)) : pr = new gr.h(sr, Lr, null, this), tr.onPointerObservable.hasObservers() && tr.onPointerObservable.notifyObservers(pr, sr)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(rr, Lr, tr) {
        const pr = new PointerEvent("pointerup", Lr);
        pr.inputIndex = fr.Move;
        const sr = new dr;
        tr ? sr.Eb = !0 : sr.singleClick = !0, this._checkPrePointerObservable(rr, pr, gr.e.POINTERUP) || this._processPointerUp(rr, pr, sr)
      }
      _processPointerUp(rr, Lr, tr) {
        const pr = this._scene;
        if (rr?.pickedMesh) {
          if (this._pickedUpMesh = rr.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (pr.onPointerPick && pr.onPointerPick(Lr, rr), tr.singleClick && !tr.ignore && pr.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const tr = gr.e.POINTERPICK,
              sr = new gr.h(tr, Lr, rr);
            this._setRayOnPointerInfo(rr, Lr), pr.onPointerObservable.notifyObservers(sr, tr)
          }
          const sr = rr.pickedMesh._getActionManagerForTrigger();
          if (sr && !tr.ignore) {
            sr.processTrigger(7, Br.CreateNew(rr.pickedMesh, Lr, rr)), !tr.hasSwiped && tr.singleClick && sr.processTrigger(1, Br.CreateNew(rr.pickedMesh, Lr, rr));
            const pr = rr.pickedMesh._getActionManagerForTrigger(6);
            tr.Eb && pr && pr.processTrigger(6, Br.CreateNew(rr.pickedMesh, Lr, rr))
          }
        } else if (!tr.ignore)
          for (const sr of pr._pointerUpStage) rr = sr.action(this._unTranslatedPointerX, this._unTranslatedPointerY, rr, Lr, tr.Eb);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const rr = this._pickedDownMesh._getActionManagerForTrigger(16);
          rr && rr.processTrigger(16, Br.CreateNew(this._pickedDownMesh, Lr))
        }
        if (!tr.ignore) {
          const sr = new gr.h(gr.e.POINTERUP, Lr, rr);
          if (this._setRayOnPointerInfo(rr, Lr), pr.onPointerObservable.notifyObservers(sr, gr.e.POINTERUP), pr.onPointerUp && pr.onPointerUp(Lr, rr, gr.e.POINTERUP), !tr.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let sr = 0;
            if (tr.singleClick ? sr = gr.e.POINTERTAP : tr.Eb && (sr = gr.e.POINTERDOUBLETAP), sr) {
              const tr = new gr.h(sr, Lr, rr);
              pr.onPointerObservable.hasObservers() && pr.onPointerObservable.hasSpecificMask(sr) && pr.onPointerObservable.notifyObservers(tr, sr)
            }
          }
        }
      }
      isPointerCaptured() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[rr]
      }
      attachControl() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const sr = this._scene,
          Kr = sr.zB();
        pr || (pr = Kr.getInputElement()), this._alreadyAttached && this.detachControl(), pr && (this._alreadyAttachedTo = pr), this._deviceSourceManager = new Or(Kr), this._initActionManager = rr => {
          if (!this._meshPickProceed) {
            const Lr = sr.skipPointerUpPicking || 0 === sr._registeredActions && !this._checkForPicking() && !sr.onPointerUp ? null : sr.iq(this._unTranslatedPointerX, this._unTranslatedPointerY, sr.pointerUpPredicate, sr.pointerUpFastCheck, sr.cameraToUseForPointers, sr.pointerUpTrianglePredicate);
            this._currentPickResult = Lr, Lr && (rr = Lr.hit && Lr.pickedMesh ? Lr.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return rr
        }, this._delayedSimpleClick = (rr, Lr, tr) => {
          if ((Date.now() - this._previousStartingPointerTime > Ir.DoubleClickDelay && !this._doubleClickOccured || rr !== this._previousButtonPressed) && (this._doubleClickOccured = !1, Lr.singleClick = !0, Lr.ignore = !1, this._delayedClicks[rr])) {
            const Lr = this._delayedClicks[rr].evt,
              tr = gr.e.POINTERTAP,
              pr = new gr.h(tr, Lr, this._currentPickResult);
            sr.onPointerObservable.hasObservers() && sr.onPointerObservable.hasSpecificMask(tr) && sr.onPointerObservable.notifyObservers(pr, tr), this._delayedClicks[rr] = null
          }
        }, this._initClickEvent = (rr, Lr, tr, pr) => {
          const sr = new dr;
          this._currentPickResult = null;
          let Kr = null,
            Cr = rr.hasSpecificMask(gr.e.POINTERPICK) || Lr.hasSpecificMask(gr.e.POINTERPICK) || rr.hasSpecificMask(gr.e.POINTERTAP) || Lr.hasSpecificMask(gr.e.POINTERTAP) || rr.hasSpecificMask(gr.e.POINTERDOUBLETAP) || Lr.hasSpecificMask(gr.e.POINTERDOUBLETAP);
          !Cr && cr && (Kr = this._initActionManager(Kr, sr), Kr && (Cr = Kr.hasPickTriggers));
          let br = !1;
          if (Cr = Cr && !this._isMultiTouchGesture, Cr) {
            const Cr = tr.button;
            if (sr.hasSwiped = this._isPointerSwiping(), !sr.hasSwiped) {
              let kr = !Ir.ExclusiveDoubleClickMode;
              if (kr || (kr = !rr.hasSpecificMask(gr.e.POINTERDOUBLETAP) && !Lr.hasSpecificMask(gr.e.POINTERDOUBLETAP), kr && !cr.HasSpecificTrigger(6) && (Kr = this._initActionManager(Kr, sr), Kr && (kr = !Kr.hasSpecificTrigger(6)))), kr)(Date.now() - this._previousStartingPointerTime > Ir.DoubleClickDelay || Cr !== this._previousButtonPressed) && (sr.singleClick = !0, pr(sr, this._currentPickResult), br = !0);
              else {
                const rr = {
                  evt: tr,
                  clickInfo: sr,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, Cr, sr, pr), Ir.DoubleClickDelay)
                };
                this._delayedClicks[Cr] = rr
              }
              let Sr = rr.hasSpecificMask(gr.e.POINTERDOUBLETAP) || Lr.hasSpecificMask(gr.e.POINTERDOUBLETAP);
              !Sr && cr.HasSpecificTrigger(6) && (Kr = this._initActionManager(Kr, sr), Kr && (Sr = Kr.hasSpecificTrigger(6))), Sr && (Cr === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < Ir.DoubleClickDelay && !this._doubleClickOccured ? (sr.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Cr, Ir.ExclusiveDoubleClickMode ? (this._delayedClicks[Cr] && (clearTimeout(this._delayedClicks[Cr]?.timeoutId), this._delayedClicks[Cr] = null), pr(sr, this._previousPickResult)) : pr(sr, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, sr.Eb = !0, sr.ignore = !1, Ir.ExclusiveDoubleClickMode && this._delayedClicks[Cr] && (clearTimeout(this._delayedClicks[Cr]?.timeoutId), this._delayedClicks[Cr] = null), pr(sr, this._currentPickResult)), br = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Cr))
            }
          }
          br || pr(sr, this._currentPickResult)
        }, this._onPointerMove = rr => {
          if (this._updatePointerPosition(rr), this._latestPointerMoveEvents.set(rr.pointerId, {
              event: rr,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > Ir.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > Ir.DragMovementThreshold), Kr.isPointerLock && Kr._verifyPointerLock(), this._checkPrePointerObservable(null, rr, rr.inputIndex >= fr.MouseWheelX && rr.inputIndex <= fr.MouseWheelZ ? gr.e.POINTERWHEEL : gr.e.POINTERMOVE)) return;
          if (!sr.cameraToUseForPointers && !sr.activeCamera) return;
          if (sr.skipPointerMovePicking) return void this._processPointerMove(new qr.e, rr);
          this._ensurePointerMovePredicate();
          const Lr = sr._registeredActions > 0 || sr.constantlyUpdateMeshUnderPointer ? this._pickMove(rr) : null;
          this._processPointerMove(Lr, rr)
        }, this._onPointerDown = rr => {
          const Lr = this._activePointerIds.indexOf(-1);
          if (-1 === Lr ? this._activePointerIds.push(rr.pointerId) : this._activePointerIds[Lr] = rr.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, Ir.ExclusiveDoubleClickMode)
            for (let pr = 0; pr < this._delayedClicks.length; pr++)
              if (this._delayedClicks[pr])
                if (rr.button === pr) clearTimeout(this._delayedClicks[pr]?.timeoutId);
                else {
                  const rr = this._delayedClicks[pr].clickInfo;
                  this._doubleClickOccured = !1, rr.singleClick = !0, rr.ignore = !1;
                  const Lr = this._delayedClicks[pr].evt,
                    tr = gr.e.POINTERTAP,
                    Kr = new gr.h(tr, Lr, this._currentPickResult);
                  sr.onPointerObservable.hasObservers() && sr.onPointerObservable.hasSpecificMask(tr) && sr.onPointerObservable.notifyObservers(Kr, tr), this._delayedClicks[pr] = null
                } if (this._updatePointerPosition(rr), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = rr.button), sr.preventDefaultOnPointerDown && pr && (rr.preventDefault(), pr.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, rr, gr.e.POINTERDOWN)) return;
          if (!sr.cameraToUseForPointers && !sr.activeCamera) return;
          let tr;
          this._pointerCaptures[rr.pointerId] = !0, sr.pointerDownPredicate || (sr.pointerDownPredicate = rr => rr.ye && rr.isVisible && rr.isReady() && rr.isEnabled() && (!sr.cameraToUseForPointers || 0 !== (sr.cameraToUseForPointers.layerMask & rr.layerMask))), this._pickedDownMesh = null, tr = sr.skipPointerDownPicking || 0 === sr._registeredActions && !this._checkForPicking() && !sr.onPointerDown ? new qr.e : sr.iq(this._unTranslatedPointerX, this._unTranslatedPointerY, sr.pointerDownPredicate, sr.pointerDownFastCheck, sr.cameraToUseForPointers, sr.pointerDownTrianglePredicate), this._processPointerDown(tr, rr)
        }, this._onPointerUp = rr => {
          const Lr = this._activePointerIds.indexOf(rr.pointerId); - 1 !== Lr && (this._activePointerIds[Lr] = -1, this._activePointerIdsCount--, "touch" === rr.pointerType && this._latestPointerMoveEvents.delete(rr.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(rr), sr.preventDefaultOnPointerUp && pr && (rr.preventDefault(), pr.focus()), this._initClickEvent(sr.onPrePointerObservable, sr.onPointerObservable, rr, ((Lr, tr) => {
            if (sr.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !Lr.ignore)) {
              if (this._checkPrePointerObservable(null, rr, gr.e.POINTERUP)) return this._swipeButtonPressed === rr.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === rr.buttons && (this._pointerCaptures[rr.pointerId] = !1));
              Lr.hasSwiped || (Lr.singleClick && sr.onPrePointerObservable.hasSpecificMask(gr.e.POINTERTAP) && this._checkPrePointerObservable(null, rr, gr.e.POINTERTAP) && (this._skipPointerTap = !0), Lr.Eb && sr.onPrePointerObservable.hasSpecificMask(gr.e.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, rr, gr.e.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[rr.pointerId] ? (0 === rr.buttons && (this._pointerCaptures[rr.pointerId] = !1), (sr.cameraToUseForPointers || sr.activeCamera) && (sr.pointerUpPredicate || (sr.pointerUpPredicate = rr => rr.ye && rr.isVisible && rr.isReady() && rr.isEnabled() && (!sr.cameraToUseForPointers || 0 !== (sr.cameraToUseForPointers.layerMask & rr.layerMask))), !this._meshPickProceed && (cr && cr.HasTriggers || this._checkForPicking() || sr.onPointerUp) && this._initActionManager(null, Lr), tr || (tr = this._currentPickResult), this._processPointerUp(tr, rr, Lr), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === rr.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === rr.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = rr => {
          const Lr = ir.e.KEYDOWN;
          if (sr.onPreKeyboardObservable.hasObservers()) {
            const tr = new ir.i(Lr, rr);
            if (sr.onPreKeyboardObservable.notifyObservers(tr, Lr), tr.skipOnKeyboardObservable) return
          }
          if (sr.onKeyboardObservable.hasObservers()) {
            const tr = new ir.m(Lr, rr);
            sr.onKeyboardObservable.notifyObservers(tr, Lr)
          }
          sr.actionManager && sr.actionManager.processTrigger(14, Br.CreateNewFromScene(sr, rr))
        }, this._onKeyUp = rr => {
          const Lr = ir.e.KEYUP;
          if (sr.onPreKeyboardObservable.hasObservers()) {
            const tr = new ir.i(Lr, rr);
            if (sr.onPreKeyboardObservable.notifyObservers(tr, Lr), tr.skipOnKeyboardObservable) return
          }
          if (sr.onKeyboardObservable.hasObservers()) {
            const tr = new ir.m(Lr, rr);
            sr.onKeyboardObservable.notifyObservers(tr, Lr)
          }
          sr.actionManager && sr.actionManager.processTrigger(15, Br.CreateNewFromScene(sr, rr))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((pr => {
          pr.deviceType === lr.Mouse ? pr.onInputChangedObservable.add((sr => {
            this._originMouseEvent = sr, sr.inputIndex === fr.LeftClick || sr.inputIndex === fr.MiddleClick || sr.inputIndex === fr.RightClick || sr.inputIndex === fr.BrowserBack || sr.inputIndex === fr.BrowserForward ? Lr && 1 === pr.getInput(sr.inputIndex) ? this._onPointerDown(sr) : rr && 0 === pr.getInput(sr.inputIndex) && this._onPointerUp(sr) : tr && (sr.inputIndex === fr.Move ? this._onPointerMove(sr) : sr.inputIndex !== fr.MouseWheelX && sr.inputIndex !== fr.MouseWheelY && sr.inputIndex !== fr.MouseWheelZ || this._onPointerMove(sr))
          })) : pr.deviceType === lr.Touch ? pr.onInputChangedObservable.add((sr => {
            sr.inputIndex === fr.LeftClick && (Lr && 1 === pr.getInput(sr.inputIndex) ? (this._onPointerDown(sr), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : rr && 0 === pr.getInput(sr.inputIndex) && (this._onPointerUp(sr), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), tr && sr.inputIndex === fr.Move && this._onPointerMove(sr)
          })) : pr.deviceType === lr.Keyboard && pr.onInputChangedObservable.add((rr => {
            "keydown" === rr.type ? this._onKeyDown(rr) : "keyup" === rr.type && this._onKeyUp(rr)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[Lr] === rr && (!rr || !rr._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const sr = this._meshUnderPointerId[Lr];
        let Kr;
        sr && (Kr = sr._getActionManagerForTrigger(10), Kr && Kr.processTrigger(10, new Br(sr, this._pointerX, this._pointerY, rr, pr, {
          pointerId: Lr
        }))), rr ? (this._meshUnderPointerId[Lr] = rr, this._pointerOverMesh = rr, Kr = rr._getActionManagerForTrigger(9), Kr && Kr.processTrigger(9, new Br(rr, this._pointerX, this._pointerY, rr, pr, {
          pointerId: Lr,
          pickResult: tr
        }))) : (delete this._meshUnderPointerId[Lr], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: rr,
          pointerId: Lr
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(rr) {
        this._pointerOverMesh === rr && (this._pointerOverMesh = null), this._pickedDownMesh === rr && (this._pickedDownMesh = null), this._pickedUpMesh === rr && (this._pickedUpMesh = null);
        for (const Lr in this._meshUnderPointerId) this._meshUnderPointerId[Lr] === rr && delete this._meshUnderPointerId[Lr]
      }
    }
    Ir.DragMovementThreshold = 10, Ir.LongPressDelay = 500, Ir.DoubleClickDelay = 300, Ir.ExclusiveDoubleClickMode = !1;
    var Xr = tr(42726),
      Mr = tr(39406),
      hr = tr(39991);
    class mr {
      static get UniqueId() {
        const rr = this._UniqueIdCounter;
        return this._UniqueIdCounter++, rr
      }
    }
    mr._UniqueIdCounter = 1;
    var Gr = tr(42811),
      Qr = tr(42961),
      Vr = tr(39296);
    class zr {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var Ur, rL, LL, tL, pL, sL, KL, CL, bL, kL, SL, RL, NL, yL, qL, BL, aL, eL, ZL, vL, wL, xL, jL, gL, cL, lL, fL, uL, HL, EL, YL, FL, iL, nL, DL, TL, JL, WL, PL, oL, OL, AL, dL, IL, XL, ML, hL, mL, GL, QL, VL, zL, UL, rt = tr(41029),
      Lt = tr(39332);
    const tt = new Rr.u,
      pt = new Rr.u;
    var st;
    ! function(rr) {
      rr[rr.BackwardCompatible = 0] = "BackwardCompatible", rr[rr.Intermediate = 1] = "Intermediate", rr[rr.Aggressive = 2] = "Aggressive"
    }(st || (st = {}));
    class Kt {
      static DefaultMaterialFactory(rr) {
        throw (0, jr.k)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, jr.k)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(rr) {
        rr !== this._clearColor && (this._clearColor = rr, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(rr) {
        if (rr !== this._performancePriority) {
          switch (this._performancePriority = rr, rr) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(rr)
        }
      }
      set forceWireframe(rr) {
        this._forceWireframe !== rr && (this._forceWireframe = rr, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(rr) {
        this._skipFrustumClipping !== rr && (this._skipFrustumClipping = rr)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(rr) {
        this._forcePointsCloud !== rr && (this._forcePointsCloud = rr, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(rr) {
        this._environmentTexture !== rr && (this._environmentTexture = rr, this.onEnvironmentTextureChangedObservable.notifyObservers(rr), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let rr = [];
        rr = rr.concat(this.meshes), rr = rr.concat(this.lights), rr = rr.concat(this.cameras), rr = rr.concat(this.transformNodes);
        for (const Lr of this.skeletons) rr = rr.concat(Lr.bones);
        return rr
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(rr) {
        this._animationPropertiesOverride = rr
      }
      set onDispose(rr) {
        this._onDisposeObserver && this.pM.remove(this._onDisposeObserver), this._onDisposeObserver = this.pM.add(rr)
      }
      set beforeRender(rr) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), rr && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(rr))
      }
      set afterRender(rr) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), rr && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(rr))
      }
      set beforeCameraRender(rr) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(rr)
      }
      set afterCameraRender(rr) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(rr)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(rr) {
        this._pointerPickingConfiguration.pointerDownPredicate = rr
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(rr) {
        this._pointerPickingConfiguration.pointerUpPredicate = rr
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(rr) {
        this._pointerPickingConfiguration.pointerMovePredicate = rr
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(rr) {
        this._pointerPickingConfiguration.pointerDownFastCheck = rr
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(rr) {
        this._pointerPickingConfiguration.pointerUpFastCheck = rr
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(rr) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = rr
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(rr) {
        this._pointerPickingConfiguration.skipPointerMovePicking = rr
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(rr) {
        this._pointerPickingConfiguration.skipPointerDownPicking = rr
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(rr) {
        this._pointerPickingConfiguration.skipPointerUpPicking = rr
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return Ir.DragMovementThreshold
      }
      static set DragMovementThreshold(rr) {
        Ir.DragMovementThreshold = rr
      }
      static get LongPressDelay() {
        return Ir.LongPressDelay
      }
      static set LongPressDelay(rr) {
        Ir.LongPressDelay = rr
      }
      static get DoubleClickDelay() {
        return Ir.DoubleClickDelay
      }
      static set DoubleClickDelay(rr) {
        Ir.DoubleClickDelay = rr
      }
      static get ExclusiveDoubleClickMode() {
        return Ir.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(rr) {
        Ir.ExclusiveDoubleClickMode = rr
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? Rr.r.ZeroReadOnly
      }
      bindEyePosition(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = this._eyePosition,
          sr = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          Kr = this.floatingOriginOffset,
          Cr = tt.set(pr.x, pr.y, pr.z, sr ? -1 : 1),
          br = Cr.subtractFromFloatsToRef(Kr.x, Kr.y, Kr.z, 0, pt);
        return rr && (tr ? rr.setFloat3(Lr, br.x, br.y, br.z) : rr.setVector4(Lr, br)), Cr
      }
      finalizeSceneUbo() {
        const rr = this.getSceneUniformBuffer(),
          Lr = this.bindEyePosition(null),
          tr = this.floatingOriginOffset;
        return rr.updateFloat4("vEyePosition", Lr.x - tr.x, Lr.y - tr.y, Lr.z - tr.z, Lr.w), rr.update(), rr
      }
      set useRightHandedSystem(rr) {
        this._useRightHandedSystem !== rr && (this._useRightHandedSystem = rr, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(rr) {
        this._currentStepId = rr
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(rr) {
        this._fogEnabled !== rr && (this._fogEnabled = rr, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(rr) {
        this._fogMode !== rr && (this._fogMode = rr, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(rr) {
        this._shadowsEnabled !== rr && (this._shadowsEnabled = rr, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(rr) {
        this._lightsEnabled !== rr && (this._lightsEnabled = rr, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(rr) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), rr && (this._unObserveActiveCameras = (0, Vr.i)(rr, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = rr
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(rr) {
        rr !== this._activeCamera && (this._activeCamera = rr, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return Kt.DefaultMaterialFactory !== Kt._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = Kt.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(rr) {
        this._defaultMaterial = rr
      }
      set texturesEnabled(rr) {
        this._texturesEnabled !== rr && (this._texturesEnabled = rr, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(rr) {
        if (this._frameGraph) return this._frameGraph = rr, void(rr || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = rr, rr && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(rr) {
        this._skeletonsEnabled !== rr && (this._skeletonsEnabled = rr, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = Kt.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const rr of this._transientComponents) rr.register();
          this._transientComponents.length = 0
        }
      }
      EKr(rr) {
        this._components.push(rr), this._transientComponents.push(rr);
        const Lr = rr;
        Lr.addFromContainer && Lr.serialize && this._serializableComponents.push(Lr)
      }
      _getComponent(rr) {
        for (const Lr of this._components)
          if (Lr.name === rr) return Lr;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(rr, Lr) {
        this._inputManager = new Ir(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Mr.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new Cr.c, this.ambientColor = new Mr.d(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new Cr.c, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.mY = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.pM = new Cr.c, this._onDisposeObserver = null, this.onBeforeRenderObservable = new Cr.c, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new Cr.c, this.onAfterRenderCameraObservable = new Cr.c, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new Cr.c, this.onAfterAnimationsObservable = new Cr.c, this.onBeforeDrawPhaseObservable = new Cr.c, this.onAfterDrawPhaseObservable = new Cr.c, this.onReadyObservable = new Cr.c, this.onBeforeCameraRenderObservable = new Cr.c, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new Cr.c, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new Cr.c, this.onAfterActiveMeshesEvaluationObservable = new Cr.c, this.onBeforeParticlesRenderingObservable = new Cr.c, this.onAfterParticlesRenderingObservable = new Cr.c, this.onDataLoadedObservable = new Cr.c, this.onNewCameraAddedObservable = new Cr.c, this.onCameraRemovedObservable = new Cr.c, this.onNewLightAddedObservable = new Cr.c, this.onLightRemovedObservable = new Cr.c, this.onNewGeometryAddedObservable = new Cr.c, this.onGeometryRemovedObservable = new Cr.c, this.onNewTransformNodeAddedObservable = new Cr.c, this.onTransformNodeRemovedObservable = new Cr.c, this.onNewMeshAddedObservable = new Cr.c, this.onMeshRemovedObservable = new Cr.c, this.onNewSkeletonAddedObservable = new Cr.c, this.onSkeletonRemovedObservable = new Cr.c, this.onNewParticleSystemAddedObservable = new Cr.c, this.onParticleSystemRemovedObservable = new Cr.c, this.onNewAnimationGroupAddedObservable = new Cr.c, this.onAnimationGroupRemovedObservable = new Cr.c, this.onNewMaterialAddedObservable = new Cr.c, this.onNewMultiMaterialAddedObservable = new Cr.c, this.onMaterialRemovedObservable = new Cr.c, this.onMultiMaterialRemovedObservable = new Cr.c, this.onNewTextureAddedObservable = new Cr.c, this.onTextureRemovedObservable = new Cr.c, this.onNewFrameGraphAddedObservable = new Cr.c, this.onFrameGraphRemovedObservable = new Cr.c, this.onNewObjectRendererAddedObservable = new Cr.c, this.onObjectRendererRemovedObservable = new Cr.c, this.onNewPostProcessAddedObservable = new Cr.c, this.onPostProcessRemovedObservable = new Cr.c, this.onNewEffectLayerAddedObservable = new Cr.c, this.onEffectLayerRemovedObservable = new Cr.c, this.onBeforeRenderTargetsRenderObservable = new Cr.c, this.onAfterRenderTargetsRenderObservable = new Cr.c, this.onBeforeStepObservable = new Cr.c, this.onAfterStepObservable = new Cr.c, this.onActiveCameraChanged = new Cr.c, this.onActiveCamerasChanged = new Cr.c, this.onBeforeRenderingGroupObservable = new Cr.c, this.onAfterRenderingGroupObservable = new Cr.c, this.onMeshImportedObservable = new Cr.c, this.onAnimationFileImportedObservable = new Cr.c, this.onEnvironmentTextureChangedObservable = new Cr.c, this.onMeshUnderPointerUpdatedObservable = new Cr.c, this._registeredForLateAnimationBindings = new br.b(256), this._pointerPickingConfiguration = new zr, this.onPrePointerObservable = new Cr.c, this.onPointerObservable = new Cr.c, this.onPreKeyboardObservable = new Cr.c, this.onKeyboardObservable = new Cr.c, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = Kt.FOGMODE_NONE, this.fogColor = new Mr.d(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.aU = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new Rr.r(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new br.b(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new Xr.b, this._activeIndices = new Xr.b, this._activeParticles = new Xr.b, this._activeBones = new Xr.b, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new br.f(256), this._processedMaterials = new br.f(256), this._renderTargets = new br.b(256), this._materialsRenderTargets = new br.b(256), this._activeParticleSystems = new br.f(256), this._activeSkeletons = new br.b(32), this._softwareSkinnedMeshes = new br.b(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = Rr.c.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = vr.c.Create(), this._beforeClearStage = vr.c.Create(), this._beforeRenderTargetClearStage = vr.c.Create(), this._gatherRenderTargetsStage = vr.c.Create(), this._gatherActiveCameraRenderTargetsStage = vr.c.Create(), this._isReadyForMeshStage = vr.c.Create(), this._beforeEvaluateActiveMeshStage = vr.c.Create(), this._evaluateSubMeshStage = vr.c.Create(), this._preActiveMeshStage = vr.c.Create(), this._cameraDrawRenderTargetStage = vr.c.Create(), this._beforeCameraDrawStage = vr.c.Create(), this._beforeRenderTargetDrawStage = vr.c.Create(), this._beforeRenderingGroupDrawStage = vr.c.Create(), this._beforeRenderingMeshStage = vr.c.Create(), this._afterRenderingMeshStage = vr.c.Create(), this._afterRenderingGroupDrawStage = vr.c.Create(), this._afterCameraDrawStage = vr.c.Create(), this._afterCameraPostProcessStage = vr.c.Create(), this._afterRenderTargetDrawStage = vr.c.Create(), this._afterRenderTargetPostProcessStage = vr.c.Create(), this._afterRenderStage = vr.c.Create(), this._pointerMoveStage = vr.c.Create(), this._pointerDownStage = vr.c.Create(), this._pointerUpStage = vr.c.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new Cr.c, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const tr = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...Lr
        };
        this.defaultCameraLayerMask = tr.defaultCameraLayerMask, this.defaultRenderableLayerMask = tr.defaultRenderableLayerMask, rr = this._engine = rr || xr.c.LastCreatedEngine, tr.virtual ? rr._virtualScenes.push(this) : (xr.c._LastCreatedScene = this, rr.scenes.push(this)), (rr.getCreationOptions().useLargeWorldRendering || Lr?.useFloatingOrigin) && ((0, er.f)(), this._floatingOriginScene = this, er.e.rM = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new Zr.b(this), ar.c && (this.postProcessManager = new ar.c(this)), (0, wr.n)() && this.attachControl(), this._createUbo(), Nr.d && (this._imageProcessingConfiguration = new Nr.d), this.setDefaultCandidateProviders(), tr.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = tr.useMaterialMeshMap, this.useClonedMeshMap = tr.useClonedMeshMap, Lr && Lr.virtual || rr.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(rr) {
        return this._defaultSubMeshCandidates.data = rr.hY, this._defaultSubMeshCandidates.length = rr.hY.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = rr => this._getDefaultSubMeshCandidates(rr), this.getIntersectingSubMeshCandidates = (rr, Lr) => this._getDefaultSubMeshCandidates(rr), this.getCollidingSubMeshCandidates = (rr, Lr) => this._getDefaultSubMeshCandidates(rr)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(rr) {
        this._inputManager.pointerX = rr
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(rr) {
        this._inputManager.pointerY = rr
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
      isCachedMaterialInvalid(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== Lr || this._cachedMaterial !== rr || this._cachedVisibility !== tr
      }
      zB() {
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
      simulatePointerMove(rr, Lr) {
        return this._inputManager.simulatePointerMove(rr, Lr), this
      }
      simulatePointerDown(rr, Lr) {
        return this._inputManager.simulatePointerDown(rr, Lr), this
      }
      simulatePointerUp(rr, Lr, tr) {
        return this._inputManager.simulatePointerUp(rr, Lr, tr), this
      }
      isPointerCaptured() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(rr)
      }
      attachControl() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(rr, Lr, tr)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let rr, Lr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const tr = this.zB(),
          pr = tr.currentRenderPassId;
        tr.currentRenderPassId = this.activeCamera?.renderPassId ?? pr;
        let sr = !0;
        for (this._pendingData.length > 0 && (sr = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && sr && (sr = this.depthPeelingRenderer.isReady()), Lr && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), rr = 0; rr < this.meshes.length; rr++) {
          const pr = this.meshes[rr];
          if (!pr.hY || 0 === pr.hY.length) continue;
          if (!pr.isReady(!0)) {
            sr = !1;
            continue
          }
          const Kr = pr.hasThinInstances || "InstancedMesh" === pr.getClassName() || "InstancedLinesMesh" === pr.getClassName() || tr.getCaps().instancedArrays && pr.instances.length > 0;
          for (let rr = 0, Lr = this._isReadyForMeshStage; rr < Lr.length; rr++) {
            Lr[rr].action(pr, Kr) || (sr = !1)
          }
          if (!Lr) continue;
          const Cr = pr.material || this.defaultMaterial;
          if (Cr)
            if (Cr._storeEffectOnSubMeshes)
              for (const rr of pr.hY) {
                const Lr = rr.Ka();
                Lr && Lr.hasRenderTargetTextures && null != Lr.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Lr) && (this._processedMaterials.push(Lr), this._materialsRenderTargets.concatWithNoDuplicate(Lr.getRenderTargetTextures()))
              } else Cr.hasRenderTargetTextures && null != Cr.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Cr) && (this._processedMaterials.push(Cr), this._materialsRenderTargets.concatWithNoDuplicate(Cr.getRenderTargetTextures()))
        }
        if (Lr) {
          for (rr = 0; rr < this._materialsRenderTargets.length; ++rr) {
            this._materialsRenderTargets.data[rr].isReadyForRendering() || (sr = !1)
          }
          for (rr = 0; rr < this.customRenderTargets.length; ++rr) {
            this.customRenderTargets[rr].isReadyForRendering() || (sr = !1)
          }
        }
        for (rr = 0; rr < this.geometries.length; rr++) {
          2 === this.geometries[rr].delayLoadState && (sr = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const Kr of this.activeCameras) Kr.isReady(!0) || (sr = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (sr = !1));
        for (const Kr of this.mY) Kr.isReady() || (sr = !1);
        if (this.proceduralTexturesEnabled)
          for (const Kr of this.proceduralTextures) Kr.isReady() || (sr = !1);
        if (this.layers)
          for (const Kr of this.layers) Kr.isReady() || (sr = !1);
        if (this.effectLayers)
          for (const Kr of this.effectLayers) Kr.isLayerReady() || (sr = !1);
        for (const Kr of this._isReadyChecks) Kr.isReady() || (sr = !1);
        return tr.areAllEffectsReady() || (sr = !1), tr.currentRenderPassId = pr, sr
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(rr) {
        this.onBeforeRenderObservable.add(rr)
      }
      unregisterBeforeRender(rr) {
        this.onBeforeRenderObservable.removeCallback(rr)
      }
      registerAfterRender(rr) {
        this.onAfterRenderObservable.add(rr)
      }
      unregisterAfterRender(rr) {
        this.onAfterRenderObservable.removeCallback(rr)
      }
      _executeOnceBeforeRender(rr) {
        const Lr = () => {
          rr(), setTimeout((() => {
            this.unregisterBeforeRender(Lr)
          }))
        };
        this.registerBeforeRender(Lr)
      }
      executeOnceBeforeRender(rr, Lr) {
        void 0 !== Lr ? setTimeout((() => {
          this._executeOnceBeforeRender(rr)
        }), Lr) : this._executeOnceBeforeRender(rr)
      }
      addPendingData(rr) {
        this._pendingData.push(rr)
      }
      removePendingData(rr) {
        const Lr = this.isLoading,
          tr = this._pendingData.indexOf(rr); - 1 !== tr && this._pendingData.splice(tr, 1), Lr && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(rr) {
        -1 === this._isReadyChecks.indexOf(rr) && this._isReadyChecks.push(rr)
      }
      removeIsReadyCheck(rr) {
        const Lr = this._isReadyChecks.indexOf(rr); - 1 !== Lr && this._isReadyChecks.splice(Lr, 1)
      }
      executeWhenReady(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(rr), null === this._executeWhenReadyTimeoutId && this._checkIsReady(Lr)
      }
      async whenReadyAsync() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((Lr => {
          this.executeWhenReady((() => {
            Lr()
          }), rr)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Kr.b.Now;
        else if (this.onReadyTimeoutDuration > 0 && Kr.b.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(rr)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(rr)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = Kr.b.Now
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
      setTransformMatrix(rr, Lr, tr, pr) {
        this._multiviewSceneUboIsActive = !!(tr && pr && this._multiviewSceneUbo), this._viewUpdateFlag === rr.updateFlag && this._projectionUpdateFlag === Lr.updateFlag || (this._viewUpdateFlag = rr.updateFlag, this._projectionUpdateFlag = Lr.updateFlag, this._viewMatrix = rr, this._projectionMatrix = Lr, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new Rr.c), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? hr.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = hr.c.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(tr, pr) : this._sceneUbo.useUbo && (this._sceneUbo.Ctr("viewProjection", this._transformMatrix), this._sceneUbo.Ctr("view", this._viewMatrix), this._sceneUbo.Ctr("projection", this._projectionMatrix), this._sceneUbo.Ctr("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(rr, Lr) {
        const tr = "boolean" === typeof Lr ? Lr : Lr?.trackUBOsInFrame,
          pr = new yr.e(this._engine, void 0, !1, rr ?? "Se", void 0, tr);
        return pr.addUniform("viewProjection", 16), pr.addUniform("view", 16), pr.addUniform("projection", 16), pr.addUniform("vEyePosition", 4), pr.addUniform("inverseProjection", 16), pr
      }
      setSceneUniformBuffer(rr) {
        this._sceneUbo = rr, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : Rr.r.ZeroReadOnly
      }
      getUniqueId() {
        return mr.UniqueId
      }
      mKr(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(rr), rr._resyncLightSources(), rr.parent || rr._addToSceneRootNodes(), sr.c.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(rr)
          })), Lr)) {
          const Lr = rr.getChildMeshes();
          for (const rr of Lr) this.mKr(rr)
        }
      }
      Tm(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = this.meshes.indexOf(rr);
        if (-1 !== tr && (this.meshes.splice(tr, 1), rr.parent || rr._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(rr), this.onMeshRemovedObservable.notifyObservers(rr), Lr) {
          const Lr = rr.getChildMeshes();
          for (const rr of Lr) this.Tm(rr)
        }
        return tr
      }
      addTransformNode(rr) {
        this._blockEntityCollection || rr.rM() === this && -1 !== rr._indexInSceneTransformNodesArray || (rr._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(rr), rr.parent || rr._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(rr))
      }
      removeTransformNode(rr) {
        const Lr = rr._indexInSceneTransformNodesArray;
        if (-1 !== Lr) {
          if (Lr !== this.transformNodes.length - 1) {
            const rr = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[Lr] = rr, rr._indexInSceneTransformNodesArray = Lr
          }
          rr._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), rr.parent || rr._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(rr), Lr
      }
      removeSkeleton(rr) {
        const Lr = this.skeletons.indexOf(rr);
        return -1 !== Lr && (this.skeletons.splice(Lr, 1), this.onSkeletonRemovedObservable.notifyObservers(rr), this._executeActiveContainerCleanup(this._activeSkeletons)), Lr
      }
      removeMorphTargetManager(rr) {
        const Lr = this.morphTargetManagers.indexOf(rr);
        return -1 !== Lr && this.morphTargetManagers.splice(Lr, 1), Lr
      }
      removeLight(rr) {
        const Lr = this.lights.indexOf(rr);
        if (-1 !== Lr) {
          for (const Lr of this.meshes) Lr._removeLightSource(rr, !1);
          this.lights.splice(Lr, 1), this.sortLightsByPriority(), rr.parent || rr._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(rr)
        }
        return Lr
      }
      removeCamera(rr) {
        const Lr = this.cameras.indexOf(rr);
        if (-1 !== Lr && (this.cameras.splice(Lr, 1), rr.parent || rr._removeFromSceneRootNodes()), this.activeCameras) {
          const Lr = this.activeCameras.indexOf(rr); - 1 !== Lr && this.activeCameras.splice(Lr, 1)
        }
        return this.activeCamera === rr && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(rr), Lr
      }
      removeParticleSystem(rr) {
        const Lr = this.mY.indexOf(rr);
        return -1 !== Lr && (this.mY.splice(Lr, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(rr), Lr
      }
      removeAnimation(rr) {
        const Lr = this.animations.indexOf(rr);
        return -1 !== Lr && this.animations.splice(Lr, 1), Lr
      }
      stopAnimation(rr, Lr, tr) {}
      removeAnimationGroup(rr) {
        const Lr = this.animationGroups.indexOf(rr);
        return -1 !== Lr && this.animationGroups.splice(Lr, 1), this.onAnimationGroupRemovedObservable.notifyObservers(rr), Lr
      }
      removeMultiMaterial(rr) {
        const Lr = this.multiMaterials.indexOf(rr);
        return -1 !== Lr && this.multiMaterials.splice(Lr, 1), this.onMultiMaterialRemovedObservable.notifyObservers(rr), Lr
      }
      removeMaterial(rr) {
        const Lr = rr._indexInSceneMaterialArray;
        if (-1 !== Lr && Lr < this.materials.length) {
          if (Lr !== this.materials.length - 1) {
            const rr = this.materials[this.materials.length - 1];
            this.materials[Lr] = rr, rr._indexInSceneMaterialArray = Lr
          }
          rr._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(rr), Lr
      }
      removeActionManager(rr) {
        const Lr = this.actionManagers.indexOf(rr);
        return -1 !== Lr && this.actionManagers.splice(Lr, 1), Lr
      }
      removeTexture(rr) {
        const Lr = this.textures.indexOf(rr);
        return -1 !== Lr && this.textures.splice(Lr, 1), this.onTextureRemovedObservable.notifyObservers(rr), Lr
      }
      removeFrameGraph(rr) {
        const Lr = this.frameGraphs.indexOf(rr);
        return -1 !== Lr && this.frameGraphs.splice(Lr, 1), this.onFrameGraphRemovedObservable.notifyObservers(rr), Lr
      }
      removeObjectRenderer(rr) {
        const Lr = this.objectRenderers.indexOf(rr);
        return -1 !== Lr && this.objectRenderers.splice(Lr, 1), this.onObjectRendererRemovedObservable.notifyObservers(rr), Lr
      }
      removePostProcess(rr) {
        const Lr = this.postProcesses.indexOf(rr);
        return -1 !== Lr && this.postProcesses.splice(Lr, 1), this.onPostProcessRemovedObservable.notifyObservers(rr), Lr
      }
      removeEffectLayer(rr) {
        const Lr = this.effectLayers.indexOf(rr);
        return -1 !== Lr && this.effectLayers.splice(Lr, 1), this.onEffectLayerRemovedObservable.notifyObservers(rr), Lr
      }
      addLight(rr) {
        if (!this._blockEntityCollection) {
          this.lights.push(rr), this.sortLightsByPriority(), rr.parent || rr._addToSceneRootNodes();
          for (const Lr of this.meshes) - 1 === Lr.lightSources.indexOf(rr) && (Lr.lightSources.push(rr), Lr._resyncLightSources());
          sr.c.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(rr)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(Qr.c.CompareLightsPriority)
      }
      addCamera(rr) {
        this._blockEntityCollection || (this.cameras.push(rr), sr.c.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(rr)
        })), rr.parent || rr._addToSceneRootNodes())
      }
      addSkeleton(rr) {
        this._blockEntityCollection || (this.skeletons.push(rr), sr.c.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(rr)
        })))
      }
      addParticleSystem(rr) {
        this._blockEntityCollection || (this.mY.push(rr), sr.c.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(rr)
        })))
      }
      addAnimation(rr) {
        this._blockEntityCollection || this.animations.push(rr)
      }
      addAnimationGroup(rr) {
        this._blockEntityCollection || (this.animationGroups.push(rr), sr.c.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(rr)
        })))
      }
      addMultiMaterial(rr) {
        this._blockEntityCollection || (this.multiMaterials.push(rr), sr.c.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(rr)
        })))
      }
      addMaterial(rr) {
        this._blockEntityCollection || rr.rM() === this && -1 !== rr._indexInSceneMaterialArray || (rr._indexInSceneMaterialArray = this.materials.length, this.materials.push(rr), sr.c.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(rr)
        })))
      }
      addMorphTargetManager(rr) {
        this._blockEntityCollection || this.morphTargetManagers.push(rr)
      }
      addGeometry(rr) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[rr.uniqueId] = this.geometries.length), this.geometries.push(rr))
      }
      addActionManager(rr) {
        this.actionManagers.push(rr)
      }
      addTexture(rr) {
        this._blockEntityCollection || (this.textures.push(rr), this.onNewTextureAddedObservable.notifyObservers(rr))
      }
      addFrameGraph(rr) {
        this.frameGraphs.push(rr), sr.c.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(rr)
        }))
      }
      addObjectRenderer(rr) {
        this.objectRenderers.push(rr), sr.c.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(rr)
        }))
      }
      addPostProcess(rr) {
        this._blockEntityCollection || (this.postProcesses.push(rr), sr.c.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(rr)
        })))
      }
      addEffectLayer(rr) {
        this._blockEntityCollection || (this.effectLayers.push(rr), sr.c.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(rr)
        })))
      }
      switchActiveCamera(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = rr, Lr && rr.attachControl())
      }
      setActiveCameraById(rr) {
        const Lr = this.getCameraById(rr);
        return Lr ? (this.activeCamera = Lr, Lr) : null
      }
      setActiveCameraByName(rr) {
        const Lr = this.getCameraByName(rr);
        return Lr ? (this.activeCamera = Lr, Lr) : null
      }
      getAnimationGroupByName(rr) {
        for (let Lr = 0; Lr < this.animationGroups.length; Lr++)
          if (this.animationGroups[Lr].name === rr) return this.animationGroups[Lr];
        return null
      }
      _getMaterial(rr, Lr) {
        for (let tr = 0; tr < this.materials.length; tr++) {
          const rr = this.materials[tr];
          if (Lr(rr)) return rr
        }
        if (rr)
          for (let tr = 0; tr < this.multiMaterials.length; tr++) {
            const rr = this.multiMaterials[tr];
            if (Lr(rr)) return rr
          }
        return null
      }
      getMaterialByUniqueID(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(rr, Lr)
      }
      getMaterialByUniqueId(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Lr, (Lr => Lr.uniqueId === rr))
      }
      getMaterialById(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Lr, (Lr => Lr.id === rr))
      }
      getMaterialByName(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Lr, (Lr => Lr.name === rr))
      }
      getLastMaterialById(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let tr = this.materials.length - 1; tr >= 0; tr--)
          if (this.materials[tr].id === rr) return this.materials[tr];
        if (Lr)
          for (let tr = this.multiMaterials.length - 1; tr >= 0; tr--)
            if (this.multiMaterials[tr].id === rr) return this.multiMaterials[tr];
        return null
      }
      getTextureByUniqueId(rr) {
        for (let Lr = 0; Lr < this.textures.length; Lr++)
          if (this.textures[Lr].uniqueId === rr) return this.textures[Lr];
        return null
      }
      getTextureByName(rr) {
        for (let Lr = 0; Lr < this.textures.length; Lr++)
          if (this.textures[Lr].name === rr) return this.textures[Lr];
        return null
      }
      getCameraById(rr) {
        for (let Lr = 0; Lr < this.cameras.length; Lr++)
          if (this.cameras[Lr].id === rr) return this.cameras[Lr];
        return null
      }
      getCameraByUniqueId(rr) {
        for (let Lr = 0; Lr < this.cameras.length; Lr++)
          if (this.cameras[Lr].uniqueId === rr) return this.cameras[Lr];
        return null
      }
      getCameraByName(rr) {
        for (let Lr = 0; Lr < this.cameras.length; Lr++)
          if (this.cameras[Lr].name === rr) return this.cameras[Lr];
        return null
      }
      getBoneById(rr) {
        for (let Lr = 0; Lr < this.skeletons.length; Lr++) {
          const tr = this.skeletons[Lr];
          for (let Lr = 0; Lr < tr.bones.length; Lr++)
            if (tr.bones[Lr].id === rr) return tr.bones[Lr]
        }
        return null
      }
      getBoneByName(rr) {
        for (let Lr = 0; Lr < this.skeletons.length; Lr++) {
          const tr = this.skeletons[Lr];
          for (let Lr = 0; Lr < tr.bones.length; Lr++)
            if (tr.bones[Lr].name === rr) return tr.bones[Lr]
        }
        return null
      }
      getLightByName(rr) {
        for (let Lr = 0; Lr < this.lights.length; Lr++)
          if (this.lights[Lr].name === rr) return this.lights[Lr];
        return null
      }
      getLightById(rr) {
        for (let Lr = 0; Lr < this.lights.length; Lr++)
          if (this.lights[Lr].id === rr) return this.lights[Lr];
        return null
      }
      getLightByUniqueId(rr) {
        for (let Lr = 0; Lr < this.lights.length; Lr++)
          if (this.lights[Lr].uniqueId === rr) return this.lights[Lr];
        return null
      }
      getParticleSystemById(rr) {
        for (let Lr = 0; Lr < this.mY.length; Lr++)
          if (this.mY[Lr].id === rr) return this.mY[Lr];
        return null
      }
      getGeometryById(rr) {
        for (let Lr = 0; Lr < this.geometries.length; Lr++)
          if (this.geometries[Lr].id === rr) return this.geometries[Lr];
        return null
      }
      _getGeometryByUniqueId(rr) {
        if (this._geometriesByUniqueId) {
          const Lr = this._geometriesByUniqueId[rr];
          if (void 0 !== Lr) return this.geometries[Lr]
        } else
          for (let Lr = 0; Lr < this.geometries.length; Lr++)
            if (this.geometries[Lr].uniqueId === rr) return this.geometries[Lr];
        return null
      }
      getFrameGraphByName(rr) {
        for (let Lr = 0; Lr < this.frameGraphs.length; Lr++)
          if (this.frameGraphs[Lr].name === rr) return this.frameGraphs[Lr];
        return null
      }
      pushGeometry(rr, Lr) {
        return !(!Lr && this._getGeometryByUniqueId(rr.uniqueId)) && (this.addGeometry(rr), sr.c.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(rr)
        })), !0)
      }
      removeGeometry(rr) {
        let Lr;
        if (this._geometriesByUniqueId) {
          if (Lr = this._geometriesByUniqueId[rr.uniqueId], void 0 === Lr) return !1
        } else if (Lr = this.geometries.indexOf(rr), Lr < 0) return !1;
        if (Lr !== this.geometries.length - 1) {
          const rr = this.geometries[this.geometries.length - 1];
          rr && (this.geometries[Lr] = rr, this._geometriesByUniqueId && (this._geometriesByUniqueId[rr.uniqueId] = Lr))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[rr.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(rr), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(rr) {
        for (let Lr = 0; Lr < this.meshes.length; Lr++)
          if (this.meshes[Lr].id === rr) return this.meshes[Lr];
        return null
      }
      getMeshesById(rr) {
        return this.meshes.filter((function(Lr) {
          return Lr.id === rr
        }))
      }
      getTransformNodeById(rr) {
        for (let Lr = 0; Lr < this.transformNodes.length; Lr++)
          if (this.transformNodes[Lr].id === rr) return this.transformNodes[Lr];
        return null
      }
      getTransformNodeByUniqueId(rr) {
        for (let Lr = 0; Lr < this.transformNodes.length; Lr++)
          if (this.transformNodes[Lr].uniqueId === rr) return this.transformNodes[Lr];
        return null
      }
      getTransformNodesById(rr) {
        return this.transformNodes.filter((function(Lr) {
          return Lr.id === rr
        }))
      }
      getMeshByUniqueId(rr) {
        for (let Lr = 0; Lr < this.meshes.length; Lr++)
          if (this.meshes[Lr].uniqueId === rr) return this.meshes[Lr];
        return null
      }
      getLastMeshById(rr) {
        for (let Lr = this.meshes.length - 1; Lr >= 0; Lr--)
          if (this.meshes[Lr].id === rr) return this.meshes[Lr];
        return null
      }
      getLastTransformNodeById(rr) {
        for (let Lr = this.transformNodes.length - 1; Lr >= 0; Lr--)
          if (this.transformNodes[Lr].id === rr) return this.transformNodes[Lr];
        return null
      }
      getLastEntryById(rr) {
        let Lr;
        for (Lr = this.meshes.length - 1; Lr >= 0; Lr--)
          if (this.meshes[Lr].id === rr) return this.meshes[Lr];
        for (Lr = this.transformNodes.length - 1; Lr >= 0; Lr--)
          if (this.transformNodes[Lr].id === rr) return this.transformNodes[Lr];
        for (Lr = this.cameras.length - 1; Lr >= 0; Lr--)
          if (this.cameras[Lr].id === rr) return this.cameras[Lr];
        for (Lr = this.lights.length - 1; Lr >= 0; Lr--)
          if (this.lights[Lr].id === rr) return this.lights[Lr];
        for (Lr = this.skeletons.length - 1; Lr >= 0; Lr--) {
          const tr = this.skeletons[Lr];
          for (let Lr = tr.bones.length - 1; Lr >= 0; Lr--)
            if (tr.bones[Lr].id === rr) return tr.bones[Lr]
        }
        return null
      }
      getNodeById(rr) {
        const Lr = this.getMeshById(rr);
        if (Lr) return Lr;
        const tr = this.getTransformNodeById(rr);
        if (tr) return tr;
        const pr = this.getLightById(rr);
        if (pr) return pr;
        const sr = this.getCameraById(rr);
        if (sr) return sr;
        const Kr = this.getBoneById(rr);
        return Kr || null
      }
      getNodeByName(rr) {
        const Lr = this.getMeshByName(rr);
        if (Lr) return Lr;
        const tr = this.getTransformNodeByName(rr);
        if (tr) return tr;
        const pr = this.getLightByName(rr);
        if (pr) return pr;
        const sr = this.getCameraByName(rr);
        if (sr) return sr;
        const Kr = this.getBoneByName(rr);
        return Kr || null
      }
      getMeshByName(rr) {
        for (let Lr = 0; Lr < this.meshes.length; Lr++)
          if (this.meshes[Lr].name === rr) return this.meshes[Lr];
        return null
      }
      getTransformNodeByName(rr) {
        for (let Lr = 0; Lr < this.transformNodes.length; Lr++)
          if (this.transformNodes[Lr].name === rr) return this.transformNodes[Lr];
        return null
      }
      getLastSkeletonById(rr) {
        for (let Lr = this.skeletons.length - 1; Lr >= 0; Lr--)
          if (this.skeletons[Lr].id === rr) return this.skeletons[Lr];
        return null
      }
      getSkeletonByUniqueId(rr) {
        for (let Lr = 0; Lr < this.skeletons.length; Lr++)
          if (this.skeletons[Lr].uniqueId === rr) return this.skeletons[Lr];
        return null
      }
      getSkeletonById(rr) {
        for (let Lr = 0; Lr < this.skeletons.length; Lr++)
          if (this.skeletons[Lr].id === rr) return this.skeletons[Lr];
        return null
      }
      getSkeletonByName(rr) {
        for (let Lr = 0; Lr < this.skeletons.length; Lr++)
          if (this.skeletons[Lr].name === rr) return this.skeletons[Lr];
        return null
      }
      getMorphTargetManagerById(rr) {
        for (let Lr = 0; Lr < this.morphTargetManagers.length; Lr++)
          if (this.morphTargetManagers[Lr].uniqueId === rr) return this.morphTargetManagers[Lr];
        return null
      }
      getMorphTargetById(rr) {
        for (let Lr = 0; Lr < this.morphTargetManagers.length; ++Lr) {
          const tr = this.morphTargetManagers[Lr];
          for (let Lr = 0; Lr < tr.numTargets; ++Lr) {
            const pr = tr.getTarget(Lr);
            if (pr.id === rr) return pr
          }
        }
        return null
      }
      getMorphTargetByName(rr) {
        for (let Lr = 0; Lr < this.morphTargetManagers.length; ++Lr) {
          const tr = this.morphTargetManagers[Lr];
          for (let Lr = 0; Lr < tr.numTargets; ++Lr) {
            const pr = tr.getTarget(Lr);
            if (pr.name === rr) return pr
          }
        }
        return null
      }
      getPostProcessByName(rr) {
        for (let Lr = 0; Lr < this.postProcesses.length; ++Lr) {
          const tr = this.postProcesses[Lr];
          if (tr.name === rr) return tr
        }
        return null
      }
      isActiveMesh(rr) {
        return -1 !== this._activeMeshes.indexOf(rr)
      }
      get uid() {
        return this._uid || (this._uid = pr.j.RandomId()), this._uid
      }
      addExternalData(rr, Lr) {
        return this._externalData || (this._externalData = new kr), this._externalData.add(rr, Lr)
      }
      getExternalData(rr) {
        return this._externalData ? this._externalData.get(rr) : null
      }
      getOrAddExternalDataWithFactory(rr, Lr) {
        return this._externalData || (this._externalData = new kr), this._externalData.getOrAddWithFactory(rr, Lr)
      }
      removeExternalData(rr) {
        return this._externalData.remove(rr)
      }
      _evaluateSubMesh(rr, Lr, tr, pr) {
        if (pr || rr.isInFrustum(this._frustumPlanes)) {
          for (let pr = 0, sr = this._evaluateSubMeshStage; pr < sr.length; pr++) {
            sr[pr].action(Lr, rr)
          }
          const tr = rr.Ka();
          null !== tr && void 0 !== tr && (tr.hasRenderTargetTextures && null != tr.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(tr) && (this._processedMaterials.push(tr), this._materialsRenderTargets.concatWithNoDuplicate(tr.getRenderTargetTextures())), this._renderingManager.dispatch(rr, Lr, tr))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(rr) {
        this._preventFreeActiveMeshesAndRenderingGroups !== rr && (rr && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = rr)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let rr = 0; rr < this.activeCameras.length; rr++) {
            const Lr = this.activeCameras[rr];
            Lr && Lr._activeMeshes && Lr._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let rr = 0; rr < this.textures.length; rr++) {
            const Lr = this.textures[rr];
            Lr && Lr.renderList && Lr.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          Kr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const Cr = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const rr of Cr) rr.objectRenderer._freezeActiveMeshes(pr);
          return this._freezeActiveMeshesCancel = (0, sr.f)((() => {
            let rr = !0,
              Lr = !0;
            for (const tr of Cr) rr && (rr = tr.objectRenderer._isFrozen), Lr && (Lr = null !== tr.objectRenderer._freezeActiveMeshesCancel);
            if (rr) return !0;
            if (!Lr) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Kr, this._skipEvaluateActiveMeshesCompletely = rr, Lr?.()
          }), ((rr, Lr) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), Lr) {
              const Lr = "Scene: Timeout while waiting for meshes to be frozen.";
              tr ? tr(Lr) : (rt.b.Error(Lr), rr && rt.b.Error(rr))
            } else {
              const Lr = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              tr ? tr(Lr) : (rt.b.Error(Lr), rr && (rt.b.Error(rr), rr.stack && rt.b.Error(rr.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Kr, this._skipEvaluateActiveMeshesCompletely = rr, pr)
              for (let rr = 0; rr < this._activeMeshes.length; rr++) this._activeMeshes.data[rr]._freeze();
            Lr && Lr()
          } else tr && tr("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let rr = 0; rr < this.meshes.length; rr++) {
          const Lr = this.meshes[rr];
          Lr._internalAbstractMeshDataInfo && (Lr._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const rr = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const Lr of rr) Lr.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let rr = 0; rr < this._activeMeshes.length; rr++) this._activeMeshes.data[rr]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(rr) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => rr.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const rr = this._activeMeshes.length;
            for (let Lr = 0; Lr < rr; Lr++) {
              this._activeMeshes.data[Lr].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const rr = this._activeParticleSystems.length;
            for (let Lr = 0; Lr < rr; Lr++) this._activeParticleSystems.data[Lr].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let sr = 0, Kr = this._beforeEvaluateActiveMeshStage; sr < Kr.length; sr++) {
          Kr[sr].action()
        }
        const rr = this.getActiveMeshCandidates(),
          Lr = rr.length,
          tr = Xr.b.Enabled,
          pr = this.customLODSelector;
        for (let sr = 0; sr < Lr; sr++) {
          const Lr = rr.data[sr],
            Kr = !pr && !Lr.bM && !Lr._internalMeshDataInfo?._LODLevels.length;
          let Cr, br;
          if ((Kr || (Cr = Lr._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Cr ? Cr[1] = -1 : (Cr = [Lr, -1], Lr._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Cr))), !Lr.isBlocked) && (tr && this._totalVertices.addCount(Lr.getTotalVertices(), !1), Lr.isReady() && Lr.isEnabled() && !Lr.JN.hasAZeroComponent)) {
            if (Lr.computeWorldMatrix(), Lr.actionManager && Lr.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Lr), Kr) br = Lr;
            else if (br = pr ? pr(Lr, this.activeCamera) : Lr.getLOD(this.activeCamera), Cr[0] = br, Cr[1] = this._frameId, void 0 === br || null === br) continue;
            if (br !== Lr && 0 !== br.billboardMode && br.computeWorldMatrix(), Lr._preActivate(), Lr.isVisible && Lr.visibility > 0 && 0 !== (Lr.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Lr.UB || Lr.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(Lr), this.activeCamera._activeMeshes.push(Lr), br !== Lr && br._activate(this._renderId, !1);
              for (let rr = 0, tr = this._preActiveMeshStage; rr < tr.length; rr++) {
                tr[rr].action(Lr)
              }
              Lr._activate(this._renderId, !1) && (Lr.bM ? Lr._internalAbstractMeshDataInfo._actAsRegularMesh && (br = Lr) : br._internalAbstractMeshDataInfo._onlyForInstances = !1, br._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(Lr, br)), Lr._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let rr = 0; rr < this.mY.length; rr++) {
            const Lr = this.mY[rr];
            if (!Lr.isStarted() || !Lr.emitter) continue;
            const tr = Lr.emitter;
            tr.position && !tr.isEnabled() || (this._activeParticleSystems.push(Lr), Lr.animate(), this._renderingManager.dispatchParticles(Lr))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(rr) {
        this._skeletonsEnabled && rr.skeleton && (this._activeSkeletons.pushNoDuplicate(rr.skeleton) && (rr.skeleton.prepare(), this._activeBones.addCount(rr.skeleton.bones.length, !1)), rr.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(rr) && this.frameGraph && rr.applySkeleton(rr.skeleton))
      }
      _activeMesh(rr, Lr) {
        this._prepareSkeleton(Lr);
        let tr = rr.lSr || rr.bM || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Lr.UB;
        if (Lr && Lr.hY && Lr.hY.length > 0) {
          const pr = this.getActiveSubMeshCandidates(Lr),
            sr = pr.length;
          tr = tr || 1 === sr;
          for (let Kr = 0; Kr < sr; Kr++) {
            const sr = pr.data[Kr];
            this._evaluateSubMesh(sr, Lr, rr, tr)
          }
        }
      }
      updateTransformMatrix(rr) {
        const Lr = this.activeCamera;
        if (Lr)
          if (Lr._renderingMultiview) {
            const tr = Lr._rigCameras[0],
              pr = Lr._rigCameras[1];
            this.setTransformMatrix(tr.getViewMatrix(), tr.getProjectionMatrix(rr), pr.getViewMatrix(), pr.getProjectionMatrix(rr))
          } else this.setTransformMatrix(Lr.getViewMatrix(), Lr.getProjectionMatrix(rr))
      }
      _bindFrameBuffer(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (rr && rr._multiviewTexture ? rr._multiviewTexture._bindFrameBuffer() : rr && rr.outputRenderTarget ? rr.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), Lr && this._clearFrameBuffer(rr)
      }
      _clearFrameBuffer(rr) {
        if (rr && rr._multiviewTexture);
        else if (rr && rr.outputRenderTarget && !rr._renderingMultiview) {
          const Lr = rr.outputRenderTarget;
          Lr.onClearObservable.hasObservers() ? Lr.onClearObservable.notifyObservers(this._engine) : Lr.skipInitialClear || rr.isRightCamera || (this.autoClear && this._engine.clear(Lr.clearColor || this._clearColor, !Lr._cleared, !0, !0), Lr._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (rr && rr._skipRendering) return;
        const sr = this._engine;
        if (this._activeCamera = rr, !this.activeCamera) throw new Error("Active camera not set");
        if (sr.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && tr) {
          let Lr = !0;
          rr._renderingMultiview && rr.outputRenderTarget && (Lr = rr.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, rr.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), rr._renderingMultiview && rr.outputRenderTarget && (rr.outputRenderTarget.skipInitialClear = Lr)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = rr.outputRenderTarget?.renderPassId ?? rr.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let pr = 0; pr < this._softwareSkinnedMeshes.length; pr++) {
          const rr = this._softwareSkinnedMeshes.data[pr];
          rr.applySkeleton(rr.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), rr.customRenderTargets && rr.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(rr.customRenderTargets), Lr && Lr.customRenderTargets && Lr.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(Lr.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let pr = 0, br = this._gatherActiveCameraRenderTargetsStage; pr < br.length; pr++) {
          br[pr].action(this._renderTargets)
        }
        let Kr = !1;
        if (this.renderTargetsEnabled) {
          let rr;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            pr.j.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const Lr = this.getBoundingBoxRenderer?.();
            for (let tr = 0; tr < this._renderTargets.length; tr++) {
              const pr = this._renderTargets.data[tr];
              if (pr._shouldRender()) {
                this._renderId++;
                const tr = pr.activeCamera && pr.activeCamera !== this.activeCamera;
                Lr && !rr && (rr = Lr.renderList.length > 0 ? Lr.renderList.data.slice() : [], rr.length = Lr.renderList.length), pr.render(tr, this.dumpNextRenderTargets), Kr = !0
              }
            }
            Lr && rr && (Lr.renderList.data = rr, Lr.renderList.length = rr.length), pr.j.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const Lr = this.getBoundingBoxRenderer?.();
            Lr && !rr && (rr = Lr.renderList.length > 0 ? Lr.renderList.data.slice() : [], rr.length = Lr.renderList.length);
            for (let rr = 0, tr = this._cameraDrawRenderTargetStage; rr < tr.length; rr++) {
              Kr = tr[rr].action(this.activeCamera) || Kr
            }
            Lr && rr && (Lr.renderList.data = rr, Lr.renderList.length = rr.length)
          }
          this._intermediateRendering = !1
        }
        Kr && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || rr._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let pr = 0, br = this._beforeCameraDrawStage; pr < br.length; pr++) {
          br[pr].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const Cr = sr.snapshotRendering && 1 === sr.snapshotRenderingMode;
        Cr && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Cr), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let pr = 0, br = this._afterCameraDrawStage; pr < br.length; pr++) {
          br[pr].action(this.activeCamera)
        }
        if (this.postProcessManager && !rr._multiviewTexture) {
          const Lr = rr.outputRenderTarget ? rr.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(rr.isIntermediate, Lr)
        }
        for (let pr = 0, br = this._afterCameraPostProcessStage; pr < br.length; pr++) {
          br[pr].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === rr.cameraRigMode || rr._renderingMultiview) return rr._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(rr, void 0, Lr), void this.onAfterRenderCameraObservable.notifyObservers(rr);
        if (rr._useMultiviewToSingleView) this._renderMultiviewToSingleView(rr);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(rr);
          for (let Lr = 0; Lr < rr._rigCameras.length; Lr++) this._renderForCamera(rr._rigCameras[Lr], rr)
        }
        this._activeCamera = rr, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(rr)
      }
      _checkIntersections() {
        for (let rr = 0; rr < this._meshesForIntersections.length; rr++) {
          const Lr = this._meshesForIntersections.data[rr];
          if (Lr.actionManager)
            for (let rr = 0; Lr.actionManager && rr < Lr.actionManager.actions.length; rr++) {
              const tr = Lr.actionManager.actions[rr];
              if (12 === tr.trigger || 13 === tr.trigger) {
                const rr = tr.getTriggerParameter(),
                  pr = rr.mesh ? rr.mesh : rr,
                  sr = pr.xSr(Lr, rr.usePreciseIntersection),
                  Kr = Lr._intersectionsInProgress.indexOf(pr);
                sr && -1 === Kr ? 12 === tr.trigger ? (tr._executeCurrent(Br.CreateNew(Lr, void 0, pr)), Lr._intersectionsInProgress.push(pr)) : 13 === tr.trigger && Lr._intersectionsInProgress.push(pr) : !sr && Kr > -1 && (13 === tr.trigger && tr._executeCurrent(Br.CreateNew(Lr, void 0, pr)), Lr.actionManager.hasSpecificTrigger(13, (rr => {
                  const Lr = rr.mesh ? rr.mesh : rr;
                  return pr === Lr
                })) && 13 !== tr.trigger || Lr._intersectionsInProgress.splice(Kr, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(rr) {}
      _animate(rr) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let rr = Math.max(Kt.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Kt.MaxDeltaTime)) + this._timeAccumulator;
          const Lr = this._engine.getTimeStep(),
            tr = 1e3 / Lr / 1e3;
          let pr = 0;
          const sr = this._engine.getLockstepMaxSteps();
          let Kr = Math.floor(rr / Lr);
          for (Kr = Math.min(Kr, sr); rr > 0 && pr < Kr;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Lr * tr, this._animate(Lr), this.onAfterAnimationsObservable.notifyObservers(this), this.aU && this._advancePhysicsEngineStep(Lr), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, pr++, rr -= Lr;
          this._timeAccumulator = rr < 0 ? 0 : rr
        } else {
          const rr = this.useConstantAnimationDeltaTime ? 16 : Math.max(Kt.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Kt.MaxDeltaTime));
          this._animationRatio = .06 * rr, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.aU && this._advancePhysicsEngineStep(rr)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(rr) {
        if (rr?.outputRenderTarget && !rr?.isRigCamera && (rr.outputRenderTarget._cleared = !1), rr?.rigCameras?.length)
          for (let Lr = 0; Lr < rr.rigCameras.length; ++Lr) {
            const tr = rr.rigCameras[Lr].outputRenderTarget;
            tr && (tr._cleared = !1)
          }
      }
      resetDrawCache(rr) {
        if (this.meshes)
          for (const Lr of this.meshes) Lr.resetDrawCache(rr)
      }
      _renderWithFrameGraph() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, rr)
          for (const tr of this.cameras)
            if (tr.update(), 0 !== tr.cameraRigMode)
              for (let rr = 0; rr < tr._rigCameras.length; rr++) tr._rigCameras[rr].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(Lr)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(rr) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const Lr = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), pr.j.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let rr = 0; rr < this._renderTargets.length; rr++) {
            const tr = this._renderTargets.data[rr],
              pr = tr.activeCamera || Lr;
            this._renderRenderTarget(tr, pr, !0, this.dumpNextRenderTargets)
          }
          pr.j.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let tr = 0, pr = this._beforeClearStage; tr < pr.length; tr++) {
          pr[tr].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const Lr = this.getActiveMeshCandidates(),
            tr = Lr.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let rr = 0; rr < tr; rr++) {
                const tr = Lr.data[rr];
                tr._internalAbstractMeshDataInfo._wasActiveLastFrame && tr.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const rr = this._activeParticleSystems.length;
              for (let Lr = 0; Lr < rr; Lr++) this._activeParticleSystems.data[Lr].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let pr = 0; pr < tr; pr++) {
              const tr = Lr.data[pr];
              tr._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, tr.isBlocked || (this._totalVertices.addCount(tr.getTotalVertices(), !1), tr.isReady() && tr.isEnabled() && !tr.JN.hasAZeroComponent && (tr.computeWorldMatrix(rr), tr.actionManager && tr.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(tr)))
            }
            if (this.particlesEnabled)
              for (let rr = 0; rr < this.mY.length; rr++) {
                const Lr = this.mY[rr];
                if (!Lr.isStarted() || !Lr.emitter) continue;
                const tr = Lr.emitter;
                tr.position && !tr.isEnabled() || (this._activeParticleSystems.push(Lr), Lr.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, rr._shouldRender()) {
          if (this._renderId++, this.activeCamera = Lr, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), rr.render(tr, pr)
        }
        this._intermediateRendering = !1
      }
      render() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.fn) return;
        const tr = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(rr, Lr)
        } finally {
          this._renderingMeshEvaluationDepth = tr
        }
      }
      _renderFrame(rr, Lr) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), er.e.rM = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const tr of this.activeCameras) this._checkCameraRenderTarget(tr);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), Lr || this.animate();
        for (let tr = 0, pr = this._beforeCameraUpdateStage; tr < pr.length; tr++) {
          pr[tr].action()
        }
        if (rr)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let tr = 0; tr < this.activeCameras.length; tr++) {
              const rr = this.activeCameras[tr];
              if (rr.update(), 0 !== rr.cameraRigMode)
                for (let Lr = 0; Lr < rr._rigCameras.length; Lr++) rr._rigCameras[Lr].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let tr = 0; tr < this.activeCamera._rigCameras.length; tr++) this.activeCamera._rigCameras[tr].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(rr, Lr);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const rr = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            pr.j.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let Lr = 0; Lr < this.customRenderTargets.length; Lr++) {
              const tr = this.customRenderTargets[Lr],
                pr = tr.activeCamera || this.activeCamera;
              this._renderRenderTarget(tr, pr, rr !== pr, this.dumpNextRenderTargets)
            }
            pr.j.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = rr?.renderPassId ?? 0, this.activeCamera = rr, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let Lr = 0, tr = this._beforeClearStage; Lr < tr.length; Lr++) {
            tr[Lr].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let Lr = 0, tr = this._gatherRenderTargetsStage; Lr < tr.length; Lr++) {
            tr[Lr].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Lr = 0; Lr < this.activeCameras.length; Lr++) this._processSubCameras(this.activeCameras[Lr], Lr > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let tr = 0, pr = this._afterRenderStage; tr < pr.length; tr++) {
          pr[tr].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let rr = 0; rr < this._toBeDisposed.length; rr++) {
            const Lr = this._toBeDisposed[rr];
            Lr && Lr.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let rr = 0; rr < this.materials.length; rr++) this.materials[rr].freeze()
      }
      unfreezeMaterials() {
        for (let rr = 0; rr < this.materials.length; rr++) this.materials[rr].unfreeze()
      }
      dispose() {
        if (this.fn) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, jr.b)(this.stopAllAnimations)) {
          for (const rr of this._activeAnimatables) rr.onAnimationEndObservable.clear(), rr.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const rr = this._activeRequests.slice();
        for (const Kr of rr) Kr.abort();
        this._activeRequests.length = 0;
        try {
          this.pM.notifyObservers(this)
        } catch (sr) {
          rt.b.Error("An error occurred while calling onDisposeObservable!", sr)
        }
        this.detachControl();
        const Lr = this._engine.getInputElement?.();
        if (Lr)
          for (let Kr = 0; Kr < this.cameras.length; Kr++) this.cameras[Kr].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (rr => rr.dispose(!0))), this._disposeList(this.transformNodes, (rr => rr.dispose(!0)));
        const tr = this.cameras;
        this._disposeList(tr), this._disposeList(this.mY), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let pr = this._engine.scenes.indexOf(this);
        if (pr > -1 && this._engine.scenes.splice(pr, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, er.i)(), xr.c._LastCreatedScene === this) {
          xr.c._LastCreatedScene = null;
          let rr = xr.c.Instances.length - 1;
          for (; rr >= 0;) {
            const Lr = xr.c.Instances[rr];
            if (Lr.scenes.length > 0) {
              xr.c._LastCreatedScene = Lr.scenes[this._engine.scenes.length - 1];
              break
            }
            rr--
          }
        }
        pr = this._engine._virtualScenes.indexOf(this), pr > -1 && this._engine._virtualScenes.splice(pr, 1), this._engine.wipeCaches(!0), this.pM.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(rr, Lr) {
        const tr = rr.slice(0);
        Lr = Lr ?? (rr => rr.dispose());
        for (const pr of tr) Lr(pr);
        rr.length = 0
      }
      get fn() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let rr = 0; rr < this.meshes.length; rr++) {
          const Lr = this.meshes[rr].geometry;
          Lr && Lr.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const rr of this.textures) {
          rr._buffer && (rr._buffer = null)
        }
      }
      getWorldExtends(rr) {
        const Lr = new Rr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          tr = new Rr.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        rr = rr || (() => !0);
        const pr = this.meshes.filter(rr);
        for (const sr of pr) {
          if (sr.computeWorldMatrix(!0), !sr.hY || 0 === sr.hY.length || sr.infiniteDistance) continue;
          const rr = sr.YG(),
            pr = rr.boundingBox.minimumWorld,
            Kr = rr.boundingBox.maximumWorld;
          Rr.r.CheckExtends(pr, Lr, tr), Rr.r.CheckExtends(Kr, Lr, tr)
        }
        return Lr.x === Number.MAX_VALUE ? {
          min: Rr.r.Zero(),
          max: Rr.r.Zero()
        } : {
          min: Lr,
          max: tr
        }
      }
      createPickingRay(rr, Lr, tr, pr) {
        throw (0, jr.k)("Ray")
      }
      createPickingRayToRef(rr, Lr, tr, pr, sr) {
        throw (0, jr.k)("Ray")
      }
      createPickingRayInCameraSpace(rr, Lr, tr) {
        throw (0, jr.k)("Ray")
      }
      createPickingRayInCameraSpaceToRef(rr, Lr, tr, pr) {
        throw (0, jr.k)("Ray")
      }
      iq(rr, Lr, tr, pr, sr, Kr) {
        const Cr = (0, jr.k)("Ray", !0);
        return Cr && rt.b.Warn(Cr), new qr.e
      }
      pickWithBoundingInfo(rr, Lr, tr, pr, sr) {
        const Kr = (0, jr.k)("Ray", !0);
        return Kr && rt.b.Warn(Kr), new qr.e
      }
      pickWithRay(rr, Lr, tr, pr) {
        throw (0, jr.k)("Ray")
      }
      multiPick(rr, Lr, tr, pr, sr) {
        throw (0, jr.k)("Ray")
      }
      multiPickWithRay(rr, Lr, tr) {
        throw (0, jr.k)("Ray")
      }
      setPointerOverMesh(rr, Lr, tr) {
        this._inputManager.setPointerOverMesh(rr, Lr, tr)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const rr of this.geometries) rr._rebuild();
        for (const rr of this.meshes) rr._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const rr of this._components) rr.rebuild();
        for (const rr of this.mY) rr.rebuild();
        if (this.spriteManagers)
          for (const rr of this.spriteManagers) rr.rebuild()
      }
      _rebuildTextures() {
        for (const rr of this.textures) rr._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(rr, Lr, tr) {
        if (void 0 === Lr) return rr;
        const pr = [];
        for (const sr in rr) {
          const Kr = rr[sr];
          Sr.e && Sr.e.MatchesQuery(Kr, Lr) && (!tr || tr(Kr)) && pr.push(Kr)
        }
        return pr
      }
      getMeshesByTags(rr, Lr) {
        return this._getByTags(this.meshes, rr, Lr)
      }
      getCamerasByTags(rr, Lr) {
        return this._getByTags(this.cameras, rr, Lr)
      }
      getLightsByTags(rr, Lr) {
        return this._getByTags(this.lights, rr, Lr)
      }
      getMaterialByTags(rr, Lr) {
        return this._getByTags(this.materials, rr, Lr).concat(this._getByTags(this.multiMaterials, rr, Lr))
      }
      getTransformNodesByTags(rr, Lr) {
        return this._getByTags(this.transformNodes, rr, Lr)
      }
      setRenderingOrder(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(rr, Lr, tr, pr)
      }
      setRenderingAutoClearDepthStencil(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(rr, Lr, tr, pr)
      }
      getAutoClearDepthStencilSetup(rr) {
        return this._renderingManager.getAutoClearDepthStencilSetup(rr)
      }
      _forceBlockMaterialDirtyMechanism(rr) {
        this._blockMaterialDirtyMechanism = rr
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(rr) {
        this._blockMaterialDirtyMechanism !== rr && (this._blockMaterialDirtyMechanism = rr, rr || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(rr, Lr) {
        if (!this._blockMaterialDirtyMechanism)
          for (const tr of this.materials) Lr && !Lr(tr) || tr.Zsr(rr)
      }
      _loadFile(rr, Lr, tr, pr, sr, Kr, Cr) {
        const br = (0, Gr.q)(rr, Lr, tr, pr ? this.offlineProvider : void 0, sr, Kr, Cr);
        return this._activeRequests.push(br), br.onCompleteObservable.add((rr => {
          this._activeRequests.splice(this._activeRequests.indexOf(rr), 1)
        })), br
      }
      async _loadFileAsync(rr, Lr, tr, pr, sr) {
        return await new Promise(((Kr, Cr) => {
          this._loadFile(rr, (rr => {
            Kr(rr)
          }), Lr, tr, pr, ((rr, Lr) => {
            Cr(Lr)
          }), sr)
        }))
      }
      async _loadDelayedFileAsync(rr, Lr, tr) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const pr = `${rr}|${Lr?"binary":"string"}`;
        let sr = this._delayedFileRequests.get(pr);
        if (!sr) {
          sr = Lr ? this._loadFileAsync(rr, void 0, tr, !0) : this._loadFileAsync(rr, void 0, tr, !1);
          const Kr = sr;
          (async () => {
            try {
              await Kr
            } catch {}
            this._delayedFileRequests?.delete(pr)
          })(), this._delayedFileRequests.set(pr, sr)
        }
        return await sr
      }
      _requestFile(rr, Lr, tr, pr, sr, Kr, Cr) {
        const br = (0, Gr.C)(rr, Lr, tr, pr ? this.offlineProvider : void 0, sr, Kr, Cr);
        return this._activeRequests.push(br), br.onCompleteObservable.add((rr => {
          this._activeRequests.splice(this._activeRequests.indexOf(rr), 1)
        })), br
      }
      async _requestFileAsync(rr, Lr, tr, pr, sr) {
        return await new Promise(((Kr, Cr) => {
          this._requestFile(rr, (rr => {
            Kr(rr)
          }), Lr, tr, pr, (rr => {
            Cr(rr)
          }), sr)
        }))
      }
      _readFile(rr, Lr, tr, pr, sr) {
        const Kr = (0, Gr.y)(rr, Lr, tr, pr, sr);
        return this._activeRequests.push(Kr), Kr.onCompleteObservable.add((rr => {
          this._activeRequests.splice(this._activeRequests.indexOf(rr), 1)
        })), Kr
      }
      async _readFileAsync(rr, Lr, tr) {
        return await new Promise(((pr, sr) => {
          this._readFile(rr, (rr => {
            pr(rr)
          }), Lr, tr, (rr => {
            sr(rr)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, jr.k)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(rr) {
        return this.setActiveCameraById(rr)
      }
      getMaterialByID(rr) {
        return this.getMaterialById(rr)
      }
      getLastMaterialByID(rr) {
        return this.getLastMaterialById(rr)
      }
      getTextureByUniqueID(rr) {
        return this.getTextureByUniqueId(rr)
      }
      getCameraByID(rr) {
        return this.getCameraById(rr)
      }
      getCameraByUniqueID(rr) {
        return this.getCameraByUniqueId(rr)
      }
      getBoneByID(rr) {
        return this.getBoneById(rr)
      }
      getLightByID(rr) {
        return this.getLightById(rr)
      }
      getLightByUniqueID(rr) {
        return this.getLightByUniqueId(rr)
      }
      getParticleSystemByID(rr) {
        return this.getParticleSystemById(rr)
      }
      getGeometryByID(rr) {
        return this.getGeometryById(rr)
      }
      getMeshByID(rr) {
        return this.getMeshById(rr)
      }
      getMeshByUniqueID(rr) {
        return this.getMeshByUniqueId(rr)
      }
      getLastMeshByID(rr) {
        return this.getLastMeshById(rr)
      }
      getMeshesByID(rr) {
        return this.getMeshesById(rr)
      }
      getTransformNodeByID(rr) {
        return this.getTransformNodeById(rr)
      }
      getTransformNodeByUniqueID(rr) {
        return this.getTransformNodeByUniqueId(rr)
      }
      getTransformNodesByID(rr) {
        return this.getTransformNodesById(rr)
      }
      getNodeByID(rr) {
        return this.getNodeById(rr)
      }
      getLastEntryByID(rr) {
        return this.getLastEntryById(rr)
      }
      getLastSkeletonByID(rr) {
        return this.getLastSkeletonById(rr)
      }
    }
    Kt.FOGMODE_NONE = 0, Kt.FOGMODE_EXP = 1, Kt.FOGMODE_EXP2 = 2, Kt.FOGMODE_LINEAR = 3, Kt.MinDeltaTime = 1, Kt.MaxDeltaTime = 1e3, Kt._OriginalDefaultMaterialFactory = Kt.DefaultMaterialFactory;
    let Ct = !1;

    function bt() {
      Ct || (Ct = !0, (0, Lt.h)("BABYLON.Scene", Kt))
    }(Ur = Kt.prototype).sortActiveAnimatables ?? (Ur.sortActiveAnimatables = (0, jr.h)("Scene", "sortActiveAnimatables")), (rL = Kt.prototype).beginWeightedAnimation ?? (rL.beginWeightedAnimation = (0, jr.h)("Scene", "beginWeightedAnimation")), (LL = Kt.prototype).beginAnimation ?? (LL.beginAnimation = (0, jr.h)("Scene", "beginAnimation")), (tL = Kt.prototype).beginHierarchyAnimation ?? (tL.beginHierarchyAnimation = (0, jr.h)("Scene", "beginHierarchyAnimation")), (pL = Kt.prototype).beginDirectAnimation ?? (pL.beginDirectAnimation = (0, jr.h)("Scene", "beginDirectAnimation")), (sL = Kt.prototype).beginDirectHierarchyAnimation ?? (sL.beginDirectHierarchyAnimation = (0, jr.h)("Scene", "beginDirectHierarchyAnimation")), (KL = Kt.prototype).getAnimatableByTarget ?? (KL.getAnimatableByTarget = (0, jr.h)("Scene", "getAnimatableByTarget")), (CL = Kt.prototype).getAllAnimatablesByTarget ?? (CL.getAllAnimatablesByTarget = (0, jr.h)("Scene", "getAllAnimatablesByTarget")), (bL = Kt.prototype).stopAllAnimations ?? (bL.stopAllAnimations = (0, jr.h)("Scene", "stopAllAnimations")), (kL = Kt.prototype).getSoundByName ?? (kL.getSoundByName = (0, jr.h)("Scene", "getSoundByName")), (SL = Kt.prototype).createOrUpdateSelectionOctree ?? (SL.createOrUpdateSelectionOctree = (0, jr.h)("Scene", "createOrUpdateSelectionOctree")), (RL = Kt.prototype).createDefaultLight ?? (RL.createDefaultLight = (0, jr.h)("Scene", "createDefaultLight")), (NL = Kt.prototype).createDefaultCamera ?? (NL.createDefaultCamera = (0, jr.h)("Scene", "createDefaultCamera")), (yL = Kt.prototype).createDefaultCameraOrLight ?? (yL.createDefaultCameraOrLight = (0, jr.h)("Scene", "createDefaultCameraOrLight")), (qL = Kt.prototype).createDefaultSkybox ?? (qL.createDefaultSkybox = (0, jr.h)("Scene", "createDefaultSkybox")), (BL = Kt.prototype).createDefaultEnvironment ?? (BL.createDefaultEnvironment = (0, jr.h)("Scene", "createDefaultEnvironment")), (aL = Kt.prototype).createDefaultVRExperience ?? (aL.createDefaultVRExperience = (0, jr.h)("Scene", "createDefaultVRExperience")), (eL = Kt.prototype).createDefaultXRExperienceAsync ?? (eL.createDefaultXRExperienceAsync = (0, jr.h)("Scene", "createDefaultXRExperienceAsync")), (ZL = Kt.prototype).getGlowLayerByName ?? (ZL.getGlowLayerByName = (0, jr.h)("Scene", "getGlowLayerByName")), (vL = Kt.prototype).getHighlightLayerByName ?? (vL.getHighlightLayerByName = (0, jr.h)("Scene", "getHighlightLayerByName")), (wL = Kt.prototype).getSelectionOutlineLayerByName ?? (wL.getSelectionOutlineLayerByName = (0, jr.h)("Scene", "getSelectionOutlineLayerByName")), (xL = Kt.prototype).removeLensFlareSystem ?? (xL.removeLensFlareSystem = (0, jr.h)("Scene", "removeLensFlareSystem")), (jL = Kt.prototype).addLensFlareSystem ?? (jL.addLensFlareSystem = (0, jr.h)("Scene", "addLensFlareSystem")), (gL = Kt.prototype).getLensFlareSystemByName ?? (gL.getLensFlareSystemByName = (0, jr.h)("Scene", "getLensFlareSystemByName")), (cL = Kt.prototype).getLensFlareSystemByID ?? (cL.getLensFlareSystemByID = (0, jr.h)("Scene", "getLensFlareSystemByID")), (lL = Kt.prototype).getLensFlareSystemById ?? (lL.getLensFlareSystemById = (0, jr.h)("Scene", "getLensFlareSystemById")), (fL = Kt.prototype).getPhysicsEngine ?? (fL.getPhysicsEngine = (0, jr.h)("Scene", "getPhysicsEngine")), (uL = Kt.prototype).enablePhysics ?? (uL.enablePhysics = (0, jr.h)("Scene", "enablePhysics")), (HL = Kt.prototype).disablePhysicsEngine ?? (HL.disablePhysicsEngine = (0, jr.h)("Scene", "disablePhysicsEngine")), (EL = Kt.prototype).isPhysicsEnabled ?? (EL.isPhysicsEnabled = (0, jr.h)("Scene", "isPhysicsEnabled")), (YL = Kt.prototype).deleteCompoundImpostor ?? (YL.deleteCompoundImpostor = (0, jr.h)("Scene", "deleteCompoundImpostor")), (FL = Kt.prototype).removeReflectionProbe ?? (FL.removeReflectionProbe = (0, jr.h)("Scene", "removeReflectionProbe")), (iL = Kt.prototype).addReflectionProbe ?? (iL.addReflectionProbe = (0, jr.h)("Scene", "addReflectionProbe")), (nL = Kt.prototype).getBoundingBoxRenderer ?? (nL.getBoundingBoxRenderer = (0, jr.h)("Scene", "getBoundingBoxRenderer")), (DL = Kt.prototype).enableDepthRenderer ?? (DL.enableDepthRenderer = (0, jr.h)("Scene", "enableDepthRenderer")), (TL = Kt.prototype).disableDepthRenderer ?? (TL.disableDepthRenderer = (0, jr.h)("Scene", "disableDepthRenderer")), (JL = Kt.prototype).enableFluidRenderer ?? (JL.enableFluidRenderer = (0, jr.h)("Scene", "enableFluidRenderer")), (WL = Kt.prototype).disableFluidRenderer ?? (WL.disableFluidRenderer = (0, jr.h)("Scene", "disableFluidRenderer")), (PL = Kt.prototype).enableGeometryBufferRenderer ?? (PL.enableGeometryBufferRenderer = (0, jr.h)("Scene", "enableGeometryBufferRenderer")), (oL = Kt.prototype).disableGeometryBufferRenderer ?? (oL.disableGeometryBufferRenderer = (0, jr.h)("Scene", "disableGeometryBufferRenderer")), (OL = Kt.prototype).enableIblCdfGenerator ?? (OL.enableIblCdfGenerator = (0, jr.h)("Scene", "enableIblCdfGenerator")), (AL = Kt.prototype).disableIblCdfGenerator ?? (AL.disableIblCdfGenerator = (0, jr.h)("Scene", "disableIblCdfGenerator")), (dL = Kt.prototype).getOutlineRenderer ?? (dL.getOutlineRenderer = (0, jr.h)("Scene", "getOutlineRenderer")), (IL = Kt.prototype).enablePrePassRenderer ?? (IL.enablePrePassRenderer = (0, jr.h)("Scene", "enablePrePassRenderer")), (XL = Kt.prototype).disablePrePassRenderer ?? (XL.disablePrePassRenderer = (0, jr.h)("Scene", "disablePrePassRenderer")), (ML = Kt.prototype).enableSubSurfaceForPrePass ?? (ML.enableSubSurfaceForPrePass = (0, jr.h)("Scene", "enableSubSurfaceForPrePass")), (hL = Kt.prototype).disableSubSurfaceForPrePass ?? (hL.disableSubSurfaceForPrePass = (0, jr.h)("Scene", "disableSubSurfaceForPrePass")), (mL = Kt.prototype).pickSprite ?? (mL.pickSprite = (0, jr.h)("Scene", "pickSprite")), (GL = Kt.prototype).pickSpriteWithRay ?? (GL.pickSpriteWithRay = (0, jr.h)("Scene", "pickSpriteWithRay")), (QL = Kt.prototype).multiPickSprite ?? (QL.multiPickSprite = (0, jr.h)("Scene", "multiPickSprite")), (VL = Kt.prototype).multiPickSpriteWithRay ?? (VL.multiPickSpriteWithRay = (0, jr.h)("Scene", "multiPickSpriteWithRay")), (zL = Kt.prototype).setPointerOverSprite ?? (zL.setPointerOverSprite = (0, jr.h)("Scene", "setPointerOverSprite")), (UL = Kt.prototype).getPointerOverSprite ?? (UL.getPointerOverSprite = (0, jr.h)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(Kt.prototype, "mainSoundTrack") || Object.defineProperty(Kt.prototype, "mainSoundTrack", (0, jr.e)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(Kt.prototype, "soundTracks") || Object.defineProperty(Kt.prototype, "soundTracks", (0, jr.e)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(Kt.prototype, "audioEnabled") || Object.defineProperty(Kt.prototype, "audioEnabled", (0, jr.e)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(Kt.prototype, "headphone") || Object.defineProperty(Kt.prototype, "headphone", (0, jr.e)("Scene", "headphone")), Object.getOwnPropertyDescriptor(Kt.prototype, "audioListenerPositionProvider") || Object.defineProperty(Kt.prototype, "audioListenerPositionProvider", (0, jr.e)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(Kt.prototype, "audioListenerRotationProvider") || Object.defineProperty(Kt.prototype, "audioListenerRotationProvider", (0, jr.e)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(Kt.prototype, "audioPositioningRefreshRate") || Object.defineProperty(Kt.prototype, "audioPositioningRefreshRate", (0, jr.e)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(Kt.prototype, "selectionOctree") || Object.defineProperty(Kt.prototype, "selectionOctree", (0, jr.e)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(Kt.prototype, "debugLayer") || Object.defineProperty(Kt.prototype, "debugLayer", (0, jr.e)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(Kt.prototype, "gamepadManager") || Object.defineProperty(Kt.prototype, "gamepadManager", (0, jr.e)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(Kt.prototype, "simplificationQueue") || Object.defineProperty(Kt.prototype, "simplificationQueue", (0, jr.e)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(Kt.prototype, "onBeforePhysicsObservable") || Object.defineProperty(Kt.prototype, "onBeforePhysicsObservable", (0, jr.e)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(Kt.prototype, "onAfterPhysicsObservable") || Object.defineProperty(Kt.prototype, "onAfterPhysicsObservable", (0, jr.e)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(Kt.prototype, "reflectionProbes") || Object.defineProperty(Kt.prototype, "reflectionProbes", (0, jr.e)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(Kt.prototype, "forceShowBoundingBoxes") || Object.defineProperty(Kt.prototype, "forceShowBoundingBoxes", (0, jr.e)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(Kt.prototype, "depthPeelingRenderer") || Object.defineProperty(Kt.prototype, "depthPeelingRenderer", (0, jr.e)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(Kt.prototype, "useOrderIndependentTransparency") || Object.defineProperty(Kt.prototype, "useOrderIndependentTransparency", (0, jr.e)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(Kt.prototype, "fluidRenderer") || Object.defineProperty(Kt.prototype, "fluidRenderer", (0, jr.e)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(Kt.prototype, "geometryBufferRenderer") || Object.defineProperty(Kt.prototype, "geometryBufferRenderer", (0, jr.e)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(Kt.prototype, "iblCdfGenerator") || Object.defineProperty(Kt.prototype, "iblCdfGenerator", (0, jr.e)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(Kt.prototype, "prePassRenderer") || Object.defineProperty(Kt.prototype, "prePassRenderer", (0, jr.e)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(Kt.prototype, "subSurfaceConfiguration") || Object.defineProperty(Kt.prototype, "subSurfaceConfiguration", (0, jr.e)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(Kt.prototype, "spriteManagers") || Object.defineProperty(Kt.prototype, "spriteManagers", (0, jr.e)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(Kt.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(Kt.prototype, "onBeforeSpritesRenderingObservable", (0, jr.e)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(Kt.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(Kt.prototype, "onAfterSpritesRenderingObservable", (0, jr.e)("Scene", "onAfterSpritesRenderingObservable"))
  },
  42935: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      c: () => sr
    });
    class pr {}
    pr.NAME_EFFECTLAYER = "EffectLayer", pr.NAME_LAYER = "Layer", pr.NAME_LENSFLARESYSTEM = "LensFlareSystem", pr.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", pr.NAME_PARTICLESYSTEM = "ParticleSystem", pr.NAME_GAMEPAD = "Gamepad", pr.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", pr.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", pr.NAME_PREPASSRENDERER = "PrePassRenderer", pr.NAME_DEPTHRENDERER = "DepthRenderer", pr.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", pr.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", pr.NAME_SPRITE = "Sprite", pr.NAME_SUBSURFACE = "SubSurface", pr.NAME_OUTLINERENDERER = "Outline", pr.NAME_PROCEDURALTEXTURE = "ProceduralTexture", pr.NAME_SHADOWGENERATOR = "ShadowGenerator", pr.NAME_OCTREE = "Xkr", pr.NAME_PHYSICSENGINE = "PhysicsEngine", pr.NAME_AUDIO = "Audio", pr.NAME_FLUIDRENDERER = "FluidRenderer", pr.NAME_IBLCDFGENERATOR = "iblCDFGenerator", pr.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", pr.STEP_ISREADYFORMESH_EFFECTLAYER = 0, pr.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, pr.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, pr.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, pr.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, pr.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, pr.STEP_BEFORECAMERADRAW_PREPASS = 0, pr.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, pr.STEP_BEFORECAMERADRAW_LAYER = 2, pr.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, pr.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, pr.STEP_BEFORERENDERINGMESH_PREPASS = 0, pr.STEP_BEFORERENDERINGMESH_OUTLINE = 1, pr.STEP_AFTERRENDERINGMESH_PREPASS = 0, pr.STEP_AFTERRENDERINGMESH_OUTLINE = 1, pr.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, pr.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, pr.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, pr.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, pr.STEP_BEFORECLEAR_PREPASS = 1, pr.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, pr.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, pr.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, pr.STEP_AFTERCAMERADRAW_PREPASS = 0, pr.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, pr.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, pr.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, pr.STEP_AFTERCAMERADRAW_LAYER = 4, pr.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, pr.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, pr.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, pr.STEP_AFTERRENDER_AUDIO = 0, pr.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, pr.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, pr.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, pr.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, pr.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, pr.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, pr.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, pr.STEP_POINTERMOVE_SPRITE = 0, pr.STEP_POINTERDOWN_SPRITE = 0, pr.STEP_POINTERUP_SPRITE = 0;
    class sr extends Array {
      constructor(rr) {
        super(...rr)
      }
      static Create() {
        return Object.create(sr.prototype)
      }
      registerStep(rr, Lr, tr) {
        let pr, sr = 0;
        for (; sr < this.length; sr++) {
          if (pr = this[sr].index, rr < pr) break
        }
        this.splice(sr, 0, {
          index: rr,
          component: Lr,
          action: tr.bind(Lr)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  42778: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      g: () => br,
      h: () => pr,
      j: () => sr,
      k: () => Kr
    });

    function pr(rr, Lr, tr, pr, sr, Kr) {
      function Cr(rr) {
        if (void 0 !== rr && "function" !== typeof rr) throw new TypeError("Function expected");
        return rr
      }
      for (var br, kr = pr.kind, Sr = "getter" === kr ? "get" : "setter" === kr ? "set" : "value", Rr = !Lr && rr ? pr.static ? rr : rr.prototype : null, Nr = Lr || (Rr ? Object.getOwnPropertyDescriptor(Rr, pr.name) : {}), yr = !1, qr = tr.length - 1; qr >= 0; qr--) {
        var Br = {};
        for (var ar in pr) Br[ar] = "access" === ar ? {} : pr[ar];
        for (var ar in pr.access) Br.access[ar] = pr.access[ar];
        Br.addInitializer = function(rr) {
          if (yr) throw new TypeError("Cannot add initializers after decoration has completed");
          Kr.push(Cr(rr || null))
        };
        var er = (0, tr[qr])("accessor" === kr ? {
          get: Nr.get,
          set: Nr.set
        } : Nr[Sr], Br);
        if ("accessor" === kr) {
          if (void 0 === er) continue;
          if (null === er || "object" !== typeof er) throw new TypeError("Object expected");
          (br = Cr(er.get)) && (Nr.get = br), (br = Cr(er.set)) && (Nr.set = br), (br = Cr(er.init)) && sr.unshift(br)
        } else(br = Cr(er)) && ("field" === kr ? sr.unshift(br) : Nr[Sr] = br)
      }
      Rr && Object.defineProperty(Rr, pr.name, Nr), yr = !0
    }

    function sr(rr, Lr, tr) {
      for (var pr = arguments.length > 2, sr = 0; sr < Lr.length; sr++) tr = pr ? Lr[sr].call(rr, tr) : Lr[sr].call(rr);
      return pr ? tr : void 0
    }

    function Kr(rr, Lr, tr) {
      return "symbol" === typeof Lr && (Lr = Lr.description ? "[".concat(Lr.description, "]") : ""), Object.defineProperty(rr, "name", {
        configurable: !0,
        value: tr ? "".concat(tr, " ", Lr) : Lr
      })
    }
    Object.create;
    Object.create;

    function Cr(rr, Lr, tr, pr) {
      if ("a" === tr && !pr) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Lr ? rr !== Lr || !pr : !Lr.has(rr)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === tr ? pr : "a" === tr ? pr.call(rr) : pr ? pr.value : Lr.get(rr)
    }

    function br(rr, Lr, tr, pr, sr) {
      if ("m" === pr) throw new TypeError("Private method is not writable");
      if ("a" === pr && !sr) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Lr ? rr !== Lr || !sr : !Lr.has(rr)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === pr ? sr.call(rr, tr) : sr ? sr.value = tr : Lr.set(rr, tr), tr
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);