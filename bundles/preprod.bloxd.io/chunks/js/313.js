export const id = 313;
export const ids = [313];
export const modules = {
  43626: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    class tV {
      constructor(VV, XV, PV) {
        this.bu = VV, this.bv = XV, this.distance = PV, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  43639: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV
    });
    var tV = PV(39982),
      pV = PV(39969),
      fV = PV(39975);
    class IV {
      constructor(VV, XV, PV) {
        this.vectors = (0, tV.b)(8, pV.o.Zero), this.center = pV.o.Zero(), this.centerWorld = pV.o.Zero(), this.extendSize = pV.o.Zero(), this.extendSizeWorld = pV.o.Zero(), this.directions = (0, tV.b)(3, pV.o.Zero), this.vectorsWorld = (0, tV.b)(8, pV.o.Zero), this.minimumWorld = pV.o.Zero(), this.maximumWorld = pV.o.Zero(), this.minimum = pV.o.Zero(), this.maximum = pV.o.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(VV, XV, PV)
      }
      reConstruct(VV, XV, PV) {
        const tV = VV.x,
          fV = VV.y,
          IV = VV.z,
          SV = XV.x,
          gV = XV.y,
          jV = XV.z,
          ZV = this.vectors;
        this.minimum.IPV(tV, fV, IV), this.maximum.IPV(SV, gV, jV), ZV[0].IPV(tV, fV, IV), ZV[1].IPV(SV, gV, jV), ZV[2].IPV(SV, fV, IV), ZV[3].IPV(tV, gV, IV), ZV[4].IPV(tV, fV, jV), ZV[5].IPV(SV, gV, IV), ZV[6].IPV(tV, gV, jV), ZV[7].IPV(SV, fV, jV), XV.addToRef(VV, this.center).scaleInPlace(.5), XV.subtractToRef(VV, this.extendSize).scaleInPlace(.5), this._worldMatrix = PV || pV.b.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(VV) {
        const XV = IV._TmpVector3,
          PV = this.maximum.subtractToRef(this.minimum, XV[0]),
          tV = PV.length();
        PV.normalizeFromLength(tV);
        const pV = tV * VV,
          fV = PV.scaleInPlace(.5 * pV),
          SV = this.center.subtractToRef(fV, XV[1]),
          gV = this.center.addToRef(fV, XV[2]);
        return this.reConstruct(SV, gV, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(VV) {
        const XV = this.minimumWorld,
          PV = this.maximumWorld,
          tV = this.directions,
          fV = this.vectorsWorld,
          IV = this.vectors;
        if (VV.isIdentity()) {
          XV.oB(this.minimum), PV.oB(this.maximum);
          for (let VV = 0; VV < 8; ++VV) fV[VV].oB(IV[VV]);
          this.extendSizeWorld.oB(this.extendSize), this.centerWorld.oB(this.center)
        } else {
          XV.KXV(Number.MAX_VALUE), PV.KXV(-Number.MAX_VALUE);
          for (let tV = 0; tV < 8; ++tV) {
            const SV = fV[tV];
            pV.o.TransformCoordinatesToRef(IV[tV], VV, SV), XV.minimizeInPlace(SV), PV.maximizeInPlace(SV)
          }
          PV.subtractToRef(XV, this.extendSizeWorld).scaleInPlace(.5), PV.addToRef(XV, this.centerWorld).scaleInPlace(.5)
        }
        pV.o.FromArrayToRef(VV.m, 0, tV[0]), pV.o.FromArrayToRef(VV.m, 4, tV[1]), pV.o.FromArrayToRef(VV.m, 8, tV[2]), this._worldMatrix = VV
      }
      isInFrustum(VV) {
        return IV.IsInFrustum(this.vectorsWorld, VV)
      }
      isCompletelyInFrustum(VV) {
        return IV.IsCompletelyInFrustum(this.vectorsWorld, VV)
      }
      intersectsPoint(VV) {
        const XV = this.minimumWorld,
          PV = this.maximumWorld,
          tV = XV.x,
          pV = XV.y,
          IV = XV.z,
          SV = PV.x,
          gV = PV.y,
          jV = PV.z,
          ZV = VV.x,
          cV = VV.y,
          bV = VV.z,
          kV = -fV.e;
        return !(SV - ZV < kV || kV > ZV - tV) && (!(gV - cV < kV || kV > cV - pV) && !(jV - bV < kV || kV > bV - IV))
      }
      intersectsSphere(VV) {
        return IV.IntersectsSphere(this.minimumWorld, this.maximumWorld, VV.centerWorld, VV.radiusWorld)
      }
      intersectsMinMax(VV, XV) {
        const PV = this.minimumWorld,
          tV = this.maximumWorld,
          pV = PV.x,
          fV = PV.y,
          IV = PV.z,
          SV = tV.x,
          gV = tV.y,
          jV = tV.z,
          ZV = VV.x,
          cV = VV.y,
          bV = VV.z,
          kV = XV.x,
          LV = XV.y,
          TV = XV.z;
        return !(SV < ZV || pV > kV) && (!(gV < cV || fV > LV) && !(jV < bV || IV > TV))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(VV, XV) {
        return VV.intersectsMinMax(XV.minimumWorld, XV.maximumWorld)
      }
      static IntersectsSphere(VV, XV, PV, tV) {
        const fV = IV._TmpVector3[0];
        pV.o.ClampToRef(PV, VV, XV, fV);
        return pV.o.DistanceSquared(PV, fV) <= tV * tV
      }
      static IsCompletelyInFrustum(VV, XV) {
        for (let PV = 0; PV < 6; ++PV) {
          const tV = XV[PV];
          for (let XV = 0; XV < 8; ++XV)
            if (tV.dotCoordinate(VV[XV]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(VV, XV) {
        for (let PV = 0; PV < 6; ++PV) {
          let tV = !0;
          const pV = XV[PV];
          for (let XV = 0; XV < 8; ++XV)
            if (pV.dotCoordinate(VV[XV]) >= 0) {
              tV = !1;
              break
            } if (tV) return !1
        }
        return !0
      }
    }
    IV._TmpVector3 = (0, tV.b)(3, pV.o.Zero)
  },
  43635: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => cV
    });
    var tV = PV(39982),
      pV = PV(39969),
      fV = PV(43639);
    class IV {
      constructor(VV, XV, PV) {
        this.center = pV.o.Zero(), this.centerWorld = pV.o.Zero(), this.minimum = pV.o.Zero(), this.maximum = pV.o.Zero(), this.reConstruct(VV, XV, PV)
      }
      reConstruct(VV, XV, PV) {
        this.minimum.oB(VV), this.maximum.oB(XV);
        const tV = pV.o.Distance(VV, XV);
        XV.addToRef(VV, this.center).scaleInPlace(.5), this.radius = .5 * tV, this._update(PV || pV.b.IdentityReadOnly)
      }
      scale(VV) {
        const XV = IV._TmpVector3,
          PV = this.maximum.subtractToRef(this.minimum, XV[0]),
          tV = PV.length();
        PV.normalizeFromLength(tV);
        const pV = tV * VV,
          fV = PV.scaleInPlace(.5 * pV),
          SV = this.center.subtractToRef(fV, XV[1]),
          gV = this.center.addToRef(fV, XV[2]);
        return this.reConstruct(SV, gV, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(VV) {
        if (VV.isIdentity()) this.centerWorld.oB(this.center), this.radiusWorld = this.radius;
        else {
          pV.o.TransformCoordinatesToRef(this.center, VV, this.centerWorld);
          const XV = IV._TmpVector3[0];
          pV.o.TransformNormalFromFloatsToRef(1, 1, 1, VV, XV), this.radiusWorld = Math.max(Math.abs(XV.x), Math.abs(XV.y), Math.abs(XV.z)) * this.radius
        }
      }
      isInFrustum(VV) {
        const XV = this.centerWorld,
          PV = this.radiusWorld;
        for (let tV = 0; tV < 6; tV++)
          if (VV[tV].dotCoordinate(XV) <= -PV) return !1;
        return !0
      }
      isCenterInFrustum(VV) {
        const XV = this.centerWorld;
        for (let PV = 0; PV < 6; PV++)
          if (VV[PV].dotCoordinate(XV) < 0) return !1;
        return !0
      }
      intersectsPoint(VV) {
        const XV = pV.o.DistanceSquared(this.centerWorld, VV);
        return !(this.radiusWorld * this.radiusWorld < XV)
      }
      static Intersects(VV, XV) {
        const PV = pV.o.DistanceSquared(VV.centerWorld, XV.centerWorld),
          tV = VV.radiusWorld + XV.radiusWorld;
        return !(tV * tV < PV)
      }
      static CreateFromCenterAndRadius(VV, XV, PV) {
        this._TmpVector3[0].oB(VV), this._TmpVector3[1].IPV(0, 0, XV), this._TmpVector3[2].oB(VV), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].UgV(this._TmpVector3[1]);
        const tV = new IV(this._TmpVector3[0], this._TmpVector3[2]);
        return tV._worldMatrix = PV || pV.b.Identity(), tV
      }
    }
    IV._TmpVector3 = (0, tV.b)(3, pV.o.Zero);
    const SV = {
        min: 0,
        max: 0
      },
      gV = {
        min: 0,
        max: 0
      },
      jV = (VV, XV, PV) => {
        const tV = pV.o.Dot(XV.centerWorld, VV),
          fV = Math.abs(pV.o.Dot(XV.directions[0], VV)) * XV.extendSize.x + Math.abs(pV.o.Dot(XV.directions[1], VV)) * XV.extendSize.y + Math.abs(pV.o.Dot(XV.directions[2], VV)) * XV.extendSize.z;
        PV.min = tV - fV, PV.max = tV + fV
      },
      ZV = (VV, XV, PV) => (jV(VV, XV, SV), jV(VV, PV, gV), !(SV.min > gV.max || gV.min > SV.max));
    class cV {
      constructor(VV, XV, PV) {
        this._isLocked = !1, this.boundingBox = new fV.c(VV, XV, PV), this.OgV = new IV(VV, XV, PV)
      }
      reConstruct(VV, XV, PV) {
        this.boundingBox.reConstruct(VV, XV, PV), this.OgV.reConstruct(VV, XV, PV)
      }
      get minimum() {
        return this.boundingBox.minimum
      }
      get maximum() {
        return this.boundingBox.maximum
      }
      get isLocked() {
        return this._isLocked
      }
      set isLocked(VV) {
        this._isLocked = VV
      }
      update(VV) {
        this._isLocked || (this.boundingBox._update(VV), this.OgV._update(VV))
      }
      centerOn(VV, XV) {
        const PV = cV._TmpVector3[0].oB(VV).UgV(XV),
          tV = cV._TmpVector3[1].oB(VV).addInPlace(XV);
        return this.boundingBox.reConstruct(PV, tV, this.boundingBox.getWorldMatrix()), this.OgV.reConstruct(PV, tV, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(VV) {
        const XV = pV.o.Minimize(this.minimum, VV),
          PV = pV.o.Maximize(this.maximum, VV);
        return this.reConstruct(XV, PV, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(VV) {
        const XV = pV.l.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(XV);
        const PV = pV.l.hL[0];
        return pV.o.TransformCoordinatesToRef(VV.boundingBox.minimumWorld, XV, PV), this.encapsulate(PV), pV.o.TransformCoordinatesToRef(VV.boundingBox.maximumWorld, XV, PV), this.encapsulate(PV), this
      }
      scale(VV) {
        return this.boundingBox.scale(VV), this.OgV.scale(VV), this
      }
      isInFrustum(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === XV || 3 === XV) && this.OgV.isCenterInFrustum(VV)) return !0;
        if (!this.OgV.isInFrustum(VV)) return !1;
        return !(1 !== XV && 3 !== XV) || this.boundingBox.isInFrustum(VV)
      }
      get diagonalLength() {
        const VV = this.boundingBox;
        return VV.maximumWorld.subtractToRef(VV.minimumWorld, cV._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(VV) {
        return this.boundingBox.isCompletelyInFrustum(VV)
      }
      _checkCollision(VV) {
        return VV._canDoCollision(this.OgV.centerWorld, this.OgV.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(VV) {
        return !!this.OgV.centerWorld && (!!this.OgV.intersectsPoint(VV) && !!this.boundingBox.intersectsPoint(VV))
      }
      intersects(VV, XV) {
        if (!IV.Intersects(this.OgV, VV.OgV)) return !1;
        if (!fV.c.Intersects(this.boundingBox, VV.boundingBox)) return !1;
        if (!XV) return !0;
        const PV = this.boundingBox,
          tV = VV.boundingBox;
        return !!ZV(PV.directions[0], PV, tV) && (!!ZV(PV.directions[1], PV, tV) && (!!ZV(PV.directions[2], PV, tV) && (!!ZV(tV.directions[0], PV, tV) && (!!ZV(tV.directions[1], PV, tV) && (!!ZV(tV.directions[2], PV, tV) && (!!ZV(pV.o.Cross(PV.directions[0], tV.directions[0]), PV, tV) && (!!ZV(pV.o.Cross(PV.directions[0], tV.directions[1]), PV, tV) && (!!ZV(pV.o.Cross(PV.directions[0], tV.directions[2]), PV, tV) && (!!ZV(pV.o.Cross(PV.directions[1], tV.directions[0]), PV, tV) && (!!ZV(pV.o.Cross(PV.directions[1], tV.directions[1]), PV, tV) && (!!ZV(pV.o.Cross(PV.directions[1], tV.directions[2]), PV, tV) && (!!ZV(pV.o.Cross(PV.directions[2], tV.directions[0]), PV, tV) && (!!ZV(pV.o.Cross(PV.directions[2], tV.directions[1]), PV, tV) && !!ZV(pV.o.Cross(PV.directions[2], tV.directions[2]), PV, tV))))))))))))))
      }
    }
    cV._TmpVector3 = (0, tV.b)(2, pV.o.Zero)
  },
  43659: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      i: () => gV,
      j: () => SV,
      l: () => IV
    });
    var tV = PV(43492),
      pV = PV(39969);

    function fV(VV) {
      -1 === VV.indexOf("vClipPlane") && VV.push("vClipPlane"), -1 === VV.indexOf("vClipPlane2") && VV.push("vClipPlane2"), -1 === VV.indexOf("vClipPlane3") && VV.push("vClipPlane3"), -1 === VV.indexOf("vClipPlane4") && VV.push("vClipPlane4"), -1 === VV.indexOf("vClipPlane5") && VV.push("vClipPlane5"), -1 === VV.indexOf("vClipPlane6") && VV.push("vClipPlane6")
    }

    function IV(VV, XV, PV) {
      const tV = !!(VV.clipPlane ?? XV.clipPlane),
        pV = !!(VV.clipPlane2 ?? XV.clipPlane2),
        fV = !!(VV.clipPlane3 ?? XV.clipPlane3),
        IV = !!(VV.clipPlane4 ?? XV.clipPlane4),
        SV = !!(VV.clipPlane5 ?? XV.clipPlane5),
        gV = !!(VV.clipPlane6 ?? XV.clipPlane6);
      tV && PV.push("#define CLIPPLANE"), pV && PV.push("#define CLIPPLANE2"), fV && PV.push("#define CLIPPLANE3"), IV && PV.push("#define CLIPPLANE4"), SV && PV.push("#define CLIPPLANE5"), gV && PV.push("#define CLIPPLANE6")
    }

    function SV(VV, XV, PV) {
      let tV = !1;
      const pV = !!(VV.clipPlane ?? XV.clipPlane),
        fV = !!(VV.clipPlane2 ?? XV.clipPlane2),
        IV = !!(VV.clipPlane3 ?? XV.clipPlane3),
        SV = !!(VV.clipPlane4 ?? XV.clipPlane4),
        gV = !!(VV.clipPlane5 ?? XV.clipPlane5),
        jV = !!(VV.clipPlane6 ?? XV.clipPlane6);
      return PV.CLIPPLANE !== pV && (PV.CLIPPLANE = pV, tV = !0), PV.CLIPPLANE2 !== fV && (PV.CLIPPLANE2 = fV, tV = !0), PV.CLIPPLANE3 !== IV && (PV.CLIPPLANE3 = IV, tV = !0), PV.CLIPPLANE4 !== SV && (PV.CLIPPLANE4 = SV, tV = !0), PV.CLIPPLANE5 !== gV && (PV.CLIPPLANE5 = gV, tV = !0), PV.CLIPPLANE6 !== jV && (PV.CLIPPLANE6 = jV, tV = !0), tV
    }

    function gV(VV, XV, PV) {
      let tV = XV.clipPlane ?? PV.clipPlane;
      jV(VV, "vClipPlane", tV), tV = XV.clipPlane2 ?? PV.clipPlane2, jV(VV, "vClipPlane2", tV), tV = XV.clipPlane3 ?? PV.clipPlane3, jV(VV, "vClipPlane3", tV), tV = XV.clipPlane4 ?? PV.clipPlane4, jV(VV, "vClipPlane4", tV), tV = XV.clipPlane5 ?? PV.clipPlane5, jV(VV, "vClipPlane5", tV), tV = XV.clipPlane6 ?? PV.clipPlane6, jV(VV, "vClipPlane6", tV)
    }

    function jV(VV, XV, PV) {
      if (PV) {
        const fV = tV.b.xJ()?.floatingOriginOffset || pV.o.ZeroReadOnly;
        VV.setFloat4(XV, PV.normal.x, PV.normal.y, PV.normal.z, PV.d + pV.o.Dot(PV.normal, fV))
      }
    }
  },
  43669: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    class tV {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(VV, XV) {
        this._defines[VV] || (VV < this._currentRank && (this._currentRank = VV), VV > this._maxRank && (this._maxRank = VV), this._defines[VV] = new Array), this._defines[VV].push(XV)
      }
      addCPUSkinningFallback(VV, XV) {
        this._mesh = XV, VV < this._currentRank && (this._currentRank = VV), VV > this._maxRank && (this._maxRank = VV)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(VV, XV) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, VV = VV.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), XV._bonesComputationForcedToCPU = !0;
          const PV = this._mesh.xJ();
          for (let VV = 0; VV < PV.meshes.length; VV++) {
            const tV = PV.meshes[VV];
            if (tV.material) {
              if (tV.computeBonesUsingShaders && 0 !== tV.numBoneInfluencers)
                if (tV.material.getEffect() === XV) tV.computeBonesUsingShaders = !1;
                else if (tV.YF)
                for (const VV of tV.YF) {
                  if (VV.effect === XV) {
                    tV.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && tV.computeBonesUsingShaders && tV.numBoneInfluencers > 0 && (tV.computeBonesUsingShaders = !1)
          }
        } else {
          const XV = this._defines[this._currentRank];
          if (XV)
            for (let PV = 0; PV < XV.length; PV++) VV = VV.replace("#define " + XV[PV], "");
          this._currentRank++
        }
        return VV
      }
    }
  },
  43615: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => eV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(43439),
      IV = PV(39997),
      SV = PV(39991),
      gV = PV(43622),
      jV = PV(43472),
      ZV = PV(41666),
      cV = PV(40651),
      bV = PV(43645),
      kV = PV(43358);
    let LV = (() => {
      var VV;
      let XV, PV, fV, IV, SV, gV, jV, ZV, cV, bV, LV, TV, wV = [];
      return VV = class {
        constructor() {
          this._func = (0, tV.k)(this, wV), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(VV) {
          this._func = VV
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(VV) {
          this._backFunc = VV
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(VV) {
          this._funcRef = VV
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(VV) {
          this._funcMask = VV
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(VV) {
          this._opStencilFail = VV
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(VV) {
          this._opDepthFail = VV
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(VV) {
          this._opStencilDepthPass = VV
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(VV) {
          this._backOpStencilFail = VV
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(VV) {
          this._backOpDepthFail = VV
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(VV) {
          this._backOpStencilDepthPass = VV
        }
        get mask() {
          return this._mask
        }
        set mask(VV) {
          this._mask = VV
        }
        get enabled() {
          return this._enabled
        }
        set enabled(VV) {
          this._enabled = VV
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(VV) {
          kV.b.Clone((() => VV), this)
        }
        serialize() {
          return kV.b.Serialize(this)
        }
        parse(VV, XV, PV) {
          kV.b.Parse((() => this), VV, XV, PV)
        }
      }, (() => {
        const kV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], IV = [(0, pV.K)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], jV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.K)()], bV = [(0, pV.K)()], LV = [(0, pV.K)()], TV = [(0, pV.K)()], (0, tV.j)(VV, null, XV, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: VV => "func" in VV,
            get: VV => VV.func
          },
          metadata: kV
        }, null, wV), (0, tV.j)(VV, null, PV, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: VV => "backFunc" in VV,
            get: VV => VV.backFunc
          },
          metadata: kV
        }, null, wV), (0, tV.j)(VV, null, fV, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: VV => "funcRef" in VV,
            get: VV => VV.funcRef
          },
          metadata: kV
        }, null, wV), (0, tV.j)(VV, null, IV, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: VV => "funcMask" in VV,
            get: VV => VV.funcMask
          },
          metadata: kV
        }, null, wV), (0, tV.j)(VV, null, SV, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: VV => "opStencilFail" in VV,
            get: VV => VV.opStencilFail
          },
          metadata: kV
        }, null, wV), (0, tV.j)(VV, null, gV, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: VV => "opDepthFail" in VV,
            get: VV => VV.opDepthFail
          },
          metadata: kV
        }, null, wV), (0, tV.j)(VV, null, jV, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: VV => "opStencilDepthPass" in VV,
            get: VV => VV.opStencilDepthPass
          },
          metadata: kV
        }, null, wV), (0, tV.j)(VV, null, ZV, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: VV => "backOpStencilFail" in VV,
            get: VV => VV.backOpStencilFail
          },
          metadata: kV
        }, null, wV), (0, tV.j)(VV, null, cV, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: VV => "backOpDepthFail" in VV,
            get: VV => VV.backOpDepthFail
          },
          metadata: kV
        }, null, wV), (0, tV.j)(VV, null, bV, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: VV => "backOpStencilDepthPass" in VV,
            get: VV => VV.backOpStencilDepthPass
          },
          metadata: kV
        }, null, wV), (0, tV.j)(VV, null, LV, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: VV => "mask" in VV,
            get: VV => VV.mask
          },
          metadata: kV
        }, null, wV), (0, tV.j)(VV, null, TV, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "enabled" in VV,
            get: VV => VV.enabled
          },
          metadata: kV
        }, null, wV), kV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: kV
        })
      })(), VV
    })();
    var TV = PV(43650),
      wV = PV(43257),
      nV = PV(43221);
    let eV = (() => {
      var VV;
      let XV, PV, nV, eV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV, WV, dV, aV, iV, zV, uV, vV, DV, BV, QV, oV, hV, qV, GV, JV, NV = [],
        RV = [],
        MV = [],
        AV = [],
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
        GX = [];
      return VV = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(XV) {
          this._useVertexPulling !== XV && (this._useVertexPulling = XV, this.NtV(VV.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(VV) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(XV) {
          if (this._alpha === XV) return;
          const PV = this._alpha;
          this._alpha = XV, 1 !== PV && 1 !== XV || this.NtV(VV.MiscDirtyFlag + VV.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(XV) {
          this._backFaceCulling !== XV && (this._backFaceCulling = XV, this.NtV(VV.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(XV) {
          const PV = Math.max(0, Math.min(0 | XV, 4));
          this._textureRepetitionMode !== PV && (this._textureRepetitionMode = PV, this.NtV(VV.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(XV) {
          this._cullBackFaces !== XV && (this._cullBackFaces = XV, this.NtV(VV.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(VV) {
          this._blockDirtyMechanism !== VV && (this._blockDirtyMechanism = VV, VV || this.markDirty())
        }
        atomicMaterialsUpdate(VV) {
          this.blockDirtyMechanism = !0;
          try {
            VV(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(VV) {
          this._onDisposeObserver && this.HJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.HJ.add(VV)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new IV.b), this._onBindObservable
        }
        set onBind(VV) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(VV)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new IV.b), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new IV.b), this._onEffectCreatedObservable
        }
        set alphaMode(VV) {
          this._alphaMode[0] = VV
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[PV] !== XV && (this._alphaMode[PV] = XV, this.NtV(VV.TextureDirtyFlag))
        }
        set needDepthPrePass(VV) {
          this._needDepthPrePass !== VV && (this._needDepthPrePass = VV, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(XV) {
          this._fogEnabled !== XV && (this._fogEnabled = XV, this.NtV(VV.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case VV.WireFrameFillMode:
            case VV.LineListDrawMode:
            case VV.LineLoopDrawMode:
            case VV.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(XV) {
          this.fillMode = XV ? VV.WireFrameFillMode : VV.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case VV.PointFillMode:
            case VV.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(XV) {
          this.fillMode = XV ? VV.PointFillMode : VV.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(XV) {
          this._fillMode !== XV && (this._fillMode = XV, this.NtV(VV.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(VV) {
          const XV = this.xJ().QL().getCaps().fragmentDepthSupported;
          VV && !XV && ZV.d.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = VV && XV, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(VV) {
          this._isVertexOutputInvariant !== VV && (this._isVertexOutputInvariant = VV, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(VV) {
          this._drawWrapper = VV
        }
        constructor(XV, PV, pV) {
          let gV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, tV.k)(this, NV), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, tV.k)(this, RV, void 0), this.uniqueId = ((0, tV.k)(this, MV), (0, tV.k)(this, AV, void 0)), this._loadedUniqueId = (0, tV.k)(this, yV), this.name = (0, tV.k)(this, xV, void 0), this.metadata = ((0, tV.k)(this, HV), (0, tV.k)(this, mV, null)), this._internalMetadata = (0, tV.k)(this, VX), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, tV.k)(this, XX, !1), this.checkReadyOnlyOnce = ((0, tV.k)(this, PX), (0, tV.k)(this, tX, !1)), this.state = ((0, tV.k)(this, pX), (0, tV.k)(this, fX, "")), this._alpha = ((0, tV.k)(this, IX), (0, tV.k)(this, SX, 1)), this.inspectableCustomProperties = (0, tV.k)(this, gX), this._backFaceCulling = (0, tV.k)(this, jX, !0), this._textureRepetitionMode = ((0, tV.k)(this, ZX), (0, tV.k)(this, cX, 0)), this.textureRepetitionHexTilingParams = ((0, tV.k)(this, bX), (0, tV.k)(this, kX, [1, .6, 7, .5])), this._cullBackFaces = ((0, tV.k)(this, LX), (0, tV.k)(this, TX, !0)), this._blockDirtyMechanism = ((0, tV.k)(this, wX), !1), this.sideOrientation = (0, tV.k)(this, nX, null), this.onCompiled = ((0, tV.k)(this, eX), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.HJ = new IV.b, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, tV.k)(this, sX, [2]), this._needDepthPrePass = ((0, tV.k)(this, YX), (0, tV.k)(this, UX, !1)), this.disableDepthWrite = ((0, tV.k)(this, CX), (0, tV.k)(this, lX, !1)), this.disableColorWrite = ((0, tV.k)(this, EX), (0, tV.k)(this, OX, !1)), this.forceDepthWrite = ((0, tV.k)(this, FX), (0, tV.k)(this, KX, !1)), this.depthFunction = ((0, tV.k)(this, rX), (0, tV.k)(this, WX, 0)), this.separateCullingPass = ((0, tV.k)(this, dX), (0, tV.k)(this, aX, !1)), this._fogEnabled = ((0, tV.k)(this, iX), (0, tV.k)(this, zX, !0)), this.pointSize = ((0, tV.k)(this, uX), (0, tV.k)(this, vX, 1)), this.zOffset = ((0, tV.k)(this, DX), (0, tV.k)(this, BX, 0)), this.zOffsetUnits = ((0, tV.k)(this, QX), (0, tV.k)(this, oX, 0)), this.clipPlane = (0, tV.k)(this, hX), this.stencil = new LV, this._isVertexOutputInvariant = (0, tV.k)(this, qX, VV.ForceVertexOutputInvariant), this._materialContext = (0, tV.k)(this, GX), this._useUBO = !1, this._fillMode = VV.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = XV;
          const ZV = PV || SV.c.LastCreatedScene;
          ZV && (this._scene = ZV, this._dirtyCallbacks = {}, this._forceGLSL = gV, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = XV || fV.i.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.QL().createMaterialContext(), this._drawWrapper = new bV.e(this._scene.QL(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new jV.e(this._scene.QL(), void 0, void 0, XV), this._useUBO = this.xJ().QL().supportsUniformBuffers, this._createUniformBuffer(), pV || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), VV.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const VV = this.xJ().QL();
          this._uniformBuffer?.dispose(), VV.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new jV.e(VV, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new jV.e(this._scene.QL(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(VV) {
          return "Name: " + this.name
        }
        getClassName() {
          return "Material"
        }
        get _isMaterial() {
          return !0
        }
        get isFrozen() {
          return this.checkReadyOnlyOnce
        }
        freeze() {
          this.markDirty(), this.checkReadyOnlyOnce = !0
        }
        unfreeze() {
          this.markDirty(), this.checkReadyOnlyOnce = !1
        }
        isReady(VV, XV) {
          return !0
        }
        isReadyForSubMesh(VV, XV, PV) {
          const tV = XV.materialDefines;
          return !!tV && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = tV, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        xJ() {
          return this._scene
        }
        _getEffectiveOrientation(VV) {
          return null !== this.sideOrientation ? this.sideOrientation : VV.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(VV) {
          this._transparencyMode = VV
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === VV.MATERIAL_ALPHABLEND || this._transparencyMode === VV.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === VV.MATERIAL_ALPHATEST || this._transparencyMode === VV.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === VV.MATERIAL_OPAQUE || this._transparencyMode === VV.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(VV) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : VV.visibility < 1 || !this._disableAlphaBlending && (VV.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(VV) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(VV) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let XV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const PV = this.xJ().meshes;
          for (const VV of PV)
            if (VV.YF)
              for (const PV of VV.YF)
                if (PV.NL() === this)
                  for (const VV of PV._drawWrappers) VV && this._materialContext === VV.materialContext && (VV._wasPreviouslyReady = !1, VV._wasPreviouslyUsingInstances = null, VV._forceRebindOnNextCall = XV);
          XV && this.NtV(VV.AllDirtyFlag)
        }
        _preBind(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const tV = this._scene.QL(),
            pV = (null == PV ? this.sideOrientation : PV) === VV.ClockWiseSideOrientation,
            fV = XV || this._getDrawWrapper();
          return (0, wV.e)(fV) && fV.materialContext && (fV.materialContext.useVertexPulling = this.useVertexPulling), tV.enableEffect(fV), tV.setState(this.backFaceCulling, this.zOffset, !1, pV, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), pV
        }
        bind(VV, XV) {}
        buildUniformLayout() {
          const VV = this._uniformBuffer;
          this._eventInfo.ubo = VV, this._callbackPluginEventGeneric(8, this._eventInfo), VV.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(VV, XV, PV) {
          const tV = PV._drawWrapper;
          this._eventInfo.subMesh = PV, this._callbackPluginEventBindForSubMesh(this._eventInfo), tV._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(VV) {}
        bindView(VV) {
          this._useUBO ? this._needToBindSceneUbo = !0 : VV.setMatrix("view", this.xJ().getViewMatrix())
        }
        bindViewProjection(VV) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (VV.setMatrix("viewProjection", this.xJ().getTransformMatrix()), VV.setMatrix("projection", this.xJ().getProjectionMatrix()), VV.setMatrix("inverseProjection", this.xJ().getInverseProjectionMatrix()))
        }
        bindEyePosition(VV, XV) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(VV, XV)
        }
        _afterBind(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && XV && (this._needToBindSceneUbo = !1, (0, TV.v)(XV, this.xJ().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = VV ? VV.visibility : 1, this._onBindObservable && VV && this._onBindObservable.notifyObservers(VV), this.disableDepthWrite) {
            const VV = this._scene.QL();
            this._cachedDepthWriteState = VV.getDepthWrite(), VV.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const VV = this._scene.QL();
            this._cachedColorWriteState = VV.getColorWrite(), VV.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const VV = this._scene.QL();
            this._cachedDepthFunctionState = VV.getDepthFunction() || 0, VV.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.QL().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.QL().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.QL().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(VV) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = VV, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(VV) {
          return null
        }
        _clonePlugins(XV, PV) {
          const tV = {};
          if (this._serializePlugins(tV), VV._ParsePlugins(tV, XV, this._scene, PV), this.pluginManager)
            for (const VV of this.pluginManager._plugins) {
              const PV = XV.pluginManager.getPlugin(VV.name);
              PV && VV.copyTo(PV)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const VV = [];
            for (const XV in this.meshMap) {
              const PV = this.meshMap[XV];
              PV && VV.push(PV)
            }
            return VV
          }
          return this._scene.meshes.filter((VV => VV.material === this))
        }
        forceCompilation(VV, XV, PV, tV) {
          const pV = {
              clipPlane: !1,
              useInstances: !1,
              ...PV
            },
            fV = this.xJ(),
            IV = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const SV = () => {
            if (!this._scene || !this._scene.QL()) return;
            const PV = fV.clipPlane;
            if (pV.clipPlane && (fV.clipPlane = new cV.d(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let PV = !0,
                fV = null;
              if (VV.YF) {
                const XV = new gV.e(0, 0, 0, 0, 0, VV, void 0, !1, !1);
                XV.materialDefines && (XV.materialDefines._renderId = -1), this.isReadyForSubMesh(VV, XV, pV.useInstances) || (XV.effect && XV.effect.getCompilationError() && XV.effect.allFallbacksProcessed() ? fV = XV.effect.getCompilationError() : (PV = !1, setTimeout(SV, 16)))
              }
              PV && (this.allowShaderHotSwapping = IV, fV && tV && tV(fV), XV && XV(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = IV, XV && XV(this)) : setTimeout(SV, 16);
            pV.clipPlane && (fV.clipPlane = PV)
          };
          SV()
        }
        async forceCompilationAsync(VV, XV) {
          return await new Promise(((PV, tV) => {
            this.forceCompilation(VV, (() => {
              PV()
            }), XV, (VV => {
              tV(VV)
            }))
          }))
        }
        NtV(XV) {
          this.xJ().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (VV._DirtyCallbackArray.length = 0, XV & VV.ImageProcessingDirtyFlag && VV._DirtyCallbackArray.push(VV._ImageProcessingDirtyCallBack), XV & VV.TextureDirtyFlag && VV._DirtyCallbackArray.push(VV._TextureDirtyCallBack), XV & VV.LightDirtyFlag && VV._DirtyCallbackArray.push(VV._LightsDirtyCallBack), XV & VV.FresnelDirtyFlag && VV._DirtyCallbackArray.push(VV._FresnelDirtyCallBack), XV & VV.AttributesDirtyFlag && VV._DirtyCallbackArray.push(VV._AttributeDirtyCallBack), XV & VV.MiscDirtyFlag && VV._DirtyCallbackArray.push(VV._MiscDirtyCallBack), XV & VV.PrePassDirtyFlag && VV._DirtyCallbackArray.push(VV._PrePassDirtyCallBack), VV._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(VV._RunDirtyCallBacks), this.xJ().resetCachedMaterial())
        }
        resetDrawCache() {
          const VV = this.xJ().meshes;
          for (const XV of VV)
            if (XV.YF)
              for (const VV of XV.YF) VV.NL() === this && VV.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(VV) {
          const XV = this.xJ();
          if (XV.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const PV = XV.meshes;
          for (const tV of PV)
            if (tV.YF)
              for (const PV of tV.YF) {
                if ((PV.NL() || (XV._hasDefaultMaterial ? XV.defaultMaterial : null)) === this)
                  for (const XV of PV._drawWrappers) XV && XV.defines && XV.defines.markAllAsDirty && this._materialContext === XV.materialContext && VV(XV.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.xJ().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const VV = this.xJ().enablePrePassRenderer();
          VV && VV.NtV()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(VV._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(VV._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(VV._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(VV._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(VV._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(VV._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(VV._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(VV._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(VV._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(VV._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const VV = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.HJ.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(VV)
            }))
          }
        }
        setPrePassRenderer(VV) {
          return !1
        }
        dispose(VV, XV, PV) {
          const tV = this.xJ();
          if (tV.stopAnimation(this), tV.freeProcessedMaterials(), tV.removeMaterial(this), this._eventInfo.forceDisposeTextures = XV, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const VV = this._parentContainer.materials.indexOf(this);
            VV > -1 && this._parentContainer.materials.splice(VV, 1), this._parentContainer = null
          }
          if (!0 !== PV)
            if (this.meshMap)
              for (const pV in this.meshMap) {
                const VV = this.meshMap[pV];
                this._disposeMeshResources(VV)
              } else {
                const VV = tV.meshes;
                for (const XV of VV) this._disposeMeshResources(XV)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.HJ.notifyObservers(this), this.HJ.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(VV) {
          if (!VV) return;
          const XV = VV.geometry,
            PV = VV._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (VV.YF && PV)
              for (const tV of VV.YF) {
                const VV = tV._drawWrappers;
                for (let pV = 0; pV < VV.length; pV++) {
                  const fV = VV[pV]?.effect;
                  if (!fV) continue;
                  PV[pV] === this && (XV?._releaseVertexArrayObject(fV), tV._removeDrawWrapper(pV, !0, !0))
                }
              }
          } else XV?._releaseVertexArrayObject(this._drawWrapper.effect);
          VV.material !== this || VV.RgV || (VV.material = null)
        }
        serialize() {
          const VV = kV.b.Serialize(this);
          return VV.stencil = this.stencil.serialize(), VV.uniqueId = this.uniqueId, this._serializePlugins(VV), VV
        }
        _serializePlugins(VV) {
          if (VV.plugins = {}, this.pluginManager)
            for (const XV of this.pluginManager._plugins) XV.doNotSerialize || (VV.plugins[XV.getClassName()] = XV.serialize())
        }
        static ParseAlphaMode(VV, XV) {
          void 0 !== VV._alphaMode ? XV._alphaMode = Array.isArray(VV._alphaMode) ? [...VV._alphaMode] : [VV._alphaMode] : void 0 !== VV.alphaMode ? XV._alphaMode = Array.isArray(VV.alphaMode) ? [...VV.alphaMode] : [VV.alphaMode] : XV._alphaMode = [2]
        }
        static Parse(XV, PV, tV) {
          if (XV.customType) {
            if ("BABYLON.PBRMaterial" === XV.customType && XV.overloadedAlbedo && (XV.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return ZV.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else XV.customType = "BABYLON.StandardMaterial";
          const pV = fV.i.Instantiate(XV.customType).Parse(XV, PV, tV);
          return pV._loadedUniqueId = XV.uniqueId, VV.ParseAlphaMode(XV, pV), pV
        }
        static _ParsePlugins(VV, XV, PV, tV) {
          if (VV.plugins)
            for (const pV in VV.plugins) {
              const IV = VV.plugins[pV];
              let SV = XV.pluginManager?.getPlugin(IV.name);
              if (!SV) {
                const VV = fV.i.Instantiate("BABYLON." + pV);
                VV && (SV = new VV(XV))
              }
              SV?.parse(IV, PV, tV)
            }
        }
      }, (() => {
        const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [(0, pV.K)()], PV = [(0, pV.K)()], nV = [(0, pV.K)()], eV = [(0, pV.K)()], sV = [(0, pV.K)()], YV = [(0, pV.K)()], UV = [(0, pV.K)()], CV = [(0, pV.K)("alpha")], lV = [(0, pV.K)("backFaceCulling")], EV = [(0, pV.K)("textureRepetitionMode")], OV = [(0, pV.K)("textureRepetitionHexTilingParams")], FV = [(0, pV.K)("cullBackFaces")], KV = [(0, pV.K)()], rV = [(0, pV.K)()], WV = [(0, pV.K)()], dV = [(0, pV.K)()], aV = [(0, pV.K)()], iV = [(0, pV.K)()], zV = [(0, pV.K)()], uV = [(0, pV.K)()], vV = [(0, pV.K)("fogEnabled")], DV = [(0, pV.K)()], BV = [(0, pV.K)()], QV = [(0, pV.K)()], oV = [(0, pV.K)()], hV = [(0, pV.K)()], qV = [(0, pV.K)()], GV = [(0, pV.K)()], JV = [(0, pV.K)()], (0, tV.j)(VV, null, oV, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: VV => "pointsCloud" in VV,
            get: VV => VV.pointsCloud
          },
          metadata: fV
        }, null, NV), (0, tV.j)(VV, null, hV, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: VV => "fillMode" in VV,
            get: VV => VV.fillMode
          },
          metadata: fV
        }, null, NV), (0, tV.j)(VV, null, qV, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: VV => "useLogarithmicDepth" in VV,
            get: VV => VV.useLogarithmicDepth
          },
          metadata: fV
        }, null, NV), (0, tV.j)(VV, null, JV, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: VV => "transparencyMode" in VV,
            get: VV => VV.transparencyMode
          },
          metadata: fV
        }, null, NV), (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: VV => "id" in VV,
            get: VV => VV.id,
            set: (VV, XV) => {
              VV.id = XV
            }
          },
          metadata: fV
        }, RV, MV), (0, tV.j)(null, null, PV, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: VV => "uniqueId" in VV,
            get: VV => VV.uniqueId,
            set: (VV, XV) => {
              VV.uniqueId = XV
            }
          },
          metadata: fV
        }, AV, yV), (0, tV.j)(null, null, nV, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: VV => "name" in VV,
            get: VV => VV.name,
            set: (VV, XV) => {
              VV.name = XV
            }
          },
          metadata: fV
        }, xV, HV), (0, tV.j)(null, null, eV, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: VV => "metadata" in VV,
            get: VV => VV.metadata,
            set: (VV, XV) => {
              VV.metadata = XV
            }
          },
          metadata: fV
        }, mV, VX), (0, tV.j)(null, null, sV, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: VV => "checkReadyOnEveryCall" in VV,
            get: VV => VV.checkReadyOnEveryCall,
            set: (VV, XV) => {
              VV.checkReadyOnEveryCall = XV
            }
          },
          metadata: fV
        }, XX, PX), (0, tV.j)(null, null, YV, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: VV => "checkReadyOnlyOnce" in VV,
            get: VV => VV.checkReadyOnlyOnce,
            set: (VV, XV) => {
              VV.checkReadyOnlyOnce = XV
            }
          },
          metadata: fV
        }, tX, pX), (0, tV.j)(null, null, UV, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: VV => "state" in VV,
            get: VV => VV.state,
            set: (VV, XV) => {
              VV.state = XV
            }
          },
          metadata: fV
        }, fX, IX), (0, tV.j)(null, null, CV, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: VV => "_alpha" in VV,
            get: VV => VV._alpha,
            set: (VV, XV) => {
              VV._alpha = XV
            }
          },
          metadata: fV
        }, SX, gX), (0, tV.j)(null, null, lV, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: VV => "_backFaceCulling" in VV,
            get: VV => VV._backFaceCulling,
            set: (VV, XV) => {
              VV._backFaceCulling = XV
            }
          },
          metadata: fV
        }, jX, ZX), (0, tV.j)(null, null, EV, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: VV => "_textureRepetitionMode" in VV,
            get: VV => VV._textureRepetitionMode,
            set: (VV, XV) => {
              VV._textureRepetitionMode = XV
            }
          },
          metadata: fV
        }, cX, bX), (0, tV.j)(null, null, OV, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: VV => "textureRepetitionHexTilingParams" in VV,
            get: VV => VV.textureRepetitionHexTilingParams,
            set: (VV, XV) => {
              VV.textureRepetitionHexTilingParams = XV
            }
          },
          metadata: fV
        }, kX, LX), (0, tV.j)(null, null, FV, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: VV => "_cullBackFaces" in VV,
            get: VV => VV._cullBackFaces,
            set: (VV, XV) => {
              VV._cullBackFaces = XV
            }
          },
          metadata: fV
        }, TX, wX), (0, tV.j)(null, null, KV, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: VV => "sideOrientation" in VV,
            get: VV => VV.sideOrientation,
            set: (VV, XV) => {
              VV.sideOrientation = XV
            }
          },
          metadata: fV
        }, nX, eX), (0, tV.j)(null, null, rV, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: VV => "_alphaMode" in VV,
            get: VV => VV._alphaMode,
            set: (VV, XV) => {
              VV._alphaMode = XV
            }
          },
          metadata: fV
        }, sX, YX), (0, tV.j)(null, null, WV, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: VV => "_needDepthPrePass" in VV,
            get: VV => VV._needDepthPrePass,
            set: (VV, XV) => {
              VV._needDepthPrePass = XV
            }
          },
          metadata: fV
        }, UX, CX), (0, tV.j)(null, null, dV, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: VV => "disableDepthWrite" in VV,
            get: VV => VV.disableDepthWrite,
            set: (VV, XV) => {
              VV.disableDepthWrite = XV
            }
          },
          metadata: fV
        }, lX, EX), (0, tV.j)(null, null, aV, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: VV => "disableColorWrite" in VV,
            get: VV => VV.disableColorWrite,
            set: (VV, XV) => {
              VV.disableColorWrite = XV
            }
          },
          metadata: fV
        }, OX, FX), (0, tV.j)(null, null, iV, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: VV => "forceDepthWrite" in VV,
            get: VV => VV.forceDepthWrite,
            set: (VV, XV) => {
              VV.forceDepthWrite = XV
            }
          },
          metadata: fV
        }, KX, rX), (0, tV.j)(null, null, zV, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: VV => "depthFunction" in VV,
            get: VV => VV.depthFunction,
            set: (VV, XV) => {
              VV.depthFunction = XV
            }
          },
          metadata: fV
        }, WX, dX), (0, tV.j)(null, null, uV, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: VV => "separateCullingPass" in VV,
            get: VV => VV.separateCullingPass,
            set: (VV, XV) => {
              VV.separateCullingPass = XV
            }
          },
          metadata: fV
        }, aX, iX), (0, tV.j)(null, null, vV, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "_fogEnabled" in VV,
            get: VV => VV._fogEnabled,
            set: (VV, XV) => {
              VV._fogEnabled = XV
            }
          },
          metadata: fV
        }, zX, uX), (0, tV.j)(null, null, DV, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: VV => "pointSize" in VV,
            get: VV => VV.pointSize,
            set: (VV, XV) => {
              VV.pointSize = XV
            }
          },
          metadata: fV
        }, vX, DX), (0, tV.j)(null, null, BV, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: VV => "zOffset" in VV,
            get: VV => VV.zOffset,
            set: (VV, XV) => {
              VV.zOffset = XV
            }
          },
          metadata: fV
        }, BX, QX), (0, tV.j)(null, null, QV, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: VV => "zOffsetUnits" in VV,
            get: VV => VV.zOffsetUnits,
            set: (VV, XV) => {
              VV.zOffsetUnits = XV
            }
          },
          metadata: fV
        }, oX, hX), (0, tV.j)(null, null, GV, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: VV => "_isVertexOutputInvariant" in VV,
            get: VV => VV._isVertexOutputInvariant,
            set: (VV, XV) => {
              VV._isVertexOutputInvariant = XV
            }
          },
          metadata: fV
        }, qX, GX), fV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fV
        })
      })(), VV.TriangleFillMode = 0, VV.WireFrameFillMode = 1, VV.PointFillMode = 2, VV.PointListDrawMode = 3, VV.LineListDrawMode = 4, VV.LineLoopDrawMode = 5, VV.LineStripDrawMode = 6, VV.TriangleStripDrawMode = 7, VV.TriangleFanDrawMode = 8, VV.ClockWiseSideOrientation = 0, VV.CounterClockWiseSideOrientation = 1, VV.ImageProcessingDirtyFlag = 64, VV.TextureDirtyFlag = 1, VV.LightDirtyFlag = 2, VV.FresnelDirtyFlag = 4, VV.AttributesDirtyFlag = 8, VV.MiscDirtyFlag = 16, VV.PrePassDirtyFlag = 32, VV.AllDirtyFlag = 127, VV.MATERIAL_OPAQUE = 0, VV.MATERIAL_ALPHATEST = 1, VV.MATERIAL_ALPHABLEND = 2, VV.MATERIAL_ALPHATESTANDBLEND = 3, VV.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, VV.MATERIAL_NORMALBLENDMETHOD_RNM = 1, VV.LIGHTFALLOFF_PHYSICAL = 0, VV.LIGHTFALLOFF_GLTF = 1, VV.LIGHTFALLOFF_STANDARD = 2, VV.OnEventObservable = new IV.b, VV.ForceVertexOutputInvariant = !1, VV._AllDirtyCallBack = VV => VV.markAllAsDirty(), VV._ImageProcessingDirtyCallBack = VV => VV.markAsImageProcessingDirty(), VV._TextureDirtyCallBack = VV => VV.markAsTexturesDirty(), VV._FresnelDirtyCallBack = VV => VV.markAsFresnelDirty(), VV._MiscDirtyCallBack = VV => VV.markAsMiscDirty(), VV._PrePassDirtyCallBack = VV => VV.markAsPrePassDirty(), VV._LightsDirtyCallBack = VV => VV.markAsLightDirty(), VV._AttributeDirtyCallBack = VV => VV.markAsAttributesDirty(), VV._FresnelAndMiscDirtyCallBack = XV => {
        VV._FresnelDirtyCallBack(XV), VV._MiscDirtyCallBack(XV)
      }, VV._TextureAndMiscDirtyCallBack = XV => {
        VV._TextureDirtyCallBack(XV), VV._MiscDirtyCallBack(XV)
      }, VV._DirtyCallbackArray = [], VV._RunDirtyCallBacks = XV => {
        for (const PV of VV._DirtyCallbackArray) PV(XV)
      }, VV
    })();
    Object.getOwnPropertyDescriptor(eV.prototype, "pluginManager") || Object.defineProperty(eV.prototype, "pluginManager", (0, nV.g)("Material", "pluginManager"))
  },
  43661: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    var tV = PV(43238);
    class pV {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(VV) {
        this._DiffuseTextureEnabled !== VV && (this._DiffuseTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(VV) {
        this._BaseWeightTextureEnabled !== VV && (this._BaseWeightTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(VV) {
        this._BaseDiffuseRoughnessTextureEnabled !== VV && (this._BaseDiffuseRoughnessTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(VV) {
        this._DetailTextureEnabled !== VV && (this._DetailTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(VV) {
        this._DecalMapEnabled !== VV && (this._DecalMapEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(VV) {
        this._AmbientTextureEnabled !== VV && (this._AmbientTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(VV) {
        this._OpacityTextureEnabled !== VV && (this._OpacityTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(VV) {
        this._ReflectionTextureEnabled !== VV && (this._ReflectionTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(VV) {
        this._EmissiveTextureEnabled !== VV && (this._EmissiveTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(VV) {
        this._SpecularTextureEnabled !== VV && (this._SpecularTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(VV) {
        this._BumpTextureEnabled !== VV && (this._BumpTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(VV) {
        this._LightmapTextureEnabled !== VV && (this._LightmapTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(VV) {
        this._RefractionTextureEnabled !== VV && (this._RefractionTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(VV) {
        this._ColorGradingTextureEnabled !== VV && (this._ColorGradingTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(VV) {
        this._FresnelEnabled !== VV && (this._FresnelEnabled = VV, tV.d.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(VV) {
        this._ClearCoatTextureEnabled !== VV && (this._ClearCoatTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(VV) {
        this._ClearCoatBumpTextureEnabled !== VV && (this._ClearCoatBumpTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(VV) {
        this._ClearCoatTintTextureEnabled !== VV && (this._ClearCoatTintTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(VV) {
        this._SheenTextureEnabled !== VV && (this._SheenTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(VV) {
        this._AnisotropicTextureEnabled !== VV && (this._AnisotropicTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(VV) {
        this._ThicknessTextureEnabled !== VV && (this._ThicknessTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(VV) {
        this._RefractionIntensityTextureEnabled !== VV && (this._RefractionIntensityTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(VV) {
        this._TranslucencyIntensityTextureEnabled !== VV && (this._TranslucencyIntensityTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(VV) {
        this._TranslucencyColorTextureEnabled !== VV && (this._TranslucencyColorTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(VV) {
        this._IridescenceTextureEnabled !== VV && (this._IridescenceTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
      }
    }
    pV._DiffuseTextureEnabled = !0, pV._BaseWeightTextureEnabled = !0, pV._BaseDiffuseRoughnessTextureEnabled = !0, pV._DetailTextureEnabled = !0, pV._DecalMapEnabled = !0, pV._AmbientTextureEnabled = !0, pV._OpacityTextureEnabled = !0, pV._ReflectionTextureEnabled = !0, pV._EmissiveTextureEnabled = !0, pV._SpecularTextureEnabled = !0, pV._BumpTextureEnabled = !0, pV._LightmapTextureEnabled = !0, pV._RefractionTextureEnabled = !0, pV._ColorGradingTextureEnabled = !0, pV._FresnelEnabled = !0, pV._ClearCoatTextureEnabled = !0, pV._ClearCoatBumpTextureEnabled = !0, pV._ClearCoatTintTextureEnabled = !0, pV._SheenTextureEnabled = !0, pV._AnisotropicTextureEnabled = !0, pV._ThicknessTextureEnabled = !0, pV._RefractionIntensityTextureEnabled = !0, pV._TranslucencyIntensityTextureEnabled = !0, pV._TranslucencyColorTextureEnabled = !0, pV._IridescenceTextureEnabled = !0
  },
  43650: (VV, XV, PV) => {
    PV.d(XV, {
      $: () => dV,
      B: () => UV,
      E: () => KV,
      G: () => rV,
      H: () => kV,
      L: () => bV,
      P: () => hV,
      S: () => vV,
      U: () => zV,
      V: () => iV,
      Z: () => sV,
      b: () => aV,
      db: () => qV,
      e: () => CV,
      fb: () => GV,
      h: () => cV,
      hb: () => JV,
      j: () => nV,
      jb: () => AV,
      lb: () => RV,
      m: () => eV,
      mb: () => MV,
      n: () => FV,
      o: () => gV,
      pb: () => LV,
      r: () => TV,
      v: () => wV,
      x: () => YV,
      z: () => WV
    });
    var tV = PV(41666),
      pV = PV(39991),
      fV = PV(43531),
      IV = PV(43659),
      SV = PV(43661);

    function gV(VV, XV, PV) {
      if (!VV || VV.LOGARITHMICDEPTH || VV.indexOf && VV.indexOf("LOGARITHMICDEPTH") >= 0) {
        const VV = PV.activeCamera;
        1 === VV.mode && tV.d.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), XV.setFloat("logarithmicDepthConstant", 2 / (Math.log(VV.maxZ + 1) / Math.LN2))
      }
    }
    const jV = {
        r: 0,
        g: 0,
        b: 0
      },
      ZV = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function cV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      PV && VV.fogEnabled && (!XV || XV.applyFog) && 0 !== VV.fogMode && (PV.setFloat4("vFogInfos", VV.fogMode, VV.fogStart, VV.fogEnd, VV.fogDensity), tV ? (VV.fogColor.toLinearSpaceToRef(jV, VV.QL().useExactSrgbConversions), PV.setColor3("vFogColor", jV)) : PV.setColor3("vFogColor", VV.fogColor))
    }

    function bV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
      const cV = VV.numMaxInfluencers || VV.numInfluencers;
      return cV <= 0 ? 0 : (XV.push("#define MORPHTARGETS"), VV.hasPositions && XV.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), VV.hasNormals && XV.push("#define MORPHTARGETTEXTURE_HASNORMALS"), VV.hasTangents && XV.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), VV.hasUVs && XV.push("#define MORPHTARGETTEXTURE_HASUVS"), VV.hasUV2s && XV.push("#define MORPHTARGETTEXTURE_HASUV2S"), VV.hasColors && XV.push("#define MORPHTARGETTEXTURE_HASCOLORS"), VV.supportsPositions && pV && XV.push("#define MORPHTARGETS_POSITION"), VV.supportsNormals && fV && XV.push("#define MORPHTARGETS_NORMAL"), VV.supportsTangents && IV && XV.push("#define MORPHTARGETS_TANGENT"), VV.supportsUVs && SV && XV.push("#define MORPHTARGETS_UV"), VV.supportsUV2s && gV && XV.push("#define MORPHTARGETS_UV2"), VV.supportsColors && jV && XV.push("#define MORPHTARGETS_COLOR"), XV.push("#define NUM_MORPH_INFLUENCERS " + cV), VV.isUsingTextureForTargets && XV.push("#define MORPHTARGETS_TEXTURE"), ZV.NUM_MORPH_INFLUENCERS = cV, ZV.NORMAL = fV, ZV.TANGENT = IV, ZV.UV = SV, ZV.UV2 = gV, ZV.COLOR = jV, kV(PV, tV, ZV, pV), cV)
    }

    function kV(VV, XV, PV) {
      let fV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const IV = PV.NUM_MORPH_INFLUENCERS;
      if (IV > 0 && pV.c.LastCreatedEngine) {
        const SV = pV.c.LastCreatedEngine.getCaps().maxVertexAttribs,
          gV = XV.morphTargetManager;
        if (gV?.isUsingTextureForTargets) return;
        const jV = gV && gV.supportsPositions && fV,
          ZV = gV && gV.supportsNormals && PV.NORMAL,
          cV = gV && gV.supportsTangents && PV.TANGENT,
          bV = gV && gV.supportsUVs && PV.UV1,
          kV = gV && gV.supportsUV2s && PV.UV2,
          LV = gV && gV.supportsColors && PV.VERTEXCOLOR;
        for (let PV = 0; PV < IV; PV++) jV && VV.push("position" + PV), ZV && VV.push("normal" + PV), cV && VV.push("tangent" + PV), bV && VV.push("uv_" + PV), kV && VV.push("uv2_" + PV), LV && VV.push("color" + PV), VV.length > SV && tV.d.Error("Cannot add more vertex attributes for mesh " + XV.name)
      }
    }

    function LV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      VV.push("world0"), VV.push("world1"), VV.push("world2"), VV.push("world3"), XV && (VV.push("previousWorld0"), VV.push("previousWorld1"), VV.push("previousWorld2"), VV.push("previousWorld3"))
    }

    function TV(VV, XV) {
      const PV = VV.morphTargetManager;
      VV && PV && XV.setFloatArray("morphTargetInfluences", PV.influences)
    }

    function wV(VV, XV) {
      XV.bindToEffect(VV, "Scene")
    }

    function nV(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        gV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        jV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        ZV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        cV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        bV = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (VV.texturesEnabled && pV && SV.b.ReflectionTextureEnabled) {
        if (PV.JXV("reflectionMatrix", pV.getReflectionTextureMatrix()), PV.updateFloat2("vReflectionInfos", pV.level * VV.iblIntensity, bV), gV && pV.boundingBoxSize) {
          const VV = pV;
          PV.updateVector3("vReflectionPosition", VV.boundingBoxPosition), PV.updateVector3("vReflectionSize", VV.boundingBoxSize)
        }
        if (fV) {
          const VV = pV.getSize().width;
          PV.updateFloat2("vReflectionFilteringInfo", VV, Math.log2(VV))
        }
        if (ZV && !XV.USEIRRADIANCEMAP) {
          const VV = pV.sphericalPolynomial;
          if (XV.USESPHERICALFROMREFLECTIONMAP && VV)
            if (XV.SPHERICAL_HARMONICS) {
              const XV = VV.preScaledHarmonics;
              PV.updateVector3("vSphericalL00", XV.l00), PV.updateVector3("vSphericalL1_1", XV.l1_1), PV.updateVector3("vSphericalL10", XV.l10), PV.updateVector3("vSphericalL11", XV.l11), PV.updateVector3("vSphericalL2_2", XV.l2_2), PV.updateVector3("vSphericalL2_1", XV.l2_1), PV.updateVector3("vSphericalL20", XV.l20), PV.updateVector3("vSphericalL21", XV.l21), PV.updateVector3("vSphericalL22", XV.l22)
            } else PV.updateFloat3("vSphericalX", VV.x.x, VV.x.y, VV.x.z), PV.updateFloat3("vSphericalY", VV.y.x, VV.y.y, VV.y.z), PV.updateFloat3("vSphericalZ", VV.z.x, VV.z.y, VV.z.z), PV.updateFloat3("vSphericalXX_ZZ", VV.xx.x - VV.zz.x, VV.xx.y - VV.zz.y, VV.xx.z - VV.zz.z), PV.updateFloat3("vSphericalYY_ZZ", VV.yy.x - VV.zz.x, VV.yy.y - VV.zz.y, VV.yy.z - VV.zz.z), PV.updateFloat3("vSphericalZZ", VV.zz.x, VV.zz.y, VV.zz.z), PV.updateFloat3("vSphericalXY", VV.xy.x, VV.xy.y, VV.xy.z), PV.updateFloat3("vSphericalYZ", VV.yz.x, VV.yz.y, VV.yz.z), PV.updateFloat3("vSphericalZX", VV.zx.x, VV.zx.y, VV.zx.z)
        } else jV && XV.USEIRRADIANCEMAP && XV.USE_IRRADIANCE_DOMINANT_DIRECTION && pV.irradianceTexture && PV.updateVector3("vReflectionDominantDirection", pV.irradianceTexture._dominantDirection);
        IV && PV.updateFloat3("vReflectionMicrosurfaceInfos", pV.getSize().width, pV.lodGenerationScale, pV.lodGenerationOffset)
      }
      cV && PV.updateColor3("vReflectionColor", tV)
    }

    function eV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (tV && SV.b.ReflectionTextureEnabled) {
        XV.LODBASEDMICROSFURACE ? PV.setTexture("reflectionSampler", tV) : (PV.setTexture("reflectionSampler", tV._lodTextureMid || tV), PV.setTexture("reflectionSamplerLow", tV._lodTextureLow || tV), PV.setTexture("reflectionSamplerHigh", tV._lodTextureHigh || tV)), XV.USEIRRADIANCEMAP && PV.setTexture("irradianceSampler", tV.irradianceTexture);
        const fV = VV.iblCdfGenerator;
        pV && fV && PV.setTexture("icdfSampler", fV.getIcdfTexture())
      }
    }

    function sV(VV, XV, PV) {
      XV._needUVs = !0, XV[PV] = !0, VV.optimizeUVAllocation && VV.getTextureMatrix().isIdentityAs3x2() ? (XV[PV + "DIRECTUV"] = VV.coordinatesIndex + 1, XV["MAINUV" + (VV.coordinatesIndex + 1)] = !0) : XV[PV + "DIRECTUV"] = 0
    }

    function YV(VV, XV, PV) {
      const tV = VV.getTextureMatrix();
      XV.JXV(PV + "Matrix", tV)
    }

    function UV(VV, XV, PV) {
      PV.BAKED_VERTEX_ANIMATION_TEXTURE && PV.INSTANCES && VV.push("bakedVertexAnimationSettingsInstanced")
    }

    function CV(VV, XV, PV) {
      var tV;
      if (XV && VV && (VV.computeBonesUsingShaders && XV._bonesComputationForcedToCPU && (VV.computeBonesUsingShaders = !1), VV.useBones && VV.computeBonesUsingShaders && VV.skeleton)) {
        const pV = VV.skeleton;
        if (pV.isUsingTextureForMatrices && XV.getUniformIndex("boneTextureInfo") > -1) {
          const PV = pV.getTransformMatrixTexture(VV);
          XV.setTexture("boneSampler", PV), XV.setFloat2("boneTextureInfo", pV._textureWidth, pV._textureHeight)
        } else {
          const fV = pV.getTransformMatrices(VV);
          fV && (XV.setMatrices("mBones", fV), PV && VV.xJ().prePassRenderer && VV.xJ().prePassRenderer.getIndex(2) && (PV.previousBones[VV.uniqueId] || (PV.previousBones[VV.uniqueId] = fV.slice()), XV.setMatrices("mPreviousBones", PV.previousBones[VV.uniqueId]), tV = fV, PV.previousBones[VV.uniqueId].set(tV)))
        }
      }
    }

    function lV(VV, XV, PV, tV, pV) {
      let fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      VV._bindLight(XV, PV, tV, pV, fV)
    }
    const EV = 4,
      OV = new WeakMap;

    function FV(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const fV = Math.min(XV.lightSources.length, pV);
      for (let IV = 0; IV < fV; IV++) {
        lV(XV.lightSources[IV], IV, VV, PV, "boolean" === typeof tV ? tV : tV.SPECULARTERM, XV.receiveShadows)
      }
    }

    function KV(VV, XV, PV, tV) {
      PV.NUM_BONE_INFLUENCERS > 0 && (tV.addCPUSkinningFallback(0, XV), VV.push("matricesIndices"), VV.push("matricesWeights"), PV.NUM_BONE_INFLUENCERS > 4 && (VV.push("matricesIndicesExtra"), VV.push("matricesWeightsExtra")))
    }

    function rV(VV, XV) {
      (XV.INSTANCES || XV.THIN_INSTANCES) && LV(VV, !!XV.PREPASS_VELOCITY), XV.INSTANCESCOLOR && VV.push("instanceColor")
    }

    function WV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        pV = 0;
      for (let fV = 0; fV < PV && VV["LIGHT" + fV]; fV++) fV > 0 && (pV = tV + fV, XV.addFallback(pV, "LIGHT" + fV)), VV.SHADOWS || (VV["SHADOW" + fV] && XV.addFallback(tV, "SHADOW" + fV), VV["SHADOWPCF" + fV] && XV.addFallback(tV, "SHADOWPCF" + fV), VV["SHADOWPCSS" + fV] && XV.addFallback(tV, "SHADOWPCSS" + fV), VV["SHADOWPOISSON" + fV] && XV.addFallback(tV, "SHADOWPOISSON" + fV), VV["SHADOWESM" + fV] && XV.addFallback(tV, "SHADOWESM" + fV), VV["SHADOWCLOSEESM" + fV] && XV.addFallback(tV, "SHADOWCLOSEESM" + fV));
      return pV
    }

    function dV(VV, XV, PV, tV, pV, fV, IV) {
      let SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        jV = arguments.length > 9 ? arguments[9] : void 0,
        ZV = arguments.length > 10 ? arguments[10] : void 0;
      if (IV._areMiscDirty) {
        IV.LOGARITHMICDEPTH = PV, IV.POINTSIZE = tV, IV.FOG = pV && function(VV, XV) {
          return XV.fogEnabled && VV.applyFog && 0 !== XV.fogMode
        }(VV, XV), IV.NONUNIFORMSCALING = VV.nonUniformScaling, IV.ALPHATEST = fV, IV.DECAL_AFTER_DETAIL = SV, IV.USE_VERTEX_PULLING = gV, IV.RIGHT_HANDED = XV.useRightHandedSystem;
        const cV = gV ? jV?.geometry?.getIndexBuffer() : null,
          bV = !!jV && jV.isUnIndexed;
        IV.VERTEX_PULLING_USE_INDEX_BUFFER = !!cV && !bV, IV.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!cV || bV) && cV.is32Bits, IV.VERTEXOUTPUT_INVARIANT = !!ZV
      }
    }

    function aV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!VV.lightsEnabled || tV) return !0;
      const pV = XV.lightSources,
        fV = Math.min(pV.length, PV);
      for (let IV = 0; IV < fV; IV++)
        if (!pV[IV].areLightTexturesReady()) return !1;
      return !0
    }

    function iV(VV, XV, PV, pV) {
      let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!PV._areLightsDirty) return PV._needNormals;
      const SV = fV;
      fV = function(VV, XV) {
        const PV = VV.QL().getCaps().maxUniformBuffersPerShaderStage;
        if (null == PV) return XV;
        const tV = Math.max(PV - EV, 1);
        return Math.min(XV, tV)
      }(VV, fV);
      let gV = 0;
      const jV = {
        needNormals: PV._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (VV.lightsEnabled && !IV) {
        XV.lightSources.length > fV && fV < SV && function(VV, XV, PV, pV) {
          let fV = OV.get(VV);
          fV || (fV = new Set, OV.set(VV, fV)), fV.has(pV) || (fV.add(pV), tV.d.Warn(`maxSimultaneousLights is ${XV} but this engine supports at most ${PV} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${pV} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${pV+EV} uniform buffers, over the device limit of ${VV.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${PV}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${PV} or less to silence this warning.`))
        }(VV.QL(), SV, fV, Math.min(XV.lightSources.length, SV));
        for (const tV of XV.lightSources)
          if (uV(VV, XV, tV, gV, PV, pV, jV), gV++, gV === fV) break
      }
      PV.SPECULARTERM = jV.specularEnabled, PV.SHADOWS = jV.shadowEnabled;
      const ZV = Math.max(fV, PV.MAXLIGHTCOUNT || 0);
      for (let tV = gV; tV < ZV; tV++) void 0 !== PV["LIGHT" + tV] && (PV["LIGHT" + tV] = !1, PV["HEMILIGHT" + tV] = !1, PV["POINTLIGHT" + tV] = !1, PV["DIRLIGHT" + tV] = !1, PV["SPOTLIGHT" + tV] = !1, PV["AREALIGHT" + tV] = !1, PV["CLUSTLIGHT" + tV] = !1, PV["SHADOW" + tV] = !1, PV["SHADOWCSM" + tV] = !1, PV["SHADOWCSMDEBUG" + tV] = !1, PV["SHADOWCSMNUM_CASCADES" + tV] = !1, PV["SHADOWCSMUSESHADOWMAXZ" + tV] = !1, PV["SHADOWCSMNOBLEND" + tV] = !1, PV["SHADOWCSM_RIGHTHANDED" + tV] = !1, PV["SHADOWPCF" + tV] = !1, PV["SHADOWPCSS" + tV] = !1, PV["SHADOWPOISSON" + tV] = !1, PV["SHADOWESM" + tV] = !1, PV["SHADOWCLOSEESM" + tV] = !1, PV["SHADOWCUBE" + tV] = !1, PV["SHADOWLOWQUALITY" + tV] = !1, PV["SHADOWMEDIUMQUALITY" + tV] = !1);
      PV.LIGHTCOUNT = gV, PV.MAXLIGHTCOUNT = fV;
      const cV = VV.QL().getCaps();
      return void 0 === PV.SHADOWFLOAT && (jV.needRebuild = !0), PV.SHADOWFLOAT = jV.shadowEnabled && (cV.textureFloatRender && cV.textureFloatLinearFiltering || cV.textureHalfFloatRender && cV.textureHalfFloatLinearFiltering), PV.LIGHTMAPEXCLUDED = jV.lightmapMode, jV.needRebuild && PV.rebuild(), jV.needNormals
    }

    function zV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (XV && SV.b.ReflectionTextureEnabled) {
        if (!XV.isReadyOrNotBlocking()) return !1;
        PV._needNormals = !0, PV.REFLECTION = !0, PV.GAMMAREFLECTION = XV.gammaSpace, PV.RGBDREFLECTION = XV.isRGBD, PV.LODINREFLECTIONALPHA = XV.lodLevelInAlpha, PV.LINEARSPECULARREFLECTION = XV.linearSpecularLOD, PV.USEIRRADIANCEMAP = !1, PV.LODBASEDMICROSFURACE = VV.QL().getCaps().textureLOD;
        const IV = VV.QL();
        switch (tV && pV > 0 ? (PV.NUM_SAMPLES = "" + pV, IV._features.needTypeSuffixInShaderConstants && (PV.NUM_SAMPLES = PV.NUM_SAMPLES + "u"), PV.REALTIME_FILTERING = !0, VV.iblCdfGenerator && (PV.IBL_CDF_FILTERING = !0)) : PV.REALTIME_FILTERING = !1, PV.INVERTCUBICMAP = 6 === XV.coordinatesMode, PV.REFLECTIONMAP_3D = XV.isCube, PV.REFLECTIONMAP_OPPOSITEZ = PV.REFLECTIONMAP_3D && VV.useRightHandedSystem ? !XV.invertZ : XV.invertZ, PV.REFLECTIONMAP_CUBIC = !1, PV.REFLECTIONMAP_EXPLICIT = !1, PV.REFLECTIONMAP_PLANAR = !1, PV.REFLECTIONMAP_PROJECTION = !1, PV.REFLECTIONMAP_SKYBOX = !1, PV.REFLECTIONMAP_SPHERICAL = !1, PV.REFLECTIONMAP_EQUIRECTANGULAR = !1, PV.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, PV.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, XV.coordinatesMode) {
          case 0:
            PV.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            PV.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            PV.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            PV.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            PV.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            PV.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            PV.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            PV.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            PV.REFLECTIONMAP_CUBIC = !0, PV.USE_LOCAL_REFLECTIONMAP_CUBIC = !!XV.boundingBoxSize
        }
        5 !== XV.coordinatesMode && (XV.irradianceTexture ? (PV.USEIRRADIANCEMAP = !0, PV.USESPHERICALFROMREFLECTIONMAP = !1, PV.USESPHERICALINVERTEX = !1, XV.irradianceTexture._dominantDirection ? PV.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : PV.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : XV.isCube && (PV.USESPHERICALFROMREFLECTIONMAP = !0, PV.USEIRRADIANCEMAP = !1, PV.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, PV.USESPHERICALINVERTEX = fV))
      } else PV.REFLECTION = !1, PV.REFLECTIONMAP_3D = !1, PV.REFLECTIONMAP_SPHERICAL = !1, PV.REFLECTIONMAP_PLANAR = !1, PV.REFLECTIONMAP_CUBIC = !1, PV.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, PV.REFLECTIONMAP_PROJECTION = !1, PV.REFLECTIONMAP_SKYBOX = !1, PV.REFLECTIONMAP_EXPLICIT = !1, PV.REFLECTIONMAP_EQUIRECTANGULAR = !1, PV.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, PV.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, PV.INVERTCUBICMAP = !1, PV.USESPHERICALFROMREFLECTIONMAP = !1, PV.USEIRRADIANCEMAP = !1, PV.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, PV.USESPHERICALINVERTEX = !1, PV.REFLECTIONMAP_OPPOSITEZ = !1, PV.LODINREFLECTIONALPHA = !1, PV.GAMMAREFLECTION = !1, PV.RGBDREFLECTION = !1, PV.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function uV(VV, XV, PV, tV, pV, IV, SV) {
      switch (SV.needNormals = !0, void 0 === pV["LIGHT" + tV] && (SV.needRebuild = !0), pV["LIGHT" + tV] = !0, pV["SPOTLIGHT" + tV] = !1, pV["HEMILIGHT" + tV] = !1, pV["POINTLIGHT" + tV] = !1, pV["DIRLIGHT" + tV] = !1, pV["AREALIGHT" + tV] = !1, pV["CLUSTLIGHT" + tV] = !1, PV.prepareLightSpecificDefines(pV, tV), pV["LIGHT_FALLOFF_PHYSICAL" + tV] = !1, pV["LIGHT_FALLOFF_GLTF" + tV] = !1, pV["LIGHT_FALLOFF_STANDARD" + tV] = !1, PV.falloffType) {
        case fV.c.FALLOFF_GLTF:
          pV["LIGHT_FALLOFF_GLTF" + tV] = !0;
          break;
        case fV.c.FALLOFF_PHYSICAL:
          pV["LIGHT_FALLOFF_PHYSICAL" + tV] = !0;
          break;
        case fV.c.FALLOFF_STANDARD:
          pV["LIGHT_FALLOFF_STANDARD" + tV] = !0
      }
      if (IV && !PV.specular.equalsFloats(0, 0, 0) && (SV.specularEnabled = !0), pV["SHADOW" + tV] = !1, pV["SHADOWCSM" + tV] = !1, pV["SHADOWCSMDEBUG" + tV] = !1, pV["SHADOWCSMNUM_CASCADES" + tV] = !1, pV["SHADOWCSMUSESHADOWMAXZ" + tV] = !1, pV["SHADOWCSMNOBLEND" + tV] = !1, pV["SHADOWCSM_RIGHTHANDED" + tV] = !1, pV["SHADOWPCF" + tV] = !1, pV["SHADOWPCSS" + tV] = !1, pV["SHADOWPOISSON" + tV] = !1, pV["SHADOWESM" + tV] = !1, pV["SHADOWCLOSEESM" + tV] = !1, pV["SHADOWCUBE" + tV] = !1, pV["SHADOWLOWQUALITY" + tV] = !1, pV["SHADOWMEDIUMQUALITY" + tV] = !1, XV && XV.receiveShadows && VV.shadowsEnabled && PV.shadowEnabled) {
        const XV = PV.getShadowGenerator(VV.activeCamera) ?? PV.getShadowGenerator();
        if (XV) {
          const VV = XV.getShadowMap();
          VV && VV.renderList && VV.renderList.length > 0 && (SV.shadowEnabled = !0, XV.prepareDefines(pV, tV))
        }
      }
      PV.lightmapMode != fV.c.LIGHTMAP_DEFAULT ? (SV.lightmapMode = !0, pV["LIGHTMAPEXCLUDED" + tV] = !0, pV["LIGHTMAPNOSPECULAR" + tV] = PV.lightmapMode == fV.c.LIGHTMAP_SHADOWSONLY) : (pV["LIGHTMAPEXCLUDED" + tV] = !1, pV["LIGHTMAPNOSPECULAR" + tV] = !1)
    }

    function vV(VV, XV, PV, tV, pV) {
      let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        SV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        gV = function(VV, XV) {
          let PV = !1;
          if (VV.activeCamera) {
            const tV = XV.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              pV = XV.CAMERA_PERSPECTIVE ? 1 : 0,
              fV = 1 === VV.activeCamera.mode ? 1 : 0,
              IV = 0 === VV.activeCamera.mode ? 1 : 0;
            (tV ^ fV || pV ^ IV) && (XV.CAMERA_ORTHOGRAPHIC = 1 === fV, XV.CAMERA_PERSPECTIVE = 1 === IV, PV = !0)
          }
          return PV
        }(VV, tV);
      !1 !== fV && (gV = (0, IV.j)(PV, VV, tV)), tV.DEPTHPREPASS !== !XV.getColorWrite() && (tV.DEPTHPREPASS = !tV.DEPTHPREPASS, gV = !0), tV.INSTANCES !== pV && (tV.INSTANCES = pV, gV = !0), tV.THIN_INSTANCES !== SV && (tV.THIN_INSTANCES = SV, gV = !0), gV && tV.markAsUnprocessed()
    }
    const DV = 40,
      BV = 64,
      QV = new WeakMap,
      oV = new WeakSet;

    function hV(VV, XV, PV, pV) {
      let fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        IV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        SV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!XV._areAttributesDirty && XV._needNormals === XV._normals && XV._needUVs === XV._uvs) return !1;
      XV._normals = XV._needNormals, XV._uvs = XV._needUVs, XV.NORMAL = XV._needNormals && VV.isVerticesDataPresent("normal"), XV._needNormals && VV.isVerticesDataPresent("tangent") && (XV.TANGENT = !0);
      for (let tV = 1; tV <= 6; ++tV) XV["UV" + tV] = !!XV._needUVs && VV.isVerticesDataPresent(`uv${1===tV?"":tV}`);
      if (PV) {
        const PV = VV.useVertexColors && VV.isVerticesDataPresent("color");
        XV.VERTEXCOLOR = PV, XV.VERTEXALPHA = VV.hasVertexAlpha && PV && IV
      }
      return VV.isVerticesDataPresent("instanceColor") && (VV.NgV || VV.hasThinInstances) && (XV.INSTANCESCOLOR = !0), pV && function(VV, XV) {
        if (VV.useBones && VV.computeBonesUsingShaders && VV.skeleton) {
          XV.NUM_BONE_INFLUENCERS = VV.numBoneInfluencers;
          const PV = void 0 !== XV.BONETEXTURE;
          if (VV.skeleton.isUsingTextureForMatrices && PV) XV.BONETEXTURE = !0;
          else {
            XV.BonesPerMesh = VV.skeleton.bones.length + 1, XV.BONETEXTURE = !PV && void 0;
            const pV = VV.xJ(),
              fV = pV.prePassRenderer;
            if (fV && fV.enabled) {
              const PV = -1 === fV.excludedSkinnedMesh.indexOf(VV);
              XV.BONES_VELOCITY_ENABLED = PV
            }
            const IV = !0 === XV.MULTIVIEW,
              SV = 2 * XV.BonesPerMesh + (IV ? 1 : 0);
            if (QV.get(VV.skeleton) !== SV) {
              QV.set(VV.skeleton, SV);
              const PV = pV.QL().getCaps().maxVertexUniformVectors;
              if (PV && !oV.has(VV.skeleton)) {
                const pV = 4 * XV.BonesPerMesh,
                  fV = IV ? BV : DV,
                  SV = Math.max(PV - fV, 0);
                (pV > SV || IV && 3 * pV > PV) && (oV.add(VV.skeleton), tV.d.Warn(`Skeleton "${VV.skeleton.name}": ${VV.skeleton.bones.length} bones stored as vertex uniforms use ${pV} of ~${SV} usable uniform vectors${IV?" (multiview)":""} on a device reporting ${PV}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else XV.NUM_BONE_INFLUENCERS = 0, XV.BonesPerMesh = 0, void 0 !== XV.BONETEXTURE && (XV.BONETEXTURE = !1)
      }(VV, XV), fV && function(VV, XV) {
        const PV = VV.morphTargetManager;
        PV ? (XV.MORPHTARGETS_UV = PV.supportsUVs && XV.UV1, XV.MORPHTARGETS_UV2 = PV.supportsUV2s && XV.UV2, XV.MORPHTARGETS_TANGENT = PV.supportsTangents && XV.TANGENT, XV.MORPHTARGETS_NORMAL = PV.supportsNormals && XV.NORMAL, XV.MORPHTARGETS_POSITION = PV.supportsPositions, XV.MORPHTARGETS_COLOR = PV.supportsColors, XV.MORPHTARGETTEXTURE_HASUVS = PV.hasUVs, XV.MORPHTARGETTEXTURE_HASUV2S = PV.hasUV2s, XV.MORPHTARGETTEXTURE_HASTANGENTS = PV.hasTangents, XV.MORPHTARGETTEXTURE_HASNORMALS = PV.hasNormals, XV.MORPHTARGETTEXTURE_HASPOSITIONS = PV.hasPositions, XV.MORPHTARGETTEXTURE_HASCOLORS = PV.hasColors, XV.NUM_MORPH_INFLUENCERS = PV.numMaxInfluencers || PV.numInfluencers, XV.MORPHTARGETS = XV.NUM_MORPH_INFLUENCERS > 0, XV.MORPHTARGETS_TEXTURE = PV.isUsingTextureForTargets) : (XV.MORPHTARGETS_UV = !1, XV.MORPHTARGETS_UV2 = !1, XV.MORPHTARGETS_TANGENT = !1, XV.MORPHTARGETS_NORMAL = !1, XV.MORPHTARGETS_POSITION = !1, XV.MORPHTARGETS_COLOR = !1, XV.MORPHTARGETTEXTURE_HASUVS = !1, XV.MORPHTARGETTEXTURE_HASUV2S = !1, XV.MORPHTARGETTEXTURE_HASTANGENTS = !1, XV.MORPHTARGETTEXTURE_HASNORMALS = !1, XV.MORPHTARGETTEXTURE_HASPOSITIONS = !1, XV.MORPHTARGETTEXTURE_HAS_COLORS = !1, XV.MORPHTARGETS = !1, XV.NUM_MORPH_INFLUENCERS = 0)
      }(VV, XV), SV && function(VV, XV) {
        const PV = VV.bakedVertexAnimationManager;
        XV.BAKED_VERTEX_ANIMATION_TEXTURE = !(!PV || !PV.isEnabled)
      }(VV, XV), !0
    }

    function qV(VV, XV) {
      if (VV.activeCamera) {
        const PV = XV.MULTIVIEW;
        XV.MULTIVIEW = null !== VV.activeCamera.outputRenderTarget && VV.activeCamera.outputRenderTarget.getViewCount() > 1, XV.MULTIVIEW != PV && XV.markAsUnprocessed()
      }
    }

    function GV(VV, XV, PV) {
      const tV = XV.ORDER_INDEPENDENT_TRANSPARENCY,
        pV = XV.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      XV.ORDER_INDEPENDENT_TRANSPARENCY = VV.useOrderIndependentTransparency && PV, XV.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !VV.QL().getCaps().textureFloatLinearFiltering, tV === XV.ORDER_INDEPENDENT_TRANSPARENCY && pV === XV.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || XV.markAsUnprocessed()
    }

    function JV(VV, XV, PV) {
      const tV = XV.PREPASS;
      if (!XV._arePrePassDirty) return;
      const pV = [{
        type: 1,
        define: "PREPASS_POSITION",
        index: "PREPASS_POSITION_INDEX"
      }, {
        type: 9,
        define: "PREPASS_LOCAL_POSITION",
        index: "PREPASS_LOCAL_POSITION_INDEX"
      }, {
        type: 2,
        define: "PREPASS_VELOCITY",
        index: "PREPASS_VELOCITY_INDEX"
      }, {
        type: 11,
        define: "PREPASS_VELOCITY_LINEAR",
        index: "PREPASS_VELOCITY_LINEAR_INDEX"
      }, {
        type: 3,
        define: "PREPASS_REFLECTIVITY",
        index: "PREPASS_REFLECTIVITY_INDEX"
      }, {
        type: 0,
        define: "PREPASS_IRRADIANCE_LEGACY",
        index: "PREPASS_IRRADIANCE_LEGACY_INDEX"
      }, {
        type: 7,
        define: "PREPASS_ALBEDO_SQRT",
        index: "PREPASS_ALBEDO_SQRT_INDEX"
      }, {
        type: 5,
        define: "PREPASS_DEPTH",
        index: "PREPASS_DEPTH_INDEX"
      }, {
        type: 10,
        define: "PREPASS_SCREENSPACE_DEPTH",
        index: "PREPASS_SCREENSPACE_DEPTH_INDEX"
      }, {
        type: 6,
        define: "PREPASS_NORMAL",
        index: "PREPASS_NORMAL_INDEX"
      }, {
        type: 8,
        define: "PREPASS_WORLD_NORMAL",
        index: "PREPASS_WORLD_NORMAL_INDEX"
      }, {
        type: 14,
        define: "PREPASS_IRRADIANCE",
        index: "PREPASS_IRRADIANCE_INDEX"
      }];
      if (VV.prePassRenderer && VV.prePassRenderer.enabled && PV) {
        XV.PREPASS = !0, XV.SCENE_MRT_COUNT = VV.prePassRenderer.mrtCount, XV.PREPASS_NORMAL_WORLDSPACE = VV.prePassRenderer.generateNormalsInWorldSpace, XV.PREPASS_COLOR = !0, XV.PREPASS_COLOR_INDEX = 0;
        for (let PV = 0; PV < pV.length; PV++) {
          const tV = VV.prePassRenderer.getIndex(pV[PV].type); - 1 !== tV ? (XV[pV[PV].define] = !0, XV[pV[PV].index] = tV) : XV[pV[PV].define] = !1
        }
      } else {
        XV.PREPASS = !1;
        for (let VV = 0; VV < pV.length; VV++) XV[pV[VV].define] = !1
      }
      XV.PREPASS != tV && (XV.markAsUnprocessed(), XV.markAsImageProcessingDirty())
    }

    function NV(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        jV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      pV && pV.push("Light" + VV), fV || (XV.push("vLightData" + VV, "vLightDiffuse" + VV, "vLightSpecular" + VV, "vLightDirection" + VV, "vLightWidth" + VV, "vLightHeight" + VV, "vLightFalloff" + VV, "vLightGround" + VV, "vSliceData" + VV, "vSliceRanges" + VV, "lightMatrix" + VV, "shadowsInfo" + VV, "depthValues" + VV), PV.push("shadowTexture" + VV), PV.push("depthTexture" + VV), XV.push("viewFrustumZ" + VV, "cascadeBlendFactor" + VV, "lightSizeUVCorrection" + VV, "depthCorrection" + VV, "penumbraDarkness" + VV, "frustumLengths" + VV), tV && (PV.push("projectionLightTexture" + VV), XV.push("textureProjectionMatrix" + VV)), IV && PV.push("iesLightTexture" + VV), gV && PV.push("rectAreaLightEmissionTexture" + VV), SV && (PV.push("lightDataTexture" + VV), jV || PV.push("tileMaskTexture" + VV)))
    }

    function RV(VV, XV, PV) {
      const tV = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      PV && tV.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), VV.push(...tV);
      XV.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function MV(VV, XV, PV) {
      let tV, pV, fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        IV = null;
      if (VV.uniformsNames) {
        const SV = VV;
        tV = SV.uniformsNames, pV = SV.uniformBuffersNames, XV = SV.samplers, PV = SV.defines, fV = SV.maxSimultaneousLights || 0, IV = SV.shaderLanguage ?? null
      } else tV = VV, XV || (XV = []);
      for (let SV = 0; SV < fV && PV["LIGHT" + SV]; SV++) NV(SV, tV, XV, PV["PROJECTEDLIGHTTEXTURE" + SV], pV, !1, PV["IESLIGHTTEXTURE" + SV], PV["CLUSTLIGHT" + SV], PV["RECTAREALIGHTEMISSIONTEXTURE" + SV], 1 === IV);
      PV.NUM_MORPH_INFLUENCERS && (tV.push("morphTargetInfluences"), tV.push("morphTargetCount")), PV.BAKED_VERTEX_ANIMATION_TEXTURE && (tV.push("bakedVertexAnimationSettings"), tV.push("bakedVertexAnimationTextureSizeInverted"), tV.push("bakedVertexAnimationTime"), XV.push("bakedVertexAnimationTexture"))
    }

    function AV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      VV.addUniform("vReflectionInfos", 2), VV.addUniform("reflectionMatrix", 16), XV && VV.addUniform("vReflectionMicrosurfaceInfos", 3), PV && (VV.addUniform("vReflectionPosition", 3), VV.addUniform("vReflectionSize", 3)), tV && (VV.addUniform("vReflectionFilteringInfo", 2), VV.addUniform("vReflectionDominantDirection", 3)), fV && VV.addUniform("vReflectionColor", 3), pV && (VV.addUniform("vSphericalL00", 3), VV.addUniform("vSphericalL1_1", 3), VV.addUniform("vSphericalL10", 3), VV.addUniform("vSphericalL11", 3), VV.addUniform("vSphericalL2_2", 3), VV.addUniform("vSphericalL2_1", 3), VV.addUniform("vSphericalL20", 3), VV.addUniform("vSphericalL21", 3), VV.addUniform("vSphericalL22", 3), VV.addUniform("vSphericalX", 3), VV.addUniform("vSphericalY", 3), VV.addUniform("vSphericalZ", 3), VV.addUniform("vSphericalXX_ZZ", 3), VV.addUniform("vSphericalYY_ZZ", 3), VV.addUniform("vSphericalZZ", 3), VV.addUniform("vSphericalXY", 3), VV.addUniform("vSphericalYZ", 3), VV.addUniform("vSphericalZX", 3))
    }
  },
  43665: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(39969),
      pV = PV(43615);
    class fV extends pV.e {
      constructor(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(VV, XV, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new tV.b, this._storeEffectOnSubMeshes = PV
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(VV, XV) {
        return !!VV && (!this._storeEffectOnSubMeshes || (!VV.YF || 0 === VV.YF.length || this.isReadyForSubMesh(VV, VV.YF[0], XV)))
      }
      _isReadyForSubMesh(VV) {
        const XV = VV.materialDefines;
        return !(this.checkReadyOnEveryCall || !VV.effect || !XV || XV._renderId !== this.xJ().getRenderId())
      }
      bindOnlyWorldMatrix(VV) {
        this._activeEffect.setMatrix("world", VV)
      }
      bindOnlyNormalMatrix(VV) {
        this._activeEffect.setMatrix("normalMatrix", VV)
      }
      bind(VV, XV) {
        XV && this.bindForSubMesh(VV, XV, XV.YF[0])
      }
      _afterBind(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(VV, XV, PV), this.xJ()._cachedEffect = XV, PV ? PV._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return PV._drawWrapper._forceRebindOnNextCall || VV.isCachedMaterialInvalid(this, XV, tV)
      }
      dispose(VV, XV, PV) {
        this._activeEffect = void 0, super.dispose(VV, XV, PV)
      }
    }
  },
  43678: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      e: () => pV
    });
    const tV = new WeakMap;

    function pV(VV) {
      const XV = VV.getVertexBuffers();
      if (!XV) return null;
      let PV = tV.get(VV);
      if (PV) {
        let VV = !1;
        for (const tV in XV)
          if (!PV.has(tV)) {
            VV = !0;
            break
          } if (!VV) return PV
      } else PV = new Map, tV.set(VV, PV);
      for (const tV in XV) {
        const VV = XV[tV];
        if (VV) {
          const XV = VV.byteOffset,
            pV = VV.byteStride,
            fV = VV.type,
            IV = VV.normalized;
          PV.set(tV, {
            offset: XV,
            stride: pV,
            type: fV,
            normalized: IV
          })
        }
      }
      return PV
    }

    function fV(VV, XV) {
      XV.forEach(((XV, PV) => {
        const tV = `vp_${PV}_info`;
        VV.setFloat4(tV, XV.offset, XV.stride, XV.type, XV.normalized ? 1 : 0)
      }))
    }
  },
  43643: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      g: () => gV
    });
    var tV = PV(43335),
      pV = PV(39969),
      fV = PV(43343);
    let IV = (() => {
      var VV;
      let XV, PV, pV = [];
      return VV = class {
        static extractMinAndMaxIndexed(VV, XV, PV, tV, pV, fV) {
          for (let IV = PV; IV < PV + tV; IV++) {
            const PV = 3 * XV[IV],
              tV = VV[PV],
              SV = VV[PV + 1],
              gV = VV[PV + 2];
            pV.minimizeInPlaceFromFloats(tV, SV, gV), fV.maximizeInPlaceFromFloats(tV, SV, gV)
          }
        }
        static extractMinAndMax(VV, XV, PV, tV, pV, fV) {
          for (let IV = XV, SV = XV * tV; IV < XV + PV; IV++, SV += tV) {
            const XV = VV[SV],
              PV = VV[SV + 1],
              tV = VV[SV + 2];
            pV.minimizeInPlaceFromFloats(XV, PV, tV), fV.maximizeInPlaceFromFloats(XV, PV, tV)
          }
        }
      }, (() => {
        const IV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [fV.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], PV = [fV.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, tV.j)(VV, null, XV, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: VV => "extractMinAndMaxIndexed" in VV,
            get: VV => VV.extractMinAndMaxIndexed
          },
          metadata: IV
        }, null, pV), (0, tV.j)(VV, null, PV, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: VV => "extractMinAndMax" in VV,
            get: VV => VV.extractMinAndMax
          },
          metadata: IV
        }, null, pV), IV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: IV
        }), (0, tV.k)(VV, pV)
      })(), VV
    })();

    function SV(VV, XV, PV, tV) {
      let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const SV = new pV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        gV = new pV.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return IV.extractMinAndMaxIndexed(VV, XV, PV, tV, SV, gV), fV && (SV.x -= SV.x * fV.x + fV.y, SV.y -= SV.y * fV.x + fV.y, SV.z -= SV.z * fV.x + fV.y, gV.x += gV.x * fV.x + fV.y, gV.y += gV.y * fV.x + fV.y, gV.z += gV.z * fV.x + fV.y), {
        minimum: SV,
        maximum: gV
      }
    }

    function gV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        fV = arguments.length > 4 ? arguments[4] : void 0;
      const SV = new pV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        gV = new pV.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return fV || (fV = 3), IV.extractMinAndMax(VV, XV, PV, fV, SV, gV), tV && (SV.x -= SV.x * tV.x + tV.y, SV.y -= SV.y * tV.x + tV.y, SV.z -= SV.z * tV.x + tV.y, gV.x += gV.x * tV.x + tV.y, gV.y += gV.y * tV.x + tV.y, gV.z += gV.z * tV.x + tV.y), {
        minimum: SV,
        maximum: gV
      }
    }
  },
  43622: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV
    });
    var tV, pV = PV(43483),
      fV = PV(43626),
      IV = PV(43635),
      SV = PV(43643),
      gV = PV(43645),
      jV = PV(43221);
    class ZV {
      get materialDefines() {
        const VV = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof VV ? null : VV
      }
      set materialDefines(VV) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = VV
      }
      _getDrawWrapper(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        VV = VV ?? this._engine.currentRenderPassId;
        let PV = this._drawWrappers[VV];
        return !PV && XV && (this._drawWrappers[VV] = PV = new gV.e(this._mesh.xJ().QL())), PV
      }
      _removeDrawWrapper(VV) {
        let XV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[VV]?.dispose(XV), this._drawWrappers[VV] = void 0
      }
      get effect() {
        return this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.effect : this._getDrawWrapper()?.effect ?? null
      }
      get _drawWrapper() {
        return this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)
      }
      get _drawWrapperOverride() {
        return this._mainDrawWrapperOverride
      }
      _setMainDrawWrapperOverride(VV) {
        this._mainDrawWrapperOverride = VV
      }
      setEffect(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const pV = this._drawWrapper;
        pV.setEffect(VV, XV, tV), void 0 !== PV && (pV.materialContext = PV), VV || (pV.defines = null, pV.materialContext = void 0)
      }
      resetDrawCache(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== VV) return void this._removeDrawWrapper(VV, !0, XV);
          for (const VV of this._drawWrappers) VV?.dispose(XV)
        }
        this._drawWrappers = []
      }
      static AddToMesh(VV, XV, PV, tV, pV, fV, IV) {
        return new ZV(VV, XV, PV, tV, pV, fV, IV, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(VV, XV, PV, tV, pV, fV, IV) {
        let SV = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          gV = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = VV, this.verticesStart = XV, this.verticesCount = PV, this.indexStart = tV, this.indexCount = pV, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = fV, this._renderingMesh = IV || fV, gV && fV.YF.push(this), this._engine = this._mesh.xJ().QL(), this.resetDrawCache(), this._trianglePlanes = [], this._id = fV.YF.length - 1, SV && (this.refreshBoundingInfo(), fV.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      oR() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.oR() : this._boundingInfo
      }
      setBoundingInfo(VV) {
        return this._boundingInfo = VV, this
      }
      getMesh() {
        return this._mesh
      }
      getRenderingMesh() {
        return this._renderingMesh
      }
      getReplacementMesh() {
        return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
      }
      getEffectiveMesh() {
        const VV = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return VV || this._renderingMesh
      }
      NL() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const XV = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!XV) return VV && this._mesh.xJ()._hasDefaultMaterial ? this._mesh.xJ().defaultMaterial : null;
        if (this._isMultiMaterial(XV)) {
          const VV = XV.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== VV && (this._currentMaterial = VV, this.resetDrawCache()), VV
        }
        return XV
      }
      _isMultiMaterial(VV) {
        return void 0 !== VV.getSubMaterial
      }
      refreshBoundingInfo() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (VV || (VV = this._renderingMesh.getVerticesData(pV.k.PositionKind)), !VV) return this._boundingInfo = this._mesh.oR(), this;
        const XV = this._renderingMesh.EfV();
        let PV;
        if (0 === this.indexStart && this.indexCount === XV.length) {
          const VV = this._renderingMesh.oR();
          PV = {
            minimum: VV.minimum.clone(),
            maximum: VV.maximum.clone()
          }
        } else PV = (0, SV.e)(VV, XV, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(PV.minimum, PV.maximum) : this._boundingInfo = new IV.e(PV.minimum, PV.maximum), this
      }
      _checkCollision(VV) {
        return this.oR()._checkCollision(VV)
      }
      updateBoundingInfo(VV) {
        let XV = this.oR();
        return XV || (this.refreshBoundingInfo(), XV = this.oR()), XV && XV.update(VV), this
      }
      isInFrustum(VV) {
        const XV = this.oR();
        return !!XV && XV.isInFrustum(VV, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(VV) {
        const XV = this.oR();
        return !!XV && XV.isCompletelyInFrustum(VV)
      }
      render(VV) {
        return this._renderingMesh.render(this, VV, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(VV, XV) {
        if (!this._linesIndexBuffer) {
          const PV = 6 * Math.floor(this.indexCount / 3),
            tV = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(PV) : new Uint16Array(PV);
          let pV = 0;
          if (0 === VV.length)
            for (let VV = this.indexStart; VV < this.indexStart + this.indexCount; VV += 3) tV[pV++] = VV, tV[pV++] = VV + 1, tV[pV++] = VV + 1, tV[pV++] = VV + 2, tV[pV++] = VV + 2, tV[pV++] = VV;
          else
            for (let XV = this.indexStart; XV < this.indexStart + this.indexCount; XV += 3) tV[pV++] = VV[XV], tV[pV++] = VV[XV + 1], tV[pV++] = VV[XV + 1], tV[pV++] = VV[XV + 2], tV[pV++] = VV[XV + 2], tV[pV++] = VV[XV];
          this._linesIndexBuffer = XV.createIndexBuffer(tV), this._linesIndexCount = tV.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(VV) {
        const XV = this.oR();
        return !!XV && VV.intersectsBox(XV.boundingBox)
      }
      intersects(VV, XV, PV, tV, pV) {
        const fV = this.NL();
        if (!fV) return null;
        let IV = 3,
          SV = !1;
        switch (fV.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            IV = 1, SV = !0
        }
        return 4 === fV.fillMode ? PV.length ? this._intersectLines(VV, XV, PV, this._mesh.intersectionThreshold, tV) : this._intersectUnIndexedLines(VV, XV, PV, this._mesh.intersectionThreshold, tV) : !PV.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(VV, XV, PV, tV, pV) : this._intersectTriangles(VV, XV, PV, IV, SV, tV, pV)
      }
      _intersectLines(VV, XV, PV, tV, pV) {
        let IV = null;
        for (let SV = this.indexStart; SV < this.indexStart + this.indexCount; SV += 2) {
          const gV = XV[PV[SV]],
            jV = XV[PV[SV + 1]],
            ZV = VV.intersectionSegment(gV, jV, tV);
          if (!(ZV < 0) && ((pV || !IV || ZV < IV.distance) && (IV = new fV.c(null, null, ZV), IV.faceId = SV / 2, pV))) break
        }
        return IV
      }
      _intersectUnIndexedLines(VV, XV, PV, tV, pV) {
        let IV = null;
        for (let SV = this.verticesStart; SV < this.verticesStart + this.verticesCount; SV += 2) {
          const PV = XV[SV],
            gV = XV[SV + 1],
            jV = VV.intersectionSegment(PV, gV, tV);
          if (!(jV < 0) && ((pV || !IV || jV < IV.distance) && (IV = new fV.c(null, null, jV), IV.faceId = SV / 2, pV))) break
        }
        return IV
      }
      _intersectTriangles(VV, XV, PV, tV, pV, fV, IV) {
        let SV = null,
          gV = -1;
        for (let jV = this.indexStart; jV < this.indexStart + this.indexCount - (3 - tV); jV += tV) {
          gV++;
          const tV = PV[jV],
            ZV = PV[jV + 1],
            cV = PV[jV + 2];
          if (pV && 4294967295 === cV) {
            jV += 2;
            continue
          }
          const bV = XV[tV],
            kV = XV[ZV],
            LV = XV[cV];
          if (!bV || !kV || !LV) continue;
          if (IV && !IV(bV, kV, LV, VV, tV, ZV, cV)) continue;
          const TV = VV.intersectsTriangle(bV, kV, LV);
          if (TV) {
            if (TV.distance < 0) continue;
            if ((fV || !SV || TV.distance < SV.distance) && (SV = TV, SV.faceId = gV, fV)) break
          }
        }
        return SV
      }
      _intersectUnIndexedTriangles(VV, XV, PV, tV, pV) {
        let fV = null;
        for (let IV = this.verticesStart; IV < this.verticesStart + this.verticesCount; IV += 3) {
          const PV = XV[IV],
            SV = XV[IV + 1],
            gV = XV[IV + 2];
          if (pV && !pV(PV, SV, gV, VV, -1, -1, -1)) continue;
          const jV = VV.intersectsTriangle(PV, SV, gV);
          if (jV) {
            if (jV.distance < 0) continue;
            if ((tV || !fV || jV.distance < fV.distance) && (fV = jV, fV.faceId = IV / 3, tV)) break
          }
        }
        return fV
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(VV, XV) {
        const PV = new ZV(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, VV, XV, !1);
        if (!this.IsGlobal) {
          const VV = this.oR();
          if (!VV) return PV;
          PV._boundingInfo = new IV.e(VV.minimum, VV.maximum)
        }
        return PV
      }
      dispose() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.xJ().QL()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const XV = this._mesh.YF.indexOf(this);
        this._mesh.YF.splice(XV, 1), this.resetDrawCache(void 0, VV)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(VV, XV, PV, tV, pV) {
        let fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          IV = Number.MAX_VALUE,
          SV = -Number.MAX_VALUE;
        const gV = (pV || tV).EfV();
        for (let jV = XV; jV < XV + PV; jV++) {
          const VV = gV[jV];
          VV < IV && (IV = VV), VV > SV && (SV = VV)
        }
        return new ZV(VV, IV, SV - IV + 1, XV, PV, tV, pV, fV)
      }
    }(tV = ZV.prototype).projectToRef ?? (tV.projectToRef = (0, jV.j)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);