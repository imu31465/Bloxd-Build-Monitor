export const id = 324;
export const ids = [324];
export const modules = {
  44073: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      constructor(UU, uU, FU) {
        this.bu = UU, this.bv = uU, this.distance = FU, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  44081: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(40417),
      aU = FU(40401),
      gU = FU(40409);
    class pU {
      constructor(UU, uU, FU) {
        this.vectors = (0, tU.d)(8, aU.p.Zero), this.center = aU.p.Zero(), this.centerWorld = aU.p.Zero(), this.extendSize = aU.p.Zero(), this.extendSizeWorld = aU.p.Zero(), this.directions = (0, tU.d)(3, aU.p.Zero), this.vectorsWorld = (0, tU.d)(8, aU.p.Zero), this.minimumWorld = aU.p.Zero(), this.maximumWorld = aU.p.Zero(), this.minimum = aU.p.Zero(), this.maximum = aU.p.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(UU, uU, FU)
      }
      reConstruct(UU, uU, FU) {
        const tU = UU.x,
          gU = UU.y,
          pU = UU.z,
          nU = uU.x,
          NU = uU.y,
          dU = uU.z,
          AU = this.vectors;
        this.minimum.lFU(tU, gU, pU), this.maximum.lFU(nU, NU, dU), AU[0].lFU(tU, gU, pU), AU[1].lFU(nU, NU, dU), AU[2].lFU(nU, gU, pU), AU[3].lFU(tU, NU, pU), AU[4].lFU(tU, gU, dU), AU[5].lFU(nU, NU, pU), AU[6].lFU(tU, NU, dU), AU[7].lFU(nU, gU, dU), uU.addToRef(UU, this.center).scaleInPlace(.5), uU.subtractToRef(UU, this.extendSize).scaleInPlace(.5), this._worldMatrix = FU || aU.e.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(UU) {
        const uU = pU._TmpVector3,
          FU = this.maximum.subtractToRef(this.minimum, uU[0]),
          tU = FU.length();
        FU.normalizeFromLength(tU);
        const aU = tU * UU,
          gU = FU.scaleInPlace(.5 * aU),
          nU = this.center.subtractToRef(gU, uU[1]),
          NU = this.center.addToRef(gU, uU[2]);
        return this.reConstruct(nU, NU, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(UU) {
        const uU = this.minimumWorld,
          FU = this.maximumWorld,
          tU = this.directions,
          gU = this.vectorsWorld,
          pU = this.vectors;
        if (UU.isIdentity()) {
          uU.XM(this.minimum), FU.XM(this.maximum);
          for (let UU = 0; UU < 8; ++UU) gU[UU].XM(pU[UU]);
          this.extendSizeWorld.XM(this.extendSize), this.centerWorld.XM(this.center)
        } else {
          uU.xFU(Number.MAX_VALUE), FU.xFU(-Number.MAX_VALUE);
          for (let tU = 0; tU < 8; ++tU) {
            const nU = gU[tU];
            aU.p.TransformCoordinatesToRef(pU[tU], UU, nU), uU.minimizeInPlace(nU), FU.maximizeInPlace(nU)
          }
          FU.subtractToRef(uU, this.extendSizeWorld).scaleInPlace(.5), FU.addToRef(uU, this.centerWorld).scaleInPlace(.5)
        }
        aU.p.FromArrayToRef(UU.m, 0, tU[0]), aU.p.FromArrayToRef(UU.m, 4, tU[1]), aU.p.FromArrayToRef(UU.m, 8, tU[2]), this._worldMatrix = UU
      }
      isInFrustum(UU) {
        return pU.IsInFrustum(this.vectorsWorld, UU)
      }
      isCompletelyInFrustum(UU) {
        return pU.IsCompletelyInFrustum(this.vectorsWorld, UU)
      }
      intersectsPoint(UU) {
        const uU = this.minimumWorld,
          FU = this.maximumWorld,
          tU = uU.x,
          aU = uU.y,
          pU = uU.z,
          nU = FU.x,
          NU = FU.y,
          dU = FU.z,
          AU = UU.x,
          oU = UU.y,
          WU = UU.z,
          KU = -gU.d;
        return !(nU - AU < KU || KU > AU - tU) && (!(NU - oU < KU || KU > oU - aU) && !(dU - WU < KU || KU > WU - pU))
      }
      intersectsSphere(UU) {
        return pU.IntersectsSphere(this.minimumWorld, this.maximumWorld, UU.centerWorld, UU.radiusWorld)
      }
      intersectsMinMax(UU, uU) {
        const FU = this.minimumWorld,
          tU = this.maximumWorld,
          aU = FU.x,
          gU = FU.y,
          pU = FU.z,
          nU = tU.x,
          NU = tU.y,
          dU = tU.z,
          AU = UU.x,
          oU = UU.y,
          WU = UU.z,
          KU = uU.x,
          xU = uU.y,
          LU = uU.z;
        return !(nU < AU || aU > KU) && (!(NU < oU || gU > xU) && !(dU < WU || pU > LU))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(UU, uU) {
        return UU.intersectsMinMax(uU.minimumWorld, uU.maximumWorld)
      }
      static IntersectsSphere(UU, uU, FU, tU) {
        const gU = pU._TmpVector3[0];
        aU.p.ClampToRef(FU, UU, uU, gU);
        return aU.p.DistanceSquared(FU, gU) <= tU * tU
      }
      static IsCompletelyInFrustum(UU, uU) {
        for (let FU = 0; FU < 6; ++FU) {
          const tU = uU[FU];
          for (let uU = 0; uU < 8; ++uU)
            if (tU.dotCoordinate(UU[uU]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(UU, uU) {
        for (let FU = 0; FU < 6; ++FU) {
          let tU = !0;
          const aU = uU[FU];
          for (let uU = 0; uU < 8; ++uU)
            if (aU.dotCoordinate(UU[uU]) >= 0) {
              tU = !1;
              break
            } if (tU) return !1
        }
        return !0
      }
    }
    pU._TmpVector3 = (0, tU.d)(3, aU.p.Zero)
  },
  44078: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => oU
    });
    var tU = FU(40417),
      aU = FU(40401),
      gU = FU(44081);
    class pU {
      constructor(UU, uU, FU) {
        this.center = aU.p.Zero(), this.centerWorld = aU.p.Zero(), this.minimum = aU.p.Zero(), this.maximum = aU.p.Zero(), this.reConstruct(UU, uU, FU)
      }
      reConstruct(UU, uU, FU) {
        this.minimum.XM(UU), this.maximum.XM(uU);
        const tU = aU.p.Distance(UU, uU);
        uU.addToRef(UU, this.center).scaleInPlace(.5), this.radius = .5 * tU, this._update(FU || aU.e.IdentityReadOnly)
      }
      scale(UU) {
        const uU = pU._TmpVector3,
          FU = this.maximum.subtractToRef(this.minimum, uU[0]),
          tU = FU.length();
        FU.normalizeFromLength(tU);
        const aU = tU * UU,
          gU = FU.scaleInPlace(.5 * aU),
          nU = this.center.subtractToRef(gU, uU[1]),
          NU = this.center.addToRef(gU, uU[2]);
        return this.reConstruct(nU, NU, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(UU) {
        if (UU.isIdentity()) this.centerWorld.XM(this.center), this.radiusWorld = this.radius;
        else {
          aU.p.TransformCoordinatesToRef(this.center, UU, this.centerWorld);
          const uU = pU._TmpVector3[0];
          aU.p.TransformNormalFromFloatsToRef(1, 1, 1, UU, uU), this.radiusWorld = Math.max(Math.abs(uU.x), Math.abs(uU.y), Math.abs(uU.z)) * this.radius
        }
      }
      isInFrustum(UU) {
        const uU = this.centerWorld,
          FU = this.radiusWorld;
        for (let tU = 0; tU < 6; tU++)
          if (UU[tU].dotCoordinate(uU) <= -FU) return !1;
        return !0
      }
      isCenterInFrustum(UU) {
        const uU = this.centerWorld;
        for (let FU = 0; FU < 6; FU++)
          if (UU[FU].dotCoordinate(uU) < 0) return !1;
        return !0
      }
      intersectsPoint(UU) {
        const uU = aU.p.DistanceSquared(this.centerWorld, UU);
        return !(this.radiusWorld * this.radiusWorld < uU)
      }
      static Intersects(UU, uU) {
        const FU = aU.p.DistanceSquared(UU.centerWorld, uU.centerWorld),
          tU = UU.radiusWorld + uU.radiusWorld;
        return !(tU * tU < FU)
      }
      static CreateFromCenterAndRadius(UU, uU, FU) {
        this._TmpVector3[0].XM(UU), this._TmpVector3[1].lFU(0, 0, uU), this._TmpVector3[2].XM(UU), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].ddU(this._TmpVector3[1]);
        const tU = new pU(this._TmpVector3[0], this._TmpVector3[2]);
        return tU._worldMatrix = FU || aU.e.Identity(), tU
      }
    }
    pU._TmpVector3 = (0, tU.d)(3, aU.p.Zero);
    const nU = {
        min: 0,
        max: 0
      },
      NU = {
        min: 0,
        max: 0
      },
      dU = (UU, uU, FU) => {
        const tU = aU.p.Dot(uU.centerWorld, UU),
          gU = Math.abs(aU.p.Dot(uU.directions[0], UU)) * uU.extendSize.x + Math.abs(aU.p.Dot(uU.directions[1], UU)) * uU.extendSize.y + Math.abs(aU.p.Dot(uU.directions[2], UU)) * uU.extendSize.z;
        FU.min = tU - gU, FU.max = tU + gU
      },
      AU = (UU, uU, FU) => (dU(UU, uU, nU), dU(UU, FU, NU), !(nU.min > NU.max || NU.min > nU.max));
    class oU {
      constructor(UU, uU, FU) {
        this._isLocked = !1, this.boundingBox = new gU.b(UU, uU, FU), this.KdU = new pU(UU, uU, FU)
      }
      reConstruct(UU, uU, FU) {
        this.boundingBox.reConstruct(UU, uU, FU), this.KdU.reConstruct(UU, uU, FU)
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
      set isLocked(UU) {
        this._isLocked = UU
      }
      update(UU) {
        this._isLocked || (this.boundingBox._update(UU), this.KdU._update(UU))
      }
      centerOn(UU, uU) {
        const FU = oU._TmpVector3[0].XM(UU).ddU(uU),
          tU = oU._TmpVector3[1].XM(UU).addInPlace(uU);
        return this.boundingBox.reConstruct(FU, tU, this.boundingBox.getWorldMatrix()), this.KdU.reConstruct(FU, tU, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(UU) {
        const uU = aU.p.Minimize(this.minimum, UU),
          FU = aU.p.Maximize(this.maximum, UU);
        return this.reConstruct(uU, FU, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(UU) {
        const uU = aU.m.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(uU);
        const FU = aU.m.tL[0];
        return aU.p.TransformCoordinatesToRef(UU.boundingBox.minimumWorld, uU, FU), this.encapsulate(FU), aU.p.TransformCoordinatesToRef(UU.boundingBox.maximumWorld, uU, FU), this.encapsulate(FU), this
      }
      scale(UU) {
        return this.boundingBox.scale(UU), this.KdU.scale(UU), this
      }
      isInFrustum(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === uU || 3 === uU) && this.KdU.isCenterInFrustum(UU)) return !0;
        if (!this.KdU.isInFrustum(UU)) return !1;
        return !(1 !== uU && 3 !== uU) || this.boundingBox.isInFrustum(UU)
      }
      get diagonalLength() {
        const UU = this.boundingBox;
        return UU.maximumWorld.subtractToRef(UU.minimumWorld, oU._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(UU) {
        return this.boundingBox.isCompletelyInFrustum(UU)
      }
      _checkCollision(UU) {
        return UU._canDoCollision(this.KdU.centerWorld, this.KdU.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(UU) {
        return !!this.KdU.centerWorld && (!!this.KdU.intersectsPoint(UU) && !!this.boundingBox.intersectsPoint(UU))
      }
      intersects(UU, uU) {
        if (!pU.Intersects(this.KdU, UU.KdU)) return !1;
        if (!gU.b.Intersects(this.boundingBox, UU.boundingBox)) return !1;
        if (!uU) return !0;
        const FU = this.boundingBox,
          tU = UU.boundingBox;
        return !!AU(FU.directions[0], FU, tU) && (!!AU(FU.directions[1], FU, tU) && (!!AU(FU.directions[2], FU, tU) && (!!AU(tU.directions[0], FU, tU) && (!!AU(tU.directions[1], FU, tU) && (!!AU(tU.directions[2], FU, tU) && (!!AU(aU.p.Cross(FU.directions[0], tU.directions[0]), FU, tU) && (!!AU(aU.p.Cross(FU.directions[0], tU.directions[1]), FU, tU) && (!!AU(aU.p.Cross(FU.directions[0], tU.directions[2]), FU, tU) && (!!AU(aU.p.Cross(FU.directions[1], tU.directions[0]), FU, tU) && (!!AU(aU.p.Cross(FU.directions[1], tU.directions[1]), FU, tU) && (!!AU(aU.p.Cross(FU.directions[1], tU.directions[2]), FU, tU) && (!!AU(aU.p.Cross(FU.directions[2], tU.directions[0]), FU, tU) && (!!AU(aU.p.Cross(FU.directions[2], tU.directions[1]), FU, tU) && !!AU(aU.p.Cross(FU.directions[2], tU.directions[2]), FU, tU))))))))))))))
      }
    }
    oU._TmpVector3 = (0, tU.d)(2, aU.p.Zero)
  },
  44102: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      g: () => NU,
      h: () => nU,
      k: () => pU
    });
    var tU = FU(43910),
      aU = FU(40401);

    function gU(UU) {
      -1 === UU.indexOf("vClipPlane") && UU.push("vClipPlane"), -1 === UU.indexOf("vClipPlane2") && UU.push("vClipPlane2"), -1 === UU.indexOf("vClipPlane3") && UU.push("vClipPlane3"), -1 === UU.indexOf("vClipPlane4") && UU.push("vClipPlane4"), -1 === UU.indexOf("vClipPlane5") && UU.push("vClipPlane5"), -1 === UU.indexOf("vClipPlane6") && UU.push("vClipPlane6")
    }

    function pU(UU, uU, FU) {
      const tU = !!(UU.clipPlane ?? uU.clipPlane),
        aU = !!(UU.clipPlane2 ?? uU.clipPlane2),
        gU = !!(UU.clipPlane3 ?? uU.clipPlane3),
        pU = !!(UU.clipPlane4 ?? uU.clipPlane4),
        nU = !!(UU.clipPlane5 ?? uU.clipPlane5),
        NU = !!(UU.clipPlane6 ?? uU.clipPlane6);
      tU && FU.push("#define CLIPPLANE"), aU && FU.push("#define CLIPPLANE2"), gU && FU.push("#define CLIPPLANE3"), pU && FU.push("#define CLIPPLANE4"), nU && FU.push("#define CLIPPLANE5"), NU && FU.push("#define CLIPPLANE6")
    }

    function nU(UU, uU, FU) {
      let tU = !1;
      const aU = !!(UU.clipPlane ?? uU.clipPlane),
        gU = !!(UU.clipPlane2 ?? uU.clipPlane2),
        pU = !!(UU.clipPlane3 ?? uU.clipPlane3),
        nU = !!(UU.clipPlane4 ?? uU.clipPlane4),
        NU = !!(UU.clipPlane5 ?? uU.clipPlane5),
        dU = !!(UU.clipPlane6 ?? uU.clipPlane6);
      return FU.CLIPPLANE !== aU && (FU.CLIPPLANE = aU, tU = !0), FU.CLIPPLANE2 !== gU && (FU.CLIPPLANE2 = gU, tU = !0), FU.CLIPPLANE3 !== pU && (FU.CLIPPLANE3 = pU, tU = !0), FU.CLIPPLANE4 !== nU && (FU.CLIPPLANE4 = nU, tU = !0), FU.CLIPPLANE5 !== NU && (FU.CLIPPLANE5 = NU, tU = !0), FU.CLIPPLANE6 !== dU && (FU.CLIPPLANE6 = dU, tU = !0), tU
    }

    function NU(UU, uU, FU) {
      let tU = uU.clipPlane ?? FU.clipPlane;
      dU(UU, "vClipPlane", tU), tU = uU.clipPlane2 ?? FU.clipPlane2, dU(UU, "vClipPlane2", tU), tU = uU.clipPlane3 ?? FU.clipPlane3, dU(UU, "vClipPlane3", tU), tU = uU.clipPlane4 ?? FU.clipPlane4, dU(UU, "vClipPlane4", tU), tU = uU.clipPlane5 ?? FU.clipPlane5, dU(UU, "vClipPlane5", tU), tU = uU.clipPlane6 ?? FU.clipPlane6, dU(UU, "vClipPlane6", tU)
    }

    function dU(UU, uU, FU) {
      if (FU) {
        const gU = tU.c.vY()?.floatingOriginOffset || aU.p.ZeroReadOnly;
        UU.setFloat4(uU, FU.normal.x, FU.normal.y, FU.normal.z, FU.d + aU.p.Dot(FU.normal, gU))
      }
    }
  },
  44120: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    class tU {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(UU, uU) {
        this._defines[UU] || (UU < this._currentRank && (this._currentRank = UU), UU > this._maxRank && (this._maxRank = UU), this._defines[UU] = new Array), this._defines[UU].push(uU)
      }
      addCPUSkinningFallback(UU, uU) {
        this._mesh = uU, UU < this._currentRank && (this._currentRank = UU), UU > this._maxRank && (this._maxRank = UU)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(UU, uU) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, UU = UU.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), uU._bonesComputationForcedToCPU = !0;
          const FU = this._mesh.vY();
          for (let UU = 0; UU < FU.meshes.length; UU++) {
            const tU = FU.meshes[UU];
            if (tU.material) {
              if (tU.computeBonesUsingShaders && 0 !== tU.numBoneInfluencers)
                if (tU.material.getEffect() === uU) tU.computeBonesUsingShaders = !1;
                else if (tU.LJ)
                for (const UU of tU.LJ) {
                  if (UU.effect === uU) {
                    tU.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && tU.computeBonesUsingShaders && tU.numBoneInfluencers > 0 && (tU.computeBonesUsingShaders = !1)
          }
        } else {
          const uU = this._defines[this._currentRank];
          if (uU)
            for (let FU = 0; FU < uU.length; FU++) UU = UU.replace("#define " + uU[FU], "");
          this._currentRank++
        }
        return UU
      }
    }
  },
  44063: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => qU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(43859),
      pU = FU(40427),
      nU = FU(40425),
      NU = FU(44068),
      dU = FU(43897),
      AU = FU(42047),
      oU = FU(41083),
      WU = FU(44090),
      KU = FU(43795);
    let xU = (() => {
      var UU;
      let uU, FU, gU, pU, nU, NU, dU, AU, oU, WU, xU, LU, eU = [];
      return UU = class {
        constructor() {
          this._func = (0, tU.l)(this, eU), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(UU) {
          this._func = UU
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(UU) {
          this._backFunc = UU
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(UU) {
          this._funcRef = UU
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(UU) {
          this._funcMask = UU
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(UU) {
          this._opStencilFail = UU
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(UU) {
          this._opDepthFail = UU
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(UU) {
          this._opStencilDepthPass = UU
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(UU) {
          this._backOpStencilFail = UU
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(UU) {
          this._backOpDepthFail = UU
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(UU) {
          this._backOpStencilDepthPass = UU
        }
        get mask() {
          return this._mask
        }
        set mask(UU) {
          this._mask = UU
        }
        get enabled() {
          return this._enabled
        }
        set enabled(UU) {
          this._enabled = UU
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(UU) {
          KU.b.Clone((() => UU), this)
        }
        serialize() {
          return KU.b.Serialize(this)
        }
        parse(UU, uU, FU) {
          KU.b.Parse((() => this), UU, uU, FU)
        }
      }, (() => {
        const KU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [(0, aU.K)()], FU = [(0, aU.K)()], gU = [(0, aU.K)()], pU = [(0, aU.K)()], nU = [(0, aU.K)()], NU = [(0, aU.K)()], dU = [(0, aU.K)()], AU = [(0, aU.K)()], oU = [(0, aU.K)()], WU = [(0, aU.K)()], xU = [(0, aU.K)()], LU = [(0, aU.K)()], (0, tU.j)(UU, null, uU, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: UU => "func" in UU,
            get: UU => UU.func
          },
          metadata: KU
        }, null, eU), (0, tU.j)(UU, null, FU, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: UU => "backFunc" in UU,
            get: UU => UU.backFunc
          },
          metadata: KU
        }, null, eU), (0, tU.j)(UU, null, gU, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: UU => "funcRef" in UU,
            get: UU => UU.funcRef
          },
          metadata: KU
        }, null, eU), (0, tU.j)(UU, null, pU, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: UU => "funcMask" in UU,
            get: UU => UU.funcMask
          },
          metadata: KU
        }, null, eU), (0, tU.j)(UU, null, nU, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: UU => "opStencilFail" in UU,
            get: UU => UU.opStencilFail
          },
          metadata: KU
        }, null, eU), (0, tU.j)(UU, null, NU, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: UU => "opDepthFail" in UU,
            get: UU => UU.opDepthFail
          },
          metadata: KU
        }, null, eU), (0, tU.j)(UU, null, dU, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: UU => "opStencilDepthPass" in UU,
            get: UU => UU.opStencilDepthPass
          },
          metadata: KU
        }, null, eU), (0, tU.j)(UU, null, AU, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: UU => "backOpStencilFail" in UU,
            get: UU => UU.backOpStencilFail
          },
          metadata: KU
        }, null, eU), (0, tU.j)(UU, null, oU, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: UU => "backOpDepthFail" in UU,
            get: UU => UU.backOpDepthFail
          },
          metadata: KU
        }, null, eU), (0, tU.j)(UU, null, WU, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: UU => "backOpStencilDepthPass" in UU,
            get: UU => UU.backOpStencilDepthPass
          },
          metadata: KU
        }, null, eU), (0, tU.j)(UU, null, xU, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: UU => "mask" in UU,
            get: UU => UU.mask
          },
          metadata: KU
        }, null, eU), (0, tU.j)(UU, null, LU, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "enabled" in UU,
            get: UU => UU.enabled
          },
          metadata: KU
        }, null, eU), KU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: KU
        })
      })(), UU
    })();
    var LU = FU(44099),
      eU = FU(43692),
      bU = FU(43658);
    let qU = (() => {
      var UU;
      let uU, FU, bU, qU, CU, vU, iU, sU, GU, PU, hU, EU, yU, cU, zU, JU, SU, ZU, jU, QU, rU, IU, kU, BU, MU, XU, RU, fU, lU, OU = [],
        TU = [],
        HU = [],
        mU = [],
        wU = [],
        YU = [],
        VU = [],
        DU = [],
        Uu = [],
        uu = [],
        Fu = [],
        tu = [],
        au = [],
        gu = [],
        pu = [],
        nu = [],
        Nu = [],
        du = [],
        Au = [],
        ou = [],
        Wu = [],
        Ku = [],
        xu = [],
        Lu = [],
        eu = [],
        bu = [],
        qu = [],
        Cu = [],
        vu = [],
        iu = [],
        su = [],
        Gu = [],
        Pu = [],
        hu = [],
        Eu = [],
        yu = [],
        cu = [],
        zu = [],
        Ju = [],
        Su = [],
        Zu = [],
        ju = [],
        Qu = [],
        ru = [],
        Iu = [],
        ku = [],
        Bu = [],
        Mu = [],
        Xu = [],
        Ru = [],
        fu = [];
      return UU = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(uU) {
          this._useVertexPulling !== uU && (this._useVertexPulling = uU, this.SaU(UU.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(UU) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(uU) {
          if (this._alpha === uU) return;
          const FU = this._alpha;
          this._alpha = uU, 1 !== FU && 1 !== uU || this.SaU(UU.MiscDirtyFlag + UU.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(uU) {
          this._backFaceCulling !== uU && (this._backFaceCulling = uU, this.SaU(UU.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(uU) {
          const FU = Math.max(0, Math.min(0 | uU, 4));
          this._textureRepetitionMode !== FU && (this._textureRepetitionMode = FU, this.SaU(UU.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(uU) {
          this._cullBackFaces !== uU && (this._cullBackFaces = uU, this.SaU(UU.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(UU) {
          this._blockDirtyMechanism !== UU && (this._blockDirtyMechanism = UU, UU || this.markDirty())
        }
        atomicMaterialsUpdate(UU) {
          this.blockDirtyMechanism = !0;
          try {
            UU(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(UU) {
          this._onDisposeObserver && this.EY.remove(this._onDisposeObserver), this._onDisposeObserver = this.EY.add(UU)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new pU.c), this._onBindObservable
        }
        set onBind(UU) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(UU)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new pU.c), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new pU.c), this._onEffectCreatedObservable
        }
        set alphaMode(UU) {
          this._alphaMode[0] = UU
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[FU] !== uU && (this._alphaMode[FU] = uU, this.SaU(UU.TextureDirtyFlag))
        }
        set needDepthPrePass(UU) {
          this._needDepthPrePass !== UU && (this._needDepthPrePass = UU, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(uU) {
          this._fogEnabled !== uU && (this._fogEnabled = uU, this.SaU(UU.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case UU.WireFrameFillMode:
            case UU.LineListDrawMode:
            case UU.LineLoopDrawMode:
            case UU.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(uU) {
          this.fillMode = uU ? UU.WireFrameFillMode : UU.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case UU.PointFillMode:
            case UU.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(uU) {
          this.fillMode = uU ? UU.PointFillMode : UU.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(uU) {
          this._fillMode !== uU && (this._fillMode = uU, this.SaU(UU.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(UU) {
          const uU = this.vY().uL().getCaps().fragmentDepthSupported;
          UU && !uU && AU.c.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = UU && uU, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(UU) {
          this._isVertexOutputInvariant !== UU && (this._isVertexOutputInvariant = UU, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(UU) {
          this._drawWrapper = UU
        }
        constructor(uU, FU, aU) {
          let NU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, tU.l)(this, OU), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, tU.l)(this, TU, void 0), this.uniqueId = ((0, tU.l)(this, HU), (0, tU.l)(this, mU, void 0)), this._loadedUniqueId = (0, tU.l)(this, wU), this.name = (0, tU.l)(this, YU, void 0), this.metadata = ((0, tU.l)(this, VU), (0, tU.l)(this, DU, null)), this._internalMetadata = (0, tU.l)(this, Uu), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, tU.l)(this, uu, !1), this.checkReadyOnlyOnce = ((0, tU.l)(this, Fu), (0, tU.l)(this, tu, !1)), this.state = ((0, tU.l)(this, au), (0, tU.l)(this, gu, "")), this._alpha = ((0, tU.l)(this, pu), (0, tU.l)(this, nu, 1)), this.inspectableCustomProperties = (0, tU.l)(this, Nu), this._backFaceCulling = (0, tU.l)(this, du, !0), this._textureRepetitionMode = ((0, tU.l)(this, Au), (0, tU.l)(this, ou, 0)), this.textureRepetitionHexTilingParams = ((0, tU.l)(this, Wu), (0, tU.l)(this, Ku, [1, .6, 7, .5])), this._cullBackFaces = ((0, tU.l)(this, xu), (0, tU.l)(this, Lu, !0)), this._blockDirtyMechanism = ((0, tU.l)(this, eu), !1), this.sideOrientation = (0, tU.l)(this, bu, null), this.onCompiled = ((0, tU.l)(this, qu), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.EY = new pU.c, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, tU.l)(this, Cu, [2]), this._needDepthPrePass = ((0, tU.l)(this, vu), (0, tU.l)(this, iu, !1)), this.disableDepthWrite = ((0, tU.l)(this, su), (0, tU.l)(this, Gu, !1)), this.disableColorWrite = ((0, tU.l)(this, Pu), (0, tU.l)(this, hu, !1)), this.forceDepthWrite = ((0, tU.l)(this, Eu), (0, tU.l)(this, yu, !1)), this.depthFunction = ((0, tU.l)(this, cu), (0, tU.l)(this, zu, 0)), this.separateCullingPass = ((0, tU.l)(this, Ju), (0, tU.l)(this, Su, !1)), this._fogEnabled = ((0, tU.l)(this, Zu), (0, tU.l)(this, ju, !0)), this.pointSize = ((0, tU.l)(this, Qu), (0, tU.l)(this, ru, 1)), this.zOffset = ((0, tU.l)(this, Iu), (0, tU.l)(this, ku, 0)), this.zOffsetUnits = ((0, tU.l)(this, Bu), (0, tU.l)(this, Mu, 0)), this.clipPlane = (0, tU.l)(this, Xu), this.stencil = new xU, this._isVertexOutputInvariant = (0, tU.l)(this, Ru, UU.ForceVertexOutputInvariant), this._materialContext = (0, tU.l)(this, fu), this._useUBO = !1, this._fillMode = UU.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = uU;
          const AU = FU || nU.e.LastCreatedScene;
          AU && (this._scene = AU, this._dirtyCallbacks = {}, this._forceGLSL = NU, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = uU || gU.i.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.uL().createMaterialContext(), this._drawWrapper = new WU.b(this._scene.uL(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new dU.b(this._scene.uL(), void 0, void 0, uU), this._useUBO = this.vY().uL().supportsUniformBuffers, this._createUniformBuffer(), aU || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), UU.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const UU = this.vY().uL();
          this._uniformBuffer?.dispose(), UU.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new dU.b(UU, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new dU.b(this._scene.uL(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(UU) {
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
        isReady(UU, uU) {
          return !0
        }
        isReadyForSubMesh(UU, uU, FU) {
          const tU = uU.materialDefines;
          return !!tU && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = tU, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        vY() {
          return this._scene
        }
        _getEffectiveOrientation(UU) {
          return null !== this.sideOrientation ? this.sideOrientation : UU.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(UU) {
          this._transparencyMode = UU
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === UU.MATERIAL_ALPHABLEND || this._transparencyMode === UU.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === UU.MATERIAL_ALPHATEST || this._transparencyMode === UU.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === UU.MATERIAL_OPAQUE || this._transparencyMode === UU.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(UU) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : UU.visibility < 1 || !this._disableAlphaBlending && (UU.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(UU) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(UU) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let uU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const FU = this.vY().meshes;
          for (const UU of FU)
            if (UU.LJ)
              for (const FU of UU.LJ)
                if (FU.pL() === this)
                  for (const UU of FU._drawWrappers) UU && this._materialContext === UU.materialContext && (UU._wasPreviouslyReady = !1, UU._wasPreviouslyUsingInstances = null, UU._forceRebindOnNextCall = uU);
          uU && this.SaU(UU.AllDirtyFlag)
        }
        _preBind(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const tU = this._scene.uL(),
            aU = (null == FU ? this.sideOrientation : FU) === UU.ClockWiseSideOrientation,
            gU = uU || this._getDrawWrapper();
          return (0, eU.c)(gU) && gU.materialContext && (gU.materialContext.useVertexPulling = this.useVertexPulling), tU.enableEffect(gU), tU.setState(this.backFaceCulling, this.zOffset, !1, aU, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), aU
        }
        bind(UU, uU) {}
        buildUniformLayout() {
          const UU = this._uniformBuffer;
          this._eventInfo.ubo = UU, this._callbackPluginEventGeneric(8, this._eventInfo), UU.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(UU, uU, FU) {
          const tU = FU._drawWrapper;
          this._eventInfo.subMesh = FU, this._callbackPluginEventBindForSubMesh(this._eventInfo), tU._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(UU) {}
        bindView(UU) {
          this._useUBO ? this._needToBindSceneUbo = !0 : UU.setMatrix("view", this.vY().getViewMatrix())
        }
        bindViewProjection(UU) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (UU.setMatrix("viewProjection", this.vY().getTransformMatrix()), UU.setMatrix("projection", this.vY().getProjectionMatrix()), UU.setMatrix("inverseProjection", this.vY().getInverseProjectionMatrix()))
        }
        bindEyePosition(UU, uU) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(UU, uU)
        }
        _afterBind(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && uU && (this._needToBindSceneUbo = !1, (0, LU.t)(uU, this.vY().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = UU ? UU.visibility : 1, this._onBindObservable && UU && this._onBindObservable.notifyObservers(UU), this.disableDepthWrite) {
            const UU = this._scene.uL();
            this._cachedDepthWriteState = UU.getDepthWrite(), UU.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const UU = this._scene.uL();
            this._cachedColorWriteState = UU.getColorWrite(), UU.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const UU = this._scene.uL();
            this._cachedDepthFunctionState = UU.getDepthFunction() || 0, UU.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.uL().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.uL().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.uL().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(UU) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = UU, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(UU) {
          return null
        }
        _clonePlugins(uU, FU) {
          const tU = {};
          if (this._serializePlugins(tU), UU._ParsePlugins(tU, uU, this._scene, FU), this.pluginManager)
            for (const UU of this.pluginManager._plugins) {
              const FU = uU.pluginManager.getPlugin(UU.name);
              FU && UU.copyTo(FU)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const UU = [];
            for (const uU in this.meshMap) {
              const FU = this.meshMap[uU];
              FU && UU.push(FU)
            }
            return UU
          }
          return this._scene.meshes.filter((UU => UU.material === this))
        }
        forceCompilation(UU, uU, FU, tU) {
          const aU = {
              clipPlane: !1,
              useInstances: !1,
              ...FU
            },
            gU = this.vY(),
            pU = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const nU = () => {
            if (!this._scene || !this._scene.uL()) return;
            const FU = gU.clipPlane;
            if (aU.clipPlane && (gU.clipPlane = new oU.b(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let FU = !0,
                gU = null;
              if (UU.LJ) {
                const uU = new NU.e(0, 0, 0, 0, 0, UU, void 0, !1, !1);
                uU.materialDefines && (uU.materialDefines._renderId = -1), this.isReadyForSubMesh(UU, uU, aU.useInstances) || (uU.effect && uU.effect.getCompilationError() && uU.effect.allFallbacksProcessed() ? gU = uU.effect.getCompilationError() : (FU = !1, setTimeout(nU, 16)))
              }
              FU && (this.allowShaderHotSwapping = pU, gU && tU && tU(gU), uU && uU(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = pU, uU && uU(this)) : setTimeout(nU, 16);
            aU.clipPlane && (gU.clipPlane = FU)
          };
          nU()
        }
        async forceCompilationAsync(UU, uU) {
          return await new Promise(((FU, tU) => {
            this.forceCompilation(UU, (() => {
              FU()
            }), uU, (UU => {
              tU(UU)
            }))
          }))
        }
        SaU(uU) {
          this.vY().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (UU._DirtyCallbackArray.length = 0, uU & UU.ImageProcessingDirtyFlag && UU._DirtyCallbackArray.push(UU._ImageProcessingDirtyCallBack), uU & UU.TextureDirtyFlag && UU._DirtyCallbackArray.push(UU._TextureDirtyCallBack), uU & UU.LightDirtyFlag && UU._DirtyCallbackArray.push(UU._LightsDirtyCallBack), uU & UU.FresnelDirtyFlag && UU._DirtyCallbackArray.push(UU._FresnelDirtyCallBack), uU & UU.AttributesDirtyFlag && UU._DirtyCallbackArray.push(UU._AttributeDirtyCallBack), uU & UU.MiscDirtyFlag && UU._DirtyCallbackArray.push(UU._MiscDirtyCallBack), uU & UU.PrePassDirtyFlag && UU._DirtyCallbackArray.push(UU._PrePassDirtyCallBack), UU._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(UU._RunDirtyCallBacks), this.vY().resetCachedMaterial())
        }
        resetDrawCache() {
          const UU = this.vY().meshes;
          for (const uU of UU)
            if (uU.LJ)
              for (const UU of uU.LJ) UU.pL() === this && UU.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(UU) {
          const uU = this.vY();
          if (uU.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const FU = uU.meshes;
          for (const tU of FU)
            if (tU.LJ)
              for (const FU of tU.LJ) {
                if ((FU.pL() || (uU._hasDefaultMaterial ? uU.defaultMaterial : null)) === this)
                  for (const uU of FU._drawWrappers) uU && uU.defines && uU.defines.markAllAsDirty && this._materialContext === uU.materialContext && UU(uU.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.vY().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const UU = this.vY().enablePrePassRenderer();
          UU && UU.SaU()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(UU._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(UU._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(UU._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(UU._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(UU._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(UU._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(UU._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(UU._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(UU._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(UU._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const UU = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.EY.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(UU)
            }))
          }
        }
        setPrePassRenderer(UU) {
          return !1
        }
        dispose(UU, uU, FU) {
          const tU = this.vY();
          if (tU.stopAnimation(this), tU.freeProcessedMaterials(), tU.removeMaterial(this), this._eventInfo.forceDisposeTextures = uU, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const UU = this._parentContainer.materials.indexOf(this);
            UU > -1 && this._parentContainer.materials.splice(UU, 1), this._parentContainer = null
          }
          if (!0 !== FU)
            if (this.meshMap)
              for (const aU in this.meshMap) {
                const UU = this.meshMap[aU];
                this._disposeMeshResources(UU)
              } else {
                const UU = tU.meshes;
                for (const uU of UU) this._disposeMeshResources(uU)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.EY.notifyObservers(this), this.EY.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(UU) {
          if (!UU) return;
          const uU = UU.geometry,
            FU = UU._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (UU.LJ && FU)
              for (const tU of UU.LJ) {
                const UU = tU._drawWrappers;
                for (let aU = 0; aU < UU.length; aU++) {
                  const gU = UU[aU]?.effect;
                  if (!gU) continue;
                  FU[aU] === this && (uU?._releaseVertexArrayObject(gU), tU._removeDrawWrapper(aU, !0, !0))
                }
              }
          } else uU?._releaseVertexArrayObject(this._drawWrapper.effect);
          UU.material !== this || UU.rdU || (UU.material = null)
        }
        serialize() {
          const UU = KU.b.Serialize(this);
          return UU.stencil = this.stencil.serialize(), UU.uniqueId = this.uniqueId, this._serializePlugins(UU), UU
        }
        _serializePlugins(UU) {
          if (UU.plugins = {}, this.pluginManager)
            for (const uU of this.pluginManager._plugins) uU.doNotSerialize || (UU.plugins[uU.getClassName()] = uU.serialize())
        }
        static ParseAlphaMode(UU, uU) {
          void 0 !== UU._alphaMode ? uU._alphaMode = Array.isArray(UU._alphaMode) ? [...UU._alphaMode] : [UU._alphaMode] : void 0 !== UU.alphaMode ? uU._alphaMode = Array.isArray(UU.alphaMode) ? [...UU.alphaMode] : [UU.alphaMode] : uU._alphaMode = [2]
        }
        static Parse(uU, FU, tU) {
          if (uU.customType) {
            if ("BABYLON.PBRMaterial" === uU.customType && uU.overloadedAlbedo && (uU.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return AU.c.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else uU.customType = "BABYLON.StandardMaterial";
          const aU = gU.i.Instantiate(uU.customType).Parse(uU, FU, tU);
          return aU._loadedUniqueId = uU.uniqueId, UU.ParseAlphaMode(uU, aU), aU
        }
        static _ParsePlugins(UU, uU, FU, tU) {
          if (UU.plugins)
            for (const aU in UU.plugins) {
              const pU = UU.plugins[aU];
              let nU = uU.pluginManager?.getPlugin(pU.name);
              if (!nU) {
                const UU = gU.i.Instantiate("BABYLON." + aU);
                UU && (nU = new UU(uU))
              }
              nU?.parse(pU, FU, tU)
            }
        }
      }, (() => {
        const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [(0, aU.K)()], FU = [(0, aU.K)()], bU = [(0, aU.K)()], qU = [(0, aU.K)()], CU = [(0, aU.K)()], vU = [(0, aU.K)()], iU = [(0, aU.K)()], sU = [(0, aU.K)("alpha")], GU = [(0, aU.K)("backFaceCulling")], PU = [(0, aU.K)("textureRepetitionMode")], hU = [(0, aU.K)("textureRepetitionHexTilingParams")], EU = [(0, aU.K)("cullBackFaces")], yU = [(0, aU.K)()], cU = [(0, aU.K)()], zU = [(0, aU.K)()], JU = [(0, aU.K)()], SU = [(0, aU.K)()], ZU = [(0, aU.K)()], jU = [(0, aU.K)()], QU = [(0, aU.K)()], rU = [(0, aU.K)("fogEnabled")], IU = [(0, aU.K)()], kU = [(0, aU.K)()], BU = [(0, aU.K)()], MU = [(0, aU.K)()], XU = [(0, aU.K)()], RU = [(0, aU.K)()], fU = [(0, aU.K)()], lU = [(0, aU.K)()], (0, tU.j)(UU, null, MU, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: UU => "pointsCloud" in UU,
            get: UU => UU.pointsCloud
          },
          metadata: gU
        }, null, OU), (0, tU.j)(UU, null, XU, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: UU => "fillMode" in UU,
            get: UU => UU.fillMode
          },
          metadata: gU
        }, null, OU), (0, tU.j)(UU, null, RU, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: UU => "useLogarithmicDepth" in UU,
            get: UU => UU.useLogarithmicDepth
          },
          metadata: gU
        }, null, OU), (0, tU.j)(UU, null, lU, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: UU => "transparencyMode" in UU,
            get: UU => UU.transparencyMode
          },
          metadata: gU
        }, null, OU), (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: UU => "id" in UU,
            get: UU => UU.id,
            set: (UU, uU) => {
              UU.id = uU
            }
          },
          metadata: gU
        }, TU, HU), (0, tU.j)(null, null, FU, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: UU => "uniqueId" in UU,
            get: UU => UU.uniqueId,
            set: (UU, uU) => {
              UU.uniqueId = uU
            }
          },
          metadata: gU
        }, mU, wU), (0, tU.j)(null, null, bU, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: UU => "name" in UU,
            get: UU => UU.name,
            set: (UU, uU) => {
              UU.name = uU
            }
          },
          metadata: gU
        }, YU, VU), (0, tU.j)(null, null, qU, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: UU => "metadata" in UU,
            get: UU => UU.metadata,
            set: (UU, uU) => {
              UU.metadata = uU
            }
          },
          metadata: gU
        }, DU, Uu), (0, tU.j)(null, null, CU, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: UU => "checkReadyOnEveryCall" in UU,
            get: UU => UU.checkReadyOnEveryCall,
            set: (UU, uU) => {
              UU.checkReadyOnEveryCall = uU
            }
          },
          metadata: gU
        }, uu, Fu), (0, tU.j)(null, null, vU, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: UU => "checkReadyOnlyOnce" in UU,
            get: UU => UU.checkReadyOnlyOnce,
            set: (UU, uU) => {
              UU.checkReadyOnlyOnce = uU
            }
          },
          metadata: gU
        }, tu, au), (0, tU.j)(null, null, iU, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: UU => "state" in UU,
            get: UU => UU.state,
            set: (UU, uU) => {
              UU.state = uU
            }
          },
          metadata: gU
        }, gu, pu), (0, tU.j)(null, null, sU, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: UU => "_alpha" in UU,
            get: UU => UU._alpha,
            set: (UU, uU) => {
              UU._alpha = uU
            }
          },
          metadata: gU
        }, nu, Nu), (0, tU.j)(null, null, GU, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: UU => "_backFaceCulling" in UU,
            get: UU => UU._backFaceCulling,
            set: (UU, uU) => {
              UU._backFaceCulling = uU
            }
          },
          metadata: gU
        }, du, Au), (0, tU.j)(null, null, PU, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: UU => "_textureRepetitionMode" in UU,
            get: UU => UU._textureRepetitionMode,
            set: (UU, uU) => {
              UU._textureRepetitionMode = uU
            }
          },
          metadata: gU
        }, ou, Wu), (0, tU.j)(null, null, hU, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: UU => "textureRepetitionHexTilingParams" in UU,
            get: UU => UU.textureRepetitionHexTilingParams,
            set: (UU, uU) => {
              UU.textureRepetitionHexTilingParams = uU
            }
          },
          metadata: gU
        }, Ku, xu), (0, tU.j)(null, null, EU, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: UU => "_cullBackFaces" in UU,
            get: UU => UU._cullBackFaces,
            set: (UU, uU) => {
              UU._cullBackFaces = uU
            }
          },
          metadata: gU
        }, Lu, eu), (0, tU.j)(null, null, yU, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: UU => "sideOrientation" in UU,
            get: UU => UU.sideOrientation,
            set: (UU, uU) => {
              UU.sideOrientation = uU
            }
          },
          metadata: gU
        }, bu, qu), (0, tU.j)(null, null, cU, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: UU => "_alphaMode" in UU,
            get: UU => UU._alphaMode,
            set: (UU, uU) => {
              UU._alphaMode = uU
            }
          },
          metadata: gU
        }, Cu, vu), (0, tU.j)(null, null, zU, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: UU => "_needDepthPrePass" in UU,
            get: UU => UU._needDepthPrePass,
            set: (UU, uU) => {
              UU._needDepthPrePass = uU
            }
          },
          metadata: gU
        }, iu, su), (0, tU.j)(null, null, JU, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: UU => "disableDepthWrite" in UU,
            get: UU => UU.disableDepthWrite,
            set: (UU, uU) => {
              UU.disableDepthWrite = uU
            }
          },
          metadata: gU
        }, Gu, Pu), (0, tU.j)(null, null, SU, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: UU => "disableColorWrite" in UU,
            get: UU => UU.disableColorWrite,
            set: (UU, uU) => {
              UU.disableColorWrite = uU
            }
          },
          metadata: gU
        }, hu, Eu), (0, tU.j)(null, null, ZU, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: UU => "forceDepthWrite" in UU,
            get: UU => UU.forceDepthWrite,
            set: (UU, uU) => {
              UU.forceDepthWrite = uU
            }
          },
          metadata: gU
        }, yu, cu), (0, tU.j)(null, null, jU, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: UU => "depthFunction" in UU,
            get: UU => UU.depthFunction,
            set: (UU, uU) => {
              UU.depthFunction = uU
            }
          },
          metadata: gU
        }, zu, Ju), (0, tU.j)(null, null, QU, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: UU => "separateCullingPass" in UU,
            get: UU => UU.separateCullingPass,
            set: (UU, uU) => {
              UU.separateCullingPass = uU
            }
          },
          metadata: gU
        }, Su, Zu), (0, tU.j)(null, null, rU, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: UU => "_fogEnabled" in UU,
            get: UU => UU._fogEnabled,
            set: (UU, uU) => {
              UU._fogEnabled = uU
            }
          },
          metadata: gU
        }, ju, Qu), (0, tU.j)(null, null, IU, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: UU => "pointSize" in UU,
            get: UU => UU.pointSize,
            set: (UU, uU) => {
              UU.pointSize = uU
            }
          },
          metadata: gU
        }, ru, Iu), (0, tU.j)(null, null, kU, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: UU => "zOffset" in UU,
            get: UU => UU.zOffset,
            set: (UU, uU) => {
              UU.zOffset = uU
            }
          },
          metadata: gU
        }, ku, Bu), (0, tU.j)(null, null, BU, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: UU => "zOffsetUnits" in UU,
            get: UU => UU.zOffsetUnits,
            set: (UU, uU) => {
              UU.zOffsetUnits = uU
            }
          },
          metadata: gU
        }, Mu, Xu), (0, tU.j)(null, null, fU, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: UU => "_isVertexOutputInvariant" in UU,
            get: UU => UU._isVertexOutputInvariant,
            set: (UU, uU) => {
              UU._isVertexOutputInvariant = uU
            }
          },
          metadata: gU
        }, Ru, fu), gU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gU
        })
      })(), UU.TriangleFillMode = 0, UU.WireFrameFillMode = 1, UU.PointFillMode = 2, UU.PointListDrawMode = 3, UU.LineListDrawMode = 4, UU.LineLoopDrawMode = 5, UU.LineStripDrawMode = 6, UU.TriangleStripDrawMode = 7, UU.TriangleFanDrawMode = 8, UU.ClockWiseSideOrientation = 0, UU.CounterClockWiseSideOrientation = 1, UU.ImageProcessingDirtyFlag = 64, UU.TextureDirtyFlag = 1, UU.LightDirtyFlag = 2, UU.FresnelDirtyFlag = 4, UU.AttributesDirtyFlag = 8, UU.MiscDirtyFlag = 16, UU.PrePassDirtyFlag = 32, UU.AllDirtyFlag = 127, UU.MATERIAL_OPAQUE = 0, UU.MATERIAL_ALPHATEST = 1, UU.MATERIAL_ALPHABLEND = 2, UU.MATERIAL_ALPHATESTANDBLEND = 3, UU.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, UU.MATERIAL_NORMALBLENDMETHOD_RNM = 1, UU.LIGHTFALLOFF_PHYSICAL = 0, UU.LIGHTFALLOFF_GLTF = 1, UU.LIGHTFALLOFF_STANDARD = 2, UU.OnEventObservable = new pU.c, UU.ForceVertexOutputInvariant = !1, UU._AllDirtyCallBack = UU => UU.markAllAsDirty(), UU._ImageProcessingDirtyCallBack = UU => UU.markAsImageProcessingDirty(), UU._TextureDirtyCallBack = UU => UU.markAsTexturesDirty(), UU._FresnelDirtyCallBack = UU => UU.markAsFresnelDirty(), UU._MiscDirtyCallBack = UU => UU.markAsMiscDirty(), UU._PrePassDirtyCallBack = UU => UU.markAsPrePassDirty(), UU._LightsDirtyCallBack = UU => UU.markAsLightDirty(), UU._AttributeDirtyCallBack = UU => UU.markAsAttributesDirty(), UU._FresnelAndMiscDirtyCallBack = uU => {
        UU._FresnelDirtyCallBack(uU), UU._MiscDirtyCallBack(uU)
      }, UU._TextureAndMiscDirtyCallBack = uU => {
        UU._TextureDirtyCallBack(uU), UU._MiscDirtyCallBack(uU)
      }, UU._DirtyCallbackArray = [], UU._RunDirtyCallBacks = uU => {
        for (const FU of UU._DirtyCallbackArray) FU(uU)
      }, UU
    })();
    Object.getOwnPropertyDescriptor(qU.prototype, "pluginManager") || Object.defineProperty(qU.prototype, "pluginManager", (0, bU.c)("Material", "pluginManager"))
  },
  44110: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    var tU = FU(43673);
    class aU {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(UU) {
        this._DiffuseTextureEnabled !== UU && (this._DiffuseTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(UU) {
        this._BaseWeightTextureEnabled !== UU && (this._BaseWeightTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(UU) {
        this._BaseDiffuseRoughnessTextureEnabled !== UU && (this._BaseDiffuseRoughnessTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(UU) {
        this._DetailTextureEnabled !== UU && (this._DetailTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(UU) {
        this._DecalMapEnabled !== UU && (this._DecalMapEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(UU) {
        this._AmbientTextureEnabled !== UU && (this._AmbientTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(UU) {
        this._OpacityTextureEnabled !== UU && (this._OpacityTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(UU) {
        this._ReflectionTextureEnabled !== UU && (this._ReflectionTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(UU) {
        this._EmissiveTextureEnabled !== UU && (this._EmissiveTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(UU) {
        this._SpecularTextureEnabled !== UU && (this._SpecularTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(UU) {
        this._BumpTextureEnabled !== UU && (this._BumpTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(UU) {
        this._LightmapTextureEnabled !== UU && (this._LightmapTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(UU) {
        this._RefractionTextureEnabled !== UU && (this._RefractionTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(UU) {
        this._ColorGradingTextureEnabled !== UU && (this._ColorGradingTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(UU) {
        this._FresnelEnabled !== UU && (this._FresnelEnabled = UU, tU.b.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(UU) {
        this._ClearCoatTextureEnabled !== UU && (this._ClearCoatTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(UU) {
        this._ClearCoatBumpTextureEnabled !== UU && (this._ClearCoatBumpTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(UU) {
        this._ClearCoatTintTextureEnabled !== UU && (this._ClearCoatTintTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(UU) {
        this._SheenTextureEnabled !== UU && (this._SheenTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(UU) {
        this._AnisotropicTextureEnabled !== UU && (this._AnisotropicTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(UU) {
        this._ThicknessTextureEnabled !== UU && (this._ThicknessTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(UU) {
        this._RefractionIntensityTextureEnabled !== UU && (this._RefractionIntensityTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(UU) {
        this._TranslucencyIntensityTextureEnabled !== UU && (this._TranslucencyIntensityTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(UU) {
        this._TranslucencyColorTextureEnabled !== UU && (this._TranslucencyColorTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(UU) {
        this._IridescenceTextureEnabled !== UU && (this._IridescenceTextureEnabled = UU, tU.b.MarkAllMaterialsAsDirty(1))
      }
    }
    aU._DiffuseTextureEnabled = !0, aU._BaseWeightTextureEnabled = !0, aU._BaseDiffuseRoughnessTextureEnabled = !0, aU._DetailTextureEnabled = !0, aU._DecalMapEnabled = !0, aU._AmbientTextureEnabled = !0, aU._OpacityTextureEnabled = !0, aU._ReflectionTextureEnabled = !0, aU._EmissiveTextureEnabled = !0, aU._SpecularTextureEnabled = !0, aU._BumpTextureEnabled = !0, aU._LightmapTextureEnabled = !0, aU._RefractionTextureEnabled = !0, aU._ColorGradingTextureEnabled = !0, aU._FresnelEnabled = !0, aU._ClearCoatTextureEnabled = !0, aU._ClearCoatBumpTextureEnabled = !0, aU._ClearCoatTintTextureEnabled = !0, aU._SheenTextureEnabled = !0, aU._AnisotropicTextureEnabled = !0, aU._ThicknessTextureEnabled = !0, aU._RefractionIntensityTextureEnabled = !0, aU._TranslucencyIntensityTextureEnabled = !0, aU._TranslucencyColorTextureEnabled = !0, aU._IridescenceTextureEnabled = !0
  },
  44099: (UU, uU, FU) => {
    FU.d(uU, {
      $: () => CU,
      C: () => iU,
      F: () => yU,
      J: () => cU,
      K: () => KU,
      O: () => WU,
      R: () => XU,
      V: () => rU,
      X: () => jU,
      Y: () => ZU,
      c: () => SU,
      d: () => sU,
      db: () => JU,
      e: () => oU,
      gb: () => RU,
      h: () => bU,
      i: () => qU,
      jb: () => fU,
      m: () => EU,
      nb: () => lU,
      p: () => NU,
      pb: () => mU,
      r: () => LU,
      t: () => eU,
      tb: () => TU,
      vb: () => HU,
      x: () => vU,
      y: () => zU,
      zb: () => xU
    });
    var tU = FU(42047),
      aU = FU(40425),
      gU = FU(43961),
      pU = FU(44102),
      nU = FU(44110);

    function NU(UU, uU, FU) {
      if (!UU || UU.LOGARITHMICDEPTH || UU.indexOf && UU.indexOf("LOGARITHMICDEPTH") >= 0) {
        const UU = FU.activeCamera;
        1 === UU.mode && tU.c.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), uU.setFloat("logarithmicDepthConstant", 2 / (Math.log(UU.maxZ + 1) / Math.LN2))
      }
    }
    const dU = {
        r: 0,
        g: 0,
        b: 0
      },
      AU = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function oU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      FU && UU.fogEnabled && (!uU || uU.applyFog) && 0 !== UU.fogMode && (FU.setFloat4("vFogInfos", UU.fogMode, UU.fogStart, UU.fogEnd, UU.fogDensity), tU ? (UU.fogColor.toLinearSpaceToRef(dU, UU.uL().useExactSrgbConversions), FU.setColor3("vFogColor", dU)) : FU.setColor3("vFogColor", UU.fogColor))
    }

    function WU(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
      const oU = UU.numMaxInfluencers || UU.numInfluencers;
      return oU <= 0 ? 0 : (uU.push("#define MORPHTARGETS"), UU.hasPositions && uU.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), UU.hasNormals && uU.push("#define MORPHTARGETTEXTURE_HASNORMALS"), UU.hasTangents && uU.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), UU.hasUVs && uU.push("#define MORPHTARGETTEXTURE_HASUVS"), UU.hasUV2s && uU.push("#define MORPHTARGETTEXTURE_HASUV2S"), UU.hasColors && uU.push("#define MORPHTARGETTEXTURE_HASCOLORS"), UU.supportsPositions && aU && uU.push("#define MORPHTARGETS_POSITION"), UU.supportsNormals && gU && uU.push("#define MORPHTARGETS_NORMAL"), UU.supportsTangents && pU && uU.push("#define MORPHTARGETS_TANGENT"), UU.supportsUVs && nU && uU.push("#define MORPHTARGETS_UV"), UU.supportsUV2s && NU && uU.push("#define MORPHTARGETS_UV2"), UU.supportsColors && dU && uU.push("#define MORPHTARGETS_COLOR"), uU.push("#define NUM_MORPH_INFLUENCERS " + oU), UU.isUsingTextureForTargets && uU.push("#define MORPHTARGETS_TEXTURE"), AU.NUM_MORPH_INFLUENCERS = oU, AU.NORMAL = gU, AU.TANGENT = pU, AU.UV = nU, AU.UV2 = NU, AU.COLOR = dU, KU(FU, tU, AU, aU), oU)
    }

    function KU(UU, uU, FU) {
      let gU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const pU = FU.NUM_MORPH_INFLUENCERS;
      if (pU > 0 && aU.e.LastCreatedEngine) {
        const nU = aU.e.LastCreatedEngine.getCaps().maxVertexAttribs,
          NU = uU.morphTargetManager;
        if (NU?.isUsingTextureForTargets) return;
        const dU = NU && NU.supportsPositions && gU,
          AU = NU && NU.supportsNormals && FU.NORMAL,
          oU = NU && NU.supportsTangents && FU.TANGENT,
          WU = NU && NU.supportsUVs && FU.UV1,
          KU = NU && NU.supportsUV2s && FU.UV2,
          xU = NU && NU.supportsColors && FU.VERTEXCOLOR;
        for (let FU = 0; FU < pU; FU++) dU && UU.push("position" + FU), AU && UU.push("normal" + FU), oU && UU.push("tangent" + FU), WU && UU.push("uv_" + FU), KU && UU.push("uv2_" + FU), xU && UU.push("color" + FU), UU.length > nU && tU.c.Error("Cannot add more vertex attributes for mesh " + uU.name)
      }
    }

    function xU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      UU.push("world0"), UU.push("world1"), UU.push("world2"), UU.push("world3"), uU && (UU.push("previousWorld0"), UU.push("previousWorld1"), UU.push("previousWorld2"), UU.push("previousWorld3"))
    }

    function LU(UU, uU) {
      const FU = UU.morphTargetManager;
      UU && FU && uU.setFloatArray("morphTargetInfluences", FU.influences)
    }

    function eU(UU, uU) {
      uU.bindToEffect(UU, "Scene")
    }

    function bU(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        NU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        dU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        AU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        oU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        WU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (UU.texturesEnabled && aU && nU.e.ReflectionTextureEnabled) {
        if (FU.cFU("reflectionMatrix", aU.getReflectionTextureMatrix()), FU.updateFloat2("vReflectionInfos", aU.level * UU.iblIntensity, WU), NU && aU.boundingBoxSize) {
          const UU = aU;
          FU.updateVector3("vReflectionPosition", UU.boundingBoxPosition), FU.updateVector3("vReflectionSize", UU.boundingBoxSize)
        }
        if (gU) {
          const UU = aU.getSize().width;
          FU.updateFloat2("vReflectionFilteringInfo", UU, Math.log2(UU))
        }
        if (AU && !uU.USEIRRADIANCEMAP) {
          const UU = aU.sphericalPolynomial;
          if (uU.USESPHERICALFROMREFLECTIONMAP && UU)
            if (uU.SPHERICAL_HARMONICS) {
              const uU = UU.preScaledHarmonics;
              FU.updateVector3("vSphericalL00", uU.l00), FU.updateVector3("vSphericalL1_1", uU.l1_1), FU.updateVector3("vSphericalL10", uU.l10), FU.updateVector3("vSphericalL11", uU.l11), FU.updateVector3("vSphericalL2_2", uU.l2_2), FU.updateVector3("vSphericalL2_1", uU.l2_1), FU.updateVector3("vSphericalL20", uU.l20), FU.updateVector3("vSphericalL21", uU.l21), FU.updateVector3("vSphericalL22", uU.l22)
            } else FU.updateFloat3("vSphericalX", UU.x.x, UU.x.y, UU.x.z), FU.updateFloat3("vSphericalY", UU.y.x, UU.y.y, UU.y.z), FU.updateFloat3("vSphericalZ", UU.z.x, UU.z.y, UU.z.z), FU.updateFloat3("vSphericalXX_ZZ", UU.xx.x - UU.zz.x, UU.xx.y - UU.zz.y, UU.xx.z - UU.zz.z), FU.updateFloat3("vSphericalYY_ZZ", UU.yy.x - UU.zz.x, UU.yy.y - UU.zz.y, UU.yy.z - UU.zz.z), FU.updateFloat3("vSphericalZZ", UU.zz.x, UU.zz.y, UU.zz.z), FU.updateFloat3("vSphericalXY", UU.xy.x, UU.xy.y, UU.xy.z), FU.updateFloat3("vSphericalYZ", UU.yz.x, UU.yz.y, UU.yz.z), FU.updateFloat3("vSphericalZX", UU.zx.x, UU.zx.y, UU.zx.z)
        } else dU && uU.USEIRRADIANCEMAP && uU.USE_IRRADIANCE_DOMINANT_DIRECTION && aU.irradianceTexture && FU.updateVector3("vReflectionDominantDirection", aU.irradianceTexture._dominantDirection);
        pU && FU.updateFloat3("vReflectionMicrosurfaceInfos", aU.getSize().width, aU.lodGenerationScale, aU.lodGenerationOffset)
      }
      oU && FU.updateColor3("vReflectionColor", tU)
    }

    function qU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (tU && nU.e.ReflectionTextureEnabled) {
        uU.LODBASEDMICROSFURACE ? FU.setTexture("reflectionSampler", tU) : (FU.setTexture("reflectionSampler", tU._lodTextureMid || tU), FU.setTexture("reflectionSamplerLow", tU._lodTextureLow || tU), FU.setTexture("reflectionSamplerHigh", tU._lodTextureHigh || tU)), uU.USEIRRADIANCEMAP && FU.setTexture("irradianceSampler", tU.irradianceTexture);
        const gU = UU.iblCdfGenerator;
        aU && gU && FU.setTexture("icdfSampler", gU.getIcdfTexture())
      }
    }

    function CU(UU, uU, FU) {
      uU._needUVs = !0, uU[FU] = !0, UU.optimizeUVAllocation && UU.getTextureMatrix().isIdentityAs3x2() ? (uU[FU + "DIRECTUV"] = UU.coordinatesIndex + 1, uU["MAINUV" + (UU.coordinatesIndex + 1)] = !0) : uU[FU + "DIRECTUV"] = 0
    }

    function vU(UU, uU, FU) {
      const tU = UU.getTextureMatrix();
      uU.cFU(FU + "Matrix", tU)
    }

    function iU(UU, uU, FU) {
      FU.BAKED_VERTEX_ANIMATION_TEXTURE && FU.INSTANCES && UU.push("bakedVertexAnimationSettingsInstanced")
    }

    function sU(UU, uU, FU) {
      var tU;
      if (uU && UU && (UU.computeBonesUsingShaders && uU._bonesComputationForcedToCPU && (UU.computeBonesUsingShaders = !1), UU.useBones && UU.computeBonesUsingShaders && UU.skeleton)) {
        const aU = UU.skeleton;
        if (aU.isUsingTextureForMatrices && uU.getUniformIndex("boneTextureInfo") > -1) {
          const FU = aU.getTransformMatrixTexture(UU);
          uU.setTexture("boneSampler", FU), uU.setFloat2("boneTextureInfo", aU._textureWidth, aU._textureHeight)
        } else {
          const gU = aU.getTransformMatrices(UU);
          gU && (uU.setMatrices("mBones", gU), FU && UU.vY().prePassRenderer && UU.vY().prePassRenderer.getIndex(2) && (FU.previousBones[UU.uniqueId] || (FU.previousBones[UU.uniqueId] = gU.slice()), uU.setMatrices("mPreviousBones", FU.previousBones[UU.uniqueId]), tU = gU, FU.previousBones[UU.uniqueId].set(tU)))
        }
      }
    }

    function GU(UU, uU, FU, tU, aU) {
      let gU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      UU._bindLight(uU, FU, tU, aU, gU)
    }
    const PU = 4,
      hU = new WeakMap;

    function EU(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const gU = Math.min(uU.lightSources.length, aU);
      for (let pU = 0; pU < gU; pU++) {
        GU(uU.lightSources[pU], pU, UU, FU, "boolean" === typeof tU ? tU : tU.SPECULARTERM, uU.receiveShadows)
      }
    }

    function yU(UU, uU, FU, tU) {
      FU.NUM_BONE_INFLUENCERS > 0 && (tU.addCPUSkinningFallback(0, uU), UU.push("matricesIndices"), UU.push("matricesWeights"), FU.NUM_BONE_INFLUENCERS > 4 && (UU.push("matricesIndicesExtra"), UU.push("matricesWeightsExtra")))
    }

    function cU(UU, uU) {
      (uU.INSTANCES || uU.THIN_INSTANCES) && xU(UU, !!uU.PREPASS_VELOCITY), uU.INSTANCESCOLOR && UU.push("instanceColor")
    }

    function zU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aU = 0;
      for (let gU = 0; gU < FU && UU["LIGHT" + gU]; gU++) gU > 0 && (aU = tU + gU, uU.addFallback(aU, "LIGHT" + gU)), UU.SHADOWS || (UU["SHADOW" + gU] && uU.addFallback(tU, "SHADOW" + gU), UU["SHADOWPCF" + gU] && uU.addFallback(tU, "SHADOWPCF" + gU), UU["SHADOWPCSS" + gU] && uU.addFallback(tU, "SHADOWPCSS" + gU), UU["SHADOWPOISSON" + gU] && uU.addFallback(tU, "SHADOWPOISSON" + gU), UU["SHADOWESM" + gU] && uU.addFallback(tU, "SHADOWESM" + gU), UU["SHADOWCLOSEESM" + gU] && uU.addFallback(tU, "SHADOWCLOSEESM" + gU));
      return aU
    }

    function JU(UU, uU, FU, tU, aU, gU, pU) {
      let nU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        NU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        dU = arguments.length > 9 ? arguments[9] : void 0,
        AU = arguments.length > 10 ? arguments[10] : void 0;
      if (pU._areMiscDirty) {
        pU.LOGARITHMICDEPTH = FU, pU.POINTSIZE = tU, pU.FOG = aU && function(UU, uU) {
          return uU.fogEnabled && UU.applyFog && 0 !== uU.fogMode
        }(UU, uU), pU.NONUNIFORMSCALING = UU.nonUniformScaling, pU.ALPHATEST = gU, pU.DECAL_AFTER_DETAIL = nU, pU.USE_VERTEX_PULLING = NU, pU.RIGHT_HANDED = uU.useRightHandedSystem;
        const oU = NU ? dU?.geometry?.getIndexBuffer() : null,
          WU = !!dU && dU.isUnIndexed;
        pU.VERTEX_PULLING_USE_INDEX_BUFFER = !!oU && !WU, pU.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!oU || WU) && oU.is32Bits, pU.VERTEXOUTPUT_INVARIANT = !!AU
      }
    }

    function SU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!UU.lightsEnabled || tU) return !0;
      const aU = uU.lightSources,
        gU = Math.min(aU.length, FU);
      for (let pU = 0; pU < gU; pU++)
        if (!aU[pU].areLightTexturesReady()) return !1;
      return !0
    }

    function ZU(UU, uU, FU, aU) {
      let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!FU._areLightsDirty) return FU._needNormals;
      const nU = gU;
      gU = function(UU, uU) {
        const FU = UU.uL().getCaps().maxUniformBuffersPerShaderStage;
        if (null == FU) return uU;
        const tU = Math.max(FU - PU, 1);
        return Math.min(uU, tU)
      }(UU, gU);
      let NU = 0;
      const dU = {
        needNormals: FU._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (UU.lightsEnabled && !pU) {
        uU.lightSources.length > gU && gU < nU && function(UU, uU, FU, aU) {
          let gU = hU.get(UU);
          gU || (gU = new Set, hU.set(UU, gU)), gU.has(aU) || (gU.add(aU), tU.c.Warn(`maxSimultaneousLights is ${uU} but this engine supports at most ${FU} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${aU} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${aU+PU} uniform buffers, over the device limit of ${UU.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${FU}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${FU} or less to silence this warning.`))
        }(UU.uL(), nU, gU, Math.min(uU.lightSources.length, nU));
        for (const tU of uU.lightSources)
          if (QU(UU, uU, tU, NU, FU, aU, dU), NU++, NU === gU) break
      }
      FU.SPECULARTERM = dU.specularEnabled, FU.SHADOWS = dU.shadowEnabled;
      const AU = Math.max(gU, FU.MAXLIGHTCOUNT || 0);
      for (let tU = NU; tU < AU; tU++) void 0 !== FU["LIGHT" + tU] && (FU["LIGHT" + tU] = !1, FU["HEMILIGHT" + tU] = !1, FU["POINTLIGHT" + tU] = !1, FU["DIRLIGHT" + tU] = !1, FU["SPOTLIGHT" + tU] = !1, FU["AREALIGHT" + tU] = !1, FU["CLUSTLIGHT" + tU] = !1, FU["SHADOW" + tU] = !1, FU["SHADOWCSM" + tU] = !1, FU["SHADOWCSMDEBUG" + tU] = !1, FU["SHADOWCSMNUM_CASCADES" + tU] = !1, FU["SHADOWCSMUSESHADOWMAXZ" + tU] = !1, FU["SHADOWCSMNOBLEND" + tU] = !1, FU["SHADOWCSM_RIGHTHANDED" + tU] = !1, FU["SHADOWPCF" + tU] = !1, FU["SHADOWPCSS" + tU] = !1, FU["SHADOWPOISSON" + tU] = !1, FU["SHADOWESM" + tU] = !1, FU["SHADOWCLOSEESM" + tU] = !1, FU["SHADOWCUBE" + tU] = !1, FU["SHADOWLOWQUALITY" + tU] = !1, FU["SHADOWMEDIUMQUALITY" + tU] = !1);
      FU.LIGHTCOUNT = NU, FU.MAXLIGHTCOUNT = gU;
      const oU = UU.uL().getCaps();
      return void 0 === FU.SHADOWFLOAT && (dU.needRebuild = !0), FU.SHADOWFLOAT = dU.shadowEnabled && (oU.textureFloatRender && oU.textureFloatLinearFiltering || oU.textureHalfFloatRender && oU.textureHalfFloatLinearFiltering), FU.LIGHTMAPEXCLUDED = dU.lightmapMode, dU.needRebuild && FU.rebuild(), dU.needNormals
    }

    function jU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (uU && nU.e.ReflectionTextureEnabled) {
        if (!uU.isReadyOrNotBlocking()) return !1;
        FU._needNormals = !0, FU.REFLECTION = !0, FU.GAMMAREFLECTION = uU.gammaSpace, FU.RGBDREFLECTION = uU.isRGBD, FU.LODINREFLECTIONALPHA = uU.lodLevelInAlpha, FU.LINEARSPECULARREFLECTION = uU.linearSpecularLOD, FU.USEIRRADIANCEMAP = !1, FU.LODBASEDMICROSFURACE = UU.uL().getCaps().textureLOD;
        const pU = UU.uL();
        switch (tU && aU > 0 ? (FU.NUM_SAMPLES = "" + aU, pU._features.needTypeSuffixInShaderConstants && (FU.NUM_SAMPLES = FU.NUM_SAMPLES + "u"), FU.REALTIME_FILTERING = !0, UU.iblCdfGenerator && (FU.IBL_CDF_FILTERING = !0)) : FU.REALTIME_FILTERING = !1, FU.INVERTCUBICMAP = 6 === uU.coordinatesMode, FU.REFLECTIONMAP_3D = uU.isCube, FU.REFLECTIONMAP_OPPOSITEZ = FU.REFLECTIONMAP_3D && UU.useRightHandedSystem ? !uU.invertZ : uU.invertZ, FU.REFLECTIONMAP_CUBIC = !1, FU.REFLECTIONMAP_EXPLICIT = !1, FU.REFLECTIONMAP_PLANAR = !1, FU.REFLECTIONMAP_PROJECTION = !1, FU.REFLECTIONMAP_SKYBOX = !1, FU.REFLECTIONMAP_SPHERICAL = !1, FU.REFLECTIONMAP_EQUIRECTANGULAR = !1, FU.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, FU.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, uU.coordinatesMode) {
          case 0:
            FU.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            FU.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            FU.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            FU.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            FU.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            FU.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            FU.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            FU.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            FU.REFLECTIONMAP_CUBIC = !0, FU.USE_LOCAL_REFLECTIONMAP_CUBIC = !!uU.boundingBoxSize
        }
        5 !== uU.coordinatesMode && (uU.irradianceTexture ? (FU.USEIRRADIANCEMAP = !0, FU.USESPHERICALFROMREFLECTIONMAP = !1, FU.USESPHERICALINVERTEX = !1, uU.irradianceTexture._dominantDirection ? FU.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : FU.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : uU.isCube && (FU.USESPHERICALFROMREFLECTIONMAP = !0, FU.USEIRRADIANCEMAP = !1, FU.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, FU.USESPHERICALINVERTEX = gU))
      } else FU.REFLECTION = !1, FU.REFLECTIONMAP_3D = !1, FU.REFLECTIONMAP_SPHERICAL = !1, FU.REFLECTIONMAP_PLANAR = !1, FU.REFLECTIONMAP_CUBIC = !1, FU.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, FU.REFLECTIONMAP_PROJECTION = !1, FU.REFLECTIONMAP_SKYBOX = !1, FU.REFLECTIONMAP_EXPLICIT = !1, FU.REFLECTIONMAP_EQUIRECTANGULAR = !1, FU.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, FU.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, FU.INVERTCUBICMAP = !1, FU.USESPHERICALFROMREFLECTIONMAP = !1, FU.USEIRRADIANCEMAP = !1, FU.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, FU.USESPHERICALINVERTEX = !1, FU.REFLECTIONMAP_OPPOSITEZ = !1, FU.LODINREFLECTIONALPHA = !1, FU.GAMMAREFLECTION = !1, FU.RGBDREFLECTION = !1, FU.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function QU(UU, uU, FU, tU, aU, pU, nU) {
      switch (nU.needNormals = !0, void 0 === aU["LIGHT" + tU] && (nU.needRebuild = !0), aU["LIGHT" + tU] = !0, aU["SPOTLIGHT" + tU] = !1, aU["HEMILIGHT" + tU] = !1, aU["POINTLIGHT" + tU] = !1, aU["DIRLIGHT" + tU] = !1, aU["AREALIGHT" + tU] = !1, aU["CLUSTLIGHT" + tU] = !1, FU.prepareLightSpecificDefines(aU, tU), aU["LIGHT_FALLOFF_PHYSICAL" + tU] = !1, aU["LIGHT_FALLOFF_GLTF" + tU] = !1, aU["LIGHT_FALLOFF_STANDARD" + tU] = !1, FU.falloffType) {
        case gU.b.FALLOFF_GLTF:
          aU["LIGHT_FALLOFF_GLTF" + tU] = !0;
          break;
        case gU.b.FALLOFF_PHYSICAL:
          aU["LIGHT_FALLOFF_PHYSICAL" + tU] = !0;
          break;
        case gU.b.FALLOFF_STANDARD:
          aU["LIGHT_FALLOFF_STANDARD" + tU] = !0
      }
      if (pU && !FU.specular.equalsFloats(0, 0, 0) && (nU.specularEnabled = !0), aU["SHADOW" + tU] = !1, aU["SHADOWCSM" + tU] = !1, aU["SHADOWCSMDEBUG" + tU] = !1, aU["SHADOWCSMNUM_CASCADES" + tU] = !1, aU["SHADOWCSMUSESHADOWMAXZ" + tU] = !1, aU["SHADOWCSMNOBLEND" + tU] = !1, aU["SHADOWCSM_RIGHTHANDED" + tU] = !1, aU["SHADOWPCF" + tU] = !1, aU["SHADOWPCSS" + tU] = !1, aU["SHADOWPOISSON" + tU] = !1, aU["SHADOWESM" + tU] = !1, aU["SHADOWCLOSEESM" + tU] = !1, aU["SHADOWCUBE" + tU] = !1, aU["SHADOWLOWQUALITY" + tU] = !1, aU["SHADOWMEDIUMQUALITY" + tU] = !1, uU && uU.receiveShadows && UU.shadowsEnabled && FU.shadowEnabled) {
        const uU = FU.getShadowGenerator(UU.activeCamera) ?? FU.getShadowGenerator();
        if (uU) {
          const UU = uU.getShadowMap();
          UU && UU.renderList && UU.renderList.length > 0 && (nU.shadowEnabled = !0, uU.prepareDefines(aU, tU))
        }
      }
      FU.lightmapMode != gU.b.LIGHTMAP_DEFAULT ? (nU.lightmapMode = !0, aU["LIGHTMAPEXCLUDED" + tU] = !0, aU["LIGHTMAPNOSPECULAR" + tU] = FU.lightmapMode == gU.b.LIGHTMAP_SHADOWSONLY) : (aU["LIGHTMAPEXCLUDED" + tU] = !1, aU["LIGHTMAPNOSPECULAR" + tU] = !1)
    }

    function rU(UU, uU, FU, tU, aU) {
      let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        nU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        NU = function(UU, uU) {
          let FU = !1;
          if (UU.activeCamera) {
            const tU = uU.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              aU = uU.CAMERA_PERSPECTIVE ? 1 : 0,
              gU = 1 === UU.activeCamera.mode ? 1 : 0,
              pU = 0 === UU.activeCamera.mode ? 1 : 0;
            (tU ^ gU || aU ^ pU) && (uU.CAMERA_ORTHOGRAPHIC = 1 === gU, uU.CAMERA_PERSPECTIVE = 1 === pU, FU = !0)
          }
          return FU
        }(UU, tU);
      !1 !== gU && (NU = (0, pU.h)(FU, UU, tU)), tU.DEPTHPREPASS !== !uU.getColorWrite() && (tU.DEPTHPREPASS = !tU.DEPTHPREPASS, NU = !0), tU.INSTANCES !== aU && (tU.INSTANCES = aU, NU = !0), tU.THIN_INSTANCES !== nU && (tU.THIN_INSTANCES = nU, NU = !0), NU && tU.markAsUnprocessed()
    }
    const IU = 40,
      kU = 64,
      BU = new WeakMap,
      MU = new WeakSet;

    function XU(UU, uU, FU, aU) {
      let gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        nU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!uU._areAttributesDirty && uU._needNormals === uU._normals && uU._needUVs === uU._uvs) return !1;
      uU._normals = uU._needNormals, uU._uvs = uU._needUVs, uU.NORMAL = uU._needNormals && UU.isVerticesDataPresent("normal"), uU._needNormals && UU.isVerticesDataPresent("tangent") && (uU.TANGENT = !0);
      for (let tU = 1; tU <= 6; ++tU) uU["UV" + tU] = !!uU._needUVs && UU.isVerticesDataPresent(`uv${1===tU?"":tU}`);
      if (FU) {
        const FU = UU.useVertexColors && UU.isVerticesDataPresent("color");
        uU.VERTEXCOLOR = FU, uU.VERTEXALPHA = UU.hasVertexAlpha && FU && pU
      }
      return UU.isVerticesDataPresent("instanceColor") && (UU.QdU || UU.hasThinInstances) && (uU.INSTANCESCOLOR = !0), aU && function(UU, uU) {
        if (UU.useBones && UU.computeBonesUsingShaders && UU.skeleton) {
          uU.NUM_BONE_INFLUENCERS = UU.numBoneInfluencers;
          const FU = void 0 !== uU.BONETEXTURE;
          if (UU.skeleton.isUsingTextureForMatrices && FU) uU.BONETEXTURE = !0;
          else {
            uU.BonesPerMesh = UU.skeleton.bones.length + 1, uU.BONETEXTURE = !FU && void 0;
            const aU = UU.vY(),
              gU = aU.prePassRenderer;
            if (gU && gU.enabled) {
              const FU = -1 === gU.excludedSkinnedMesh.indexOf(UU);
              uU.BONES_VELOCITY_ENABLED = FU
            }
            const pU = !0 === uU.MULTIVIEW,
              nU = 2 * uU.BonesPerMesh + (pU ? 1 : 0);
            if (BU.get(UU.skeleton) !== nU) {
              BU.set(UU.skeleton, nU);
              const FU = aU.uL().getCaps().maxVertexUniformVectors;
              if (FU && !MU.has(UU.skeleton)) {
                const aU = 4 * uU.BonesPerMesh,
                  gU = pU ? kU : IU,
                  nU = Math.max(FU - gU, 0);
                (aU > nU || pU && 3 * aU > FU) && (MU.add(UU.skeleton), tU.c.Warn(`Skeleton "${UU.skeleton.name}": ${UU.skeleton.bones.length} bones stored as vertex uniforms use ${aU} of ~${nU} usable uniform vectors${pU?" (multiview)":""} on a device reporting ${FU}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else uU.NUM_BONE_INFLUENCERS = 0, uU.BonesPerMesh = 0, void 0 !== uU.BONETEXTURE && (uU.BONETEXTURE = !1)
      }(UU, uU), gU && function(UU, uU) {
        const FU = UU.morphTargetManager;
        FU ? (uU.MORPHTARGETS_UV = FU.supportsUVs && uU.UV1, uU.MORPHTARGETS_UV2 = FU.supportsUV2s && uU.UV2, uU.MORPHTARGETS_TANGENT = FU.supportsTangents && uU.TANGENT, uU.MORPHTARGETS_NORMAL = FU.supportsNormals && uU.NORMAL, uU.MORPHTARGETS_POSITION = FU.supportsPositions, uU.MORPHTARGETS_COLOR = FU.supportsColors, uU.MORPHTARGETTEXTURE_HASUVS = FU.hasUVs, uU.MORPHTARGETTEXTURE_HASUV2S = FU.hasUV2s, uU.MORPHTARGETTEXTURE_HASTANGENTS = FU.hasTangents, uU.MORPHTARGETTEXTURE_HASNORMALS = FU.hasNormals, uU.MORPHTARGETTEXTURE_HASPOSITIONS = FU.hasPositions, uU.MORPHTARGETTEXTURE_HASCOLORS = FU.hasColors, uU.NUM_MORPH_INFLUENCERS = FU.numMaxInfluencers || FU.numInfluencers, uU.MORPHTARGETS = uU.NUM_MORPH_INFLUENCERS > 0, uU.MORPHTARGETS_TEXTURE = FU.isUsingTextureForTargets) : (uU.MORPHTARGETS_UV = !1, uU.MORPHTARGETS_UV2 = !1, uU.MORPHTARGETS_TANGENT = !1, uU.MORPHTARGETS_NORMAL = !1, uU.MORPHTARGETS_POSITION = !1, uU.MORPHTARGETS_COLOR = !1, uU.MORPHTARGETTEXTURE_HASUVS = !1, uU.MORPHTARGETTEXTURE_HASUV2S = !1, uU.MORPHTARGETTEXTURE_HASTANGENTS = !1, uU.MORPHTARGETTEXTURE_HASNORMALS = !1, uU.MORPHTARGETTEXTURE_HASPOSITIONS = !1, uU.MORPHTARGETTEXTURE_HAS_COLORS = !1, uU.MORPHTARGETS = !1, uU.NUM_MORPH_INFLUENCERS = 0)
      }(UU, uU), nU && function(UU, uU) {
        const FU = UU.bakedVertexAnimationManager;
        uU.BAKED_VERTEX_ANIMATION_TEXTURE = !(!FU || !FU.isEnabled)
      }(UU, uU), !0
    }

    function RU(UU, uU) {
      if (UU.activeCamera) {
        const FU = uU.MULTIVIEW;
        uU.MULTIVIEW = null !== UU.activeCamera.outputRenderTarget && UU.activeCamera.outputRenderTarget.getViewCount() > 1, uU.MULTIVIEW != FU && uU.markAsUnprocessed()
      }
    }

    function fU(UU, uU, FU) {
      const tU = uU.ORDER_INDEPENDENT_TRANSPARENCY,
        aU = uU.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      uU.ORDER_INDEPENDENT_TRANSPARENCY = UU.useOrderIndependentTransparency && FU, uU.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !UU.uL().getCaps().textureFloatLinearFiltering, tU === uU.ORDER_INDEPENDENT_TRANSPARENCY && aU === uU.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || uU.markAsUnprocessed()
    }

    function lU(UU, uU, FU) {
      const tU = uU.PREPASS;
      if (!uU._arePrePassDirty) return;
      const aU = [{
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
      if (UU.prePassRenderer && UU.prePassRenderer.enabled && FU) {
        uU.PREPASS = !0, uU.SCENE_MRT_COUNT = UU.prePassRenderer.mrtCount, uU.PREPASS_NORMAL_WORLDSPACE = UU.prePassRenderer.generateNormalsInWorldSpace, uU.PREPASS_COLOR = !0, uU.PREPASS_COLOR_INDEX = 0;
        for (let FU = 0; FU < aU.length; FU++) {
          const tU = UU.prePassRenderer.getIndex(aU[FU].type); - 1 !== tU ? (uU[aU[FU].define] = !0, uU[aU[FU].index] = tU) : uU[aU[FU].define] = !1
        }
      } else {
        uU.PREPASS = !1;
        for (let UU = 0; UU < aU.length; UU++) uU[aU[UU].define] = !1
      }
      uU.PREPASS != tU && (uU.markAsUnprocessed(), uU.markAsImageProcessingDirty())
    }

    function OU(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        nU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        NU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        dU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      aU && aU.push("Light" + UU), gU || (uU.push("vLightData" + UU, "vLightDiffuse" + UU, "vLightSpecular" + UU, "vLightDirection" + UU, "vLightWidth" + UU, "vLightHeight" + UU, "vLightFalloff" + UU, "vLightGround" + UU, "vSliceData" + UU, "vSliceRanges" + UU, "lightMatrix" + UU, "shadowsInfo" + UU, "depthValues" + UU), FU.push("shadowTexture" + UU), FU.push("depthTexture" + UU), uU.push("viewFrustumZ" + UU, "cascadeBlendFactor" + UU, "lightSizeUVCorrection" + UU, "depthCorrection" + UU, "penumbraDarkness" + UU, "frustumLengths" + UU), tU && (FU.push("projectionLightTexture" + UU), uU.push("textureProjectionMatrix" + UU)), pU && FU.push("iesLightTexture" + UU), NU && FU.push("rectAreaLightEmissionTexture" + UU), nU && (FU.push("lightDataTexture" + UU), dU || FU.push("tileMaskTexture" + UU)))
    }

    function TU(UU, uU, FU) {
      const tU = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      FU && tU.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), UU.push(...tU);
      uU.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function HU(UU, uU, FU) {
      let tU, aU, gU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        pU = null;
      if (UU.uniformsNames) {
        const nU = UU;
        tU = nU.uniformsNames, aU = nU.uniformBuffersNames, uU = nU.samplers, FU = nU.defines, gU = nU.maxSimultaneousLights || 0, pU = nU.shaderLanguage ?? null
      } else tU = UU, uU || (uU = []);
      for (let nU = 0; nU < gU && FU["LIGHT" + nU]; nU++) OU(nU, tU, uU, FU["PROJECTEDLIGHTTEXTURE" + nU], aU, !1, FU["IESLIGHTTEXTURE" + nU], FU["CLUSTLIGHT" + nU], FU["RECTAREALIGHTEMISSIONTEXTURE" + nU], 1 === pU);
      FU.NUM_MORPH_INFLUENCERS && (tU.push("morphTargetInfluences"), tU.push("morphTargetCount")), FU.BAKED_VERTEX_ANIMATION_TEXTURE && (tU.push("bakedVertexAnimationSettings"), tU.push("bakedVertexAnimationTextureSizeInverted"), tU.push("bakedVertexAnimationTime"), uU.push("bakedVertexAnimationTexture"))
    }

    function mU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      UU.addUniform("vReflectionInfos", 2), UU.addUniform("reflectionMatrix", 16), uU && UU.addUniform("vReflectionMicrosurfaceInfos", 3), FU && (UU.addUniform("vReflectionPosition", 3), UU.addUniform("vReflectionSize", 3)), tU && (UU.addUniform("vReflectionFilteringInfo", 2), UU.addUniform("vReflectionDominantDirection", 3)), gU && UU.addUniform("vReflectionColor", 3), aU && (UU.addUniform("vSphericalL00", 3), UU.addUniform("vSphericalL1_1", 3), UU.addUniform("vSphericalL10", 3), UU.addUniform("vSphericalL11", 3), UU.addUniform("vSphericalL2_2", 3), UU.addUniform("vSphericalL2_1", 3), UU.addUniform("vSphericalL20", 3), UU.addUniform("vSphericalL21", 3), UU.addUniform("vSphericalL22", 3), UU.addUniform("vSphericalX", 3), UU.addUniform("vSphericalY", 3), UU.addUniform("vSphericalZ", 3), UU.addUniform("vSphericalXX_ZZ", 3), UU.addUniform("vSphericalYY_ZZ", 3), UU.addUniform("vSphericalZZ", 3), UU.addUniform("vSphericalXY", 3), UU.addUniform("vSphericalYZ", 3), UU.addUniform("vSphericalZX", 3))
    }
  },
  44113: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(40401),
      aU = FU(44063);
    class gU extends aU.c {
      constructor(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(UU, uU, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new tU.e, this._storeEffectOnSubMeshes = FU
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(UU, uU) {
        return !!UU && (!this._storeEffectOnSubMeshes || (!UU.LJ || 0 === UU.LJ.length || this.isReadyForSubMesh(UU, UU.LJ[0], uU)))
      }
      _isReadyForSubMesh(UU) {
        const uU = UU.materialDefines;
        return !(this.checkReadyOnEveryCall || !UU.effect || !uU || uU._renderId !== this.vY().getRenderId())
      }
      bindOnlyWorldMatrix(UU) {
        this._activeEffect.setMatrix("world", UU)
      }
      bindOnlyNormalMatrix(UU) {
        this._activeEffect.setMatrix("normalMatrix", UU)
      }
      bind(UU, uU) {
        uU && this.bindForSubMesh(UU, uU, uU.LJ[0])
      }
      _afterBind(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(UU, uU, FU), this.vY()._cachedEffect = uU, FU ? FU._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return FU._drawWrapper._forceRebindOnNextCall || UU.isCachedMaterialInvalid(this, uU, tU)
      }
      dispose(UU, uU, FU) {
        this._activeEffect = void 0, super.dispose(UU, uU, FU)
      }
    }
  },
  44137: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      e: () => aU
    });
    const tU = new WeakMap;

    function aU(UU) {
      const uU = UU.getVertexBuffers();
      if (!uU) return null;
      let FU = tU.get(UU);
      if (FU) {
        let UU = !1;
        for (const tU in uU)
          if (!FU.has(tU)) {
            UU = !0;
            break
          } if (!UU) return FU
      } else FU = new Map, tU.set(UU, FU);
      for (const tU in uU) {
        const UU = uU[tU];
        if (UU) {
          const uU = UU.byteOffset,
            aU = UU.byteStride,
            gU = UU.type,
            pU = UU.normalized;
          FU.set(tU, {
            offset: uU,
            stride: aU,
            type: gU,
            normalized: pU
          })
        }
      }
      return FU
    }

    function gU(UU, uU) {
      uU.forEach(((uU, FU) => {
        const tU = `vp_${FU}_info`;
        UU.setFloat4(tU, uU.offset, uU.stride, uU.type, uU.normalized ? 1 : 0)
      }))
    }
  },
  44086: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      f: () => NU
    });
    var tU = FU(43768),
      aU = FU(40401),
      gU = FU(43775);
    let pU = (() => {
      var UU;
      let uU, FU, aU = [];
      return UU = class {
        static extractMinAndMaxIndexed(UU, uU, FU, tU, aU, gU) {
          for (let pU = FU; pU < FU + tU; pU++) {
            const FU = 3 * uU[pU],
              tU = UU[FU],
              nU = UU[FU + 1],
              NU = UU[FU + 2];
            aU.minimizeInPlaceFromFloats(tU, nU, NU), gU.maximizeInPlaceFromFloats(tU, nU, NU)
          }
        }
        static extractMinAndMax(UU, uU, FU, tU, aU, gU) {
          for (let pU = uU, nU = uU * tU; pU < uU + FU; pU++, nU += tU) {
            const uU = UU[nU],
              FU = UU[nU + 1],
              tU = UU[nU + 2];
            aU.minimizeInPlaceFromFloats(uU, FU, tU), gU.maximizeInPlaceFromFloats(uU, FU, tU)
          }
        }
      }, (() => {
        const pU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [gU.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], FU = [gU.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, tU.j)(UU, null, uU, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: UU => "extractMinAndMaxIndexed" in UU,
            get: UU => UU.extractMinAndMaxIndexed
          },
          metadata: pU
        }, null, aU), (0, tU.j)(UU, null, FU, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: UU => "extractMinAndMax" in UU,
            get: UU => UU.extractMinAndMax
          },
          metadata: pU
        }, null, aU), pU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pU
        }), (0, tU.l)(UU, aU)
      })(), UU
    })();

    function nU(UU, uU, FU, tU) {
      let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const nU = new aU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        NU = new aU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return pU.extractMinAndMaxIndexed(UU, uU, FU, tU, nU, NU), gU && (nU.x -= nU.x * gU.x + gU.y, nU.y -= nU.y * gU.x + gU.y, nU.z -= nU.z * gU.x + gU.y, NU.x += NU.x * gU.x + gU.y, NU.y += NU.y * gU.x + gU.y, NU.z += NU.z * gU.x + gU.y), {
        minimum: nU,
        maximum: NU
      }
    }

    function NU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        gU = arguments.length > 4 ? arguments[4] : void 0;
      const nU = new aU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        NU = new aU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return gU || (gU = 3), pU.extractMinAndMax(UU, uU, FU, gU, nU, NU), tU && (nU.x -= nU.x * tU.x + tU.y, nU.y -= nU.y * tU.x + tU.y, nU.z -= nU.z * tU.x + tU.y, NU.x += NU.x * tU.x + tU.y, NU.y += NU.y * tU.x + tU.y, NU.z += NU.z * tU.x + tU.y), {
        minimum: nU,
        maximum: NU
      }
    }
  },
  44068: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU
    });
    var tU, aU = FU(43903),
      gU = FU(44073),
      pU = FU(44078),
      nU = FU(44086),
      NU = FU(44090),
      dU = FU(43658);
    class AU {
      get materialDefines() {
        const UU = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof UU ? null : UU
      }
      set materialDefines(UU) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = UU
      }
      _getDrawWrapper(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        UU = UU ?? this._engine.currentRenderPassId;
        let FU = this._drawWrappers[UU];
        return !FU && uU && (this._drawWrappers[UU] = FU = new NU.b(this._mesh.vY().uL())), FU
      }
      _removeDrawWrapper(UU) {
        let uU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[UU]?.dispose(uU), this._drawWrappers[UU] = void 0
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
      _setMainDrawWrapperOverride(UU) {
        this._mainDrawWrapperOverride = UU
      }
      setEffect(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const aU = this._drawWrapper;
        aU.setEffect(UU, uU, tU), void 0 !== FU && (aU.materialContext = FU), UU || (aU.defines = null, aU.materialContext = void 0)
      }
      resetDrawCache(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== UU) return void this._removeDrawWrapper(UU, !0, uU);
          for (const UU of this._drawWrappers) UU?.dispose(uU)
        }
        this._drawWrappers = []
      }
      static AddToMesh(UU, uU, FU, tU, aU, gU, pU) {
        return new AU(UU, uU, FU, tU, aU, gU, pU, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(UU, uU, FU, tU, aU, gU, pU) {
        let nU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          NU = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = UU, this.verticesStart = uU, this.verticesCount = FU, this.indexStart = tU, this.indexCount = aU, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = gU, this._renderingMesh = pU || gU, NU && gU.LJ.push(this), this._engine = this._mesh.vY().uL(), this.resetDrawCache(), this._trianglePlanes = [], this._id = gU.LJ.length - 1, nU && (this.refreshBoundingInfo(), gU.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      nD() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.nD() : this._boundingInfo
      }
      setBoundingInfo(UU) {
        return this._boundingInfo = UU, this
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
        const UU = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return UU || this._renderingMesh
      }
      pL() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const uU = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!uU) return UU && this._mesh.vY()._hasDefaultMaterial ? this._mesh.vY().defaultMaterial : null;
        if (this._isMultiMaterial(uU)) {
          const UU = uU.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== UU && (this._currentMaterial = UU, this.resetDrawCache()), UU
        }
        return uU
      }
      _isMultiMaterial(UU) {
        return void 0 !== UU.getSubMaterial
      }
      refreshBoundingInfo() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (UU || (UU = this._renderingMesh.getVerticesData(aU.n.PositionKind)), !UU) return this._boundingInfo = this._mesh.nD(), this;
        const uU = this._renderingMesh.WpU();
        let FU;
        if (0 === this.indexStart && this.indexCount === uU.length) {
          const UU = this._renderingMesh.nD();
          FU = {
            minimum: UU.minimum.clone(),
            maximum: UU.maximum.clone()
          }
        } else FU = (0, nU.e)(UU, uU, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(FU.minimum, FU.maximum) : this._boundingInfo = new pU.e(FU.minimum, FU.maximum), this
      }
      _checkCollision(UU) {
        return this.nD()._checkCollision(UU)
      }
      updateBoundingInfo(UU) {
        let uU = this.nD();
        return uU || (this.refreshBoundingInfo(), uU = this.nD()), uU && uU.update(UU), this
      }
      isInFrustum(UU) {
        const uU = this.nD();
        return !!uU && uU.isInFrustum(UU, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(UU) {
        const uU = this.nD();
        return !!uU && uU.isCompletelyInFrustum(UU)
      }
      render(UU) {
        return this._renderingMesh.render(this, UU, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(UU, uU) {
        if (!this._linesIndexBuffer) {
          const FU = 6 * Math.floor(this.indexCount / 3),
            tU = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(FU) : new Uint16Array(FU);
          let aU = 0;
          if (0 === UU.length)
            for (let UU = this.indexStart; UU < this.indexStart + this.indexCount; UU += 3) tU[aU++] = UU, tU[aU++] = UU + 1, tU[aU++] = UU + 1, tU[aU++] = UU + 2, tU[aU++] = UU + 2, tU[aU++] = UU;
          else
            for (let uU = this.indexStart; uU < this.indexStart + this.indexCount; uU += 3) tU[aU++] = UU[uU], tU[aU++] = UU[uU + 1], tU[aU++] = UU[uU + 1], tU[aU++] = UU[uU + 2], tU[aU++] = UU[uU + 2], tU[aU++] = UU[uU];
          this._linesIndexBuffer = uU.createIndexBuffer(tU), this._linesIndexCount = tU.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(UU) {
        const uU = this.nD();
        return !!uU && UU.intersectsBox(uU.boundingBox)
      }
      intersects(UU, uU, FU, tU, aU) {
        const gU = this.pL();
        if (!gU) return null;
        let pU = 3,
          nU = !1;
        switch (gU.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            pU = 1, nU = !0
        }
        return 4 === gU.fillMode ? FU.length ? this._intersectLines(UU, uU, FU, this._mesh.intersectionThreshold, tU) : this._intersectUnIndexedLines(UU, uU, FU, this._mesh.intersectionThreshold, tU) : !FU.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(UU, uU, FU, tU, aU) : this._intersectTriangles(UU, uU, FU, pU, nU, tU, aU)
      }
      _intersectLines(UU, uU, FU, tU, aU) {
        let pU = null;
        for (let nU = this.indexStart; nU < this.indexStart + this.indexCount; nU += 2) {
          const NU = uU[FU[nU]],
            dU = uU[FU[nU + 1]],
            AU = UU.intersectionSegment(NU, dU, tU);
          if (!(AU < 0) && ((aU || !pU || AU < pU.distance) && (pU = new gU.c(null, null, AU), pU.faceId = nU / 2, aU))) break
        }
        return pU
      }
      _intersectUnIndexedLines(UU, uU, FU, tU, aU) {
        let pU = null;
        for (let nU = this.verticesStart; nU < this.verticesStart + this.verticesCount; nU += 2) {
          const FU = uU[nU],
            NU = uU[nU + 1],
            dU = UU.intersectionSegment(FU, NU, tU);
          if (!(dU < 0) && ((aU || !pU || dU < pU.distance) && (pU = new gU.c(null, null, dU), pU.faceId = nU / 2, aU))) break
        }
        return pU
      }
      _intersectTriangles(UU, uU, FU, tU, aU, gU, pU) {
        let nU = null,
          NU = -1;
        for (let dU = this.indexStart; dU < this.indexStart + this.indexCount - (3 - tU); dU += tU) {
          NU++;
          const tU = FU[dU],
            AU = FU[dU + 1],
            oU = FU[dU + 2];
          if (aU && 4294967295 === oU) {
            dU += 2;
            continue
          }
          const WU = uU[tU],
            KU = uU[AU],
            xU = uU[oU];
          if (!WU || !KU || !xU) continue;
          if (pU && !pU(WU, KU, xU, UU, tU, AU, oU)) continue;
          const LU = UU.intersectsTriangle(WU, KU, xU);
          if (LU) {
            if (LU.distance < 0) continue;
            if ((gU || !nU || LU.distance < nU.distance) && (nU = LU, nU.faceId = NU, gU)) break
          }
        }
        return nU
      }
      _intersectUnIndexedTriangles(UU, uU, FU, tU, aU) {
        let gU = null;
        for (let pU = this.verticesStart; pU < this.verticesStart + this.verticesCount; pU += 3) {
          const FU = uU[pU],
            nU = uU[pU + 1],
            NU = uU[pU + 2];
          if (aU && !aU(FU, nU, NU, UU, -1, -1, -1)) continue;
          const dU = UU.intersectsTriangle(FU, nU, NU);
          if (dU) {
            if (dU.distance < 0) continue;
            if ((tU || !gU || dU.distance < gU.distance) && (gU = dU, gU.faceId = pU / 3, tU)) break
          }
        }
        return gU
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(UU, uU) {
        const FU = new AU(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, UU, uU, !1);
        if (!this.IsGlobal) {
          const UU = this.nD();
          if (!UU) return FU;
          FU._boundingInfo = new pU.e(UU.minimum, UU.maximum)
        }
        return FU
      }
      dispose() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.vY().uL()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const uU = this._mesh.LJ.indexOf(this);
        this._mesh.LJ.splice(uU, 1), this.resetDrawCache(void 0, UU)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(UU, uU, FU, tU, aU) {
        let gU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          pU = Number.MAX_VALUE,
          nU = -Number.MAX_VALUE;
        const NU = (aU || tU).WpU();
        for (let dU = uU; dU < uU + FU; dU++) {
          const UU = NU[dU];
          UU < pU && (pU = UU), UU > nU && (nU = UU)
        }
        return new AU(UU, pU, nU - pU + 1, uU, FU, tU, aU, gU)
      }
    }(tU = AU.prototype).projectToRef ?? (tU.projectToRef = (0, dU.g)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);