export const id = 332;
export const ids = [332];
export const modules = {
  44853: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    class AP {
      constructor(PP, JP, RP) {
        this.bu = PP, this.bv = JP, this.distance = RP, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  44861: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(40981),
      fP = RP(40968),
      sP = RP(40976);
    class SP {
      constructor(PP, JP, RP) {
        this.vectors = (0, AP.b)(8, fP.s.Zero), this.center = fP.s.Zero(), this.centerWorld = fP.s.Zero(), this.extendSize = fP.s.Zero(), this.extendSizeWorld = fP.s.Zero(), this.directions = (0, AP.b)(3, fP.s.Zero), this.vectorsWorld = (0, AP.b)(8, fP.s.Zero), this.minimumWorld = fP.s.Zero(), this.maximumWorld = fP.s.Zero(), this.minimum = fP.s.Zero(), this.maximum = fP.s.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(PP, JP, RP)
      }
      reConstruct(PP, JP, RP) {
        const AP = PP.x,
          sP = PP.y,
          SP = PP.z,
          GP = JP.x,
          lP = JP.y,
          wP = JP.z,
          IP = this.vectors;
        this.minimum.nAP(AP, sP, SP), this.maximum.nAP(GP, lP, wP), IP[0].nAP(AP, sP, SP), IP[1].nAP(GP, lP, wP), IP[2].nAP(GP, sP, SP), IP[3].nAP(AP, lP, SP), IP[4].nAP(AP, sP, wP), IP[5].nAP(GP, lP, SP), IP[6].nAP(AP, lP, wP), IP[7].nAP(GP, sP, wP), JP.addToRef(PP, this.center).scaleInPlace(.5), JP.subtractToRef(PP, this.extendSize).scaleInPlace(.5), this._worldMatrix = RP || fP.d.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(PP) {
        const JP = SP._TmpVector3,
          RP = this.maximum.subtractToRef(this.minimum, JP[0]),
          AP = RP.length();
        RP.normalizeFromLength(AP);
        const fP = AP * PP,
          sP = RP.scaleInPlace(.5 * fP),
          GP = this.center.subtractToRef(sP, JP[1]),
          lP = this.center.addToRef(sP, JP[2]);
        return this.reConstruct(GP, lP, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(PP) {
        const JP = this.minimumWorld,
          RP = this.maximumWorld,
          AP = this.directions,
          sP = this.vectorsWorld,
          SP = this.vectors;
        if (PP.isIdentity()) {
          JP.Wk(this.minimum), RP.Wk(this.maximum);
          for (let PP = 0; PP < 8; ++PP) sP[PP].Wk(SP[PP]);
          this.extendSizeWorld.Wk(this.extendSize), this.centerWorld.Wk(this.center)
        } else {
          JP.BRP(Number.MAX_VALUE), RP.BRP(-Number.MAX_VALUE);
          for (let AP = 0; AP < 8; ++AP) {
            const GP = sP[AP];
            fP.s.TransformCoordinatesToRef(SP[AP], PP, GP), JP.minimizeInPlace(GP), RP.maximizeInPlace(GP)
          }
          RP.subtractToRef(JP, this.extendSizeWorld).scaleInPlace(.5), RP.addToRef(JP, this.centerWorld).scaleInPlace(.5)
        }
        fP.s.FromArrayToRef(PP.m, 0, AP[0]), fP.s.FromArrayToRef(PP.m, 4, AP[1]), fP.s.FromArrayToRef(PP.m, 8, AP[2]), this._worldMatrix = PP
      }
      isInFrustum(PP) {
        return SP.IsInFrustum(this.vectorsWorld, PP)
      }
      isCompletelyInFrustum(PP) {
        return SP.IsCompletelyInFrustum(this.vectorsWorld, PP)
      }
      intersectsPoint(PP) {
        const JP = this.minimumWorld,
          RP = this.maximumWorld,
          AP = JP.x,
          fP = JP.y,
          SP = JP.z,
          GP = RP.x,
          lP = RP.y,
          wP = RP.z,
          IP = PP.x,
          gP = PP.y,
          jP = PP.z,
          vP = -sP.e;
        return !(GP - IP < vP || vP > IP - AP) && (!(lP - gP < vP || vP > gP - fP) && !(wP - jP < vP || vP > jP - SP))
      }
      intersectsSphere(PP) {
        return SP.IntersectsSphere(this.minimumWorld, this.maximumWorld, PP.centerWorld, PP.radiusWorld)
      }
      intersectsMinMax(PP, JP) {
        const RP = this.minimumWorld,
          AP = this.maximumWorld,
          fP = RP.x,
          sP = RP.y,
          SP = RP.z,
          GP = AP.x,
          lP = AP.y,
          wP = AP.z,
          IP = PP.x,
          gP = PP.y,
          jP = PP.z,
          vP = JP.x,
          yP = JP.y,
          zP = JP.z;
        return !(GP < IP || fP > vP) && (!(lP < gP || sP > yP) && !(wP < jP || SP > zP))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(PP, JP) {
        return PP.intersectsMinMax(JP.minimumWorld, JP.maximumWorld)
      }
      static IntersectsSphere(PP, JP, RP, AP) {
        const sP = SP._TmpVector3[0];
        fP.s.ClampToRef(RP, PP, JP, sP);
        return fP.s.DistanceSquared(RP, sP) <= AP * AP
      }
      static IsCompletelyInFrustum(PP, JP) {
        for (let RP = 0; RP < 6; ++RP) {
          const AP = JP[RP];
          for (let JP = 0; JP < 8; ++JP)
            if (AP.dotCoordinate(PP[JP]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(PP, JP) {
        for (let RP = 0; RP < 6; ++RP) {
          let AP = !0;
          const fP = JP[RP];
          for (let JP = 0; JP < 8; ++JP)
            if (fP.dotCoordinate(PP[JP]) >= 0) {
              AP = !1;
              break
            } if (AP) return !1
        }
        return !0
      }
    }
    SP._TmpVector3 = (0, AP.b)(3, fP.s.Zero)
  },
  44857: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => gP
    });
    var AP = RP(40981),
      fP = RP(40968),
      sP = RP(44861);
    class SP {
      constructor(PP, JP, RP) {
        this.center = fP.s.Zero(), this.centerWorld = fP.s.Zero(), this.minimum = fP.s.Zero(), this.maximum = fP.s.Zero(), this.reConstruct(PP, JP, RP)
      }
      reConstruct(PP, JP, RP) {
        this.minimum.Wk(PP), this.maximum.Wk(JP);
        const AP = fP.s.Distance(PP, JP);
        JP.addToRef(PP, this.center).scaleInPlace(.5), this.radius = .5 * AP, this._update(RP || fP.d.IdentityReadOnly)
      }
      scale(PP) {
        const JP = SP._TmpVector3,
          RP = this.maximum.subtractToRef(this.minimum, JP[0]),
          AP = RP.length();
        RP.normalizeFromLength(AP);
        const fP = AP * PP,
          sP = RP.scaleInPlace(.5 * fP),
          GP = this.center.subtractToRef(sP, JP[1]),
          lP = this.center.addToRef(sP, JP[2]);
        return this.reConstruct(GP, lP, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(PP) {
        if (PP.isIdentity()) this.centerWorld.Wk(this.center), this.radiusWorld = this.radius;
        else {
          fP.s.TransformCoordinatesToRef(this.center, PP, this.centerWorld);
          const JP = SP._TmpVector3[0];
          fP.s.TransformNormalFromFloatsToRef(1, 1, 1, PP, JP), this.radiusWorld = Math.max(Math.abs(JP.x), Math.abs(JP.y), Math.abs(JP.z)) * this.radius
        }
      }
      isInFrustum(PP) {
        const JP = this.centerWorld,
          RP = this.radiusWorld;
        for (let AP = 0; AP < 6; AP++)
          if (PP[AP].dotCoordinate(JP) <= -RP) return !1;
        return !0
      }
      isCenterInFrustum(PP) {
        const JP = this.centerWorld;
        for (let RP = 0; RP < 6; RP++)
          if (PP[RP].dotCoordinate(JP) < 0) return !1;
        return !0
      }
      intersectsPoint(PP) {
        const JP = fP.s.DistanceSquared(this.centerWorld, PP);
        return !(this.radiusWorld * this.radiusWorld < JP)
      }
      static Intersects(PP, JP) {
        const RP = fP.s.DistanceSquared(PP.centerWorld, JP.centerWorld),
          AP = PP.radiusWorld + JP.radiusWorld;
        return !(AP * AP < RP)
      }
      static CreateFromCenterAndRadius(PP, JP, RP) {
        this._TmpVector3[0].Wk(PP), this._TmpVector3[1].nAP(0, 0, JP), this._TmpVector3[2].Wk(PP), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].DIP(this._TmpVector3[1]);
        const AP = new SP(this._TmpVector3[0], this._TmpVector3[2]);
        return AP._worldMatrix = RP || fP.d.Identity(), AP
      }
    }
    SP._TmpVector3 = (0, AP.b)(3, fP.s.Zero);
    const GP = {
        min: 0,
        max: 0
      },
      lP = {
        min: 0,
        max: 0
      },
      wP = (PP, JP, RP) => {
        const AP = fP.s.Dot(JP.centerWorld, PP),
          sP = Math.abs(fP.s.Dot(JP.directions[0], PP)) * JP.extendSize.x + Math.abs(fP.s.Dot(JP.directions[1], PP)) * JP.extendSize.y + Math.abs(fP.s.Dot(JP.directions[2], PP)) * JP.extendSize.z;
        RP.min = AP - sP, RP.max = AP + sP
      },
      IP = (PP, JP, RP) => (wP(PP, JP, GP), wP(PP, RP, lP), !(GP.min > lP.max || lP.min > GP.max));
    class gP {
      constructor(PP, JP, RP) {
        this._isLocked = !1, this.boundingBox = new sP.d(PP, JP, RP), this.iIP = new SP(PP, JP, RP)
      }
      reConstruct(PP, JP, RP) {
        this.boundingBox.reConstruct(PP, JP, RP), this.iIP.reConstruct(PP, JP, RP)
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
      set isLocked(PP) {
        this._isLocked = PP
      }
      update(PP) {
        this._isLocked || (this.boundingBox._update(PP), this.iIP._update(PP))
      }
      centerOn(PP, JP) {
        const RP = gP._TmpVector3[0].Wk(PP).DIP(JP),
          AP = gP._TmpVector3[1].Wk(PP).addInPlace(JP);
        return this.boundingBox.reConstruct(RP, AP, this.boundingBox.getWorldMatrix()), this.iIP.reConstruct(RP, AP, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(PP) {
        const JP = fP.s.Minimize(this.minimum, PP),
          RP = fP.s.Maximize(this.maximum, PP);
        return this.reConstruct(JP, RP, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(PP) {
        const JP = fP.m.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(JP);
        const RP = fP.m.Cy[0];
        return fP.s.TransformCoordinatesToRef(PP.boundingBox.minimumWorld, JP, RP), this.encapsulate(RP), fP.s.TransformCoordinatesToRef(PP.boundingBox.maximumWorld, JP, RP), this.encapsulate(RP), this
      }
      scale(PP) {
        return this.boundingBox.scale(PP), this.iIP.scale(PP), this
      }
      isInFrustum(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === JP || 3 === JP) && this.iIP.isCenterInFrustum(PP)) return !0;
        if (!this.iIP.isInFrustum(PP)) return !1;
        return !(1 !== JP && 3 !== JP) || this.boundingBox.isInFrustum(PP)
      }
      get diagonalLength() {
        const PP = this.boundingBox;
        return PP.maximumWorld.subtractToRef(PP.minimumWorld, gP._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(PP) {
        return this.boundingBox.isCompletelyInFrustum(PP)
      }
      _checkCollision(PP) {
        return PP._canDoCollision(this.iIP.centerWorld, this.iIP.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(PP) {
        return !!this.iIP.centerWorld && (!!this.iIP.intersectsPoint(PP) && !!this.boundingBox.intersectsPoint(PP))
      }
      intersects(PP, JP) {
        if (!SP.Intersects(this.iIP, PP.iIP)) return !1;
        if (!sP.d.Intersects(this.boundingBox, PP.boundingBox)) return !1;
        if (!JP) return !0;
        const RP = this.boundingBox,
          AP = PP.boundingBox;
        return !!IP(RP.directions[0], RP, AP) && (!!IP(RP.directions[1], RP, AP) && (!!IP(RP.directions[2], RP, AP) && (!!IP(AP.directions[0], RP, AP) && (!!IP(AP.directions[1], RP, AP) && (!!IP(AP.directions[2], RP, AP) && (!!IP(fP.s.Cross(RP.directions[0], AP.directions[0]), RP, AP) && (!!IP(fP.s.Cross(RP.directions[0], AP.directions[1]), RP, AP) && (!!IP(fP.s.Cross(RP.directions[0], AP.directions[2]), RP, AP) && (!!IP(fP.s.Cross(RP.directions[1], AP.directions[0]), RP, AP) && (!!IP(fP.s.Cross(RP.directions[1], AP.directions[1]), RP, AP) && (!!IP(fP.s.Cross(RP.directions[1], AP.directions[2]), RP, AP) && (!!IP(fP.s.Cross(RP.directions[2], AP.directions[0]), RP, AP) && (!!IP(fP.s.Cross(RP.directions[2], AP.directions[1]), RP, AP) && !!IP(fP.s.Cross(RP.directions[2], AP.directions[2]), RP, AP))))))))))))))
      }
    }
    gP._TmpVector3 = (0, AP.b)(2, fP.s.Zero)
  },
  44884: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      g: () => lP,
      k: () => GP,
      m: () => SP
    });
    var AP = RP(44692),
      fP = RP(40968);

    function sP(PP) {
      -1 === PP.indexOf("vClipPlane") && PP.push("vClipPlane"), -1 === PP.indexOf("vClipPlane2") && PP.push("vClipPlane2"), -1 === PP.indexOf("vClipPlane3") && PP.push("vClipPlane3"), -1 === PP.indexOf("vClipPlane4") && PP.push("vClipPlane4"), -1 === PP.indexOf("vClipPlane5") && PP.push("vClipPlane5"), -1 === PP.indexOf("vClipPlane6") && PP.push("vClipPlane6")
    }

    function SP(PP, JP, RP) {
      const AP = !!(PP.clipPlane ?? JP.clipPlane),
        fP = !!(PP.clipPlane2 ?? JP.clipPlane2),
        sP = !!(PP.clipPlane3 ?? JP.clipPlane3),
        SP = !!(PP.clipPlane4 ?? JP.clipPlane4),
        GP = !!(PP.clipPlane5 ?? JP.clipPlane5),
        lP = !!(PP.clipPlane6 ?? JP.clipPlane6);
      AP && RP.push("#define CLIPPLANE"), fP && RP.push("#define CLIPPLANE2"), sP && RP.push("#define CLIPPLANE3"), SP && RP.push("#define CLIPPLANE4"), GP && RP.push("#define CLIPPLANE5"), lP && RP.push("#define CLIPPLANE6")
    }

    function GP(PP, JP, RP) {
      let AP = !1;
      const fP = !!(PP.clipPlane ?? JP.clipPlane),
        sP = !!(PP.clipPlane2 ?? JP.clipPlane2),
        SP = !!(PP.clipPlane3 ?? JP.clipPlane3),
        GP = !!(PP.clipPlane4 ?? JP.clipPlane4),
        lP = !!(PP.clipPlane5 ?? JP.clipPlane5),
        wP = !!(PP.clipPlane6 ?? JP.clipPlane6);
      return RP.CLIPPLANE !== fP && (RP.CLIPPLANE = fP, AP = !0), RP.CLIPPLANE2 !== sP && (RP.CLIPPLANE2 = sP, AP = !0), RP.CLIPPLANE3 !== SP && (RP.CLIPPLANE3 = SP, AP = !0), RP.CLIPPLANE4 !== GP && (RP.CLIPPLANE4 = GP, AP = !0), RP.CLIPPLANE5 !== lP && (RP.CLIPPLANE5 = lP, AP = !0), RP.CLIPPLANE6 !== wP && (RP.CLIPPLANE6 = wP, AP = !0), AP
    }

    function lP(PP, JP, RP) {
      let AP = JP.clipPlane ?? RP.clipPlane;
      wP(PP, "vClipPlane", AP), AP = JP.clipPlane2 ?? RP.clipPlane2, wP(PP, "vClipPlane2", AP), AP = JP.clipPlane3 ?? RP.clipPlane3, wP(PP, "vClipPlane3", AP), AP = JP.clipPlane4 ?? RP.clipPlane4, wP(PP, "vClipPlane4", AP), AP = JP.clipPlane5 ?? RP.clipPlane5, wP(PP, "vClipPlane5", AP), AP = JP.clipPlane6 ?? RP.clipPlane6, wP(PP, "vClipPlane6", AP)
    }

    function wP(PP, JP, RP) {
      if (RP) {
        const sP = AP.c.YM()?.floatingOriginOffset || fP.s.ZeroReadOnly;
        PP.setFloat4(JP, RP.normal.x, RP.normal.y, RP.normal.z, RP.d + fP.s.Dot(RP.normal, sP))
      }
    }
  },
  44902: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP
    });
    class AP {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(PP, JP) {
        this._defines[PP] || (PP < this._currentRank && (this._currentRank = PP), PP > this._maxRank && (this._maxRank = PP), this._defines[PP] = new Array), this._defines[PP].push(JP)
      }
      addCPUSkinningFallback(PP, JP) {
        this._mesh = JP, PP < this._currentRank && (this._currentRank = PP), PP > this._maxRank && (this._maxRank = PP)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(PP, JP) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, PP = PP.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), JP._bonesComputationForcedToCPU = !0;
          const RP = this._mesh.YM();
          for (let PP = 0; PP < RP.meshes.length; PP++) {
            const AP = RP.meshes[PP];
            if (AP.material) {
              if (AP.computeBonesUsingShaders && 0 !== AP.numBoneInfluencers)
                if (AP.material.getEffect() === JP) AP.computeBonesUsingShaders = !1;
                else if (AP.wW)
                for (const PP of AP.wW) {
                  if (PP.effect === JP) {
                    AP.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && AP.computeBonesUsingShaders && AP.numBoneInfluencers > 0 && (AP.computeBonesUsingShaders = !1)
          }
        } else {
          const JP = this._defines[this._currentRank];
          if (JP)
            for (let RP = 0; RP < JP.length; RP++) PP = PP.replace("#define " + JP[RP], "");
          this._currentRank++
        }
        return PP
      }
    }
  },
  44842: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => LP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(44651),
      SP = RP(40997),
      GP = RP(40988),
      lP = RP(44846),
      wP = RP(44672),
      IP = RP(42702),
      gP = RP(41688),
      jP = RP(44869),
      vP = RP(44574);
    let yP = (() => {
      var PP;
      let JP, RP, sP, SP, GP, lP, wP, IP, gP, jP, yP, zP, pP = [];
      return PP = class {
        constructor() {
          this._func = (0, AP.l)(this, pP), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(PP) {
          this._func = PP
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(PP) {
          this._backFunc = PP
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(PP) {
          this._funcRef = PP
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(PP) {
          this._funcMask = PP
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(PP) {
          this._opStencilFail = PP
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(PP) {
          this._opDepthFail = PP
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(PP) {
          this._opStencilDepthPass = PP
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(PP) {
          this._backOpStencilFail = PP
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(PP) {
          this._backOpDepthFail = PP
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(PP) {
          this._backOpStencilDepthPass = PP
        }
        get mask() {
          return this._mask
        }
        set mask(PP) {
          this._mask = PP
        }
        get enabled() {
          return this._enabled
        }
        set enabled(PP) {
          this._enabled = PP
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(PP) {
          vP.d.Clone((() => PP), this)
        }
        serialize() {
          return vP.d.Serialize(this)
        }
        parse(PP, JP, RP) {
          vP.d.Parse((() => this), PP, JP, RP)
        }
      }, (() => {
        const vP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [(0, fP.F)()], RP = [(0, fP.F)()], sP = [(0, fP.F)()], SP = [(0, fP.F)()], GP = [(0, fP.F)()], lP = [(0, fP.F)()], wP = [(0, fP.F)()], IP = [(0, fP.F)()], gP = [(0, fP.F)()], jP = [(0, fP.F)()], yP = [(0, fP.F)()], zP = [(0, fP.F)()], (0, AP.j)(PP, null, JP, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: PP => "func" in PP,
            get: PP => PP.func
          },
          metadata: vP
        }, null, pP), (0, AP.j)(PP, null, RP, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: PP => "backFunc" in PP,
            get: PP => PP.backFunc
          },
          metadata: vP
        }, null, pP), (0, AP.j)(PP, null, sP, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: PP => "funcRef" in PP,
            get: PP => PP.funcRef
          },
          metadata: vP
        }, null, pP), (0, AP.j)(PP, null, SP, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: PP => "funcMask" in PP,
            get: PP => PP.funcMask
          },
          metadata: vP
        }, null, pP), (0, AP.j)(PP, null, GP, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: PP => "opStencilFail" in PP,
            get: PP => PP.opStencilFail
          },
          metadata: vP
        }, null, pP), (0, AP.j)(PP, null, lP, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: PP => "opDepthFail" in PP,
            get: PP => PP.opDepthFail
          },
          metadata: vP
        }, null, pP), (0, AP.j)(PP, null, wP, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: PP => "opStencilDepthPass" in PP,
            get: PP => PP.opStencilDepthPass
          },
          metadata: vP
        }, null, pP), (0, AP.j)(PP, null, IP, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: PP => "backOpStencilFail" in PP,
            get: PP => PP.backOpStencilFail
          },
          metadata: vP
        }, null, pP), (0, AP.j)(PP, null, gP, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: PP => "backOpDepthFail" in PP,
            get: PP => PP.backOpDepthFail
          },
          metadata: vP
        }, null, pP), (0, AP.j)(PP, null, jP, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: PP => "backOpStencilDepthPass" in PP,
            get: PP => PP.backOpStencilDepthPass
          },
          metadata: vP
        }, null, pP), (0, AP.j)(PP, null, yP, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: PP => "mask" in PP,
            get: PP => PP.mask
          },
          metadata: vP
        }, null, pP), (0, AP.j)(PP, null, zP, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "enabled" in PP,
            get: PP => PP.enabled
          },
          metadata: vP
        }, null, pP), vP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vP
        })
      })(), PP
    })();
    var zP = RP(44875),
      pP = RP(44471),
      xP = RP(44430);
    let LP = (() => {
      var PP;
      let JP, RP, xP, LP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP, mP, OP, rP, XP, oP, NP, cP, FP, kP, qP, eP, dP, KP, BP, QP, CP = [],
        MP = [],
        UP = [],
        tP = [],
        bP = [],
        VP = [],
        EP = [],
        uP = [],
        PJ = [],
        JJ = [],
        RJ = [],
        AJ = [],
        fJ = [],
        sJ = [],
        SJ = [],
        GJ = [],
        lJ = [],
        wJ = [],
        IJ = [],
        gJ = [],
        jJ = [],
        vJ = [],
        yJ = [],
        zJ = [],
        pJ = [],
        xJ = [],
        LJ = [],
        HJ = [],
        ZJ = [],
        nJ = [],
        DJ = [],
        TJ = [],
        hJ = [],
        aJ = [],
        YJ = [],
        iJ = [],
        WJ = [],
        mJ = [],
        OJ = [],
        rJ = [],
        XJ = [],
        oJ = [],
        NJ = [],
        cJ = [],
        FJ = [],
        kJ = [],
        qJ = [],
        eJ = [],
        dJ = [],
        KJ = [],
        BJ = [];
      return PP = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(JP) {
          this._useVertexPulling !== JP && (this._useVertexPulling = JP, this.LsP(PP.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(PP) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(JP) {
          if (this._alpha === JP) return;
          const RP = this._alpha;
          this._alpha = JP, 1 !== RP && 1 !== JP || this.LsP(PP.MiscDirtyFlag + PP.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(JP) {
          this._backFaceCulling !== JP && (this._backFaceCulling = JP, this.LsP(PP.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(JP) {
          const RP = Math.max(0, Math.min(0 | JP, 4));
          this._textureRepetitionMode !== RP && (this._textureRepetitionMode = RP, this.LsP(PP.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(JP) {
          this._cullBackFaces !== JP && (this._cullBackFaces = JP, this.LsP(PP.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(PP) {
          this._blockDirtyMechanism !== PP && (this._blockDirtyMechanism = PP, PP || this.markDirty())
        }
        atomicMaterialsUpdate(PP) {
          this.blockDirtyMechanism = !0;
          try {
            PP(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(PP) {
          this._onDisposeObserver && this.PU.remove(this._onDisposeObserver), this._onDisposeObserver = this.PU.add(PP)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new SP.b), this._onBindObservable
        }
        set onBind(PP) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(PP)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new SP.b), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new SP.b), this._onEffectCreatedObservable
        }
        set alphaMode(PP) {
          this._alphaMode[0] = PP
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[RP] !== JP && (this._alphaMode[RP] = JP, this.LsP(PP.TextureDirtyFlag))
        }
        set needDepthPrePass(PP) {
          this._needDepthPrePass !== PP && (this._needDepthPrePass = PP, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(JP) {
          this._fogEnabled !== JP && (this._fogEnabled = JP, this.LsP(PP.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case PP.WireFrameFillMode:
            case PP.LineListDrawMode:
            case PP.LineLoopDrawMode:
            case PP.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(JP) {
          this.fillMode = JP ? PP.WireFrameFillMode : PP.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case PP.PointFillMode:
            case PP.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(JP) {
          this.fillMode = JP ? PP.PointFillMode : PP.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(JP) {
          this._fillMode !== JP && (this._fillMode = JP, this.LsP(PP.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(PP) {
          const JP = this.YM().Ky().getCaps().fragmentDepthSupported;
          PP && !JP && IP.e.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = PP && JP, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(PP) {
          this._isVertexOutputInvariant !== PP && (this._isVertexOutputInvariant = PP, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(PP) {
          this._drawWrapper = PP
        }
        constructor(JP, RP, fP) {
          let lP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, AP.l)(this, CP), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, AP.l)(this, MP, void 0), this.uniqueId = ((0, AP.l)(this, UP), (0, AP.l)(this, tP, void 0)), this._loadedUniqueId = (0, AP.l)(this, bP), this.name = (0, AP.l)(this, VP, void 0), this.metadata = ((0, AP.l)(this, EP), (0, AP.l)(this, uP, null)), this._internalMetadata = (0, AP.l)(this, PJ), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, AP.l)(this, JJ, !1), this.checkReadyOnlyOnce = ((0, AP.l)(this, RJ), (0, AP.l)(this, AJ, !1)), this.state = ((0, AP.l)(this, fJ), (0, AP.l)(this, sJ, "")), this._alpha = ((0, AP.l)(this, SJ), (0, AP.l)(this, GJ, 1)), this.inspectableCustomProperties = (0, AP.l)(this, lJ), this._backFaceCulling = (0, AP.l)(this, wJ, !0), this._textureRepetitionMode = ((0, AP.l)(this, IJ), (0, AP.l)(this, gJ, 0)), this.textureRepetitionHexTilingParams = ((0, AP.l)(this, jJ), (0, AP.l)(this, vJ, [1, .6, 7, .5])), this._cullBackFaces = ((0, AP.l)(this, yJ), (0, AP.l)(this, zJ, !0)), this._blockDirtyMechanism = ((0, AP.l)(this, pJ), !1), this.sideOrientation = (0, AP.l)(this, xJ, null), this.onCompiled = ((0, AP.l)(this, LJ), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.PU = new SP.b, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, AP.l)(this, HJ, [2]), this._needDepthPrePass = ((0, AP.l)(this, ZJ), (0, AP.l)(this, nJ, !1)), this.disableDepthWrite = ((0, AP.l)(this, DJ), (0, AP.l)(this, TJ, !1)), this.disableColorWrite = ((0, AP.l)(this, hJ), (0, AP.l)(this, aJ, !1)), this.forceDepthWrite = ((0, AP.l)(this, YJ), (0, AP.l)(this, iJ, !1)), this.depthFunction = ((0, AP.l)(this, WJ), (0, AP.l)(this, mJ, 0)), this.separateCullingPass = ((0, AP.l)(this, OJ), (0, AP.l)(this, rJ, !1)), this._fogEnabled = ((0, AP.l)(this, XJ), (0, AP.l)(this, oJ, !0)), this.pointSize = ((0, AP.l)(this, NJ), (0, AP.l)(this, cJ, 1)), this.zOffset = ((0, AP.l)(this, FJ), (0, AP.l)(this, kJ, 0)), this.zOffsetUnits = ((0, AP.l)(this, qJ), (0, AP.l)(this, eJ, 0)), this.clipPlane = (0, AP.l)(this, dJ), this.stencil = new yP, this._isVertexOutputInvariant = (0, AP.l)(this, KJ, PP.ForceVertexOutputInvariant), this._materialContext = (0, AP.l)(this, BJ), this._useUBO = !1, this._fillMode = PP.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = JP;
          const IP = RP || GP.b.LastCreatedScene;
          IP && (this._scene = IP, this._dirtyCallbacks = {}, this._forceGLSL = lP, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = JP || sP.e.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.Ky().createMaterialContext(), this._drawWrapper = new jP.d(this._scene.Ky(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new wP.b(this._scene.Ky(), void 0, void 0, JP), this._useUBO = this.YM().Ky().supportsUniformBuffers, this._createUniformBuffer(), fP || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), PP.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const PP = this.YM().Ky();
          this._uniformBuffer?.dispose(), PP.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new wP.b(PP, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new wP.b(this._scene.Ky(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(PP) {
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
        isReady(PP, JP) {
          return !0
        }
        isReadyForSubMesh(PP, JP, RP) {
          const AP = JP.materialDefines;
          return !!AP && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = AP, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        YM() {
          return this._scene
        }
        _getEffectiveOrientation(PP) {
          return null !== this.sideOrientation ? this.sideOrientation : PP.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(PP) {
          this._transparencyMode = PP
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === PP.MATERIAL_ALPHABLEND || this._transparencyMode === PP.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === PP.MATERIAL_ALPHATEST || this._transparencyMode === PP.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === PP.MATERIAL_OPAQUE || this._transparencyMode === PP.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(PP) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : PP.visibility < 1 || !this._disableAlphaBlending && (PP.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(PP) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(PP) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let JP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const RP = this.YM().meshes;
          for (const PP of RP)
            if (PP.wW)
              for (const RP of PP.wW)
                if (RP.ty() === this)
                  for (const PP of RP._drawWrappers) PP && this._materialContext === PP.materialContext && (PP._wasPreviouslyReady = !1, PP._wasPreviouslyUsingInstances = null, PP._forceRebindOnNextCall = JP);
          JP && this.LsP(PP.AllDirtyFlag)
        }
        _preBind(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const AP = this._scene.Ky(),
            fP = (null == RP ? this.sideOrientation : RP) === PP.ClockWiseSideOrientation,
            sP = JP || this._getDrawWrapper();
          return (0, pP.d)(sP) && sP.materialContext && (sP.materialContext.useVertexPulling = this.useVertexPulling), AP.enableEffect(sP), AP.setState(this.backFaceCulling, this.zOffset, !1, fP, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), fP
        }
        bind(PP, JP) {}
        buildUniformLayout() {
          const PP = this._uniformBuffer;
          this._eventInfo.ubo = PP, this._callbackPluginEventGeneric(8, this._eventInfo), PP.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(PP, JP, RP) {
          const AP = RP._drawWrapper;
          this._eventInfo.subMesh = RP, this._callbackPluginEventBindForSubMesh(this._eventInfo), AP._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(PP) {}
        bindView(PP) {
          this._useUBO ? this._needToBindSceneUbo = !0 : PP.setMatrix("view", this.YM().getViewMatrix())
        }
        bindViewProjection(PP) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (PP.setMatrix("viewProjection", this.YM().getTransformMatrix()), PP.setMatrix("projection", this.YM().getProjectionMatrix()), PP.setMatrix("inverseProjection", this.YM().getInverseProjectionMatrix()))
        }
        bindEyePosition(PP, JP) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(PP, JP)
        }
        _afterBind(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && JP && (this._needToBindSceneUbo = !1, (0, zP.u)(JP, this.YM().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = PP ? PP.visibility : 1, this._onBindObservable && PP && this._onBindObservable.notifyObservers(PP), this.disableDepthWrite) {
            const PP = this._scene.Ky();
            this._cachedDepthWriteState = PP.getDepthWrite(), PP.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const PP = this._scene.Ky();
            this._cachedColorWriteState = PP.getColorWrite(), PP.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const PP = this._scene.Ky();
            this._cachedDepthFunctionState = PP.getDepthFunction() || 0, PP.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.Ky().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.Ky().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.Ky().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(PP) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = PP, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(PP) {
          return null
        }
        _clonePlugins(JP, RP) {
          const AP = {};
          if (this._serializePlugins(AP), PP._ParsePlugins(AP, JP, this._scene, RP), this.pluginManager)
            for (const PP of this.pluginManager._plugins) {
              const RP = JP.pluginManager.getPlugin(PP.name);
              RP && PP.copyTo(RP)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const PP = [];
            for (const JP in this.meshMap) {
              const RP = this.meshMap[JP];
              RP && PP.push(RP)
            }
            return PP
          }
          return this._scene.meshes.filter((PP => PP.material === this))
        }
        forceCompilation(PP, JP, RP, AP) {
          const fP = {
              clipPlane: !1,
              useInstances: !1,
              ...RP
            },
            sP = this.YM(),
            SP = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const GP = () => {
            if (!this._scene || !this._scene.Ky()) return;
            const RP = sP.clipPlane;
            if (fP.clipPlane && (sP.clipPlane = new gP.b(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let RP = !0,
                sP = null;
              if (PP.wW) {
                const JP = new lP.d(0, 0, 0, 0, 0, PP, void 0, !1, !1);
                JP.materialDefines && (JP.materialDefines._renderId = -1), this.isReadyForSubMesh(PP, JP, fP.useInstances) || (JP.effect && JP.effect.getCompilationError() && JP.effect.allFallbacksProcessed() ? sP = JP.effect.getCompilationError() : (RP = !1, setTimeout(GP, 16)))
              }
              RP && (this.allowShaderHotSwapping = SP, sP && AP && AP(sP), JP && JP(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = SP, JP && JP(this)) : setTimeout(GP, 16);
            fP.clipPlane && (sP.clipPlane = RP)
          };
          GP()
        }
        async forceCompilationAsync(PP, JP) {
          return await new Promise(((RP, AP) => {
            this.forceCompilation(PP, (() => {
              RP()
            }), JP, (PP => {
              AP(PP)
            }))
          }))
        }
        LsP(JP) {
          this.YM().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (PP._DirtyCallbackArray.length = 0, JP & PP.ImageProcessingDirtyFlag && PP._DirtyCallbackArray.push(PP._ImageProcessingDirtyCallBack), JP & PP.TextureDirtyFlag && PP._DirtyCallbackArray.push(PP._TextureDirtyCallBack), JP & PP.LightDirtyFlag && PP._DirtyCallbackArray.push(PP._LightsDirtyCallBack), JP & PP.FresnelDirtyFlag && PP._DirtyCallbackArray.push(PP._FresnelDirtyCallBack), JP & PP.AttributesDirtyFlag && PP._DirtyCallbackArray.push(PP._AttributeDirtyCallBack), JP & PP.MiscDirtyFlag && PP._DirtyCallbackArray.push(PP._MiscDirtyCallBack), JP & PP.PrePassDirtyFlag && PP._DirtyCallbackArray.push(PP._PrePassDirtyCallBack), PP._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(PP._RunDirtyCallBacks), this.YM().resetCachedMaterial())
        }
        resetDrawCache() {
          const PP = this.YM().meshes;
          for (const JP of PP)
            if (JP.wW)
              for (const PP of JP.wW) PP.ty() === this && PP.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(PP) {
          const JP = this.YM();
          if (JP.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const RP = JP.meshes;
          for (const AP of RP)
            if (AP.wW)
              for (const RP of AP.wW) {
                if ((RP.ty() || (JP._hasDefaultMaterial ? JP.defaultMaterial : null)) === this)
                  for (const JP of RP._drawWrappers) JP && JP.defines && JP.defines.markAllAsDirty && this._materialContext === JP.materialContext && PP(JP.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.YM().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const PP = this.YM().enablePrePassRenderer();
          PP && PP.LsP()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(PP._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(PP._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(PP._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(PP._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(PP._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(PP._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(PP._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(PP._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(PP._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(PP._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const PP = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.PU.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(PP)
            }))
          }
        }
        setPrePassRenderer(PP) {
          return !1
        }
        dispose(PP, JP, RP) {
          const AP = this.YM();
          if (AP.stopAnimation(this), AP.freeProcessedMaterials(), AP.removeMaterial(this), this._eventInfo.forceDisposeTextures = JP, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const PP = this._parentContainer.materials.indexOf(this);
            PP > -1 && this._parentContainer.materials.splice(PP, 1), this._parentContainer = null
          }
          if (!0 !== RP)
            if (this.meshMap)
              for (const fP in this.meshMap) {
                const PP = this.meshMap[fP];
                this._disposeMeshResources(PP)
              } else {
                const PP = AP.meshes;
                for (const JP of PP) this._disposeMeshResources(JP)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.PU.notifyObservers(this), this.PU.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(PP) {
          if (!PP) return;
          const JP = PP.geometry,
            RP = PP._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (PP.wW && RP)
              for (const AP of PP.wW) {
                const PP = AP._drawWrappers;
                for (let fP = 0; fP < PP.length; fP++) {
                  const sP = PP[fP]?.effect;
                  if (!sP) continue;
                  RP[fP] === this && (JP?._releaseVertexArrayObject(sP), AP._removeDrawWrapper(fP, !0, !0))
                }
              }
          } else JP?._releaseVertexArrayObject(this._drawWrapper.effect);
          PP.material !== this || PP.uIP || (PP.material = null)
        }
        serialize() {
          const PP = vP.d.Serialize(this);
          return PP.stencil = this.stencil.serialize(), PP.uniqueId = this.uniqueId, this._serializePlugins(PP), PP
        }
        _serializePlugins(PP) {
          if (PP.plugins = {}, this.pluginManager)
            for (const JP of this.pluginManager._plugins) JP.doNotSerialize || (PP.plugins[JP.getClassName()] = JP.serialize())
        }
        static ParseAlphaMode(PP, JP) {
          void 0 !== PP._alphaMode ? JP._alphaMode = Array.isArray(PP._alphaMode) ? [...PP._alphaMode] : [PP._alphaMode] : void 0 !== PP.alphaMode ? JP._alphaMode = Array.isArray(PP.alphaMode) ? [...PP.alphaMode] : [PP.alphaMode] : JP._alphaMode = [2]
        }
        static Parse(JP, RP, AP) {
          if (JP.customType) {
            if ("BABYLON.PBRMaterial" === JP.customType && JP.overloadedAlbedo && (JP.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return IP.e.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else JP.customType = "BABYLON.StandardMaterial";
          const fP = sP.e.Instantiate(JP.customType).Parse(JP, RP, AP);
          return fP._loadedUniqueId = JP.uniqueId, PP.ParseAlphaMode(JP, fP), fP
        }
        static _ParsePlugins(PP, JP, RP, AP) {
          if (PP.plugins)
            for (const fP in PP.plugins) {
              const SP = PP.plugins[fP];
              let GP = JP.pluginManager?.getPlugin(SP.name);
              if (!GP) {
                const PP = sP.e.Instantiate("BABYLON." + fP);
                PP && (GP = new PP(JP))
              }
              GP?.parse(SP, RP, AP)
            }
        }
      }, (() => {
        const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [(0, fP.F)()], RP = [(0, fP.F)()], xP = [(0, fP.F)()], LP = [(0, fP.F)()], HP = [(0, fP.F)()], ZP = [(0, fP.F)()], nP = [(0, fP.F)()], DP = [(0, fP.F)("alpha")], TP = [(0, fP.F)("backFaceCulling")], hP = [(0, fP.F)("textureRepetitionMode")], aP = [(0, fP.F)("textureRepetitionHexTilingParams")], YP = [(0, fP.F)("cullBackFaces")], iP = [(0, fP.F)()], WP = [(0, fP.F)()], mP = [(0, fP.F)()], OP = [(0, fP.F)()], rP = [(0, fP.F)()], XP = [(0, fP.F)()], oP = [(0, fP.F)()], NP = [(0, fP.F)()], cP = [(0, fP.F)("fogEnabled")], FP = [(0, fP.F)()], kP = [(0, fP.F)()], qP = [(0, fP.F)()], eP = [(0, fP.F)()], dP = [(0, fP.F)()], KP = [(0, fP.F)()], BP = [(0, fP.F)()], QP = [(0, fP.F)()], (0, AP.j)(PP, null, eP, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: PP => "pointsCloud" in PP,
            get: PP => PP.pointsCloud
          },
          metadata: sP
        }, null, CP), (0, AP.j)(PP, null, dP, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: PP => "fillMode" in PP,
            get: PP => PP.fillMode
          },
          metadata: sP
        }, null, CP), (0, AP.j)(PP, null, KP, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: PP => "useLogarithmicDepth" in PP,
            get: PP => PP.useLogarithmicDepth
          },
          metadata: sP
        }, null, CP), (0, AP.j)(PP, null, QP, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: PP => "transparencyMode" in PP,
            get: PP => PP.transparencyMode
          },
          metadata: sP
        }, null, CP), (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: PP => "id" in PP,
            get: PP => PP.id,
            set: (PP, JP) => {
              PP.id = JP
            }
          },
          metadata: sP
        }, MP, UP), (0, AP.j)(null, null, RP, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: PP => "uniqueId" in PP,
            get: PP => PP.uniqueId,
            set: (PP, JP) => {
              PP.uniqueId = JP
            }
          },
          metadata: sP
        }, tP, bP), (0, AP.j)(null, null, xP, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: PP => "name" in PP,
            get: PP => PP.name,
            set: (PP, JP) => {
              PP.name = JP
            }
          },
          metadata: sP
        }, VP, EP), (0, AP.j)(null, null, LP, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: PP => "metadata" in PP,
            get: PP => PP.metadata,
            set: (PP, JP) => {
              PP.metadata = JP
            }
          },
          metadata: sP
        }, uP, PJ), (0, AP.j)(null, null, HP, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: PP => "checkReadyOnEveryCall" in PP,
            get: PP => PP.checkReadyOnEveryCall,
            set: (PP, JP) => {
              PP.checkReadyOnEveryCall = JP
            }
          },
          metadata: sP
        }, JJ, RJ), (0, AP.j)(null, null, ZP, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: PP => "checkReadyOnlyOnce" in PP,
            get: PP => PP.checkReadyOnlyOnce,
            set: (PP, JP) => {
              PP.checkReadyOnlyOnce = JP
            }
          },
          metadata: sP
        }, AJ, fJ), (0, AP.j)(null, null, nP, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: PP => "state" in PP,
            get: PP => PP.state,
            set: (PP, JP) => {
              PP.state = JP
            }
          },
          metadata: sP
        }, sJ, SJ), (0, AP.j)(null, null, DP, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: PP => "_alpha" in PP,
            get: PP => PP._alpha,
            set: (PP, JP) => {
              PP._alpha = JP
            }
          },
          metadata: sP
        }, GJ, lJ), (0, AP.j)(null, null, TP, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: PP => "_backFaceCulling" in PP,
            get: PP => PP._backFaceCulling,
            set: (PP, JP) => {
              PP._backFaceCulling = JP
            }
          },
          metadata: sP
        }, wJ, IJ), (0, AP.j)(null, null, hP, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: PP => "_textureRepetitionMode" in PP,
            get: PP => PP._textureRepetitionMode,
            set: (PP, JP) => {
              PP._textureRepetitionMode = JP
            }
          },
          metadata: sP
        }, gJ, jJ), (0, AP.j)(null, null, aP, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: PP => "textureRepetitionHexTilingParams" in PP,
            get: PP => PP.textureRepetitionHexTilingParams,
            set: (PP, JP) => {
              PP.textureRepetitionHexTilingParams = JP
            }
          },
          metadata: sP
        }, vJ, yJ), (0, AP.j)(null, null, YP, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: PP => "_cullBackFaces" in PP,
            get: PP => PP._cullBackFaces,
            set: (PP, JP) => {
              PP._cullBackFaces = JP
            }
          },
          metadata: sP
        }, zJ, pJ), (0, AP.j)(null, null, iP, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: PP => "sideOrientation" in PP,
            get: PP => PP.sideOrientation,
            set: (PP, JP) => {
              PP.sideOrientation = JP
            }
          },
          metadata: sP
        }, xJ, LJ), (0, AP.j)(null, null, WP, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: PP => "_alphaMode" in PP,
            get: PP => PP._alphaMode,
            set: (PP, JP) => {
              PP._alphaMode = JP
            }
          },
          metadata: sP
        }, HJ, ZJ), (0, AP.j)(null, null, mP, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: PP => "_needDepthPrePass" in PP,
            get: PP => PP._needDepthPrePass,
            set: (PP, JP) => {
              PP._needDepthPrePass = JP
            }
          },
          metadata: sP
        }, nJ, DJ), (0, AP.j)(null, null, OP, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: PP => "disableDepthWrite" in PP,
            get: PP => PP.disableDepthWrite,
            set: (PP, JP) => {
              PP.disableDepthWrite = JP
            }
          },
          metadata: sP
        }, TJ, hJ), (0, AP.j)(null, null, rP, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: PP => "disableColorWrite" in PP,
            get: PP => PP.disableColorWrite,
            set: (PP, JP) => {
              PP.disableColorWrite = JP
            }
          },
          metadata: sP
        }, aJ, YJ), (0, AP.j)(null, null, XP, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: PP => "forceDepthWrite" in PP,
            get: PP => PP.forceDepthWrite,
            set: (PP, JP) => {
              PP.forceDepthWrite = JP
            }
          },
          metadata: sP
        }, iJ, WJ), (0, AP.j)(null, null, oP, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: PP => "depthFunction" in PP,
            get: PP => PP.depthFunction,
            set: (PP, JP) => {
              PP.depthFunction = JP
            }
          },
          metadata: sP
        }, mJ, OJ), (0, AP.j)(null, null, NP, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: PP => "separateCullingPass" in PP,
            get: PP => PP.separateCullingPass,
            set: (PP, JP) => {
              PP.separateCullingPass = JP
            }
          },
          metadata: sP
        }, rJ, XJ), (0, AP.j)(null, null, cP, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "_fogEnabled" in PP,
            get: PP => PP._fogEnabled,
            set: (PP, JP) => {
              PP._fogEnabled = JP
            }
          },
          metadata: sP
        }, oJ, NJ), (0, AP.j)(null, null, FP, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: PP => "pointSize" in PP,
            get: PP => PP.pointSize,
            set: (PP, JP) => {
              PP.pointSize = JP
            }
          },
          metadata: sP
        }, cJ, FJ), (0, AP.j)(null, null, kP, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: PP => "zOffset" in PP,
            get: PP => PP.zOffset,
            set: (PP, JP) => {
              PP.zOffset = JP
            }
          },
          metadata: sP
        }, kJ, qJ), (0, AP.j)(null, null, qP, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: PP => "zOffsetUnits" in PP,
            get: PP => PP.zOffsetUnits,
            set: (PP, JP) => {
              PP.zOffsetUnits = JP
            }
          },
          metadata: sP
        }, eJ, dJ), (0, AP.j)(null, null, BP, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: PP => "_isVertexOutputInvariant" in PP,
            get: PP => PP._isVertexOutputInvariant,
            set: (PP, JP) => {
              PP._isVertexOutputInvariant = JP
            }
          },
          metadata: sP
        }, KJ, BJ), sP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sP
        })
      })(), PP.TriangleFillMode = 0, PP.WireFrameFillMode = 1, PP.PointFillMode = 2, PP.PointListDrawMode = 3, PP.LineListDrawMode = 4, PP.LineLoopDrawMode = 5, PP.LineStripDrawMode = 6, PP.TriangleStripDrawMode = 7, PP.TriangleFanDrawMode = 8, PP.ClockWiseSideOrientation = 0, PP.CounterClockWiseSideOrientation = 1, PP.ImageProcessingDirtyFlag = 64, PP.TextureDirtyFlag = 1, PP.LightDirtyFlag = 2, PP.FresnelDirtyFlag = 4, PP.AttributesDirtyFlag = 8, PP.MiscDirtyFlag = 16, PP.PrePassDirtyFlag = 32, PP.AllDirtyFlag = 127, PP.MATERIAL_OPAQUE = 0, PP.MATERIAL_ALPHATEST = 1, PP.MATERIAL_ALPHABLEND = 2, PP.MATERIAL_ALPHATESTANDBLEND = 3, PP.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, PP.MATERIAL_NORMALBLENDMETHOD_RNM = 1, PP.LIGHTFALLOFF_PHYSICAL = 0, PP.LIGHTFALLOFF_GLTF = 1, PP.LIGHTFALLOFF_STANDARD = 2, PP.OnEventObservable = new SP.b, PP.ForceVertexOutputInvariant = !1, PP._AllDirtyCallBack = PP => PP.markAllAsDirty(), PP._ImageProcessingDirtyCallBack = PP => PP.markAsImageProcessingDirty(), PP._TextureDirtyCallBack = PP => PP.markAsTexturesDirty(), PP._FresnelDirtyCallBack = PP => PP.markAsFresnelDirty(), PP._MiscDirtyCallBack = PP => PP.markAsMiscDirty(), PP._PrePassDirtyCallBack = PP => PP.markAsPrePassDirty(), PP._LightsDirtyCallBack = PP => PP.markAsLightDirty(), PP._AttributeDirtyCallBack = PP => PP.markAsAttributesDirty(), PP._FresnelAndMiscDirtyCallBack = JP => {
        PP._FresnelDirtyCallBack(JP), PP._MiscDirtyCallBack(JP)
      }, PP._TextureAndMiscDirtyCallBack = JP => {
        PP._TextureDirtyCallBack(JP), PP._MiscDirtyCallBack(JP)
      }, PP._DirtyCallbackArray = [], PP._RunDirtyCallBacks = JP => {
        for (const RP of PP._DirtyCallbackArray) RP(JP)
      }, PP
    })();
    Object.getOwnPropertyDescriptor(LP.prototype, "pluginManager") || Object.defineProperty(LP.prototype, "pluginManager", (0, xP.h)("Material", "pluginManager"))
  },
  44891: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP
    });
    var AP = RP(44448);
    class fP {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(PP) {
        this._DiffuseTextureEnabled !== PP && (this._DiffuseTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(PP) {
        this._BaseWeightTextureEnabled !== PP && (this._BaseWeightTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(PP) {
        this._BaseDiffuseRoughnessTextureEnabled !== PP && (this._BaseDiffuseRoughnessTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(PP) {
        this._DetailTextureEnabled !== PP && (this._DetailTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(PP) {
        this._DecalMapEnabled !== PP && (this._DecalMapEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(PP) {
        this._AmbientTextureEnabled !== PP && (this._AmbientTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(PP) {
        this._OpacityTextureEnabled !== PP && (this._OpacityTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(PP) {
        this._ReflectionTextureEnabled !== PP && (this._ReflectionTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(PP) {
        this._EmissiveTextureEnabled !== PP && (this._EmissiveTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(PP) {
        this._SpecularTextureEnabled !== PP && (this._SpecularTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(PP) {
        this._BumpTextureEnabled !== PP && (this._BumpTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(PP) {
        this._LightmapTextureEnabled !== PP && (this._LightmapTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(PP) {
        this._RefractionTextureEnabled !== PP && (this._RefractionTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(PP) {
        this._ColorGradingTextureEnabled !== PP && (this._ColorGradingTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(PP) {
        this._FresnelEnabled !== PP && (this._FresnelEnabled = PP, AP.d.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(PP) {
        this._ClearCoatTextureEnabled !== PP && (this._ClearCoatTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(PP) {
        this._ClearCoatBumpTextureEnabled !== PP && (this._ClearCoatBumpTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(PP) {
        this._ClearCoatTintTextureEnabled !== PP && (this._ClearCoatTintTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(PP) {
        this._SheenTextureEnabled !== PP && (this._SheenTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(PP) {
        this._AnisotropicTextureEnabled !== PP && (this._AnisotropicTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(PP) {
        this._ThicknessTextureEnabled !== PP && (this._ThicknessTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(PP) {
        this._RefractionIntensityTextureEnabled !== PP && (this._RefractionIntensityTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(PP) {
        this._TranslucencyIntensityTextureEnabled !== PP && (this._TranslucencyIntensityTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(PP) {
        this._TranslucencyColorTextureEnabled !== PP && (this._TranslucencyColorTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(PP) {
        this._IridescenceTextureEnabled !== PP && (this._IridescenceTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
      }
    }
    fP._DiffuseTextureEnabled = !0, fP._BaseWeightTextureEnabled = !0, fP._BaseDiffuseRoughnessTextureEnabled = !0, fP._DetailTextureEnabled = !0, fP._DecalMapEnabled = !0, fP._AmbientTextureEnabled = !0, fP._OpacityTextureEnabled = !0, fP._ReflectionTextureEnabled = !0, fP._EmissiveTextureEnabled = !0, fP._SpecularTextureEnabled = !0, fP._BumpTextureEnabled = !0, fP._LightmapTextureEnabled = !0, fP._RefractionTextureEnabled = !0, fP._ColorGradingTextureEnabled = !0, fP._FresnelEnabled = !0, fP._ClearCoatTextureEnabled = !0, fP._ClearCoatBumpTextureEnabled = !0, fP._ClearCoatTintTextureEnabled = !0, fP._SheenTextureEnabled = !0, fP._AnisotropicTextureEnabled = !0, fP._ThicknessTextureEnabled = !0, fP._RefractionIntensityTextureEnabled = !0, fP._TranslucencyIntensityTextureEnabled = !0, fP._TranslucencyColorTextureEnabled = !0, fP._IridescenceTextureEnabled = !0
  },
  44875: (PP, JP, RP) => {
    RP.d(JP, {
      $: () => BP,
      B: () => nP,
      E: () => iP,
      I: () => WP,
      K: () => vP,
      L: () => jP,
      P: () => dP,
      R: () => cP,
      T: () => oP,
      U: () => XP,
      W: () => HP,
      Y: () => OP,
      Z: () => KP,
      b: () => rP,
      bb: () => QP,
      cb: () => tP,
      d: () => DP,
      e: () => gP,
      fb: () => MP,
      h: () => xP,
      hb: () => UP,
      ib: () => yP,
      l: () => LP,
      p: () => YP,
      s: () => lP,
      t: () => zP,
      u: () => pP,
      y: () => ZP,
      z: () => mP
    });
    var AP = RP(42702),
      fP = RP(40988),
      sP = RP(44748),
      SP = RP(44884),
      GP = RP(44891);

    function lP(PP, JP, RP) {
      if (!PP || PP.LOGARITHMICDEPTH || PP.indexOf && PP.indexOf("LOGARITHMICDEPTH") >= 0) {
        const PP = RP.activeCamera;
        1 === PP.mode && AP.e.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), JP.setFloat("logarithmicDepthConstant", 2 / (Math.log(PP.maxZ + 1) / Math.LN2))
      }
    }
    const wP = {
        r: 0,
        g: 0,
        b: 0
      },
      IP = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function gP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      RP && PP.fogEnabled && (!JP || JP.applyFog) && 0 !== PP.fogMode && (RP.setFloat4("vFogInfos", PP.fogMode, PP.fogStart, PP.fogEnd, PP.fogDensity), AP ? (PP.fogColor.toLinearSpaceToRef(wP, PP.Ky().useExactSrgbConversions), RP.setColor3("vFogColor", wP)) : RP.setColor3("vFogColor", PP.fogColor))
    }

    function jP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
      const gP = PP.numMaxInfluencers || PP.numInfluencers;
      return gP <= 0 ? 0 : (JP.push("#define MORPHTARGETS"), PP.hasPositions && JP.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), PP.hasNormals && JP.push("#define MORPHTARGETTEXTURE_HASNORMALS"), PP.hasTangents && JP.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), PP.hasUVs && JP.push("#define MORPHTARGETTEXTURE_HASUVS"), PP.hasUV2s && JP.push("#define MORPHTARGETTEXTURE_HASUV2S"), PP.hasColors && JP.push("#define MORPHTARGETTEXTURE_HASCOLORS"), PP.supportsPositions && fP && JP.push("#define MORPHTARGETS_POSITION"), PP.supportsNormals && sP && JP.push("#define MORPHTARGETS_NORMAL"), PP.supportsTangents && SP && JP.push("#define MORPHTARGETS_TANGENT"), PP.supportsUVs && GP && JP.push("#define MORPHTARGETS_UV"), PP.supportsUV2s && lP && JP.push("#define MORPHTARGETS_UV2"), PP.supportsColors && wP && JP.push("#define MORPHTARGETS_COLOR"), JP.push("#define NUM_MORPH_INFLUENCERS " + gP), PP.isUsingTextureForTargets && JP.push("#define MORPHTARGETS_TEXTURE"), IP.NUM_MORPH_INFLUENCERS = gP, IP.NORMAL = sP, IP.TANGENT = SP, IP.UV = GP, IP.UV2 = lP, IP.COLOR = wP, vP(RP, AP, IP, fP), gP)
    }

    function vP(PP, JP, RP) {
      let sP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const SP = RP.NUM_MORPH_INFLUENCERS;
      if (SP > 0 && fP.b.LastCreatedEngine) {
        const GP = fP.b.LastCreatedEngine.getCaps().maxVertexAttribs,
          lP = JP.morphTargetManager;
        if (lP?.isUsingTextureForTargets) return;
        const wP = lP && lP.supportsPositions && sP,
          IP = lP && lP.supportsNormals && RP.NORMAL,
          gP = lP && lP.supportsTangents && RP.TANGENT,
          jP = lP && lP.supportsUVs && RP.UV1,
          vP = lP && lP.supportsUV2s && RP.UV2,
          yP = lP && lP.supportsColors && RP.VERTEXCOLOR;
        for (let RP = 0; RP < SP; RP++) wP && PP.push("position" + RP), IP && PP.push("normal" + RP), gP && PP.push("tangent" + RP), jP && PP.push("uv_" + RP), vP && PP.push("uv2_" + RP), yP && PP.push("color" + RP), PP.length > GP && AP.e.Error("Cannot add more vertex attributes for mesh " + JP.name)
      }
    }

    function yP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      PP.push("world0"), PP.push("world1"), PP.push("world2"), PP.push("world3"), JP && (PP.push("previousWorld0"), PP.push("previousWorld1"), PP.push("previousWorld2"), PP.push("previousWorld3"))
    }

    function zP(PP, JP) {
      const RP = PP.morphTargetManager;
      PP && RP && JP.setFloatArray("morphTargetInfluences", RP.influences)
    }

    function pP(PP, JP) {
      JP.bindToEffect(PP, "Scene")
    }

    function xP(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        lP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        wP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        IP = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        gP = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        jP = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (PP.texturesEnabled && fP && GP.e.ReflectionTextureEnabled) {
        if (RP.fAP("reflectionMatrix", fP.getReflectionTextureMatrix()), RP.updateFloat2("vReflectionInfos", fP.level * PP.iblIntensity, jP), lP && fP.boundingBoxSize) {
          const PP = fP;
          RP.updateVector3("vReflectionPosition", PP.boundingBoxPosition), RP.updateVector3("vReflectionSize", PP.boundingBoxSize)
        }
        if (sP) {
          const PP = fP.getSize().width;
          RP.updateFloat2("vReflectionFilteringInfo", PP, Math.log2(PP))
        }
        if (IP && !JP.USEIRRADIANCEMAP) {
          const PP = fP.sphericalPolynomial;
          if (JP.USESPHERICALFROMREFLECTIONMAP && PP)
            if (JP.SPHERICAL_HARMONICS) {
              const JP = PP.preScaledHarmonics;
              RP.updateVector3("vSphericalL00", JP.l00), RP.updateVector3("vSphericalL1_1", JP.l1_1), RP.updateVector3("vSphericalL10", JP.l10), RP.updateVector3("vSphericalL11", JP.l11), RP.updateVector3("vSphericalL2_2", JP.l2_2), RP.updateVector3("vSphericalL2_1", JP.l2_1), RP.updateVector3("vSphericalL20", JP.l20), RP.updateVector3("vSphericalL21", JP.l21), RP.updateVector3("vSphericalL22", JP.l22)
            } else RP.updateFloat3("vSphericalX", PP.x.x, PP.x.y, PP.x.z), RP.updateFloat3("vSphericalY", PP.y.x, PP.y.y, PP.y.z), RP.updateFloat3("vSphericalZ", PP.z.x, PP.z.y, PP.z.z), RP.updateFloat3("vSphericalXX_ZZ", PP.xx.x - PP.zz.x, PP.xx.y - PP.zz.y, PP.xx.z - PP.zz.z), RP.updateFloat3("vSphericalYY_ZZ", PP.yy.x - PP.zz.x, PP.yy.y - PP.zz.y, PP.yy.z - PP.zz.z), RP.updateFloat3("vSphericalZZ", PP.zz.x, PP.zz.y, PP.zz.z), RP.updateFloat3("vSphericalXY", PP.xy.x, PP.xy.y, PP.xy.z), RP.updateFloat3("vSphericalYZ", PP.yz.x, PP.yz.y, PP.yz.z), RP.updateFloat3("vSphericalZX", PP.zx.x, PP.zx.y, PP.zx.z)
        } else wP && JP.USEIRRADIANCEMAP && JP.USE_IRRADIANCE_DOMINANT_DIRECTION && fP.irradianceTexture && RP.updateVector3("vReflectionDominantDirection", fP.irradianceTexture._dominantDirection);
        SP && RP.updateFloat3("vReflectionMicrosurfaceInfos", fP.getSize().width, fP.lodGenerationScale, fP.lodGenerationOffset)
      }
      gP && RP.updateColor3("vReflectionColor", AP)
    }

    function LP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (AP && GP.e.ReflectionTextureEnabled) {
        JP.LODBASEDMICROSFURACE ? RP.setTexture("reflectionSampler", AP) : (RP.setTexture("reflectionSampler", AP._lodTextureMid || AP), RP.setTexture("reflectionSamplerLow", AP._lodTextureLow || AP), RP.setTexture("reflectionSamplerHigh", AP._lodTextureHigh || AP)), JP.USEIRRADIANCEMAP && RP.setTexture("irradianceSampler", AP.irradianceTexture);
        const sP = PP.iblCdfGenerator;
        fP && sP && RP.setTexture("icdfSampler", sP.getIcdfTexture())
      }
    }

    function HP(PP, JP, RP) {
      JP._needUVs = !0, JP[RP] = !0, PP.optimizeUVAllocation && PP.getTextureMatrix().isIdentityAs3x2() ? (JP[RP + "DIRECTUV"] = PP.coordinatesIndex + 1, JP["MAINUV" + (PP.coordinatesIndex + 1)] = !0) : JP[RP + "DIRECTUV"] = 0
    }

    function ZP(PP, JP, RP) {
      const AP = PP.getTextureMatrix();
      JP.fAP(RP + "Matrix", AP)
    }

    function nP(PP, JP, RP) {
      RP.BAKED_VERTEX_ANIMATION_TEXTURE && RP.INSTANCES && PP.push("bakedVertexAnimationSettingsInstanced")
    }

    function DP(PP, JP, RP) {
      var AP;
      if (JP && PP && (PP.computeBonesUsingShaders && JP._bonesComputationForcedToCPU && (PP.computeBonesUsingShaders = !1), PP.useBones && PP.computeBonesUsingShaders && PP.skeleton)) {
        const fP = PP.skeleton;
        if (fP.isUsingTextureForMatrices && JP.getUniformIndex("boneTextureInfo") > -1) {
          const RP = fP.getTransformMatrixTexture(PP);
          JP.setTexture("boneSampler", RP), JP.setFloat2("boneTextureInfo", fP._textureWidth, fP._textureHeight)
        } else {
          const sP = fP.getTransformMatrices(PP);
          sP && (JP.setMatrices("mBones", sP), RP && PP.YM().prePassRenderer && PP.YM().prePassRenderer.getIndex(2) && (RP.previousBones[PP.uniqueId] || (RP.previousBones[PP.uniqueId] = sP.slice()), JP.setMatrices("mPreviousBones", RP.previousBones[PP.uniqueId]), AP = sP, RP.previousBones[PP.uniqueId].set(AP)))
        }
      }
    }

    function TP(PP, JP, RP, AP, fP) {
      let sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      PP._bindLight(JP, RP, AP, fP, sP)
    }
    const hP = 4,
      aP = new WeakMap;

    function YP(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const sP = Math.min(JP.lightSources.length, fP);
      for (let SP = 0; SP < sP; SP++) {
        TP(JP.lightSources[SP], SP, PP, RP, "boolean" === typeof AP ? AP : AP.SPECULARTERM, JP.receiveShadows)
      }
    }

    function iP(PP, JP, RP, AP) {
      RP.NUM_BONE_INFLUENCERS > 0 && (AP.addCPUSkinningFallback(0, JP), PP.push("matricesIndices"), PP.push("matricesWeights"), RP.NUM_BONE_INFLUENCERS > 4 && (PP.push("matricesIndicesExtra"), PP.push("matricesWeightsExtra")))
    }

    function WP(PP, JP) {
      (JP.INSTANCES || JP.THIN_INSTANCES) && yP(PP, !!JP.PREPASS_VELOCITY), JP.INSTANCESCOLOR && PP.push("instanceColor")
    }

    function mP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fP = 0;
      for (let sP = 0; sP < RP && PP["LIGHT" + sP]; sP++) sP > 0 && (fP = AP + sP, JP.addFallback(fP, "LIGHT" + sP)), PP.SHADOWS || (PP["SHADOW" + sP] && JP.addFallback(AP, "SHADOW" + sP), PP["SHADOWPCF" + sP] && JP.addFallback(AP, "SHADOWPCF" + sP), PP["SHADOWPCSS" + sP] && JP.addFallback(AP, "SHADOWPCSS" + sP), PP["SHADOWPOISSON" + sP] && JP.addFallback(AP, "SHADOWPOISSON" + sP), PP["SHADOWESM" + sP] && JP.addFallback(AP, "SHADOWESM" + sP), PP["SHADOWCLOSEESM" + sP] && JP.addFallback(AP, "SHADOWCLOSEESM" + sP));
      return fP
    }

    function OP(PP, JP, RP, AP, fP, sP, SP) {
      let GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        wP = arguments.length > 9 ? arguments[9] : void 0,
        IP = arguments.length > 10 ? arguments[10] : void 0;
      if (SP._areMiscDirty) {
        SP.LOGARITHMICDEPTH = RP, SP.POINTSIZE = AP, SP.FOG = fP && function(PP, JP) {
          return JP.fogEnabled && PP.applyFog && 0 !== JP.fogMode
        }(PP, JP), SP.NONUNIFORMSCALING = PP.nonUniformScaling, SP.ALPHATEST = sP, SP.DECAL_AFTER_DETAIL = GP, SP.USE_VERTEX_PULLING = lP, SP.RIGHT_HANDED = JP.useRightHandedSystem;
        const gP = lP ? wP?.geometry?.getIndexBuffer() : null,
          jP = !!wP && wP.isUnIndexed;
        SP.VERTEX_PULLING_USE_INDEX_BUFFER = !!gP && !jP, SP.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!gP || jP) && gP.is32Bits, SP.VERTEXOUTPUT_INVARIANT = !!IP
      }
    }

    function rP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!PP.lightsEnabled || AP) return !0;
      const fP = JP.lightSources,
        sP = Math.min(fP.length, RP);
      for (let SP = 0; SP < sP; SP++)
        if (!fP[SP].areLightTexturesReady()) return !1;
      return !0
    }

    function XP(PP, JP, RP, fP) {
      let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!RP._areLightsDirty) return RP._needNormals;
      const GP = sP;
      sP = function(PP, JP) {
        const RP = PP.Ky().getCaps().maxUniformBuffersPerShaderStage;
        if (null == RP) return JP;
        const AP = Math.max(RP - hP, 1);
        return Math.min(JP, AP)
      }(PP, sP);
      let lP = 0;
      const wP = {
        needNormals: RP._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (PP.lightsEnabled && !SP) {
        JP.lightSources.length > sP && sP < GP && function(PP, JP, RP, fP) {
          let sP = aP.get(PP);
          sP || (sP = new Set, aP.set(PP, sP)), sP.has(fP) || (sP.add(fP), AP.e.Warn(`maxSimultaneousLights is ${JP} but this engine supports at most ${RP} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${fP} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${fP+hP} uniform buffers, over the device limit of ${PP.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${RP}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${RP} or less to silence this warning.`))
        }(PP.Ky(), GP, sP, Math.min(JP.lightSources.length, GP));
        for (const AP of JP.lightSources)
          if (NP(PP, JP, AP, lP, RP, fP, wP), lP++, lP === sP) break
      }
      RP.SPECULARTERM = wP.specularEnabled, RP.SHADOWS = wP.shadowEnabled;
      const IP = Math.max(sP, RP.MAXLIGHTCOUNT || 0);
      for (let AP = lP; AP < IP; AP++) void 0 !== RP["LIGHT" + AP] && (RP["LIGHT" + AP] = !1, RP["HEMILIGHT" + AP] = !1, RP["POINTLIGHT" + AP] = !1, RP["DIRLIGHT" + AP] = !1, RP["SPOTLIGHT" + AP] = !1, RP["AREALIGHT" + AP] = !1, RP["CLUSTLIGHT" + AP] = !1, RP["SHADOW" + AP] = !1, RP["SHADOWCSM" + AP] = !1, RP["SHADOWCSMDEBUG" + AP] = !1, RP["SHADOWCSMNUM_CASCADES" + AP] = !1, RP["SHADOWCSMUSESHADOWMAXZ" + AP] = !1, RP["SHADOWCSMNOBLEND" + AP] = !1, RP["SHADOWCSM_RIGHTHANDED" + AP] = !1, RP["SHADOWPCF" + AP] = !1, RP["SHADOWPCSS" + AP] = !1, RP["SHADOWPOISSON" + AP] = !1, RP["SHADOWESM" + AP] = !1, RP["SHADOWCLOSEESM" + AP] = !1, RP["SHADOWCUBE" + AP] = !1, RP["SHADOWLOWQUALITY" + AP] = !1, RP["SHADOWMEDIUMQUALITY" + AP] = !1);
      RP.LIGHTCOUNT = lP, RP.MAXLIGHTCOUNT = sP;
      const gP = PP.Ky().getCaps();
      return void 0 === RP.SHADOWFLOAT && (wP.needRebuild = !0), RP.SHADOWFLOAT = wP.shadowEnabled && (gP.textureFloatRender && gP.textureFloatLinearFiltering || gP.textureHalfFloatRender && gP.textureHalfFloatLinearFiltering), RP.LIGHTMAPEXCLUDED = wP.lightmapMode, wP.needRebuild && RP.rebuild(), wP.needNormals
    }

    function oP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (JP && GP.e.ReflectionTextureEnabled) {
        if (!JP.isReadyOrNotBlocking()) return !1;
        RP._needNormals = !0, RP.REFLECTION = !0, RP.GAMMAREFLECTION = JP.gammaSpace, RP.RGBDREFLECTION = JP.isRGBD, RP.LODINREFLECTIONALPHA = JP.lodLevelInAlpha, RP.LINEARSPECULARREFLECTION = JP.linearSpecularLOD, RP.USEIRRADIANCEMAP = !1, RP.LODBASEDMICROSFURACE = PP.Ky().getCaps().textureLOD;
        const SP = PP.Ky();
        switch (AP && fP > 0 ? (RP.NUM_SAMPLES = "" + fP, SP._features.needTypeSuffixInShaderConstants && (RP.NUM_SAMPLES = RP.NUM_SAMPLES + "u"), RP.REALTIME_FILTERING = !0, PP.iblCdfGenerator && (RP.IBL_CDF_FILTERING = !0)) : RP.REALTIME_FILTERING = !1, RP.INVERTCUBICMAP = 6 === JP.coordinatesMode, RP.REFLECTIONMAP_3D = JP.isCube, RP.REFLECTIONMAP_OPPOSITEZ = RP.REFLECTIONMAP_3D && PP.useRightHandedSystem ? !JP.invertZ : JP.invertZ, RP.REFLECTIONMAP_CUBIC = !1, RP.REFLECTIONMAP_EXPLICIT = !1, RP.REFLECTIONMAP_PLANAR = !1, RP.REFLECTIONMAP_PROJECTION = !1, RP.REFLECTIONMAP_SKYBOX = !1, RP.REFLECTIONMAP_SPHERICAL = !1, RP.REFLECTIONMAP_EQUIRECTANGULAR = !1, RP.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, RP.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, JP.coordinatesMode) {
          case 0:
            RP.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            RP.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            RP.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            RP.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            RP.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            RP.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            RP.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            RP.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            RP.REFLECTIONMAP_CUBIC = !0, RP.USE_LOCAL_REFLECTIONMAP_CUBIC = !!JP.boundingBoxSize
        }
        5 !== JP.coordinatesMode && (JP.irradianceTexture ? (RP.USEIRRADIANCEMAP = !0, RP.USESPHERICALFROMREFLECTIONMAP = !1, RP.USESPHERICALINVERTEX = !1, JP.irradianceTexture._dominantDirection ? RP.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : RP.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : JP.isCube && (RP.USESPHERICALFROMREFLECTIONMAP = !0, RP.USEIRRADIANCEMAP = !1, RP.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, RP.USESPHERICALINVERTEX = sP))
      } else RP.REFLECTION = !1, RP.REFLECTIONMAP_3D = !1, RP.REFLECTIONMAP_SPHERICAL = !1, RP.REFLECTIONMAP_PLANAR = !1, RP.REFLECTIONMAP_CUBIC = !1, RP.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, RP.REFLECTIONMAP_PROJECTION = !1, RP.REFLECTIONMAP_SKYBOX = !1, RP.REFLECTIONMAP_EXPLICIT = !1, RP.REFLECTIONMAP_EQUIRECTANGULAR = !1, RP.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, RP.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, RP.INVERTCUBICMAP = !1, RP.USESPHERICALFROMREFLECTIONMAP = !1, RP.USEIRRADIANCEMAP = !1, RP.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, RP.USESPHERICALINVERTEX = !1, RP.REFLECTIONMAP_OPPOSITEZ = !1, RP.LODINREFLECTIONALPHA = !1, RP.GAMMAREFLECTION = !1, RP.RGBDREFLECTION = !1, RP.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function NP(PP, JP, RP, AP, fP, SP, GP) {
      switch (GP.needNormals = !0, void 0 === fP["LIGHT" + AP] && (GP.needRebuild = !0), fP["LIGHT" + AP] = !0, fP["SPOTLIGHT" + AP] = !1, fP["HEMILIGHT" + AP] = !1, fP["POINTLIGHT" + AP] = !1, fP["DIRLIGHT" + AP] = !1, fP["AREALIGHT" + AP] = !1, fP["CLUSTLIGHT" + AP] = !1, RP.prepareLightSpecificDefines(fP, AP), fP["LIGHT_FALLOFF_PHYSICAL" + AP] = !1, fP["LIGHT_FALLOFF_GLTF" + AP] = !1, fP["LIGHT_FALLOFF_STANDARD" + AP] = !1, RP.falloffType) {
        case sP.b.FALLOFF_GLTF:
          fP["LIGHT_FALLOFF_GLTF" + AP] = !0;
          break;
        case sP.b.FALLOFF_PHYSICAL:
          fP["LIGHT_FALLOFF_PHYSICAL" + AP] = !0;
          break;
        case sP.b.FALLOFF_STANDARD:
          fP["LIGHT_FALLOFF_STANDARD" + AP] = !0
      }
      if (SP && !RP.specular.equalsFloats(0, 0, 0) && (GP.specularEnabled = !0), fP["SHADOW" + AP] = !1, fP["SHADOWCSM" + AP] = !1, fP["SHADOWCSMDEBUG" + AP] = !1, fP["SHADOWCSMNUM_CASCADES" + AP] = !1, fP["SHADOWCSMUSESHADOWMAXZ" + AP] = !1, fP["SHADOWCSMNOBLEND" + AP] = !1, fP["SHADOWCSM_RIGHTHANDED" + AP] = !1, fP["SHADOWPCF" + AP] = !1, fP["SHADOWPCSS" + AP] = !1, fP["SHADOWPOISSON" + AP] = !1, fP["SHADOWESM" + AP] = !1, fP["SHADOWCLOSEESM" + AP] = !1, fP["SHADOWCUBE" + AP] = !1, fP["SHADOWLOWQUALITY" + AP] = !1, fP["SHADOWMEDIUMQUALITY" + AP] = !1, JP && JP.receiveShadows && PP.shadowsEnabled && RP.shadowEnabled) {
        const JP = RP.getShadowGenerator(PP.activeCamera) ?? RP.getShadowGenerator();
        if (JP) {
          const PP = JP.getShadowMap();
          PP && PP.renderList && PP.renderList.length > 0 && (GP.shadowEnabled = !0, JP.prepareDefines(fP, AP))
        }
      }
      RP.lightmapMode != sP.b.LIGHTMAP_DEFAULT ? (GP.lightmapMode = !0, fP["LIGHTMAPEXCLUDED" + AP] = !0, fP["LIGHTMAPNOSPECULAR" + AP] = RP.lightmapMode == sP.b.LIGHTMAP_SHADOWSONLY) : (fP["LIGHTMAPEXCLUDED" + AP] = !1, fP["LIGHTMAPNOSPECULAR" + AP] = !1)
    }

    function cP(PP, JP, RP, AP, fP) {
      let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        GP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        lP = function(PP, JP) {
          let RP = !1;
          if (PP.activeCamera) {
            const AP = JP.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              fP = JP.CAMERA_PERSPECTIVE ? 1 : 0,
              sP = 1 === PP.activeCamera.mode ? 1 : 0,
              SP = 0 === PP.activeCamera.mode ? 1 : 0;
            (AP ^ sP || fP ^ SP) && (JP.CAMERA_ORTHOGRAPHIC = 1 === sP, JP.CAMERA_PERSPECTIVE = 1 === SP, RP = !0)
          }
          return RP
        }(PP, AP);
      !1 !== sP && (lP = (0, SP.k)(RP, PP, AP)), AP.DEPTHPREPASS !== !JP.getColorWrite() && (AP.DEPTHPREPASS = !AP.DEPTHPREPASS, lP = !0), AP.INSTANCES !== fP && (AP.INSTANCES = fP, lP = !0), AP.THIN_INSTANCES !== GP && (AP.THIN_INSTANCES = GP, lP = !0), lP && AP.markAsUnprocessed()
    }
    const FP = 40,
      kP = 64,
      qP = new WeakMap,
      eP = new WeakSet;

    function dP(PP, JP, RP, fP) {
      let sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        SP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        GP = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!JP._areAttributesDirty && JP._needNormals === JP._normals && JP._needUVs === JP._uvs) return !1;
      JP._normals = JP._needNormals, JP._uvs = JP._needUVs, JP.NORMAL = JP._needNormals && PP.isVerticesDataPresent("normal"), JP._needNormals && PP.isVerticesDataPresent("tangent") && (JP.TANGENT = !0);
      for (let AP = 1; AP <= 6; ++AP) JP["UV" + AP] = !!JP._needUVs && PP.isVerticesDataPresent(`uv${1===AP?"":AP}`);
      if (RP) {
        const RP = PP.useVertexColors && PP.isVerticesDataPresent("color");
        JP.VERTEXCOLOR = RP, JP.VERTEXALPHA = PP.hasVertexAlpha && RP && SP
      }
      return PP.isVerticesDataPresent("instanceColor") && (PP.EIP || PP.hasThinInstances) && (JP.INSTANCESCOLOR = !0), fP && function(PP, JP) {
        if (PP.useBones && PP.computeBonesUsingShaders && PP.skeleton) {
          JP.NUM_BONE_INFLUENCERS = PP.numBoneInfluencers;
          const RP = void 0 !== JP.BONETEXTURE;
          if (PP.skeleton.isUsingTextureForMatrices && RP) JP.BONETEXTURE = !0;
          else {
            JP.BonesPerMesh = PP.skeleton.bones.length + 1, JP.BONETEXTURE = !RP && void 0;
            const fP = PP.YM(),
              sP = fP.prePassRenderer;
            if (sP && sP.enabled) {
              const RP = -1 === sP.excludedSkinnedMesh.indexOf(PP);
              JP.BONES_VELOCITY_ENABLED = RP
            }
            const SP = !0 === JP.MULTIVIEW,
              GP = 2 * JP.BonesPerMesh + (SP ? 1 : 0);
            if (qP.get(PP.skeleton) !== GP) {
              qP.set(PP.skeleton, GP);
              const RP = fP.Ky().getCaps().maxVertexUniformVectors;
              if (RP && !eP.has(PP.skeleton)) {
                const fP = 4 * JP.BonesPerMesh,
                  sP = SP ? kP : FP,
                  GP = Math.max(RP - sP, 0);
                (fP > GP || SP && 3 * fP > RP) && (eP.add(PP.skeleton), AP.e.Warn(`Skeleton "${PP.skeleton.name}": ${PP.skeleton.bones.length} bones stored as vertex uniforms use ${fP} of ~${GP} usable uniform vectors${SP?" (multiview)":""} on a device reporting ${RP}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else JP.NUM_BONE_INFLUENCERS = 0, JP.BonesPerMesh = 0, void 0 !== JP.BONETEXTURE && (JP.BONETEXTURE = !1)
      }(PP, JP), sP && function(PP, JP) {
        const RP = PP.morphTargetManager;
        RP ? (JP.MORPHTARGETS_UV = RP.supportsUVs && JP.UV1, JP.MORPHTARGETS_UV2 = RP.supportsUV2s && JP.UV2, JP.MORPHTARGETS_TANGENT = RP.supportsTangents && JP.TANGENT, JP.MORPHTARGETS_NORMAL = RP.supportsNormals && JP.NORMAL, JP.MORPHTARGETS_POSITION = RP.supportsPositions, JP.MORPHTARGETS_COLOR = RP.supportsColors, JP.MORPHTARGETTEXTURE_HASUVS = RP.hasUVs, JP.MORPHTARGETTEXTURE_HASUV2S = RP.hasUV2s, JP.MORPHTARGETTEXTURE_HASTANGENTS = RP.hasTangents, JP.MORPHTARGETTEXTURE_HASNORMALS = RP.hasNormals, JP.MORPHTARGETTEXTURE_HASPOSITIONS = RP.hasPositions, JP.MORPHTARGETTEXTURE_HASCOLORS = RP.hasColors, JP.NUM_MORPH_INFLUENCERS = RP.numMaxInfluencers || RP.numInfluencers, JP.MORPHTARGETS = JP.NUM_MORPH_INFLUENCERS > 0, JP.MORPHTARGETS_TEXTURE = RP.isUsingTextureForTargets) : (JP.MORPHTARGETS_UV = !1, JP.MORPHTARGETS_UV2 = !1, JP.MORPHTARGETS_TANGENT = !1, JP.MORPHTARGETS_NORMAL = !1, JP.MORPHTARGETS_POSITION = !1, JP.MORPHTARGETS_COLOR = !1, JP.MORPHTARGETTEXTURE_HASUVS = !1, JP.MORPHTARGETTEXTURE_HASUV2S = !1, JP.MORPHTARGETTEXTURE_HASTANGENTS = !1, JP.MORPHTARGETTEXTURE_HASNORMALS = !1, JP.MORPHTARGETTEXTURE_HASPOSITIONS = !1, JP.MORPHTARGETTEXTURE_HAS_COLORS = !1, JP.MORPHTARGETS = !1, JP.NUM_MORPH_INFLUENCERS = 0)
      }(PP, JP), GP && function(PP, JP) {
        const RP = PP.bakedVertexAnimationManager;
        JP.BAKED_VERTEX_ANIMATION_TEXTURE = !(!RP || !RP.isEnabled)
      }(PP, JP), !0
    }

    function KP(PP, JP) {
      if (PP.activeCamera) {
        const RP = JP.MULTIVIEW;
        JP.MULTIVIEW = null !== PP.activeCamera.outputRenderTarget && PP.activeCamera.outputRenderTarget.getViewCount() > 1, JP.MULTIVIEW != RP && JP.markAsUnprocessed()
      }
    }

    function BP(PP, JP, RP) {
      const AP = JP.ORDER_INDEPENDENT_TRANSPARENCY,
        fP = JP.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      JP.ORDER_INDEPENDENT_TRANSPARENCY = PP.useOrderIndependentTransparency && RP, JP.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !PP.Ky().getCaps().textureFloatLinearFiltering, AP === JP.ORDER_INDEPENDENT_TRANSPARENCY && fP === JP.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || JP.markAsUnprocessed()
    }

    function QP(PP, JP, RP) {
      const AP = JP.PREPASS;
      if (!JP._arePrePassDirty) return;
      const fP = [{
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
      if (PP.prePassRenderer && PP.prePassRenderer.enabled && RP) {
        JP.PREPASS = !0, JP.SCENE_MRT_COUNT = PP.prePassRenderer.mrtCount, JP.PREPASS_NORMAL_WORLDSPACE = PP.prePassRenderer.generateNormalsInWorldSpace, JP.PREPASS_COLOR = !0, JP.PREPASS_COLOR_INDEX = 0;
        for (let RP = 0; RP < fP.length; RP++) {
          const AP = PP.prePassRenderer.getIndex(fP[RP].type); - 1 !== AP ? (JP[fP[RP].define] = !0, JP[fP[RP].index] = AP) : JP[fP[RP].define] = !1
        }
      } else {
        JP.PREPASS = !1;
        for (let PP = 0; PP < fP.length; PP++) JP[fP[PP].define] = !1
      }
      JP.PREPASS != AP && (JP.markAsUnprocessed(), JP.markAsImageProcessingDirty())
    }

    function CP(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        wP = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      fP && fP.push("Light" + PP), sP || (JP.push("vLightData" + PP, "vLightDiffuse" + PP, "vLightSpecular" + PP, "vLightDirection" + PP, "vLightWidth" + PP, "vLightHeight" + PP, "vLightFalloff" + PP, "vLightGround" + PP, "vSliceData" + PP, "vSliceRanges" + PP, "lightMatrix" + PP, "shadowsInfo" + PP, "depthValues" + PP), RP.push("shadowTexture" + PP), RP.push("depthTexture" + PP), JP.push("viewFrustumZ" + PP, "cascadeBlendFactor" + PP, "lightSizeUVCorrection" + PP, "depthCorrection" + PP, "penumbraDarkness" + PP, "frustumLengths" + PP), AP && (RP.push("projectionLightTexture" + PP), JP.push("textureProjectionMatrix" + PP)), SP && RP.push("iesLightTexture" + PP), lP && RP.push("rectAreaLightEmissionTexture" + PP), GP && (RP.push("lightDataTexture" + PP), wP || RP.push("tileMaskTexture" + PP)))
    }

    function MP(PP, JP, RP) {
      const AP = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      RP && AP.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), PP.push(...AP);
      JP.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function UP(PP, JP, RP) {
      let AP, fP, sP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        SP = null;
      if (PP.uniformsNames) {
        const GP = PP;
        AP = GP.uniformsNames, fP = GP.uniformBuffersNames, JP = GP.samplers, RP = GP.defines, sP = GP.maxSimultaneousLights || 0, SP = GP.shaderLanguage ?? null
      } else AP = PP, JP || (JP = []);
      for (let GP = 0; GP < sP && RP["LIGHT" + GP]; GP++) CP(GP, AP, JP, RP["PROJECTEDLIGHTTEXTURE" + GP], fP, !1, RP["IESLIGHTTEXTURE" + GP], RP["CLUSTLIGHT" + GP], RP["RECTAREALIGHTEMISSIONTEXTURE" + GP], 1 === SP);
      RP.NUM_MORPH_INFLUENCERS && (AP.push("morphTargetInfluences"), AP.push("morphTargetCount")), RP.BAKED_VERTEX_ANIMATION_TEXTURE && (AP.push("bakedVertexAnimationSettings"), AP.push("bakedVertexAnimationTextureSizeInverted"), AP.push("bakedVertexAnimationTime"), JP.push("bakedVertexAnimationTexture"))
    }

    function tP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      PP.addUniform("vReflectionInfos", 2), PP.addUniform("reflectionMatrix", 16), JP && PP.addUniform("vReflectionMicrosurfaceInfos", 3), RP && (PP.addUniform("vReflectionPosition", 3), PP.addUniform("vReflectionSize", 3)), AP && (PP.addUniform("vReflectionFilteringInfo", 2), PP.addUniform("vReflectionDominantDirection", 3)), sP && PP.addUniform("vReflectionColor", 3), fP && (PP.addUniform("vSphericalL00", 3), PP.addUniform("vSphericalL1_1", 3), PP.addUniform("vSphericalL10", 3), PP.addUniform("vSphericalL11", 3), PP.addUniform("vSphericalL2_2", 3), PP.addUniform("vSphericalL2_1", 3), PP.addUniform("vSphericalL20", 3), PP.addUniform("vSphericalL21", 3), PP.addUniform("vSphericalL22", 3), PP.addUniform("vSphericalX", 3), PP.addUniform("vSphericalY", 3), PP.addUniform("vSphericalZ", 3), PP.addUniform("vSphericalXX_ZZ", 3), PP.addUniform("vSphericalYY_ZZ", 3), PP.addUniform("vSphericalZZ", 3), PP.addUniform("vSphericalXY", 3), PP.addUniform("vSphericalYZ", 3), PP.addUniform("vSphericalZX", 3))
    }
  },
  44897: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP
    });
    var AP = RP(40968),
      fP = RP(44842);
    class sP extends fP.c {
      constructor(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(PP, JP, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new AP.d, this._storeEffectOnSubMeshes = RP
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(PP, JP) {
        return !!PP && (!this._storeEffectOnSubMeshes || (!PP.wW || 0 === PP.wW.length || this.isReadyForSubMesh(PP, PP.wW[0], JP)))
      }
      _isReadyForSubMesh(PP) {
        const JP = PP.materialDefines;
        return !(this.checkReadyOnEveryCall || !PP.effect || !JP || JP._renderId !== this.YM().getRenderId())
      }
      bindOnlyWorldMatrix(PP) {
        this._activeEffect.setMatrix("world", PP)
      }
      bindOnlyNormalMatrix(PP) {
        this._activeEffect.setMatrix("normalMatrix", PP)
      }
      bind(PP, JP) {
        JP && this.bindForSubMesh(PP, JP, JP.wW[0])
      }
      _afterBind(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(PP, JP, RP), this.YM()._cachedEffect = JP, RP ? RP._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return RP._drawWrapper._forceRebindOnNextCall || PP.isCachedMaterialInvalid(this, JP, AP)
      }
      dispose(PP, JP, RP) {
        this._activeEffect = void 0, super.dispose(PP, JP, RP)
      }
    }
  },
  44919: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      e: () => fP
    });
    const AP = new WeakMap;

    function fP(PP) {
      const JP = PP.getVertexBuffers();
      if (!JP) return null;
      let RP = AP.get(PP);
      if (RP) {
        let PP = !1;
        for (const AP in JP)
          if (!RP.has(AP)) {
            PP = !0;
            break
          } if (!PP) return RP
      } else RP = new Map, AP.set(PP, RP);
      for (const AP in JP) {
        const PP = JP[AP];
        if (PP) {
          const JP = PP.byteOffset,
            fP = PP.byteStride,
            sP = PP.type,
            SP = PP.normalized;
          RP.set(AP, {
            offset: JP,
            stride: fP,
            type: sP,
            normalized: SP
          })
        }
      }
      return RP
    }

    function sP(PP, JP) {
      JP.forEach(((JP, RP) => {
        const AP = `vp_${RP}_info`;
        PP.setFloat4(AP, JP.offset, JP.stride, JP.type, JP.normalized ? 1 : 0)
      }))
    }
  },
  44867: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => lP
    });
    var AP = RP(44547),
      fP = RP(40968),
      sP = RP(44553);
    let SP = (() => {
      var PP;
      let JP, RP, fP = [];
      return PP = class {
        static extractMinAndMaxIndexed(PP, JP, RP, AP, fP, sP) {
          for (let SP = RP; SP < RP + AP; SP++) {
            const RP = 3 * JP[SP],
              AP = PP[RP],
              GP = PP[RP + 1],
              lP = PP[RP + 2];
            fP.minimizeInPlaceFromFloats(AP, GP, lP), sP.maximizeInPlaceFromFloats(AP, GP, lP)
          }
        }
        static extractMinAndMax(PP, JP, RP, AP, fP, sP) {
          for (let SP = JP, GP = JP * AP; SP < JP + RP; SP++, GP += AP) {
            const JP = PP[GP],
              RP = PP[GP + 1],
              AP = PP[GP + 2];
            fP.minimizeInPlaceFromFloats(JP, RP, AP), sP.maximizeInPlaceFromFloats(JP, RP, AP)
          }
        }
      }, (() => {
        const SP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [sP.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], RP = [sP.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, AP.j)(PP, null, JP, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: PP => "extractMinAndMaxIndexed" in PP,
            get: PP => PP.extractMinAndMaxIndexed
          },
          metadata: SP
        }, null, fP), (0, AP.j)(PP, null, RP, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: PP => "extractMinAndMax" in PP,
            get: PP => PP.extractMinAndMax
          },
          metadata: SP
        }, null, fP), SP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: SP
        }), (0, AP.l)(PP, fP)
      })(), PP
    })();

    function GP(PP, JP, RP, AP) {
      let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const GP = new fP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        lP = new fP.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return SP.extractMinAndMaxIndexed(PP, JP, RP, AP, GP, lP), sP && (GP.x -= GP.x * sP.x + sP.y, GP.y -= GP.y * sP.x + sP.y, GP.z -= GP.z * sP.x + sP.y, lP.x += lP.x * sP.x + sP.y, lP.y += lP.y * sP.x + sP.y, lP.z += lP.z * sP.x + sP.y), {
        minimum: GP,
        maximum: lP
      }
    }

    function lP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        sP = arguments.length > 4 ? arguments[4] : void 0;
      const GP = new fP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        lP = new fP.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return sP || (sP = 3), SP.extractMinAndMax(PP, JP, RP, sP, GP, lP), AP && (GP.x -= GP.x * AP.x + AP.y, GP.y -= GP.y * AP.x + AP.y, GP.z -= GP.z * AP.x + AP.y, lP.x += lP.x * AP.x + AP.y, lP.y += lP.y * AP.x + AP.y, lP.z += lP.z * AP.x + AP.y), {
        minimum: GP,
        maximum: lP
      }
    }
  },
  44846: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP
    });
    var AP, fP = RP(44680),
      sP = RP(44853),
      SP = RP(44857),
      GP = RP(44867),
      lP = RP(44869),
      wP = RP(44430);
    class IP {
      get materialDefines() {
        const PP = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof PP ? null : PP
      }
      set materialDefines(PP) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = PP
      }
      _getDrawWrapper(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        PP = PP ?? this._engine.currentRenderPassId;
        let RP = this._drawWrappers[PP];
        return !RP && JP && (this._drawWrappers[PP] = RP = new lP.d(this._mesh.YM().Ky())), RP
      }
      _removeDrawWrapper(PP) {
        let JP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[PP]?.dispose(JP), this._drawWrappers[PP] = void 0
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
      _setMainDrawWrapperOverride(PP) {
        this._mainDrawWrapperOverride = PP
      }
      setEffect(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const fP = this._drawWrapper;
        fP.setEffect(PP, JP, AP), void 0 !== RP && (fP.materialContext = RP), PP || (fP.defines = null, fP.materialContext = void 0)
      }
      resetDrawCache(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== PP) return void this._removeDrawWrapper(PP, !0, JP);
          for (const PP of this._drawWrappers) PP?.dispose(JP)
        }
        this._drawWrappers = []
      }
      static AddToMesh(PP, JP, RP, AP, fP, sP, SP) {
        return new IP(PP, JP, RP, AP, fP, sP, SP, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(PP, JP, RP, AP, fP, sP, SP) {
        let GP = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          lP = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = PP, this.verticesStart = JP, this.verticesCount = RP, this.indexStart = AP, this.indexCount = fP, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = sP, this._renderingMesh = SP || sP, lP && sP.wW.push(this), this._engine = this._mesh.YM().Ky(), this.resetDrawCache(), this._trianglePlanes = [], this._id = sP.wW.length - 1, GP && (this.refreshBoundingInfo(), sP.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      yE() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.yE() : this._boundingInfo
      }
      setBoundingInfo(PP) {
        return this._boundingInfo = PP, this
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
        const PP = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return PP || this._renderingMesh
      }
      ty() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const JP = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!JP) return PP && this._mesh.YM()._hasDefaultMaterial ? this._mesh.YM().defaultMaterial : null;
        if (this._isMultiMaterial(JP)) {
          const PP = JP.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== PP && (this._currentMaterial = PP, this.resetDrawCache()), PP
        }
        return JP
      }
      _isMultiMaterial(PP) {
        return void 0 !== PP.getSubMaterial
      }
      refreshBoundingInfo() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (PP || (PP = this._renderingMesh.getVerticesData(fP.k.PositionKind)), !PP) return this._boundingInfo = this._mesh.yE(), this;
        const JP = this._renderingMesh.SGP();
        let RP;
        if (0 === this.indexStart && this.indexCount === JP.length) {
          const PP = this._renderingMesh.yE();
          RP = {
            minimum: PP.minimum.clone(),
            maximum: PP.maximum.clone()
          }
        } else RP = (0, GP.c)(PP, JP, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(RP.minimum, RP.maximum) : this._boundingInfo = new SP.c(RP.minimum, RP.maximum), this
      }
      _checkCollision(PP) {
        return this.yE()._checkCollision(PP)
      }
      updateBoundingInfo(PP) {
        let JP = this.yE();
        return JP || (this.refreshBoundingInfo(), JP = this.yE()), JP && JP.update(PP), this
      }
      isInFrustum(PP) {
        const JP = this.yE();
        return !!JP && JP.isInFrustum(PP, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(PP) {
        const JP = this.yE();
        return !!JP && JP.isCompletelyInFrustum(PP)
      }
      render(PP) {
        return this._renderingMesh.render(this, PP, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(PP, JP) {
        if (!this._linesIndexBuffer) {
          const RP = 6 * Math.floor(this.indexCount / 3),
            AP = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(RP) : new Uint16Array(RP);
          let fP = 0;
          if (0 === PP.length)
            for (let PP = this.indexStart; PP < this.indexStart + this.indexCount; PP += 3) AP[fP++] = PP, AP[fP++] = PP + 1, AP[fP++] = PP + 1, AP[fP++] = PP + 2, AP[fP++] = PP + 2, AP[fP++] = PP;
          else
            for (let JP = this.indexStart; JP < this.indexStart + this.indexCount; JP += 3) AP[fP++] = PP[JP], AP[fP++] = PP[JP + 1], AP[fP++] = PP[JP + 1], AP[fP++] = PP[JP + 2], AP[fP++] = PP[JP + 2], AP[fP++] = PP[JP];
          this._linesIndexBuffer = JP.createIndexBuffer(AP), this._linesIndexCount = AP.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(PP) {
        const JP = this.yE();
        return !!JP && PP.intersectsBox(JP.boundingBox)
      }
      intersects(PP, JP, RP, AP, fP) {
        const sP = this.ty();
        if (!sP) return null;
        let SP = 3,
          GP = !1;
        switch (sP.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            SP = 1, GP = !0
        }
        return 4 === sP.fillMode ? RP.length ? this._intersectLines(PP, JP, RP, this._mesh.intersectionThreshold, AP) : this._intersectUnIndexedLines(PP, JP, RP, this._mesh.intersectionThreshold, AP) : !RP.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(PP, JP, RP, AP, fP) : this._intersectTriangles(PP, JP, RP, SP, GP, AP, fP)
      }
      _intersectLines(PP, JP, RP, AP, fP) {
        let SP = null;
        for (let GP = this.indexStart; GP < this.indexStart + this.indexCount; GP += 2) {
          const lP = JP[RP[GP]],
            wP = JP[RP[GP + 1]],
            IP = PP.intersectionSegment(lP, wP, AP);
          if (!(IP < 0) && ((fP || !SP || IP < SP.distance) && (SP = new sP.d(null, null, IP), SP.faceId = GP / 2, fP))) break
        }
        return SP
      }
      _intersectUnIndexedLines(PP, JP, RP, AP, fP) {
        let SP = null;
        for (let GP = this.verticesStart; GP < this.verticesStart + this.verticesCount; GP += 2) {
          const RP = JP[GP],
            lP = JP[GP + 1],
            wP = PP.intersectionSegment(RP, lP, AP);
          if (!(wP < 0) && ((fP || !SP || wP < SP.distance) && (SP = new sP.d(null, null, wP), SP.faceId = GP / 2, fP))) break
        }
        return SP
      }
      _intersectTriangles(PP, JP, RP, AP, fP, sP, SP) {
        let GP = null,
          lP = -1;
        for (let wP = this.indexStart; wP < this.indexStart + this.indexCount - (3 - AP); wP += AP) {
          lP++;
          const AP = RP[wP],
            IP = RP[wP + 1],
            gP = RP[wP + 2];
          if (fP && 4294967295 === gP) {
            wP += 2;
            continue
          }
          const jP = JP[AP],
            vP = JP[IP],
            yP = JP[gP];
          if (!jP || !vP || !yP) continue;
          if (SP && !SP(jP, vP, yP, PP, AP, IP, gP)) continue;
          const zP = PP.intersectsTriangle(jP, vP, yP);
          if (zP) {
            if (zP.distance < 0) continue;
            if ((sP || !GP || zP.distance < GP.distance) && (GP = zP, GP.faceId = lP, sP)) break
          }
        }
        return GP
      }
      _intersectUnIndexedTriangles(PP, JP, RP, AP, fP) {
        let sP = null;
        for (let SP = this.verticesStart; SP < this.verticesStart + this.verticesCount; SP += 3) {
          const RP = JP[SP],
            GP = JP[SP + 1],
            lP = JP[SP + 2];
          if (fP && !fP(RP, GP, lP, PP, -1, -1, -1)) continue;
          const wP = PP.intersectsTriangle(RP, GP, lP);
          if (wP) {
            if (wP.distance < 0) continue;
            if ((AP || !sP || wP.distance < sP.distance) && (sP = wP, sP.faceId = SP / 3, AP)) break
          }
        }
        return sP
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(PP, JP) {
        const RP = new IP(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, PP, JP, !1);
        if (!this.IsGlobal) {
          const PP = this.yE();
          if (!PP) return RP;
          RP._boundingInfo = new SP.c(PP.minimum, PP.maximum)
        }
        return RP
      }
      dispose() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.YM().Ky()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const JP = this._mesh.wW.indexOf(this);
        this._mesh.wW.splice(JP, 1), this.resetDrawCache(void 0, PP)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(PP, JP, RP, AP, fP) {
        let sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          SP = Number.MAX_VALUE,
          GP = -Number.MAX_VALUE;
        const lP = (fP || AP).SGP();
        for (let wP = JP; wP < JP + RP; wP++) {
          const PP = lP[wP];
          PP < SP && (SP = PP), PP > GP && (GP = PP)
        }
        return new IP(PP, SP, GP - SP + 1, JP, RP, AP, fP, sP)
      }
    }(AP = IP.prototype).projectToRef ?? (AP.projectToRef = (0, wP.j)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);