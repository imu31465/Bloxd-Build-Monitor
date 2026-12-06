export const id = 313;
export const ids = [313];
export const modules = {
  43716: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os,
      g: () => Hs,
      k: () => hs,
      m: () => zs
    });
    var ks = ts(43519),
      os = ts(41872),
      Es = ts(43659),
      Ps = ts(43550);
    class Os {
      get gR() {
        return this._isDisposed
      }
      constructor(ss, Cs, ts) {
        let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Os = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          zs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          hs = arguments.length > 7 ? arguments[7] : void 0,
          ps = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Ps.e)(), ss && ss.JY ? this._engine = ss.JY().zH() : this._engine = ss, this._updatable = ts, this._instanced = Os, this._divisor = hs || 1, this._label = ps, Cs instanceof ks.b ? (this._data = null, this._buffer = Cs) : (this._data = Cs, this._buffer = null), this.byteStride = zs ? os : os * Float32Array.BYTES_PER_ELEMENT, Es || this.create()
      }
      createVertexBuffer(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ps = arguments.length > 6 ? arguments[6] : void 0;
        const Os = Es ? Cs : Cs * Float32Array.BYTES_PER_ELEMENT,
          hs = ks ? Es ? ks : ks * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new zs(this._engine, this, ss, this._updatable, !0, hs, void 0 === os ? this._instanced : os, Os, ts, void 0, void 0, !0, this._divisor || Ps)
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
          os.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(ss) {
        this.create(ss)
      }
      updateDirectly(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ss, ks ? Cs : Cs * Float32Array.BYTES_PER_ELEMENT, ts ? ts * this.byteStride : void 0), this._data = 0 === Cs && void 0 === ts ? ss : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class zs {
      get gR() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(ss) {
        const Cs = 0 != ss;
        this._instanceDivisor = ss, Cs !== this._instanced && (this._instanced = Cs, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const ss = this.getData();
        return ss ? Array.isArray(ss) ? ss.length / (this.byteStride / 4) - this.byteOffset / 4 : (ss.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(ss, Cs, ts, ks, os, Ps, xs, Ds, qs, fs) {
        let Hs, Ts = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Ms = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          ws = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          Xs = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = ss, "object" === typeof ks && null !== ks ? (Hs = ks.updatable ?? !1, os = ks.postponeInternalCreation, Ps = ks.stride, xs = ks.instanced, Ds = ks.offset, qs = ks.size, fs = ks.type, Ts = ks.normalized ?? !1, Ms = ks.useBytes ?? !1, ws = ks.divisor ?? 1, Xs = ks.takeBufferOwnership ?? !1, this._label = ks.label) : Hs = !!ks, Cs instanceof Os ? (this._buffer = Cs, this._ownsBuffer = Xs) : (this._buffer = new Os(ss, Cs, Hs, Ps, os, xs, Ms, ws, this._label), this._ownsBuffer = !0), this.uniqueId = zs._Counter++, this._kind = ts, void 0 === fs) {
          const ss = this.getData();
          this.type = ss ? ps(ss) : zs.FLOAT
        } else this.type = fs;
        const As = (0, Es.q)(this.type);
        Ms ? (this._size = qs || (Ps ? Ps / As : hs(ts)), this.byteStride = Ps || this._buffer.byteStride || this._size * As, this.byteOffset = Ds || 0) : (this._size = qs || Ps || hs(ts), this.byteStride = Ps ? Ps * As : this._buffer.byteStride || this._size * As, this.byteOffset = (Ds || 0) * As), this.normalized = Ts, this._instanced = void 0 !== xs && xs, this._instanceDivisor = xs ? ws : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(ss) {
        switch (ss) {
          case zs.BYTE:
            return 0;
          case zs.UNSIGNED_BYTE:
            return 1;
          case zs.SHORT:
            return 2;
          case zs.UNSIGNED_SHORT:
            return 3;
          case zs.INT:
            return 4;
          case zs.UNSIGNED_INT:
            return 5;
          case zs.FLOAT:
            return 6;
          case zs.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${ss}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (zs._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(ss, Cs) {
        const ts = this.getData();
        return ts ? (0, Es.o)(ts, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ss, Cs) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, Es.q)(this.type)
      }
      tPs() {
        return this.byteOffset / (0, Es.q)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Es.q)(this.type) : this._size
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
      updateDirectly(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(ss, Cs, void 0, ts), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(ss, Cs) {
        (0, Es.i)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ss, this.normalized, ((ss, ts) => {
          for (let ks = 0; ks < this._size; ks++) Cs(ss[ks], ts + ks)
        }))
      }
      _alignBuffer() {}
    }

    function hs(ss) {
      switch (ss) {
        case zs.UVKind:
        case zs.UV2Kind:
        case zs.UV3Kind:
        case zs.UV4Kind:
        case zs.UV5Kind:
        case zs.UV6Kind:
          return 2;
        case zs.NormalKind:
        case zs.PositionKind:
          return 3;
        case zs.ColorKind:
        case zs.ColorInstanceKind:
        case zs.MatricesIndicesKind:
        case zs.MatricesIndicesExtraKind:
        case zs.MatricesWeightsKind:
        case zs.MatricesWeightsExtraKind:
        case zs.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + ss + "'")
      }
    }

    function ps(ss) {
      return ss instanceof Int8Array ? zs.BYTE : ss instanceof Uint8Array ? zs.UNSIGNED_BYTE : ss instanceof Int16Array ? zs.SHORT : ss instanceof Uint16Array ? zs.UNSIGNED_SHORT : ss instanceof Int32Array ? zs.INT : ss instanceof Uint32Array ? zs.UNSIGNED_INT : zs.FLOAT
    }

    function xs(ss) {
      return (0, Es.q)(ss)
    }

    function Ds(ss, Cs, ts, ks, os, Ps, Os, zs) {
      (0, Es.i)(ss, Cs, ts, ks, os, Ps, Os, ((ss, Cs) => {
        for (let ts = 0; ts < ks; ts++) zs(ss[ts], Cs + ts)
      }))
    }

    function qs(ss, Cs, ts, ks, os, Ps, Os, zs) {
      return (0, Es.o)(ss, Cs, ts, ks, os, Ps, Os, zs)
    }
    zs._Counter = 0, zs.BYTE = 5120, zs.UNSIGNED_BYTE = 5121, zs.SHORT = 5122, zs.UNSIGNED_SHORT = 5123, zs.INT = 5124, zs.UNSIGNED_INT = 5125, zs.FLOAT = 5126, zs.HALF_FLOAT = 5131, zs.PositionKind = "position", zs.NormalKind = "normal", zs.TangentKind = "tangent", zs.UVKind = "uv", zs.UV2Kind = "uv2", zs.UV3Kind = "uv3", zs.UV4Kind = "uv4", zs.UV5Kind = "uv5", zs.UV6Kind = "uv6", zs.ColorKind = "color", zs.ColorInstanceKind = "instanceColor", zs.MatricesIndicesKind = "matricesIndices", zs.MatricesWeightsKind = "matricesWeights", zs.MatricesIndicesExtraKind = "matricesIndicesExtra", zs.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let fs = !1;

    function Hs() {
      fs || (fs = !0, zs.DeduceStride = hs, zs.GetDataType = ps, zs.GetTypeByteLength = xs, zs.ForEach = Ds, zs.GetFloatData = qs)
    }
  },
  43519: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    class ks {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = ks._Counter++
      }
    }
    ks._Counter = 0
  },
  43714: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(40170),
      os = ts(43716);
    class Es {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || Cs && !this.pickedMesh.isVerticesDataPresent(os.m.NormalKind)) return null;
        let ts, Es = this.pickedMesh.DOs();
        0 === Es?.length && (Es = null);
        const Ps = ks.j.pH[0],
          Os = ks.j.pH[1],
          zs = ks.j.pH[2];
        if (Cs) {
          const ss = this.pickedMesh.getVerticesData(os.m.NormalKind);
          let Cs = Es ? ks.r.FromArrayToRef(ss, 3 * Es[3 * this.faceId], Ps) : Ps.Bks(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
            hs = Es ? ks.r.FromArrayToRef(ss, 3 * Es[3 * this.faceId + 1], Os) : Os.Bks(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
            ps = Es ? ks.r.FromArrayToRef(ss, 3 * Es[3 * this.faceId + 2], zs) : zs.Bks(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]);
          Cs = Cs.scale(this.bu), hs = hs.scale(this.bv), ps = ps.scale(1 - this.bu - this.bv), ts = new ks.r(Cs.x + hs.x + ps.x, Cs.y + hs.y + ps.y, Cs.z + hs.z + ps.z)
        } else {
          const ss = this.pickedMesh.getVerticesData(os.m.PositionKind),
            Cs = Es ? ks.r.FromArrayToRef(ss, 3 * Es[3 * this.faceId], Ps) : Ps.Bks(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
            hs = Es ? ks.r.FromArrayToRef(ss, 3 * Es[3 * this.faceId + 1], Os) : Os.Bks(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
            ps = Es ? ks.r.FromArrayToRef(ss, 3 * Es[3 * this.faceId + 2], zs) : zs.Bks(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]),
            xs = Cs.subtract(hs),
            Ds = ps.subtract(hs);
          ts = ks.r.Cross(xs, Ds)
        }
        const hs = (ss, Cs) => {
          if (-1 !== this.thinInstanceIndex) {
            const ts = ss._thinInstanceDataStorage.matrixData,
              os = this.thinInstanceIndex << 4;
            if (ts && ts.length > os) {
              const ss = ks.j.Matrix[0];
              ks.b.FromArrayToRef(ts, os, ss), ks.r.TransformNormalToRef(Cs, ss, Cs)
            }
          }
          let ts = ss.getWorldMatrix();
          ss.nonUniformScaling && (ks.j.Matrix[0].UW(ts), ts = ks.j.Matrix[0], ts.setTranslationFromFloats(0, 0, 0), ts.invert(), ts.transposeToRef(ks.j.Matrix[1]), ts = ks.j.Matrix[1]), ks.r.TransformNormalToRef(Cs, ts, Cs)
        };
        if (ss && hs(this.pickedMesh, ts), this.ray) {
          const Cs = ks.j.pH[0].UW(ts);
          ss || hs(this.pickedMesh, Cs), ks.r.Dot(Cs, this.ray.direction) > 0 && ts.negateInPlace()
        }
        return ts.normalize(), ts
      }
      getTextureCoordinates() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : os.m.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ss)) return null;
        const Cs = this.pickedMesh.DOs();
        if (!Cs) return null;
        const ts = this.pickedMesh.getVerticesData(ss);
        if (!ts) return null;
        let Es = ks.n.FromArray(ts, 2 * Cs[3 * this.faceId]),
          Ps = ks.n.FromArray(ts, 2 * Cs[3 * this.faceId + 1]),
          Os = ks.n.FromArray(ts, 2 * Cs[3 * this.faceId + 2]);
        return Es = Es.scale(this.bu), Ps = Ps.scale(this.bv), Os = Os.scale(1 - this.bu - this.bv), new ks.n(Es.x + Ps.x + Os.x, Es.y + Ps.y + Os.y)
      }
    }
  },
  43550: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es
    });
    var ks = ts(43433);
    let os = !1;

    function Es() {
      os || (os = !0, ks.ThinEngine.prototype.updateDynamicIndexBuffer = function(ss, Cs) {
        let ts;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ss), ts = ss.is32Bits ? Cs instanceof Uint32Array ? Cs : new Uint32Array(Cs) : Cs instanceof Uint16Array ? Cs : new Uint16Array(Cs), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, ts, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, ks.ThinEngine.prototype.updateDynamicVertexBuffer = function(ss, Cs, ts, ks) {
        this.bindArrayBuffer(ss), void 0 === ts && (ts = 0);
        const os = Cs.byteLength || Cs.length;
        void 0 === ks || ks >= os && 0 === ts ? Cs instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, ts, new Float32Array(Cs)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, ts, Cs) : Cs instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, ts, new Float32Array(Cs).subarray(0, ks / 4)) : (Cs = ArrayBuffer.isView(Cs) ? new Uint8Array(Cs.buffer, Cs.byteOffset, ks) : new Uint8Array(Cs, 0, ks), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, ts, Cs)), this._resetVertexBufferBinding()
      })
    }
  },
  43529: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    class ks {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Cs = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = Cs, !ss && (ss = Cs.createTexture(), !ss)) throw new Error("Unable to create webGL texture");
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
  43484: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ws
    });
    var ks = ts(40199),
      os = ts(43435),
      Es = ts(40194),
      Ps = ts(41872),
      Os = ts(40187),
      zs = ts(43492);
    class hs {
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
    class ps {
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
        const Cs = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = Cs ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = Cs ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = Cs ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = Cs ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = Cs ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = Cs ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = Cs ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = Cs ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = Cs ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = Cs ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = Cs ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = Cs ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? ss.enable(ss.STENCIL_TEST) : ss.disable(ss.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (ss.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (ss.stencilFuncSeparate(ss.FRONT, this.func, this.funcRef, this.funcMask), ss.stencilFuncSeparate(ss.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (ss.stencilOpSeparate(ss.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), ss.stencilOpSeparate(ss.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class xs {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = xs.ALWAYS, this.opStencilFail = xs.KEEP, this.opDepthFail = xs.KEEP, this.opStencilDepthPass = xs.REPLACE, this.backFunc = xs.ALWAYS, this.backOpStencilFail = xs.KEEP, this.backOpDepthFail = xs.KEEP, this.backOpStencilDepthPass = xs.REPLACE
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
    xs.ALWAYS = 519, xs.KEEP = 7680, xs.REPLACE = 7681;
    var Ds = ts(43497),
      qs = ts(43468),
      fs = ts(43417),
      Hs = ts(43456),
      Ts = ts(43463);

    function Ms(ss, Cs) {
      if (Cs) {
        const {
          requestAnimationFrame: ts
        } = Cs;
        if ("function" === typeof ts) return ts(ss)
      }
      if ((0, Hs.h)()) {
        const {
          requestAnimationFrame: ts
        } = Cs || window;
        if ("function" === typeof ts) return ts(ss)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(ss);
      return setTimeout(ss, 16)
    }
    class ws {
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
      get hOs() {
        return this._useReverseDepthBuffer
      }
      set hOs(ss) {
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
        if (ss) return this.isNDCHalfZRange ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, this.hOs ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SRGB_CONVERSIONS);
        {
          let ss = "";
          return this.isNDCHalfZRange && (ss += "#define IS_NDC_HALF_ZRANGE"), this.hOs && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
        }
      }
      _rebuildInternalTextures() {
        const ss = this._internalTexturesCache.slice();
        for (const Cs of ss) Cs._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const ss = this._renderTargetWrapperCache.slice();
        for (const Cs of ss) Cs.textures?.some((ss => 15 === ss.source)) || Cs._rebuild()
      }
      _rebuildEffects() {
        for (const ss in this._compiledEffects) {
          const Cs = this._compiledEffects[ss];
          Cs._pipelineContext = null, Cs._prepareEffect()
        }
        os.d.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        Ps.e.Warn(this.name + " context successfully restored."), this.OH.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(ss) {
        setTimeout((() => {
          this._clearEmptyResources();
          const Cs = this._depthCullingState.depthTest,
            ts = this._depthCullingState.depthFunc,
            ks = this._depthCullingState.depthMask,
            os = this._stencilState.stencilTest;
          ss(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = Cs, this._depthCullingState.depthFunc = ts, this._depthCullingState.depthMask = ks, this._stencilState.stencilTest = os, this._flagContextRestored()
        }), 0)
      }
      get gR() {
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
            Cs = [ss, ss, ss, ss, ss, ss];
          this._emptyCubeTexture = this.createRawCubeTexture(Cs, 1, 5, 0, !1, !1, 1)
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
        const Cs = this._activeRenderLoops.indexOf(ss);
        Cs >= 0 && (this._activeRenderLoops.splice(Cs, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: ss
            } = this.customAnimationFrameRequester;
            ss && ss(this.customAnimationFrameRequester.xH), delete this.customAnimationFrameRequester.xH
          }
        } else if (0 !== this._frameHandler) {
          const ss = this._frameHandler;
          if (this._frameHandler = 0, (0, Hs.h)()) {
            const {
              cancelAnimationFrame: Cs
            } = this.getHostWindow() || window;
            if ("function" === typeof Cs) return Cs(ss)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(ss);
          return clearTimeout(ss)
        }
      }
      qB() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      mx() {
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
        const Cs = ss - this._lastFrameTime;
        return this._lastFrameTime = ss, this._renderAccumulator += Cs, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(ss) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(ss)) {
          let ss = !0;
          (this.gR || !this.renderEvenInBackground && this._windowIsBackground) && (ss = !1), ss && (this.qB(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.mx())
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
      _queueNewFrame(ss, Cs) {
        return Ms(ss, Cs)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.xH = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.xH) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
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
        this._depthCullingState.zOffset = this.hOs ? -ss : ss
      }
      getZOffset() {
        const ss = this._depthCullingState.zOffset;
        return this.hOs ? -ss : ss
      }
      setZOffsetUnits(ss) {
        this._depthCullingState.zOffsetUnits = this.hOs ? -ss : ss
      }
      getZOffsetUnits() {
        const ss = this._depthCullingState.zOffsetUnits;
        return this.hOs ? -ss : ss
      }
      getHostWindow() {
        return (0, Hs.h)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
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
        const Cs = this._renderTargetWrapperCache.indexOf(ss); - 1 !== Cs && this._renderTargetWrapperCache.splice(Cs, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(ss, Cs, ts) {
        const ks = Cs || this.getRenderWidth(),
          os = ts || this.getRenderHeight(),
          Es = ss.x || 0,
          Ps = ss.y || 0;
        this._cachedViewport = ss, this._viewport(Es * ks, Ps * os, ks * ss.width, os * ss.height)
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
      _createTextureBase(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Os = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          zs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          hs = arguments.length > 7 ? arguments[7] : void 0,
          ps = arguments.length > 8 ? arguments[8] : void 0,
          xs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Ds = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          qs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          Hs = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          Ts = arguments.length > 13 ? arguments[13] : void 0,
          Ms = arguments.length > 14 ? arguments[14] : void 0,
          Xs = arguments.length > 15 ? arguments[15] : void 0;
        const As = "data:" === (ss = ss || "").substring(0, 5),
          Ss = "blob:" === ss.substring(0, 5),
          us = As && -1 !== ss.indexOf(";base64,"),
          ns = Ds || new fs.e(this, 1);
        ns !== Ds && (ns.label = ss.substring(0, 60));
        const vs = ss;
        !this._transformTextureUrl || us || Ds || xs || (ss = this._transformTextureUrl(ss)), vs !== ss && (ns._originalUrl = vs);
        const ls = ss.lastIndexOf(".");
        let Vs = Hs || (ls > -1 ? ss.substring(ls).toLowerCase() : "");
        Vs.indexOf("?") > -1 && (Vs = Vs.split("?")[0]);
        const Gs = ws.GetCompatibleTextureLoader(Vs, Ts);
        ks && ks.addPendingData(ns), ns.url = ss, ns.generateMipMaps = !Cs, ns.samplingMode = os, ns.invertY = ts, ns._useSRGBBuffer = this._getUseSRGBBuffer(!!Xs, Cs), this._doNotHandleContextLost || (ns._buffer = xs);
        let as = null;
        Os && !Ds && (as = ns.onLoadedObservable.add(Os)), Ds || this._internalTexturesCache.push(ns);
        const Fs = (ts, Ds) => {
          ks && ks.removePendingData(ns), ss === vs ? (as && ns.onLoadedObservable.remove(as), Es.e.UseFallbackTexture && ss !== Es.e.FallbackTexture && this._createTextureBase(Es.e.FallbackTexture, Cs, ns.invertY, ks, os, null, zs, hs, ps, xs, ns), ts = (ts || "Unknown error") + (Es.e.UseFallbackTexture ? " - Fallback texture was used" : ""), ns.onErrorObservable.notifyObservers({
            message: ts,
            exception: Ds
          }), zs && zs(ts, Ds)) : (Ps.e.Warn(`Failed to load ${ss}, falling back to ${vs}`), this._createTextureBase(vs, Cs, ns.invertY, ks, os, Os, zs, hs, ps, xs, ns, qs, Hs, Ts, Ms, Xs))
        };
        if (Gs) {
          const Cs = async ss => {
            (await Gs).loadData(ss, ns, ((ss, Cs, ts, Es, Ps, Os) => {
              Os ? Fs("TextureLoader failed to load data") : hs(ns, Vs, ks, {
                width: ss,
                height: Cs
              }, ns.invertY, !ts, Es, (() => (Ps(), !1)), os)
            }), Ms)
          };
          if (xs) {
            const ss = async ss => {
              try {
                await Cs(ss)
              } catch (ts) {
                Fs("Failed to parse texture data", ts)
              }
            };
            xs instanceof ArrayBuffer ? ss(new Uint8Array(xs)) : ArrayBuffer.isView(xs) ? ss(xs) : zs && zs("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(ss, (async ss => {
            try {
              await Cs(new Uint8Array(ss))
            } catch (ts) {
              Fs("Failed to parse texture data", ts)
            }
          }), void 0, ks ? ks.offlineProvider : void 0, !0, ((ss, Cs) => {
            Fs("Unable to load " + (ss && ss.responseURL, Cs))
          }))
        } else {
          const ts = ss => {
            Ss && !this._doNotHandleContextLost && (ns._buffer = ss), hs(ns, Vs, ks, ss, ns.invertY, Cs, !1, ps, os)
          };
          !As || us ? xs && ("string" === typeof xs.decoding || xs.close) ? ts(xs) : ws._FileToolsLoadImage(ss || "", ts, Fs, ks ? ks.offlineProvider : null, Ts, ns.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof xs || xs instanceof ArrayBuffer || ArrayBuffer.isView(xs) || xs instanceof Blob ? ws._FileToolsLoadImage(xs, ts, Fs, ks ? ks.offlineProvider : null, Ts, ns.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : xs && ts(xs)
        }
        return ns
      }
      _rebuildBuffers() {
        for (const ss of this._uniformBuffers) ss._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Hs.d)() ? document : null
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
      constructor(ss, Cs, ts) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new hs, this._stencilStateComposer = new ps, this._stencilState = new xs, this._alphaState = new Ds.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new ks.e, this.onCanvasFocusObservable = new ks.e, this.onNewSceneAddedObservable = new ks.e, this.onResizeObservable = new ks.e, this.onCanvasPointerOutObservable = new ks.e, this.onEffectErrorObservable = new ks.e, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new ks.e, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = ss => this._renderLoop(ss), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new ks.e, this.onAfterShaderCompilationObservable = new ks.e, this.onBeginFrameObservable = new ks.e, this.onEndFrameObservable = new ks.e, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new ks.e, this.OH = new ks.e, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.mY = new ks.e, this.onReleaseEffectsObservable = new ks.e, Es.e.Instances.push(this), this.startTime = zs.b.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, Os.c.SetMatrixPrecision(!!Cs.useLargeWorldRendering || !!Cs.useHighPrecisionMatrix), (0, Hs.e)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), Cs.antialias = ss ?? Cs.antialias, Cs.deterministicLockstep = Cs.deterministicLockstep ?? !1, Cs.lockstepMaxSteps = Cs.lockstepMaxSteps ?? 4, Cs.timeStep = Cs.timeStep ?? 1 / 60, Cs.stencil = Cs.stencil ?? !0, this._audioContext = Cs.audioEngineOptions?.audioContext ?? null, this._audioDestination = Cs.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = Cs.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!Cs.doNotHandleContextLost, this._isStencilEnable = !!Cs.stencil, this.useExactSrgbConversions = Cs.useExactSrgbConversions ?? !1, this.canvasTabIndex = Cs.canvasTabIndex ?? this.canvasTabIndex;
        const os = (0, Hs.h)() && window.devicePixelRatio || 1,
          Ps = Cs.limitDeviceRatio || os;
        ts = ts || Cs.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = ts, this._hardwareScalingLevel = ts ? 1 / Math.min(Ps, os) : 1, this._lastDevicePixelRatio = os, this._creationOptions = Cs
      }
      resize() {
        let ss, Cs, ts = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const ss = (0, Hs.h)() && window.devicePixelRatio || 1,
            Cs = this._lastDevicePixelRatio / ss;
          this._lastDevicePixelRatio = ss, this._hardwareScalingLevel *= Cs
        }
        if ((0, Hs.h)() && (0, Hs.d)())
          if (this._renderingCanvas) {
            const ts = this._renderingCanvas.getBoundingClientRect?.();
            ss = this._renderingCanvas.clientWidth || ts?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, Cs = this._renderingCanvas.clientHeight || ts?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else ss = window.innerWidth, Cs = window.innerHeight;
        else ss = this._renderingCanvas ? this._renderingCanvas.width : 100, Cs = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(ss / this._hardwareScalingLevel, Cs / this._hardwareScalingLevel, ts)
      }
      setSize(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (ss |= 0, Cs |= 0, !ts && this._renderingCanvas.width === ss && this._renderingCanvas.height === Cs) return !1;
        if (this._renderingCanvas.width = ss, this._renderingCanvas.height = Cs, this.scenes) {
          for (let ss = 0; ss < this.scenes.length; ss++) {
            const Cs = this.scenes[ss];
            for (let ss = 0; ss < Cs.cameras.length; ss++) {
              Cs.cameras[ss]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs) {
        throw (0, qs.j)("engine.rawTexture")
      }
      createRawCubeTexture(ss, Cs, ts, ks, os, Es, Ps, Os) {
        throw (0, qs.j)("engine.rawTexture")
      }
      createRawTexture3D(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
        throw (0, qs.j)("engine.rawTexture")
      }
      createRawTexture2DArray(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs) {
        throw (0, qs.j)("engine.rawTexture")
      }
      _sharedInit(ss) {
        this._renderingCanvas = ss
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const ss = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== ss.indexOf("Mobile") || -1 !== ss.indexOf("Mac") && (0, Hs.d)() && "ontouchend" in document
        }, this._checkForMobile(), (0, Hs.h)() && window.addEventListener("resize", this._checkForMobile))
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
      _createImageBitmapFromSource(ss, Cs) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(ss, Cs) {
        return createImageBitmap(ss, Cs)
      }
      resizeImageBitmap(ss, Cs, ts) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(ss) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(ss, Cs) {
        if ("undefined" === typeof document) return new OffscreenCanvas(ss, Cs);
        const ts = document.createElement("canvas");
        return ts.width = ss, ts.height = Cs, ts
      }
      createCanvas(ss, Cs) {
        return ws._CreateCanvas(ss, Cs)
      }
      static _FileToolsLoadImage(ss, Cs, ts, ks, os, Es, Ps) {
        if (!Ts.b.loadImage) throw (0, qs.j)("FileTools");
        return Ts.b.loadImage(ss, Cs, ts, ks, os, Es, Ps)
      }
      _loadFile(ss, Cs, ts, ks, os, Es) {
        const Ps = (0, Ts.i)(ss, Cs, ts, ks, os, Es);
        return this._activeRequests.push(Ps), Ps.onCompleteObservable.add((() => {
          const ss = this._activeRequests.indexOf(Ps); - 1 !== ss && this._activeRequests.splice(ss, 1)
        })), Ps
      }
      static _FileToolsLoadFile(ss, Cs, ts, ks, os, Es) {
        if (Ts.b.loadFile) return Ts.b.loadFile(ss, Cs, ts, ks, os, Es);
        throw (0, qs.j)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), os.d.ResetCache();
        for (const Cs of this._activeRequests) Cs.abort();
        this._boundRenderFunction = null, this.mY.notifyObservers(this), this.mY.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, Hs.h)() && window.removeEventListener("resize", this._checkForMobile);
        const ss = Es.e.Instances.indexOf(this);
        ss >= 0 && Es.e.Instances.splice(ss, 1), Es.e.Instances.length || (Es.e.OnEnginesDisposedObservable.notifyObservers(this), Es.e.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(ss) {
        throw (0, qs.j)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(ss, Cs) {
        for (let ts = 0; ts < Es.e.Instances.length; ts++) {
          const ks = Es.e.Instances[ts];
          for (let ts = 0; ts < ks.scenes.length; ts++) ks.scenes[ts].markAllMaterialsAsDirty(ss, Cs)
        }
      }
      static GetCompatibleTextureLoader(ss, Cs) {
        return null
      }
    }
    ws._RenderPassIdCounter = 0, ws._RescalePostProcessFactory = null, ws.CollisionsEpsilon = .001, ws.QueueNewFrame = Ms
  },
  43442: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.ShadersRepository : ks.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.ShadersStore : ks.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.IncludesShadersStore : ks.IncludesShadersStoreWGSL
      }
    }
    ks.ShadersRepository = "src/Shaders/", ks.ShadersStore = {}, ks.IncludesShadersStore = {}, ks.ShadersRepositoryWGSL = "src/ShadersWGSL/", ks.ShadersStoreWGSL = {}, ks.IncludesShadersStoreWGSL = {}
  },
  43460: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ds,
      d: () => Xs,
      e: () => fs,
      f: () => qs,
      i: () => Hs,
      l: () => ws,
      p: () => xs,
      t: () => hs,
      x: () => ps,
      z: () => zs,
      A: () => Os
    });
    class ks {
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
      _fillEffectInformation(ss, Cs, ts, ks, os, Es, Ps, Os) {
        const zs = this.engine;
        if (zs.supportsUniformBuffers)
          for (const ps in Cs) ss.bindUniformBlock(ps, Cs[ps]);
        let hs;
        for (this.engine.getUniforms(this, ts).forEach(((ss, Cs) => {
            ks[ts[Cs]] = ss
          })), this._uniforms = ks, hs = 0; hs < os.length; hs++) {
          null == ss.getUniform(os[hs]) && (os.splice(hs, 1), hs--)
        }
        os.forEach(((ss, Cs) => {
          Es[ss] = Cs
        }));
        for (const ps of zs.getAttributes(this, Ps)) Os.push(ps)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(ss, Cs) {
        const ts = this._valueCache[ss],
          ks = Cs.updateFlag;
        if (void 0 !== ts && ts === ks) return !1;
        const os = Cs.xOs();
        let Es = this._matrixValueCache[ss];
        if (void 0 !== ts && null !== ts && void 0 !== Es) {
          let Cs = !0;
          for (let ss = 15; ss >= 0; ss--)
            if (Es[ss] !== os[ss]) {
              Cs = !1;
              break
            } if (Cs) return this._valueCache[ss] = ks, !1
        }
        return void 0 === Es && (Es = this._matrixValueCache[ss] = new Float32Array(16)), Es.set(os), this._valueCache[ss] = ks, !0
      }
      _cacheFloat2(ss, Cs, ts) {
        let ks = this._valueCache[ss];
        if (!ks || 2 !== ks.length) return ks = [Cs, ts], this._valueCache[ss] = ks, !0;
        let os = !1;
        return ks[0] !== Cs && (ks[0] = Cs, os = !0), ks[1] !== ts && (ks[1] = ts, os = !0), os
      }
      _cacheFloat3(ss, Cs, ts, ks) {
        let os = this._valueCache[ss];
        if (!os || 3 !== os.length) return os = [Cs, ts, ks], this._valueCache[ss] = os, !0;
        let Es = !1;
        return os[0] !== Cs && (os[0] = Cs, Es = !0), os[1] !== ts && (os[1] = ts, Es = !0), os[2] !== ks && (os[2] = ks, Es = !0), Es
      }
      _cacheFloat4(ss, Cs, ts, ks, os) {
        let Es = this._valueCache[ss];
        if (!Es || 4 !== Es.length) return Es = [Cs, ts, ks, os], this._valueCache[ss] = Es, !0;
        let Ps = !1;
        return Es[0] !== Cs && (Es[0] = Cs, Ps = !0), Es[1] !== ts && (Es[1] = ts, Ps = !0), Es[2] !== ks && (Es[2] = ks, Ps = !0), Es[3] !== os && (Es[3] = os, Ps = !0), Ps
      }
      setInt(ss, Cs) {
        const ts = this._valueCache[ss];
        void 0 !== ts && ts === Cs || this.engine.setInt(this._uniforms[ss], Cs) && (this._valueCache[ss] = Cs)
      }
      setInt2(ss, Cs, ts) {
        this._cacheFloat2(ss, Cs, ts) && (this.engine.setInt2(this._uniforms[ss], Cs, ts) || (this._valueCache[ss] = null))
      }
      setInt3(ss, Cs, ts, ks) {
        this._cacheFloat3(ss, Cs, ts, ks) && (this.engine.setInt3(this._uniforms[ss], Cs, ts, ks) || (this._valueCache[ss] = null))
      }
      setInt4(ss, Cs, ts, ks, os) {
        this._cacheFloat4(ss, Cs, ts, ks, os) && (this.engine.setInt4(this._uniforms[ss], Cs, ts, ks, os) || (this._valueCache[ss] = null))
      }
      setIntArray(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setIntArray(this._uniforms[ss], Cs)
      }
      setIntArray2(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setIntArray2(this._uniforms[ss], Cs)
      }
      setIntArray3(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setIntArray3(this._uniforms[ss], Cs)
      }
      setIntArray4(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setIntArray4(this._uniforms[ss], Cs)
      }
      setUInt(ss, Cs) {
        const ts = this._valueCache[ss];
        void 0 !== ts && ts === Cs || this.engine.setUInt(this._uniforms[ss], Cs) && (this._valueCache[ss] = Cs)
      }
      setUInt2(ss, Cs, ts) {
        this._cacheFloat2(ss, Cs, ts) && (this.engine.setUInt2(this._uniforms[ss], Cs, ts) || (this._valueCache[ss] = null))
      }
      setUInt3(ss, Cs, ts, ks) {
        this._cacheFloat3(ss, Cs, ts, ks) && (this.engine.setUInt3(this._uniforms[ss], Cs, ts, ks) || (this._valueCache[ss] = null))
      }
      setUInt4(ss, Cs, ts, ks, os) {
        this._cacheFloat4(ss, Cs, ts, ks, os) && (this.engine.setUInt4(this._uniforms[ss], Cs, ts, ks, os) || (this._valueCache[ss] = null))
      }
      setUIntArray(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setUIntArray(this._uniforms[ss], Cs)
      }
      setUIntArray2(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setUIntArray2(this._uniforms[ss], Cs)
      }
      setUIntArray3(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setUIntArray3(this._uniforms[ss], Cs)
      }
      setUIntArray4(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setUIntArray4(this._uniforms[ss], Cs)
      }
      setArray(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setArray(this._uniforms[ss], Cs)
      }
      setArray2(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setArray2(this._uniforms[ss], Cs)
      }
      setArray3(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setArray3(this._uniforms[ss], Cs)
      }
      setArray4(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setArray4(this._uniforms[ss], Cs)
      }
      setMatrices(ss, Cs) {
        Cs && (this._valueCache[ss] = null, this.engine.setMatrices(this._uniforms[ss], Cs))
      }
      setMatrix(ss, Cs) {
        this._cacheMatrix(ss, Cs) && (this.engine.setMatrices(this._uniforms[ss], Cs.xOs()) || (this._valueCache[ss] = null))
      }
      setMatrix3x3(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setMatrix3x3(this._uniforms[ss], Cs)
      }
      setMatrix2x2(ss, Cs) {
        this._valueCache[ss] = null, this.engine.setMatrix2x2(this._uniforms[ss], Cs)
      }
      setFloat(ss, Cs) {
        const ts = this._valueCache[ss];
        void 0 !== ts && ts === Cs || this.engine.setFloat(this._uniforms[ss], Cs) && (this._valueCache[ss] = Cs)
      }
      setVector2(ss, Cs) {
        this._cacheFloat2(ss, Cs.x, Cs.y) && (this.engine.setFloat2(this._uniforms[ss], Cs.x, Cs.y) || (this._valueCache[ss] = null))
      }
      setFloat2(ss, Cs, ts) {
        this._cacheFloat2(ss, Cs, ts) && (this.engine.setFloat2(this._uniforms[ss], Cs, ts) || (this._valueCache[ss] = null))
      }
      setVector3(ss, Cs) {
        this._cacheFloat3(ss, Cs.x, Cs.y, Cs.z) && (this.engine.setFloat3(this._uniforms[ss], Cs.x, Cs.y, Cs.z) || (this._valueCache[ss] = null))
      }
      setFloat3(ss, Cs, ts, ks) {
        this._cacheFloat3(ss, Cs, ts, ks) && (this.engine.setFloat3(this._uniforms[ss], Cs, ts, ks) || (this._valueCache[ss] = null))
      }
      setVector4(ss, Cs) {
        this._cacheFloat4(ss, Cs.x, Cs.y, Cs.z, Cs.w) && (this.engine.setFloat4(this._uniforms[ss], Cs.x, Cs.y, Cs.z, Cs.w) || (this._valueCache[ss] = null))
      }
      setQuaternion(ss, Cs) {
        this._cacheFloat4(ss, Cs.x, Cs.y, Cs.z, Cs.w) && (this.engine.setFloat4(this._uniforms[ss], Cs.x, Cs.y, Cs.z, Cs.w) || (this._valueCache[ss] = null))
      }
      setFloat4(ss, Cs, ts, ks, os) {
        this._cacheFloat4(ss, Cs, ts, ks, os) && (this.engine.setFloat4(this._uniforms[ss], Cs, ts, ks, os) || (this._valueCache[ss] = null))
      }
      setColor3(ss, Cs) {
        this._cacheFloat3(ss, Cs.r, Cs.g, Cs.b) && (this.engine.setFloat3(this._uniforms[ss], Cs.r, Cs.g, Cs.b) || (this._valueCache[ss] = null))
      }
      setColor4(ss, Cs, ts) {
        this._cacheFloat4(ss, Cs.r, Cs.g, Cs.b, ts) && (this.engine.setFloat4(this._uniforms[ss], Cs.r, Cs.g, Cs.b, ts) || (this._valueCache[ss] = null))
      }
      setDirectColor4(ss, Cs) {
        this._cacheFloat4(ss, Cs.r, Cs.g, Cs.b, Cs.a) && (this.engine.setFloat4(this._uniforms[ss], Cs.r, Cs.g, Cs.b, Cs.a) || (this._valueCache[ss] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var os = ts(43463);
    const Es = new WeakMap,
      Ps = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function Os(ss) {
      let Cs = Es.get(ss);
      if (!Cs) {
        if (!ss) return Ps;
        Cs = {
          _webGLVersion: ss.TEXTURE_BINDING_3D ? 2 : 1,
          _context: ss,
          parallelShaderCompile: ss.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, Es.set(ss, Cs)
      }
      return Cs
    }

    function zs(ss) {
      Es.delete(ss)
    }

    function hs(ss, Cs, ts, ks, os, Es) {
      const Ps = Os(ks);
      Es || (Es = Ps._createShaderProgramInjection ?? Ds);
      return Es(ss, Ms(Cs, "vertex", ks, Ps._contextWasLost), Ms(ts, "fragment", ks, Ps._contextWasLost), ks, os, Ps.validateShaderPrograms)
    }

    function ps(ss, Cs, ts, ks, os) {
      let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ps = arguments.length > 6 ? arguments[6] : void 0;
      const zs = Os(os);
      Ps || (Ps = zs._createShaderProgramInjection ?? Ds);
      const hs = zs._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return Ps(ss, Ts(Cs, "vertex", ks, hs, os, zs._contextWasLost), Ts(ts, "fragment", ks, hs, os, zs._contextWasLost), os, Es, zs.validateShaderPrograms)
    }

    function xs(ss, Cs) {
      const ts = new ks,
        os = Os(ss);
      return os.parallelShaderCompile && !os.disableParallelShaderCompile && (ts.isParallelCompiled = !0), ts.context = os._context, ts
    }

    function Ds(ss, Cs, ts, ks) {
      let os = arguments.length > 5 ? arguments[5] : void 0;
      const Es = ks.createProgram();
      if (ss.program = Es, !Es) throw new Error("Unable to create program");
      return ks.attachShader(Es, Cs), ks.attachShader(Es, ts), ks.linkProgram(Es), ss.context = ks, ss.vertexShader = Cs, ss.fragmentShader = ts, ss.isParallelCompiled || fs(ss, ks, os), Es
    }

    function qs(ss, Cs, ts) {
      const ks = ss;
      if (ks._isDisposed) return !1;
      const os = Os(Cs);
      return !!(os && os.parallelShaderCompile && os.parallelShaderCompile.COMPLETION_STATUS_KHR && ks.program && Cs.getProgramParameter(ks.program, os.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (fs(ks, Cs, ts), !0)
    }

    function fs(ss, Cs, ts) {
      const ks = ss.context,
        os = ss.vertexShader,
        Es = ss.fragmentShader,
        Ps = ss.program;
      if (!ks.getProgramParameter(Ps, ks.LINK_STATUS)) {
        if (!Cs.getShaderParameter(os, Cs.COMPILE_STATUS)) {
          const ts = Cs.getShaderInfoLog(os);
          if (ts) throw ss.vertexCompilationError = ts, new Error("VERTEX SHADER " + ts)
        }
        if (!Cs.getShaderParameter(Es, Cs.COMPILE_STATUS)) {
          const ts = Cs.getShaderInfoLog(Es);
          if (ts) throw ss.fragmentCompilationError = ts, new Error("FRAGMENT SHADER " + ts)
        }
        const ts = ks.getProgramInfoLog(Ps);
        if (ts) throw ss.programLinkError = ts, new Error(ts)
      }
      if (ts) {
        ks.validateProgram(Ps);
        if (!ks.getProgramParameter(Ps, ks.VALIDATE_STATUS)) {
          const Cs = ks.getProgramInfoLog(Ps);
          if (Cs) throw ss.programValidationError = Cs, new Error(Cs)
        }
      }
      ks.deleteShader(os), ks.deleteShader(Es), ss.vertexShader = void 0, ss.fragmentShader = void 0, ss.onCompiled && (ss.onCompiled(), ss.onCompiled = void 0)
    }

    function Hs(ss, Cs, ts, ks, os, Es, Ps, zs, xs) {
      let Ds = arguments.length > 10 ? arguments[10] : void 0,
        qs = arguments.length > 11 ? arguments[11] : void 0,
        fs = arguments.length > 12 ? arguments[12] : void 0;
      const Hs = Os(ss.context);
      qs || (qs = Hs.createRawShaderProgramInjection ?? hs), fs || (fs = Hs.createShaderProgramInjection ?? ps);
      const Ts = ss;
      Ts.program = ks ? qs(Ts, Cs, ts, Ts.context, xs) : fs(Ts, Cs, ts, zs, Ts.context, xs), Ts.program.__SPECTOR_rebuildProgram = Ps, Ds()
    }

    function Ts(ss, Cs, ts, ks, Es, Ps) {
      return Ms((0, os.e)(ss, ts, ks), Cs, Es, Ps)
    }

    function Ms(ss, Cs, ts, ks) {
      const os = ts.createShader("vertex" === Cs ? ts.VERTEX_SHADER : ts.FRAGMENT_SHADER);
      if (!os) {
        let ss, os = ts.NO_ERROR;
        for (;
          (ss = ts.getError()) !== ts.NO_ERROR;) os = ss;
        throw new Error(`Something went wrong while creating a gl ${Cs} shader object. gl error=${os}, gl isContextLost=${ts.isContextLost()}, _contextWasLost=${ks}`)
      }
      return ts.shaderSource(os, ss), ts.compileShader(os), os
    }

    function ws(ss, Cs) {
      Cs.useProgram(ss)
    }

    function Xs(ss, Cs) {
      const ts = ss;
      if (!ts.isParallelCompiled) return void Cs(ss);
      const ks = ts.onCompiled;
      ts.onCompiled = () => {
        ks?.(), Cs(ss)
      }
    }
  },
  43433: (ss, Cs, ts) => {
    ts.d(Cs, {
      ThinEngine: () => Ss
    });
    var ks = ts(43435),
      os = ts(43460),
      Es = ts(43484),
      Ps = ts(43505),
      Os = ts(41872),
      zs = ts(43456);
    class hs {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(ss, Cs, ts, ks, os) {
        if (os.drawBuffersExtensionDisabled) {
          const Cs = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          ss = ss.replace(Cs, "")
        }
        return ss
      }
    }
    const ps = /(flat\s)?\s*varying\s*.*/;
    class xs {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(ss) {
        return ss.replace("attribute", "in")
      }
      varyingCheck(ss, Cs) {
        return ps.test(ss)
      }
      varyingProcessor(ss, Cs) {
        return ss.replace("varying", Cs ? "in" : "out")
      }
      postProcessor(ss, Cs, ts) {
        const ks = -1 !== ss.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (ss = (ss = ss.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), ts) {
          const ts = -1 !== ss.search(/layout *\(location *= *0\) *out/g),
            os = -1 !== Cs.indexOf("#define DUAL_SOURCE_BLENDING"),
            Es = os ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          os && (ss = "#extension GL_EXT_blend_func_extended : require\n" + ss), ss = (ss = (ss = (ss = (ss = (ss = (ss = ss.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (ks || ts ? "" : Es) + "void main(")
        } else {
          Cs.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (ss = "invariant gl_Position;\n" + ss);
          if (-1 !== Cs.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + ss
        }
        return ss
      }
    }
    var Ds = ts(43511),
      qs = ts(43524),
      fs = ts(43529),
      Hs = ts(43417),
      Ts = ts(43463),
      Ms = ts(43447),
      ws = ts(43531),
      Xs = ts(43497);
    class As {}
    class Ss extends Es.d {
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
        return ks.d.ShadersRepository
      }
      static set ShadersRepository(ss) {
        ks.d.ShadersRepository = ss
      }
      get supportsUniformBuffers() {
        return this.LH > 1 && !this.disableUniformBuffers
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
      constructor(ss, Cs, ts, ks) {
        if (ts = ts || {}, super(Cs ?? ts.antialias, ts, ks), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !ss) return;
        let Es;
        if (ss.getContext) {
          if (Es = ss, void 0 === ts.preserveDrawingBuffer && (ts.preserveDrawingBuffer = !1), void 0 === ts.xrCompatible && (ts.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const ss = navigator.userAgent;
            for (const Cs of Ss.ExceptionList) {
              const ks = Cs.key,
                os = Cs.targets;
              if (new RegExp(ks).test(ss)) {
                if (Cs.capture && Cs.captureConstraint) {
                  const ts = Cs.capture,
                    ks = Cs.captureConstraint,
                    os = new RegExp(ts).exec(ss);
                  if (os && os.length > 0) {
                    if (parseInt(os[os.length - 1]) >= ks) continue
                  }
                }
                for (const ss of os) switch (ss) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    ts.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, os.z)(this._gl)
            } : (this._onContextLost = ss => {
              ss.preventDefault(), this._contextWasLost = !0, (0, os.z)(this._gl), Os.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, Es.addEventListener("webglcontextrestored", this._onContextRestored, !1), ts.powerPreference = ts.powerPreference || "high-performance"), Es.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (ts.xrCompatible = !1), !ts.disableWebGL2Support) try {
            this._gl = Es.getContext("webgl2", ts) || Es.getContext("experimental-webgl2", ts), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (ps) {}
          if (!this._gl) {
            if (!Es) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = Es.getContext("webgl", ts) || Es.getContext("experimental-webgl", ts)
            } catch (ps) {
              throw new Error("WebGL not supported", {
                cause: ps
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = ss, Es = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const Cs = this._gl.getContextAttributes();
          Cs && (ts.stencil = Cs.stencil)
        }
        this._sharedInit(Es), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== ts.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = ts.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let os = 0; os < this._caps.maxVertexAttribs; os++) this._currentBufferPointers[os] = new As;
        this._shaderProcessor = this.LH > 1 ? new xs : new hs;
        const Ps = `Babylon.js v${Ss.Version}`;
        Os.e.Log(Ps + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Ps);
        const zs = (0, os.A)(this._gl);
        zs.validateShaderPrograms = this.validateShaderPrograms, zs.parallelShaderCompile = this._caps.parallelShaderCompile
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
        const Cs = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!Cs, this._alphaState = new Xs.c(this._caps.blendParametersPerTarget), Cs && (this._gl.blendEquationSeparateIndexed = Cs.blendEquationSeparateiOES.bind(Cs), this._gl.blendEquationIndexed = Cs.blendEquationiOES.bind(Cs), this._gl.blendFuncSeparateIndexed = Cs.blendFuncSeparateiOES.bind(Cs), this._gl.blendFuncIndexed = Cs.blendFunciOES.bind(Cs), this._gl.colorMaskIndexed = Cs.colorMaskiOES.bind(Cs), this._gl.disableIndexed = Cs.disableiOES.bind(Cs), this._gl.enableIndexed = Cs.enableiOES.bind(Cs)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const ss = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== ss) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = ss.drawBuffersWEBGL.bind(ss), this._caps.maxDrawBuffers = this._gl.getParameter(ss.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let Cs = 0; Cs < 16; Cs++) this._gl["COLOR_ATTACHMENT" + Cs + "_WEBGL"] = ss["COLOR_ATTACHMENT" + Cs + "_WEBGL"]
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
            Cs = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (ss && Cs && (this._caps.highPrecisionShaderSupported = 0 !== ss.precision && 0 !== Cs.precision, this._caps.shaderFloatPrecision = Math.min(ss.precision, Cs.precision)), !this._shouldUseHighPrecisionShader) {
            const ss = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              Cs = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            ss && Cs && (this._caps.shaderFloatPrecision = Math.min(ss.precision, Cs.precision))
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
        for (let ts = 0; ts < this._maxSimultaneousTextures; ts++) this._nextFreeTextureSlots.push(ts);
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
      get LH() {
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
      clear(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Es = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Es;
        let Ps = 0;
        if (Cs && ss) {
          let Cs = !0;
          if (this._currentRenderTarget) {
            const ts = this._currentRenderTarget.texture?.format;
            if (void 0 !== ts && (0, ws.l)(ts)) {
              const ts = this._currentRenderTarget.texture?.type;
              void 0 !== ts && (0, ws.n)(ts) ? (Ss._TempClearColorUint32[0] = 255 * ss.r, Ss._TempClearColorUint32[1] = 255 * ss.g, Ss._TempClearColorUint32[2] = 255 * ss.b, Ss._TempClearColorUint32[3] = 255 * ss.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, Ss._TempClearColorUint32), Cs = !1) : (Ss._TempClearColorInt32[0] = 255 * ss.r, Ss._TempClearColorInt32[1] = 255 * ss.g, Ss._TempClearColorInt32[2] = 255 * ss.b, Ss._TempClearColorInt32[3] = 255 * ss.a, this._gl.clearBufferiv(this._gl.COLOR, 0, Ss._TempClearColorInt32), Cs = !1)
            }
          }
          Cs && (this._gl.clearColor(ss.r, ss.g, ss.b, void 0 !== ss.a ? ss.a : 1), Ps |= this._gl.COLOR_BUFFER_BIT)
        }
        ts && (this.hOs ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Ps |= this._gl.DEPTH_BUFFER_BIT), ks && (this._gl.clearStencil(os), Ps |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Ps)
      }
      _clearColorAttachment(ss, Cs, ts, ks) {
        if ((0, ws.l)(ts)) {
          const ts = (0, ws.n)(ks),
            os = ts ? Ss._TempClearColorUint32 : Ss._TempClearColorInt32;
          return os[0] = Cs.r, os[1] = Cs.g, os[2] = Cs.b, os[3] = Cs.a, void(ts ? this._gl.clearBufferuiv(this._gl.COLOR, ss, os) : this._gl.clearBufferiv(this._gl.COLOR, ss, os))
        }
        Ss._TempClearColorFloat32[0] = Cs.r, Ss._TempClearColorFloat32[1] = Cs.g, Ss._TempClearColorFloat32[2] = Cs.b, Ss._TempClearColorFloat32[3] = Cs.a, this._gl.clearBufferfv(this._gl.COLOR, ss, Ss._TempClearColorFloat32)
      }
      _viewport(ss, Cs, ts, ks) {
        ss === this._viewportCached.x && Cs === this._viewportCached.y && ts === this._viewportCached.z && ks === this._viewportCached.w || (this._viewportCached.x = ss, this._viewportCached.y = Cs, this._viewportCached.z = ts, this._viewportCached.w = ks, this._gl.viewport(ss, Cs, ts, ks))
      }
      mx() {
        super.mx(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 ? arguments[3] : void 0,
          os = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const zs = ss;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ss, this._integerMRTAttachmentsMask = !ss.isMulti && ss.texture && (0, ws.l)(ss.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(zs._framebuffer);
        const hs = this._gl;
        ss.isMulti || (ss.is2DArray || ss.is3D ? (hs.framebufferTextureLayer(hs.FRAMEBUFFER, hs.COLOR_ATTACHMENT0, ss.texture._hardwareTexture?.underlyingResource, Es, Ps), zs._currentLOD = Es) : ss.isCube ? hs.framebufferTexture2D(hs.FRAMEBUFFER, hs.COLOR_ATTACHMENT0, hs.TEXTURE_CUBE_MAP_POSITIVE_X + Cs, ss.texture._hardwareTexture?.underlyingResource, Es) : zs._currentLOD !== Es && (hs.framebufferTexture2D(hs.FRAMEBUFFER, hs.COLOR_ATTACHMENT0, hs.TEXTURE_2D, ss.texture._hardwareTexture?.underlyingResource, Es), zs._currentLOD = Es));
        const ps = ss._depthStencilTexture;
        if (ps) {
          ss.is3D && (ss.texture.width === ps.width && ss.texture.height === ps.height && ss.texture.depth === ps.depth || Os.e.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const ts = ss._depthStencilTextureWithStencil ? hs.DEPTH_STENCIL_ATTACHMENT : hs.DEPTH_ATTACHMENT;
          ss.is2DArray || ss.is3D ? hs.framebufferTextureLayer(hs.FRAMEBUFFER, ts, ps._hardwareTexture?.underlyingResource, Es, Ps) : ss.isCube ? hs.framebufferTexture2D(hs.FRAMEBUFFER, ts, hs.TEXTURE_CUBE_MAP_POSITIVE_X + Cs, ps._hardwareTexture?.underlyingResource, Es) : hs.framebufferTexture2D(hs.FRAMEBUFFER, ts, hs.TEXTURE_2D, ps._hardwareTexture?.underlyingResource, Es)
        }
        zs._MSAAFramebuffer && this._bindUnboundFramebuffer(zs._MSAAFramebuffer), this._cachedViewport && !os ? this.setViewport(this._cachedViewport, ts, ks) : (ts || (ts = ss.width, Es && (ts /= Math.pow(2, Es))), ks || (ks = ss.height, Es && (ks /= Math.pow(2, Es))), this._viewport(0, 0, ts, ks)), this.wipeCaches()
      }
      setStateCullFaceType(ss, Cs) {
        const ts = this.cullBackFaces ?? ss ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== ts || Cs) && (this._depthCullingState.cullFace = ts)
      }
      setState(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          os = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 ? arguments[5] : void 0,
          Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== ss || ts) && (this._depthCullingState.cull = ss), this.setStateCullFaceType(os, ts), this.setZOffset(Cs), this.setZOffsetUnits(Ps);
        const Os = ks ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== Os || ts) && (this._depthCullingState.frontFace = Os), this._stencilStateComposer.stencilMaterial = Es
      }
      _resolveAndGenerateMipMapsFramebuffer(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss.disableAutomaticMSAAResolve || (ss.isMulti ? this.resolveMultiFramebuffer(ss) : this.resolveFramebuffer(ss)), Cs || (ss.isMulti ? this.generateMipMapsMultiFramebuffer(ss) : this.generateMipMapsFramebuffer(ss))
      }
      _bindUnboundFramebuffer(ss) {
        this._currentFramebuffer !== ss && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, ss), this._currentFramebuffer = ss)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(ss) {
        const Cs = this._getTextureTarget(ss);
        this._bindTextureDirectly(Cs, ss, !0), this._gl.generateMipmap(Cs), this._bindTextureDirectly(Cs, null)
      }
      unBindFramebuffer(ss, Cs, ts) {
        const ks = ss;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(ss, Cs), ts && (ks._MSAAFramebuffer && this._bindUnboundFramebuffer(ks._framebuffer), ts()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(ss) {
        ss.isMulti || !ss.texture?.generateMipMaps || ss.isCube || this.generateMipmaps(ss.texture)
      }
      resolveFramebuffer(ss) {
        const Cs = ss,
          ts = this._gl;
        if (!Cs._MSAAFramebuffer || Cs.isMulti) return;
        let ks = Cs.resolveMSAAColors ? ts.COLOR_BUFFER_BIT : 0;
        ks |= Cs._generateDepthBuffer && Cs.resolveMSAADepth ? ts.DEPTH_BUFFER_BIT : 0, ks |= Cs._generateStencilBuffer && Cs.resolveMSAAStencil ? ts.STENCIL_BUFFER_BIT : 0, ts.bindFramebuffer(ts.READ_FRAMEBUFFER, Cs._MSAAFramebuffer), ts.bindFramebuffer(ts.DRAW_FRAMEBUFFER, Cs._framebuffer), ts.blitFramebuffer(0, 0, ss.width, ss.height, 0, 0, ss.width, ss.height, ks, ts.NEAREST)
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
      createVertexBuffer(ss, Cs, ts) {
        return this._createVertexBuffer(ss, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(ss, Cs) {
        const ts = this._gl.createBuffer();
        if (!ts) throw new Error("Unable to create vertex buffer");
        const ks = new Ds.b(ts);
        return this.bindArrayBuffer(ks), "number" !== typeof ss ? ss instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(ss), Cs), ks.capacity = 4 * ss.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, Cs), ks.capacity = ss.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(ss), Cs), ks.capacity = ss), this._resetVertexBufferBinding(), ks.references = 1, ks
      }
      createDynamicVertexBuffer(ss, Cs) {
        return this._createVertexBuffer(ss, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(ss, Cs, ts) {
        const ks = this._gl.createBuffer(),
          os = new Ds.b(ks);
        if (!ks) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(os);
        const Es = this._normalizeIndexData(ss);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Es, Cs ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), os.references = 1, os.is32Bits = 4 === Es.BYTES_PER_ELEMENT, os
      }
      _normalizeIndexData(ss) {
        if (2 === ss.BYTES_PER_ELEMENT) return ss;
        if (this._caps.uintIndices) {
          if (ss instanceof Uint32Array) return ss;
          for (let Cs = 0; Cs < ss.length; Cs++)
            if (ss[Cs] >= 65535) return new Uint32Array(ss);
          return new Uint16Array(ss)
        }
        return new Uint16Array(ss)
      }
      bindArrayBuffer(ss) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ss, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(ss, Cs, ts) {
        const ks = ss.program,
          os = this._gl.getUniformBlockIndex(ks, Cs);
        this._gl.uniformBlockBinding(ks, os, ts)
      }
      bindIndexBuffer(ss) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ss, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(ss, Cs) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[Cs] !== ss) && (this._gl.bindBuffer(Cs, ss ? ss.underlyingResource : null), this._currentBoundBuffer[Cs] = ss)
      }
      updateArrayBuffer(ss) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, ss)
      }
      _vertexAttribPointer(ss, Cs, ts, ks, os, Es, Ps) {
        const Os = this._currentBufferPointers[Cs];
        if (!Os) return;
        let zs = !1;
        Os.active ? (Os.buffer !== ss && (Os.buffer = ss, zs = !0), Os.size !== ts && (Os.size = ts, zs = !0), Os.type !== ks && (Os.type = ks, zs = !0), Os.normalized !== os && (Os.normalized = os, zs = !0), Os.stride !== Es && (Os.stride = Es, zs = !0), Os.offset !== Ps && (Os.offset = Ps, zs = !0)) : (zs = !0, Os.active = !0, Os.index = Cs, Os.size = ts, Os.type = ks, Os.normalized = os, Os.stride = Es, Os.offset = Ps, Os.buffer = ss), (zs || this._vaoRecordInProgress) && (this.bindArrayBuffer(ss), ks === this._gl.UNSIGNED_INT || ks === this._gl.INT ? this._gl.vertexAttribIPointer(Cs, ts, ks, Es, Ps) : this._gl.vertexAttribPointer(Cs, ts, ks, os, Es, Ps))
      }
      _bindIndexBufferWithCache(ss) {
        null != ss && this._cachedIndexBuffer !== ss && (this._cachedIndexBuffer = ss, this.bindIndexBuffer(ss), this._uintIndicesCurrentlySet = ss.is32Bits)
      }
      _bindVertexBuffersAttributes(ss, Cs, ts) {
        const ks = Cs.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let os = 0; os < ks.length; os++) {
          const Es = Cs.getAttributeLocation(os);
          if (Es >= 0) {
            const Cs = ks[os];
            let Ps = null;
            if (ts && (Ps = ts[Cs]), Ps || (Ps = ss[Cs]), !Ps) continue;
            this._gl.enableVertexAttribArray(Es), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[Es] = !0);
            const Os = Ps.getBuffer();
            Os && (this._vertexAttribPointer(Os, Es, Ps.getSize(), Ps.type, Ps.normalized, Ps.byteStride, Ps.byteOffset), Ps.getIsInstanced() && (this._gl.vertexAttribDivisor(Es, Ps.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(Es), this._currentInstanceBuffers.push(Os))))
          }
        }
      }
      recordVertexArrayObject(ss, Cs, ts, ks) {
        const os = this._gl.createVertexArray();
        if (!os) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(os), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(ss, ts, ks), this.bindIndexBuffer(Cs), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), os
      }
      bindVertexArrayObject(ss, Cs) {
        this._cachedVertexArrayObject !== ss && (this._cachedVertexArrayObject = ss, this._gl.bindVertexArray(ss), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != Cs && Cs.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(ss, Cs, ts, ks, os) {
        if (this._cachedVertexBuffers !== ss || this._cachedEffectForVertexBuffers !== os) {
          this._cachedVertexBuffers = ss, this._cachedEffectForVertexBuffers = os;
          const Cs = os.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let Es = 0;
          for (let Ps = 0; Ps < Cs; Ps++)
            if (Ps < ts.length) {
              const Cs = os.getAttributeLocation(Ps);
              Cs >= 0 && (this._gl.enableVertexAttribArray(Cs), this._vertexAttribArraysEnabled[Cs] = !0, this._vertexAttribPointer(ss, Cs, ts[Ps], this._gl.FLOAT, !1, ks, Es)), Es += 4 * ts[Ps]
            }
        }
        this._bindIndexBufferWithCache(Cs)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(ss, Cs, ts, ks) {
        this._cachedVertexBuffers === ss && this._cachedEffectForVertexBuffers === ts || (this._cachedVertexBuffers = ss, this._cachedEffectForVertexBuffers = ts, this._bindVertexBuffersAttributes(ss, ts, ks)), this._bindIndexBufferWithCache(Cs)
      }
      unbindInstanceAttributes() {
        let ss;
        for (let Cs = 0, ts = this._currentInstanceLocations.length; Cs < ts; Cs++) {
          const ts = this._currentInstanceBuffers[Cs];
          ss != ts && ts.references && (ss = ts, this.bindArrayBuffer(ts));
          const ks = this._currentInstanceLocations[Cs];
          this._gl.vertexAttribDivisor(ks, 0)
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
      updateAndBindInstancesBuffer(ss, Cs, ts) {
        if (this.bindArrayBuffer(ss), Cs && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Cs), void 0 !== ts[0].index) this.bindInstancesBuffer(ss, ts, !0);
        else
          for (let ks = 0; ks < 4; ks++) {
            const Cs = ts[ks];
            this._vertexAttribArraysEnabled[Cs] || (this._gl.enableVertexAttribArray(Cs), this._vertexAttribArraysEnabled[Cs] = !0), this._vertexAttribPointer(ss, Cs, 4, this._gl.FLOAT, !1, 64, 16 * ks), this._gl.vertexAttribDivisor(Cs, 1), this._currentInstanceLocations.push(Cs), this._currentInstanceBuffers.push(ss)
          }
      }
      bindInstancesBuffer(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(ss);
        let ks = 0;
        if (ts)
          for (let os = 0; os < Cs.length; os++) {
            ks += 4 * Cs[os].attributeSize
          }
        for (let os = 0; os < Cs.length; os++) {
          const ts = Cs[os];
          void 0 === ts.index && (ts.index = this._currentEffect.getAttributeLocationByName(ts.attributeName)), ts.index < 0 || (this._vertexAttribArraysEnabled[ts.index] || (this._gl.enableVertexAttribArray(ts.index), this._vertexAttribArraysEnabled[ts.index] = !0), this._vertexAttribPointer(ss, ts.index, ts.attributeSize, ts.attributeType || this._gl.FLOAT, ts.normalized || !1, ks, ts.offset), this._gl.vertexAttribDivisor(ts.index, void 0 === ts.divisor ? 1 : ts.divisor), this._currentInstanceLocations.push(ts.index), this._currentInstanceBuffers.push(ss))
        }
      }
      disableInstanceAttributeByName(ss) {
        if (!this._currentEffect) return;
        const Cs = this._currentEffect.getAttributeLocationByName(ss);
        this.disableInstanceAttribute(Cs)
      }
      disableInstanceAttribute(ss) {
        let Cs, ts = !1;
        for (; - 1 !== (Cs = this._currentInstanceLocations.indexOf(ss));) this._currentInstanceLocations.splice(Cs, 1), this._currentInstanceBuffers.splice(Cs, 1), ts = !0;
        ts && (this._gl.vertexAttribDivisor(ss, 0), this.disableAttributeByIndex(ss))
      }
      disableAttributeByIndex(ss) {
        this._gl.disableVertexAttribArray(ss), this._vertexAttribArraysEnabled[ss] = !1, this._currentBufferPointers[ss].active = !1
      }
      draw(ss, Cs, ts, ks) {
        this.drawElementsType(ss ? 0 : 1, Cs, ts, ks)
      }
      drawPointClouds(ss, Cs, ts) {
        this.drawArraysType(2, ss, Cs, ts)
      }
      drawUnIndexed(ss, Cs, ts, ks) {
        this.drawArraysType(ss ? 0 : 1, Cs, ts, ks)
      }
      drawElementsType(ss, Cs, ts, ks) {
        this.applyStates(), this._reportDrawCall();
        const os = this._drawMode(ss),
          Es = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          Ps = this._uintIndicesCurrentlySet ? 4 : 2;
        ks ? this._gl.drawElementsInstanced(os, ts, Es, Cs * Ps, ks) : this._gl.drawElements(os, ts, Es, Cs * Ps)
      }
      drawArraysType(ss, Cs, ts, ks) {
        this.applyStates(), this._reportDrawCall();
        const os = this._drawMode(ss);
        ks ? this._gl.drawArraysInstanced(os, Cs, ts, ks) : this._gl.drawArrays(os, Cs, ts)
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
        const Cs = ss.getPipelineContext();
        Cs && this._deletePipelineContext(Cs)
      }
      _deletePipelineContext(ss) {
        const Cs = ss;
        Cs && Cs.program && (Cs.program.__SPECTOR_rebuildProgram = null, (0, Ms.j)(Cs), this._gl && (this._currentProgram === Cs.program && this._setProgram(null), this._gl.deleteProgram(Cs.program)))
      }
      _getGlobalDefines(ss) {
        return (0, Ts.h)(ss, this.isNDCHalfZRange, this.hOs, this.useExactSrgbConversions)
      }
      createEffect(ss, Cs, ts, Es, Ps, Os, zs, hs, ps) {
        let xs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Ds = arguments.length > 10 ? arguments[10] : void 0;
        const qs = "string" === typeof ss ? ss : ss.vertexToken || ss.vertexSource || ss.vertexElement || ss.vertex,
          fs = "string" === typeof ss ? ss : ss.fragmentToken || ss.fragmentSource || ss.fragmentElement || ss.fragment,
          Hs = this._getGlobalDefines(),
          Ts = void 0 !== Cs.attributes;
        let Ms = Ps ?? Cs.defines ?? "";
        Hs && (Ms += Hs);
        const ws = qs + "+" + fs + "@" + Ms;
        if (this._compiledEffects[ws]) {
          const ss = this._compiledEffects[ws];
          return zs && ss.isReady() && zs(ss), ss._refCount++, ss
        }
        this._gl && (0, os.A)(this._gl);
        const Xs = new ks.d(ss, Cs, Ts ? this : ts, Es, this, Ps, Os, zs, hs, ps, ws, Cs.shaderLanguage ?? xs, Cs.extraInitializationsAsync ?? Ds);
        return this._compiledEffects[ws] = Xs, Xs
      }
      _getShaderSource(ss) {
        return this._gl.getShaderSource(ss)
      }
      createRawShaderProgram(ss, Cs, ts, ks) {
        let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Ps = (0, os.A)(this._gl);
        return Ps._contextWasLost = this._contextWasLost, Ps.validateShaderPrograms = this.validateShaderPrograms, (0, os.t)(ss, Cs, ts, ks || this._gl, Es)
      }
      createShaderProgram(ss, Cs, ts, ks, Es) {
        let Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const Os = (0, os.A)(this._gl);
        return Os._contextWasLost = this._contextWasLost, Os.validateShaderPrograms = this.validateShaderPrograms, (0, os.x)(ss, Cs, ts, ks, Es || this._gl, Ps)
      }
      inlineShaderCode(ss) {
        return ss
      }
      createPipelineContext(ss) {
        if (this._gl) {
          (0, os.A)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const Cs = (0, os.p)(this._gl, ss);
        return Cs.engine = this, Cs
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(ss) {
        return (0, os.e)(ss, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(ss, Cs, ts, ks, Es, Ps, Os, zs, hs, ps, xs) {
        const Ds = (0, os.A)(this._gl);
        return Ds._contextWasLost = this._contextWasLost, Ds.validateShaderPrograms = this.validateShaderPrograms, Ds._createShaderProgramInjection = this._createShaderProgram.bind(this), Ds.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), Ds.createShaderProgramInjection = this.createShaderProgram.bind(this), Ds.loadFileInjection = this._loadFile.bind(this), (0, os.i)(ss, Cs, ts, ks, Es, Ps, Os, zs, hs, ps, xs)
      }
      _createShaderProgram(ss, Cs, ts, ks) {
        let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, os.b)(ss, Cs, ts, ks, Es)
      }
      _isRenderingStateCompiled(ss) {
        return !this._isDisposed && (0, os.f)(ss, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(ss, Cs) {
        (0, os.d)(ss, Cs)
      }
      getUniforms(ss, Cs) {
        const ts = new Array,
          ks = ss;
        for (let os = 0; os < Cs.length; os++) ts.push(this._gl.getUniformLocation(ks.program, Cs[os]));
        return ts
      }
      getAttributes(ss, Cs) {
        const ts = [],
          ks = ss;
        for (let Es = 0; Es < Cs.length; Es++) try {
          ts.push(this._gl.getAttribLocation(ks.program, Cs[Es]))
        } catch (os) {
          ts.push(-1)
        }
        return ts
      }
      enableEffect(ss) {
        (ss = null !== ss && (0, Ps.d)(ss) ? ss.effect : ss) && ss !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(ss), this._currentEffect = ss, ss.onBind && ss.onBind(ss), ss._onBindObservable && ss._onBindObservable.notifyObservers(ss))
      }
      setInt(ss, Cs) {
        return !!ss && (this._gl.uniform1i(ss, Cs), !0)
      }
      setInt2(ss, Cs, ts) {
        return !!ss && (this._gl.uniform2i(ss, Cs, ts), !0)
      }
      setInt3(ss, Cs, ts, ks) {
        return !!ss && (this._gl.uniform3i(ss, Cs, ts, ks), !0)
      }
      setInt4(ss, Cs, ts, ks, os) {
        return !!ss && (this._gl.uniform4i(ss, Cs, ts, ks, os), !0)
      }
      setIntArray(ss, Cs) {
        return !!ss && (this._gl.uniform1iv(ss, Cs), !0)
      }
      setIntArray2(ss, Cs) {
        return !(!ss || Cs.length % 2 !== 0) && (this._gl.uniform2iv(ss, Cs), !0)
      }
      setIntArray3(ss, Cs) {
        return !(!ss || Cs.length % 3 !== 0) && (this._gl.uniform3iv(ss, Cs), !0)
      }
      setIntArray4(ss, Cs) {
        return !(!ss || Cs.length % 4 !== 0) && (this._gl.uniform4iv(ss, Cs), !0)
      }
      setUInt(ss, Cs) {
        return !!ss && (this._gl.uniform1ui(ss, Cs), !0)
      }
      setUInt2(ss, Cs, ts) {
        return !!ss && (this._gl.uniform2ui(ss, Cs, ts), !0)
      }
      setUInt3(ss, Cs, ts, ks) {
        return !!ss && (this._gl.uniform3ui(ss, Cs, ts, ks), !0)
      }
      setUInt4(ss, Cs, ts, ks, os) {
        return !!ss && (this._gl.uniform4ui(ss, Cs, ts, ks, os), !0)
      }
      setUIntArray(ss, Cs) {
        return !!ss && (this._gl.uniform1uiv(ss, Cs), !0)
      }
      setUIntArray2(ss, Cs) {
        return !(!ss || Cs.length % 2 !== 0) && (this._gl.uniform2uiv(ss, Cs), !0)
      }
      setUIntArray3(ss, Cs) {
        return !(!ss || Cs.length % 3 !== 0) && (this._gl.uniform3uiv(ss, Cs), !0)
      }
      setUIntArray4(ss, Cs) {
        return !(!ss || Cs.length % 4 !== 0) && (this._gl.uniform4uiv(ss, Cs), !0)
      }
      setArray(ss, Cs) {
        return !!ss && (!(Cs.length < 1) && (this._gl.uniform1fv(ss, Cs), !0))
      }
      setArray2(ss, Cs) {
        return !(!ss || Cs.length % 2 !== 0) && (this._gl.uniform2fv(ss, Cs), !0)
      }
      setArray3(ss, Cs) {
        return !(!ss || Cs.length % 3 !== 0) && (this._gl.uniform3fv(ss, Cs), !0)
      }
      setArray4(ss, Cs) {
        return !(!ss || Cs.length % 4 !== 0) && (this._gl.uniform4fv(ss, Cs), !0)
      }
      setMatrices(ss, Cs) {
        return !!ss && (this._gl.uniformMatrix4fv(ss, !1, Cs), !0)
      }
      setMatrix3x3(ss, Cs) {
        return !!ss && (this._gl.uniformMatrix3fv(ss, !1, Cs), !0)
      }
      setMatrix2x2(ss, Cs) {
        return !!ss && (this._gl.uniformMatrix2fv(ss, !1, Cs), !0)
      }
      setFloat(ss, Cs) {
        return !!ss && (this._gl.uniform1f(ss, Cs), !0)
      }
      setFloat2(ss, Cs, ts) {
        return !!ss && (this._gl.uniform2f(ss, Cs, ts), !0)
      }
      setFloat3(ss, Cs, ts, ks) {
        return !!ss && (this._gl.uniform3f(ss, Cs, ts, ks), !0)
      }
      setFloat4(ss, Cs, ts, ks, os) {
        return !!ss && (this._gl.uniform4f(ss, Cs, ts, ks, os), !0)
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
      _getSamplingParameters(ss, Cs) {
        const ts = this._gl;
        let ks = ts.NEAREST,
          os = ts.NEAREST,
          Es = !1;
        switch (ss) {
          case 11:
            ks = ts.LINEAR, os = Cs ? ts.LINEAR_MIPMAP_NEAREST : ts.LINEAR;
            break;
          case 3:
            ks = ts.LINEAR, Es = !0, os = Cs ? ts.LINEAR_MIPMAP_LINEAR : ts.LINEAR;
            break;
          case 8:
            Es = !0, ks = ts.NEAREST, os = Cs ? ts.NEAREST_MIPMAP_LINEAR : ts.NEAREST;
            break;
          case 4:
            ks = ts.NEAREST, os = Cs ? ts.NEAREST_MIPMAP_NEAREST : ts.NEAREST;
            break;
          case 5:
            ks = ts.NEAREST, os = Cs ? ts.LINEAR_MIPMAP_NEAREST : ts.LINEAR;
            break;
          case 6:
            Es = !0, ks = ts.NEAREST, os = Cs ? ts.LINEAR_MIPMAP_LINEAR : ts.LINEAR;
            break;
          case 7:
            ks = ts.NEAREST, os = ts.LINEAR;
            break;
          case 1:
            ks = ts.NEAREST, os = ts.NEAREST;
            break;
          case 9:
            ks = ts.LINEAR, os = Cs ? ts.NEAREST_MIPMAP_NEAREST : ts.NEAREST;
            break;
          case 10:
            Es = !0, ks = ts.LINEAR, os = Cs ? ts.NEAREST_MIPMAP_LINEAR : ts.NEAREST;
            break;
          case 2:
            ks = ts.LINEAR, os = ts.LINEAR;
            break;
          case 12:
            ks = ts.LINEAR, os = ts.NEAREST
        }
        return {
          min: os,
          mag: ks,
          hasMipMaps: Es
        }
      }
      _createTexture() {
        const ss = this._gl.createTexture();
        if (!ss) throw new Error("Unable to create texture");
        return ss
      }
      _createHardwareTexture() {
        return new fs.d(this._createTexture(), this._gl)
      }
      _createInternalTexture(ss, Cs) {
        let ts, ks, os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Es = !1,
          Ps = 0,
          zs = 3,
          hs = 5,
          ps = !1,
          xs = 1,
          Ds = !1,
          qs = 0,
          fs = !1;
        void 0 !== Cs && "object" === typeof Cs ? (ts = !!Cs.generateMipMaps, Es = !!Cs.createMipMaps, Ps = void 0 === Cs.type ? 0 : Cs.type, zs = void 0 === Cs.samplingMode ? 3 : Cs.samplingMode, hs = void 0 === Cs.format ? 5 : Cs.format, ps = void 0 !== Cs.useSRGBBuffer && Cs.useSRGBBuffer, xs = Cs.samples ?? 1, ks = Cs.label, Ds = !!Cs.createMSAATexture, qs = Cs.comparisonFunction || 0, fs = !!Cs.isCube) : ts = !!Cs, ps && (ps = this._caps.supportSRGBBuffers && (this.LH > 1 || this.isWebGPU)), (1 !== Ps || this._caps.textureFloatLinearFiltering) && (2 !== Ps || this._caps.textureHalfFloatLinearFiltering) || (zs = 1), 1 !== Ps || this._caps.textureFloat || (Ps = 0, Os.e.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const Ts = (0, ws.i)(hs),
          Ms = (0, ws.e)(hs),
          Xs = this._gl,
          As = new Hs.e(this, os),
          Ss = ss.width || ss,
          us = ss.height || ss,
          ns = ss.depth || 0,
          vs = ss.layers || 0,
          ls = this._getSamplingParameters(zs, (ts || Es) && !Ts),
          Vs = 0 !== vs ? Xs.TEXTURE_2D_ARRAY : 0 !== ns ? Xs.TEXTURE_3D : fs ? Xs.TEXTURE_CUBE_MAP : Xs.TEXTURE_2D,
          Gs = Ts ? this._getInternalFormatFromDepthTextureFormat(hs, !0, Ms) : this._getRGBABufferInternalSizedFormat(Ps, hs, ps),
          as = Ts ? Ms ? Xs.DEPTH_STENCIL : Xs.DEPTH_COMPONENT : this._getInternalFormat(hs),
          Fs = Ts ? this._getWebGLTextureTypeFromDepthTextureFormat(hs) : this._getWebGLTextureType(Ps);
        if (this._bindTextureDirectly(Vs, As), 0 !== vs) As.is2DArray = !0, Xs.texImage3D(Vs, 0, Gs, Ss, us, vs, 0, as, Fs, null);
        else if (0 !== ns) As.is3D = !0, Xs.texImage3D(Vs, 0, Gs, Ss, us, ns, 0, as, Fs, null);
        else if (fs) {
          As.isCube = !0;
          for (let ss = 0; ss < 6; ss++) Xs.texImage2D(Xs.TEXTURE_CUBE_MAP_POSITIVE_X + ss, 0, Gs, Ss, us, 0, as, Fs, null)
        } else Xs.texImage2D(Vs, 0, Gs, Ss, us, 0, as, Fs, null);
        if (Xs.texParameteri(Vs, Xs.TEXTURE_MAG_FILTER, ls.mag), Xs.texParameteri(Vs, Xs.TEXTURE_MIN_FILTER, ls.min), Xs.texParameteri(Vs, Xs.TEXTURE_WRAP_S, Xs.CLAMP_TO_EDGE), Xs.texParameteri(Vs, Xs.TEXTURE_WRAP_T, Xs.CLAMP_TO_EDGE), Ts && this.LH > 1 && (0 === qs ? (Xs.texParameteri(Vs, Xs.TEXTURE_COMPARE_FUNC, 515), Xs.texParameteri(Vs, Xs.TEXTURE_COMPARE_MODE, Xs.NONE)) : (Xs.texParameteri(Vs, Xs.TEXTURE_COMPARE_FUNC, qs), Xs.texParameteri(Vs, Xs.TEXTURE_COMPARE_MODE, Xs.COMPARE_REF_TO_TEXTURE))), (ts || Es) && this._gl.generateMipmap(Vs), this._bindTextureDirectly(Vs, null), As._useSRGBBuffer = ps, As.baseWidth = Ss, As.baseHeight = us, As.width = Ss, As.height = us, As.depth = vs || ns, As.isReady = !0, As.samples = xs, As.generateMipMaps = ts, As.samplingMode = zs, As.type = Ps, As.format = hs, As.label = ks, As.comparisonFunction = qs, this._internalTexturesCache.push(As), Ds) {
          let ss;
          if (ss = (0, ws.i)(As.format) ? this._setupFramebufferDepthAttachments((0, ws.e)(As.format), 19 !== As.format, As.width, As.height, xs, As.format, !0) : this._createRenderBuffer(As.width, As.height, xs, -1, this._getRGBABufferInternalSizedFormat(As.type, As.format, As._useSRGBBuffer), -1), !ss) throw new Error("Unable to create render buffer");
          As._autoMSAAManagement = !0;
          let Cs = As._hardwareTexture;
          Cs || (Cs = As._hardwareTexture = this._createHardwareTexture()), Cs.addMSAARenderBuffer(ss)
        }
        return As
      }
      _getUseSRGBBuffer(ss, Cs) {
        return ss && this._caps.supportSRGBBuffers && (this.LH > 1 || Cs)
      }
      createTexture(ss, Cs, ts, ks) {
        var os = this;
        let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          zs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          hs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          ps = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          xs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          Ds = arguments.length > 11 ? arguments[11] : void 0,
          qs = arguments.length > 12 ? arguments[12] : void 0,
          fs = arguments.length > 13 ? arguments[13] : void 0,
          Ts = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(ss, Cs, ts, ks, Es, Ps, Os, (function() {
          for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
          return os._prepareWebGLTexture(...Cs, ps)
        }), ((ss, Cs, ts, os, Es, Ps) => {
          const Os = this._gl,
            zs = ts.width === ss && ts.height === Cs;
          Es._creationFlags = fs ?? 0;
          const hs = this._getTexImageParametersForCreateTexture(Es.format, Es._useSRGBBuffer);
          if (zs) return Os.texImage2D(Os.TEXTURE_2D, 0, hs.internalFormat, hs.format, hs.type, ts), !1;
          const ps = this._caps.maxTextureSize;
          if (ts.width > ps || ts.height > ps || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = ss, this._workingCanvas.height = Cs, this._workingContext.drawImage(ts, 0, 0, ts.width, ts.height, 0, 0, ss, Cs), Os.texImage2D(Os.TEXTURE_2D, 0, hs.internalFormat, hs.format, hs.type, this._workingCanvas), Es.width = ss, Es.height = Cs, !1);
          {
            const ss = new Hs.e(this, 2);
            this._bindTextureDirectly(Os.TEXTURE_2D, ss, !0), Os.texImage2D(Os.TEXTURE_2D, 0, hs.internalFormat, hs.format, hs.type, ts), this._rescaleTexture(ss, Es, ks, hs.format, (() => {
              this._releaseTexture(ss), this._bindTextureDirectly(Os.TEXTURE_2D, Es, !0), Ps()
            }))
          }
          return !0
        }), zs, hs, ps, xs, Ds, qs, Ts)
      }
      _getTexImageParametersForCreateTexture(ss, Cs) {
        let ts, ks;
        return 1 === this.LH ? (ts = this._getInternalFormat(ss, Cs), ks = ts) : (ts = this._getInternalFormat(ss, !1), ks = this._getRGBABufferInternalSizedFormat(0, ss, Cs)), {
          internalFormat: ks,
          format: ts,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(ss, Cs, ts, ks, os) {}
      _unpackFlipY(ss) {
        this._unpackFlipYCached !== ss && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, ss ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = ss))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(ss) {
        return ss.isCube ? this._gl.TEXTURE_CUBE_MAP : ss.is3D ? this._gl.TEXTURE_3D : ss.is2DArray || ss.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = this._getTextureTarget(Cs),
          os = this._getSamplingParameters(ss, Cs.useMipMaps || ts);
        this._setTextureParameterInteger(ks, this._gl.TEXTURE_MAG_FILTER, os.mag, Cs), this._setTextureParameterInteger(ks, this._gl.TEXTURE_MIN_FILTER, os.min), ts && os.hasMipMaps && (Cs.generateMipMaps = !0, this._gl.generateMipmap(ks)), this._bindTextureDirectly(ks, null), Cs.samplingMode = ss
      }
      updateTextureDimensions(ss, Cs, ts) {}
      updateTextureWrappingMode(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const os = this._getTextureTarget(ss);
        null !== Cs && (this._setTextureParameterInteger(os, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Cs), ss), ss._cachedWrapU = Cs), null !== ts && (this._setTextureParameterInteger(os, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(ts), ss), ss._cachedWrapV = ts), (ss.is2DArray || ss.is3D) && null !== ks && (this._setTextureParameterInteger(os, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(ks), ss), ss._cachedWrapR = ks), this._bindTextureDirectly(os, null)
      }
      _uploadCompressedDataToTextureDirectly(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Os = this._gl;
        let zs = Os.TEXTURE_2D;
        if (ss.isCube && (zs = Os.TEXTURE_CUBE_MAP_POSITIVE_X + Es), ss._useSRGBBuffer) switch (Cs) {
          case 37492:
          case 36196:
            this._caps.etc2 ? Cs = Os.COMPRESSED_SRGB8_ETC2 : ss._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? Cs = Os.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : ss._useSRGBBuffer = !1;
            break;
          case 36492:
            Cs = Os.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            Cs = Os.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? Cs = Os.COMPRESSED_SRGB_S3TC_DXT1_EXT : ss._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? Cs = Os.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : ss._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? Cs = Os.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : ss._useSRGBBuffer = !1;
            break;
          default:
            ss._useSRGBBuffer = !1
        }
        if (ss.generateMipMaps) {
          const Es = ss._hardwareTexture;
          Es.memoryAllocated || (Os.texStorage2D(ss.isCube ? Os.TEXTURE_CUBE_MAP : Os.TEXTURE_2D, Math.floor(Math.log2(Math.max(ts, ks))) + 1, Cs, ss.width, ss.height), Es.memoryAllocated = !0), this._gl.compressedTexSubImage2D(zs, Ps, 0, 0, ts, ks, Cs, os)
        } else this._gl.compressedTexImage2D(zs, Ps, Cs, ts, ks, 0, os)
      }
      _uploadDataToTextureDirectly(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          os = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Ps = this._gl,
          Os = this._getWebGLTextureType(ss.type),
          zs = this._getInternalFormat(ss.format),
          hs = void 0 === os ? this._getRGBABufferInternalSizedFormat(ss.type, ss.format, ss._useSRGBBuffer) : this._getInternalFormat(os, ss._useSRGBBuffer);
        this._unpackFlipY(ss.invertY);
        let ps = Ps.TEXTURE_2D;
        ss.isCube && (ps = Ps.TEXTURE_CUBE_MAP_POSITIVE_X + ts);
        const xs = Math.round(Math.log(ss.width) * Math.LOG2E),
          Ds = Math.round(Math.log(ss.height) * Math.LOG2E),
          qs = Es ? ss.width : Math.pow(2, Math.max(xs - ks, 0)),
          fs = Es ? ss.height : Math.pow(2, Math.max(Ds - ks, 0));
        Ps.texImage2D(ps, ks, hs, qs, fs, 0, zs, Os, Cs)
      }
      updateTextureData(ss, Cs, ts, ks, os, Es) {
        let Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const hs = this._gl,
          ps = this._getWebGLTextureType(ss.type),
          xs = this._getInternalFormat(ss.format);
        this._unpackFlipY(ss.invertY);
        let Ds = hs.TEXTURE_2D,
          qs = hs.TEXTURE_2D;
        ss.isCube && (qs = hs.TEXTURE_CUBE_MAP_POSITIVE_X + Ps, Ds = hs.TEXTURE_CUBE_MAP), this._bindTextureDirectly(Ds, ss, !0), hs.texSubImage2D(qs, Os, ts, ks, os, Es, xs, ps, Cs), zs && this._gl.generateMipmap(qs), this._bindTextureDirectly(Ds, null)
      }
      _uploadArrayBufferViewToTexture(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const os = this._gl,
          Es = ss.isCube ? os.TEXTURE_CUBE_MAP : os.TEXTURE_2D;
        this._bindTextureDirectly(Es, ss, !0), this._uploadDataToTextureDirectly(ss, Cs, ts, ks), this._bindTextureDirectly(Es, null, !0)
      }
      _prepareWebGLTextureContinuation(ss, Cs, ts, ks, os) {
        const Es = this._gl;
        if (!Es) return;
        const Ps = this._getSamplingParameters(os, !ts);
        Es.texParameteri(Es.TEXTURE_2D, Es.TEXTURE_MAG_FILTER, Ps.mag), Es.texParameteri(Es.TEXTURE_2D, Es.TEXTURE_MIN_FILTER, Ps.min), ts || ks || Es.generateMipmap(Es.TEXTURE_2D), this._bindTextureDirectly(Es.TEXTURE_2D, null), Cs && Cs.removePendingData(ss), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
        const ps = this.getCaps().maxTextureSize,
          xs = Math.min(ps, this.needPOTTextures ? (0, qs.e)(ks.width, ps) : ks.width),
          Ds = Math.min(ps, this.needPOTTextures ? (0, qs.e)(ks.height, ps) : ks.height),
          fs = this._gl;
        fs && (ss._hardwareTexture ? (this._bindTextureDirectly(fs.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === os || !!os), ss.baseWidth = ks.width, ss.baseHeight = ks.height, ss.width = xs, ss.height = Ds, ss.isReady = !0, ss.type = -1 !== ss.type ? ss.type : 0, ss.format = -1 !== ss.format ? ss.format : hs ?? (".jpg" !== Cs || ss._useSRGBBuffer ? 5 : 4), Os(xs, Ds, ks, Cs, ss, (() => {
          this._prepareWebGLTextureContinuation(ss, ts, Es, Ps, zs)
        })) || this._prepareWebGLTextureContinuation(ss, ts, Es, Ps, zs)) : ts && ts.removePendingData(ss))
      }
      _getInternalFormatFromDepthTextureFormat(ss, Cs, ts) {
        const ks = this._gl;
        if (!Cs) return ks.STENCIL_INDEX8;
        let os = ts ? ks.DEPTH_STENCIL : ks.DEPTH_COMPONENT;
        return this.LH > 1 ? 15 === ss ? os = ks.DEPTH_COMPONENT16 : 16 === ss ? os = ks.DEPTH_COMPONENT24 : 17 === ss || 13 === ss ? os = ts ? ks.DEPTH24_STENCIL8 : ks.DEPTH_COMPONENT24 : 14 === ss ? os = ks.DEPTH_COMPONENT32F : 18 === ss && (os = ts ? ks.DEPTH32F_STENCIL8 : ks.DEPTH_COMPONENT32F) : os = ks.DEPTH_COMPONENT16, os
      }
      _getWebGLTextureTypeFromDepthTextureFormat(ss) {
        const Cs = this._gl;
        let ts = Cs.UNSIGNED_INT;
        return 15 === ss ? ts = Cs.UNSIGNED_SHORT : 17 === ss || 13 === ss ? ts = Cs.UNSIGNED_INT_24_8 : 14 === ss ? ts = Cs.FLOAT : 18 === ss ? ts = Cs.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === ss && (ts = Cs.UNSIGNED_BYTE), ts
      }
      _setupFramebufferDepthAttachments(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Es = arguments.length > 5 ? arguments[5] : void 0,
          Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Os = this._gl;
        Es = Es ?? (ss ? 13 : 14);
        const zs = this._getInternalFormatFromDepthTextureFormat(Es, Cs, ss);
        return ss && Cs ? this._createRenderBuffer(ts, ks, os, Os.DEPTH_STENCIL, zs, Ps ? -1 : Os.DEPTH_STENCIL_ATTACHMENT) : Cs ? this._createRenderBuffer(ts, ks, os, zs, zs, Ps ? -1 : Os.DEPTH_ATTACHMENT) : ss ? this._createRenderBuffer(ts, ks, os, zs, zs, Ps ? -1 : Os.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(ss, Cs, ts, ks, os, Es) {
        let Ps = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const Os = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(Os, ss, Cs, ts, ks, os, Es, Ps)
      }
      _updateRenderBuffer(ss, Cs, ts, ks, os, Es, Ps) {
        let Os = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const zs = this._gl;
        return zs.bindRenderbuffer(zs.RENDERBUFFER, ss), ks > 1 && zs.renderbufferStorageMultisample ? zs.renderbufferStorageMultisample(zs.RENDERBUFFER, ks, Es, Cs, ts) : zs.renderbufferStorage(zs.RENDERBUFFER, os, Cs, ts), -1 !== Ps && zs.framebufferRenderbuffer(zs.FRAMEBUFFER, Ps, zs.RENDERBUFFER, ss), Os && zs.bindRenderbuffer(zs.RENDERBUFFER, null), ss
      }
      _releaseTexture(ss) {
        this._deleteTexture(ss._hardwareTexture), this.unbindAllTextures();
        const Cs = this._internalTexturesCache.indexOf(ss); - 1 !== Cs && this._internalTexturesCache.splice(Cs, 1), ss._lodTextureHigh && ss._lodTextureHigh.dispose(), ss._lodTextureMid && ss._lodTextureMid.dispose(), ss._lodTextureLow && ss._lodTextureLow.dispose(), ss._irradianceTexture && ss._irradianceTexture.dispose()
      }
      _deleteTexture(ss) {
        ss?.release()
      }
      _setProgram(ss) {
        this._currentProgram !== ss && ((0, os.l)(ss, this._gl), this._currentProgram = ss)
      }
      bindSamplers(ss) {
        const Cs = ss.getPipelineContext();
        this._setProgram(Cs.program);
        const ts = ss.getSamplers();
        for (let ks = 0; ks < ts.length; ks++) {
          const Cs = ss.getUniform(ts[ks]);
          Cs && (this._boundUniforms[ks] = Cs)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          os = !1;
        const Es = Cs && Cs._associatedChannel > -1;
        ts && Es && (this._activeChannel = Cs._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== Cs || ks) {
          if (this._activateCurrentTexture(), Cs && Cs.isMultiview) throw Os.e.Error(["_bindTextureDirectly called with a multiview texture!", ss, Cs]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(ss, Cs?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = Cs, Cs && (Cs._associatedChannel = this._activeChannel)
        } else ts && (os = !0, this._activateCurrentTexture());
        return Es && !ts && this._bindSamplerUniformToChannel(Cs._associatedChannel, this._activeChannel), os
      }
      _bindTexture(ss, Cs, ts) {
        if (void 0 === ss) return;
        Cs && (Cs._associatedChannel = ss), this._activeChannel = ss;
        const ks = Cs ? this._getTextureTarget(Cs) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(ks, Cs)
      }
      unbindAllTextures() {
        for (let ss = 0; ss < this._maxSimultaneousTextures; ss++) this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.LH > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(ss, Cs, ts, ks) {
        void 0 !== ss && (Cs && (this._boundUniforms[ss] = Cs), this._setTexture(ss, ts))
      }
      _bindSamplerUniformToChannel(ss, Cs) {
        const ts = this._boundUniforms[ss];
        ts && ts._currentState !== Cs && (this._gl.uniform1i(ts, Cs), ts._currentState = Cs)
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
      _setTexture(ss, Cs) {
        let ts, ks = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Cs) return null != this._boundTexturesCache[ss] && (this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.LH > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (Cs.video) {
          this._activeChannel = ss;
          const ts = Cs.getInternalTexture();
          ts && (ts._associatedChannel = ss), Cs.update()
        } else if (4 === Cs.delayLoadState) return Cs.delayLoad(), !1;
        ts = os ? Cs.depthStencilTexture : Cs.isReady() ? Cs.getInternalTexture() : Cs.isCube ? this.emptyCubeTexture : Cs.is3D ? this.emptyTexture3D : Cs.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !ks && ts && (ts._associatedChannel = ss);
        let Es = !0;
        this._boundTexturesCache[ss] === ts && (ks || this._bindSamplerUniformToChannel(ts._associatedChannel, ss), Es = !1), this._activeChannel = ss;
        const Ps = this._getTextureTarget(ts);
        if (Es && this._bindTextureDirectly(Ps, ts, ks), ts && !ts.isMultiview) {
          if (ts.isCube && ts._cachedCoordinatesMode !== Cs.coordinatesMode) {
            ts._cachedCoordinatesMode = Cs.coordinatesMode;
            const ss = 3 !== Cs.coordinatesMode && 5 !== Cs.coordinatesMode ? 1 : 0;
            Cs.wrapU = ss, Cs.wrapV = ss
          }
          ts._cachedWrapU !== Cs.wrapU && (ts._cachedWrapU = Cs.wrapU, this._setTextureParameterInteger(Ps, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Cs.wrapU), ts)), ts._cachedWrapV !== Cs.wrapV && (ts._cachedWrapV = Cs.wrapV, this._setTextureParameterInteger(Ps, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Cs.wrapV), ts)), ts.is3D && ts._cachedWrapR !== Cs.wrapR && (ts._cachedWrapR = Cs.wrapR, this._setTextureParameterInteger(Ps, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Cs.wrapR), ts)), this._setAnisotropicLevel(Ps, ts, Cs.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(ss, Cs, ts, ks) {
        if (void 0 !== ss && Cs) {
          this._textureUnits && this._textureUnits.length === ts.length || (this._textureUnits = new Int32Array(ts.length));
          for (let Cs = 0; Cs < ts.length; Cs++) {
            const ks = ts[Cs].getInternalTexture();
            ks ? (this._textureUnits[Cs] = ss + Cs, ks._associatedChannel = ss + Cs) : this._textureUnits[Cs] = -1
          }
          this._gl.uniform1iv(Cs, this._textureUnits);
          for (let ss = 0; ss < ts.length; ss++) this._setTexture(this._textureUnits[ss], ts[ss], !0)
        }
      }
      _setAnisotropicLevel(ss, Cs, ts) {
        const ks = this._caps.textureAnisotropicFilterExtension;
        11 !== Cs.samplingMode && 3 !== Cs.samplingMode && 2 !== Cs.samplingMode && (ts = 1), ks && Cs._cachedAnisotropicFilteringLevel !== ts && (this._setTextureParameterFloat(ss, ks.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(ts, this._caps.maxAnisotropy), Cs), Cs._cachedAnisotropicFilteringLevel = ts)
      }
      _setTextureParameterFloat(ss, Cs, ts, ks) {
        this._bindTextureDirectly(ss, ks, !0, !0), this._gl.texParameterf(ss, Cs, ts)
      }
      _setTextureParameterInteger(ss, Cs, ts, ks) {
        ks && this._bindTextureDirectly(ss, ks, !0, !0), this._gl.texParameteri(ss, Cs, ts)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let ss = 0; ss < this._caps.maxVertexAttribs; ss++) this.disableAttributeByIndex(ss)
        } else
          for (let ss = 0, Cs = this._vertexAttribArraysEnabled.length; ss < Cs; ss++) ss >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[ss] || this.disableAttributeByIndex(ss)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, zs.h)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, os.z)(this._gl)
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
        const Cs = this._gl;
        for (; Cs.getError() !== Cs.NO_ERROR;);
        let ts = !0;
        const ks = Cs.createTexture();
        Cs.bindTexture(Cs.TEXTURE_2D, ks), Cs.texImage2D(Cs.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(ss), 1, 1, 0, Cs.RGBA, this._getWebGLTextureType(ss), null), Cs.texParameteri(Cs.TEXTURE_2D, Cs.TEXTURE_MIN_FILTER, Cs.NEAREST), Cs.texParameteri(Cs.TEXTURE_2D, Cs.TEXTURE_MAG_FILTER, Cs.NEAREST);
        const os = Cs.createFramebuffer();
        Cs.bindFramebuffer(Cs.FRAMEBUFFER, os), Cs.framebufferTexture2D(Cs.FRAMEBUFFER, Cs.COLOR_ATTACHMENT0, Cs.TEXTURE_2D, ks, 0);
        const Es = Cs.checkFramebufferStatus(Cs.FRAMEBUFFER);
        if (ts = ts && Es === Cs.FRAMEBUFFER_COMPLETE, ts = ts && Cs.getError() === Cs.NO_ERROR, ts && (Cs.clear(Cs.COLOR_BUFFER_BIT), ts = ts && Cs.getError() === Cs.NO_ERROR), ts) {
          Cs.bindFramebuffer(Cs.FRAMEBUFFER, null);
          const ss = Cs.RGBA,
            ks = Cs.UNSIGNED_BYTE,
            os = new Uint8Array(4);
          Cs.readPixels(0, 0, 1, 1, ss, ks, os), ts = ts && Cs.getError() === Cs.NO_ERROR
        }
        for (Cs.deleteTexture(ks), Cs.deleteFramebuffer(os), Cs.bindFramebuffer(Cs.FRAMEBUFFER, null); !ts && Cs.getError() !== Cs.NO_ERROR;);
        return ts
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = Cs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (ss) {
          case 0:
            ts = this._gl.ALPHA;
            break;
          case 1:
            ts = this._gl.LUMINANCE;
            break;
          case 2:
            ts = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            ts = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            ts = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            ts = Cs ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            ts = Cs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (ss) {
          case 8:
            ts = this._gl.RED_INTEGER;
            break;
          case 9:
            ts = this._gl.RG_INTEGER;
            break;
          case 10:
            ts = this._gl.RGB_INTEGER;
            break;
          case 11:
            ts = this._gl.RGBA_INTEGER
        }
        return ts
      }
      _getRGBABufferInternalSizedFormat(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== Cs) switch (Cs) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return ts ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (ss) {
          case 3:
            switch (Cs) {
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
            switch (Cs) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return ts ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return ts ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (Cs) {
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
            switch (Cs) {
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
            switch (Cs) {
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
            switch (Cs) {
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
            switch (Cs) {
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
            switch (Cs) {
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
            switch (Cs) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return ts ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(ss, Cs, ts, ks) {
        let os = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const zs = os ? 4 : 3,
          hs = os ? this._gl.RGBA : this._gl.RGB,
          ps = ts * ks * zs;
        if (Ps) {
          if (Ps.length < ps) return Os.e.Error(`Data buffer is too small to store the read pixels (${Ps.length} should be more than ${ps})`), Promise.resolve(Ps)
        } else Ps = new Uint8Array(ps);
        return Es && this.flushFramebuffer(), this._gl.readPixels(ss, Cs, ts, ks, hs, this._gl.UNSIGNED_BYTE, Ps), Promise.resolve(Ps)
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
          const ss = Es.d._CreateCanvas(1, 1),
            Cs = ss.getContext("webgl") || ss.getContext("experimental-webgl");
          this._IsSupported = null != Cs && !!globalThis.WebGLRenderingContext
        } catch (ss) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const ss = Es.d._CreateCanvas(1, 1),
            Cs = ss.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || ss.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !Cs
        } catch (ss) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    Ss._TempClearColorUint32 = new Uint32Array(4), Ss._TempClearColorInt32 = new Int32Array(4), Ss._TempClearColorFloat32 = new Float32Array(4), Ss.ExceptionList = [{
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
    }], Ss._ConcatenateShader = Ts.e, Ss._IsSupported = null, Ss._HasMajorPerformanceCaveat = null
  },
  43756: (ss, Cs, ts) => {
    var ks;
    ts.d(Cs, {
        b: () => os
      }),
      function(ss) {
        ss[ss.PointerMove = 0] = "PointerMove", ss[ss.PointerDown = 1] = "PointerDown", ss[ss.PointerUp = 2] = "PointerUp"
      }(ks || (ks = {}));
    class os {}
    os.DOM_DELTA_PIXEL = 0, os.DOM_DELTA_LINE = 1, os.DOM_DELTA_PAGE = 2
  },
  43752: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      f: () => Es,
      i: () => os
    });
    class ks {}
    ks.KEYDOWN = 1, ks.KEYUP = 2;
    class os {
      constructor(ss, Cs) {
        this.type = ss, this.event = Cs
      }
    }
    class Es extends os {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(ss) {
        this.skipOnKeyboardObservable = ss
      }
      constructor(ss, Cs) {
        super(ss, Cs), this.type = ss, this.event = Cs, this.skipOnKeyboardObservable = !1
      }
    }
  },
  43744: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      g: () => Ps,
      h: () => Os
    });
    var ks = ts(40170);
    class os {}
    os.POINTERDOWN = 1, os.POINTERUP = 2, os.POINTERMOVE = 4, os.POINTERWHEEL = 8, os.POINTERPICK = 16, os.POINTERTAP = 32, os.POINTERDOUBLETAP = 64;
    class Es {
      constructor(ss, Cs) {
        this.type = ss, this.event = Cs
      }
    }
    class Ps extends Es {
      constructor(ss, Cs, ts, os) {
        super(ss, Cs), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new ks.n(ts, os)
      }
    }
    class Os extends Es {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(ss, Cs), this._pickInfo = ts, this._inputManager = ks
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  43765: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    class ks {
      static CompareLightsPriority(ss, Cs) {
        return ss.shadowEnabled !== Cs.shadowEnabled ? (Cs.shadowEnabled ? 1 : 0) - (ss.shadowEnabled ? 1 : 0) : Cs.renderPriority - ss.renderPriority
      }
    }
    ks.FALLOFF_DEFAULT = 0, ks.FALLOFF_PHYSICAL = 1, ks.FALLOFF_GLTF = 2, ks.FALLOFF_STANDARD = 3, ks.LIGHTMAP_DEFAULT = 0, ks.LIGHTMAP_SPECULAR = 1, ks.LIGHTMAP_SHADOWSONLY = 2, ks.INTENSITYMODE_AUTOMATIC = 0, ks.INTENSITYMODE_LUMINOUSPOWER = 1, ks.INTENSITYMODE_LUMINOUSINTENSITY = 2, ks.INTENSITYMODE_ILLUMINANCE = 3, ks.INTENSITYMODE_LUMINANCE = 4, ks.LIGHTTYPEID_POINTLIGHT = 0, ks.LIGHTTYPEID_DIRECTIONALLIGHT = 1, ks.LIGHTTYPEID_SPOTLIGHT = 2, ks.LIGHTTYPEID_HEMISPHERICLIGHT = 3, ks.LIGHTTYPEID_RECT_AREALIGHT = 4, ks.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  43417: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks, os = ts(40199),
      Es = ts(43425);
    ! function(ss) {
      ss[ss.Unknown = 0] = "Unknown", ss[ss.Url = 1] = "Url", ss[ss.Temp = 2] = "Temp", ss[ss.Raw = 3] = "Raw", ss[ss.Dynamic = 4] = "Dynamic", ss[ss.RenderTarget = 5] = "RenderTarget", ss[ss.MultiRenderTarget = 6] = "MultiRenderTarget", ss[ss.Cube = 7] = "Cube", ss[ss.CubeRaw = 8] = "CubeRaw", ss[ss.CubePrefiltered = 9] = "CubePrefiltered", ss[ss.Raw3D = 10] = "Raw3D", ss[ss.Raw2DArray = 11] = "Raw2DArray", ss[ss.DepthStencil = 12] = "DepthStencil", ss[ss.CubeRawRGBD = 13] = "CubeRawRGBD", ss[ss.Depth = 14] = "Depth", ss[ss.External = 15] = "External"
    }(ks || (ks = {}));
    class Ps extends Es.c {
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
      zH() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new os.e, this.onErrorObservable = new os.e, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = ss, this._source = Cs, this._uniqueId = Ps._Counter++, ts || (this._hardwareTexture = ss._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, ss, Cs, ts), this.width = ss, this.height = Cs, this.depth = ts, this.baseWidth = ss, this.baseHeight = Cs, this.baseDepth = ts, this._size = ss * Cs * ts
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const ss = this.onRebuildCallback(this),
            Cs = Cs => {
              Cs._swapAndDie(this, !1), this.isReady = ss.isReady
            };
          return void(ss.isAsync ? ss.proxy.then(Cs) : Cs(ss.proxy))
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
                const Cs = this._bufferViewArray[ss];
                Cs && this._engine.updateRawTexture(this, Cs, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, ss)
              }
            this.isReady = !0;
            break;
          case 10:
            ss = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), ss._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (ss = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), ss._swapAndDie(this, !1), this._bufferViewArray)
              for (let ss = 0; ss < this._bufferViewArray.length; ss++) {
                const Cs = this._bufferViewArray[ss];
                Cs && this._engine.updateRawTexture2DArray(this, Cs, this.format, this.invertY, this._compression, this.type, ss)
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
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(ss._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), ss._hardwareTexture = this._hardwareTexture, ss._setUniqueId(Ps._Counter++), Cs && (ss._isRGBD = this._isRGBD), this._lodTextureHigh && (ss._lodTextureHigh && ss._lodTextureHigh.dispose(), ss._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (ss._lodTextureMid && ss._lodTextureMid.dispose(), ss._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (ss._lodTextureLow && ss._lodTextureLow.dispose(), ss._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (ss._irradianceTexture && ss._irradianceTexture.dispose(), ss._irradianceTexture = this._irradianceTexture);
        const ts = this._engine.getLoadedTexturesCache();
        let ks = ts.indexOf(this); - 1 !== ks && ts.splice(ks, 1), ks = ts.indexOf(ss), -1 === ks && ts.push(ss)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    Ps._Counter = 0
  },
  43531: (ss, Cs, ts) => {
    function ks(ss) {
      return 13 === ss || 14 === ss || 15 === ss || 16 === ss || 17 === ss || 18 === ss || 19 === ss
    }

    function os(ss) {
      return 8 === ss || 9 === ss || 10 === ss || 11 === ss
    }

    function Es(ss) {
      return 0 === ss || 5 === ss || 7 === ss || 11 === ss
    }

    function Ps(ss) {
      return 13 === ss || 17 === ss || 18 === ss || 19 === ss
    }
    ts.d(Cs, {
      e: () => Ps,
      i: () => ks,
      l: () => os,
      n: () => Es
    })
  },
  43425: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    class ks {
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
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = ss, this._cachedWrapV = Cs, this._cachedWrapR = ts, this._cachedAnisotropicFilteringLevel = ks, this.samplingMode = os, this._comparisonFunction = Es, this
      }
      compareSampler(ss) {
        return this._cachedWrapU === ss._cachedWrapU && this._cachedWrapV === ss._cachedWrapV && this._cachedWrapR === ss._cachedWrapR && this._cachedAnisotropicFilteringLevel === ss._cachedAnisotropicFilteringLevel && this.samplingMode === ss.samplingMode && this._comparisonFunction === ss._comparisonFunction && this._useMipMaps === ss._useMipMaps
      }
    }
  },
  43704: (ss, Cs, ts) => {
    function ks(ss) {
      ss.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    ts.d(Cs, {
      c: () => ks
    })
  },
  43505: (ss, Cs, ts) => {
    function ks(ss) {
      return void 0 === ss.getPipelineContext
    }
    ts.d(Cs, {
      d: () => ks
    })
  },
  43875: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = ts(43478);
    class os {
      static GetEffect(ss) {
        return void 0 === ss.getPipelineContext ? ss.effect : ss
      }
      constructor(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = ss.createDrawContext(), Cs && (this.materialContext = ss.createMaterialContext())
      }
      setEffect(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        ts || this.effect === ss || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = ss, void 0 !== Cs && (this.defines = Cs), ts && this.drawContext?.reset()
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const Cs = this.effect;
          ss ? Cs.dispose() : ks.b.SetImmediate((() => {
            Cs.zH().onEndFrameObservable.addOnce((() => {
              Cs.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  43447: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => xs,
      g: () => qs,
      i: () => hs,
      j: () => ps
    });
    var ks = ts(43456),
      os = ts(43460),
      Es = ts(43442),
      Ps = ts(41872),
      Os = ts(43476),
      zs = ts(43463);

    function hs(ss, Cs) {
      return (0, os.A)(Cs).cachedPipelines[ss]
    }

    function ps(ss) {
      const Cs = ss._name,
        ts = ss.context;
      if (Cs && ts) {
        const ss = (0, os.A)(ts),
          ks = ss.cachedPipelines[Cs];
        ks?.dispose(), delete ss.cachedPipelines[Cs]
      }
    }

    function xs(ss, Cs, ts, os, Es, Ps, zs) {
      let hs, ps;
      const xs = (0, ks.h)() ? Ps?.getHostDocument() : null;
      hs = "string" === typeof Cs ? Cs : "string" === typeof Cs.vertexSource ? "source:" + Cs.vertexSource : "string" === typeof Cs.vertexElement ? xs?.getElementById(Cs.vertexElement) || Cs.vertexElement : Cs.vertex || Cs, ps = "string" === typeof Cs ? Cs : "string" === typeof Cs.fragmentSource ? "source:" + Cs.fragmentSource : "string" === typeof Cs.fragmentElement ? xs?.getElementById(Cs.fragmentElement) || Cs.fragmentElement : Cs.fragment || Cs;
      const qs = [void 0, void 0],
        fs = () => {
          if (qs[0] && qs[1]) {
            const [ks, hs] = qs;
            (0, Os.h)(ss), (0, Os.k)(ks, ss, ((ks, ps) => {
              zs && (zs._vertexSourceCodeBeforeMigration = ps), ts && (ks = ts("vertex", ks)), ss.isFragment = !0, (0, Os.k)(hs, ss, ((Ps, hs) => {
                zs && (zs._fragmentSourceCodeBeforeMigration = hs), ts && (Ps = ts("fragment", Ps));
                const ps = (0, Os.e)(ks, Ps, ss);
                ss = null;
                const xs = function(ss, Cs, ts, ks) {
                  if (ts) {
                    return {
                      vertexSourceCode: (1 === ks ? "//" : "") + "#define SHADER_NAME vertex:" + (ts.vertexElement || ts.vertex || ts.spectorName || ts) + "\n" + ss,
                      fragmentSourceCode: (1 === ks ? "//" : "") + "#define SHADER_NAME fragment:" + (ts.fragmentElement || ts.fragment || ts.spectorName || ts) + "\n" + Cs
                    }
                  }
                  return {
                    vertexSourceCode: ss,
                    fragmentSourceCode: Cs
                  }
                }(ps.vertexCode, ps.fragmentCode, Cs, Es);
                os?.(xs.vertexSourceCode, xs.fragmentSourceCode)
              }), Ps)
            }), Ps)
          }
        };
      Ds(hs, "Vertex", "", (ss => {
        zs && (zs._rawVertexSourceCode = ss), qs[0] = ss, fs()
      }), Es), Ds(ps, "Fragment", "Pixel", (ss => {
        zs && (zs._rawFragmentSourceCode = ss), qs[1] = ss, fs()
      }), Es)
    }

    function Ds(ss, Cs, ts, os, Ps, Os) {
      if ("undefined" !== typeof HTMLElement && ss instanceof HTMLElement) {
        return void os((0, ks.c)(ss))
      }
      if ("source:" === ss.substring(0, 7)) return void os(ss.substring(7));
      if ("base64:" === ss.substring(0, 7)) {
        return void os(window.atob(ss.substring(7)))
      }
      const hs = Es.e.GetShadersStore(Ps);
      if (hs[ss + Cs + "Shader"]) return void os(hs[ss + Cs + "Shader"]);
      if (ts && hs[ss + ts + "Shader"]) return void os(hs[ss + ts + "Shader"]);
      let ps;
      if (ps = "." === ss[0] || "/" === ss[0] || ss.indexOf("http") > -1 ? ss : Es.e.GetShadersRepository(Ps) + ss, !(Os = Os || zs.i)) throw new Error("loadFileInjection is not defined");
      Os(ps + "." + Cs.toLowerCase() + ".fx", os)
    }
    const qs = (ss, Cs, ts, ks) => {
      try {
        const Es = ss.context ? (0, os.A)(ss.context) : null;
        Es && (Es.disableParallelShaderCompile = ss.disableParallelCompilation);
        const Ps = ss.existingPipelineContext || Cs(ss.shaderProcessingContext);
        return Ps._name = ss.name, ss.name && Es && (Es.cachedPipelines[ss.name] = Ps), ts(Ps, ss.vertex, ss.fragment, !!ss.createAsRaw, "", "", ss.rebuildRebind, ss.defines, ss.transformFeedbackVaryings, "", (() => {
          ks(Ps, (() => {
            ss.onRenderingStateCompiled?.(Ps)
          }))
        })), Ps
      } catch (Es) {
        throw Ps.e.Error("Error compiling effect"), Es
      }
    }
  },
  43435: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => zs
    });
    var ks = ts(40199),
      os = ts(41872),
      Es = ts(43442),
      Ps = ts(43447),
      Os = ts(43478);
    class zs {
      static get ShadersRepository() {
        return Es.e.ShadersRepository
      }
      static set ShadersRepository(ss) {
        Es.e.ShadersRepository = ss
      }
      get gR() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new ks.e), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ss, Cs, ts) {
        let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Es = arguments.length > 4 ? arguments[4] : void 0,
          Os = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          hs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          ps = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          xs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Ds = arguments.length > 9 ? arguments[9] : void 0,
          qs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          fs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          Hs = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new ks.e, this.onErrorObservable = new ks.e, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = ss, this._key = qs;
        const Ts = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let Ms;
        if (Cs.attributes) {
          const ss = Cs;
          if (this._engine = ts, this._attributesNames = ss.attributes, this._uniformsNames = ss.uniformsNames.concat(ss.samplers), this._samplerList = ss.samplers.slice(), this.defines = ss.defines, this.onError = ss.onError, this.onCompiled = ss.onCompiled, this._fallbacks = ss.fallbacks, this._indexParameters = ss.indexParameters, this._transformFeedbackVaryings = ss.transformFeedbackVaryings || null, this._multiTarget = !!ss.multiTarget, this._shaderLanguage = ss.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!ss.disableParallelShaderCompilation, ss.uniformBuffersNames) {
            this._uniformBuffersNamesList = ss.uniformBuffersNames.slice();
            for (let Cs = 0; Cs < ss.uniformBuffersNames.length; Cs++) this._uniformBuffersNames[ss.uniformBuffersNames[Cs]] = Cs
          }
          this._processFinalCode = ss.processFinalCode ?? null, this._processCodeAfterIncludes = ss.processCodeAfterIncludes ?? void 0, Hs = ss.extraInitializationsAsync, Ms = ss.existingPipelineContext
        } else this._engine = Es, this.defines = null == Os ? "" : Os, this._uniformsNames = ts.concat(os), this._samplerList = os ? os.slice() : [], this._attributesNames = Cs, this._uniformBuffersNamesList = [], this._shaderLanguage = fs, this.onError = xs, this.onCompiled = ps, this._indexParameters = Ds, this._fallbacks = hs;
        "WEBGL2" === this._engine.shaderPlatformName && (Ms = (0, Ps.i)(Ts, this._engine._gl) ?? Ms), this._attributeLocationByName = {}, this.uniqueId = zs._UniqueIdSeed++, Ms ? (this._pipelineContext = Ms, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, Hs).catch((ss => {
          const Cs = ss?.message ?? String(ss),
            ts = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Cs}`);
          ss && "string" === typeof ss.stack && (ts.stack = `${ts.message}\nCaused by: ${ss.stack}`), this._processCompilationErrors(ts)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.gR || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ks = arguments.length > 3 ? arguments[3] : void 0;
        ks && await ks(), this._processingContext = ts || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const os = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: ss ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: Es.e.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: Es.e.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          hOs: this._engine.hOs,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, Ps.e)(os, this.name, this._processFinalCode, ((ss, ts) => {
          this._vertexSourceCode = ss, this._fragmentSourceCode = ts, this._prepareEffect(Cs)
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
        return !!this._engine.gR || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      zH() {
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
        this.isReady() ? ss(this) : (this.onCompileObservable.add((Cs => {
          ss(Cs)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(ss) {
        (0, Os.e)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (Cs => {
          this._processCompilationErrors(Cs, ss)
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
            hOs: this._engine.hOs,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(ss, Cs, ts, ks) {
        this._isReady = !1, this._vertexSourceCodeOverride = ss, this._fragmentSourceCodeOverride = Cs, this.onError = (ss, Cs) => {
          ks && ks(Cs)
        }, this.onCompiled = () => {
          const ss = this.zH().scenes;
          if (ss)
            for (let Cs = 0; Cs < ss.length; Cs++) ss[Cs].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(ts)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(ss) {
        if (this._pipelineContext = ss, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let Cs = 0; Cs < this._attributesNames.length; Cs++) {
            const ss = this._attributesNames[Cs];
            this._attributeLocationByName[ss] = this._attributes[Cs]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), zs.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = this._pipelineContext;
        this._isReady = !1;
        try {
          const ts = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            ks = ts ? null : this.defines,
            os = ts ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            Es = ts ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            Os = this._engine;
          this._pipelineContext = (0, Ps.g)({
            existingPipelineContext: ss ? Cs : null,
            vertex: os,
            fragment: Es,
            context: "WEBGL2" === Os.shaderPlatformName || "WEBGL1" === Os.shaderPlatformName ? Os._gl : void 0,
            rebuildRebind: (ss, Cs, ts, ks) => this._rebuildProgram(ss, Cs, ts, ks),
            defines: ks,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: ts,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: ts => {
              Cs && !ss && this._engine._deletePipelineContext(Cs), ts && this._onRenderingStateCompiled(ts)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(Cs)
        } catch (ts) {
          this._processCompilationErrors(ts, Cs)
        }
      }
      _getShaderCodeAndErrorLine(ss, Cs, ts) {
        const ks = ts ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let os = null;
        if (Cs && ss) {
          const Es = Cs.match(ks);
          if (Es && 2 === Es.length) {
            const Cs = parseInt(Es[1]),
              ks = ss.split("\n", -1);
            ks.length >= Cs && (os = `Offending line [${Cs}] in ${ts?"fragment":"vertex"} code: ${ks[Cs-1]}`)
          }
        }
        return [ss, os]
      }
      _processCompilationErrors(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof ss?.stack ? ss.stack : ss?.message ?? String(ss);
        const ts = this._attributesNames,
          ks = this._fallbacks;
        if (os.e.Error("Unable to compile effect:"), os.e.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), os.e.Error(`Attributes: ${ts.join(" ")}`), os.e.Error("Defines:\n" + this.defines), zs.LogShaderCodeOnCompilationError) {
          let ss, Cs = null,
            ts = null;
          this._pipelineContext?._getVertexShaderCode() && ([ss, Cs] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), ss && (os.e.Error("Vertex code:"), os.e.Error(ss))), this._pipelineContext?._getFragmentShaderCode() && ([ss, ts] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), ss && (os.e.Error("Fragment code:"), os.e.Error(ss))), Cs && os.e.Error(Cs), ts && os.e.Error(ts)
        }
        os.e.Error("Error: " + this._compilationError);
        const Es = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        Cs && (this._pipelineContext = Cs, this._isReady = !0, Es()), ks ? (this._pipelineContext = null, ks.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, os.e.Error("Trying next fallback."), this.defines = ks.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, Es(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, Cs || Es())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(ss, Cs) {
        this._engine._bindTexture(this._samplers[ss], Cs, ss)
      }
      setTexture(ss, Cs) {
        this._engine.setTexture(this._samplers[ss], this._uniforms[ss], Cs, ss)
      }
      setTextureArray(ss, Cs) {
        const ts = ss + "Ex";
        if (-1 === this._samplerList.indexOf(ts + "0")) {
          const ks = this._samplerList.indexOf(ss);
          for (let ss = 1; ss < Cs.length; ss++) {
            const Cs = ts + (ss - 1).toString();
            this._samplerList.splice(ks + ss, 0, Cs)
          }
          let os = 0;
          for (const ss of this._samplerList) this._samplers[ss] = os, os += 1
        }
        this._engine.setTextureArray(this._samplers[ss], this._uniforms[ss], Cs, ss)
      }
      bindUniformBuffer(ss, Cs) {
        const ts = this._uniformBuffersNames[Cs];
        void 0 === ts || zs._BaseCache[ts] === ss && this._engine._features.useUBOBindingCache || (zs._BaseCache[ts] = ss, this._engine.bindUniformBufferBase(ss, ts, Cs))
      }
      bindUniformBlock(ss, Cs) {
        this._engine.bindUniformBlock(this._pipelineContext, ss, Cs)
      }
      setInt(ss, Cs) {
        return this._pipelineContext.setInt(ss, Cs), this
      }
      setInt2(ss, Cs, ts) {
        return this._pipelineContext.setInt2(ss, Cs, ts), this
      }
      setInt3(ss, Cs, ts, ks) {
        return this._pipelineContext.setInt3(ss, Cs, ts, ks), this
      }
      setInt4(ss, Cs, ts, ks, os) {
        return this._pipelineContext.setInt4(ss, Cs, ts, ks, os), this
      }
      setIntArray(ss, Cs) {
        return this._pipelineContext.setIntArray(ss, Cs), this
      }
      setIntArray2(ss, Cs) {
        return this._pipelineContext.setIntArray2(ss, Cs), this
      }
      setIntArray3(ss, Cs) {
        return this._pipelineContext.setIntArray3(ss, Cs), this
      }
      setIntArray4(ss, Cs) {
        return this._pipelineContext.setIntArray4(ss, Cs), this
      }
      setUInt(ss, Cs) {
        return this._pipelineContext.setUInt(ss, Cs), this
      }
      setUInt2(ss, Cs, ts) {
        return this._pipelineContext.setUInt2(ss, Cs, ts), this
      }
      setUInt3(ss, Cs, ts, ks) {
        return this._pipelineContext.setUInt3(ss, Cs, ts, ks), this
      }
      setUInt4(ss, Cs, ts, ks, os) {
        return this._pipelineContext.setUInt4(ss, Cs, ts, ks, os), this
      }
      setUIntArray(ss, Cs) {
        return this._pipelineContext.setUIntArray(ss, Cs), this
      }
      setUIntArray2(ss, Cs) {
        return this._pipelineContext.setUIntArray2(ss, Cs), this
      }
      setUIntArray3(ss, Cs) {
        return this._pipelineContext.setUIntArray3(ss, Cs), this
      }
      setUIntArray4(ss, Cs) {
        return this._pipelineContext.setUIntArray4(ss, Cs), this
      }
      setFloatArray(ss, Cs) {
        return this._pipelineContext.setArray(ss, Cs), this
      }
      setFloatArray2(ss, Cs) {
        return this._pipelineContext.setArray2(ss, Cs), this
      }
      setFloatArray3(ss, Cs) {
        return this._pipelineContext.setArray3(ss, Cs), this
      }
      setFloatArray4(ss, Cs) {
        return this._pipelineContext.setArray4(ss, Cs), this
      }
      setArray(ss, Cs) {
        return this._pipelineContext.setArray(ss, Cs), this
      }
      setArray2(ss, Cs) {
        return this._pipelineContext.setArray2(ss, Cs), this
      }
      setArray3(ss, Cs) {
        return this._pipelineContext.setArray3(ss, Cs), this
      }
      setArray4(ss, Cs) {
        return this._pipelineContext.setArray4(ss, Cs), this
      }
      setMatrices(ss, Cs) {
        return this._pipelineContext.setMatrices(ss, Cs), this
      }
      setMatrix(ss, Cs) {
        return this._pipelineContext.setMatrix(ss, Cs), this
      }
      setMatrix3x3(ss, Cs) {
        return this._pipelineContext.setMatrix3x3(ss, Cs), this
      }
      setMatrix2x2(ss, Cs) {
        return this._pipelineContext.setMatrix2x2(ss, Cs), this
      }
      setFloat(ss, Cs) {
        return this._pipelineContext.setFloat(ss, Cs), this
      }
      setBool(ss, Cs) {
        return this._pipelineContext.setInt(ss, Cs ? 1 : 0), this
      }
      setVector2(ss, Cs) {
        return this._pipelineContext.setVector2(ss, Cs), this
      }
      setFloat2(ss, Cs, ts) {
        return this._pipelineContext.setFloat2(ss, Cs, ts), this
      }
      setVector3(ss, Cs) {
        return this._pipelineContext.setVector3(ss, Cs), this
      }
      setFloat3(ss, Cs, ts, ks) {
        return this._pipelineContext.setFloat3(ss, Cs, ts, ks), this
      }
      setVector4(ss, Cs) {
        return this._pipelineContext.setVector4(ss, Cs), this
      }
      setQuaternion(ss, Cs) {
        return this._pipelineContext.setQuaternion(ss, Cs), this
      }
      setFloat4(ss, Cs, ts, ks, os) {
        return this._pipelineContext.setFloat4(ss, Cs, ts, ks, os), this
      }
      setColor3(ss, Cs) {
        return this._pipelineContext.setColor3(ss, Cs), this
      }
      setColor4(ss, Cs, ts) {
        return this._pipelineContext.setColor4(ss, Cs, ts), this
      }
      setDirectColor4(ss, Cs) {
        return this._pipelineContext.setDirectColor4(ss, Cs), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (zs.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Ps.j)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        Cs && (Es.e.GetShadersStore(ks)[`${ss}PixelShader`] = Cs), ts && (Es.e.GetShadersStore(ks)[`${ss}VertexShader`] = ts)
      }
      static ResetCache() {
        zs._BaseCache = {}
      }
    }
    zs.LogShaderCodeOnCompilationError = !0, zs.PersistentMode = !1, zs.AutomaticallyClearCodeCache = !1, zs._UniqueIdSeed = 0, zs._BaseCache = {}, zs.ShadersStore = Es.e.ShadersStore, zs.IncludesShadersStore = Es.e.IncludesShadersStore
  },
  43726: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ps,
      d: () => ns,
      g: () => us
    });
    var ks = ts(43435),
      os = ts(40170),
      Es = ts(40213),
      Ps = ts(43710);
    const Os = new os.b,
      zs = new os.b,
      hs = new os.b,
      ps = {
        JY: () => {},
        eyeAtCamera: !0
      };

    function xs(ss, Cs, ts) {
      const ks = ts.xOs(),
        os = Cs.xOs();
      for (let Es = 0; Es < 16; Es++) ks[Es] = os[Es];
      return ks[12] -= ss.x, ks[13] -= ss.y, ks[14] -= ss.z, ts.markAsUpdated(), ts
    }

    function Ds(ss, Cs, ts) {
      return (0, Es.h)(Cs, zs), xs(ss, zs, hs), (0, Es.h)(hs, ts), ts
    }

    function qs(ss, Cs, ts) {
      if (!ps.eyeAtCamera) return Ds(ss, Cs, ts);
      const ks = ts.xOs(),
        os = Cs.xOs();
      for (let Es = 0; Es < 16; Es++) ks[Es] = os[Es];
      return ks[12] = 0, ks[13] = 0, ks[14] = 0, ts.markAsUpdated(), ts
    }

    function fs(ss, Cs, ts, ks) {
      return (0, Es.q)(qs(ss, Cs, ks), ts, ks), ks
    }

    function Hs(ss, Cs, ts, ks) {
      return (0, Es.h)(ts, zs), (0, Es.q)(Cs, zs, hs), xs(ss, hs, zs), qs(ss, ts, hs), (0, Es.q)(zs, hs, ks), ks
    }

    function Ts(ss, Cs, ts, ks, os, Ps) {
      return (0, Es.h)(ts, zs), (0, Es.q)(Cs, zs, hs), xs(ss, hs, zs), fs(ss, ks, os, hs), (0, Es.q)(zs, hs, Ps), Ps
    }

    function Ms(ss, Cs) {
      const ts = ps.JY();
      if (!ts || Os === Cs) return Cs;
      Os.updateFlag = Cs.updateFlag;
      const ks = ts.floatingOriginOffset;
      switch (ss) {
        case "world":
          return xs(ks, Cs, Os);
        case "view":
          return qs(ks, Cs, Os);
        case "worldView":
          return Hs(ks, Cs, ts.getViewMatrix(), Os);
        case "viewProjection":
          return fs(ks, ts.getViewMatrix(), ts.getProjectionMatrix(), Os);
        case "worldViewProjection":
          return Ts(ks, Cs, ts.getTransformMatrix(), ts.getViewMatrix(), ts.getProjectionMatrix(), Os);
        default:
          if (ss.startsWith("u_")) {
            const os = ss.toLowerCase();
            if (os.startsWith("u_worldviewprojection")) return Ts(ks, Cs, ts.getTransformMatrix(), ts.getViewMatrix(), ts.getProjectionMatrix(), Os);
            if (os.startsWith("u_viewprojection")) return fs(ks, ts.getViewMatrix(), ts.getProjectionMatrix(), Os);
            if (os.startsWith("u_worldview")) return Hs(ks, Cs, ts.getViewMatrix(), Os);
            if (os.startsWith("u_world")) return xs(ks, Cs, Os);
            if (os.startsWith("u_view")) return qs(ks, Cs, Os)
          }
          return Cs
      }
    }
    const ws = Ps.e,
      Xs = ks.d,
      As = ws.prototype._updateMatrixForUniform,
      Ss = ks.d.prototype.setMatrix;

    function us() {
      ks.d.prototype.setMatrix = Ss, Xs._setMatrixOverride = void 0, ws.prototype._updateMatrixForUniform = As, ws.prototype._updateMatrixForUniformOverride = void 0
    }

    function ns() {
      Xs.prototype._setMatrixOverride = Ss, Xs.prototype.setMatrix = function(ss, Cs) {
        return this._setMatrixOverride(ss, Ms(ss, Cs)), this
      }, ws.prototype._updateMatrixForUniformOverride = As, ws.prototype._updateMatrixForUniform = function(ss, Cs) {
        this._updateMatrixForUniformOverride(ss, Ms(ss, Cs))
      }
    }
  },
  43707: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => os
    });
    var ks = ts(43704);

    function os(ss, Cs) {
      Cs.WHITEBALANCE && ss.push("whiteBalanceMatrix"), Cs.EXPOSURE && ss.push("exposureLinear"), Cs.CONTRAST && ss.push("contrast"), Cs.COLORGRADING && ss.push("colorTransformSettings"), (Cs.VIGNETTE || Cs.DITHER) && ss.push("vInverseScreenSize"), Cs.VIGNETTE && (ss.push("vignetteSettings1"), ss.push("vignetteSettings2")), Cs.COLORCURVES && (0, ks.c)(ss), Cs.DITHER && ss.push("ditherIntensity")
    }

    function Es(ss, Cs) {
      Cs.COLORGRADING && ss.push("txColorTransform")
    }
  },
  43697: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => as,
      i: () => bs
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(40199),
      Ps = ts(40282),
      Os = ts(40206),
      zs = ts(40170);
    const hs = [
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
      ps = 1e6 / hs[hs.length - 1][0],
      xs = 150;

    function Ds(ss, Cs) {
      const ts = Number.isNaN(ss) ? ps : Math.max(ss, ps),
        ks = (0, Os.Clamp)(1e6 / ts, hs[0][0], hs[hs.length - 1][0]);
      let os = 0,
        Es = hs.length - 1;
      for (; Es - os > 1;) {
        const ss = os + Es >> 1;
        hs[ss][0] <= ks ? os = ss : Es = ss
      }
      const Ps = os,
        [Ds, qs, fs, Hs] = hs[Ps],
        [Ts, Ms, ws, Xs] = hs[Ps + 1],
        As = (ks - Ds) / (Ts - Ds),
        Ss = zs.n.Lerp(new zs.n(qs, fs), new zs.n(Ms, ws), As),
        us = zs.n.Normalize(new zs.n(1, Hs)),
        ns = zs.n.Normalize(new zs.n(1, Xs)),
        vs = zs.n.Normalize(zs.n.Lerp(us, ns, As)),
        ls = (0, Os.Clamp)(Cs, -150, xs);
      Ss.Sps(vs.scale(ls / 3e3));
      const Vs = 2 * Ss.x - 8 * Ss.y + 4,
        Gs = 3 * Ss.x / Vs,
        as = 2 * Ss.y / Vs;
      return new zs.r(Gs / as, 1, (1 - Gs - as) / as)
    }
    const qs = zs.b.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      fs = zs.b.Invert(qs);

    function Hs(ss, Cs) {
      const ts = Cs > 0 ? ss / Cs : 10;
      return (0, Os.Clamp)(ts, .1, 10)
    }

    function Ts(ss, Cs) {
      const ts = zs.r.TransformNormal(ss, qs),
        ks = zs.r.TransformNormal(Cs, qs),
        os = zs.b.FromArray([Hs(ks.x, ts.x), 0, 0, 0, 0, Hs(ks.y, ts.y), 0, 0, 0, 0, Hs(ks.z, ts.z), 0, 0, 0, 0, 1]);
      return qs.multiply(os).multiply(fs)
    }
    const Ms = new zs.r(.95047, 1, 1.08883),
      ws = zs.b.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Ts(Ms, Ds(6500, 0))),
      Xs = zs.b.Invert(ws),
      As = zs.r.TransformNormal(new zs.r(1, 1, 1), ws);
    var Ss = ts(43608),
      us = ts(43704);
    let ns = (() => {
      var ss;
      let Cs, ts, Es, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts = [],
        Ms = [],
        ws = [],
        Xs = [],
        As = [],
        ns = [],
        vs = [],
        ls = [],
        Vs = [],
        Gs = [],
        as = [],
        Fs = [],
        Bs = [],
        bs = [],
        cs = [],
        Ks = [],
        Rs = [],
        Ls = [],
        gs = [],
        Us = [],
        ys = [],
        Ws = [],
        is = [],
        rs = [];
      return ss = class {
        constructor() {
          this._dirty = !0, this._tempColor = new Ps.f(0, 0, 0, 0), this._globalCurve = new Ps.f(0, 0, 0, 0), this._highlightsCurve = new Ps.f(0, 0, 0, 0), this._midtonesCurve = new Ps.f(0, 0, 0, 0), this._shadowsCurve = new Ps.f(0, 0, 0, 0), this._positiveCurve = new Ps.f(0, 0, 0, 0), this._negativeCurve = new Ps.f(0, 0, 0, 0), this._globalHue = (0, ks.k)(this, Ts, 30), this._globalDensity = ((0, ks.k)(this, Ms), (0, ks.k)(this, ws, 0)), this._globalSaturation = ((0, ks.k)(this, Xs), (0, ks.k)(this, As, 0)), this._globalExposure = ((0, ks.k)(this, ns), (0, ks.k)(this, vs, 0)), this._highlightsHue = ((0, ks.k)(this, ls), (0, ks.k)(this, Vs, 30)), this._highlightsDensity = ((0, ks.k)(this, Gs), (0, ks.k)(this, as, 0)), this._highlightsSaturation = ((0, ks.k)(this, Fs), (0, ks.k)(this, Bs, 0)), this._highlightsExposure = ((0, ks.k)(this, bs), (0, ks.k)(this, cs, 0)), this._midtonesHue = ((0, ks.k)(this, Ks), (0, ks.k)(this, Rs, 30)), this._midtonesDensity = ((0, ks.k)(this, Ls), (0, ks.k)(this, gs, 0)), this._midtonesSaturation = ((0, ks.k)(this, Us), (0, ks.k)(this, ys, 0)), this._midtonesExposure = ((0, ks.k)(this, Ws), (0, ks.k)(this, is, 0)), this._shadowsHue = ((0, ks.k)(this, rs), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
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
        _getColorGradingDataToRef(Cs, ts, ks, os, Es) {
          null != Cs && (Cs = ss._Clamp(Cs, 0, 360), ts = ss._Clamp(ts, -100, 100), ks = ss._Clamp(ks, -100, 100), os = ss._Clamp(os, -100, 100), ts = ss._ApplyColorGradingSliderNonlinear(ts), ts *= .5, os = ss._ApplyColorGradingSliderNonlinear(os), ts < 0 && (ts *= -1, Cs = (Cs + 180) % 360), ss._FromHSBToRef(Cs, ts, 50 + .25 * os, Es), Es.scaleToRef(2, Es), Es.a = 1 + .01 * ks)
        }
        static _ApplyColorGradingSliderNonlinear(ss) {
          ss /= 100;
          let Cs = Math.abs(ss);
          return Cs = Math.pow(Cs, 2), ss < 0 && (Cs *= -1), Cs *= 100, Cs
        }
        static _FromHSBToRef(Cs, ts, ks, os) {
          let Es = ss._Clamp(Cs, 0, 360);
          const Ps = ss._Clamp(ts / 100, 0, 1),
            Os = ss._Clamp(ks / 100, 0, 1);
          if (0 === Ps) os.r = Os, os.g = Os, os.b = Os;
          else {
            Es /= 60;
            const ss = Math.floor(Es),
              Cs = Es - ss,
              ts = Os * (1 - Ps),
              ks = Os * (1 - Ps * Cs),
              zs = Os * (1 - Ps * (1 - Cs));
            switch (ss) {
              case 0:
                os.r = Os, os.g = zs, os.b = ts;
                break;
              case 1:
                os.r = ks, os.g = Os, os.b = ts;
                break;
              case 2:
                os.r = ts, os.g = Os, os.b = zs;
                break;
              case 3:
                os.r = ts, os.g = ks, os.b = Os;
                break;
              case 4:
                os.r = zs, os.g = ts, os.b = Os;
                break;
              default:
                os.r = Os, os.g = ts, os.b = ks
            }
          }
          os.a = 1
        }
        static _Clamp(ss, Cs, ts) {
          return Math.min(Math.max(ss, Cs), ts)
        }
        clone() {
          return Ss.c.Clone((() => new ss), this)
        }
        serialize() {
          return Ss.c.Serialize(this)
        }
        _bind(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), ss && (ss.setFloat4(Cs, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), ss.setFloat4(ts, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), ss.setFloat4(ks, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const Ps = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [(0, os.C)()], ts = [(0, os.C)()], Es = [(0, os.C)()], Os = [(0, os.C)()], zs = [(0, os.C)()], hs = [(0, os.C)()], ps = [(0, os.C)()], xs = [(0, os.C)()], Ds = [(0, os.C)()], qs = [(0, os.C)()], fs = [(0, os.C)()], Hs = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalHue" in ss,
            get: ss => ss._globalHue,
            set: (ss, Cs) => {
              ss._globalHue = Cs
            }
          },
          metadata: Ps
        }, Ts, Ms), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalDensity" in ss,
            get: ss => ss._globalDensity,
            set: (ss, Cs) => {
              ss._globalDensity = Cs
            }
          },
          metadata: Ps
        }, ws, Xs), (0, ks.h)(null, null, Es, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalSaturation" in ss,
            get: ss => ss._globalSaturation,
            set: (ss, Cs) => {
              ss._globalSaturation = Cs
            }
          },
          metadata: Ps
        }, As, ns), (0, ks.h)(null, null, Os, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalExposure" in ss,
            get: ss => ss._globalExposure,
            set: (ss, Cs) => {
              ss._globalExposure = Cs
            }
          },
          metadata: Ps
        }, vs, ls), (0, ks.h)(null, null, zs, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsHue" in ss,
            get: ss => ss._highlightsHue,
            set: (ss, Cs) => {
              ss._highlightsHue = Cs
            }
          },
          metadata: Ps
        }, Vs, Gs), (0, ks.h)(null, null, hs, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsDensity" in ss,
            get: ss => ss._highlightsDensity,
            set: (ss, Cs) => {
              ss._highlightsDensity = Cs
            }
          },
          metadata: Ps
        }, as, Fs), (0, ks.h)(null, null, ps, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsSaturation" in ss,
            get: ss => ss._highlightsSaturation,
            set: (ss, Cs) => {
              ss._highlightsSaturation = Cs
            }
          },
          metadata: Ps
        }, Bs, bs), (0, ks.h)(null, null, xs, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsExposure" in ss,
            get: ss => ss._highlightsExposure,
            set: (ss, Cs) => {
              ss._highlightsExposure = Cs
            }
          },
          metadata: Ps
        }, cs, Ks), (0, ks.h)(null, null, Ds, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesHue" in ss,
            get: ss => ss._midtonesHue,
            set: (ss, Cs) => {
              ss._midtonesHue = Cs
            }
          },
          metadata: Ps
        }, Rs, Ls), (0, ks.h)(null, null, qs, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesDensity" in ss,
            get: ss => ss._midtonesDensity,
            set: (ss, Cs) => {
              ss._midtonesDensity = Cs
            }
          },
          metadata: Ps
        }, gs, Us), (0, ks.h)(null, null, fs, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesSaturation" in ss,
            get: ss => ss._midtonesSaturation,
            set: (ss, Cs) => {
              ss._midtonesSaturation = Cs
            }
          },
          metadata: Ps
        }, ys, Ws), (0, ks.h)(null, null, Hs, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesExposure" in ss,
            get: ss => ss._midtonesExposure,
            set: (ss, Cs) => {
              ss._midtonesExposure = Cs
            }
          },
          metadata: Ps
        }, is, rs), Ps && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ps
        })
      })(), ss.PrepareUniforms = us.c, ss
    })();

    function vs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      ss._bind(Cs, ts, ks, os)
    }
    var ls = ts(43524),
      Vs = ts(43707),
      Gs = ts(40220);
    let as = (() => {
        var ss;
        let Cs, ts, hs, qs, fs, Hs, Ms, us, Gs, as, Fs, Bs, bs, cs, Ks, Rs, Ls, gs, Us, ys, Ws, is, rs, Zs, Qs, Is, Ys, ds, es = [],
          Ns = [],
          ms = [],
          sC = [],
          CC = [],
          tC = [],
          kC = [],
          oC = [],
          EC = [],
          PC = [],
          OC = [],
          zC = [],
          hC = [],
          pC = [],
          xC = [],
          DC = [],
          qC = [],
          fC = [],
          HC = [],
          TC = [],
          MC = [],
          wC = [],
          XC = [],
          AC = [],
          SC = [],
          uC = [],
          nC = [],
          vC = [],
          lC = [],
          VC = [],
          GC = [],
          aC = [],
          FC = [],
          BC = [],
          bC = [],
          cC = [],
          KC = [],
          RC = [],
          LC = [],
          gC = [],
          UC = [],
          yC = [],
          WC = [],
          iC = [],
          rC = [],
          ZC = [],
          QC = [],
          JC = [],
          IC = [],
          YC = [],
          dC = [],
          eC = [],
          NC = [],
          mC = [],
          jC = [],
          st = [];
        return ss = class {
          constructor() {
            this.colorCurves = (0, ks.k)(this, es, new ns), this._colorCurvesEnabled = ((0, ks.k)(this, Ns), (0, ks.k)(this, ms, !1)), this._colorGradingTexture = ((0, ks.k)(this, sC), (0, ks.k)(this, CC, void 0)), this._colorGradingEnabled = ((0, ks.k)(this, tC), (0, ks.k)(this, kC, !1)), this._colorGradingWithGreenDepth = ((0, ks.k)(this, oC), (0, ks.k)(this, EC, !0)), this._colorGradingBGR = ((0, ks.k)(this, PC), (0, ks.k)(this, OC, !0)), this._exposure = ((0, ks.k)(this, zC), (0, ks.k)(this, hC, 1)), this._toneMappingEnabled = ((0, ks.k)(this, pC), (0, ks.k)(this, xC, !1)), this._toneMappingType = ((0, ks.k)(this, DC), (0, ks.k)(this, qC, ss.TONEMAPPING_STANDARD)), this._contrast = ((0, ks.k)(this, fC), (0, ks.k)(this, HC, 1)), this._whiteBalanceEnabled = ((0, ks.k)(this, TC), (0, ks.k)(this, MC, !1)), this._temperature = ((0, ks.k)(this, wC), (0, ks.k)(this, XC, 6500)), this._tint = ((0, ks.k)(this, AC), (0, ks.k)(this, SC, 0)), this._whiteBalanceMatrix = ((0, ks.k)(this, uC), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, ks.k)(this, nC, 0), this.vignetteCenterX = ((0, ks.k)(this, vC), (0, ks.k)(this, lC, 0)), this.vignetteCenterY = ((0, ks.k)(this, VC), (0, ks.k)(this, GC, 0)), this.vignetteWeight = ((0, ks.k)(this, aC), (0, ks.k)(this, FC, 1.5)), this.vignetteColor = ((0, ks.k)(this, BC), (0, ks.k)(this, bC, new Ps.f(0, 0, 0, 0))), this.vignetteCameraFov = ((0, ks.k)(this, cC), (0, ks.k)(this, KC, .5)), this._vignetteBlendMode = ((0, ks.k)(this, RC), (0, ks.k)(this, LC, ss.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, ks.k)(this, gC), (0, ks.k)(this, UC, !1)), this._ditheringEnabled = ((0, ks.k)(this, yC), (0, ks.k)(this, WC, !1)), this._ditheringIntensity = ((0, ks.k)(this, iC), (0, ks.k)(this, rC, 1 / 255)), this._skipFinalColorClamp = ((0, ks.k)(this, ZC), (0, ks.k)(this, QC, !1)), this._applyByPostProcess = ((0, ks.k)(this, JC), (0, ks.k)(this, IC, !1)), this._isEnabled = ((0, ks.k)(this, YC), (0, ks.k)(this, dC, !0)), this.outputTextureWidth = ((0, ks.k)(this, eC), (0, ks.k)(this, NC, 0)), this.outputTextureHeight = ((0, ks.k)(this, mC), (0, ks.k)(this, jC, 0)), this.onUpdateParameters = ((0, ks.k)(this, st), new Es.e)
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
            ss = Number.isNaN(ss) ? ps : Math.max(ss, ps), this._temperature !== ss && (this._temperature = ss, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(ss) {
            ss = (0, Os.Clamp)(ss, -150, xs), this._tint !== ss && (this._tint = ss, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(ss, Cs) {
              const ts = Ts(Ds(ss, Cs), As),
                ks = ws.multiply(ts).multiply(Xs);
              return zs.b.GetAsMatrix3x3(ks)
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
          prepareDefines(Cs) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return Cs.WHITEBALANCE = !1, Cs.VIGNETTE = !1, Cs.TONEMAPPING = 0, Cs.CONTRAST = !1, Cs.EXPOSURE = !1, Cs.COLORCURVES = !1, Cs.COLORGRADING = !1, Cs.COLORGRADING3D = !1, Cs.DITHER = !1, Cs.IMAGEPROCESSING = !1, Cs.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(Cs.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (Cs.WHITEBALANCE = this._whiteBalanceEnabled, Cs.VIGNETTE = this.vignetteEnabled, Cs.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === ss._VIGNETTEMODE_MULTIPLY, Cs.VIGNETTEBLENDMODEOPAQUE = !Cs.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case ss.TONEMAPPING_KHR_PBR_NEUTRAL:
                Cs.TONEMAPPING = 3;
                break;
              case ss.TONEMAPPING_ACES:
                Cs.TONEMAPPING = 2;
                break;
              default:
                Cs.TONEMAPPING = 1
            } else Cs.TONEMAPPING = 0;
            Cs.CONTRAST = 1 !== this.contrast, Cs.EXPOSURE = 1 !== this.exposure, Cs.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, Cs.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, Cs.COLORGRADING ? Cs.COLORGRADING3D = this.colorGradingTexture.is3D : Cs.COLORGRADING3D = !1, Cs.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, Cs.SAMPLER3DBGRMAP = this.colorGradingBGR, Cs.DITHER = this._ditheringEnabled, Cs.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, Cs.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, Cs.IMAGEPROCESSING = Cs.WHITEBALANCE || Cs.VIGNETTE || !!Cs.TONEMAPPING || Cs.CONTRAST || Cs.EXPOSURE || Cs.COLORCURVES || Cs.COLORGRADING || Cs.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(ss, Cs) {
            if (this._whiteBalanceEnabled && ss.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && vs(this.colorCurves, ss), this._vignetteEnabled || this._ditheringEnabled) {
              const ts = 1 / (this.outputTextureWidth || ss.zH().getRenderWidth()),
                ks = 1 / (this.outputTextureHeight || ss.zH().getRenderHeight());
              if (ss.setFloat2("vInverseScreenSize", ts, ks), this._ditheringEnabled && ss.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const os = null != Cs ? Cs : ks / ts;
                let Es = Math.tan(.5 * this.vignetteCameraFov),
                  Ps = Es * os;
                const Os = Math.sqrt(Ps * Es);
                Ps = (0, ls.i)(Ps, Os, this.vignetteStretch), Es = (0, ls.i)(Es, Os, this.vignetteStretch), ss.setFloat4("vignetteSettings1", Ps, Es, -Ps * this.vignetteCenterX, -Es * this.vignetteCenterY);
                const zs = -2 * this.vignetteWeight;
                ss.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, zs)
              }
            }
            if (ss.setFloat("exposureLinear", this.exposure), ss.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              ss.setTexture("txColorTransform", this.colorGradingTexture);
              const Cs = this.colorGradingTexture.getSize().height;
              ss.setFloat4("colorTransformSettings", (Cs - 1) / Cs, .5 / Cs, Cs, this.colorGradingTexture.level)
            }
          }
          clone() {
            return Ss.c.Clone((() => new ss), this)
          }
          serialize() {
            return Ss.c.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Cs = [(0, os.e)()], ts = [(0, os.C)()], hs = [(0, os.t)("colorGradingTexture")], qs = [(0, os.C)()], fs = [(0, os.C)()], Hs = [(0, os.C)()], Ms = [(0, os.C)()], us = [(0, os.C)()], Gs = [(0, os.C)()], as = [(0, os.C)()], Fs = [(0, os.C)()], Bs = [(0, os.C)()], bs = [(0, os.C)()], cs = [(0, os.C)()], Ks = [(0, os.C)()], Rs = [(0, os.C)()], Ls = [(0, os.C)()], gs = [(0, os.g)()], Us = [(0, os.C)()], ys = [(0, os.C)()], Ws = [(0, os.C)()], is = [(0, os.C)()], rs = [(0, os.C)()], Zs = [(0, os.C)()], Qs = [(0, os.C)()], Is = [(0, os.C)()], Ys = [(0, os.C)()], ds = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: ss => "colorCurves" in ss,
              get: ss => ss.colorCurves,
              set: (ss, Cs) => {
                ss.colorCurves = Cs
              }
            },
            metadata: Es
          }, es, Ns), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorCurvesEnabled" in ss,
              get: ss => ss._colorCurvesEnabled,
              set: (ss, Cs) => {
                ss._colorCurvesEnabled = Cs
              }
            },
            metadata: Es
          }, ms, sC), (0, ks.h)(null, null, hs, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingTexture" in ss,
              get: ss => ss._colorGradingTexture,
              set: (ss, Cs) => {
                ss._colorGradingTexture = Cs
              }
            },
            metadata: Es
          }, CC, tC), (0, ks.h)(null, null, qs, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingEnabled" in ss,
              get: ss => ss._colorGradingEnabled,
              set: (ss, Cs) => {
                ss._colorGradingEnabled = Cs
              }
            },
            metadata: Es
          }, kC, oC), (0, ks.h)(null, null, fs, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingWithGreenDepth" in ss,
              get: ss => ss._colorGradingWithGreenDepth,
              set: (ss, Cs) => {
                ss._colorGradingWithGreenDepth = Cs
              }
            },
            metadata: Es
          }, EC, PC), (0, ks.h)(null, null, Hs, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingBGR" in ss,
              get: ss => ss._colorGradingBGR,
              set: (ss, Cs) => {
                ss._colorGradingBGR = Cs
              }
            },
            metadata: Es
          }, OC, zC), (0, ks.h)(null, null, Ms, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: ss => "_exposure" in ss,
              get: ss => ss._exposure,
              set: (ss, Cs) => {
                ss._exposure = Cs
              }
            },
            metadata: Es
          }, hC, pC), (0, ks.h)(null, null, us, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_toneMappingEnabled" in ss,
              get: ss => ss._toneMappingEnabled,
              set: (ss, Cs) => {
                ss._toneMappingEnabled = Cs
              }
            },
            metadata: Es
          }, xC, DC), (0, ks.h)(null, null, Gs, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: ss => "_toneMappingType" in ss,
              get: ss => ss._toneMappingType,
              set: (ss, Cs) => {
                ss._toneMappingType = Cs
              }
            },
            metadata: Es
          }, qC, fC), (0, ks.h)(null, null, as, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: ss => "_contrast" in ss,
              get: ss => ss._contrast,
              set: (ss, Cs) => {
                ss._contrast = Cs
              }
            },
            metadata: Es
          }, HC, TC), (0, ks.h)(null, null, Fs, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_whiteBalanceEnabled" in ss,
              get: ss => ss._whiteBalanceEnabled,
              set: (ss, Cs) => {
                ss._whiteBalanceEnabled = Cs
              }
            },
            metadata: Es
          }, MC, wC), (0, ks.h)(null, null, Bs, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: ss => "_temperature" in ss,
              get: ss => ss._temperature,
              set: (ss, Cs) => {
                ss._temperature = Cs
              }
            },
            metadata: Es
          }, XC, AC), (0, ks.h)(null, null, bs, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: ss => "_tint" in ss,
              get: ss => ss._tint,
              set: (ss, Cs) => {
                ss._tint = Cs
              }
            },
            metadata: Es
          }, SC, uC), (0, ks.h)(null, null, cs, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteStretch" in ss,
              get: ss => ss.vignetteStretch,
              set: (ss, Cs) => {
                ss.vignetteStretch = Cs
              }
            },
            metadata: Es
          }, nC, vC), (0, ks.h)(null, null, Ks, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCenterX" in ss,
              get: ss => ss.vignetteCenterX,
              set: (ss, Cs) => {
                ss.vignetteCenterX = Cs
              }
            },
            metadata: Es
          }, lC, VC), (0, ks.h)(null, null, Rs, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCenterY" in ss,
              get: ss => ss.vignetteCenterY,
              set: (ss, Cs) => {
                ss.vignetteCenterY = Cs
              }
            },
            metadata: Es
          }, GC, aC), (0, ks.h)(null, null, Ls, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteWeight" in ss,
              get: ss => ss.vignetteWeight,
              set: (ss, Cs) => {
                ss.vignetteWeight = Cs
              }
            },
            metadata: Es
          }, FC, BC), (0, ks.h)(null, null, gs, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteColor" in ss,
              get: ss => ss.vignetteColor,
              set: (ss, Cs) => {
                ss.vignetteColor = Cs
              }
            },
            metadata: Es
          }, bC, cC), (0, ks.h)(null, null, Us, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCameraFov" in ss,
              get: ss => ss.vignetteCameraFov,
              set: (ss, Cs) => {
                ss.vignetteCameraFov = Cs
              }
            },
            metadata: Es
          }, KC, RC), (0, ks.h)(null, null, ys, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "_vignetteBlendMode" in ss,
              get: ss => ss._vignetteBlendMode,
              set: (ss, Cs) => {
                ss._vignetteBlendMode = Cs
              }
            },
            metadata: Es
          }, LC, gC), (0, ks.h)(null, null, Ws, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_vignetteEnabled" in ss,
              get: ss => ss._vignetteEnabled,
              set: (ss, Cs) => {
                ss._vignetteEnabled = Cs
              }
            },
            metadata: Es
          }, UC, yC), (0, ks.h)(null, null, is, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ditheringEnabled" in ss,
              get: ss => ss._ditheringEnabled,
              set: (ss, Cs) => {
                ss._ditheringEnabled = Cs
              }
            },
            metadata: Es
          }, WC, iC), (0, ks.h)(null, null, rs, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ditheringIntensity" in ss,
              get: ss => ss._ditheringIntensity,
              set: (ss, Cs) => {
                ss._ditheringIntensity = Cs
              }
            },
            metadata: Es
          }, rC, ZC), (0, ks.h)(null, null, Zs, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: ss => "_skipFinalColorClamp" in ss,
              get: ss => ss._skipFinalColorClamp,
              set: (ss, Cs) => {
                ss._skipFinalColorClamp = Cs
              }
            },
            metadata: Es
          }, QC, JC), (0, ks.h)(null, null, Qs, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: ss => "_applyByPostProcess" in ss,
              get: ss => ss._applyByPostProcess,
              set: (ss, Cs) => {
                ss._applyByPostProcess = Cs
              }
            },
            metadata: Es
          }, IC, YC), (0, ks.h)(null, null, Is, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_isEnabled" in ss,
              get: ss => ss._isEnabled,
              set: (ss, Cs) => {
                ss._isEnabled = Cs
              }
            },
            metadata: Es
          }, dC, eC), (0, ks.h)(null, null, Ys, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: ss => "outputTextureWidth" in ss,
              get: ss => ss.outputTextureWidth,
              set: (ss, Cs) => {
                ss.outputTextureWidth = Cs
              }
            },
            metadata: Es
          }, NC, mC), (0, ks.h)(null, null, ds, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "outputTextureHeight" in ss,
              get: ss => ss.outputTextureHeight,
              set: (ss, Cs) => {
                ss.outputTextureHeight = Cs
              }
            },
            metadata: Es
          }, jC, st), Es && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Es
          })
        })(), ss.TONEMAPPING_STANDARD = 0, ss.TONEMAPPING_ACES = 1, ss.TONEMAPPING_KHR_PBR_NEUTRAL = 2, ss.PrepareUniforms = Vs.g, ss.PrepareSamplers = Vs.d, ss._VIGNETTEMODE_MULTIPLY = 0, ss._VIGNETTEMODE_OPAQUE = 1, ss
      })(),
      Fs = !1;

    function Bs(ss) {
      const Cs = Ss.c.Parse((() => new as), ss, null, null);
      return void 0 !== ss.vignetteCentreX && (Cs.vignetteCenterX = ss.vignetteCentreX), void 0 !== ss.vignetteCentreY && (Cs.vignetteCenterY = ss.vignetteCentreY), Cs
    }

    function bs() {
      Fs || (Fs = !0, as.Parse = Bs, Ss.c._ImageProcessingConfigurationParser = Bs, (0, Gs.g)("BABYLON.ImageProcessingConfiguration", as))
    }
  },
  43710: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es
    });
    var ks = ts(41872),
      os = ts(43686);
    class Es {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 ? arguments[3] : void 0,
          os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Es = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = ss, this._noUBO = !ss.supportsUniformBuffers || os, this._dynamic = ts, this._name = ks ?? "no-name", this._data = Cs || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === Es && this._engine._features.trackUbosInFrame || !0 === Es) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.Hks = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.Hks = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
        let Cs;
        if (Cs = ss <= 2 ? ss : 4, this._uniformLocationPointer % Cs !== 0) {
          const ss = this._uniformLocationPointer;
          this._uniformLocationPointer += Cs - this._uniformLocationPointer % Cs;
          const ts = this._uniformLocationPointer - ss;
          for (let Cs = 0; Cs < ts; Cs++) this._data.push(0)
        }
      }
      addUniform(ss, Cs) {
        let ts, ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ks > 0 && "number" === typeof Cs && (this._uniformArraySizes[ss] = {
            strideSize: Cs,
            arraySize: ks
          }), void 0 === this._uniformLocations[ss] && (this._uniformNames.push(ss), !this._noUBO)) {
          if (ks > 0) {
            if (Cs instanceof Array) throw "addUniform should not be use with Array in UBO: " + ss;
            if (this._fillAlignment(4), 16 == Cs) Cs *= ks;
            else {
              Cs = Cs * ks + (4 - Cs) * ks
            }
            ts = [];
            for (let ss = 0; ss < Cs; ss++) ts.push(0)
          } else {
            if (Cs instanceof Array) ts = Cs, Cs = ts.length;
            else {
              ts = [];
              for (let ss = 0; ss < Cs; ss++) ts.push(0)
            }
            this._fillAlignment(Cs)
          }
          this._uniformSizes[ss] = Cs, this._uniformLocations[ss] = this._uniformLocationPointer, this._uniformLocationPointer += Cs;
          for (let ss = 0; ss < Cs; ss++) this._data.push(ts[ss]);
          this._needSync = !0
        }
      }
      addMatrix(ss, Cs) {
        this.addUniform(ss, Array.prototype.slice.call(Cs.xOs()))
      }
      addFloat2(ss, Cs, ts) {
        const ks = [Cs, ts];
        this.addUniform(ss, ks)
      }
      addFloat3(ss, Cs, ts, ks) {
        const os = [Cs, ts, ks];
        this.addUniform(ss, os)
      }
      addColor3(ss, Cs) {
        const ts = [Cs.r, Cs.g, Cs.b];
        this.addUniform(ss, ts)
      }
      addColor4(ss, Cs, ts) {
        const ks = [Cs.r, Cs.g, Cs.b, ts];
        this.addUniform(ss, ks)
      }
      addVector3(ss, Cs) {
        const ts = [Cs.x, Cs.y, Cs.z];
        this.addUniform(ss, ts)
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
        let Cs = 0;
        for (const ts in this._uniformLocations)
          if (ss.push(ts), 10 === ++Cs) break;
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
      _buffersEqual(ss, Cs) {
        for (let ts = 0; ts < ss.length; ++ts)
          if (ss[ts] !== Cs[ts]) return !1;
        return !0
      }
      _copyBuffer(ss, Cs) {
        for (let ts = 0; ts < ss.length; ++ts) Cs[ts] = ss[ts]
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
        let Cs = this._slotByOwner.get(ss);
        if (void 0 === Cs && (Cs = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(ss, Cs), this._ownerCount++, ss._uniformBuffersWithOwnedSlot || (ss._uniformBuffersWithOwnedSlot = []), ss._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(Cs, ss._uniformBuffersWithOwnedSlot)), this._slotGeneration[Cs] === this._dataGeneration) return this._bufferIndex = Cs, this._buffer = this._buffers[Cs][0], this.bindUniformBuffer(), this._slotFrameId[Cs] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const ts = this._buffers[Cs][1];
        this._slotFrameId[Cs] === this._currentFrameId && ts && !this._buffersEqual(this._bufferData, ts) && (Cs = this._takeFreeSlot(!1)), this._bufferIndex = Cs, this._buffer = this._buffers[Cs][0], this.bindUniformBuffer();
        const ks = this._buffers[Cs][1];
        ks && this._buffersEqual(this._bufferData, ks) || (ks && this._copyBuffer(this._bufferData, ks), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[Cs] = this._currentFrameId, this._slotGeneration[Cs] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(ss) {
        for (let ts = 0; ts < this._freeSlots.length; ++ts) {
          const Cs = this._freeSlots[ts];
          if (this._slotFrameId[Cs] !== this._currentFrameId) return ss && (this._freeSlots[ts] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), Cs
        }
        this._rebuild();
        const Cs = this._buffers.length - 1;
        return ss || this._freeSlots.push(Cs), Cs
      }
      _releaseOwnerSlot(ss) {
        const Cs = this._slotByOwner?.get(ss);
        if (void 0 === Cs) return;
        this._slotByOwner.delete(ss);
        const ts = this._ownerListsBySlot.get(Cs);
        ts && (this._removeOwnerBacklink(ts), this._ownerListsBySlot.delete(Cs)), this._ownerCount--, this._freeSlots.push(Cs)
      }
      _removeOwnerBacklink(ss) {
        const Cs = ss.indexOf(this); - 1 !== Cs && (ss[Cs] = ss[ss.length - 1], ss.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(ss, Cs, ts) {
        this._checkNewFrame();
        let os = this._uniformLocations[ss];
        if (void 0 === os) {
          if (this._buffer) return void ks.e.Error("Cannot add an uniform after UBO has been created. uniformName=" + ss);
          this.addUniform(ss, ts), os = this._uniformLocations[ss]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let ss = 0; ss < ts; ss++) this._bufferData[os + ss] = Cs[ss];
          this._dataGeneration++
        } else {
          let ss = !1;
          for (let ks = 0; ks < ts; ks++)(16 === ts && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[os + ks] !== Math.fround(Cs[ks])) && (ss = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[os + ks] = Cs[ks]);
          this._needSync = this._needSync || ss, ss && this._dataGeneration++
        }
      }
      updateUniformArray(ss, Cs, ts) {
        this._checkNewFrame();
        const Es = this._uniformLocations[ss];
        if (void 0 === Es) return void ks.e.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const Ps = this._uniformArraySizes[ss];
        if (this._dynamic) {
          for (let ss = 0; ss < ts; ss++) this._bufferData[Es + ss] = Cs[ss];
          this._dataGeneration++
        } else {
          let ss = !1,
            ks = 0,
            Os = 0;
          for (let zs = 0; zs < ts; zs++)
            if (this._bufferData[Es + 4 * Os + ks] !== os.h.FloatRound(Cs[zs]) && (ss = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Es + 4 * Os + ks] = Cs[zs]), ks++, ks === Ps.strideSize) {
              for (; ks < 4; ks++) this._bufferData[Es + 4 * Os + ks] = 0;
              ks = 0, Os++
            } this._needSync = this._needSync || ss, ss && this._dataGeneration++
        }
      }
      _cacheMatrix(ss, Cs) {
        this._checkNewFrame();
        const ts = this._valueCache[ss],
          ks = Cs.updateFlag;
        return (void 0 === ts || ts !== ks) && (this._valueCache[ss] = ks, !0)
      }
      _updateMatrix3x3ForUniform(ss, Cs) {
        for (let ts = 0; ts < 3; ts++) Es._TempBuffer[4 * ts] = Cs[3 * ts], Es._TempBuffer[4 * ts + 1] = Cs[3 * ts + 1], Es._TempBuffer[4 * ts + 2] = Cs[3 * ts + 2], Es._TempBuffer[4 * ts + 3] = 0;
        this.updateUniform(ss, Es._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(ss, Cs) {
        this._currentEffect.setMatrix3x3(ss, Cs)
      }
      _updateMatrix2x2ForEffect(ss, Cs) {
        this._currentEffect.setMatrix2x2(ss, Cs)
      }
      _updateMatrix2x2ForUniform(ss, Cs) {
        for (let ts = 0; ts < 2; ts++) Es._TempBuffer[4 * ts] = Cs[2 * ts], Es._TempBuffer[4 * ts + 1] = Cs[2 * ts + 1], Es._TempBuffer[4 * ts + 2] = 0, Es._TempBuffer[4 * ts + 3] = 0;
        this.updateUniform(ss, Es._TempBuffer, 8)
      }
      _updateFloatForEffect(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(ss + ts, Cs)
      }
      _updateFloatForUniform(ss, Cs) {
        Es._TempBuffer[0] = Cs, this.updateUniform(ss, Es._TempBuffer, 1)
      }
      _updateFloat2ForEffect(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(ss + ks, Cs, ts)
      }
      _updateFloat2ForUniform(ss, Cs, ts) {
        Es._TempBuffer[0] = Cs, Es._TempBuffer[1] = ts, this.updateUniform(ss, Es._TempBuffer, 2)
      }
      _updateFloat3ForEffect(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(ss + os, Cs, ts, ks)
      }
      _updateFloat3ForUniform(ss, Cs, ts, ks) {
        Es._TempBuffer[0] = Cs, Es._TempBuffer[1] = ts, Es._TempBuffer[2] = ks, this.updateUniform(ss, Es._TempBuffer, 3)
      }
      _updateFloat4ForEffect(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(ss + Es, Cs, ts, ks, os)
      }
      _updateFloat4ForUniform(ss, Cs, ts, ks, os) {
        Es._TempBuffer[0] = Cs, Es._TempBuffer[1] = ts, Es._TempBuffer[2] = ks, Es._TempBuffer[3] = os, this.updateUniform(ss, Es._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[ss]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(ss + ts, Cs);
            break;
          case 3:
            this._currentEffect.setFloatArray3(ss + ts, Cs);
            break;
          case 4:
            this._currentEffect.setFloatArray4(ss + ts, Cs);
            break;
          default:
            this._currentEffect.setFloatArray(ss + ts, Cs)
        }
      }
      _updateFloatArrayForUniform(ss, Cs) {
        this.updateUniformArray(ss, Cs, Cs.length)
      }
      _updateArrayForEffect(ss, Cs) {
        this._currentEffect.setArray(ss, Cs)
      }
      _updateArrayForUniform(ss, Cs) {
        this.updateUniformArray(ss, Cs, Cs.length)
      }
      _updateIntArrayForEffect(ss, Cs) {
        this._currentEffect.setIntArray(ss, Cs)
      }
      _updateIntArrayForUniform(ss, Cs) {
        Es._TempBufferInt32View.set(Cs), this.updateUniformArray(ss, Es._TempBuffer, Cs.length)
      }
      _updateUIntArrayForEffect(ss, Cs) {
        this._currentEffect.setUIntArray(ss, Cs)
      }
      _updateUIntArrayForUniform(ss, Cs) {
        Es._TempBufferUInt32View.set(Cs), this.updateUniformArray(ss, Es._TempBuffer, Cs.length)
      }
      _updateMatrixForEffect(ss, Cs) {
        this._currentEffect.setMatrix(ss, Cs)
      }
      _updateMatrixForUniform(ss, Cs) {
        this._cacheMatrix(ss, Cs) && this.updateUniform(ss, Cs.xOs(), 16)
      }
      _updateMatricesForEffect(ss, Cs) {
        this._currentEffect.setMatrices(ss, Cs)
      }
      _updateMatricesForUniform(ss, Cs) {
        this.updateUniform(ss, Cs, Cs.length)
      }
      _updateVector3ForEffect(ss, Cs) {
        this._currentEffect.setVector3(ss, Cs)
      }
      _updateVector3ForUniform(ss, Cs) {
        Es._TempBuffer[0] = Cs.x, Es._TempBuffer[1] = Cs.y, Es._TempBuffer[2] = Cs.z, this.updateUniform(ss, Es._TempBuffer, 3)
      }
      _updateVector4ForEffect(ss, Cs) {
        this._currentEffect.setVector4(ss, Cs)
      }
      _updateVector4ForUniform(ss, Cs) {
        Es._TempBuffer[0] = Cs.x, Es._TempBuffer[1] = Cs.y, Es._TempBuffer[2] = Cs.z, Es._TempBuffer[3] = Cs.w, this.updateUniform(ss, Es._TempBuffer, 4)
      }
      _updateColor3ForEffect(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(ss + ts, Cs)
      }
      _updateColor3ForUniform(ss, Cs) {
        Es._TempBuffer[0] = Cs.r, Es._TempBuffer[1] = Cs.g, Es._TempBuffer[2] = Cs.b, this.updateUniform(ss, Es._TempBuffer, 3)
      }
      _updateColor4ForEffect(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(ss + ks, Cs, ts)
      }
      _updateDirectColor4ForEffect(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(ss + ts, Cs)
      }
      _updateColor4ForUniform(ss, Cs, ts) {
        Es._TempBuffer[0] = Cs.r, Es._TempBuffer[1] = Cs.g, Es._TempBuffer[2] = Cs.b, Es._TempBuffer[3] = ts, this.updateUniform(ss, Es._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(ss, Cs) {
        Es._TempBuffer[0] = Cs.r, Es._TempBuffer[1] = Cs.g, Es._TempBuffer[2] = Cs.b, Es._TempBuffer[3] = Cs.a, this.updateUniform(ss, Es._TempBuffer, 4)
      }
      _updateIntForEffect(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(ss + ts, Cs)
      }
      _updateIntForUniform(ss, Cs) {
        Es._TempBufferInt32View[0] = Cs, this.updateUniform(ss, Es._TempBuffer, 1)
      }
      _updateInt2ForEffect(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(ss + ks, Cs, ts)
      }
      _updateInt2ForUniform(ss, Cs, ts) {
        Es._TempBufferInt32View[0] = Cs, Es._TempBufferInt32View[1] = ts, this.updateUniform(ss, Es._TempBuffer, 2)
      }
      _updateInt3ForEffect(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(ss + os, Cs, ts, ks)
      }
      _updateInt3ForUniform(ss, Cs, ts, ks) {
        Es._TempBufferInt32View[0] = Cs, Es._TempBufferInt32View[1] = ts, Es._TempBufferInt32View[2] = ks, this.updateUniform(ss, Es._TempBuffer, 3)
      }
      _updateInt4ForEffect(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(ss + Es, Cs, ts, ks, os)
      }
      _updateInt4ForUniform(ss, Cs, ts, ks, os) {
        Es._TempBufferInt32View[0] = Cs, Es._TempBufferInt32View[1] = ts, Es._TempBufferInt32View[2] = ks, Es._TempBufferInt32View[3] = os, this.updateUniform(ss, Es._TempBuffer, 4)
      }
      _updateUIntForEffect(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(ss + ts, Cs)
      }
      _updateUIntForUniform(ss, Cs) {
        Es._TempBufferUInt32View[0] = Cs, this.updateUniform(ss, Es._TempBuffer, 1)
      }
      _updateUInt2ForEffect(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(ss + ks, Cs, ts)
      }
      _updateUInt2ForUniform(ss, Cs, ts) {
        Es._TempBufferUInt32View[0] = Cs, Es._TempBufferUInt32View[1] = ts, this.updateUniform(ss, Es._TempBuffer, 2)
      }
      _updateUInt3ForEffect(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(ss + os, Cs, ts, ks)
      }
      _updateUInt3ForUniform(ss, Cs, ts, ks) {
        Es._TempBufferUInt32View[0] = Cs, Es._TempBufferUInt32View[1] = ts, Es._TempBufferUInt32View[2] = ks, this.updateUniform(ss, Es._TempBuffer, 3)
      }
      _updateUInt4ForEffect(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(ss + Es, Cs, ts, ks, os)
      }
      _updateUInt4ForUniform(ss, Cs, ts, ks, os) {
        Es._TempBufferUInt32View[0] = Cs, Es._TempBufferUInt32View[1] = ts, Es._TempBufferUInt32View[2] = ks, Es._TempBufferUInt32View[3] = os, this.updateUniform(ss, Es._TempBuffer, 4)
      }
      setTexture(ss, Cs) {
        this._currentEffect.setTexture(ss, Cs)
      }
      setTextureArray(ss, Cs) {
        this._currentEffect.setTextureArray(ss, Cs)
      }
      bindTexture(ss, Cs) {
        this._currentEffect._bindTexture(ss, Cs)
      }
      updateUniformDirectly(ss, Cs) {
        this.updateUniform(ss, Cs, Cs.length), this.update()
      }
      bindToEffect(ss, Cs) {
        this._currentEffect = ss, this._currentEffectName = Cs
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(ss) {
        if (!this._buffers) return this._buffer === ss;
        for (let Cs = 0; Cs < this._buffers.length; ++Cs) {
          if (this._buffers[Cs][0] === ss) return this._bufferIndex = Cs, this._buffer = ss, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[Cs][1] && (this._bufferData.set(this._buffers[Cs][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(ss) {
        return void 0 !== this._uniformLocations[ss]
      }
      dispose() {
        if (this._noUBO) return;
        const ss = this._engine._uniformBuffers,
          Cs = ss.indexOf(this);
        if (-1 !== Cs && (ss[Cs] = ss[ss.length - 1], ss.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let ss = 0; ss < this._buffers.length; ++ss) {
            const Cs = this._buffers[ss][0];
            this._engine._releaseBuffer(Cs)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    Es._MAX_UNIFORM_SIZE = 256, Es._TempBuffer = new Float32Array(Es._MAX_UNIFORM_SIZE), Es._TempBufferInt32View = new Int32Array(Es._TempBuffer.buffer), Es._TempBufferUInt32View = new Uint32Array(Es._TempBuffer.buffer)
  },
  43511: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    var ks = ts(43519);
    class os extends ks.b {
      constructor(ss) {
        super(), this._buffer = ss
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  43596: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs,
      e: () => hs
    });
    const ks = "__bjs_serializable__",
      os = new WeakMap;

    function Es(ss, Cs) {
      return Object.prototype.hasOwnProperty.call(ss, Cs)
    }
    const Ps = function() {
      let ss = Symbol.metadata;
      return ss || (ss = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: ss
      })), ss
    }();

    function Os(ss) {
      return "function" === typeof ss ? ss : ss?.constructor
    }

    function zs(ss) {
      if (!ss) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Ps)}) polyfill must run before decorated classes are evaluated.`);
      return Es(ss, ks) || (ss[ks] = {}), ss[ks]
    }

    function hs(ss) {
      const Cs = Os(ss),
        ts = Cs ? Cs[Ps] : void 0;
      if (!ts) return {};
      const zs = os.get(ts);
      if (zs) return zs;
      const hs = {},
        ps = [];
      let xs = ts;
      for (; xs;) ps.push(xs), xs = Object.getPrototypeOf(xs);
      for (const os of ps)
        if (Es(os, ks)) {
          const ss = os[ks];
          for (const Cs in ss) hs[Cs] = ss[Cs]
        } return os.set(ts, hs), hs
    }
  },
  43588: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => xs,
      C: () => Ps,
      b: () => Xs,
      c: () => Es,
      d: () => ws,
      e: () => qs,
      f: () => zs,
      g: () => fs,
      h: () => hs,
      l: () => Ts,
      o: () => Ds,
      p: () => Hs,
      t: () => Os,
      x: () => ps
    });
    var ks = ts(43596);

    function os(ss, Cs) {
      return (ts, os) => {
        if (!os.metadata) return;
        const Es = String(os.name),
          Ps = (0, ks.c)(os.metadata);
        Ps[Es] || (Ps[Es] = {
          type: ss,
          sourceName: Cs
        })
      }
    }

    function Es(ss) {
      return function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (ts, ks) => {
          const os = Cs || "_" + String(ks.name);
          return {
            init(ss) {
              return void 0 === ss && os in this || (this[os] = ss), ss
            },
            get() {
              return this[os]
            },
            set(Cs) {
              "function" === typeof this[os]?.equals && this[os].equals(Cs) || this[os] !== Cs && (this[os] = Cs, this[ss]())
            }
          }
        }
      }(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Ps(ss) {
      return os(0, ss)
    }

    function Os(ss) {
      return os(1, ss)
    }

    function zs(ss) {
      return os(2, ss)
    }

    function hs(ss) {
      return os(3, ss)
    }

    function ps(ss) {
      return os(4, ss)
    }

    function xs(ss) {
      return os(5, ss)
    }

    function Ds(ss) {
      return os(6, ss)
    }

    function qs(ss) {
      return os(7, ss)
    }

    function fs(ss) {
      return os(8, ss)
    }

    function Hs(ss) {
      return os(10, ss)
    }

    function Ts(ss) {
      return os(12, ss)
    }

    function Ms(ss, Cs, ts) {
      const ks = String(Cs.name);
      let os = null;
      const Es = function() {
        if (null === os) {
          os = ss, "undefined" !== typeof _native && _native[ks] && (os = ts(_native[ks], ss));
          const Ps = this && (Cs.static ? this : Object.getPrototypeOf(this));
          Ps?.[ks] === Es && (Ps[ks] = os)
        }
        for (var Ps = arguments.length, Os = new Array(Ps), zs = 0; zs < Ps; zs++) Os[zs] = arguments[zs];
        return os.apply(this, Os)
      };
      return Es
    }

    function ws(ss, Cs) {
      return Ms(ss, Cs, (ss => ss))
    }

    function Xs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (ts, ks) => {
        const os = Cs || "_" + String(ks.name);
        return {
          get() {
            return this[os]?.value
          },
          set(Cs) {
            "function" === typeof this[os]?.value?.equals && this[os].value.equals(Cs) || this[os].value !== Cs && (this[os].value = Cs, this[ss]())
          }
        }
      }
    }
    ws.filter = function(ss) {
      return (Cs, ts) => Ms(Cs, ts, ((Cs, ts) => function() {
        for (var ks = arguments.length, os = new Array(ks), Es = 0; Es < ks; Es++) os[Es] = arguments[Es];
        return ss(...os) ? Cs(...os) : ts.apply(this, os)
      }))
    }
  },
  43608: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs
    });
    var ks = ts(43468),
      os = ts(43616),
      Es = ts(40282),
      Ps = ts(40170),
      Os = ts(43596);
    const zs = function(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Es = ss();
      os.b && os.b.HasTags(Cs) && os.b.AddTagsTo(Es, os.b.GetTags(Cs, !0));
      const Ps = (0, Os.e)(Es),
        zs = {};
      for (const os in Ps) {
        const ss = Ps[os],
          Os = Cs[os],
          ps = ss.type;
        if (void 0 !== Os && null !== Os && ("uniqueId" !== os || hs.AllowLoadingUniqueId)) switch (ps) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof Os.slice ? Es[os] = Os.slice() : Es[os] = Os;
            break;
          case 1:
            ks.cloneTexturesOnlyOnce && zs[Os.uniqueId] ? Es[os] = zs[Os.uniqueId] : (Es[os] = ts || Os.isRenderTarget ? Os : Os.clone(), zs[Os.uniqueId] = Es[os]);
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
            Es[os] = ts ? Os : Os.clone()
        }
      }
      return Es
    };
    class hs {
      static AppendSerializedAnimations(ss, Cs) {
        if (ss.animations) {
          Cs.animations = [];
          for (let ts = 0; ts < ss.animations.length; ts++) {
            const ks = ss.animations[ts];
            Cs.animations.push(ks.serialize())
          }
        }
      }
      static Serialize(ss, Cs) {
        Cs || (Cs = {}), os.b && (Cs.tags = os.b.GetTags(ss));
        const ts = (0, Os.e)(ss);
        for (const ks in ts) {
          const os = ts[ks],
            Es = os.sourceName || ks,
            Ps = os.type,
            Os = ss[ks];
          if (void 0 !== Os && null !== Os && ("uniqueId" !== ks || hs.AllowLoadingUniqueId)) switch (Ps) {
            case 0:
              Array.isArray(Os) ? Cs[Es] = Os.slice() : Cs[Es] = Os;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              Cs[Es] = Os.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              Cs[Es] = Os.xOs();
              break;
            case 6:
            case 11:
              Cs[Es] = Os.id
          }
        }
        return Cs
      }
      static ParseProperties(ss, Cs, ts, ks) {
        ks || (ks = "");
        const os = (0, Os.e)(Cs);
        for (const Os in os) {
          const zs = os[Os],
            ps = ss[zs.sourceName || Os],
            xs = zs.type;
          if (void 0 !== ps && null !== ps && ("uniqueId" !== Os || hs.AllowLoadingUniqueId)) {
            const ss = Cs;
            switch (xs) {
              case 0:
                ss[Os] = ps;
                break;
              case 1:
                ts && (ss[Os] = hs._TextureParser(ps, ts, ks));
                break;
              case 2:
                ss[Os] = Es.c.FromArray(ps);
                break;
              case 3:
                ss[Os] = hs._FresnelParametersParser(ps);
                break;
              case 4:
                ss[Os] = Ps.n.FromArray(ps);
                break;
              case 5:
                ss[Os] = Ps.r.FromArray(ps);
                break;
              case 6:
                ts && (ss[Os] = ts.getLastMeshById(ps));
                break;
              case 7:
                ss[Os] = hs._ColorCurvesParser(ps);
                break;
              case 8:
                ss[Os] = Es.f.FromArray(ps);
                break;
              case 9:
                ss[Os] = hs._ImageProcessingConfigurationParser(ps);
                break;
              case 10:
                ss[Os] = Ps.d.FromArray(ps);
                break;
              case 11:
                ts && (ss[Os] = ts.getCameraById(ps));
                break;
              case 12:
                ss[Os] = Ps.b.FromArray(ps);
                break;
              case 13:
                ss[Os] = Ps.u.FromArray(ps)
            }
          }
        }
      }
      static Parse(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Es = ss();
        return os.b && os.b.AddTagsTo(Es, Cs.tags), hs.ParseProperties(Cs, Es, ts, ks), Es
      }
      static Clone(ss, Cs) {
        return zs(ss, Cs, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(ss, Cs) {
        return zs(ss, Cs, !0)
      }
    }
    hs.AllowLoadingUniqueId = !1, hs._ImageProcessingConfigurationParser = ss => {
      throw (0, ks.j)("ImageProcessingConfiguration")
    }, hs._FresnelParametersParser = ss => {
      throw (0, ks.j)("FresnelParameters")
    }, hs._ColorCurvesParser = ss => {
      throw (0, ks.j)("ColorCurves")
    }, hs._TextureParser = (ss, Cs, ts) => {
      throw (0, ks.j)("Texture")
    }
  },
  43538: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    var ks = ts(43492);
    class os {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = os.Enabled, this._lastSecValueCount++
      }
      addCount(ss, Cs) {
        os.Enabled && (this._current += ss, this._hasCurrentValue = !0, Cs && this._fetchResult())
      }
      beginMonitoring() {
        os.Enabled && (this._startMonitoringTime = ks.b.Now)
      }
      endMonitoring() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!os.Enabled) return;
        ss && this.fetchNewFrame();
        const Cs = ks.b.Now;
        this._current = Cs - this._startMonitoringTime, this._hasCurrentValue = !0, ss && this._fetchResult()
      }
      mx() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const ss = ks.b.Now;
        ss - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = ss, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    os.Enabled = !0
  },
  43692: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      d: () => ks
    });
    class ks {
      constructor(ss) {
        this.length = 0, this.data = new Array(ss), this._id = ks._GlobalId++
      }
      push(ss) {
        this.data[this.length++] = ss, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(ss) {
        for (let Cs = 0; Cs < this.length; Cs++) ss(this.data[Cs])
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
          for (let Cs = 0; Cs < ss.length; Cs++) this.data[this.length++] = (ss.data || ss)[Cs]
        }
      }
      indexOf(ss) {
        const Cs = this.data.indexOf(ss);
        return Cs >= this.length ? -1 : Cs
      }
      contains(ss) {
        return -1 !== this.indexOf(ss)
      }
    }
    ks._GlobalId = 0;
    class os extends ks {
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
          for (let Cs = 0; Cs < ss.length; Cs++) {
            const ts = (ss.data || ss)[Cs];
            this.pushNoDuplicate(ts)
          }
        }
      }
    }
  },
  43616: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    class ks {
      static Eval(ss, Cs) {
        return "true" === (ss = ss.match(/\([^()]*\)/g) ? ss.replace(/\([^()]*\)/g, (ss => (ss = ss.slice(1, ss.length - 1), ks._HandleParenthesisContent(ss, Cs)))) : ks._HandleParenthesisContent(ss, Cs)) || "false" !== ss && ks.Eval(ss, Cs)
      }
      static _HandleParenthesisContent(ss, Cs) {
        let ts;
        Cs = Cs || (ss => "true" === ss);
        const os = ss.split("||");
        for (const Es in os)
          if (Object.prototype.hasOwnProperty.call(os, Es)) {
            let ss = ks._SimplifyNegation(os[Es].trim());
            const Ps = ss.split("&&");
            if (Ps.length > 1)
              for (let os = 0; os < Ps.length; ++os) {
                const Es = ks._SimplifyNegation(Ps[os].trim());
                if (ts = "true" !== Es && "false" !== Es ? "!" === Es[0] ? !Cs(Es.substring(1)) : Cs(Es) : "true" === Es, !ts) {
                  ss = "false";
                  break
                }
              }
            if (ts || "true" === ss) {
              ts = !0;
              break
            }
            ts = "true" !== ss && "false" !== ss ? "!" === ss[0] ? !Cs(ss.substring(1)) : Cs(ss) : "true" === ss
          } return ts ? "true" : "false"
      }
      static _SimplifyNegation(ss) {
        return "!true" === (ss = (ss = ss.replace(/^[\s!]+/, (ss => (ss = ss.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? ss = "false" : "!false" === ss && (ss = "true"), ss
      }
    }
    class os {
      static EnableFor(ss) {
        ss._tags = ss._tags || {}, ss.hasTags = () => os.HasTags(ss), ss.addTags = Cs => os.AddTagsTo(ss, Cs), ss.removeTags = Cs => os.RemoveTagsFrom(ss, Cs), ss.matchesTagsQuery = Cs => os.MatchesQuery(ss, Cs)
      }
      static DisableFor(ss) {
        delete ss._tags, delete ss.hasTags, delete ss.addTags, delete ss.removeTags, delete ss.matchesTagsQuery
      }
      static HasTags(ss) {
        if (!ss._tags) return !1;
        const Cs = ss._tags;
        for (const ts in Cs)
          if (Object.prototype.hasOwnProperty.call(Cs, ts)) return !0;
        return !1
      }
      static GetTags(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss._tags) return null;
        if (Cs) {
          const Cs = [];
          for (const ts in ss._tags) Object.prototype.hasOwnProperty.call(ss._tags, ts) && !0 === ss._tags[ts] && Cs.push(ts);
          return Cs.join(" ")
        }
        return ss._tags
      }
      static AddTagsTo(ss, Cs) {
        if (!Cs) return;
        if ("string" !== typeof Cs) return;
        const ts = Cs.split(" ");
        for (const ks of ts) os._AddTagTo(ss, ks)
      }
      static _AddTagTo(ss, Cs) {
        "" !== (Cs = Cs.trim()) && "true" !== Cs && "false" !== Cs && (Cs.match(/[\s]/) || Cs.match(/^([!]|([|]|[&]){2})/) || (os.EnableFor(ss), ss._tags[Cs] = !0))
      }
      static RemoveTagsFrom(ss, Cs) {
        if (!os.HasTags(ss)) return;
        const ts = Cs.split(" ");
        for (const ks in ts) os._RemoveTagFrom(ss, ts[ks])
      }
      static _RemoveTagFrom(ss, Cs) {
        delete ss._tags[Cs]
      }
      static MatchesQuery(ss, Cs) {
        return void 0 === Cs || ("" === Cs ? os.HasTags(ss) : ks.Eval(Cs, (Cs => os.HasTags(ss) && ss._tags[Cs])))
      }
    }
  },
  43722: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(43716),
      os = ts(40199);
    class Es {
      constructor(ss) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new os.e, this._scene = ss
      }
      _prepareBuffers() {
        if (this._vertexBuffers[ks.m.PositionKind]) return;
        const ss = [];
        ss.push(1, 1), ss.push(-1, 1), ss.push(-1, -1), ss.push(1, -1), this._vertexBuffers[ks.m.PositionKind] = new ks.m(this._scene.zH(), ss, ks.m.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const ss = [];
        ss.push(0), ss.push(1), ss.push(2), ss.push(0), ss.push(2), ss.push(3), this._indexBuffer = this._scene.zH().createIndexBuffer(ss)
      }
      _getActivePostProcesses(ss) {
        const Cs = this._activePostProcesses;
        Cs.length = 0;
        for (let ts = 0; ts < ss.length; ts++) {
          const ks = ss[ts];
          ks && Cs.push(ks)
        }
        return Cs
      }
      _rebuild() {
        const ss = this._vertexBuffers[ks.m.PositionKind];
        ss && (ss._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ts = this._scene.activeCamera;
        return !!ts && (Cs = Cs || this._getActivePostProcesses(ts._postProcesses), !(!Cs || 0 === Cs.length || !this._scene.postProcessesEnabled) && (Cs[0].activate(ts, ss, null !== Cs && void 0 !== Cs), !0))
      }
      directRender(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ss.length;
        const Os = this._scene.zH();
        for (let zs = 0; zs < Ps; zs++) {
          zs < ss.length - 1 ? ss[zs + 1].activate(this._scene.activeCamera || this._scene, Cs?.texture) : (Cs ? Os.bindFramebuffer(Cs, ks, void 0, void 0, ts, os) : Es || Os.restoreDefaultFramebuffer(), Os._debugInsertMarker?.(`post process ${ss[zs].name} output`));
          const Ps = ss[zs],
            hs = Ps.apply();
          hs && (Ps.onBeforeRenderObservable.notifyObservers(hs), this._prepareBuffers(), Os.bindBuffers(this._vertexBuffers, this._indexBuffer, hs), Os.drawElementsType(0, 0, 6), Ps.onAfterRenderObservable.notifyObservers(hs))
        }
        Os.setDepthBuffer(!0), Os.setDepthWrite(!0)
      }
      _finalizeFrame(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Es = this._scene.activeCamera;
        if (!Es) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (ks = ks || this._getActivePostProcesses(Es._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const Ps = this._scene.zH();
        for (let Os = 0, zs = ks.length; Os < zs; Os++) {
          const hs = ks[Os];
          if (Os < zs - 1 ? hs._outputTexture = ks[Os + 1].activate(Es, Cs?.texture) : (Cs ? (Ps.bindFramebuffer(Cs, ts, void 0, void 0, os), hs._outputTexture = Cs) : (Ps.restoreDefaultFramebuffer(), hs._outputTexture = null), Ps._debugInsertMarker?.(`post process ${ks[Os].name} output`)), ss) break;
          const ps = hs.apply();
          ps && (hs.onBeforeRenderObservable.notifyObservers(ps), this._prepareBuffers(), Ps.bindBuffers(this._vertexBuffers, this._indexBuffer, ps), Ps.drawElementsType(0, 0, 6), hs.onAfterRenderObservable.notifyObservers(ps))
        }
        Ps.setDepthBuffer(!0), Ps.setDepthWrite(!0), Ps.setAlphaMode(0)
      }
      dispose() {
        const ss = this._vertexBuffers[ks.m.PositionKind];
        ss && (ss.dispose(), this._vertexBuffers[ks.m.PositionKind] = null), this._indexBuffer && (this._scene.zH()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  43734: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs
    });
    var ks = ts(43692),
      os = ts(40170);
    const Es = [],
      Ps = [];
    let Os = !1;

    function zs(ss, Cs) {
      for (; ss.length < Cs;) ss.push(void 0)
    }
    class hs {
      set opaqueSortCompareFn(ss) {
        this._opaqueSortCompareFn = ss || hs.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(ss) {
        this._alphaTestSortCompareFn = ss || hs.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(ss) {
        this._transparentSortCompareFn = ss || hs.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = ss, this._opaqueSubMeshes = new ks.d(256), this._transparentSubMeshes = new ks.d(256), this._alphaTestSubMeshes = new ks.d(256), this._depthOnlySubMeshes = new ks.d(256), this._particleSystems = new ks.d(256), this._spriteManagers = new ks.d(256), this._empty = !0, this._edgesRenderers = new ks.c(16), this.disableDepthPrePass = !1, this._scene = Cs, this.opaqueSortCompareFn = ts, this.alphaTestSortCompareFn = os, this.transparentSortCompareFn = Es
      }
      render(ss, Cs, ts, ks) {
        let os = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ps = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Os = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          zs = arguments.length > 8 ? arguments[8] : void 0;
        if (ss) return void ss(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const hs = this._scene.zH();
        os && 0 !== this._depthOnlySubMeshes.length && (hs.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), hs.setColorWrite(!0)), Es && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), Ps && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const ps = hs.getStencilBuffer();
        if (hs.setStencilBuffer(!1), Cs && this._renderSprites(), ts && this._renderParticles(ks), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), Os && (zs || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (hs.setStencilBuffer(ps), zs) zs(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const ss = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            ss.length && this._renderTransparent(ss)
          } else this._renderTransparent(this._transparentSubMeshes);
          hs.setAlphaMode(0)
        }
        if (hs.setStencilBuffer(!1), Es && this._edgesRenderers.length) {
          for (let ss = 0; ss < this._edgesRenderers.length; ss++) this._edgesRenderers.data[ss].render();
          hs.setAlphaMode(0)
        }
        hs.setStencilBuffer(ps)
      }
      _renderOpaqueSorted(ss) {
        hs._RenderSorted(ss, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(ss) {
        hs._RenderSorted(ss, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(ss) {
        hs._RenderSorted(ss, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(ss, Cs, ts, ks, Es) {
        let ps, xs = 0;
        const Ds = ts ? ts.globalPosition : hs._ZeroVector;
        if (ks && Cs !== hs.PainterSortCompare)
          for (; xs < ss.length; xs++) ps = ss.data[xs], ps._alphaIndex = ps.getMesh().alphaIndex, ps._distanceToCamera = os.r.Distance(ps.P_().Vps.centerWorld, Ds);
        const qs = ss.length;
        let fs = ss.data;
        const Hs = qs !== fs.length && !Os;
        if (Hs) {
          for (Os = !0, zs(Ps, qs), xs = 0; xs < qs; xs++) Ps[xs] = fs[xs];
          fs = Ps
        } else qs !== fs.length && (fs = fs.slice(0, qs));
        try {
          Cs && hs._StableSort(fs, qs, Cs), hs._DrawSorted(fs, qs, ks, Es)
        } finally {
          Hs && (Ps.fill(void 0, 0, qs), Os = !1)
        }
      }
      static _DrawSorted(ss, Cs, ts, ks) {
        let os;
        const Es = ss[0].getMesh().JY();
        for (let Ps = 0; Ps < Cs; Ps++) {
          if (os = ss[Ps], Es._activeMeshesFrozenButKeepClipping && !os.isInFrustum(Es._frustumPlanes)) continue;
          let Cs = !1;
          if (ts) {
            const ss = os.qH();
            if (ss && ss.needDepthPrePass && !ks) {
              Cs = !0;
              const ts = ss.JY().zH();
              ts.setColorWrite(!1), ts.setAlphaMode(0), os.render(!1), ts.setColorWrite(!0)
            }
          }
          const Os = os._renderingMesh;
          !Cs && Os._renderRunFollower(os, ts) || os.render(ts)
        }
      }
      static _StableSort(ss, Cs, ts) {
        for (let ks = 0; ks < Cs; ks += 16) {
          const os = Math.min(ks + 16, Cs);
          for (let Cs = ks + 1; Cs < os; Cs++) {
            const os = ss[Cs];
            let Es = ks,
              Ps = Cs;
            for (; Es < Ps;) {
              const Cs = Es + Ps >>> 1;
              ts(os, ss[Cs]) < 0 ? Ps = Cs : Es = Cs + 1
            }
            for (let ts = Cs; ts > Es; ts--) ss[ts] = ss[ts - 1];
            ss[Es] = os
          }
        }
        if (!(Cs <= 16)) {
          zs(Es, Cs);
          try {
            let ks = ss,
              os = Es;
            for (let ss = 16; ss < Cs; ss *= 2) {
              for (let Ps = 0; Ps < Cs; Ps += 2 * ss) {
                const Es = Math.min(Ps + ss, Cs),
                  Os = Math.min(Ps + 2 * ss, Cs);
                let zs = Ps,
                  hs = Es,
                  ps = Ps;
                if (Es < Os && ts(ks[Es], ks[Es - 1]) < 0)
                  for (; zs < Es && hs < Os;) os[ps++] = ts(ks[hs], ks[zs]) < 0 ? ks[hs++] : ks[zs++];
                for (; zs < Es;) os[ps++] = ks[zs++];
                for (; hs < Os;) os[ps++] = ks[hs++]
              }
              const Es = os;
              os = ks, ks = Es
            }
            if (ks !== ss)
              for (let ts = 0; ts < Cs; ts++) ss[ts] = ks[ts]
          } finally {
            Es.fill(void 0, 0, Cs)
          }
        }
      }
      static defaultTransparentSortCompare(ss, Cs) {
        return ss._alphaIndex > Cs._alphaIndex ? 1 : ss._alphaIndex < Cs._alphaIndex ? -1 : hs.backToFrontSortCompare(ss, Cs)
      }
      static backToFrontSortCompare(ss, Cs) {
        return ss._distanceToCamera < Cs._distanceToCamera ? 1 : ss._distanceToCamera > Cs._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(ss, Cs) {
        return ss._distanceToCamera < Cs._distanceToCamera ? -1 : ss._distanceToCamera > Cs._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(ss, Cs) {
        const ts = ss.getMesh(),
          ks = Cs.getMesh();
        return ts.material && ks.material ? ts.material.uniqueId - ks.material.uniqueId : ts.uniqueId - ks.uniqueId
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
      dispatch(ss, Cs, ts) {
        void 0 === Cs && (Cs = ss.getMesh()), void 0 === ts && (ts = ss.qH()), null !== ts && void 0 !== ts && (ts.needAlphaBlendingForMesh(Cs) ? this._transparentSubMeshes.push(ss) : ts.needAlphaTestingForMesh(Cs) ? (ts.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ss), this._alphaTestSubMeshes.push(ss)) : (ts.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ss), this._opaqueSubMeshes.push(ss)), Cs._renderingGroup = this, Cs._edgesRenderer && Cs.isEnabled() && Cs.isVisible && Cs._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(Cs._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(ss) {
        this._spriteManagers.push(ss), this._empty = !1
      }
      dispatchParticles(ss) {
        this._particleSystems.push(ss), this._empty = !1
      }
      _renderParticles(ss) {
        if (0 === this._particleSystems.length) return;
        const Cs = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let ts = 0; ts < this._particleSystems.length; ts++) {
          const ks = this._particleSystems.data[ts];
          if (0 === (Cs && Cs.layerMask & ks.layerMask)) continue;
          const os = ks.emitter;
          os.position && ss && -1 === ss.indexOf(os) || this._scene._activeParticles.addCount(ks.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const ss = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let Cs = 0; Cs < this._spriteManagers.length; Cs++) {
          const ts = this._spriteManagers.data[Cs];
          0 !== (ss && ss.layerMask & ts.layerMask) && ts.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    hs._ZeroVector = os.r.Zero()
  },
  43729: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es
    });
    var ks = ts(43734);
    class os {}
    class Es {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ss) {
        this._disableDepthPrePass = ss;
        for (const Cs of this._renderingGroups) Cs.disableDepthPrePass = ss
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(ss) {
        ss !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = ss, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const ss of this._scene.meshes)
          if (ss.sK)
            for (const Cs of ss.sK) Cs._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const ss of this._scene.spriteManagers) ss._wasDispatched = !1;
        for (const ss of this._scene.zK) ss._wasDispatched = !1
      }
      constructor(ss) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new os, this._maintainStateBetweenFrames = !1, this._scene = ss;
        for (let Cs = Es.MIN_RENDERINGGROUPS; Cs < Es.MAX_RENDERINGGROUPS; Cs++) this._autoClearDepthStencil[Cs] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(ss) {
        const Cs = ss || 0;
        return this._prepareRenderingGroup(Cs), this._renderingGroups[Cs]
      }
      _clearDepthStencilBuffer() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.zH().clear(null, !1, ss, Cs), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(ss, Cs, ts, ks) {
        let os = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ps = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Os = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          zs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          hs = arguments.length > 8 ? arguments[8] : void 0,
          ps = arguments.length > 9 ? arguments[9] : void 0;
        const xs = this._renderingGroupInfo;
        xs.fT = this._scene, xs.camera = this._scene.activeCamera, xs.renderingManager = this;
        const Ds = ps ?? this._scene.spriteManagers;
        if (Ds && ks)
          for (let Es = 0; Es < Ds.length; Es++) {
            const ss = Ds[Es];
            this.dispatchSprites(ss)
          }
        for (let qs = Es.MIN_RENDERINGGROUPS; qs < Es.MAX_RENDERINGGROUPS; qs++) {
          this._depthStencilBufferAlreadyCleaned = qs === Es.MIN_RENDERINGGROUPS;
          const ps = this._renderingGroups[qs];
          if (!ps || ps._empty) continue;
          const Ds = 1 << qs;
          if (xs.renderingGroupId = qs, this._scene.onBeforeRenderingGroupObservable.notifyObservers(xs, Ds), Es.AUTOCLEAR) {
            const ss = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(qs) : this._autoClearDepthStencil[qs];
            ss && ss.autoClear && this._clearDepthStencilBuffer(ss.depth, ss.stencil)
          }
          for (let ss = 0, Cs = this._scene._beforeRenderingGroupDrawStage; ss < Cs.length; ss++) {
            Cs[ss].action(qs)
          }
          ps.render(ss, ks, ts, Cs, os, Ps, Os, zs, hs);
          for (let ss = 0, Cs = this._scene._afterRenderingGroupDrawStage; ss < Cs.length; ss++) {
            Cs[ss].action(qs)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(xs, Ds)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let ss = Es.MIN_RENDERINGGROUPS; ss < Es.MAX_RENDERINGGROUPS; ss++) {
            const Cs = this._renderingGroups[ss];
            Cs && Cs.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let ss = Es.MIN_RENDERINGGROUPS; ss < Es.MAX_RENDERINGGROUPS; ss++) {
            const Cs = this._renderingGroups[ss];
            Cs && Cs.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let ss = Es.MIN_RENDERINGGROUPS; ss < Es.MAX_RENDERINGGROUPS; ss++) {
          const Cs = this._renderingGroups[ss];
          Cs && Cs.dispose()
        }
      }
      _prepareRenderingGroup(ss) {
        void 0 === this._renderingGroups[ss] && (this._renderingGroups[ss] = new ks.d(ss, this._scene, this._customOpaqueSortCompareFn[ss], this._customAlphaTestSortCompareFn[ss], this._customTransparentSortCompareFn[ss]), this._renderingGroups[ss].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(ss) {
        this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ss.renderingGroupId).dispatchSprites(ss))
      }
      dispatchParticles(ss) {
        this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ss.renderingGroupId).dispatchParticles(ss))
      }
      dispatch(ss, Cs, ts) {
        void 0 === Cs && (Cs = ss.getMesh()), this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(Cs.renderingGroupId).dispatch(ss, Cs, ts))
      }
      setRenderingOrder(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[ss] = Cs, this._customAlphaTestSortCompareFn[ss] = ts, this._customTransparentSortCompareFn[ss] = ks, this._renderingGroups[ss]) {
          const Cs = this._renderingGroups[ss];
          Cs.opaqueSortCompareFn = this._customOpaqueSortCompareFn[ss], Cs.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[ss], Cs.transparentSortCompareFn = this._customTransparentSortCompareFn[ss]
        }
      }
      setRenderingAutoClearDepthStencil(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[ss] = {
          autoClear: Cs,
          depth: ts,
          stencil: ks
        }
      }
      getAutoClearDepthStencilSetup(ss) {
        return this._autoClearDepthStencil[ss]
      }
    }
    Es.MAX_RENDERINGGROUPS = 4, Es.MIN_RENDERINGGROUPS = 0, Es.AUTOCLEAR = !0
  },
  43497: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    class ks {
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[Cs] !== ss && (ss ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[Cs] = ss, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(ss, Cs, ts, ks) {
        this._blendConstants[0] === ss && this._blendConstants[1] === Cs && this._blendConstants[2] === ts && this._blendConstants[3] === ks || (this._blendConstants[0] = ss, this._blendConstants[1] = Cs, this._blendConstants[2] = ts, this._blendConstants[3] = ks, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(ss, Cs, ts, ks) {
        const os = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[os + 0] === ss && this._blendFunctionParameters[os + 1] === Cs && this._blendFunctionParameters[os + 2] === ts && this._blendFunctionParameters[os + 3] === ks || (this._blendFunctionParameters[os + 0] = ss, this._blendFunctionParameters[os + 1] = Cs, this._blendFunctionParameters[os + 2] = ts, this._blendFunctionParameters[os + 3] = ks, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(ss, Cs) {
        const ts = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[ts + 0] === ss && this._blendEquationParameters[ts + 1] === Cs || (this._blendEquationParameters[ts + 0] = ss, this._blendEquationParameters[ts + 1] = Cs, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== Cs && (this._numTargets = Cs, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== ts && (this._blendDisabledTargetsMask = ts, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (ss.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === Cs || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (Cs > 1 && 0 !== ts && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & ts) ? ss.enable(ss.BLEND) : ss.disable(ss.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (ss.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (ss.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const ks = ss;
        if (this._isAlphaBlendDirty) {
          for (let os = 0; os < Cs; os++) {
            const Cs = os < this._numTargetEnabled ? os : 0;
            this._alphaBlend[Cs] && 0 === (ts & 1 << os) ? ks.enableIndexed(ss.BLEND, os) : ks.disableIndexed(ss.BLEND, os)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let ss = 0; ss < Cs; ss++) {
            const Cs = ss < this._numTargetEnabled ? 4 * ss : 0;
            ks.blendFuncSeparateIndexed(ss, this._blendFunctionParameters[Cs + 0], this._blendFunctionParameters[Cs + 1], this._blendFunctionParameters[Cs + 2], this._blendFunctionParameters[Cs + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let ss = 0; ss < Cs; ss++) {
            const Cs = ss < this._numTargetEnabled ? 2 * ss : 0;
            ks.blendEquationSeparateIndexed(ss, this._blendEquationParameters[Cs + 0], this._blendEquationParameters[Cs + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(ss, Cs) {
        let ts = 32774;
        switch (ss) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Cs);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Cs);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, Cs);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, Cs);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, Cs);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, Cs);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, Cs);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, Cs);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, Cs);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, Cs);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Cs);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, Cs);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, Cs);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, Cs);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, Cs);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, Cs);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Cs), ts = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Cs), ts = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, Cs);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, Cs)
        }
        this.setAlphaEquationParameters(ts, ts, Cs)
      }
    }
  },
  43758: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    class ks {}
    ks._IsPickingAvailable = !1
  },
  43680: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ht,
      h: () => Ot
    });
    var ks = ts(43686),
      os = ts(43478),
      Es = ts(43492),
      Ps = ts(40199),
      Os = ts(43692);
    class zs {
      constructor() {
        this._count = 0, this._data = {}
      }
      UW(ss) {
        this.clear(), ss.forEach(((ss, Cs) => this.add(ss, Cs)))
      }
      get(ss) {
        const Cs = this._data[ss];
        if (void 0 !== Cs) return Cs
      }
      getOrAddWithFactory(ss, Cs) {
        let ts = this.get(ss);
        return void 0 !== ts || (ts = Cs(ss), ts && this.add(ss, ts)), ts
      }
      getOrAdd(ss, Cs) {
        const ts = this.get(ss);
        return void 0 !== ts ? ts : (this.add(ss, Cs), Cs)
      }
      contains(ss) {
        return void 0 !== this._data[ss]
      }
      add(ss, Cs) {
        return void 0 === this._data[ss] && (this._data[ss] = Cs, ++this._count, !0)
      }
      set(ss, Cs) {
        return void 0 !== this._data[ss] && (this._data[ss] = Cs, !0)
      }
      getAndRemove(ss) {
        const Cs = this.get(ss);
        return void 0 !== Cs ? (delete this._data[ss], --this._count, Cs) : null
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
        for (const Cs in this._data) {
          ss(Cs, this._data[Cs])
        }
      }
      first(ss) {
        for (const Cs in this._data) {
          const ts = ss(Cs, this._data[Cs]);
          if (ts) return ts
        }
        return null
      }
    }
    var hs = ts(43616),
      ps = ts(40170),
      xs = ts(43697),
      Ds = ts(43710),
      qs = ts(43714);
    class fs {
      constructor(ss, Cs, ts, ks, os, Es) {
        this.source = ss, this.pointerX = Cs, this.pointerY = ts, this.meshUnderPointer = ks, this.sourceEvent = os, this.additionalData = Es
      }
      static CreateNew(ss, Cs, ts) {
        const ks = ss.JY();
        return new fs(ss, ks.pointerX, ks.pointerY, ks.meshUnderPointer || ss, Cs, ts)
      }
      static CreateNewFromSprite(ss, Cs, ts, ks) {
        return new fs(ss, Cs.pointerX, Cs.pointerY, Cs.meshUnderPointer, ts, ks)
      }
      static CreateNewFromScene(ss, Cs) {
        return new fs(null, ss.pointerX, ss.pointerY, ss.meshUnderPointer, Cs)
      }
      static CreateNewFromPrimitive(ss, Cs, ts, ks) {
        return new fs(ss, Cs.x, Cs.y, null, ts, ks)
      }
    }
    var Hs = ts(43722),
      Ts = ts(43726),
      Ms = ts(43729),
      ws = ts(43738),
      Xs = ts(43456),
      As = ts(40194),
      Ss = ts(43468),
      us = ts(43744);
    class ns {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const ss in ns.Triggers)
          if (Object.prototype.hasOwnProperty.call(ns.Triggers, ss)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const ss in ns.Triggers)
          if (Object.prototype.hasOwnProperty.call(ns.Triggers, ss)) {
            const Cs = parseInt(ss);
            if (Cs >= 1 && Cs <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(ss) {
        for (const Cs in ns.Triggers)
          if (Object.prototype.hasOwnProperty.call(ns.Triggers, Cs)) {
            if (parseInt(Cs) === ss) return !0
          } return !1
      }
    }
    ns.Triggers = {};
    var vs, ls, Vs, Gs, as, Fs, Bs, bs = ts(43752);
    ! function(ss) {
      ss[ss.Generic = 0] = "Generic", ss[ss.Keyboard = 1] = "Keyboard", ss[ss.Mouse = 2] = "Mouse", ss[ss.Touch = 3] = "Touch", ss[ss.DualShock = 4] = "DualShock", ss[ss.Xbox = 5] = "Xbox", ss[ss.Switch = 6] = "Switch", ss[ss.DualSense = 7] = "DualSense"
    }(vs || (vs = {})),
    function(ss) {
      ss[ss.Horizontal = 0] = "Horizontal", ss[ss.Vertical = 1] = "Vertical", ss[ss.LeftClick = 2] = "LeftClick", ss[ss.MiddleClick = 3] = "MiddleClick", ss[ss.RightClick = 4] = "RightClick", ss[ss.BrowserBack = 5] = "BrowserBack", ss[ss.BrowserForward = 6] = "BrowserForward", ss[ss.MouseWheelX = 7] = "MouseWheelX", ss[ss.MouseWheelY = 8] = "MouseWheelY", ss[ss.MouseWheelZ = 9] = "MouseWheelZ", ss[ss.Move = 12] = "Move"
    }(ls || (ls = {})),
    function(ss) {
      ss[ss.Horizontal = 0] = "Horizontal", ss[ss.Vertical = 1] = "Vertical", ss[ss.LeftClick = 2] = "LeftClick", ss[ss.MiddleClick = 3] = "MiddleClick", ss[ss.RightClick = 4] = "RightClick", ss[ss.BrowserBack = 5] = "BrowserBack", ss[ss.BrowserForward = 6] = "BrowserForward", ss[ss.MouseWheelX = 7] = "MouseWheelX", ss[ss.MouseWheelY = 8] = "MouseWheelY", ss[ss.MouseWheelZ = 9] = "MouseWheelZ", ss[ss.DeltaHorizontal = 10] = "DeltaHorizontal", ss[ss.DeltaVertical = 11] = "DeltaVertical"
    }(Vs || (Vs = {})),
    function(ss) {
      ss[ss.Cross = 0] = "Cross", ss[ss.Circle = 1] = "Circle", ss[ss.Square = 2] = "Square", ss[ss.Triangle = 3] = "Triangle", ss[ss.L1 = 4] = "L1", ss[ss.R1 = 5] = "R1", ss[ss.L2 = 6] = "L2", ss[ss.R2 = 7] = "R2", ss[ss.Share = 8] = "Share", ss[ss.Options = 9] = "Options", ss[ss.L3 = 10] = "L3", ss[ss.R3 = 11] = "R3", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.TouchPad = 17] = "TouchPad", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(Gs || (Gs = {})),
    function(ss) {
      ss[ss.Cross = 0] = "Cross", ss[ss.Circle = 1] = "Circle", ss[ss.Square = 2] = "Square", ss[ss.Triangle = 3] = "Triangle", ss[ss.L1 = 4] = "L1", ss[ss.R1 = 5] = "R1", ss[ss.L2 = 6] = "L2", ss[ss.R2 = 7] = "R2", ss[ss.Create = 8] = "Create", ss[ss.Options = 9] = "Options", ss[ss.L3 = 10] = "L3", ss[ss.R3 = 11] = "R3", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.TouchPad = 17] = "TouchPad", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(as || (as = {})),
    function(ss) {
      ss[ss.A = 0] = "A", ss[ss.B = 1] = "B", ss[ss.X = 2] = "X", ss[ss.Y = 3] = "Y", ss[ss.LB = 4] = "LB", ss[ss.RB = 5] = "RB", ss[ss.LT = 6] = "LT", ss[ss.RT = 7] = "RT", ss[ss.Back = 8] = "Back", ss[ss.Start = 9] = "Start", ss[ss.LS = 10] = "LS", ss[ss.RS = 11] = "RS", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.LStickXAxis = 17] = "LStickXAxis", ss[ss.LStickYAxis = 18] = "LStickYAxis", ss[ss.RStickXAxis = 19] = "RStickXAxis", ss[ss.RStickYAxis = 20] = "RStickYAxis"
    }(Fs || (Fs = {})),
    function(ss) {
      ss[ss.B = 0] = "B", ss[ss.A = 1] = "A", ss[ss.Y = 2] = "Y", ss[ss.X = 3] = "X", ss[ss.L = 4] = "L", ss[ss.R = 5] = "R", ss[ss.ZL = 6] = "ZL", ss[ss.ZR = 7] = "ZR", ss[ss.Minus = 8] = "Minus", ss[ss.Plus = 9] = "Plus", ss[ss.LS = 10] = "LS", ss[ss.RS = 11] = "RS", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.Capture = 17] = "Capture", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(Bs || (Bs = {}));
    var cs = ts(43756);
    class Ks {
      static CreateDeviceEvent(ss, Cs, ts, ks, os, Es, Ps) {
        switch (ss) {
          case vs.Keyboard:
            return this._CreateKeyboardEvent(ts, ks, os, Es);
          case vs.Mouse:
            if (ts === ls.MouseWheelX || ts === ls.MouseWheelY || ts === ls.MouseWheelZ) return this._CreateWheelEvent(ss, Cs, ts, ks, os, Es);
          case vs.Touch:
            return this._CreatePointerEvent(ss, Cs, ts, ks, os, Es, Ps);
          default:
            throw `Unable to generate event for device ${vs[ss]}`
        }
      }
      static _CreatePointerEvent(ss, Cs, ts, ks, os, Es, Ps) {
        const Os = this._CreateMouseEvent(ss, Cs, ts, ks, os, Es);
        ss === vs.Mouse ? (Os.deviceType = vs.Mouse, Os.pointerId = 1, Os.pointerType = "mouse") : (Os.deviceType = vs.Touch, Os.pointerId = Ps ?? Cs, Os.pointerType = "touch");
        let zs = 0;
        return zs += os.pollInput(ss, Cs, ls.LeftClick), zs += 2 * os.pollInput(ss, Cs, ls.RightClick), zs += 4 * os.pollInput(ss, Cs, ls.MiddleClick), Os.buttons = zs, ts === ls.Move ? Os.type = "pointermove" : ts >= ls.LeftClick && ts <= ls.RightClick && (Os.type = 1 === ks ? "pointerdown" : "pointerup", Os.button = ts - 2), Os
      }
      static _CreateWheelEvent(ss, Cs, ts, ks, os, Es) {
        const Ps = this._CreateMouseEvent(ss, Cs, ts, ks, os, Es);
        switch (Ps.pointerId = 1, Ps.type = "wheel", Ps.deltaMode = cs.b.DOM_DELTA_PIXEL, Ps.deltaX = 0, Ps.deltaY = 0, Ps.deltaZ = 0, ts) {
          case ls.MouseWheelX:
            Ps.deltaX = ks;
            break;
          case ls.MouseWheelY:
            Ps.deltaY = ks;
            break;
          case ls.MouseWheelZ:
            Ps.deltaZ = ks
        }
        return Ps
      }
      static _CreateMouseEvent(ss, Cs, ts, ks, os, Es) {
        const Ps = this._CreateEvent(Es),
          Os = os.pollInput(ss, Cs, ls.Horizontal),
          zs = os.pollInput(ss, Cs, ls.Vertical);
        return Es ? (Ps.movementX = 0, Ps.movementY = 0, Ps.offsetX = Ps.movementX - Es.getBoundingClientRect().x, Ps.offsetY = Ps.movementY - Es.getBoundingClientRect().y) : (Ps.movementX = os.pollInput(ss, Cs, 10), Ps.movementY = os.pollInput(ss, Cs, 11), Ps.offsetX = 0, Ps.offsetY = 0), this._CheckNonCharacterKeys(Ps, os), Ps.clientX = Os, Ps.clientY = zs, Ps.x = Os, Ps.y = zs, Ps.deviceType = ss, Ps.deviceSlot = Cs, Ps.inputIndex = ts, Ps
      }
      static _CreateKeyboardEvent(ss, Cs, ts, ks) {
        const os = this._CreateEvent(ks);
        return this._CheckNonCharacterKeys(os, ts), os.deviceType = vs.Keyboard, os.deviceSlot = 0, os.inputIndex = ss, os.type = 1 === Cs ? "keydown" : "keyup", os.key = String.fromCharCode(ss), os.keyCode = ss, os
      }
      static _CheckNonCharacterKeys(ss, Cs) {
        const ts = Cs.isDeviceAvailable(vs.Keyboard),
          ks = ts && 1 === Cs.pollInput(vs.Keyboard, 0, 18),
          os = ts && 1 === Cs.pollInput(vs.Keyboard, 0, 17),
          Es = ts && (1 === Cs.pollInput(vs.Keyboard, 0, 91) || 1 === Cs.pollInput(vs.Keyboard, 0, 92) || 1 === Cs.pollInput(vs.Keyboard, 0, 93)),
          Ps = ts && 1 === Cs.pollInput(vs.Keyboard, 0, 16);
        ss.altKey = ks, ss.ctrlKey = os, ss.metaKey = Es, ss.shiftKey = Ps
      }
      static _CreateEvent(ss) {
        const Cs = {
          preventDefault: () => {}
        };
        return Cs.target = ss, Cs
      }
    }
    class Rs {
      constructor(ss, Cs, ts) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(ss, Cs, ((ss, Cs, ks, os) => {
          const Es = Ks.CreateDeviceEvent(ss, Cs, ks, os, this);
          ts(ss, Cs, Es)
        })) : this._createDummyNativeInput()
      }
      pollInput(ss, Cs, ts) {
        return this._nativeInput.pollInput(ss, Cs, ts)
      }
      isDeviceAvailable(ss) {
        return ss === vs.Mouse || ss === vs.Touch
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
    const Ls = Object.keys(ls).length / 2;
    class gs {
      constructor(ss, Cs, ts, os) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = ks.h.IsSafari(), this._usingMacOs = (0, Xs.e)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = ss => {}, this._keyboardUpEvent = ss => {}, this._keyboardBlurEvent = ss => {}, this._pointerMoveEvent = ss => {}, this._pointerDownEvent = ss => {}, this._pointerUpEvent = ss => {}, this._pointerCancelEvent = ss => {}, this._pointerCancelTouch = ss => {}, this._pointerLeaveEvent = ss => {}, this._pointerWheelEvent = ss => {}, this._pointerBlurEvent = ss => {}, this._pointerMacOsChromeOutEvent = ss => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, Xs.e)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, Xs.e)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = ss => {}, this._gamepadDisconnectedEvent = ss => {}, this._eventPrefix = ks.h.GetPointerPrefix(ss), this._engine = ss, this._onDeviceConnected = Cs, this._onDeviceDisconnected = ts, this._onInputChanged = os, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(ss, Cs, ts) {
        const os = this._inputs[ss][Cs];
        if (!os) throw `Unable to find device ${vs[ss]}`;
        ss >= vs.DualShock && ss <= vs.DualSense && this._updateDevice(ss, Cs, ts);
        const Es = os[ts];
        if (void 0 === Es) throw `Unable to find input ${ts} for device ${vs[ss]} in slot ${Cs}`;
        return ts === ls.Move && ks.h.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Es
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
                for (const Cs in ss) {
                  const ts = ss[+Cs];
                  if (ts)
                    for (let ss = 0; ss < ts.length; ss++) ts[ss] = 0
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
          for (const Cs of ss) Cs && this._addGamePad(Cs)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(vs.Mouse, 0, 0, 0)
      }
      _addGamePad(ss) {
        const Cs = this._getGamepadDeviceType(ss.id),
          ts = ss.index;
        this._gamepads = this._gamepads || new Array(ss.index + 1), this._registerDevice(Cs, ts, ss.buttons.length + ss.axes.length), this._gamepads[ts] = Cs
      }
      _addPointerDevice(ss, Cs, ts, ks) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(ss, Cs, Ls);
        const os = this._inputs[ss][Cs];
        os[0] = ts, os[1] = ks
      }
      _registerDevice(ss, Cs, ts) {
        if (void 0 === Cs) throw `Unable to register device ${vs[ss]} to undefined slot.`;
        if (this._inputs[ss] || (this._inputs[ss] = {}), !this._inputs[ss][Cs]) {
          const ks = new Array(ts);
          ks.fill(0), this._inputs[ss][Cs] = ks, this._onDeviceConnected(ss, Cs)
        }
      }
      _unregisterDevice(ss, Cs) {
        this._inputs[ss][Cs] && (delete this._inputs[ss][Cs], this._onDeviceDisconnected(ss, Cs))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = ss => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(vs.Keyboard, 0, 255));
          const Cs = this._inputs[vs.Keyboard][0];
          if (Cs) {
            Cs[ss.keyCode] = 1;
            const ts = ss;
            ts.inputIndex = ss.keyCode, this._usingMacOs && ss.metaKey && "Meta" !== ss.key && (this._metaKeys.includes(ss.keyCode) || this._metaKeys.push(ss.keyCode)), this._onInputChanged(vs.Keyboard, 0, ts)
          }
        }, this._keyboardUpEvent = ss => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(vs.Keyboard, 0, 255));
          const Cs = this._inputs[vs.Keyboard][0];
          if (Cs) {
            Cs[ss.keyCode] = 0;
            const ts = ss;
            if (ts.inputIndex = ss.keyCode, this._usingMacOs && "Meta" === ss.key && this._metaKeys.length > 0) {
              for (const ss of this._metaKeys) {
                const ts = Ks.CreateDeviceEvent(vs.Keyboard, 0, ss, 0, this, this._elementToAttachTo);
                Cs[ss] = 0, this._onInputChanged(vs.Keyboard, 0, ts)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(vs.Keyboard, 0, ts)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const ss = this._inputs[vs.Keyboard][0];
            for (let Cs = 0; Cs < ss.length; Cs++)
              if (0 !== ss[Cs]) {
                ss[Cs] = 0;
                const ts = Ks.CreateDeviceEvent(vs.Keyboard, 0, Cs, 0, this, this._elementToAttachTo);
                this._onInputChanged(vs.Keyboard, 0, ts)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, Xs.e)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let ks = 0; ks < this._maxTouchPoints; ks++) this._activeTouchIds[ks] = -1;
        this._pointerMoveEvent = ss => {
          const Cs = this._getPointerType(ss);
          let ts = Cs === vs.Mouse ? 0 : this._activeTouchIds.indexOf(ss.pointerId);
          if (Cs === vs.Touch && -1 === ts) {
            if (0 === ss.buttons) return;
            const os = this._activeTouchIds.indexOf(-1);
            if (!(os >= 0)) return void ks.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            ts = os, this._activeTouchIds[os] = ss.pointerId, this._onDeviceConnected(Cs, ts)
          }
          this._inputs[Cs] || (this._inputs[Cs] = {}), this._inputs[Cs][ts] || this._addPointerDevice(Cs, ts, ss.clientX, ss.clientY);
          const os = this._inputs[Cs][ts];
          if (os) {
            const ks = ss;
            ks.inputIndex = ls.Move, os[ls.Horizontal] = ss.clientX, os[ls.Vertical] = ss.clientY, Cs === vs.Touch && 0 === os[ls.LeftClick] && (os[ls.LeftClick] = 1), void 0 === ss.pointerId && (ss.pointerId = this._mouseId), this._onInputChanged(Cs, ts, ks), this._usingSafari || -1 === ss.button || (ks.inputIndex = ss.button + 2, os[ss.button + 2] = os[ss.button + 2] ? 0 : 1, this._onInputChanged(Cs, ts, ks))
          }
        }, this._pointerDownEvent = ss => {
          const Cs = this._getPointerType(ss);
          let ts = Cs === vs.Mouse ? 0 : ss.pointerId;
          if (Cs === vs.Touch) {
            let Cs = this._activeTouchIds.indexOf(ss.pointerId);
            if (-1 === Cs && (Cs = this._activeTouchIds.indexOf(-1)), !(Cs >= 0)) return void ks.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            ts = Cs, this._activeTouchIds[Cs] = ss.pointerId
          }
          this._inputs[Cs] || (this._inputs[Cs] = {}), this._inputs[Cs][ts] ? Cs === vs.Touch && this._onDeviceConnected(Cs, ts) : this._addPointerDevice(Cs, ts, ss.clientX, ss.clientY);
          const os = this._inputs[Cs][ts];
          if (os) {
            const ks = os[ls.Horizontal],
              Ps = os[ls.Vertical];
            if (Cs === vs.Mouse) {
              if (void 0 === ss.pointerId && (ss.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (Es) {}
            } else if (ss.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(ss.pointerId)
            } catch (Es) {}
            os[ls.Horizontal] = ss.clientX, os[ls.Vertical] = ss.clientY, os[ss.button + 2] = 1;
            const Os = ss;
            Os.inputIndex = ss.button + 2, this._onInputChanged(Cs, ts, Os), ks === ss.clientX && Ps === ss.clientY || (Os.inputIndex = ls.Move, this._onInputChanged(Cs, ts, Os))
          }
        }, this._pointerUpEvent = ss => {
          const Cs = this._getPointerType(ss),
            ts = Cs === vs.Mouse ? 0 : this._activeTouchIds.indexOf(ss.pointerId);
          if (Cs === vs.Touch) {
            if (-1 === ts) return;
            this._activeTouchIds[ts] = -1
          }
          const ks = this._inputs[Cs]?.[ts];
          let os = ss.button,
            Es = ks && 0 !== ks[os + 2];
          if (!Es && this._isUsingFirefox && this._usingMacOs && ks && (os = 2 === os ? 0 : 2, Es = 0 !== ks[os + 2]), Es) {
            const Es = ks[ls.Horizontal],
              Ps = ks[ls.Vertical];
            ks[ls.Horizontal] = ss.clientX, ks[ls.Vertical] = ss.clientY, ks[os + 2] = 0;
            const Os = ss;
            void 0 === ss.pointerId && (ss.pointerId = this._mouseId), Es === ss.clientX && Ps === ss.clientY || (Os.inputIndex = ls.Move, this._onInputChanged(Cs, ts, Os)), Os.inputIndex = os + 2, Cs === vs.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : ss.pointerId && this._elementToAttachTo.hasPointerCapture?.(ss.pointerId) && this._elementToAttachTo.releasePointerCapture(ss.pointerId), this._onInputChanged(Cs, ts, Os), Cs === vs.Touch && this._onDeviceDisconnected(Cs, ts)
          }
        }, this._pointerCancelTouch = ss => {
          const Cs = this._activeTouchIds.indexOf(ss);
          if (-1 === Cs) return;
          this._elementToAttachTo.hasPointerCapture?.(ss) && this._elementToAttachTo.releasePointerCapture(ss), this._inputs[vs.Touch][Cs][ls.LeftClick] = 0;
          const ts = Ks.CreateDeviceEvent(vs.Touch, Cs, ls.LeftClick, 0, this, this._elementToAttachTo, ss);
          this._onInputChanged(vs.Touch, Cs, ts), this._activeTouchIds[Cs] = -1, this._onDeviceDisconnected(vs.Touch, Cs)
        }, this._pointerCancelEvent = ss => {
          if ("mouse" === ss.pointerType) {
            const ss = this._inputs[vs.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Cs = ls.LeftClick; Cs <= ls.BrowserForward; Cs++)
              if (1 === ss[Cs]) {
                ss[Cs] = 0;
                const ts = Ks.CreateDeviceEvent(vs.Mouse, 0, Cs, 0, this, this._elementToAttachTo);
                this._onInputChanged(vs.Mouse, 0, ts)
              }
          } else this._pointerCancelTouch(ss.pointerId)
        }, this._pointerLeaveEvent = ss => {
          "pen" === ss.pointerType && this._pointerCancelTouch(ss.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let ss = !1;
        const Cs = function() {};
        try {
          const ts = Object.defineProperty({}, "passive", {
            get: function() {
              ss = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", Cs, ts), this._elementToAttachTo.removeEventListener("test", Cs, ts)
        } catch (ts) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(vs.Mouse)) {
            const ss = this._inputs[vs.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Cs = ls.LeftClick; Cs <= ls.BrowserForward; Cs++)
              if (1 === ss[Cs]) {
                ss[Cs] = 0;
                const ts = Ks.CreateDeviceEvent(vs.Mouse, 0, Cs, 0, this, this._elementToAttachTo);
                this._onInputChanged(vs.Mouse, 0, ts)
              }
          }
          if (this.isDeviceAvailable(vs.Touch)) {
            const ss = this._inputs[vs.Touch];
            for (let Cs = 0; Cs < this._activeTouchIds.length; Cs++) {
              const ts = this._activeTouchIds[Cs];
              if (this._elementToAttachTo.hasPointerCapture?.(ts) && this._elementToAttachTo.releasePointerCapture(ts), -1 !== ts && 1 === ss[Cs]?.[ls.LeftClick]) {
                ss[Cs][ls.LeftClick] = 0;
                const ks = Ks.CreateDeviceEvent(vs.Touch, Cs, ls.LeftClick, 0, this, this._elementToAttachTo, ts);
                this._onInputChanged(vs.Touch, Cs, ks), this._activeTouchIds[Cs] = -1, this._onDeviceDisconnected(vs.Touch, Cs)
              }
            }
          }
        }, this._pointerWheelEvent = ss => {
          const Cs = vs.Mouse;
          this._inputs[Cs] || (this._inputs[Cs] = []), this._inputs[Cs][0] || (this._pointerActive = !0, this._registerDevice(Cs, 0, Ls));
          const ts = this._inputs[Cs][0];
          if (ts) {
            ts[ls.MouseWheelX] = ss.deltaX || 0, ts[ls.MouseWheelY] = ss.deltaY || ss.wheelDelta || 0, ts[ls.MouseWheelZ] = ss.deltaZ || 0;
            const ks = ss;
            void 0 === ss.pointerId && (ss.pointerId = this._mouseId), 0 !== ts[ls.MouseWheelX] && (ks.inputIndex = ls.MouseWheelX, this._onInputChanged(Cs, 0, ks)), 0 !== ts[ls.MouseWheelY] && (ks.inputIndex = ls.MouseWheelY, this._onInputChanged(Cs, 0, ks)), 0 !== ts[ls.MouseWheelZ] && (ks.inputIndex = ls.MouseWheelZ, this._onInputChanged(Cs, 0, ks))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = ss => {
          ss.buttons > 1 && this._pointerCancelEvent(ss)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!ss && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(vs.Mouse)) {
            const ss = this._inputs[vs.Mouse][0];
            ss[ls.MouseWheelX] = 0, ss[ls.MouseWheelY] = 0, ss[ls.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = ss => {
          this._addGamePad(ss.gamepad)
        }, this._gamepadDisconnectedEvent = ss => {
          if (this._gamepads) {
            const Cs = this._getGamepadDeviceType(ss.gamepad.id),
              ts = ss.gamepad.index;
            this._unregisterDevice(Cs, ts), delete this._gamepads[ts]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(ss, Cs, ts) {
        const ks = navigator.getGamepads()[Cs];
        if (ks && ss === this._gamepads[Cs]) {
          const os = this._inputs[ss][Cs];
          ts >= ks.buttons.length ? os[ts] = ks.axes[ts - ks.buttons.length].valueOf() : os[ts] = ks.buttons[ts].value
        }
      }
      _getGamepadDeviceType(ss) {
        return -1 !== ss.indexOf("054c") ? -1 !== ss.indexOf("0ce6") ? vs.DualSense : vs.DualShock : -1 !== ss.indexOf("Xbox One") || -1 !== ss.search("Xbox 360") || -1 !== ss.search("xinput") || -1 !== ss.indexOf("045e") && -1 === ss.indexOf("Surface Dock") ? vs.Xbox : -1 !== ss.indexOf("057e") ? vs.Switch : vs.Generic
      }
      _getPointerType(ss) {
        let Cs = vs.Mouse;
        return ("touch" === ss.pointerType || "pen" === ss.pointerType || ss.touches) && (Cs = vs.Touch), Cs
      }
    }
    class Us {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = Cs, this.deviceSlot = ts, this.onInputChangedObservable = new Ps.e, this._deviceInputSystem = ss
      }
      getInput(ss) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, ss)
      }
    }
    class ys {
      constructor(ss) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = ss => {
          for (let Cs = 0; Cs < this._devices.length; Cs++) {
            const ts = this._devices[Cs];
            for (const ks in ts) {
              const ts = +ks;
              ss._addDevice(new Us(this._deviceInputSystem, Cs, ts))
            }
          }
          this._registeredManagers.push(ss)
        }, this.unregisterManager = ss => {
          const Cs = this._registeredManagers.indexOf(ss);
          Cs > -1 && this._registeredManagers.splice(Cs, 1)
        };
        const Cs = Object.keys(vs).length / 2;
        this._devices = new Array(Cs);
        const ts = (ss, Cs) => {
            this._devices[ss] || (this._devices[ss] = new Array), this._devices[ss][Cs] || (this._devices[ss][Cs] = Cs);
            for (const ts of this._registeredManagers) {
              const ks = new Us(this._deviceInputSystem, ss, Cs);
              ts._addDevice(ks)
            }
          },
          ks = (ss, Cs) => {
            this._devices[ss]?.[Cs] && delete this._devices[ss][Cs];
            for (const ts of this._registeredManagers) ts._removeDevice(ss, Cs)
          },
          os = (ss, Cs, ts) => {
            if (ts)
              for (const ks of this._registeredManagers) ks._onInputChanged(ss, Cs, ts)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new Rs(ts, ks, os) : this._deviceInputSystem = new gs(ss, ts, ks, os)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class Ws {
      getDeviceSource(ss, Cs) {
        if (void 0 === Cs) {
          if (void 0 === this._firstDevice[ss]) return null;
          Cs = this._firstDevice[ss]
        }
        return this._devices[ss] && void 0 !== this._devices[ss][Cs] ? this._devices[ss][Cs] : null
      }
      getDeviceSources(ss) {
        return this._devices[ss] ? this._devices[ss].filter((ss => !!ss)) : []
      }
      constructor(ss) {
        const Cs = Object.keys(vs).length / 2;
        this._devices = new Array(Cs), this._firstDevice = new Array(Cs), this._engine = ss, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new ys(ss)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Ps.e((ss => {
          for (const Cs of this._devices)
            if (Cs)
              for (const ts of Cs) ts && this.onDeviceConnectedObservable.notifyObserver(ss, ts)
        })), this.onDeviceDisconnectedObservable = new Ps.e, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = ss.mY.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.mY.remove(this._onDisposeObserver)
      }
      _addDevice(ss) {
        this._devices[ss.deviceType] || (this._devices[ss.deviceType] = []), this._devices[ss.deviceType][ss.deviceSlot] || (this._devices[ss.deviceType][ss.deviceSlot] = ss, this._updateFirstDevices(ss.deviceType)), this.onDeviceConnectedObservable.notifyObservers(ss)
      }
      _removeDevice(ss, Cs) {
        const ts = this._devices[ss]?.[Cs];
        this.onDeviceDisconnectedObservable.notifyObservers(ts), this._devices[ss]?.[Cs] && delete this._devices[ss][Cs], this._updateFirstDevices(ss)
      }
      _onInputChanged(ss, Cs, ts) {
        this._devices[ss]?.[Cs]?.onInputChangedObservable.notifyObservers(ts)
      }
      _updateFirstDevices(ss) {
        switch (ss) {
          case vs.Keyboard:
          case vs.Mouse:
            this._firstDevice[ss] = 0;
            break;
          case vs.Touch:
          case vs.DualSense:
          case vs.DualShock:
          case vs.Xbox:
          case vs.Switch:
          case vs.Generic: {
            delete this._firstDevice[ss];
            const Cs = this._devices[ss];
            if (Cs)
              for (let ts = 0; ts < Cs.length; ts++)
                if (Cs[ts]) {
                  this._firstDevice[ss] = ts;
                  break
                } break
          }
        }
      }
    }
    var is = ts(43758);
    class rs {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get qx() {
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
      set qx(ss) {
        this._doubleClick = ss
      }
      set hasSwiped(ss) {
        this._hasSwiped = ss
      }
      set ignore(ss) {
        this._ignore = ss
      }
    }
    class Zs {
      constructor(ss) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new ps.n(0, 0), this._previousStartingPointerPosition = new ps.n(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = ss || As.e.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(ss) {
        return this._meshUnderPointerId[ss] || null
      }
      get unTranslatedPointer() {
        return new ps.n(this._unTranslatedPointerX, this._unTranslatedPointerY)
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
        const Cs = this._scene.zH().getInputElementClientRect();
        Cs && (this._pointerX = ss.clientX - Cs.left, this._pointerY = ss.clientY - Cs.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(ss, Cs) {
        const ts = this._scene,
          ks = ts.zH(),
          os = ks.getInputElement();
        os && (os.tabIndex = ks.canvasTabIndex, ts.doNotHandleCursors || (os.style.cursor = ts.defaultCursor)), this._setCursorAndPointerOverMesh(ss, Cs, ts);
        for (const Os of ts._pointerMoveStage) {
          ss = ss || this._pickMove(Cs);
          const ts = !!ss?.pickedMesh;
          ss = Os.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, ts, os)
        }
        const Es = Cs.inputIndex >= ls.MouseWheelX && Cs.inputIndex <= ls.MouseWheelZ ? us.c.POINTERWHEEL : us.c.POINTERMOVE;
        let Ps;
        ts.onPointerMove && (ss = ss || this._pickMove(Cs), ts.onPointerMove(Cs, ss, Es)), ss ? (Ps = new us.h(Es, Cs, ss), this._setRayOnPointerInfo(ss, Cs)) : (Ps = new us.h(Es, Cs, null, this), this._movePointerInfo = Ps), ts.onPointerObservable.hasObservers() && ts.onPointerObservable.notifyObservers(Ps, Es)
      }
      _setRayOnPointerInfo(ss, Cs) {
        const ts = this._scene;
        ss && is.d._IsPickingAvailable && (ss.ray || (ss.ray = ts.createPickingRay(Cs.offsetX, Cs.offsetY, ps.b.Identity(), ts.activeCamera)))
      }
      _addCameraPointerObserver(ss, Cs) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(ss, Cs)
      }
      _removeCameraPointerObserver(ss) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(ss)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(ss, Cs, ts) {
        const ks = this._scene,
          os = new us.g(ts, Cs, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return ss && (os.originalPickingInfo = ss, os.ray = ss.ray, "xr-near" === Cs.pointerType && ss.originMesh && (os.nearInteractionPickingInfo = ss)), ks.onPrePointerObservable.notifyObservers(os, ts), !!os.skipOnPointerObservable
      }
      _pickMove(ss) {
        const Cs = this._scene,
          ts = Cs.Uq(this._unTranslatedPointerX, this._unTranslatedPointerY, Cs.pointerMovePredicate, Cs.pointerMoveFastCheck, Cs.cameraToUseForPointers, Cs.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(ts, ss, Cs), ts
      }
      _updateMeshUnderPointer() {
        const ss = this._scene;
        if (!ss.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || ss.skipPointerMovePicking || !ss.cameraToUseForPointers && !ss.activeCamera) return;
        this._ensurePointerMovePredicate();
        const Cs = this._pointerX,
          ts = this._pointerY,
          ks = this._unTranslatedPointerX,
          os = this._unTranslatedPointerY;
        for (const Es of this._latestPointerMoveEvents.values()) this._pointerX = Es.pointerX, this._pointerY = Es.pointerY, this._unTranslatedPointerX = Es.unTranslatedPointerX, this._unTranslatedPointerY = Es.unTranslatedPointerY, this._pickMove(Es.event);
        this._pointerX = Cs, this._pointerY = ts, this._unTranslatedPointerX = ks, this._unTranslatedPointerY = os
      }
      _ensurePointerMovePredicate() {
        const ss = this._scene;
        ss.pointerMovePredicate || (ss.pointerMovePredicate = Cs => (Cs._isPointerMovePickable ?? Cs.TT) && Cs.isVisible && Cs.isReady() && Cs.isEnabled() && (Cs.enablePointerMoveEvents || ss.constantlyUpdateMeshUnderPointer || null !== Cs._getActionManagerForTrigger()) && (!ss.cameraToUseForPointers || 0 !== (ss.cameraToUseForPointers.layerMask & Cs.layerMask)))
      }
      _setCursorAndPointerOverMesh(ss, Cs, ts) {
        const ks = ts.zH().getInputElement();
        if (ss?.pickedMesh) {
          if (this.setPointerOverMesh(ss.pickedMesh, Cs.pointerId, ss, Cs), !ts.doNotHandleCursors && ks && this._pointerOverMesh) {
            const ss = this._pointerOverMesh._getActionManagerForTrigger();
            ss && ss.hasPointerTriggers && (ks.style.cursor = ss.hoverCursor || ts.hoverCursor)
          }
        } else this.setPointerOverMesh(null, Cs.pointerId, ss, Cs)
      }
      simulatePointerMove(ss, Cs) {
        const ts = new PointerEvent("pointermove", Cs);
        ts.inputIndex = ls.Move, this._checkPrePointerObservable(ss, ts, us.c.POINTERMOVE) || this._processPointerMove(ss, ts)
      }
      simulatePointerDown(ss, Cs) {
        const ts = new PointerEvent("pointerdown", Cs);
        ts.inputIndex = ts.button + 2, this._checkPrePointerObservable(ss, ts, us.c.POINTERDOWN) || this._processPointerDown(ss, ts)
      }
      _processPointerDown(ss, Cs) {
        const ts = this._scene;
        if (ss?.pickedMesh) {
          this._pickedDownMesh = ss.pickedMesh;
          const ks = ss.pickedMesh._getActionManagerForTrigger();
          if (ks) {
            if (ks.hasPickTriggers) switch (ks.processTrigger(5, new fs(ss.pickedMesh, ts.pointerX, ts.pointerY, ss.pickedMesh, Cs, ss)), Cs.button) {
              case 0:
                ks.processTrigger(2, new fs(ss.pickedMesh, ts.pointerX, ts.pointerY, ss.pickedMesh, Cs, ss));
                break;
              case 1:
                ks.processTrigger(4, new fs(ss.pickedMesh, ts.pointerX, ts.pointerY, ss.pickedMesh, Cs, ss));
                break;
              case 2:
                ks.processTrigger(3, new fs(ss.pickedMesh, ts.pointerX, ts.pointerY, ss.pickedMesh, Cs, ss))
            }
            ks.hasSpecificTrigger(8) && window.setTimeout((() => {
              const ss = ts.Uq(this._unTranslatedPointerX, this._unTranslatedPointerY, (ss => ss.TT && ss.isVisible && ss.isReady() && ss.actionManager && ss.actionManager.hasSpecificTrigger(8) && ss === this._pickedDownMesh), !1, ts.cameraToUseForPointers);
              ss?.pickedMesh && ks && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > Zs.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, ks.processTrigger(8, fs.CreateNew(ss.pickedMesh, Cs)))
            }), Zs.LongPressDelay)
          }
        } else
          for (const Es of ts._pointerDownStage) ss = Es.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, Cs, !1);
        let ks;
        const os = us.c.POINTERDOWN;
        ss ? (ts.onPointerDown && ts.onPointerDown(Cs, ss, os), ks = new us.h(os, Cs, ss), this._setRayOnPointerInfo(ss, Cs)) : ks = new us.h(os, Cs, null, this), ts.onPointerObservable.hasObservers() && ts.onPointerObservable.notifyObservers(ks, os)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(ss, Cs, ts) {
        const ks = new PointerEvent("pointerup", Cs);
        ks.inputIndex = ls.Move;
        const os = new rs;
        ts ? os.qx = !0 : os.singleClick = !0, this._checkPrePointerObservable(ss, ks, us.c.POINTERUP) || this._processPointerUp(ss, ks, os)
      }
      _processPointerUp(ss, Cs, ts) {
        const ks = this._scene;
        if (ss?.pickedMesh) {
          if (this._pickedUpMesh = ss.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (ks.onPointerPick && ks.onPointerPick(Cs, ss), ts.singleClick && !ts.ignore && ks.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const ts = us.c.POINTERPICK,
              os = new us.h(ts, Cs, ss);
            this._setRayOnPointerInfo(ss, Cs), ks.onPointerObservable.notifyObservers(os, ts)
          }
          const os = ss.pickedMesh._getActionManagerForTrigger();
          if (os && !ts.ignore) {
            os.processTrigger(7, fs.CreateNew(ss.pickedMesh, Cs, ss)), !ts.hasSwiped && ts.singleClick && os.processTrigger(1, fs.CreateNew(ss.pickedMesh, Cs, ss));
            const ks = ss.pickedMesh._getActionManagerForTrigger(6);
            ts.qx && ks && ks.processTrigger(6, fs.CreateNew(ss.pickedMesh, Cs, ss))
          }
        } else if (!ts.ignore)
          for (const os of ks._pointerUpStage) ss = os.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, Cs, ts.qx);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const ss = this._pickedDownMesh._getActionManagerForTrigger(16);
          ss && ss.processTrigger(16, fs.CreateNew(this._pickedDownMesh, Cs))
        }
        if (!ts.ignore) {
          const os = new us.h(us.c.POINTERUP, Cs, ss);
          if (this._setRayOnPointerInfo(ss, Cs), ks.onPointerObservable.notifyObservers(os, us.c.POINTERUP), ks.onPointerUp && ks.onPointerUp(Cs, ss, us.c.POINTERUP), !ts.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let os = 0;
            if (ts.singleClick ? os = us.c.POINTERTAP : ts.qx && (os = us.c.POINTERDOUBLETAP), os) {
              const ts = new us.h(os, Cs, ss);
              ks.onPointerObservable.hasObservers() && ks.onPointerObservable.hasSpecificMask(os) && ks.onPointerObservable.notifyObservers(ts, os)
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
          Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const os = this._scene,
          Es = os.zH();
        ks || (ks = Es.getInputElement()), this._alreadyAttached && this.detachControl(), ks && (this._alreadyAttachedTo = ks), this._deviceSourceManager = new Ws(Es), this._initActionManager = ss => {
          if (!this._meshPickProceed) {
            const Cs = os.skipPointerUpPicking || 0 === os._registeredActions && !this._checkForPicking() && !os.onPointerUp ? null : os.Uq(this._unTranslatedPointerX, this._unTranslatedPointerY, os.pointerUpPredicate, os.pointerUpFastCheck, os.cameraToUseForPointers, os.pointerUpTrianglePredicate);
            this._currentPickResult = Cs, Cs && (ss = Cs.hit && Cs.pickedMesh ? Cs.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return ss
        }, this._delayedSimpleClick = (ss, Cs, ts) => {
          if ((Date.now() - this._previousStartingPointerTime > Zs.DoubleClickDelay && !this._doubleClickOccured || ss !== this._previousButtonPressed) && (this._doubleClickOccured = !1, Cs.singleClick = !0, Cs.ignore = !1, this._delayedClicks[ss])) {
            const Cs = this._delayedClicks[ss].evt,
              ts = us.c.POINTERTAP,
              ks = new us.h(ts, Cs, this._currentPickResult);
            os.onPointerObservable.hasObservers() && os.onPointerObservable.hasSpecificMask(ts) && os.onPointerObservable.notifyObservers(ks, ts), this._delayedClicks[ss] = null
          }
        }, this._initClickEvent = (ss, Cs, ts, ks) => {
          const os = new rs;
          this._currentPickResult = null;
          let Es = null,
            Ps = ss.hasSpecificMask(us.c.POINTERPICK) || Cs.hasSpecificMask(us.c.POINTERPICK) || ss.hasSpecificMask(us.c.POINTERTAP) || Cs.hasSpecificMask(us.c.POINTERTAP) || ss.hasSpecificMask(us.c.POINTERDOUBLETAP) || Cs.hasSpecificMask(us.c.POINTERDOUBLETAP);
          !Ps && ns && (Es = this._initActionManager(Es, os), Es && (Ps = Es.hasPickTriggers));
          let Os = !1;
          if (Ps = Ps && !this._isMultiTouchGesture, Ps) {
            const Ps = ts.button;
            if (os.hasSwiped = this._isPointerSwiping(), !os.hasSwiped) {
              let zs = !Zs.ExclusiveDoubleClickMode;
              if (zs || (zs = !ss.hasSpecificMask(us.c.POINTERDOUBLETAP) && !Cs.hasSpecificMask(us.c.POINTERDOUBLETAP), zs && !ns.HasSpecificTrigger(6) && (Es = this._initActionManager(Es, os), Es && (zs = !Es.hasSpecificTrigger(6)))), zs)(Date.now() - this._previousStartingPointerTime > Zs.DoubleClickDelay || Ps !== this._previousButtonPressed) && (os.singleClick = !0, ks(os, this._currentPickResult), Os = !0);
              else {
                const ss = {
                  evt: ts,
                  clickInfo: os,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, Ps, os, ks), Zs.DoubleClickDelay)
                };
                this._delayedClicks[Ps] = ss
              }
              let hs = ss.hasSpecificMask(us.c.POINTERDOUBLETAP) || Cs.hasSpecificMask(us.c.POINTERDOUBLETAP);
              !hs && ns.HasSpecificTrigger(6) && (Es = this._initActionManager(Es, os), Es && (hs = Es.hasSpecificTrigger(6))), hs && (Ps === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < Zs.DoubleClickDelay && !this._doubleClickOccured ? (os.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Ps, Zs.ExclusiveDoubleClickMode ? (this._delayedClicks[Ps] && (clearTimeout(this._delayedClicks[Ps]?.timeoutId), this._delayedClicks[Ps] = null), ks(os, this._previousPickResult)) : ks(os, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, os.qx = !0, os.ignore = !1, Zs.ExclusiveDoubleClickMode && this._delayedClicks[Ps] && (clearTimeout(this._delayedClicks[Ps]?.timeoutId), this._delayedClicks[Ps] = null), ks(os, this._currentPickResult)), Os = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Ps))
            }
          }
          Os || ks(os, this._currentPickResult)
        }, this._onPointerMove = ss => {
          if (this._updatePointerPosition(ss), this._latestPointerMoveEvents.set(ss.pointerId, {
              event: ss,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > Zs.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > Zs.DragMovementThreshold), Es.isPointerLock && Es._verifyPointerLock(), this._checkPrePointerObservable(null, ss, ss.inputIndex >= ls.MouseWheelX && ss.inputIndex <= ls.MouseWheelZ ? us.c.POINTERWHEEL : us.c.POINTERMOVE)) return;
          if (!os.cameraToUseForPointers && !os.activeCamera) return;
          if (os.skipPointerMovePicking) return void this._processPointerMove(new qs.c, ss);
          this._ensurePointerMovePredicate();
          const Cs = os._registeredActions > 0 || os.constantlyUpdateMeshUnderPointer ? this._pickMove(ss) : null;
          this._processPointerMove(Cs, ss)
        }, this._onPointerDown = ss => {
          const Cs = this._activePointerIds.indexOf(-1);
          if (-1 === Cs ? this._activePointerIds.push(ss.pointerId) : this._activePointerIds[Cs] = ss.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, Zs.ExclusiveDoubleClickMode)
            for (let ks = 0; ks < this._delayedClicks.length; ks++)
              if (this._delayedClicks[ks])
                if (ss.button === ks) clearTimeout(this._delayedClicks[ks]?.timeoutId);
                else {
                  const ss = this._delayedClicks[ks].clickInfo;
                  this._doubleClickOccured = !1, ss.singleClick = !0, ss.ignore = !1;
                  const Cs = this._delayedClicks[ks].evt,
                    ts = us.c.POINTERTAP,
                    Es = new us.h(ts, Cs, this._currentPickResult);
                  os.onPointerObservable.hasObservers() && os.onPointerObservable.hasSpecificMask(ts) && os.onPointerObservable.notifyObservers(Es, ts), this._delayedClicks[ks] = null
                } if (this._updatePointerPosition(ss), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = ss.button), os.preventDefaultOnPointerDown && ks && (ss.preventDefault(), ks.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, ss, us.c.POINTERDOWN)) return;
          if (!os.cameraToUseForPointers && !os.activeCamera) return;
          let ts;
          this._pointerCaptures[ss.pointerId] = !0, os.pointerDownPredicate || (os.pointerDownPredicate = ss => ss.TT && ss.isVisible && ss.isReady() && ss.isEnabled() && (!os.cameraToUseForPointers || 0 !== (os.cameraToUseForPointers.layerMask & ss.layerMask))), this._pickedDownMesh = null, ts = os.skipPointerDownPicking || 0 === os._registeredActions && !this._checkForPicking() && !os.onPointerDown ? new qs.c : os.Uq(this._unTranslatedPointerX, this._unTranslatedPointerY, os.pointerDownPredicate, os.pointerDownFastCheck, os.cameraToUseForPointers, os.pointerDownTrianglePredicate), this._processPointerDown(ts, ss)
        }, this._onPointerUp = ss => {
          const Cs = this._activePointerIds.indexOf(ss.pointerId); - 1 !== Cs && (this._activePointerIds[Cs] = -1, this._activePointerIdsCount--, "touch" === ss.pointerType && this._latestPointerMoveEvents.delete(ss.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(ss), os.preventDefaultOnPointerUp && ks && (ss.preventDefault(), ks.focus()), this._initClickEvent(os.onPrePointerObservable, os.onPointerObservable, ss, ((Cs, ts) => {
            if (os.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !Cs.ignore)) {
              if (this._checkPrePointerObservable(null, ss, us.c.POINTERUP)) return this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === ss.buttons && (this._pointerCaptures[ss.pointerId] = !1));
              Cs.hasSwiped || (Cs.singleClick && os.onPrePointerObservable.hasSpecificMask(us.c.POINTERTAP) && this._checkPrePointerObservable(null, ss, us.c.POINTERTAP) && (this._skipPointerTap = !0), Cs.qx && os.onPrePointerObservable.hasSpecificMask(us.c.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, ss, us.c.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[ss.pointerId] ? (0 === ss.buttons && (this._pointerCaptures[ss.pointerId] = !1), (os.cameraToUseForPointers || os.activeCamera) && (os.pointerUpPredicate || (os.pointerUpPredicate = ss => ss.TT && ss.isVisible && ss.isReady() && ss.isEnabled() && (!os.cameraToUseForPointers || 0 !== (os.cameraToUseForPointers.layerMask & ss.layerMask))), !this._meshPickProceed && (ns && ns.HasTriggers || this._checkForPicking() || os.onPointerUp) && this._initActionManager(null, Cs), ts || (ts = this._currentPickResult), this._processPointerUp(ts, ss, Cs), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = ss => {
          const Cs = bs.d.KEYDOWN;
          if (os.onPreKeyboardObservable.hasObservers()) {
            const ts = new bs.f(Cs, ss);
            if (os.onPreKeyboardObservable.notifyObservers(ts, Cs), ts.skipOnKeyboardObservable) return
          }
          if (os.onKeyboardObservable.hasObservers()) {
            const ts = new bs.i(Cs, ss);
            os.onKeyboardObservable.notifyObservers(ts, Cs)
          }
          os.actionManager && os.actionManager.processTrigger(14, fs.CreateNewFromScene(os, ss))
        }, this._onKeyUp = ss => {
          const Cs = bs.d.KEYUP;
          if (os.onPreKeyboardObservable.hasObservers()) {
            const ts = new bs.f(Cs, ss);
            if (os.onPreKeyboardObservable.notifyObservers(ts, Cs), ts.skipOnKeyboardObservable) return
          }
          if (os.onKeyboardObservable.hasObservers()) {
            const ts = new bs.i(Cs, ss);
            os.onKeyboardObservable.notifyObservers(ts, Cs)
          }
          os.actionManager && os.actionManager.processTrigger(15, fs.CreateNewFromScene(os, ss))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((ks => {
          ks.deviceType === vs.Mouse ? ks.onInputChangedObservable.add((os => {
            this._originMouseEvent = os, os.inputIndex === ls.LeftClick || os.inputIndex === ls.MiddleClick || os.inputIndex === ls.RightClick || os.inputIndex === ls.BrowserBack || os.inputIndex === ls.BrowserForward ? Cs && 1 === ks.getInput(os.inputIndex) ? this._onPointerDown(os) : ss && 0 === ks.getInput(os.inputIndex) && this._onPointerUp(os) : ts && (os.inputIndex === ls.Move ? this._onPointerMove(os) : os.inputIndex !== ls.MouseWheelX && os.inputIndex !== ls.MouseWheelY && os.inputIndex !== ls.MouseWheelZ || this._onPointerMove(os))
          })) : ks.deviceType === vs.Touch ? ks.onInputChangedObservable.add((os => {
            os.inputIndex === ls.LeftClick && (Cs && 1 === ks.getInput(os.inputIndex) ? (this._onPointerDown(os), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : ss && 0 === ks.getInput(os.inputIndex) && (this._onPointerUp(os), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), ts && os.inputIndex === ls.Move && this._onPointerMove(os)
          })) : ks.deviceType === vs.Keyboard && ks.onInputChangedObservable.add((ss => {
            "keydown" === ss.type ? this._onKeyDown(ss) : "keyup" === ss.type && this._onKeyUp(ss)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[Cs] === ss && (!ss || !ss._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const os = this._meshUnderPointerId[Cs];
        let Es;
        os && (Es = os._getActionManagerForTrigger(10), Es && Es.processTrigger(10, new fs(os, this._pointerX, this._pointerY, ss, ks, {
          pointerId: Cs
        }))), ss ? (this._meshUnderPointerId[Cs] = ss, this._pointerOverMesh = ss, Es = ss._getActionManagerForTrigger(9), Es && Es.processTrigger(9, new fs(ss, this._pointerX, this._pointerY, ss, ks, {
          pointerId: Cs,
          pickResult: ts
        }))) : (delete this._meshUnderPointerId[Cs], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: ss,
          pointerId: Cs
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(ss) {
        this._pointerOverMesh === ss && (this._pointerOverMesh = null), this._pickedDownMesh === ss && (this._pickedDownMesh = null), this._pickedUpMesh === ss && (this._pickedUpMesh = null);
        for (const Cs in this._meshUnderPointerId) this._meshUnderPointerId[Cs] === ss && delete this._meshUnderPointerId[Cs]
      }
    }
    Zs.DragMovementThreshold = 10, Zs.LongPressDelay = 500, Zs.DoubleClickDelay = 300, Zs.ExclusiveDoubleClickMode = !1;
    var Qs = ts(43538),
      Is = ts(40282),
      Ys = ts(40833);
    class ds {
      static get UniqueId() {
        const ss = this._UniqueIdCounter;
        return this._UniqueIdCounter++, ss
      }
    }
    ds._UniqueIdCounter = 1;
    var es = ts(43632),
      Ns = ts(43765),
      ms = ts(40182);
    class sC {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var CC, tC, kC, oC, EC, PC, OC, zC, hC, pC, xC, DC, qC, fC, HC, TC, MC, wC, XC, AC, SC, uC, nC, vC, lC, VC, GC, aC, FC, BC, bC, cC, KC, RC, LC, gC, UC, yC, WC, iC, rC, ZC, QC, JC, IC, YC, dC, eC, NC, mC, jC, st, Ct, tt = ts(41872),
      kt = ts(40220);
    const ot = new ps.u,
      Et = new ps.u;
    var Pt;
    ! function(ss) {
      ss[ss.BackwardCompatible = 0] = "BackwardCompatible", ss[ss.Intermediate = 1] = "Intermediate", ss[ss.Aggressive = 2] = "Aggressive"
    }(Pt || (Pt = {}));
    class Ot {
      static DefaultMaterialFactory(ss) {
        throw (0, Ss.j)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, Ss.j)("DefaultCollisionCoordinator")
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
        for (const Cs of this.skeletons) ss = ss.concat(Cs.bones);
        return ss
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(ss) {
        this._animationPropertiesOverride = ss
      }
      set onDispose(ss) {
        this._onDisposeObserver && this.mY.remove(this._onDisposeObserver), this._onDisposeObserver = this.mY.add(ss)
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
        return Zs.DragMovementThreshold
      }
      static set DragMovementThreshold(ss) {
        Zs.DragMovementThreshold = ss
      }
      static get LongPressDelay() {
        return Zs.LongPressDelay
      }
      static set LongPressDelay(ss) {
        Zs.LongPressDelay = ss
      }
      static get DoubleClickDelay() {
        return Zs.DoubleClickDelay
      }
      static set DoubleClickDelay(ss) {
        Zs.DoubleClickDelay = ss
      }
      static get ExclusiveDoubleClickMode() {
        return Zs.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(ss) {
        Zs.ExclusiveDoubleClickMode = ss
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? ps.r.ZeroReadOnly
      }
      bindEyePosition(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = this._eyePosition,
          os = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          Es = this.floatingOriginOffset,
          Ps = ot.set(ks.x, ks.y, ks.z, os ? -1 : 1),
          Os = Ps.subtractFromFloatsToRef(Es.x, Es.y, Es.z, 0, Et);
        return ss && (ts ? ss.setFloat3(Cs, Os.x, Os.y, Os.z) : ss.setVector4(Cs, Os)), Ps
      }
      finalizeSceneUbo() {
        const ss = this.getSceneUniformBuffer(),
          Cs = this.bindEyePosition(null),
          ts = this.floatingOriginOffset;
        return ss.updateFloat4("vEyePosition", Cs.x - ts.x, Cs.y - ts.y, Cs.z - ts.z, Cs.w), ss.update(), ss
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
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), ss && (this._unObserveActiveCameras = (0, ms.d)(ss, (() => {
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
        return Ot.DefaultMaterialFactory !== Ot._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = Ot.DefaultMaterialFactory(this)), this._defaultMaterial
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
        return this._collisionCoordinator || (this._collisionCoordinator = Ot.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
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
      WPs(ss) {
        this._components.push(ss), this._transientComponents.push(ss);
        const Cs = ss;
        Cs.addFromContainer && Cs.serialize && this._serializableComponents.push(Cs)
      }
      _getComponent(ss) {
        for (const Cs of this._components)
          if (Cs.name === ss) return Cs;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(ss, Cs) {
        this._inputManager = new Zs(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Is.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new Ps.e, this.ambientColor = new Is.c(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new Ps.e, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.zK = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.mY = new Ps.e, this._onDisposeObserver = null, this.onBeforeRenderObservable = new Ps.e, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new Ps.e, this.onAfterRenderCameraObservable = new Ps.e, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new Ps.e, this.onAfterAnimationsObservable = new Ps.e, this.onBeforeDrawPhaseObservable = new Ps.e, this.onAfterDrawPhaseObservable = new Ps.e, this.onReadyObservable = new Ps.e, this.onBeforeCameraRenderObservable = new Ps.e, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new Ps.e, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new Ps.e, this.onAfterActiveMeshesEvaluationObservable = new Ps.e, this.onBeforeParticlesRenderingObservable = new Ps.e, this.onAfterParticlesRenderingObservable = new Ps.e, this.onDataLoadedObservable = new Ps.e, this.onNewCameraAddedObservable = new Ps.e, this.onCameraRemovedObservable = new Ps.e, this.onNewLightAddedObservable = new Ps.e, this.onLightRemovedObservable = new Ps.e, this.onNewGeometryAddedObservable = new Ps.e, this.onGeometryRemovedObservable = new Ps.e, this.onNewTransformNodeAddedObservable = new Ps.e, this.onTransformNodeRemovedObservable = new Ps.e, this.onNewMeshAddedObservable = new Ps.e, this.onMeshRemovedObservable = new Ps.e, this.onNewSkeletonAddedObservable = new Ps.e, this.onSkeletonRemovedObservable = new Ps.e, this.onNewParticleSystemAddedObservable = new Ps.e, this.onParticleSystemRemovedObservable = new Ps.e, this.onNewAnimationGroupAddedObservable = new Ps.e, this.onAnimationGroupRemovedObservable = new Ps.e, this.onNewMaterialAddedObservable = new Ps.e, this.onNewMultiMaterialAddedObservable = new Ps.e, this.onMaterialRemovedObservable = new Ps.e, this.onMultiMaterialRemovedObservable = new Ps.e, this.onNewTextureAddedObservable = new Ps.e, this.onTextureRemovedObservable = new Ps.e, this.onNewFrameGraphAddedObservable = new Ps.e, this.onFrameGraphRemovedObservable = new Ps.e, this.onNewObjectRendererAddedObservable = new Ps.e, this.onObjectRendererRemovedObservable = new Ps.e, this.onNewPostProcessAddedObservable = new Ps.e, this.onPostProcessRemovedObservable = new Ps.e, this.onNewEffectLayerAddedObservable = new Ps.e, this.onEffectLayerRemovedObservable = new Ps.e, this.onBeforeRenderTargetsRenderObservable = new Ps.e, this.onAfterRenderTargetsRenderObservable = new Ps.e, this.onBeforeStepObservable = new Ps.e, this.onAfterStepObservable = new Ps.e, this.onActiveCameraChanged = new Ps.e, this.onActiveCamerasChanged = new Ps.e, this.onBeforeRenderingGroupObservable = new Ps.e, this.onAfterRenderingGroupObservable = new Ps.e, this.onMeshImportedObservable = new Ps.e, this.onAnimationFileImportedObservable = new Ps.e, this.onEnvironmentTextureChangedObservable = new Ps.e, this.onMeshUnderPointerUpdatedObservable = new Ps.e, this._registeredForLateAnimationBindings = new Os.c(256), this._pointerPickingConfiguration = new sC, this.onPrePointerObservable = new Ps.e, this.onPointerObservable = new Ps.e, this.onPreKeyboardObservable = new Ps.e, this.onKeyboardObservable = new Ps.e, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = Ot.FOGMODE_NONE, this.fogColor = new Is.c(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.Y5 = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new ps.r(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new Os.c(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new Qs.b, this._activeIndices = new Qs.b, this._activeParticles = new Qs.b, this._activeBones = new Qs.b, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new Os.d(256), this._processedMaterials = new Os.d(256), this._renderTargets = new Os.c(256), this._materialsRenderTargets = new Os.c(256), this._activeParticleSystems = new Os.d(256), this._activeSkeletons = new Os.c(32), this._softwareSkinnedMeshes = new Os.c(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = ps.b.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = ws.e.Create(), this._beforeClearStage = ws.e.Create(), this._beforeRenderTargetClearStage = ws.e.Create(), this._gatherRenderTargetsStage = ws.e.Create(), this._gatherActiveCameraRenderTargetsStage = ws.e.Create(), this._isReadyForMeshStage = ws.e.Create(), this._beforeEvaluateActiveMeshStage = ws.e.Create(), this._evaluateSubMeshStage = ws.e.Create(), this._preActiveMeshStage = ws.e.Create(), this._cameraDrawRenderTargetStage = ws.e.Create(), this._beforeCameraDrawStage = ws.e.Create(), this._beforeRenderTargetDrawStage = ws.e.Create(), this._beforeRenderingGroupDrawStage = ws.e.Create(), this._beforeRenderingMeshStage = ws.e.Create(), this._afterRenderingMeshStage = ws.e.Create(), this._afterRenderingGroupDrawStage = ws.e.Create(), this._afterCameraDrawStage = ws.e.Create(), this._afterCameraPostProcessStage = ws.e.Create(), this._afterRenderTargetDrawStage = ws.e.Create(), this._afterRenderTargetPostProcessStage = ws.e.Create(), this._afterRenderStage = ws.e.Create(), this._pointerMoveStage = ws.e.Create(), this._pointerDownStage = ws.e.Create(), this._pointerUpStage = ws.e.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new Ps.e, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const ts = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...Cs
        };
        this.defaultCameraLayerMask = ts.defaultCameraLayerMask, this.defaultRenderableLayerMask = ts.defaultRenderableLayerMask, ss = this._engine = ss || As.e.LastCreatedEngine, ts.virtual ? ss._virtualScenes.push(this) : (As.e._LastCreatedScene = this, ss.scenes.push(this)), (ss.getCreationOptions().useLargeWorldRendering || Cs?.useFloatingOrigin) && ((0, Ts.d)(), this._floatingOriginScene = this, Ts.c.JY = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new Ms.e(this), Hs.c && (this.postProcessManager = new Hs.c(this)), (0, Xs.h)() && this.attachControl(), this._createUbo(), xs.e && (this._imageProcessingConfiguration = new xs.e), this.setDefaultCandidateProviders(), ts.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = ts.useMaterialMeshMap, this.useClonedMeshMap = ts.useClonedMeshMap, Cs && Cs.virtual || ss.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(ss) {
        return this._defaultSubMeshCandidates.data = ss.sK, this._defaultSubMeshCandidates.length = ss.sK.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = ss => this._getDefaultSubMeshCandidates(ss), this.getIntersectingSubMeshCandidates = (ss, Cs) => this._getDefaultSubMeshCandidates(ss), this.getCollidingSubMeshCandidates = (ss, Cs) => this._getDefaultSubMeshCandidates(ss)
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
      isCachedMaterialInvalid(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== Cs || this._cachedMaterial !== ss || this._cachedVisibility !== ts
      }
      zH() {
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
      simulatePointerMove(ss, Cs) {
        return this._inputManager.simulatePointerMove(ss, Cs), this
      }
      simulatePointerDown(ss, Cs) {
        return this._inputManager.simulatePointerDown(ss, Cs), this
      }
      simulatePointerUp(ss, Cs, ts) {
        return this._inputManager.simulatePointerUp(ss, Cs, ts), this
      }
      isPointerCaptured() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(ss)
      }
      attachControl() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(ss, Cs, ts)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let ss, Cs = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const ts = this.zH(),
          ks = ts.currentRenderPassId;
        ts.currentRenderPassId = this.activeCamera?.renderPassId ?? ks;
        let os = !0;
        for (this._pendingData.length > 0 && (os = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && os && (os = this.depthPeelingRenderer.isReady()), Cs && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), ss = 0; ss < this.meshes.length; ss++) {
          const ks = this.meshes[ss];
          if (!ks.sK || 0 === ks.sK.length) continue;
          if (!ks.isReady(!0)) {
            os = !1;
            continue
          }
          const Es = ks.hasThinInstances || "InstancedMesh" === ks.getClassName() || "InstancedLinesMesh" === ks.getClassName() || ts.getCaps().instancedArrays && ks.instances.length > 0;
          for (let ss = 0, Cs = this._isReadyForMeshStage; ss < Cs.length; ss++) {
            Cs[ss].action(ks, Es) || (os = !1)
          }
          if (!Cs) continue;
          const Ps = ks.material || this.defaultMaterial;
          if (Ps)
            if (Ps._storeEffectOnSubMeshes)
              for (const ss of ks.sK) {
                const Cs = ss.qH();
                Cs && Cs.hasRenderTargetTextures && null != Cs.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Cs) && (this._processedMaterials.push(Cs), this._materialsRenderTargets.concatWithNoDuplicate(Cs.getRenderTargetTextures()))
              } else Ps.hasRenderTargetTextures && null != Ps.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Ps) && (this._processedMaterials.push(Ps), this._materialsRenderTargets.concatWithNoDuplicate(Ps.getRenderTargetTextures()))
        }
        if (Cs) {
          for (ss = 0; ss < this._materialsRenderTargets.length; ++ss) {
            this._materialsRenderTargets.data[ss].isReadyForRendering() || (os = !1)
          }
          for (ss = 0; ss < this.customRenderTargets.length; ++ss) {
            this.customRenderTargets[ss].isReadyForRendering() || (os = !1)
          }
        }
        for (ss = 0; ss < this.geometries.length; ss++) {
          2 === this.geometries[ss].delayLoadState && (os = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const Es of this.activeCameras) Es.isReady(!0) || (os = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (os = !1));
        for (const Es of this.zK) Es.isReady() || (os = !1);
        if (this.proceduralTexturesEnabled)
          for (const Es of this.proceduralTextures) Es.isReady() || (os = !1);
        if (this.layers)
          for (const Es of this.layers) Es.isReady() || (os = !1);
        if (this.effectLayers)
          for (const Es of this.effectLayers) Es.isLayerReady() || (os = !1);
        for (const Es of this._isReadyChecks) Es.isReady() || (os = !1);
        return ts.areAllEffectsReady() || (os = !1), ts.currentRenderPassId = ks, os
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
        const Cs = () => {
          ss(), setTimeout((() => {
            this.unregisterBeforeRender(Cs)
          }))
        };
        this.registerBeforeRender(Cs)
      }
      executeOnceBeforeRender(ss, Cs) {
        void 0 !== Cs ? setTimeout((() => {
          this._executeOnceBeforeRender(ss)
        }), Cs) : this._executeOnceBeforeRender(ss)
      }
      addPendingData(ss) {
        this._pendingData.push(ss)
      }
      removePendingData(ss) {
        const Cs = this.isLoading,
          ts = this._pendingData.indexOf(ss); - 1 !== ts && this._pendingData.splice(ts, 1), Cs && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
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
        const Cs = this._isReadyChecks.indexOf(ss); - 1 !== Cs && this._isReadyChecks.splice(Cs, 1)
      }
      executeWhenReady(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(ss), null === this._executeWhenReadyTimeoutId && this._checkIsReady(Cs)
      }
      async whenReadyAsync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((Cs => {
          this.executeWhenReady((() => {
            Cs()
          }), ss)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Es.b.Now;
        else if (this.onReadyTimeoutDuration > 0 && Es.b.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(ss)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(ss)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = Es.b.Now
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
      setTransformMatrix(ss, Cs, ts, ks) {
        this._multiviewSceneUboIsActive = !!(ts && ks && this._multiviewSceneUbo), this._viewUpdateFlag === ss.updateFlag && this._projectionUpdateFlag === Cs.updateFlag || (this._viewUpdateFlag = ss.updateFlag, this._projectionUpdateFlag = Cs.updateFlag, this._viewMatrix = ss, this._projectionMatrix = Cs, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new ps.b), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? Ys.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Ys.e.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(ts, ks) : this._sceneUbo.useUbo && (this._sceneUbo.Hks("viewProjection", this._transformMatrix), this._sceneUbo.Hks("view", this._viewMatrix), this._sceneUbo.Hks("projection", this._projectionMatrix), this._sceneUbo.Hks("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(ss, Cs) {
        const ts = "boolean" === typeof Cs ? Cs : Cs?.trackUBOsInFrame,
          ks = new Ds.e(this._engine, void 0, !1, ss ?? "fT", void 0, ts);
        return ks.addUniform("viewProjection", 16), ks.addUniform("view", 16), ks.addUniform("projection", 16), ks.addUniform("vEyePosition", 4), ks.addUniform("inverseProjection", 16), ks
      }
      setSceneUniformBuffer(ss) {
        this._sceneUbo = ss, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : ps.r.ZeroReadOnly
      }
      getUniqueId() {
        return ds.UniqueId
      }
      zOs(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(ss), ss._resyncLightSources(), ss.parent || ss._addToSceneRootNodes(), os.b.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(ss)
          })), Cs)) {
          const Cs = ss.getChildMeshes();
          for (const ss of Cs) this.zOs(ss)
        }
      }
      lN(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = this.meshes.indexOf(ss);
        if (-1 !== ts && (this.meshes.splice(ts, 1), ss.parent || ss._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(ss), this.onMeshRemovedObservable.notifyObservers(ss), Cs) {
          const Cs = ss.getChildMeshes();
          for (const ss of Cs) this.lN(ss)
        }
        return ts
      }
      addTransformNode(ss) {
        this._blockEntityCollection || ss.JY() === this && -1 !== ss._indexInSceneTransformNodesArray || (ss._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(ss), ss.parent || ss._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(ss))
      }
      removeTransformNode(ss) {
        const Cs = ss._indexInSceneTransformNodesArray;
        if (-1 !== Cs) {
          if (Cs !== this.transformNodes.length - 1) {
            const ss = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[Cs] = ss, ss._indexInSceneTransformNodesArray = Cs
          }
          ss._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), ss.parent || ss._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(ss), Cs
      }
      removeSkeleton(ss) {
        const Cs = this.skeletons.indexOf(ss);
        return -1 !== Cs && (this.skeletons.splice(Cs, 1), this.onSkeletonRemovedObservable.notifyObservers(ss), this._executeActiveContainerCleanup(this._activeSkeletons)), Cs
      }
      removeMorphTargetManager(ss) {
        const Cs = this.morphTargetManagers.indexOf(ss);
        return -1 !== Cs && this.morphTargetManagers.splice(Cs, 1), Cs
      }
      removeLight(ss) {
        const Cs = this.lights.indexOf(ss);
        if (-1 !== Cs) {
          for (const Cs of this.meshes) Cs._removeLightSource(ss, !1);
          this.lights.splice(Cs, 1), this.sortLightsByPriority(), ss.parent || ss._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(ss)
        }
        return Cs
      }
      removeCamera(ss) {
        const Cs = this.cameras.indexOf(ss);
        if (-1 !== Cs && (this.cameras.splice(Cs, 1), ss.parent || ss._removeFromSceneRootNodes()), this.activeCameras) {
          const Cs = this.activeCameras.indexOf(ss); - 1 !== Cs && this.activeCameras.splice(Cs, 1)
        }
        return this.activeCamera === ss && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(ss), Cs
      }
      removeParticleSystem(ss) {
        const Cs = this.zK.indexOf(ss);
        return -1 !== Cs && (this.zK.splice(Cs, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(ss), Cs
      }
      removeAnimation(ss) {
        const Cs = this.animations.indexOf(ss);
        return -1 !== Cs && this.animations.splice(Cs, 1), Cs
      }
      stopAnimation(ss, Cs, ts) {}
      removeAnimationGroup(ss) {
        const Cs = this.animationGroups.indexOf(ss);
        return -1 !== Cs && this.animationGroups.splice(Cs, 1), this.onAnimationGroupRemovedObservable.notifyObservers(ss), Cs
      }
      removeMultiMaterial(ss) {
        const Cs = this.multiMaterials.indexOf(ss);
        return -1 !== Cs && this.multiMaterials.splice(Cs, 1), this.onMultiMaterialRemovedObservable.notifyObservers(ss), Cs
      }
      removeMaterial(ss) {
        const Cs = ss._indexInSceneMaterialArray;
        if (-1 !== Cs && Cs < this.materials.length) {
          if (Cs !== this.materials.length - 1) {
            const ss = this.materials[this.materials.length - 1];
            this.materials[Cs] = ss, ss._indexInSceneMaterialArray = Cs
          }
          ss._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(ss), Cs
      }
      removeActionManager(ss) {
        const Cs = this.actionManagers.indexOf(ss);
        return -1 !== Cs && this.actionManagers.splice(Cs, 1), Cs
      }
      removeTexture(ss) {
        const Cs = this.textures.indexOf(ss);
        return -1 !== Cs && this.textures.splice(Cs, 1), this.onTextureRemovedObservable.notifyObservers(ss), Cs
      }
      removeFrameGraph(ss) {
        const Cs = this.frameGraphs.indexOf(ss);
        return -1 !== Cs && this.frameGraphs.splice(Cs, 1), this.onFrameGraphRemovedObservable.notifyObservers(ss), Cs
      }
      removeObjectRenderer(ss) {
        const Cs = this.objectRenderers.indexOf(ss);
        return -1 !== Cs && this.objectRenderers.splice(Cs, 1), this.onObjectRendererRemovedObservable.notifyObservers(ss), Cs
      }
      removePostProcess(ss) {
        const Cs = this.postProcesses.indexOf(ss);
        return -1 !== Cs && this.postProcesses.splice(Cs, 1), this.onPostProcessRemovedObservable.notifyObservers(ss), Cs
      }
      removeEffectLayer(ss) {
        const Cs = this.effectLayers.indexOf(ss);
        return -1 !== Cs && this.effectLayers.splice(Cs, 1), this.onEffectLayerRemovedObservable.notifyObservers(ss), Cs
      }
      addLight(ss) {
        if (!this._blockEntityCollection) {
          this.lights.push(ss), this.sortLightsByPriority(), ss.parent || ss._addToSceneRootNodes();
          for (const Cs of this.meshes) - 1 === Cs.lightSources.indexOf(ss) && (Cs.lightSources.push(ss), Cs._resyncLightSources());
          os.b.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(ss)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(Ns.d.CompareLightsPriority)
      }
      addCamera(ss) {
        this._blockEntityCollection || (this.cameras.push(ss), os.b.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(ss)
        })), ss.parent || ss._addToSceneRootNodes())
      }
      addSkeleton(ss) {
        this._blockEntityCollection || (this.skeletons.push(ss), os.b.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(ss)
        })))
      }
      addParticleSystem(ss) {
        this._blockEntityCollection || (this.zK.push(ss), os.b.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(ss)
        })))
      }
      addAnimation(ss) {
        this._blockEntityCollection || this.animations.push(ss)
      }
      addAnimationGroup(ss) {
        this._blockEntityCollection || (this.animationGroups.push(ss), os.b.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(ss)
        })))
      }
      addMultiMaterial(ss) {
        this._blockEntityCollection || (this.multiMaterials.push(ss), os.b.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(ss)
        })))
      }
      addMaterial(ss) {
        this._blockEntityCollection || ss.JY() === this && -1 !== ss._indexInSceneMaterialArray || (ss._indexInSceneMaterialArray = this.materials.length, this.materials.push(ss), os.b.SetImmediate((() => {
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
        this.frameGraphs.push(ss), os.b.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(ss)
        }))
      }
      addObjectRenderer(ss) {
        this.objectRenderers.push(ss), os.b.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(ss)
        }))
      }
      addPostProcess(ss) {
        this._blockEntityCollection || (this.postProcesses.push(ss), os.b.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(ss)
        })))
      }
      addEffectLayer(ss) {
        this._blockEntityCollection || (this.effectLayers.push(ss), os.b.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(ss)
        })))
      }
      switchActiveCamera(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = ss, Cs && ss.attachControl())
      }
      setActiveCameraById(ss) {
        const Cs = this.getCameraById(ss);
        return Cs ? (this.activeCamera = Cs, Cs) : null
      }
      setActiveCameraByName(ss) {
        const Cs = this.getCameraByName(ss);
        return Cs ? (this.activeCamera = Cs, Cs) : null
      }
      getAnimationGroupByName(ss) {
        for (let Cs = 0; Cs < this.animationGroups.length; Cs++)
          if (this.animationGroups[Cs].name === ss) return this.animationGroups[Cs];
        return null
      }
      _getMaterial(ss, Cs) {
        for (let ts = 0; ts < this.materials.length; ts++) {
          const ss = this.materials[ts];
          if (Cs(ss)) return ss
        }
        if (ss)
          for (let ts = 0; ts < this.multiMaterials.length; ts++) {
            const ss = this.multiMaterials[ts];
            if (Cs(ss)) return ss
          }
        return null
      }
      getMaterialByUniqueID(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(ss, Cs)
      }
      getMaterialByUniqueId(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Cs, (Cs => Cs.uniqueId === ss))
      }
      getMaterialById(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Cs, (Cs => Cs.id === ss))
      }
      getMaterialByName(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Cs, (Cs => Cs.name === ss))
      }
      getLastMaterialById(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let ts = this.materials.length - 1; ts >= 0; ts--)
          if (this.materials[ts].id === ss) return this.materials[ts];
        if (Cs)
          for (let ts = this.multiMaterials.length - 1; ts >= 0; ts--)
            if (this.multiMaterials[ts].id === ss) return this.multiMaterials[ts];
        return null
      }
      getTextureByUniqueId(ss) {
        for (let Cs = 0; Cs < this.textures.length; Cs++)
          if (this.textures[Cs].uniqueId === ss) return this.textures[Cs];
        return null
      }
      getTextureByName(ss) {
        for (let Cs = 0; Cs < this.textures.length; Cs++)
          if (this.textures[Cs].name === ss) return this.textures[Cs];
        return null
      }
      getCameraById(ss) {
        for (let Cs = 0; Cs < this.cameras.length; Cs++)
          if (this.cameras[Cs].id === ss) return this.cameras[Cs];
        return null
      }
      getCameraByUniqueId(ss) {
        for (let Cs = 0; Cs < this.cameras.length; Cs++)
          if (this.cameras[Cs].uniqueId === ss) return this.cameras[Cs];
        return null
      }
      getCameraByName(ss) {
        for (let Cs = 0; Cs < this.cameras.length; Cs++)
          if (this.cameras[Cs].name === ss) return this.cameras[Cs];
        return null
      }
      getBoneById(ss) {
        for (let Cs = 0; Cs < this.skeletons.length; Cs++) {
          const ts = this.skeletons[Cs];
          for (let Cs = 0; Cs < ts.bones.length; Cs++)
            if (ts.bones[Cs].id === ss) return ts.bones[Cs]
        }
        return null
      }
      getBoneByName(ss) {
        for (let Cs = 0; Cs < this.skeletons.length; Cs++) {
          const ts = this.skeletons[Cs];
          for (let Cs = 0; Cs < ts.bones.length; Cs++)
            if (ts.bones[Cs].name === ss) return ts.bones[Cs]
        }
        return null
      }
      getLightByName(ss) {
        for (let Cs = 0; Cs < this.lights.length; Cs++)
          if (this.lights[Cs].name === ss) return this.lights[Cs];
        return null
      }
      getLightById(ss) {
        for (let Cs = 0; Cs < this.lights.length; Cs++)
          if (this.lights[Cs].id === ss) return this.lights[Cs];
        return null
      }
      getLightByUniqueId(ss) {
        for (let Cs = 0; Cs < this.lights.length; Cs++)
          if (this.lights[Cs].uniqueId === ss) return this.lights[Cs];
        return null
      }
      getParticleSystemById(ss) {
        for (let Cs = 0; Cs < this.zK.length; Cs++)
          if (this.zK[Cs].id === ss) return this.zK[Cs];
        return null
      }
      getGeometryById(ss) {
        for (let Cs = 0; Cs < this.geometries.length; Cs++)
          if (this.geometries[Cs].id === ss) return this.geometries[Cs];
        return null
      }
      _getGeometryByUniqueId(ss) {
        if (this._geometriesByUniqueId) {
          const Cs = this._geometriesByUniqueId[ss];
          if (void 0 !== Cs) return this.geometries[Cs]
        } else
          for (let Cs = 0; Cs < this.geometries.length; Cs++)
            if (this.geometries[Cs].uniqueId === ss) return this.geometries[Cs];
        return null
      }
      getFrameGraphByName(ss) {
        for (let Cs = 0; Cs < this.frameGraphs.length; Cs++)
          if (this.frameGraphs[Cs].name === ss) return this.frameGraphs[Cs];
        return null
      }
      pushGeometry(ss, Cs) {
        return !(!Cs && this._getGeometryByUniqueId(ss.uniqueId)) && (this.addGeometry(ss), os.b.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(ss)
        })), !0)
      }
      removeGeometry(ss) {
        let Cs;
        if (this._geometriesByUniqueId) {
          if (Cs = this._geometriesByUniqueId[ss.uniqueId], void 0 === Cs) return !1
        } else if (Cs = this.geometries.indexOf(ss), Cs < 0) return !1;
        if (Cs !== this.geometries.length - 1) {
          const ss = this.geometries[this.geometries.length - 1];
          ss && (this.geometries[Cs] = ss, this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = Cs))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(ss), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(ss) {
        for (let Cs = 0; Cs < this.meshes.length; Cs++)
          if (this.meshes[Cs].id === ss) return this.meshes[Cs];
        return null
      }
      getMeshesById(ss) {
        return this.meshes.filter((function(Cs) {
          return Cs.id === ss
        }))
      }
      getTransformNodeById(ss) {
        for (let Cs = 0; Cs < this.transformNodes.length; Cs++)
          if (this.transformNodes[Cs].id === ss) return this.transformNodes[Cs];
        return null
      }
      getTransformNodeByUniqueId(ss) {
        for (let Cs = 0; Cs < this.transformNodes.length; Cs++)
          if (this.transformNodes[Cs].uniqueId === ss) return this.transformNodes[Cs];
        return null
      }
      getTransformNodesById(ss) {
        return this.transformNodes.filter((function(Cs) {
          return Cs.id === ss
        }))
      }
      getMeshByUniqueId(ss) {
        for (let Cs = 0; Cs < this.meshes.length; Cs++)
          if (this.meshes[Cs].uniqueId === ss) return this.meshes[Cs];
        return null
      }
      getLastMeshById(ss) {
        for (let Cs = this.meshes.length - 1; Cs >= 0; Cs--)
          if (this.meshes[Cs].id === ss) return this.meshes[Cs];
        return null
      }
      getLastTransformNodeById(ss) {
        for (let Cs = this.transformNodes.length - 1; Cs >= 0; Cs--)
          if (this.transformNodes[Cs].id === ss) return this.transformNodes[Cs];
        return null
      }
      getLastEntryById(ss) {
        let Cs;
        for (Cs = this.meshes.length - 1; Cs >= 0; Cs--)
          if (this.meshes[Cs].id === ss) return this.meshes[Cs];
        for (Cs = this.transformNodes.length - 1; Cs >= 0; Cs--)
          if (this.transformNodes[Cs].id === ss) return this.transformNodes[Cs];
        for (Cs = this.cameras.length - 1; Cs >= 0; Cs--)
          if (this.cameras[Cs].id === ss) return this.cameras[Cs];
        for (Cs = this.lights.length - 1; Cs >= 0; Cs--)
          if (this.lights[Cs].id === ss) return this.lights[Cs];
        for (Cs = this.skeletons.length - 1; Cs >= 0; Cs--) {
          const ts = this.skeletons[Cs];
          for (let Cs = ts.bones.length - 1; Cs >= 0; Cs--)
            if (ts.bones[Cs].id === ss) return ts.bones[Cs]
        }
        return null
      }
      getNodeById(ss) {
        const Cs = this.getMeshById(ss);
        if (Cs) return Cs;
        const ts = this.getTransformNodeById(ss);
        if (ts) return ts;
        const ks = this.getLightById(ss);
        if (ks) return ks;
        const os = this.getCameraById(ss);
        if (os) return os;
        const Es = this.getBoneById(ss);
        return Es || null
      }
      getNodeByName(ss) {
        const Cs = this.getMeshByName(ss);
        if (Cs) return Cs;
        const ts = this.getTransformNodeByName(ss);
        if (ts) return ts;
        const ks = this.getLightByName(ss);
        if (ks) return ks;
        const os = this.getCameraByName(ss);
        if (os) return os;
        const Es = this.getBoneByName(ss);
        return Es || null
      }
      getMeshByName(ss) {
        for (let Cs = 0; Cs < this.meshes.length; Cs++)
          if (this.meshes[Cs].name === ss) return this.meshes[Cs];
        return null
      }
      getTransformNodeByName(ss) {
        for (let Cs = 0; Cs < this.transformNodes.length; Cs++)
          if (this.transformNodes[Cs].name === ss) return this.transformNodes[Cs];
        return null
      }
      getLastSkeletonById(ss) {
        for (let Cs = this.skeletons.length - 1; Cs >= 0; Cs--)
          if (this.skeletons[Cs].id === ss) return this.skeletons[Cs];
        return null
      }
      getSkeletonByUniqueId(ss) {
        for (let Cs = 0; Cs < this.skeletons.length; Cs++)
          if (this.skeletons[Cs].uniqueId === ss) return this.skeletons[Cs];
        return null
      }
      getSkeletonById(ss) {
        for (let Cs = 0; Cs < this.skeletons.length; Cs++)
          if (this.skeletons[Cs].id === ss) return this.skeletons[Cs];
        return null
      }
      getSkeletonByName(ss) {
        for (let Cs = 0; Cs < this.skeletons.length; Cs++)
          if (this.skeletons[Cs].name === ss) return this.skeletons[Cs];
        return null
      }
      getMorphTargetManagerById(ss) {
        for (let Cs = 0; Cs < this.morphTargetManagers.length; Cs++)
          if (this.morphTargetManagers[Cs].uniqueId === ss) return this.morphTargetManagers[Cs];
        return null
      }
      getMorphTargetById(ss) {
        for (let Cs = 0; Cs < this.morphTargetManagers.length; ++Cs) {
          const ts = this.morphTargetManagers[Cs];
          for (let Cs = 0; Cs < ts.numTargets; ++Cs) {
            const ks = ts.getTarget(Cs);
            if (ks.id === ss) return ks
          }
        }
        return null
      }
      getMorphTargetByName(ss) {
        for (let Cs = 0; Cs < this.morphTargetManagers.length; ++Cs) {
          const ts = this.morphTargetManagers[Cs];
          for (let Cs = 0; Cs < ts.numTargets; ++Cs) {
            const ks = ts.getTarget(Cs);
            if (ks.name === ss) return ks
          }
        }
        return null
      }
      getPostProcessByName(ss) {
        for (let Cs = 0; Cs < this.postProcesses.length; ++Cs) {
          const ts = this.postProcesses[Cs];
          if (ts.name === ss) return ts
        }
        return null
      }
      isActiveMesh(ss) {
        return -1 !== this._activeMeshes.indexOf(ss)
      }
      get uid() {
        return this._uid || (this._uid = ks.h.RandomId()), this._uid
      }
      addExternalData(ss, Cs) {
        return this._externalData || (this._externalData = new zs), this._externalData.add(ss, Cs)
      }
      getExternalData(ss) {
        return this._externalData ? this._externalData.get(ss) : null
      }
      getOrAddExternalDataWithFactory(ss, Cs) {
        return this._externalData || (this._externalData = new zs), this._externalData.getOrAddWithFactory(ss, Cs)
      }
      removeExternalData(ss) {
        return this._externalData.remove(ss)
      }
      _evaluateSubMesh(ss, Cs, ts, ks) {
        if (ks || ss.isInFrustum(this._frustumPlanes)) {
          for (let ks = 0, os = this._evaluateSubMeshStage; ks < os.length; ks++) {
            os[ks].action(Cs, ss)
          }
          const ts = ss.qH();
          null !== ts && void 0 !== ts && (ts.hasRenderTargetTextures && null != ts.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(ts) && (this._processedMaterials.push(ts), this._materialsRenderTargets.concatWithNoDuplicate(ts.getRenderTargetTextures())), this._renderingManager.dispatch(ss, Cs, ts))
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
            const Cs = this.activeCameras[ss];
            Cs && Cs._activeMeshes && Cs._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let ss = 0; ss < this.textures.length; ss++) {
            const Cs = this.textures[ss];
            Cs && Cs.renderList && Cs.freeRenderingGroups()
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
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const Ps = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const ss of Ps) ss.objectRenderer._freezeActiveMeshes(ks);
          return this._freezeActiveMeshesCancel = (0, os.e)((() => {
            let ss = !0,
              Cs = !0;
            for (const ts of Ps) ss && (ss = ts.objectRenderer._isFrozen), Cs && (Cs = null !== ts.objectRenderer._freezeActiveMeshesCancel);
            if (ss) return !0;
            if (!Cs) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Es, this._skipEvaluateActiveMeshesCompletely = ss, Cs?.()
          }), ((ss, Cs) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), Cs) {
              const Cs = "Scene: Timeout while waiting for meshes to be frozen.";
              ts ? ts(Cs) : (tt.e.Error(Cs), ss && tt.e.Error(ss))
            } else {
              const Cs = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              ts ? ts(Cs) : (tt.e.Error(Cs), ss && (tt.e.Error(ss), ss.stack && tt.e.Error(ss.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Es, this._skipEvaluateActiveMeshesCompletely = ss, ks)
              for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._freeze();
            Cs && Cs()
          } else ts && ts("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let ss = 0; ss < this.meshes.length; ss++) {
          const Cs = this.meshes[ss];
          Cs._internalAbstractMeshDataInfo && (Cs._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const ss = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const Cs of ss) Cs.objectRenderer._unfreezeActiveMeshes()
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
            for (let Cs = 0; Cs < ss; Cs++) {
              this._activeMeshes.data[Cs].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const ss = this._activeParticleSystems.length;
            for (let Cs = 0; Cs < ss; Cs++) this._activeParticleSystems.data[Cs].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let os = 0, Es = this._beforeEvaluateActiveMeshStage; os < Es.length; os++) {
          Es[os].action()
        }
        const ss = this.getActiveMeshCandidates(),
          Cs = ss.length,
          ts = Qs.b.Enabled,
          ks = this.customLODSelector;
        for (let os = 0; os < Cs; os++) {
          const Cs = ss.data[os],
            Es = !ks && !Cs.kN && !Cs._internalMeshDataInfo?._LODLevels.length;
          let Ps, Os;
          if ((Es || (Ps = Cs._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Ps ? Ps[1] = -1 : (Ps = [Cs, -1], Cs._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Ps))), !Cs.isBlocked) && (ts && this._totalVertices.addCount(Cs.getTotalVertices(), !1), Cs.isReady() && Cs.isEnabled() && !Cs.jx.hasAZeroComponent)) {
            if (Cs.computeWorldMatrix(), Cs.actionManager && Cs.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Cs), Es) Os = Cs;
            else if (Os = ks ? ks(Cs, this.activeCamera) : Cs.getLOD(this.activeCamera), Ps[0] = Os, Ps[1] = this._frameId, void 0 === Os || null === Os) continue;
            if (Os !== Cs && 0 !== Os.billboardMode && Os.computeWorldMatrix(), Cs._preActivate(), Cs.isVisible && Cs.visibility > 0 && 0 !== (Cs.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Cs.hH || Cs.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(Cs), this.activeCamera._activeMeshes.push(Cs), Os !== Cs && Os._activate(this._renderId, !1);
              for (let ss = 0, ts = this._preActiveMeshStage; ss < ts.length; ss++) {
                ts[ss].action(Cs)
              }
              Cs._activate(this._renderId, !1) && (Cs.kN ? Cs._internalAbstractMeshDataInfo._actAsRegularMesh && (Os = Cs) : Os._internalAbstractMeshDataInfo._onlyForInstances = !1, Os._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(Cs, Os)), Cs._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let ss = 0; ss < this.zK.length; ss++) {
            const Cs = this.zK[ss];
            if (!Cs.isStarted() || !Cs.emitter) continue;
            const ts = Cs.emitter;
            ts.position && !ts.isEnabled() || (this._activeParticleSystems.push(Cs), Cs.animate(), this._renderingManager.dispatchParticles(Cs))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(ss) {
        this._skeletonsEnabled && ss.skeleton && (this._activeSkeletons.pushNoDuplicate(ss.skeleton) && (ss.skeleton.prepare(), this._activeBones.addCount(ss.skeleton.bones.length, !1)), ss.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(ss) && this.frameGraph && ss.applySkeleton(ss.skeleton))
      }
      _activeMesh(ss, Cs) {
        this._prepareSkeleton(Cs);
        let ts = ss.mps || ss.kN || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Cs.hH;
        if (Cs && Cs.sK && Cs.sK.length > 0) {
          const ks = this.getActiveSubMeshCandidates(Cs),
            os = ks.length;
          ts = ts || 1 === os;
          for (let Es = 0; Es < os; Es++) {
            const os = ks.data[Es];
            this._evaluateSubMesh(os, Cs, ss, ts)
          }
        }
      }
      updateTransformMatrix(ss) {
        const Cs = this.activeCamera;
        if (Cs)
          if (Cs._renderingMultiview) {
            const ts = Cs._rigCameras[0],
              ks = Cs._rigCameras[1];
            this.setTransformMatrix(ts.getViewMatrix(), ts.getProjectionMatrix(ss), ks.getViewMatrix(), ks.getProjectionMatrix(ss))
          } else this.setTransformMatrix(Cs.getViewMatrix(), Cs.getProjectionMatrix(ss))
      }
      _bindFrameBuffer(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (ss && ss._multiviewTexture ? ss._multiviewTexture._bindFrameBuffer() : ss && ss.outputRenderTarget ? ss.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), Cs && this._clearFrameBuffer(ss)
      }
      _clearFrameBuffer(ss) {
        if (ss && ss._multiviewTexture);
        else if (ss && ss.outputRenderTarget && !ss._renderingMultiview) {
          const Cs = ss.outputRenderTarget;
          Cs.onClearObservable.hasObservers() ? Cs.onClearObservable.notifyObservers(this._engine) : Cs.skipInitialClear || ss.isRightCamera || (this.autoClear && this._engine.clear(Cs.clearColor || this._clearColor, !Cs._cleared, !0, !0), Cs._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (ss && ss._skipRendering) return;
        const os = this._engine;
        if (this._activeCamera = ss, !this.activeCamera) throw new Error("Active camera not set");
        if (os.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && ts) {
          let Cs = !0;
          ss._renderingMultiview && ss.outputRenderTarget && (Cs = ss.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, ss.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), ss._renderingMultiview && ss.outputRenderTarget && (ss.outputRenderTarget.skipInitialClear = Cs)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = ss.outputRenderTarget?.renderPassId ?? ss.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let ks = 0; ks < this._softwareSkinnedMeshes.length; ks++) {
          const ss = this._softwareSkinnedMeshes.data[ks];
          ss.applySkeleton(ss.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), ss.customRenderTargets && ss.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(ss.customRenderTargets), Cs && Cs.customRenderTargets && Cs.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(Cs.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let ks = 0, Os = this._gatherActiveCameraRenderTargetsStage; ks < Os.length; ks++) {
          Os[ks].action(this._renderTargets)
        }
        let Es = !1;
        if (this.renderTargetsEnabled) {
          let ss;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            ks.h.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const Cs = this.getBoundingBoxRenderer?.();
            for (let ts = 0; ts < this._renderTargets.length; ts++) {
              const ks = this._renderTargets.data[ts];
              if (ks._shouldRender()) {
                this._renderId++;
                const ts = ks.activeCamera && ks.activeCamera !== this.activeCamera;
                Cs && !ss && (ss = Cs.renderList.length > 0 ? Cs.renderList.data.slice() : [], ss.length = Cs.renderList.length), ks.render(ts, this.dumpNextRenderTargets), Es = !0
              }
            }
            Cs && ss && (Cs.renderList.data = ss, Cs.renderList.length = ss.length), ks.h.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const Cs = this.getBoundingBoxRenderer?.();
            Cs && !ss && (ss = Cs.renderList.length > 0 ? Cs.renderList.data.slice() : [], ss.length = Cs.renderList.length);
            for (let ss = 0, ts = this._cameraDrawRenderTargetStage; ss < ts.length; ss++) {
              Es = ts[ss].action(this.activeCamera) || Es
            }
            Cs && ss && (Cs.renderList.data = ss, Cs.renderList.length = ss.length)
          }
          this._intermediateRendering = !1
        }
        Es && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || ss._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let ks = 0, Os = this._beforeCameraDrawStage; ks < Os.length; ks++) {
          Os[ks].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const Ps = os.snapshotRendering && 1 === os.snapshotRenderingMode;
        Ps && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Ps), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let ks = 0, Os = this._afterCameraDrawStage; ks < Os.length; ks++) {
          Os[ks].action(this.activeCamera)
        }
        if (this.postProcessManager && !ss._multiviewTexture) {
          const Cs = ss.outputRenderTarget ? ss.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(ss.isIntermediate, Cs)
        }
        for (let ks = 0, Os = this._afterCameraPostProcessStage; ks < Os.length; ks++) {
          Os[ks].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === ss.cameraRigMode || ss._renderingMultiview) return ss._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(ss, void 0, Cs), void this.onAfterRenderCameraObservable.notifyObservers(ss);
        if (ss._useMultiviewToSingleView) this._renderMultiviewToSingleView(ss);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(ss);
          for (let Cs = 0; Cs < ss._rigCameras.length; Cs++) this._renderForCamera(ss._rigCameras[Cs], ss)
        }
        this._activeCamera = ss, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(ss)
      }
      _checkIntersections() {
        for (let ss = 0; ss < this._meshesForIntersections.length; ss++) {
          const Cs = this._meshesForIntersections.data[ss];
          if (Cs.actionManager)
            for (let ss = 0; Cs.actionManager && ss < Cs.actionManager.actions.length; ss++) {
              const ts = Cs.actionManager.actions[ss];
              if (12 === ts.trigger || 13 === ts.trigger) {
                const ss = ts.getTriggerParameter(),
                  ks = ss.mesh ? ss.mesh : ss,
                  os = ks.Jps(Cs, ss.usePreciseIntersection),
                  Es = Cs._intersectionsInProgress.indexOf(ks);
                os && -1 === Es ? 12 === ts.trigger ? (ts._executeCurrent(fs.CreateNew(Cs, void 0, ks)), Cs._intersectionsInProgress.push(ks)) : 13 === ts.trigger && Cs._intersectionsInProgress.push(ks) : !os && Es > -1 && (13 === ts.trigger && ts._executeCurrent(fs.CreateNew(Cs, void 0, ks)), Cs.actionManager.hasSpecificTrigger(13, (ss => {
                  const Cs = ss.mesh ? ss.mesh : ss;
                  return ks === Cs
                })) && 13 !== ts.trigger || Cs._intersectionsInProgress.splice(Es, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(ss) {}
      _animate(ss) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let ss = Math.max(Ot.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Ot.MaxDeltaTime)) + this._timeAccumulator;
          const Cs = this._engine.getTimeStep(),
            ts = 1e3 / Cs / 1e3;
          let ks = 0;
          const os = this._engine.getLockstepMaxSteps();
          let Es = Math.floor(ss / Cs);
          for (Es = Math.min(Es, os); ss > 0 && ks < Es;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Cs * ts, this._animate(Cs), this.onAfterAnimationsObservable.notifyObservers(this), this.Y5 && this._advancePhysicsEngineStep(Cs), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, ks++, ss -= Cs;
          this._timeAccumulator = ss < 0 ? 0 : ss
        } else {
          const ss = this.useConstantAnimationDeltaTime ? 16 : Math.max(Ot.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Ot.MaxDeltaTime));
          this._animationRatio = .06 * ss, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Y5 && this._advancePhysicsEngineStep(ss)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(ss) {
        if (ss?.outputRenderTarget && !ss?.isRigCamera && (ss.outputRenderTarget._cleared = !1), ss?.rigCameras?.length)
          for (let Cs = 0; Cs < ss.rigCameras.length; ++Cs) {
            const ts = ss.rigCameras[Cs].outputRenderTarget;
            ts && (ts._cleared = !1)
          }
      }
      resetDrawCache(ss) {
        if (this.meshes)
          for (const Cs of this.meshes) Cs.resetDrawCache(ss)
      }
      _renderWithFrameGraph() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Cs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, ss)
          for (const ts of this.cameras)
            if (ts.update(), 0 !== ts.cameraRigMode)
              for (let ss = 0; ss < ts._rigCameras.length; ss++) ts._rigCameras[ss].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(Cs)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(ss) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const Cs = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), ks.h.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let ss = 0; ss < this._renderTargets.length; ss++) {
            const ts = this._renderTargets.data[ss],
              ks = ts.activeCamera || Cs;
            this._renderRenderTarget(ts, ks, !0, this.dumpNextRenderTargets)
          }
          ks.h.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let ts = 0, ks = this._beforeClearStage; ts < ks.length; ts++) {
          ks[ts].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const Cs = this.getActiveMeshCandidates(),
            ts = Cs.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let ss = 0; ss < ts; ss++) {
                const ts = Cs.data[ss];
                ts._internalAbstractMeshDataInfo._wasActiveLastFrame && ts.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const ss = this._activeParticleSystems.length;
              for (let Cs = 0; Cs < ss; Cs++) this._activeParticleSystems.data[Cs].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let ks = 0; ks < ts; ks++) {
              const ts = Cs.data[ks];
              ts._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, ts.isBlocked || (this._totalVertices.addCount(ts.getTotalVertices(), !1), ts.isReady() && ts.isEnabled() && !ts.jx.hasAZeroComponent && (ts.computeWorldMatrix(ss), ts.actionManager && ts.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(ts)))
            }
            if (this.particlesEnabled)
              for (let ss = 0; ss < this.zK.length; ss++) {
                const Cs = this.zK[ss];
                if (!Cs.isStarted() || !Cs.emitter) continue;
                const ts = Cs.emitter;
                ts.position && !ts.isEnabled() || (this._activeParticleSystems.push(Cs), Cs.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, ss._shouldRender()) {
          if (this._renderId++, this.activeCamera = Cs, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), ss.render(ts, ks)
        }
        this._intermediateRendering = !1
      }
      render() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.gR) return;
        const ts = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(ss, Cs)
        } finally {
          this._renderingMeshEvaluationDepth = ts
        }
      }
      _renderFrame(ss, Cs) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Ts.c.JY = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const ts of this.activeCameras) this._checkCameraRenderTarget(ts);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), Cs || this.animate();
        for (let ts = 0, ks = this._beforeCameraUpdateStage; ts < ks.length; ts++) {
          ks[ts].action()
        }
        if (ss)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let ts = 0; ts < this.activeCameras.length; ts++) {
              const ss = this.activeCameras[ts];
              if (ss.update(), 0 !== ss.cameraRigMode)
                for (let Cs = 0; Cs < ss._rigCameras.length; Cs++) ss._rigCameras[Cs].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let ts = 0; ts < this.activeCamera._rigCameras.length; ts++) this.activeCamera._rigCameras[ts].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(ss, Cs);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const ss = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            ks.h.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let Cs = 0; Cs < this.customRenderTargets.length; Cs++) {
              const ts = this.customRenderTargets[Cs],
                ks = ts.activeCamera || this.activeCamera;
              this._renderRenderTarget(ts, ks, ss !== ks, this.dumpNextRenderTargets)
            }
            ks.h.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = ss?.renderPassId ?? 0, this.activeCamera = ss, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let Cs = 0, ts = this._beforeClearStage; Cs < ts.length; Cs++) {
            ts[Cs].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let Cs = 0, ts = this._gatherRenderTargetsStage; Cs < ts.length; Cs++) {
            ts[Cs].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Cs = 0; Cs < this.activeCameras.length; Cs++) this._processSubCameras(this.activeCameras[Cs], Cs > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let ts = 0, ks = this._afterRenderStage; ts < ks.length; ts++) {
          ks[ts].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let ss = 0; ss < this._toBeDisposed.length; ss++) {
            const Cs = this._toBeDisposed[ss];
            Cs && Cs.dispose()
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
        if (this.gR) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, Ss.c)(this.stopAllAnimations)) {
          for (const ss of this._activeAnimatables) ss.onAnimationEndObservable.clear(), ss.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const ss = this._activeRequests.slice();
        for (const Es of ss) Es.abort();
        this._activeRequests.length = 0;
        try {
          this.mY.notifyObservers(this)
        } catch (os) {
          tt.e.Error("An error occurred while calling onDisposeObservable!", os)
        }
        this.detachControl();
        const Cs = this._engine.getInputElement?.();
        if (Cs)
          for (let Es = 0; Es < this.cameras.length; Es++) this.cameras[Es].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (ss => ss.dispose(!0))), this._disposeList(this.transformNodes, (ss => ss.dispose(!0)));
        const ts = this.cameras;
        this._disposeList(ts), this._disposeList(this.zK), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let ks = this._engine.scenes.indexOf(this);
        if (ks > -1 && this._engine.scenes.splice(ks, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Ts.g)(), As.e._LastCreatedScene === this) {
          As.e._LastCreatedScene = null;
          let ss = As.e.Instances.length - 1;
          for (; ss >= 0;) {
            const Cs = As.e.Instances[ss];
            if (Cs.scenes.length > 0) {
              As.e._LastCreatedScene = Cs.scenes[this._engine.scenes.length - 1];
              break
            }
            ss--
          }
        }
        ks = this._engine._virtualScenes.indexOf(this), ks > -1 && this._engine._virtualScenes.splice(ks, 1), this._engine.wipeCaches(!0), this.mY.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(ss, Cs) {
        const ts = ss.slice(0);
        Cs = Cs ?? (ss => ss.dispose());
        for (const ks of ts) Cs(ks);
        ss.length = 0
      }
      get gR() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let ss = 0; ss < this.meshes.length; ss++) {
          const Cs = this.meshes[ss].geometry;
          Cs && Cs.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const ss of this.textures) {
          ss._buffer && (ss._buffer = null)
        }
      }
      getWorldExtends(ss) {
        const Cs = new ps.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          ts = new ps.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        ss = ss || (() => !0);
        const ks = this.meshes.filter(ss);
        for (const os of ks) {
          if (os.computeWorldMatrix(!0), !os.sK || 0 === os.sK.length || os.infiniteDistance) continue;
          const ss = os.P_(),
            ks = ss.boundingBox.minimumWorld,
            Es = ss.boundingBox.maximumWorld;
          ps.r.CheckExtends(ks, Cs, ts), ps.r.CheckExtends(Es, Cs, ts)
        }
        return Cs.x === Number.MAX_VALUE ? {
          min: ps.r.Zero(),
          max: ps.r.Zero()
        } : {
          min: Cs,
          max: ts
        }
      }
      createPickingRay(ss, Cs, ts, ks) {
        throw (0, Ss.j)("Ray")
      }
      createPickingRayToRef(ss, Cs, ts, ks, os) {
        throw (0, Ss.j)("Ray")
      }
      createPickingRayInCameraSpace(ss, Cs, ts) {
        throw (0, Ss.j)("Ray")
      }
      createPickingRayInCameraSpaceToRef(ss, Cs, ts, ks) {
        throw (0, Ss.j)("Ray")
      }
      Uq(ss, Cs, ts, ks, os, Es) {
        const Ps = (0, Ss.j)("Ray", !0);
        return Ps && tt.e.Warn(Ps), new qs.c
      }
      pickWithBoundingInfo(ss, Cs, ts, ks, os) {
        const Es = (0, Ss.j)("Ray", !0);
        return Es && tt.e.Warn(Es), new qs.c
      }
      pickWithRay(ss, Cs, ts, ks) {
        throw (0, Ss.j)("Ray")
      }
      multiPick(ss, Cs, ts, ks, os) {
        throw (0, Ss.j)("Ray")
      }
      multiPickWithRay(ss, Cs, ts) {
        throw (0, Ss.j)("Ray")
      }
      setPointerOverMesh(ss, Cs, ts) {
        this._inputManager.setPointerOverMesh(ss, Cs, ts)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const ss of this.geometries) ss._rebuild();
        for (const ss of this.meshes) ss._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const ss of this._components) ss.rebuild();
        for (const ss of this.zK) ss.rebuild();
        if (this.spriteManagers)
          for (const ss of this.spriteManagers) ss.rebuild()
      }
      _rebuildTextures() {
        for (const ss of this.textures) ss._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(ss, Cs, ts) {
        if (void 0 === Cs) return ss;
        const ks = [];
        for (const os in ss) {
          const Es = ss[os];
          hs.b && hs.b.MatchesQuery(Es, Cs) && (!ts || ts(Es)) && ks.push(Es)
        }
        return ks
      }
      getMeshesByTags(ss, Cs) {
        return this._getByTags(this.meshes, ss, Cs)
      }
      getCamerasByTags(ss, Cs) {
        return this._getByTags(this.cameras, ss, Cs)
      }
      getLightsByTags(ss, Cs) {
        return this._getByTags(this.lights, ss, Cs)
      }
      getMaterialByTags(ss, Cs) {
        return this._getByTags(this.materials, ss, Cs).concat(this._getByTags(this.multiMaterials, ss, Cs))
      }
      getTransformNodesByTags(ss, Cs) {
        return this._getByTags(this.transformNodes, ss, Cs)
      }
      setRenderingOrder(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ss, Cs, ts, ks)
      }
      setRenderingAutoClearDepthStencil(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ss, Cs, ts, ks)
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
      markAllMaterialsAsDirty(ss, Cs) {
        if (!this._blockMaterialDirtyMechanism)
          for (const ts of this.materials) Cs && !Cs(ts) || ts.FEs(ss)
      }
      _loadFile(ss, Cs, ts, ks, os, Es, Ps) {
        const Os = (0, es.n)(ss, Cs, ts, ks ? this.offlineProvider : void 0, os, Es, Ps);
        return this._activeRequests.push(Os), Os.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), Os
      }
      async _loadFileAsync(ss, Cs, ts, ks, os) {
        return await new Promise(((Es, Ps) => {
          this._loadFile(ss, (ss => {
            Es(ss)
          }), Cs, ts, ks, ((ss, Cs) => {
            Ps(Cs)
          }), os)
        }))
      }
      async _loadDelayedFileAsync(ss, Cs, ts) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const ks = `${ss}|${Cs?"binary":"string"}`;
        let os = this._delayedFileRequests.get(ks);
        if (!os) {
          os = Cs ? this._loadFileAsync(ss, void 0, ts, !0) : this._loadFileAsync(ss, void 0, ts, !1);
          const Es = os;
          (async () => {
            try {
              await Es
            } catch {}
            this._delayedFileRequests?.delete(ks)
          })(), this._delayedFileRequests.set(ks, os)
        }
        return await os
      }
      _requestFile(ss, Cs, ts, ks, os, Es, Ps) {
        const Os = (0, es.x)(ss, Cs, ts, ks ? this.offlineProvider : void 0, os, Es, Ps);
        return this._activeRequests.push(Os), Os.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), Os
      }
      async _requestFileAsync(ss, Cs, ts, ks, os) {
        return await new Promise(((Es, Ps) => {
          this._requestFile(ss, (ss => {
            Es(ss)
          }), Cs, ts, ks, (ss => {
            Ps(ss)
          }), os)
        }))
      }
      _readFile(ss, Cs, ts, ks, os) {
        const Es = (0, es.r)(ss, Cs, ts, ks, os);
        return this._activeRequests.push(Es), Es.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), Es
      }
      async _readFileAsync(ss, Cs, ts) {
        return await new Promise(((ks, os) => {
          this._readFile(ss, (ss => {
            ks(ss)
          }), Cs, ts, (ss => {
            os(ss)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, Ss.j)("performanceViewerSceneExtension")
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
    Ot.FOGMODE_NONE = 0, Ot.FOGMODE_EXP = 1, Ot.FOGMODE_EXP2 = 2, Ot.FOGMODE_LINEAR = 3, Ot.MinDeltaTime = 1, Ot.MaxDeltaTime = 1e3, Ot._OriginalDefaultMaterialFactory = Ot.DefaultMaterialFactory;
    let zt = !1;

    function ht() {
      zt || (zt = !0, (0, kt.g)("BABYLON.Scene", Ot))
    }(CC = Ot.prototype).sortActiveAnimatables ?? (CC.sortActiveAnimatables = (0, Ss.i)("Scene", "sortActiveAnimatables")), (tC = Ot.prototype).beginWeightedAnimation ?? (tC.beginWeightedAnimation = (0, Ss.i)("Scene", "beginWeightedAnimation")), (kC = Ot.prototype).beginAnimation ?? (kC.beginAnimation = (0, Ss.i)("Scene", "beginAnimation")), (oC = Ot.prototype).beginHierarchyAnimation ?? (oC.beginHierarchyAnimation = (0, Ss.i)("Scene", "beginHierarchyAnimation")), (EC = Ot.prototype).beginDirectAnimation ?? (EC.beginDirectAnimation = (0, Ss.i)("Scene", "beginDirectAnimation")), (PC = Ot.prototype).beginDirectHierarchyAnimation ?? (PC.beginDirectHierarchyAnimation = (0, Ss.i)("Scene", "beginDirectHierarchyAnimation")), (OC = Ot.prototype).getAnimatableByTarget ?? (OC.getAnimatableByTarget = (0, Ss.i)("Scene", "getAnimatableByTarget")), (zC = Ot.prototype).getAllAnimatablesByTarget ?? (zC.getAllAnimatablesByTarget = (0, Ss.i)("Scene", "getAllAnimatablesByTarget")), (hC = Ot.prototype).stopAllAnimations ?? (hC.stopAllAnimations = (0, Ss.i)("Scene", "stopAllAnimations")), (pC = Ot.prototype).getSoundByName ?? (pC.getSoundByName = (0, Ss.i)("Scene", "getSoundByName")), (xC = Ot.prototype).createOrUpdateSelectionOctree ?? (xC.createOrUpdateSelectionOctree = (0, Ss.i)("Scene", "createOrUpdateSelectionOctree")), (DC = Ot.prototype).createDefaultLight ?? (DC.createDefaultLight = (0, Ss.i)("Scene", "createDefaultLight")), (qC = Ot.prototype).createDefaultCamera ?? (qC.createDefaultCamera = (0, Ss.i)("Scene", "createDefaultCamera")), (fC = Ot.prototype).createDefaultCameraOrLight ?? (fC.createDefaultCameraOrLight = (0, Ss.i)("Scene", "createDefaultCameraOrLight")), (HC = Ot.prototype).createDefaultSkybox ?? (HC.createDefaultSkybox = (0, Ss.i)("Scene", "createDefaultSkybox")), (TC = Ot.prototype).createDefaultEnvironment ?? (TC.createDefaultEnvironment = (0, Ss.i)("Scene", "createDefaultEnvironment")), (MC = Ot.prototype).createDefaultVRExperience ?? (MC.createDefaultVRExperience = (0, Ss.i)("Scene", "createDefaultVRExperience")), (wC = Ot.prototype).createDefaultXRExperienceAsync ?? (wC.createDefaultXRExperienceAsync = (0, Ss.i)("Scene", "createDefaultXRExperienceAsync")), (XC = Ot.prototype).getGlowLayerByName ?? (XC.getGlowLayerByName = (0, Ss.i)("Scene", "getGlowLayerByName")), (AC = Ot.prototype).getHighlightLayerByName ?? (AC.getHighlightLayerByName = (0, Ss.i)("Scene", "getHighlightLayerByName")), (SC = Ot.prototype).getSelectionOutlineLayerByName ?? (SC.getSelectionOutlineLayerByName = (0, Ss.i)("Scene", "getSelectionOutlineLayerByName")), (uC = Ot.prototype).removeLensFlareSystem ?? (uC.removeLensFlareSystem = (0, Ss.i)("Scene", "removeLensFlareSystem")), (nC = Ot.prototype).addLensFlareSystem ?? (nC.addLensFlareSystem = (0, Ss.i)("Scene", "addLensFlareSystem")), (vC = Ot.prototype).getLensFlareSystemByName ?? (vC.getLensFlareSystemByName = (0, Ss.i)("Scene", "getLensFlareSystemByName")), (lC = Ot.prototype).getLensFlareSystemByID ?? (lC.getLensFlareSystemByID = (0, Ss.i)("Scene", "getLensFlareSystemByID")), (VC = Ot.prototype).getLensFlareSystemById ?? (VC.getLensFlareSystemById = (0, Ss.i)("Scene", "getLensFlareSystemById")), (GC = Ot.prototype).getPhysicsEngine ?? (GC.getPhysicsEngine = (0, Ss.i)("Scene", "getPhysicsEngine")), (aC = Ot.prototype).enablePhysics ?? (aC.enablePhysics = (0, Ss.i)("Scene", "enablePhysics")), (FC = Ot.prototype).disablePhysicsEngine ?? (FC.disablePhysicsEngine = (0, Ss.i)("Scene", "disablePhysicsEngine")), (BC = Ot.prototype).isPhysicsEnabled ?? (BC.isPhysicsEnabled = (0, Ss.i)("Scene", "isPhysicsEnabled")), (bC = Ot.prototype).deleteCompoundImpostor ?? (bC.deleteCompoundImpostor = (0, Ss.i)("Scene", "deleteCompoundImpostor")), (cC = Ot.prototype).removeReflectionProbe ?? (cC.removeReflectionProbe = (0, Ss.i)("Scene", "removeReflectionProbe")), (KC = Ot.prototype).addReflectionProbe ?? (KC.addReflectionProbe = (0, Ss.i)("Scene", "addReflectionProbe")), (RC = Ot.prototype).getBoundingBoxRenderer ?? (RC.getBoundingBoxRenderer = (0, Ss.i)("Scene", "getBoundingBoxRenderer")), (LC = Ot.prototype).enableDepthRenderer ?? (LC.enableDepthRenderer = (0, Ss.i)("Scene", "enableDepthRenderer")), (gC = Ot.prototype).disableDepthRenderer ?? (gC.disableDepthRenderer = (0, Ss.i)("Scene", "disableDepthRenderer")), (UC = Ot.prototype).enableFluidRenderer ?? (UC.enableFluidRenderer = (0, Ss.i)("Scene", "enableFluidRenderer")), (yC = Ot.prototype).disableFluidRenderer ?? (yC.disableFluidRenderer = (0, Ss.i)("Scene", "disableFluidRenderer")), (WC = Ot.prototype).enableGeometryBufferRenderer ?? (WC.enableGeometryBufferRenderer = (0, Ss.i)("Scene", "enableGeometryBufferRenderer")), (iC = Ot.prototype).disableGeometryBufferRenderer ?? (iC.disableGeometryBufferRenderer = (0, Ss.i)("Scene", "disableGeometryBufferRenderer")), (rC = Ot.prototype).enableIblCdfGenerator ?? (rC.enableIblCdfGenerator = (0, Ss.i)("Scene", "enableIblCdfGenerator")), (ZC = Ot.prototype).disableIblCdfGenerator ?? (ZC.disableIblCdfGenerator = (0, Ss.i)("Scene", "disableIblCdfGenerator")), (QC = Ot.prototype).getOutlineRenderer ?? (QC.getOutlineRenderer = (0, Ss.i)("Scene", "getOutlineRenderer")), (JC = Ot.prototype).enablePrePassRenderer ?? (JC.enablePrePassRenderer = (0, Ss.i)("Scene", "enablePrePassRenderer")), (IC = Ot.prototype).disablePrePassRenderer ?? (IC.disablePrePassRenderer = (0, Ss.i)("Scene", "disablePrePassRenderer")), (YC = Ot.prototype).enableSubSurfaceForPrePass ?? (YC.enableSubSurfaceForPrePass = (0, Ss.i)("Scene", "enableSubSurfaceForPrePass")), (dC = Ot.prototype).disableSubSurfaceForPrePass ?? (dC.disableSubSurfaceForPrePass = (0, Ss.i)("Scene", "disableSubSurfaceForPrePass")), (eC = Ot.prototype).pickSprite ?? (eC.pickSprite = (0, Ss.i)("Scene", "pickSprite")), (NC = Ot.prototype).pickSpriteWithRay ?? (NC.pickSpriteWithRay = (0, Ss.i)("Scene", "pickSpriteWithRay")), (mC = Ot.prototype).multiPickSprite ?? (mC.multiPickSprite = (0, Ss.i)("Scene", "multiPickSprite")), (jC = Ot.prototype).multiPickSpriteWithRay ?? (jC.multiPickSpriteWithRay = (0, Ss.i)("Scene", "multiPickSpriteWithRay")), (st = Ot.prototype).setPointerOverSprite ?? (st.setPointerOverSprite = (0, Ss.i)("Scene", "setPointerOverSprite")), (Ct = Ot.prototype).getPointerOverSprite ?? (Ct.getPointerOverSprite = (0, Ss.i)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(Ot.prototype, "mainSoundTrack") || Object.defineProperty(Ot.prototype, "mainSoundTrack", (0, Ss.g)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(Ot.prototype, "soundTracks") || Object.defineProperty(Ot.prototype, "soundTracks", (0, Ss.g)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(Ot.prototype, "audioEnabled") || Object.defineProperty(Ot.prototype, "audioEnabled", (0, Ss.g)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(Ot.prototype, "headphone") || Object.defineProperty(Ot.prototype, "headphone", (0, Ss.g)("Scene", "headphone")), Object.getOwnPropertyDescriptor(Ot.prototype, "audioListenerPositionProvider") || Object.defineProperty(Ot.prototype, "audioListenerPositionProvider", (0, Ss.g)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(Ot.prototype, "audioListenerRotationProvider") || Object.defineProperty(Ot.prototype, "audioListenerRotationProvider", (0, Ss.g)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(Ot.prototype, "audioPositioningRefreshRate") || Object.defineProperty(Ot.prototype, "audioPositioningRefreshRate", (0, Ss.g)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(Ot.prototype, "selectionOctree") || Object.defineProperty(Ot.prototype, "selectionOctree", (0, Ss.g)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(Ot.prototype, "debugLayer") || Object.defineProperty(Ot.prototype, "debugLayer", (0, Ss.g)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(Ot.prototype, "gamepadManager") || Object.defineProperty(Ot.prototype, "gamepadManager", (0, Ss.g)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(Ot.prototype, "simplificationQueue") || Object.defineProperty(Ot.prototype, "simplificationQueue", (0, Ss.g)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(Ot.prototype, "onBeforePhysicsObservable") || Object.defineProperty(Ot.prototype, "onBeforePhysicsObservable", (0, Ss.g)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(Ot.prototype, "onAfterPhysicsObservable") || Object.defineProperty(Ot.prototype, "onAfterPhysicsObservable", (0, Ss.g)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(Ot.prototype, "reflectionProbes") || Object.defineProperty(Ot.prototype, "reflectionProbes", (0, Ss.g)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(Ot.prototype, "forceShowBoundingBoxes") || Object.defineProperty(Ot.prototype, "forceShowBoundingBoxes", (0, Ss.g)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(Ot.prototype, "depthPeelingRenderer") || Object.defineProperty(Ot.prototype, "depthPeelingRenderer", (0, Ss.g)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(Ot.prototype, "useOrderIndependentTransparency") || Object.defineProperty(Ot.prototype, "useOrderIndependentTransparency", (0, Ss.g)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(Ot.prototype, "fluidRenderer") || Object.defineProperty(Ot.prototype, "fluidRenderer", (0, Ss.g)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(Ot.prototype, "geometryBufferRenderer") || Object.defineProperty(Ot.prototype, "geometryBufferRenderer", (0, Ss.g)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(Ot.prototype, "iblCdfGenerator") || Object.defineProperty(Ot.prototype, "iblCdfGenerator", (0, Ss.g)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(Ot.prototype, "prePassRenderer") || Object.defineProperty(Ot.prototype, "prePassRenderer", (0, Ss.g)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(Ot.prototype, "subSurfaceConfiguration") || Object.defineProperty(Ot.prototype, "subSurfaceConfiguration", (0, Ss.g)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(Ot.prototype, "spriteManagers") || Object.defineProperty(Ot.prototype, "spriteManagers", (0, Ss.g)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(Ot.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(Ot.prototype, "onBeforeSpritesRenderingObservable", (0, Ss.g)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(Ot.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(Ot.prototype, "onAfterSpritesRenderingObservable", (0, Ss.g)("Scene", "onAfterSpritesRenderingObservable"))
  },
  43738: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      e: () => os
    });
    class ks {}
    ks.NAME_EFFECTLAYER = "EffectLayer", ks.NAME_LAYER = "Layer", ks.NAME_LENSFLARESYSTEM = "LensFlareSystem", ks.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", ks.NAME_PARTICLESYSTEM = "ParticleSystem", ks.NAME_GAMEPAD = "Gamepad", ks.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", ks.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", ks.NAME_PREPASSRENDERER = "PrePassRenderer", ks.NAME_DEPTHRENDERER = "DepthRenderer", ks.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", ks.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", ks.NAME_SPRITE = "Sprite", ks.NAME_SUBSURFACE = "SubSurface", ks.NAME_OUTLINERENDERER = "Outline", ks.NAME_PROCEDURALTEXTURE = "ProceduralTexture", ks.NAME_SHADOWGENERATOR = "ShadowGenerator", ks.NAME_OCTREE = "xps", ks.NAME_PHYSICSENGINE = "PhysicsEngine", ks.NAME_AUDIO = "Audio", ks.NAME_FLUIDRENDERER = "FluidRenderer", ks.NAME_IBLCDFGENERATOR = "iblCDFGenerator", ks.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", ks.STEP_ISREADYFORMESH_EFFECTLAYER = 0, ks.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, ks.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, ks.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, ks.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, ks.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, ks.STEP_BEFORECAMERADRAW_PREPASS = 0, ks.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, ks.STEP_BEFORECAMERADRAW_LAYER = 2, ks.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, ks.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, ks.STEP_BEFORERENDERINGMESH_PREPASS = 0, ks.STEP_BEFORERENDERINGMESH_OUTLINE = 1, ks.STEP_AFTERRENDERINGMESH_PREPASS = 0, ks.STEP_AFTERRENDERINGMESH_OUTLINE = 1, ks.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, ks.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, ks.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, ks.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, ks.STEP_BEFORECLEAR_PREPASS = 1, ks.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, ks.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, ks.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, ks.STEP_AFTERCAMERADRAW_PREPASS = 0, ks.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, ks.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, ks.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, ks.STEP_AFTERCAMERADRAW_LAYER = 4, ks.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, ks.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, ks.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, ks.STEP_AFTERRENDER_AUDIO = 0, ks.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, ks.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, ks.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, ks.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, ks.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, ks.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, ks.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, ks.STEP_POINTERMOVE_SPRITE = 0, ks.STEP_POINTERDOWN_SPRITE = 0, ks.STEP_POINTERUP_SPRITE = 0;
    class os extends Array {
      constructor(ss) {
        super(...ss)
      }
      static Create() {
        return Object.create(os.prototype)
      }
      registerStep(ss, Cs, ts) {
        let ks, os = 0;
        for (; os < this.length; os++) {
          if (ks = this[os].index, ss < ks) break
        }
        this.splice(os, 0, {
          index: ss,
          component: Cs,
          action: ts.bind(Cs)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  43585: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      e: () => Os,
      h: () => ks,
      k: () => os,
      o: () => Es
    });

    function ks(ss, Cs, ts, ks, os, Es) {
      function Ps(ss) {
        if (void 0 !== ss && "function" !== typeof ss) throw new TypeError("Function expected");
        return ss
      }
      for (var Os, zs = ks.kind, hs = "getter" === zs ? "get" : "setter" === zs ? "set" : "value", ps = !Cs && ss ? ks.static ? ss : ss.prototype : null, xs = Cs || (ps ? Object.getOwnPropertyDescriptor(ps, ks.name) : {}), Ds = !1, qs = ts.length - 1; qs >= 0; qs--) {
        var fs = {};
        for (var Hs in ks) fs[Hs] = "access" === Hs ? {} : ks[Hs];
        for (var Hs in ks.access) fs.access[Hs] = ks.access[Hs];
        fs.addInitializer = function(ss) {
          if (Ds) throw new TypeError("Cannot add initializers after decoration has completed");
          Es.push(Ps(ss || null))
        };
        var Ts = (0, ts[qs])("accessor" === zs ? {
          get: xs.get,
          set: xs.set
        } : xs[hs], fs);
        if ("accessor" === zs) {
          if (void 0 === Ts) continue;
          if (null === Ts || "object" !== typeof Ts) throw new TypeError("Object expected");
          (Os = Ps(Ts.get)) && (xs.get = Os), (Os = Ps(Ts.set)) && (xs.set = Os), (Os = Ps(Ts.init)) && os.unshift(Os)
        } else(Os = Ps(Ts)) && ("field" === zs ? os.unshift(Os) : xs[hs] = Os)
      }
      ps && Object.defineProperty(ps, ks.name, xs), Ds = !0
    }

    function os(ss, Cs, ts) {
      for (var ks = arguments.length > 2, os = 0; os < Cs.length; os++) ts = ks ? Cs[os].call(ss, ts) : Cs[os].call(ss);
      return ks ? ts : void 0
    }

    function Es(ss, Cs, ts) {
      return "symbol" === typeof Cs && (Cs = Cs.description ? "[".concat(Cs.description, "]") : ""), Object.defineProperty(ss, "name", {
        configurable: !0,
        value: ts ? "".concat(ts, " ", Cs) : Cs
      })
    }
    Object.create;
    Object.create;

    function Ps(ss, Cs, ts, ks) {
      if ("a" === ts && !ks) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Cs ? ss !== Cs || !ks : !Cs.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === ts ? ks : "a" === ts ? ks.call(ss) : ks ? ks.value : Cs.get(ss)
    }

    function Os(ss, Cs, ts, ks, os) {
      if ("m" === ks) throw new TypeError("Private method is not writable");
      if ("a" === ks && !os) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Cs ? ss !== Cs || !os : !Cs.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === ks ? os.call(ss, ts) : os ? os.value = ts : Cs.set(ss, ts), ts
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);