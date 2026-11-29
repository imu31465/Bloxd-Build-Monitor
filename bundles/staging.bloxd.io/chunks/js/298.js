export const id = 298;
export const ids = [298];
export const modules = {
  42271: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      constructor(XX, RX, CX) {
        this.bu = XX, this.bv = RX, this.distance = CX, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  42282: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    var fX = CX(38561),
      aX = CX(38547),
      nX = CX(38552);
    class AX {
      constructor(XX, RX, CX) {
        this.vectors = (0, fX.d)(8, aX.r.Zero), this.center = aX.r.Zero(), this.centerWorld = aX.r.Zero(), this.extendSize = aX.r.Zero(), this.extendSizeWorld = aX.r.Zero(), this.directions = (0, fX.d)(3, aX.r.Zero), this.vectorsWorld = (0, fX.d)(8, aX.r.Zero), this.minimumWorld = aX.r.Zero(), this.maximumWorld = aX.r.Zero(), this.minimum = aX.r.Zero(), this.maximum = aX.r.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(XX, RX, CX)
      }
      reConstruct(XX, RX, CX) {
        const fX = XX.x,
          nX = XX.y,
          AX = XX.z,
          oX = RX.x,
          iX = RX.y,
          LX = RX.z,
          cX = this.vectors;
        this.minimum.LXX(fX, nX, AX), this.maximum.LXX(oX, iX, LX), cX[0].LXX(fX, nX, AX), cX[1].LXX(oX, iX, LX), cX[2].LXX(oX, nX, AX), cX[3].LXX(fX, iX, AX), cX[4].LXX(fX, nX, LX), cX[5].LXX(oX, iX, AX), cX[6].LXX(fX, iX, LX), cX[7].LXX(oX, nX, LX), RX.addToRef(XX, this.center).scaleInPlace(.5), RX.subtractToRef(XX, this.extendSize).scaleInPlace(.5), this._worldMatrix = CX || aX.b.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(XX) {
        const RX = AX._TmpVector3,
          CX = this.maximum.subtractToRef(this.minimum, RX[0]),
          fX = CX.length();
        CX.normalizeFromLength(fX);
        const aX = fX * XX,
          nX = CX.scaleInPlace(.5 * aX),
          oX = this.center.subtractToRef(nX, RX[1]),
          iX = this.center.addToRef(nX, RX[2]);
        return this.reConstruct(oX, iX, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(XX) {
        const RX = this.minimumWorld,
          CX = this.maximumWorld,
          fX = this.directions,
          nX = this.vectorsWorld,
          AX = this.vectors;
        if (XX.isIdentity()) {
          RX.YV(this.minimum), CX.YV(this.maximum);
          for (let XX = 0; XX < 8; ++XX) nX[XX].YV(AX[XX]);
          this.extendSizeWorld.YV(this.extendSize), this.centerWorld.YV(this.center)
        } else {
          RX.v_(Number.MAX_VALUE), CX.v_(-Number.MAX_VALUE);
          for (let fX = 0; fX < 8; ++fX) {
            const oX = nX[fX];
            aX.r.TransformCoordinatesToRef(AX[fX], XX, oX), RX.minimizeInPlace(oX), CX.maximizeInPlace(oX)
          }
          CX.subtractToRef(RX, this.extendSizeWorld).scaleInPlace(.5), CX.addToRef(RX, this.centerWorld).scaleInPlace(.5)
        }
        aX.r.FromArrayToRef(XX.m, 0, fX[0]), aX.r.FromArrayToRef(XX.m, 4, fX[1]), aX.r.FromArrayToRef(XX.m, 8, fX[2]), this._worldMatrix = XX
      }
      isInFrustum(XX) {
        return AX.IsInFrustum(this.vectorsWorld, XX)
      }
      isCompletelyInFrustum(XX) {
        return AX.IsCompletelyInFrustum(this.vectorsWorld, XX)
      }
      intersectsPoint(XX) {
        const RX = this.minimumWorld,
          CX = this.maximumWorld,
          fX = RX.x,
          aX = RX.y,
          AX = RX.z,
          oX = CX.x,
          iX = CX.y,
          LX = CX.z,
          cX = XX.x,
          dX = XX.y,
          hX = XX.z,
          PX = -nX.b;
        return !(oX - cX < PX || PX > cX - fX) && (!(iX - dX < PX || PX > dX - aX) && !(LX - hX < PX || PX > hX - AX))
      }
      intersectsSphere(XX) {
        return AX.IntersectsSphere(this.minimumWorld, this.maximumWorld, XX.centerWorld, XX.radiusWorld)
      }
      intersectsMinMax(XX, RX) {
        const CX = this.minimumWorld,
          fX = this.maximumWorld,
          aX = CX.x,
          nX = CX.y,
          AX = CX.z,
          oX = fX.x,
          iX = fX.y,
          LX = fX.z,
          cX = XX.x,
          dX = XX.y,
          hX = XX.z,
          PX = RX.x,
          GX = RX.y,
          NX = RX.z;
        return !(oX < cX || aX > PX) && (!(iX < dX || nX > GX) && !(LX < hX || AX > NX))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(XX, RX) {
        return XX.intersectsMinMax(RX.minimumWorld, RX.maximumWorld)
      }
      static IntersectsSphere(XX, RX, CX, fX) {
        const nX = AX._TmpVector3[0];
        aX.r.ClampToRef(CX, XX, RX, nX);
        return aX.r.DistanceSquared(CX, nX) <= fX * fX
      }
      static IsCompletelyInFrustum(XX, RX) {
        for (let CX = 0; CX < 6; ++CX) {
          const fX = RX[CX];
          for (let RX = 0; RX < 8; ++RX)
            if (fX.dotCoordinate(XX[RX]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(XX, RX) {
        for (let CX = 0; CX < 6; ++CX) {
          let fX = !0;
          const aX = RX[CX];
          for (let RX = 0; RX < 8; ++RX)
            if (aX.dotCoordinate(XX[RX]) >= 0) {
              fX = !1;
              break
            } if (fX) return !1
        }
        return !0
      }
    }
    AX._TmpVector3 = (0, fX.d)(3, aX.r.Zero)
  },
  42279: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => dX
    });
    var fX = CX(38561),
      aX = CX(38547),
      nX = CX(42282);
    class AX {
      constructor(XX, RX, CX) {
        this.center = aX.r.Zero(), this.centerWorld = aX.r.Zero(), this.minimum = aX.r.Zero(), this.maximum = aX.r.Zero(), this.reConstruct(XX, RX, CX)
      }
      reConstruct(XX, RX, CX) {
        this.minimum.YV(XX), this.maximum.YV(RX);
        const fX = aX.r.Distance(XX, RX);
        RX.addToRef(XX, this.center).scaleInPlace(.5), this.radius = .5 * fX, this._update(CX || aX.b.IdentityReadOnly)
      }
      scale(XX) {
        const RX = AX._TmpVector3,
          CX = this.maximum.subtractToRef(this.minimum, RX[0]),
          fX = CX.length();
        CX.normalizeFromLength(fX);
        const aX = fX * XX,
          nX = CX.scaleInPlace(.5 * aX),
          oX = this.center.subtractToRef(nX, RX[1]),
          iX = this.center.addToRef(nX, RX[2]);
        return this.reConstruct(oX, iX, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(XX) {
        if (XX.isIdentity()) this.centerWorld.YV(this.center), this.radiusWorld = this.radius;
        else {
          aX.r.TransformCoordinatesToRef(this.center, XX, this.centerWorld);
          const RX = AX._TmpVector3[0];
          aX.r.TransformNormalFromFloatsToRef(1, 1, 1, XX, RX), this.radiusWorld = Math.max(Math.abs(RX.x), Math.abs(RX.y), Math.abs(RX.z)) * this.radius
        }
      }
      isInFrustum(XX) {
        const RX = this.centerWorld,
          CX = this.radiusWorld;
        for (let fX = 0; fX < 6; fX++)
          if (XX[fX].dotCoordinate(RX) <= -CX) return !1;
        return !0
      }
      isCenterInFrustum(XX) {
        const RX = this.centerWorld;
        for (let CX = 0; CX < 6; CX++)
          if (XX[CX].dotCoordinate(RX) < 0) return !1;
        return !0
      }
      intersectsPoint(XX) {
        const RX = aX.r.DistanceSquared(this.centerWorld, XX);
        return !(this.radiusWorld * this.radiusWorld < RX)
      }
      static Intersects(XX, RX) {
        const CX = aX.r.DistanceSquared(XX.centerWorld, RX.centerWorld),
          fX = XX.radiusWorld + RX.radiusWorld;
        return !(fX * fX < CX)
      }
      static CreateFromCenterAndRadius(XX, RX, CX) {
        this._TmpVector3[0].YV(XX), this._TmpVector3[1].LXX(0, 0, RX), this._TmpVector3[2].YV(XX), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].QaX(this._TmpVector3[1]);
        const fX = new AX(this._TmpVector3[0], this._TmpVector3[2]);
        return fX._worldMatrix = CX || aX.b.Identity(), fX
      }
    }
    AX._TmpVector3 = (0, fX.d)(3, aX.r.Zero);
    const oX = {
        min: 0,
        max: 0
      },
      iX = {
        min: 0,
        max: 0
      },
      LX = (XX, RX, CX) => {
        const fX = aX.r.Dot(RX.centerWorld, XX),
          nX = Math.abs(aX.r.Dot(RX.directions[0], XX)) * RX.extendSize.x + Math.abs(aX.r.Dot(RX.directions[1], XX)) * RX.extendSize.y + Math.abs(aX.r.Dot(RX.directions[2], XX)) * RX.extendSize.z;
        CX.min = fX - nX, CX.max = fX + nX
      },
      cX = (XX, RX, CX) => (LX(XX, RX, oX), LX(XX, CX, iX), !(oX.min > iX.max || iX.min > oX.max));
    class dX {
      constructor(XX, RX, CX) {
        this._isLocked = !1, this.boundingBox = new nX.e(XX, RX, CX), this.SaX = new AX(XX, RX, CX)
      }
      reConstruct(XX, RX, CX) {
        this.boundingBox.reConstruct(XX, RX, CX), this.SaX.reConstruct(XX, RX, CX)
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
      set isLocked(XX) {
        this._isLocked = XX
      }
      update(XX) {
        this._isLocked || (this.boundingBox._update(XX), this.SaX._update(XX))
      }
      centerOn(XX, RX) {
        const CX = dX._TmpVector3[0].YV(XX).QaX(RX),
          fX = dX._TmpVector3[1].YV(XX).addInPlace(RX);
        return this.boundingBox.reConstruct(CX, fX, this.boundingBox.getWorldMatrix()), this.SaX.reConstruct(CX, fX, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(XX) {
        const RX = aX.r.Minimize(this.minimum, XX),
          CX = aX.r.Maximize(this.maximum, XX);
        return this.reConstruct(RX, CX, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(XX) {
        const RX = aX.m.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(RX);
        const CX = aX.m.tG[0];
        return aX.r.TransformCoordinatesToRef(XX.boundingBox.minimumWorld, RX, CX), this.encapsulate(CX), aX.r.TransformCoordinatesToRef(XX.boundingBox.maximumWorld, RX, CX), this.encapsulate(CX), this
      }
      scale(XX) {
        return this.boundingBox.scale(XX), this.SaX.scale(XX), this
      }
      isInFrustum(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === RX || 3 === RX) && this.SaX.isCenterInFrustum(XX)) return !0;
        if (!this.SaX.isInFrustum(XX)) return !1;
        return !(1 !== RX && 3 !== RX) || this.boundingBox.isInFrustum(XX)
      }
      get diagonalLength() {
        const XX = this.boundingBox;
        return XX.maximumWorld.subtractToRef(XX.minimumWorld, dX._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(XX) {
        return this.boundingBox.isCompletelyInFrustum(XX)
      }
      _checkCollision(XX) {
        return XX._canDoCollision(this.SaX.centerWorld, this.SaX.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(XX) {
        return !!this.SaX.centerWorld && (!!this.SaX.intersectsPoint(XX) && !!this.boundingBox.intersectsPoint(XX))
      }
      intersects(XX, RX) {
        if (!AX.Intersects(this.SaX, XX.SaX)) return !1;
        if (!nX.e.Intersects(this.boundingBox, XX.boundingBox)) return !1;
        if (!RX) return !0;
        const CX = this.boundingBox,
          fX = XX.boundingBox;
        return !!cX(CX.directions[0], CX, fX) && (!!cX(CX.directions[1], CX, fX) && (!!cX(CX.directions[2], CX, fX) && (!!cX(fX.directions[0], CX, fX) && (!!cX(fX.directions[1], CX, fX) && (!!cX(fX.directions[2], CX, fX) && (!!cX(aX.r.Cross(CX.directions[0], fX.directions[0]), CX, fX) && (!!cX(aX.r.Cross(CX.directions[0], fX.directions[1]), CX, fX) && (!!cX(aX.r.Cross(CX.directions[0], fX.directions[2]), CX, fX) && (!!cX(aX.r.Cross(CX.directions[1], fX.directions[0]), CX, fX) && (!!cX(aX.r.Cross(CX.directions[1], fX.directions[1]), CX, fX) && (!!cX(aX.r.Cross(CX.directions[1], fX.directions[2]), CX, fX) && (!!cX(aX.r.Cross(CX.directions[2], fX.directions[0]), CX, fX) && (!!cX(aX.r.Cross(CX.directions[2], fX.directions[1]), CX, fX) && !!cX(aX.r.Cross(CX.directions[2], fX.directions[2]), CX, fX))))))))))))))
      }
    }
    dX._TmpVector3 = (0, fX.d)(2, aX.r.Zero)
  },
  42302: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      e: () => iX,
      g: () => oX,
      h: () => AX
    });
    var fX = CX(42127),
      aX = CX(38547);

    function nX(XX) {
      -1 === XX.indexOf("vClipPlane") && XX.push("vClipPlane"), -1 === XX.indexOf("vClipPlane2") && XX.push("vClipPlane2"), -1 === XX.indexOf("vClipPlane3") && XX.push("vClipPlane3"), -1 === XX.indexOf("vClipPlane4") && XX.push("vClipPlane4"), -1 === XX.indexOf("vClipPlane5") && XX.push("vClipPlane5"), -1 === XX.indexOf("vClipPlane6") && XX.push("vClipPlane6")
    }

    function AX(XX, RX, CX) {
      const fX = !!(XX.clipPlane ?? RX.clipPlane),
        aX = !!(XX.clipPlane2 ?? RX.clipPlane2),
        nX = !!(XX.clipPlane3 ?? RX.clipPlane3),
        AX = !!(XX.clipPlane4 ?? RX.clipPlane4),
        oX = !!(XX.clipPlane5 ?? RX.clipPlane5),
        iX = !!(XX.clipPlane6 ?? RX.clipPlane6);
      fX && CX.push("#define CLIPPLANE"), aX && CX.push("#define CLIPPLANE2"), nX && CX.push("#define CLIPPLANE3"), AX && CX.push("#define CLIPPLANE4"), oX && CX.push("#define CLIPPLANE5"), iX && CX.push("#define CLIPPLANE6")
    }

    function oX(XX, RX, CX) {
      let fX = !1;
      const aX = !!(XX.clipPlane ?? RX.clipPlane),
        nX = !!(XX.clipPlane2 ?? RX.clipPlane2),
        AX = !!(XX.clipPlane3 ?? RX.clipPlane3),
        oX = !!(XX.clipPlane4 ?? RX.clipPlane4),
        iX = !!(XX.clipPlane5 ?? RX.clipPlane5),
        LX = !!(XX.clipPlane6 ?? RX.clipPlane6);
      return CX.CLIPPLANE !== aX && (CX.CLIPPLANE = aX, fX = !0), CX.CLIPPLANE2 !== nX && (CX.CLIPPLANE2 = nX, fX = !0), CX.CLIPPLANE3 !== AX && (CX.CLIPPLANE3 = AX, fX = !0), CX.CLIPPLANE4 !== oX && (CX.CLIPPLANE4 = oX, fX = !0), CX.CLIPPLANE5 !== iX && (CX.CLIPPLANE5 = iX, fX = !0), CX.CLIPPLANE6 !== LX && (CX.CLIPPLANE6 = LX, fX = !0), fX
    }

    function iX(XX, RX, CX) {
      let fX = RX.clipPlane ?? CX.clipPlane;
      LX(XX, "vClipPlane", fX), fX = RX.clipPlane2 ?? CX.clipPlane2, LX(XX, "vClipPlane2", fX), fX = RX.clipPlane3 ?? CX.clipPlane3, LX(XX, "vClipPlane3", fX), fX = RX.clipPlane4 ?? CX.clipPlane4, LX(XX, "vClipPlane4", fX), fX = RX.clipPlane5 ?? CX.clipPlane5, LX(XX, "vClipPlane5", fX), fX = RX.clipPlane6 ?? CX.clipPlane6, LX(XX, "vClipPlane6", fX)
    }

    function LX(XX, RX, CX) {
      if (CX) {
        const nX = fX.b.Bx()?.floatingOriginOffset || aX.r.ZeroReadOnly;
        XX.setFloat4(RX, CX.normal.x, CX.normal.y, CX.normal.z, CX.d + aX.r.Dot(CX.normal, nX))
      }
    }
  },
  42322: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    class fX {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(XX, RX) {
        this._defines[XX] || (XX < this._currentRank && (this._currentRank = XX), XX > this._maxRank && (this._maxRank = XX), this._defines[XX] = new Array), this._defines[XX].push(RX)
      }
      addCPUSkinningFallback(XX, RX) {
        this._mesh = RX, XX < this._currentRank && (this._currentRank = XX), XX > this._maxRank && (this._maxRank = XX)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(XX, RX) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, XX = XX.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), RX._bonesComputationForcedToCPU = !0;
          const CX = this._mesh.Bx();
          for (let XX = 0; XX < CX.meshes.length; XX++) {
            const fX = CX.meshes[XX];
            if (fX.material) {
              if (fX.computeBonesUsingShaders && 0 !== fX.numBoneInfluencers)
                if (fX.material.getEffect() === RX) fX.computeBonesUsingShaders = !1;
                else if (fX.yJ)
                for (const XX of fX.yJ) {
                  if (XX.effect === RX) {
                    fX.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && fX.computeBonesUsingShaders && fX.numBoneInfluencers > 0 && (fX.computeBonesUsingShaders = !1)
          }
        } else {
          const RX = this._defines[this._currentRank];
          if (RX)
            for (let CX = 0; CX < RX.length; CX++) XX = XX.replace("#define " + RX[CX], "");
          this._currentRank++
        }
        return XX
      }
    }
  },
  42258: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => QX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(42064),
      AX = CX(38580),
      oX = CX(38574),
      iX = CX(42265),
      LX = CX(42100),
      cX = CX(40278),
      dX = CX(39263),
      hX = CX(42292),
      PX = CX(41994);
    let GX = (() => {
      var XX;
      let RX, CX, nX, AX, oX, iX, LX, cX, dX, hX, GX, NX, eX = [];
      return XX = class {
        constructor() {
          this._func = (0, fX.k)(this, eX), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(XX) {
          this._func = XX
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(XX) {
          this._backFunc = XX
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(XX) {
          this._funcRef = XX
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(XX) {
          this._funcMask = XX
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(XX) {
          this._opStencilFail = XX
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(XX) {
          this._opDepthFail = XX
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(XX) {
          this._opStencilDepthPass = XX
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(XX) {
          this._backOpStencilFail = XX
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(XX) {
          this._backOpDepthFail = XX
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(XX) {
          this._backOpStencilDepthPass = XX
        }
        get mask() {
          return this._mask
        }
        set mask(XX) {
          this._mask = XX
        }
        get enabled() {
          return this._enabled
        }
        set enabled(XX) {
          this._enabled = XX
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(XX) {
          PX.d.Clone((() => XX), this)
        }
        serialize() {
          return PX.d.Serialize(this)
        }
        parse(XX, RX, CX) {
          PX.d.Parse((() => this), XX, RX, CX)
        }
      }, (() => {
        const PX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [(0, aX.H)()], CX = [(0, aX.H)()], nX = [(0, aX.H)()], AX = [(0, aX.H)()], oX = [(0, aX.H)()], iX = [(0, aX.H)()], LX = [(0, aX.H)()], cX = [(0, aX.H)()], dX = [(0, aX.H)()], hX = [(0, aX.H)()], GX = [(0, aX.H)()], NX = [(0, aX.H)()], (0, fX.j)(XX, null, RX, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: XX => "func" in XX,
            get: XX => XX.func
          },
          metadata: PX
        }, null, eX), (0, fX.j)(XX, null, CX, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: XX => "backFunc" in XX,
            get: XX => XX.backFunc
          },
          metadata: PX
        }, null, eX), (0, fX.j)(XX, null, nX, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: XX => "funcRef" in XX,
            get: XX => XX.funcRef
          },
          metadata: PX
        }, null, eX), (0, fX.j)(XX, null, AX, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: XX => "funcMask" in XX,
            get: XX => XX.funcMask
          },
          metadata: PX
        }, null, eX), (0, fX.j)(XX, null, oX, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: XX => "opStencilFail" in XX,
            get: XX => XX.opStencilFail
          },
          metadata: PX
        }, null, eX), (0, fX.j)(XX, null, iX, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: XX => "opDepthFail" in XX,
            get: XX => XX.opDepthFail
          },
          metadata: PX
        }, null, eX), (0, fX.j)(XX, null, LX, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: XX => "opStencilDepthPass" in XX,
            get: XX => XX.opStencilDepthPass
          },
          metadata: PX
        }, null, eX), (0, fX.j)(XX, null, cX, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: XX => "backOpStencilFail" in XX,
            get: XX => XX.backOpStencilFail
          },
          metadata: PX
        }, null, eX), (0, fX.j)(XX, null, dX, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: XX => "backOpDepthFail" in XX,
            get: XX => XX.backOpDepthFail
          },
          metadata: PX
        }, null, eX), (0, fX.j)(XX, null, hX, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: XX => "backOpStencilDepthPass" in XX,
            get: XX => XX.backOpStencilDepthPass
          },
          metadata: PX
        }, null, eX), (0, fX.j)(XX, null, GX, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: XX => "mask" in XX,
            get: XX => XX.mask
          },
          metadata: PX
        }, null, eX), (0, fX.j)(XX, null, NX, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "enabled" in XX,
            get: XX => XX.enabled
          },
          metadata: PX
        }, null, eX), PX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: PX
        })
      })(), XX
    })();
    var NX = CX(42297),
      eX = CX(41894),
      bX = CX(41861);
    let QX = (() => {
      var XX;
      let RX, CX, bX, QX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX, VX, MX, UX, FX, xX, yX, kX, mX, vX, KX, qX, lX, YX, DX, IX, wX = [],
        HX = [],
        sX = [],
        OX = [],
        gX = [],
        EX = [],
        tX = [],
        rX = [],
        XR = [],
        RR = [],
        CR = [],
        fR = [],
        aR = [],
        nR = [],
        AR = [],
        oR = [],
        iR = [],
        LR = [],
        cR = [],
        dR = [],
        hR = [],
        PR = [],
        GR = [],
        NR = [],
        eR = [],
        bR = [],
        QR = [],
        TR = [],
        uR = [],
        jR = [],
        SR = [],
        zR = [],
        WR = [],
        ZR = [],
        JR = [],
        pR = [],
        BR = [],
        VR = [],
        MR = [],
        UR = [],
        FR = [],
        xR = [],
        yR = [],
        kR = [],
        mR = [],
        vR = [],
        KR = [],
        qR = [],
        lR = [],
        YR = [],
        DR = [];
      return XX = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(RX) {
          this._useVertexPulling !== RX && (this._useVertexPulling = RX, this.XCX(XX.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(XX) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(RX) {
          if (this._alpha === RX) return;
          const CX = this._alpha;
          this._alpha = RX, 1 !== CX && 1 !== RX || this.XCX(XX.MiscDirtyFlag + XX.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(RX) {
          this._backFaceCulling !== RX && (this._backFaceCulling = RX, this.XCX(XX.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(RX) {
          const CX = Math.max(0, Math.min(0 | RX, 4));
          this._textureRepetitionMode !== CX && (this._textureRepetitionMode = CX, this.XCX(XX.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(RX) {
          this._cullBackFaces !== RX && (this._cullBackFaces = RX, this.XCX(XX.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(XX) {
          this._blockDirtyMechanism !== XX && (this._blockDirtyMechanism = XX, XX || this.markDirty())
        }
        atomicMaterialsUpdate(XX) {
          this.blockDirtyMechanism = !0;
          try {
            XX(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(XX) {
          this._onDisposeObserver && this.vx.remove(this._onDisposeObserver), this._onDisposeObserver = this.vx.add(XX)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new AX.d), this._onBindObservable
        }
        set onBind(XX) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(XX)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new AX.d), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new AX.d), this._onEffectCreatedObservable
        }
        set alphaMode(XX) {
          this._alphaMode[0] = XX
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(RX) {
          let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[CX] !== RX && (this._alphaMode[CX] = RX, this.XCX(XX.TextureDirtyFlag))
        }
        set needDepthPrePass(XX) {
          this._needDepthPrePass !== XX && (this._needDepthPrePass = XX, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(RX) {
          this._fogEnabled !== RX && (this._fogEnabled = RX, this.XCX(XX.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case XX.WireFrameFillMode:
            case XX.LineListDrawMode:
            case XX.LineLoopDrawMode:
            case XX.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(RX) {
          this.fillMode = RX ? XX.WireFrameFillMode : XX.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case XX.PointFillMode:
            case XX.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(RX) {
          this.fillMode = RX ? XX.PointFillMode : XX.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(RX) {
          this._fillMode !== RX && (this._fillMode = RX, this.XCX(XX.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(XX) {
          const RX = this.Bx().gG().getCaps().fragmentDepthSupported;
          XX && !RX && cX.e.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = XX && RX, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(XX) {
          this._isVertexOutputInvariant !== XX && (this._isVertexOutputInvariant = XX, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(XX) {
          this._drawWrapper = XX
        }
        constructor(RX, CX, aX) {
          let iX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, fX.k)(this, wX), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, fX.k)(this, HX, void 0), this.uniqueId = ((0, fX.k)(this, sX), (0, fX.k)(this, OX, void 0)), this._loadedUniqueId = (0, fX.k)(this, gX), this.name = (0, fX.k)(this, EX, void 0), this.metadata = ((0, fX.k)(this, tX), (0, fX.k)(this, rX, null)), this._internalMetadata = (0, fX.k)(this, XR), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, fX.k)(this, RR, !1), this.checkReadyOnlyOnce = ((0, fX.k)(this, CR), (0, fX.k)(this, fR, !1)), this.state = ((0, fX.k)(this, aR), (0, fX.k)(this, nR, "")), this._alpha = ((0, fX.k)(this, AR), (0, fX.k)(this, oR, 1)), this.inspectableCustomProperties = (0, fX.k)(this, iR), this._backFaceCulling = (0, fX.k)(this, LR, !0), this._textureRepetitionMode = ((0, fX.k)(this, cR), (0, fX.k)(this, dR, 0)), this.textureRepetitionHexTilingParams = ((0, fX.k)(this, hR), (0, fX.k)(this, PR, [1, .6, 7, .5])), this._cullBackFaces = ((0, fX.k)(this, GR), (0, fX.k)(this, NR, !0)), this._blockDirtyMechanism = ((0, fX.k)(this, eR), !1), this.sideOrientation = (0, fX.k)(this, bR, null), this.onCompiled = ((0, fX.k)(this, QR), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.vx = new AX.d, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, fX.k)(this, TR, [2]), this._needDepthPrePass = ((0, fX.k)(this, uR), (0, fX.k)(this, jR, !1)), this.disableDepthWrite = ((0, fX.k)(this, SR), (0, fX.k)(this, zR, !1)), this.disableColorWrite = ((0, fX.k)(this, WR), (0, fX.k)(this, ZR, !1)), this.forceDepthWrite = ((0, fX.k)(this, JR), (0, fX.k)(this, pR, !1)), this.depthFunction = ((0, fX.k)(this, BR), (0, fX.k)(this, VR, 0)), this.separateCullingPass = ((0, fX.k)(this, MR), (0, fX.k)(this, UR, !1)), this._fogEnabled = ((0, fX.k)(this, FR), (0, fX.k)(this, xR, !0)), this.pointSize = ((0, fX.k)(this, yR), (0, fX.k)(this, kR, 1)), this.zOffset = ((0, fX.k)(this, mR), (0, fX.k)(this, vR, 0)), this.zOffsetUnits = ((0, fX.k)(this, KR), (0, fX.k)(this, qR, 0)), this.clipPlane = (0, fX.k)(this, lR), this.stencil = new GX, this._isVertexOutputInvariant = (0, fX.k)(this, YR, XX.ForceVertexOutputInvariant), this._materialContext = (0, fX.k)(this, DR), this._useUBO = !1, this._fillMode = XX.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = RX;
          const cX = CX || oX.b.LastCreatedScene;
          cX && (this._scene = cX, this._dirtyCallbacks = {}, this._forceGLSL = iX, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = RX || nX.h.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.gG().createMaterialContext(), this._drawWrapper = new hX.c(this._scene.gG(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new LX.e(this._scene.gG(), void 0, void 0, RX), this._useUBO = this.Bx().gG().supportsUniformBuffers, this._createUniformBuffer(), aX || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), XX.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const XX = this.Bx().gG();
          this._uniformBuffer?.dispose(), XX.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new LX.e(XX, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new LX.e(this._scene.gG(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(XX) {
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
        isReady(XX, RX) {
          return !0
        }
        isReadyForSubMesh(XX, RX, CX) {
          const fX = RX.materialDefines;
          return !!fX && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = fX, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        Bx() {
          return this._scene
        }
        _getEffectiveOrientation(XX) {
          return null !== this.sideOrientation ? this.sideOrientation : XX.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(XX) {
          this._transparencyMode = XX
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === XX.MATERIAL_ALPHABLEND || this._transparencyMode === XX.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === XX.MATERIAL_ALPHATEST || this._transparencyMode === XX.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === XX.MATERIAL_OPAQUE || this._transparencyMode === XX.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(XX) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : XX.visibility < 1 || !this._disableAlphaBlending && (XX.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(XX) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(XX) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const CX = this.Bx().meshes;
          for (const XX of CX)
            if (XX.yJ)
              for (const CX of XX.yJ)
                if (CX.RN() === this)
                  for (const XX of CX._drawWrappers) XX && this._materialContext === XX.materialContext && (XX._wasPreviouslyReady = !1, XX._wasPreviouslyUsingInstances = null, XX._forceRebindOnNextCall = RX);
          RX && this.XCX(XX.AllDirtyFlag)
        }
        _preBind(RX) {
          let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const fX = this._scene.gG(),
            aX = (null == CX ? this.sideOrientation : CX) === XX.ClockWiseSideOrientation,
            nX = RX || this._getDrawWrapper();
          return (0, eX.d)(nX) && nX.materialContext && (nX.materialContext.useVertexPulling = this.useVertexPulling), fX.enableEffect(nX), fX.setState(this.backFaceCulling, this.zOffset, !1, aX, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), aX
        }
        bind(XX, RX) {}
        buildUniformLayout() {
          const XX = this._uniformBuffer;
          this._eventInfo.ubo = XX, this._callbackPluginEventGeneric(8, this._eventInfo), XX.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(XX, RX, CX) {
          const fX = CX._drawWrapper;
          this._eventInfo.subMesh = CX, this._callbackPluginEventBindForSubMesh(this._eventInfo), fX._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(XX) {}
        bindView(XX) {
          this._useUBO ? this._needToBindSceneUbo = !0 : XX.setMatrix("view", this.Bx().getViewMatrix())
        }
        bindViewProjection(XX) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (XX.setMatrix("viewProjection", this.Bx().getTransformMatrix()), XX.setMatrix("projection", this.Bx().getProjectionMatrix()), XX.setMatrix("inverseProjection", this.Bx().getInverseProjectionMatrix()))
        }
        bindEyePosition(XX, RX) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(XX, RX)
        }
        _afterBind(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && RX && (this._needToBindSceneUbo = !1, (0, NX.v)(RX, this.Bx().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = XX ? XX.visibility : 1, this._onBindObservable && XX && this._onBindObservable.notifyObservers(XX), this.disableDepthWrite) {
            const XX = this._scene.gG();
            this._cachedDepthWriteState = XX.getDepthWrite(), XX.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const XX = this._scene.gG();
            this._cachedColorWriteState = XX.getColorWrite(), XX.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const XX = this._scene.gG();
            this._cachedDepthFunctionState = XX.getDepthFunction() || 0, XX.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.gG().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.gG().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.gG().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(XX) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = XX, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(XX) {
          return null
        }
        _clonePlugins(RX, CX) {
          const fX = {};
          if (this._serializePlugins(fX), XX._ParsePlugins(fX, RX, this._scene, CX), this.pluginManager)
            for (const XX of this.pluginManager._plugins) {
              const CX = RX.pluginManager.getPlugin(XX.name);
              CX && XX.copyTo(CX)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const XX = [];
            for (const RX in this.meshMap) {
              const CX = this.meshMap[RX];
              CX && XX.push(CX)
            }
            return XX
          }
          return this._scene.meshes.filter((XX => XX.material === this))
        }
        forceCompilation(XX, RX, CX, fX) {
          const aX = {
              clipPlane: !1,
              useInstances: !1,
              ...CX
            },
            nX = this.Bx(),
            AX = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const oX = () => {
            if (!this._scene || !this._scene.gG()) return;
            const CX = nX.clipPlane;
            if (aX.clipPlane && (nX.clipPlane = new dX.b(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let CX = !0,
                nX = null;
              if (XX.yJ) {
                const RX = new iX.b(0, 0, 0, 0, 0, XX, void 0, !1, !1);
                RX.materialDefines && (RX.materialDefines._renderId = -1), this.isReadyForSubMesh(XX, RX, aX.useInstances) || (RX.effect && RX.effect.getCompilationError() && RX.effect.allFallbacksProcessed() ? nX = RX.effect.getCompilationError() : (CX = !1, setTimeout(oX, 16)))
              }
              CX && (this.allowShaderHotSwapping = AX, nX && fX && fX(nX), RX && RX(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = AX, RX && RX(this)) : setTimeout(oX, 16);
            aX.clipPlane && (nX.clipPlane = CX)
          };
          oX()
        }
        async forceCompilationAsync(XX, RX) {
          return await new Promise(((CX, fX) => {
            this.forceCompilation(XX, (() => {
              CX()
            }), RX, (XX => {
              fX(XX)
            }))
          }))
        }
        XCX(RX) {
          this.Bx().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (XX._DirtyCallbackArray.length = 0, RX & XX.ImageProcessingDirtyFlag && XX._DirtyCallbackArray.push(XX._ImageProcessingDirtyCallBack), RX & XX.TextureDirtyFlag && XX._DirtyCallbackArray.push(XX._TextureDirtyCallBack), RX & XX.LightDirtyFlag && XX._DirtyCallbackArray.push(XX._LightsDirtyCallBack), RX & XX.FresnelDirtyFlag && XX._DirtyCallbackArray.push(XX._FresnelDirtyCallBack), RX & XX.AttributesDirtyFlag && XX._DirtyCallbackArray.push(XX._AttributeDirtyCallBack), RX & XX.MiscDirtyFlag && XX._DirtyCallbackArray.push(XX._MiscDirtyCallBack), RX & XX.PrePassDirtyFlag && XX._DirtyCallbackArray.push(XX._PrePassDirtyCallBack), XX._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(XX._RunDirtyCallBacks), this.Bx().resetCachedMaterial())
        }
        resetDrawCache() {
          const XX = this.Bx().meshes;
          for (const RX of XX)
            if (RX.yJ)
              for (const XX of RX.yJ) XX.RN() === this && XX.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(XX) {
          const RX = this.Bx();
          if (RX.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const CX = RX.meshes;
          for (const fX of CX)
            if (fX.yJ)
              for (const CX of fX.yJ) {
                if ((CX.RN() || (RX._hasDefaultMaterial ? RX.defaultMaterial : null)) === this)
                  for (const RX of CX._drawWrappers) RX && RX.defines && RX.defines.markAllAsDirty && this._materialContext === RX.materialContext && XX(RX.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.Bx().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const XX = this.Bx().enablePrePassRenderer();
          XX && XX.XCX()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(XX._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(XX._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(XX._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(XX._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(XX._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(XX._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(XX._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(XX._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(XX._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(XX._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const XX = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.vx.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(XX)
            }))
          }
        }
        setPrePassRenderer(XX) {
          return !1
        }
        dispose(XX, RX, CX) {
          const fX = this.Bx();
          if (fX.stopAnimation(this), fX.freeProcessedMaterials(), fX.removeMaterial(this), this._eventInfo.forceDisposeTextures = RX, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const XX = this._parentContainer.materials.indexOf(this);
            XX > -1 && this._parentContainer.materials.splice(XX, 1), this._parentContainer = null
          }
          if (!0 !== CX)
            if (this.meshMap)
              for (const aX in this.meshMap) {
                const XX = this.meshMap[aX];
                this._disposeMeshResources(XX)
              } else {
                const XX = fX.meshes;
                for (const RX of XX) this._disposeMeshResources(RX)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.vx.notifyObservers(this), this.vx.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(XX) {
          if (!XX) return;
          const RX = XX.geometry,
            CX = XX._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (XX.yJ && CX)
              for (const fX of XX.yJ) {
                const XX = fX._drawWrappers;
                for (let aX = 0; aX < XX.length; aX++) {
                  const nX = XX[aX]?.effect;
                  if (!nX) continue;
                  CX[aX] === this && (RX?._releaseVertexArrayObject(nX), fX._removeDrawWrapper(aX, !0, !0))
                }
              }
          } else RX?._releaseVertexArrayObject(this._drawWrapper.effect);
          XX.material !== this || XX.saX || (XX.material = null)
        }
        serialize() {
          const XX = PX.d.Serialize(this);
          return XX.stencil = this.stencil.serialize(), XX.uniqueId = this.uniqueId, this._serializePlugins(XX), XX
        }
        _serializePlugins(XX) {
          if (XX.plugins = {}, this.pluginManager)
            for (const RX of this.pluginManager._plugins) RX.doNotSerialize || (XX.plugins[RX.getClassName()] = RX.serialize())
        }
        static ParseAlphaMode(XX, RX) {
          void 0 !== XX._alphaMode ? RX._alphaMode = Array.isArray(XX._alphaMode) ? [...XX._alphaMode] : [XX._alphaMode] : void 0 !== XX.alphaMode ? RX._alphaMode = Array.isArray(XX.alphaMode) ? [...XX.alphaMode] : [XX.alphaMode] : RX._alphaMode = [2]
        }
        static Parse(RX, CX, fX) {
          if (RX.customType) {
            if ("BABYLON.PBRMaterial" === RX.customType && RX.overloadedAlbedo && (RX.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return cX.e.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else RX.customType = "BABYLON.StandardMaterial";
          const aX = nX.h.Instantiate(RX.customType).Parse(RX, CX, fX);
          return aX._loadedUniqueId = RX.uniqueId, XX.ParseAlphaMode(RX, aX), aX
        }
        static _ParsePlugins(XX, RX, CX, fX) {
          if (XX.plugins)
            for (const aX in XX.plugins) {
              const AX = XX.plugins[aX];
              let oX = RX.pluginManager?.getPlugin(AX.name);
              if (!oX) {
                const XX = nX.h.Instantiate("BABYLON." + aX);
                XX && (oX = new XX(RX))
              }
              oX?.parse(AX, CX, fX)
            }
        }
      }, (() => {
        const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [(0, aX.H)()], CX = [(0, aX.H)()], bX = [(0, aX.H)()], QX = [(0, aX.H)()], TX = [(0, aX.H)()], uX = [(0, aX.H)()], jX = [(0, aX.H)()], SX = [(0, aX.H)("alpha")], zX = [(0, aX.H)("backFaceCulling")], WX = [(0, aX.H)("textureRepetitionMode")], ZX = [(0, aX.H)("textureRepetitionHexTilingParams")], JX = [(0, aX.H)("cullBackFaces")], pX = [(0, aX.H)()], BX = [(0, aX.H)()], VX = [(0, aX.H)()], MX = [(0, aX.H)()], UX = [(0, aX.H)()], FX = [(0, aX.H)()], xX = [(0, aX.H)()], yX = [(0, aX.H)()], kX = [(0, aX.H)("fogEnabled")], mX = [(0, aX.H)()], vX = [(0, aX.H)()], KX = [(0, aX.H)()], qX = [(0, aX.H)()], lX = [(0, aX.H)()], YX = [(0, aX.H)()], DX = [(0, aX.H)()], IX = [(0, aX.H)()], (0, fX.j)(XX, null, qX, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: XX => "pointsCloud" in XX,
            get: XX => XX.pointsCloud
          },
          metadata: nX
        }, null, wX), (0, fX.j)(XX, null, lX, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: XX => "fillMode" in XX,
            get: XX => XX.fillMode
          },
          metadata: nX
        }, null, wX), (0, fX.j)(XX, null, YX, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: XX => "useLogarithmicDepth" in XX,
            get: XX => XX.useLogarithmicDepth
          },
          metadata: nX
        }, null, wX), (0, fX.j)(XX, null, IX, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: XX => "transparencyMode" in XX,
            get: XX => XX.transparencyMode
          },
          metadata: nX
        }, null, wX), (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: XX => "id" in XX,
            get: XX => XX.id,
            set: (XX, RX) => {
              XX.id = RX
            }
          },
          metadata: nX
        }, HX, sX), (0, fX.j)(null, null, CX, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: XX => "uniqueId" in XX,
            get: XX => XX.uniqueId,
            set: (XX, RX) => {
              XX.uniqueId = RX
            }
          },
          metadata: nX
        }, OX, gX), (0, fX.j)(null, null, bX, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: XX => "name" in XX,
            get: XX => XX.name,
            set: (XX, RX) => {
              XX.name = RX
            }
          },
          metadata: nX
        }, EX, tX), (0, fX.j)(null, null, QX, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: XX => "metadata" in XX,
            get: XX => XX.metadata,
            set: (XX, RX) => {
              XX.metadata = RX
            }
          },
          metadata: nX
        }, rX, XR), (0, fX.j)(null, null, TX, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: XX => "checkReadyOnEveryCall" in XX,
            get: XX => XX.checkReadyOnEveryCall,
            set: (XX, RX) => {
              XX.checkReadyOnEveryCall = RX
            }
          },
          metadata: nX
        }, RR, CR), (0, fX.j)(null, null, uX, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: XX => "checkReadyOnlyOnce" in XX,
            get: XX => XX.checkReadyOnlyOnce,
            set: (XX, RX) => {
              XX.checkReadyOnlyOnce = RX
            }
          },
          metadata: nX
        }, fR, aR), (0, fX.j)(null, null, jX, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: XX => "state" in XX,
            get: XX => XX.state,
            set: (XX, RX) => {
              XX.state = RX
            }
          },
          metadata: nX
        }, nR, AR), (0, fX.j)(null, null, SX, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: XX => "_alpha" in XX,
            get: XX => XX._alpha,
            set: (XX, RX) => {
              XX._alpha = RX
            }
          },
          metadata: nX
        }, oR, iR), (0, fX.j)(null, null, zX, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: XX => "_backFaceCulling" in XX,
            get: XX => XX._backFaceCulling,
            set: (XX, RX) => {
              XX._backFaceCulling = RX
            }
          },
          metadata: nX
        }, LR, cR), (0, fX.j)(null, null, WX, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: XX => "_textureRepetitionMode" in XX,
            get: XX => XX._textureRepetitionMode,
            set: (XX, RX) => {
              XX._textureRepetitionMode = RX
            }
          },
          metadata: nX
        }, dR, hR), (0, fX.j)(null, null, ZX, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: XX => "textureRepetitionHexTilingParams" in XX,
            get: XX => XX.textureRepetitionHexTilingParams,
            set: (XX, RX) => {
              XX.textureRepetitionHexTilingParams = RX
            }
          },
          metadata: nX
        }, PR, GR), (0, fX.j)(null, null, JX, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: XX => "_cullBackFaces" in XX,
            get: XX => XX._cullBackFaces,
            set: (XX, RX) => {
              XX._cullBackFaces = RX
            }
          },
          metadata: nX
        }, NR, eR), (0, fX.j)(null, null, pX, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: XX => "sideOrientation" in XX,
            get: XX => XX.sideOrientation,
            set: (XX, RX) => {
              XX.sideOrientation = RX
            }
          },
          metadata: nX
        }, bR, QR), (0, fX.j)(null, null, BX, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: XX => "_alphaMode" in XX,
            get: XX => XX._alphaMode,
            set: (XX, RX) => {
              XX._alphaMode = RX
            }
          },
          metadata: nX
        }, TR, uR), (0, fX.j)(null, null, VX, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: XX => "_needDepthPrePass" in XX,
            get: XX => XX._needDepthPrePass,
            set: (XX, RX) => {
              XX._needDepthPrePass = RX
            }
          },
          metadata: nX
        }, jR, SR), (0, fX.j)(null, null, MX, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: XX => "disableDepthWrite" in XX,
            get: XX => XX.disableDepthWrite,
            set: (XX, RX) => {
              XX.disableDepthWrite = RX
            }
          },
          metadata: nX
        }, zR, WR), (0, fX.j)(null, null, UX, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: XX => "disableColorWrite" in XX,
            get: XX => XX.disableColorWrite,
            set: (XX, RX) => {
              XX.disableColorWrite = RX
            }
          },
          metadata: nX
        }, ZR, JR), (0, fX.j)(null, null, FX, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: XX => "forceDepthWrite" in XX,
            get: XX => XX.forceDepthWrite,
            set: (XX, RX) => {
              XX.forceDepthWrite = RX
            }
          },
          metadata: nX
        }, pR, BR), (0, fX.j)(null, null, xX, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: XX => "depthFunction" in XX,
            get: XX => XX.depthFunction,
            set: (XX, RX) => {
              XX.depthFunction = RX
            }
          },
          metadata: nX
        }, VR, MR), (0, fX.j)(null, null, yX, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: XX => "separateCullingPass" in XX,
            get: XX => XX.separateCullingPass,
            set: (XX, RX) => {
              XX.separateCullingPass = RX
            }
          },
          metadata: nX
        }, UR, FR), (0, fX.j)(null, null, kX, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: XX => "_fogEnabled" in XX,
            get: XX => XX._fogEnabled,
            set: (XX, RX) => {
              XX._fogEnabled = RX
            }
          },
          metadata: nX
        }, xR, yR), (0, fX.j)(null, null, mX, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: XX => "pointSize" in XX,
            get: XX => XX.pointSize,
            set: (XX, RX) => {
              XX.pointSize = RX
            }
          },
          metadata: nX
        }, kR, mR), (0, fX.j)(null, null, vX, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: XX => "zOffset" in XX,
            get: XX => XX.zOffset,
            set: (XX, RX) => {
              XX.zOffset = RX
            }
          },
          metadata: nX
        }, vR, KR), (0, fX.j)(null, null, KX, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: XX => "zOffsetUnits" in XX,
            get: XX => XX.zOffsetUnits,
            set: (XX, RX) => {
              XX.zOffsetUnits = RX
            }
          },
          metadata: nX
        }, qR, lR), (0, fX.j)(null, null, DX, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: XX => "_isVertexOutputInvariant" in XX,
            get: XX => XX._isVertexOutputInvariant,
            set: (XX, RX) => {
              XX._isVertexOutputInvariant = RX
            }
          },
          metadata: nX
        }, YR, DR), nX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nX
        })
      })(), XX.TriangleFillMode = 0, XX.WireFrameFillMode = 1, XX.PointFillMode = 2, XX.PointListDrawMode = 3, XX.LineListDrawMode = 4, XX.LineLoopDrawMode = 5, XX.LineStripDrawMode = 6, XX.TriangleStripDrawMode = 7, XX.TriangleFanDrawMode = 8, XX.ClockWiseSideOrientation = 0, XX.CounterClockWiseSideOrientation = 1, XX.ImageProcessingDirtyFlag = 64, XX.TextureDirtyFlag = 1, XX.LightDirtyFlag = 2, XX.FresnelDirtyFlag = 4, XX.AttributesDirtyFlag = 8, XX.MiscDirtyFlag = 16, XX.PrePassDirtyFlag = 32, XX.AllDirtyFlag = 127, XX.MATERIAL_OPAQUE = 0, XX.MATERIAL_ALPHATEST = 1, XX.MATERIAL_ALPHABLEND = 2, XX.MATERIAL_ALPHATESTANDBLEND = 3, XX.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, XX.MATERIAL_NORMALBLENDMETHOD_RNM = 1, XX.LIGHTFALLOFF_PHYSICAL = 0, XX.LIGHTFALLOFF_GLTF = 1, XX.LIGHTFALLOFF_STANDARD = 2, XX.OnEventObservable = new AX.d, XX.ForceVertexOutputInvariant = !1, XX._AllDirtyCallBack = XX => XX.markAllAsDirty(), XX._ImageProcessingDirtyCallBack = XX => XX.markAsImageProcessingDirty(), XX._TextureDirtyCallBack = XX => XX.markAsTexturesDirty(), XX._FresnelDirtyCallBack = XX => XX.markAsFresnelDirty(), XX._MiscDirtyCallBack = XX => XX.markAsMiscDirty(), XX._PrePassDirtyCallBack = XX => XX.markAsPrePassDirty(), XX._LightsDirtyCallBack = XX => XX.markAsLightDirty(), XX._AttributeDirtyCallBack = XX => XX.markAsAttributesDirty(), XX._FresnelAndMiscDirtyCallBack = RX => {
        XX._FresnelDirtyCallBack(RX), XX._MiscDirtyCallBack(RX)
      }, XX._TextureAndMiscDirtyCallBack = RX => {
        XX._TextureDirtyCallBack(RX), XX._MiscDirtyCallBack(RX)
      }, XX._DirtyCallbackArray = [], XX._RunDirtyCallBacks = RX => {
        for (const CX of XX._DirtyCallbackArray) CX(RX)
      }, XX
    })();
    Object.getOwnPropertyDescriptor(QX.prototype, "pluginManager") || Object.defineProperty(QX.prototype, "pluginManager", (0, bX.d)("Material", "pluginManager"))
  },
  42308: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX
    });
    var fX = CX(41880);
    class aX {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(XX) {
        this._DiffuseTextureEnabled !== XX && (this._DiffuseTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(XX) {
        this._BaseWeightTextureEnabled !== XX && (this._BaseWeightTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(XX) {
        this._BaseDiffuseRoughnessTextureEnabled !== XX && (this._BaseDiffuseRoughnessTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(XX) {
        this._DetailTextureEnabled !== XX && (this._DetailTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(XX) {
        this._DecalMapEnabled !== XX && (this._DecalMapEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(XX) {
        this._AmbientTextureEnabled !== XX && (this._AmbientTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(XX) {
        this._OpacityTextureEnabled !== XX && (this._OpacityTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(XX) {
        this._ReflectionTextureEnabled !== XX && (this._ReflectionTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(XX) {
        this._EmissiveTextureEnabled !== XX && (this._EmissiveTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(XX) {
        this._SpecularTextureEnabled !== XX && (this._SpecularTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(XX) {
        this._BumpTextureEnabled !== XX && (this._BumpTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(XX) {
        this._LightmapTextureEnabled !== XX && (this._LightmapTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(XX) {
        this._RefractionTextureEnabled !== XX && (this._RefractionTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(XX) {
        this._ColorGradingTextureEnabled !== XX && (this._ColorGradingTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(XX) {
        this._FresnelEnabled !== XX && (this._FresnelEnabled = XX, fX.e.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(XX) {
        this._ClearCoatTextureEnabled !== XX && (this._ClearCoatTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(XX) {
        this._ClearCoatBumpTextureEnabled !== XX && (this._ClearCoatBumpTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(XX) {
        this._ClearCoatTintTextureEnabled !== XX && (this._ClearCoatTintTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(XX) {
        this._SheenTextureEnabled !== XX && (this._SheenTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(XX) {
        this._AnisotropicTextureEnabled !== XX && (this._AnisotropicTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(XX) {
        this._ThicknessTextureEnabled !== XX && (this._ThicknessTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(XX) {
        this._RefractionIntensityTextureEnabled !== XX && (this._RefractionIntensityTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(XX) {
        this._TranslucencyIntensityTextureEnabled !== XX && (this._TranslucencyIntensityTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(XX) {
        this._TranslucencyColorTextureEnabled !== XX && (this._TranslucencyColorTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(XX) {
        this._IridescenceTextureEnabled !== XX && (this._IridescenceTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
      }
    }
    aX._DiffuseTextureEnabled = !0, aX._BaseWeightTextureEnabled = !0, aX._BaseDiffuseRoughnessTextureEnabled = !0, aX._DetailTextureEnabled = !0, aX._DecalMapEnabled = !0, aX._AmbientTextureEnabled = !0, aX._OpacityTextureEnabled = !0, aX._ReflectionTextureEnabled = !0, aX._EmissiveTextureEnabled = !0, aX._SpecularTextureEnabled = !0, aX._BumpTextureEnabled = !0, aX._LightmapTextureEnabled = !0, aX._RefractionTextureEnabled = !0, aX._ColorGradingTextureEnabled = !0, aX._FresnelEnabled = !0, aX._ClearCoatTextureEnabled = !0, aX._ClearCoatBumpTextureEnabled = !0, aX._ClearCoatTintTextureEnabled = !0, aX._SheenTextureEnabled = !0, aX._AnisotropicTextureEnabled = !0, aX._ThicknessTextureEnabled = !0, aX._RefractionIntensityTextureEnabled = !0, aX._TranslucencyIntensityTextureEnabled = !0, aX._TranslucencyColorTextureEnabled = !0, aX._IridescenceTextureEnabled = !0
  },
  42297: (XX, RX, CX) => {
    CX.d(RX, {
      D: () => jX,
      H: () => pX,
      L: () => BX,
      O: () => PX,
      R: () => hX,
      T: () => lX,
      V: () => kX,
      Y: () => xX,
      Z: () => FX,
      bb: () => TX,
      c: () => UX,
      cb: () => MX,
      fb: () => YX,
      g: () => SX,
      j: () => dX,
      jb: () => DX,
      k: () => bX,
      n: () => QX,
      nb: () => IX,
      o: () => JX,
      pb: () => OX,
      r: () => iX,
      s: () => NX,
      sb: () => HX,
      v: () => eX,
      vb: () => sX,
      w: () => uX,
      wb: () => GX,
      z: () => VX
    });
    var fX = CX(40278),
      aX = CX(38574),
      nX = CX(42165),
      AX = CX(42302),
      oX = CX(42308);

    function iX(XX, RX, CX) {
      if (!XX || XX.LOGARITHMICDEPTH || XX.indexOf && XX.indexOf("LOGARITHMICDEPTH") >= 0) {
        const XX = CX.activeCamera;
        1 === XX.mode && fX.e.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), RX.setFloat("logarithmicDepthConstant", 2 / (Math.log(XX.maxZ + 1) / Math.LN2))
      }
    }
    const LX = {
        r: 0,
        g: 0,
        b: 0
      },
      cX = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function dX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      CX && XX.fogEnabled && (!RX || RX.applyFog) && 0 !== XX.fogMode && (CX.setFloat4("vFogInfos", XX.fogMode, XX.fogStart, XX.fogEnd, XX.fogDensity), fX ? (XX.fogColor.toLinearSpaceToRef(LX, XX.gG().useExactSrgbConversions), CX.setColor3("vFogColor", LX)) : CX.setColor3("vFogColor", XX.fogColor))
    }

    function hX(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
      const dX = XX.numMaxInfluencers || XX.numInfluencers;
      return dX <= 0 ? 0 : (RX.push("#define MORPHTARGETS"), XX.hasPositions && RX.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), XX.hasNormals && RX.push("#define MORPHTARGETTEXTURE_HASNORMALS"), XX.hasTangents && RX.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), XX.hasUVs && RX.push("#define MORPHTARGETTEXTURE_HASUVS"), XX.hasUV2s && RX.push("#define MORPHTARGETTEXTURE_HASUV2S"), XX.hasColors && RX.push("#define MORPHTARGETTEXTURE_HASCOLORS"), XX.supportsPositions && aX && RX.push("#define MORPHTARGETS_POSITION"), XX.supportsNormals && nX && RX.push("#define MORPHTARGETS_NORMAL"), XX.supportsTangents && AX && RX.push("#define MORPHTARGETS_TANGENT"), XX.supportsUVs && oX && RX.push("#define MORPHTARGETS_UV"), XX.supportsUV2s && iX && RX.push("#define MORPHTARGETS_UV2"), XX.supportsColors && LX && RX.push("#define MORPHTARGETS_COLOR"), RX.push("#define NUM_MORPH_INFLUENCERS " + dX), XX.isUsingTextureForTargets && RX.push("#define MORPHTARGETS_TEXTURE"), cX.NUM_MORPH_INFLUENCERS = dX, cX.NORMAL = nX, cX.TANGENT = AX, cX.UV = oX, cX.UV2 = iX, cX.COLOR = LX, PX(CX, fX, cX, aX), dX)
    }

    function PX(XX, RX, CX) {
      let nX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const AX = CX.NUM_MORPH_INFLUENCERS;
      if (AX > 0 && aX.b.LastCreatedEngine) {
        const oX = aX.b.LastCreatedEngine.getCaps().maxVertexAttribs,
          iX = RX.morphTargetManager;
        if (iX?.isUsingTextureForTargets) return;
        const LX = iX && iX.supportsPositions && nX,
          cX = iX && iX.supportsNormals && CX.NORMAL,
          dX = iX && iX.supportsTangents && CX.TANGENT,
          hX = iX && iX.supportsUVs && CX.UV1,
          PX = iX && iX.supportsUV2s && CX.UV2,
          GX = iX && iX.supportsColors && CX.VERTEXCOLOR;
        for (let CX = 0; CX < AX; CX++) LX && XX.push("position" + CX), cX && XX.push("normal" + CX), dX && XX.push("tangent" + CX), hX && XX.push("uv_" + CX), PX && XX.push("uv2_" + CX), GX && XX.push("color" + CX), XX.length > oX && fX.e.Error("Cannot add more vertex attributes for mesh " + RX.name)
      }
    }

    function GX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      XX.push("world0"), XX.push("world1"), XX.push("world2"), XX.push("world3"), RX && (XX.push("previousWorld0"), XX.push("previousWorld1"), XX.push("previousWorld2"), XX.push("previousWorld3"))
    }

    function NX(XX, RX) {
      const CX = XX.morphTargetManager;
      XX && CX && RX.setFloatArray("morphTargetInfluences", CX.influences)
    }

    function eX(XX, RX) {
      RX.bindToEffect(XX, "Scene")
    }

    function bX(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        iX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        LX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        cX = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        dX = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        hX = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (XX.texturesEnabled && aX && oX.d.ReflectionTextureEnabled) {
        if (CX.I9("reflectionMatrix", aX.getReflectionTextureMatrix()), CX.updateFloat2("vReflectionInfos", aX.level * XX.iblIntensity, hX), iX && aX.boundingBoxSize) {
          const XX = aX;
          CX.updateVector3("vReflectionPosition", XX.boundingBoxPosition), CX.updateVector3("vReflectionSize", XX.boundingBoxSize)
        }
        if (nX) {
          const XX = aX.getSize().width;
          CX.updateFloat2("vReflectionFilteringInfo", XX, Math.log2(XX))
        }
        if (cX && !RX.USEIRRADIANCEMAP) {
          const XX = aX.sphericalPolynomial;
          if (RX.USESPHERICALFROMREFLECTIONMAP && XX)
            if (RX.SPHERICAL_HARMONICS) {
              const RX = XX.preScaledHarmonics;
              CX.updateVector3("vSphericalL00", RX.l00), CX.updateVector3("vSphericalL1_1", RX.l1_1), CX.updateVector3("vSphericalL10", RX.l10), CX.updateVector3("vSphericalL11", RX.l11), CX.updateVector3("vSphericalL2_2", RX.l2_2), CX.updateVector3("vSphericalL2_1", RX.l2_1), CX.updateVector3("vSphericalL20", RX.l20), CX.updateVector3("vSphericalL21", RX.l21), CX.updateVector3("vSphericalL22", RX.l22)
            } else CX.updateFloat3("vSphericalX", XX.x.x, XX.x.y, XX.x.z), CX.updateFloat3("vSphericalY", XX.y.x, XX.y.y, XX.y.z), CX.updateFloat3("vSphericalZ", XX.z.x, XX.z.y, XX.z.z), CX.updateFloat3("vSphericalXX_ZZ", XX.xx.x - XX.zz.x, XX.xx.y - XX.zz.y, XX.xx.z - XX.zz.z), CX.updateFloat3("vSphericalYY_ZZ", XX.yy.x - XX.zz.x, XX.yy.y - XX.zz.y, XX.yy.z - XX.zz.z), CX.updateFloat3("vSphericalZZ", XX.zz.x, XX.zz.y, XX.zz.z), CX.updateFloat3("vSphericalXY", XX.xy.x, XX.xy.y, XX.xy.z), CX.updateFloat3("vSphericalYZ", XX.yz.x, XX.yz.y, XX.yz.z), CX.updateFloat3("vSphericalZX", XX.zx.x, XX.zx.y, XX.zx.z)
        } else LX && RX.USEIRRADIANCEMAP && RX.USE_IRRADIANCE_DOMINANT_DIRECTION && aX.irradianceTexture && CX.updateVector3("vReflectionDominantDirection", aX.irradianceTexture._dominantDirection);
        AX && CX.updateFloat3("vReflectionMicrosurfaceInfos", aX.getSize().width, aX.lodGenerationScale, aX.lodGenerationOffset)
      }
      dX && CX.updateColor3("vReflectionColor", fX)
    }

    function QX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (fX && oX.d.ReflectionTextureEnabled) {
        RX.LODBASEDMICROSFURACE ? CX.setTexture("reflectionSampler", fX) : (CX.setTexture("reflectionSampler", fX._lodTextureMid || fX), CX.setTexture("reflectionSamplerLow", fX._lodTextureLow || fX), CX.setTexture("reflectionSamplerHigh", fX._lodTextureHigh || fX)), RX.USEIRRADIANCEMAP && CX.setTexture("irradianceSampler", fX.irradianceTexture);
        const nX = XX.iblCdfGenerator;
        aX && nX && CX.setTexture("icdfSampler", nX.getIcdfTexture())
      }
    }

    function TX(XX, RX, CX) {
      RX._needUVs = !0, RX[CX] = !0, XX.optimizeUVAllocation && XX.getTextureMatrix().isIdentityAs3x2() ? (RX[CX + "DIRECTUV"] = XX.coordinatesIndex + 1, RX["MAINUV" + (XX.coordinatesIndex + 1)] = !0) : RX[CX + "DIRECTUV"] = 0
    }

    function uX(XX, RX, CX) {
      const fX = XX.getTextureMatrix();
      RX.I9(CX + "Matrix", fX)
    }

    function jX(XX, RX, CX) {
      CX.BAKED_VERTEX_ANIMATION_TEXTURE && CX.INSTANCES && XX.push("bakedVertexAnimationSettingsInstanced")
    }

    function SX(XX, RX, CX) {
      var fX;
      if (RX && XX && (XX.computeBonesUsingShaders && RX._bonesComputationForcedToCPU && (XX.computeBonesUsingShaders = !1), XX.useBones && XX.computeBonesUsingShaders && XX.skeleton)) {
        const aX = XX.skeleton;
        if (aX.isUsingTextureForMatrices && RX.getUniformIndex("boneTextureInfo") > -1) {
          const CX = aX.getTransformMatrixTexture(XX);
          RX.setTexture("boneSampler", CX), RX.setFloat2("boneTextureInfo", aX._textureWidth, aX._textureHeight)
        } else {
          const nX = aX.getTransformMatrices(XX);
          nX && (RX.setMatrices("mBones", nX), CX && XX.Bx().prePassRenderer && XX.Bx().prePassRenderer.getIndex(2) && (CX.previousBones[XX.uniqueId] || (CX.previousBones[XX.uniqueId] = nX.slice()), RX.setMatrices("mPreviousBones", CX.previousBones[XX.uniqueId]), fX = nX, CX.previousBones[XX.uniqueId].set(fX)))
        }
      }
    }

    function zX(XX, RX, CX, fX, aX) {
      let nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      XX._bindLight(RX, CX, fX, aX, nX)
    }
    const WX = 4,
      ZX = new WeakMap;

    function JX(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const nX = Math.min(RX.lightSources.length, aX);
      for (let AX = 0; AX < nX; AX++) {
        zX(RX.lightSources[AX], AX, XX, CX, "boolean" === typeof fX ? fX : fX.SPECULARTERM, RX.receiveShadows)
      }
    }

    function pX(XX, RX, CX, fX) {
      CX.NUM_BONE_INFLUENCERS > 0 && (fX.addCPUSkinningFallback(0, RX), XX.push("matricesIndices"), XX.push("matricesWeights"), CX.NUM_BONE_INFLUENCERS > 4 && (XX.push("matricesIndicesExtra"), XX.push("matricesWeightsExtra")))
    }

    function BX(XX, RX) {
      (RX.INSTANCES || RX.THIN_INSTANCES) && GX(XX, !!RX.PREPASS_VELOCITY), RX.INSTANCESCOLOR && XX.push("instanceColor")
    }

    function VX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aX = 0;
      for (let nX = 0; nX < CX && XX["LIGHT" + nX]; nX++) nX > 0 && (aX = fX + nX, RX.addFallback(aX, "LIGHT" + nX)), XX.SHADOWS || (XX["SHADOW" + nX] && RX.addFallback(fX, "SHADOW" + nX), XX["SHADOWPCF" + nX] && RX.addFallback(fX, "SHADOWPCF" + nX), XX["SHADOWPCSS" + nX] && RX.addFallback(fX, "SHADOWPCSS" + nX), XX["SHADOWPOISSON" + nX] && RX.addFallback(fX, "SHADOWPOISSON" + nX), XX["SHADOWESM" + nX] && RX.addFallback(fX, "SHADOWESM" + nX), XX["SHADOWCLOSEESM" + nX] && RX.addFallback(fX, "SHADOWCLOSEESM" + nX));
      return aX
    }

    function MX(XX, RX, CX, fX, aX, nX, AX) {
      let oX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        iX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        LX = arguments.length > 9 ? arguments[9] : void 0,
        cX = arguments.length > 10 ? arguments[10] : void 0;
      if (AX._areMiscDirty) {
        AX.LOGARITHMICDEPTH = CX, AX.POINTSIZE = fX, AX.FOG = aX && function(XX, RX) {
          return RX.fogEnabled && XX.applyFog && 0 !== RX.fogMode
        }(XX, RX), AX.NONUNIFORMSCALING = XX.nonUniformScaling, AX.ALPHATEST = nX, AX.DECAL_AFTER_DETAIL = oX, AX.USE_VERTEX_PULLING = iX, AX.RIGHT_HANDED = RX.useRightHandedSystem;
        const dX = iX ? LX?.geometry?.getIndexBuffer() : null,
          hX = !!LX && LX.isUnIndexed;
        AX.VERTEX_PULLING_USE_INDEX_BUFFER = !!dX && !hX, AX.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!dX || hX) && dX.is32Bits, AX.VERTEXOUTPUT_INVARIANT = !!cX
      }
    }

    function UX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!XX.lightsEnabled || fX) return !0;
      const aX = RX.lightSources,
        nX = Math.min(aX.length, CX);
      for (let AX = 0; AX < nX; AX++)
        if (!aX[AX].areLightTexturesReady()) return !1;
      return !0
    }

    function FX(XX, RX, CX, aX) {
      let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        AX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!CX._areLightsDirty) return CX._needNormals;
      const oX = nX;
      nX = function(XX, RX) {
        const CX = XX.gG().getCaps().maxUniformBuffersPerShaderStage;
        if (null == CX) return RX;
        const fX = Math.max(CX - WX, 1);
        return Math.min(RX, fX)
      }(XX, nX);
      let iX = 0;
      const LX = {
        needNormals: CX._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (XX.lightsEnabled && !AX) {
        RX.lightSources.length > nX && nX < oX && function(XX, RX, CX, aX) {
          let nX = ZX.get(XX);
          nX || (nX = new Set, ZX.set(XX, nX)), nX.has(aX) || (nX.add(aX), fX.e.Warn(`maxSimultaneousLights is ${RX} but this engine supports at most ${CX} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${aX} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${aX+WX} uniform buffers, over the device limit of ${XX.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${CX}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${CX} or less to silence this warning.`))
        }(XX.gG(), oX, nX, Math.min(RX.lightSources.length, oX));
        for (const fX of RX.lightSources)
          if (yX(XX, RX, fX, iX, CX, aX, LX), iX++, iX === nX) break
      }
      CX.SPECULARTERM = LX.specularEnabled, CX.SHADOWS = LX.shadowEnabled;
      const cX = Math.max(nX, CX.MAXLIGHTCOUNT || 0);
      for (let fX = iX; fX < cX; fX++) void 0 !== CX["LIGHT" + fX] && (CX["LIGHT" + fX] = !1, CX["HEMILIGHT" + fX] = !1, CX["POINTLIGHT" + fX] = !1, CX["DIRLIGHT" + fX] = !1, CX["SPOTLIGHT" + fX] = !1, CX["AREALIGHT" + fX] = !1, CX["CLUSTLIGHT" + fX] = !1, CX["SHADOW" + fX] = !1, CX["SHADOWCSM" + fX] = !1, CX["SHADOWCSMDEBUG" + fX] = !1, CX["SHADOWCSMNUM_CASCADES" + fX] = !1, CX["SHADOWCSMUSESHADOWMAXZ" + fX] = !1, CX["SHADOWCSMNOBLEND" + fX] = !1, CX["SHADOWCSM_RIGHTHANDED" + fX] = !1, CX["SHADOWPCF" + fX] = !1, CX["SHADOWPCSS" + fX] = !1, CX["SHADOWPOISSON" + fX] = !1, CX["SHADOWESM" + fX] = !1, CX["SHADOWCLOSEESM" + fX] = !1, CX["SHADOWCUBE" + fX] = !1, CX["SHADOWLOWQUALITY" + fX] = !1, CX["SHADOWMEDIUMQUALITY" + fX] = !1);
      CX.LIGHTCOUNT = iX, CX.MAXLIGHTCOUNT = nX;
      const dX = XX.gG().getCaps();
      return void 0 === CX.SHADOWFLOAT && (LX.needRebuild = !0), CX.SHADOWFLOAT = LX.shadowEnabled && (dX.textureFloatRender && dX.textureFloatLinearFiltering || dX.textureHalfFloatRender && dX.textureHalfFloatLinearFiltering), CX.LIGHTMAPEXCLUDED = LX.lightmapMode, LX.needRebuild && CX.rebuild(), LX.needNormals
    }

    function xX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (RX && oX.d.ReflectionTextureEnabled) {
        if (!RX.isReadyOrNotBlocking()) return !1;
        CX._needNormals = !0, CX.REFLECTION = !0, CX.GAMMAREFLECTION = RX.gammaSpace, CX.RGBDREFLECTION = RX.isRGBD, CX.LODINREFLECTIONALPHA = RX.lodLevelInAlpha, CX.LINEARSPECULARREFLECTION = RX.linearSpecularLOD, CX.USEIRRADIANCEMAP = !1, CX.LODBASEDMICROSFURACE = XX.gG().getCaps().textureLOD;
        const AX = XX.gG();
        switch (fX && aX > 0 ? (CX.NUM_SAMPLES = "" + aX, AX._features.needTypeSuffixInShaderConstants && (CX.NUM_SAMPLES = CX.NUM_SAMPLES + "u"), CX.REALTIME_FILTERING = !0, XX.iblCdfGenerator && (CX.IBL_CDF_FILTERING = !0)) : CX.REALTIME_FILTERING = !1, CX.INVERTCUBICMAP = 6 === RX.coordinatesMode, CX.REFLECTIONMAP_3D = RX.isCube, CX.REFLECTIONMAP_OPPOSITEZ = CX.REFLECTIONMAP_3D && XX.useRightHandedSystem ? !RX.invertZ : RX.invertZ, CX.REFLECTIONMAP_CUBIC = !1, CX.REFLECTIONMAP_EXPLICIT = !1, CX.REFLECTIONMAP_PLANAR = !1, CX.REFLECTIONMAP_PROJECTION = !1, CX.REFLECTIONMAP_SKYBOX = !1, CX.REFLECTIONMAP_SPHERICAL = !1, CX.REFLECTIONMAP_EQUIRECTANGULAR = !1, CX.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, CX.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, RX.coordinatesMode) {
          case 0:
            CX.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            CX.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            CX.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            CX.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            CX.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            CX.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            CX.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            CX.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            CX.REFLECTIONMAP_CUBIC = !0, CX.USE_LOCAL_REFLECTIONMAP_CUBIC = !!RX.boundingBoxSize
        }
        5 !== RX.coordinatesMode && (RX.irradianceTexture ? (CX.USEIRRADIANCEMAP = !0, CX.USESPHERICALFROMREFLECTIONMAP = !1, CX.USESPHERICALINVERTEX = !1, RX.irradianceTexture._dominantDirection ? CX.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : CX.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : RX.isCube && (CX.USESPHERICALFROMREFLECTIONMAP = !0, CX.USEIRRADIANCEMAP = !1, CX.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, CX.USESPHERICALINVERTEX = nX))
      } else CX.REFLECTION = !1, CX.REFLECTIONMAP_3D = !1, CX.REFLECTIONMAP_SPHERICAL = !1, CX.REFLECTIONMAP_PLANAR = !1, CX.REFLECTIONMAP_CUBIC = !1, CX.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, CX.REFLECTIONMAP_PROJECTION = !1, CX.REFLECTIONMAP_SKYBOX = !1, CX.REFLECTIONMAP_EXPLICIT = !1, CX.REFLECTIONMAP_EQUIRECTANGULAR = !1, CX.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, CX.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, CX.INVERTCUBICMAP = !1, CX.USESPHERICALFROMREFLECTIONMAP = !1, CX.USEIRRADIANCEMAP = !1, CX.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, CX.USESPHERICALINVERTEX = !1, CX.REFLECTIONMAP_OPPOSITEZ = !1, CX.LODINREFLECTIONALPHA = !1, CX.GAMMAREFLECTION = !1, CX.RGBDREFLECTION = !1, CX.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function yX(XX, RX, CX, fX, aX, AX, oX) {
      switch (oX.needNormals = !0, void 0 === aX["LIGHT" + fX] && (oX.needRebuild = !0), aX["LIGHT" + fX] = !0, aX["SPOTLIGHT" + fX] = !1, aX["HEMILIGHT" + fX] = !1, aX["POINTLIGHT" + fX] = !1, aX["DIRLIGHT" + fX] = !1, aX["AREALIGHT" + fX] = !1, aX["CLUSTLIGHT" + fX] = !1, CX.prepareLightSpecificDefines(aX, fX), aX["LIGHT_FALLOFF_PHYSICAL" + fX] = !1, aX["LIGHT_FALLOFF_GLTF" + fX] = !1, aX["LIGHT_FALLOFF_STANDARD" + fX] = !1, CX.falloffType) {
        case nX.d.FALLOFF_GLTF:
          aX["LIGHT_FALLOFF_GLTF" + fX] = !0;
          break;
        case nX.d.FALLOFF_PHYSICAL:
          aX["LIGHT_FALLOFF_PHYSICAL" + fX] = !0;
          break;
        case nX.d.FALLOFF_STANDARD:
          aX["LIGHT_FALLOFF_STANDARD" + fX] = !0
      }
      if (AX && !CX.specular.equalsFloats(0, 0, 0) && (oX.specularEnabled = !0), aX["SHADOW" + fX] = !1, aX["SHADOWCSM" + fX] = !1, aX["SHADOWCSMDEBUG" + fX] = !1, aX["SHADOWCSMNUM_CASCADES" + fX] = !1, aX["SHADOWCSMUSESHADOWMAXZ" + fX] = !1, aX["SHADOWCSMNOBLEND" + fX] = !1, aX["SHADOWCSM_RIGHTHANDED" + fX] = !1, aX["SHADOWPCF" + fX] = !1, aX["SHADOWPCSS" + fX] = !1, aX["SHADOWPOISSON" + fX] = !1, aX["SHADOWESM" + fX] = !1, aX["SHADOWCLOSEESM" + fX] = !1, aX["SHADOWCUBE" + fX] = !1, aX["SHADOWLOWQUALITY" + fX] = !1, aX["SHADOWMEDIUMQUALITY" + fX] = !1, RX && RX.receiveShadows && XX.shadowsEnabled && CX.shadowEnabled) {
        const RX = CX.getShadowGenerator(XX.activeCamera) ?? CX.getShadowGenerator();
        if (RX) {
          const XX = RX.getShadowMap();
          XX && XX.renderList && XX.renderList.length > 0 && (oX.shadowEnabled = !0, RX.prepareDefines(aX, fX))
        }
      }
      CX.lightmapMode != nX.d.LIGHTMAP_DEFAULT ? (oX.lightmapMode = !0, aX["LIGHTMAPEXCLUDED" + fX] = !0, aX["LIGHTMAPNOSPECULAR" + fX] = CX.lightmapMode == nX.d.LIGHTMAP_SHADOWSONLY) : (aX["LIGHTMAPEXCLUDED" + fX] = !1, aX["LIGHTMAPNOSPECULAR" + fX] = !1)
    }

    function kX(XX, RX, CX, fX, aX) {
      let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        oX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        iX = function(XX, RX) {
          let CX = !1;
          if (XX.activeCamera) {
            const fX = RX.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              aX = RX.CAMERA_PERSPECTIVE ? 1 : 0,
              nX = 1 === XX.activeCamera.mode ? 1 : 0,
              AX = 0 === XX.activeCamera.mode ? 1 : 0;
            (fX ^ nX || aX ^ AX) && (RX.CAMERA_ORTHOGRAPHIC = 1 === nX, RX.CAMERA_PERSPECTIVE = 1 === AX, CX = !0)
          }
          return CX
        }(XX, fX);
      !1 !== nX && (iX = (0, AX.g)(CX, XX, fX)), fX.DEPTHPREPASS !== !RX.getColorWrite() && (fX.DEPTHPREPASS = !fX.DEPTHPREPASS, iX = !0), fX.INSTANCES !== aX && (fX.INSTANCES = aX, iX = !0), fX.THIN_INSTANCES !== oX && (fX.THIN_INSTANCES = oX, iX = !0), iX && fX.markAsUnprocessed()
    }
    const mX = 40,
      vX = 64,
      KX = new WeakMap,
      qX = new WeakSet;

    function lX(XX, RX, CX, aX) {
      let nX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        AX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        oX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!RX._areAttributesDirty && RX._needNormals === RX._normals && RX._needUVs === RX._uvs) return !1;
      RX._normals = RX._needNormals, RX._uvs = RX._needUVs, RX.NORMAL = RX._needNormals && XX.isVerticesDataPresent("normal"), RX._needNormals && XX.isVerticesDataPresent("tangent") && (RX.TANGENT = !0);
      for (let fX = 1; fX <= 6; ++fX) RX["UV" + fX] = !!RX._needUVs && XX.isVerticesDataPresent(`uv${1===fX?"":fX}`);
      if (CX) {
        const CX = XX.useVertexColors && XX.isVerticesDataPresent("color");
        RX.VERTEXCOLOR = CX, RX.VERTEXALPHA = XX.hasVertexAlpha && CX && AX
      }
      return XX.isVerticesDataPresent("instanceColor") && (XX.HaX || XX.hasThinInstances) && (RX.INSTANCESCOLOR = !0), aX && function(XX, RX) {
        if (XX.useBones && XX.computeBonesUsingShaders && XX.skeleton) {
          RX.NUM_BONE_INFLUENCERS = XX.numBoneInfluencers;
          const CX = void 0 !== RX.BONETEXTURE;
          if (XX.skeleton.isUsingTextureForMatrices && CX) RX.BONETEXTURE = !0;
          else {
            RX.BonesPerMesh = XX.skeleton.bones.length + 1, RX.BONETEXTURE = !CX && void 0;
            const aX = XX.Bx(),
              nX = aX.prePassRenderer;
            if (nX && nX.enabled) {
              const CX = -1 === nX.excludedSkinnedMesh.indexOf(XX);
              RX.BONES_VELOCITY_ENABLED = CX
            }
            const AX = !0 === RX.MULTIVIEW,
              oX = 2 * RX.BonesPerMesh + (AX ? 1 : 0);
            if (KX.get(XX.skeleton) !== oX) {
              KX.set(XX.skeleton, oX);
              const CX = aX.gG().getCaps().maxVertexUniformVectors;
              if (CX && !qX.has(XX.skeleton)) {
                const aX = 4 * RX.BonesPerMesh,
                  nX = AX ? vX : mX,
                  oX = Math.max(CX - nX, 0);
                (aX > oX || AX && 3 * aX > CX) && (qX.add(XX.skeleton), fX.e.Warn(`Skeleton "${XX.skeleton.name}": ${XX.skeleton.bones.length} bones stored as vertex uniforms use ${aX} of ~${oX} usable uniform vectors${AX?" (multiview)":""} on a device reporting ${CX}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else RX.NUM_BONE_INFLUENCERS = 0, RX.BonesPerMesh = 0, void 0 !== RX.BONETEXTURE && (RX.BONETEXTURE = !1)
      }(XX, RX), nX && function(XX, RX) {
        const CX = XX.morphTargetManager;
        CX ? (RX.MORPHTARGETS_UV = CX.supportsUVs && RX.UV1, RX.MORPHTARGETS_UV2 = CX.supportsUV2s && RX.UV2, RX.MORPHTARGETS_TANGENT = CX.supportsTangents && RX.TANGENT, RX.MORPHTARGETS_NORMAL = CX.supportsNormals && RX.NORMAL, RX.MORPHTARGETS_POSITION = CX.supportsPositions, RX.MORPHTARGETS_COLOR = CX.supportsColors, RX.MORPHTARGETTEXTURE_HASUVS = CX.hasUVs, RX.MORPHTARGETTEXTURE_HASUV2S = CX.hasUV2s, RX.MORPHTARGETTEXTURE_HASTANGENTS = CX.hasTangents, RX.MORPHTARGETTEXTURE_HASNORMALS = CX.hasNormals, RX.MORPHTARGETTEXTURE_HASPOSITIONS = CX.hasPositions, RX.MORPHTARGETTEXTURE_HASCOLORS = CX.hasColors, RX.NUM_MORPH_INFLUENCERS = CX.numMaxInfluencers || CX.numInfluencers, RX.MORPHTARGETS = RX.NUM_MORPH_INFLUENCERS > 0, RX.MORPHTARGETS_TEXTURE = CX.isUsingTextureForTargets) : (RX.MORPHTARGETS_UV = !1, RX.MORPHTARGETS_UV2 = !1, RX.MORPHTARGETS_TANGENT = !1, RX.MORPHTARGETS_NORMAL = !1, RX.MORPHTARGETS_POSITION = !1, RX.MORPHTARGETS_COLOR = !1, RX.MORPHTARGETTEXTURE_HASUVS = !1, RX.MORPHTARGETTEXTURE_HASUV2S = !1, RX.MORPHTARGETTEXTURE_HASTANGENTS = !1, RX.MORPHTARGETTEXTURE_HASNORMALS = !1, RX.MORPHTARGETTEXTURE_HASPOSITIONS = !1, RX.MORPHTARGETTEXTURE_HAS_COLORS = !1, RX.MORPHTARGETS = !1, RX.NUM_MORPH_INFLUENCERS = 0)
      }(XX, RX), oX && function(XX, RX) {
        const CX = XX.bakedVertexAnimationManager;
        RX.BAKED_VERTEX_ANIMATION_TEXTURE = !(!CX || !CX.isEnabled)
      }(XX, RX), !0
    }

    function YX(XX, RX) {
      if (XX.activeCamera) {
        const CX = RX.MULTIVIEW;
        RX.MULTIVIEW = null !== XX.activeCamera.outputRenderTarget && XX.activeCamera.outputRenderTarget.getViewCount() > 1, RX.MULTIVIEW != CX && RX.markAsUnprocessed()
      }
    }

    function DX(XX, RX, CX) {
      const fX = RX.ORDER_INDEPENDENT_TRANSPARENCY,
        aX = RX.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      RX.ORDER_INDEPENDENT_TRANSPARENCY = XX.useOrderIndependentTransparency && CX, RX.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !XX.gG().getCaps().textureFloatLinearFiltering, fX === RX.ORDER_INDEPENDENT_TRANSPARENCY && aX === RX.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || RX.markAsUnprocessed()
    }

    function IX(XX, RX, CX) {
      const fX = RX.PREPASS;
      if (!RX._arePrePassDirty) return;
      const aX = [{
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
      if (XX.prePassRenderer && XX.prePassRenderer.enabled && CX) {
        RX.PREPASS = !0, RX.SCENE_MRT_COUNT = XX.prePassRenderer.mrtCount, RX.PREPASS_NORMAL_WORLDSPACE = XX.prePassRenderer.generateNormalsInWorldSpace, RX.PREPASS_COLOR = !0, RX.PREPASS_COLOR_INDEX = 0;
        for (let CX = 0; CX < aX.length; CX++) {
          const fX = XX.prePassRenderer.getIndex(aX[CX].type); - 1 !== fX ? (RX[aX[CX].define] = !0, RX[aX[CX].index] = fX) : RX[aX[CX].define] = !1
        }
      } else {
        RX.PREPASS = !1;
        for (let XX = 0; XX < aX.length; XX++) RX[aX[XX].define] = !1
      }
      RX.PREPASS != fX && (RX.markAsUnprocessed(), RX.markAsImageProcessingDirty())
    }

    function wX(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        oX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        iX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        LX = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      aX && aX.push("Light" + XX), nX || (RX.push("vLightData" + XX, "vLightDiffuse" + XX, "vLightSpecular" + XX, "vLightDirection" + XX, "vLightWidth" + XX, "vLightHeight" + XX, "vLightFalloff" + XX, "vLightGround" + XX, "vSliceData" + XX, "vSliceRanges" + XX, "lightMatrix" + XX, "shadowsInfo" + XX, "depthValues" + XX), CX.push("shadowTexture" + XX), CX.push("depthTexture" + XX), RX.push("viewFrustumZ" + XX, "cascadeBlendFactor" + XX, "lightSizeUVCorrection" + XX, "depthCorrection" + XX, "penumbraDarkness" + XX, "frustumLengths" + XX), fX && (CX.push("projectionLightTexture" + XX), RX.push("textureProjectionMatrix" + XX)), AX && CX.push("iesLightTexture" + XX), iX && CX.push("rectAreaLightEmissionTexture" + XX), oX && (CX.push("lightDataTexture" + XX), LX || CX.push("tileMaskTexture" + XX)))
    }

    function HX(XX, RX, CX) {
      const fX = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      CX && fX.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), XX.push(...fX);
      RX.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function sX(XX, RX, CX) {
      let fX, aX, nX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        AX = null;
      if (XX.uniformsNames) {
        const oX = XX;
        fX = oX.uniformsNames, aX = oX.uniformBuffersNames, RX = oX.samplers, CX = oX.defines, nX = oX.maxSimultaneousLights || 0, AX = oX.shaderLanguage ?? null
      } else fX = XX, RX || (RX = []);
      for (let oX = 0; oX < nX && CX["LIGHT" + oX]; oX++) wX(oX, fX, RX, CX["PROJECTEDLIGHTTEXTURE" + oX], aX, !1, CX["IESLIGHTTEXTURE" + oX], CX["CLUSTLIGHT" + oX], CX["RECTAREALIGHTEMISSIONTEXTURE" + oX], 1 === AX);
      CX.NUM_MORPH_INFLUENCERS && (fX.push("morphTargetInfluences"), fX.push("morphTargetCount")), CX.BAKED_VERTEX_ANIMATION_TEXTURE && (fX.push("bakedVertexAnimationSettings"), fX.push("bakedVertexAnimationTextureSizeInverted"), fX.push("bakedVertexAnimationTime"), RX.push("bakedVertexAnimationTexture"))
    }

    function OX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      XX.addUniform("vReflectionInfos", 2), XX.addUniform("reflectionMatrix", 16), RX && XX.addUniform("vReflectionMicrosurfaceInfos", 3), CX && (XX.addUniform("vReflectionPosition", 3), XX.addUniform("vReflectionSize", 3)), fX && (XX.addUniform("vReflectionFilteringInfo", 2), XX.addUniform("vReflectionDominantDirection", 3)), nX && XX.addUniform("vReflectionColor", 3), aX && (XX.addUniform("vSphericalL00", 3), XX.addUniform("vSphericalL1_1", 3), XX.addUniform("vSphericalL10", 3), XX.addUniform("vSphericalL11", 3), XX.addUniform("vSphericalL2_2", 3), XX.addUniform("vSphericalL2_1", 3), XX.addUniform("vSphericalL20", 3), XX.addUniform("vSphericalL21", 3), XX.addUniform("vSphericalL22", 3), XX.addUniform("vSphericalX", 3), XX.addUniform("vSphericalY", 3), XX.addUniform("vSphericalZ", 3), XX.addUniform("vSphericalXX_ZZ", 3), XX.addUniform("vSphericalYY_ZZ", 3), XX.addUniform("vSphericalZZ", 3), XX.addUniform("vSphericalXY", 3), XX.addUniform("vSphericalYZ", 3), XX.addUniform("vSphericalZX", 3))
    }
  },
  42316: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(38547),
      aX = CX(42258);
    class nX extends aX.e {
      constructor(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(XX, RX, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new fX.b, this._storeEffectOnSubMeshes = CX
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(XX, RX) {
        return !!XX && (!this._storeEffectOnSubMeshes || (!XX.yJ || 0 === XX.yJ.length || this.isReadyForSubMesh(XX, XX.yJ[0], RX)))
      }
      _isReadyForSubMesh(XX) {
        const RX = XX.materialDefines;
        return !(this.checkReadyOnEveryCall || !XX.effect || !RX || RX._renderId !== this.Bx().getRenderId())
      }
      bindOnlyWorldMatrix(XX) {
        this._activeEffect.setMatrix("world", XX)
      }
      bindOnlyNormalMatrix(XX) {
        this._activeEffect.setMatrix("normalMatrix", XX)
      }
      bind(XX, RX) {
        RX && this.bindForSubMesh(XX, RX, RX.yJ[0])
      }
      _afterBind(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(XX, RX, CX), this.Bx()._cachedEffect = RX, CX ? CX._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return CX._drawWrapper._forceRebindOnNextCall || XX.isCachedMaterialInvalid(this, RX, fX)
      }
      dispose(XX, RX, CX) {
        this._activeEffect = void 0, super.dispose(XX, RX, CX)
      }
    }
  },
  42339: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      h: () => aX
    });
    const fX = new WeakMap;

    function aX(XX) {
      const RX = XX.getVertexBuffers();
      if (!RX) return null;
      let CX = fX.get(XX);
      if (CX) {
        let XX = !1;
        for (const fX in RX)
          if (!CX.has(fX)) {
            XX = !0;
            break
          } if (!XX) return CX
      } else CX = new Map, fX.set(XX, CX);
      for (const fX in RX) {
        const XX = RX[fX];
        if (XX) {
          const RX = XX.byteOffset,
            aX = XX.byteStride,
            nX = XX.type,
            AX = XX.normalized;
          CX.set(fX, {
            offset: RX,
            stride: aX,
            type: nX,
            normalized: AX
          })
        }
      }
      return CX
    }

    function nX(XX, RX) {
      RX.forEach(((RX, CX) => {
        const fX = `vp_${CX}_info`;
        XX.setFloat4(fX, RX.offset, RX.stride, RX.type, RX.normalized ? 1 : 0)
      }))
    }
  },
  42287: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      i: () => iX
    });
    var fX = CX(41969),
      aX = CX(38547),
      nX = CX(41975);
    let AX = (() => {
      var XX;
      let RX, CX, aX = [];
      return XX = class {
        static extractMinAndMaxIndexed(XX, RX, CX, fX, aX, nX) {
          for (let AX = CX; AX < CX + fX; AX++) {
            const CX = 3 * RX[AX],
              fX = XX[CX],
              oX = XX[CX + 1],
              iX = XX[CX + 2];
            aX.minimizeInPlaceFromFloats(fX, oX, iX), nX.maximizeInPlaceFromFloats(fX, oX, iX)
          }
        }
        static extractMinAndMax(XX, RX, CX, fX, aX, nX) {
          for (let AX = RX, oX = RX * fX; AX < RX + CX; AX++, oX += fX) {
            const RX = XX[oX],
              CX = XX[oX + 1],
              fX = XX[oX + 2];
            aX.minimizeInPlaceFromFloats(RX, CX, fX), nX.maximizeInPlaceFromFloats(RX, CX, fX)
          }
        }
      }, (() => {
        const AX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [nX.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], CX = [nX.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, fX.j)(XX, null, RX, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: XX => "extractMinAndMaxIndexed" in XX,
            get: XX => XX.extractMinAndMaxIndexed
          },
          metadata: AX
        }, null, aX), (0, fX.j)(XX, null, CX, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: XX => "extractMinAndMax" in XX,
            get: XX => XX.extractMinAndMax
          },
          metadata: AX
        }, null, aX), AX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AX
        }), (0, fX.k)(XX, aX)
      })(), XX
    })();

    function oX(XX, RX, CX, fX) {
      let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const oX = new aX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        iX = new aX.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return AX.extractMinAndMaxIndexed(XX, RX, CX, fX, oX, iX), nX && (oX.x -= oX.x * nX.x + nX.y, oX.y -= oX.y * nX.x + nX.y, oX.z -= oX.z * nX.x + nX.y, iX.x += iX.x * nX.x + nX.y, iX.y += iX.y * nX.x + nX.y, iX.z += iX.z * nX.x + nX.y), {
        minimum: oX,
        maximum: iX
      }
    }

    function iX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        nX = arguments.length > 4 ? arguments[4] : void 0;
      const oX = new aX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        iX = new aX.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return nX || (nX = 3), AX.extractMinAndMax(XX, RX, CX, nX, oX, iX), fX && (oX.x -= oX.x * fX.x + fX.y, oX.y -= oX.y * fX.x + fX.y, oX.z -= oX.z * fX.x + fX.y, iX.x += iX.x * fX.x + fX.y, iX.y += iX.y * fX.x + fX.y, iX.z += iX.z * fX.x + fX.y), {
        minimum: oX,
        maximum: iX
      }
    }
  },
  42265: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => cX
    });
    var fX, aX = CX(42111),
      nX = CX(42271),
      AX = CX(42279),
      oX = CX(42287),
      iX = CX(42292),
      LX = CX(41861);
    class cX {
      get materialDefines() {
        const XX = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof XX ? null : XX
      }
      set materialDefines(XX) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = XX
      }
      _getDrawWrapper(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        XX = XX ?? this._engine.currentRenderPassId;
        let CX = this._drawWrappers[XX];
        return !CX && RX && (this._drawWrappers[XX] = CX = new iX.c(this._mesh.Bx().gG())), CX
      }
      _removeDrawWrapper(XX) {
        let RX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[XX]?.dispose(RX), this._drawWrappers[XX] = void 0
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
      _setMainDrawWrapperOverride(XX) {
        this._mainDrawWrapperOverride = XX
      }
      setEffect(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const aX = this._drawWrapper;
        aX.setEffect(XX, RX, fX), void 0 !== CX && (aX.materialContext = CX), XX || (aX.defines = null, aX.materialContext = void 0)
      }
      resetDrawCache(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== XX) return void this._removeDrawWrapper(XX, !0, RX);
          for (const XX of this._drawWrappers) XX?.dispose(RX)
        }
        this._drawWrappers = []
      }
      static AddToMesh(XX, RX, CX, fX, aX, nX, AX) {
        return new cX(XX, RX, CX, fX, aX, nX, AX, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(XX, RX, CX, fX, aX, nX, AX) {
        let oX = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          iX = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = XX, this.verticesStart = RX, this.verticesCount = CX, this.indexStart = fX, this.indexCount = aX, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = nX, this._renderingMesh = AX || nX, iX && nX.yJ.push(this), this._engine = this._mesh.Bx().gG(), this.resetDrawCache(), this._trianglePlanes = [], this._id = nX.yJ.length - 1, oX && (this.refreshBoundingInfo(), nX.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      Zk() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.Zk() : this._boundingInfo
      }
      setBoundingInfo(XX) {
        return this._boundingInfo = XX, this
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
        const XX = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return XX || this._renderingMesh
      }
      RN() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const RX = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!RX) return XX && this._mesh.Bx()._hasDefaultMaterial ? this._mesh.Bx().defaultMaterial : null;
        if (this._isMultiMaterial(RX)) {
          const XX = RX.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== XX && (this._currentMaterial = XX, this.resetDrawCache()), XX
        }
        return RX
      }
      _isMultiMaterial(XX) {
        return void 0 !== XX.getSubMaterial
      }
      refreshBoundingInfo() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (XX || (XX = this._renderingMesh.getVerticesData(aX.i.PositionKind)), !XX) return this._boundingInfo = this._mesh.Zk(), this;
        const RX = this._renderingMesh.laX();
        let CX;
        if (0 === this.indexStart && this.indexCount === RX.length) {
          const XX = this._renderingMesh.Zk();
          CX = {
            minimum: XX.minimum.clone(),
            maximum: XX.maximum.clone()
          }
        } else CX = (0, oX.e)(XX, RX, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(CX.minimum, CX.maximum) : this._boundingInfo = new AX.b(CX.minimum, CX.maximum), this
      }
      _checkCollision(XX) {
        return this.Zk()._checkCollision(XX)
      }
      updateBoundingInfo(XX) {
        let RX = this.Zk();
        return RX || (this.refreshBoundingInfo(), RX = this.Zk()), RX && RX.update(XX), this
      }
      isInFrustum(XX) {
        const RX = this.Zk();
        return !!RX && RX.isInFrustum(XX, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(XX) {
        const RX = this.Zk();
        return !!RX && RX.isCompletelyInFrustum(XX)
      }
      render(XX) {
        return this._renderingMesh.render(this, XX, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(XX, RX) {
        if (!this._linesIndexBuffer) {
          const CX = 6 * Math.floor(this.indexCount / 3),
            fX = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(CX) : new Uint16Array(CX);
          let aX = 0;
          if (0 === XX.length)
            for (let XX = this.indexStart; XX < this.indexStart + this.indexCount; XX += 3) fX[aX++] = XX, fX[aX++] = XX + 1, fX[aX++] = XX + 1, fX[aX++] = XX + 2, fX[aX++] = XX + 2, fX[aX++] = XX;
          else
            for (let RX = this.indexStart; RX < this.indexStart + this.indexCount; RX += 3) fX[aX++] = XX[RX], fX[aX++] = XX[RX + 1], fX[aX++] = XX[RX + 1], fX[aX++] = XX[RX + 2], fX[aX++] = XX[RX + 2], fX[aX++] = XX[RX];
          this._linesIndexBuffer = RX.createIndexBuffer(fX), this._linesIndexCount = fX.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(XX) {
        const RX = this.Zk();
        return !!RX && XX.intersectsBox(RX.boundingBox)
      }
      intersects(XX, RX, CX, fX, aX) {
        const nX = this.RN();
        if (!nX) return null;
        let AX = 3,
          oX = !1;
        switch (nX.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            AX = 1, oX = !0
        }
        return 4 === nX.fillMode ? CX.length ? this._intersectLines(XX, RX, CX, this._mesh.intersectionThreshold, fX) : this._intersectUnIndexedLines(XX, RX, CX, this._mesh.intersectionThreshold, fX) : !CX.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(XX, RX, CX, fX, aX) : this._intersectTriangles(XX, RX, CX, AX, oX, fX, aX)
      }
      _intersectLines(XX, RX, CX, fX, aX) {
        let AX = null;
        for (let oX = this.indexStart; oX < this.indexStart + this.indexCount; oX += 2) {
          const iX = RX[CX[oX]],
            LX = RX[CX[oX + 1]],
            cX = XX.intersectionSegment(iX, LX, fX);
          if (!(cX < 0) && ((aX || !AX || cX < AX.distance) && (AX = new nX.d(null, null, cX), AX.faceId = oX / 2, aX))) break
        }
        return AX
      }
      _intersectUnIndexedLines(XX, RX, CX, fX, aX) {
        let AX = null;
        for (let oX = this.verticesStart; oX < this.verticesStart + this.verticesCount; oX += 2) {
          const CX = RX[oX],
            iX = RX[oX + 1],
            LX = XX.intersectionSegment(CX, iX, fX);
          if (!(LX < 0) && ((aX || !AX || LX < AX.distance) && (AX = new nX.d(null, null, LX), AX.faceId = oX / 2, aX))) break
        }
        return AX
      }
      _intersectTriangles(XX, RX, CX, fX, aX, nX, AX) {
        let oX = null,
          iX = -1;
        for (let LX = this.indexStart; LX < this.indexStart + this.indexCount - (3 - fX); LX += fX) {
          iX++;
          const fX = CX[LX],
            cX = CX[LX + 1],
            dX = CX[LX + 2];
          if (aX && 4294967295 === dX) {
            LX += 2;
            continue
          }
          const hX = RX[fX],
            PX = RX[cX],
            GX = RX[dX];
          if (!hX || !PX || !GX) continue;
          if (AX && !AX(hX, PX, GX, XX, fX, cX, dX)) continue;
          const NX = XX.intersectsTriangle(hX, PX, GX);
          if (NX) {
            if (NX.distance < 0) continue;
            if ((nX || !oX || NX.distance < oX.distance) && (oX = NX, oX.faceId = iX, nX)) break
          }
        }
        return oX
      }
      _intersectUnIndexedTriangles(XX, RX, CX, fX, aX) {
        let nX = null;
        for (let AX = this.verticesStart; AX < this.verticesStart + this.verticesCount; AX += 3) {
          const CX = RX[AX],
            oX = RX[AX + 1],
            iX = RX[AX + 2];
          if (aX && !aX(CX, oX, iX, XX, -1, -1, -1)) continue;
          const LX = XX.intersectsTriangle(CX, oX, iX);
          if (LX) {
            if (LX.distance < 0) continue;
            if ((fX || !nX || LX.distance < nX.distance) && (nX = LX, nX.faceId = AX / 3, fX)) break
          }
        }
        return nX
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(XX, RX) {
        const CX = new cX(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, XX, RX, !1);
        if (!this.IsGlobal) {
          const XX = this.Zk();
          if (!XX) return CX;
          CX._boundingInfo = new AX.b(XX.minimum, XX.maximum)
        }
        return CX
      }
      dispose() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.Bx().gG()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const RX = this._mesh.yJ.indexOf(this);
        this._mesh.yJ.splice(RX, 1), this.resetDrawCache(void 0, XX)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(XX, RX, CX, fX, aX) {
        let nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AX = Number.MAX_VALUE,
          oX = -Number.MAX_VALUE;
        const iX = (aX || fX).laX();
        for (let LX = RX; LX < RX + CX; LX++) {
          const XX = iX[LX];
          XX < AX && (AX = XX), XX > oX && (oX = XX)
        }
        return new cX(XX, AX, oX - AX + 1, RX, CX, fX, aX, nX)
      }
    }(fX = cX.prototype).projectToRef ?? (fX.projectToRef = (0, LX.g)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);