export const id = 310;
export const ids = [310];
export const modules = {
  43086: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    class HF {
      constructor(FF, jF, pF) {
        this.bu = FF, this.bv = jF, this.distance = pF, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  43101: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF = pF(39420),
      oF = pF(39410),
      vF = pF(39416);
    class WF {
      constructor(FF, jF, pF) {
        this.vectors = (0, HF.d)(8, oF.q.Zero), this.center = oF.q.Zero(), this.centerWorld = oF.q.Zero(), this.extendSize = oF.q.Zero(), this.extendSizeWorld = oF.q.Zero(), this.directions = (0, HF.d)(3, oF.q.Zero), this.vectorsWorld = (0, HF.d)(8, oF.q.Zero), this.minimumWorld = oF.q.Zero(), this.maximumWorld = oF.q.Zero(), this.minimum = oF.q.Zero(), this.maximum = oF.q.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(FF, jF, pF)
      }
      reConstruct(FF, jF, pF) {
        const HF = FF.x,
          vF = FF.y,
          WF = FF.z,
          tF = jF.x,
          KF = jF.y,
          zF = jF.z,
          CF = this.vectors;
        this.minimum.FpF(HF, vF, WF), this.maximum.FpF(tF, KF, zF), CF[0].FpF(HF, vF, WF), CF[1].FpF(tF, KF, zF), CF[2].FpF(tF, vF, WF), CF[3].FpF(HF, KF, WF), CF[4].FpF(HF, vF, zF), CF[5].FpF(tF, KF, WF), CF[6].FpF(HF, KF, zF), CF[7].FpF(tF, vF, zF), jF.addToRef(FF, this.center).scaleInPlace(.5), jF.subtractToRef(FF, this.extendSize).scaleInPlace(.5), this._worldMatrix = pF || oF.e.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(FF) {
        const jF = WF._TmpVector3,
          pF = this.maximum.subtractToRef(this.minimum, jF[0]),
          HF = pF.length();
        pF.normalizeFromLength(HF);
        const oF = HF * FF,
          vF = pF.scaleInPlace(.5 * oF),
          tF = this.center.subtractToRef(vF, jF[1]),
          KF = this.center.addToRef(vF, jF[2]);
        return this.reConstruct(tF, KF, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(FF) {
        const jF = this.minimumWorld,
          pF = this.maximumWorld,
          HF = this.directions,
          vF = this.vectorsWorld,
          WF = this.vectors;
        if (FF.isIdentity()) {
          jF.wT(this.minimum), pF.wT(this.maximum);
          for (let FF = 0; FF < 8; ++FF) vF[FF].wT(WF[FF]);
          this.extendSizeWorld.wT(this.extendSize), this.centerWorld.wT(this.center)
        } else {
          jF.OjF(Number.MAX_VALUE), pF.OjF(-Number.MAX_VALUE);
          for (let HF = 0; HF < 8; ++HF) {
            const tF = vF[HF];
            oF.q.TransformCoordinatesToRef(WF[HF], FF, tF), jF.minimizeInPlace(tF), pF.maximizeInPlace(tF)
          }
          pF.subtractToRef(jF, this.extendSizeWorld).scaleInPlace(.5), pF.addToRef(jF, this.centerWorld).scaleInPlace(.5)
        }
        oF.q.FromArrayToRef(FF.m, 0, HF[0]), oF.q.FromArrayToRef(FF.m, 4, HF[1]), oF.q.FromArrayToRef(FF.m, 8, HF[2]), this._worldMatrix = FF
      }
      isInFrustum(FF) {
        return WF.IsInFrustum(this.vectorsWorld, FF)
      }
      isCompletelyInFrustum(FF) {
        return WF.IsCompletelyInFrustum(this.vectorsWorld, FF)
      }
      intersectsPoint(FF) {
        const jF = this.minimumWorld,
          pF = this.maximumWorld,
          HF = jF.x,
          oF = jF.y,
          WF = jF.z,
          tF = pF.x,
          KF = pF.y,
          zF = pF.z,
          CF = FF.x,
          qF = FF.y,
          gF = FF.z,
          iF = -vF.b;
        return !(tF - CF < iF || iF > CF - HF) && (!(KF - qF < iF || iF > qF - oF) && !(zF - gF < iF || iF > gF - WF))
      }
      intersectsSphere(FF) {
        return WF.IntersectsSphere(this.minimumWorld, this.maximumWorld, FF.centerWorld, FF.radiusWorld)
      }
      intersectsMinMax(FF, jF) {
        const pF = this.minimumWorld,
          HF = this.maximumWorld,
          oF = pF.x,
          vF = pF.y,
          WF = pF.z,
          tF = HF.x,
          KF = HF.y,
          zF = HF.z,
          CF = FF.x,
          qF = FF.y,
          gF = FF.z,
          iF = jF.x,
          lF = jF.y,
          sF = jF.z;
        return !(tF < CF || oF > iF) && (!(KF < qF || vF > lF) && !(zF < gF || WF > sF))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(FF, jF) {
        return FF.intersectsMinMax(jF.minimumWorld, jF.maximumWorld)
      }
      static IntersectsSphere(FF, jF, pF, HF) {
        const vF = WF._TmpVector3[0];
        oF.q.ClampToRef(pF, FF, jF, vF);
        return oF.q.DistanceSquared(pF, vF) <= HF * HF
      }
      static IsCompletelyInFrustum(FF, jF) {
        for (let pF = 0; pF < 6; ++pF) {
          const HF = jF[pF];
          for (let jF = 0; jF < 8; ++jF)
            if (HF.dotCoordinate(FF[jF]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(FF, jF) {
        for (let pF = 0; pF < 6; ++pF) {
          let HF = !0;
          const oF = jF[pF];
          for (let jF = 0; jF < 8; ++jF)
            if (oF.dotCoordinate(FF[jF]) >= 0) {
              HF = !1;
              break
            } if (HF) return !1
        }
        return !0
      }
    }
    WF._TmpVector3 = (0, HF.d)(3, oF.q.Zero)
  },
  43092: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => qF
    });
    var HF = pF(39420),
      oF = pF(39410),
      vF = pF(43101);
    class WF {
      constructor(FF, jF, pF) {
        this.center = oF.q.Zero(), this.centerWorld = oF.q.Zero(), this.minimum = oF.q.Zero(), this.maximum = oF.q.Zero(), this.reConstruct(FF, jF, pF)
      }
      reConstruct(FF, jF, pF) {
        this.minimum.wT(FF), this.maximum.wT(jF);
        const HF = oF.q.Distance(FF, jF);
        jF.addToRef(FF, this.center).scaleInPlace(.5), this.radius = .5 * HF, this._update(pF || oF.e.IdentityReadOnly)
      }
      scale(FF) {
        const jF = WF._TmpVector3,
          pF = this.maximum.subtractToRef(this.minimum, jF[0]),
          HF = pF.length();
        pF.normalizeFromLength(HF);
        const oF = HF * FF,
          vF = pF.scaleInPlace(.5 * oF),
          tF = this.center.subtractToRef(vF, jF[1]),
          KF = this.center.addToRef(vF, jF[2]);
        return this.reConstruct(tF, KF, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(FF) {
        if (FF.isIdentity()) this.centerWorld.wT(this.center), this.radiusWorld = this.radius;
        else {
          oF.q.TransformCoordinatesToRef(this.center, FF, this.centerWorld);
          const jF = WF._TmpVector3[0];
          oF.q.TransformNormalFromFloatsToRef(1, 1, 1, FF, jF), this.radiusWorld = Math.max(Math.abs(jF.x), Math.abs(jF.y), Math.abs(jF.z)) * this.radius
        }
      }
      isInFrustum(FF) {
        const jF = this.centerWorld,
          pF = this.radiusWorld;
        for (let HF = 0; HF < 6; HF++)
          if (FF[HF].dotCoordinate(jF) <= -pF) return !1;
        return !0
      }
      isCenterInFrustum(FF) {
        const jF = this.centerWorld;
        for (let pF = 0; pF < 6; pF++)
          if (FF[pF].dotCoordinate(jF) < 0) return !1;
        return !0
      }
      intersectsPoint(FF) {
        const jF = oF.q.DistanceSquared(this.centerWorld, FF);
        return !(this.radiusWorld * this.radiusWorld < jF)
      }
      static Intersects(FF, jF) {
        const pF = oF.q.DistanceSquared(FF.centerWorld, jF.centerWorld),
          HF = FF.radiusWorld + jF.radiusWorld;
        return !(HF * HF < pF)
      }
      static CreateFromCenterAndRadius(FF, jF, pF) {
        this._TmpVector3[0].wT(FF), this._TmpVector3[1].FpF(0, 0, jF), this._TmpVector3[2].wT(FF), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].ZKF(this._TmpVector3[1]);
        const HF = new WF(this._TmpVector3[0], this._TmpVector3[2]);
        return HF._worldMatrix = pF || oF.e.Identity(), HF
      }
    }
    WF._TmpVector3 = (0, HF.d)(3, oF.q.Zero);
    const tF = {
        min: 0,
        max: 0
      },
      KF = {
        min: 0,
        max: 0
      },
      zF = (FF, jF, pF) => {
        const HF = oF.q.Dot(jF.centerWorld, FF),
          vF = Math.abs(oF.q.Dot(jF.directions[0], FF)) * jF.extendSize.x + Math.abs(oF.q.Dot(jF.directions[1], FF)) * jF.extendSize.y + Math.abs(oF.q.Dot(jF.directions[2], FF)) * jF.extendSize.z;
        pF.min = HF - vF, pF.max = HF + vF
      },
      CF = (FF, jF, pF) => (zF(FF, jF, tF), zF(FF, pF, KF), !(tF.min > KF.max || KF.min > tF.max));
    class qF {
      constructor(FF, jF, pF) {
        this._isLocked = !1, this.boundingBox = new vF.d(FF, jF, pF), this.DKF = new WF(FF, jF, pF)
      }
      reConstruct(FF, jF, pF) {
        this.boundingBox.reConstruct(FF, jF, pF), this.DKF.reConstruct(FF, jF, pF)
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
      set isLocked(FF) {
        this._isLocked = FF
      }
      update(FF) {
        this._isLocked || (this.boundingBox._update(FF), this.DKF._update(FF))
      }
      centerOn(FF, jF) {
        const pF = qF._TmpVector3[0].wT(FF).ZKF(jF),
          HF = qF._TmpVector3[1].wT(FF).addInPlace(jF);
        return this.boundingBox.reConstruct(pF, HF, this.boundingBox.getWorldMatrix()), this.DKF.reConstruct(pF, HF, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(FF) {
        const jF = oF.q.Minimize(this.minimum, FF),
          pF = oF.q.Maximize(this.maximum, FF);
        return this.reConstruct(jF, pF, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(FF) {
        const jF = oF.m.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(jF);
        const pF = oF.m.wl[0];
        return oF.q.TransformCoordinatesToRef(FF.boundingBox.minimumWorld, jF, pF), this.encapsulate(pF), oF.q.TransformCoordinatesToRef(FF.boundingBox.maximumWorld, jF, pF), this.encapsulate(pF), this
      }
      scale(FF) {
        return this.boundingBox.scale(FF), this.DKF.scale(FF), this
      }
      isInFrustum(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === jF || 3 === jF) && this.DKF.isCenterInFrustum(FF)) return !0;
        if (!this.DKF.isInFrustum(FF)) return !1;
        return !(1 !== jF && 3 !== jF) || this.boundingBox.isInFrustum(FF)
      }
      get diagonalLength() {
        const FF = this.boundingBox;
        return FF.maximumWorld.subtractToRef(FF.minimumWorld, qF._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(FF) {
        return this.boundingBox.isCompletelyInFrustum(FF)
      }
      _checkCollision(FF) {
        return FF._canDoCollision(this.DKF.centerWorld, this.DKF.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(FF) {
        return !!this.DKF.centerWorld && (!!this.DKF.intersectsPoint(FF) && !!this.boundingBox.intersectsPoint(FF))
      }
      intersects(FF, jF) {
        if (!WF.Intersects(this.DKF, FF.DKF)) return !1;
        if (!vF.d.Intersects(this.boundingBox, FF.boundingBox)) return !1;
        if (!jF) return !0;
        const pF = this.boundingBox,
          HF = FF.boundingBox;
        return !!CF(pF.directions[0], pF, HF) && (!!CF(pF.directions[1], pF, HF) && (!!CF(pF.directions[2], pF, HF) && (!!CF(HF.directions[0], pF, HF) && (!!CF(HF.directions[1], pF, HF) && (!!CF(HF.directions[2], pF, HF) && (!!CF(oF.q.Cross(pF.directions[0], HF.directions[0]), pF, HF) && (!!CF(oF.q.Cross(pF.directions[0], HF.directions[1]), pF, HF) && (!!CF(oF.q.Cross(pF.directions[0], HF.directions[2]), pF, HF) && (!!CF(oF.q.Cross(pF.directions[1], HF.directions[0]), pF, HF) && (!!CF(oF.q.Cross(pF.directions[1], HF.directions[1]), pF, HF) && (!!CF(oF.q.Cross(pF.directions[1], HF.directions[2]), pF, HF) && (!!CF(oF.q.Cross(pF.directions[2], HF.directions[0]), pF, HF) && (!!CF(oF.q.Cross(pF.directions[2], HF.directions[1]), pF, HF) && !!CF(oF.q.Cross(pF.directions[2], HF.directions[2]), pF, HF))))))))))))))
      }
    }
    qF._TmpVector3 = (0, HF.d)(2, oF.q.Zero)
  },
  43121: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => KF,
      j: () => tF,
      n: () => WF
    });
    var HF = pF(42959),
      oF = pF(39410);

    function vF(FF) {
      -1 === FF.indexOf("vClipPlane") && FF.push("vClipPlane"), -1 === FF.indexOf("vClipPlane2") && FF.push("vClipPlane2"), -1 === FF.indexOf("vClipPlane3") && FF.push("vClipPlane3"), -1 === FF.indexOf("vClipPlane4") && FF.push("vClipPlane4"), -1 === FF.indexOf("vClipPlane5") && FF.push("vClipPlane5"), -1 === FF.indexOf("vClipPlane6") && FF.push("vClipPlane6")
    }

    function WF(FF, jF, pF) {
      const HF = !!(FF.clipPlane ?? jF.clipPlane),
        oF = !!(FF.clipPlane2 ?? jF.clipPlane2),
        vF = !!(FF.clipPlane3 ?? jF.clipPlane3),
        WF = !!(FF.clipPlane4 ?? jF.clipPlane4),
        tF = !!(FF.clipPlane5 ?? jF.clipPlane5),
        KF = !!(FF.clipPlane6 ?? jF.clipPlane6);
      HF && pF.push("#define CLIPPLANE"), oF && pF.push("#define CLIPPLANE2"), vF && pF.push("#define CLIPPLANE3"), WF && pF.push("#define CLIPPLANE4"), tF && pF.push("#define CLIPPLANE5"), KF && pF.push("#define CLIPPLANE6")
    }

    function tF(FF, jF, pF) {
      let HF = !1;
      const oF = !!(FF.clipPlane ?? jF.clipPlane),
        vF = !!(FF.clipPlane2 ?? jF.clipPlane2),
        WF = !!(FF.clipPlane3 ?? jF.clipPlane3),
        tF = !!(FF.clipPlane4 ?? jF.clipPlane4),
        KF = !!(FF.clipPlane5 ?? jF.clipPlane5),
        zF = !!(FF.clipPlane6 ?? jF.clipPlane6);
      return pF.CLIPPLANE !== oF && (pF.CLIPPLANE = oF, HF = !0), pF.CLIPPLANE2 !== vF && (pF.CLIPPLANE2 = vF, HF = !0), pF.CLIPPLANE3 !== WF && (pF.CLIPPLANE3 = WF, HF = !0), pF.CLIPPLANE4 !== tF && (pF.CLIPPLANE4 = tF, HF = !0), pF.CLIPPLANE5 !== KF && (pF.CLIPPLANE5 = KF, HF = !0), pF.CLIPPLANE6 !== zF && (pF.CLIPPLANE6 = zF, HF = !0), HF
    }

    function KF(FF, jF, pF) {
      let HF = jF.clipPlane ?? pF.clipPlane;
      zF(FF, "vClipPlane", HF), HF = jF.clipPlane2 ?? pF.clipPlane2, zF(FF, "vClipPlane2", HF), HF = jF.clipPlane3 ?? pF.clipPlane3, zF(FF, "vClipPlane3", HF), HF = jF.clipPlane4 ?? pF.clipPlane4, zF(FF, "vClipPlane4", HF), HF = jF.clipPlane5 ?? pF.clipPlane5, zF(FF, "vClipPlane5", HF), HF = jF.clipPlane6 ?? pF.clipPlane6, zF(FF, "vClipPlane6", HF)
    }

    function zF(FF, jF, pF) {
      if (pF) {
        const vF = HF.e.TE()?.floatingOriginOffset || oF.q.ZeroReadOnly;
        FF.setFloat4(jF, pF.normal.x, pF.normal.y, pF.normal.z, pF.d + oF.q.Dot(pF.normal, vF))
      }
    }
  },
  43131: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    class HF {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(FF, jF) {
        this._defines[FF] || (FF < this._currentRank && (this._currentRank = FF), FF > this._maxRank && (this._maxRank = FF), this._defines[FF] = new Array), this._defines[FF].push(jF)
      }
      addCPUSkinningFallback(FF, jF) {
        this._mesh = jF, FF < this._currentRank && (this._currentRank = FF), FF > this._maxRank && (this._maxRank = FF)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(FF, jF) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, FF = FF.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), jF._bonesComputationForcedToCPU = !0;
          const pF = this._mesh.TE();
          for (let FF = 0; FF < pF.meshes.length; FF++) {
            const HF = pF.meshes[FF];
            if (HF.material) {
              if (HF.computeBonesUsingShaders && 0 !== HF.numBoneInfluencers)
                if (HF.material.getEffect() === jF) HF.computeBonesUsingShaders = !1;
                else if (HF.hY)
                for (const FF of HF.hY) {
                  if (FF.effect === jF) {
                    HF.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && HF.computeBonesUsingShaders && HF.numBoneInfluencers > 0 && (HF.computeBonesUsingShaders = !1)
          }
        } else {
          const jF = this._defines[this._currentRank];
          if (jF)
            for (let pF = 0; pF < jF.length; pF++) FF = FF.replace("#define " + jF[pF], "");
          this._currentRank++
        }
        return FF
      }
    }
  },
  43073: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => JF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(42910),
      WF = pF(39429),
      tF = pF(39427),
      KF = pF(43078),
      zF = pF(42934),
      CF = pF(41093),
      qF = pF(40074),
      gF = pF(43106),
      iF = pF(42835);
    let lF = (() => {
      var FF;
      let jF, pF, vF, WF, tF, KF, zF, CF, qF, gF, lF, sF, ZF = [];
      return FF = class {
        constructor() {
          this._func = (0, HF.k)(this, ZF), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(FF) {
          this._func = FF
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(FF) {
          this._backFunc = FF
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(FF) {
          this._funcRef = FF
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(FF) {
          this._funcMask = FF
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(FF) {
          this._opStencilFail = FF
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(FF) {
          this._opDepthFail = FF
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(FF) {
          this._opStencilDepthPass = FF
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(FF) {
          this._backOpStencilFail = FF
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(FF) {
          this._backOpDepthFail = FF
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(FF) {
          this._backOpStencilDepthPass = FF
        }
        get mask() {
          return this._mask
        }
        set mask(FF) {
          this._mask = FF
        }
        get enabled() {
          return this._enabled
        }
        set enabled(FF) {
          this._enabled = FF
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(FF) {
          iF.b.Clone((() => FF), this)
        }
        serialize() {
          return iF.b.Serialize(this)
        }
        parse(FF, jF, pF) {
          iF.b.Parse((() => this), FF, jF, pF)
        }
      }, (() => {
        const iF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], WF = [(0, oF.I)()], tF = [(0, oF.I)()], KF = [(0, oF.I)()], zF = [(0, oF.I)()], CF = [(0, oF.I)()], qF = [(0, oF.I)()], gF = [(0, oF.I)()], lF = [(0, oF.I)()], sF = [(0, oF.I)()], (0, HF.i)(FF, null, jF, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: FF => "func" in FF,
            get: FF => FF.func
          },
          metadata: iF
        }, null, ZF), (0, HF.i)(FF, null, pF, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: FF => "backFunc" in FF,
            get: FF => FF.backFunc
          },
          metadata: iF
        }, null, ZF), (0, HF.i)(FF, null, vF, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: FF => "funcRef" in FF,
            get: FF => FF.funcRef
          },
          metadata: iF
        }, null, ZF), (0, HF.i)(FF, null, WF, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: FF => "funcMask" in FF,
            get: FF => FF.funcMask
          },
          metadata: iF
        }, null, ZF), (0, HF.i)(FF, null, tF, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: FF => "opStencilFail" in FF,
            get: FF => FF.opStencilFail
          },
          metadata: iF
        }, null, ZF), (0, HF.i)(FF, null, KF, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: FF => "opDepthFail" in FF,
            get: FF => FF.opDepthFail
          },
          metadata: iF
        }, null, ZF), (0, HF.i)(FF, null, zF, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: FF => "opStencilDepthPass" in FF,
            get: FF => FF.opStencilDepthPass
          },
          metadata: iF
        }, null, ZF), (0, HF.i)(FF, null, CF, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: FF => "backOpStencilFail" in FF,
            get: FF => FF.backOpStencilFail
          },
          metadata: iF
        }, null, ZF), (0, HF.i)(FF, null, qF, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: FF => "backOpDepthFail" in FF,
            get: FF => FF.backOpDepthFail
          },
          metadata: iF
        }, null, ZF), (0, HF.i)(FF, null, gF, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: FF => "backOpStencilDepthPass" in FF,
            get: FF => FF.backOpStencilDepthPass
          },
          metadata: iF
        }, null, ZF), (0, HF.i)(FF, null, lF, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: FF => "mask" in FF,
            get: FF => FF.mask
          },
          metadata: iF
        }, null, ZF), (0, HF.i)(FF, null, sF, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "enabled" in FF,
            get: FF => FF.enabled
          },
          metadata: iF
        }, null, ZF), iF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: iF
        })
      })(), FF
    })();
    var sF = pF(43115),
      ZF = pF(42727),
      yF = pF(42697);
    let JF = (() => {
      var FF;
      let jF, pF, yF, JF, RF, DF, hF, bF, OF, YF, XF, QF, mF, IF, MF, TF, LF, xF, fF, aF, VF, EF, dF, nF, BF, AF, UF, eF, GF, SF = [],
        wF = [],
        cF = [],
        uF = [],
        rF = [],
        kF = [],
        PF = [],
        NF = [],
        Fj = [],
        jj = [],
        pj = [],
        Hj = [],
        oj = [],
        vj = [],
        Wj = [],
        tj = [],
        Kj = [],
        zj = [],
        Cj = [],
        qj = [],
        gj = [],
        ij = [],
        lj = [],
        sj = [],
        Zj = [],
        yj = [],
        Jj = [],
        Rj = [],
        Dj = [],
        hj = [],
        bj = [],
        Oj = [],
        Yj = [],
        Xj = [],
        Qj = [],
        mj = [],
        Ij = [],
        Mj = [],
        Tj = [],
        Lj = [],
        xj = [],
        fj = [],
        aj = [],
        Vj = [],
        Ej = [],
        dj = [],
        nj = [],
        Bj = [],
        Aj = [],
        Uj = [],
        ej = [];
      return FF = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(jF) {
          this._useVertexPulling !== jF && (this._useVertexPulling = jF, this.AHF(FF.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(FF) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(jF) {
          if (this._alpha === jF) return;
          const pF = this._alpha;
          this._alpha = jF, 1 !== pF && 1 !== jF || this.AHF(FF.MiscDirtyFlag + FF.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(jF) {
          this._backFaceCulling !== jF && (this._backFaceCulling = jF, this.AHF(FF.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(jF) {
          const pF = Math.max(0, Math.min(0 | jF, 4));
          this._textureRepetitionMode !== pF && (this._textureRepetitionMode = pF, this.AHF(FF.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(jF) {
          this._cullBackFaces !== jF && (this._cullBackFaces = jF, this.AHF(FF.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(FF) {
          this._blockDirtyMechanism !== FF && (this._blockDirtyMechanism = FF, FF || this.markDirty())
        }
        atomicMaterialsUpdate(FF) {
          this.blockDirtyMechanism = !0;
          try {
            FF(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(FF) {
          this._onDisposeObserver && this.aE.remove(this._onDisposeObserver), this._onDisposeObserver = this.aE.add(FF)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new WF.d), this._onBindObservable
        }
        set onBind(FF) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(FF)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new WF.d), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new WF.d), this._onEffectCreatedObservable
        }
        set alphaMode(FF) {
          this._alphaMode[0] = FF
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(jF) {
          let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[pF] !== jF && (this._alphaMode[pF] = jF, this.AHF(FF.TextureDirtyFlag))
        }
        set needDepthPrePass(FF) {
          this._needDepthPrePass !== FF && (this._needDepthPrePass = FF, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(jF) {
          this._fogEnabled !== jF && (this._fogEnabled = jF, this.AHF(FF.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case FF.WireFrameFillMode:
            case FF.LineListDrawMode:
            case FF.LineLoopDrawMode:
            case FF.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(jF) {
          this.fillMode = jF ? FF.WireFrameFillMode : FF.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case FF.PointFillMode:
            case FF.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(jF) {
          this.fillMode = jF ? FF.PointFillMode : FF.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(jF) {
          this._fillMode !== jF && (this._fillMode = jF, this.AHF(FF.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(FF) {
          const jF = this.TE().Gl().getCaps().fragmentDepthSupported;
          FF && !jF && CF.e.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = FF && jF, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(FF) {
          this._isVertexOutputInvariant !== FF && (this._isVertexOutputInvariant = FF, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(FF) {
          this._drawWrapper = FF
        }
        constructor(jF, pF, oF) {
          let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, HF.k)(this, SF), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, HF.k)(this, wF, void 0), this.uniqueId = ((0, HF.k)(this, cF), (0, HF.k)(this, uF, void 0)), this._loadedUniqueId = (0, HF.k)(this, rF), this.name = (0, HF.k)(this, kF, void 0), this.metadata = ((0, HF.k)(this, PF), (0, HF.k)(this, NF, null)), this._internalMetadata = (0, HF.k)(this, Fj), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, HF.k)(this, jj, !1), this.checkReadyOnlyOnce = ((0, HF.k)(this, pj), (0, HF.k)(this, Hj, !1)), this.state = ((0, HF.k)(this, oj), (0, HF.k)(this, vj, "")), this._alpha = ((0, HF.k)(this, Wj), (0, HF.k)(this, tj, 1)), this.inspectableCustomProperties = (0, HF.k)(this, Kj), this._backFaceCulling = (0, HF.k)(this, zj, !0), this._textureRepetitionMode = ((0, HF.k)(this, Cj), (0, HF.k)(this, qj, 0)), this.textureRepetitionHexTilingParams = ((0, HF.k)(this, gj), (0, HF.k)(this, ij, [1, .6, 7, .5])), this._cullBackFaces = ((0, HF.k)(this, lj), (0, HF.k)(this, sj, !0)), this._blockDirtyMechanism = ((0, HF.k)(this, Zj), !1), this.sideOrientation = (0, HF.k)(this, yj, null), this.onCompiled = ((0, HF.k)(this, Jj), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.aE = new WF.d, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, HF.k)(this, Rj, [2]), this._needDepthPrePass = ((0, HF.k)(this, Dj), (0, HF.k)(this, hj, !1)), this.disableDepthWrite = ((0, HF.k)(this, bj), (0, HF.k)(this, Oj, !1)), this.disableColorWrite = ((0, HF.k)(this, Yj), (0, HF.k)(this, Xj, !1)), this.forceDepthWrite = ((0, HF.k)(this, Qj), (0, HF.k)(this, mj, !1)), this.depthFunction = ((0, HF.k)(this, Ij), (0, HF.k)(this, Mj, 0)), this.separateCullingPass = ((0, HF.k)(this, Tj), (0, HF.k)(this, Lj, !1)), this._fogEnabled = ((0, HF.k)(this, xj), (0, HF.k)(this, fj, !0)), this.pointSize = ((0, HF.k)(this, aj), (0, HF.k)(this, Vj, 1)), this.zOffset = ((0, HF.k)(this, Ej), (0, HF.k)(this, dj, 0)), this.zOffsetUnits = ((0, HF.k)(this, nj), (0, HF.k)(this, Bj, 0)), this.clipPlane = (0, HF.k)(this, Aj), this.stencil = new lF, this._isVertexOutputInvariant = (0, HF.k)(this, Uj, FF.ForceVertexOutputInvariant), this._materialContext = (0, HF.k)(this, ej), this._useUBO = !1, this._fillMode = FF.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = jF;
          const CF = pF || tF.e.LastCreatedScene;
          CF && (this._scene = CF, this._dirtyCallbacks = {}, this._forceGLSL = KF, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = jF || vF.l.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.Gl().createMaterialContext(), this._drawWrapper = new gF.b(this._scene.Gl(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new zF.c(this._scene.Gl(), void 0, void 0, jF), this._useUBO = this.TE().Gl().supportsUniformBuffers, this._createUniformBuffer(), oF || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), FF.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const FF = this.TE().Gl();
          this._uniformBuffer?.dispose(), FF.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new zF.c(FF, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new zF.c(this._scene.Gl(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(FF) {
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
        isReady(FF, jF) {
          return !0
        }
        isReadyForSubMesh(FF, jF, pF) {
          const HF = jF.materialDefines;
          return !!HF && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = HF, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        TE() {
          return this._scene
        }
        _getEffectiveOrientation(FF) {
          return null !== this.sideOrientation ? this.sideOrientation : FF.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(FF) {
          this._transparencyMode = FF
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === FF.MATERIAL_ALPHABLEND || this._transparencyMode === FF.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === FF.MATERIAL_ALPHATEST || this._transparencyMode === FF.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === FF.MATERIAL_OPAQUE || this._transparencyMode === FF.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(FF) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : FF.visibility < 1 || !this._disableAlphaBlending && (FF.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(FF) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(FF) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let jF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const pF = this.TE().meshes;
          for (const FF of pF)
            if (FF.hY)
              for (const pF of FF.hY)
                if (pF.rl() === this)
                  for (const FF of pF._drawWrappers) FF && this._materialContext === FF.materialContext && (FF._wasPreviouslyReady = !1, FF._wasPreviouslyUsingInstances = null, FF._forceRebindOnNextCall = jF);
          jF && this.AHF(FF.AllDirtyFlag)
        }
        _preBind(jF) {
          let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const HF = this._scene.Gl(),
            oF = (null == pF ? this.sideOrientation : pF) === FF.ClockWiseSideOrientation,
            vF = jF || this._getDrawWrapper();
          return (0, ZF.c)(vF) && vF.materialContext && (vF.materialContext.useVertexPulling = this.useVertexPulling), HF.enableEffect(vF), HF.setState(this.backFaceCulling, this.zOffset, !1, oF, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), oF
        }
        bind(FF, jF) {}
        buildUniformLayout() {
          const FF = this._uniformBuffer;
          this._eventInfo.ubo = FF, this._callbackPluginEventGeneric(8, this._eventInfo), FF.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(FF, jF, pF) {
          const HF = pF._drawWrapper;
          this._eventInfo.subMesh = pF, this._callbackPluginEventBindForSubMesh(this._eventInfo), HF._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(FF) {}
        bindView(FF) {
          this._useUBO ? this._needToBindSceneUbo = !0 : FF.setMatrix("view", this.TE().getViewMatrix())
        }
        bindViewProjection(FF) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (FF.setMatrix("viewProjection", this.TE().getTransformMatrix()), FF.setMatrix("projection", this.TE().getProjectionMatrix()), FF.setMatrix("inverseProjection", this.TE().getInverseProjectionMatrix()))
        }
        bindEyePosition(FF, jF) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(FF, jF)
        }
        _afterBind(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && jF && (this._needToBindSceneUbo = !1, (0, sF.w)(jF, this.TE().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = FF ? FF.visibility : 1, this._onBindObservable && FF && this._onBindObservable.notifyObservers(FF), this.disableDepthWrite) {
            const FF = this._scene.Gl();
            this._cachedDepthWriteState = FF.getDepthWrite(), FF.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const FF = this._scene.Gl();
            this._cachedColorWriteState = FF.getColorWrite(), FF.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const FF = this._scene.Gl();
            this._cachedDepthFunctionState = FF.getDepthFunction() || 0, FF.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.Gl().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.Gl().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.Gl().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(FF) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = FF, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(FF) {
          return null
        }
        _clonePlugins(jF, pF) {
          const HF = {};
          if (this._serializePlugins(HF), FF._ParsePlugins(HF, jF, this._scene, pF), this.pluginManager)
            for (const FF of this.pluginManager._plugins) {
              const pF = jF.pluginManager.getPlugin(FF.name);
              pF && FF.copyTo(pF)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const FF = [];
            for (const jF in this.meshMap) {
              const pF = this.meshMap[jF];
              pF && FF.push(pF)
            }
            return FF
          }
          return this._scene.meshes.filter((FF => FF.material === this))
        }
        forceCompilation(FF, jF, pF, HF) {
          const oF = {
              clipPlane: !1,
              useInstances: !1,
              ...pF
            },
            vF = this.TE(),
            WF = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const tF = () => {
            if (!this._scene || !this._scene.Gl()) return;
            const pF = vF.clipPlane;
            if (oF.clipPlane && (vF.clipPlane = new qF.d(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let pF = !0,
                vF = null;
              if (FF.hY) {
                const jF = new KF.e(0, 0, 0, 0, 0, FF, void 0, !1, !1);
                jF.materialDefines && (jF.materialDefines._renderId = -1), this.isReadyForSubMesh(FF, jF, oF.useInstances) || (jF.effect && jF.effect.getCompilationError() && jF.effect.allFallbacksProcessed() ? vF = jF.effect.getCompilationError() : (pF = !1, setTimeout(tF, 16)))
              }
              pF && (this.allowShaderHotSwapping = WF, vF && HF && HF(vF), jF && jF(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = WF, jF && jF(this)) : setTimeout(tF, 16);
            oF.clipPlane && (vF.clipPlane = pF)
          };
          tF()
        }
        async forceCompilationAsync(FF, jF) {
          return await new Promise(((pF, HF) => {
            this.forceCompilation(FF, (() => {
              pF()
            }), jF, (FF => {
              HF(FF)
            }))
          }))
        }
        AHF(jF) {
          this.TE().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (FF._DirtyCallbackArray.length = 0, jF & FF.ImageProcessingDirtyFlag && FF._DirtyCallbackArray.push(FF._ImageProcessingDirtyCallBack), jF & FF.TextureDirtyFlag && FF._DirtyCallbackArray.push(FF._TextureDirtyCallBack), jF & FF.LightDirtyFlag && FF._DirtyCallbackArray.push(FF._LightsDirtyCallBack), jF & FF.FresnelDirtyFlag && FF._DirtyCallbackArray.push(FF._FresnelDirtyCallBack), jF & FF.AttributesDirtyFlag && FF._DirtyCallbackArray.push(FF._AttributeDirtyCallBack), jF & FF.MiscDirtyFlag && FF._DirtyCallbackArray.push(FF._MiscDirtyCallBack), jF & FF.PrePassDirtyFlag && FF._DirtyCallbackArray.push(FF._PrePassDirtyCallBack), FF._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(FF._RunDirtyCallBacks), this.TE().resetCachedMaterial())
        }
        resetDrawCache() {
          const FF = this.TE().meshes;
          for (const jF of FF)
            if (jF.hY)
              for (const FF of jF.hY) FF.rl() === this && FF.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(FF) {
          const jF = this.TE();
          if (jF.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const pF = jF.meshes;
          for (const HF of pF)
            if (HF.hY)
              for (const pF of HF.hY) {
                if ((pF.rl() || (jF._hasDefaultMaterial ? jF.defaultMaterial : null)) === this)
                  for (const jF of pF._drawWrappers) jF && jF.defines && jF.defines.markAllAsDirty && this._materialContext === jF.materialContext && FF(jF.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.TE().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const FF = this.TE().enablePrePassRenderer();
          FF && FF.AHF()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(FF._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(FF._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(FF._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(FF._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(FF._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(FF._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(FF._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(FF._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(FF._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(FF._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const FF = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.aE.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(FF)
            }))
          }
        }
        setPrePassRenderer(FF) {
          return !1
        }
        dispose(FF, jF, pF) {
          const HF = this.TE();
          if (HF.stopAnimation(this), HF.freeProcessedMaterials(), HF.removeMaterial(this), this._eventInfo.forceDisposeTextures = jF, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const FF = this._parentContainer.materials.indexOf(this);
            FF > -1 && this._parentContainer.materials.splice(FF, 1), this._parentContainer = null
          }
          if (!0 !== pF)
            if (this.meshMap)
              for (const oF in this.meshMap) {
                const FF = this.meshMap[oF];
                this._disposeMeshResources(FF)
              } else {
                const FF = HF.meshes;
                for (const jF of FF) this._disposeMeshResources(jF)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.aE.notifyObservers(this), this.aE.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(FF) {
          if (!FF) return;
          const jF = FF.geometry,
            pF = FF._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (FF.hY && pF)
              for (const HF of FF.hY) {
                const FF = HF._drawWrappers;
                for (let oF = 0; oF < FF.length; oF++) {
                  const vF = FF[oF]?.effect;
                  if (!vF) continue;
                  pF[oF] === this && (jF?._releaseVertexArrayObject(vF), HF._removeDrawWrapper(oF, !0, !0))
                }
              }
          } else jF?._releaseVertexArrayObject(this._drawWrapper.effect);
          FF.material !== this || FF.AKF || (FF.material = null)
        }
        serialize() {
          const FF = iF.b.Serialize(this);
          return FF.stencil = this.stencil.serialize(), FF.uniqueId = this.uniqueId, this._serializePlugins(FF), FF
        }
        _serializePlugins(FF) {
          if (FF.plugins = {}, this.pluginManager)
            for (const jF of this.pluginManager._plugins) jF.doNotSerialize || (FF.plugins[jF.getClassName()] = jF.serialize())
        }
        static ParseAlphaMode(FF, jF) {
          void 0 !== FF._alphaMode ? jF._alphaMode = Array.isArray(FF._alphaMode) ? [...FF._alphaMode] : [FF._alphaMode] : void 0 !== FF.alphaMode ? jF._alphaMode = Array.isArray(FF.alphaMode) ? [...FF.alphaMode] : [FF.alphaMode] : jF._alphaMode = [2]
        }
        static Parse(jF, pF, HF) {
          if (jF.customType) {
            if ("BABYLON.PBRMaterial" === jF.customType && jF.overloadedAlbedo && (jF.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return CF.e.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else jF.customType = "BABYLON.StandardMaterial";
          const oF = vF.l.Instantiate(jF.customType).Parse(jF, pF, HF);
          return oF._loadedUniqueId = jF.uniqueId, FF.ParseAlphaMode(jF, oF), oF
        }
        static _ParsePlugins(FF, jF, pF, HF) {
          if (FF.plugins)
            for (const oF in FF.plugins) {
              const WF = FF.plugins[oF];
              let tF = jF.pluginManager?.getPlugin(WF.name);
              if (!tF) {
                const FF = vF.l.Instantiate("BABYLON." + oF);
                FF && (tF = new FF(jF))
              }
              tF?.parse(WF, pF, HF)
            }
        }
      }, (() => {
        const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [(0, oF.I)()], pF = [(0, oF.I)()], yF = [(0, oF.I)()], JF = [(0, oF.I)()], RF = [(0, oF.I)()], DF = [(0, oF.I)()], hF = [(0, oF.I)()], bF = [(0, oF.I)("alpha")], OF = [(0, oF.I)("backFaceCulling")], YF = [(0, oF.I)("textureRepetitionMode")], XF = [(0, oF.I)("textureRepetitionHexTilingParams")], QF = [(0, oF.I)("cullBackFaces")], mF = [(0, oF.I)()], IF = [(0, oF.I)()], MF = [(0, oF.I)()], TF = [(0, oF.I)()], LF = [(0, oF.I)()], xF = [(0, oF.I)()], fF = [(0, oF.I)()], aF = [(0, oF.I)()], VF = [(0, oF.I)("fogEnabled")], EF = [(0, oF.I)()], dF = [(0, oF.I)()], nF = [(0, oF.I)()], BF = [(0, oF.I)()], AF = [(0, oF.I)()], UF = [(0, oF.I)()], eF = [(0, oF.I)()], GF = [(0, oF.I)()], (0, HF.i)(FF, null, BF, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: FF => "pointsCloud" in FF,
            get: FF => FF.pointsCloud
          },
          metadata: vF
        }, null, SF), (0, HF.i)(FF, null, AF, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "fillMode" in FF,
            get: FF => FF.fillMode
          },
          metadata: vF
        }, null, SF), (0, HF.i)(FF, null, UF, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: FF => "useLogarithmicDepth" in FF,
            get: FF => FF.useLogarithmicDepth
          },
          metadata: vF
        }, null, SF), (0, HF.i)(FF, null, GF, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "transparencyMode" in FF,
            get: FF => FF.transparencyMode
          },
          metadata: vF
        }, null, SF), (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: FF => "id" in FF,
            get: FF => FF.id,
            set: (FF, jF) => {
              FF.id = jF
            }
          },
          metadata: vF
        }, wF, cF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: FF => "uniqueId" in FF,
            get: FF => FF.uniqueId,
            set: (FF, jF) => {
              FF.uniqueId = jF
            }
          },
          metadata: vF
        }, uF, rF), (0, HF.i)(null, null, yF, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: FF => "name" in FF,
            get: FF => FF.name,
            set: (FF, jF) => {
              FF.name = jF
            }
          },
          metadata: vF
        }, kF, PF), (0, HF.i)(null, null, JF, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: FF => "metadata" in FF,
            get: FF => FF.metadata,
            set: (FF, jF) => {
              FF.metadata = jF
            }
          },
          metadata: vF
        }, NF, Fj), (0, HF.i)(null, null, RF, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: FF => "checkReadyOnEveryCall" in FF,
            get: FF => FF.checkReadyOnEveryCall,
            set: (FF, jF) => {
              FF.checkReadyOnEveryCall = jF
            }
          },
          metadata: vF
        }, jj, pj), (0, HF.i)(null, null, DF, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: FF => "checkReadyOnlyOnce" in FF,
            get: FF => FF.checkReadyOnlyOnce,
            set: (FF, jF) => {
              FF.checkReadyOnlyOnce = jF
            }
          },
          metadata: vF
        }, Hj, oj), (0, HF.i)(null, null, hF, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: FF => "state" in FF,
            get: FF => FF.state,
            set: (FF, jF) => {
              FF.state = jF
            }
          },
          metadata: vF
        }, vj, Wj), (0, HF.i)(null, null, bF, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "_alpha" in FF,
            get: FF => FF._alpha,
            set: (FF, jF) => {
              FF._alpha = jF
            }
          },
          metadata: vF
        }, tj, Kj), (0, HF.i)(null, null, OF, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: FF => "_backFaceCulling" in FF,
            get: FF => FF._backFaceCulling,
            set: (FF, jF) => {
              FF._backFaceCulling = jF
            }
          },
          metadata: vF
        }, zj, Cj), (0, HF.i)(null, null, YF, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "_textureRepetitionMode" in FF,
            get: FF => FF._textureRepetitionMode,
            set: (FF, jF) => {
              FF._textureRepetitionMode = jF
            }
          },
          metadata: vF
        }, qj, gj), (0, HF.i)(null, null, XF, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: FF => "textureRepetitionHexTilingParams" in FF,
            get: FF => FF.textureRepetitionHexTilingParams,
            set: (FF, jF) => {
              FF.textureRepetitionHexTilingParams = jF
            }
          },
          metadata: vF
        }, ij, lj), (0, HF.i)(null, null, QF, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: FF => "_cullBackFaces" in FF,
            get: FF => FF._cullBackFaces,
            set: (FF, jF) => {
              FF._cullBackFaces = jF
            }
          },
          metadata: vF
        }, sj, Zj), (0, HF.i)(null, null, mF, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: FF => "sideOrientation" in FF,
            get: FF => FF.sideOrientation,
            set: (FF, jF) => {
              FF.sideOrientation = jF
            }
          },
          metadata: vF
        }, yj, Jj), (0, HF.i)(null, null, IF, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "_alphaMode" in FF,
            get: FF => FF._alphaMode,
            set: (FF, jF) => {
              FF._alphaMode = jF
            }
          },
          metadata: vF
        }, Rj, Dj), (0, HF.i)(null, null, MF, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: FF => "_needDepthPrePass" in FF,
            get: FF => FF._needDepthPrePass,
            set: (FF, jF) => {
              FF._needDepthPrePass = jF
            }
          },
          metadata: vF
        }, hj, bj), (0, HF.i)(null, null, TF, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: FF => "disableDepthWrite" in FF,
            get: FF => FF.disableDepthWrite,
            set: (FF, jF) => {
              FF.disableDepthWrite = jF
            }
          },
          metadata: vF
        }, Oj, Yj), (0, HF.i)(null, null, LF, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: FF => "disableColorWrite" in FF,
            get: FF => FF.disableColorWrite,
            set: (FF, jF) => {
              FF.disableColorWrite = jF
            }
          },
          metadata: vF
        }, Xj, Qj), (0, HF.i)(null, null, xF, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: FF => "forceDepthWrite" in FF,
            get: FF => FF.forceDepthWrite,
            set: (FF, jF) => {
              FF.forceDepthWrite = jF
            }
          },
          metadata: vF
        }, mj, Ij), (0, HF.i)(null, null, fF, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: FF => "depthFunction" in FF,
            get: FF => FF.depthFunction,
            set: (FF, jF) => {
              FF.depthFunction = jF
            }
          },
          metadata: vF
        }, Mj, Tj), (0, HF.i)(null, null, aF, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: FF => "separateCullingPass" in FF,
            get: FF => FF.separateCullingPass,
            set: (FF, jF) => {
              FF.separateCullingPass = jF
            }
          },
          metadata: vF
        }, Lj, xj), (0, HF.i)(null, null, VF, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "_fogEnabled" in FF,
            get: FF => FF._fogEnabled,
            set: (FF, jF) => {
              FF._fogEnabled = jF
            }
          },
          metadata: vF
        }, fj, aj), (0, HF.i)(null, null, EF, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: FF => "pointSize" in FF,
            get: FF => FF.pointSize,
            set: (FF, jF) => {
              FF.pointSize = jF
            }
          },
          metadata: vF
        }, Vj, Ej), (0, HF.i)(null, null, dF, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: FF => "zOffset" in FF,
            get: FF => FF.zOffset,
            set: (FF, jF) => {
              FF.zOffset = jF
            }
          },
          metadata: vF
        }, dj, nj), (0, HF.i)(null, null, nF, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: FF => "zOffsetUnits" in FF,
            get: FF => FF.zOffsetUnits,
            set: (FF, jF) => {
              FF.zOffsetUnits = jF
            }
          },
          metadata: vF
        }, Bj, Aj), (0, HF.i)(null, null, eF, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: FF => "_isVertexOutputInvariant" in FF,
            get: FF => FF._isVertexOutputInvariant,
            set: (FF, jF) => {
              FF._isVertexOutputInvariant = jF
            }
          },
          metadata: vF
        }, Uj, ej), vF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vF
        })
      })(), FF.TriangleFillMode = 0, FF.WireFrameFillMode = 1, FF.PointFillMode = 2, FF.PointListDrawMode = 3, FF.LineListDrawMode = 4, FF.LineLoopDrawMode = 5, FF.LineStripDrawMode = 6, FF.TriangleStripDrawMode = 7, FF.TriangleFanDrawMode = 8, FF.ClockWiseSideOrientation = 0, FF.CounterClockWiseSideOrientation = 1, FF.ImageProcessingDirtyFlag = 64, FF.TextureDirtyFlag = 1, FF.LightDirtyFlag = 2, FF.FresnelDirtyFlag = 4, FF.AttributesDirtyFlag = 8, FF.MiscDirtyFlag = 16, FF.PrePassDirtyFlag = 32, FF.AllDirtyFlag = 127, FF.MATERIAL_OPAQUE = 0, FF.MATERIAL_ALPHATEST = 1, FF.MATERIAL_ALPHABLEND = 2, FF.MATERIAL_ALPHATESTANDBLEND = 3, FF.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, FF.MATERIAL_NORMALBLENDMETHOD_RNM = 1, FF.LIGHTFALLOFF_PHYSICAL = 0, FF.LIGHTFALLOFF_GLTF = 1, FF.LIGHTFALLOFF_STANDARD = 2, FF.OnEventObservable = new WF.d, FF.ForceVertexOutputInvariant = !1, FF._AllDirtyCallBack = FF => FF.markAllAsDirty(), FF._ImageProcessingDirtyCallBack = FF => FF.markAsImageProcessingDirty(), FF._TextureDirtyCallBack = FF => FF.markAsTexturesDirty(), FF._FresnelDirtyCallBack = FF => FF.markAsFresnelDirty(), FF._MiscDirtyCallBack = FF => FF.markAsMiscDirty(), FF._PrePassDirtyCallBack = FF => FF.markAsPrePassDirty(), FF._LightsDirtyCallBack = FF => FF.markAsLightDirty(), FF._AttributeDirtyCallBack = FF => FF.markAsAttributesDirty(), FF._FresnelAndMiscDirtyCallBack = jF => {
        FF._FresnelDirtyCallBack(jF), FF._MiscDirtyCallBack(jF)
      }, FF._TextureAndMiscDirtyCallBack = jF => {
        FF._TextureDirtyCallBack(jF), FF._MiscDirtyCallBack(jF)
      }, FF._DirtyCallbackArray = [], FF._RunDirtyCallBacks = jF => {
        for (const pF of FF._DirtyCallbackArray) pF(jF)
      }, FF
    })();
    Object.getOwnPropertyDescriptor(JF.prototype, "pluginManager") || Object.defineProperty(JF.prototype, "pluginManager", (0, yF.h)("Material", "pluginManager"))
  },
  43127: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF
    });
    var HF = pF(42709);
    class oF {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(FF) {
        this._DiffuseTextureEnabled !== FF && (this._DiffuseTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(FF) {
        this._BaseWeightTextureEnabled !== FF && (this._BaseWeightTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(FF) {
        this._BaseDiffuseRoughnessTextureEnabled !== FF && (this._BaseDiffuseRoughnessTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(FF) {
        this._DetailTextureEnabled !== FF && (this._DetailTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(FF) {
        this._DecalMapEnabled !== FF && (this._DecalMapEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(FF) {
        this._AmbientTextureEnabled !== FF && (this._AmbientTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(FF) {
        this._OpacityTextureEnabled !== FF && (this._OpacityTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(FF) {
        this._ReflectionTextureEnabled !== FF && (this._ReflectionTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(FF) {
        this._EmissiveTextureEnabled !== FF && (this._EmissiveTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(FF) {
        this._SpecularTextureEnabled !== FF && (this._SpecularTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(FF) {
        this._BumpTextureEnabled !== FF && (this._BumpTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(FF) {
        this._LightmapTextureEnabled !== FF && (this._LightmapTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(FF) {
        this._RefractionTextureEnabled !== FF && (this._RefractionTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(FF) {
        this._ColorGradingTextureEnabled !== FF && (this._ColorGradingTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(FF) {
        this._FresnelEnabled !== FF && (this._FresnelEnabled = FF, HF.b.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(FF) {
        this._ClearCoatTextureEnabled !== FF && (this._ClearCoatTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(FF) {
        this._ClearCoatBumpTextureEnabled !== FF && (this._ClearCoatBumpTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(FF) {
        this._ClearCoatTintTextureEnabled !== FF && (this._ClearCoatTintTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(FF) {
        this._SheenTextureEnabled !== FF && (this._SheenTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(FF) {
        this._AnisotropicTextureEnabled !== FF && (this._AnisotropicTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(FF) {
        this._ThicknessTextureEnabled !== FF && (this._ThicknessTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(FF) {
        this._RefractionIntensityTextureEnabled !== FF && (this._RefractionIntensityTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(FF) {
        this._TranslucencyIntensityTextureEnabled !== FF && (this._TranslucencyIntensityTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(FF) {
        this._TranslucencyColorTextureEnabled !== FF && (this._TranslucencyColorTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(FF) {
        this._IridescenceTextureEnabled !== FF && (this._IridescenceTextureEnabled = FF, HF.b.MarkAllMaterialsAsDirty(1))
      }
    }
    oF._DiffuseTextureEnabled = !0, oF._BaseWeightTextureEnabled = !0, oF._BaseDiffuseRoughnessTextureEnabled = !0, oF._DetailTextureEnabled = !0, oF._DecalMapEnabled = !0, oF._AmbientTextureEnabled = !0, oF._OpacityTextureEnabled = !0, oF._ReflectionTextureEnabled = !0, oF._EmissiveTextureEnabled = !0, oF._SpecularTextureEnabled = !0, oF._BumpTextureEnabled = !0, oF._LightmapTextureEnabled = !0, oF._RefractionTextureEnabled = !0, oF._ColorGradingTextureEnabled = !0, oF._FresnelEnabled = !0, oF._ClearCoatTextureEnabled = !0, oF._ClearCoatBumpTextureEnabled = !0, oF._ClearCoatTintTextureEnabled = !0, oF._SheenTextureEnabled = !0, oF._AnisotropicTextureEnabled = !0, oF._ThicknessTextureEnabled = !0, oF._RefractionIntensityTextureEnabled = !0, oF._TranslucencyIntensityTextureEnabled = !0, oF._TranslucencyColorTextureEnabled = !0, oF._IridescenceTextureEnabled = !0
  },
  43115: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => MF,
      C: () => hF,
      E: () => mF,
      G: () => IF,
      K: () => iF,
      N: () => gF,
      P: () => AF,
      Q: () => VF,
      S: () => fF,
      W: () => xF,
      X: () => RF,
      Z: () => TF,
      bb: () => UF,
      c: () => LF,
      cb: () => eF,
      db: () => GF,
      eb: () => uF,
      g: () => bF,
      gb: () => wF,
      h: () => qF,
      kb: () => cF,
      l: () => yF,
      mb: () => lF,
      n: () => JF,
      p: () => QF,
      r: () => KF,
      s: () => sF,
      w: () => ZF,
      z: () => DF
    });
    var HF = pF(41093),
      oF = pF(39427),
      vF = pF(42995),
      WF = pF(43121),
      tF = pF(43127);

    function KF(FF, jF, pF) {
      if (!FF || FF.LOGARITHMICDEPTH || FF.indexOf && FF.indexOf("LOGARITHMICDEPTH") >= 0) {
        const FF = pF.activeCamera;
        1 === FF.mode && HF.e.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), jF.setFloat("logarithmicDepthConstant", 2 / (Math.log(FF.maxZ + 1) / Math.LN2))
      }
    }
    const zF = {
        r: 0,
        g: 0,
        b: 0
      },
      CF = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function qF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      pF && FF.fogEnabled && (!jF || jF.applyFog) && 0 !== FF.fogMode && (pF.setFloat4("vFogInfos", FF.fogMode, FF.fogStart, FF.fogEnd, FF.fogDensity), HF ? (FF.fogColor.toLinearSpaceToRef(zF, FF.Gl().useExactSrgbConversions), pF.setColor3("vFogColor", zF)) : pF.setColor3("vFogColor", FF.fogColor))
    }

    function gF(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
      const qF = FF.numMaxInfluencers || FF.numInfluencers;
      return qF <= 0 ? 0 : (jF.push("#define MORPHTARGETS"), FF.hasPositions && jF.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), FF.hasNormals && jF.push("#define MORPHTARGETTEXTURE_HASNORMALS"), FF.hasTangents && jF.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), FF.hasUVs && jF.push("#define MORPHTARGETTEXTURE_HASUVS"), FF.hasUV2s && jF.push("#define MORPHTARGETTEXTURE_HASUV2S"), FF.hasColors && jF.push("#define MORPHTARGETTEXTURE_HASCOLORS"), FF.supportsPositions && oF && jF.push("#define MORPHTARGETS_POSITION"), FF.supportsNormals && vF && jF.push("#define MORPHTARGETS_NORMAL"), FF.supportsTangents && WF && jF.push("#define MORPHTARGETS_TANGENT"), FF.supportsUVs && tF && jF.push("#define MORPHTARGETS_UV"), FF.supportsUV2s && KF && jF.push("#define MORPHTARGETS_UV2"), FF.supportsColors && zF && jF.push("#define MORPHTARGETS_COLOR"), jF.push("#define NUM_MORPH_INFLUENCERS " + qF), FF.isUsingTextureForTargets && jF.push("#define MORPHTARGETS_TEXTURE"), CF.NUM_MORPH_INFLUENCERS = qF, CF.NORMAL = vF, CF.TANGENT = WF, CF.UV = tF, CF.UV2 = KF, CF.COLOR = zF, iF(pF, HF, CF, oF), qF)
    }

    function iF(FF, jF, pF) {
      let vF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const WF = pF.NUM_MORPH_INFLUENCERS;
      if (WF > 0 && oF.e.LastCreatedEngine) {
        const tF = oF.e.LastCreatedEngine.getCaps().maxVertexAttribs,
          KF = jF.morphTargetManager;
        if (KF?.isUsingTextureForTargets) return;
        const zF = KF && KF.supportsPositions && vF,
          CF = KF && KF.supportsNormals && pF.NORMAL,
          qF = KF && KF.supportsTangents && pF.TANGENT,
          gF = KF && KF.supportsUVs && pF.UV1,
          iF = KF && KF.supportsUV2s && pF.UV2,
          lF = KF && KF.supportsColors && pF.VERTEXCOLOR;
        for (let pF = 0; pF < WF; pF++) zF && FF.push("position" + pF), CF && FF.push("normal" + pF), qF && FF.push("tangent" + pF), gF && FF.push("uv_" + pF), iF && FF.push("uv2_" + pF), lF && FF.push("color" + pF), FF.length > tF && HF.e.Error("Cannot add more vertex attributes for mesh " + jF.name)
      }
    }

    function lF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      FF.push("world0"), FF.push("world1"), FF.push("world2"), FF.push("world3"), jF && (FF.push("previousWorld0"), FF.push("previousWorld1"), FF.push("previousWorld2"), FF.push("previousWorld3"))
    }

    function sF(FF, jF) {
      const pF = FF.morphTargetManager;
      FF && pF && jF.setFloatArray("morphTargetInfluences", pF.influences)
    }

    function ZF(FF, jF) {
      jF.bindToEffect(FF, "Scene")
    }

    function yF(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        KF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        zF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        CF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        qF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        gF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (FF.texturesEnabled && oF && tF.b.ReflectionTextureEnabled) {
        if (pF.djF("reflectionMatrix", oF.getReflectionTextureMatrix()), pF.updateFloat2("vReflectionInfos", oF.level * FF.iblIntensity, gF), KF && oF.boundingBoxSize) {
          const FF = oF;
          pF.updateVector3("vReflectionPosition", FF.boundingBoxPosition), pF.updateVector3("vReflectionSize", FF.boundingBoxSize)
        }
        if (vF) {
          const FF = oF.getSize().width;
          pF.updateFloat2("vReflectionFilteringInfo", FF, Math.log2(FF))
        }
        if (CF && !jF.USEIRRADIANCEMAP) {
          const FF = oF.sphericalPolynomial;
          if (jF.USESPHERICALFROMREFLECTIONMAP && FF)
            if (jF.SPHERICAL_HARMONICS) {
              const jF = FF.preScaledHarmonics;
              pF.updateVector3("vSphericalL00", jF.l00), pF.updateVector3("vSphericalL1_1", jF.l1_1), pF.updateVector3("vSphericalL10", jF.l10), pF.updateVector3("vSphericalL11", jF.l11), pF.updateVector3("vSphericalL2_2", jF.l2_2), pF.updateVector3("vSphericalL2_1", jF.l2_1), pF.updateVector3("vSphericalL20", jF.l20), pF.updateVector3("vSphericalL21", jF.l21), pF.updateVector3("vSphericalL22", jF.l22)
            } else pF.updateFloat3("vSphericalX", FF.x.x, FF.x.y, FF.x.z), pF.updateFloat3("vSphericalY", FF.y.x, FF.y.y, FF.y.z), pF.updateFloat3("vSphericalZ", FF.z.x, FF.z.y, FF.z.z), pF.updateFloat3("vSphericalXX_ZZ", FF.xx.x - FF.zz.x, FF.xx.y - FF.zz.y, FF.xx.z - FF.zz.z), pF.updateFloat3("vSphericalYY_ZZ", FF.yy.x - FF.zz.x, FF.yy.y - FF.zz.y, FF.yy.z - FF.zz.z), pF.updateFloat3("vSphericalZZ", FF.zz.x, FF.zz.y, FF.zz.z), pF.updateFloat3("vSphericalXY", FF.xy.x, FF.xy.y, FF.xy.z), pF.updateFloat3("vSphericalYZ", FF.yz.x, FF.yz.y, FF.yz.z), pF.updateFloat3("vSphericalZX", FF.zx.x, FF.zx.y, FF.zx.z)
        } else zF && jF.USEIRRADIANCEMAP && jF.USE_IRRADIANCE_DOMINANT_DIRECTION && oF.irradianceTexture && pF.updateVector3("vReflectionDominantDirection", oF.irradianceTexture._dominantDirection);
        WF && pF.updateFloat3("vReflectionMicrosurfaceInfos", oF.getSize().width, oF.lodGenerationScale, oF.lodGenerationOffset)
      }
      qF && pF.updateColor3("vReflectionColor", HF)
    }

    function JF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (HF && tF.b.ReflectionTextureEnabled) {
        jF.LODBASEDMICROSFURACE ? pF.setTexture("reflectionSampler", HF) : (pF.setTexture("reflectionSampler", HF._lodTextureMid || HF), pF.setTexture("reflectionSamplerLow", HF._lodTextureLow || HF), pF.setTexture("reflectionSamplerHigh", HF._lodTextureHigh || HF)), jF.USEIRRADIANCEMAP && pF.setTexture("irradianceSampler", HF.irradianceTexture);
        const vF = FF.iblCdfGenerator;
        oF && vF && pF.setTexture("icdfSampler", vF.getIcdfTexture())
      }
    }

    function RF(FF, jF, pF) {
      jF._needUVs = !0, jF[pF] = !0, FF.optimizeUVAllocation && FF.getTextureMatrix().isIdentityAs3x2() ? (jF[pF + "DIRECTUV"] = FF.coordinatesIndex + 1, jF["MAINUV" + (FF.coordinatesIndex + 1)] = !0) : jF[pF + "DIRECTUV"] = 0
    }

    function DF(FF, jF, pF) {
      const HF = FF.getTextureMatrix();
      jF.djF(pF + "Matrix", HF)
    }

    function hF(FF, jF, pF) {
      pF.BAKED_VERTEX_ANIMATION_TEXTURE && pF.INSTANCES && FF.push("bakedVertexAnimationSettingsInstanced")
    }

    function bF(FF, jF, pF) {
      var HF;
      if (jF && FF && (FF.computeBonesUsingShaders && jF._bonesComputationForcedToCPU && (FF.computeBonesUsingShaders = !1), FF.useBones && FF.computeBonesUsingShaders && FF.skeleton)) {
        const oF = FF.skeleton;
        if (oF.isUsingTextureForMatrices && jF.getUniformIndex("boneTextureInfo") > -1) {
          const pF = oF.getTransformMatrixTexture(FF);
          jF.setTexture("boneSampler", pF), jF.setFloat2("boneTextureInfo", oF._textureWidth, oF._textureHeight)
        } else {
          const vF = oF.getTransformMatrices(FF);
          vF && (jF.setMatrices("mBones", vF), pF && FF.TE().prePassRenderer && FF.TE().prePassRenderer.getIndex(2) && (pF.previousBones[FF.uniqueId] || (pF.previousBones[FF.uniqueId] = vF.slice()), jF.setMatrices("mPreviousBones", pF.previousBones[FF.uniqueId]), HF = vF, pF.previousBones[FF.uniqueId].set(HF)))
        }
      }
    }

    function OF(FF, jF, pF, HF, oF) {
      let vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      FF._bindLight(jF, pF, HF, oF, vF)
    }
    const YF = 4,
      XF = new WeakMap;

    function QF(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const vF = Math.min(jF.lightSources.length, oF);
      for (let WF = 0; WF < vF; WF++) {
        OF(jF.lightSources[WF], WF, FF, pF, "boolean" === typeof HF ? HF : HF.SPECULARTERM, jF.receiveShadows)
      }
    }

    function mF(FF, jF, pF, HF) {
      pF.NUM_BONE_INFLUENCERS > 0 && (HF.addCPUSkinningFallback(0, jF), FF.push("matricesIndices"), FF.push("matricesWeights"), pF.NUM_BONE_INFLUENCERS > 4 && (FF.push("matricesIndicesExtra"), FF.push("matricesWeightsExtra")))
    }

    function IF(FF, jF) {
      (jF.INSTANCES || jF.THIN_INSTANCES) && lF(FF, !!jF.PREPASS_VELOCITY), jF.INSTANCESCOLOR && FF.push("instanceColor")
    }

    function MF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        oF = 0;
      for (let vF = 0; vF < pF && FF["LIGHT" + vF]; vF++) vF > 0 && (oF = HF + vF, jF.addFallback(oF, "LIGHT" + vF)), FF.SHADOWS || (FF["SHADOW" + vF] && jF.addFallback(HF, "SHADOW" + vF), FF["SHADOWPCF" + vF] && jF.addFallback(HF, "SHADOWPCF" + vF), FF["SHADOWPCSS" + vF] && jF.addFallback(HF, "SHADOWPCSS" + vF), FF["SHADOWPOISSON" + vF] && jF.addFallback(HF, "SHADOWPOISSON" + vF), FF["SHADOWESM" + vF] && jF.addFallback(HF, "SHADOWESM" + vF), FF["SHADOWCLOSEESM" + vF] && jF.addFallback(HF, "SHADOWCLOSEESM" + vF));
      return oF
    }

    function TF(FF, jF, pF, HF, oF, vF, WF) {
      let tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        zF = arguments.length > 9 ? arguments[9] : void 0,
        CF = arguments.length > 10 ? arguments[10] : void 0;
      if (WF._areMiscDirty) {
        WF.LOGARITHMICDEPTH = pF, WF.POINTSIZE = HF, WF.FOG = oF && function(FF, jF) {
          return jF.fogEnabled && FF.applyFog && 0 !== jF.fogMode
        }(FF, jF), WF.NONUNIFORMSCALING = FF.nonUniformScaling, WF.ALPHATEST = vF, WF.DECAL_AFTER_DETAIL = tF, WF.USE_VERTEX_PULLING = KF, WF.RIGHT_HANDED = jF.useRightHandedSystem;
        const qF = KF ? zF?.geometry?.getIndexBuffer() : null,
          gF = !!zF && zF.isUnIndexed;
        WF.VERTEX_PULLING_USE_INDEX_BUFFER = !!qF && !gF, WF.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!qF || gF) && qF.is32Bits, WF.VERTEXOUTPUT_INVARIANT = !!CF
      }
    }

    function LF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!FF.lightsEnabled || HF) return !0;
      const oF = jF.lightSources,
        vF = Math.min(oF.length, pF);
      for (let WF = 0; WF < vF; WF++)
        if (!oF[WF].areLightTexturesReady()) return !1;
      return !0
    }

    function xF(FF, jF, pF, oF) {
      let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!pF._areLightsDirty) return pF._needNormals;
      const tF = vF;
      vF = function(FF, jF) {
        const pF = FF.Gl().getCaps().maxUniformBuffersPerShaderStage;
        if (null == pF) return jF;
        const HF = Math.max(pF - YF, 1);
        return Math.min(jF, HF)
      }(FF, vF);
      let KF = 0;
      const zF = {
        needNormals: pF._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (FF.lightsEnabled && !WF) {
        jF.lightSources.length > vF && vF < tF && function(FF, jF, pF, oF) {
          let vF = XF.get(FF);
          vF || (vF = new Set, XF.set(FF, vF)), vF.has(oF) || (vF.add(oF), HF.e.Warn(`maxSimultaneousLights is ${jF} but this engine supports at most ${pF} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${oF} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${oF+YF} uniform buffers, over the device limit of ${FF.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${pF}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${pF} or less to silence this warning.`))
        }(FF.Gl(), tF, vF, Math.min(jF.lightSources.length, tF));
        for (const HF of jF.lightSources)
          if (aF(FF, jF, HF, KF, pF, oF, zF), KF++, KF === vF) break
      }
      pF.SPECULARTERM = zF.specularEnabled, pF.SHADOWS = zF.shadowEnabled;
      const CF = Math.max(vF, pF.MAXLIGHTCOUNT || 0);
      for (let HF = KF; HF < CF; HF++) void 0 !== pF["LIGHT" + HF] && (pF["LIGHT" + HF] = !1, pF["HEMILIGHT" + HF] = !1, pF["POINTLIGHT" + HF] = !1, pF["DIRLIGHT" + HF] = !1, pF["SPOTLIGHT" + HF] = !1, pF["AREALIGHT" + HF] = !1, pF["CLUSTLIGHT" + HF] = !1, pF["SHADOW" + HF] = !1, pF["SHADOWCSM" + HF] = !1, pF["SHADOWCSMDEBUG" + HF] = !1, pF["SHADOWCSMNUM_CASCADES" + HF] = !1, pF["SHADOWCSMUSESHADOWMAXZ" + HF] = !1, pF["SHADOWCSMNOBLEND" + HF] = !1, pF["SHADOWCSM_RIGHTHANDED" + HF] = !1, pF["SHADOWPCF" + HF] = !1, pF["SHADOWPCSS" + HF] = !1, pF["SHADOWPOISSON" + HF] = !1, pF["SHADOWESM" + HF] = !1, pF["SHADOWCLOSEESM" + HF] = !1, pF["SHADOWCUBE" + HF] = !1, pF["SHADOWLOWQUALITY" + HF] = !1, pF["SHADOWMEDIUMQUALITY" + HF] = !1);
      pF.LIGHTCOUNT = KF, pF.MAXLIGHTCOUNT = vF;
      const qF = FF.Gl().getCaps();
      return void 0 === pF.SHADOWFLOAT && (zF.needRebuild = !0), pF.SHADOWFLOAT = zF.shadowEnabled && (qF.textureFloatRender && qF.textureFloatLinearFiltering || qF.textureHalfFloatRender && qF.textureHalfFloatLinearFiltering), pF.LIGHTMAPEXCLUDED = zF.lightmapMode, zF.needRebuild && pF.rebuild(), zF.needNormals
    }

    function fF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (jF && tF.b.ReflectionTextureEnabled) {
        if (!jF.isReadyOrNotBlocking()) return !1;
        pF._needNormals = !0, pF.REFLECTION = !0, pF.GAMMAREFLECTION = jF.gammaSpace, pF.RGBDREFLECTION = jF.isRGBD, pF.LODINREFLECTIONALPHA = jF.lodLevelInAlpha, pF.LINEARSPECULARREFLECTION = jF.linearSpecularLOD, pF.USEIRRADIANCEMAP = !1, pF.LODBASEDMICROSFURACE = FF.Gl().getCaps().textureLOD;
        const WF = FF.Gl();
        switch (HF && oF > 0 ? (pF.NUM_SAMPLES = "" + oF, WF._features.needTypeSuffixInShaderConstants && (pF.NUM_SAMPLES = pF.NUM_SAMPLES + "u"), pF.REALTIME_FILTERING = !0, FF.iblCdfGenerator && (pF.IBL_CDF_FILTERING = !0)) : pF.REALTIME_FILTERING = !1, pF.INVERTCUBICMAP = 6 === jF.coordinatesMode, pF.REFLECTIONMAP_3D = jF.isCube, pF.REFLECTIONMAP_OPPOSITEZ = pF.REFLECTIONMAP_3D && FF.useRightHandedSystem ? !jF.invertZ : jF.invertZ, pF.REFLECTIONMAP_CUBIC = !1, pF.REFLECTIONMAP_EXPLICIT = !1, pF.REFLECTIONMAP_PLANAR = !1, pF.REFLECTIONMAP_PROJECTION = !1, pF.REFLECTIONMAP_SKYBOX = !1, pF.REFLECTIONMAP_SPHERICAL = !1, pF.REFLECTIONMAP_EQUIRECTANGULAR = !1, pF.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, pF.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, jF.coordinatesMode) {
          case 0:
            pF.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            pF.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            pF.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            pF.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            pF.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            pF.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            pF.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            pF.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            pF.REFLECTIONMAP_CUBIC = !0, pF.USE_LOCAL_REFLECTIONMAP_CUBIC = !!jF.boundingBoxSize
        }
        5 !== jF.coordinatesMode && (jF.irradianceTexture ? (pF.USEIRRADIANCEMAP = !0, pF.USESPHERICALFROMREFLECTIONMAP = !1, pF.USESPHERICALINVERTEX = !1, jF.irradianceTexture._dominantDirection ? pF.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : pF.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : jF.isCube && (pF.USESPHERICALFROMREFLECTIONMAP = !0, pF.USEIRRADIANCEMAP = !1, pF.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, pF.USESPHERICALINVERTEX = vF))
      } else pF.REFLECTION = !1, pF.REFLECTIONMAP_3D = !1, pF.REFLECTIONMAP_SPHERICAL = !1, pF.REFLECTIONMAP_PLANAR = !1, pF.REFLECTIONMAP_CUBIC = !1, pF.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, pF.REFLECTIONMAP_PROJECTION = !1, pF.REFLECTIONMAP_SKYBOX = !1, pF.REFLECTIONMAP_EXPLICIT = !1, pF.REFLECTIONMAP_EQUIRECTANGULAR = !1, pF.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, pF.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, pF.INVERTCUBICMAP = !1, pF.USESPHERICALFROMREFLECTIONMAP = !1, pF.USEIRRADIANCEMAP = !1, pF.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, pF.USESPHERICALINVERTEX = !1, pF.REFLECTIONMAP_OPPOSITEZ = !1, pF.LODINREFLECTIONALPHA = !1, pF.GAMMAREFLECTION = !1, pF.RGBDREFLECTION = !1, pF.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function aF(FF, jF, pF, HF, oF, WF, tF) {
      switch (tF.needNormals = !0, void 0 === oF["LIGHT" + HF] && (tF.needRebuild = !0), oF["LIGHT" + HF] = !0, oF["SPOTLIGHT" + HF] = !1, oF["HEMILIGHT" + HF] = !1, oF["POINTLIGHT" + HF] = !1, oF["DIRLIGHT" + HF] = !1, oF["AREALIGHT" + HF] = !1, oF["CLUSTLIGHT" + HF] = !1, pF.prepareLightSpecificDefines(oF, HF), oF["LIGHT_FALLOFF_PHYSICAL" + HF] = !1, oF["LIGHT_FALLOFF_GLTF" + HF] = !1, oF["LIGHT_FALLOFF_STANDARD" + HF] = !1, pF.falloffType) {
        case vF.e.FALLOFF_GLTF:
          oF["LIGHT_FALLOFF_GLTF" + HF] = !0;
          break;
        case vF.e.FALLOFF_PHYSICAL:
          oF["LIGHT_FALLOFF_PHYSICAL" + HF] = !0;
          break;
        case vF.e.FALLOFF_STANDARD:
          oF["LIGHT_FALLOFF_STANDARD" + HF] = !0
      }
      if (WF && !pF.specular.equalsFloats(0, 0, 0) && (tF.specularEnabled = !0), oF["SHADOW" + HF] = !1, oF["SHADOWCSM" + HF] = !1, oF["SHADOWCSMDEBUG" + HF] = !1, oF["SHADOWCSMNUM_CASCADES" + HF] = !1, oF["SHADOWCSMUSESHADOWMAXZ" + HF] = !1, oF["SHADOWCSMNOBLEND" + HF] = !1, oF["SHADOWCSM_RIGHTHANDED" + HF] = !1, oF["SHADOWPCF" + HF] = !1, oF["SHADOWPCSS" + HF] = !1, oF["SHADOWPOISSON" + HF] = !1, oF["SHADOWESM" + HF] = !1, oF["SHADOWCLOSEESM" + HF] = !1, oF["SHADOWCUBE" + HF] = !1, oF["SHADOWLOWQUALITY" + HF] = !1, oF["SHADOWMEDIUMQUALITY" + HF] = !1, jF && jF.receiveShadows && FF.shadowsEnabled && pF.shadowEnabled) {
        const jF = pF.getShadowGenerator(FF.activeCamera) ?? pF.getShadowGenerator();
        if (jF) {
          const FF = jF.getShadowMap();
          FF && FF.renderList && FF.renderList.length > 0 && (tF.shadowEnabled = !0, jF.prepareDefines(oF, HF))
        }
      }
      pF.lightmapMode != vF.e.LIGHTMAP_DEFAULT ? (tF.lightmapMode = !0, oF["LIGHTMAPEXCLUDED" + HF] = !0, oF["LIGHTMAPNOSPECULAR" + HF] = pF.lightmapMode == vF.e.LIGHTMAP_SHADOWSONLY) : (oF["LIGHTMAPEXCLUDED" + HF] = !1, oF["LIGHTMAPNOSPECULAR" + HF] = !1)
    }

    function VF(FF, jF, pF, HF, oF) {
      let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        KF = function(FF, jF) {
          let pF = !1;
          if (FF.activeCamera) {
            const HF = jF.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              oF = jF.CAMERA_PERSPECTIVE ? 1 : 0,
              vF = 1 === FF.activeCamera.mode ? 1 : 0,
              WF = 0 === FF.activeCamera.mode ? 1 : 0;
            (HF ^ vF || oF ^ WF) && (jF.CAMERA_ORTHOGRAPHIC = 1 === vF, jF.CAMERA_PERSPECTIVE = 1 === WF, pF = !0)
          }
          return pF
        }(FF, HF);
      !1 !== vF && (KF = (0, WF.j)(pF, FF, HF)), HF.DEPTHPREPASS !== !jF.getColorWrite() && (HF.DEPTHPREPASS = !HF.DEPTHPREPASS, KF = !0), HF.INSTANCES !== oF && (HF.INSTANCES = oF, KF = !0), HF.THIN_INSTANCES !== tF && (HF.THIN_INSTANCES = tF, KF = !0), KF && HF.markAsUnprocessed()
    }
    const EF = 40,
      dF = 64,
      nF = new WeakMap,
      BF = new WeakSet;

    function AF(FF, jF, pF, oF) {
      let vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        tF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!jF._areAttributesDirty && jF._needNormals === jF._normals && jF._needUVs === jF._uvs) return !1;
      jF._normals = jF._needNormals, jF._uvs = jF._needUVs, jF.NORMAL = jF._needNormals && FF.isVerticesDataPresent("normal"), jF._needNormals && FF.isVerticesDataPresent("tangent") && (jF.TANGENT = !0);
      for (let HF = 1; HF <= 6; ++HF) jF["UV" + HF] = !!jF._needUVs && FF.isVerticesDataPresent(`uv${1===HF?"":HF}`);
      if (pF) {
        const pF = FF.useVertexColors && FF.isVerticesDataPresent("color");
        jF.VERTEXCOLOR = pF, jF.VERTEXALPHA = FF.hasVertexAlpha && pF && WF
      }
      return FF.isVerticesDataPresent("instanceColor") && (FF.BKF || FF.hasThinInstances) && (jF.INSTANCESCOLOR = !0), oF && function(FF, jF) {
        if (FF.useBones && FF.computeBonesUsingShaders && FF.skeleton) {
          jF.NUM_BONE_INFLUENCERS = FF.numBoneInfluencers;
          const pF = void 0 !== jF.BONETEXTURE;
          if (FF.skeleton.isUsingTextureForMatrices && pF) jF.BONETEXTURE = !0;
          else {
            jF.BonesPerMesh = FF.skeleton.bones.length + 1, jF.BONETEXTURE = !pF && void 0;
            const oF = FF.TE(),
              vF = oF.prePassRenderer;
            if (vF && vF.enabled) {
              const pF = -1 === vF.excludedSkinnedMesh.indexOf(FF);
              jF.BONES_VELOCITY_ENABLED = pF
            }
            const WF = !0 === jF.MULTIVIEW,
              tF = 2 * jF.BonesPerMesh + (WF ? 1 : 0);
            if (nF.get(FF.skeleton) !== tF) {
              nF.set(FF.skeleton, tF);
              const pF = oF.Gl().getCaps().maxVertexUniformVectors;
              if (pF && !BF.has(FF.skeleton)) {
                const oF = 4 * jF.BonesPerMesh,
                  vF = WF ? dF : EF,
                  tF = Math.max(pF - vF, 0);
                (oF > tF || WF && 3 * oF > pF) && (BF.add(FF.skeleton), HF.e.Warn(`Skeleton "${FF.skeleton.name}": ${FF.skeleton.bones.length} bones stored as vertex uniforms use ${oF} of ~${tF} usable uniform vectors${WF?" (multiview)":""} on a device reporting ${pF}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else jF.NUM_BONE_INFLUENCERS = 0, jF.BonesPerMesh = 0, void 0 !== jF.BONETEXTURE && (jF.BONETEXTURE = !1)
      }(FF, jF), vF && function(FF, jF) {
        const pF = FF.morphTargetManager;
        pF ? (jF.MORPHTARGETS_UV = pF.supportsUVs && jF.UV1, jF.MORPHTARGETS_UV2 = pF.supportsUV2s && jF.UV2, jF.MORPHTARGETS_TANGENT = pF.supportsTangents && jF.TANGENT, jF.MORPHTARGETS_NORMAL = pF.supportsNormals && jF.NORMAL, jF.MORPHTARGETS_POSITION = pF.supportsPositions, jF.MORPHTARGETS_COLOR = pF.supportsColors, jF.MORPHTARGETTEXTURE_HASUVS = pF.hasUVs, jF.MORPHTARGETTEXTURE_HASUV2S = pF.hasUV2s, jF.MORPHTARGETTEXTURE_HASTANGENTS = pF.hasTangents, jF.MORPHTARGETTEXTURE_HASNORMALS = pF.hasNormals, jF.MORPHTARGETTEXTURE_HASPOSITIONS = pF.hasPositions, jF.MORPHTARGETTEXTURE_HASCOLORS = pF.hasColors, jF.NUM_MORPH_INFLUENCERS = pF.numMaxInfluencers || pF.numInfluencers, jF.MORPHTARGETS = jF.NUM_MORPH_INFLUENCERS > 0, jF.MORPHTARGETS_TEXTURE = pF.isUsingTextureForTargets) : (jF.MORPHTARGETS_UV = !1, jF.MORPHTARGETS_UV2 = !1, jF.MORPHTARGETS_TANGENT = !1, jF.MORPHTARGETS_NORMAL = !1, jF.MORPHTARGETS_POSITION = !1, jF.MORPHTARGETS_COLOR = !1, jF.MORPHTARGETTEXTURE_HASUVS = !1, jF.MORPHTARGETTEXTURE_HASUV2S = !1, jF.MORPHTARGETTEXTURE_HASTANGENTS = !1, jF.MORPHTARGETTEXTURE_HASNORMALS = !1, jF.MORPHTARGETTEXTURE_HASPOSITIONS = !1, jF.MORPHTARGETTEXTURE_HAS_COLORS = !1, jF.MORPHTARGETS = !1, jF.NUM_MORPH_INFLUENCERS = 0)
      }(FF, jF), tF && function(FF, jF) {
        const pF = FF.bakedVertexAnimationManager;
        jF.BAKED_VERTEX_ANIMATION_TEXTURE = !(!pF || !pF.isEnabled)
      }(FF, jF), !0
    }

    function UF(FF, jF) {
      if (FF.activeCamera) {
        const pF = jF.MULTIVIEW;
        jF.MULTIVIEW = null !== FF.activeCamera.outputRenderTarget && FF.activeCamera.outputRenderTarget.getViewCount() > 1, jF.MULTIVIEW != pF && jF.markAsUnprocessed()
      }
    }

    function eF(FF, jF, pF) {
      const HF = jF.ORDER_INDEPENDENT_TRANSPARENCY,
        oF = jF.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      jF.ORDER_INDEPENDENT_TRANSPARENCY = FF.useOrderIndependentTransparency && pF, jF.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !FF.Gl().getCaps().textureFloatLinearFiltering, HF === jF.ORDER_INDEPENDENT_TRANSPARENCY && oF === jF.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || jF.markAsUnprocessed()
    }

    function GF(FF, jF, pF) {
      const HF = jF.PREPASS;
      if (!jF._arePrePassDirty) return;
      const oF = [{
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
      if (FF.prePassRenderer && FF.prePassRenderer.enabled && pF) {
        jF.PREPASS = !0, jF.SCENE_MRT_COUNT = FF.prePassRenderer.mrtCount, jF.PREPASS_NORMAL_WORLDSPACE = FF.prePassRenderer.generateNormalsInWorldSpace, jF.PREPASS_COLOR = !0, jF.PREPASS_COLOR_INDEX = 0;
        for (let pF = 0; pF < oF.length; pF++) {
          const HF = FF.prePassRenderer.getIndex(oF[pF].type); - 1 !== HF ? (jF[oF[pF].define] = !0, jF[oF[pF].index] = HF) : jF[oF[pF].define] = !1
        }
      } else {
        jF.PREPASS = !1;
        for (let FF = 0; FF < oF.length; FF++) jF[oF[FF].define] = !1
      }
      jF.PREPASS != HF && (jF.markAsUnprocessed(), jF.markAsImageProcessingDirty())
    }

    function SF(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        zF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      oF && oF.push("Light" + FF), vF || (jF.push("vLightData" + FF, "vLightDiffuse" + FF, "vLightSpecular" + FF, "vLightDirection" + FF, "vLightWidth" + FF, "vLightHeight" + FF, "vLightFalloff" + FF, "vLightGround" + FF, "vSliceData" + FF, "vSliceRanges" + FF, "lightMatrix" + FF, "shadowsInfo" + FF, "depthValues" + FF), pF.push("shadowTexture" + FF), pF.push("depthTexture" + FF), jF.push("viewFrustumZ" + FF, "cascadeBlendFactor" + FF, "lightSizeUVCorrection" + FF, "depthCorrection" + FF, "penumbraDarkness" + FF, "frustumLengths" + FF), HF && (pF.push("projectionLightTexture" + FF), jF.push("textureProjectionMatrix" + FF)), WF && pF.push("iesLightTexture" + FF), KF && pF.push("rectAreaLightEmissionTexture" + FF), tF && (pF.push("lightDataTexture" + FF), zF || pF.push("tileMaskTexture" + FF)))
    }

    function wF(FF, jF, pF) {
      const HF = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      pF && HF.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), FF.push(...HF);
      jF.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function cF(FF, jF, pF) {
      let HF, oF, vF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        WF = null;
      if (FF.uniformsNames) {
        const tF = FF;
        HF = tF.uniformsNames, oF = tF.uniformBuffersNames, jF = tF.samplers, pF = tF.defines, vF = tF.maxSimultaneousLights || 0, WF = tF.shaderLanguage ?? null
      } else HF = FF, jF || (jF = []);
      for (let tF = 0; tF < vF && pF["LIGHT" + tF]; tF++) SF(tF, HF, jF, pF["PROJECTEDLIGHTTEXTURE" + tF], oF, !1, pF["IESLIGHTTEXTURE" + tF], pF["CLUSTLIGHT" + tF], pF["RECTAREALIGHTEMISSIONTEXTURE" + tF], 1 === WF);
      pF.NUM_MORPH_INFLUENCERS && (HF.push("morphTargetInfluences"), HF.push("morphTargetCount")), pF.BAKED_VERTEX_ANIMATION_TEXTURE && (HF.push("bakedVertexAnimationSettings"), HF.push("bakedVertexAnimationTextureSizeInverted"), HF.push("bakedVertexAnimationTime"), jF.push("bakedVertexAnimationTexture"))
    }

    function uF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      FF.addUniform("vReflectionInfos", 2), FF.addUniform("reflectionMatrix", 16), jF && FF.addUniform("vReflectionMicrosurfaceInfos", 3), pF && (FF.addUniform("vReflectionPosition", 3), FF.addUniform("vReflectionSize", 3)), HF && (FF.addUniform("vReflectionFilteringInfo", 2), FF.addUniform("vReflectionDominantDirection", 3)), vF && FF.addUniform("vReflectionColor", 3), oF && (FF.addUniform("vSphericalL00", 3), FF.addUniform("vSphericalL1_1", 3), FF.addUniform("vSphericalL10", 3), FF.addUniform("vSphericalL11", 3), FF.addUniform("vSphericalL2_2", 3), FF.addUniform("vSphericalL2_1", 3), FF.addUniform("vSphericalL20", 3), FF.addUniform("vSphericalL21", 3), FF.addUniform("vSphericalL22", 3), FF.addUniform("vSphericalX", 3), FF.addUniform("vSphericalY", 3), FF.addUniform("vSphericalZ", 3), FF.addUniform("vSphericalXX_ZZ", 3), FF.addUniform("vSphericalYY_ZZ", 3), FF.addUniform("vSphericalZZ", 3), FF.addUniform("vSphericalXY", 3), FF.addUniform("vSphericalYZ", 3), FF.addUniform("vSphericalZX", 3))
    }
  },
  43129: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF
    });
    var HF = pF(39410),
      oF = pF(43073);
    class vF extends oF.d {
      constructor(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(FF, jF, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new HF.e, this._storeEffectOnSubMeshes = pF
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(FF, jF) {
        return !!FF && (!this._storeEffectOnSubMeshes || (!FF.hY || 0 === FF.hY.length || this.isReadyForSubMesh(FF, FF.hY[0], jF)))
      }
      _isReadyForSubMesh(FF) {
        const jF = FF.materialDefines;
        return !(this.checkReadyOnEveryCall || !FF.effect || !jF || jF._renderId !== this.TE().getRenderId())
      }
      bindOnlyWorldMatrix(FF) {
        this._activeEffect.setMatrix("world", FF)
      }
      bindOnlyNormalMatrix(FF) {
        this._activeEffect.setMatrix("normalMatrix", FF)
      }
      bind(FF, jF) {
        jF && this.bindForSubMesh(FF, jF, jF.hY[0])
      }
      _afterBind(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(FF, jF, pF), this.TE()._cachedEffect = jF, pF ? pF._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return pF._drawWrapper._forceRebindOnNextCall || FF.isCachedMaterialInvalid(this, jF, HF)
      }
      dispose(FF, jF, pF) {
        this._activeEffect = void 0, super.dispose(FF, jF, pF)
      }
    }
  },
  43154: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => oF
    });
    const HF = new WeakMap;

    function oF(FF) {
      const jF = FF.getVertexBuffers();
      if (!jF) return null;
      let pF = HF.get(FF);
      if (pF) {
        let FF = !1;
        for (const HF in jF)
          if (!pF.has(HF)) {
            FF = !0;
            break
          } if (!FF) return pF
      } else pF = new Map, HF.set(FF, pF);
      for (const HF in jF) {
        const FF = jF[HF];
        if (FF) {
          const jF = FF.byteOffset,
            oF = FF.byteStride,
            vF = FF.type,
            WF = FF.normalized;
          pF.set(HF, {
            offset: jF,
            stride: oF,
            type: vF,
            normalized: WF
          })
        }
      }
      return pF
    }

    function vF(FF, jF) {
      jF.forEach(((jF, pF) => {
        const HF = `vp_${pF}_info`;
        FF.setFloat4(HF, jF.offset, jF.stride, jF.type, jF.normalized ? 1 : 0)
      }))
    }
  },
  43104: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      f: () => KF
    });
    var HF = pF(42813),
      oF = pF(39410),
      vF = pF(42815);
    let WF = (() => {
      var FF;
      let jF, pF, oF = [];
      return FF = class {
        static extractMinAndMaxIndexed(FF, jF, pF, HF, oF, vF) {
          for (let WF = pF; WF < pF + HF; WF++) {
            const pF = 3 * jF[WF],
              HF = FF[pF],
              tF = FF[pF + 1],
              KF = FF[pF + 2];
            oF.minimizeInPlaceFromFloats(HF, tF, KF), vF.maximizeInPlaceFromFloats(HF, tF, KF)
          }
        }
        static extractMinAndMax(FF, jF, pF, HF, oF, vF) {
          for (let WF = jF, tF = jF * HF; WF < jF + pF; WF++, tF += HF) {
            const jF = FF[tF],
              pF = FF[tF + 1],
              HF = FF[tF + 2];
            oF.minimizeInPlaceFromFloats(jF, pF, HF), vF.maximizeInPlaceFromFloats(jF, pF, HF)
          }
        }
      }, (() => {
        const WF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [vF.e.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], pF = [vF.e.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, HF.i)(FF, null, jF, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: FF => "extractMinAndMaxIndexed" in FF,
            get: FF => FF.extractMinAndMaxIndexed
          },
          metadata: WF
        }, null, oF), (0, HF.i)(FF, null, pF, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: FF => "extractMinAndMax" in FF,
            get: FF => FF.extractMinAndMax
          },
          metadata: WF
        }, null, oF), WF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: WF
        }), (0, HF.k)(FF, oF)
      })(), FF
    })();

    function tF(FF, jF, pF, HF) {
      let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const tF = new oF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        KF = new oF.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return WF.extractMinAndMaxIndexed(FF, jF, pF, HF, tF, KF), vF && (tF.x -= tF.x * vF.x + vF.y, tF.y -= tF.y * vF.x + vF.y, tF.z -= tF.z * vF.x + vF.y, KF.x += KF.x * vF.x + vF.y, KF.y += KF.y * vF.x + vF.y, KF.z += KF.z * vF.x + vF.y), {
        minimum: tF,
        maximum: KF
      }
    }

    function KF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        vF = arguments.length > 4 ? arguments[4] : void 0;
      const tF = new oF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        KF = new oF.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return vF || (vF = 3), WF.extractMinAndMax(FF, jF, pF, vF, tF, KF), HF && (tF.x -= tF.x * HF.x + HF.y, tF.y -= tF.y * HF.x + HF.y, tF.z -= tF.z * HF.x + HF.y, KF.x += KF.x * HF.x + HF.y, KF.y += KF.y * HF.x + HF.y, KF.z += KF.z * HF.x + HF.y), {
        minimum: tF,
        maximum: KF
      }
    }
  },
  43078: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => CF
    });
    var HF, oF = pF(42944),
      vF = pF(43086),
      WF = pF(43092),
      tF = pF(43104),
      KF = pF(43106),
      zF = pF(42697);
    class CF {
      get materialDefines() {
        const FF = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof FF ? null : FF
      }
      set materialDefines(FF) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = FF
      }
      _getDrawWrapper(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        FF = FF ?? this._engine.currentRenderPassId;
        let pF = this._drawWrappers[FF];
        return !pF && jF && (this._drawWrappers[FF] = pF = new KF.b(this._mesh.TE().Gl())), pF
      }
      _removeDrawWrapper(FF) {
        let jF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[FF]?.dispose(jF), this._drawWrappers[FF] = void 0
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
      _setMainDrawWrapperOverride(FF) {
        this._mainDrawWrapperOverride = FF
      }
      setEffect(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const oF = this._drawWrapper;
        oF.setEffect(FF, jF, HF), void 0 !== pF && (oF.materialContext = pF), FF || (oF.defines = null, oF.materialContext = void 0)
      }
      resetDrawCache(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== FF) return void this._removeDrawWrapper(FF, !0, jF);
          for (const FF of this._drawWrappers) FF?.dispose(jF)
        }
        this._drawWrappers = []
      }
      static AddToMesh(FF, jF, pF, HF, oF, vF, WF) {
        return new CF(FF, jF, pF, HF, oF, vF, WF, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(FF, jF, pF, HF, oF, vF, WF) {
        let tF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          KF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = FF, this.verticesStart = jF, this.verticesCount = pF, this.indexStart = HF, this.indexCount = oF, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = vF, this._renderingMesh = WF || vF, KF && vF.hY.push(this), this._engine = this._mesh.TE().Gl(), this.resetDrawCache(), this._trianglePlanes = [], this._id = vF.hY.length - 1, tF && (this.refreshBoundingInfo(), vF.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      KU() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.KU() : this._boundingInfo
      }
      setBoundingInfo(FF) {
        return this._boundingInfo = FF, this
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
        const FF = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return FF || this._renderingMesh
      }
      rl() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const jF = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!jF) return FF && this._mesh.TE()._hasDefaultMaterial ? this._mesh.TE().defaultMaterial : null;
        if (this._isMultiMaterial(jF)) {
          const FF = jF.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== FF && (this._currentMaterial = FF, this.resetDrawCache()), FF
        }
        return jF
      }
      _isMultiMaterial(FF) {
        return void 0 !== FF.getSubMaterial
      }
      refreshBoundingInfo() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (FF || (FF = this._renderingMesh.getVerticesData(oF.j.PositionKind)), !FF) return this._boundingInfo = this._mesh.KU(), this;
        const jF = this._renderingMesh.DvF();
        let pF;
        if (0 === this.indexStart && this.indexCount === jF.length) {
          const FF = this._renderingMesh.KU();
          pF = {
            minimum: FF.minimum.clone(),
            maximum: FF.maximum.clone()
          }
        } else pF = (0, tF.e)(FF, jF, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(pF.minimum, pF.maximum) : this._boundingInfo = new WF.d(pF.minimum, pF.maximum), this
      }
      _checkCollision(FF) {
        return this.KU()._checkCollision(FF)
      }
      updateBoundingInfo(FF) {
        let jF = this.KU();
        return jF || (this.refreshBoundingInfo(), jF = this.KU()), jF && jF.update(FF), this
      }
      isInFrustum(FF) {
        const jF = this.KU();
        return !!jF && jF.isInFrustum(FF, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(FF) {
        const jF = this.KU();
        return !!jF && jF.isCompletelyInFrustum(FF)
      }
      render(FF) {
        return this._renderingMesh.render(this, FF, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(FF, jF) {
        if (!this._linesIndexBuffer) {
          const pF = 6 * Math.floor(this.indexCount / 3),
            HF = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(pF) : new Uint16Array(pF);
          let oF = 0;
          if (0 === FF.length)
            for (let FF = this.indexStart; FF < this.indexStart + this.indexCount; FF += 3) HF[oF++] = FF, HF[oF++] = FF + 1, HF[oF++] = FF + 1, HF[oF++] = FF + 2, HF[oF++] = FF + 2, HF[oF++] = FF;
          else
            for (let jF = this.indexStart; jF < this.indexStart + this.indexCount; jF += 3) HF[oF++] = FF[jF], HF[oF++] = FF[jF + 1], HF[oF++] = FF[jF + 1], HF[oF++] = FF[jF + 2], HF[oF++] = FF[jF + 2], HF[oF++] = FF[jF];
          this._linesIndexBuffer = jF.createIndexBuffer(HF), this._linesIndexCount = HF.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(FF) {
        const jF = this.KU();
        return !!jF && FF.intersectsBox(jF.boundingBox)
      }
      intersects(FF, jF, pF, HF, oF) {
        const vF = this.rl();
        if (!vF) return null;
        let WF = 3,
          tF = !1;
        switch (vF.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            WF = 1, tF = !0
        }
        return 4 === vF.fillMode ? pF.length ? this._intersectLines(FF, jF, pF, this._mesh.intersectionThreshold, HF) : this._intersectUnIndexedLines(FF, jF, pF, this._mesh.intersectionThreshold, HF) : !pF.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(FF, jF, pF, HF, oF) : this._intersectTriangles(FF, jF, pF, WF, tF, HF, oF)
      }
      _intersectLines(FF, jF, pF, HF, oF) {
        let WF = null;
        for (let tF = this.indexStart; tF < this.indexStart + this.indexCount; tF += 2) {
          const KF = jF[pF[tF]],
            zF = jF[pF[tF + 1]],
            CF = FF.intersectionSegment(KF, zF, HF);
          if (!(CF < 0) && ((oF || !WF || CF < WF.distance) && (WF = new vF.b(null, null, CF), WF.faceId = tF / 2, oF))) break
        }
        return WF
      }
      _intersectUnIndexedLines(FF, jF, pF, HF, oF) {
        let WF = null;
        for (let tF = this.verticesStart; tF < this.verticesStart + this.verticesCount; tF += 2) {
          const pF = jF[tF],
            KF = jF[tF + 1],
            zF = FF.intersectionSegment(pF, KF, HF);
          if (!(zF < 0) && ((oF || !WF || zF < WF.distance) && (WF = new vF.b(null, null, zF), WF.faceId = tF / 2, oF))) break
        }
        return WF
      }
      _intersectTriangles(FF, jF, pF, HF, oF, vF, WF) {
        let tF = null,
          KF = -1;
        for (let zF = this.indexStart; zF < this.indexStart + this.indexCount - (3 - HF); zF += HF) {
          KF++;
          const HF = pF[zF],
            CF = pF[zF + 1],
            qF = pF[zF + 2];
          if (oF && 4294967295 === qF) {
            zF += 2;
            continue
          }
          const gF = jF[HF],
            iF = jF[CF],
            lF = jF[qF];
          if (!gF || !iF || !lF) continue;
          if (WF && !WF(gF, iF, lF, FF, HF, CF, qF)) continue;
          const sF = FF.intersectsTriangle(gF, iF, lF);
          if (sF) {
            if (sF.distance < 0) continue;
            if ((vF || !tF || sF.distance < tF.distance) && (tF = sF, tF.faceId = KF, vF)) break
          }
        }
        return tF
      }
      _intersectUnIndexedTriangles(FF, jF, pF, HF, oF) {
        let vF = null;
        for (let WF = this.verticesStart; WF < this.verticesStart + this.verticesCount; WF += 3) {
          const pF = jF[WF],
            tF = jF[WF + 1],
            KF = jF[WF + 2];
          if (oF && !oF(pF, tF, KF, FF, -1, -1, -1)) continue;
          const zF = FF.intersectsTriangle(pF, tF, KF);
          if (zF) {
            if (zF.distance < 0) continue;
            if ((HF || !vF || zF.distance < vF.distance) && (vF = zF, vF.faceId = WF / 3, HF)) break
          }
        }
        return vF
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(FF, jF) {
        const pF = new CF(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, FF, jF, !1);
        if (!this.IsGlobal) {
          const FF = this.KU();
          if (!FF) return pF;
          pF._boundingInfo = new WF.d(FF.minimum, FF.maximum)
        }
        return pF
      }
      dispose() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.TE().Gl()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const jF = this._mesh.hY.indexOf(this);
        this._mesh.hY.splice(jF, 1), this.resetDrawCache(void 0, FF)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(FF, jF, pF, HF, oF) {
        let vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WF = Number.MAX_VALUE,
          tF = -Number.MAX_VALUE;
        const KF = (oF || HF).DvF();
        for (let zF = jF; zF < jF + pF; zF++) {
          const FF = KF[zF];
          FF < WF && (WF = FF), FF > tF && (tF = FF)
        }
        return new CF(FF, WF, tF - WF + 1, jF, pF, HF, oF, vF)
      }
    }(HF = CF.prototype).projectToRef ?? (HF.projectToRef = (0, zF.k)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);