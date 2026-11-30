export const id = 304;
export const ids = [304];
export const modules = {
  42852: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      constructor(CC, DC, lC) {
        this.bu = CC, this.bv = DC, this.distance = lC, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  42858: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC
    });
    var oC = lC(39150),
      aC = lC(39144),
      PC = lC(39147);
    class AC {
      constructor(CC, DC, lC) {
        this.vectors = (0, oC.d)(8, aC.k.Zero), this.center = aC.k.Zero(), this.centerWorld = aC.k.Zero(), this.extendSize = aC.k.Zero(), this.extendSizeWorld = aC.k.Zero(), this.directions = (0, oC.d)(3, aC.k.Zero), this.vectorsWorld = (0, oC.d)(8, aC.k.Zero), this.minimumWorld = aC.k.Zero(), this.maximumWorld = aC.k.Zero(), this.minimum = aC.k.Zero(), this.maximum = aC.k.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(CC, DC, lC)
      }
      reConstruct(CC, DC, lC) {
        const oC = CC.x,
          PC = CC.y,
          AC = CC.z,
          KC = DC.x,
          LC = DC.y,
          vC = DC.z,
          bC = this.vectors;
        this.minimum.ZDC(oC, PC, AC), this.maximum.ZDC(KC, LC, vC), bC[0].ZDC(oC, PC, AC), bC[1].ZDC(KC, LC, vC), bC[2].ZDC(KC, PC, AC), bC[3].ZDC(oC, LC, AC), bC[4].ZDC(oC, PC, vC), bC[5].ZDC(KC, LC, AC), bC[6].ZDC(oC, LC, vC), bC[7].ZDC(KC, PC, vC), DC.addToRef(CC, this.center).scaleInPlace(.5), DC.subtractToRef(CC, this.extendSize).scaleInPlace(.5), this._worldMatrix = lC || aC.d.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(CC) {
        const DC = AC._TmpVector3,
          lC = this.maximum.subtractToRef(this.minimum, DC[0]),
          oC = lC.length();
        lC.normalizeFromLength(oC);
        const aC = oC * CC,
          PC = lC.scaleInPlace(.5 * aC),
          KC = this.center.subtractToRef(PC, DC[1]),
          LC = this.center.addToRef(PC, DC[2]);
        return this.reConstruct(KC, LC, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(CC) {
        const DC = this.minimumWorld,
          lC = this.maximumWorld,
          oC = this.directions,
          PC = this.vectorsWorld,
          AC = this.vectors;
        if (CC.isIdentity()) {
          DC.mF(this.minimum), lC.mF(this.maximum);
          for (let CC = 0; CC < 8; ++CC) PC[CC].mF(AC[CC]);
          this.extendSizeWorld.mF(this.extendSize), this.centerWorld.mF(this.center)
        } else {
          DC.pCC(Number.MAX_VALUE), lC.pCC(-Number.MAX_VALUE);
          for (let oC = 0; oC < 8; ++oC) {
            const KC = PC[oC];
            aC.k.TransformCoordinatesToRef(AC[oC], CC, KC), DC.minimizeInPlace(KC), lC.maximizeInPlace(KC)
          }
          lC.subtractToRef(DC, this.extendSizeWorld).scaleInPlace(.5), lC.addToRef(DC, this.centerWorld).scaleInPlace(.5)
        }
        aC.k.FromArrayToRef(CC.m, 0, oC[0]), aC.k.FromArrayToRef(CC.m, 4, oC[1]), aC.k.FromArrayToRef(CC.m, 8, oC[2]), this._worldMatrix = CC
      }
      isInFrustum(CC) {
        return AC.IsInFrustum(this.vectorsWorld, CC)
      }
      isCompletelyInFrustum(CC) {
        return AC.IsCompletelyInFrustum(this.vectorsWorld, CC)
      }
      intersectsPoint(CC) {
        const DC = this.minimumWorld,
          lC = this.maximumWorld,
          oC = DC.x,
          aC = DC.y,
          AC = DC.z,
          KC = lC.x,
          LC = lC.y,
          vC = lC.z,
          bC = CC.x,
          cC = CC.y,
          hC = CC.z,
          kC = -PC.c;
        return !(KC - bC < kC || kC > bC - oC) && (!(LC - cC < kC || kC > cC - aC) && !(vC - hC < kC || kC > hC - AC))
      }
      intersectsSphere(CC) {
        return AC.IntersectsSphere(this.minimumWorld, this.maximumWorld, CC.centerWorld, CC.radiusWorld)
      }
      intersectsMinMax(CC, DC) {
        const lC = this.minimumWorld,
          oC = this.maximumWorld,
          aC = lC.x,
          PC = lC.y,
          AC = lC.z,
          KC = oC.x,
          LC = oC.y,
          vC = oC.z,
          bC = CC.x,
          cC = CC.y,
          hC = CC.z,
          kC = DC.x,
          QC = DC.y,
          rC = DC.z;
        return !(KC < bC || aC > kC) && (!(LC < cC || PC > QC) && !(vC < hC || AC > rC))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(CC, DC) {
        return CC.intersectsMinMax(DC.minimumWorld, DC.maximumWorld)
      }
      static IntersectsSphere(CC, DC, lC, oC) {
        const PC = AC._TmpVector3[0];
        aC.k.ClampToRef(lC, CC, DC, PC);
        return aC.k.DistanceSquared(lC, PC) <= oC * oC
      }
      static IsCompletelyInFrustum(CC, DC) {
        for (let lC = 0; lC < 6; ++lC) {
          const oC = DC[lC];
          for (let DC = 0; DC < 8; ++DC)
            if (oC.dotCoordinate(CC[DC]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(CC, DC) {
        for (let lC = 0; lC < 6; ++lC) {
          let oC = !0;
          const aC = DC[lC];
          for (let DC = 0; DC < 8; ++DC)
            if (aC.dotCoordinate(CC[DC]) >= 0) {
              oC = !1;
              break
            } if (oC) return !1
        }
        return !0
      }
    }
    AC._TmpVector3 = (0, oC.d)(3, aC.k.Zero)
  },
  42854: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => cC
    });
    var oC = lC(39150),
      aC = lC(39144),
      PC = lC(42858);
    class AC {
      constructor(CC, DC, lC) {
        this.center = aC.k.Zero(), this.centerWorld = aC.k.Zero(), this.minimum = aC.k.Zero(), this.maximum = aC.k.Zero(), this.reConstruct(CC, DC, lC)
      }
      reConstruct(CC, DC, lC) {
        this.minimum.mF(CC), this.maximum.mF(DC);
        const oC = aC.k.Distance(CC, DC);
        DC.addToRef(CC, this.center).scaleInPlace(.5), this.radius = .5 * oC, this._update(lC || aC.d.IdentityReadOnly)
      }
      scale(CC) {
        const DC = AC._TmpVector3,
          lC = this.maximum.subtractToRef(this.minimum, DC[0]),
          oC = lC.length();
        lC.normalizeFromLength(oC);
        const aC = oC * CC,
          PC = lC.scaleInPlace(.5 * aC),
          KC = this.center.subtractToRef(PC, DC[1]),
          LC = this.center.addToRef(PC, DC[2]);
        return this.reConstruct(KC, LC, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(CC) {
        if (CC.isIdentity()) this.centerWorld.mF(this.center), this.radiusWorld = this.radius;
        else {
          aC.k.TransformCoordinatesToRef(this.center, CC, this.centerWorld);
          const DC = AC._TmpVector3[0];
          aC.k.TransformNormalFromFloatsToRef(1, 1, 1, CC, DC), this.radiusWorld = Math.max(Math.abs(DC.x), Math.abs(DC.y), Math.abs(DC.z)) * this.radius
        }
      }
      isInFrustum(CC) {
        const DC = this.centerWorld,
          lC = this.radiusWorld;
        for (let oC = 0; oC < 6; oC++)
          if (CC[oC].dotCoordinate(DC) <= -lC) return !1;
        return !0
      }
      isCenterInFrustum(CC) {
        const DC = this.centerWorld;
        for (let lC = 0; lC < 6; lC++)
          if (CC[lC].dotCoordinate(DC) < 0) return !1;
        return !0
      }
      intersectsPoint(CC) {
        const DC = aC.k.DistanceSquared(this.centerWorld, CC);
        return !(this.radiusWorld * this.radiusWorld < DC)
      }
      static Intersects(CC, DC) {
        const lC = aC.k.DistanceSquared(CC.centerWorld, DC.centerWorld),
          oC = CC.radiusWorld + DC.radiusWorld;
        return !(oC * oC < lC)
      }
      static CreateFromCenterAndRadius(CC, DC, lC) {
        this._TmpVector3[0].mF(CC), this._TmpVector3[1].ZDC(0, 0, DC), this._TmpVector3[2].mF(CC), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].fKC(this._TmpVector3[1]);
        const oC = new AC(this._TmpVector3[0], this._TmpVector3[2]);
        return oC._worldMatrix = lC || aC.d.Identity(), oC
      }
    }
    AC._TmpVector3 = (0, oC.d)(3, aC.k.Zero);
    const KC = {
        min: 0,
        max: 0
      },
      LC = {
        min: 0,
        max: 0
      },
      vC = (CC, DC, lC) => {
        const oC = aC.k.Dot(DC.centerWorld, CC),
          PC = Math.abs(aC.k.Dot(DC.directions[0], CC)) * DC.extendSize.x + Math.abs(aC.k.Dot(DC.directions[1], CC)) * DC.extendSize.y + Math.abs(aC.k.Dot(DC.directions[2], CC)) * DC.extendSize.z;
        lC.min = oC - PC, lC.max = oC + PC
      },
      bC = (CC, DC, lC) => (vC(CC, DC, KC), vC(CC, lC, LC), !(KC.min > LC.max || LC.min > KC.max));
    class cC {
      constructor(CC, DC, lC) {
        this._isLocked = !1, this.boundingBox = new PC.e(CC, DC, lC), this.YKC = new AC(CC, DC, lC)
      }
      reConstruct(CC, DC, lC) {
        this.boundingBox.reConstruct(CC, DC, lC), this.YKC.reConstruct(CC, DC, lC)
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
      set isLocked(CC) {
        this._isLocked = CC
      }
      update(CC) {
        this._isLocked || (this.boundingBox._update(CC), this.YKC._update(CC))
      }
      centerOn(CC, DC) {
        const lC = cC._TmpVector3[0].mF(CC).fKC(DC),
          oC = cC._TmpVector3[1].mF(CC).addInPlace(DC);
        return this.boundingBox.reConstruct(lC, oC, this.boundingBox.getWorldMatrix()), this.YKC.reConstruct(lC, oC, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(CC) {
        const DC = aC.k.Minimize(this.minimum, CC),
          lC = aC.k.Maximize(this.maximum, CC);
        return this.reConstruct(DC, lC, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(CC) {
        const DC = aC.g.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(DC);
        const lC = aC.g.tQ[0];
        return aC.k.TransformCoordinatesToRef(CC.boundingBox.minimumWorld, DC, lC), this.encapsulate(lC), aC.k.TransformCoordinatesToRef(CC.boundingBox.maximumWorld, DC, lC), this.encapsulate(lC), this
      }
      scale(CC) {
        return this.boundingBox.scale(CC), this.YKC.scale(CC), this
      }
      isInFrustum(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === DC || 3 === DC) && this.YKC.isCenterInFrustum(CC)) return !0;
        if (!this.YKC.isInFrustum(CC)) return !1;
        return !(1 !== DC && 3 !== DC) || this.boundingBox.isInFrustum(CC)
      }
      get diagonalLength() {
        const CC = this.boundingBox;
        return CC.maximumWorld.subtractToRef(CC.minimumWorld, cC._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(CC) {
        return this.boundingBox.isCompletelyInFrustum(CC)
      }
      _checkCollision(CC) {
        return CC._canDoCollision(this.YKC.centerWorld, this.YKC.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(CC) {
        return !!this.YKC.centerWorld && (!!this.YKC.intersectsPoint(CC) && !!this.boundingBox.intersectsPoint(CC))
      }
      intersects(CC, DC) {
        if (!AC.Intersects(this.YKC, CC.YKC)) return !1;
        if (!PC.e.Intersects(this.boundingBox, CC.boundingBox)) return !1;
        if (!DC) return !0;
        const lC = this.boundingBox,
          oC = CC.boundingBox;
        return !!bC(lC.directions[0], lC, oC) && (!!bC(lC.directions[1], lC, oC) && (!!bC(lC.directions[2], lC, oC) && (!!bC(oC.directions[0], lC, oC) && (!!bC(oC.directions[1], lC, oC) && (!!bC(oC.directions[2], lC, oC) && (!!bC(aC.k.Cross(lC.directions[0], oC.directions[0]), lC, oC) && (!!bC(aC.k.Cross(lC.directions[0], oC.directions[1]), lC, oC) && (!!bC(aC.k.Cross(lC.directions[0], oC.directions[2]), lC, oC) && (!!bC(aC.k.Cross(lC.directions[1], oC.directions[0]), lC, oC) && (!!bC(aC.k.Cross(lC.directions[1], oC.directions[1]), lC, oC) && (!!bC(aC.k.Cross(lC.directions[1], oC.directions[2]), lC, oC) && (!!bC(aC.k.Cross(lC.directions[2], oC.directions[0]), lC, oC) && (!!bC(aC.k.Cross(lC.directions[2], oC.directions[1]), lC, oC) && !!bC(aC.k.Cross(lC.directions[2], oC.directions[2]), lC, oC))))))))))))))
      }
    }
    cC._TmpVector3 = (0, oC.d)(2, aC.k.Zero)
  },
  42880: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      c: () => LC,
      d: () => KC,
      f: () => AC
    });
    var oC = lC(42711),
      aC = lC(39144);

    function PC(CC) {
      -1 === CC.indexOf("vClipPlane") && CC.push("vClipPlane"), -1 === CC.indexOf("vClipPlane2") && CC.push("vClipPlane2"), -1 === CC.indexOf("vClipPlane3") && CC.push("vClipPlane3"), -1 === CC.indexOf("vClipPlane4") && CC.push("vClipPlane4"), -1 === CC.indexOf("vClipPlane5") && CC.push("vClipPlane5"), -1 === CC.indexOf("vClipPlane6") && CC.push("vClipPlane6")
    }

    function AC(CC, DC, lC) {
      const oC = !!(CC.clipPlane ?? DC.clipPlane),
        aC = !!(CC.clipPlane2 ?? DC.clipPlane2),
        PC = !!(CC.clipPlane3 ?? DC.clipPlane3),
        AC = !!(CC.clipPlane4 ?? DC.clipPlane4),
        KC = !!(CC.clipPlane5 ?? DC.clipPlane5),
        LC = !!(CC.clipPlane6 ?? DC.clipPlane6);
      oC && lC.push("#define CLIPPLANE"), aC && lC.push("#define CLIPPLANE2"), PC && lC.push("#define CLIPPLANE3"), AC && lC.push("#define CLIPPLANE4"), KC && lC.push("#define CLIPPLANE5"), LC && lC.push("#define CLIPPLANE6")
    }

    function KC(CC, DC, lC) {
      let oC = !1;
      const aC = !!(CC.clipPlane ?? DC.clipPlane),
        PC = !!(CC.clipPlane2 ?? DC.clipPlane2),
        AC = !!(CC.clipPlane3 ?? DC.clipPlane3),
        KC = !!(CC.clipPlane4 ?? DC.clipPlane4),
        LC = !!(CC.clipPlane5 ?? DC.clipPlane5),
        vC = !!(CC.clipPlane6 ?? DC.clipPlane6);
      return lC.CLIPPLANE !== aC && (lC.CLIPPLANE = aC, oC = !0), lC.CLIPPLANE2 !== PC && (lC.CLIPPLANE2 = PC, oC = !0), lC.CLIPPLANE3 !== AC && (lC.CLIPPLANE3 = AC, oC = !0), lC.CLIPPLANE4 !== KC && (lC.CLIPPLANE4 = KC, oC = !0), lC.CLIPPLANE5 !== LC && (lC.CLIPPLANE5 = LC, oC = !0), lC.CLIPPLANE6 !== vC && (lC.CLIPPLANE6 = vC, oC = !0), oC
    }

    function LC(CC, DC, lC) {
      let oC = DC.clipPlane ?? lC.clipPlane;
      vC(CC, "vClipPlane", oC), oC = DC.clipPlane2 ?? lC.clipPlane2, vC(CC, "vClipPlane2", oC), oC = DC.clipPlane3 ?? lC.clipPlane3, vC(CC, "vClipPlane3", oC), oC = DC.clipPlane4 ?? lC.clipPlane4, vC(CC, "vClipPlane4", oC), oC = DC.clipPlane5 ?? lC.clipPlane5, vC(CC, "vClipPlane5", oC), oC = DC.clipPlane6 ?? lC.clipPlane6, vC(CC, "vClipPlane6", oC)
    }

    function vC(CC, DC, lC) {
      if (lC) {
        const PC = oC.c.YV()?.floatingOriginOffset || aC.k.ZeroReadOnly;
        CC.setFloat4(DC, lC.normal.x, lC.normal.y, lC.normal.z, lC.d + aC.k.Dot(lC.normal, PC))
      }
    }
  },
  42892: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    class oC {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(CC, DC) {
        this._defines[CC] || (CC < this._currentRank && (this._currentRank = CC), CC > this._maxRank && (this._maxRank = CC), this._defines[CC] = new Array), this._defines[CC].push(DC)
      }
      addCPUSkinningFallback(CC, DC) {
        this._mesh = DC, CC < this._currentRank && (this._currentRank = CC), CC > this._maxRank && (this._maxRank = CC)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(CC, DC) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, CC = CC.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), DC._bonesComputationForcedToCPU = !0;
          const lC = this._mesh.YV();
          for (let CC = 0; CC < lC.meshes.length; CC++) {
            const oC = lC.meshes[CC];
            if (oC.material) {
              if (oC.computeBonesUsingShaders && 0 !== oC.numBoneInfluencers)
                if (oC.material.getEffect() === DC) oC.computeBonesUsingShaders = !1;
                else if (oC.PU)
                for (const CC of oC.PU) {
                  if (CC.effect === DC) {
                    oC.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && oC.computeBonesUsingShaders && oC.numBoneInfluencers > 0 && (oC.computeBonesUsingShaders = !1)
          }
        } else {
          const DC = this._defines[this._currentRank];
          if (DC)
            for (let lC = 0; lC < DC.length; lC++) CC = CC.replace("#define " + DC[lC], "");
          this._currentRank++
        }
        return CC
      }
    }
  },
  42843: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => XC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(42651),
      AC = lC(39174),
      KC = lC(39165),
      LC = lC(42848),
      vC = lC(42694),
      bC = lC(40814),
      cC = lC(39854),
      hC = lC(42871),
      kC = lC(42557);
    let QC = (() => {
      var CC;
      let DC, lC, PC, AC, KC, LC, vC, bC, cC, hC, QC, rC, yC = [];
      return CC = class {
        constructor() {
          this._func = (0, oC.k)(this, yC), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(CC) {
          this._func = CC
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(CC) {
          this._backFunc = CC
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(CC) {
          this._funcRef = CC
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(CC) {
          this._funcMask = CC
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(CC) {
          this._opStencilFail = CC
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(CC) {
          this._opDepthFail = CC
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(CC) {
          this._opStencilDepthPass = CC
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(CC) {
          this._backOpStencilFail = CC
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(CC) {
          this._backOpDepthFail = CC
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(CC) {
          this._backOpStencilDepthPass = CC
        }
        get mask() {
          return this._mask
        }
        set mask(CC) {
          this._mask = CC
        }
        get enabled() {
          return this._enabled
        }
        set enabled(CC) {
          this._enabled = CC
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(CC) {
          kC.e.Clone((() => CC), this)
        }
        serialize() {
          return kC.e.Serialize(this)
        }
        parse(CC, DC, lC) {
          kC.e.Parse((() => this), CC, DC, lC)
        }
      }, (() => {
        const kC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [(0, aC.J)()], lC = [(0, aC.J)()], PC = [(0, aC.J)()], AC = [(0, aC.J)()], KC = [(0, aC.J)()], LC = [(0, aC.J)()], vC = [(0, aC.J)()], bC = [(0, aC.J)()], cC = [(0, aC.J)()], hC = [(0, aC.J)()], QC = [(0, aC.J)()], rC = [(0, aC.J)()], (0, oC.g)(CC, null, DC, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: CC => "func" in CC,
            get: CC => CC.func
          },
          metadata: kC
        }, null, yC), (0, oC.g)(CC, null, lC, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: CC => "backFunc" in CC,
            get: CC => CC.backFunc
          },
          metadata: kC
        }, null, yC), (0, oC.g)(CC, null, PC, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: CC => "funcRef" in CC,
            get: CC => CC.funcRef
          },
          metadata: kC
        }, null, yC), (0, oC.g)(CC, null, AC, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: CC => "funcMask" in CC,
            get: CC => CC.funcMask
          },
          metadata: kC
        }, null, yC), (0, oC.g)(CC, null, KC, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: CC => "opStencilFail" in CC,
            get: CC => CC.opStencilFail
          },
          metadata: kC
        }, null, yC), (0, oC.g)(CC, null, LC, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: CC => "opDepthFail" in CC,
            get: CC => CC.opDepthFail
          },
          metadata: kC
        }, null, yC), (0, oC.g)(CC, null, vC, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: CC => "opStencilDepthPass" in CC,
            get: CC => CC.opStencilDepthPass
          },
          metadata: kC
        }, null, yC), (0, oC.g)(CC, null, bC, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: CC => "backOpStencilFail" in CC,
            get: CC => CC.backOpStencilFail
          },
          metadata: kC
        }, null, yC), (0, oC.g)(CC, null, cC, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: CC => "backOpDepthFail" in CC,
            get: CC => CC.backOpDepthFail
          },
          metadata: kC
        }, null, yC), (0, oC.g)(CC, null, hC, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: CC => "backOpStencilDepthPass" in CC,
            get: CC => CC.backOpStencilDepthPass
          },
          metadata: kC
        }, null, yC), (0, oC.g)(CC, null, QC, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: CC => "mask" in CC,
            get: CC => CC.mask
          },
          metadata: kC
        }, null, yC), (0, oC.g)(CC, null, rC, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "enabled" in CC,
            get: CC => CC.enabled
          },
          metadata: kC
        }, null, yC), kC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: kC
        })
      })(), CC
    })();
    var rC = lC(42873),
      yC = lC(42438),
      iC = lC(42405);
    let XC = (() => {
      var CC;
      let DC, lC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC, dC, MC, IC, eC, qC, tC, FC, JC, OC, VC, HC, WC, mC = [],
        fC = [],
        GC = [],
        gC = [],
        zC = [],
        YC = [],
        NC = [],
        pC = [],
        CD = [],
        DD = [],
        lD = [],
        oD = [],
        aD = [],
        PD = [],
        AD = [],
        KD = [],
        LD = [],
        vD = [],
        bD = [],
        cD = [],
        hD = [],
        kD = [],
        QD = [],
        rD = [],
        yD = [],
        iD = [],
        XD = [],
        RD = [],
        ED = [],
        xD = [],
        nD = [],
        wD = [],
        uD = [],
        jD = [],
        SD = [],
        BD = [],
        sD = [],
        ZD = [],
        UD = [],
        TD = [],
        dD = [],
        MD = [],
        ID = [],
        eD = [],
        qD = [],
        tD = [],
        FD = [],
        JD = [],
        OD = [],
        VD = [],
        HD = [];
      return CC = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(DC) {
          this._useVertexPulling !== DC && (this._useVertexPulling = DC, this.RoC(CC.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(CC) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(DC) {
          if (this._alpha === DC) return;
          const lC = this._alpha;
          this._alpha = DC, 1 !== lC && 1 !== DC || this.RoC(CC.MiscDirtyFlag + CC.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(DC) {
          this._backFaceCulling !== DC && (this._backFaceCulling = DC, this.RoC(CC.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(DC) {
          const lC = Math.max(0, Math.min(0 | DC, 4));
          this._textureRepetitionMode !== lC && (this._textureRepetitionMode = lC, this.RoC(CC.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(DC) {
          this._cullBackFaces !== DC && (this._cullBackFaces = DC, this.RoC(CC.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(CC) {
          this._blockDirtyMechanism !== CC && (this._blockDirtyMechanism = CC, CC || this.markDirty())
        }
        atomicMaterialsUpdate(CC) {
          this.blockDirtyMechanism = !0;
          try {
            CC(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(CC) {
          this._onDisposeObserver && this.DH.remove(this._onDisposeObserver), this._onDisposeObserver = this.DH.add(CC)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new AC.c), this._onBindObservable
        }
        set onBind(CC) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(CC)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new AC.c), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new AC.c), this._onEffectCreatedObservable
        }
        set alphaMode(CC) {
          this._alphaMode[0] = CC
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[lC] !== DC && (this._alphaMode[lC] = DC, this.RoC(CC.TextureDirtyFlag))
        }
        set needDepthPrePass(CC) {
          this._needDepthPrePass !== CC && (this._needDepthPrePass = CC, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(DC) {
          this._fogEnabled !== DC && (this._fogEnabled = DC, this.RoC(CC.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case CC.WireFrameFillMode:
            case CC.LineListDrawMode:
            case CC.LineLoopDrawMode:
            case CC.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(DC) {
          this.fillMode = DC ? CC.WireFrameFillMode : CC.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case CC.PointFillMode:
            case CC.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(DC) {
          this.fillMode = DC ? CC.PointFillMode : CC.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(DC) {
          this._fillMode !== DC && (this._fillMode = DC, this.RoC(CC.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(CC) {
          const DC = this.YV().eQ().getCaps().fragmentDepthSupported;
          CC && !DC && bC.c.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = CC && DC, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(CC) {
          this._isVertexOutputInvariant !== CC && (this._isVertexOutputInvariant = CC, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(CC) {
          this._drawWrapper = CC
        }
        constructor(DC, lC, aC) {
          let LC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, oC.k)(this, mC), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, oC.k)(this, fC, void 0), this.uniqueId = ((0, oC.k)(this, GC), (0, oC.k)(this, gC, void 0)), this._loadedUniqueId = (0, oC.k)(this, zC), this.name = (0, oC.k)(this, YC, void 0), this.metadata = ((0, oC.k)(this, NC), (0, oC.k)(this, pC, null)), this._internalMetadata = (0, oC.k)(this, CD), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, oC.k)(this, DD, !1), this.checkReadyOnlyOnce = ((0, oC.k)(this, lD), (0, oC.k)(this, oD, !1)), this.state = ((0, oC.k)(this, aD), (0, oC.k)(this, PD, "")), this._alpha = ((0, oC.k)(this, AD), (0, oC.k)(this, KD, 1)), this.inspectableCustomProperties = (0, oC.k)(this, LD), this._backFaceCulling = (0, oC.k)(this, vD, !0), this._textureRepetitionMode = ((0, oC.k)(this, bD), (0, oC.k)(this, cD, 0)), this.textureRepetitionHexTilingParams = ((0, oC.k)(this, hD), (0, oC.k)(this, kD, [1, .6, 7, .5])), this._cullBackFaces = ((0, oC.k)(this, QD), (0, oC.k)(this, rD, !0)), this._blockDirtyMechanism = ((0, oC.k)(this, yD), !1), this.sideOrientation = (0, oC.k)(this, iD, null), this.onCompiled = ((0, oC.k)(this, XD), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.DH = new AC.c, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, oC.k)(this, RD, [2]), this._needDepthPrePass = ((0, oC.k)(this, ED), (0, oC.k)(this, xD, !1)), this.disableDepthWrite = ((0, oC.k)(this, nD), (0, oC.k)(this, wD, !1)), this.disableColorWrite = ((0, oC.k)(this, uD), (0, oC.k)(this, jD, !1)), this.forceDepthWrite = ((0, oC.k)(this, SD), (0, oC.k)(this, BD, !1)), this.depthFunction = ((0, oC.k)(this, sD), (0, oC.k)(this, ZD, 0)), this.separateCullingPass = ((0, oC.k)(this, UD), (0, oC.k)(this, TD, !1)), this._fogEnabled = ((0, oC.k)(this, dD), (0, oC.k)(this, MD, !0)), this.pointSize = ((0, oC.k)(this, ID), (0, oC.k)(this, eD, 1)), this.zOffset = ((0, oC.k)(this, qD), (0, oC.k)(this, tD, 0)), this.zOffsetUnits = ((0, oC.k)(this, FD), (0, oC.k)(this, JD, 0)), this.clipPlane = (0, oC.k)(this, OD), this.stencil = new QC, this._isVertexOutputInvariant = (0, oC.k)(this, VD, CC.ForceVertexOutputInvariant), this._materialContext = (0, oC.k)(this, HD), this._useUBO = !1, this._fillMode = CC.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = DC;
          const bC = lC || KC.b.LastCreatedScene;
          bC && (this._scene = bC, this._dirtyCallbacks = {}, this._forceGLSL = LC, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = DC || PC.j.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.eQ().createMaterialContext(), this._drawWrapper = new hC.b(this._scene.eQ(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new vC.e(this._scene.eQ(), void 0, void 0, DC), this._useUBO = this.YV().eQ().supportsUniformBuffers, this._createUniformBuffer(), aC || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), CC.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const CC = this.YV().eQ();
          this._uniformBuffer?.dispose(), CC.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new vC.e(CC, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new vC.e(this._scene.eQ(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(CC) {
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
        isReady(CC, DC) {
          return !0
        }
        isReadyForSubMesh(CC, DC, lC) {
          const oC = DC.materialDefines;
          return !!oC && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = oC, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        YV() {
          return this._scene
        }
        _getEffectiveOrientation(CC) {
          return null !== this.sideOrientation ? this.sideOrientation : CC.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(CC) {
          this._transparencyMode = CC
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === CC.MATERIAL_ALPHABLEND || this._transparencyMode === CC.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === CC.MATERIAL_ALPHATEST || this._transparencyMode === CC.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === CC.MATERIAL_OPAQUE || this._transparencyMode === CC.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(CC) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : CC.visibility < 1 || !this._disableAlphaBlending && (CC.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(CC) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(CC) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const lC = this.YV().meshes;
          for (const CC of lC)
            if (CC.PU)
              for (const lC of CC.PU)
                if (lC.OQ() === this)
                  for (const CC of lC._drawWrappers) CC && this._materialContext === CC.materialContext && (CC._wasPreviouslyReady = !1, CC._wasPreviouslyUsingInstances = null, CC._forceRebindOnNextCall = DC);
          DC && this.RoC(CC.AllDirtyFlag)
        }
        _preBind(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const oC = this._scene.eQ(),
            aC = (null == lC ? this.sideOrientation : lC) === CC.ClockWiseSideOrientation,
            PC = DC || this._getDrawWrapper();
          return (0, yC.c)(PC) && PC.materialContext && (PC.materialContext.useVertexPulling = this.useVertexPulling), oC.enableEffect(PC), oC.setState(this.backFaceCulling, this.zOffset, !1, aC, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), aC
        }
        bind(CC, DC) {}
        buildUniformLayout() {
          const CC = this._uniformBuffer;
          this._eventInfo.ubo = CC, this._callbackPluginEventGeneric(8, this._eventInfo), CC.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(CC, DC, lC) {
          const oC = lC._drawWrapper;
          this._eventInfo.subMesh = lC, this._callbackPluginEventBindForSubMesh(this._eventInfo), oC._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(CC) {}
        bindView(CC) {
          this._useUBO ? this._needToBindSceneUbo = !0 : CC.setMatrix("view", this.YV().getViewMatrix())
        }
        bindViewProjection(CC) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (CC.setMatrix("viewProjection", this.YV().getTransformMatrix()), CC.setMatrix("projection", this.YV().getProjectionMatrix()), CC.setMatrix("inverseProjection", this.YV().getInverseProjectionMatrix()))
        }
        bindEyePosition(CC, DC) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(CC, DC)
        }
        _afterBind(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && DC && (this._needToBindSceneUbo = !1, (0, rC.z)(DC, this.YV().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = CC ? CC.visibility : 1, this._onBindObservable && CC && this._onBindObservable.notifyObservers(CC), this.disableDepthWrite) {
            const CC = this._scene.eQ();
            this._cachedDepthWriteState = CC.getDepthWrite(), CC.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const CC = this._scene.eQ();
            this._cachedColorWriteState = CC.getColorWrite(), CC.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const CC = this._scene.eQ();
            this._cachedDepthFunctionState = CC.getDepthFunction() || 0, CC.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.eQ().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.eQ().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.eQ().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(CC) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = CC, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(CC) {
          return null
        }
        _clonePlugins(DC, lC) {
          const oC = {};
          if (this._serializePlugins(oC), CC._ParsePlugins(oC, DC, this._scene, lC), this.pluginManager)
            for (const CC of this.pluginManager._plugins) {
              const lC = DC.pluginManager.getPlugin(CC.name);
              lC && CC.copyTo(lC)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const CC = [];
            for (const DC in this.meshMap) {
              const lC = this.meshMap[DC];
              lC && CC.push(lC)
            }
            return CC
          }
          return this._scene.meshes.filter((CC => CC.material === this))
        }
        forceCompilation(CC, DC, lC, oC) {
          const aC = {
              clipPlane: !1,
              useInstances: !1,
              ...lC
            },
            PC = this.YV(),
            AC = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const KC = () => {
            if (!this._scene || !this._scene.eQ()) return;
            const lC = PC.clipPlane;
            if (aC.clipPlane && (PC.clipPlane = new cC.c(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let lC = !0,
                PC = null;
              if (CC.PU) {
                const DC = new LC.d(0, 0, 0, 0, 0, CC, void 0, !1, !1);
                DC.materialDefines && (DC.materialDefines._renderId = -1), this.isReadyForSubMesh(CC, DC, aC.useInstances) || (DC.effect && DC.effect.getCompilationError() && DC.effect.allFallbacksProcessed() ? PC = DC.effect.getCompilationError() : (lC = !1, setTimeout(KC, 16)))
              }
              lC && (this.allowShaderHotSwapping = AC, PC && oC && oC(PC), DC && DC(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = AC, DC && DC(this)) : setTimeout(KC, 16);
            aC.clipPlane && (PC.clipPlane = lC)
          };
          KC()
        }
        async forceCompilationAsync(CC, DC) {
          return await new Promise(((lC, oC) => {
            this.forceCompilation(CC, (() => {
              lC()
            }), DC, (CC => {
              oC(CC)
            }))
          }))
        }
        RoC(DC) {
          this.YV().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (CC._DirtyCallbackArray.length = 0, DC & CC.ImageProcessingDirtyFlag && CC._DirtyCallbackArray.push(CC._ImageProcessingDirtyCallBack), DC & CC.TextureDirtyFlag && CC._DirtyCallbackArray.push(CC._TextureDirtyCallBack), DC & CC.LightDirtyFlag && CC._DirtyCallbackArray.push(CC._LightsDirtyCallBack), DC & CC.FresnelDirtyFlag && CC._DirtyCallbackArray.push(CC._FresnelDirtyCallBack), DC & CC.AttributesDirtyFlag && CC._DirtyCallbackArray.push(CC._AttributeDirtyCallBack), DC & CC.MiscDirtyFlag && CC._DirtyCallbackArray.push(CC._MiscDirtyCallBack), DC & CC.PrePassDirtyFlag && CC._DirtyCallbackArray.push(CC._PrePassDirtyCallBack), CC._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(CC._RunDirtyCallBacks), this.YV().resetCachedMaterial())
        }
        resetDrawCache() {
          const CC = this.YV().meshes;
          for (const DC of CC)
            if (DC.PU)
              for (const CC of DC.PU) CC.OQ() === this && CC.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(CC) {
          const DC = this.YV();
          if (DC.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const lC = DC.meshes;
          for (const oC of lC)
            if (oC.PU)
              for (const lC of oC.PU) {
                if ((lC.OQ() || (DC._hasDefaultMaterial ? DC.defaultMaterial : null)) === this)
                  for (const DC of lC._drawWrappers) DC && DC.defines && DC.defines.markAllAsDirty && this._materialContext === DC.materialContext && CC(DC.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.YV().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const CC = this.YV().enablePrePassRenderer();
          CC && CC.RoC()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(CC._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(CC._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(CC._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(CC._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(CC._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(CC._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(CC._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(CC._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(CC._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(CC._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const CC = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.DH.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(CC)
            }))
          }
        }
        setPrePassRenderer(CC) {
          return !1
        }
        dispose(CC, DC, lC) {
          const oC = this.YV();
          if (oC.stopAnimation(this), oC.freeProcessedMaterials(), oC.removeMaterial(this), this._eventInfo.forceDisposeTextures = DC, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const CC = this._parentContainer.materials.indexOf(this);
            CC > -1 && this._parentContainer.materials.splice(CC, 1), this._parentContainer = null
          }
          if (!0 !== lC)
            if (this.meshMap)
              for (const aC in this.meshMap) {
                const CC = this.meshMap[aC];
                this._disposeMeshResources(CC)
              } else {
                const CC = oC.meshes;
                for (const DC of CC) this._disposeMeshResources(DC)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.DH.notifyObservers(this), this.DH.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(CC) {
          if (!CC) return;
          const DC = CC.geometry,
            lC = CC._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (CC.PU && lC)
              for (const oC of CC.PU) {
                const CC = oC._drawWrappers;
                for (let aC = 0; aC < CC.length; aC++) {
                  const PC = CC[aC]?.effect;
                  if (!PC) continue;
                  lC[aC] === this && (DC?._releaseVertexArrayObject(PC), oC._removeDrawWrapper(aC, !0, !0))
                }
              }
          } else DC?._releaseVertexArrayObject(this._drawWrapper.effect);
          CC.material !== this || CC.xLC || (CC.material = null)
        }
        serialize() {
          const CC = kC.e.Serialize(this);
          return CC.stencil = this.stencil.serialize(), CC.uniqueId = this.uniqueId, this._serializePlugins(CC), CC
        }
        _serializePlugins(CC) {
          if (CC.plugins = {}, this.pluginManager)
            for (const DC of this.pluginManager._plugins) DC.doNotSerialize || (CC.plugins[DC.getClassName()] = DC.serialize())
        }
        static ParseAlphaMode(CC, DC) {
          void 0 !== CC._alphaMode ? DC._alphaMode = Array.isArray(CC._alphaMode) ? [...CC._alphaMode] : [CC._alphaMode] : void 0 !== CC.alphaMode ? DC._alphaMode = Array.isArray(CC.alphaMode) ? [...CC.alphaMode] : [CC.alphaMode] : DC._alphaMode = [2]
        }
        static Parse(DC, lC, oC) {
          if (DC.customType) {
            if ("BABYLON.PBRMaterial" === DC.customType && DC.overloadedAlbedo && (DC.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return bC.c.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else DC.customType = "BABYLON.StandardMaterial";
          const aC = PC.j.Instantiate(DC.customType).Parse(DC, lC, oC);
          return aC._loadedUniqueId = DC.uniqueId, CC.ParseAlphaMode(DC, aC), aC
        }
        static _ParsePlugins(CC, DC, lC, oC) {
          if (CC.plugins)
            for (const aC in CC.plugins) {
              const AC = CC.plugins[aC];
              let KC = DC.pluginManager?.getPlugin(AC.name);
              if (!KC) {
                const CC = PC.j.Instantiate("BABYLON." + aC);
                CC && (KC = new CC(DC))
              }
              KC?.parse(AC, lC, oC)
            }
        }
      }, (() => {
        const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [(0, aC.J)()], lC = [(0, aC.J)()], iC = [(0, aC.J)()], XC = [(0, aC.J)()], RC = [(0, aC.J)()], EC = [(0, aC.J)()], xC = [(0, aC.J)()], nC = [(0, aC.J)("alpha")], wC = [(0, aC.J)("backFaceCulling")], uC = [(0, aC.J)("textureRepetitionMode")], jC = [(0, aC.J)("textureRepetitionHexTilingParams")], SC = [(0, aC.J)("cullBackFaces")], BC = [(0, aC.J)()], sC = [(0, aC.J)()], ZC = [(0, aC.J)()], UC = [(0, aC.J)()], TC = [(0, aC.J)()], dC = [(0, aC.J)()], MC = [(0, aC.J)()], IC = [(0, aC.J)()], eC = [(0, aC.J)("fogEnabled")], qC = [(0, aC.J)()], tC = [(0, aC.J)()], FC = [(0, aC.J)()], JC = [(0, aC.J)()], OC = [(0, aC.J)()], VC = [(0, aC.J)()], HC = [(0, aC.J)()], WC = [(0, aC.J)()], (0, oC.g)(CC, null, JC, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: CC => "pointsCloud" in CC,
            get: CC => CC.pointsCloud
          },
          metadata: PC
        }, null, mC), (0, oC.g)(CC, null, OC, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: CC => "fillMode" in CC,
            get: CC => CC.fillMode
          },
          metadata: PC
        }, null, mC), (0, oC.g)(CC, null, VC, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: CC => "useLogarithmicDepth" in CC,
            get: CC => CC.useLogarithmicDepth
          },
          metadata: PC
        }, null, mC), (0, oC.g)(CC, null, WC, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: CC => "transparencyMode" in CC,
            get: CC => CC.transparencyMode
          },
          metadata: PC
        }, null, mC), (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: CC => "id" in CC,
            get: CC => CC.id,
            set: (CC, DC) => {
              CC.id = DC
            }
          },
          metadata: PC
        }, fC, GC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: CC => "uniqueId" in CC,
            get: CC => CC.uniqueId,
            set: (CC, DC) => {
              CC.uniqueId = DC
            }
          },
          metadata: PC
        }, gC, zC), (0, oC.g)(null, null, iC, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: CC => "name" in CC,
            get: CC => CC.name,
            set: (CC, DC) => {
              CC.name = DC
            }
          },
          metadata: PC
        }, YC, NC), (0, oC.g)(null, null, XC, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: CC => "metadata" in CC,
            get: CC => CC.metadata,
            set: (CC, DC) => {
              CC.metadata = DC
            }
          },
          metadata: PC
        }, pC, CD), (0, oC.g)(null, null, RC, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: CC => "checkReadyOnEveryCall" in CC,
            get: CC => CC.checkReadyOnEveryCall,
            set: (CC, DC) => {
              CC.checkReadyOnEveryCall = DC
            }
          },
          metadata: PC
        }, DD, lD), (0, oC.g)(null, null, EC, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: CC => "checkReadyOnlyOnce" in CC,
            get: CC => CC.checkReadyOnlyOnce,
            set: (CC, DC) => {
              CC.checkReadyOnlyOnce = DC
            }
          },
          metadata: PC
        }, oD, aD), (0, oC.g)(null, null, xC, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: CC => "state" in CC,
            get: CC => CC.state,
            set: (CC, DC) => {
              CC.state = DC
            }
          },
          metadata: PC
        }, PD, AD), (0, oC.g)(null, null, nC, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: CC => "_alpha" in CC,
            get: CC => CC._alpha,
            set: (CC, DC) => {
              CC._alpha = DC
            }
          },
          metadata: PC
        }, KD, LD), (0, oC.g)(null, null, wC, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: CC => "_backFaceCulling" in CC,
            get: CC => CC._backFaceCulling,
            set: (CC, DC) => {
              CC._backFaceCulling = DC
            }
          },
          metadata: PC
        }, vD, bD), (0, oC.g)(null, null, uC, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: CC => "_textureRepetitionMode" in CC,
            get: CC => CC._textureRepetitionMode,
            set: (CC, DC) => {
              CC._textureRepetitionMode = DC
            }
          },
          metadata: PC
        }, cD, hD), (0, oC.g)(null, null, jC, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: CC => "textureRepetitionHexTilingParams" in CC,
            get: CC => CC.textureRepetitionHexTilingParams,
            set: (CC, DC) => {
              CC.textureRepetitionHexTilingParams = DC
            }
          },
          metadata: PC
        }, kD, QD), (0, oC.g)(null, null, SC, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: CC => "_cullBackFaces" in CC,
            get: CC => CC._cullBackFaces,
            set: (CC, DC) => {
              CC._cullBackFaces = DC
            }
          },
          metadata: PC
        }, rD, yD), (0, oC.g)(null, null, BC, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: CC => "sideOrientation" in CC,
            get: CC => CC.sideOrientation,
            set: (CC, DC) => {
              CC.sideOrientation = DC
            }
          },
          metadata: PC
        }, iD, XD), (0, oC.g)(null, null, sC, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: CC => "_alphaMode" in CC,
            get: CC => CC._alphaMode,
            set: (CC, DC) => {
              CC._alphaMode = DC
            }
          },
          metadata: PC
        }, RD, ED), (0, oC.g)(null, null, ZC, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: CC => "_needDepthPrePass" in CC,
            get: CC => CC._needDepthPrePass,
            set: (CC, DC) => {
              CC._needDepthPrePass = DC
            }
          },
          metadata: PC
        }, xD, nD), (0, oC.g)(null, null, UC, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: CC => "disableDepthWrite" in CC,
            get: CC => CC.disableDepthWrite,
            set: (CC, DC) => {
              CC.disableDepthWrite = DC
            }
          },
          metadata: PC
        }, wD, uD), (0, oC.g)(null, null, TC, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: CC => "disableColorWrite" in CC,
            get: CC => CC.disableColorWrite,
            set: (CC, DC) => {
              CC.disableColorWrite = DC
            }
          },
          metadata: PC
        }, jD, SD), (0, oC.g)(null, null, dC, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: CC => "forceDepthWrite" in CC,
            get: CC => CC.forceDepthWrite,
            set: (CC, DC) => {
              CC.forceDepthWrite = DC
            }
          },
          metadata: PC
        }, BD, sD), (0, oC.g)(null, null, MC, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: CC => "depthFunction" in CC,
            get: CC => CC.depthFunction,
            set: (CC, DC) => {
              CC.depthFunction = DC
            }
          },
          metadata: PC
        }, ZD, UD), (0, oC.g)(null, null, IC, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: CC => "separateCullingPass" in CC,
            get: CC => CC.separateCullingPass,
            set: (CC, DC) => {
              CC.separateCullingPass = DC
            }
          },
          metadata: PC
        }, TD, dD), (0, oC.g)(null, null, eC, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "_fogEnabled" in CC,
            get: CC => CC._fogEnabled,
            set: (CC, DC) => {
              CC._fogEnabled = DC
            }
          },
          metadata: PC
        }, MD, ID), (0, oC.g)(null, null, qC, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: CC => "pointSize" in CC,
            get: CC => CC.pointSize,
            set: (CC, DC) => {
              CC.pointSize = DC
            }
          },
          metadata: PC
        }, eD, qD), (0, oC.g)(null, null, tC, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: CC => "zOffset" in CC,
            get: CC => CC.zOffset,
            set: (CC, DC) => {
              CC.zOffset = DC
            }
          },
          metadata: PC
        }, tD, FD), (0, oC.g)(null, null, FC, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: CC => "zOffsetUnits" in CC,
            get: CC => CC.zOffsetUnits,
            set: (CC, DC) => {
              CC.zOffsetUnits = DC
            }
          },
          metadata: PC
        }, JD, OD), (0, oC.g)(null, null, HC, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: CC => "_isVertexOutputInvariant" in CC,
            get: CC => CC._isVertexOutputInvariant,
            set: (CC, DC) => {
              CC._isVertexOutputInvariant = DC
            }
          },
          metadata: PC
        }, VD, HD), PC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: PC
        })
      })(), CC.TriangleFillMode = 0, CC.WireFrameFillMode = 1, CC.PointFillMode = 2, CC.PointListDrawMode = 3, CC.LineListDrawMode = 4, CC.LineLoopDrawMode = 5, CC.LineStripDrawMode = 6, CC.TriangleStripDrawMode = 7, CC.TriangleFanDrawMode = 8, CC.ClockWiseSideOrientation = 0, CC.CounterClockWiseSideOrientation = 1, CC.ImageProcessingDirtyFlag = 64, CC.TextureDirtyFlag = 1, CC.LightDirtyFlag = 2, CC.FresnelDirtyFlag = 4, CC.AttributesDirtyFlag = 8, CC.MiscDirtyFlag = 16, CC.PrePassDirtyFlag = 32, CC.AllDirtyFlag = 127, CC.MATERIAL_OPAQUE = 0, CC.MATERIAL_ALPHATEST = 1, CC.MATERIAL_ALPHABLEND = 2, CC.MATERIAL_ALPHATESTANDBLEND = 3, CC.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, CC.MATERIAL_NORMALBLENDMETHOD_RNM = 1, CC.LIGHTFALLOFF_PHYSICAL = 0, CC.LIGHTFALLOFF_GLTF = 1, CC.LIGHTFALLOFF_STANDARD = 2, CC.OnEventObservable = new AC.c, CC.ForceVertexOutputInvariant = !1, CC._AllDirtyCallBack = CC => CC.markAllAsDirty(), CC._ImageProcessingDirtyCallBack = CC => CC.markAsImageProcessingDirty(), CC._TextureDirtyCallBack = CC => CC.markAsTexturesDirty(), CC._FresnelDirtyCallBack = CC => CC.markAsFresnelDirty(), CC._MiscDirtyCallBack = CC => CC.markAsMiscDirty(), CC._PrePassDirtyCallBack = CC => CC.markAsPrePassDirty(), CC._LightsDirtyCallBack = CC => CC.markAsLightDirty(), CC._AttributeDirtyCallBack = CC => CC.markAsAttributesDirty(), CC._FresnelAndMiscDirtyCallBack = DC => {
        CC._FresnelDirtyCallBack(DC), CC._MiscDirtyCallBack(DC)
      }, CC._TextureAndMiscDirtyCallBack = DC => {
        CC._TextureDirtyCallBack(DC), CC._MiscDirtyCallBack(DC)
      }, CC._DirtyCallbackArray = [], CC._RunDirtyCallBacks = DC => {
        for (const lC of CC._DirtyCallbackArray) lC(DC)
      }, CC
    })();
    Object.getOwnPropertyDescriptor(XC.prototype, "pluginManager") || Object.defineProperty(XC.prototype, "pluginManager", (0, iC.h)("Material", "pluginManager"))
  },
  42888: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC
    });
    var oC = lC(42421);
    class aC {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(CC) {
        this._DiffuseTextureEnabled !== CC && (this._DiffuseTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(CC) {
        this._BaseWeightTextureEnabled !== CC && (this._BaseWeightTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(CC) {
        this._BaseDiffuseRoughnessTextureEnabled !== CC && (this._BaseDiffuseRoughnessTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(CC) {
        this._DetailTextureEnabled !== CC && (this._DetailTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(CC) {
        this._DecalMapEnabled !== CC && (this._DecalMapEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(CC) {
        this._AmbientTextureEnabled !== CC && (this._AmbientTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(CC) {
        this._OpacityTextureEnabled !== CC && (this._OpacityTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(CC) {
        this._ReflectionTextureEnabled !== CC && (this._ReflectionTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(CC) {
        this._EmissiveTextureEnabled !== CC && (this._EmissiveTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(CC) {
        this._SpecularTextureEnabled !== CC && (this._SpecularTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(CC) {
        this._BumpTextureEnabled !== CC && (this._BumpTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(CC) {
        this._LightmapTextureEnabled !== CC && (this._LightmapTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(CC) {
        this._RefractionTextureEnabled !== CC && (this._RefractionTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(CC) {
        this._ColorGradingTextureEnabled !== CC && (this._ColorGradingTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(CC) {
        this._FresnelEnabled !== CC && (this._FresnelEnabled = CC, oC.c.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(CC) {
        this._ClearCoatTextureEnabled !== CC && (this._ClearCoatTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(CC) {
        this._ClearCoatBumpTextureEnabled !== CC && (this._ClearCoatBumpTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(CC) {
        this._ClearCoatTintTextureEnabled !== CC && (this._ClearCoatTintTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(CC) {
        this._SheenTextureEnabled !== CC && (this._SheenTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(CC) {
        this._AnisotropicTextureEnabled !== CC && (this._AnisotropicTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(CC) {
        this._ThicknessTextureEnabled !== CC && (this._ThicknessTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(CC) {
        this._RefractionIntensityTextureEnabled !== CC && (this._RefractionIntensityTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(CC) {
        this._TranslucencyIntensityTextureEnabled !== CC && (this._TranslucencyIntensityTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(CC) {
        this._TranslucencyColorTextureEnabled !== CC && (this._TranslucencyColorTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(CC) {
        this._IridescenceTextureEnabled !== CC && (this._IridescenceTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
      }
    }
    aC._DiffuseTextureEnabled = !0, aC._BaseWeightTextureEnabled = !0, aC._BaseDiffuseRoughnessTextureEnabled = !0, aC._DetailTextureEnabled = !0, aC._DecalMapEnabled = !0, aC._AmbientTextureEnabled = !0, aC._OpacityTextureEnabled = !0, aC._ReflectionTextureEnabled = !0, aC._EmissiveTextureEnabled = !0, aC._SpecularTextureEnabled = !0, aC._BumpTextureEnabled = !0, aC._LightmapTextureEnabled = !0, aC._RefractionTextureEnabled = !0, aC._ColorGradingTextureEnabled = !0, aC._FresnelEnabled = !0, aC._ClearCoatTextureEnabled = !0, aC._ClearCoatBumpTextureEnabled = !0, aC._ClearCoatTintTextureEnabled = !0, aC._SheenTextureEnabled = !0, aC._AnisotropicTextureEnabled = !0, aC._ThicknessTextureEnabled = !0, aC._RefractionIntensityTextureEnabled = !0, aC._TranslucencyIntensityTextureEnabled = !0, aC._TranslucencyColorTextureEnabled = !0, aC._IridescenceTextureEnabled = !0
  },
  42873: (CC, DC, lC) => {
    lC.d(DC, {
      C: () => EC,
      D: () => ZC,
      G: () => xC,
      K: () => BC,
      O: () => sC,
      Q: () => kC,
      S: () => hC,
      W: () => OC,
      Y: () => eC,
      _: () => MC,
      b: () => TC,
      cb: () => dC,
      f: () => nC,
      fb: () => RC,
      gb: () => UC,
      i: () => cC,
      ib: () => VC,
      l: () => iC,
      lb: () => HC,
      ob: () => WC,
      p: () => XC,
      qb: () => gC,
      r: () => SC,
      rb: () => fC,
      tb: () => GC,
      u: () => LC,
      v: () => rC,
      vb: () => QC,
      z: () => yC
    });
    var oC = lC(40814),
      aC = lC(39165),
      PC = lC(42744),
      AC = lC(42880),
      KC = lC(42888);

    function LC(CC, DC, lC) {
      if (!CC || CC.LOGARITHMICDEPTH || CC.indexOf && CC.indexOf("LOGARITHMICDEPTH") >= 0) {
        const CC = lC.activeCamera;
        1 === CC.mode && oC.c.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), DC.setFloat("logarithmicDepthConstant", 2 / (Math.log(CC.maxZ + 1) / Math.LN2))
      }
    }
    const vC = {
        r: 0,
        g: 0,
        b: 0
      },
      bC = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function cC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      lC && CC.fogEnabled && (!DC || DC.applyFog) && 0 !== CC.fogMode && (lC.setFloat4("vFogInfos", CC.fogMode, CC.fogStart, CC.fogEnd, CC.fogDensity), oC ? (CC.fogColor.toLinearSpaceToRef(vC, CC.eQ().useExactSrgbConversions), lC.setColor3("vFogColor", vC)) : lC.setColor3("vFogColor", CC.fogColor))
    }

    function hC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
      const cC = CC.numMaxInfluencers || CC.numInfluencers;
      return cC <= 0 ? 0 : (DC.push("#define MORPHTARGETS"), CC.hasPositions && DC.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), CC.hasNormals && DC.push("#define MORPHTARGETTEXTURE_HASNORMALS"), CC.hasTangents && DC.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), CC.hasUVs && DC.push("#define MORPHTARGETTEXTURE_HASUVS"), CC.hasUV2s && DC.push("#define MORPHTARGETTEXTURE_HASUV2S"), CC.hasColors && DC.push("#define MORPHTARGETTEXTURE_HASCOLORS"), CC.supportsPositions && aC && DC.push("#define MORPHTARGETS_POSITION"), CC.supportsNormals && PC && DC.push("#define MORPHTARGETS_NORMAL"), CC.supportsTangents && AC && DC.push("#define MORPHTARGETS_TANGENT"), CC.supportsUVs && KC && DC.push("#define MORPHTARGETS_UV"), CC.supportsUV2s && LC && DC.push("#define MORPHTARGETS_UV2"), CC.supportsColors && vC && DC.push("#define MORPHTARGETS_COLOR"), DC.push("#define NUM_MORPH_INFLUENCERS " + cC), CC.isUsingTextureForTargets && DC.push("#define MORPHTARGETS_TEXTURE"), bC.NUM_MORPH_INFLUENCERS = cC, bC.NORMAL = PC, bC.TANGENT = AC, bC.UV = KC, bC.UV2 = LC, bC.COLOR = vC, kC(lC, oC, bC, aC), cC)
    }

    function kC(CC, DC, lC) {
      let PC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const AC = lC.NUM_MORPH_INFLUENCERS;
      if (AC > 0 && aC.b.LastCreatedEngine) {
        const KC = aC.b.LastCreatedEngine.getCaps().maxVertexAttribs,
          LC = DC.morphTargetManager;
        if (LC?.isUsingTextureForTargets) return;
        const vC = LC && LC.supportsPositions && PC,
          bC = LC && LC.supportsNormals && lC.NORMAL,
          cC = LC && LC.supportsTangents && lC.TANGENT,
          hC = LC && LC.supportsUVs && lC.UV1,
          kC = LC && LC.supportsUV2s && lC.UV2,
          QC = LC && LC.supportsColors && lC.VERTEXCOLOR;
        for (let lC = 0; lC < AC; lC++) vC && CC.push("position" + lC), bC && CC.push("normal" + lC), cC && CC.push("tangent" + lC), hC && CC.push("uv_" + lC), kC && CC.push("uv2_" + lC), QC && CC.push("color" + lC), CC.length > KC && oC.c.Error("Cannot add more vertex attributes for mesh " + DC.name)
      }
    }

    function QC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      CC.push("world0"), CC.push("world1"), CC.push("world2"), CC.push("world3"), DC && (CC.push("previousWorld0"), CC.push("previousWorld1"), CC.push("previousWorld2"), CC.push("previousWorld3"))
    }

    function rC(CC, DC) {
      const lC = CC.morphTargetManager;
      CC && lC && DC.setFloatArray("morphTargetInfluences", lC.influences)
    }

    function yC(CC, DC) {
      DC.bindToEffect(CC, "Scene")
    }

    function iC(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        LC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        vC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        bC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        cC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        hC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (CC.texturesEnabled && aC && KC.d.ReflectionTextureEnabled) {
        if (lC.QDC("reflectionMatrix", aC.getReflectionTextureMatrix()), lC.updateFloat2("vReflectionInfos", aC.level * CC.iblIntensity, hC), LC && aC.boundingBoxSize) {
          const CC = aC;
          lC.updateVector3("vReflectionPosition", CC.boundingBoxPosition), lC.updateVector3("vReflectionSize", CC.boundingBoxSize)
        }
        if (PC) {
          const CC = aC.getSize().width;
          lC.updateFloat2("vReflectionFilteringInfo", CC, Math.log2(CC))
        }
        if (bC && !DC.USEIRRADIANCEMAP) {
          const CC = aC.sphericalPolynomial;
          if (DC.USESPHERICALFROMREFLECTIONMAP && CC)
            if (DC.SPHERICAL_HARMONICS) {
              const DC = CC.preScaledHarmonics;
              lC.updateVector3("vSphericalL00", DC.l00), lC.updateVector3("vSphericalL1_1", DC.l1_1), lC.updateVector3("vSphericalL10", DC.l10), lC.updateVector3("vSphericalL11", DC.l11), lC.updateVector3("vSphericalL2_2", DC.l2_2), lC.updateVector3("vSphericalL2_1", DC.l2_1), lC.updateVector3("vSphericalL20", DC.l20), lC.updateVector3("vSphericalL21", DC.l21), lC.updateVector3("vSphericalL22", DC.l22)
            } else lC.updateFloat3("vSphericalX", CC.x.x, CC.x.y, CC.x.z), lC.updateFloat3("vSphericalY", CC.y.x, CC.y.y, CC.y.z), lC.updateFloat3("vSphericalZ", CC.z.x, CC.z.y, CC.z.z), lC.updateFloat3("vSphericalXX_ZZ", CC.xx.x - CC.zz.x, CC.xx.y - CC.zz.y, CC.xx.z - CC.zz.z), lC.updateFloat3("vSphericalYY_ZZ", CC.yy.x - CC.zz.x, CC.yy.y - CC.zz.y, CC.yy.z - CC.zz.z), lC.updateFloat3("vSphericalZZ", CC.zz.x, CC.zz.y, CC.zz.z), lC.updateFloat3("vSphericalXY", CC.xy.x, CC.xy.y, CC.xy.z), lC.updateFloat3("vSphericalYZ", CC.yz.x, CC.yz.y, CC.yz.z), lC.updateFloat3("vSphericalZX", CC.zx.x, CC.zx.y, CC.zx.z)
        } else vC && DC.USEIRRADIANCEMAP && DC.USE_IRRADIANCE_DOMINANT_DIRECTION && aC.irradianceTexture && lC.updateVector3("vReflectionDominantDirection", aC.irradianceTexture._dominantDirection);
        AC && lC.updateFloat3("vReflectionMicrosurfaceInfos", aC.getSize().width, aC.lodGenerationScale, aC.lodGenerationOffset)
      }
      cC && lC.updateColor3("vReflectionColor", oC)
    }

    function XC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (oC && KC.d.ReflectionTextureEnabled) {
        DC.LODBASEDMICROSFURACE ? lC.setTexture("reflectionSampler", oC) : (lC.setTexture("reflectionSampler", oC._lodTextureMid || oC), lC.setTexture("reflectionSamplerLow", oC._lodTextureLow || oC), lC.setTexture("reflectionSamplerHigh", oC._lodTextureHigh || oC)), DC.USEIRRADIANCEMAP && lC.setTexture("irradianceSampler", oC.irradianceTexture);
        const PC = CC.iblCdfGenerator;
        aC && PC && lC.setTexture("icdfSampler", PC.getIcdfTexture())
      }
    }

    function RC(CC, DC, lC) {
      DC._needUVs = !0, DC[lC] = !0, CC.optimizeUVAllocation && CC.getTextureMatrix().isIdentityAs3x2() ? (DC[lC + "DIRECTUV"] = CC.coordinatesIndex + 1, DC["MAINUV" + (CC.coordinatesIndex + 1)] = !0) : DC[lC + "DIRECTUV"] = 0
    }

    function EC(CC, DC, lC) {
      const oC = CC.getTextureMatrix();
      DC.QDC(lC + "Matrix", oC)
    }

    function xC(CC, DC, lC) {
      lC.BAKED_VERTEX_ANIMATION_TEXTURE && lC.INSTANCES && CC.push("bakedVertexAnimationSettingsInstanced")
    }

    function nC(CC, DC, lC) {
      var oC;
      if (DC && CC && (CC.computeBonesUsingShaders && DC._bonesComputationForcedToCPU && (CC.computeBonesUsingShaders = !1), CC.useBones && CC.computeBonesUsingShaders && CC.skeleton)) {
        const aC = CC.skeleton;
        if (aC.isUsingTextureForMatrices && DC.getUniformIndex("boneTextureInfo") > -1) {
          const lC = aC.getTransformMatrixTexture(CC);
          DC.setTexture("boneSampler", lC), DC.setFloat2("boneTextureInfo", aC._textureWidth, aC._textureHeight)
        } else {
          const PC = aC.getTransformMatrices(CC);
          PC && (DC.setMatrices("mBones", PC), lC && CC.YV().prePassRenderer && CC.YV().prePassRenderer.getIndex(2) && (lC.previousBones[CC.uniqueId] || (lC.previousBones[CC.uniqueId] = PC.slice()), DC.setMatrices("mPreviousBones", lC.previousBones[CC.uniqueId]), oC = PC, lC.previousBones[CC.uniqueId].set(oC)))
        }
      }
    }

    function wC(CC, DC, lC, oC, aC) {
      let PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      CC._bindLight(DC, lC, oC, aC, PC)
    }
    const uC = 4,
      jC = new WeakMap;

    function SC(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const PC = Math.min(DC.lightSources.length, aC);
      for (let AC = 0; AC < PC; AC++) {
        wC(DC.lightSources[AC], AC, CC, lC, "boolean" === typeof oC ? oC : oC.SPECULARTERM, DC.receiveShadows)
      }
    }

    function BC(CC, DC, lC, oC) {
      lC.NUM_BONE_INFLUENCERS > 0 && (oC.addCPUSkinningFallback(0, DC), CC.push("matricesIndices"), CC.push("matricesWeights"), lC.NUM_BONE_INFLUENCERS > 4 && (CC.push("matricesIndicesExtra"), CC.push("matricesWeightsExtra")))
    }

    function sC(CC, DC) {
      (DC.INSTANCES || DC.THIN_INSTANCES) && QC(CC, !!DC.PREPASS_VELOCITY), DC.INSTANCESCOLOR && CC.push("instanceColor")
    }

    function ZC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aC = 0;
      for (let PC = 0; PC < lC && CC["LIGHT" + PC]; PC++) PC > 0 && (aC = oC + PC, DC.addFallback(aC, "LIGHT" + PC)), CC.SHADOWS || (CC["SHADOW" + PC] && DC.addFallback(oC, "SHADOW" + PC), CC["SHADOWPCF" + PC] && DC.addFallback(oC, "SHADOWPCF" + PC), CC["SHADOWPCSS" + PC] && DC.addFallback(oC, "SHADOWPCSS" + PC), CC["SHADOWPOISSON" + PC] && DC.addFallback(oC, "SHADOWPOISSON" + PC), CC["SHADOWESM" + PC] && DC.addFallback(oC, "SHADOWESM" + PC), CC["SHADOWCLOSEESM" + PC] && DC.addFallback(oC, "SHADOWCLOSEESM" + PC));
      return aC
    }

    function UC(CC, DC, lC, oC, aC, PC, AC) {
      let KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        vC = arguments.length > 9 ? arguments[9] : void 0,
        bC = arguments.length > 10 ? arguments[10] : void 0;
      if (AC._areMiscDirty) {
        AC.LOGARITHMICDEPTH = lC, AC.POINTSIZE = oC, AC.FOG = aC && function(CC, DC) {
          return DC.fogEnabled && CC.applyFog && 0 !== DC.fogMode
        }(CC, DC), AC.NONUNIFORMSCALING = CC.nonUniformScaling, AC.ALPHATEST = PC, AC.DECAL_AFTER_DETAIL = KC, AC.USE_VERTEX_PULLING = LC, AC.RIGHT_HANDED = DC.useRightHandedSystem;
        const cC = LC ? vC?.geometry?.getIndexBuffer() : null,
          hC = !!vC && vC.isUnIndexed;
        AC.VERTEX_PULLING_USE_INDEX_BUFFER = !!cC && !hC, AC.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!cC || hC) && cC.is32Bits, AC.VERTEXOUTPUT_INVARIANT = !!bC
      }
    }

    function TC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!CC.lightsEnabled || oC) return !0;
      const aC = DC.lightSources,
        PC = Math.min(aC.length, lC);
      for (let AC = 0; AC < PC; AC++)
        if (!aC[AC].areLightTexturesReady()) return !1;
      return !0
    }

    function dC(CC, DC, lC, aC) {
      let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!lC._areLightsDirty) return lC._needNormals;
      const KC = PC;
      PC = function(CC, DC) {
        const lC = CC.eQ().getCaps().maxUniformBuffersPerShaderStage;
        if (null == lC) return DC;
        const oC = Math.max(lC - uC, 1);
        return Math.min(DC, oC)
      }(CC, PC);
      let LC = 0;
      const vC = {
        needNormals: lC._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (CC.lightsEnabled && !AC) {
        DC.lightSources.length > PC && PC < KC && function(CC, DC, lC, aC) {
          let PC = jC.get(CC);
          PC || (PC = new Set, jC.set(CC, PC)), PC.has(aC) || (PC.add(aC), oC.c.Warn(`maxSimultaneousLights is ${DC} but this engine supports at most ${lC} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${aC} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${aC+uC} uniform buffers, over the device limit of ${CC.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${lC}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${lC} or less to silence this warning.`))
        }(CC.eQ(), KC, PC, Math.min(DC.lightSources.length, KC));
        for (const oC of DC.lightSources)
          if (IC(CC, DC, oC, LC, lC, aC, vC), LC++, LC === PC) break
      }
      lC.SPECULARTERM = vC.specularEnabled, lC.SHADOWS = vC.shadowEnabled;
      const bC = Math.max(PC, lC.MAXLIGHTCOUNT || 0);
      for (let oC = LC; oC < bC; oC++) void 0 !== lC["LIGHT" + oC] && (lC["LIGHT" + oC] = !1, lC["HEMILIGHT" + oC] = !1, lC["POINTLIGHT" + oC] = !1, lC["DIRLIGHT" + oC] = !1, lC["SPOTLIGHT" + oC] = !1, lC["AREALIGHT" + oC] = !1, lC["CLUSTLIGHT" + oC] = !1, lC["SHADOW" + oC] = !1, lC["SHADOWCSM" + oC] = !1, lC["SHADOWCSMDEBUG" + oC] = !1, lC["SHADOWCSMNUM_CASCADES" + oC] = !1, lC["SHADOWCSMUSESHADOWMAXZ" + oC] = !1, lC["SHADOWCSMNOBLEND" + oC] = !1, lC["SHADOWCSM_RIGHTHANDED" + oC] = !1, lC["SHADOWPCF" + oC] = !1, lC["SHADOWPCSS" + oC] = !1, lC["SHADOWPOISSON" + oC] = !1, lC["SHADOWESM" + oC] = !1, lC["SHADOWCLOSEESM" + oC] = !1, lC["SHADOWCUBE" + oC] = !1, lC["SHADOWLOWQUALITY" + oC] = !1, lC["SHADOWMEDIUMQUALITY" + oC] = !1);
      lC.LIGHTCOUNT = LC, lC.MAXLIGHTCOUNT = PC;
      const cC = CC.eQ().getCaps();
      return void 0 === lC.SHADOWFLOAT && (vC.needRebuild = !0), lC.SHADOWFLOAT = vC.shadowEnabled && (cC.textureFloatRender && cC.textureFloatLinearFiltering || cC.textureHalfFloatRender && cC.textureHalfFloatLinearFiltering), lC.LIGHTMAPEXCLUDED = vC.lightmapMode, vC.needRebuild && lC.rebuild(), vC.needNormals
    }

    function MC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (DC && KC.d.ReflectionTextureEnabled) {
        if (!DC.isReadyOrNotBlocking()) return !1;
        lC._needNormals = !0, lC.REFLECTION = !0, lC.GAMMAREFLECTION = DC.gammaSpace, lC.RGBDREFLECTION = DC.isRGBD, lC.LODINREFLECTIONALPHA = DC.lodLevelInAlpha, lC.LINEARSPECULARREFLECTION = DC.linearSpecularLOD, lC.USEIRRADIANCEMAP = !1, lC.LODBASEDMICROSFURACE = CC.eQ().getCaps().textureLOD;
        const AC = CC.eQ();
        switch (oC && aC > 0 ? (lC.NUM_SAMPLES = "" + aC, AC._features.needTypeSuffixInShaderConstants && (lC.NUM_SAMPLES = lC.NUM_SAMPLES + "u"), lC.REALTIME_FILTERING = !0, CC.iblCdfGenerator && (lC.IBL_CDF_FILTERING = !0)) : lC.REALTIME_FILTERING = !1, lC.INVERTCUBICMAP = 6 === DC.coordinatesMode, lC.REFLECTIONMAP_3D = DC.isCube, lC.REFLECTIONMAP_OPPOSITEZ = lC.REFLECTIONMAP_3D && CC.useRightHandedSystem ? !DC.invertZ : DC.invertZ, lC.REFLECTIONMAP_CUBIC = !1, lC.REFLECTIONMAP_EXPLICIT = !1, lC.REFLECTIONMAP_PLANAR = !1, lC.REFLECTIONMAP_PROJECTION = !1, lC.REFLECTIONMAP_SKYBOX = !1, lC.REFLECTIONMAP_SPHERICAL = !1, lC.REFLECTIONMAP_EQUIRECTANGULAR = !1, lC.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, lC.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, DC.coordinatesMode) {
          case 0:
            lC.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            lC.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            lC.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            lC.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            lC.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            lC.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            lC.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            lC.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            lC.REFLECTIONMAP_CUBIC = !0, lC.USE_LOCAL_REFLECTIONMAP_CUBIC = !!DC.boundingBoxSize
        }
        5 !== DC.coordinatesMode && (DC.irradianceTexture ? (lC.USEIRRADIANCEMAP = !0, lC.USESPHERICALFROMREFLECTIONMAP = !1, lC.USESPHERICALINVERTEX = !1, DC.irradianceTexture._dominantDirection ? lC.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : lC.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : DC.isCube && (lC.USESPHERICALFROMREFLECTIONMAP = !0, lC.USEIRRADIANCEMAP = !1, lC.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, lC.USESPHERICALINVERTEX = PC))
      } else lC.REFLECTION = !1, lC.REFLECTIONMAP_3D = !1, lC.REFLECTIONMAP_SPHERICAL = !1, lC.REFLECTIONMAP_PLANAR = !1, lC.REFLECTIONMAP_CUBIC = !1, lC.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, lC.REFLECTIONMAP_PROJECTION = !1, lC.REFLECTIONMAP_SKYBOX = !1, lC.REFLECTIONMAP_EXPLICIT = !1, lC.REFLECTIONMAP_EQUIRECTANGULAR = !1, lC.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, lC.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, lC.INVERTCUBICMAP = !1, lC.USESPHERICALFROMREFLECTIONMAP = !1, lC.USEIRRADIANCEMAP = !1, lC.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, lC.USESPHERICALINVERTEX = !1, lC.REFLECTIONMAP_OPPOSITEZ = !1, lC.LODINREFLECTIONALPHA = !1, lC.GAMMAREFLECTION = !1, lC.RGBDREFLECTION = !1, lC.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function IC(CC, DC, lC, oC, aC, AC, KC) {
      switch (KC.needNormals = !0, void 0 === aC["LIGHT" + oC] && (KC.needRebuild = !0), aC["LIGHT" + oC] = !0, aC["SPOTLIGHT" + oC] = !1, aC["HEMILIGHT" + oC] = !1, aC["POINTLIGHT" + oC] = !1, aC["DIRLIGHT" + oC] = !1, aC["AREALIGHT" + oC] = !1, aC["CLUSTLIGHT" + oC] = !1, lC.prepareLightSpecificDefines(aC, oC), aC["LIGHT_FALLOFF_PHYSICAL" + oC] = !1, aC["LIGHT_FALLOFF_GLTF" + oC] = !1, aC["LIGHT_FALLOFF_STANDARD" + oC] = !1, lC.falloffType) {
        case PC.e.FALLOFF_GLTF:
          aC["LIGHT_FALLOFF_GLTF" + oC] = !0;
          break;
        case PC.e.FALLOFF_PHYSICAL:
          aC["LIGHT_FALLOFF_PHYSICAL" + oC] = !0;
          break;
        case PC.e.FALLOFF_STANDARD:
          aC["LIGHT_FALLOFF_STANDARD" + oC] = !0
      }
      if (AC && !lC.specular.equalsFloats(0, 0, 0) && (KC.specularEnabled = !0), aC["SHADOW" + oC] = !1, aC["SHADOWCSM" + oC] = !1, aC["SHADOWCSMDEBUG" + oC] = !1, aC["SHADOWCSMNUM_CASCADES" + oC] = !1, aC["SHADOWCSMUSESHADOWMAXZ" + oC] = !1, aC["SHADOWCSMNOBLEND" + oC] = !1, aC["SHADOWCSM_RIGHTHANDED" + oC] = !1, aC["SHADOWPCF" + oC] = !1, aC["SHADOWPCSS" + oC] = !1, aC["SHADOWPOISSON" + oC] = !1, aC["SHADOWESM" + oC] = !1, aC["SHADOWCLOSEESM" + oC] = !1, aC["SHADOWCUBE" + oC] = !1, aC["SHADOWLOWQUALITY" + oC] = !1, aC["SHADOWMEDIUMQUALITY" + oC] = !1, DC && DC.receiveShadows && CC.shadowsEnabled && lC.shadowEnabled) {
        const DC = lC.getShadowGenerator(CC.activeCamera) ?? lC.getShadowGenerator();
        if (DC) {
          const CC = DC.getShadowMap();
          CC && CC.renderList && CC.renderList.length > 0 && (KC.shadowEnabled = !0, DC.prepareDefines(aC, oC))
        }
      }
      lC.lightmapMode != PC.e.LIGHTMAP_DEFAULT ? (KC.lightmapMode = !0, aC["LIGHTMAPEXCLUDED" + oC] = !0, aC["LIGHTMAPNOSPECULAR" + oC] = lC.lightmapMode == PC.e.LIGHTMAP_SHADOWSONLY) : (aC["LIGHTMAPEXCLUDED" + oC] = !1, aC["LIGHTMAPNOSPECULAR" + oC] = !1)
    }

    function eC(CC, DC, lC, oC, aC) {
      let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        LC = function(CC, DC) {
          let lC = !1;
          if (CC.activeCamera) {
            const oC = DC.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              aC = DC.CAMERA_PERSPECTIVE ? 1 : 0,
              PC = 1 === CC.activeCamera.mode ? 1 : 0,
              AC = 0 === CC.activeCamera.mode ? 1 : 0;
            (oC ^ PC || aC ^ AC) && (DC.CAMERA_ORTHOGRAPHIC = 1 === PC, DC.CAMERA_PERSPECTIVE = 1 === AC, lC = !0)
          }
          return lC
        }(CC, oC);
      !1 !== PC && (LC = (0, AC.d)(lC, CC, oC)), oC.DEPTHPREPASS !== !DC.getColorWrite() && (oC.DEPTHPREPASS = !oC.DEPTHPREPASS, LC = !0), oC.INSTANCES !== aC && (oC.INSTANCES = aC, LC = !0), oC.THIN_INSTANCES !== KC && (oC.THIN_INSTANCES = KC, LC = !0), LC && oC.markAsUnprocessed()
    }
    const qC = 40,
      tC = 64,
      FC = new WeakMap,
      JC = new WeakSet;

    function OC(CC, DC, lC, aC) {
      let PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        AC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        KC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!DC._areAttributesDirty && DC._needNormals === DC._normals && DC._needUVs === DC._uvs) return !1;
      DC._normals = DC._needNormals, DC._uvs = DC._needUVs, DC.NORMAL = DC._needNormals && CC.isVerticesDataPresent("normal"), DC._needNormals && CC.isVerticesDataPresent("tangent") && (DC.TANGENT = !0);
      for (let oC = 1; oC <= 6; ++oC) DC["UV" + oC] = !!DC._needUVs && CC.isVerticesDataPresent(`uv${1===oC?"":oC}`);
      if (lC) {
        const lC = CC.useVertexColors && CC.isVerticesDataPresent("color");
        DC.VERTEXCOLOR = lC, DC.VERTEXALPHA = CC.hasVertexAlpha && lC && AC
      }
      return CC.isVerticesDataPresent("instanceColor") && (CC.ELC || CC.hasThinInstances) && (DC.INSTANCESCOLOR = !0), aC && function(CC, DC) {
        if (CC.useBones && CC.computeBonesUsingShaders && CC.skeleton) {
          DC.NUM_BONE_INFLUENCERS = CC.numBoneInfluencers;
          const lC = void 0 !== DC.BONETEXTURE;
          if (CC.skeleton.isUsingTextureForMatrices && lC) DC.BONETEXTURE = !0;
          else {
            DC.BonesPerMesh = CC.skeleton.bones.length + 1, DC.BONETEXTURE = !lC && void 0;
            const aC = CC.YV(),
              PC = aC.prePassRenderer;
            if (PC && PC.enabled) {
              const lC = -1 === PC.excludedSkinnedMesh.indexOf(CC);
              DC.BONES_VELOCITY_ENABLED = lC
            }
            const AC = !0 === DC.MULTIVIEW,
              KC = 2 * DC.BonesPerMesh + (AC ? 1 : 0);
            if (FC.get(CC.skeleton) !== KC) {
              FC.set(CC.skeleton, KC);
              const lC = aC.eQ().getCaps().maxVertexUniformVectors;
              if (lC && !JC.has(CC.skeleton)) {
                const aC = 4 * DC.BonesPerMesh,
                  PC = AC ? tC : qC,
                  KC = Math.max(lC - PC, 0);
                (aC > KC || AC && 3 * aC > lC) && (JC.add(CC.skeleton), oC.c.Warn(`Skeleton "${CC.skeleton.name}": ${CC.skeleton.bones.length} bones stored as vertex uniforms use ${aC} of ~${KC} usable uniform vectors${AC?" (multiview)":""} on a device reporting ${lC}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else DC.NUM_BONE_INFLUENCERS = 0, DC.BonesPerMesh = 0, void 0 !== DC.BONETEXTURE && (DC.BONETEXTURE = !1)
      }(CC, DC), PC && function(CC, DC) {
        const lC = CC.morphTargetManager;
        lC ? (DC.MORPHTARGETS_UV = lC.supportsUVs && DC.UV1, DC.MORPHTARGETS_UV2 = lC.supportsUV2s && DC.UV2, DC.MORPHTARGETS_TANGENT = lC.supportsTangents && DC.TANGENT, DC.MORPHTARGETS_NORMAL = lC.supportsNormals && DC.NORMAL, DC.MORPHTARGETS_POSITION = lC.supportsPositions, DC.MORPHTARGETS_COLOR = lC.supportsColors, DC.MORPHTARGETTEXTURE_HASUVS = lC.hasUVs, DC.MORPHTARGETTEXTURE_HASUV2S = lC.hasUV2s, DC.MORPHTARGETTEXTURE_HASTANGENTS = lC.hasTangents, DC.MORPHTARGETTEXTURE_HASNORMALS = lC.hasNormals, DC.MORPHTARGETTEXTURE_HASPOSITIONS = lC.hasPositions, DC.MORPHTARGETTEXTURE_HASCOLORS = lC.hasColors, DC.NUM_MORPH_INFLUENCERS = lC.numMaxInfluencers || lC.numInfluencers, DC.MORPHTARGETS = DC.NUM_MORPH_INFLUENCERS > 0, DC.MORPHTARGETS_TEXTURE = lC.isUsingTextureForTargets) : (DC.MORPHTARGETS_UV = !1, DC.MORPHTARGETS_UV2 = !1, DC.MORPHTARGETS_TANGENT = !1, DC.MORPHTARGETS_NORMAL = !1, DC.MORPHTARGETS_POSITION = !1, DC.MORPHTARGETS_COLOR = !1, DC.MORPHTARGETTEXTURE_HASUVS = !1, DC.MORPHTARGETTEXTURE_HASUV2S = !1, DC.MORPHTARGETTEXTURE_HASTANGENTS = !1, DC.MORPHTARGETTEXTURE_HASNORMALS = !1, DC.MORPHTARGETTEXTURE_HASPOSITIONS = !1, DC.MORPHTARGETTEXTURE_HAS_COLORS = !1, DC.MORPHTARGETS = !1, DC.NUM_MORPH_INFLUENCERS = 0)
      }(CC, DC), KC && function(CC, DC) {
        const lC = CC.bakedVertexAnimationManager;
        DC.BAKED_VERTEX_ANIMATION_TEXTURE = !(!lC || !lC.isEnabled)
      }(CC, DC), !0
    }

    function VC(CC, DC) {
      if (CC.activeCamera) {
        const lC = DC.MULTIVIEW;
        DC.MULTIVIEW = null !== CC.activeCamera.outputRenderTarget && CC.activeCamera.outputRenderTarget.getViewCount() > 1, DC.MULTIVIEW != lC && DC.markAsUnprocessed()
      }
    }

    function HC(CC, DC, lC) {
      const oC = DC.ORDER_INDEPENDENT_TRANSPARENCY,
        aC = DC.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      DC.ORDER_INDEPENDENT_TRANSPARENCY = CC.useOrderIndependentTransparency && lC, DC.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !CC.eQ().getCaps().textureFloatLinearFiltering, oC === DC.ORDER_INDEPENDENT_TRANSPARENCY && aC === DC.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || DC.markAsUnprocessed()
    }

    function WC(CC, DC, lC) {
      const oC = DC.PREPASS;
      if (!DC._arePrePassDirty) return;
      const aC = [{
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
      if (CC.prePassRenderer && CC.prePassRenderer.enabled && lC) {
        DC.PREPASS = !0, DC.SCENE_MRT_COUNT = CC.prePassRenderer.mrtCount, DC.PREPASS_NORMAL_WORLDSPACE = CC.prePassRenderer.generateNormalsInWorldSpace, DC.PREPASS_COLOR = !0, DC.PREPASS_COLOR_INDEX = 0;
        for (let lC = 0; lC < aC.length; lC++) {
          const oC = CC.prePassRenderer.getIndex(aC[lC].type); - 1 !== oC ? (DC[aC[lC].define] = !0, DC[aC[lC].index] = oC) : DC[aC[lC].define] = !1
        }
      } else {
        DC.PREPASS = !1;
        for (let CC = 0; CC < aC.length; CC++) DC[aC[CC].define] = !1
      }
      DC.PREPASS != oC && (DC.markAsUnprocessed(), DC.markAsImageProcessingDirty())
    }

    function mC(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        vC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      aC && aC.push("Light" + CC), PC || (DC.push("vLightData" + CC, "vLightDiffuse" + CC, "vLightSpecular" + CC, "vLightDirection" + CC, "vLightWidth" + CC, "vLightHeight" + CC, "vLightFalloff" + CC, "vLightGround" + CC, "vSliceData" + CC, "vSliceRanges" + CC, "lightMatrix" + CC, "shadowsInfo" + CC, "depthValues" + CC), lC.push("shadowTexture" + CC), lC.push("depthTexture" + CC), DC.push("viewFrustumZ" + CC, "cascadeBlendFactor" + CC, "lightSizeUVCorrection" + CC, "depthCorrection" + CC, "penumbraDarkness" + CC, "frustumLengths" + CC), oC && (lC.push("projectionLightTexture" + CC), DC.push("textureProjectionMatrix" + CC)), AC && lC.push("iesLightTexture" + CC), LC && lC.push("rectAreaLightEmissionTexture" + CC), KC && (lC.push("lightDataTexture" + CC), vC || lC.push("tileMaskTexture" + CC)))
    }

    function fC(CC, DC, lC) {
      const oC = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      lC && oC.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), CC.push(...oC);
      DC.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function GC(CC, DC, lC) {
      let oC, aC, PC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        AC = null;
      if (CC.uniformsNames) {
        const KC = CC;
        oC = KC.uniformsNames, aC = KC.uniformBuffersNames, DC = KC.samplers, lC = KC.defines, PC = KC.maxSimultaneousLights || 0, AC = KC.shaderLanguage ?? null
      } else oC = CC, DC || (DC = []);
      for (let KC = 0; KC < PC && lC["LIGHT" + KC]; KC++) mC(KC, oC, DC, lC["PROJECTEDLIGHTTEXTURE" + KC], aC, !1, lC["IESLIGHTTEXTURE" + KC], lC["CLUSTLIGHT" + KC], lC["RECTAREALIGHTEMISSIONTEXTURE" + KC], 1 === AC);
      lC.NUM_MORPH_INFLUENCERS && (oC.push("morphTargetInfluences"), oC.push("morphTargetCount")), lC.BAKED_VERTEX_ANIMATION_TEXTURE && (oC.push("bakedVertexAnimationSettings"), oC.push("bakedVertexAnimationTextureSizeInverted"), oC.push("bakedVertexAnimationTime"), DC.push("bakedVertexAnimationTexture"))
    }

    function gC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      CC.addUniform("vReflectionInfos", 2), CC.addUniform("reflectionMatrix", 16), DC && CC.addUniform("vReflectionMicrosurfaceInfos", 3), lC && (CC.addUniform("vReflectionPosition", 3), CC.addUniform("vReflectionSize", 3)), oC && (CC.addUniform("vReflectionFilteringInfo", 2), CC.addUniform("vReflectionDominantDirection", 3)), PC && CC.addUniform("vReflectionColor", 3), aC && (CC.addUniform("vSphericalL00", 3), CC.addUniform("vSphericalL1_1", 3), CC.addUniform("vSphericalL10", 3), CC.addUniform("vSphericalL11", 3), CC.addUniform("vSphericalL2_2", 3), CC.addUniform("vSphericalL2_1", 3), CC.addUniform("vSphericalL20", 3), CC.addUniform("vSphericalL21", 3), CC.addUniform("vSphericalL22", 3), CC.addUniform("vSphericalX", 3), CC.addUniform("vSphericalY", 3), CC.addUniform("vSphericalZ", 3), CC.addUniform("vSphericalXX_ZZ", 3), CC.addUniform("vSphericalYY_ZZ", 3), CC.addUniform("vSphericalZZ", 3), CC.addUniform("vSphericalXY", 3), CC.addUniform("vSphericalYZ", 3), CC.addUniform("vSphericalZX", 3))
    }
  },
  42890: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC
    });
    var oC = lC(39144),
      aC = lC(42843);
    class PC extends aC.b {
      constructor(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(CC, DC, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new oC.d, this._storeEffectOnSubMeshes = lC
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(CC, DC) {
        return !!CC && (!this._storeEffectOnSubMeshes || (!CC.PU || 0 === CC.PU.length || this.isReadyForSubMesh(CC, CC.PU[0], DC)))
      }
      _isReadyForSubMesh(CC) {
        const DC = CC.materialDefines;
        return !(this.checkReadyOnEveryCall || !CC.effect || !DC || DC._renderId !== this.YV().getRenderId())
      }
      bindOnlyWorldMatrix(CC) {
        this._activeEffect.setMatrix("world", CC)
      }
      bindOnlyNormalMatrix(CC) {
        this._activeEffect.setMatrix("normalMatrix", CC)
      }
      bind(CC, DC) {
        DC && this.bindForSubMesh(CC, DC, DC.PU[0])
      }
      _afterBind(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(CC, DC, lC), this.YV()._cachedEffect = DC, lC ? lC._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return lC._drawWrapper._forceRebindOnNextCall || CC.isCachedMaterialInvalid(this, DC, oC)
      }
      dispose(CC, DC, lC) {
        this._activeEffect = void 0, super.dispose(CC, DC, lC)
      }
    }
  },
  42902: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      h: () => aC
    });
    const oC = new WeakMap;

    function aC(CC) {
      const DC = CC.getVertexBuffers();
      if (!DC) return null;
      let lC = oC.get(CC);
      if (lC) {
        let CC = !1;
        for (const oC in DC)
          if (!lC.has(oC)) {
            CC = !0;
            break
          } if (!CC) return lC
      } else lC = new Map, oC.set(CC, lC);
      for (const oC in DC) {
        const CC = DC[oC];
        if (CC) {
          const DC = CC.byteOffset,
            aC = CC.byteStride,
            PC = CC.type,
            AC = CC.normalized;
          lC.set(oC, {
            offset: DC,
            stride: aC,
            type: PC,
            normalized: AC
          })
        }
      }
      return lC
    }

    function PC(CC, DC) {
      DC.forEach(((DC, lC) => {
        const oC = `vp_${lC}_info`;
        CC.setFloat4(oC, DC.offset, DC.stride, DC.type, DC.normalized ? 1 : 0)
      }))
    }
  },
  42862: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      e: () => LC
    });
    var oC = lC(42530),
      aC = lC(39144),
      PC = lC(42534);
    let AC = (() => {
      var CC;
      let DC, lC, aC = [];
      return CC = class {
        static extractMinAndMaxIndexed(CC, DC, lC, oC, aC, PC) {
          for (let AC = lC; AC < lC + oC; AC++) {
            const lC = 3 * DC[AC],
              oC = CC[lC],
              KC = CC[lC + 1],
              LC = CC[lC + 2];
            aC.minimizeInPlaceFromFloats(oC, KC, LC), PC.maximizeInPlaceFromFloats(oC, KC, LC)
          }
        }
        static extractMinAndMax(CC, DC, lC, oC, aC, PC) {
          for (let AC = DC, KC = DC * oC; AC < DC + lC; AC++, KC += oC) {
            const DC = CC[KC],
              lC = CC[KC + 1],
              oC = CC[KC + 2];
            aC.minimizeInPlaceFromFloats(DC, lC, oC), PC.maximizeInPlaceFromFloats(DC, lC, oC)
          }
        }
      }, (() => {
        const AC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [PC.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], lC = [PC.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, oC.g)(CC, null, DC, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: CC => "extractMinAndMaxIndexed" in CC,
            get: CC => CC.extractMinAndMaxIndexed
          },
          metadata: AC
        }, null, aC), (0, oC.g)(CC, null, lC, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: CC => "extractMinAndMax" in CC,
            get: CC => CC.extractMinAndMax
          },
          metadata: AC
        }, null, aC), AC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AC
        }), (0, oC.k)(CC, aC)
      })(), CC
    })();

    function KC(CC, DC, lC, oC) {
      let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const KC = new aC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        LC = new aC.k(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return AC.extractMinAndMaxIndexed(CC, DC, lC, oC, KC, LC), PC && (KC.x -= KC.x * PC.x + PC.y, KC.y -= KC.y * PC.x + PC.y, KC.z -= KC.z * PC.x + PC.y, LC.x += LC.x * PC.x + PC.y, LC.y += LC.y * PC.x + PC.y, LC.z += LC.z * PC.x + PC.y), {
        minimum: KC,
        maximum: LC
      }
    }

    function LC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        PC = arguments.length > 4 ? arguments[4] : void 0;
      const KC = new aC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        LC = new aC.k(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return PC || (PC = 3), AC.extractMinAndMax(CC, DC, lC, PC, KC, LC), oC && (KC.x -= KC.x * oC.x + oC.y, KC.y -= KC.y * oC.x + oC.y, KC.z -= KC.z * oC.x + oC.y, LC.x += LC.x * oC.x + oC.y, LC.y += LC.y * oC.x + oC.y, LC.z += LC.z * oC.x + oC.y), {
        minimum: KC,
        maximum: LC
      }
    }
  },
  42848: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC
    });
    var oC, aC = lC(42704),
      PC = lC(42852),
      AC = lC(42854),
      KC = lC(42862),
      LC = lC(42871),
      vC = lC(42405);
    class bC {
      get materialDefines() {
        const CC = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof CC ? null : CC
      }
      set materialDefines(CC) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = CC
      }
      _getDrawWrapper(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        CC = CC ?? this._engine.currentRenderPassId;
        let lC = this._drawWrappers[CC];
        return !lC && DC && (this._drawWrappers[CC] = lC = new LC.b(this._mesh.YV().eQ())), lC
      }
      _removeDrawWrapper(CC) {
        let DC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[CC]?.dispose(DC), this._drawWrappers[CC] = void 0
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
      _setMainDrawWrapperOverride(CC) {
        this._mainDrawWrapperOverride = CC
      }
      setEffect(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const aC = this._drawWrapper;
        aC.setEffect(CC, DC, oC), void 0 !== lC && (aC.materialContext = lC), CC || (aC.defines = null, aC.materialContext = void 0)
      }
      resetDrawCache(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== CC) return void this._removeDrawWrapper(CC, !0, DC);
          for (const CC of this._drawWrappers) CC?.dispose(DC)
        }
        this._drawWrappers = []
      }
      static AddToMesh(CC, DC, lC, oC, aC, PC, AC) {
        return new bC(CC, DC, lC, oC, aC, PC, AC, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(CC, DC, lC, oC, aC, PC, AC) {
        let KC = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          LC = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = CC, this.verticesStart = DC, this.verticesCount = lC, this.indexStart = oC, this.indexCount = aC, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = PC, this._renderingMesh = AC || PC, LC && PC.PU.push(this), this._engine = this._mesh.YV().eQ(), this.resetDrawCache(), this._trianglePlanes = [], this._id = PC.PU.length - 1, KC && (this.refreshBoundingInfo(), PC.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      cW() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.cW() : this._boundingInfo
      }
      setBoundingInfo(CC) {
        return this._boundingInfo = CC, this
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
        const CC = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return CC || this._renderingMesh
      }
      OQ() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const DC = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!DC) return CC && this._mesh.YV()._hasDefaultMaterial ? this._mesh.YV().defaultMaterial : null;
        if (this._isMultiMaterial(DC)) {
          const CC = DC.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== CC && (this._currentMaterial = CC, this.resetDrawCache()), CC
        }
        return DC
      }
      _isMultiMaterial(CC) {
        return void 0 !== CC.getSubMaterial
      }
      refreshBoundingInfo() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (CC || (CC = this._renderingMesh.getVerticesData(aC.l.PositionKind)), !CC) return this._boundingInfo = this._mesh.cW(), this;
        const DC = this._renderingMesh.VaC();
        let lC;
        if (0 === this.indexStart && this.indexCount === DC.length) {
          const CC = this._renderingMesh.cW();
          lC = {
            minimum: CC.minimum.clone(),
            maximum: CC.maximum.clone()
          }
        } else lC = (0, KC.d)(CC, DC, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(lC.minimum, lC.maximum) : this._boundingInfo = new AC.d(lC.minimum, lC.maximum), this
      }
      _checkCollision(CC) {
        return this.cW()._checkCollision(CC)
      }
      updateBoundingInfo(CC) {
        let DC = this.cW();
        return DC || (this.refreshBoundingInfo(), DC = this.cW()), DC && DC.update(CC), this
      }
      isInFrustum(CC) {
        const DC = this.cW();
        return !!DC && DC.isInFrustum(CC, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(CC) {
        const DC = this.cW();
        return !!DC && DC.isCompletelyInFrustum(CC)
      }
      render(CC) {
        return this._renderingMesh.render(this, CC, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(CC, DC) {
        if (!this._linesIndexBuffer) {
          const lC = 6 * Math.floor(this.indexCount / 3),
            oC = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(lC) : new Uint16Array(lC);
          let aC = 0;
          if (0 === CC.length)
            for (let CC = this.indexStart; CC < this.indexStart + this.indexCount; CC += 3) oC[aC++] = CC, oC[aC++] = CC + 1, oC[aC++] = CC + 1, oC[aC++] = CC + 2, oC[aC++] = CC + 2, oC[aC++] = CC;
          else
            for (let DC = this.indexStart; DC < this.indexStart + this.indexCount; DC += 3) oC[aC++] = CC[DC], oC[aC++] = CC[DC + 1], oC[aC++] = CC[DC + 1], oC[aC++] = CC[DC + 2], oC[aC++] = CC[DC + 2], oC[aC++] = CC[DC];
          this._linesIndexBuffer = DC.createIndexBuffer(oC), this._linesIndexCount = oC.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(CC) {
        const DC = this.cW();
        return !!DC && CC.intersectsBox(DC.boundingBox)
      }
      intersects(CC, DC, lC, oC, aC) {
        const PC = this.OQ();
        if (!PC) return null;
        let AC = 3,
          KC = !1;
        switch (PC.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            AC = 1, KC = !0
        }
        return 4 === PC.fillMode ? lC.length ? this._intersectLines(CC, DC, lC, this._mesh.intersectionThreshold, oC) : this._intersectUnIndexedLines(CC, DC, lC, this._mesh.intersectionThreshold, oC) : !lC.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(CC, DC, lC, oC, aC) : this._intersectTriangles(CC, DC, lC, AC, KC, oC, aC)
      }
      _intersectLines(CC, DC, lC, oC, aC) {
        let AC = null;
        for (let KC = this.indexStart; KC < this.indexStart + this.indexCount; KC += 2) {
          const LC = DC[lC[KC]],
            vC = DC[lC[KC + 1]],
            bC = CC.intersectionSegment(LC, vC, oC);
          if (!(bC < 0) && ((aC || !AC || bC < AC.distance) && (AC = new PC.c(null, null, bC), AC.faceId = KC / 2, aC))) break
        }
        return AC
      }
      _intersectUnIndexedLines(CC, DC, lC, oC, aC) {
        let AC = null;
        for (let KC = this.verticesStart; KC < this.verticesStart + this.verticesCount; KC += 2) {
          const lC = DC[KC],
            LC = DC[KC + 1],
            vC = CC.intersectionSegment(lC, LC, oC);
          if (!(vC < 0) && ((aC || !AC || vC < AC.distance) && (AC = new PC.c(null, null, vC), AC.faceId = KC / 2, aC))) break
        }
        return AC
      }
      _intersectTriangles(CC, DC, lC, oC, aC, PC, AC) {
        let KC = null,
          LC = -1;
        for (let vC = this.indexStart; vC < this.indexStart + this.indexCount - (3 - oC); vC += oC) {
          LC++;
          const oC = lC[vC],
            bC = lC[vC + 1],
            cC = lC[vC + 2];
          if (aC && 4294967295 === cC) {
            vC += 2;
            continue
          }
          const hC = DC[oC],
            kC = DC[bC],
            QC = DC[cC];
          if (!hC || !kC || !QC) continue;
          if (AC && !AC(hC, kC, QC, CC, oC, bC, cC)) continue;
          const rC = CC.intersectsTriangle(hC, kC, QC);
          if (rC) {
            if (rC.distance < 0) continue;
            if ((PC || !KC || rC.distance < KC.distance) && (KC = rC, KC.faceId = LC, PC)) break
          }
        }
        return KC
      }
      _intersectUnIndexedTriangles(CC, DC, lC, oC, aC) {
        let PC = null;
        for (let AC = this.verticesStart; AC < this.verticesStart + this.verticesCount; AC += 3) {
          const lC = DC[AC],
            KC = DC[AC + 1],
            LC = DC[AC + 2];
          if (aC && !aC(lC, KC, LC, CC, -1, -1, -1)) continue;
          const vC = CC.intersectsTriangle(lC, KC, LC);
          if (vC) {
            if (vC.distance < 0) continue;
            if ((oC || !PC || vC.distance < PC.distance) && (PC = vC, PC.faceId = AC / 3, oC)) break
          }
        }
        return PC
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(CC, DC) {
        const lC = new bC(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, CC, DC, !1);
        if (!this.IsGlobal) {
          const CC = this.cW();
          if (!CC) return lC;
          lC._boundingInfo = new AC.d(CC.minimum, CC.maximum)
        }
        return lC
      }
      dispose() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.YV().eQ()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const DC = this._mesh.PU.indexOf(this);
        this._mesh.PU.splice(DC, 1), this.resetDrawCache(void 0, CC)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(CC, DC, lC, oC, aC) {
        let PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AC = Number.MAX_VALUE,
          KC = -Number.MAX_VALUE;
        const LC = (aC || oC).VaC();
        for (let vC = DC; vC < DC + lC; vC++) {
          const CC = LC[vC];
          CC < AC && (AC = CC), CC > KC && (KC = CC)
        }
        return new bC(CC, AC, KC - AC + 1, DC, lC, oC, aC, PC)
      }
    }(oC = bC.prototype).projectToRef ?? (oC.projectToRef = (0, vC.i)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);