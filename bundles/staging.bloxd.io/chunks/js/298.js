export const id = 298;
export const ids = [298];
export const modules = {
  42253: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ, cJ) {
        this.bu = JJ, this.bv = ZJ, this.distance = cJ, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  42270: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ = cJ(38590),
      sJ = cJ(38579),
      nJ = cJ(38584);
    class WJ {
      constructor(JJ, ZJ, cJ) {
        this.vectors = (0, eJ.d)(8, sJ.o.Zero), this.center = sJ.o.Zero(), this.centerWorld = sJ.o.Zero(), this.extendSize = sJ.o.Zero(), this.extendSizeWorld = sJ.o.Zero(), this.directions = (0, eJ.d)(3, sJ.o.Zero), this.vectorsWorld = (0, eJ.d)(8, sJ.o.Zero), this.minimumWorld = sJ.o.Zero(), this.maximumWorld = sJ.o.Zero(), this.minimum = sJ.o.Zero(), this.maximum = sJ.o.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(JJ, ZJ, cJ)
      }
      reConstruct(JJ, ZJ, cJ) {
        const eJ = JJ.x,
          nJ = JJ.y,
          WJ = JJ.z,
          PJ = ZJ.x,
          xJ = ZJ.y,
          FJ = ZJ.z,
          iJ = this.vectors;
        this.minimum.VJJ(eJ, nJ, WJ), this.maximum.VJJ(PJ, xJ, FJ), iJ[0].VJJ(eJ, nJ, WJ), iJ[1].VJJ(PJ, xJ, FJ), iJ[2].VJJ(PJ, nJ, WJ), iJ[3].VJJ(eJ, xJ, WJ), iJ[4].VJJ(eJ, nJ, FJ), iJ[5].VJJ(PJ, xJ, WJ), iJ[6].VJJ(eJ, xJ, FJ), iJ[7].VJJ(PJ, nJ, FJ), ZJ.addToRef(JJ, this.center).scaleInPlace(.5), ZJ.subtractToRef(JJ, this.extendSize).scaleInPlace(.5), this._worldMatrix = cJ || sJ.e.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(JJ) {
        const ZJ = WJ._TmpVector3,
          cJ = this.maximum.subtractToRef(this.minimum, ZJ[0]),
          eJ = cJ.length();
        cJ.normalizeFromLength(eJ);
        const sJ = eJ * JJ,
          nJ = cJ.scaleInPlace(.5 * sJ),
          PJ = this.center.subtractToRef(nJ, ZJ[1]),
          xJ = this.center.addToRef(nJ, ZJ[2]);
        return this.reConstruct(PJ, xJ, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(JJ) {
        const ZJ = this.minimumWorld,
          cJ = this.maximumWorld,
          eJ = this.directions,
          nJ = this.vectorsWorld,
          WJ = this.vectors;
        if (JJ.isIdentity()) {
          ZJ.yV(this.minimum), cJ.yV(this.maximum);
          for (let JJ = 0; JJ < 8; ++JJ) nJ[JJ].yV(WJ[JJ]);
          this.extendSizeWorld.yV(this.extendSize), this.centerWorld.yV(this.center)
        } else {
          ZJ.eJJ(Number.MAX_VALUE), cJ.eJJ(-Number.MAX_VALUE);
          for (let eJ = 0; eJ < 8; ++eJ) {
            const PJ = nJ[eJ];
            sJ.o.TransformCoordinatesToRef(WJ[eJ], JJ, PJ), ZJ.minimizeInPlace(PJ), cJ.maximizeInPlace(PJ)
          }
          cJ.subtractToRef(ZJ, this.extendSizeWorld).scaleInPlace(.5), cJ.addToRef(ZJ, this.centerWorld).scaleInPlace(.5)
        }
        sJ.o.FromArrayToRef(JJ.m, 0, eJ[0]), sJ.o.FromArrayToRef(JJ.m, 4, eJ[1]), sJ.o.FromArrayToRef(JJ.m, 8, eJ[2]), this._worldMatrix = JJ
      }
      isInFrustum(JJ) {
        return WJ.IsInFrustum(this.vectorsWorld, JJ)
      }
      isCompletelyInFrustum(JJ) {
        return WJ.IsCompletelyInFrustum(this.vectorsWorld, JJ)
      }
      intersectsPoint(JJ) {
        const ZJ = this.minimumWorld,
          cJ = this.maximumWorld,
          eJ = ZJ.x,
          sJ = ZJ.y,
          WJ = ZJ.z,
          PJ = cJ.x,
          xJ = cJ.y,
          FJ = cJ.z,
          iJ = JJ.x,
          hJ = JJ.y,
          SJ = JJ.z,
          RJ = -nJ.b;
        return !(PJ - iJ < RJ || RJ > iJ - eJ) && (!(xJ - hJ < RJ || RJ > hJ - sJ) && !(FJ - SJ < RJ || RJ > SJ - WJ))
      }
      intersectsSphere(JJ) {
        return WJ.IntersectsSphere(this.minimumWorld, this.maximumWorld, JJ.centerWorld, JJ.radiusWorld)
      }
      intersectsMinMax(JJ, ZJ) {
        const cJ = this.minimumWorld,
          eJ = this.maximumWorld,
          sJ = cJ.x,
          nJ = cJ.y,
          WJ = cJ.z,
          PJ = eJ.x,
          xJ = eJ.y,
          FJ = eJ.z,
          iJ = JJ.x,
          hJ = JJ.y,
          SJ = JJ.z,
          RJ = ZJ.x,
          CJ = ZJ.y,
          tJ = ZJ.z;
        return !(PJ < iJ || sJ > RJ) && (!(xJ < hJ || nJ > CJ) && !(FJ < SJ || WJ > tJ))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(JJ, ZJ) {
        return JJ.intersectsMinMax(ZJ.minimumWorld, ZJ.maximumWorld)
      }
      static IntersectsSphere(JJ, ZJ, cJ, eJ) {
        const nJ = WJ._TmpVector3[0];
        sJ.o.ClampToRef(cJ, JJ, ZJ, nJ);
        return sJ.o.DistanceSquared(cJ, nJ) <= eJ * eJ
      }
      static IsCompletelyInFrustum(JJ, ZJ) {
        for (let cJ = 0; cJ < 6; ++cJ) {
          const eJ = ZJ[cJ];
          for (let ZJ = 0; ZJ < 8; ++ZJ)
            if (eJ.dotCoordinate(JJ[ZJ]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(JJ, ZJ) {
        for (let cJ = 0; cJ < 6; ++cJ) {
          let eJ = !0;
          const sJ = ZJ[cJ];
          for (let ZJ = 0; ZJ < 8; ++ZJ)
            if (sJ.dotCoordinate(JJ[ZJ]) >= 0) {
              eJ = !1;
              break
            } if (eJ) return !1
        }
        return !0
      }
    }
    WJ._TmpVector3 = (0, eJ.d)(3, sJ.o.Zero)
  },
  42261: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ
    });
    var eJ = cJ(38590),
      sJ = cJ(38579),
      nJ = cJ(42270);
    class WJ {
      constructor(JJ, ZJ, cJ) {
        this.center = sJ.o.Zero(), this.centerWorld = sJ.o.Zero(), this.minimum = sJ.o.Zero(), this.maximum = sJ.o.Zero(), this.reConstruct(JJ, ZJ, cJ)
      }
      reConstruct(JJ, ZJ, cJ) {
        this.minimum.yV(JJ), this.maximum.yV(ZJ);
        const eJ = sJ.o.Distance(JJ, ZJ);
        ZJ.addToRef(JJ, this.center).scaleInPlace(.5), this.radius = .5 * eJ, this._update(cJ || sJ.e.IdentityReadOnly)
      }
      scale(JJ) {
        const ZJ = WJ._TmpVector3,
          cJ = this.maximum.subtractToRef(this.minimum, ZJ[0]),
          eJ = cJ.length();
        cJ.normalizeFromLength(eJ);
        const sJ = eJ * JJ,
          nJ = cJ.scaleInPlace(.5 * sJ),
          PJ = this.center.subtractToRef(nJ, ZJ[1]),
          xJ = this.center.addToRef(nJ, ZJ[2]);
        return this.reConstruct(PJ, xJ, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(JJ) {
        if (JJ.isIdentity()) this.centerWorld.yV(this.center), this.radiusWorld = this.radius;
        else {
          sJ.o.TransformCoordinatesToRef(this.center, JJ, this.centerWorld);
          const ZJ = WJ._TmpVector3[0];
          sJ.o.TransformNormalFromFloatsToRef(1, 1, 1, JJ, ZJ), this.radiusWorld = Math.max(Math.abs(ZJ.x), Math.abs(ZJ.y), Math.abs(ZJ.z)) * this.radius
        }
      }
      isInFrustum(JJ) {
        const ZJ = this.centerWorld,
          cJ = this.radiusWorld;
        for (let eJ = 0; eJ < 6; eJ++)
          if (JJ[eJ].dotCoordinate(ZJ) <= -cJ) return !1;
        return !0
      }
      isCenterInFrustum(JJ) {
        const ZJ = this.centerWorld;
        for (let cJ = 0; cJ < 6; cJ++)
          if (JJ[cJ].dotCoordinate(ZJ) < 0) return !1;
        return !0
      }
      intersectsPoint(JJ) {
        const ZJ = sJ.o.DistanceSquared(this.centerWorld, JJ);
        return !(this.radiusWorld * this.radiusWorld < ZJ)
      }
      static Intersects(JJ, ZJ) {
        const cJ = sJ.o.DistanceSquared(JJ.centerWorld, ZJ.centerWorld),
          eJ = JJ.radiusWorld + ZJ.radiusWorld;
        return !(eJ * eJ < cJ)
      }
      static CreateFromCenterAndRadius(JJ, ZJ, cJ) {
        this._TmpVector3[0].yV(JJ), this._TmpVector3[1].VJJ(0, 0, ZJ), this._TmpVector3[2].yV(JJ), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].VsJ(this._TmpVector3[1]);
        const eJ = new WJ(this._TmpVector3[0], this._TmpVector3[2]);
        return eJ._worldMatrix = cJ || sJ.e.Identity(), eJ
      }
    }
    WJ._TmpVector3 = (0, eJ.d)(3, sJ.o.Zero);
    const PJ = {
        min: 0,
        max: 0
      },
      xJ = {
        min: 0,
        max: 0
      },
      FJ = (JJ, ZJ, cJ) => {
        const eJ = sJ.o.Dot(ZJ.centerWorld, JJ),
          nJ = Math.abs(sJ.o.Dot(ZJ.directions[0], JJ)) * ZJ.extendSize.x + Math.abs(sJ.o.Dot(ZJ.directions[1], JJ)) * ZJ.extendSize.y + Math.abs(sJ.o.Dot(ZJ.directions[2], JJ)) * ZJ.extendSize.z;
        cJ.min = eJ - nJ, cJ.max = eJ + nJ
      },
      iJ = (JJ, ZJ, cJ) => (FJ(JJ, ZJ, PJ), FJ(JJ, cJ, xJ), !(PJ.min > xJ.max || xJ.min > PJ.max));
    class hJ {
      constructor(JJ, ZJ, cJ) {
        this._isLocked = !1, this.boundingBox = new nJ.d(JJ, ZJ, cJ), this.MsJ = new WJ(JJ, ZJ, cJ)
      }
      reConstruct(JJ, ZJ, cJ) {
        this.boundingBox.reConstruct(JJ, ZJ, cJ), this.MsJ.reConstruct(JJ, ZJ, cJ)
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
      set isLocked(JJ) {
        this._isLocked = JJ
      }
      update(JJ) {
        this._isLocked || (this.boundingBox._update(JJ), this.MsJ._update(JJ))
      }
      centerOn(JJ, ZJ) {
        const cJ = hJ._TmpVector3[0].yV(JJ).VsJ(ZJ),
          eJ = hJ._TmpVector3[1].yV(JJ).addInPlace(ZJ);
        return this.boundingBox.reConstruct(cJ, eJ, this.boundingBox.getWorldMatrix()), this.MsJ.reConstruct(cJ, eJ, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(JJ) {
        const ZJ = sJ.o.Minimize(this.minimum, JJ),
          cJ = sJ.o.Maximize(this.maximum, JJ);
        return this.reConstruct(ZJ, cJ, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(JJ) {
        const ZJ = sJ.k.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(ZJ);
        const cJ = sJ.k.Jt[0];
        return sJ.o.TransformCoordinatesToRef(JJ.boundingBox.minimumWorld, ZJ, cJ), this.encapsulate(cJ), sJ.o.TransformCoordinatesToRef(JJ.boundingBox.maximumWorld, ZJ, cJ), this.encapsulate(cJ), this
      }
      scale(JJ) {
        return this.boundingBox.scale(JJ), this.MsJ.scale(JJ), this
      }
      isInFrustum(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === ZJ || 3 === ZJ) && this.MsJ.isCenterInFrustum(JJ)) return !0;
        if (!this.MsJ.isInFrustum(JJ)) return !1;
        return !(1 !== ZJ && 3 !== ZJ) || this.boundingBox.isInFrustum(JJ)
      }
      get diagonalLength() {
        const JJ = this.boundingBox;
        return JJ.maximumWorld.subtractToRef(JJ.minimumWorld, hJ._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(JJ) {
        return this.boundingBox.isCompletelyInFrustum(JJ)
      }
      _checkCollision(JJ) {
        return JJ._canDoCollision(this.MsJ.centerWorld, this.MsJ.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(JJ) {
        return !!this.MsJ.centerWorld && (!!this.MsJ.intersectsPoint(JJ) && !!this.boundingBox.intersectsPoint(JJ))
      }
      intersects(JJ, ZJ) {
        if (!WJ.Intersects(this.MsJ, JJ.MsJ)) return !1;
        if (!nJ.d.Intersects(this.boundingBox, JJ.boundingBox)) return !1;
        if (!ZJ) return !0;
        const cJ = this.boundingBox,
          eJ = JJ.boundingBox;
        return !!iJ(cJ.directions[0], cJ, eJ) && (!!iJ(cJ.directions[1], cJ, eJ) && (!!iJ(cJ.directions[2], cJ, eJ) && (!!iJ(eJ.directions[0], cJ, eJ) && (!!iJ(eJ.directions[1], cJ, eJ) && (!!iJ(eJ.directions[2], cJ, eJ) && (!!iJ(sJ.o.Cross(cJ.directions[0], eJ.directions[0]), cJ, eJ) && (!!iJ(sJ.o.Cross(cJ.directions[0], eJ.directions[1]), cJ, eJ) && (!!iJ(sJ.o.Cross(cJ.directions[0], eJ.directions[2]), cJ, eJ) && (!!iJ(sJ.o.Cross(cJ.directions[1], eJ.directions[0]), cJ, eJ) && (!!iJ(sJ.o.Cross(cJ.directions[1], eJ.directions[1]), cJ, eJ) && (!!iJ(sJ.o.Cross(cJ.directions[1], eJ.directions[2]), cJ, eJ) && (!!iJ(sJ.o.Cross(cJ.directions[2], eJ.directions[0]), cJ, eJ) && (!!iJ(sJ.o.Cross(cJ.directions[2], eJ.directions[1]), cJ, eJ) && !!iJ(sJ.o.Cross(cJ.directions[2], eJ.directions[2]), cJ, eJ))))))))))))))
      }
    }
    hJ._TmpVector3 = (0, eJ.d)(2, sJ.o.Zero)
  },
  42298: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      g: () => xJ,
      k: () => PJ,
      o: () => WJ
    });
    var eJ = cJ(42100),
      sJ = cJ(38579);

    function nJ(JJ) {
      -1 === JJ.indexOf("vClipPlane") && JJ.push("vClipPlane"), -1 === JJ.indexOf("vClipPlane2") && JJ.push("vClipPlane2"), -1 === JJ.indexOf("vClipPlane3") && JJ.push("vClipPlane3"), -1 === JJ.indexOf("vClipPlane4") && JJ.push("vClipPlane4"), -1 === JJ.indexOf("vClipPlane5") && JJ.push("vClipPlane5"), -1 === JJ.indexOf("vClipPlane6") && JJ.push("vClipPlane6")
    }

    function WJ(JJ, ZJ, cJ) {
      const eJ = !!(JJ.clipPlane ?? ZJ.clipPlane),
        sJ = !!(JJ.clipPlane2 ?? ZJ.clipPlane2),
        nJ = !!(JJ.clipPlane3 ?? ZJ.clipPlane3),
        WJ = !!(JJ.clipPlane4 ?? ZJ.clipPlane4),
        PJ = !!(JJ.clipPlane5 ?? ZJ.clipPlane5),
        xJ = !!(JJ.clipPlane6 ?? ZJ.clipPlane6);
      eJ && cJ.push("#define CLIPPLANE"), sJ && cJ.push("#define CLIPPLANE2"), nJ && cJ.push("#define CLIPPLANE3"), WJ && cJ.push("#define CLIPPLANE4"), PJ && cJ.push("#define CLIPPLANE5"), xJ && cJ.push("#define CLIPPLANE6")
    }

    function PJ(JJ, ZJ, cJ) {
      let eJ = !1;
      const sJ = !!(JJ.clipPlane ?? ZJ.clipPlane),
        nJ = !!(JJ.clipPlane2 ?? ZJ.clipPlane2),
        WJ = !!(JJ.clipPlane3 ?? ZJ.clipPlane3),
        PJ = !!(JJ.clipPlane4 ?? ZJ.clipPlane4),
        xJ = !!(JJ.clipPlane5 ?? ZJ.clipPlane5),
        FJ = !!(JJ.clipPlane6 ?? ZJ.clipPlane6);
      return cJ.CLIPPLANE !== sJ && (cJ.CLIPPLANE = sJ, eJ = !0), cJ.CLIPPLANE2 !== nJ && (cJ.CLIPPLANE2 = nJ, eJ = !0), cJ.CLIPPLANE3 !== WJ && (cJ.CLIPPLANE3 = WJ, eJ = !0), cJ.CLIPPLANE4 !== PJ && (cJ.CLIPPLANE4 = PJ, eJ = !0), cJ.CLIPPLANE5 !== xJ && (cJ.CLIPPLANE5 = xJ, eJ = !0), cJ.CLIPPLANE6 !== FJ && (cJ.CLIPPLANE6 = FJ, eJ = !0), eJ
    }

    function xJ(JJ, ZJ, cJ) {
      let eJ = ZJ.clipPlane ?? cJ.clipPlane;
      FJ(JJ, "vClipPlane", eJ), eJ = ZJ.clipPlane2 ?? cJ.clipPlane2, FJ(JJ, "vClipPlane2", eJ), eJ = ZJ.clipPlane3 ?? cJ.clipPlane3, FJ(JJ, "vClipPlane3", eJ), eJ = ZJ.clipPlane4 ?? cJ.clipPlane4, FJ(JJ, "vClipPlane4", eJ), eJ = ZJ.clipPlane5 ?? cJ.clipPlane5, FJ(JJ, "vClipPlane5", eJ), eJ = ZJ.clipPlane6 ?? cJ.clipPlane6, FJ(JJ, "vClipPlane6", eJ)
    }

    function FJ(JJ, ZJ, cJ) {
      if (cJ) {
        const nJ = eJ.d.rM()?.floatingOriginOffset || sJ.o.ZeroReadOnly;
        JJ.setFloat4(ZJ, cJ.normal.x, cJ.normal.y, cJ.normal.z, cJ.d + sJ.o.Dot(cJ.normal, nJ))
      }
    }
  },
  42314: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(JJ, ZJ) {
        this._defines[JJ] || (JJ < this._currentRank && (this._currentRank = JJ), JJ > this._maxRank && (this._maxRank = JJ), this._defines[JJ] = new Array), this._defines[JJ].push(ZJ)
      }
      addCPUSkinningFallback(JJ, ZJ) {
        this._mesh = ZJ, JJ < this._currentRank && (this._currentRank = JJ), JJ > this._maxRank && (this._maxRank = JJ)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(JJ, ZJ) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, JJ = JJ.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), ZJ._bonesComputationForcedToCPU = !0;
          const cJ = this._mesh.rM();
          for (let JJ = 0; JJ < cJ.meshes.length; JJ++) {
            const eJ = cJ.meshes[JJ];
            if (eJ.material) {
              if (eJ.computeBonesUsingShaders && 0 !== eJ.numBoneInfluencers)
                if (eJ.material.getEffect() === ZJ) eJ.computeBonesUsingShaders = !1;
                else if (eJ.TE)
                for (const JJ of eJ.TE) {
                  if (JJ.effect === ZJ) {
                    eJ.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && eJ.computeBonesUsingShaders && eJ.numBoneInfluencers > 0 && (eJ.computeBonesUsingShaders = !1)
          }
        } else {
          const ZJ = this._defines[this._currentRank];
          if (ZJ)
            for (let cJ = 0; cJ < ZJ.length; cJ++) JJ = JJ.replace("#define " + ZJ[cJ], "");
          this._currentRank++
        }
        return JJ
      }
    }
  },
  42243: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => qJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(42042),
      WJ = cJ(38612),
      PJ = cJ(38604),
      xJ = cJ(42248),
      FJ = cJ(42077),
      iJ = cJ(40256),
      hJ = cJ(39268),
      SJ = cJ(42286),
      RJ = cJ(41968);
    let CJ = (() => {
      var JJ;
      let ZJ, cJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, CJ, tJ, gJ = [];
      return JJ = class {
        constructor() {
          this._func = (0, eJ.i)(this, gJ), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(JJ) {
          this._func = JJ
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(JJ) {
          this._backFunc = JJ
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(JJ) {
          this._funcRef = JJ
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(JJ) {
          this._funcMask = JJ
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(JJ) {
          this._opStencilFail = JJ
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(JJ) {
          this._opDepthFail = JJ
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(JJ) {
          this._opStencilDepthPass = JJ
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(JJ) {
          this._backOpStencilFail = JJ
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(JJ) {
          this._backOpDepthFail = JJ
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(JJ) {
          this._backOpStencilDepthPass = JJ
        }
        get mask() {
          return this._mask
        }
        set mask(JJ) {
          this._mask = JJ
        }
        get enabled() {
          return this._enabled
        }
        set enabled(JJ) {
          this._enabled = JJ
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(JJ) {
          RJ.e.Clone((() => JJ), this)
        }
        serialize() {
          return RJ.e.Serialize(this)
        }
        parse(JJ, ZJ, cJ) {
          RJ.e.Parse((() => this), JJ, ZJ, cJ)
        }
      }, (() => {
        const RJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], nJ = [(0, sJ.I)()], WJ = [(0, sJ.I)()], PJ = [(0, sJ.I)()], xJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], iJ = [(0, sJ.I)()], hJ = [(0, sJ.I)()], SJ = [(0, sJ.I)()], CJ = [(0, sJ.I)()], tJ = [(0, sJ.I)()], (0, eJ.h)(JJ, null, ZJ, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: JJ => "func" in JJ,
            get: JJ => JJ.func
          },
          metadata: RJ
        }, null, gJ), (0, eJ.h)(JJ, null, cJ, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: JJ => "backFunc" in JJ,
            get: JJ => JJ.backFunc
          },
          metadata: RJ
        }, null, gJ), (0, eJ.h)(JJ, null, nJ, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: JJ => "funcRef" in JJ,
            get: JJ => JJ.funcRef
          },
          metadata: RJ
        }, null, gJ), (0, eJ.h)(JJ, null, WJ, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: JJ => "funcMask" in JJ,
            get: JJ => JJ.funcMask
          },
          metadata: RJ
        }, null, gJ), (0, eJ.h)(JJ, null, PJ, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: JJ => "opStencilFail" in JJ,
            get: JJ => JJ.opStencilFail
          },
          metadata: RJ
        }, null, gJ), (0, eJ.h)(JJ, null, xJ, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: JJ => "opDepthFail" in JJ,
            get: JJ => JJ.opDepthFail
          },
          metadata: RJ
        }, null, gJ), (0, eJ.h)(JJ, null, FJ, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: JJ => "opStencilDepthPass" in JJ,
            get: JJ => JJ.opStencilDepthPass
          },
          metadata: RJ
        }, null, gJ), (0, eJ.h)(JJ, null, iJ, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: JJ => "backOpStencilFail" in JJ,
            get: JJ => JJ.backOpStencilFail
          },
          metadata: RJ
        }, null, gJ), (0, eJ.h)(JJ, null, hJ, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: JJ => "backOpDepthFail" in JJ,
            get: JJ => JJ.backOpDepthFail
          },
          metadata: RJ
        }, null, gJ), (0, eJ.h)(JJ, null, SJ, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: JJ => "backOpStencilDepthPass" in JJ,
            get: JJ => JJ.backOpStencilDepthPass
          },
          metadata: RJ
        }, null, gJ), (0, eJ.h)(JJ, null, CJ, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: JJ => "mask" in JJ,
            get: JJ => JJ.mask
          },
          metadata: RJ
        }, null, gJ), (0, eJ.h)(JJ, null, tJ, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "enabled" in JJ,
            get: JJ => JJ.enabled
          },
          metadata: RJ
        }, null, gJ), RJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RJ
        })
      })(), JJ
    })();
    var tJ = cJ(42295),
      gJ = cJ(41874),
      pJ = cJ(41835);
    let qJ = (() => {
      var JJ;
      let ZJ, cJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ, HJ, aJ, vJ, zJ, QJ, VJ, GJ, kJ, dJ, MJ, YJ, uJ, OJ, KJ, lJ, NJ, yJ, DJ, BJ = [],
        rJ = [],
        mJ = [],
        fJ = [],
        XJ = [],
        UJ = [],
        TJ = [],
        oJ = [],
        JZ = [],
        ZZ = [],
        cZ = [],
        eZ = [],
        sZ = [],
        nZ = [],
        WZ = [],
        PZ = [],
        xZ = [],
        FZ = [],
        iZ = [],
        hZ = [],
        SZ = [],
        RZ = [],
        CZ = [],
        tZ = [],
        gZ = [],
        pZ = [],
        qZ = [],
        jZ = [],
        IZ = [],
        wZ = [],
        LZ = [],
        AZ = [],
        bZ = [],
        EZ = [],
        HZ = [],
        aZ = [],
        vZ = [],
        zZ = [],
        QZ = [],
        VZ = [],
        GZ = [],
        kZ = [],
        dZ = [],
        MZ = [],
        YZ = [],
        uZ = [],
        OZ = [],
        KZ = [],
        lZ = [],
        NZ = [],
        yZ = [];
      return JJ = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(ZJ) {
          this._useVertexPulling !== ZJ && (this._useVertexPulling = ZJ, this.jcJ(JJ.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(JJ) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(ZJ) {
          if (this._alpha === ZJ) return;
          const cJ = this._alpha;
          this._alpha = ZJ, 1 !== cJ && 1 !== ZJ || this.jcJ(JJ.MiscDirtyFlag + JJ.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(ZJ) {
          this._backFaceCulling !== ZJ && (this._backFaceCulling = ZJ, this.jcJ(JJ.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(ZJ) {
          const cJ = Math.max(0, Math.min(0 | ZJ, 4));
          this._textureRepetitionMode !== cJ && (this._textureRepetitionMode = cJ, this.jcJ(JJ.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(ZJ) {
          this._cullBackFaces !== ZJ && (this._cullBackFaces = ZJ, this.jcJ(JJ.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(JJ) {
          this._blockDirtyMechanism !== JJ && (this._blockDirtyMechanism = JJ, JJ || this.markDirty())
        }
        atomicMaterialsUpdate(JJ) {
          this.blockDirtyMechanism = !0;
          try {
            JJ(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(JJ) {
          this._onDisposeObserver && this.XM.remove(this._onDisposeObserver), this._onDisposeObserver = this.XM.add(JJ)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new WJ.e), this._onBindObservable
        }
        set onBind(JJ) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(JJ)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new WJ.e), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new WJ.e), this._onEffectCreatedObservable
        }
        set alphaMode(JJ) {
          this._alphaMode[0] = JJ
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(ZJ) {
          let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[cJ] !== ZJ && (this._alphaMode[cJ] = ZJ, this.jcJ(JJ.TextureDirtyFlag))
        }
        set needDepthPrePass(JJ) {
          this._needDepthPrePass !== JJ && (this._needDepthPrePass = JJ, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(ZJ) {
          this._fogEnabled !== ZJ && (this._fogEnabled = ZJ, this.jcJ(JJ.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case JJ.WireFrameFillMode:
            case JJ.LineListDrawMode:
            case JJ.LineLoopDrawMode:
            case JJ.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(ZJ) {
          this.fillMode = ZJ ? JJ.WireFrameFillMode : JJ.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case JJ.PointFillMode:
            case JJ.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(ZJ) {
          this.fillMode = ZJ ? JJ.PointFillMode : JJ.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(ZJ) {
          this._fillMode !== ZJ && (this._fillMode = ZJ, this.jcJ(JJ.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(JJ) {
          const ZJ = this.rM().TC().getCaps().fragmentDepthSupported;
          JJ && !ZJ && iJ.b.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = JJ && ZJ, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(JJ) {
          this._isVertexOutputInvariant !== JJ && (this._isVertexOutputInvariant = JJ, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(JJ) {
          this._drawWrapper = JJ
        }
        constructor(ZJ, cJ, sJ) {
          let xJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, eJ.i)(this, BJ), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, eJ.i)(this, rJ, void 0), this.uniqueId = ((0, eJ.i)(this, mJ), (0, eJ.i)(this, fJ, void 0)), this._loadedUniqueId = (0, eJ.i)(this, XJ), this.name = (0, eJ.i)(this, UJ, void 0), this.metadata = ((0, eJ.i)(this, TJ), (0, eJ.i)(this, oJ, null)), this._internalMetadata = (0, eJ.i)(this, JZ), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, eJ.i)(this, ZZ, !1), this.checkReadyOnlyOnce = ((0, eJ.i)(this, cZ), (0, eJ.i)(this, eZ, !1)), this.state = ((0, eJ.i)(this, sZ), (0, eJ.i)(this, nZ, "")), this._alpha = ((0, eJ.i)(this, WZ), (0, eJ.i)(this, PZ, 1)), this.inspectableCustomProperties = (0, eJ.i)(this, xZ), this._backFaceCulling = (0, eJ.i)(this, FZ, !0), this._textureRepetitionMode = ((0, eJ.i)(this, iZ), (0, eJ.i)(this, hZ, 0)), this.textureRepetitionHexTilingParams = ((0, eJ.i)(this, SZ), (0, eJ.i)(this, RZ, [1, .6, 7, .5])), this._cullBackFaces = ((0, eJ.i)(this, CZ), (0, eJ.i)(this, tZ, !0)), this._blockDirtyMechanism = ((0, eJ.i)(this, gZ), !1), this.sideOrientation = (0, eJ.i)(this, pZ, null), this.onCompiled = ((0, eJ.i)(this, qZ), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.XM = new WJ.e, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, eJ.i)(this, jZ, [2]), this._needDepthPrePass = ((0, eJ.i)(this, IZ), (0, eJ.i)(this, wZ, !1)), this.disableDepthWrite = ((0, eJ.i)(this, LZ), (0, eJ.i)(this, AZ, !1)), this.disableColorWrite = ((0, eJ.i)(this, bZ), (0, eJ.i)(this, EZ, !1)), this.forceDepthWrite = ((0, eJ.i)(this, HZ), (0, eJ.i)(this, aZ, !1)), this.depthFunction = ((0, eJ.i)(this, vZ), (0, eJ.i)(this, zZ, 0)), this.separateCullingPass = ((0, eJ.i)(this, QZ), (0, eJ.i)(this, VZ, !1)), this._fogEnabled = ((0, eJ.i)(this, GZ), (0, eJ.i)(this, kZ, !0)), this.pointSize = ((0, eJ.i)(this, dZ), (0, eJ.i)(this, MZ, 1)), this.zOffset = ((0, eJ.i)(this, YZ), (0, eJ.i)(this, uZ, 0)), this.zOffsetUnits = ((0, eJ.i)(this, OZ), (0, eJ.i)(this, KZ, 0)), this.clipPlane = (0, eJ.i)(this, lZ), this.stencil = new CJ, this._isVertexOutputInvariant = (0, eJ.i)(this, NZ, JJ.ForceVertexOutputInvariant), this._materialContext = (0, eJ.i)(this, yZ), this._useUBO = !1, this._fillMode = JJ.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = ZJ;
          const iJ = cJ || PJ.d.LastCreatedScene;
          iJ && (this._scene = iJ, this._dirtyCallbacks = {}, this._forceGLSL = xJ, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = ZJ || nJ.h.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.TC().createMaterialContext(), this._drawWrapper = new SJ.d(this._scene.TC(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new FJ.c(this._scene.TC(), void 0, void 0, ZJ), this._useUBO = this.rM().TC().supportsUniformBuffers, this._createUniformBuffer(), sJ || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), JJ.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const JJ = this.rM().TC();
          this._uniformBuffer?.dispose(), JJ.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new FJ.c(JJ, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new FJ.c(this._scene.TC(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(JJ) {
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
        isReady(JJ, ZJ) {
          return !0
        }
        isReadyForSubMesh(JJ, ZJ, cJ) {
          const eJ = ZJ.materialDefines;
          return !!eJ && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = eJ, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        rM() {
          return this._scene
        }
        _getEffectiveOrientation(JJ) {
          return null !== this.sideOrientation ? this.sideOrientation : JJ.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(JJ) {
          this._transparencyMode = JJ
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === JJ.MATERIAL_ALPHABLEND || this._transparencyMode === JJ.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === JJ.MATERIAL_ALPHATEST || this._transparencyMode === JJ.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === JJ.MATERIAL_OPAQUE || this._transparencyMode === JJ.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(JJ) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : JJ.visibility < 1 || !this._disableAlphaBlending && (JJ.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(JJ) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(JJ) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const cJ = this.rM().meshes;
          for (const JJ of cJ)
            if (JJ.TE)
              for (const cJ of JJ.TE)
                if (cJ.et() === this)
                  for (const JJ of cJ._drawWrappers) JJ && this._materialContext === JJ.materialContext && (JJ._wasPreviouslyReady = !1, JJ._wasPreviouslyUsingInstances = null, JJ._forceRebindOnNextCall = ZJ);
          ZJ && this.jcJ(JJ.AllDirtyFlag)
        }
        _preBind(ZJ) {
          let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const eJ = this._scene.TC(),
            sJ = (null == cJ ? this.sideOrientation : cJ) === JJ.ClockWiseSideOrientation,
            nJ = ZJ || this._getDrawWrapper();
          return (0, gJ.d)(nJ) && nJ.materialContext && (nJ.materialContext.useVertexPulling = this.useVertexPulling), eJ.enableEffect(nJ), eJ.setState(this.backFaceCulling, this.zOffset, !1, sJ, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), sJ
        }
        bind(JJ, ZJ) {}
        buildUniformLayout() {
          const JJ = this._uniformBuffer;
          this._eventInfo.ubo = JJ, this._callbackPluginEventGeneric(8, this._eventInfo), JJ.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(JJ, ZJ, cJ) {
          const eJ = cJ._drawWrapper;
          this._eventInfo.subMesh = cJ, this._callbackPluginEventBindForSubMesh(this._eventInfo), eJ._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(JJ) {}
        bindView(JJ) {
          this._useUBO ? this._needToBindSceneUbo = !0 : JJ.setMatrix("view", this.rM().getViewMatrix())
        }
        bindViewProjection(JJ) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (JJ.setMatrix("viewProjection", this.rM().getTransformMatrix()), JJ.setMatrix("projection", this.rM().getProjectionMatrix()), JJ.setMatrix("inverseProjection", this.rM().getInverseProjectionMatrix()))
        }
        bindEyePosition(JJ, ZJ) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(JJ, ZJ)
        }
        _afterBind(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && ZJ && (this._needToBindSceneUbo = !1, (0, tJ.u)(ZJ, this.rM().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = JJ ? JJ.visibility : 1, this._onBindObservable && JJ && this._onBindObservable.notifyObservers(JJ), this.disableDepthWrite) {
            const JJ = this._scene.TC();
            this._cachedDepthWriteState = JJ.getDepthWrite(), JJ.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const JJ = this._scene.TC();
            this._cachedColorWriteState = JJ.getColorWrite(), JJ.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const JJ = this._scene.TC();
            this._cachedDepthFunctionState = JJ.getDepthFunction() || 0, JJ.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.TC().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.TC().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.TC().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(JJ) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = JJ, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(JJ) {
          return null
        }
        _clonePlugins(ZJ, cJ) {
          const eJ = {};
          if (this._serializePlugins(eJ), JJ._ParsePlugins(eJ, ZJ, this._scene, cJ), this.pluginManager)
            for (const JJ of this.pluginManager._plugins) {
              const cJ = ZJ.pluginManager.getPlugin(JJ.name);
              cJ && JJ.copyTo(cJ)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const JJ = [];
            for (const ZJ in this.meshMap) {
              const cJ = this.meshMap[ZJ];
              cJ && JJ.push(cJ)
            }
            return JJ
          }
          return this._scene.meshes.filter((JJ => JJ.material === this))
        }
        forceCompilation(JJ, ZJ, cJ, eJ) {
          const sJ = {
              clipPlane: !1,
              useInstances: !1,
              ...cJ
            },
            nJ = this.rM(),
            WJ = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const PJ = () => {
            if (!this._scene || !this._scene.TC()) return;
            const cJ = nJ.clipPlane;
            if (sJ.clipPlane && (nJ.clipPlane = new hJ.c(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let cJ = !0,
                nJ = null;
              if (JJ.TE) {
                const ZJ = new xJ.d(0, 0, 0, 0, 0, JJ, void 0, !1, !1);
                ZJ.materialDefines && (ZJ.materialDefines._renderId = -1), this.isReadyForSubMesh(JJ, ZJ, sJ.useInstances) || (ZJ.effect && ZJ.effect.getCompilationError() && ZJ.effect.allFallbacksProcessed() ? nJ = ZJ.effect.getCompilationError() : (cJ = !1, setTimeout(PJ, 16)))
              }
              cJ && (this.allowShaderHotSwapping = WJ, nJ && eJ && eJ(nJ), ZJ && ZJ(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = WJ, ZJ && ZJ(this)) : setTimeout(PJ, 16);
            sJ.clipPlane && (nJ.clipPlane = cJ)
          };
          PJ()
        }
        async forceCompilationAsync(JJ, ZJ) {
          return await new Promise(((cJ, eJ) => {
            this.forceCompilation(JJ, (() => {
              cJ()
            }), ZJ, (JJ => {
              eJ(JJ)
            }))
          }))
        }
        jcJ(ZJ) {
          this.rM().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (JJ._DirtyCallbackArray.length = 0, ZJ & JJ.ImageProcessingDirtyFlag && JJ._DirtyCallbackArray.push(JJ._ImageProcessingDirtyCallBack), ZJ & JJ.TextureDirtyFlag && JJ._DirtyCallbackArray.push(JJ._TextureDirtyCallBack), ZJ & JJ.LightDirtyFlag && JJ._DirtyCallbackArray.push(JJ._LightsDirtyCallBack), ZJ & JJ.FresnelDirtyFlag && JJ._DirtyCallbackArray.push(JJ._FresnelDirtyCallBack), ZJ & JJ.AttributesDirtyFlag && JJ._DirtyCallbackArray.push(JJ._AttributeDirtyCallBack), ZJ & JJ.MiscDirtyFlag && JJ._DirtyCallbackArray.push(JJ._MiscDirtyCallBack), ZJ & JJ.PrePassDirtyFlag && JJ._DirtyCallbackArray.push(JJ._PrePassDirtyCallBack), JJ._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(JJ._RunDirtyCallBacks), this.rM().resetCachedMaterial())
        }
        resetDrawCache() {
          const JJ = this.rM().meshes;
          for (const ZJ of JJ)
            if (ZJ.TE)
              for (const JJ of ZJ.TE) JJ.et() === this && JJ.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(JJ) {
          const ZJ = this.rM();
          if (ZJ.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const cJ = ZJ.meshes;
          for (const eJ of cJ)
            if (eJ.TE)
              for (const cJ of eJ.TE) {
                if ((cJ.et() || (ZJ._hasDefaultMaterial ? ZJ.defaultMaterial : null)) === this)
                  for (const ZJ of cJ._drawWrappers) ZJ && ZJ.defines && ZJ.defines.markAllAsDirty && this._materialContext === ZJ.materialContext && JJ(ZJ.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.rM().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const JJ = this.rM().enablePrePassRenderer();
          JJ && JJ.jcJ()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(JJ._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(JJ._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(JJ._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(JJ._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(JJ._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(JJ._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(JJ._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(JJ._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(JJ._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(JJ._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const JJ = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.XM.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(JJ)
            }))
          }
        }
        setPrePassRenderer(JJ) {
          return !1
        }
        dispose(JJ, ZJ, cJ) {
          const eJ = this.rM();
          if (eJ.stopAnimation(this), eJ.freeProcessedMaterials(), eJ.removeMaterial(this), this._eventInfo.forceDisposeTextures = ZJ, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const JJ = this._parentContainer.materials.indexOf(this);
            JJ > -1 && this._parentContainer.materials.splice(JJ, 1), this._parentContainer = null
          }
          if (!0 !== cJ)
            if (this.meshMap)
              for (const sJ in this.meshMap) {
                const JJ = this.meshMap[sJ];
                this._disposeMeshResources(JJ)
              } else {
                const JJ = eJ.meshes;
                for (const ZJ of JJ) this._disposeMeshResources(ZJ)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.XM.notifyObservers(this), this.XM.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(JJ) {
          if (!JJ) return;
          const ZJ = JJ.geometry,
            cJ = JJ._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (JJ.TE && cJ)
              for (const eJ of JJ.TE) {
                const JJ = eJ._drawWrappers;
                for (let sJ = 0; sJ < JJ.length; sJ++) {
                  const nJ = JJ[sJ]?.effect;
                  if (!nJ) continue;
                  cJ[sJ] === this && (ZJ?._releaseVertexArrayObject(nJ), eJ._removeDrawWrapper(sJ, !0, !0))
                }
              }
          } else ZJ?._releaseVertexArrayObject(this._drawWrapper.effect);
          JJ.material !== this || JJ.xnJ || (JJ.material = null)
        }
        serialize() {
          const JJ = RJ.e.Serialize(this);
          return JJ.stencil = this.stencil.serialize(), JJ.uniqueId = this.uniqueId, this._serializePlugins(JJ), JJ
        }
        _serializePlugins(JJ) {
          if (JJ.plugins = {}, this.pluginManager)
            for (const ZJ of this.pluginManager._plugins) ZJ.doNotSerialize || (JJ.plugins[ZJ.getClassName()] = ZJ.serialize())
        }
        static ParseAlphaMode(JJ, ZJ) {
          void 0 !== JJ._alphaMode ? ZJ._alphaMode = Array.isArray(JJ._alphaMode) ? [...JJ._alphaMode] : [JJ._alphaMode] : void 0 !== JJ.alphaMode ? ZJ._alphaMode = Array.isArray(JJ.alphaMode) ? [...JJ.alphaMode] : [JJ.alphaMode] : ZJ._alphaMode = [2]
        }
        static Parse(ZJ, cJ, eJ) {
          if (ZJ.customType) {
            if ("BABYLON.PBRMaterial" === ZJ.customType && ZJ.overloadedAlbedo && (ZJ.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return iJ.b.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else ZJ.customType = "BABYLON.StandardMaterial";
          const sJ = nJ.h.Instantiate(ZJ.customType).Parse(ZJ, cJ, eJ);
          return sJ._loadedUniqueId = ZJ.uniqueId, JJ.ParseAlphaMode(ZJ, sJ), sJ
        }
        static _ParsePlugins(JJ, ZJ, cJ, eJ) {
          if (JJ.plugins)
            for (const sJ in JJ.plugins) {
              const WJ = JJ.plugins[sJ];
              let PJ = ZJ.pluginManager?.getPlugin(WJ.name);
              if (!PJ) {
                const JJ = nJ.h.Instantiate("BABYLON." + sJ);
                JJ && (PJ = new JJ(ZJ))
              }
              PJ?.parse(WJ, cJ, eJ)
            }
        }
      }, (() => {
        const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], pJ = [(0, sJ.I)()], qJ = [(0, sJ.I)()], jJ = [(0, sJ.I)()], IJ = [(0, sJ.I)()], wJ = [(0, sJ.I)()], LJ = [(0, sJ.I)("alpha")], AJ = [(0, sJ.I)("backFaceCulling")], bJ = [(0, sJ.I)("textureRepetitionMode")], EJ = [(0, sJ.I)("textureRepetitionHexTilingParams")], HJ = [(0, sJ.I)("cullBackFaces")], aJ = [(0, sJ.I)()], vJ = [(0, sJ.I)()], zJ = [(0, sJ.I)()], QJ = [(0, sJ.I)()], VJ = [(0, sJ.I)()], GJ = [(0, sJ.I)()], kJ = [(0, sJ.I)()], dJ = [(0, sJ.I)()], MJ = [(0, sJ.I)("fogEnabled")], YJ = [(0, sJ.I)()], uJ = [(0, sJ.I)()], OJ = [(0, sJ.I)()], KJ = [(0, sJ.I)()], lJ = [(0, sJ.I)()], NJ = [(0, sJ.I)()], yJ = [(0, sJ.I)()], DJ = [(0, sJ.I)()], (0, eJ.h)(JJ, null, KJ, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: JJ => "pointsCloud" in JJ,
            get: JJ => JJ.pointsCloud
          },
          metadata: nJ
        }, null, BJ), (0, eJ.h)(JJ, null, lJ, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "fillMode" in JJ,
            get: JJ => JJ.fillMode
          },
          metadata: nJ
        }, null, BJ), (0, eJ.h)(JJ, null, NJ, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: JJ => "useLogarithmicDepth" in JJ,
            get: JJ => JJ.useLogarithmicDepth
          },
          metadata: nJ
        }, null, BJ), (0, eJ.h)(JJ, null, DJ, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "transparencyMode" in JJ,
            get: JJ => JJ.transparencyMode
          },
          metadata: nJ
        }, null, BJ), (0, eJ.h)(null, null, ZJ, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: JJ => "id" in JJ,
            get: JJ => JJ.id,
            set: (JJ, ZJ) => {
              JJ.id = ZJ
            }
          },
          metadata: nJ
        }, rJ, mJ), (0, eJ.h)(null, null, cJ, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: JJ => "uniqueId" in JJ,
            get: JJ => JJ.uniqueId,
            set: (JJ, ZJ) => {
              JJ.uniqueId = ZJ
            }
          },
          metadata: nJ
        }, fJ, XJ), (0, eJ.h)(null, null, pJ, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: JJ => "name" in JJ,
            get: JJ => JJ.name,
            set: (JJ, ZJ) => {
              JJ.name = ZJ
            }
          },
          metadata: nJ
        }, UJ, TJ), (0, eJ.h)(null, null, qJ, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: JJ => "metadata" in JJ,
            get: JJ => JJ.metadata,
            set: (JJ, ZJ) => {
              JJ.metadata = ZJ
            }
          },
          metadata: nJ
        }, oJ, JZ), (0, eJ.h)(null, null, jJ, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: JJ => "checkReadyOnEveryCall" in JJ,
            get: JJ => JJ.checkReadyOnEveryCall,
            set: (JJ, ZJ) => {
              JJ.checkReadyOnEveryCall = ZJ
            }
          },
          metadata: nJ
        }, ZZ, cZ), (0, eJ.h)(null, null, IJ, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: JJ => "checkReadyOnlyOnce" in JJ,
            get: JJ => JJ.checkReadyOnlyOnce,
            set: (JJ, ZJ) => {
              JJ.checkReadyOnlyOnce = ZJ
            }
          },
          metadata: nJ
        }, eZ, sZ), (0, eJ.h)(null, null, wJ, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: JJ => "state" in JJ,
            get: JJ => JJ.state,
            set: (JJ, ZJ) => {
              JJ.state = ZJ
            }
          },
          metadata: nJ
        }, nZ, WZ), (0, eJ.h)(null, null, LJ, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_alpha" in JJ,
            get: JJ => JJ._alpha,
            set: (JJ, ZJ) => {
              JJ._alpha = ZJ
            }
          },
          metadata: nJ
        }, PZ, xZ), (0, eJ.h)(null, null, AJ, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_backFaceCulling" in JJ,
            get: JJ => JJ._backFaceCulling,
            set: (JJ, ZJ) => {
              JJ._backFaceCulling = ZJ
            }
          },
          metadata: nJ
        }, FZ, iZ), (0, eJ.h)(null, null, bJ, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_textureRepetitionMode" in JJ,
            get: JJ => JJ._textureRepetitionMode,
            set: (JJ, ZJ) => {
              JJ._textureRepetitionMode = ZJ
            }
          },
          metadata: nJ
        }, hZ, SZ), (0, eJ.h)(null, null, EJ, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: JJ => "textureRepetitionHexTilingParams" in JJ,
            get: JJ => JJ.textureRepetitionHexTilingParams,
            set: (JJ, ZJ) => {
              JJ.textureRepetitionHexTilingParams = ZJ
            }
          },
          metadata: nJ
        }, RZ, CZ), (0, eJ.h)(null, null, HJ, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_cullBackFaces" in JJ,
            get: JJ => JJ._cullBackFaces,
            set: (JJ, ZJ) => {
              JJ._cullBackFaces = ZJ
            }
          },
          metadata: nJ
        }, tZ, gZ), (0, eJ.h)(null, null, aJ, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: JJ => "sideOrientation" in JJ,
            get: JJ => JJ.sideOrientation,
            set: (JJ, ZJ) => {
              JJ.sideOrientation = ZJ
            }
          },
          metadata: nJ
        }, pZ, qZ), (0, eJ.h)(null, null, vJ, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_alphaMode" in JJ,
            get: JJ => JJ._alphaMode,
            set: (JJ, ZJ) => {
              JJ._alphaMode = ZJ
            }
          },
          metadata: nJ
        }, jZ, IZ), (0, eJ.h)(null, null, zJ, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_needDepthPrePass" in JJ,
            get: JJ => JJ._needDepthPrePass,
            set: (JJ, ZJ) => {
              JJ._needDepthPrePass = ZJ
            }
          },
          metadata: nJ
        }, wZ, LZ), (0, eJ.h)(null, null, QJ, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: JJ => "disableDepthWrite" in JJ,
            get: JJ => JJ.disableDepthWrite,
            set: (JJ, ZJ) => {
              JJ.disableDepthWrite = ZJ
            }
          },
          metadata: nJ
        }, AZ, bZ), (0, eJ.h)(null, null, VJ, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: JJ => "disableColorWrite" in JJ,
            get: JJ => JJ.disableColorWrite,
            set: (JJ, ZJ) => {
              JJ.disableColorWrite = ZJ
            }
          },
          metadata: nJ
        }, EZ, HZ), (0, eJ.h)(null, null, GJ, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: JJ => "forceDepthWrite" in JJ,
            get: JJ => JJ.forceDepthWrite,
            set: (JJ, ZJ) => {
              JJ.forceDepthWrite = ZJ
            }
          },
          metadata: nJ
        }, aZ, vZ), (0, eJ.h)(null, null, kJ, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: JJ => "depthFunction" in JJ,
            get: JJ => JJ.depthFunction,
            set: (JJ, ZJ) => {
              JJ.depthFunction = ZJ
            }
          },
          metadata: nJ
        }, zZ, QZ), (0, eJ.h)(null, null, dJ, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: JJ => "separateCullingPass" in JJ,
            get: JJ => JJ.separateCullingPass,
            set: (JJ, ZJ) => {
              JJ.separateCullingPass = ZJ
            }
          },
          metadata: nJ
        }, VZ, GZ), (0, eJ.h)(null, null, MJ, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_fogEnabled" in JJ,
            get: JJ => JJ._fogEnabled,
            set: (JJ, ZJ) => {
              JJ._fogEnabled = ZJ
            }
          },
          metadata: nJ
        }, kZ, dZ), (0, eJ.h)(null, null, YJ, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: JJ => "pointSize" in JJ,
            get: JJ => JJ.pointSize,
            set: (JJ, ZJ) => {
              JJ.pointSize = ZJ
            }
          },
          metadata: nJ
        }, MZ, YZ), (0, eJ.h)(null, null, uJ, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: JJ => "zOffset" in JJ,
            get: JJ => JJ.zOffset,
            set: (JJ, ZJ) => {
              JJ.zOffset = ZJ
            }
          },
          metadata: nJ
        }, uZ, OZ), (0, eJ.h)(null, null, OJ, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: JJ => "zOffsetUnits" in JJ,
            get: JJ => JJ.zOffsetUnits,
            set: (JJ, ZJ) => {
              JJ.zOffsetUnits = ZJ
            }
          },
          metadata: nJ
        }, KZ, lZ), (0, eJ.h)(null, null, yJ, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: JJ => "_isVertexOutputInvariant" in JJ,
            get: JJ => JJ._isVertexOutputInvariant,
            set: (JJ, ZJ) => {
              JJ._isVertexOutputInvariant = ZJ
            }
          },
          metadata: nJ
        }, NZ, yZ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nJ
        })
      })(), JJ.TriangleFillMode = 0, JJ.WireFrameFillMode = 1, JJ.PointFillMode = 2, JJ.PointListDrawMode = 3, JJ.LineListDrawMode = 4, JJ.LineLoopDrawMode = 5, JJ.LineStripDrawMode = 6, JJ.TriangleStripDrawMode = 7, JJ.TriangleFanDrawMode = 8, JJ.ClockWiseSideOrientation = 0, JJ.CounterClockWiseSideOrientation = 1, JJ.ImageProcessingDirtyFlag = 64, JJ.TextureDirtyFlag = 1, JJ.LightDirtyFlag = 2, JJ.FresnelDirtyFlag = 4, JJ.AttributesDirtyFlag = 8, JJ.MiscDirtyFlag = 16, JJ.PrePassDirtyFlag = 32, JJ.AllDirtyFlag = 127, JJ.MATERIAL_OPAQUE = 0, JJ.MATERIAL_ALPHATEST = 1, JJ.MATERIAL_ALPHABLEND = 2, JJ.MATERIAL_ALPHATESTANDBLEND = 3, JJ.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, JJ.MATERIAL_NORMALBLENDMETHOD_RNM = 1, JJ.LIGHTFALLOFF_PHYSICAL = 0, JJ.LIGHTFALLOFF_GLTF = 1, JJ.LIGHTFALLOFF_STANDARD = 2, JJ.OnEventObservable = new WJ.e, JJ.ForceVertexOutputInvariant = !1, JJ._AllDirtyCallBack = JJ => JJ.markAllAsDirty(), JJ._ImageProcessingDirtyCallBack = JJ => JJ.markAsImageProcessingDirty(), JJ._TextureDirtyCallBack = JJ => JJ.markAsTexturesDirty(), JJ._FresnelDirtyCallBack = JJ => JJ.markAsFresnelDirty(), JJ._MiscDirtyCallBack = JJ => JJ.markAsMiscDirty(), JJ._PrePassDirtyCallBack = JJ => JJ.markAsPrePassDirty(), JJ._LightsDirtyCallBack = JJ => JJ.markAsLightDirty(), JJ._AttributeDirtyCallBack = JJ => JJ.markAsAttributesDirty(), JJ._FresnelAndMiscDirtyCallBack = ZJ => {
        JJ._FresnelDirtyCallBack(ZJ), JJ._MiscDirtyCallBack(ZJ)
      }, JJ._TextureAndMiscDirtyCallBack = ZJ => {
        JJ._TextureDirtyCallBack(ZJ), JJ._MiscDirtyCallBack(ZJ)
      }, JJ._DirtyCallbackArray = [], JJ._RunDirtyCallBacks = ZJ => {
        for (const cJ of JJ._DirtyCallbackArray) cJ(ZJ)
      }, JJ
    })();
    Object.getOwnPropertyDescriptor(qJ.prototype, "pluginManager") || Object.defineProperty(qJ.prototype, "pluginManager", (0, pJ.f)("Material", "pluginManager"))
  },
  42302: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(41858);
    class sJ {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(JJ) {
        this._DiffuseTextureEnabled !== JJ && (this._DiffuseTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(JJ) {
        this._BaseWeightTextureEnabled !== JJ && (this._BaseWeightTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(JJ) {
        this._BaseDiffuseRoughnessTextureEnabled !== JJ && (this._BaseDiffuseRoughnessTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(JJ) {
        this._DetailTextureEnabled !== JJ && (this._DetailTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(JJ) {
        this._DecalMapEnabled !== JJ && (this._DecalMapEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(JJ) {
        this._AmbientTextureEnabled !== JJ && (this._AmbientTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(JJ) {
        this._OpacityTextureEnabled !== JJ && (this._OpacityTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(JJ) {
        this._ReflectionTextureEnabled !== JJ && (this._ReflectionTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(JJ) {
        this._EmissiveTextureEnabled !== JJ && (this._EmissiveTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(JJ) {
        this._SpecularTextureEnabled !== JJ && (this._SpecularTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(JJ) {
        this._BumpTextureEnabled !== JJ && (this._BumpTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(JJ) {
        this._LightmapTextureEnabled !== JJ && (this._LightmapTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(JJ) {
        this._RefractionTextureEnabled !== JJ && (this._RefractionTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(JJ) {
        this._ColorGradingTextureEnabled !== JJ && (this._ColorGradingTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(JJ) {
        this._FresnelEnabled !== JJ && (this._FresnelEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(JJ) {
        this._ClearCoatTextureEnabled !== JJ && (this._ClearCoatTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(JJ) {
        this._ClearCoatBumpTextureEnabled !== JJ && (this._ClearCoatBumpTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(JJ) {
        this._ClearCoatTintTextureEnabled !== JJ && (this._ClearCoatTintTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(JJ) {
        this._SheenTextureEnabled !== JJ && (this._SheenTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(JJ) {
        this._AnisotropicTextureEnabled !== JJ && (this._AnisotropicTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(JJ) {
        this._ThicknessTextureEnabled !== JJ && (this._ThicknessTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(JJ) {
        this._RefractionIntensityTextureEnabled !== JJ && (this._RefractionIntensityTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(JJ) {
        this._TranslucencyIntensityTextureEnabled !== JJ && (this._TranslucencyIntensityTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(JJ) {
        this._TranslucencyColorTextureEnabled !== JJ && (this._TranslucencyColorTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(JJ) {
        this._IridescenceTextureEnabled !== JJ && (this._IridescenceTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
      }
    }
    sJ._DiffuseTextureEnabled = !0, sJ._BaseWeightTextureEnabled = !0, sJ._BaseDiffuseRoughnessTextureEnabled = !0, sJ._DetailTextureEnabled = !0, sJ._DecalMapEnabled = !0, sJ._AmbientTextureEnabled = !0, sJ._OpacityTextureEnabled = !0, sJ._ReflectionTextureEnabled = !0, sJ._EmissiveTextureEnabled = !0, sJ._SpecularTextureEnabled = !0, sJ._BumpTextureEnabled = !0, sJ._LightmapTextureEnabled = !0, sJ._RefractionTextureEnabled = !0, sJ._ColorGradingTextureEnabled = !0, sJ._FresnelEnabled = !0, sJ._ClearCoatTextureEnabled = !0, sJ._ClearCoatBumpTextureEnabled = !0, sJ._ClearCoatTintTextureEnabled = !0, sJ._SheenTextureEnabled = !0, sJ._AnisotropicTextureEnabled = !0, sJ._ThicknessTextureEnabled = !0, sJ._RefractionIntensityTextureEnabled = !0, sJ._TranslucencyIntensityTextureEnabled = !0, sJ._TranslucencyColorTextureEnabled = !0, sJ._IridescenceTextureEnabled = !0
  },
  42295: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      $: () => yJ,
      A: () => wJ,
      B: () => aJ,
      F: () => vJ,
      H: () => RJ,
      K: () => SJ,
      N: () => lJ,
      P: () => MJ,
      R: () => kJ,
      S: () => GJ,
      T: () => jJ,
      W: () => QJ,
      Z: () => NJ,
      ab: () => DJ,
      c: () => VJ,
      db: () => fJ,
      f: () => LJ,
      gb: () => rJ,
      h: () => hJ,
      hb: () => mJ,
      jb: () => CJ,
      l: () => pJ,
      o: () => qJ,
      p: () => HJ,
      s: () => xJ,
      t: () => tJ,
      u: () => gJ,
      v: () => IJ,
      z: () => zJ
    });
    var eJ = cJ(40256),
      sJ = cJ(38604),
      nJ = cJ(42145),
      WJ = cJ(42298),
      PJ = cJ(42302);

    function xJ(JJ, ZJ, cJ) {
      if (!JJ || JJ.LOGARITHMICDEPTH || JJ.indexOf && JJ.indexOf("LOGARITHMICDEPTH") >= 0) {
        const JJ = cJ.activeCamera;
        1 === JJ.mode && eJ.b.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), ZJ.setFloat("logarithmicDepthConstant", 2 / (Math.log(JJ.maxZ + 1) / Math.LN2))
      }
    }
    const FJ = {
        r: 0,
        g: 0,
        b: 0
      },
      iJ = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function hJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      cJ && JJ.fogEnabled && (!ZJ || ZJ.applyFog) && 0 !== JJ.fogMode && (cJ.setFloat4("vFogInfos", JJ.fogMode, JJ.fogStart, JJ.fogEnd, JJ.fogDensity), eJ ? (JJ.fogColor.toLinearSpaceToRef(FJ, JJ.TC().useExactSrgbConversions), cJ.setColor3("vFogColor", FJ)) : cJ.setColor3("vFogColor", JJ.fogColor))
    }

    function SJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) {
      const hJ = JJ.numMaxInfluencers || JJ.numInfluencers;
      return hJ <= 0 ? 0 : (ZJ.push("#define MORPHTARGETS"), JJ.hasPositions && ZJ.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), JJ.hasNormals && ZJ.push("#define MORPHTARGETTEXTURE_HASNORMALS"), JJ.hasTangents && ZJ.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), JJ.hasUVs && ZJ.push("#define MORPHTARGETTEXTURE_HASUVS"), JJ.hasUV2s && ZJ.push("#define MORPHTARGETTEXTURE_HASUV2S"), JJ.hasColors && ZJ.push("#define MORPHTARGETTEXTURE_HASCOLORS"), JJ.supportsPositions && sJ && ZJ.push("#define MORPHTARGETS_POSITION"), JJ.supportsNormals && nJ && ZJ.push("#define MORPHTARGETS_NORMAL"), JJ.supportsTangents && WJ && ZJ.push("#define MORPHTARGETS_TANGENT"), JJ.supportsUVs && PJ && ZJ.push("#define MORPHTARGETS_UV"), JJ.supportsUV2s && xJ && ZJ.push("#define MORPHTARGETS_UV2"), JJ.supportsColors && FJ && ZJ.push("#define MORPHTARGETS_COLOR"), ZJ.push("#define NUM_MORPH_INFLUENCERS " + hJ), JJ.isUsingTextureForTargets && ZJ.push("#define MORPHTARGETS_TEXTURE"), iJ.NUM_MORPH_INFLUENCERS = hJ, iJ.NORMAL = nJ, iJ.TANGENT = WJ, iJ.UV = PJ, iJ.UV2 = xJ, iJ.COLOR = FJ, RJ(cJ, eJ, iJ, sJ), hJ)
    }

    function RJ(JJ, ZJ, cJ) {
      let nJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const WJ = cJ.NUM_MORPH_INFLUENCERS;
      if (WJ > 0 && sJ.d.LastCreatedEngine) {
        const PJ = sJ.d.LastCreatedEngine.getCaps().maxVertexAttribs,
          xJ = ZJ.morphTargetManager;
        if (xJ?.isUsingTextureForTargets) return;
        const FJ = xJ && xJ.supportsPositions && nJ,
          iJ = xJ && xJ.supportsNormals && cJ.NORMAL,
          hJ = xJ && xJ.supportsTangents && cJ.TANGENT,
          SJ = xJ && xJ.supportsUVs && cJ.UV1,
          RJ = xJ && xJ.supportsUV2s && cJ.UV2,
          CJ = xJ && xJ.supportsColors && cJ.VERTEXCOLOR;
        for (let cJ = 0; cJ < WJ; cJ++) FJ && JJ.push("position" + cJ), iJ && JJ.push("normal" + cJ), hJ && JJ.push("tangent" + cJ), SJ && JJ.push("uv_" + cJ), RJ && JJ.push("uv2_" + cJ), CJ && JJ.push("color" + cJ), JJ.length > PJ && eJ.b.Error("Cannot add more vertex attributes for mesh " + ZJ.name)
      }
    }

    function CJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      JJ.push("world0"), JJ.push("world1"), JJ.push("world2"), JJ.push("world3"), ZJ && (JJ.push("previousWorld0"), JJ.push("previousWorld1"), JJ.push("previousWorld2"), JJ.push("previousWorld3"))
    }

    function tJ(JJ, ZJ) {
      const cJ = JJ.morphTargetManager;
      JJ && cJ && ZJ.setFloatArray("morphTargetInfluences", cJ.influences)
    }

    function gJ(JJ, ZJ) {
      ZJ.bindToEffect(JJ, "Scene")
    }

    function pJ(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        xJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        FJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        iJ = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        hJ = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        SJ = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (JJ.texturesEnabled && sJ && PJ.e.ReflectionTextureEnabled) {
        if (cJ.pJJ("reflectionMatrix", sJ.getReflectionTextureMatrix()), cJ.updateFloat2("vReflectionInfos", sJ.level * JJ.iblIntensity, SJ), xJ && sJ.boundingBoxSize) {
          const JJ = sJ;
          cJ.updateVector3("vReflectionPosition", JJ.boundingBoxPosition), cJ.updateVector3("vReflectionSize", JJ.boundingBoxSize)
        }
        if (nJ) {
          const JJ = sJ.getSize().width;
          cJ.updateFloat2("vReflectionFilteringInfo", JJ, Math.log2(JJ))
        }
        if (iJ && !ZJ.USEIRRADIANCEMAP) {
          const JJ = sJ.sphericalPolynomial;
          if (ZJ.USESPHERICALFROMREFLECTIONMAP && JJ)
            if (ZJ.SPHERICAL_HARMONICS) {
              const ZJ = JJ.preScaledHarmonics;
              cJ.updateVector3("vSphericalL00", ZJ.l00), cJ.updateVector3("vSphericalL1_1", ZJ.l1_1), cJ.updateVector3("vSphericalL10", ZJ.l10), cJ.updateVector3("vSphericalL11", ZJ.l11), cJ.updateVector3("vSphericalL2_2", ZJ.l2_2), cJ.updateVector3("vSphericalL2_1", ZJ.l2_1), cJ.updateVector3("vSphericalL20", ZJ.l20), cJ.updateVector3("vSphericalL21", ZJ.l21), cJ.updateVector3("vSphericalL22", ZJ.l22)
            } else cJ.updateFloat3("vSphericalX", JJ.x.x, JJ.x.y, JJ.x.z), cJ.updateFloat3("vSphericalY", JJ.y.x, JJ.y.y, JJ.y.z), cJ.updateFloat3("vSphericalZ", JJ.z.x, JJ.z.y, JJ.z.z), cJ.updateFloat3("vSphericalXX_ZZ", JJ.xx.x - JJ.zz.x, JJ.xx.y - JJ.zz.y, JJ.xx.z - JJ.zz.z), cJ.updateFloat3("vSphericalYY_ZZ", JJ.yy.x - JJ.zz.x, JJ.yy.y - JJ.zz.y, JJ.yy.z - JJ.zz.z), cJ.updateFloat3("vSphericalZZ", JJ.zz.x, JJ.zz.y, JJ.zz.z), cJ.updateFloat3("vSphericalXY", JJ.xy.x, JJ.xy.y, JJ.xy.z), cJ.updateFloat3("vSphericalYZ", JJ.yz.x, JJ.yz.y, JJ.yz.z), cJ.updateFloat3("vSphericalZX", JJ.zx.x, JJ.zx.y, JJ.zx.z)
        } else FJ && ZJ.USEIRRADIANCEMAP && ZJ.USE_IRRADIANCE_DOMINANT_DIRECTION && sJ.irradianceTexture && cJ.updateVector3("vReflectionDominantDirection", sJ.irradianceTexture._dominantDirection);
        WJ && cJ.updateFloat3("vReflectionMicrosurfaceInfos", sJ.getSize().width, sJ.lodGenerationScale, sJ.lodGenerationOffset)
      }
      hJ && cJ.updateColor3("vReflectionColor", eJ)
    }

    function qJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (eJ && PJ.e.ReflectionTextureEnabled) {
        ZJ.LODBASEDMICROSFURACE ? cJ.setTexture("reflectionSampler", eJ) : (cJ.setTexture("reflectionSampler", eJ._lodTextureMid || eJ), cJ.setTexture("reflectionSamplerLow", eJ._lodTextureLow || eJ), cJ.setTexture("reflectionSamplerHigh", eJ._lodTextureHigh || eJ)), ZJ.USEIRRADIANCEMAP && cJ.setTexture("irradianceSampler", eJ.irradianceTexture);
        const nJ = JJ.iblCdfGenerator;
        sJ && nJ && cJ.setTexture("icdfSampler", nJ.getIcdfTexture())
      }
    }

    function jJ(JJ, ZJ, cJ) {
      ZJ._needUVs = !0, ZJ[cJ] = !0, JJ.optimizeUVAllocation && JJ.getTextureMatrix().isIdentityAs3x2() ? (ZJ[cJ + "DIRECTUV"] = JJ.coordinatesIndex + 1, ZJ["MAINUV" + (JJ.coordinatesIndex + 1)] = !0) : ZJ[cJ + "DIRECTUV"] = 0
    }

    function IJ(JJ, ZJ, cJ) {
      const eJ = JJ.getTextureMatrix();
      ZJ.pJJ(cJ + "Matrix", eJ)
    }

    function wJ(JJ, ZJ, cJ) {
      cJ.BAKED_VERTEX_ANIMATION_TEXTURE && cJ.INSTANCES && JJ.push("bakedVertexAnimationSettingsInstanced")
    }

    function LJ(JJ, ZJ, cJ) {
      var eJ;
      if (ZJ && JJ && (JJ.computeBonesUsingShaders && ZJ._bonesComputationForcedToCPU && (JJ.computeBonesUsingShaders = !1), JJ.useBones && JJ.computeBonesUsingShaders && JJ.skeleton)) {
        const sJ = JJ.skeleton;
        if (sJ.isUsingTextureForMatrices && ZJ.getUniformIndex("boneTextureInfo") > -1) {
          const cJ = sJ.getTransformMatrixTexture(JJ);
          ZJ.setTexture("boneSampler", cJ), ZJ.setFloat2("boneTextureInfo", sJ._textureWidth, sJ._textureHeight)
        } else {
          const nJ = sJ.getTransformMatrices(JJ);
          nJ && (ZJ.setMatrices("mBones", nJ), cJ && JJ.rM().prePassRenderer && JJ.rM().prePassRenderer.getIndex(2) && (cJ.previousBones[JJ.uniqueId] || (cJ.previousBones[JJ.uniqueId] = nJ.slice()), ZJ.setMatrices("mPreviousBones", cJ.previousBones[JJ.uniqueId]), eJ = nJ, cJ.previousBones[JJ.uniqueId].set(eJ)))
        }
      }
    }

    function AJ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      JJ._bindLight(ZJ, cJ, eJ, sJ, nJ)
    }
    const bJ = 4,
      EJ = new WeakMap;

    function HJ(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const nJ = Math.min(ZJ.lightSources.length, sJ);
      for (let WJ = 0; WJ < nJ; WJ++) {
        AJ(ZJ.lightSources[WJ], WJ, JJ, cJ, "boolean" === typeof eJ ? eJ : eJ.SPECULARTERM, ZJ.receiveShadows)
      }
    }

    function aJ(JJ, ZJ, cJ, eJ) {
      cJ.NUM_BONE_INFLUENCERS > 0 && (eJ.addCPUSkinningFallback(0, ZJ), JJ.push("matricesIndices"), JJ.push("matricesWeights"), cJ.NUM_BONE_INFLUENCERS > 4 && (JJ.push("matricesIndicesExtra"), JJ.push("matricesWeightsExtra")))
    }

    function vJ(JJ, ZJ) {
      (ZJ.INSTANCES || ZJ.THIN_INSTANCES) && CJ(JJ, !!ZJ.PREPASS_VELOCITY), ZJ.INSTANCESCOLOR && JJ.push("instanceColor")
    }

    function zJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sJ = 0;
      for (let nJ = 0; nJ < cJ && JJ["LIGHT" + nJ]; nJ++) nJ > 0 && (sJ = eJ + nJ, ZJ.addFallback(sJ, "LIGHT" + nJ)), JJ.SHADOWS || (JJ["SHADOW" + nJ] && ZJ.addFallback(eJ, "SHADOW" + nJ), JJ["SHADOWPCF" + nJ] && ZJ.addFallback(eJ, "SHADOWPCF" + nJ), JJ["SHADOWPCSS" + nJ] && ZJ.addFallback(eJ, "SHADOWPCSS" + nJ), JJ["SHADOWPOISSON" + nJ] && ZJ.addFallback(eJ, "SHADOWPOISSON" + nJ), JJ["SHADOWESM" + nJ] && ZJ.addFallback(eJ, "SHADOWESM" + nJ), JJ["SHADOWCLOSEESM" + nJ] && ZJ.addFallback(eJ, "SHADOWCLOSEESM" + nJ));
      return sJ
    }

    function QJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      let PJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        xJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        FJ = arguments.length > 9 ? arguments[9] : void 0,
        iJ = arguments.length > 10 ? arguments[10] : void 0;
      if (WJ._areMiscDirty) {
        WJ.LOGARITHMICDEPTH = cJ, WJ.POINTSIZE = eJ, WJ.FOG = sJ && function(JJ, ZJ) {
          return ZJ.fogEnabled && JJ.applyFog && 0 !== ZJ.fogMode
        }(JJ, ZJ), WJ.NONUNIFORMSCALING = JJ.nonUniformScaling, WJ.ALPHATEST = nJ, WJ.DECAL_AFTER_DETAIL = PJ, WJ.USE_VERTEX_PULLING = xJ, WJ.RIGHT_HANDED = ZJ.useRightHandedSystem;
        const hJ = xJ ? FJ?.geometry?.getIndexBuffer() : null,
          SJ = !!FJ && FJ.isUnIndexed;
        WJ.VERTEX_PULLING_USE_INDEX_BUFFER = !!hJ && !SJ, WJ.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!hJ || SJ) && hJ.is32Bits, WJ.VERTEXOUTPUT_INVARIANT = !!iJ
      }
    }

    function VJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!JJ.lightsEnabled || eJ) return !0;
      const sJ = ZJ.lightSources,
        nJ = Math.min(sJ.length, cJ);
      for (let WJ = 0; WJ < nJ; WJ++)
        if (!sJ[WJ].areLightTexturesReady()) return !1;
      return !0
    }

    function GJ(JJ, ZJ, cJ, sJ) {
      let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        WJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!cJ._areLightsDirty) return cJ._needNormals;
      const PJ = nJ;
      nJ = function(JJ, ZJ) {
        const cJ = JJ.TC().getCaps().maxUniformBuffersPerShaderStage;
        if (null == cJ) return ZJ;
        const eJ = Math.max(cJ - bJ, 1);
        return Math.min(ZJ, eJ)
      }(JJ, nJ);
      let xJ = 0;
      const FJ = {
        needNormals: cJ._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (JJ.lightsEnabled && !WJ) {
        ZJ.lightSources.length > nJ && nJ < PJ && function(JJ, ZJ, cJ, sJ) {
          let nJ = EJ.get(JJ);
          nJ || (nJ = new Set, EJ.set(JJ, nJ)), nJ.has(sJ) || (nJ.add(sJ), eJ.b.Warn(`maxSimultaneousLights is ${ZJ} but this engine supports at most ${cJ} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${sJ} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${sJ+bJ} uniform buffers, over the device limit of ${JJ.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${cJ}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${cJ} or less to silence this warning.`))
        }(JJ.TC(), PJ, nJ, Math.min(ZJ.lightSources.length, PJ));
        for (const eJ of ZJ.lightSources)
          if (dJ(JJ, ZJ, eJ, xJ, cJ, sJ, FJ), xJ++, xJ === nJ) break
      }
      cJ.SPECULARTERM = FJ.specularEnabled, cJ.SHADOWS = FJ.shadowEnabled;
      const iJ = Math.max(nJ, cJ.MAXLIGHTCOUNT || 0);
      for (let eJ = xJ; eJ < iJ; eJ++) void 0 !== cJ["LIGHT" + eJ] && (cJ["LIGHT" + eJ] = !1, cJ["HEMILIGHT" + eJ] = !1, cJ["POINTLIGHT" + eJ] = !1, cJ["DIRLIGHT" + eJ] = !1, cJ["SPOTLIGHT" + eJ] = !1, cJ["AREALIGHT" + eJ] = !1, cJ["CLUSTLIGHT" + eJ] = !1, cJ["SHADOW" + eJ] = !1, cJ["SHADOWCSM" + eJ] = !1, cJ["SHADOWCSMDEBUG" + eJ] = !1, cJ["SHADOWCSMNUM_CASCADES" + eJ] = !1, cJ["SHADOWCSMUSESHADOWMAXZ" + eJ] = !1, cJ["SHADOWCSMNOBLEND" + eJ] = !1, cJ["SHADOWCSM_RIGHTHANDED" + eJ] = !1, cJ["SHADOWPCF" + eJ] = !1, cJ["SHADOWPCSS" + eJ] = !1, cJ["SHADOWPOISSON" + eJ] = !1, cJ["SHADOWESM" + eJ] = !1, cJ["SHADOWCLOSEESM" + eJ] = !1, cJ["SHADOWCUBE" + eJ] = !1, cJ["SHADOWLOWQUALITY" + eJ] = !1, cJ["SHADOWMEDIUMQUALITY" + eJ] = !1);
      cJ.LIGHTCOUNT = xJ, cJ.MAXLIGHTCOUNT = nJ;
      const hJ = JJ.TC().getCaps();
      return void 0 === cJ.SHADOWFLOAT && (FJ.needRebuild = !0), cJ.SHADOWFLOAT = FJ.shadowEnabled && (hJ.textureFloatRender && hJ.textureFloatLinearFiltering || hJ.textureHalfFloatRender && hJ.textureHalfFloatLinearFiltering), cJ.LIGHTMAPEXCLUDED = FJ.lightmapMode, FJ.needRebuild && cJ.rebuild(), FJ.needNormals
    }

    function kJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (ZJ && PJ.e.ReflectionTextureEnabled) {
        if (!ZJ.isReadyOrNotBlocking()) return !1;
        cJ._needNormals = !0, cJ.REFLECTION = !0, cJ.GAMMAREFLECTION = ZJ.gammaSpace, cJ.RGBDREFLECTION = ZJ.isRGBD, cJ.LODINREFLECTIONALPHA = ZJ.lodLevelInAlpha, cJ.LINEARSPECULARREFLECTION = ZJ.linearSpecularLOD, cJ.USEIRRADIANCEMAP = !1, cJ.LODBASEDMICROSFURACE = JJ.TC().getCaps().textureLOD;
        const WJ = JJ.TC();
        switch (eJ && sJ > 0 ? (cJ.NUM_SAMPLES = "" + sJ, WJ._features.needTypeSuffixInShaderConstants && (cJ.NUM_SAMPLES = cJ.NUM_SAMPLES + "u"), cJ.REALTIME_FILTERING = !0, JJ.iblCdfGenerator && (cJ.IBL_CDF_FILTERING = !0)) : cJ.REALTIME_FILTERING = !1, cJ.INVERTCUBICMAP = 6 === ZJ.coordinatesMode, cJ.REFLECTIONMAP_3D = ZJ.isCube, cJ.REFLECTIONMAP_OPPOSITEZ = cJ.REFLECTIONMAP_3D && JJ.useRightHandedSystem ? !ZJ.invertZ : ZJ.invertZ, cJ.REFLECTIONMAP_CUBIC = !1, cJ.REFLECTIONMAP_EXPLICIT = !1, cJ.REFLECTIONMAP_PLANAR = !1, cJ.REFLECTIONMAP_PROJECTION = !1, cJ.REFLECTIONMAP_SKYBOX = !1, cJ.REFLECTIONMAP_SPHERICAL = !1, cJ.REFLECTIONMAP_EQUIRECTANGULAR = !1, cJ.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, cJ.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, ZJ.coordinatesMode) {
          case 0:
            cJ.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            cJ.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            cJ.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            cJ.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            cJ.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            cJ.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            cJ.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            cJ.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            cJ.REFLECTIONMAP_CUBIC = !0, cJ.USE_LOCAL_REFLECTIONMAP_CUBIC = !!ZJ.boundingBoxSize
        }
        5 !== ZJ.coordinatesMode && (ZJ.irradianceTexture ? (cJ.USEIRRADIANCEMAP = !0, cJ.USESPHERICALFROMREFLECTIONMAP = !1, cJ.USESPHERICALINVERTEX = !1, ZJ.irradianceTexture._dominantDirection ? cJ.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : cJ.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : ZJ.isCube && (cJ.USESPHERICALFROMREFLECTIONMAP = !0, cJ.USEIRRADIANCEMAP = !1, cJ.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, cJ.USESPHERICALINVERTEX = nJ))
      } else cJ.REFLECTION = !1, cJ.REFLECTIONMAP_3D = !1, cJ.REFLECTIONMAP_SPHERICAL = !1, cJ.REFLECTIONMAP_PLANAR = !1, cJ.REFLECTIONMAP_CUBIC = !1, cJ.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, cJ.REFLECTIONMAP_PROJECTION = !1, cJ.REFLECTIONMAP_SKYBOX = !1, cJ.REFLECTIONMAP_EXPLICIT = !1, cJ.REFLECTIONMAP_EQUIRECTANGULAR = !1, cJ.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, cJ.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, cJ.INVERTCUBICMAP = !1, cJ.USESPHERICALFROMREFLECTIONMAP = !1, cJ.USEIRRADIANCEMAP = !1, cJ.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, cJ.USESPHERICALINVERTEX = !1, cJ.REFLECTIONMAP_OPPOSITEZ = !1, cJ.LODINREFLECTIONALPHA = !1, cJ.GAMMAREFLECTION = !1, cJ.RGBDREFLECTION = !1, cJ.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function dJ(JJ, ZJ, cJ, eJ, sJ, WJ, PJ) {
      switch (PJ.needNormals = !0, void 0 === sJ["LIGHT" + eJ] && (PJ.needRebuild = !0), sJ["LIGHT" + eJ] = !0, sJ["SPOTLIGHT" + eJ] = !1, sJ["HEMILIGHT" + eJ] = !1, sJ["POINTLIGHT" + eJ] = !1, sJ["DIRLIGHT" + eJ] = !1, sJ["AREALIGHT" + eJ] = !1, sJ["CLUSTLIGHT" + eJ] = !1, cJ.prepareLightSpecificDefines(sJ, eJ), sJ["LIGHT_FALLOFF_PHYSICAL" + eJ] = !1, sJ["LIGHT_FALLOFF_GLTF" + eJ] = !1, sJ["LIGHT_FALLOFF_STANDARD" + eJ] = !1, cJ.falloffType) {
        case nJ.e.FALLOFF_GLTF:
          sJ["LIGHT_FALLOFF_GLTF" + eJ] = !0;
          break;
        case nJ.e.FALLOFF_PHYSICAL:
          sJ["LIGHT_FALLOFF_PHYSICAL" + eJ] = !0;
          break;
        case nJ.e.FALLOFF_STANDARD:
          sJ["LIGHT_FALLOFF_STANDARD" + eJ] = !0
      }
      if (WJ && !cJ.specular.equalsFloats(0, 0, 0) && (PJ.specularEnabled = !0), sJ["SHADOW" + eJ] = !1, sJ["SHADOWCSM" + eJ] = !1, sJ["SHADOWCSMDEBUG" + eJ] = !1, sJ["SHADOWCSMNUM_CASCADES" + eJ] = !1, sJ["SHADOWCSMUSESHADOWMAXZ" + eJ] = !1, sJ["SHADOWCSMNOBLEND" + eJ] = !1, sJ["SHADOWCSM_RIGHTHANDED" + eJ] = !1, sJ["SHADOWPCF" + eJ] = !1, sJ["SHADOWPCSS" + eJ] = !1, sJ["SHADOWPOISSON" + eJ] = !1, sJ["SHADOWESM" + eJ] = !1, sJ["SHADOWCLOSEESM" + eJ] = !1, sJ["SHADOWCUBE" + eJ] = !1, sJ["SHADOWLOWQUALITY" + eJ] = !1, sJ["SHADOWMEDIUMQUALITY" + eJ] = !1, ZJ && ZJ.receiveShadows && JJ.shadowsEnabled && cJ.shadowEnabled) {
        const ZJ = cJ.getShadowGenerator(JJ.activeCamera) ?? cJ.getShadowGenerator();
        if (ZJ) {
          const JJ = ZJ.getShadowMap();
          JJ && JJ.renderList && JJ.renderList.length > 0 && (PJ.shadowEnabled = !0, ZJ.prepareDefines(sJ, eJ))
        }
      }
      cJ.lightmapMode != nJ.e.LIGHTMAP_DEFAULT ? (PJ.lightmapMode = !0, sJ["LIGHTMAPEXCLUDED" + eJ] = !0, sJ["LIGHTMAPNOSPECULAR" + eJ] = cJ.lightmapMode == nJ.e.LIGHTMAP_SHADOWSONLY) : (sJ["LIGHTMAPEXCLUDED" + eJ] = !1, sJ["LIGHTMAPNOSPECULAR" + eJ] = !1)
    }

    function MJ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        PJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        xJ = function(JJ, ZJ) {
          let cJ = !1;
          if (JJ.activeCamera) {
            const eJ = ZJ.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              sJ = ZJ.CAMERA_PERSPECTIVE ? 1 : 0,
              nJ = 1 === JJ.activeCamera.mode ? 1 : 0,
              WJ = 0 === JJ.activeCamera.mode ? 1 : 0;
            (eJ ^ nJ || sJ ^ WJ) && (ZJ.CAMERA_ORTHOGRAPHIC = 1 === nJ, ZJ.CAMERA_PERSPECTIVE = 1 === WJ, cJ = !0)
          }
          return cJ
        }(JJ, eJ);
      !1 !== nJ && (xJ = (0, WJ.k)(cJ, JJ, eJ)), eJ.DEPTHPREPASS !== !ZJ.getColorWrite() && (eJ.DEPTHPREPASS = !eJ.DEPTHPREPASS, xJ = !0), eJ.INSTANCES !== sJ && (eJ.INSTANCES = sJ, xJ = !0), eJ.THIN_INSTANCES !== PJ && (eJ.THIN_INSTANCES = PJ, xJ = !0), xJ && eJ.markAsUnprocessed()
    }
    const YJ = 40,
      uJ = 64,
      OJ = new WeakMap,
      KJ = new WeakSet;

    function lJ(JJ, ZJ, cJ, sJ) {
      let nJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        WJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        PJ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!ZJ._areAttributesDirty && ZJ._needNormals === ZJ._normals && ZJ._needUVs === ZJ._uvs) return !1;
      ZJ._normals = ZJ._needNormals, ZJ._uvs = ZJ._needUVs, ZJ.NORMAL = ZJ._needNormals && JJ.isVerticesDataPresent("normal"), ZJ._needNormals && JJ.isVerticesDataPresent("tangent") && (ZJ.TANGENT = !0);
      for (let eJ = 1; eJ <= 6; ++eJ) ZJ["UV" + eJ] = !!ZJ._needUVs && JJ.isVerticesDataPresent(`uv${1===eJ?"":eJ}`);
      if (cJ) {
        const cJ = JJ.useVertexColors && JJ.isVerticesDataPresent("color");
        ZJ.VERTEXCOLOR = cJ, ZJ.VERTEXALPHA = JJ.hasVertexAlpha && cJ && WJ
      }
      return JJ.isVerticesDataPresent("instanceColor") && (JJ.PnJ || JJ.hasThinInstances) && (ZJ.INSTANCESCOLOR = !0), sJ && function(JJ, ZJ) {
        if (JJ.useBones && JJ.computeBonesUsingShaders && JJ.skeleton) {
          ZJ.NUM_BONE_INFLUENCERS = JJ.numBoneInfluencers;
          const cJ = void 0 !== ZJ.BONETEXTURE;
          if (JJ.skeleton.isUsingTextureForMatrices && cJ) ZJ.BONETEXTURE = !0;
          else {
            ZJ.BonesPerMesh = JJ.skeleton.bones.length + 1, ZJ.BONETEXTURE = !cJ && void 0;
            const sJ = JJ.rM(),
              nJ = sJ.prePassRenderer;
            if (nJ && nJ.enabled) {
              const cJ = -1 === nJ.excludedSkinnedMesh.indexOf(JJ);
              ZJ.BONES_VELOCITY_ENABLED = cJ
            }
            const WJ = !0 === ZJ.MULTIVIEW,
              PJ = 2 * ZJ.BonesPerMesh + (WJ ? 1 : 0);
            if (OJ.get(JJ.skeleton) !== PJ) {
              OJ.set(JJ.skeleton, PJ);
              const cJ = sJ.TC().getCaps().maxVertexUniformVectors;
              if (cJ && !KJ.has(JJ.skeleton)) {
                const sJ = 4 * ZJ.BonesPerMesh,
                  nJ = WJ ? uJ : YJ,
                  PJ = Math.max(cJ - nJ, 0);
                (sJ > PJ || WJ && 3 * sJ > cJ) && (KJ.add(JJ.skeleton), eJ.b.Warn(`Skeleton "${JJ.skeleton.name}": ${JJ.skeleton.bones.length} bones stored as vertex uniforms use ${sJ} of ~${PJ} usable uniform vectors${WJ?" (multiview)":""} on a device reporting ${cJ}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else ZJ.NUM_BONE_INFLUENCERS = 0, ZJ.BonesPerMesh = 0, void 0 !== ZJ.BONETEXTURE && (ZJ.BONETEXTURE = !1)
      }(JJ, ZJ), nJ && function(JJ, ZJ) {
        const cJ = JJ.morphTargetManager;
        cJ ? (ZJ.MORPHTARGETS_UV = cJ.supportsUVs && ZJ.UV1, ZJ.MORPHTARGETS_UV2 = cJ.supportsUV2s && ZJ.UV2, ZJ.MORPHTARGETS_TANGENT = cJ.supportsTangents && ZJ.TANGENT, ZJ.MORPHTARGETS_NORMAL = cJ.supportsNormals && ZJ.NORMAL, ZJ.MORPHTARGETS_POSITION = cJ.supportsPositions, ZJ.MORPHTARGETS_COLOR = cJ.supportsColors, ZJ.MORPHTARGETTEXTURE_HASUVS = cJ.hasUVs, ZJ.MORPHTARGETTEXTURE_HASUV2S = cJ.hasUV2s, ZJ.MORPHTARGETTEXTURE_HASTANGENTS = cJ.hasTangents, ZJ.MORPHTARGETTEXTURE_HASNORMALS = cJ.hasNormals, ZJ.MORPHTARGETTEXTURE_HASPOSITIONS = cJ.hasPositions, ZJ.MORPHTARGETTEXTURE_HASCOLORS = cJ.hasColors, ZJ.NUM_MORPH_INFLUENCERS = cJ.numMaxInfluencers || cJ.numInfluencers, ZJ.MORPHTARGETS = ZJ.NUM_MORPH_INFLUENCERS > 0, ZJ.MORPHTARGETS_TEXTURE = cJ.isUsingTextureForTargets) : (ZJ.MORPHTARGETS_UV = !1, ZJ.MORPHTARGETS_UV2 = !1, ZJ.MORPHTARGETS_TANGENT = !1, ZJ.MORPHTARGETS_NORMAL = !1, ZJ.MORPHTARGETS_POSITION = !1, ZJ.MORPHTARGETS_COLOR = !1, ZJ.MORPHTARGETTEXTURE_HASUVS = !1, ZJ.MORPHTARGETTEXTURE_HASUV2S = !1, ZJ.MORPHTARGETTEXTURE_HASTANGENTS = !1, ZJ.MORPHTARGETTEXTURE_HASNORMALS = !1, ZJ.MORPHTARGETTEXTURE_HASPOSITIONS = !1, ZJ.MORPHTARGETTEXTURE_HAS_COLORS = !1, ZJ.MORPHTARGETS = !1, ZJ.NUM_MORPH_INFLUENCERS = 0)
      }(JJ, ZJ), PJ && function(JJ, ZJ) {
        const cJ = JJ.bakedVertexAnimationManager;
        ZJ.BAKED_VERTEX_ANIMATION_TEXTURE = !(!cJ || !cJ.isEnabled)
      }(JJ, ZJ), !0
    }

    function NJ(JJ, ZJ) {
      if (JJ.activeCamera) {
        const cJ = ZJ.MULTIVIEW;
        ZJ.MULTIVIEW = null !== JJ.activeCamera.outputRenderTarget && JJ.activeCamera.outputRenderTarget.getViewCount() > 1, ZJ.MULTIVIEW != cJ && ZJ.markAsUnprocessed()
      }
    }

    function yJ(JJ, ZJ, cJ) {
      const eJ = ZJ.ORDER_INDEPENDENT_TRANSPARENCY,
        sJ = ZJ.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      ZJ.ORDER_INDEPENDENT_TRANSPARENCY = JJ.useOrderIndependentTransparency && cJ, ZJ.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !JJ.TC().getCaps().textureFloatLinearFiltering, eJ === ZJ.ORDER_INDEPENDENT_TRANSPARENCY && sJ === ZJ.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || ZJ.markAsUnprocessed()
    }

    function DJ(JJ, ZJ, cJ) {
      const eJ = ZJ.PREPASS;
      if (!ZJ._arePrePassDirty) return;
      const sJ = [{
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
      if (JJ.prePassRenderer && JJ.prePassRenderer.enabled && cJ) {
        ZJ.PREPASS = !0, ZJ.SCENE_MRT_COUNT = JJ.prePassRenderer.mrtCount, ZJ.PREPASS_NORMAL_WORLDSPACE = JJ.prePassRenderer.generateNormalsInWorldSpace, ZJ.PREPASS_COLOR = !0, ZJ.PREPASS_COLOR_INDEX = 0;
        for (let cJ = 0; cJ < sJ.length; cJ++) {
          const eJ = JJ.prePassRenderer.getIndex(sJ[cJ].type); - 1 !== eJ ? (ZJ[sJ[cJ].define] = !0, ZJ[sJ[cJ].index] = eJ) : ZJ[sJ[cJ].define] = !1
        }
      } else {
        ZJ.PREPASS = !1;
        for (let JJ = 0; JJ < sJ.length; JJ++) ZJ[sJ[JJ].define] = !1
      }
      ZJ.PREPASS != eJ && (ZJ.markAsUnprocessed(), ZJ.markAsImageProcessingDirty())
    }

    function BJ(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        PJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        xJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        FJ = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      sJ && sJ.push("Light" + JJ), nJ || (ZJ.push("vLightData" + JJ, "vLightDiffuse" + JJ, "vLightSpecular" + JJ, "vLightDirection" + JJ, "vLightWidth" + JJ, "vLightHeight" + JJ, "vLightFalloff" + JJ, "vLightGround" + JJ, "vSliceData" + JJ, "vSliceRanges" + JJ, "lightMatrix" + JJ, "shadowsInfo" + JJ, "depthValues" + JJ), cJ.push("shadowTexture" + JJ), cJ.push("depthTexture" + JJ), ZJ.push("viewFrustumZ" + JJ, "cascadeBlendFactor" + JJ, "lightSizeUVCorrection" + JJ, "depthCorrection" + JJ, "penumbraDarkness" + JJ, "frustumLengths" + JJ), eJ && (cJ.push("projectionLightTexture" + JJ), ZJ.push("textureProjectionMatrix" + JJ)), WJ && cJ.push("iesLightTexture" + JJ), xJ && cJ.push("rectAreaLightEmissionTexture" + JJ), PJ && (cJ.push("lightDataTexture" + JJ), FJ || cJ.push("tileMaskTexture" + JJ)))
    }

    function rJ(JJ, ZJ, cJ) {
      const eJ = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      cJ && eJ.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), JJ.push(...eJ);
      ZJ.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function mJ(JJ, ZJ, cJ) {
      let eJ, sJ, nJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        WJ = null;
      if (JJ.uniformsNames) {
        const PJ = JJ;
        eJ = PJ.uniformsNames, sJ = PJ.uniformBuffersNames, ZJ = PJ.samplers, cJ = PJ.defines, nJ = PJ.maxSimultaneousLights || 0, WJ = PJ.shaderLanguage ?? null
      } else eJ = JJ, ZJ || (ZJ = []);
      for (let PJ = 0; PJ < nJ && cJ["LIGHT" + PJ]; PJ++) BJ(PJ, eJ, ZJ, cJ["PROJECTEDLIGHTTEXTURE" + PJ], sJ, !1, cJ["IESLIGHTTEXTURE" + PJ], cJ["CLUSTLIGHT" + PJ], cJ["RECTAREALIGHTEMISSIONTEXTURE" + PJ], 1 === WJ);
      cJ.NUM_MORPH_INFLUENCERS && (eJ.push("morphTargetInfluences"), eJ.push("morphTargetCount")), cJ.BAKED_VERTEX_ANIMATION_TEXTURE && (eJ.push("bakedVertexAnimationSettings"), eJ.push("bakedVertexAnimationTextureSizeInverted"), eJ.push("bakedVertexAnimationTime"), ZJ.push("bakedVertexAnimationTexture"))
    }

    function fJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      JJ.addUniform("vReflectionInfos", 2), JJ.addUniform("reflectionMatrix", 16), ZJ && JJ.addUniform("vReflectionMicrosurfaceInfos", 3), cJ && (JJ.addUniform("vReflectionPosition", 3), JJ.addUniform("vReflectionSize", 3)), eJ && (JJ.addUniform("vReflectionFilteringInfo", 2), JJ.addUniform("vReflectionDominantDirection", 3)), nJ && JJ.addUniform("vReflectionColor", 3), sJ && (JJ.addUniform("vSphericalL00", 3), JJ.addUniform("vSphericalL1_1", 3), JJ.addUniform("vSphericalL10", 3), JJ.addUniform("vSphericalL11", 3), JJ.addUniform("vSphericalL2_2", 3), JJ.addUniform("vSphericalL2_1", 3), JJ.addUniform("vSphericalL20", 3), JJ.addUniform("vSphericalL21", 3), JJ.addUniform("vSphericalL22", 3), JJ.addUniform("vSphericalX", 3), JJ.addUniform("vSphericalY", 3), JJ.addUniform("vSphericalZ", 3), JJ.addUniform("vSphericalXX_ZZ", 3), JJ.addUniform("vSphericalYY_ZZ", 3), JJ.addUniform("vSphericalZZ", 3), JJ.addUniform("vSphericalXY", 3), JJ.addUniform("vSphericalYZ", 3), JJ.addUniform("vSphericalZX", 3))
    }
  },
  42308: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(38579),
      sJ = cJ(42243);
    class nJ extends sJ.b {
      constructor(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(JJ, ZJ, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new eJ.e, this._storeEffectOnSubMeshes = cJ
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(JJ, ZJ) {
        return !!JJ && (!this._storeEffectOnSubMeshes || (!JJ.TE || 0 === JJ.TE.length || this.isReadyForSubMesh(JJ, JJ.TE[0], ZJ)))
      }
      _isReadyForSubMesh(JJ) {
        const ZJ = JJ.materialDefines;
        return !(this.checkReadyOnEveryCall || !JJ.effect || !ZJ || ZJ._renderId !== this.rM().getRenderId())
      }
      bindOnlyWorldMatrix(JJ) {
        this._activeEffect.setMatrix("world", JJ)
      }
      bindOnlyNormalMatrix(JJ) {
        this._activeEffect.setMatrix("normalMatrix", JJ)
      }
      bind(JJ, ZJ) {
        ZJ && this.bindForSubMesh(JJ, ZJ, ZJ.TE[0])
      }
      _afterBind(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(JJ, ZJ, cJ), this.rM()._cachedEffect = ZJ, cJ ? cJ._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return cJ._drawWrapper._forceRebindOnNextCall || JJ.isCachedMaterialInvalid(this, ZJ, eJ)
      }
      dispose(JJ, ZJ, cJ) {
        this._activeEffect = void 0, super.dispose(JJ, ZJ, cJ)
      }
    }
  },
  42334: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      f: () => sJ
    });
    const eJ = new WeakMap;

    function sJ(JJ) {
      const ZJ = JJ.getVertexBuffers();
      if (!ZJ) return null;
      let cJ = eJ.get(JJ);
      if (cJ) {
        let JJ = !1;
        for (const eJ in ZJ)
          if (!cJ.has(eJ)) {
            JJ = !0;
            break
          } if (!JJ) return cJ
      } else cJ = new Map, eJ.set(JJ, cJ);
      for (const eJ in ZJ) {
        const JJ = ZJ[eJ];
        if (JJ) {
          const ZJ = JJ.byteOffset,
            sJ = JJ.byteStride,
            nJ = JJ.type,
            WJ = JJ.normalized;
          cJ.set(eJ, {
            offset: ZJ,
            stride: sJ,
            type: nJ,
            normalized: WJ
          })
        }
      }
      return cJ
    }

    function nJ(JJ, ZJ) {
      ZJ.forEach(((ZJ, cJ) => {
        const eJ = `vp_${cJ}_info`;
        JJ.setFloat4(eJ, ZJ.offset, ZJ.stride, ZJ.type, ZJ.normalized ? 1 : 0)
      }))
    }
  },
  42277: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ,
      h: () => xJ
    });
    var eJ = cJ(41949),
      sJ = cJ(38579),
      nJ = cJ(41952);
    let WJ = (() => {
      var JJ;
      let ZJ, cJ, sJ = [];
      return JJ = class {
        static extractMinAndMaxIndexed(JJ, ZJ, cJ, eJ, sJ, nJ) {
          for (let WJ = cJ; WJ < cJ + eJ; WJ++) {
            const cJ = 3 * ZJ[WJ],
              eJ = JJ[cJ],
              PJ = JJ[cJ + 1],
              xJ = JJ[cJ + 2];
            sJ.minimizeInPlaceFromFloats(eJ, PJ, xJ), nJ.maximizeInPlaceFromFloats(eJ, PJ, xJ)
          }
        }
        static extractMinAndMax(JJ, ZJ, cJ, eJ, sJ, nJ) {
          for (let WJ = ZJ, PJ = ZJ * eJ; WJ < ZJ + cJ; WJ++, PJ += eJ) {
            const ZJ = JJ[PJ],
              cJ = JJ[PJ + 1],
              eJ = JJ[PJ + 2];
            sJ.minimizeInPlaceFromFloats(ZJ, cJ, eJ), nJ.maximizeInPlaceFromFloats(ZJ, cJ, eJ)
          }
        }
      }, (() => {
        const WJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [nJ.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], cJ = [nJ.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, eJ.h)(JJ, null, ZJ, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: JJ => "extractMinAndMaxIndexed" in JJ,
            get: JJ => JJ.extractMinAndMaxIndexed
          },
          metadata: WJ
        }, null, sJ), (0, eJ.h)(JJ, null, cJ, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: JJ => "extractMinAndMax" in JJ,
            get: JJ => JJ.extractMinAndMax
          },
          metadata: WJ
        }, null, sJ), WJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: WJ
        }), (0, eJ.i)(JJ, sJ)
      })(), JJ
    })();

    function PJ(JJ, ZJ, cJ, eJ) {
      let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const PJ = new sJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        xJ = new sJ.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return WJ.extractMinAndMaxIndexed(JJ, ZJ, cJ, eJ, PJ, xJ), nJ && (PJ.x -= PJ.x * nJ.x + nJ.y, PJ.y -= PJ.y * nJ.x + nJ.y, PJ.z -= PJ.z * nJ.x + nJ.y, xJ.x += xJ.x * nJ.x + nJ.y, xJ.y += xJ.y * nJ.x + nJ.y, xJ.z += xJ.z * nJ.x + nJ.y), {
        minimum: PJ,
        maximum: xJ
      }
    }

    function xJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        nJ = arguments.length > 4 ? arguments[4] : void 0;
      const PJ = new sJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        xJ = new sJ.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return nJ || (nJ = 3), WJ.extractMinAndMax(JJ, ZJ, cJ, nJ, PJ, xJ), eJ && (PJ.x -= PJ.x * eJ.x + eJ.y, PJ.y -= PJ.y * eJ.x + eJ.y, PJ.z -= PJ.z * eJ.x + eJ.y, xJ.x += xJ.x * eJ.x + eJ.y, xJ.y += xJ.y * eJ.x + eJ.y, xJ.z += xJ.z * eJ.x + eJ.y), {
        minimum: PJ,
        maximum: xJ
      }
    }
  },
  42248: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => iJ
    });
    var eJ, sJ = cJ(42085),
      nJ = cJ(42253),
      WJ = cJ(42261),
      PJ = cJ(42277),
      xJ = cJ(42286),
      FJ = cJ(41835);
    class iJ {
      get materialDefines() {
        const JJ = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof JJ ? null : JJ
      }
      set materialDefines(JJ) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = JJ
      }
      _getDrawWrapper(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        JJ = JJ ?? this._engine.currentRenderPassId;
        let cJ = this._drawWrappers[JJ];
        return !cJ && ZJ && (this._drawWrappers[JJ] = cJ = new xJ.d(this._mesh.rM().TC())), cJ
      }
      _removeDrawWrapper(JJ) {
        let ZJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[JJ]?.dispose(ZJ), this._drawWrappers[JJ] = void 0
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
      _setMainDrawWrapperOverride(JJ) {
        this._mainDrawWrapperOverride = JJ
      }
      setEffect(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const sJ = this._drawWrapper;
        sJ.setEffect(JJ, ZJ, eJ), void 0 !== cJ && (sJ.materialContext = cJ), JJ || (sJ.defines = null, sJ.materialContext = void 0)
      }
      resetDrawCache(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== JJ) return void this._removeDrawWrapper(JJ, !0, ZJ);
          for (const JJ of this._drawWrappers) JJ?.dispose(ZJ)
        }
        this._drawWrappers = []
      }
      static AddToMesh(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        return new iJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        let PJ = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          xJ = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = JJ, this.verticesStart = ZJ, this.verticesCount = cJ, this.indexStart = eJ, this.indexCount = sJ, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = nJ, this._renderingMesh = WJ || nJ, xJ && nJ.TE.push(this), this._engine = this._mesh.rM().TC(), this.resetDrawCache(), this._trianglePlanes = [], this._id = nJ.TE.length - 1, PJ && (this.refreshBoundingInfo(), nJ.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      TY() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.TY() : this._boundingInfo
      }
      setBoundingInfo(JJ) {
        return this._boundingInfo = JJ, this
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
        const JJ = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return JJ || this._renderingMesh
      }
      et() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const ZJ = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!ZJ) return JJ && this._mesh.rM()._hasDefaultMaterial ? this._mesh.rM().defaultMaterial : null;
        if (this._isMultiMaterial(ZJ)) {
          const JJ = ZJ.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== JJ && (this._currentMaterial = JJ, this.resetDrawCache()), JJ
        }
        return ZJ
      }
      _isMultiMaterial(JJ) {
        return void 0 !== JJ.getSubMaterial
      }
      refreshBoundingInfo() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (JJ || (JJ = this._renderingMesh.getVerticesData(sJ.j.PositionKind)), !JJ) return this._boundingInfo = this._mesh.TY(), this;
        const ZJ = this._renderingMesh.cnJ();
        let cJ;
        if (0 === this.indexStart && this.indexCount === ZJ.length) {
          const JJ = this._renderingMesh.TY();
          cJ = {
            minimum: JJ.minimum.clone(),
            maximum: JJ.maximum.clone()
          }
        } else cJ = (0, PJ.d)(JJ, ZJ, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(cJ.minimum, cJ.maximum) : this._boundingInfo = new WJ.b(cJ.minimum, cJ.maximum), this
      }
      _checkCollision(JJ) {
        return this.TY()._checkCollision(JJ)
      }
      updateBoundingInfo(JJ) {
        let ZJ = this.TY();
        return ZJ || (this.refreshBoundingInfo(), ZJ = this.TY()), ZJ && ZJ.update(JJ), this
      }
      isInFrustum(JJ) {
        const ZJ = this.TY();
        return !!ZJ && ZJ.isInFrustum(JJ, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(JJ) {
        const ZJ = this.TY();
        return !!ZJ && ZJ.isCompletelyInFrustum(JJ)
      }
      render(JJ) {
        return this._renderingMesh.render(this, JJ, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(JJ, ZJ) {
        if (!this._linesIndexBuffer) {
          const cJ = 6 * Math.floor(this.indexCount / 3),
            eJ = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(cJ) : new Uint16Array(cJ);
          let sJ = 0;
          if (0 === JJ.length)
            for (let JJ = this.indexStart; JJ < this.indexStart + this.indexCount; JJ += 3) eJ[sJ++] = JJ, eJ[sJ++] = JJ + 1, eJ[sJ++] = JJ + 1, eJ[sJ++] = JJ + 2, eJ[sJ++] = JJ + 2, eJ[sJ++] = JJ;
          else
            for (let ZJ = this.indexStart; ZJ < this.indexStart + this.indexCount; ZJ += 3) eJ[sJ++] = JJ[ZJ], eJ[sJ++] = JJ[ZJ + 1], eJ[sJ++] = JJ[ZJ + 1], eJ[sJ++] = JJ[ZJ + 2], eJ[sJ++] = JJ[ZJ + 2], eJ[sJ++] = JJ[ZJ];
          this._linesIndexBuffer = ZJ.createIndexBuffer(eJ), this._linesIndexCount = eJ.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(JJ) {
        const ZJ = this.TY();
        return !!ZJ && JJ.intersectsBox(ZJ.boundingBox)
      }
      intersects(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = this.et();
        if (!nJ) return null;
        let WJ = 3,
          PJ = !1;
        switch (nJ.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            WJ = 1, PJ = !0
        }
        return 4 === nJ.fillMode ? cJ.length ? this._intersectLines(JJ, ZJ, cJ, this._mesh.intersectionThreshold, eJ) : this._intersectUnIndexedLines(JJ, ZJ, cJ, this._mesh.intersectionThreshold, eJ) : !cJ.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(JJ, ZJ, cJ, eJ, sJ) : this._intersectTriangles(JJ, ZJ, cJ, WJ, PJ, eJ, sJ)
      }
      _intersectLines(JJ, ZJ, cJ, eJ, sJ) {
        let WJ = null;
        for (let PJ = this.indexStart; PJ < this.indexStart + this.indexCount; PJ += 2) {
          const xJ = ZJ[cJ[PJ]],
            FJ = ZJ[cJ[PJ + 1]],
            iJ = JJ.intersectionSegment(xJ, FJ, eJ);
          if (!(iJ < 0) && ((sJ || !WJ || iJ < WJ.distance) && (WJ = new nJ.c(null, null, iJ), WJ.faceId = PJ / 2, sJ))) break
        }
        return WJ
      }
      _intersectUnIndexedLines(JJ, ZJ, cJ, eJ, sJ) {
        let WJ = null;
        for (let PJ = this.verticesStart; PJ < this.verticesStart + this.verticesCount; PJ += 2) {
          const cJ = ZJ[PJ],
            xJ = ZJ[PJ + 1],
            FJ = JJ.intersectionSegment(cJ, xJ, eJ);
          if (!(FJ < 0) && ((sJ || !WJ || FJ < WJ.distance) && (WJ = new nJ.c(null, null, FJ), WJ.faceId = PJ / 2, sJ))) break
        }
        return WJ
      }
      _intersectTriangles(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        let PJ = null,
          xJ = -1;
        for (let FJ = this.indexStart; FJ < this.indexStart + this.indexCount - (3 - eJ); FJ += eJ) {
          xJ++;
          const eJ = cJ[FJ],
            iJ = cJ[FJ + 1],
            hJ = cJ[FJ + 2];
          if (sJ && 4294967295 === hJ) {
            FJ += 2;
            continue
          }
          const SJ = ZJ[eJ],
            RJ = ZJ[iJ],
            CJ = ZJ[hJ];
          if (!SJ || !RJ || !CJ) continue;
          if (WJ && !WJ(SJ, RJ, CJ, JJ, eJ, iJ, hJ)) continue;
          const tJ = JJ.intersectsTriangle(SJ, RJ, CJ);
          if (tJ) {
            if (tJ.distance < 0) continue;
            if ((nJ || !PJ || tJ.distance < PJ.distance) && (PJ = tJ, PJ.faceId = xJ, nJ)) break
          }
        }
        return PJ
      }
      _intersectUnIndexedTriangles(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = null;
        for (let WJ = this.verticesStart; WJ < this.verticesStart + this.verticesCount; WJ += 3) {
          const cJ = ZJ[WJ],
            PJ = ZJ[WJ + 1],
            xJ = ZJ[WJ + 2];
          if (sJ && !sJ(cJ, PJ, xJ, JJ, -1, -1, -1)) continue;
          const FJ = JJ.intersectsTriangle(cJ, PJ, xJ);
          if (FJ) {
            if (FJ.distance < 0) continue;
            if ((eJ || !nJ || FJ.distance < nJ.distance) && (nJ = FJ, nJ.faceId = WJ / 3, eJ)) break
          }
        }
        return nJ
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(JJ, ZJ) {
        const cJ = new iJ(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, JJ, ZJ, !1);
        if (!this.IsGlobal) {
          const JJ = this.TY();
          if (!JJ) return cJ;
          cJ._boundingInfo = new WJ.b(JJ.minimum, JJ.maximum)
        }
        return cJ
      }
      dispose() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.rM().TC()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const ZJ = this._mesh.TE.indexOf(this);
        this._mesh.TE.splice(ZJ, 1), this.resetDrawCache(void 0, JJ)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WJ = Number.MAX_VALUE,
          PJ = -Number.MAX_VALUE;
        const xJ = (sJ || eJ).cnJ();
        for (let FJ = ZJ; FJ < ZJ + cJ; FJ++) {
          const JJ = xJ[FJ];
          JJ < WJ && (WJ = JJ), JJ > PJ && (PJ = JJ)
        }
        return new iJ(JJ, WJ, PJ - WJ + 1, ZJ, cJ, eJ, sJ, nJ)
      }
    }(eJ = iJ.prototype).projectToRef ?? (eJ.projectToRef = (0, FJ.g)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);