export const id = 336;
export const ids = [336];
export const modules = {
  45136: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {
      constructor(tt, pt, ht) {
        this.bu = tt, this.bv = pt, this.LO = ht, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  45146: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt
    });
    var Lt = ht(41239),
      Rt = ht(41225),
      At = ht(41232);
    class bt {
      constructor(tt, pt, ht) {
        this.vectors = (0, Lt.c)(8, Rt.s.Zero), this.center = Rt.s.Zero(), this.centerWorld = Rt.s.Zero(), this.extendSize = Rt.s.Zero(), this.extendSizeWorld = Rt.s.Zero(), this.directions = (0, Lt.c)(3, Rt.s.Zero), this.vectorsWorld = (0, Lt.c)(8, Rt.s.Zero), this.minimumWorld = Rt.s.Zero(), this.maximumWorld = Rt.s.Zero(), this.minimum = Rt.s.Zero(), this.maximum = Rt.s.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(tt, pt, ht)
      }
      reConstruct(tt, pt, ht) {
        const Lt = tt.x,
          At = tt.y,
          bt = tt.z,
          Ut = pt.x,
          Gt = pt.y,
          et = pt.z,
          kt = this.vectors;
        this.minimum.MLt(Lt, At, bt), this.maximum.MLt(Ut, Gt, et), kt[0].MLt(Lt, At, bt), kt[1].MLt(Ut, Gt, et), kt[2].MLt(Ut, At, bt), kt[3].MLt(Lt, Gt, bt), kt[4].MLt(Lt, At, et), kt[5].MLt(Ut, Gt, bt), kt[6].MLt(Lt, Gt, et), kt[7].MLt(Ut, At, et), pt.addToRef(tt, this.center).scaleInPlace(.5), pt.subtractToRef(tt, this.extendSize).scaleInPlace(.5), this._worldMatrix = ht || Rt.c.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(tt) {
        const pt = bt._TmpVector3,
          ht = this.maximum.subtractToRef(this.minimum, pt[0]),
          Lt = ht.length();
        ht.normalizeFromLength(Lt);
        const Rt = Lt * tt,
          At = ht.scaleInPlace(.5 * Rt),
          Ut = this.center.subtractToRef(At, pt[1]),
          Gt = this.center.addToRef(At, pt[2]);
        return this.reConstruct(Ut, Gt, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(tt) {
        const pt = this.minimumWorld,
          ht = this.maximumWorld,
          Lt = this.directions,
          At = this.vectorsWorld,
          bt = this.vectors;
        if (tt.isIdentity()) {
          pt.Jw(this.minimum), ht.Jw(this.maximum);
          for (let tt = 0; tt < 8; ++tt) At[tt].Jw(bt[tt]);
          this.extendSizeWorld.Jw(this.extendSize), this.centerWorld.Jw(this.center)
        } else {
          pt.Eht(Number.MAX_VALUE), ht.Eht(-Number.MAX_VALUE);
          for (let Lt = 0; Lt < 8; ++Lt) {
            const Ut = At[Lt];
            Rt.s.TransformCoordinatesToRef(bt[Lt], tt, Ut), pt.minimizeInPlace(Ut), ht.maximizeInPlace(Ut)
          }
          ht.subtractToRef(pt, this.extendSizeWorld).scaleInPlace(.5), ht.addToRef(pt, this.centerWorld).scaleInPlace(.5)
        }
        Rt.s.FromArrayToRef(tt.m, 0, Lt[0]), Rt.s.FromArrayToRef(tt.m, 4, Lt[1]), Rt.s.FromArrayToRef(tt.m, 8, Lt[2]), this._worldMatrix = tt
      }
      isInFrustum(tt) {
        return bt.IsInFrustum(this.vectorsWorld, tt)
      }
      isCompletelyInFrustum(tt) {
        return bt.IsCompletelyInFrustum(this.vectorsWorld, tt)
      }
      intersectsPoint(tt) {
        const pt = this.minimumWorld,
          ht = this.maximumWorld,
          Lt = pt.x,
          Rt = pt.y,
          bt = pt.z,
          Ut = ht.x,
          Gt = ht.y,
          et = ht.z,
          kt = tt.x,
          mt = tt.y,
          Tt = tt.z,
          Ot = -At.d;
        return !(Ut - kt < Ot || Ot > kt - Lt) && (!(Gt - mt < Ot || Ot > mt - Rt) && !(et - Tt < Ot || Ot > Tt - bt))
      }
      intersectsSphere(tt) {
        return bt.IntersectsSphere(this.minimumWorld, this.maximumWorld, tt.centerWorld, tt.radiusWorld)
      }
      intersectsMinMax(tt, pt) {
        const ht = this.minimumWorld,
          Lt = this.maximumWorld,
          Rt = ht.x,
          At = ht.y,
          bt = ht.z,
          Ut = Lt.x,
          Gt = Lt.y,
          et = Lt.z,
          kt = tt.x,
          mt = tt.y,
          Tt = tt.z,
          Ot = pt.x,
          rt = pt.y,
          ft = pt.z;
        return !(Ut < kt || Rt > Ot) && (!(Gt < mt || At > rt) && !(et < Tt || bt > ft))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(tt, pt) {
        return tt.intersectsMinMax(pt.minimumWorld, pt.maximumWorld)
      }
      static IntersectsSphere(tt, pt, ht, Lt) {
        const At = bt._TmpVector3[0];
        Rt.s.ClampToRef(ht, tt, pt, At);
        return Rt.s.DistanceSquared(ht, At) <= Lt * Lt
      }
      static IsCompletelyInFrustum(tt, pt) {
        for (let ht = 0; ht < 6; ++ht) {
          const Lt = pt[ht];
          for (let pt = 0; pt < 8; ++pt)
            if (Lt.dotCoordinate(tt[pt]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(tt, pt) {
        for (let ht = 0; ht < 6; ++ht) {
          let Lt = !0;
          const Rt = pt[ht];
          for (let pt = 0; pt < 8; ++pt)
            if (Rt.dotCoordinate(tt[pt]) >= 0) {
              Lt = !1;
              break
            } if (Lt) return !1
        }
        return !0
      }
    }
    bt._TmpVector3 = (0, Lt.c)(3, Rt.s.Zero)
  },
  45141: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt
    });
    var Lt = ht(41239),
      Rt = ht(41225),
      At = ht(45146);
    class bt {
      constructor(tt, pt, ht) {
        this.center = Rt.s.Zero(), this.centerWorld = Rt.s.Zero(), this.minimum = Rt.s.Zero(), this.maximum = Rt.s.Zero(), this.reConstruct(tt, pt, ht)
      }
      reConstruct(tt, pt, ht) {
        this.minimum.Jw(tt), this.maximum.Jw(pt);
        const Lt = Rt.s.Distance(tt, pt);
        pt.addToRef(tt, this.center).scaleInPlace(.5), this.radius = .5 * Lt, this._update(ht || Rt.c.IdentityReadOnly)
      }
      scale(tt) {
        const pt = bt._TmpVector3,
          ht = this.maximum.subtractToRef(this.minimum, pt[0]),
          Lt = ht.length();
        ht.normalizeFromLength(Lt);
        const Rt = Lt * tt,
          At = ht.scaleInPlace(.5 * Rt),
          Ut = this.center.subtractToRef(At, pt[1]),
          Gt = this.center.addToRef(At, pt[2]);
        return this.reConstruct(Ut, Gt, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(tt) {
        if (tt.isIdentity()) this.centerWorld.Jw(this.center), this.radiusWorld = this.radius;
        else {
          Rt.s.TransformCoordinatesToRef(this.center, tt, this.centerWorld);
          const pt = bt._TmpVector3[0];
          Rt.s.TransformNormalFromFloatsToRef(1, 1, 1, tt, pt), this.radiusWorld = Math.max(Math.abs(pt.x), Math.abs(pt.y), Math.abs(pt.z)) * this.radius
        }
      }
      isInFrustum(tt) {
        const pt = this.centerWorld,
          ht = this.radiusWorld;
        for (let Lt = 0; Lt < 6; Lt++)
          if (tt[Lt].dotCoordinate(pt) <= -ht) return !1;
        return !0
      }
      isCenterInFrustum(tt) {
        const pt = this.centerWorld;
        for (let ht = 0; ht < 6; ht++)
          if (tt[ht].dotCoordinate(pt) < 0) return !1;
        return !0
      }
      intersectsPoint(tt) {
        const pt = Rt.s.DistanceSquared(this.centerWorld, tt);
        return !(this.radiusWorld * this.radiusWorld < pt)
      }
      static Intersects(tt, pt) {
        const ht = Rt.s.DistanceSquared(tt.centerWorld, pt.centerWorld),
          Lt = tt.radiusWorld + pt.radiusWorld;
        return !(Lt * Lt < ht)
      }
      static CreateFromCenterAndRadius(tt, pt, ht) {
        this._TmpVector3[0].Jw(tt), this._TmpVector3[1].MLt(0, 0, pt), this._TmpVector3[2].Jw(tt), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].Ikt(this._TmpVector3[1]);
        const Lt = new bt(this._TmpVector3[0], this._TmpVector3[2]);
        return Lt._worldMatrix = ht || Rt.c.Identity(), Lt
      }
    }
    bt._TmpVector3 = (0, Lt.c)(3, Rt.s.Zero);
    const Ut = {
        min: 0,
        max: 0
      },
      Gt = {
        min: 0,
        max: 0
      },
      et = (tt, pt, ht) => {
        const Lt = Rt.s.Dot(pt.centerWorld, tt),
          At = Math.abs(Rt.s.Dot(pt.directions[0], tt)) * pt.extendSize.x + Math.abs(Rt.s.Dot(pt.directions[1], tt)) * pt.extendSize.y + Math.abs(Rt.s.Dot(pt.directions[2], tt)) * pt.extendSize.z;
        ht.min = Lt - At, ht.max = Lt + At
      },
      kt = (tt, pt, ht) => (et(tt, pt, Ut), et(tt, ht, Gt), !(Ut.min > Gt.max || Gt.min > Ut.max));
    class mt {
      constructor(tt, pt, ht) {
        this._isLocked = !1, this.boundingBox = new At.e(tt, pt, ht), this.Dkt = new bt(tt, pt, ht)
      }
      reConstruct(tt, pt, ht) {
        this.boundingBox.reConstruct(tt, pt, ht), this.Dkt.reConstruct(tt, pt, ht)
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
      set isLocked(tt) {
        this._isLocked = tt
      }
      update(tt) {
        this._isLocked || (this.boundingBox._update(tt), this.Dkt._update(tt))
      }
      centerOn(tt, pt) {
        const ht = mt._TmpVector3[0].Jw(tt).Ikt(pt),
          Lt = mt._TmpVector3[1].Jw(tt).addInPlace(pt);
        return this.boundingBox.reConstruct(ht, Lt, this.boundingBox.getWorldMatrix()), this.Dkt.reConstruct(ht, Lt, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(tt) {
        const pt = Rt.s.Minimize(this.minimum, tt),
          ht = Rt.s.Maximize(this.maximum, tt);
        return this.reConstruct(pt, ht, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(tt) {
        const pt = Rt.n.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(pt);
        const ht = Rt.n.ar[0];
        return Rt.s.TransformCoordinatesToRef(tt.boundingBox.minimumWorld, pt, ht), this.encapsulate(ht), Rt.s.TransformCoordinatesToRef(tt.boundingBox.maximumWorld, pt, ht), this.encapsulate(ht), this
      }
      scale(tt) {
        return this.boundingBox.scale(tt), this.Dkt.scale(tt), this
      }
      isInFrustum(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === pt || 3 === pt) && this.Dkt.isCenterInFrustum(tt)) return !0;
        if (!this.Dkt.isInFrustum(tt)) return !1;
        return !(1 !== pt && 3 !== pt) || this.boundingBox.isInFrustum(tt)
      }
      get diagonalLength() {
        const tt = this.boundingBox;
        return tt.maximumWorld.subtractToRef(tt.minimumWorld, mt._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(tt) {
        return this.boundingBox.isCompletelyInFrustum(tt)
      }
      _checkCollision(tt) {
        return tt._canDoCollision(this.Dkt.centerWorld, this.Dkt.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(tt) {
        return !!this.Dkt.centerWorld && (!!this.Dkt.intersectsPoint(tt) && !!this.boundingBox.intersectsPoint(tt))
      }
      intersects(tt, pt) {
        if (!bt.Intersects(this.Dkt, tt.Dkt)) return !1;
        if (!At.e.Intersects(this.boundingBox, tt.boundingBox)) return !1;
        if (!pt) return !0;
        const ht = this.boundingBox,
          Lt = tt.boundingBox;
        return !!kt(ht.directions[0], ht, Lt) && (!!kt(ht.directions[1], ht, Lt) && (!!kt(ht.directions[2], ht, Lt) && (!!kt(Lt.directions[0], ht, Lt) && (!!kt(Lt.directions[1], ht, Lt) && (!!kt(Lt.directions[2], ht, Lt) && (!!kt(Rt.s.Cross(ht.directions[0], Lt.directions[0]), ht, Lt) && (!!kt(Rt.s.Cross(ht.directions[0], Lt.directions[1]), ht, Lt) && (!!kt(Rt.s.Cross(ht.directions[0], Lt.directions[2]), ht, Lt) && (!!kt(Rt.s.Cross(ht.directions[1], Lt.directions[0]), ht, Lt) && (!!kt(Rt.s.Cross(ht.directions[1], Lt.directions[1]), ht, Lt) && (!!kt(Rt.s.Cross(ht.directions[1], Lt.directions[2]), ht, Lt) && (!!kt(Rt.s.Cross(ht.directions[2], Lt.directions[0]), ht, Lt) && (!!kt(Rt.s.Cross(ht.directions[2], Lt.directions[1]), ht, Lt) && !!kt(Rt.s.Cross(ht.directions[2], Lt.directions[2]), ht, Lt))))))))))))))
      }
    }
    mt._TmpVector3 = (0, Lt.c)(2, Rt.s.Zero)
  },
  45170: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      i: () => Gt,
      m: () => Ut,
      n: () => bt
    });
    var Lt = ht(44990),
      Rt = ht(41225);

    function At(tt) {
      -1 === tt.indexOf("vClipPlane") && tt.push("vClipPlane"), -1 === tt.indexOf("vClipPlane2") && tt.push("vClipPlane2"), -1 === tt.indexOf("vClipPlane3") && tt.push("vClipPlane3"), -1 === tt.indexOf("vClipPlane4") && tt.push("vClipPlane4"), -1 === tt.indexOf("vClipPlane5") && tt.push("vClipPlane5"), -1 === tt.indexOf("vClipPlane6") && tt.push("vClipPlane6")
    }

    function bt(tt, pt, ht) {
      const Lt = !!(tt.clipPlane ?? pt.clipPlane),
        Rt = !!(tt.clipPlane2 ?? pt.clipPlane2),
        At = !!(tt.clipPlane3 ?? pt.clipPlane3),
        bt = !!(tt.clipPlane4 ?? pt.clipPlane4),
        Ut = !!(tt.clipPlane5 ?? pt.clipPlane5),
        Gt = !!(tt.clipPlane6 ?? pt.clipPlane6);
      Lt && ht.push("#define CLIPPLANE"), Rt && ht.push("#define CLIPPLANE2"), At && ht.push("#define CLIPPLANE3"), bt && ht.push("#define CLIPPLANE4"), Ut && ht.push("#define CLIPPLANE5"), Gt && ht.push("#define CLIPPLANE6")
    }

    function Ut(tt, pt, ht) {
      let Lt = !1;
      const Rt = !!(tt.clipPlane ?? pt.clipPlane),
        At = !!(tt.clipPlane2 ?? pt.clipPlane2),
        bt = !!(tt.clipPlane3 ?? pt.clipPlane3),
        Ut = !!(tt.clipPlane4 ?? pt.clipPlane4),
        Gt = !!(tt.clipPlane5 ?? pt.clipPlane5),
        et = !!(tt.clipPlane6 ?? pt.clipPlane6);
      return ht.CLIPPLANE !== Rt && (ht.CLIPPLANE = Rt, Lt = !0), ht.CLIPPLANE2 !== At && (ht.CLIPPLANE2 = At, Lt = !0), ht.CLIPPLANE3 !== bt && (ht.CLIPPLANE3 = bt, Lt = !0), ht.CLIPPLANE4 !== Ut && (ht.CLIPPLANE4 = Ut, Lt = !0), ht.CLIPPLANE5 !== Gt && (ht.CLIPPLANE5 = Gt, Lt = !0), ht.CLIPPLANE6 !== et && (ht.CLIPPLANE6 = et, Lt = !0), Lt
    }

    function Gt(tt, pt, ht) {
      let Lt = pt.clipPlane ?? ht.clipPlane;
      et(tt, "vClipPlane", Lt), Lt = pt.clipPlane2 ?? ht.clipPlane2, et(tt, "vClipPlane2", Lt), Lt = pt.clipPlane3 ?? ht.clipPlane3, et(tt, "vClipPlane3", Lt), Lt = pt.clipPlane4 ?? ht.clipPlane4, et(tt, "vClipPlane4", Lt), Lt = pt.clipPlane5 ?? ht.clipPlane5, et(tt, "vClipPlane5", Lt), Lt = pt.clipPlane6 ?? ht.clipPlane6, et(tt, "vClipPlane6", Lt)
    }

    function et(tt, pt, ht) {
      if (ht) {
        const At = Lt.d.bJ()?.floatingOriginOffset || Rt.s.ZeroReadOnly;
        tt.setFloat4(pt, ht.normal.x, ht.normal.y, ht.normal.z, ht.d + Rt.s.Dot(ht.normal, At))
      }
    }
  },
  45188: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    class Lt {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(tt, pt) {
        this._defines[tt] || (tt < this._currentRank && (this._currentRank = tt), tt > this._maxRank && (this._maxRank = tt), this._defines[tt] = new Array), this._defines[tt].push(pt)
      }
      addCPUSkinningFallback(tt, pt) {
        this._mesh = pt, tt < this._currentRank && (this._currentRank = tt), tt > this._maxRank && (this._maxRank = tt)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(tt, pt) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, tt = tt.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), pt._bonesComputationForcedToCPU = !0;
          const ht = this._mesh.bJ();
          for (let tt = 0; tt < ht.meshes.length; tt++) {
            const Lt = ht.meshes[tt];
            if (Lt.material) {
              if (Lt.computeBonesUsingShaders && 0 !== Lt.numBoneInfluencers)
                if (Lt.material.getEffect() === pt) Lt.computeBonesUsingShaders = !1;
                else if (Lt.FX)
                for (const tt of Lt.FX) {
                  if (tt.effect === pt) {
                    Lt.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && Lt.computeBonesUsingShaders && Lt.numBoneInfluencers > 0 && (Lt.computeBonesUsingShaders = !1)
          }
        } else {
          const pt = this._defines[this._currentRank];
          if (pt)
            for (let ht = 0; ht < pt.length; ht++) tt = tt.replace("#define " + pt[ht], "");
          this._currentRank++
        }
        return tt
      }
    }
  },
  45120: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => qt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(44928),
      bt = ht(41258),
      Ut = ht(41251),
      Gt = ht(45129),
      et = ht(44968),
      kt = ht(42964),
      mt = ht(41957),
      Tt = ht(45161),
      Ot = ht(44854);
    let rt = (() => {
      var tt;
      let pt, ht, At, bt, Ut, Gt, et, kt, mt, Tt, rt, ft, Kt = [];
      return tt = class {
        constructor() {
          this._func = (0, Lt.l)(this, Kt), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(tt) {
          this._func = tt
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(tt) {
          this._backFunc = tt
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(tt) {
          this._funcRef = tt
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(tt) {
          this._funcMask = tt
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(tt) {
          this._opStencilFail = tt
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(tt) {
          this._opDepthFail = tt
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(tt) {
          this._opStencilDepthPass = tt
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(tt) {
          this._backOpStencilFail = tt
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(tt) {
          this._backOpDepthFail = tt
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(tt) {
          this._backOpStencilDepthPass = tt
        }
        get mask() {
          return this._mask
        }
        set mask(tt) {
          this._mask = tt
        }
        get enabled() {
          return this._enabled
        }
        set enabled(tt) {
          this._enabled = tt
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(tt) {
          Ot.d.Clone((() => tt), this)
        }
        serialize() {
          return Ot.d.Serialize(this)
        }
        parse(tt, pt, ht) {
          Ot.d.Parse((() => this), tt, pt, ht)
        }
      }, (() => {
        const Ot = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], bt = [(0, Rt.I)()], Ut = [(0, Rt.I)()], Gt = [(0, Rt.I)()], et = [(0, Rt.I)()], kt = [(0, Rt.I)()], mt = [(0, Rt.I)()], Tt = [(0, Rt.I)()], rt = [(0, Rt.I)()], ft = [(0, Rt.I)()], (0, Lt.h)(tt, null, pt, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: tt => "func" in tt,
            get: tt => tt.func
          },
          metadata: Ot
        }, null, Kt), (0, Lt.h)(tt, null, ht, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: tt => "backFunc" in tt,
            get: tt => tt.backFunc
          },
          metadata: Ot
        }, null, Kt), (0, Lt.h)(tt, null, At, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: tt => "funcRef" in tt,
            get: tt => tt.funcRef
          },
          metadata: Ot
        }, null, Kt), (0, Lt.h)(tt, null, bt, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: tt => "funcMask" in tt,
            get: tt => tt.funcMask
          },
          metadata: Ot
        }, null, Kt), (0, Lt.h)(tt, null, Ut, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: tt => "opStencilFail" in tt,
            get: tt => tt.opStencilFail
          },
          metadata: Ot
        }, null, Kt), (0, Lt.h)(tt, null, Gt, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: tt => "opDepthFail" in tt,
            get: tt => tt.opDepthFail
          },
          metadata: Ot
        }, null, Kt), (0, Lt.h)(tt, null, et, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: tt => "opStencilDepthPass" in tt,
            get: tt => tt.opStencilDepthPass
          },
          metadata: Ot
        }, null, Kt), (0, Lt.h)(tt, null, kt, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: tt => "backOpStencilFail" in tt,
            get: tt => tt.backOpStencilFail
          },
          metadata: Ot
        }, null, Kt), (0, Lt.h)(tt, null, mt, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: tt => "backOpDepthFail" in tt,
            get: tt => tt.backOpDepthFail
          },
          metadata: Ot
        }, null, Kt), (0, Lt.h)(tt, null, Tt, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: tt => "backOpStencilDepthPass" in tt,
            get: tt => tt.backOpStencilDepthPass
          },
          metadata: Ot
        }, null, Kt), (0, Lt.h)(tt, null, rt, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: tt => "mask" in tt,
            get: tt => tt.mask
          },
          metadata: Ot
        }, null, Kt), (0, Lt.h)(tt, null, ft, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "enabled" in tt,
            get: tt => tt.enabled
          },
          metadata: Ot
        }, null, Kt), Ot && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ot
        })
      })(), tt
    })();
    var ft = ht(45164),
      Kt = ht(44753),
      it = ht(44716);
    let qt = (() => {
      var tt;
      let pt, ht, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt, st, dt, Wt, ut, Pt, gt, Ft, nt, vt, Zt, yt, Nt, wt, xt, Ht = [],
        Vt = [],
        ct = [],
        zt = [],
        Et = [],
        St = [],
        Jt = [],
        tp = [],
        pp = [],
        hp = [],
        Lp = [],
        Rp = [],
        Ap = [],
        bp = [],
        Up = [],
        Gp = [],
        ep = [],
        kp = [],
        mp = [],
        Tp = [],
        Op = [],
        rp = [],
        fp = [],
        Kp = [],
        ip = [],
        qp = [],
        op = [],
        Ip = [],
        Qp = [],
        Yp = [],
        Bp = [],
        Dp = [],
        Mp = [],
        Cp = [],
        jp = [],
        lp = [],
        Xp = [],
        sp = [],
        dp = [],
        Wp = [],
        Pp = [],
        gp = [],
        Fp = [],
        np = [],
        vp = [],
        Zp = [],
        yp = [],
        Np = [],
        wp = [],
        xp = [],
        Hp = [];
      return tt = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(pt) {
          this._useVertexPulling !== pt && (this._useVertexPulling = pt, this.TAt(tt.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(tt) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(pt) {
          if (this._alpha === pt) return;
          const ht = this._alpha;
          this._alpha = pt, 1 !== ht && 1 !== pt || this.TAt(tt.MiscDirtyFlag + tt.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(pt) {
          this._backFaceCulling !== pt && (this._backFaceCulling = pt, this.TAt(tt.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(pt) {
          const ht = Math.max(0, Math.min(0 | pt, 4));
          this._textureRepetitionMode !== ht && (this._textureRepetitionMode = ht, this.TAt(tt.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(pt) {
          this._cullBackFaces !== pt && (this._cullBackFaces = pt, this.TAt(tt.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(tt) {
          this._blockDirtyMechanism !== tt && (this._blockDirtyMechanism = tt, tt || this.markDirty())
        }
        atomicMaterialsUpdate(tt) {
          this.blockDirtyMechanism = !0;
          try {
            tt(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(tt) {
          this._onDisposeObserver && this.iJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.iJ.add(tt)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new bt.c), this._onBindObservable
        }
        set onBind(tt) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(tt)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new bt.c), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new bt.c), this._onEffectCreatedObservable
        }
        set alphaMode(tt) {
          this._alphaMode[0] = tt
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(pt) {
          let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[ht] !== pt && (this._alphaMode[ht] = pt, this.TAt(tt.TextureDirtyFlag))
        }
        set needDepthPrePass(tt) {
          this._needDepthPrePass !== tt && (this._needDepthPrePass = tt, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(pt) {
          this._fogEnabled !== pt && (this._fogEnabled = pt, this.TAt(tt.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case tt.WireFrameFillMode:
            case tt.LineListDrawMode:
            case tt.LineLoopDrawMode:
            case tt.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(pt) {
          this.fillMode = pt ? tt.WireFrameFillMode : tt.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case tt.PointFillMode:
            case tt.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(pt) {
          this.fillMode = pt ? tt.PointFillMode : tt.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(pt) {
          this._fillMode !== pt && (this._fillMode = pt, this.TAt(tt.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(tt) {
          const pt = this.bJ().Vr().getCaps().fragmentDepthSupported;
          tt && !pt && kt.c.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = tt && pt, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(tt) {
          this._isVertexOutputInvariant !== tt && (this._isVertexOutputInvariant = tt, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(tt) {
          this._drawWrapper = tt
        }
        constructor(pt, ht, Rt) {
          let Gt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, Lt.l)(this, Ht), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, Lt.l)(this, Vt, void 0), this.uniqueId = ((0, Lt.l)(this, ct), (0, Lt.l)(this, zt, void 0)), this._loadedUniqueId = (0, Lt.l)(this, Et), this.name = (0, Lt.l)(this, St, void 0), this.metadata = ((0, Lt.l)(this, Jt), (0, Lt.l)(this, tp, null)), this._internalMetadata = (0, Lt.l)(this, pp), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, Lt.l)(this, hp, !1), this.checkReadyOnlyOnce = ((0, Lt.l)(this, Lp), (0, Lt.l)(this, Rp, !1)), this.state = ((0, Lt.l)(this, Ap), (0, Lt.l)(this, bp, "")), this._alpha = ((0, Lt.l)(this, Up), (0, Lt.l)(this, Gp, 1)), this.inspectableCustomProperties = (0, Lt.l)(this, ep), this._backFaceCulling = (0, Lt.l)(this, kp, !0), this._textureRepetitionMode = ((0, Lt.l)(this, mp), (0, Lt.l)(this, Tp, 0)), this.textureRepetitionHexTilingParams = ((0, Lt.l)(this, Op), (0, Lt.l)(this, rp, [1, .6, 7, .5])), this._cullBackFaces = ((0, Lt.l)(this, fp), (0, Lt.l)(this, Kp, !0)), this._blockDirtyMechanism = ((0, Lt.l)(this, ip), !1), this.sideOrientation = (0, Lt.l)(this, qp, null), this.onCompiled = ((0, Lt.l)(this, op), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.iJ = new bt.c, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, Lt.l)(this, Ip, [2]), this._needDepthPrePass = ((0, Lt.l)(this, Qp), (0, Lt.l)(this, Yp, !1)), this.disableDepthWrite = ((0, Lt.l)(this, Bp), (0, Lt.l)(this, Dp, !1)), this.disableColorWrite = ((0, Lt.l)(this, Mp), (0, Lt.l)(this, Cp, !1)), this.forceDepthWrite = ((0, Lt.l)(this, jp), (0, Lt.l)(this, lp, !1)), this.depthFunction = ((0, Lt.l)(this, Xp), (0, Lt.l)(this, sp, 0)), this.separateCullingPass = ((0, Lt.l)(this, dp), (0, Lt.l)(this, Wp, !1)), this._fogEnabled = ((0, Lt.l)(this, Pp), (0, Lt.l)(this, gp, !0)), this.pointSize = ((0, Lt.l)(this, Fp), (0, Lt.l)(this, np, 1)), this.zOffset = ((0, Lt.l)(this, vp), (0, Lt.l)(this, Zp, 0)), this.zOffsetUnits = ((0, Lt.l)(this, yp), (0, Lt.l)(this, Np, 0)), this.clipPlane = (0, Lt.l)(this, wp), this.stencil = new rt, this._isVertexOutputInvariant = (0, Lt.l)(this, xp, tt.ForceVertexOutputInvariant), this._materialContext = (0, Lt.l)(this, Hp), this._useUBO = !1, this._fillMode = tt.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = pt;
          const kt = ht || Ut.d.LastCreatedScene;
          kt && (this._scene = kt, this._dirtyCallbacks = {}, this._forceGLSL = Gt, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = pt || At.j.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.Vr().createMaterialContext(), this._drawWrapper = new Tt.c(this._scene.Vr(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new et.e(this._scene.Vr(), void 0, void 0, pt), this._useUBO = this.bJ().Vr().supportsUniformBuffers, this._createUniformBuffer(), Rt || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), tt.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const tt = this.bJ().Vr();
          this._uniformBuffer?.dispose(), tt.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new et.e(tt, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new et.e(this._scene.Vr(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(tt) {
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
        isReady(tt, pt) {
          return !0
        }
        isReadyForSubMesh(tt, pt, ht) {
          const Lt = pt.materialDefines;
          return !!Lt && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Lt, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        bJ() {
          return this._scene
        }
        _getEffectiveOrientation(tt) {
          return null !== this.sideOrientation ? this.sideOrientation : tt.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(tt) {
          this._transparencyMode = tt
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === tt.MATERIAL_ALPHABLEND || this._transparencyMode === tt.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === tt.MATERIAL_ALPHATEST || this._transparencyMode === tt.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === tt.MATERIAL_OPAQUE || this._transparencyMode === tt.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(tt) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : tt.visibility < 1 || !this._disableAlphaBlending && (tt.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(tt) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(tt) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const ht = this.bJ().meshes;
          for (const tt of ht)
            if (tt.FX)
              for (const ht of tt.FX)
                if (ht.Jr() === this)
                  for (const tt of ht._drawWrappers) tt && this._materialContext === tt.materialContext && (tt._wasPreviouslyReady = !1, tt._wasPreviouslyUsingInstances = null, tt._forceRebindOnNextCall = pt);
          pt && this.TAt(tt.AllDirtyFlag)
        }
        _preBind(pt) {
          let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Lt = this._scene.Vr(),
            Rt = (null == ht ? this.sideOrientation : ht) === tt.ClockWiseSideOrientation,
            At = pt || this._getDrawWrapper();
          return (0, Kt.b)(At) && At.materialContext && (At.materialContext.useVertexPulling = this.useVertexPulling), Lt.enableEffect(At), Lt.setState(this.backFaceCulling, this.zOffset, !1, Rt, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), Rt
        }
        bind(tt, pt) {}
        buildUniformLayout() {
          const tt = this._uniformBuffer;
          this._eventInfo.ubo = tt, this._callbackPluginEventGeneric(8, this._eventInfo), tt.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(tt, pt, ht) {
          const Lt = ht._drawWrapper;
          this._eventInfo.subMesh = ht, this._callbackPluginEventBindForSubMesh(this._eventInfo), Lt._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(tt) {}
        bindView(tt) {
          this._useUBO ? this._needToBindSceneUbo = !0 : tt.setMatrix("view", this.bJ().getViewMatrix())
        }
        bindViewProjection(tt) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (tt.setMatrix("viewProjection", this.bJ().getTransformMatrix()), tt.setMatrix("projection", this.bJ().getProjectionMatrix()), tt.setMatrix("inverseProjection", this.bJ().getInverseProjectionMatrix()))
        }
        bindEyePosition(tt, pt) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(tt, pt)
        }
        _afterBind(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && pt && (this._needToBindSceneUbo = !1, (0, ft.v)(pt, this.bJ().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = tt ? tt.visibility : 1, this._onBindObservable && tt && this._onBindObservable.notifyObservers(tt), this.disableDepthWrite) {
            const tt = this._scene.Vr();
            this._cachedDepthWriteState = tt.getDepthWrite(), tt.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const tt = this._scene.Vr();
            this._cachedColorWriteState = tt.getColorWrite(), tt.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const tt = this._scene.Vr();
            this._cachedDepthFunctionState = tt.getDepthFunction() || 0, tt.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.Vr().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.Vr().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.Vr().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(tt) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = tt, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(tt) {
          return null
        }
        _clonePlugins(pt, ht) {
          const Lt = {};
          if (this._serializePlugins(Lt), tt._ParsePlugins(Lt, pt, this._scene, ht), this.pluginManager)
            for (const tt of this.pluginManager._plugins) {
              const ht = pt.pluginManager.getPlugin(tt.name);
              ht && tt.copyTo(ht)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const tt = [];
            for (const pt in this.meshMap) {
              const ht = this.meshMap[pt];
              ht && tt.push(ht)
            }
            return tt
          }
          return this._scene.meshes.filter((tt => tt.material === this))
        }
        forceCompilation(tt, pt, ht, Lt) {
          const Rt = {
              clipPlane: !1,
              useInstances: !1,
              ...ht
            },
            At = this.bJ(),
            bt = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const Ut = () => {
            if (!this._scene || !this._scene.Vr()) return;
            const ht = At.clipPlane;
            if (Rt.clipPlane && (At.clipPlane = new mt.d(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let ht = !0,
                At = null;
              if (tt.FX) {
                const pt = new Gt.d(0, 0, 0, 0, 0, tt, void 0, !1, !1);
                pt.materialDefines && (pt.materialDefines._renderId = -1), this.isReadyForSubMesh(tt, pt, Rt.useInstances) || (pt.effect && pt.effect.getCompilationError() && pt.effect.allFallbacksProcessed() ? At = pt.effect.getCompilationError() : (ht = !1, setTimeout(Ut, 16)))
              }
              ht && (this.allowShaderHotSwapping = bt, At && Lt && Lt(At), pt && pt(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = bt, pt && pt(this)) : setTimeout(Ut, 16);
            Rt.clipPlane && (At.clipPlane = ht)
          };
          Ut()
        }
        async forceCompilationAsync(tt, pt) {
          return await new Promise(((ht, Lt) => {
            this.forceCompilation(tt, (() => {
              ht()
            }), pt, (tt => {
              Lt(tt)
            }))
          }))
        }
        TAt(pt) {
          this.bJ().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (tt._DirtyCallbackArray.length = 0, pt & tt.ImageProcessingDirtyFlag && tt._DirtyCallbackArray.push(tt._ImageProcessingDirtyCallBack), pt & tt.TextureDirtyFlag && tt._DirtyCallbackArray.push(tt._TextureDirtyCallBack), pt & tt.LightDirtyFlag && tt._DirtyCallbackArray.push(tt._LightsDirtyCallBack), pt & tt.FresnelDirtyFlag && tt._DirtyCallbackArray.push(tt._FresnelDirtyCallBack), pt & tt.AttributesDirtyFlag && tt._DirtyCallbackArray.push(tt._AttributeDirtyCallBack), pt & tt.MiscDirtyFlag && tt._DirtyCallbackArray.push(tt._MiscDirtyCallBack), pt & tt.PrePassDirtyFlag && tt._DirtyCallbackArray.push(tt._PrePassDirtyCallBack), tt._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(tt._RunDirtyCallBacks), this.bJ().resetCachedMaterial())
        }
        resetDrawCache() {
          const tt = this.bJ().meshes;
          for (const pt of tt)
            if (pt.FX)
              for (const tt of pt.FX) tt.Jr() === this && tt.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(tt) {
          const pt = this.bJ();
          if (pt.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const ht = pt.meshes;
          for (const Lt of ht)
            if (Lt.FX)
              for (const ht of Lt.FX) {
                if ((ht.Jr() || (pt._hasDefaultMaterial ? pt.defaultMaterial : null)) === this)
                  for (const pt of ht._drawWrappers) pt && pt.defines && pt.defines.markAllAsDirty && this._materialContext === pt.materialContext && tt(pt.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.bJ().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const tt = this.bJ().enablePrePassRenderer();
          tt && tt.TAt()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(tt._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(tt._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(tt._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(tt._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(tt._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(tt._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(tt._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(tt._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(tt._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(tt._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const tt = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.iJ.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(tt)
            }))
          }
        }
        setPrePassRenderer(tt) {
          return !1
        }
        dispose(tt, pt, ht) {
          const Lt = this.bJ();
          if (Lt.stopAnimation(this), Lt.freeProcessedMaterials(), Lt.removeMaterial(this), this._eventInfo.forceDisposeTextures = pt, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const tt = this._parentContainer.materials.indexOf(this);
            tt > -1 && this._parentContainer.materials.splice(tt, 1), this._parentContainer = null
          }
          if (!0 !== ht)
            if (this.meshMap)
              for (const Rt in this.meshMap) {
                const tt = this.meshMap[Rt];
                this._disposeMeshResources(tt)
              } else {
                const tt = Lt.meshes;
                for (const pt of tt) this._disposeMeshResources(pt)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.iJ.notifyObservers(this), this.iJ.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(tt) {
          if (!tt) return;
          const pt = tt.geometry,
            ht = tt._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (tt.FX && ht)
              for (const Lt of tt.FX) {
                const tt = Lt._drawWrappers;
                for (let Rt = 0; Rt < tt.length; Rt++) {
                  const At = tt[Rt]?.effect;
                  if (!At) continue;
                  ht[Rt] === this && (pt?._releaseVertexArrayObject(At), Lt._removeDrawWrapper(Rt, !0, !0))
                }
              }
          } else pt?._releaseVertexArrayObject(this._drawWrapper.effect);
          tt.material !== this || tt.ckt || (tt.material = null)
        }
        serialize() {
          const tt = Ot.d.Serialize(this);
          return tt.stencil = this.stencil.serialize(), tt.uniqueId = this.uniqueId, this._serializePlugins(tt), tt
        }
        _serializePlugins(tt) {
          if (tt.plugins = {}, this.pluginManager)
            for (const pt of this.pluginManager._plugins) pt.doNotSerialize || (tt.plugins[pt.getClassName()] = pt.serialize())
        }
        static ParseAlphaMode(tt, pt) {
          void 0 !== tt._alphaMode ? pt._alphaMode = Array.isArray(tt._alphaMode) ? [...tt._alphaMode] : [tt._alphaMode] : void 0 !== tt.alphaMode ? pt._alphaMode = Array.isArray(tt.alphaMode) ? [...tt.alphaMode] : [tt.alphaMode] : pt._alphaMode = [2]
        }
        static Parse(pt, ht, Lt) {
          if (pt.customType) {
            if ("BABYLON.PBRMaterial" === pt.customType && pt.overloadedAlbedo && (pt.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return kt.c.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else pt.customType = "BABYLON.StandardMaterial";
          const Rt = At.j.Instantiate(pt.customType).Parse(pt, ht, Lt);
          return Rt._loadedUniqueId = pt.uniqueId, tt.ParseAlphaMode(pt, Rt), Rt
        }
        static _ParsePlugins(tt, pt, ht, Lt) {
          if (tt.plugins)
            for (const Rt in tt.plugins) {
              const bt = tt.plugins[Rt];
              let Ut = pt.pluginManager?.getPlugin(bt.name);
              if (!Ut) {
                const tt = At.j.Instantiate("BABYLON." + Rt);
                tt && (Ut = new tt(pt))
              }
              Ut?.parse(bt, ht, Lt)
            }
        }
      }, (() => {
        const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], it = [(0, Rt.I)()], qt = [(0, Rt.I)()], ot = [(0, Rt.I)()], It = [(0, Rt.I)()], Qt = [(0, Rt.I)()], Yt = [(0, Rt.I)("alpha")], Bt = [(0, Rt.I)("backFaceCulling")], Dt = [(0, Rt.I)("textureRepetitionMode")], Mt = [(0, Rt.I)("textureRepetitionHexTilingParams")], Ct = [(0, Rt.I)("cullBackFaces")], jt = [(0, Rt.I)()], lt = [(0, Rt.I)()], Xt = [(0, Rt.I)()], st = [(0, Rt.I)()], dt = [(0, Rt.I)()], Wt = [(0, Rt.I)()], ut = [(0, Rt.I)()], Pt = [(0, Rt.I)()], gt = [(0, Rt.I)("fogEnabled")], Ft = [(0, Rt.I)()], nt = [(0, Rt.I)()], vt = [(0, Rt.I)()], Zt = [(0, Rt.I)()], yt = [(0, Rt.I)()], Nt = [(0, Rt.I)()], wt = [(0, Rt.I)()], xt = [(0, Rt.I)()], (0, Lt.h)(tt, null, Zt, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: tt => "pointsCloud" in tt,
            get: tt => tt.pointsCloud
          },
          metadata: At
        }, null, Ht), (0, Lt.h)(tt, null, yt, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "fillMode" in tt,
            get: tt => tt.fillMode
          },
          metadata: At
        }, null, Ht), (0, Lt.h)(tt, null, Nt, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: tt => "useLogarithmicDepth" in tt,
            get: tt => tt.useLogarithmicDepth
          },
          metadata: At
        }, null, Ht), (0, Lt.h)(tt, null, xt, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "transparencyMode" in tt,
            get: tt => tt.transparencyMode
          },
          metadata: At
        }, null, Ht), (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: tt => "id" in tt,
            get: tt => tt.id,
            set: (tt, pt) => {
              tt.id = pt
            }
          },
          metadata: At
        }, Vt, ct), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: tt => "uniqueId" in tt,
            get: tt => tt.uniqueId,
            set: (tt, pt) => {
              tt.uniqueId = pt
            }
          },
          metadata: At
        }, zt, Et), (0, Lt.h)(null, null, it, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: tt => "name" in tt,
            get: tt => tt.name,
            set: (tt, pt) => {
              tt.name = pt
            }
          },
          metadata: At
        }, St, Jt), (0, Lt.h)(null, null, qt, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: tt => "metadata" in tt,
            get: tt => tt.metadata,
            set: (tt, pt) => {
              tt.metadata = pt
            }
          },
          metadata: At
        }, tp, pp), (0, Lt.h)(null, null, ot, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: tt => "checkReadyOnEveryCall" in tt,
            get: tt => tt.checkReadyOnEveryCall,
            set: (tt, pt) => {
              tt.checkReadyOnEveryCall = pt
            }
          },
          metadata: At
        }, hp, Lp), (0, Lt.h)(null, null, It, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: tt => "checkReadyOnlyOnce" in tt,
            get: tt => tt.checkReadyOnlyOnce,
            set: (tt, pt) => {
              tt.checkReadyOnlyOnce = pt
            }
          },
          metadata: At
        }, Rp, Ap), (0, Lt.h)(null, null, Qt, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: tt => "state" in tt,
            get: tt => tt.state,
            set: (tt, pt) => {
              tt.state = pt
            }
          },
          metadata: At
        }, bp, Up), (0, Lt.h)(null, null, Yt, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "_alpha" in tt,
            get: tt => tt._alpha,
            set: (tt, pt) => {
              tt._alpha = pt
            }
          },
          metadata: At
        }, Gp, ep), (0, Lt.h)(null, null, Bt, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: tt => "_backFaceCulling" in tt,
            get: tt => tt._backFaceCulling,
            set: (tt, pt) => {
              tt._backFaceCulling = pt
            }
          },
          metadata: At
        }, kp, mp), (0, Lt.h)(null, null, Dt, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "_textureRepetitionMode" in tt,
            get: tt => tt._textureRepetitionMode,
            set: (tt, pt) => {
              tt._textureRepetitionMode = pt
            }
          },
          metadata: At
        }, Tp, Op), (0, Lt.h)(null, null, Mt, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: tt => "textureRepetitionHexTilingParams" in tt,
            get: tt => tt.textureRepetitionHexTilingParams,
            set: (tt, pt) => {
              tt.textureRepetitionHexTilingParams = pt
            }
          },
          metadata: At
        }, rp, fp), (0, Lt.h)(null, null, Ct, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: tt => "_cullBackFaces" in tt,
            get: tt => tt._cullBackFaces,
            set: (tt, pt) => {
              tt._cullBackFaces = pt
            }
          },
          metadata: At
        }, Kp, ip), (0, Lt.h)(null, null, jt, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: tt => "sideOrientation" in tt,
            get: tt => tt.sideOrientation,
            set: (tt, pt) => {
              tt.sideOrientation = pt
            }
          },
          metadata: At
        }, qp, op), (0, Lt.h)(null, null, lt, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "_alphaMode" in tt,
            get: tt => tt._alphaMode,
            set: (tt, pt) => {
              tt._alphaMode = pt
            }
          },
          metadata: At
        }, Ip, Qp), (0, Lt.h)(null, null, Xt, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: tt => "_needDepthPrePass" in tt,
            get: tt => tt._needDepthPrePass,
            set: (tt, pt) => {
              tt._needDepthPrePass = pt
            }
          },
          metadata: At
        }, Yp, Bp), (0, Lt.h)(null, null, st, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: tt => "disableDepthWrite" in tt,
            get: tt => tt.disableDepthWrite,
            set: (tt, pt) => {
              tt.disableDepthWrite = pt
            }
          },
          metadata: At
        }, Dp, Mp), (0, Lt.h)(null, null, dt, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: tt => "disableColorWrite" in tt,
            get: tt => tt.disableColorWrite,
            set: (tt, pt) => {
              tt.disableColorWrite = pt
            }
          },
          metadata: At
        }, Cp, jp), (0, Lt.h)(null, null, Wt, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: tt => "forceDepthWrite" in tt,
            get: tt => tt.forceDepthWrite,
            set: (tt, pt) => {
              tt.forceDepthWrite = pt
            }
          },
          metadata: At
        }, lp, Xp), (0, Lt.h)(null, null, ut, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: tt => "depthFunction" in tt,
            get: tt => tt.depthFunction,
            set: (tt, pt) => {
              tt.depthFunction = pt
            }
          },
          metadata: At
        }, sp, dp), (0, Lt.h)(null, null, Pt, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: tt => "separateCullingPass" in tt,
            get: tt => tt.separateCullingPass,
            set: (tt, pt) => {
              tt.separateCullingPass = pt
            }
          },
          metadata: At
        }, Wp, Pp), (0, Lt.h)(null, null, gt, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "_fogEnabled" in tt,
            get: tt => tt._fogEnabled,
            set: (tt, pt) => {
              tt._fogEnabled = pt
            }
          },
          metadata: At
        }, gp, Fp), (0, Lt.h)(null, null, Ft, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: tt => "pointSize" in tt,
            get: tt => tt.pointSize,
            set: (tt, pt) => {
              tt.pointSize = pt
            }
          },
          metadata: At
        }, np, vp), (0, Lt.h)(null, null, nt, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: tt => "zOffset" in tt,
            get: tt => tt.zOffset,
            set: (tt, pt) => {
              tt.zOffset = pt
            }
          },
          metadata: At
        }, Zp, yp), (0, Lt.h)(null, null, vt, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: tt => "zOffsetUnits" in tt,
            get: tt => tt.zOffsetUnits,
            set: (tt, pt) => {
              tt.zOffsetUnits = pt
            }
          },
          metadata: At
        }, Np, wp), (0, Lt.h)(null, null, wt, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: tt => "_isVertexOutputInvariant" in tt,
            get: tt => tt._isVertexOutputInvariant,
            set: (tt, pt) => {
              tt._isVertexOutputInvariant = pt
            }
          },
          metadata: At
        }, xp, Hp), At && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: At
        })
      })(), tt.TriangleFillMode = 0, tt.WireFrameFillMode = 1, tt.PointFillMode = 2, tt.PointListDrawMode = 3, tt.LineListDrawMode = 4, tt.LineLoopDrawMode = 5, tt.LineStripDrawMode = 6, tt.TriangleStripDrawMode = 7, tt.TriangleFanDrawMode = 8, tt.ClockWiseSideOrientation = 0, tt.CounterClockWiseSideOrientation = 1, tt.ImageProcessingDirtyFlag = 64, tt.TextureDirtyFlag = 1, tt.LightDirtyFlag = 2, tt.FresnelDirtyFlag = 4, tt.AttributesDirtyFlag = 8, tt.MiscDirtyFlag = 16, tt.PrePassDirtyFlag = 32, tt.AllDirtyFlag = 127, tt.MATERIAL_OPAQUE = 0, tt.MATERIAL_ALPHATEST = 1, tt.MATERIAL_ALPHABLEND = 2, tt.MATERIAL_ALPHATESTANDBLEND = 3, tt.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, tt.MATERIAL_NORMALBLENDMETHOD_RNM = 1, tt.LIGHTFALLOFF_PHYSICAL = 0, tt.LIGHTFALLOFF_GLTF = 1, tt.LIGHTFALLOFF_STANDARD = 2, tt.OnEventObservable = new bt.c, tt.ForceVertexOutputInvariant = !1, tt._AllDirtyCallBack = tt => tt.markAllAsDirty(), tt._ImageProcessingDirtyCallBack = tt => tt.markAsImageProcessingDirty(), tt._TextureDirtyCallBack = tt => tt.markAsTexturesDirty(), tt._FresnelDirtyCallBack = tt => tt.markAsFresnelDirty(), tt._MiscDirtyCallBack = tt => tt.markAsMiscDirty(), tt._PrePassDirtyCallBack = tt => tt.markAsPrePassDirty(), tt._LightsDirtyCallBack = tt => tt.markAsLightDirty(), tt._AttributeDirtyCallBack = tt => tt.markAsAttributesDirty(), tt._FresnelAndMiscDirtyCallBack = pt => {
        tt._FresnelDirtyCallBack(pt), tt._MiscDirtyCallBack(pt)
      }, tt._TextureAndMiscDirtyCallBack = pt => {
        tt._TextureDirtyCallBack(pt), tt._MiscDirtyCallBack(pt)
      }, tt._DirtyCallbackArray = [], tt._RunDirtyCallBacks = pt => {
        for (const ht of tt._DirtyCallbackArray) ht(pt)
      }, tt
    })();
    Object.getOwnPropertyDescriptor(qt.prototype, "pluginManager") || Object.defineProperty(qt.prototype, "pluginManager", (0, it.g)("Material", "pluginManager"))
  },
  45176: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(44738);
    class Rt {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(tt) {
        this._DiffuseTextureEnabled !== tt && (this._DiffuseTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(tt) {
        this._BaseWeightTextureEnabled !== tt && (this._BaseWeightTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(tt) {
        this._BaseDiffuseRoughnessTextureEnabled !== tt && (this._BaseDiffuseRoughnessTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(tt) {
        this._DetailTextureEnabled !== tt && (this._DetailTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(tt) {
        this._DecalMapEnabled !== tt && (this._DecalMapEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(tt) {
        this._AmbientTextureEnabled !== tt && (this._AmbientTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(tt) {
        this._OpacityTextureEnabled !== tt && (this._OpacityTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(tt) {
        this._ReflectionTextureEnabled !== tt && (this._ReflectionTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(tt) {
        this._EmissiveTextureEnabled !== tt && (this._EmissiveTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(tt) {
        this._SpecularTextureEnabled !== tt && (this._SpecularTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(tt) {
        this._BumpTextureEnabled !== tt && (this._BumpTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(tt) {
        this._LightmapTextureEnabled !== tt && (this._LightmapTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(tt) {
        this._RefractionTextureEnabled !== tt && (this._RefractionTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(tt) {
        this._ColorGradingTextureEnabled !== tt && (this._ColorGradingTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(tt) {
        this._FresnelEnabled !== tt && (this._FresnelEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(tt) {
        this._ClearCoatTextureEnabled !== tt && (this._ClearCoatTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(tt) {
        this._ClearCoatBumpTextureEnabled !== tt && (this._ClearCoatBumpTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(tt) {
        this._ClearCoatTintTextureEnabled !== tt && (this._ClearCoatTintTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(tt) {
        this._SheenTextureEnabled !== tt && (this._SheenTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(tt) {
        this._AnisotropicTextureEnabled !== tt && (this._AnisotropicTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(tt) {
        this._ThicknessTextureEnabled !== tt && (this._ThicknessTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(tt) {
        this._RefractionIntensityTextureEnabled !== tt && (this._RefractionIntensityTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(tt) {
        this._TranslucencyIntensityTextureEnabled !== tt && (this._TranslucencyIntensityTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(tt) {
        this._TranslucencyColorTextureEnabled !== tt && (this._TranslucencyColorTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(tt) {
        this._IridescenceTextureEnabled !== tt && (this._IridescenceTextureEnabled = tt, Lt.b.MarkAllMaterialsAsDirty(1))
      }
    }
    Rt._DiffuseTextureEnabled = !0, Rt._BaseWeightTextureEnabled = !0, Rt._BaseDiffuseRoughnessTextureEnabled = !0, Rt._DetailTextureEnabled = !0, Rt._DecalMapEnabled = !0, Rt._AmbientTextureEnabled = !0, Rt._OpacityTextureEnabled = !0, Rt._ReflectionTextureEnabled = !0, Rt._EmissiveTextureEnabled = !0, Rt._SpecularTextureEnabled = !0, Rt._BumpTextureEnabled = !0, Rt._LightmapTextureEnabled = !0, Rt._RefractionTextureEnabled = !0, Rt._ColorGradingTextureEnabled = !0, Rt._FresnelEnabled = !0, Rt._ClearCoatTextureEnabled = !0, Rt._ClearCoatBumpTextureEnabled = !0, Rt._ClearCoatTintTextureEnabled = !0, Rt._SheenTextureEnabled = !0, Rt._AnisotropicTextureEnabled = !0, Rt._ThicknessTextureEnabled = !0, Rt._RefractionIntensityTextureEnabled = !0, Rt._TranslucencyIntensityTextureEnabled = !0, Rt._TranslucencyColorTextureEnabled = !0, Rt._IridescenceTextureEnabled = !0
  },
  45164: (tt, pt, ht) => {
    ht.d(pt, {
      D: () => Qt,
      H: () => jt,
      J: () => lt,
      N: () => Ot,
      P: () => Tt,
      S: () => yt,
      V: () => gt,
      Y: () => ut,
      ab: () => Wt,
      b: () => dt,
      c: () => Yt,
      cb: () => ot,
      d: () => mt,
      g: () => it,
      gb: () => st,
      hb: () => Nt,
      ib: () => wt,
      j: () => qt,
      jb: () => xt,
      mb: () => zt,
      n: () => Ct,
      q: () => Gt,
      qb: () => Vt,
      sb: () => ct,
      t: () => ft,
      ub: () => rt,
      v: () => Kt,
      y: () => It,
      z: () => Xt
    });
    var Lt = ht(42964),
      Rt = ht(41251),
      At = ht(45031),
      bt = ht(45170),
      Ut = ht(45176);

    function Gt(tt, pt, ht) {
      if (!tt || tt.LOGARITHMICDEPTH || tt.indexOf && tt.indexOf("LOGARITHMICDEPTH") >= 0) {
        const tt = ht.activeCamera;
        1 === tt.mode && Lt.c.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), pt.setFloat("logarithmicDepthConstant", 2 / (Math.log(tt.maxZ + 1) / Math.LN2))
      }
    }
    const et = {
        r: 0,
        g: 0,
        b: 0
      },
      kt = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function mt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      ht && tt.fogEnabled && (!pt || pt.applyFog) && 0 !== tt.fogMode && (ht.setFloat4("vFogInfos", tt.fogMode, tt.fogStart, tt.fogEnd, tt.fogDensity), Lt ? (tt.fogColor.toLinearSpaceToRef(et, tt.Vr().useExactSrgbConversions), ht.setColor3("vFogColor", et)) : ht.setColor3("vFogColor", tt.fogColor))
    }

    function Tt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
      const mt = tt.numMaxInfluencers || tt.numInfluencers;
      return mt <= 0 ? 0 : (pt.push("#define MORPHTARGETS"), tt.hasPositions && pt.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), tt.hasNormals && pt.push("#define MORPHTARGETTEXTURE_HASNORMALS"), tt.hasTangents && pt.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), tt.hasUVs && pt.push("#define MORPHTARGETTEXTURE_HASUVS"), tt.hasUV2s && pt.push("#define MORPHTARGETTEXTURE_HASUV2S"), tt.hasColors && pt.push("#define MORPHTARGETTEXTURE_HASCOLORS"), tt.supportsPositions && Rt && pt.push("#define MORPHTARGETS_POSITION"), tt.supportsNormals && At && pt.push("#define MORPHTARGETS_NORMAL"), tt.supportsTangents && bt && pt.push("#define MORPHTARGETS_TANGENT"), tt.supportsUVs && Ut && pt.push("#define MORPHTARGETS_UV"), tt.supportsUV2s && Gt && pt.push("#define MORPHTARGETS_UV2"), tt.supportsColors && et && pt.push("#define MORPHTARGETS_COLOR"), pt.push("#define NUM_MORPH_INFLUENCERS " + mt), tt.isUsingTextureForTargets && pt.push("#define MORPHTARGETS_TEXTURE"), kt.NUM_MORPH_INFLUENCERS = mt, kt.NORMAL = At, kt.TANGENT = bt, kt.UV = Ut, kt.UV2 = Gt, kt.COLOR = et, Ot(ht, Lt, kt, Rt), mt)
    }

    function Ot(tt, pt, ht) {
      let At = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const bt = ht.NUM_MORPH_INFLUENCERS;
      if (bt > 0 && Rt.d.LastCreatedEngine) {
        const Ut = Rt.d.LastCreatedEngine.getCaps().maxVertexAttribs,
          Gt = pt.morphTargetManager;
        if (Gt?.isUsingTextureForTargets) return;
        const et = Gt && Gt.supportsPositions && At,
          kt = Gt && Gt.supportsNormals && ht.NORMAL,
          mt = Gt && Gt.supportsTangents && ht.TANGENT,
          Tt = Gt && Gt.supportsUVs && ht.UV1,
          Ot = Gt && Gt.supportsUV2s && ht.UV2,
          rt = Gt && Gt.supportsColors && ht.VERTEXCOLOR;
        for (let ht = 0; ht < bt; ht++) et && tt.push("position" + ht), kt && tt.push("normal" + ht), mt && tt.push("tangent" + ht), Tt && tt.push("uv_" + ht), Ot && tt.push("uv2_" + ht), rt && tt.push("color" + ht), tt.length > Ut && Lt.c.Error("Cannot add more vertex attributes for mesh " + pt.name)
      }
    }

    function rt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      tt.push("world0"), tt.push("world1"), tt.push("world2"), tt.push("world3"), pt && (tt.push("previousWorld0"), tt.push("previousWorld1"), tt.push("previousWorld2"), tt.push("previousWorld3"))
    }

    function ft(tt, pt) {
      const ht = tt.morphTargetManager;
      tt && ht && pt.setFloatArray("morphTargetInfluences", ht.influences)
    }

    function Kt(tt, pt) {
      pt.bindToEffect(tt, "Scene")
    }

    function it(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Gt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        et = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        kt = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        mt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        Tt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (tt.texturesEnabled && Rt && Ut.b.ReflectionTextureEnabled) {
        if (ht.kLt("reflectionMatrix", Rt.getReflectionTextureMatrix()), ht.updateFloat2("vReflectionInfos", Rt.level * tt.iblIntensity, Tt), Gt && Rt.boundingBoxSize) {
          const tt = Rt;
          ht.updateVector3("vReflectionPosition", tt.boundingBoxPosition), ht.updateVector3("vReflectionSize", tt.boundingBoxSize)
        }
        if (At) {
          const tt = Rt.getSize().width;
          ht.updateFloat2("vReflectionFilteringInfo", tt, Math.log2(tt))
        }
        if (kt && !pt.USEIRRADIANCEMAP) {
          const tt = Rt.sphericalPolynomial;
          if (pt.USESPHERICALFROMREFLECTIONMAP && tt)
            if (pt.SPHERICAL_HARMONICS) {
              const pt = tt.preScaledHarmonics;
              ht.updateVector3("vSphericalL00", pt.l00), ht.updateVector3("vSphericalL1_1", pt.l1_1), ht.updateVector3("vSphericalL10", pt.l10), ht.updateVector3("vSphericalL11", pt.l11), ht.updateVector3("vSphericalL2_2", pt.l2_2), ht.updateVector3("vSphericalL2_1", pt.l2_1), ht.updateVector3("vSphericalL20", pt.l20), ht.updateVector3("vSphericalL21", pt.l21), ht.updateVector3("vSphericalL22", pt.l22)
            } else ht.updateFloat3("vSphericalX", tt.x.x, tt.x.y, tt.x.z), ht.updateFloat3("vSphericalY", tt.y.x, tt.y.y, tt.y.z), ht.updateFloat3("vSphericalZ", tt.z.x, tt.z.y, tt.z.z), ht.updateFloat3("vSphericalXX_ZZ", tt.xx.x - tt.zz.x, tt.xx.y - tt.zz.y, tt.xx.z - tt.zz.z), ht.updateFloat3("vSphericalYY_ZZ", tt.yy.x - tt.zz.x, tt.yy.y - tt.zz.y, tt.yy.z - tt.zz.z), ht.updateFloat3("vSphericalZZ", tt.zz.x, tt.zz.y, tt.zz.z), ht.updateFloat3("vSphericalXY", tt.xy.x, tt.xy.y, tt.xy.z), ht.updateFloat3("vSphericalYZ", tt.yz.x, tt.yz.y, tt.yz.z), ht.updateFloat3("vSphericalZX", tt.zx.x, tt.zx.y, tt.zx.z)
        } else et && pt.USEIRRADIANCEMAP && pt.USE_IRRADIANCE_DOMINANT_DIRECTION && Rt.irradianceTexture && ht.updateVector3("vReflectionDominantDirection", Rt.irradianceTexture._dominantDirection);
        bt && ht.updateFloat3("vReflectionMicrosurfaceInfos", Rt.getSize().width, Rt.lodGenerationScale, Rt.lodGenerationOffset)
      }
      mt && ht.updateColor3("vReflectionColor", Lt)
    }

    function qt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Lt && Ut.b.ReflectionTextureEnabled) {
        pt.LODBASEDMICROSFURACE ? ht.setTexture("reflectionSampler", Lt) : (ht.setTexture("reflectionSampler", Lt._lodTextureMid || Lt), ht.setTexture("reflectionSamplerLow", Lt._lodTextureLow || Lt), ht.setTexture("reflectionSamplerHigh", Lt._lodTextureHigh || Lt)), pt.USEIRRADIANCEMAP && ht.setTexture("irradianceSampler", Lt.irradianceTexture);
        const At = tt.iblCdfGenerator;
        Rt && At && ht.setTexture("icdfSampler", At.getIcdfTexture())
      }
    }

    function ot(tt, pt, ht) {
      pt._needUVs = !0, pt[ht] = !0, tt.optimizeUVAllocation && tt.getTextureMatrix().isIdentityAs3x2() ? (pt[ht + "DIRECTUV"] = tt.coordinatesIndex + 1, pt["MAINUV" + (tt.coordinatesIndex + 1)] = !0) : pt[ht + "DIRECTUV"] = 0
    }

    function It(tt, pt, ht) {
      const Lt = tt.getTextureMatrix();
      pt.kLt(ht + "Matrix", Lt)
    }

    function Qt(tt, pt, ht) {
      ht.BAKED_VERTEX_ANIMATION_TEXTURE && ht.INSTANCES && tt.push("bakedVertexAnimationSettingsInstanced")
    }

    function Yt(tt, pt, ht) {
      var Lt;
      if (pt && tt && (tt.computeBonesUsingShaders && pt._bonesComputationForcedToCPU && (tt.computeBonesUsingShaders = !1), tt.useBones && tt.computeBonesUsingShaders && tt.skeleton)) {
        const Rt = tt.skeleton;
        if (Rt.isUsingTextureForMatrices && pt.getUniformIndex("boneTextureInfo") > -1) {
          const ht = Rt.getTransformMatrixTexture(tt);
          pt.setTexture("boneSampler", ht), pt.setFloat2("boneTextureInfo", Rt._textureWidth, Rt._textureHeight)
        } else {
          const At = Rt.getTransformMatrices(tt);
          At && (pt.setMatrices("mBones", At), ht && tt.bJ().prePassRenderer && tt.bJ().prePassRenderer.getIndex(2) && (ht.previousBones[tt.uniqueId] || (ht.previousBones[tt.uniqueId] = At.slice()), pt.setMatrices("mPreviousBones", ht.previousBones[tt.uniqueId]), Lt = At, ht.previousBones[tt.uniqueId].set(Lt)))
        }
      }
    }

    function Bt(tt, pt, ht, Lt, Rt) {
      let At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      tt._bindLight(pt, ht, Lt, Rt, At)
    }
    const Dt = 4,
      Mt = new WeakMap;

    function Ct(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const At = Math.min(pt.lightSources.length, Rt);
      for (let bt = 0; bt < At; bt++) {
        Bt(pt.lightSources[bt], bt, tt, ht, "boolean" === typeof Lt ? Lt : Lt.SPECULARTERM, pt.receiveShadows)
      }
    }

    function jt(tt, pt, ht, Lt) {
      ht.NUM_BONE_INFLUENCERS > 0 && (Lt.addCPUSkinningFallback(0, pt), tt.push("matricesIndices"), tt.push("matricesWeights"), ht.NUM_BONE_INFLUENCERS > 4 && (tt.push("matricesIndicesExtra"), tt.push("matricesWeightsExtra")))
    }

    function lt(tt, pt) {
      (pt.INSTANCES || pt.THIN_INSTANCES) && rt(tt, !!pt.PREPASS_VELOCITY), pt.INSTANCESCOLOR && tt.push("instanceColor")
    }

    function Xt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Rt = 0;
      for (let At = 0; At < ht && tt["LIGHT" + At]; At++) At > 0 && (Rt = Lt + At, pt.addFallback(Rt, "LIGHT" + At)), tt.SHADOWS || (tt["SHADOW" + At] && pt.addFallback(Lt, "SHADOW" + At), tt["SHADOWPCF" + At] && pt.addFallback(Lt, "SHADOWPCF" + At), tt["SHADOWPCSS" + At] && pt.addFallback(Lt, "SHADOWPCSS" + At), tt["SHADOWPOISSON" + At] && pt.addFallback(Lt, "SHADOWPOISSON" + At), tt["SHADOWESM" + At] && pt.addFallback(Lt, "SHADOWESM" + At), tt["SHADOWCLOSEESM" + At] && pt.addFallback(Lt, "SHADOWCLOSEESM" + At));
      return Rt
    }

    function st(tt, pt, ht, Lt, Rt, At, bt) {
      let Ut = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Gt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        et = arguments.length > 9 ? arguments[9] : void 0,
        kt = arguments.length > 10 ? arguments[10] : void 0;
      if (bt._areMiscDirty) {
        bt.LOGARITHMICDEPTH = ht, bt.POINTSIZE = Lt, bt.FOG = Rt && function(tt, pt) {
          return pt.fogEnabled && tt.applyFog && 0 !== pt.fogMode
        }(tt, pt), bt.NONUNIFORMSCALING = tt.nonUniformScaling, bt.ALPHATEST = At, bt.DECAL_AFTER_DETAIL = Ut, bt.USE_VERTEX_PULLING = Gt, bt.RIGHT_HANDED = pt.useRightHandedSystem;
        const mt = Gt ? et?.geometry?.getIndexBuffer() : null,
          Tt = !!et && et.isUnIndexed;
        bt.VERTEX_PULLING_USE_INDEX_BUFFER = !!mt && !Tt, bt.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!mt || Tt) && mt.is32Bits, bt.VERTEXOUTPUT_INVARIANT = !!kt
      }
    }

    function dt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!tt.lightsEnabled || Lt) return !0;
      const Rt = pt.lightSources,
        At = Math.min(Rt.length, ht);
      for (let bt = 0; bt < At; bt++)
        if (!Rt[bt].areLightTexturesReady()) return !1;
      return !0
    }

    function Wt(tt, pt, ht, Rt) {
      let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!ht._areLightsDirty) return ht._needNormals;
      const Ut = At;
      At = function(tt, pt) {
        const ht = tt.Vr().getCaps().maxUniformBuffersPerShaderStage;
        if (null == ht) return pt;
        const Lt = Math.max(ht - Dt, 1);
        return Math.min(pt, Lt)
      }(tt, At);
      let Gt = 0;
      const et = {
        needNormals: ht._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (tt.lightsEnabled && !bt) {
        pt.lightSources.length > At && At < Ut && function(tt, pt, ht, Rt) {
          let At = Mt.get(tt);
          At || (At = new Set, Mt.set(tt, At)), At.has(Rt) || (At.add(Rt), Lt.c.Warn(`maxSimultaneousLights is ${pt} but this engine supports at most ${ht} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${Rt} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${Rt+Dt} uniform buffers, over the device limit of ${tt.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${ht}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${ht} or less to silence this warning.`))
        }(tt.Vr(), Ut, At, Math.min(pt.lightSources.length, Ut));
        for (const Lt of pt.lightSources)
          if (Pt(tt, pt, Lt, Gt, ht, Rt, et), Gt++, Gt === At) break
      }
      ht.SPECULARTERM = et.specularEnabled, ht.SHADOWS = et.shadowEnabled;
      const kt = Math.max(At, ht.MAXLIGHTCOUNT || 0);
      for (let Lt = Gt; Lt < kt; Lt++) void 0 !== ht["LIGHT" + Lt] && (ht["LIGHT" + Lt] = !1, ht["HEMILIGHT" + Lt] = !1, ht["POINTLIGHT" + Lt] = !1, ht["DIRLIGHT" + Lt] = !1, ht["SPOTLIGHT" + Lt] = !1, ht["AREALIGHT" + Lt] = !1, ht["CLUSTLIGHT" + Lt] = !1, ht["SHADOW" + Lt] = !1, ht["SHADOWCSM" + Lt] = !1, ht["SHADOWCSMDEBUG" + Lt] = !1, ht["SHADOWCSMNUM_CASCADES" + Lt] = !1, ht["SHADOWCSMUSESHADOWMAXZ" + Lt] = !1, ht["SHADOWCSMNOBLEND" + Lt] = !1, ht["SHADOWCSM_RIGHTHANDED" + Lt] = !1, ht["SHADOWPCF" + Lt] = !1, ht["SHADOWPCSS" + Lt] = !1, ht["SHADOWPOISSON" + Lt] = !1, ht["SHADOWESM" + Lt] = !1, ht["SHADOWCLOSEESM" + Lt] = !1, ht["SHADOWCUBE" + Lt] = !1, ht["SHADOWLOWQUALITY" + Lt] = !1, ht["SHADOWMEDIUMQUALITY" + Lt] = !1);
      ht.LIGHTCOUNT = Gt, ht.MAXLIGHTCOUNT = At;
      const mt = tt.Vr().getCaps();
      return void 0 === ht.SHADOWFLOAT && (et.needRebuild = !0), ht.SHADOWFLOAT = et.shadowEnabled && (mt.textureFloatRender && mt.textureFloatLinearFiltering || mt.textureHalfFloatRender && mt.textureHalfFloatLinearFiltering), ht.LIGHTMAPEXCLUDED = et.lightmapMode, et.needRebuild && ht.rebuild(), et.needNormals
    }

    function ut(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (pt && Ut.b.ReflectionTextureEnabled) {
        if (!pt.isReadyOrNotBlocking()) return !1;
        ht._needNormals = !0, ht.REFLECTION = !0, ht.GAMMAREFLECTION = pt.gammaSpace, ht.RGBDREFLECTION = pt.isRGBD, ht.LODINREFLECTIONALPHA = pt.lodLevelInAlpha, ht.LINEARSPECULARREFLECTION = pt.linearSpecularLOD, ht.USEIRRADIANCEMAP = !1, ht.LODBASEDMICROSFURACE = tt.Vr().getCaps().textureLOD;
        const bt = tt.Vr();
        switch (Lt && Rt > 0 ? (ht.NUM_SAMPLES = "" + Rt, bt._features.needTypeSuffixInShaderConstants && (ht.NUM_SAMPLES = ht.NUM_SAMPLES + "u"), ht.REALTIME_FILTERING = !0, tt.iblCdfGenerator && (ht.IBL_CDF_FILTERING = !0)) : ht.REALTIME_FILTERING = !1, ht.INVERTCUBICMAP = 6 === pt.coordinatesMode, ht.REFLECTIONMAP_3D = pt.isCube, ht.REFLECTIONMAP_OPPOSITEZ = ht.REFLECTIONMAP_3D && tt.useRightHandedSystem ? !pt.invertZ : pt.invertZ, ht.REFLECTIONMAP_CUBIC = !1, ht.REFLECTIONMAP_EXPLICIT = !1, ht.REFLECTIONMAP_PLANAR = !1, ht.REFLECTIONMAP_PROJECTION = !1, ht.REFLECTIONMAP_SKYBOX = !1, ht.REFLECTIONMAP_SPHERICAL = !1, ht.REFLECTIONMAP_EQUIRECTANGULAR = !1, ht.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, ht.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, pt.coordinatesMode) {
          case 0:
            ht.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            ht.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            ht.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            ht.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            ht.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            ht.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            ht.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            ht.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            ht.REFLECTIONMAP_CUBIC = !0, ht.USE_LOCAL_REFLECTIONMAP_CUBIC = !!pt.boundingBoxSize
        }
        5 !== pt.coordinatesMode && (pt.irradianceTexture ? (ht.USEIRRADIANCEMAP = !0, ht.USESPHERICALFROMREFLECTIONMAP = !1, ht.USESPHERICALINVERTEX = !1, pt.irradianceTexture._dominantDirection ? ht.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : ht.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : pt.isCube && (ht.USESPHERICALFROMREFLECTIONMAP = !0, ht.USEIRRADIANCEMAP = !1, ht.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, ht.USESPHERICALINVERTEX = At))
      } else ht.REFLECTION = !1, ht.REFLECTIONMAP_3D = !1, ht.REFLECTIONMAP_SPHERICAL = !1, ht.REFLECTIONMAP_PLANAR = !1, ht.REFLECTIONMAP_CUBIC = !1, ht.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, ht.REFLECTIONMAP_PROJECTION = !1, ht.REFLECTIONMAP_SKYBOX = !1, ht.REFLECTIONMAP_EXPLICIT = !1, ht.REFLECTIONMAP_EQUIRECTANGULAR = !1, ht.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, ht.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, ht.INVERTCUBICMAP = !1, ht.USESPHERICALFROMREFLECTIONMAP = !1, ht.USEIRRADIANCEMAP = !1, ht.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, ht.USESPHERICALINVERTEX = !1, ht.REFLECTIONMAP_OPPOSITEZ = !1, ht.LODINREFLECTIONALPHA = !1, ht.GAMMAREFLECTION = !1, ht.RGBDREFLECTION = !1, ht.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function Pt(tt, pt, ht, Lt, Rt, bt, Ut) {
      switch (Ut.needNormals = !0, void 0 === Rt["LIGHT" + Lt] && (Ut.needRebuild = !0), Rt["LIGHT" + Lt] = !0, Rt["SPOTLIGHT" + Lt] = !1, Rt["HEMILIGHT" + Lt] = !1, Rt["POINTLIGHT" + Lt] = !1, Rt["DIRLIGHT" + Lt] = !1, Rt["AREALIGHT" + Lt] = !1, Rt["CLUSTLIGHT" + Lt] = !1, ht.prepareLightSpecificDefines(Rt, Lt), Rt["LIGHT_FALLOFF_PHYSICAL" + Lt] = !1, Rt["LIGHT_FALLOFF_GLTF" + Lt] = !1, Rt["LIGHT_FALLOFF_STANDARD" + Lt] = !1, ht.falloffType) {
        case At.b.FALLOFF_GLTF:
          Rt["LIGHT_FALLOFF_GLTF" + Lt] = !0;
          break;
        case At.b.FALLOFF_PHYSICAL:
          Rt["LIGHT_FALLOFF_PHYSICAL" + Lt] = !0;
          break;
        case At.b.FALLOFF_STANDARD:
          Rt["LIGHT_FALLOFF_STANDARD" + Lt] = !0
      }
      if (bt && !ht.specular.equalsFloats(0, 0, 0) && (Ut.specularEnabled = !0), Rt["SHADOW" + Lt] = !1, Rt["SHADOWCSM" + Lt] = !1, Rt["SHADOWCSMDEBUG" + Lt] = !1, Rt["SHADOWCSMNUM_CASCADES" + Lt] = !1, Rt["SHADOWCSMUSESHADOWMAXZ" + Lt] = !1, Rt["SHADOWCSMNOBLEND" + Lt] = !1, Rt["SHADOWCSM_RIGHTHANDED" + Lt] = !1, Rt["SHADOWPCF" + Lt] = !1, Rt["SHADOWPCSS" + Lt] = !1, Rt["SHADOWPOISSON" + Lt] = !1, Rt["SHADOWESM" + Lt] = !1, Rt["SHADOWCLOSEESM" + Lt] = !1, Rt["SHADOWCUBE" + Lt] = !1, Rt["SHADOWLOWQUALITY" + Lt] = !1, Rt["SHADOWMEDIUMQUALITY" + Lt] = !1, pt && pt.receiveShadows && tt.shadowsEnabled && ht.shadowEnabled) {
        const pt = ht.getShadowGenerator(tt.activeCamera) ?? ht.getShadowGenerator();
        if (pt) {
          const tt = pt.getShadowMap();
          tt && tt.renderList && tt.renderList.length > 0 && (Ut.shadowEnabled = !0, pt.prepareDefines(Rt, Lt))
        }
      }
      ht.lightmapMode != At.b.LIGHTMAP_DEFAULT ? (Ut.lightmapMode = !0, Rt["LIGHTMAPEXCLUDED" + Lt] = !0, Rt["LIGHTMAPNOSPECULAR" + Lt] = ht.lightmapMode == At.b.LIGHTMAP_SHADOWSONLY) : (Rt["LIGHTMAPEXCLUDED" + Lt] = !1, Rt["LIGHTMAPNOSPECULAR" + Lt] = !1)
    }

    function gt(tt, pt, ht, Lt, Rt) {
      let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Gt = function(tt, pt) {
          let ht = !1;
          if (tt.activeCamera) {
            const Lt = pt.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              Rt = pt.CAMERA_PERSPECTIVE ? 1 : 0,
              At = 1 === tt.activeCamera.mode ? 1 : 0,
              bt = 0 === tt.activeCamera.mode ? 1 : 0;
            (Lt ^ At || Rt ^ bt) && (pt.CAMERA_ORTHOGRAPHIC = 1 === At, pt.CAMERA_PERSPECTIVE = 1 === bt, ht = !0)
          }
          return ht
        }(tt, Lt);
      !1 !== At && (Gt = (0, bt.m)(ht, tt, Lt)), Lt.DEPTHPREPASS !== !pt.getColorWrite() && (Lt.DEPTHPREPASS = !Lt.DEPTHPREPASS, Gt = !0), Lt.INSTANCES !== Rt && (Lt.INSTANCES = Rt, Gt = !0), Lt.THIN_INSTANCES !== Ut && (Lt.THIN_INSTANCES = Ut, Gt = !0), Gt && Lt.markAsUnprocessed()
    }
    const Ft = 40,
      nt = 64,
      vt = new WeakMap,
      Zt = new WeakSet;

    function yt(tt, pt, ht, Rt) {
      let At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        Ut = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!pt._areAttributesDirty && pt._needNormals === pt._normals && pt._needUVs === pt._uvs) return !1;
      pt._normals = pt._needNormals, pt._uvs = pt._needUVs, pt.NORMAL = pt._needNormals && tt.isVerticesDataPresent("normal"), pt._needNormals && tt.isVerticesDataPresent("tangent") && (pt.TANGENT = !0);
      for (let Lt = 1; Lt <= 6; ++Lt) pt["UV" + Lt] = !!pt._needUVs && tt.isVerticesDataPresent(`uv${1===Lt?"":Lt}`);
      if (ht) {
        const ht = tt.useVertexColors && tt.isVerticesDataPresent("color");
        pt.VERTEXCOLOR = ht, pt.VERTEXALPHA = tt.hasVertexAlpha && ht && bt
      }
      return tt.isVerticesDataPresent("instanceColor") && (tt.Vkt || tt.hasThinInstances) && (pt.INSTANCESCOLOR = !0), Rt && function(tt, pt) {
        if (tt.useBones && tt.computeBonesUsingShaders && tt.skeleton) {
          pt.NUM_BONE_INFLUENCERS = tt.numBoneInfluencers;
          const ht = void 0 !== pt.BONETEXTURE;
          if (tt.skeleton.isUsingTextureForMatrices && ht) pt.BONETEXTURE = !0;
          else {
            pt.BonesPerMesh = tt.skeleton.bones.length + 1, pt.BONETEXTURE = !ht && void 0;
            const Rt = tt.bJ(),
              At = Rt.prePassRenderer;
            if (At && At.enabled) {
              const ht = -1 === At.excludedSkinnedMesh.indexOf(tt);
              pt.BONES_VELOCITY_ENABLED = ht
            }
            const bt = !0 === pt.MULTIVIEW,
              Ut = 2 * pt.BonesPerMesh + (bt ? 1 : 0);
            if (vt.get(tt.skeleton) !== Ut) {
              vt.set(tt.skeleton, Ut);
              const ht = Rt.Vr().getCaps().maxVertexUniformVectors;
              if (ht && !Zt.has(tt.skeleton)) {
                const Rt = 4 * pt.BonesPerMesh,
                  At = bt ? nt : Ft,
                  Ut = Math.max(ht - At, 0);
                (Rt > Ut || bt && 3 * Rt > ht) && (Zt.add(tt.skeleton), Lt.c.Warn(`Skeleton "${tt.skeleton.name}": ${tt.skeleton.bones.length} bones stored as vertex uniforms use ${Rt} of ~${Ut} usable uniform vectors${bt?" (multiview)":""} on a device reporting ${ht}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else pt.NUM_BONE_INFLUENCERS = 0, pt.BonesPerMesh = 0, void 0 !== pt.BONETEXTURE && (pt.BONETEXTURE = !1)
      }(tt, pt), At && function(tt, pt) {
        const ht = tt.morphTargetManager;
        ht ? (pt.MORPHTARGETS_UV = ht.supportsUVs && pt.UV1, pt.MORPHTARGETS_UV2 = ht.supportsUV2s && pt.UV2, pt.MORPHTARGETS_TANGENT = ht.supportsTangents && pt.TANGENT, pt.MORPHTARGETS_NORMAL = ht.supportsNormals && pt.NORMAL, pt.MORPHTARGETS_POSITION = ht.supportsPositions, pt.MORPHTARGETS_COLOR = ht.supportsColors, pt.MORPHTARGETTEXTURE_HASUVS = ht.hasUVs, pt.MORPHTARGETTEXTURE_HASUV2S = ht.hasUV2s, pt.MORPHTARGETTEXTURE_HASTANGENTS = ht.hasTangents, pt.MORPHTARGETTEXTURE_HASNORMALS = ht.hasNormals, pt.MORPHTARGETTEXTURE_HASPOSITIONS = ht.hasPositions, pt.MORPHTARGETTEXTURE_HASCOLORS = ht.hasColors, pt.NUM_MORPH_INFLUENCERS = ht.numMaxInfluencers || ht.numInfluencers, pt.MORPHTARGETS = pt.NUM_MORPH_INFLUENCERS > 0, pt.MORPHTARGETS_TEXTURE = ht.isUsingTextureForTargets) : (pt.MORPHTARGETS_UV = !1, pt.MORPHTARGETS_UV2 = !1, pt.MORPHTARGETS_TANGENT = !1, pt.MORPHTARGETS_NORMAL = !1, pt.MORPHTARGETS_POSITION = !1, pt.MORPHTARGETS_COLOR = !1, pt.MORPHTARGETTEXTURE_HASUVS = !1, pt.MORPHTARGETTEXTURE_HASUV2S = !1, pt.MORPHTARGETTEXTURE_HASTANGENTS = !1, pt.MORPHTARGETTEXTURE_HASNORMALS = !1, pt.MORPHTARGETTEXTURE_HASPOSITIONS = !1, pt.MORPHTARGETTEXTURE_HAS_COLORS = !1, pt.MORPHTARGETS = !1, pt.NUM_MORPH_INFLUENCERS = 0)
      }(tt, pt), Ut && function(tt, pt) {
        const ht = tt.bakedVertexAnimationManager;
        pt.BAKED_VERTEX_ANIMATION_TEXTURE = !(!ht || !ht.isEnabled)
      }(tt, pt), !0
    }

    function Nt(tt, pt) {
      if (tt.activeCamera) {
        const ht = pt.MULTIVIEW;
        pt.MULTIVIEW = null !== tt.activeCamera.outputRenderTarget && tt.activeCamera.outputRenderTarget.getViewCount() > 1, pt.MULTIVIEW != ht && pt.markAsUnprocessed()
      }
    }

    function wt(tt, pt, ht) {
      const Lt = pt.ORDER_INDEPENDENT_TRANSPARENCY,
        Rt = pt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      pt.ORDER_INDEPENDENT_TRANSPARENCY = tt.useOrderIndependentTransparency && ht, pt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !tt.Vr().getCaps().textureFloatLinearFiltering, Lt === pt.ORDER_INDEPENDENT_TRANSPARENCY && Rt === pt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || pt.markAsUnprocessed()
    }

    function xt(tt, pt, ht) {
      const Lt = pt.PREPASS;
      if (!pt._arePrePassDirty) return;
      const Rt = [{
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
      if (tt.prePassRenderer && tt.prePassRenderer.enabled && ht) {
        pt.PREPASS = !0, pt.SCENE_MRT_COUNT = tt.prePassRenderer.mrtCount, pt.PREPASS_NORMAL_WORLDSPACE = tt.prePassRenderer.generateNormalsInWorldSpace, pt.PREPASS_COLOR = !0, pt.PREPASS_COLOR_INDEX = 0;
        for (let ht = 0; ht < Rt.length; ht++) {
          const Lt = tt.prePassRenderer.getIndex(Rt[ht].type); - 1 !== Lt ? (pt[Rt[ht].define] = !0, pt[Rt[ht].index] = Lt) : pt[Rt[ht].define] = !1
        }
      } else {
        pt.PREPASS = !1;
        for (let tt = 0; tt < Rt.length; tt++) pt[Rt[tt].define] = !1
      }
      pt.PREPASS != Lt && (pt.markAsUnprocessed(), pt.markAsImageProcessingDirty())
    }

    function Ht(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ut = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Gt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        et = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      Rt && Rt.push("Light" + tt), At || (pt.push("vLightData" + tt, "vLightDiffuse" + tt, "vLightSpecular" + tt, "vLightDirection" + tt, "vLightWidth" + tt, "vLightHeight" + tt, "vLightFalloff" + tt, "vLightGround" + tt, "vSliceData" + tt, "vSliceRanges" + tt, "lightMatrix" + tt, "shadowsInfo" + tt, "depthValues" + tt), ht.push("shadowTexture" + tt), ht.push("depthTexture" + tt), pt.push("viewFrustumZ" + tt, "cascadeBlendFactor" + tt, "lightSizeUVCorrection" + tt, "depthCorrection" + tt, "penumbraDarkness" + tt, "frustumLengths" + tt), Lt && (ht.push("projectionLightTexture" + tt), pt.push("textureProjectionMatrix" + tt)), bt && ht.push("iesLightTexture" + tt), Gt && ht.push("rectAreaLightEmissionTexture" + tt), Ut && (ht.push("lightDataTexture" + tt), et || ht.push("tileMaskTexture" + tt)))
    }

    function Vt(tt, pt, ht) {
      const Lt = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      ht && Lt.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), tt.push(...Lt);
      pt.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function ct(tt, pt, ht) {
      let Lt, Rt, At = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        bt = null;
      if (tt.uniformsNames) {
        const Ut = tt;
        Lt = Ut.uniformsNames, Rt = Ut.uniformBuffersNames, pt = Ut.samplers, ht = Ut.defines, At = Ut.maxSimultaneousLights || 0, bt = Ut.shaderLanguage ?? null
      } else Lt = tt, pt || (pt = []);
      for (let Ut = 0; Ut < At && ht["LIGHT" + Ut]; Ut++) Ht(Ut, Lt, pt, ht["PROJECTEDLIGHTTEXTURE" + Ut], Rt, !1, ht["IESLIGHTTEXTURE" + Ut], ht["CLUSTLIGHT" + Ut], ht["RECTAREALIGHTEMISSIONTEXTURE" + Ut], 1 === bt);
      ht.NUM_MORPH_INFLUENCERS && (Lt.push("morphTargetInfluences"), Lt.push("morphTargetCount")), ht.BAKED_VERTEX_ANIMATION_TEXTURE && (Lt.push("bakedVertexAnimationSettings"), Lt.push("bakedVertexAnimationTextureSizeInverted"), Lt.push("bakedVertexAnimationTime"), pt.push("bakedVertexAnimationTexture"))
    }

    function zt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      tt.addUniform("vReflectionInfos", 2), tt.addUniform("reflectionMatrix", 16), pt && tt.addUniform("vReflectionMicrosurfaceInfos", 3), ht && (tt.addUniform("vReflectionPosition", 3), tt.addUniform("vReflectionSize", 3)), Lt && (tt.addUniform("vReflectionFilteringInfo", 2), tt.addUniform("vReflectionDominantDirection", 3)), At && tt.addUniform("vReflectionColor", 3), Rt && (tt.addUniform("vSphericalL00", 3), tt.addUniform("vSphericalL1_1", 3), tt.addUniform("vSphericalL10", 3), tt.addUniform("vSphericalL11", 3), tt.addUniform("vSphericalL2_2", 3), tt.addUniform("vSphericalL2_1", 3), tt.addUniform("vSphericalL20", 3), tt.addUniform("vSphericalL21", 3), tt.addUniform("vSphericalL22", 3), tt.addUniform("vSphericalX", 3), tt.addUniform("vSphericalY", 3), tt.addUniform("vSphericalZ", 3), tt.addUniform("vSphericalXX_ZZ", 3), tt.addUniform("vSphericalYY_ZZ", 3), tt.addUniform("vSphericalZZ", 3), tt.addUniform("vSphericalXY", 3), tt.addUniform("vSphericalYZ", 3), tt.addUniform("vSphericalZX", 3))
    }
  },
  45179: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    var Lt = ht(41225),
      Rt = ht(45120);
    class At extends Rt.b {
      constructor(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(tt, pt, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new Lt.c, this._storeEffectOnSubMeshes = ht
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(tt, pt) {
        return !!tt && (!this._storeEffectOnSubMeshes || (!tt.FX || 0 === tt.FX.length || this.isReadyForSubMesh(tt, tt.FX[0], pt)))
      }
      _isReadyForSubMesh(tt) {
        const pt = tt.materialDefines;
        return !(this.checkReadyOnEveryCall || !tt.effect || !pt || pt._renderId !== this.bJ().getRenderId())
      }
      bindOnlyWorldMatrix(tt) {
        this._activeEffect.setMatrix("world", tt)
      }
      bindOnlyNormalMatrix(tt) {
        this._activeEffect.setMatrix("normalMatrix", tt)
      }
      bind(tt, pt) {
        pt && this.bindForSubMesh(tt, pt, pt.FX[0])
      }
      _afterBind(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(tt, pt, ht), this.bJ()._cachedEffect = pt, ht ? ht._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return ht._drawWrapper._forceRebindOnNextCall || tt.isCachedMaterialInvalid(this, pt, Lt)
      }
      dispose(tt, pt, ht) {
        this._activeEffect = void 0, super.dispose(tt, pt, ht)
      }
    }
  },
  45205: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    const Lt = new WeakMap;

    function Rt(tt) {
      const pt = tt.getVertexBuffers();
      if (!pt) return null;
      let ht = Lt.get(tt);
      if (ht) {
        let tt = !1;
        for (const Lt in pt)
          if (!ht.has(Lt)) {
            tt = !0;
            break
          } if (!tt) return ht
      } else ht = new Map, Lt.set(tt, ht);
      for (const Lt in pt) {
        const tt = pt[Lt];
        if (tt) {
          const pt = tt.byteOffset,
            Rt = tt.byteStride,
            At = tt.type,
            bt = tt.normalized;
          ht.set(Lt, {
            offset: pt,
            stride: Rt,
            type: At,
            normalized: bt
          })
        }
      }
      return ht
    }

    function At(tt, pt) {
      pt.forEach(((pt, ht) => {
        const Lt = `vp_${ht}_info`;
        tt.setFloat4(Lt, pt.offset, pt.stride, pt.type, pt.normalized ? 1 : 0)
      }))
    }
  },
  45153: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      e: () => Gt
    });
    var Lt = ht(44827),
      Rt = ht(41225),
      At = ht(44835);
    let bt = (() => {
      var tt;
      let pt, ht, Rt = [];
      return tt = class {
        static extractMinAndMaxIndexed(tt, pt, ht, Lt, Rt, At) {
          for (let bt = ht; bt < ht + Lt; bt++) {
            const ht = 3 * pt[bt],
              Lt = tt[ht],
              Ut = tt[ht + 1],
              Gt = tt[ht + 2];
            Rt.minimizeInPlaceFromFloats(Lt, Ut, Gt), At.maximizeInPlaceFromFloats(Lt, Ut, Gt)
          }
        }
        static extractMinAndMax(tt, pt, ht, Lt, Rt, At) {
          for (let bt = pt, Ut = pt * Lt; bt < pt + ht; bt++, Ut += Lt) {
            const pt = tt[Ut],
              ht = tt[Ut + 1],
              Lt = tt[Ut + 2];
            Rt.minimizeInPlaceFromFloats(pt, ht, Lt), At.maximizeInPlaceFromFloats(pt, ht, Lt)
          }
        }
      }, (() => {
        const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [At.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], ht = [At.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Lt.h)(tt, null, pt, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: tt => "extractMinAndMaxIndexed" in tt,
            get: tt => tt.extractMinAndMaxIndexed
          },
          metadata: bt
        }, null, Rt), (0, Lt.h)(tt, null, ht, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: tt => "extractMinAndMax" in tt,
            get: tt => tt.extractMinAndMax
          },
          metadata: bt
        }, null, Rt), bt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bt
        }), (0, Lt.l)(tt, Rt)
      })(), tt
    })();

    function Ut(tt, pt, ht, Lt) {
      let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Ut = new Rt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        Gt = new Rt.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return bt.extractMinAndMaxIndexed(tt, pt, ht, Lt, Ut, Gt), At && (Ut.x -= Ut.x * At.x + At.y, Ut.y -= Ut.y * At.x + At.y, Ut.z -= Ut.z * At.x + At.y, Gt.x += Gt.x * At.x + At.y, Gt.y += Gt.y * At.x + At.y, Gt.z += Gt.z * At.x + At.y), {
        minimum: Ut,
        maximum: Gt
      }
    }

    function Gt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        At = arguments.length > 4 ? arguments[4] : void 0;
      const Ut = new Rt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        Gt = new Rt.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return At || (At = 3), bt.extractMinAndMax(tt, pt, ht, At, Ut, Gt), Lt && (Ut.x -= Ut.x * Lt.x + Lt.y, Ut.y -= Ut.y * Lt.x + Lt.y, Ut.z -= Ut.z * Lt.x + Lt.y, Gt.x += Gt.x * Lt.x + Lt.y, Gt.y += Gt.y * Lt.x + Lt.y, Gt.z += Gt.z * Lt.x + Lt.y), {
        minimum: Ut,
        maximum: Gt
      }
    }
  },
  45129: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt
    });
    var Lt, Rt = ht(44980),
      At = ht(45136),
      bt = ht(45141),
      Ut = ht(45153),
      Gt = ht(45161),
      et = ht(44716);
    class kt {
      get materialDefines() {
        const tt = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof tt ? null : tt
      }
      set materialDefines(tt) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = tt
      }
      _getDrawWrapper(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        tt = tt ?? this._engine.currentRenderPassId;
        let ht = this._drawWrappers[tt];
        return !ht && pt && (this._drawWrappers[tt] = ht = new Gt.c(this._mesh.bJ().Vr())), ht
      }
      _removeDrawWrapper(tt) {
        let pt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[tt]?.dispose(pt), this._drawWrappers[tt] = void 0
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
      _setMainDrawWrapperOverride(tt) {
        this._mainDrawWrapperOverride = tt
      }
      setEffect(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Rt = this._drawWrapper;
        Rt.setEffect(tt, pt, Lt), void 0 !== ht && (Rt.materialContext = ht), tt || (Rt.defines = null, Rt.materialContext = void 0)
      }
      resetDrawCache(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== tt) return void this._removeDrawWrapper(tt, !0, pt);
          for (const tt of this._drawWrappers) tt?.dispose(pt)
        }
        this._drawWrappers = []
      }
      static AddToMesh(tt, pt, ht, Lt, Rt, At, bt) {
        return new kt(tt, pt, ht, Lt, Rt, At, bt, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(tt, pt, ht, Lt, Rt, At, bt) {
        let Ut = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Gt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = tt, this.verticesStart = pt, this.verticesCount = ht, this.indexStart = Lt, this.indexCount = Rt, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = At, this._renderingMesh = bt || At, Gt && At.FX.push(this), this._engine = this._mesh.bJ().Vr(), this.resetDrawCache(), this._trianglePlanes = [], this._id = At.FX.length - 1, Ut && (this.refreshBoundingInfo(), At.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      I6() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.I6() : this._boundingInfo
      }
      setBoundingInfo(tt) {
        return this._boundingInfo = tt, this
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
        const tt = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return tt || this._renderingMesh
      }
      Jr() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const pt = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!pt) return tt && this._mesh.bJ()._hasDefaultMaterial ? this._mesh.bJ().defaultMaterial : null;
        if (this._isMultiMaterial(pt)) {
          const tt = pt.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== tt && (this._currentMaterial = tt, this.resetDrawCache()), tt
        }
        return pt
      }
      _isMultiMaterial(tt) {
        return void 0 !== tt.getSubMaterial
      }
      refreshBoundingInfo() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (tt || (tt = this._renderingMesh.getVerticesData(Rt.l.PositionKind)), !tt) return this._boundingInfo = this._mesh.I6(), this;
        const pt = this._renderingMesh.UUt();
        let ht;
        if (0 === this.indexStart && this.indexCount === pt.length) {
          const tt = this._renderingMesh.I6();
          ht = {
            minimum: tt.minimum.clone(),
            maximum: tt.maximum.clone()
          }
        } else ht = (0, Ut.d)(tt, pt, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(ht.minimum, ht.maximum) : this._boundingInfo = new bt.b(ht.minimum, ht.maximum), this
      }
      _checkCollision(tt) {
        return this.I6()._checkCollision(tt)
      }
      updateBoundingInfo(tt) {
        let pt = this.I6();
        return pt || (this.refreshBoundingInfo(), pt = this.I6()), pt && pt.update(tt), this
      }
      isInFrustum(tt) {
        const pt = this.I6();
        return !!pt && pt.isInFrustum(tt, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(tt) {
        const pt = this.I6();
        return !!pt && pt.isCompletelyInFrustum(tt)
      }
      render(tt) {
        return this._renderingMesh.render(this, tt, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(tt, pt) {
        if (!this._linesIndexBuffer) {
          const ht = 6 * Math.floor(this.indexCount / 3),
            Lt = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(ht) : new Uint16Array(ht);
          let Rt = 0;
          if (0 === tt.length)
            for (let tt = this.indexStart; tt < this.indexStart + this.indexCount; tt += 3) Lt[Rt++] = tt, Lt[Rt++] = tt + 1, Lt[Rt++] = tt + 1, Lt[Rt++] = tt + 2, Lt[Rt++] = tt + 2, Lt[Rt++] = tt;
          else
            for (let pt = this.indexStart; pt < this.indexStart + this.indexCount; pt += 3) Lt[Rt++] = tt[pt], Lt[Rt++] = tt[pt + 1], Lt[Rt++] = tt[pt + 1], Lt[Rt++] = tt[pt + 2], Lt[Rt++] = tt[pt + 2], Lt[Rt++] = tt[pt];
          this._linesIndexBuffer = pt.createIndexBuffer(Lt), this._linesIndexCount = Lt.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(tt) {
        const pt = this.I6();
        return !!pt && tt.intersectsBox(pt.boundingBox)
      }
      intersects(tt, pt, ht, Lt, Rt) {
        const At = this.Jr();
        if (!At) return null;
        let bt = 3,
          Ut = !1;
        switch (At.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            bt = 1, Ut = !0
        }
        return 4 === At.fillMode ? ht.length ? this._intersectLines(tt, pt, ht, this._mesh.intersectionThreshold, Lt) : this._intersectUnIndexedLines(tt, pt, ht, this._mesh.intersectionThreshold, Lt) : !ht.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(tt, pt, ht, Lt, Rt) : this._intersectTriangles(tt, pt, ht, bt, Ut, Lt, Rt)
      }
      _intersectLines(tt, pt, ht, Lt, Rt) {
        let bt = null;
        for (let Ut = this.indexStart; Ut < this.indexStart + this.indexCount; Ut += 2) {
          const Gt = pt[ht[Ut]],
            et = pt[ht[Ut + 1]],
            kt = tt.intersectionSegment(Gt, et, Lt);
          if (!(kt < 0) && ((Rt || !bt || kt < bt.LO) && (bt = new At.d(null, null, kt), bt.faceId = Ut / 2, Rt))) break
        }
        return bt
      }
      _intersectUnIndexedLines(tt, pt, ht, Lt, Rt) {
        let bt = null;
        for (let Ut = this.verticesStart; Ut < this.verticesStart + this.verticesCount; Ut += 2) {
          const ht = pt[Ut],
            Gt = pt[Ut + 1],
            et = tt.intersectionSegment(ht, Gt, Lt);
          if (!(et < 0) && ((Rt || !bt || et < bt.LO) && (bt = new At.d(null, null, et), bt.faceId = Ut / 2, Rt))) break
        }
        return bt
      }
      _intersectTriangles(tt, pt, ht, Lt, Rt, At, bt) {
        let Ut = null,
          Gt = -1;
        for (let et = this.indexStart; et < this.indexStart + this.indexCount - (3 - Lt); et += Lt) {
          Gt++;
          const Lt = ht[et],
            kt = ht[et + 1],
            mt = ht[et + 2];
          if (Rt && 4294967295 === mt) {
            et += 2;
            continue
          }
          const Tt = pt[Lt],
            Ot = pt[kt],
            rt = pt[mt];
          if (!Tt || !Ot || !rt) continue;
          if (bt && !bt(Tt, Ot, rt, tt, Lt, kt, mt)) continue;
          const ft = tt.intersectsTriangle(Tt, Ot, rt);
          if (ft) {
            if (ft.LO < 0) continue;
            if ((At || !Ut || ft.LO < Ut.LO) && (Ut = ft, Ut.faceId = Gt, At)) break
          }
        }
        return Ut
      }
      _intersectUnIndexedTriangles(tt, pt, ht, Lt, Rt) {
        let At = null;
        for (let bt = this.verticesStart; bt < this.verticesStart + this.verticesCount; bt += 3) {
          const ht = pt[bt],
            Ut = pt[bt + 1],
            Gt = pt[bt + 2];
          if (Rt && !Rt(ht, Ut, Gt, tt, -1, -1, -1)) continue;
          const et = tt.intersectsTriangle(ht, Ut, Gt);
          if (et) {
            if (et.LO < 0) continue;
            if ((Lt || !At || et.LO < At.LO) && (At = et, At.faceId = bt / 3, Lt)) break
          }
        }
        return At
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(tt, pt) {
        const ht = new kt(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, tt, pt, !1);
        if (!this.IsGlobal) {
          const tt = this.I6();
          if (!tt) return ht;
          ht._boundingInfo = new bt.b(tt.minimum, tt.maximum)
        }
        return ht
      }
      dispose() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.bJ().Vr()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const pt = this._mesh.FX.indexOf(this);
        this._mesh.FX.splice(pt, 1), this.resetDrawCache(void 0, tt)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(tt, pt, ht, Lt, Rt) {
        let At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bt = Number.MAX_VALUE,
          Ut = -Number.MAX_VALUE;
        const Gt = (Rt || Lt).UUt();
        for (let et = pt; et < pt + ht; et++) {
          const tt = Gt[et];
          tt < bt && (bt = tt), tt > Ut && (Ut = tt)
        }
        return new kt(tt, bt, Ut - bt + 1, pt, ht, Lt, Rt, At)
      }
    }(Lt = kt.prototype).projectToRef ?? (Lt.projectToRef = (0, et.j)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);