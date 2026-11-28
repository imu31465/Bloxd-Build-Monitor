export const id = 298;
export const ids = [298];
export const modules = {
  42109: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    class dt {
      constructor(tt, jt, bt) {
        this.bu = tt, this.bv = jt, this.distance = bt, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  42122: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    var dt = bt(38561),
      qt = bt(38548),
      Kt = bt(38553);
    class Wt {
      constructor(tt, jt, bt) {
        this.vectors = (0, dt.e)(8, qt.o.Zero), this.center = qt.o.Zero(), this.centerWorld = qt.o.Zero(), this.extendSize = qt.o.Zero(), this.extendSizeWorld = qt.o.Zero(), this.directions = (0, dt.e)(3, qt.o.Zero), this.vectorsWorld = (0, dt.e)(8, qt.o.Zero), this.minimumWorld = qt.o.Zero(), this.maximumWorld = qt.o.Zero(), this.minimum = qt.o.Zero(), this.maximum = qt.o.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(tt, jt, bt)
      }
      reConstruct(tt, jt, bt) {
        const dt = tt.x,
          Kt = tt.y,
          Wt = tt.z,
          Dt = jt.x,
          Qt = jt.y,
          Ct = jt.z,
          Jt = this.vectors;
        this.minimum.ljt(dt, Kt, Wt), this.maximum.ljt(Dt, Qt, Ct), Jt[0].ljt(dt, Kt, Wt), Jt[1].ljt(Dt, Qt, Ct), Jt[2].ljt(Dt, Kt, Wt), Jt[3].ljt(dt, Qt, Wt), Jt[4].ljt(dt, Kt, Ct), Jt[5].ljt(Dt, Qt, Wt), Jt[6].ljt(dt, Qt, Ct), Jt[7].ljt(Dt, Kt, Ct), jt.addToRef(tt, this.center).scaleInPlace(.5), jt.subtractToRef(tt, this.extendSize).scaleInPlace(.5), this._worldMatrix = bt || qt.c.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(tt) {
        const jt = Wt._TmpVector3,
          bt = this.maximum.subtractToRef(this.minimum, jt[0]),
          dt = bt.length();
        bt.normalizeFromLength(dt);
        const qt = dt * tt,
          Kt = bt.scaleInPlace(.5 * qt),
          Dt = this.center.subtractToRef(Kt, jt[1]),
          Qt = this.center.addToRef(Kt, jt[2]);
        return this.reConstruct(Dt, Qt, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(tt) {
        const jt = this.minimumWorld,
          bt = this.maximumWorld,
          dt = this.directions,
          Kt = this.vectorsWorld,
          Wt = this.vectors;
        if (tt.isIdentity()) {
          jt.Tm(this.minimum), bt.Tm(this.maximum);
          for (let tt = 0; tt < 8; ++tt) Kt[tt].Tm(Wt[tt]);
          this.extendSizeWorld.Tm(this.extendSize), this.centerWorld.Tm(this.center)
        } else {
          jt.Ett(Number.MAX_VALUE), bt.Ett(-Number.MAX_VALUE);
          for (let dt = 0; dt < 8; ++dt) {
            const Dt = Kt[dt];
            qt.o.TransformCoordinatesToRef(Wt[dt], tt, Dt), jt.minimizeInPlace(Dt), bt.maximizeInPlace(Dt)
          }
          bt.subtractToRef(jt, this.extendSizeWorld).scaleInPlace(.5), bt.addToRef(jt, this.centerWorld).scaleInPlace(.5)
        }
        qt.o.FromArrayToRef(tt.m, 0, dt[0]), qt.o.FromArrayToRef(tt.m, 4, dt[1]), qt.o.FromArrayToRef(tt.m, 8, dt[2]), this._worldMatrix = tt
      }
      isInFrustum(tt) {
        return Wt.IsInFrustum(this.vectorsWorld, tt)
      }
      isCompletelyInFrustum(tt) {
        return Wt.IsCompletelyInFrustum(this.vectorsWorld, tt)
      }
      intersectsPoint(tt) {
        const jt = this.minimumWorld,
          bt = this.maximumWorld,
          dt = jt.x,
          qt = jt.y,
          Wt = jt.z,
          Dt = bt.x,
          Qt = bt.y,
          Ct = bt.z,
          Jt = tt.x,
          Vt = tt.y,
          pt = tt.z,
          It = -Kt.b;
        return !(Dt - Jt < It || It > Jt - dt) && (!(Qt - Vt < It || It > Vt - qt) && !(Ct - pt < It || It > pt - Wt))
      }
      intersectsSphere(tt) {
        return Wt.IntersectsSphere(this.minimumWorld, this.maximumWorld, tt.centerWorld, tt.radiusWorld)
      }
      intersectsMinMax(tt, jt) {
        const bt = this.minimumWorld,
          dt = this.maximumWorld,
          qt = bt.x,
          Kt = bt.y,
          Wt = bt.z,
          Dt = dt.x,
          Qt = dt.y,
          Ct = dt.z,
          Jt = tt.x,
          Vt = tt.y,
          pt = tt.z,
          It = jt.x,
          Tt = jt.y,
          nt = jt.z;
        return !(Dt < Jt || qt > It) && (!(Qt < Vt || Kt > Tt) && !(Ct < pt || Wt > nt))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(tt, jt) {
        return tt.intersectsMinMax(jt.minimumWorld, jt.maximumWorld)
      }
      static IntersectsSphere(tt, jt, bt, dt) {
        const Kt = Wt._TmpVector3[0];
        qt.o.ClampToRef(bt, tt, jt, Kt);
        return qt.o.DistanceSquared(bt, Kt) <= dt * dt
      }
      static IsCompletelyInFrustum(tt, jt) {
        for (let bt = 0; bt < 6; ++bt) {
          const dt = jt[bt];
          for (let jt = 0; jt < 8; ++jt)
            if (dt.dotCoordinate(tt[jt]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(tt, jt) {
        for (let bt = 0; bt < 6; ++bt) {
          let dt = !0;
          const qt = jt[bt];
          for (let jt = 0; jt < 8; ++jt)
            if (qt.dotCoordinate(tt[jt]) >= 0) {
              dt = !1;
              break
            } if (dt) return !1
        }
        return !0
      }
    }
    Wt._TmpVector3 = (0, dt.e)(3, qt.o.Zero)
  },
  42113: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Vt
    });
    var dt = bt(38561),
      qt = bt(38548),
      Kt = bt(42122);
    class Wt {
      constructor(tt, jt, bt) {
        this.center = qt.o.Zero(), this.centerWorld = qt.o.Zero(), this.minimum = qt.o.Zero(), this.maximum = qt.o.Zero(), this.reConstruct(tt, jt, bt)
      }
      reConstruct(tt, jt, bt) {
        this.minimum.Tm(tt), this.maximum.Tm(jt);
        const dt = qt.o.Distance(tt, jt);
        jt.addToRef(tt, this.center).scaleInPlace(.5), this.radius = .5 * dt, this._update(bt || qt.c.IdentityReadOnly)
      }
      scale(tt) {
        const jt = Wt._TmpVector3,
          bt = this.maximum.subtractToRef(this.minimum, jt[0]),
          dt = bt.length();
        bt.normalizeFromLength(dt);
        const qt = dt * tt,
          Kt = bt.scaleInPlace(.5 * qt),
          Dt = this.center.subtractToRef(Kt, jt[1]),
          Qt = this.center.addToRef(Kt, jt[2]);
        return this.reConstruct(Dt, Qt, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(tt) {
        if (tt.isIdentity()) this.centerWorld.Tm(this.center), this.radiusWorld = this.radius;
        else {
          qt.o.TransformCoordinatesToRef(this.center, tt, this.centerWorld);
          const jt = Wt._TmpVector3[0];
          qt.o.TransformNormalFromFloatsToRef(1, 1, 1, tt, jt), this.radiusWorld = Math.max(Math.abs(jt.x), Math.abs(jt.y), Math.abs(jt.z)) * this.radius
        }
      }
      isInFrustum(tt) {
        const jt = this.centerWorld,
          bt = this.radiusWorld;
        for (let dt = 0; dt < 6; dt++)
          if (tt[dt].dotCoordinate(jt) <= -bt) return !1;
        return !0
      }
      isCenterInFrustum(tt) {
        const jt = this.centerWorld;
        for (let bt = 0; bt < 6; bt++)
          if (tt[bt].dotCoordinate(jt) < 0) return !1;
        return !0
      }
      intersectsPoint(tt) {
        const jt = qt.o.DistanceSquared(this.centerWorld, tt);
        return !(this.radiusWorld * this.radiusWorld < jt)
      }
      static Intersects(tt, jt) {
        const bt = qt.o.DistanceSquared(tt.centerWorld, jt.centerWorld),
          dt = tt.radiusWorld + jt.radiusWorld;
        return !(dt * dt < bt)
      }
      static CreateFromCenterAndRadius(tt, jt, bt) {
        this._TmpVector3[0].Tm(tt), this._TmpVector3[1].ljt(0, 0, jt), this._TmpVector3[2].Tm(tt), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].GKt(this._TmpVector3[1]);
        const dt = new Wt(this._TmpVector3[0], this._TmpVector3[2]);
        return dt._worldMatrix = bt || qt.c.Identity(), dt
      }
    }
    Wt._TmpVector3 = (0, dt.e)(3, qt.o.Zero);
    const Dt = {
        min: 0,
        max: 0
      },
      Qt = {
        min: 0,
        max: 0
      },
      Ct = (tt, jt, bt) => {
        const dt = qt.o.Dot(jt.centerWorld, tt),
          Kt = Math.abs(qt.o.Dot(jt.directions[0], tt)) * jt.extendSize.x + Math.abs(qt.o.Dot(jt.directions[1], tt)) * jt.extendSize.y + Math.abs(qt.o.Dot(jt.directions[2], tt)) * jt.extendSize.z;
        bt.min = dt - Kt, bt.max = dt + Kt
      },
      Jt = (tt, jt, bt) => (Ct(tt, jt, Dt), Ct(tt, bt, Qt), !(Dt.min > Qt.max || Qt.min > Dt.max));
    class Vt {
      constructor(tt, jt, bt) {
        this._isLocked = !1, this.boundingBox = new Kt.d(tt, jt, bt), this.PKt = new Wt(tt, jt, bt)
      }
      reConstruct(tt, jt, bt) {
        this.boundingBox.reConstruct(tt, jt, bt), this.PKt.reConstruct(tt, jt, bt)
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
        this._isLocked || (this.boundingBox._update(tt), this.PKt._update(tt))
      }
      centerOn(tt, jt) {
        const bt = Vt._TmpVector3[0].Tm(tt).GKt(jt),
          dt = Vt._TmpVector3[1].Tm(tt).addInPlace(jt);
        return this.boundingBox.reConstruct(bt, dt, this.boundingBox.getWorldMatrix()), this.PKt.reConstruct(bt, dt, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(tt) {
        const jt = qt.o.Minimize(this.minimum, tt),
          bt = qt.o.Maximize(this.maximum, tt);
        return this.reConstruct(jt, bt, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(tt) {
        const jt = qt.j.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(jt);
        const bt = qt.j.sI[0];
        return qt.o.TransformCoordinatesToRef(tt.boundingBox.minimumWorld, jt, bt), this.encapsulate(bt), qt.o.TransformCoordinatesToRef(tt.boundingBox.maximumWorld, jt, bt), this.encapsulate(bt), this
      }
      scale(tt) {
        return this.boundingBox.scale(tt), this.PKt.scale(tt), this
      }
      isInFrustum(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === jt || 3 === jt) && this.PKt.isCenterInFrustum(tt)) return !0;
        if (!this.PKt.isInFrustum(tt)) return !1;
        return !(1 !== jt && 3 !== jt) || this.boundingBox.isInFrustum(tt)
      }
      get diagonalLength() {
        const tt = this.boundingBox;
        return tt.maximumWorld.subtractToRef(tt.minimumWorld, Vt._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(tt) {
        return this.boundingBox.isCompletelyInFrustum(tt)
      }
      _checkCollision(tt) {
        return tt._canDoCollision(this.PKt.centerWorld, this.PKt.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(tt) {
        return !!this.PKt.centerWorld && (!!this.PKt.intersectsPoint(tt) && !!this.boundingBox.intersectsPoint(tt))
      }
      intersects(tt, jt) {
        if (!Wt.Intersects(this.PKt, tt.PKt)) return !1;
        if (!Kt.d.Intersects(this.boundingBox, tt.boundingBox)) return !1;
        if (!jt) return !0;
        const bt = this.boundingBox,
          dt = tt.boundingBox;
        return !!Jt(bt.directions[0], bt, dt) && (!!Jt(bt.directions[1], bt, dt) && (!!Jt(bt.directions[2], bt, dt) && (!!Jt(dt.directions[0], bt, dt) && (!!Jt(dt.directions[1], bt, dt) && (!!Jt(dt.directions[2], bt, dt) && (!!Jt(qt.o.Cross(bt.directions[0], dt.directions[0]), bt, dt) && (!!Jt(qt.o.Cross(bt.directions[0], dt.directions[1]), bt, dt) && (!!Jt(qt.o.Cross(bt.directions[0], dt.directions[2]), bt, dt) && (!!Jt(qt.o.Cross(bt.directions[1], dt.directions[0]), bt, dt) && (!!Jt(qt.o.Cross(bt.directions[1], dt.directions[1]), bt, dt) && (!!Jt(qt.o.Cross(bt.directions[1], dt.directions[2]), bt, dt) && (!!Jt(qt.o.Cross(bt.directions[2], dt.directions[0]), bt, dt) && (!!Jt(qt.o.Cross(bt.directions[2], dt.directions[1]), bt, dt) && !!Jt(qt.o.Cross(bt.directions[2], dt.directions[2]), bt, dt))))))))))))))
      }
    }
    Vt._TmpVector3 = (0, dt.e)(2, qt.o.Zero)
  },
  42144: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => Qt,
      k: () => Dt,
      o: () => Wt
    });
    var dt = bt(41964),
      qt = bt(38548);

    function Kt(tt) {
      -1 === tt.indexOf("vClipPlane") && tt.push("vClipPlane"), -1 === tt.indexOf("vClipPlane2") && tt.push("vClipPlane2"), -1 === tt.indexOf("vClipPlane3") && tt.push("vClipPlane3"), -1 === tt.indexOf("vClipPlane4") && tt.push("vClipPlane4"), -1 === tt.indexOf("vClipPlane5") && tt.push("vClipPlane5"), -1 === tt.indexOf("vClipPlane6") && tt.push("vClipPlane6")
    }

    function Wt(tt, jt, bt) {
      const dt = !!(tt.clipPlane ?? jt.clipPlane),
        qt = !!(tt.clipPlane2 ?? jt.clipPlane2),
        Kt = !!(tt.clipPlane3 ?? jt.clipPlane3),
        Wt = !!(tt.clipPlane4 ?? jt.clipPlane4),
        Dt = !!(tt.clipPlane5 ?? jt.clipPlane5),
        Qt = !!(tt.clipPlane6 ?? jt.clipPlane6);
      dt && bt.push("#define CLIPPLANE"), qt && bt.push("#define CLIPPLANE2"), Kt && bt.push("#define CLIPPLANE3"), Wt && bt.push("#define CLIPPLANE4"), Dt && bt.push("#define CLIPPLANE5"), Qt && bt.push("#define CLIPPLANE6")
    }

    function Dt(tt, jt, bt) {
      let dt = !1;
      const qt = !!(tt.clipPlane ?? jt.clipPlane),
        Kt = !!(tt.clipPlane2 ?? jt.clipPlane2),
        Wt = !!(tt.clipPlane3 ?? jt.clipPlane3),
        Dt = !!(tt.clipPlane4 ?? jt.clipPlane4),
        Qt = !!(tt.clipPlane5 ?? jt.clipPlane5),
        Ct = !!(tt.clipPlane6 ?? jt.clipPlane6);
      return bt.CLIPPLANE !== qt && (bt.CLIPPLANE = qt, dt = !0), bt.CLIPPLANE2 !== Kt && (bt.CLIPPLANE2 = Kt, dt = !0), bt.CLIPPLANE3 !== Wt && (bt.CLIPPLANE3 = Wt, dt = !0), bt.CLIPPLANE4 !== Dt && (bt.CLIPPLANE4 = Dt, dt = !0), bt.CLIPPLANE5 !== Qt && (bt.CLIPPLANE5 = Qt, dt = !0), bt.CLIPPLANE6 !== Ct && (bt.CLIPPLANE6 = Ct, dt = !0), dt
    }

    function Qt(tt, jt, bt) {
      let dt = jt.clipPlane ?? bt.clipPlane;
      Ct(tt, "vClipPlane", dt), dt = jt.clipPlane2 ?? bt.clipPlane2, Ct(tt, "vClipPlane2", dt), dt = jt.clipPlane3 ?? bt.clipPlane3, Ct(tt, "vClipPlane3", dt), dt = jt.clipPlane4 ?? bt.clipPlane4, Ct(tt, "vClipPlane4", dt), dt = jt.clipPlane5 ?? bt.clipPlane5, Ct(tt, "vClipPlane5", dt), dt = jt.clipPlane6 ?? bt.clipPlane6, Ct(tt, "vClipPlane6", dt)
    }

    function Ct(tt, jt, bt) {
      if (bt) {
        const Kt = dt.c.Hx()?.floatingOriginOffset || qt.o.ZeroReadOnly;
        tt.setFloat4(jt, bt.normal.x, bt.normal.y, bt.normal.z, bt.d + qt.o.Dot(bt.normal, Kt))
      }
    }
  },
  42162: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    class dt {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(tt, jt) {
        this._defines[tt] || (tt < this._currentRank && (this._currentRank = tt), tt > this._maxRank && (this._maxRank = tt), this._defines[tt] = new Array), this._defines[tt].push(jt)
      }
      addCPUSkinningFallback(tt, jt) {
        this._mesh = jt, tt < this._currentRank && (this._currentRank = tt), tt > this._maxRank && (this._maxRank = tt)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(tt, jt) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, tt = tt.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), jt._bonesComputationForcedToCPU = !0;
          const bt = this._mesh.Hx();
          for (let tt = 0; tt < bt.meshes.length; tt++) {
            const dt = bt.meshes[tt];
            if (dt.material) {
              if (dt.computeBonesUsingShaders && 0 !== dt.numBoneInfluencers)
                if (dt.material.getEffect() === jt) dt.computeBonesUsingShaders = !1;
                else if (dt.kN)
                for (const tt of dt.kN) {
                  if (tt.effect === jt) {
                    dt.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && dt.computeBonesUsingShaders && dt.numBoneInfluencers > 0 && (dt.computeBonesUsingShaders = !1)
          }
        } else {
          const jt = this._defines[this._currentRank];
          if (jt)
            for (let bt = 0; bt < jt.length; bt++) tt = tt.replace("#define " + jt[bt], "");
          this._currentRank++
        }
        return tt
      }
    }
  },
  42101: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => it
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(41912),
      Wt = bt(38578),
      Dt = bt(38570),
      Qt = bt(42106),
      Ct = bt(41940),
      Jt = bt(40187),
      Vt = bt(39243),
      pt = bt(42131),
      It = bt(41818);
    let Tt = (() => {
      var tt;
      let jt, bt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, Tt, nt, ot = [];
      return tt = class {
        constructor() {
          this._func = (0, dt.l)(this, ot), this.reset()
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
          It.e.Clone((() => tt), this)
        }
        serialize() {
          return It.e.Serialize(this)
        }
        parse(tt, jt, bt) {
          It.e.Parse((() => this), tt, jt, bt)
        }
      }, (() => {
        const It = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [(0, qt.J)()], bt = [(0, qt.J)()], Kt = [(0, qt.J)()], Wt = [(0, qt.J)()], Dt = [(0, qt.J)()], Qt = [(0, qt.J)()], Ct = [(0, qt.J)()], Jt = [(0, qt.J)()], Vt = [(0, qt.J)()], pt = [(0, qt.J)()], Tt = [(0, qt.J)()], nt = [(0, qt.J)()], (0, dt.i)(tt, null, jt, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: tt => "func" in tt,
            get: tt => tt.func
          },
          metadata: It
        }, null, ot), (0, dt.i)(tt, null, bt, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: tt => "backFunc" in tt,
            get: tt => tt.backFunc
          },
          metadata: It
        }, null, ot), (0, dt.i)(tt, null, Kt, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: tt => "funcRef" in tt,
            get: tt => tt.funcRef
          },
          metadata: It
        }, null, ot), (0, dt.i)(tt, null, Wt, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: tt => "funcMask" in tt,
            get: tt => tt.funcMask
          },
          metadata: It
        }, null, ot), (0, dt.i)(tt, null, Dt, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: tt => "opStencilFail" in tt,
            get: tt => tt.opStencilFail
          },
          metadata: It
        }, null, ot), (0, dt.i)(tt, null, Qt, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: tt => "opDepthFail" in tt,
            get: tt => tt.opDepthFail
          },
          metadata: It
        }, null, ot), (0, dt.i)(tt, null, Ct, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: tt => "opStencilDepthPass" in tt,
            get: tt => tt.opStencilDepthPass
          },
          metadata: It
        }, null, ot), (0, dt.i)(tt, null, Jt, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: tt => "backOpStencilFail" in tt,
            get: tt => tt.backOpStencilFail
          },
          metadata: It
        }, null, ot), (0, dt.i)(tt, null, Vt, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: tt => "backOpDepthFail" in tt,
            get: tt => tt.backOpDepthFail
          },
          metadata: It
        }, null, ot), (0, dt.i)(tt, null, pt, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: tt => "backOpStencilDepthPass" in tt,
            get: tt => tt.backOpStencilDepthPass
          },
          metadata: It
        }, null, ot), (0, dt.i)(tt, null, Tt, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: tt => "mask" in tt,
            get: tt => tt.mask
          },
          metadata: It
        }, null, ot), (0, dt.i)(tt, null, nt, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "enabled" in tt,
            get: tt => tt.enabled
          },
          metadata: It
        }, null, ot), It && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: It
        })
      })(), tt
    })();
    var nt = bt(42136),
      ot = bt(41738),
      rt = bt(41707);
    let it = (() => {
      var tt;
      let jt, bt, rt, it, Rt, zt, lt, Bt, Yt, Nt, vt, Ot, St, Mt, Ht, ct, st, mt, et, Ut, Gt, xt, ht, Zt, Pt, ut, gt, Xt, Et, Ft = [],
        yt = [],
        Lt = [],
        kt = [],
        ft = [],
        wt = [],
        At = [],
        tj = [],
        jj = [],
        bj = [],
        dj = [],
        qj = [],
        Kj = [],
        Wj = [],
        Dj = [],
        aj = [],
        Qj = [],
        Cj = [],
        Jj = [],
        Vj = [],
        pj = [],
        Ij = [],
        Tj = [],
        nj = [],
        oj = [],
        rj = [],
        ij = [],
        Rj = [],
        zj = [],
        lj = [],
        Bj = [],
        Yj = [],
        Nj = [],
        vj = [],
        Oj = [],
        Sj = [],
        Mj = [],
        Hj = [],
        cj = [],
        sj = [],
        mj = [],
        ej = [],
        Uj = [],
        Gj = [],
        xj = [],
        hj = [],
        Zj = [],
        Pj = [],
        uj = [],
        gj = [],
        Xj = [];
      return tt = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(jt) {
          this._useVertexPulling !== jt && (this._useVertexPulling = jt, this.idt(tt.MiscDirtyFlag))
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
        set alpha(jt) {
          if (this._alpha === jt) return;
          const bt = this._alpha;
          this._alpha = jt, 1 !== bt && 1 !== jt || this.idt(tt.MiscDirtyFlag + tt.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(jt) {
          this._backFaceCulling !== jt && (this._backFaceCulling = jt, this.idt(tt.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(jt) {
          const bt = Math.max(0, Math.min(0 | jt, 4));
          this._textureRepetitionMode !== bt && (this._textureRepetitionMode = bt, this.idt(tt.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(jt) {
          this._cullBackFaces !== jt && (this._cullBackFaces = jt, this.idt(tt.TextureDirtyFlag))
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
          this._onDisposeObserver && this.Zx.remove(this._onDisposeObserver), this._onDisposeObserver = this.Zx.add(tt)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new Wt.d), this._onBindObservable
        }
        set onBind(tt) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(tt)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new Wt.d), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new Wt.d), this._onEffectCreatedObservable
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
        setAlphaMode(jt) {
          let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[bt] !== jt && (this._alphaMode[bt] = jt, this.idt(tt.TextureDirtyFlag))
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
        set fogEnabled(jt) {
          this._fogEnabled !== jt && (this._fogEnabled = jt, this.idt(tt.MiscDirtyFlag))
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
        set wireframe(jt) {
          this.fillMode = jt ? tt.WireFrameFillMode : tt.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case tt.PointFillMode:
            case tt.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(jt) {
          this.fillMode = jt ? tt.PointFillMode : tt.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(jt) {
          this._fillMode !== jt && (this._fillMode = jt, this.idt(tt.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(tt) {
          const jt = this.Hx().HI().getCaps().fragmentDepthSupported;
          tt && !jt && Jt.d.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = tt && jt, this._markAllSubMeshesAsMiscDirty()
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
        constructor(jt, bt, qt) {
          let Qt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, dt.l)(this, Ft), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, dt.l)(this, yt, void 0), this.uniqueId = ((0, dt.l)(this, Lt), (0, dt.l)(this, kt, void 0)), this._loadedUniqueId = (0, dt.l)(this, ft), this.name = (0, dt.l)(this, wt, void 0), this.metadata = ((0, dt.l)(this, At), (0, dt.l)(this, tj, null)), this._internalMetadata = (0, dt.l)(this, jj), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, dt.l)(this, bj, !1), this.checkReadyOnlyOnce = ((0, dt.l)(this, dj), (0, dt.l)(this, qj, !1)), this.state = ((0, dt.l)(this, Kj), (0, dt.l)(this, Wj, "")), this._alpha = ((0, dt.l)(this, Dj), (0, dt.l)(this, aj, 1)), this.inspectableCustomProperties = (0, dt.l)(this, Qj), this._backFaceCulling = (0, dt.l)(this, Cj, !0), this._textureRepetitionMode = ((0, dt.l)(this, Jj), (0, dt.l)(this, Vj, 0)), this.textureRepetitionHexTilingParams = ((0, dt.l)(this, pj), (0, dt.l)(this, Ij, [1, .6, 7, .5])), this._cullBackFaces = ((0, dt.l)(this, Tj), (0, dt.l)(this, nj, !0)), this._blockDirtyMechanism = ((0, dt.l)(this, oj), !1), this.sideOrientation = (0, dt.l)(this, rj, null), this.onCompiled = ((0, dt.l)(this, ij), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.Zx = new Wt.d, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, dt.l)(this, Rj, [2]), this._needDepthPrePass = ((0, dt.l)(this, zj), (0, dt.l)(this, lj, !1)), this.disableDepthWrite = ((0, dt.l)(this, Bj), (0, dt.l)(this, Yj, !1)), this.disableColorWrite = ((0, dt.l)(this, Nj), (0, dt.l)(this, vj, !1)), this.forceDepthWrite = ((0, dt.l)(this, Oj), (0, dt.l)(this, Sj, !1)), this.depthFunction = ((0, dt.l)(this, Mj), (0, dt.l)(this, Hj, 0)), this.separateCullingPass = ((0, dt.l)(this, cj), (0, dt.l)(this, sj, !1)), this._fogEnabled = ((0, dt.l)(this, mj), (0, dt.l)(this, ej, !0)), this.pointSize = ((0, dt.l)(this, Uj), (0, dt.l)(this, Gj, 1)), this.zOffset = ((0, dt.l)(this, xj), (0, dt.l)(this, hj, 0)), this.zOffsetUnits = ((0, dt.l)(this, Zj), (0, dt.l)(this, Pj, 0)), this.clipPlane = (0, dt.l)(this, uj), this.stencil = new Tt, this._isVertexOutputInvariant = (0, dt.l)(this, gj, tt.ForceVertexOutputInvariant), this._materialContext = (0, dt.l)(this, Xj), this._useUBO = !1, this._fillMode = tt.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = jt;
          const Jt = bt || Dt.d.LastCreatedScene;
          Jt && (this._scene = Jt, this._dirtyCallbacks = {}, this._forceGLSL = Qt, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = jt || Kt.e.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.HI().createMaterialContext(), this._drawWrapper = new pt.d(this._scene.HI(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new Ct.d(this._scene.HI(), void 0, void 0, jt), this._useUBO = this.Hx().HI().supportsUniformBuffers, this._createUniformBuffer(), qt || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), tt.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const tt = this.Hx().HI();
          this._uniformBuffer?.dispose(), tt.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new Ct.d(tt, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new Ct.d(this._scene.HI(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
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
        isReady(tt, jt) {
          return !0
        }
        isReadyForSubMesh(tt, jt, bt) {
          const dt = jt.materialDefines;
          return !!dt && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = dt, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        Hx() {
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
          let jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const bt = this.Hx().meshes;
          for (const tt of bt)
            if (tt.kN)
              for (const bt of tt.kN)
                if (bt.UI() === this)
                  for (const tt of bt._drawWrappers) tt && this._materialContext === tt.materialContext && (tt._wasPreviouslyReady = !1, tt._wasPreviouslyUsingInstances = null, tt._forceRebindOnNextCall = jt);
          jt && this.idt(tt.AllDirtyFlag)
        }
        _preBind(jt) {
          let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const dt = this._scene.HI(),
            qt = (null == bt ? this.sideOrientation : bt) === tt.ClockWiseSideOrientation,
            Kt = jt || this._getDrawWrapper();
          return (0, ot.c)(Kt) && Kt.materialContext && (Kt.materialContext.useVertexPulling = this.useVertexPulling), dt.enableEffect(Kt), dt.setState(this.backFaceCulling, this.zOffset, !1, qt, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), qt
        }
        bind(tt, jt) {}
        buildUniformLayout() {
          const tt = this._uniformBuffer;
          this._eventInfo.ubo = tt, this._callbackPluginEventGeneric(8, this._eventInfo), tt.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(tt, jt, bt) {
          const dt = bt._drawWrapper;
          this._eventInfo.subMesh = bt, this._callbackPluginEventBindForSubMesh(this._eventInfo), dt._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(tt) {}
        bindView(tt) {
          this._useUBO ? this._needToBindSceneUbo = !0 : tt.setMatrix("view", this.Hx().getViewMatrix())
        }
        bindViewProjection(tt) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (tt.setMatrix("viewProjection", this.Hx().getTransformMatrix()), tt.setMatrix("projection", this.Hx().getProjectionMatrix()), tt.setMatrix("inverseProjection", this.Hx().getInverseProjectionMatrix()))
        }
        bindEyePosition(tt, jt) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(tt, jt)
        }
        _afterBind(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && jt && (this._needToBindSceneUbo = !1, (0, nt.w)(jt, this.Hx().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = tt ? tt.visibility : 1, this._onBindObservable && tt && this._onBindObservable.notifyObservers(tt), this.disableDepthWrite) {
            const tt = this._scene.HI();
            this._cachedDepthWriteState = tt.getDepthWrite(), tt.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const tt = this._scene.HI();
            this._cachedColorWriteState = tt.getColorWrite(), tt.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const tt = this._scene.HI();
            this._cachedDepthFunctionState = tt.getDepthFunction() || 0, tt.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.HI().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.HI().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.HI().setColorWrite(this._cachedColorWriteState)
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
        _clonePlugins(jt, bt) {
          const dt = {};
          if (this._serializePlugins(dt), tt._ParsePlugins(dt, jt, this._scene, bt), this.pluginManager)
            for (const tt of this.pluginManager._plugins) {
              const bt = jt.pluginManager.getPlugin(tt.name);
              bt && tt.copyTo(bt)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const tt = [];
            for (const jt in this.meshMap) {
              const bt = this.meshMap[jt];
              bt && tt.push(bt)
            }
            return tt
          }
          return this._scene.meshes.filter((tt => tt.material === this))
        }
        forceCompilation(tt, jt, bt, dt) {
          const qt = {
              clipPlane: !1,
              useInstances: !1,
              ...bt
            },
            Kt = this.Hx(),
            Wt = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const Dt = () => {
            if (!this._scene || !this._scene.HI()) return;
            const bt = Kt.clipPlane;
            if (qt.clipPlane && (Kt.clipPlane = new Vt.c(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let bt = !0,
                Kt = null;
              if (tt.kN) {
                const jt = new Qt.e(0, 0, 0, 0, 0, tt, void 0, !1, !1);
                jt.materialDefines && (jt.materialDefines._renderId = -1), this.isReadyForSubMesh(tt, jt, qt.useInstances) || (jt.effect && jt.effect.getCompilationError() && jt.effect.allFallbacksProcessed() ? Kt = jt.effect.getCompilationError() : (bt = !1, setTimeout(Dt, 16)))
              }
              bt && (this.allowShaderHotSwapping = Wt, Kt && dt && dt(Kt), jt && jt(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = Wt, jt && jt(this)) : setTimeout(Dt, 16);
            qt.clipPlane && (Kt.clipPlane = bt)
          };
          Dt()
        }
        async forceCompilationAsync(tt, jt) {
          return await new Promise(((bt, dt) => {
            this.forceCompilation(tt, (() => {
              bt()
            }), jt, (tt => {
              dt(tt)
            }))
          }))
        }
        idt(jt) {
          this.Hx().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (tt._DirtyCallbackArray.length = 0, jt & tt.ImageProcessingDirtyFlag && tt._DirtyCallbackArray.push(tt._ImageProcessingDirtyCallBack), jt & tt.TextureDirtyFlag && tt._DirtyCallbackArray.push(tt._TextureDirtyCallBack), jt & tt.LightDirtyFlag && tt._DirtyCallbackArray.push(tt._LightsDirtyCallBack), jt & tt.FresnelDirtyFlag && tt._DirtyCallbackArray.push(tt._FresnelDirtyCallBack), jt & tt.AttributesDirtyFlag && tt._DirtyCallbackArray.push(tt._AttributeDirtyCallBack), jt & tt.MiscDirtyFlag && tt._DirtyCallbackArray.push(tt._MiscDirtyCallBack), jt & tt.PrePassDirtyFlag && tt._DirtyCallbackArray.push(tt._PrePassDirtyCallBack), tt._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(tt._RunDirtyCallBacks), this.Hx().resetCachedMaterial())
        }
        resetDrawCache() {
          const tt = this.Hx().meshes;
          for (const jt of tt)
            if (jt.kN)
              for (const tt of jt.kN) tt.UI() === this && tt.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(tt) {
          const jt = this.Hx();
          if (jt.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const bt = jt.meshes;
          for (const dt of bt)
            if (dt.kN)
              for (const bt of dt.kN) {
                if ((bt.UI() || (jt._hasDefaultMaterial ? jt.defaultMaterial : null)) === this)
                  for (const jt of bt._drawWrappers) jt && jt.defines && jt.defines.markAllAsDirty && this._materialContext === jt.materialContext && tt(jt.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.Hx().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const tt = this.Hx().enablePrePassRenderer();
          tt && tt.idt()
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
            this.Zx.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(tt)
            }))
          }
        }
        setPrePassRenderer(tt) {
          return !1
        }
        dispose(tt, jt, bt) {
          const dt = this.Hx();
          if (dt.stopAnimation(this), dt.freeProcessedMaterials(), dt.removeMaterial(this), this._eventInfo.forceDisposeTextures = jt, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const tt = this._parentContainer.materials.indexOf(this);
            tt > -1 && this._parentContainer.materials.splice(tt, 1), this._parentContainer = null
          }
          if (!0 !== bt)
            if (this.meshMap)
              for (const qt in this.meshMap) {
                const tt = this.meshMap[qt];
                this._disposeMeshResources(tt)
              } else {
                const tt = dt.meshes;
                for (const jt of tt) this._disposeMeshResources(jt)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.Zx.notifyObservers(this), this.Zx.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(tt) {
          if (!tt) return;
          const jt = tt.geometry,
            bt = tt._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (tt.kN && bt)
              for (const dt of tt.kN) {
                const tt = dt._drawWrappers;
                for (let qt = 0; qt < tt.length; qt++) {
                  const Kt = tt[qt]?.effect;
                  if (!Kt) continue;
                  bt[qt] === this && (jt?._releaseVertexArrayObject(Kt), dt._removeDrawWrapper(qt, !0, !0))
                }
              }
          } else jt?._releaseVertexArrayObject(this._drawWrapper.effect);
          tt.material !== this || tt.VWt || (tt.material = null)
        }
        serialize() {
          const tt = It.e.Serialize(this);
          return tt.stencil = this.stencil.serialize(), tt.uniqueId = this.uniqueId, this._serializePlugins(tt), tt
        }
        _serializePlugins(tt) {
          if (tt.plugins = {}, this.pluginManager)
            for (const jt of this.pluginManager._plugins) jt.doNotSerialize || (tt.plugins[jt.getClassName()] = jt.serialize())
        }
        static ParseAlphaMode(tt, jt) {
          void 0 !== tt._alphaMode ? jt._alphaMode = Array.isArray(tt._alphaMode) ? [...tt._alphaMode] : [tt._alphaMode] : void 0 !== tt.alphaMode ? jt._alphaMode = Array.isArray(tt.alphaMode) ? [...tt.alphaMode] : [tt.alphaMode] : jt._alphaMode = [2]
        }
        static Parse(jt, bt, dt) {
          if (jt.customType) {
            if ("BABYLON.PBRMaterial" === jt.customType && jt.overloadedAlbedo && (jt.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Jt.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else jt.customType = "BABYLON.StandardMaterial";
          const qt = Kt.e.Instantiate(jt.customType).Parse(jt, bt, dt);
          return qt._loadedUniqueId = jt.uniqueId, tt.ParseAlphaMode(jt, qt), qt
        }
        static _ParsePlugins(tt, jt, bt, dt) {
          if (tt.plugins)
            for (const qt in tt.plugins) {
              const Wt = tt.plugins[qt];
              let Dt = jt.pluginManager?.getPlugin(Wt.name);
              if (!Dt) {
                const tt = Kt.e.Instantiate("BABYLON." + qt);
                tt && (Dt = new tt(jt))
              }
              Dt?.parse(Wt, bt, dt)
            }
        }
      }, (() => {
        const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [(0, qt.J)()], bt = [(0, qt.J)()], rt = [(0, qt.J)()], it = [(0, qt.J)()], Rt = [(0, qt.J)()], zt = [(0, qt.J)()], lt = [(0, qt.J)()], Bt = [(0, qt.J)("alpha")], Yt = [(0, qt.J)("backFaceCulling")], Nt = [(0, qt.J)("textureRepetitionMode")], vt = [(0, qt.J)("textureRepetitionHexTilingParams")], Ot = [(0, qt.J)("cullBackFaces")], St = [(0, qt.J)()], Mt = [(0, qt.J)()], Ht = [(0, qt.J)()], ct = [(0, qt.J)()], st = [(0, qt.J)()], mt = [(0, qt.J)()], et = [(0, qt.J)()], Ut = [(0, qt.J)()], Gt = [(0, qt.J)("fogEnabled")], xt = [(0, qt.J)()], ht = [(0, qt.J)()], Zt = [(0, qt.J)()], Pt = [(0, qt.J)()], ut = [(0, qt.J)()], gt = [(0, qt.J)()], Xt = [(0, qt.J)()], Et = [(0, qt.J)()], (0, dt.i)(tt, null, Pt, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: tt => "pointsCloud" in tt,
            get: tt => tt.pointsCloud
          },
          metadata: Kt
        }, null, Ft), (0, dt.i)(tt, null, ut, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "fillMode" in tt,
            get: tt => tt.fillMode
          },
          metadata: Kt
        }, null, Ft), (0, dt.i)(tt, null, gt, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: tt => "useLogarithmicDepth" in tt,
            get: tt => tt.useLogarithmicDepth
          },
          metadata: Kt
        }, null, Ft), (0, dt.i)(tt, null, Et, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "transparencyMode" in tt,
            get: tt => tt.transparencyMode
          },
          metadata: Kt
        }, null, Ft), (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: tt => "id" in tt,
            get: tt => tt.id,
            set: (tt, jt) => {
              tt.id = jt
            }
          },
          metadata: Kt
        }, yt, Lt), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: tt => "uniqueId" in tt,
            get: tt => tt.uniqueId,
            set: (tt, jt) => {
              tt.uniqueId = jt
            }
          },
          metadata: Kt
        }, kt, ft), (0, dt.i)(null, null, rt, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: tt => "name" in tt,
            get: tt => tt.name,
            set: (tt, jt) => {
              tt.name = jt
            }
          },
          metadata: Kt
        }, wt, At), (0, dt.i)(null, null, it, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: tt => "metadata" in tt,
            get: tt => tt.metadata,
            set: (tt, jt) => {
              tt.metadata = jt
            }
          },
          metadata: Kt
        }, tj, jj), (0, dt.i)(null, null, Rt, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: tt => "checkReadyOnEveryCall" in tt,
            get: tt => tt.checkReadyOnEveryCall,
            set: (tt, jt) => {
              tt.checkReadyOnEveryCall = jt
            }
          },
          metadata: Kt
        }, bj, dj), (0, dt.i)(null, null, zt, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: tt => "checkReadyOnlyOnce" in tt,
            get: tt => tt.checkReadyOnlyOnce,
            set: (tt, jt) => {
              tt.checkReadyOnlyOnce = jt
            }
          },
          metadata: Kt
        }, qj, Kj), (0, dt.i)(null, null, lt, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: tt => "state" in tt,
            get: tt => tt.state,
            set: (tt, jt) => {
              tt.state = jt
            }
          },
          metadata: Kt
        }, Wj, Dj), (0, dt.i)(null, null, Bt, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "_alpha" in tt,
            get: tt => tt._alpha,
            set: (tt, jt) => {
              tt._alpha = jt
            }
          },
          metadata: Kt
        }, aj, Qj), (0, dt.i)(null, null, Yt, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: tt => "_backFaceCulling" in tt,
            get: tt => tt._backFaceCulling,
            set: (tt, jt) => {
              tt._backFaceCulling = jt
            }
          },
          metadata: Kt
        }, Cj, Jj), (0, dt.i)(null, null, Nt, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "_textureRepetitionMode" in tt,
            get: tt => tt._textureRepetitionMode,
            set: (tt, jt) => {
              tt._textureRepetitionMode = jt
            }
          },
          metadata: Kt
        }, Vj, pj), (0, dt.i)(null, null, vt, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: tt => "textureRepetitionHexTilingParams" in tt,
            get: tt => tt.textureRepetitionHexTilingParams,
            set: (tt, jt) => {
              tt.textureRepetitionHexTilingParams = jt
            }
          },
          metadata: Kt
        }, Ij, Tj), (0, dt.i)(null, null, Ot, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: tt => "_cullBackFaces" in tt,
            get: tt => tt._cullBackFaces,
            set: (tt, jt) => {
              tt._cullBackFaces = jt
            }
          },
          metadata: Kt
        }, nj, oj), (0, dt.i)(null, null, St, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: tt => "sideOrientation" in tt,
            get: tt => tt.sideOrientation,
            set: (tt, jt) => {
              tt.sideOrientation = jt
            }
          },
          metadata: Kt
        }, rj, ij), (0, dt.i)(null, null, Mt, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "_alphaMode" in tt,
            get: tt => tt._alphaMode,
            set: (tt, jt) => {
              tt._alphaMode = jt
            }
          },
          metadata: Kt
        }, Rj, zj), (0, dt.i)(null, null, Ht, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: tt => "_needDepthPrePass" in tt,
            get: tt => tt._needDepthPrePass,
            set: (tt, jt) => {
              tt._needDepthPrePass = jt
            }
          },
          metadata: Kt
        }, lj, Bj), (0, dt.i)(null, null, ct, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: tt => "disableDepthWrite" in tt,
            get: tt => tt.disableDepthWrite,
            set: (tt, jt) => {
              tt.disableDepthWrite = jt
            }
          },
          metadata: Kt
        }, Yj, Nj), (0, dt.i)(null, null, st, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: tt => "disableColorWrite" in tt,
            get: tt => tt.disableColorWrite,
            set: (tt, jt) => {
              tt.disableColorWrite = jt
            }
          },
          metadata: Kt
        }, vj, Oj), (0, dt.i)(null, null, mt, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: tt => "forceDepthWrite" in tt,
            get: tt => tt.forceDepthWrite,
            set: (tt, jt) => {
              tt.forceDepthWrite = jt
            }
          },
          metadata: Kt
        }, Sj, Mj), (0, dt.i)(null, null, et, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: tt => "depthFunction" in tt,
            get: tt => tt.depthFunction,
            set: (tt, jt) => {
              tt.depthFunction = jt
            }
          },
          metadata: Kt
        }, Hj, cj), (0, dt.i)(null, null, Ut, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: tt => "separateCullingPass" in tt,
            get: tt => tt.separateCullingPass,
            set: (tt, jt) => {
              tt.separateCullingPass = jt
            }
          },
          metadata: Kt
        }, sj, mj), (0, dt.i)(null, null, Gt, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "_fogEnabled" in tt,
            get: tt => tt._fogEnabled,
            set: (tt, jt) => {
              tt._fogEnabled = jt
            }
          },
          metadata: Kt
        }, ej, Uj), (0, dt.i)(null, null, xt, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: tt => "pointSize" in tt,
            get: tt => tt.pointSize,
            set: (tt, jt) => {
              tt.pointSize = jt
            }
          },
          metadata: Kt
        }, Gj, xj), (0, dt.i)(null, null, ht, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: tt => "zOffset" in tt,
            get: tt => tt.zOffset,
            set: (tt, jt) => {
              tt.zOffset = jt
            }
          },
          metadata: Kt
        }, hj, Zj), (0, dt.i)(null, null, Zt, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: tt => "zOffsetUnits" in tt,
            get: tt => tt.zOffsetUnits,
            set: (tt, jt) => {
              tt.zOffsetUnits = jt
            }
          },
          metadata: Kt
        }, Pj, uj), (0, dt.i)(null, null, Xt, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: tt => "_isVertexOutputInvariant" in tt,
            get: tt => tt._isVertexOutputInvariant,
            set: (tt, jt) => {
              tt._isVertexOutputInvariant = jt
            }
          },
          metadata: Kt
        }, gj, Xj), Kt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kt
        })
      })(), tt.TriangleFillMode = 0, tt.WireFrameFillMode = 1, tt.PointFillMode = 2, tt.PointListDrawMode = 3, tt.LineListDrawMode = 4, tt.LineLoopDrawMode = 5, tt.LineStripDrawMode = 6, tt.TriangleStripDrawMode = 7, tt.TriangleFanDrawMode = 8, tt.ClockWiseSideOrientation = 0, tt.CounterClockWiseSideOrientation = 1, tt.ImageProcessingDirtyFlag = 64, tt.TextureDirtyFlag = 1, tt.LightDirtyFlag = 2, tt.FresnelDirtyFlag = 4, tt.AttributesDirtyFlag = 8, tt.MiscDirtyFlag = 16, tt.PrePassDirtyFlag = 32, tt.AllDirtyFlag = 127, tt.MATERIAL_OPAQUE = 0, tt.MATERIAL_ALPHATEST = 1, tt.MATERIAL_ALPHABLEND = 2, tt.MATERIAL_ALPHATESTANDBLEND = 3, tt.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, tt.MATERIAL_NORMALBLENDMETHOD_RNM = 1, tt.LIGHTFALLOFF_PHYSICAL = 0, tt.LIGHTFALLOFF_GLTF = 1, tt.LIGHTFALLOFF_STANDARD = 2, tt.OnEventObservable = new Wt.d, tt.ForceVertexOutputInvariant = !1, tt._AllDirtyCallBack = tt => tt.markAllAsDirty(), tt._ImageProcessingDirtyCallBack = tt => tt.markAsImageProcessingDirty(), tt._TextureDirtyCallBack = tt => tt.markAsTexturesDirty(), tt._FresnelDirtyCallBack = tt => tt.markAsFresnelDirty(), tt._MiscDirtyCallBack = tt => tt.markAsMiscDirty(), tt._PrePassDirtyCallBack = tt => tt.markAsPrePassDirty(), tt._LightsDirtyCallBack = tt => tt.markAsLightDirty(), tt._AttributeDirtyCallBack = tt => tt.markAsAttributesDirty(), tt._FresnelAndMiscDirtyCallBack = jt => {
        tt._FresnelDirtyCallBack(jt), tt._MiscDirtyCallBack(jt)
      }, tt._TextureAndMiscDirtyCallBack = jt => {
        tt._TextureDirtyCallBack(jt), tt._MiscDirtyCallBack(jt)
      }, tt._DirtyCallbackArray = [], tt._RunDirtyCallBacks = jt => {
        for (const bt of tt._DirtyCallbackArray) bt(jt)
      }, tt
    })();
    Object.getOwnPropertyDescriptor(it.prototype, "pluginManager") || Object.defineProperty(it.prototype, "pluginManager", (0, rt.f)("Material", "pluginManager"))
  },
  42153: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt
    });
    var dt = bt(41720);
    class qt {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(tt) {
        this._DiffuseTextureEnabled !== tt && (this._DiffuseTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(tt) {
        this._BaseWeightTextureEnabled !== tt && (this._BaseWeightTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(tt) {
        this._BaseDiffuseRoughnessTextureEnabled !== tt && (this._BaseDiffuseRoughnessTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(tt) {
        this._DetailTextureEnabled !== tt && (this._DetailTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(tt) {
        this._DecalMapEnabled !== tt && (this._DecalMapEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(tt) {
        this._AmbientTextureEnabled !== tt && (this._AmbientTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(tt) {
        this._OpacityTextureEnabled !== tt && (this._OpacityTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(tt) {
        this._ReflectionTextureEnabled !== tt && (this._ReflectionTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(tt) {
        this._EmissiveTextureEnabled !== tt && (this._EmissiveTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(tt) {
        this._SpecularTextureEnabled !== tt && (this._SpecularTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(tt) {
        this._BumpTextureEnabled !== tt && (this._BumpTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(tt) {
        this._LightmapTextureEnabled !== tt && (this._LightmapTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(tt) {
        this._RefractionTextureEnabled !== tt && (this._RefractionTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(tt) {
        this._ColorGradingTextureEnabled !== tt && (this._ColorGradingTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(tt) {
        this._FresnelEnabled !== tt && (this._FresnelEnabled = tt, dt.e.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(tt) {
        this._ClearCoatTextureEnabled !== tt && (this._ClearCoatTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(tt) {
        this._ClearCoatBumpTextureEnabled !== tt && (this._ClearCoatBumpTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(tt) {
        this._ClearCoatTintTextureEnabled !== tt && (this._ClearCoatTintTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(tt) {
        this._SheenTextureEnabled !== tt && (this._SheenTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(tt) {
        this._AnisotropicTextureEnabled !== tt && (this._AnisotropicTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(tt) {
        this._ThicknessTextureEnabled !== tt && (this._ThicknessTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(tt) {
        this._RefractionIntensityTextureEnabled !== tt && (this._RefractionIntensityTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(tt) {
        this._TranslucencyIntensityTextureEnabled !== tt && (this._TranslucencyIntensityTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(tt) {
        this._TranslucencyColorTextureEnabled !== tt && (this._TranslucencyColorTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(tt) {
        this._IridescenceTextureEnabled !== tt && (this._IridescenceTextureEnabled = tt, dt.e.MarkAllMaterialsAsDirty(1))
      }
    }
    qt._DiffuseTextureEnabled = !0, qt._BaseWeightTextureEnabled = !0, qt._BaseDiffuseRoughnessTextureEnabled = !0, qt._DetailTextureEnabled = !0, qt._DecalMapEnabled = !0, qt._AmbientTextureEnabled = !0, qt._OpacityTextureEnabled = !0, qt._ReflectionTextureEnabled = !0, qt._EmissiveTextureEnabled = !0, qt._SpecularTextureEnabled = !0, qt._BumpTextureEnabled = !0, qt._LightmapTextureEnabled = !0, qt._RefractionTextureEnabled = !0, qt._ColorGradingTextureEnabled = !0, qt._FresnelEnabled = !0, qt._ClearCoatTextureEnabled = !0, qt._ClearCoatBumpTextureEnabled = !0, qt._ClearCoatTintTextureEnabled = !0, qt._SheenTextureEnabled = !0, qt._AnisotropicTextureEnabled = !0, qt._ThicknessTextureEnabled = !0, qt._RefractionIntensityTextureEnabled = !0, qt._TranslucencyIntensityTextureEnabled = !0, qt._TranslucencyColorTextureEnabled = !0, qt._IridescenceTextureEnabled = !0
  },
  42136: (tt, jt, bt) => {
    bt.d(jt, {
      $: () => gt,
      C: () => St,
      G: () => Mt,
      H: () => It,
      J: () => pt,
      L: () => ut,
      N: () => Gt,
      P: () => et,
      Q: () => mt,
      U: () => Rt,
      X: () => ct,
      ab: () => Xt,
      db: () => Et,
      e: () => st,
      fb: () => kt,
      g: () => Bt,
      gb: () => yt,
      hb: () => Lt,
      ib: () => Tt,
      k: () => Vt,
      l: () => rt,
      n: () => it,
      r: () => Ot,
      s: () => Qt,
      u: () => nt,
      w: () => ot,
      x: () => zt,
      y: () => Ht,
      z: () => lt
    });
    var dt = bt(40187),
      qt = bt(38570),
      Kt = bt(42014),
      Wt = bt(42144),
      Dt = bt(42153);

    function Qt(tt, jt, bt) {
      if (!tt || tt.LOGARITHMICDEPTH || tt.indexOf && tt.indexOf("LOGARITHMICDEPTH") >= 0) {
        const tt = bt.activeCamera;
        1 === tt.mode && dt.d.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), jt.setFloat("logarithmicDepthConstant", 2 / (Math.log(tt.maxZ + 1) / Math.LN2))
      }
    }
    const Ct = {
        r: 0,
        g: 0,
        b: 0
      },
      Jt = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function Vt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      bt && tt.fogEnabled && (!jt || jt.applyFog) && 0 !== tt.fogMode && (bt.setFloat4("vFogInfos", tt.fogMode, tt.fogStart, tt.fogEnd, tt.fogDensity), dt ? (tt.fogColor.toLinearSpaceToRef(Ct, tt.HI().useExactSrgbConversions), bt.setColor3("vFogColor", Ct)) : bt.setColor3("vFogColor", tt.fogColor))
    }

    function pt(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) {
      const Vt = tt.numMaxInfluencers || tt.numInfluencers;
      return Vt <= 0 ? 0 : (jt.push("#define MORPHTARGETS"), tt.hasPositions && jt.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), tt.hasNormals && jt.push("#define MORPHTARGETTEXTURE_HASNORMALS"), tt.hasTangents && jt.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), tt.hasUVs && jt.push("#define MORPHTARGETTEXTURE_HASUVS"), tt.hasUV2s && jt.push("#define MORPHTARGETTEXTURE_HASUV2S"), tt.hasColors && jt.push("#define MORPHTARGETTEXTURE_HASCOLORS"), tt.supportsPositions && qt && jt.push("#define MORPHTARGETS_POSITION"), tt.supportsNormals && Kt && jt.push("#define MORPHTARGETS_NORMAL"), tt.supportsTangents && Wt && jt.push("#define MORPHTARGETS_TANGENT"), tt.supportsUVs && Dt && jt.push("#define MORPHTARGETS_UV"), tt.supportsUV2s && Qt && jt.push("#define MORPHTARGETS_UV2"), tt.supportsColors && Ct && jt.push("#define MORPHTARGETS_COLOR"), jt.push("#define NUM_MORPH_INFLUENCERS " + Vt), tt.isUsingTextureForTargets && jt.push("#define MORPHTARGETS_TEXTURE"), Jt.NUM_MORPH_INFLUENCERS = Vt, Jt.NORMAL = Kt, Jt.TANGENT = Wt, Jt.UV = Dt, Jt.UV2 = Qt, Jt.COLOR = Ct, It(bt, dt, Jt, qt), Vt)
    }

    function It(tt, jt, bt) {
      let Kt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Wt = bt.NUM_MORPH_INFLUENCERS;
      if (Wt > 0 && qt.d.LastCreatedEngine) {
        const Dt = qt.d.LastCreatedEngine.getCaps().maxVertexAttribs,
          Qt = jt.morphTargetManager;
        if (Qt?.isUsingTextureForTargets) return;
        const Ct = Qt && Qt.supportsPositions && Kt,
          Jt = Qt && Qt.supportsNormals && bt.NORMAL,
          Vt = Qt && Qt.supportsTangents && bt.TANGENT,
          pt = Qt && Qt.supportsUVs && bt.UV1,
          It = Qt && Qt.supportsUV2s && bt.UV2,
          Tt = Qt && Qt.supportsColors && bt.VERTEXCOLOR;
        for (let bt = 0; bt < Wt; bt++) Ct && tt.push("position" + bt), Jt && tt.push("normal" + bt), Vt && tt.push("tangent" + bt), pt && tt.push("uv_" + bt), It && tt.push("uv2_" + bt), Tt && tt.push("color" + bt), tt.length > Dt && dt.d.Error("Cannot add more vertex attributes for mesh " + jt.name)
      }
    }

    function Tt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      tt.push("world0"), tt.push("world1"), tt.push("world2"), tt.push("world3"), jt && (tt.push("previousWorld0"), tt.push("previousWorld1"), tt.push("previousWorld2"), tt.push("previousWorld3"))
    }

    function nt(tt, jt) {
      const bt = tt.morphTargetManager;
      tt && bt && jt.setFloatArray("morphTargetInfluences", bt.influences)
    }

    function ot(tt, jt) {
      jt.bindToEffect(tt, "Scene")
    }

    function rt(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Qt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Ct = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Jt = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Vt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        pt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (tt.texturesEnabled && qt && Dt.c.ReflectionTextureEnabled) {
        if (bt.ajt("reflectionMatrix", qt.getReflectionTextureMatrix()), bt.updateFloat2("vReflectionInfos", qt.level * tt.iblIntensity, pt), Qt && qt.boundingBoxSize) {
          const tt = qt;
          bt.updateVector3("vReflectionPosition", tt.boundingBoxPosition), bt.updateVector3("vReflectionSize", tt.boundingBoxSize)
        }
        if (Kt) {
          const tt = qt.getSize().width;
          bt.updateFloat2("vReflectionFilteringInfo", tt, Math.log2(tt))
        }
        if (Jt && !jt.USEIRRADIANCEMAP) {
          const tt = qt.sphericalPolynomial;
          if (jt.USESPHERICALFROMREFLECTIONMAP && tt)
            if (jt.SPHERICAL_HARMONICS) {
              const jt = tt.preScaledHarmonics;
              bt.updateVector3("vSphericalL00", jt.l00), bt.updateVector3("vSphericalL1_1", jt.l1_1), bt.updateVector3("vSphericalL10", jt.l10), bt.updateVector3("vSphericalL11", jt.l11), bt.updateVector3("vSphericalL2_2", jt.l2_2), bt.updateVector3("vSphericalL2_1", jt.l2_1), bt.updateVector3("vSphericalL20", jt.l20), bt.updateVector3("vSphericalL21", jt.l21), bt.updateVector3("vSphericalL22", jt.l22)
            } else bt.updateFloat3("vSphericalX", tt.x.x, tt.x.y, tt.x.z), bt.updateFloat3("vSphericalY", tt.y.x, tt.y.y, tt.y.z), bt.updateFloat3("vSphericalZ", tt.z.x, tt.z.y, tt.z.z), bt.updateFloat3("vSphericalXX_ZZ", tt.xx.x - tt.zz.x, tt.xx.y - tt.zz.y, tt.xx.z - tt.zz.z), bt.updateFloat3("vSphericalYY_ZZ", tt.yy.x - tt.zz.x, tt.yy.y - tt.zz.y, tt.yy.z - tt.zz.z), bt.updateFloat3("vSphericalZZ", tt.zz.x, tt.zz.y, tt.zz.z), bt.updateFloat3("vSphericalXY", tt.xy.x, tt.xy.y, tt.xy.z), bt.updateFloat3("vSphericalYZ", tt.yz.x, tt.yz.y, tt.yz.z), bt.updateFloat3("vSphericalZX", tt.zx.x, tt.zx.y, tt.zx.z)
        } else Ct && jt.USEIRRADIANCEMAP && jt.USE_IRRADIANCE_DOMINANT_DIRECTION && qt.irradianceTexture && bt.updateVector3("vReflectionDominantDirection", qt.irradianceTexture._dominantDirection);
        Wt && bt.updateFloat3("vReflectionMicrosurfaceInfos", qt.getSize().width, qt.lodGenerationScale, qt.lodGenerationOffset)
      }
      Vt && bt.updateColor3("vReflectionColor", dt)
    }

    function it(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (dt && Dt.c.ReflectionTextureEnabled) {
        jt.LODBASEDMICROSFURACE ? bt.setTexture("reflectionSampler", dt) : (bt.setTexture("reflectionSampler", dt._lodTextureMid || dt), bt.setTexture("reflectionSamplerLow", dt._lodTextureLow || dt), bt.setTexture("reflectionSamplerHigh", dt._lodTextureHigh || dt)), jt.USEIRRADIANCEMAP && bt.setTexture("irradianceSampler", dt.irradianceTexture);
        const Kt = tt.iblCdfGenerator;
        qt && Kt && bt.setTexture("icdfSampler", Kt.getIcdfTexture())
      }
    }

    function Rt(tt, jt, bt) {
      jt._needUVs = !0, jt[bt] = !0, tt.optimizeUVAllocation && tt.getTextureMatrix().isIdentityAs3x2() ? (jt[bt + "DIRECTUV"] = tt.coordinatesIndex + 1, jt["MAINUV" + (tt.coordinatesIndex + 1)] = !0) : jt[bt + "DIRECTUV"] = 0
    }

    function zt(tt, jt, bt) {
      const dt = tt.getTextureMatrix();
      jt.ajt(bt + "Matrix", dt)
    }

    function lt(tt, jt, bt) {
      bt.BAKED_VERTEX_ANIMATION_TEXTURE && bt.INSTANCES && tt.push("bakedVertexAnimationSettingsInstanced")
    }

    function Bt(tt, jt, bt) {
      var dt;
      if (jt && tt && (tt.computeBonesUsingShaders && jt._bonesComputationForcedToCPU && (tt.computeBonesUsingShaders = !1), tt.useBones && tt.computeBonesUsingShaders && tt.skeleton)) {
        const qt = tt.skeleton;
        if (qt.isUsingTextureForMatrices && jt.getUniformIndex("boneTextureInfo") > -1) {
          const bt = qt.getTransformMatrixTexture(tt);
          jt.setTexture("boneSampler", bt), jt.setFloat2("boneTextureInfo", qt._textureWidth, qt._textureHeight)
        } else {
          const Kt = qt.getTransformMatrices(tt);
          Kt && (jt.setMatrices("mBones", Kt), bt && tt.Hx().prePassRenderer && tt.Hx().prePassRenderer.getIndex(2) && (bt.previousBones[tt.uniqueId] || (bt.previousBones[tt.uniqueId] = Kt.slice()), jt.setMatrices("mPreviousBones", bt.previousBones[tt.uniqueId]), dt = Kt, bt.previousBones[tt.uniqueId].set(dt)))
        }
      }
    }

    function Yt(tt, jt, bt, dt, qt) {
      let Kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      tt._bindLight(jt, bt, dt, qt, Kt)
    }
    const Nt = 4,
      vt = new WeakMap;

    function Ot(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const Kt = Math.min(jt.lightSources.length, qt);
      for (let Wt = 0; Wt < Kt; Wt++) {
        Yt(jt.lightSources[Wt], Wt, tt, bt, "boolean" === typeof dt ? dt : dt.SPECULARTERM, jt.receiveShadows)
      }
    }

    function St(tt, jt, bt, dt) {
      bt.NUM_BONE_INFLUENCERS > 0 && (dt.addCPUSkinningFallback(0, jt), tt.push("matricesIndices"), tt.push("matricesWeights"), bt.NUM_BONE_INFLUENCERS > 4 && (tt.push("matricesIndicesExtra"), tt.push("matricesWeightsExtra")))
    }

    function Mt(tt, jt) {
      (jt.INSTANCES || jt.THIN_INSTANCES) && Tt(tt, !!jt.PREPASS_VELOCITY), jt.INSTANCESCOLOR && tt.push("instanceColor")
    }

    function Ht(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        qt = 0;
      for (let Kt = 0; Kt < bt && tt["LIGHT" + Kt]; Kt++) Kt > 0 && (qt = dt + Kt, jt.addFallback(qt, "LIGHT" + Kt)), tt.SHADOWS || (tt["SHADOW" + Kt] && jt.addFallback(dt, "SHADOW" + Kt), tt["SHADOWPCF" + Kt] && jt.addFallback(dt, "SHADOWPCF" + Kt), tt["SHADOWPCSS" + Kt] && jt.addFallback(dt, "SHADOWPCSS" + Kt), tt["SHADOWPOISSON" + Kt] && jt.addFallback(dt, "SHADOWPOISSON" + Kt), tt["SHADOWESM" + Kt] && jt.addFallback(dt, "SHADOWESM" + Kt), tt["SHADOWCLOSEESM" + Kt] && jt.addFallback(dt, "SHADOWCLOSEESM" + Kt));
      return qt
    }

    function ct(tt, jt, bt, dt, qt, Kt, Wt) {
      let Dt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Qt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ct = arguments.length > 9 ? arguments[9] : void 0,
        Jt = arguments.length > 10 ? arguments[10] : void 0;
      if (Wt._areMiscDirty) {
        Wt.LOGARITHMICDEPTH = bt, Wt.POINTSIZE = dt, Wt.FOG = qt && function(tt, jt) {
          return jt.fogEnabled && tt.applyFog && 0 !== jt.fogMode
        }(tt, jt), Wt.NONUNIFORMSCALING = tt.nonUniformScaling, Wt.ALPHATEST = Kt, Wt.DECAL_AFTER_DETAIL = Dt, Wt.USE_VERTEX_PULLING = Qt, Wt.RIGHT_HANDED = jt.useRightHandedSystem;
        const Vt = Qt ? Ct?.geometry?.getIndexBuffer() : null,
          pt = !!Ct && Ct.isUnIndexed;
        Wt.VERTEX_PULLING_USE_INDEX_BUFFER = !!Vt && !pt, Wt.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!Vt || pt) && Vt.is32Bits, Wt.VERTEXOUTPUT_INVARIANT = !!Jt
      }
    }

    function st(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!tt.lightsEnabled || dt) return !0;
      const qt = jt.lightSources,
        Kt = Math.min(qt.length, bt);
      for (let Wt = 0; Wt < Kt; Wt++)
        if (!qt[Wt].areLightTexturesReady()) return !1;
      return !0
    }

    function mt(tt, jt, bt, qt) {
      let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        Wt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!bt._areLightsDirty) return bt._needNormals;
      const Dt = Kt;
      Kt = function(tt, jt) {
        const bt = tt.HI().getCaps().maxUniformBuffersPerShaderStage;
        if (null == bt) return jt;
        const dt = Math.max(bt - Nt, 1);
        return Math.min(jt, dt)
      }(tt, Kt);
      let Qt = 0;
      const Ct = {
        needNormals: bt._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (tt.lightsEnabled && !Wt) {
        jt.lightSources.length > Kt && Kt < Dt && function(tt, jt, bt, qt) {
          let Kt = vt.get(tt);
          Kt || (Kt = new Set, vt.set(tt, Kt)), Kt.has(qt) || (Kt.add(qt), dt.d.Warn(`maxSimultaneousLights is ${jt} but this engine supports at most ${bt} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${qt} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${qt+Nt} uniform buffers, over the device limit of ${tt.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${bt}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${bt} or less to silence this warning.`))
        }(tt.HI(), Dt, Kt, Math.min(jt.lightSources.length, Dt));
        for (const dt of jt.lightSources)
          if (Ut(tt, jt, dt, Qt, bt, qt, Ct), Qt++, Qt === Kt) break
      }
      bt.SPECULARTERM = Ct.specularEnabled, bt.SHADOWS = Ct.shadowEnabled;
      const Jt = Math.max(Kt, bt.MAXLIGHTCOUNT || 0);
      for (let dt = Qt; dt < Jt; dt++) void 0 !== bt["LIGHT" + dt] && (bt["LIGHT" + dt] = !1, bt["HEMILIGHT" + dt] = !1, bt["POINTLIGHT" + dt] = !1, bt["DIRLIGHT" + dt] = !1, bt["SPOTLIGHT" + dt] = !1, bt["AREALIGHT" + dt] = !1, bt["CLUSTLIGHT" + dt] = !1, bt["SHADOW" + dt] = !1, bt["SHADOWCSM" + dt] = !1, bt["SHADOWCSMDEBUG" + dt] = !1, bt["SHADOWCSMNUM_CASCADES" + dt] = !1, bt["SHADOWCSMUSESHADOWMAXZ" + dt] = !1, bt["SHADOWCSMNOBLEND" + dt] = !1, bt["SHADOWCSM_RIGHTHANDED" + dt] = !1, bt["SHADOWPCF" + dt] = !1, bt["SHADOWPCSS" + dt] = !1, bt["SHADOWPOISSON" + dt] = !1, bt["SHADOWESM" + dt] = !1, bt["SHADOWCLOSEESM" + dt] = !1, bt["SHADOWCUBE" + dt] = !1, bt["SHADOWLOWQUALITY" + dt] = !1, bt["SHADOWMEDIUMQUALITY" + dt] = !1);
      bt.LIGHTCOUNT = Qt, bt.MAXLIGHTCOUNT = Kt;
      const Vt = tt.HI().getCaps();
      return void 0 === bt.SHADOWFLOAT && (Ct.needRebuild = !0), bt.SHADOWFLOAT = Ct.shadowEnabled && (Vt.textureFloatRender && Vt.textureFloatLinearFiltering || Vt.textureHalfFloatRender && Vt.textureHalfFloatLinearFiltering), bt.LIGHTMAPEXCLUDED = Ct.lightmapMode, Ct.needRebuild && bt.rebuild(), Ct.needNormals
    }

    function et(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (jt && Dt.c.ReflectionTextureEnabled) {
        if (!jt.isReadyOrNotBlocking()) return !1;
        bt._needNormals = !0, bt.REFLECTION = !0, bt.GAMMAREFLECTION = jt.gammaSpace, bt.RGBDREFLECTION = jt.isRGBD, bt.LODINREFLECTIONALPHA = jt.lodLevelInAlpha, bt.LINEARSPECULARREFLECTION = jt.linearSpecularLOD, bt.USEIRRADIANCEMAP = !1, bt.LODBASEDMICROSFURACE = tt.HI().getCaps().textureLOD;
        const Wt = tt.HI();
        switch (dt && qt > 0 ? (bt.NUM_SAMPLES = "" + qt, Wt._features.needTypeSuffixInShaderConstants && (bt.NUM_SAMPLES = bt.NUM_SAMPLES + "u"), bt.REALTIME_FILTERING = !0, tt.iblCdfGenerator && (bt.IBL_CDF_FILTERING = !0)) : bt.REALTIME_FILTERING = !1, bt.INVERTCUBICMAP = 6 === jt.coordinatesMode, bt.REFLECTIONMAP_3D = jt.isCube, bt.REFLECTIONMAP_OPPOSITEZ = bt.REFLECTIONMAP_3D && tt.useRightHandedSystem ? !jt.invertZ : jt.invertZ, bt.REFLECTIONMAP_CUBIC = !1, bt.REFLECTIONMAP_EXPLICIT = !1, bt.REFLECTIONMAP_PLANAR = !1, bt.REFLECTIONMAP_PROJECTION = !1, bt.REFLECTIONMAP_SKYBOX = !1, bt.REFLECTIONMAP_SPHERICAL = !1, bt.REFLECTIONMAP_EQUIRECTANGULAR = !1, bt.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, bt.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, jt.coordinatesMode) {
          case 0:
            bt.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            bt.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            bt.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            bt.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            bt.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            bt.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            bt.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            bt.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            bt.REFLECTIONMAP_CUBIC = !0, bt.USE_LOCAL_REFLECTIONMAP_CUBIC = !!jt.boundingBoxSize
        }
        5 !== jt.coordinatesMode && (jt.irradianceTexture ? (bt.USEIRRADIANCEMAP = !0, bt.USESPHERICALFROMREFLECTIONMAP = !1, bt.USESPHERICALINVERTEX = !1, jt.irradianceTexture._dominantDirection ? bt.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : bt.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : jt.isCube && (bt.USESPHERICALFROMREFLECTIONMAP = !0, bt.USEIRRADIANCEMAP = !1, bt.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, bt.USESPHERICALINVERTEX = Kt))
      } else bt.REFLECTION = !1, bt.REFLECTIONMAP_3D = !1, bt.REFLECTIONMAP_SPHERICAL = !1, bt.REFLECTIONMAP_PLANAR = !1, bt.REFLECTIONMAP_CUBIC = !1, bt.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, bt.REFLECTIONMAP_PROJECTION = !1, bt.REFLECTIONMAP_SKYBOX = !1, bt.REFLECTIONMAP_EXPLICIT = !1, bt.REFLECTIONMAP_EQUIRECTANGULAR = !1, bt.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, bt.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, bt.INVERTCUBICMAP = !1, bt.USESPHERICALFROMREFLECTIONMAP = !1, bt.USEIRRADIANCEMAP = !1, bt.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, bt.USESPHERICALINVERTEX = !1, bt.REFLECTIONMAP_OPPOSITEZ = !1, bt.LODINREFLECTIONALPHA = !1, bt.GAMMAREFLECTION = !1, bt.RGBDREFLECTION = !1, bt.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function Ut(tt, jt, bt, dt, qt, Wt, Dt) {
      switch (Dt.needNormals = !0, void 0 === qt["LIGHT" + dt] && (Dt.needRebuild = !0), qt["LIGHT" + dt] = !0, qt["SPOTLIGHT" + dt] = !1, qt["HEMILIGHT" + dt] = !1, qt["POINTLIGHT" + dt] = !1, qt["DIRLIGHT" + dt] = !1, qt["AREALIGHT" + dt] = !1, qt["CLUSTLIGHT" + dt] = !1, bt.prepareLightSpecificDefines(qt, dt), qt["LIGHT_FALLOFF_PHYSICAL" + dt] = !1, qt["LIGHT_FALLOFF_GLTF" + dt] = !1, qt["LIGHT_FALLOFF_STANDARD" + dt] = !1, bt.falloffType) {
        case Kt.b.FALLOFF_GLTF:
          qt["LIGHT_FALLOFF_GLTF" + dt] = !0;
          break;
        case Kt.b.FALLOFF_PHYSICAL:
          qt["LIGHT_FALLOFF_PHYSICAL" + dt] = !0;
          break;
        case Kt.b.FALLOFF_STANDARD:
          qt["LIGHT_FALLOFF_STANDARD" + dt] = !0
      }
      if (Wt && !bt.specular.equalsFloats(0, 0, 0) && (Dt.specularEnabled = !0), qt["SHADOW" + dt] = !1, qt["SHADOWCSM" + dt] = !1, qt["SHADOWCSMDEBUG" + dt] = !1, qt["SHADOWCSMNUM_CASCADES" + dt] = !1, qt["SHADOWCSMUSESHADOWMAXZ" + dt] = !1, qt["SHADOWCSMNOBLEND" + dt] = !1, qt["SHADOWCSM_RIGHTHANDED" + dt] = !1, qt["SHADOWPCF" + dt] = !1, qt["SHADOWPCSS" + dt] = !1, qt["SHADOWPOISSON" + dt] = !1, qt["SHADOWESM" + dt] = !1, qt["SHADOWCLOSEESM" + dt] = !1, qt["SHADOWCUBE" + dt] = !1, qt["SHADOWLOWQUALITY" + dt] = !1, qt["SHADOWMEDIUMQUALITY" + dt] = !1, jt && jt.receiveShadows && tt.shadowsEnabled && bt.shadowEnabled) {
        const jt = bt.getShadowGenerator(tt.activeCamera) ?? bt.getShadowGenerator();
        if (jt) {
          const tt = jt.getShadowMap();
          tt && tt.renderList && tt.renderList.length > 0 && (Dt.shadowEnabled = !0, jt.prepareDefines(qt, dt))
        }
      }
      bt.lightmapMode != Kt.b.LIGHTMAP_DEFAULT ? (Dt.lightmapMode = !0, qt["LIGHTMAPEXCLUDED" + dt] = !0, qt["LIGHTMAPNOSPECULAR" + dt] = bt.lightmapMode == Kt.b.LIGHTMAP_SHADOWSONLY) : (qt["LIGHTMAPEXCLUDED" + dt] = !1, qt["LIGHTMAPNOSPECULAR" + dt] = !1)
    }

    function Gt(tt, jt, bt, dt, qt) {
      let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Dt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Qt = function(tt, jt) {
          let bt = !1;
          if (tt.activeCamera) {
            const dt = jt.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              qt = jt.CAMERA_PERSPECTIVE ? 1 : 0,
              Kt = 1 === tt.activeCamera.mode ? 1 : 0,
              Wt = 0 === tt.activeCamera.mode ? 1 : 0;
            (dt ^ Kt || qt ^ Wt) && (jt.CAMERA_ORTHOGRAPHIC = 1 === Kt, jt.CAMERA_PERSPECTIVE = 1 === Wt, bt = !0)
          }
          return bt
        }(tt, dt);
      !1 !== Kt && (Qt = (0, Wt.k)(bt, tt, dt)), dt.DEPTHPREPASS !== !jt.getColorWrite() && (dt.DEPTHPREPASS = !dt.DEPTHPREPASS, Qt = !0), dt.INSTANCES !== qt && (dt.INSTANCES = qt, Qt = !0), dt.THIN_INSTANCES !== Dt && (dt.THIN_INSTANCES = Dt, Qt = !0), Qt && dt.markAsUnprocessed()
    }
    const xt = 40,
      ht = 64,
      Zt = new WeakMap,
      Pt = new WeakSet;

    function ut(tt, jt, bt, qt) {
      let Kt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Wt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        Dt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!jt._areAttributesDirty && jt._needNormals === jt._normals && jt._needUVs === jt._uvs) return !1;
      jt._normals = jt._needNormals, jt._uvs = jt._needUVs, jt.NORMAL = jt._needNormals && tt.isVerticesDataPresent("normal"), jt._needNormals && tt.isVerticesDataPresent("tangent") && (jt.TANGENT = !0);
      for (let dt = 1; dt <= 6; ++dt) jt["UV" + dt] = !!jt._needUVs && tt.isVerticesDataPresent(`uv${1===dt?"":dt}`);
      if (bt) {
        const bt = tt.useVertexColors && tt.isVerticesDataPresent("color");
        jt.VERTEXCOLOR = bt, jt.VERTEXALPHA = tt.hasVertexAlpha && bt && Wt
      }
      return tt.isVerticesDataPresent("instanceColor") && (tt.JWt || tt.hasThinInstances) && (jt.INSTANCESCOLOR = !0), qt && function(tt, jt) {
        if (tt.useBones && tt.computeBonesUsingShaders && tt.skeleton) {
          jt.NUM_BONE_INFLUENCERS = tt.numBoneInfluencers;
          const bt = void 0 !== jt.BONETEXTURE;
          if (tt.skeleton.isUsingTextureForMatrices && bt) jt.BONETEXTURE = !0;
          else {
            jt.BonesPerMesh = tt.skeleton.bones.length + 1, jt.BONETEXTURE = !bt && void 0;
            const qt = tt.Hx(),
              Kt = qt.prePassRenderer;
            if (Kt && Kt.enabled) {
              const bt = -1 === Kt.excludedSkinnedMesh.indexOf(tt);
              jt.BONES_VELOCITY_ENABLED = bt
            }
            const Wt = !0 === jt.MULTIVIEW,
              Dt = 2 * jt.BonesPerMesh + (Wt ? 1 : 0);
            if (Zt.get(tt.skeleton) !== Dt) {
              Zt.set(tt.skeleton, Dt);
              const bt = qt.HI().getCaps().maxVertexUniformVectors;
              if (bt && !Pt.has(tt.skeleton)) {
                const qt = 4 * jt.BonesPerMesh,
                  Kt = Wt ? ht : xt,
                  Dt = Math.max(bt - Kt, 0);
                (qt > Dt || Wt && 3 * qt > bt) && (Pt.add(tt.skeleton), dt.d.Warn(`Skeleton "${tt.skeleton.name}": ${tt.skeleton.bones.length} bones stored as vertex uniforms use ${qt} of ~${Dt} usable uniform vectors${Wt?" (multiview)":""} on a device reporting ${bt}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else jt.NUM_BONE_INFLUENCERS = 0, jt.BonesPerMesh = 0, void 0 !== jt.BONETEXTURE && (jt.BONETEXTURE = !1)
      }(tt, jt), Kt && function(tt, jt) {
        const bt = tt.morphTargetManager;
        bt ? (jt.MORPHTARGETS_UV = bt.supportsUVs && jt.UV1, jt.MORPHTARGETS_UV2 = bt.supportsUV2s && jt.UV2, jt.MORPHTARGETS_TANGENT = bt.supportsTangents && jt.TANGENT, jt.MORPHTARGETS_NORMAL = bt.supportsNormals && jt.NORMAL, jt.MORPHTARGETS_POSITION = bt.supportsPositions, jt.MORPHTARGETS_COLOR = bt.supportsColors, jt.MORPHTARGETTEXTURE_HASUVS = bt.hasUVs, jt.MORPHTARGETTEXTURE_HASUV2S = bt.hasUV2s, jt.MORPHTARGETTEXTURE_HASTANGENTS = bt.hasTangents, jt.MORPHTARGETTEXTURE_HASNORMALS = bt.hasNormals, jt.MORPHTARGETTEXTURE_HASPOSITIONS = bt.hasPositions, jt.MORPHTARGETTEXTURE_HASCOLORS = bt.hasColors, jt.NUM_MORPH_INFLUENCERS = bt.numMaxInfluencers || bt.numInfluencers, jt.MORPHTARGETS = jt.NUM_MORPH_INFLUENCERS > 0, jt.MORPHTARGETS_TEXTURE = bt.isUsingTextureForTargets) : (jt.MORPHTARGETS_UV = !1, jt.MORPHTARGETS_UV2 = !1, jt.MORPHTARGETS_TANGENT = !1, jt.MORPHTARGETS_NORMAL = !1, jt.MORPHTARGETS_POSITION = !1, jt.MORPHTARGETS_COLOR = !1, jt.MORPHTARGETTEXTURE_HASUVS = !1, jt.MORPHTARGETTEXTURE_HASUV2S = !1, jt.MORPHTARGETTEXTURE_HASTANGENTS = !1, jt.MORPHTARGETTEXTURE_HASNORMALS = !1, jt.MORPHTARGETTEXTURE_HASPOSITIONS = !1, jt.MORPHTARGETTEXTURE_HAS_COLORS = !1, jt.MORPHTARGETS = !1, jt.NUM_MORPH_INFLUENCERS = 0)
      }(tt, jt), Dt && function(tt, jt) {
        const bt = tt.bakedVertexAnimationManager;
        jt.BAKED_VERTEX_ANIMATION_TEXTURE = !(!bt || !bt.isEnabled)
      }(tt, jt), !0
    }

    function gt(tt, jt) {
      if (tt.activeCamera) {
        const bt = jt.MULTIVIEW;
        jt.MULTIVIEW = null !== tt.activeCamera.outputRenderTarget && tt.activeCamera.outputRenderTarget.getViewCount() > 1, jt.MULTIVIEW != bt && jt.markAsUnprocessed()
      }
    }

    function Xt(tt, jt, bt) {
      const dt = jt.ORDER_INDEPENDENT_TRANSPARENCY,
        qt = jt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      jt.ORDER_INDEPENDENT_TRANSPARENCY = tt.useOrderIndependentTransparency && bt, jt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !tt.HI().getCaps().textureFloatLinearFiltering, dt === jt.ORDER_INDEPENDENT_TRANSPARENCY && qt === jt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || jt.markAsUnprocessed()
    }

    function Et(tt, jt, bt) {
      const dt = jt.PREPASS;
      if (!jt._arePrePassDirty) return;
      const qt = [{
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
      if (tt.prePassRenderer && tt.prePassRenderer.enabled && bt) {
        jt.PREPASS = !0, jt.SCENE_MRT_COUNT = tt.prePassRenderer.mrtCount, jt.PREPASS_NORMAL_WORLDSPACE = tt.prePassRenderer.generateNormalsInWorldSpace, jt.PREPASS_COLOR = !0, jt.PREPASS_COLOR_INDEX = 0;
        for (let bt = 0; bt < qt.length; bt++) {
          const dt = tt.prePassRenderer.getIndex(qt[bt].type); - 1 !== dt ? (jt[qt[bt].define] = !0, jt[qt[bt].index] = dt) : jt[qt[bt].define] = !1
        }
      } else {
        jt.PREPASS = !1;
        for (let tt = 0; tt < qt.length; tt++) jt[qt[tt].define] = !1
      }
      jt.PREPASS != dt && (jt.markAsUnprocessed(), jt.markAsImageProcessingDirty())
    }

    function Ft(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Dt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Qt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ct = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      qt && qt.push("Light" + tt), Kt || (jt.push("vLightData" + tt, "vLightDiffuse" + tt, "vLightSpecular" + tt, "vLightDirection" + tt, "vLightWidth" + tt, "vLightHeight" + tt, "vLightFalloff" + tt, "vLightGround" + tt, "vSliceData" + tt, "vSliceRanges" + tt, "lightMatrix" + tt, "shadowsInfo" + tt, "depthValues" + tt), bt.push("shadowTexture" + tt), bt.push("depthTexture" + tt), jt.push("viewFrustumZ" + tt, "cascadeBlendFactor" + tt, "lightSizeUVCorrection" + tt, "depthCorrection" + tt, "penumbraDarkness" + tt, "frustumLengths" + tt), dt && (bt.push("projectionLightTexture" + tt), jt.push("textureProjectionMatrix" + tt)), Wt && bt.push("iesLightTexture" + tt), Qt && bt.push("rectAreaLightEmissionTexture" + tt), Dt && (bt.push("lightDataTexture" + tt), Ct || bt.push("tileMaskTexture" + tt)))
    }

    function yt(tt, jt, bt) {
      const dt = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      bt && dt.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), tt.push(...dt);
      jt.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function Lt(tt, jt, bt) {
      let dt, qt, Kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        Wt = null;
      if (tt.uniformsNames) {
        const Dt = tt;
        dt = Dt.uniformsNames, qt = Dt.uniformBuffersNames, jt = Dt.samplers, bt = Dt.defines, Kt = Dt.maxSimultaneousLights || 0, Wt = Dt.shaderLanguage ?? null
      } else dt = tt, jt || (jt = []);
      for (let Dt = 0; Dt < Kt && bt["LIGHT" + Dt]; Dt++) Ft(Dt, dt, jt, bt["PROJECTEDLIGHTTEXTURE" + Dt], qt, !1, bt["IESLIGHTTEXTURE" + Dt], bt["CLUSTLIGHT" + Dt], bt["RECTAREALIGHTEMISSIONTEXTURE" + Dt], 1 === Wt);
      bt.NUM_MORPH_INFLUENCERS && (dt.push("morphTargetInfluences"), dt.push("morphTargetCount")), bt.BAKED_VERTEX_ANIMATION_TEXTURE && (dt.push("bakedVertexAnimationSettings"), dt.push("bakedVertexAnimationTextureSizeInverted"), dt.push("bakedVertexAnimationTime"), jt.push("bakedVertexAnimationTexture"))
    }

    function kt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      tt.addUniform("vReflectionInfos", 2), tt.addUniform("reflectionMatrix", 16), jt && tt.addUniform("vReflectionMicrosurfaceInfos", 3), bt && (tt.addUniform("vReflectionPosition", 3), tt.addUniform("vReflectionSize", 3)), dt && (tt.addUniform("vReflectionFilteringInfo", 2), tt.addUniform("vReflectionDominantDirection", 3)), Kt && tt.addUniform("vReflectionColor", 3), qt && (tt.addUniform("vSphericalL00", 3), tt.addUniform("vSphericalL1_1", 3), tt.addUniform("vSphericalL10", 3), tt.addUniform("vSphericalL11", 3), tt.addUniform("vSphericalL2_2", 3), tt.addUniform("vSphericalL2_1", 3), tt.addUniform("vSphericalL20", 3), tt.addUniform("vSphericalL21", 3), tt.addUniform("vSphericalL22", 3), tt.addUniform("vSphericalX", 3), tt.addUniform("vSphericalY", 3), tt.addUniform("vSphericalZ", 3), tt.addUniform("vSphericalXX_ZZ", 3), tt.addUniform("vSphericalYY_ZZ", 3), tt.addUniform("vSphericalZZ", 3), tt.addUniform("vSphericalXY", 3), tt.addUniform("vSphericalYZ", 3), tt.addUniform("vSphericalZX", 3))
    }
  },
  42159: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(38548),
      qt = bt(42101);
    class Kt extends qt.e {
      constructor(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(tt, jt, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new dt.c, this._storeEffectOnSubMeshes = bt
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(tt, jt) {
        return !!tt && (!this._storeEffectOnSubMeshes || (!tt.kN || 0 === tt.kN.length || this.isReadyForSubMesh(tt, tt.kN[0], jt)))
      }
      _isReadyForSubMesh(tt) {
        const jt = tt.materialDefines;
        return !(this.checkReadyOnEveryCall || !tt.effect || !jt || jt._renderId !== this.Hx().getRenderId())
      }
      bindOnlyWorldMatrix(tt) {
        this._activeEffect.setMatrix("world", tt)
      }
      bindOnlyNormalMatrix(tt) {
        this._activeEffect.setMatrix("normalMatrix", tt)
      }
      bind(tt, jt) {
        jt && this.bindForSubMesh(tt, jt, jt.kN[0])
      }
      _afterBind(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(tt, jt, bt), this.Hx()._cachedEffect = jt, bt ? bt._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return bt._drawWrapper._forceRebindOnNextCall || tt.isCachedMaterialInvalid(this, jt, dt)
      }
      dispose(tt, jt, bt) {
        this._activeEffect = void 0, super.dispose(tt, jt, bt)
      }
    }
  },
  42175: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      d: () => qt
    });
    const dt = new WeakMap;

    function qt(tt) {
      const jt = tt.getVertexBuffers();
      if (!jt) return null;
      let bt = dt.get(tt);
      if (bt) {
        let tt = !1;
        for (const dt in jt)
          if (!bt.has(dt)) {
            tt = !0;
            break
          } if (!tt) return bt
      } else bt = new Map, dt.set(tt, bt);
      for (const dt in jt) {
        const tt = jt[dt];
        if (tt) {
          const jt = tt.byteOffset,
            qt = tt.byteStride,
            Kt = tt.type,
            Wt = tt.normalized;
          bt.set(dt, {
            offset: jt,
            stride: qt,
            type: Kt,
            normalized: Wt
          })
        }
      }
      return bt
    }

    function Kt(tt, jt) {
      jt.forEach(((jt, bt) => {
        const dt = `vp_${bt}_info`;
        tt.setFloat4(dt, jt.offset, jt.stride, jt.type, jt.normalized ? 1 : 0)
      }))
    }
  },
  42126: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt,
      g: () => Qt
    });
    var dt = bt(41802),
      qt = bt(38548),
      Kt = bt(41805);
    let Wt = (() => {
      var tt;
      let jt, bt, qt = [];
      return tt = class {
        static extractMinAndMaxIndexed(tt, jt, bt, dt, qt, Kt) {
          for (let Wt = bt; Wt < bt + dt; Wt++) {
            const bt = 3 * jt[Wt],
              dt = tt[bt],
              Dt = tt[bt + 1],
              Qt = tt[bt + 2];
            qt.minimizeInPlaceFromFloats(dt, Dt, Qt), Kt.maximizeInPlaceFromFloats(dt, Dt, Qt)
          }
        }
        static extractMinAndMax(tt, jt, bt, dt, qt, Kt) {
          for (let Wt = jt, Dt = jt * dt; Wt < jt + bt; Wt++, Dt += dt) {
            const jt = tt[Dt],
              bt = tt[Dt + 1],
              dt = tt[Dt + 2];
            qt.minimizeInPlaceFromFloats(jt, bt, dt), Kt.maximizeInPlaceFromFloats(jt, bt, dt)
          }
        }
      }, (() => {
        const Wt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [Kt.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], bt = [Kt.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, dt.i)(tt, null, jt, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: tt => "extractMinAndMaxIndexed" in tt,
            get: tt => tt.extractMinAndMaxIndexed
          },
          metadata: Wt
        }, null, qt), (0, dt.i)(tt, null, bt, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: tt => "extractMinAndMax" in tt,
            get: tt => tt.extractMinAndMax
          },
          metadata: Wt
        }, null, qt), Wt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Wt
        }), (0, dt.l)(tt, qt)
      })(), tt
    })();

    function Dt(tt, jt, bt, dt) {
      let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Dt = new qt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        Qt = new qt.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Wt.extractMinAndMaxIndexed(tt, jt, bt, dt, Dt, Qt), Kt && (Dt.x -= Dt.x * Kt.x + Kt.y, Dt.y -= Dt.y * Kt.x + Kt.y, Dt.z -= Dt.z * Kt.x + Kt.y, Qt.x += Qt.x * Kt.x + Kt.y, Qt.y += Qt.y * Kt.x + Kt.y, Qt.z += Qt.z * Kt.x + Kt.y), {
        minimum: Dt,
        maximum: Qt
      }
    }

    function Qt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Kt = arguments.length > 4 ? arguments[4] : void 0;
      const Dt = new qt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        Qt = new qt.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Kt || (Kt = 3), Wt.extractMinAndMax(tt, jt, bt, Kt, Dt, Qt), dt && (Dt.x -= Dt.x * dt.x + dt.y, Dt.y -= Dt.y * dt.x + dt.y, Dt.z -= Dt.z * dt.x + dt.y, Qt.x += Qt.x * dt.x + dt.y, Qt.y += Qt.y * dt.x + dt.y, Qt.z += Qt.z * dt.x + dt.y), {
        minimum: Dt,
        maximum: Qt
      }
    }
  },
  42106: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Jt
    });
    var dt, qt = bt(41955),
      Kt = bt(42109),
      Wt = bt(42113),
      Dt = bt(42126),
      Qt = bt(42131),
      Ct = bt(41707);
    class Jt {
      get materialDefines() {
        const tt = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof tt ? null : tt
      }
      set materialDefines(tt) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = tt
      }
      _getDrawWrapper(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        tt = tt ?? this._engine.currentRenderPassId;
        let bt = this._drawWrappers[tt];
        return !bt && jt && (this._drawWrappers[tt] = bt = new Qt.d(this._mesh.Hx().HI())), bt
      }
      _removeDrawWrapper(tt) {
        let jt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[tt]?.dispose(jt), this._drawWrappers[tt] = void 0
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const qt = this._drawWrapper;
        qt.setEffect(tt, jt, dt), void 0 !== bt && (qt.materialContext = bt), tt || (qt.defines = null, qt.materialContext = void 0)
      }
      resetDrawCache(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== tt) return void this._removeDrawWrapper(tt, !0, jt);
          for (const tt of this._drawWrappers) tt?.dispose(jt)
        }
        this._drawWrappers = []
      }
      static AddToMesh(tt, jt, bt, dt, qt, Kt, Wt) {
        return new Jt(tt, jt, bt, dt, qt, Kt, Wt, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(tt, jt, bt, dt, qt, Kt, Wt) {
        let Dt = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Qt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = tt, this.verticesStart = jt, this.verticesCount = bt, this.indexStart = dt, this.indexCount = qt, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = Kt, this._renderingMesh = Wt || Kt, Qt && Kt.kN.push(this), this._engine = this._mesh.Hx().HI(), this.resetDrawCache(), this._trianglePlanes = [], this._id = Kt.kN.length - 1, Dt && (this.refreshBoundingInfo(), Kt.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      aE() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.aE() : this._boundingInfo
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
      UI() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const jt = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!jt) return tt && this._mesh.Hx()._hasDefaultMaterial ? this._mesh.Hx().defaultMaterial : null;
        if (this._isMultiMaterial(jt)) {
          const tt = jt.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== tt && (this._currentMaterial = tt, this.resetDrawCache()), tt
        }
        return jt
      }
      _isMultiMaterial(tt) {
        return void 0 !== tt.getSubMaterial
      }
      refreshBoundingInfo() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (tt || (tt = this._renderingMesh.getVerticesData(qt.m.PositionKind)), !tt) return this._boundingInfo = this._mesh.aE(), this;
        const jt = this._renderingMesh.WWt();
        let bt;
        if (0 === this.indexStart && this.indexCount === jt.length) {
          const tt = this._renderingMesh.aE();
          bt = {
            minimum: tt.minimum.clone(),
            maximum: tt.maximum.clone()
          }
        } else bt = (0, Dt.e)(tt, jt, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(bt.minimum, bt.maximum) : this._boundingInfo = new Wt.d(bt.minimum, bt.maximum), this
      }
      _checkCollision(tt) {
        return this.aE()._checkCollision(tt)
      }
      updateBoundingInfo(tt) {
        let jt = this.aE();
        return jt || (this.refreshBoundingInfo(), jt = this.aE()), jt && jt.update(tt), this
      }
      isInFrustum(tt) {
        const jt = this.aE();
        return !!jt && jt.isInFrustum(tt, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(tt) {
        const jt = this.aE();
        return !!jt && jt.isCompletelyInFrustum(tt)
      }
      render(tt) {
        return this._renderingMesh.render(this, tt, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(tt, jt) {
        if (!this._linesIndexBuffer) {
          const bt = 6 * Math.floor(this.indexCount / 3),
            dt = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(bt) : new Uint16Array(bt);
          let qt = 0;
          if (0 === tt.length)
            for (let tt = this.indexStart; tt < this.indexStart + this.indexCount; tt += 3) dt[qt++] = tt, dt[qt++] = tt + 1, dt[qt++] = tt + 1, dt[qt++] = tt + 2, dt[qt++] = tt + 2, dt[qt++] = tt;
          else
            for (let jt = this.indexStart; jt < this.indexStart + this.indexCount; jt += 3) dt[qt++] = tt[jt], dt[qt++] = tt[jt + 1], dt[qt++] = tt[jt + 1], dt[qt++] = tt[jt + 2], dt[qt++] = tt[jt + 2], dt[qt++] = tt[jt];
          this._linesIndexBuffer = jt.createIndexBuffer(dt), this._linesIndexCount = dt.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(tt) {
        const jt = this.aE();
        return !!jt && tt.intersectsBox(jt.boundingBox)
      }
      intersects(tt, jt, bt, dt, qt) {
        const Kt = this.UI();
        if (!Kt) return null;
        let Wt = 3,
          Dt = !1;
        switch (Kt.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            Wt = 1, Dt = !0
        }
        return 4 === Kt.fillMode ? bt.length ? this._intersectLines(tt, jt, bt, this._mesh.intersectionThreshold, dt) : this._intersectUnIndexedLines(tt, jt, bt, this._mesh.intersectionThreshold, dt) : !bt.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(tt, jt, bt, dt, qt) : this._intersectTriangles(tt, jt, bt, Wt, Dt, dt, qt)
      }
      _intersectLines(tt, jt, bt, dt, qt) {
        let Wt = null;
        for (let Dt = this.indexStart; Dt < this.indexStart + this.indexCount; Dt += 2) {
          const Qt = jt[bt[Dt]],
            Ct = jt[bt[Dt + 1]],
            Jt = tt.intersectionSegment(Qt, Ct, dt);
          if (!(Jt < 0) && ((qt || !Wt || Jt < Wt.distance) && (Wt = new Kt.c(null, null, Jt), Wt.faceId = Dt / 2, qt))) break
        }
        return Wt
      }
      _intersectUnIndexedLines(tt, jt, bt, dt, qt) {
        let Wt = null;
        for (let Dt = this.verticesStart; Dt < this.verticesStart + this.verticesCount; Dt += 2) {
          const bt = jt[Dt],
            Qt = jt[Dt + 1],
            Ct = tt.intersectionSegment(bt, Qt, dt);
          if (!(Ct < 0) && ((qt || !Wt || Ct < Wt.distance) && (Wt = new Kt.c(null, null, Ct), Wt.faceId = Dt / 2, qt))) break
        }
        return Wt
      }
      _intersectTriangles(tt, jt, bt, dt, qt, Kt, Wt) {
        let Dt = null,
          Qt = -1;
        for (let Ct = this.indexStart; Ct < this.indexStart + this.indexCount - (3 - dt); Ct += dt) {
          Qt++;
          const dt = bt[Ct],
            Jt = bt[Ct + 1],
            Vt = bt[Ct + 2];
          if (qt && 4294967295 === Vt) {
            Ct += 2;
            continue
          }
          const pt = jt[dt],
            It = jt[Jt],
            Tt = jt[Vt];
          if (!pt || !It || !Tt) continue;
          if (Wt && !Wt(pt, It, Tt, tt, dt, Jt, Vt)) continue;
          const nt = tt.intersectsTriangle(pt, It, Tt);
          if (nt) {
            if (nt.distance < 0) continue;
            if ((Kt || !Dt || nt.distance < Dt.distance) && (Dt = nt, Dt.faceId = Qt, Kt)) break
          }
        }
        return Dt
      }
      _intersectUnIndexedTriangles(tt, jt, bt, dt, qt) {
        let Kt = null;
        for (let Wt = this.verticesStart; Wt < this.verticesStart + this.verticesCount; Wt += 3) {
          const bt = jt[Wt],
            Dt = jt[Wt + 1],
            Qt = jt[Wt + 2];
          if (qt && !qt(bt, Dt, Qt, tt, -1, -1, -1)) continue;
          const Ct = tt.intersectsTriangle(bt, Dt, Qt);
          if (Ct) {
            if (Ct.distance < 0) continue;
            if ((dt || !Kt || Ct.distance < Kt.distance) && (Kt = Ct, Kt.faceId = Wt / 3, dt)) break
          }
        }
        return Kt
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(tt, jt) {
        const bt = new Jt(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, tt, jt, !1);
        if (!this.IsGlobal) {
          const tt = this.aE();
          if (!tt) return bt;
          bt._boundingInfo = new Wt.d(tt.minimum, tt.maximum)
        }
        return bt
      }
      dispose() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.Hx().HI()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const jt = this._mesh.kN.indexOf(this);
        this._mesh.kN.splice(jt, 1), this.resetDrawCache(void 0, tt)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(tt, jt, bt, dt, qt) {
        let Kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Wt = Number.MAX_VALUE,
          Dt = -Number.MAX_VALUE;
        const Qt = (qt || dt).WWt();
        for (let Ct = jt; Ct < jt + bt; Ct++) {
          const tt = Qt[Ct];
          tt < Wt && (Wt = tt), tt > Dt && (Dt = tt)
        }
        return new Jt(tt, Wt, Dt - Wt + 1, jt, bt, dt, qt, Kt)
      }
    }(dt = Jt.prototype).projectToRef ?? (dt.projectToRef = (0, Ct.j)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);