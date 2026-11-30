export const id = 304;
export const ids = [304];
export const modules = {
  42683: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    class Ts {
      constructor(ss, Qs, fs) {
        this.bu = ss, this.bv = Qs, this.distance = fs, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  42699: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts = fs(39060),
      ws = fs(39049),
      Ds = fs(39054);
    class Ks {
      constructor(ss, Qs, fs) {
        this.vectors = (0, Ts.c)(8, ws.m.Zero), this.center = ws.m.Zero(), this.centerWorld = ws.m.Zero(), this.extendSize = ws.m.Zero(), this.extendSizeWorld = ws.m.Zero(), this.directions = (0, Ts.c)(3, ws.m.Zero), this.vectorsWorld = (0, Ts.c)(8, ws.m.Zero), this.minimumWorld = ws.m.Zero(), this.maximumWorld = ws.m.Zero(), this.minimum = ws.m.Zero(), this.maximum = ws.m.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(ss, Qs, fs)
      }
      reConstruct(ss, Qs, fs) {
        const Ts = ss.x,
          Ds = ss.y,
          Ks = ss.z,
          ls = Qs.x,
          Fs = Qs.y,
          vs = Qs.z,
          Us = this.vectors;
        this.minimum.WQs(Ts, Ds, Ks), this.maximum.WQs(ls, Fs, vs), Us[0].WQs(Ts, Ds, Ks), Us[1].WQs(ls, Fs, vs), Us[2].WQs(ls, Ds, Ks), Us[3].WQs(Ts, Fs, Ks), Us[4].WQs(Ts, Ds, vs), Us[5].WQs(ls, Fs, Ks), Us[6].WQs(Ts, Fs, vs), Us[7].WQs(ls, Ds, vs), Qs.addToRef(ss, this.center).scaleInPlace(.5), Qs.subtractToRef(ss, this.extendSize).scaleInPlace(.5), this._worldMatrix = fs || ws.c.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(ss) {
        const Qs = Ks._TmpVector3,
          fs = this.maximum.subtractToRef(this.minimum, Qs[0]),
          Ts = fs.length();
        fs.normalizeFromLength(Ts);
        const ws = Ts * ss,
          Ds = fs.scaleInPlace(.5 * ws),
          ls = this.center.subtractToRef(Ds, Qs[1]),
          Fs = this.center.addToRef(Ds, Qs[2]);
        return this.reConstruct(ls, Fs, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ss) {
        const Qs = this.minimumWorld,
          fs = this.maximumWorld,
          Ts = this.directions,
          Ds = this.vectorsWorld,
          Ks = this.vectors;
        if (ss.isIdentity()) {
          Qs.RJ(this.minimum), fs.RJ(this.maximum);
          for (let ss = 0; ss < 8; ++ss) Ds[ss].RJ(Ks[ss]);
          this.extendSizeWorld.RJ(this.extendSize), this.centerWorld.RJ(this.center)
        } else {
          Qs.yQs(Number.MAX_VALUE), fs.yQs(-Number.MAX_VALUE);
          for (let Ts = 0; Ts < 8; ++Ts) {
            const ls = Ds[Ts];
            ws.m.TransformCoordinatesToRef(Ks[Ts], ss, ls), Qs.minimizeInPlace(ls), fs.maximizeInPlace(ls)
          }
          fs.subtractToRef(Qs, this.extendSizeWorld).scaleInPlace(.5), fs.addToRef(Qs, this.centerWorld).scaleInPlace(.5)
        }
        ws.m.FromArrayToRef(ss.m, 0, Ts[0]), ws.m.FromArrayToRef(ss.m, 4, Ts[1]), ws.m.FromArrayToRef(ss.m, 8, Ts[2]), this._worldMatrix = ss
      }
      isInFrustum(ss) {
        return Ks.IsInFrustum(this.vectorsWorld, ss)
      }
      isCompletelyInFrustum(ss) {
        return Ks.IsCompletelyInFrustum(this.vectorsWorld, ss)
      }
      intersectsPoint(ss) {
        const Qs = this.minimumWorld,
          fs = this.maximumWorld,
          Ts = Qs.x,
          ws = Qs.y,
          Ks = Qs.z,
          ls = fs.x,
          Fs = fs.y,
          vs = fs.z,
          Us = ss.x,
          Hs = ss.y,
          as = ss.z,
          Bs = -Ds.e;
        return !(ls - Us < Bs || Bs > Us - Ts) && (!(Fs - Hs < Bs || Bs > Hs - ws) && !(vs - as < Bs || Bs > as - Ks))
      }
      intersectsSphere(ss) {
        return Ks.IntersectsSphere(this.minimumWorld, this.maximumWorld, ss.centerWorld, ss.radiusWorld)
      }
      intersectsMinMax(ss, Qs) {
        const fs = this.minimumWorld,
          Ts = this.maximumWorld,
          ws = fs.x,
          Ds = fs.y,
          Ks = fs.z,
          ls = Ts.x,
          Fs = Ts.y,
          vs = Ts.z,
          Us = ss.x,
          Hs = ss.y,
          as = ss.z,
          Bs = Qs.x,
          Os = Qs.y,
          As = Qs.z;
        return !(ls < Us || ws > Bs) && (!(Fs < Hs || Ds > Os) && !(vs < as || Ks > As))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(ss, Qs) {
        return ss.intersectsMinMax(Qs.minimumWorld, Qs.maximumWorld)
      }
      static IntersectsSphere(ss, Qs, fs, Ts) {
        const Ds = Ks._TmpVector3[0];
        ws.m.ClampToRef(fs, ss, Qs, Ds);
        return ws.m.DistanceSquared(fs, Ds) <= Ts * Ts
      }
      static IsCompletelyInFrustum(ss, Qs) {
        for (let fs = 0; fs < 6; ++fs) {
          const Ts = Qs[fs];
          for (let Qs = 0; Qs < 8; ++Qs)
            if (Ts.dotCoordinate(ss[Qs]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(ss, Qs) {
        for (let fs = 0; fs < 6; ++fs) {
          let Ts = !0;
          const ws = Qs[fs];
          for (let Qs = 0; Qs < 8; ++Qs)
            if (ws.dotCoordinate(ss[Qs]) >= 0) {
              Ts = !1;
              break
            } if (Ts) return !1
        }
        return !0
      }
    }
    Ks._TmpVector3 = (0, Ts.c)(3, ws.m.Zero)
  },
  42691: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Hs
    });
    var Ts = fs(39060),
      ws = fs(39049),
      Ds = fs(42699);
    class Ks {
      constructor(ss, Qs, fs) {
        this.center = ws.m.Zero(), this.centerWorld = ws.m.Zero(), this.minimum = ws.m.Zero(), this.maximum = ws.m.Zero(), this.reConstruct(ss, Qs, fs)
      }
      reConstruct(ss, Qs, fs) {
        this.minimum.RJ(ss), this.maximum.RJ(Qs);
        const Ts = ws.m.Distance(ss, Qs);
        Qs.addToRef(ss, this.center).scaleInPlace(.5), this.radius = .5 * Ts, this._update(fs || ws.c.IdentityReadOnly)
      }
      scale(ss) {
        const Qs = Ks._TmpVector3,
          fs = this.maximum.subtractToRef(this.minimum, Qs[0]),
          Ts = fs.length();
        fs.normalizeFromLength(Ts);
        const ws = Ts * ss,
          Ds = fs.scaleInPlace(.5 * ws),
          ls = this.center.subtractToRef(Ds, Qs[1]),
          Fs = this.center.addToRef(Ds, Qs[2]);
        return this.reConstruct(ls, Fs, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ss) {
        if (ss.isIdentity()) this.centerWorld.RJ(this.center), this.radiusWorld = this.radius;
        else {
          ws.m.TransformCoordinatesToRef(this.center, ss, this.centerWorld);
          const Qs = Ks._TmpVector3[0];
          ws.m.TransformNormalFromFloatsToRef(1, 1, 1, ss, Qs), this.radiusWorld = Math.max(Math.abs(Qs.x), Math.abs(Qs.y), Math.abs(Qs.z)) * this.radius
        }
      }
      isInFrustum(ss) {
        const Qs = this.centerWorld,
          fs = this.radiusWorld;
        for (let Ts = 0; Ts < 6; Ts++)
          if (ss[Ts].dotCoordinate(Qs) <= -fs) return !1;
        return !0
      }
      isCenterInFrustum(ss) {
        const Qs = this.centerWorld;
        for (let fs = 0; fs < 6; fs++)
          if (ss[fs].dotCoordinate(Qs) < 0) return !1;
        return !0
      }
      intersectsPoint(ss) {
        const Qs = ws.m.DistanceSquared(this.centerWorld, ss);
        return !(this.radiusWorld * this.radiusWorld < Qs)
      }
      static Intersects(ss, Qs) {
        const fs = ws.m.DistanceSquared(ss.centerWorld, Qs.centerWorld),
          Ts = ss.radiusWorld + Qs.radiusWorld;
        return !(Ts * Ts < fs)
      }
      static CreateFromCenterAndRadius(ss, Qs, fs) {
        this._TmpVector3[0].RJ(ss), this._TmpVector3[1].WQs(0, 0, Qs), this._TmpVector3[2].RJ(ss), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].MFs(this._TmpVector3[1]);
        const Ts = new Ks(this._TmpVector3[0], this._TmpVector3[2]);
        return Ts._worldMatrix = fs || ws.c.Identity(), Ts
      }
    }
    Ks._TmpVector3 = (0, Ts.c)(3, ws.m.Zero);
    const ls = {
        min: 0,
        max: 0
      },
      Fs = {
        min: 0,
        max: 0
      },
      vs = (ss, Qs, fs) => {
        const Ts = ws.m.Dot(Qs.centerWorld, ss),
          Ds = Math.abs(ws.m.Dot(Qs.directions[0], ss)) * Qs.extendSize.x + Math.abs(ws.m.Dot(Qs.directions[1], ss)) * Qs.extendSize.y + Math.abs(ws.m.Dot(Qs.directions[2], ss)) * Qs.extendSize.z;
        fs.min = Ts - Ds, fs.max = Ts + Ds
      },
      Us = (ss, Qs, fs) => (vs(ss, Qs, ls), vs(ss, fs, Fs), !(ls.min > Fs.max || Fs.min > ls.max));
    class Hs {
      constructor(ss, Qs, fs) {
        this._isLocked = !1, this.boundingBox = new Ds.c(ss, Qs, fs), this.NFs = new Ks(ss, Qs, fs)
      }
      reConstruct(ss, Qs, fs) {
        this.boundingBox.reConstruct(ss, Qs, fs), this.NFs.reConstruct(ss, Qs, fs)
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
      set isLocked(ss) {
        this._isLocked = ss
      }
      update(ss) {
        this._isLocked || (this.boundingBox._update(ss), this.NFs._update(ss))
      }
      centerOn(ss, Qs) {
        const fs = Hs._TmpVector3[0].RJ(ss).MFs(Qs),
          Ts = Hs._TmpVector3[1].RJ(ss).addInPlace(Qs);
        return this.boundingBox.reConstruct(fs, Ts, this.boundingBox.getWorldMatrix()), this.NFs.reConstruct(fs, Ts, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(ss) {
        const Qs = ws.m.Minimize(this.minimum, ss),
          fs = ws.m.Maximize(this.maximum, ss);
        return this.reConstruct(Qs, fs, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(ss) {
        const Qs = ws.i.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(Qs);
        const fs = ws.i.rO[0];
        return ws.m.TransformCoordinatesToRef(ss.boundingBox.minimumWorld, Qs, fs), this.encapsulate(fs), ws.m.TransformCoordinatesToRef(ss.boundingBox.maximumWorld, Qs, fs), this.encapsulate(fs), this
      }
      scale(ss) {
        return this.boundingBox.scale(ss), this.NFs.scale(ss), this
      }
      isInFrustum(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === Qs || 3 === Qs) && this.NFs.isCenterInFrustum(ss)) return !0;
        if (!this.NFs.isInFrustum(ss)) return !1;
        return !(1 !== Qs && 3 !== Qs) || this.boundingBox.isInFrustum(ss)
      }
      get diagonalLength() {
        const ss = this.boundingBox;
        return ss.maximumWorld.subtractToRef(ss.minimumWorld, Hs._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(ss) {
        return this.boundingBox.isCompletelyInFrustum(ss)
      }
      _checkCollision(ss) {
        return ss._canDoCollision(this.NFs.centerWorld, this.NFs.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(ss) {
        return !!this.NFs.centerWorld && (!!this.NFs.intersectsPoint(ss) && !!this.boundingBox.intersectsPoint(ss))
      }
      intersects(ss, Qs) {
        if (!Ks.Intersects(this.NFs, ss.NFs)) return !1;
        if (!Ds.c.Intersects(this.boundingBox, ss.boundingBox)) return !1;
        if (!Qs) return !0;
        const fs = this.boundingBox,
          Ts = ss.boundingBox;
        return !!Us(fs.directions[0], fs, Ts) && (!!Us(fs.directions[1], fs, Ts) && (!!Us(fs.directions[2], fs, Ts) && (!!Us(Ts.directions[0], fs, Ts) && (!!Us(Ts.directions[1], fs, Ts) && (!!Us(Ts.directions[2], fs, Ts) && (!!Us(ws.m.Cross(fs.directions[0], Ts.directions[0]), fs, Ts) && (!!Us(ws.m.Cross(fs.directions[0], Ts.directions[1]), fs, Ts) && (!!Us(ws.m.Cross(fs.directions[0], Ts.directions[2]), fs, Ts) && (!!Us(ws.m.Cross(fs.directions[1], Ts.directions[0]), fs, Ts) && (!!Us(ws.m.Cross(fs.directions[1], Ts.directions[1]), fs, Ts) && (!!Us(ws.m.Cross(fs.directions[1], Ts.directions[2]), fs, Ts) && (!!Us(ws.m.Cross(fs.directions[2], Ts.directions[0]), fs, Ts) && (!!Us(ws.m.Cross(fs.directions[2], Ts.directions[1]), fs, Ts) && !!Us(ws.m.Cross(fs.directions[2], Ts.directions[2]), fs, Ts))))))))))))))
      }
    }
    Hs._TmpVector3 = (0, Ts.c)(2, ws.m.Zero)
  },
  42728: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      e: () => Fs,
      f: () => ls,
      i: () => Ks
    });
    var Ts = fs(42548),
      ws = fs(39049);

    function Ds(ss) {
      -1 === ss.indexOf("vClipPlane") && ss.push("vClipPlane"), -1 === ss.indexOf("vClipPlane2") && ss.push("vClipPlane2"), -1 === ss.indexOf("vClipPlane3") && ss.push("vClipPlane3"), -1 === ss.indexOf("vClipPlane4") && ss.push("vClipPlane4"), -1 === ss.indexOf("vClipPlane5") && ss.push("vClipPlane5"), -1 === ss.indexOf("vClipPlane6") && ss.push("vClipPlane6")
    }

    function Ks(ss, Qs, fs) {
      const Ts = !!(ss.clipPlane ?? Qs.clipPlane),
        ws = !!(ss.clipPlane2 ?? Qs.clipPlane2),
        Ds = !!(ss.clipPlane3 ?? Qs.clipPlane3),
        Ks = !!(ss.clipPlane4 ?? Qs.clipPlane4),
        ls = !!(ss.clipPlane5 ?? Qs.clipPlane5),
        Fs = !!(ss.clipPlane6 ?? Qs.clipPlane6);
      Ts && fs.push("#define CLIPPLANE"), ws && fs.push("#define CLIPPLANE2"), Ds && fs.push("#define CLIPPLANE3"), Ks && fs.push("#define CLIPPLANE4"), ls && fs.push("#define CLIPPLANE5"), Fs && fs.push("#define CLIPPLANE6")
    }

    function ls(ss, Qs, fs) {
      let Ts = !1;
      const ws = !!(ss.clipPlane ?? Qs.clipPlane),
        Ds = !!(ss.clipPlane2 ?? Qs.clipPlane2),
        Ks = !!(ss.clipPlane3 ?? Qs.clipPlane3),
        ls = !!(ss.clipPlane4 ?? Qs.clipPlane4),
        Fs = !!(ss.clipPlane5 ?? Qs.clipPlane5),
        vs = !!(ss.clipPlane6 ?? Qs.clipPlane6);
      return fs.CLIPPLANE !== ws && (fs.CLIPPLANE = ws, Ts = !0), fs.CLIPPLANE2 !== Ds && (fs.CLIPPLANE2 = Ds, Ts = !0), fs.CLIPPLANE3 !== Ks && (fs.CLIPPLANE3 = Ks, Ts = !0), fs.CLIPPLANE4 !== ls && (fs.CLIPPLANE4 = ls, Ts = !0), fs.CLIPPLANE5 !== Fs && (fs.CLIPPLANE5 = Fs, Ts = !0), fs.CLIPPLANE6 !== vs && (fs.CLIPPLANE6 = vs, Ts = !0), Ts
    }

    function Fs(ss, Qs, fs) {
      let Ts = Qs.clipPlane ?? fs.clipPlane;
      vs(ss, "vClipPlane", Ts), Ts = Qs.clipPlane2 ?? fs.clipPlane2, vs(ss, "vClipPlane2", Ts), Ts = Qs.clipPlane3 ?? fs.clipPlane3, vs(ss, "vClipPlane3", Ts), Ts = Qs.clipPlane4 ?? fs.clipPlane4, vs(ss, "vClipPlane4", Ts), Ts = Qs.clipPlane5 ?? fs.clipPlane5, vs(ss, "vClipPlane5", Ts), Ts = Qs.clipPlane6 ?? fs.clipPlane6, vs(ss, "vClipPlane6", Ts)
    }

    function vs(ss, Qs, fs) {
      if (fs) {
        const Ds = Ts.e.Rm()?.floatingOriginOffset || ws.m.ZeroReadOnly;
        ss.setFloat4(Qs, fs.normal.x, fs.normal.y, fs.normal.z, fs.d + ws.m.Dot(fs.normal, Ds))
      }
    }
  },
  42745: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    class Ts {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(ss, Qs) {
        this._defines[ss] || (ss < this._currentRank && (this._currentRank = ss), ss > this._maxRank && (this._maxRank = ss), this._defines[ss] = new Array), this._defines[ss].push(Qs)
      }
      addCPUSkinningFallback(ss, Qs) {
        this._mesh = Qs, ss < this._currentRank && (this._currentRank = ss), ss > this._maxRank && (this._maxRank = ss)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(ss, Qs) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, ss = ss.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), Qs._bonesComputationForcedToCPU = !0;
          const fs = this._mesh.Rm();
          for (let ss = 0; ss < fs.meshes.length; ss++) {
            const Ts = fs.meshes[ss];
            if (Ts.material) {
              if (Ts.computeBonesUsingShaders && 0 !== Ts.numBoneInfluencers)
                if (Ts.material.getEffect() === Qs) Ts.computeBonesUsingShaders = !1;
                else if (Ts.Zk)
                for (const ss of Ts.Zk) {
                  if (ss.effect === Qs) {
                    Ts.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && Ts.computeBonesUsingShaders && Ts.numBoneInfluencers > 0 && (Ts.computeBonesUsingShaders = !1)
          }
        } else {
          const Qs = this._defines[this._currentRank];
          if (Qs)
            for (let fs = 0; fs < Qs.length; fs++) ss = ss.replace("#define " + Qs[fs], "");
          this._currentRank++
        }
        return ss
      }
    }
  },
  42676: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => es
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(42490),
      Ks = fs(39081),
      ls = fs(39074),
      Fs = fs(42679),
      vs = fs(42523),
      Us = fs(40759),
      Hs = fs(39771),
      as = fs(42714),
      Bs = fs(42422);
    let Os = (() => {
      var ss;
      let Qs, fs, Ds, Ks, ls, Fs, vs, Us, Hs, as, Os, As, Ms = [];
      return ss = class {
        constructor() {
          this._func = (0, Ts.l)(this, Ms), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(ss) {
          this._func = ss
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(ss) {
          this._backFunc = ss
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(ss) {
          this._funcRef = ss
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(ss) {
          this._funcMask = ss
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(ss) {
          this._opStencilFail = ss
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(ss) {
          this._opDepthFail = ss
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(ss) {
          this._opStencilDepthPass = ss
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(ss) {
          this._backOpStencilFail = ss
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(ss) {
          this._backOpDepthFail = ss
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(ss) {
          this._backOpStencilDepthPass = ss
        }
        get mask() {
          return this._mask
        }
        set mask(ss) {
          this._mask = ss
        }
        get enabled() {
          return this._enabled
        }
        set enabled(ss) {
          this._enabled = ss
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(ss) {
          Bs.e.Clone((() => ss), this)
        }
        serialize() {
          return Bs.e.Serialize(this)
        }
        parse(ss, Qs, fs) {
          Bs.e.Parse((() => this), ss, Qs, fs)
        }
      }, (() => {
        const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Ds = [(0, ws.J)()], Ks = [(0, ws.J)()], ls = [(0, ws.J)()], Fs = [(0, ws.J)()], vs = [(0, ws.J)()], Us = [(0, ws.J)()], Hs = [(0, ws.J)()], as = [(0, ws.J)()], Os = [(0, ws.J)()], As = [(0, ws.J)()], (0, Ts.i)(ss, null, Qs, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: ss => "func" in ss,
            get: ss => ss.func
          },
          metadata: Bs
        }, null, Ms), (0, Ts.i)(ss, null, fs, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: ss => "backFunc" in ss,
            get: ss => ss.backFunc
          },
          metadata: Bs
        }, null, Ms), (0, Ts.i)(ss, null, Ds, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: ss => "funcRef" in ss,
            get: ss => ss.funcRef
          },
          metadata: Bs
        }, null, Ms), (0, Ts.i)(ss, null, Ks, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "funcMask" in ss,
            get: ss => ss.funcMask
          },
          metadata: Bs
        }, null, Ms), (0, Ts.i)(ss, null, ls, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "opStencilFail" in ss,
            get: ss => ss.opStencilFail
          },
          metadata: Bs
        }, null, Ms), (0, Ts.i)(ss, null, Fs, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "opDepthFail" in ss,
            get: ss => ss.opDepthFail
          },
          metadata: Bs
        }, null, Ms), (0, Ts.i)(ss, null, vs, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "opStencilDepthPass" in ss,
            get: ss => ss.opStencilDepthPass
          },
          metadata: Bs
        }, null, Ms), (0, Ts.i)(ss, null, Us, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpStencilFail" in ss,
            get: ss => ss.backOpStencilFail
          },
          metadata: Bs
        }, null, Ms), (0, Ts.i)(ss, null, Hs, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpDepthFail" in ss,
            get: ss => ss.backOpDepthFail
          },
          metadata: Bs
        }, null, Ms), (0, Ts.i)(ss, null, as, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpStencilDepthPass" in ss,
            get: ss => ss.backOpStencilDepthPass
          },
          metadata: Bs
        }, null, Ms), (0, Ts.i)(ss, null, Os, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: ss => "mask" in ss,
            get: ss => ss.mask
          },
          metadata: Bs
        }, null, Ms), (0, Ts.i)(ss, null, As, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "enabled" in ss,
            get: ss => ss.enabled
          },
          metadata: Bs
        }, null, Ms), Bs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Bs
        })
      })(), ss
    })();
    var As = fs(42719),
      Ms = fs(42313),
      ys = fs(42282);
    let es = (() => {
      var ss;
      let Qs, fs, ys, es, ns, Ns, cs, Gs, Cs, ks, hs, Zs, Ls, ds, ts, rs, us, Is, ps, xs, qs, ms, is, Vs, Es, zs, Ys, gs, bs, Ws = [],
        Xs = [],
        Rs = [],
        Ps = [],
        os = [],
        Ss = [],
        sQ = [],
        QQ = [],
        fQ = [],
        TQ = [],
        wQ = [],
        DQ = [],
        KQ = [],
        lQ = [],
        FQ = [],
        vQ = [],
        UQ = [],
        HQ = [],
        aQ = [],
        BQ = [],
        OQ = [],
        AQ = [],
        MQ = [],
        yQ = [],
        eQ = [],
        nQ = [],
        NQ = [],
        cQ = [],
        GQ = [],
        jQ = [],
        CQ = [],
        kQ = [],
        hQ = [],
        ZQ = [],
        LQ = [],
        dQ = [],
        tQ = [],
        JQ = [],
        rQ = [],
        uQ = [],
        IQ = [],
        pQ = [],
        xQ = [],
        qQ = [],
        mQ = [],
        iQ = [],
        VQ = [],
        EQ = [],
        zQ = [],
        YQ = [],
        gQ = [];
      return ss = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(Qs) {
          this._useVertexPulling !== Qs && (this._useVertexPulling = Qs, this.VTs(ss.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(ss) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(Qs) {
          if (this._alpha === Qs) return;
          const fs = this._alpha;
          this._alpha = Qs, 1 !== fs && 1 !== Qs || this.VTs(ss.MiscDirtyFlag + ss.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(Qs) {
          this._backFaceCulling !== Qs && (this._backFaceCulling = Qs, this.VTs(ss.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(Qs) {
          const fs = Math.max(0, Math.min(0 | Qs, 4));
          this._textureRepetitionMode !== fs && (this._textureRepetitionMode = fs, this.VTs(ss.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(Qs) {
          this._cullBackFaces !== Qs && (this._cullBackFaces = Qs, this.VTs(ss.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(ss) {
          this._blockDirtyMechanism !== ss && (this._blockDirtyMechanism = ss, ss || this.markDirty())
        }
        atomicMaterialsUpdate(ss) {
          this.blockDirtyMechanism = !0;
          try {
            ss(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(ss) {
          this._onDisposeObserver && this.sV.remove(this._onDisposeObserver), this._onDisposeObserver = this.sV.add(ss)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new Ks.e), this._onBindObservable
        }
        set onBind(ss) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(ss)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new Ks.e), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new Ks.e), this._onEffectCreatedObservable
        }
        set alphaMode(ss) {
          this._alphaMode[0] = ss
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[fs] !== Qs && (this._alphaMode[fs] = Qs, this.VTs(ss.TextureDirtyFlag))
        }
        set needDepthPrePass(ss) {
          this._needDepthPrePass !== ss && (this._needDepthPrePass = ss, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(Qs) {
          this._fogEnabled !== Qs && (this._fogEnabled = Qs, this.VTs(ss.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case ss.WireFrameFillMode:
            case ss.LineListDrawMode:
            case ss.LineLoopDrawMode:
            case ss.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(Qs) {
          this.fillMode = Qs ? ss.WireFrameFillMode : ss.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case ss.PointFillMode:
            case ss.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(Qs) {
          this.fillMode = Qs ? ss.PointFillMode : ss.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(Qs) {
          this._fillMode !== Qs && (this._fillMode = Qs, this.VTs(ss.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(ss) {
          const Qs = this.Rm().tO().getCaps().fragmentDepthSupported;
          ss && !Qs && Us.e.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = ss && Qs, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(ss) {
          this._isVertexOutputInvariant !== ss && (this._isVertexOutputInvariant = ss, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(ss) {
          this._drawWrapper = ss
        }
        constructor(Qs, fs, ws) {
          let Fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, Ts.l)(this, Ws), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, Ts.l)(this, Xs, void 0), this.uniqueId = ((0, Ts.l)(this, Rs), (0, Ts.l)(this, Ps, void 0)), this._loadedUniqueId = (0, Ts.l)(this, os), this.name = (0, Ts.l)(this, Ss, void 0), this.metadata = ((0, Ts.l)(this, sQ), (0, Ts.l)(this, QQ, null)), this._internalMetadata = (0, Ts.l)(this, fQ), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, Ts.l)(this, TQ, !1), this.checkReadyOnlyOnce = ((0, Ts.l)(this, wQ), (0, Ts.l)(this, DQ, !1)), this.state = ((0, Ts.l)(this, KQ), (0, Ts.l)(this, lQ, "")), this._alpha = ((0, Ts.l)(this, FQ), (0, Ts.l)(this, vQ, 1)), this.inspectableCustomProperties = (0, Ts.l)(this, UQ), this._backFaceCulling = (0, Ts.l)(this, HQ, !0), this._textureRepetitionMode = ((0, Ts.l)(this, aQ), (0, Ts.l)(this, BQ, 0)), this.textureRepetitionHexTilingParams = ((0, Ts.l)(this, OQ), (0, Ts.l)(this, AQ, [1, .6, 7, .5])), this._cullBackFaces = ((0, Ts.l)(this, MQ), (0, Ts.l)(this, yQ, !0)), this._blockDirtyMechanism = ((0, Ts.l)(this, eQ), !1), this.sideOrientation = (0, Ts.l)(this, nQ, null), this.onCompiled = ((0, Ts.l)(this, NQ), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.sV = new Ks.e, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, Ts.l)(this, cQ, [2]), this._needDepthPrePass = ((0, Ts.l)(this, GQ), (0, Ts.l)(this, jQ, !1)), this.disableDepthWrite = ((0, Ts.l)(this, CQ), (0, Ts.l)(this, kQ, !1)), this.disableColorWrite = ((0, Ts.l)(this, hQ), (0, Ts.l)(this, ZQ, !1)), this.forceDepthWrite = ((0, Ts.l)(this, LQ), (0, Ts.l)(this, dQ, !1)), this.depthFunction = ((0, Ts.l)(this, tQ), (0, Ts.l)(this, JQ, 0)), this.separateCullingPass = ((0, Ts.l)(this, rQ), (0, Ts.l)(this, uQ, !1)), this._fogEnabled = ((0, Ts.l)(this, IQ), (0, Ts.l)(this, pQ, !0)), this.pointSize = ((0, Ts.l)(this, xQ), (0, Ts.l)(this, qQ, 1)), this.zOffset = ((0, Ts.l)(this, mQ), (0, Ts.l)(this, iQ, 0)), this.zOffsetUnits = ((0, Ts.l)(this, VQ), (0, Ts.l)(this, EQ, 0)), this.clipPlane = (0, Ts.l)(this, zQ), this.stencil = new Os, this._isVertexOutputInvariant = (0, Ts.l)(this, YQ, ss.ForceVertexOutputInvariant), this._materialContext = (0, Ts.l)(this, gQ), this._useUBO = !1, this._fillMode = ss.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = Qs;
          const Us = fs || ls.c.LastCreatedScene;
          Us && (this._scene = Us, this._dirtyCallbacks = {}, this._forceGLSL = Fs, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = Qs || Ds.k.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.tO().createMaterialContext(), this._drawWrapper = new as.d(this._scene.tO(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new vs.c(this._scene.tO(), void 0, void 0, Qs), this._useUBO = this.Rm().tO().supportsUniformBuffers, this._createUniformBuffer(), ws || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), ss.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const ss = this.Rm().tO();
          this._uniformBuffer?.dispose(), ss.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new vs.c(ss, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new vs.c(this._scene.tO(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(ss) {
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
        isReady(ss, Qs) {
          return !0
        }
        isReadyForSubMesh(ss, Qs, fs) {
          const Ts = Qs.materialDefines;
          return !!Ts && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Ts, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        Rm() {
          return this._scene
        }
        _getEffectiveOrientation(ss) {
          return null !== this.sideOrientation ? this.sideOrientation : ss.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(ss) {
          this._transparencyMode = ss
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === ss.MATERIAL_ALPHABLEND || this._transparencyMode === ss.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === ss.MATERIAL_ALPHATEST || this._transparencyMode === ss.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === ss.MATERIAL_OPAQUE || this._transparencyMode === ss.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(ss) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : ss.visibility < 1 || !this._disableAlphaBlending && (ss.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(ss) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(ss) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const fs = this.Rm().meshes;
          for (const ss of fs)
            if (ss.Zk)
              for (const fs of ss.Zk)
                if (fs.pO() === this)
                  for (const ss of fs._drawWrappers) ss && this._materialContext === ss.materialContext && (ss._wasPreviouslyReady = !1, ss._wasPreviouslyUsingInstances = null, ss._forceRebindOnNextCall = Qs);
          Qs && this.VTs(ss.AllDirtyFlag)
        }
        _preBind(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Ts = this._scene.tO(),
            ws = (null == fs ? this.sideOrientation : fs) === ss.ClockWiseSideOrientation,
            Ds = Qs || this._getDrawWrapper();
          return (0, Ms.d)(Ds) && Ds.materialContext && (Ds.materialContext.useVertexPulling = this.useVertexPulling), Ts.enableEffect(Ds), Ts.setState(this.backFaceCulling, this.zOffset, !1, ws, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), ws
        }
        bind(ss, Qs) {}
        buildUniformLayout() {
          const ss = this._uniformBuffer;
          this._eventInfo.ubo = ss, this._callbackPluginEventGeneric(8, this._eventInfo), ss.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(ss, Qs, fs) {
          const Ts = fs._drawWrapper;
          this._eventInfo.subMesh = fs, this._callbackPluginEventBindForSubMesh(this._eventInfo), Ts._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(ss) {}
        bindView(ss) {
          this._useUBO ? this._needToBindSceneUbo = !0 : ss.setMatrix("view", this.Rm().getViewMatrix())
        }
        bindViewProjection(ss) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (ss.setMatrix("viewProjection", this.Rm().getTransformMatrix()), ss.setMatrix("projection", this.Rm().getProjectionMatrix()), ss.setMatrix("inverseProjection", this.Rm().getInverseProjectionMatrix()))
        }
        bindEyePosition(ss, Qs) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(ss, Qs)
        }
        _afterBind(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && Qs && (this._needToBindSceneUbo = !1, (0, As.x)(Qs, this.Rm().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = ss ? ss.visibility : 1, this._onBindObservable && ss && this._onBindObservable.notifyObservers(ss), this.disableDepthWrite) {
            const ss = this._scene.tO();
            this._cachedDepthWriteState = ss.getDepthWrite(), ss.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const ss = this._scene.tO();
            this._cachedColorWriteState = ss.getColorWrite(), ss.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const ss = this._scene.tO();
            this._cachedDepthFunctionState = ss.getDepthFunction() || 0, ss.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.tO().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.tO().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.tO().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(ss) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = ss, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(ss) {
          return null
        }
        _clonePlugins(Qs, fs) {
          const Ts = {};
          if (this._serializePlugins(Ts), ss._ParsePlugins(Ts, Qs, this._scene, fs), this.pluginManager)
            for (const ss of this.pluginManager._plugins) {
              const fs = Qs.pluginManager.getPlugin(ss.name);
              fs && ss.copyTo(fs)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const ss = [];
            for (const Qs in this.meshMap) {
              const fs = this.meshMap[Qs];
              fs && ss.push(fs)
            }
            return ss
          }
          return this._scene.meshes.filter((ss => ss.material === this))
        }
        forceCompilation(ss, Qs, fs, Ts) {
          const ws = {
              clipPlane: !1,
              useInstances: !1,
              ...fs
            },
            Ds = this.Rm(),
            Ks = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const ls = () => {
            if (!this._scene || !this._scene.tO()) return;
            const fs = Ds.clipPlane;
            if (ws.clipPlane && (Ds.clipPlane = new Hs.c(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let fs = !0,
                Ds = null;
              if (ss.Zk) {
                const Qs = new Fs.c(0, 0, 0, 0, 0, ss, void 0, !1, !1);
                Qs.materialDefines && (Qs.materialDefines._renderId = -1), this.isReadyForSubMesh(ss, Qs, ws.useInstances) || (Qs.effect && Qs.effect.getCompilationError() && Qs.effect.allFallbacksProcessed() ? Ds = Qs.effect.getCompilationError() : (fs = !1, setTimeout(ls, 16)))
              }
              fs && (this.allowShaderHotSwapping = Ks, Ds && Ts && Ts(Ds), Qs && Qs(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = Ks, Qs && Qs(this)) : setTimeout(ls, 16);
            ws.clipPlane && (Ds.clipPlane = fs)
          };
          ls()
        }
        async forceCompilationAsync(ss, Qs) {
          return await new Promise(((fs, Ts) => {
            this.forceCompilation(ss, (() => {
              fs()
            }), Qs, (ss => {
              Ts(ss)
            }))
          }))
        }
        VTs(Qs) {
          this.Rm().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (ss._DirtyCallbackArray.length = 0, Qs & ss.ImageProcessingDirtyFlag && ss._DirtyCallbackArray.push(ss._ImageProcessingDirtyCallBack), Qs & ss.TextureDirtyFlag && ss._DirtyCallbackArray.push(ss._TextureDirtyCallBack), Qs & ss.LightDirtyFlag && ss._DirtyCallbackArray.push(ss._LightsDirtyCallBack), Qs & ss.FresnelDirtyFlag && ss._DirtyCallbackArray.push(ss._FresnelDirtyCallBack), Qs & ss.AttributesDirtyFlag && ss._DirtyCallbackArray.push(ss._AttributeDirtyCallBack), Qs & ss.MiscDirtyFlag && ss._DirtyCallbackArray.push(ss._MiscDirtyCallBack), Qs & ss.PrePassDirtyFlag && ss._DirtyCallbackArray.push(ss._PrePassDirtyCallBack), ss._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(ss._RunDirtyCallBacks), this.Rm().resetCachedMaterial())
        }
        resetDrawCache() {
          const ss = this.Rm().meshes;
          for (const Qs of ss)
            if (Qs.Zk)
              for (const ss of Qs.Zk) ss.pO() === this && ss.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(ss) {
          const Qs = this.Rm();
          if (Qs.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const fs = Qs.meshes;
          for (const Ts of fs)
            if (Ts.Zk)
              for (const fs of Ts.Zk) {
                if ((fs.pO() || (Qs._hasDefaultMaterial ? Qs.defaultMaterial : null)) === this)
                  for (const Qs of fs._drawWrappers) Qs && Qs.defines && Qs.defines.markAllAsDirty && this._materialContext === Qs.materialContext && ss(Qs.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.Rm().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const ss = this.Rm().enablePrePassRenderer();
          ss && ss.VTs()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(ss._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(ss._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(ss._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(ss._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(ss._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(ss._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(ss._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(ss._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(ss._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(ss._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const ss = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.sV.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(ss)
            }))
          }
        }
        setPrePassRenderer(ss) {
          return !1
        }
        dispose(ss, Qs, fs) {
          const Ts = this.Rm();
          if (Ts.stopAnimation(this), Ts.freeProcessedMaterials(), Ts.removeMaterial(this), this._eventInfo.forceDisposeTextures = Qs, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const ss = this._parentContainer.materials.indexOf(this);
            ss > -1 && this._parentContainer.materials.splice(ss, 1), this._parentContainer = null
          }
          if (!0 !== fs)
            if (this.meshMap)
              for (const ws in this.meshMap) {
                const ss = this.meshMap[ws];
                this._disposeMeshResources(ss)
              } else {
                const ss = Ts.meshes;
                for (const Qs of ss) this._disposeMeshResources(Qs)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.sV.notifyObservers(this), this.sV.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(ss) {
          if (!ss) return;
          const Qs = ss.geometry,
            fs = ss._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (ss.Zk && fs)
              for (const Ts of ss.Zk) {
                const ss = Ts._drawWrappers;
                for (let ws = 0; ws < ss.length; ws++) {
                  const Ds = ss[ws]?.effect;
                  if (!Ds) continue;
                  fs[ws] === this && (Qs?._releaseVertexArrayObject(Ds), Ts._removeDrawWrapper(ws, !0, !0))
                }
              }
          } else Qs?._releaseVertexArrayObject(this._drawWrapper.effect);
          ss.material !== this || ss.zFs || (ss.material = null)
        }
        serialize() {
          const ss = Bs.e.Serialize(this);
          return ss.stencil = this.stencil.serialize(), ss.uniqueId = this.uniqueId, this._serializePlugins(ss), ss
        }
        _serializePlugins(ss) {
          if (ss.plugins = {}, this.pluginManager)
            for (const Qs of this.pluginManager._plugins) Qs.doNotSerialize || (ss.plugins[Qs.getClassName()] = Qs.serialize())
        }
        static ParseAlphaMode(ss, Qs) {
          void 0 !== ss._alphaMode ? Qs._alphaMode = Array.isArray(ss._alphaMode) ? [...ss._alphaMode] : [ss._alphaMode] : void 0 !== ss.alphaMode ? Qs._alphaMode = Array.isArray(ss.alphaMode) ? [...ss.alphaMode] : [ss.alphaMode] : Qs._alphaMode = [2]
        }
        static Parse(Qs, fs, Ts) {
          if (Qs.customType) {
            if ("BABYLON.PBRMaterial" === Qs.customType && Qs.overloadedAlbedo && (Qs.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Us.e.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else Qs.customType = "BABYLON.StandardMaterial";
          const ws = Ds.k.Instantiate(Qs.customType).Parse(Qs, fs, Ts);
          return ws._loadedUniqueId = Qs.uniqueId, ss.ParseAlphaMode(Qs, ws), ws
        }
        static _ParsePlugins(ss, Qs, fs, Ts) {
          if (ss.plugins)
            for (const ws in ss.plugins) {
              const Ks = ss.plugins[ws];
              let ls = Qs.pluginManager?.getPlugin(Ks.name);
              if (!ls) {
                const ss = Ds.k.Instantiate("BABYLON." + ws);
                ss && (ls = new ss(Qs))
              }
              ls?.parse(Ks, fs, Ts)
            }
        }
      }, (() => {
        const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [(0, ws.J)()], fs = [(0, ws.J)()], ys = [(0, ws.J)()], es = [(0, ws.J)()], ns = [(0, ws.J)()], Ns = [(0, ws.J)()], cs = [(0, ws.J)()], Gs = [(0, ws.J)("alpha")], Cs = [(0, ws.J)("backFaceCulling")], ks = [(0, ws.J)("textureRepetitionMode")], hs = [(0, ws.J)("textureRepetitionHexTilingParams")], Zs = [(0, ws.J)("cullBackFaces")], Ls = [(0, ws.J)()], ds = [(0, ws.J)()], ts = [(0, ws.J)()], rs = [(0, ws.J)()], us = [(0, ws.J)()], Is = [(0, ws.J)()], ps = [(0, ws.J)()], xs = [(0, ws.J)()], qs = [(0, ws.J)("fogEnabled")], ms = [(0, ws.J)()], is = [(0, ws.J)()], Vs = [(0, ws.J)()], Es = [(0, ws.J)()], zs = [(0, ws.J)()], Ys = [(0, ws.J)()], gs = [(0, ws.J)()], bs = [(0, ws.J)()], (0, Ts.i)(ss, null, Es, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: ss => "pointsCloud" in ss,
            get: ss => ss.pointsCloud
          },
          metadata: Ds
        }, null, Ws), (0, Ts.i)(ss, null, zs, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "fillMode" in ss,
            get: ss => ss.fillMode
          },
          metadata: Ds
        }, null, Ws), (0, Ts.i)(ss, null, Ys, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLogarithmicDepth" in ss,
            get: ss => ss.useLogarithmicDepth
          },
          metadata: Ds
        }, null, Ws), (0, Ts.i)(ss, null, bs, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "transparencyMode" in ss,
            get: ss => ss.transparencyMode
          },
          metadata: Ds
        }, null, Ws), (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, Qs) => {
              ss.id = Qs
            }
          },
          metadata: Ds
        }, Xs, Rs), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, Qs) => {
              ss.uniqueId = Qs
            }
          },
          metadata: Ds
        }, Ps, os), (0, Ts.i)(null, null, ys, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, Qs) => {
              ss.name = Qs
            }
          },
          metadata: Ds
        }, Ss, sQ), (0, Ts.i)(null, null, es, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, Qs) => {
              ss.metadata = Qs
            }
          },
          metadata: Ds
        }, QQ, fQ), (0, Ts.i)(null, null, ns, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: ss => "checkReadyOnEveryCall" in ss,
            get: ss => ss.checkReadyOnEveryCall,
            set: (ss, Qs) => {
              ss.checkReadyOnEveryCall = Qs
            }
          },
          metadata: Ds
        }, TQ, wQ), (0, Ts.i)(null, null, Ns, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: ss => "checkReadyOnlyOnce" in ss,
            get: ss => ss.checkReadyOnlyOnce,
            set: (ss, Qs) => {
              ss.checkReadyOnlyOnce = Qs
            }
          },
          metadata: Ds
        }, DQ, KQ), (0, Ts.i)(null, null, cs, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ss => "state" in ss,
            get: ss => ss.state,
            set: (ss, Qs) => {
              ss.state = Qs
            }
          },
          metadata: Ds
        }, lQ, FQ), (0, Ts.i)(null, null, Gs, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "_alpha" in ss,
            get: ss => ss._alpha,
            set: (ss, Qs) => {
              ss._alpha = Qs
            }
          },
          metadata: Ds
        }, vQ, UQ), (0, Ts.i)(null, null, Cs, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: ss => "_backFaceCulling" in ss,
            get: ss => ss._backFaceCulling,
            set: (ss, Qs) => {
              ss._backFaceCulling = Qs
            }
          },
          metadata: Ds
        }, HQ, aQ), (0, Ts.i)(null, null, ks, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_textureRepetitionMode" in ss,
            get: ss => ss._textureRepetitionMode,
            set: (ss, Qs) => {
              ss._textureRepetitionMode = Qs
            }
          },
          metadata: Ds
        }, BQ, OQ), (0, Ts.i)(null, null, hs, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRepetitionHexTilingParams" in ss,
            get: ss => ss.textureRepetitionHexTilingParams,
            set: (ss, Qs) => {
              ss.textureRepetitionHexTilingParams = Qs
            }
          },
          metadata: Ds
        }, AQ, MQ), (0, Ts.i)(null, null, Zs, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: ss => "_cullBackFaces" in ss,
            get: ss => ss._cullBackFaces,
            set: (ss, Qs) => {
              ss._cullBackFaces = Qs
            }
          },
          metadata: Ds
        }, yQ, eQ), (0, Ts.i)(null, null, Ls, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: ss => "sideOrientation" in ss,
            get: ss => ss.sideOrientation,
            set: (ss, Qs) => {
              ss.sideOrientation = Qs
            }
          },
          metadata: Ds
        }, nQ, NQ), (0, Ts.i)(null, null, ds, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_alphaMode" in ss,
            get: ss => ss._alphaMode,
            set: (ss, Qs) => {
              ss._alphaMode = Qs
            }
          },
          metadata: Ds
        }, cQ, GQ), (0, Ts.i)(null, null, ts, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: ss => "_needDepthPrePass" in ss,
            get: ss => ss._needDepthPrePass,
            set: (ss, Qs) => {
              ss._needDepthPrePass = Qs
            }
          },
          metadata: Ds
        }, jQ, CQ), (0, Ts.i)(null, null, rs, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableDepthWrite" in ss,
            get: ss => ss.disableDepthWrite,
            set: (ss, Qs) => {
              ss.disableDepthWrite = Qs
            }
          },
          metadata: Ds
        }, kQ, hQ), (0, Ts.i)(null, null, us, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableColorWrite" in ss,
            get: ss => ss.disableColorWrite,
            set: (ss, Qs) => {
              ss.disableColorWrite = Qs
            }
          },
          metadata: Ds
        }, ZQ, LQ), (0, Ts.i)(null, null, Is, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceDepthWrite" in ss,
            get: ss => ss.forceDepthWrite,
            set: (ss, Qs) => {
              ss.forceDepthWrite = Qs
            }
          },
          metadata: Ds
        }, dQ, tQ), (0, Ts.i)(null, null, ps, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: ss => "depthFunction" in ss,
            get: ss => ss.depthFunction,
            set: (ss, Qs) => {
              ss.depthFunction = Qs
            }
          },
          metadata: Ds
        }, JQ, rQ), (0, Ts.i)(null, null, xs, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "separateCullingPass" in ss,
            get: ss => ss.separateCullingPass,
            set: (ss, Qs) => {
              ss.separateCullingPass = Qs
            }
          },
          metadata: Ds
        }, uQ, IQ), (0, Ts.i)(null, null, qs, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "_fogEnabled" in ss,
            get: ss => ss._fogEnabled,
            set: (ss, Qs) => {
              ss._fogEnabled = Qs
            }
          },
          metadata: Ds
        }, pQ, xQ), (0, Ts.i)(null, null, ms, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: ss => "pointSize" in ss,
            get: ss => ss.pointSize,
            set: (ss, Qs) => {
              ss.pointSize = Qs
            }
          },
          metadata: Ds
        }, qQ, mQ), (0, Ts.i)(null, null, is, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "zOffset" in ss,
            get: ss => ss.zOffset,
            set: (ss, Qs) => {
              ss.zOffset = Qs
            }
          },
          metadata: Ds
        }, iQ, VQ), (0, Ts.i)(null, null, Vs, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: ss => "zOffsetUnits" in ss,
            get: ss => ss.zOffsetUnits,
            set: (ss, Qs) => {
              ss.zOffsetUnits = Qs
            }
          },
          metadata: Ds
        }, EQ, zQ), (0, Ts.i)(null, null, gs, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: ss => "_isVertexOutputInvariant" in ss,
            get: ss => ss._isVertexOutputInvariant,
            set: (ss, Qs) => {
              ss._isVertexOutputInvariant = Qs
            }
          },
          metadata: Ds
        }, YQ, gQ), Ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ds
        })
      })(), ss.TriangleFillMode = 0, ss.WireFrameFillMode = 1, ss.PointFillMode = 2, ss.PointListDrawMode = 3, ss.LineListDrawMode = 4, ss.LineLoopDrawMode = 5, ss.LineStripDrawMode = 6, ss.TriangleStripDrawMode = 7, ss.TriangleFanDrawMode = 8, ss.ClockWiseSideOrientation = 0, ss.CounterClockWiseSideOrientation = 1, ss.ImageProcessingDirtyFlag = 64, ss.TextureDirtyFlag = 1, ss.LightDirtyFlag = 2, ss.FresnelDirtyFlag = 4, ss.AttributesDirtyFlag = 8, ss.MiscDirtyFlag = 16, ss.PrePassDirtyFlag = 32, ss.AllDirtyFlag = 127, ss.MATERIAL_OPAQUE = 0, ss.MATERIAL_ALPHATEST = 1, ss.MATERIAL_ALPHABLEND = 2, ss.MATERIAL_ALPHATESTANDBLEND = 3, ss.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, ss.MATERIAL_NORMALBLENDMETHOD_RNM = 1, ss.LIGHTFALLOFF_PHYSICAL = 0, ss.LIGHTFALLOFF_GLTF = 1, ss.LIGHTFALLOFF_STANDARD = 2, ss.OnEventObservable = new Ks.e, ss.ForceVertexOutputInvariant = !1, ss._AllDirtyCallBack = ss => ss.markAllAsDirty(), ss._ImageProcessingDirtyCallBack = ss => ss.markAsImageProcessingDirty(), ss._TextureDirtyCallBack = ss => ss.markAsTexturesDirty(), ss._FresnelDirtyCallBack = ss => ss.markAsFresnelDirty(), ss._MiscDirtyCallBack = ss => ss.markAsMiscDirty(), ss._PrePassDirtyCallBack = ss => ss.markAsPrePassDirty(), ss._LightsDirtyCallBack = ss => ss.markAsLightDirty(), ss._AttributeDirtyCallBack = ss => ss.markAsAttributesDirty(), ss._FresnelAndMiscDirtyCallBack = Qs => {
        ss._FresnelDirtyCallBack(Qs), ss._MiscDirtyCallBack(Qs)
      }, ss._TextureAndMiscDirtyCallBack = Qs => {
        ss._TextureDirtyCallBack(Qs), ss._MiscDirtyCallBack(Qs)
      }, ss._DirtyCallbackArray = [], ss._RunDirtyCallBacks = Qs => {
        for (const fs of ss._DirtyCallbackArray) fs(Qs)
      }, ss
    })();
    Object.getOwnPropertyDescriptor(es.prototype, "pluginManager") || Object.defineProperty(es.prototype, "pluginManager", (0, ys.f)("Material", "pluginManager"))
  },
  42733: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(42294);
    class ws {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(ss) {
        this._DiffuseTextureEnabled !== ss && (this._DiffuseTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(ss) {
        this._BaseWeightTextureEnabled !== ss && (this._BaseWeightTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(ss) {
        this._BaseDiffuseRoughnessTextureEnabled !== ss && (this._BaseDiffuseRoughnessTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(ss) {
        this._DetailTextureEnabled !== ss && (this._DetailTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(ss) {
        this._DecalMapEnabled !== ss && (this._DecalMapEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(ss) {
        this._AmbientTextureEnabled !== ss && (this._AmbientTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(ss) {
        this._OpacityTextureEnabled !== ss && (this._OpacityTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(ss) {
        this._ReflectionTextureEnabled !== ss && (this._ReflectionTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(ss) {
        this._EmissiveTextureEnabled !== ss && (this._EmissiveTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(ss) {
        this._SpecularTextureEnabled !== ss && (this._SpecularTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(ss) {
        this._BumpTextureEnabled !== ss && (this._BumpTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(ss) {
        this._LightmapTextureEnabled !== ss && (this._LightmapTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(ss) {
        this._RefractionTextureEnabled !== ss && (this._RefractionTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(ss) {
        this._ColorGradingTextureEnabled !== ss && (this._ColorGradingTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(ss) {
        this._FresnelEnabled !== ss && (this._FresnelEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(ss) {
        this._ClearCoatTextureEnabled !== ss && (this._ClearCoatTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(ss) {
        this._ClearCoatBumpTextureEnabled !== ss && (this._ClearCoatBumpTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(ss) {
        this._ClearCoatTintTextureEnabled !== ss && (this._ClearCoatTintTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(ss) {
        this._SheenTextureEnabled !== ss && (this._SheenTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(ss) {
        this._AnisotropicTextureEnabled !== ss && (this._AnisotropicTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(ss) {
        this._ThicknessTextureEnabled !== ss && (this._ThicknessTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(ss) {
        this._RefractionIntensityTextureEnabled !== ss && (this._RefractionIntensityTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(ss) {
        this._TranslucencyIntensityTextureEnabled !== ss && (this._TranslucencyIntensityTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(ss) {
        this._TranslucencyColorTextureEnabled !== ss && (this._TranslucencyColorTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(ss) {
        this._IridescenceTextureEnabled !== ss && (this._IridescenceTextureEnabled = ss, Ts.c.MarkAllMaterialsAsDirty(1))
      }
    }
    ws._DiffuseTextureEnabled = !0, ws._BaseWeightTextureEnabled = !0, ws._BaseDiffuseRoughnessTextureEnabled = !0, ws._DetailTextureEnabled = !0, ws._DecalMapEnabled = !0, ws._AmbientTextureEnabled = !0, ws._OpacityTextureEnabled = !0, ws._ReflectionTextureEnabled = !0, ws._EmissiveTextureEnabled = !0, ws._SpecularTextureEnabled = !0, ws._BumpTextureEnabled = !0, ws._LightmapTextureEnabled = !0, ws._RefractionTextureEnabled = !0, ws._ColorGradingTextureEnabled = !0, ws._FresnelEnabled = !0, ws._ClearCoatTextureEnabled = !0, ws._ClearCoatBumpTextureEnabled = !0, ws._ClearCoatTintTextureEnabled = !0, ws._SheenTextureEnabled = !0, ws._AnisotropicTextureEnabled = !0, ws._ThicknessTextureEnabled = !0, ws._RefractionIntensityTextureEnabled = !0, ws._TranslucencyIntensityTextureEnabled = !0, ws._TranslucencyColorTextureEnabled = !0, ws._IridescenceTextureEnabled = !0
  },
  42719: (ss, Qs, fs) => {
    fs.d(Qs, {
      A: () => Ns,
      B: () => ts,
      E: () => cs,
      I: () => Ls,
      K: () => ds,
      L: () => Bs,
      O: () => as,
      S: () => zs,
      U: () => qs,
      W: () => ps,
      Z: () => Is,
      bb: () => ns,
      c: () => us,
      e: () => Gs,
      eb: () => rs,
      h: () => Hs,
      ib: () => Ys,
      jb: () => gs,
      l: () => ys,
      mb: () => bs,
      ob: () => Ps,
      p: () => es,
      r: () => Zs,
      sb: () => Xs,
      t: () => Fs,
      v: () => As,
      vb: () => Rs,
      x: () => Ms,
      xb: () => Os
    });
    var Ts = fs(40759),
      ws = fs(39074),
      Ds = fs(42582),
      Ks = fs(42728),
      ls = fs(42733);

    function Fs(ss, Qs, fs) {
      if (!ss || ss.LOGARITHMICDEPTH || ss.indexOf && ss.indexOf("LOGARITHMICDEPTH") >= 0) {
        const ss = fs.activeCamera;
        1 === ss.mode && Ts.e.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), Qs.setFloat("logarithmicDepthConstant", 2 / (Math.log(ss.maxZ + 1) / Math.LN2))
      }
    }
    const vs = {
        r: 0,
        g: 0,
        b: 0
      },
      Us = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function Hs(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      fs && ss.fogEnabled && (!Qs || Qs.applyFog) && 0 !== ss.fogMode && (fs.setFloat4("vFogInfos", ss.fogMode, ss.fogStart, ss.fogEnd, ss.fogDensity), Ts ? (ss.fogColor.toLinearSpaceToRef(vs, ss.tO().useExactSrgbConversions), fs.setColor3("vFogColor", vs)) : fs.setColor3("vFogColor", ss.fogColor))
    }

    function as(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
      const Hs = ss.numMaxInfluencers || ss.numInfluencers;
      return Hs <= 0 ? 0 : (Qs.push("#define MORPHTARGETS"), ss.hasPositions && Qs.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), ss.hasNormals && Qs.push("#define MORPHTARGETTEXTURE_HASNORMALS"), ss.hasTangents && Qs.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), ss.hasUVs && Qs.push("#define MORPHTARGETTEXTURE_HASUVS"), ss.hasUV2s && Qs.push("#define MORPHTARGETTEXTURE_HASUV2S"), ss.hasColors && Qs.push("#define MORPHTARGETTEXTURE_HASCOLORS"), ss.supportsPositions && ws && Qs.push("#define MORPHTARGETS_POSITION"), ss.supportsNormals && Ds && Qs.push("#define MORPHTARGETS_NORMAL"), ss.supportsTangents && Ks && Qs.push("#define MORPHTARGETS_TANGENT"), ss.supportsUVs && ls && Qs.push("#define MORPHTARGETS_UV"), ss.supportsUV2s && Fs && Qs.push("#define MORPHTARGETS_UV2"), ss.supportsColors && vs && Qs.push("#define MORPHTARGETS_COLOR"), Qs.push("#define NUM_MORPH_INFLUENCERS " + Hs), ss.isUsingTextureForTargets && Qs.push("#define MORPHTARGETS_TEXTURE"), Us.NUM_MORPH_INFLUENCERS = Hs, Us.NORMAL = Ds, Us.TANGENT = Ks, Us.UV = ls, Us.UV2 = Fs, Us.COLOR = vs, Bs(fs, Ts, Us, ws), Hs)
    }

    function Bs(ss, Qs, fs) {
      let Ds = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Ks = fs.NUM_MORPH_INFLUENCERS;
      if (Ks > 0 && ws.c.LastCreatedEngine) {
        const ls = ws.c.LastCreatedEngine.getCaps().maxVertexAttribs,
          Fs = Qs.morphTargetManager;
        if (Fs?.isUsingTextureForTargets) return;
        const vs = Fs && Fs.supportsPositions && Ds,
          Us = Fs && Fs.supportsNormals && fs.NORMAL,
          Hs = Fs && Fs.supportsTangents && fs.TANGENT,
          as = Fs && Fs.supportsUVs && fs.UV1,
          Bs = Fs && Fs.supportsUV2s && fs.UV2,
          Os = Fs && Fs.supportsColors && fs.VERTEXCOLOR;
        for (let fs = 0; fs < Ks; fs++) vs && ss.push("position" + fs), Us && ss.push("normal" + fs), Hs && ss.push("tangent" + fs), as && ss.push("uv_" + fs), Bs && ss.push("uv2_" + fs), Os && ss.push("color" + fs), ss.length > ls && Ts.e.Error("Cannot add more vertex attributes for mesh " + Qs.name)
      }
    }

    function Os(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      ss.push("world0"), ss.push("world1"), ss.push("world2"), ss.push("world3"), Qs && (ss.push("previousWorld0"), ss.push("previousWorld1"), ss.push("previousWorld2"), ss.push("previousWorld3"))
    }

    function As(ss, Qs) {
      const fs = ss.morphTargetManager;
      ss && fs && Qs.setFloatArray("morphTargetInfluences", fs.influences)
    }

    function Ms(ss, Qs) {
      Qs.bindToEffect(ss, "Scene")
    }

    function ys(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Fs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        vs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Us = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Hs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        as = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (ss.texturesEnabled && ws && ls.d.ReflectionTextureEnabled) {
        if (fs.JQs("reflectionMatrix", ws.getReflectionTextureMatrix()), fs.updateFloat2("vReflectionInfos", ws.level * ss.iblIntensity, as), Fs && ws.boundingBoxSize) {
          const ss = ws;
          fs.updateVector3("vReflectionPosition", ss.boundingBoxPosition), fs.updateVector3("vReflectionSize", ss.boundingBoxSize)
        }
        if (Ds) {
          const ss = ws.getSize().width;
          fs.updateFloat2("vReflectionFilteringInfo", ss, Math.log2(ss))
        }
        if (Us && !Qs.USEIRRADIANCEMAP) {
          const ss = ws.sphericalPolynomial;
          if (Qs.USESPHERICALFROMREFLECTIONMAP && ss)
            if (Qs.SPHERICAL_HARMONICS) {
              const Qs = ss.preScaledHarmonics;
              fs.updateVector3("vSphericalL00", Qs.l00), fs.updateVector3("vSphericalL1_1", Qs.l1_1), fs.updateVector3("vSphericalL10", Qs.l10), fs.updateVector3("vSphericalL11", Qs.l11), fs.updateVector3("vSphericalL2_2", Qs.l2_2), fs.updateVector3("vSphericalL2_1", Qs.l2_1), fs.updateVector3("vSphericalL20", Qs.l20), fs.updateVector3("vSphericalL21", Qs.l21), fs.updateVector3("vSphericalL22", Qs.l22)
            } else fs.updateFloat3("vSphericalX", ss.x.x, ss.x.y, ss.x.z), fs.updateFloat3("vSphericalY", ss.y.x, ss.y.y, ss.y.z), fs.updateFloat3("vSphericalZ", ss.z.x, ss.z.y, ss.z.z), fs.updateFloat3("vSphericalXX_ZZ", ss.xx.x - ss.zz.x, ss.xx.y - ss.zz.y, ss.xx.z - ss.zz.z), fs.updateFloat3("vSphericalYY_ZZ", ss.yy.x - ss.zz.x, ss.yy.y - ss.zz.y, ss.yy.z - ss.zz.z), fs.updateFloat3("vSphericalZZ", ss.zz.x, ss.zz.y, ss.zz.z), fs.updateFloat3("vSphericalXY", ss.xy.x, ss.xy.y, ss.xy.z), fs.updateFloat3("vSphericalYZ", ss.yz.x, ss.yz.y, ss.yz.z), fs.updateFloat3("vSphericalZX", ss.zx.x, ss.zx.y, ss.zx.z)
        } else vs && Qs.USEIRRADIANCEMAP && Qs.USE_IRRADIANCE_DOMINANT_DIRECTION && ws.irradianceTexture && fs.updateVector3("vReflectionDominantDirection", ws.irradianceTexture._dominantDirection);
        Ks && fs.updateFloat3("vReflectionMicrosurfaceInfos", ws.getSize().width, ws.lodGenerationScale, ws.lodGenerationOffset)
      }
      Hs && fs.updateColor3("vReflectionColor", Ts)
    }

    function es(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Ts && ls.d.ReflectionTextureEnabled) {
        Qs.LODBASEDMICROSFURACE ? fs.setTexture("reflectionSampler", Ts) : (fs.setTexture("reflectionSampler", Ts._lodTextureMid || Ts), fs.setTexture("reflectionSamplerLow", Ts._lodTextureLow || Ts), fs.setTexture("reflectionSamplerHigh", Ts._lodTextureHigh || Ts)), Qs.USEIRRADIANCEMAP && fs.setTexture("irradianceSampler", Ts.irradianceTexture);
        const Ds = ss.iblCdfGenerator;
        ws && Ds && fs.setTexture("icdfSampler", Ds.getIcdfTexture())
      }
    }

    function ns(ss, Qs, fs) {
      Qs._needUVs = !0, Qs[fs] = !0, ss.optimizeUVAllocation && ss.getTextureMatrix().isIdentityAs3x2() ? (Qs[fs + "DIRECTUV"] = ss.coordinatesIndex + 1, Qs["MAINUV" + (ss.coordinatesIndex + 1)] = !0) : Qs[fs + "DIRECTUV"] = 0
    }

    function Ns(ss, Qs, fs) {
      const Ts = ss.getTextureMatrix();
      Qs.JQs(fs + "Matrix", Ts)
    }

    function cs(ss, Qs, fs) {
      fs.BAKED_VERTEX_ANIMATION_TEXTURE && fs.INSTANCES && ss.push("bakedVertexAnimationSettingsInstanced")
    }

    function Gs(ss, Qs, fs) {
      var Ts;
      if (Qs && ss && (ss.computeBonesUsingShaders && Qs._bonesComputationForcedToCPU && (ss.computeBonesUsingShaders = !1), ss.useBones && ss.computeBonesUsingShaders && ss.skeleton)) {
        const ws = ss.skeleton;
        if (ws.isUsingTextureForMatrices && Qs.getUniformIndex("boneTextureInfo") > -1) {
          const fs = ws.getTransformMatrixTexture(ss);
          Qs.setTexture("boneSampler", fs), Qs.setFloat2("boneTextureInfo", ws._textureWidth, ws._textureHeight)
        } else {
          const Ds = ws.getTransformMatrices(ss);
          Ds && (Qs.setMatrices("mBones", Ds), fs && ss.Rm().prePassRenderer && ss.Rm().prePassRenderer.getIndex(2) && (fs.previousBones[ss.uniqueId] || (fs.previousBones[ss.uniqueId] = Ds.slice()), Qs.setMatrices("mPreviousBones", fs.previousBones[ss.uniqueId]), Ts = Ds, fs.previousBones[ss.uniqueId].set(Ts)))
        }
      }
    }

    function Cs(ss, Qs, fs, Ts, ws) {
      let Ds = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      ss._bindLight(Qs, fs, Ts, ws, Ds)
    }
    const ks = 4,
      hs = new WeakMap;

    function Zs(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const Ds = Math.min(Qs.lightSources.length, ws);
      for (let Ks = 0; Ks < Ds; Ks++) {
        Cs(Qs.lightSources[Ks], Ks, ss, fs, "boolean" === typeof Ts ? Ts : Ts.SPECULARTERM, Qs.receiveShadows)
      }
    }

    function Ls(ss, Qs, fs, Ts) {
      fs.NUM_BONE_INFLUENCERS > 0 && (Ts.addCPUSkinningFallback(0, Qs), ss.push("matricesIndices"), ss.push("matricesWeights"), fs.NUM_BONE_INFLUENCERS > 4 && (ss.push("matricesIndicesExtra"), ss.push("matricesWeightsExtra")))
    }

    function ds(ss, Qs) {
      (Qs.INSTANCES || Qs.THIN_INSTANCES) && Os(ss, !!Qs.PREPASS_VELOCITY), Qs.INSTANCESCOLOR && ss.push("instanceColor")
    }

    function ts(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ws = 0;
      for (let Ds = 0; Ds < fs && ss["LIGHT" + Ds]; Ds++) Ds > 0 && (ws = Ts + Ds, Qs.addFallback(ws, "LIGHT" + Ds)), ss.SHADOWS || (ss["SHADOW" + Ds] && Qs.addFallback(Ts, "SHADOW" + Ds), ss["SHADOWPCF" + Ds] && Qs.addFallback(Ts, "SHADOWPCF" + Ds), ss["SHADOWPCSS" + Ds] && Qs.addFallback(Ts, "SHADOWPCSS" + Ds), ss["SHADOWPOISSON" + Ds] && Qs.addFallback(Ts, "SHADOWPOISSON" + Ds), ss["SHADOWESM" + Ds] && Qs.addFallback(Ts, "SHADOWESM" + Ds), ss["SHADOWCLOSEESM" + Ds] && Qs.addFallback(Ts, "SHADOWCLOSEESM" + Ds));
      return ws
    }

    function rs(ss, Qs, fs, Ts, ws, Ds, Ks) {
      let ls = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        vs = arguments.length > 9 ? arguments[9] : void 0,
        Us = arguments.length > 10 ? arguments[10] : void 0;
      if (Ks._areMiscDirty) {
        Ks.LOGARITHMICDEPTH = fs, Ks.POINTSIZE = Ts, Ks.FOG = ws && function(ss, Qs) {
          return Qs.fogEnabled && ss.applyFog && 0 !== Qs.fogMode
        }(ss, Qs), Ks.NONUNIFORMSCALING = ss.nonUniformScaling, Ks.ALPHATEST = Ds, Ks.DECAL_AFTER_DETAIL = ls, Ks.USE_VERTEX_PULLING = Fs, Ks.RIGHT_HANDED = Qs.useRightHandedSystem;
        const Hs = Fs ? vs?.geometry?.getIndexBuffer() : null,
          as = !!vs && vs.isUnIndexed;
        Ks.VERTEX_PULLING_USE_INDEX_BUFFER = !!Hs && !as, Ks.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!Hs || as) && Hs.is32Bits, Ks.VERTEXOUTPUT_INVARIANT = !!Us
      }
    }

    function us(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!ss.lightsEnabled || Ts) return !0;
      const ws = Qs.lightSources,
        Ds = Math.min(ws.length, fs);
      for (let Ks = 0; Ks < Ds; Ks++)
        if (!ws[Ks].areLightTexturesReady()) return !1;
      return !0
    }

    function Is(ss, Qs, fs, ws) {
      let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        Ks = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!fs._areLightsDirty) return fs._needNormals;
      const ls = Ds;
      Ds = function(ss, Qs) {
        const fs = ss.tO().getCaps().maxUniformBuffersPerShaderStage;
        if (null == fs) return Qs;
        const Ts = Math.max(fs - ks, 1);
        return Math.min(Qs, Ts)
      }(ss, Ds);
      let Fs = 0;
      const vs = {
        needNormals: fs._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (ss.lightsEnabled && !Ks) {
        Qs.lightSources.length > Ds && Ds < ls && function(ss, Qs, fs, ws) {
          let Ds = hs.get(ss);
          Ds || (Ds = new Set, hs.set(ss, Ds)), Ds.has(ws) || (Ds.add(ws), Ts.e.Warn(`maxSimultaneousLights is ${Qs} but this engine supports at most ${fs} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${ws} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${ws+ks} uniform buffers, over the device limit of ${ss.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${fs}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${fs} or less to silence this warning.`))
        }(ss.tO(), ls, Ds, Math.min(Qs.lightSources.length, ls));
        for (const Ts of Qs.lightSources)
          if (xs(ss, Qs, Ts, Fs, fs, ws, vs), Fs++, Fs === Ds) break
      }
      fs.SPECULARTERM = vs.specularEnabled, fs.SHADOWS = vs.shadowEnabled;
      const Us = Math.max(Ds, fs.MAXLIGHTCOUNT || 0);
      for (let Ts = Fs; Ts < Us; Ts++) void 0 !== fs["LIGHT" + Ts] && (fs["LIGHT" + Ts] = !1, fs["HEMILIGHT" + Ts] = !1, fs["POINTLIGHT" + Ts] = !1, fs["DIRLIGHT" + Ts] = !1, fs["SPOTLIGHT" + Ts] = !1, fs["AREALIGHT" + Ts] = !1, fs["CLUSTLIGHT" + Ts] = !1, fs["SHADOW" + Ts] = !1, fs["SHADOWCSM" + Ts] = !1, fs["SHADOWCSMDEBUG" + Ts] = !1, fs["SHADOWCSMNUM_CASCADES" + Ts] = !1, fs["SHADOWCSMUSESHADOWMAXZ" + Ts] = !1, fs["SHADOWCSMNOBLEND" + Ts] = !1, fs["SHADOWCSM_RIGHTHANDED" + Ts] = !1, fs["SHADOWPCF" + Ts] = !1, fs["SHADOWPCSS" + Ts] = !1, fs["SHADOWPOISSON" + Ts] = !1, fs["SHADOWESM" + Ts] = !1, fs["SHADOWCLOSEESM" + Ts] = !1, fs["SHADOWCUBE" + Ts] = !1, fs["SHADOWLOWQUALITY" + Ts] = !1, fs["SHADOWMEDIUMQUALITY" + Ts] = !1);
      fs.LIGHTCOUNT = Fs, fs.MAXLIGHTCOUNT = Ds;
      const Hs = ss.tO().getCaps();
      return void 0 === fs.SHADOWFLOAT && (vs.needRebuild = !0), fs.SHADOWFLOAT = vs.shadowEnabled && (Hs.textureFloatRender && Hs.textureFloatLinearFiltering || Hs.textureHalfFloatRender && Hs.textureHalfFloatLinearFiltering), fs.LIGHTMAPEXCLUDED = vs.lightmapMode, vs.needRebuild && fs.rebuild(), vs.needNormals
    }

    function ps(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (Qs && ls.d.ReflectionTextureEnabled) {
        if (!Qs.isReadyOrNotBlocking()) return !1;
        fs._needNormals = !0, fs.REFLECTION = !0, fs.GAMMAREFLECTION = Qs.gammaSpace, fs.RGBDREFLECTION = Qs.isRGBD, fs.LODINREFLECTIONALPHA = Qs.lodLevelInAlpha, fs.LINEARSPECULARREFLECTION = Qs.linearSpecularLOD, fs.USEIRRADIANCEMAP = !1, fs.LODBASEDMICROSFURACE = ss.tO().getCaps().textureLOD;
        const Ks = ss.tO();
        switch (Ts && ws > 0 ? (fs.NUM_SAMPLES = "" + ws, Ks._features.needTypeSuffixInShaderConstants && (fs.NUM_SAMPLES = fs.NUM_SAMPLES + "u"), fs.REALTIME_FILTERING = !0, ss.iblCdfGenerator && (fs.IBL_CDF_FILTERING = !0)) : fs.REALTIME_FILTERING = !1, fs.INVERTCUBICMAP = 6 === Qs.coordinatesMode, fs.REFLECTIONMAP_3D = Qs.isCube, fs.REFLECTIONMAP_OPPOSITEZ = fs.REFLECTIONMAP_3D && ss.useRightHandedSystem ? !Qs.invertZ : Qs.invertZ, fs.REFLECTIONMAP_CUBIC = !1, fs.REFLECTIONMAP_EXPLICIT = !1, fs.REFLECTIONMAP_PLANAR = !1, fs.REFLECTIONMAP_PROJECTION = !1, fs.REFLECTIONMAP_SKYBOX = !1, fs.REFLECTIONMAP_SPHERICAL = !1, fs.REFLECTIONMAP_EQUIRECTANGULAR = !1, fs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, fs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Qs.coordinatesMode) {
          case 0:
            fs.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            fs.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            fs.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            fs.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            fs.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            fs.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            fs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            fs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            fs.REFLECTIONMAP_CUBIC = !0, fs.USE_LOCAL_REFLECTIONMAP_CUBIC = !!Qs.boundingBoxSize
        }
        5 !== Qs.coordinatesMode && (Qs.irradianceTexture ? (fs.USEIRRADIANCEMAP = !0, fs.USESPHERICALFROMREFLECTIONMAP = !1, fs.USESPHERICALINVERTEX = !1, Qs.irradianceTexture._dominantDirection ? fs.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : fs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : Qs.isCube && (fs.USESPHERICALFROMREFLECTIONMAP = !0, fs.USEIRRADIANCEMAP = !1, fs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, fs.USESPHERICALINVERTEX = Ds))
      } else fs.REFLECTION = !1, fs.REFLECTIONMAP_3D = !1, fs.REFLECTIONMAP_SPHERICAL = !1, fs.REFLECTIONMAP_PLANAR = !1, fs.REFLECTIONMAP_CUBIC = !1, fs.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, fs.REFLECTIONMAP_PROJECTION = !1, fs.REFLECTIONMAP_SKYBOX = !1, fs.REFLECTIONMAP_EXPLICIT = !1, fs.REFLECTIONMAP_EQUIRECTANGULAR = !1, fs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, fs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, fs.INVERTCUBICMAP = !1, fs.USESPHERICALFROMREFLECTIONMAP = !1, fs.USEIRRADIANCEMAP = !1, fs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, fs.USESPHERICALINVERTEX = !1, fs.REFLECTIONMAP_OPPOSITEZ = !1, fs.LODINREFLECTIONALPHA = !1, fs.GAMMAREFLECTION = !1, fs.RGBDREFLECTION = !1, fs.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function xs(ss, Qs, fs, Ts, ws, Ks, ls) {
      switch (ls.needNormals = !0, void 0 === ws["LIGHT" + Ts] && (ls.needRebuild = !0), ws["LIGHT" + Ts] = !0, ws["SPOTLIGHT" + Ts] = !1, ws["HEMILIGHT" + Ts] = !1, ws["POINTLIGHT" + Ts] = !1, ws["DIRLIGHT" + Ts] = !1, ws["AREALIGHT" + Ts] = !1, ws["CLUSTLIGHT" + Ts] = !1, fs.prepareLightSpecificDefines(ws, Ts), ws["LIGHT_FALLOFF_PHYSICAL" + Ts] = !1, ws["LIGHT_FALLOFF_GLTF" + Ts] = !1, ws["LIGHT_FALLOFF_STANDARD" + Ts] = !1, fs.falloffType) {
        case Ds.b.FALLOFF_GLTF:
          ws["LIGHT_FALLOFF_GLTF" + Ts] = !0;
          break;
        case Ds.b.FALLOFF_PHYSICAL:
          ws["LIGHT_FALLOFF_PHYSICAL" + Ts] = !0;
          break;
        case Ds.b.FALLOFF_STANDARD:
          ws["LIGHT_FALLOFF_STANDARD" + Ts] = !0
      }
      if (Ks && !fs.specular.equalsFloats(0, 0, 0) && (ls.specularEnabled = !0), ws["SHADOW" + Ts] = !1, ws["SHADOWCSM" + Ts] = !1, ws["SHADOWCSMDEBUG" + Ts] = !1, ws["SHADOWCSMNUM_CASCADES" + Ts] = !1, ws["SHADOWCSMUSESHADOWMAXZ" + Ts] = !1, ws["SHADOWCSMNOBLEND" + Ts] = !1, ws["SHADOWCSM_RIGHTHANDED" + Ts] = !1, ws["SHADOWPCF" + Ts] = !1, ws["SHADOWPCSS" + Ts] = !1, ws["SHADOWPOISSON" + Ts] = !1, ws["SHADOWESM" + Ts] = !1, ws["SHADOWCLOSEESM" + Ts] = !1, ws["SHADOWCUBE" + Ts] = !1, ws["SHADOWLOWQUALITY" + Ts] = !1, ws["SHADOWMEDIUMQUALITY" + Ts] = !1, Qs && Qs.receiveShadows && ss.shadowsEnabled && fs.shadowEnabled) {
        const Qs = fs.getShadowGenerator(ss.activeCamera) ?? fs.getShadowGenerator();
        if (Qs) {
          const ss = Qs.getShadowMap();
          ss && ss.renderList && ss.renderList.length > 0 && (ls.shadowEnabled = !0, Qs.prepareDefines(ws, Ts))
        }
      }
      fs.lightmapMode != Ds.b.LIGHTMAP_DEFAULT ? (ls.lightmapMode = !0, ws["LIGHTMAPEXCLUDED" + Ts] = !0, ws["LIGHTMAPNOSPECULAR" + Ts] = fs.lightmapMode == Ds.b.LIGHTMAP_SHADOWSONLY) : (ws["LIGHTMAPEXCLUDED" + Ts] = !1, ws["LIGHTMAPNOSPECULAR" + Ts] = !1)
    }

    function qs(ss, Qs, fs, Ts, ws) {
      let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        ls = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Fs = function(ss, Qs) {
          let fs = !1;
          if (ss.activeCamera) {
            const Ts = Qs.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              ws = Qs.CAMERA_PERSPECTIVE ? 1 : 0,
              Ds = 1 === ss.activeCamera.mode ? 1 : 0,
              Ks = 0 === ss.activeCamera.mode ? 1 : 0;
            (Ts ^ Ds || ws ^ Ks) && (Qs.CAMERA_ORTHOGRAPHIC = 1 === Ds, Qs.CAMERA_PERSPECTIVE = 1 === Ks, fs = !0)
          }
          return fs
        }(ss, Ts);
      !1 !== Ds && (Fs = (0, Ks.f)(fs, ss, Ts)), Ts.DEPTHPREPASS !== !Qs.getColorWrite() && (Ts.DEPTHPREPASS = !Ts.DEPTHPREPASS, Fs = !0), Ts.INSTANCES !== ws && (Ts.INSTANCES = ws, Fs = !0), Ts.THIN_INSTANCES !== ls && (Ts.THIN_INSTANCES = ls, Fs = !0), Fs && Ts.markAsUnprocessed()
    }
    const ms = 40,
      is = 64,
      Vs = new WeakMap,
      Es = new WeakSet;

    function zs(ss, Qs, fs, ws) {
      let Ds = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ks = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        ls = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!Qs._areAttributesDirty && Qs._needNormals === Qs._normals && Qs._needUVs === Qs._uvs) return !1;
      Qs._normals = Qs._needNormals, Qs._uvs = Qs._needUVs, Qs.NORMAL = Qs._needNormals && ss.isVerticesDataPresent("normal"), Qs._needNormals && ss.isVerticesDataPresent("tangent") && (Qs.TANGENT = !0);
      for (let Ts = 1; Ts <= 6; ++Ts) Qs["UV" + Ts] = !!Qs._needUVs && ss.isVerticesDataPresent(`uv${1===Ts?"":Ts}`);
      if (fs) {
        const fs = ss.useVertexColors && ss.isVerticesDataPresent("color");
        Qs.VERTEXCOLOR = fs, Qs.VERTEXALPHA = ss.hasVertexAlpha && fs && Ks
      }
      return ss.isVerticesDataPresent("instanceColor") && (ss.EFs || ss.hasThinInstances) && (Qs.INSTANCESCOLOR = !0), ws && function(ss, Qs) {
        if (ss.useBones && ss.computeBonesUsingShaders && ss.skeleton) {
          Qs.NUM_BONE_INFLUENCERS = ss.numBoneInfluencers;
          const fs = void 0 !== Qs.BONETEXTURE;
          if (ss.skeleton.isUsingTextureForMatrices && fs) Qs.BONETEXTURE = !0;
          else {
            Qs.BonesPerMesh = ss.skeleton.bones.length + 1, Qs.BONETEXTURE = !fs && void 0;
            const ws = ss.Rm(),
              Ds = ws.prePassRenderer;
            if (Ds && Ds.enabled) {
              const fs = -1 === Ds.excludedSkinnedMesh.indexOf(ss);
              Qs.BONES_VELOCITY_ENABLED = fs
            }
            const Ks = !0 === Qs.MULTIVIEW,
              ls = 2 * Qs.BonesPerMesh + (Ks ? 1 : 0);
            if (Vs.get(ss.skeleton) !== ls) {
              Vs.set(ss.skeleton, ls);
              const fs = ws.tO().getCaps().maxVertexUniformVectors;
              if (fs && !Es.has(ss.skeleton)) {
                const ws = 4 * Qs.BonesPerMesh,
                  Ds = Ks ? is : ms,
                  ls = Math.max(fs - Ds, 0);
                (ws > ls || Ks && 3 * ws > fs) && (Es.add(ss.skeleton), Ts.e.Warn(`Skeleton "${ss.skeleton.name}": ${ss.skeleton.bones.length} bones stored as vertex uniforms use ${ws} of ~${ls} usable uniform vectors${Ks?" (multiview)":""} on a device reporting ${fs}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else Qs.NUM_BONE_INFLUENCERS = 0, Qs.BonesPerMesh = 0, void 0 !== Qs.BONETEXTURE && (Qs.BONETEXTURE = !1)
      }(ss, Qs), Ds && function(ss, Qs) {
        const fs = ss.morphTargetManager;
        fs ? (Qs.MORPHTARGETS_UV = fs.supportsUVs && Qs.UV1, Qs.MORPHTARGETS_UV2 = fs.supportsUV2s && Qs.UV2, Qs.MORPHTARGETS_TANGENT = fs.supportsTangents && Qs.TANGENT, Qs.MORPHTARGETS_NORMAL = fs.supportsNormals && Qs.NORMAL, Qs.MORPHTARGETS_POSITION = fs.supportsPositions, Qs.MORPHTARGETS_COLOR = fs.supportsColors, Qs.MORPHTARGETTEXTURE_HASUVS = fs.hasUVs, Qs.MORPHTARGETTEXTURE_HASUV2S = fs.hasUV2s, Qs.MORPHTARGETTEXTURE_HASTANGENTS = fs.hasTangents, Qs.MORPHTARGETTEXTURE_HASNORMALS = fs.hasNormals, Qs.MORPHTARGETTEXTURE_HASPOSITIONS = fs.hasPositions, Qs.MORPHTARGETTEXTURE_HASCOLORS = fs.hasColors, Qs.NUM_MORPH_INFLUENCERS = fs.numMaxInfluencers || fs.numInfluencers, Qs.MORPHTARGETS = Qs.NUM_MORPH_INFLUENCERS > 0, Qs.MORPHTARGETS_TEXTURE = fs.isUsingTextureForTargets) : (Qs.MORPHTARGETS_UV = !1, Qs.MORPHTARGETS_UV2 = !1, Qs.MORPHTARGETS_TANGENT = !1, Qs.MORPHTARGETS_NORMAL = !1, Qs.MORPHTARGETS_POSITION = !1, Qs.MORPHTARGETS_COLOR = !1, Qs.MORPHTARGETTEXTURE_HASUVS = !1, Qs.MORPHTARGETTEXTURE_HASUV2S = !1, Qs.MORPHTARGETTEXTURE_HASTANGENTS = !1, Qs.MORPHTARGETTEXTURE_HASNORMALS = !1, Qs.MORPHTARGETTEXTURE_HASPOSITIONS = !1, Qs.MORPHTARGETTEXTURE_HAS_COLORS = !1, Qs.MORPHTARGETS = !1, Qs.NUM_MORPH_INFLUENCERS = 0)
      }(ss, Qs), ls && function(ss, Qs) {
        const fs = ss.bakedVertexAnimationManager;
        Qs.BAKED_VERTEX_ANIMATION_TEXTURE = !(!fs || !fs.isEnabled)
      }(ss, Qs), !0
    }

    function Ys(ss, Qs) {
      if (ss.activeCamera) {
        const fs = Qs.MULTIVIEW;
        Qs.MULTIVIEW = null !== ss.activeCamera.outputRenderTarget && ss.activeCamera.outputRenderTarget.getViewCount() > 1, Qs.MULTIVIEW != fs && Qs.markAsUnprocessed()
      }
    }

    function gs(ss, Qs, fs) {
      const Ts = Qs.ORDER_INDEPENDENT_TRANSPARENCY,
        ws = Qs.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      Qs.ORDER_INDEPENDENT_TRANSPARENCY = ss.useOrderIndependentTransparency && fs, Qs.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ss.tO().getCaps().textureFloatLinearFiltering, Ts === Qs.ORDER_INDEPENDENT_TRANSPARENCY && ws === Qs.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Qs.markAsUnprocessed()
    }

    function bs(ss, Qs, fs) {
      const Ts = Qs.PREPASS;
      if (!Qs._arePrePassDirty) return;
      const ws = [{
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
      if (ss.prePassRenderer && ss.prePassRenderer.enabled && fs) {
        Qs.PREPASS = !0, Qs.SCENE_MRT_COUNT = ss.prePassRenderer.mrtCount, Qs.PREPASS_NORMAL_WORLDSPACE = ss.prePassRenderer.generateNormalsInWorldSpace, Qs.PREPASS_COLOR = !0, Qs.PREPASS_COLOR_INDEX = 0;
        for (let fs = 0; fs < ws.length; fs++) {
          const Ts = ss.prePassRenderer.getIndex(ws[fs].type); - 1 !== Ts ? (Qs[ws[fs].define] = !0, Qs[ws[fs].index] = Ts) : Qs[ws[fs].define] = !1
        }
      } else {
        Qs.PREPASS = !1;
        for (let ss = 0; ss < ws.length; ss++) Qs[ws[ss].define] = !1
      }
      Qs.PREPASS != Ts && (Qs.markAsUnprocessed(), Qs.markAsImageProcessingDirty())
    }

    function Ws(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ls = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        vs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      ws && ws.push("Light" + ss), Ds || (Qs.push("vLightData" + ss, "vLightDiffuse" + ss, "vLightSpecular" + ss, "vLightDirection" + ss, "vLightWidth" + ss, "vLightHeight" + ss, "vLightFalloff" + ss, "vLightGround" + ss, "vSliceData" + ss, "vSliceRanges" + ss, "lightMatrix" + ss, "shadowsInfo" + ss, "depthValues" + ss), fs.push("shadowTexture" + ss), fs.push("depthTexture" + ss), Qs.push("viewFrustumZ" + ss, "cascadeBlendFactor" + ss, "lightSizeUVCorrection" + ss, "depthCorrection" + ss, "penumbraDarkness" + ss, "frustumLengths" + ss), Ts && (fs.push("projectionLightTexture" + ss), Qs.push("textureProjectionMatrix" + ss)), Ks && fs.push("iesLightTexture" + ss), Fs && fs.push("rectAreaLightEmissionTexture" + ss), ls && (fs.push("lightDataTexture" + ss), vs || fs.push("tileMaskTexture" + ss)))
    }

    function Xs(ss, Qs, fs) {
      const Ts = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      fs && Ts.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), ss.push(...Ts);
      Qs.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function Rs(ss, Qs, fs) {
      let Ts, ws, Ds = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        Ks = null;
      if (ss.uniformsNames) {
        const ls = ss;
        Ts = ls.uniformsNames, ws = ls.uniformBuffersNames, Qs = ls.samplers, fs = ls.defines, Ds = ls.maxSimultaneousLights || 0, Ks = ls.shaderLanguage ?? null
      } else Ts = ss, Qs || (Qs = []);
      for (let ls = 0; ls < Ds && fs["LIGHT" + ls]; ls++) Ws(ls, Ts, Qs, fs["PROJECTEDLIGHTTEXTURE" + ls], ws, !1, fs["IESLIGHTTEXTURE" + ls], fs["CLUSTLIGHT" + ls], fs["RECTAREALIGHTEMISSIONTEXTURE" + ls], 1 === Ks);
      fs.NUM_MORPH_INFLUENCERS && (Ts.push("morphTargetInfluences"), Ts.push("morphTargetCount")), fs.BAKED_VERTEX_ANIMATION_TEXTURE && (Ts.push("bakedVertexAnimationSettings"), Ts.push("bakedVertexAnimationTextureSizeInverted"), Ts.push("bakedVertexAnimationTime"), Qs.push("bakedVertexAnimationTexture"))
    }

    function Ps(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      ss.addUniform("vReflectionInfos", 2), ss.addUniform("reflectionMatrix", 16), Qs && ss.addUniform("vReflectionMicrosurfaceInfos", 3), fs && (ss.addUniform("vReflectionPosition", 3), ss.addUniform("vReflectionSize", 3)), Ts && (ss.addUniform("vReflectionFilteringInfo", 2), ss.addUniform("vReflectionDominantDirection", 3)), Ds && ss.addUniform("vReflectionColor", 3), ws && (ss.addUniform("vSphericalL00", 3), ss.addUniform("vSphericalL1_1", 3), ss.addUniform("vSphericalL10", 3), ss.addUniform("vSphericalL11", 3), ss.addUniform("vSphericalL2_2", 3), ss.addUniform("vSphericalL2_1", 3), ss.addUniform("vSphericalL20", 3), ss.addUniform("vSphericalL21", 3), ss.addUniform("vSphericalL22", 3), ss.addUniform("vSphericalX", 3), ss.addUniform("vSphericalY", 3), ss.addUniform("vSphericalZ", 3), ss.addUniform("vSphericalXX_ZZ", 3), ss.addUniform("vSphericalYY_ZZ", 3), ss.addUniform("vSphericalZZ", 3), ss.addUniform("vSphericalXY", 3), ss.addUniform("vSphericalYZ", 3), ss.addUniform("vSphericalZX", 3))
    }
  },
  42740: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds
    });
    var Ts = fs(39049),
      ws = fs(42676);
    class Ds extends ws.c {
      constructor(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(ss, Qs, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new Ts.c, this._storeEffectOnSubMeshes = fs
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(ss, Qs) {
        return !!ss && (!this._storeEffectOnSubMeshes || (!ss.Zk || 0 === ss.Zk.length || this.isReadyForSubMesh(ss, ss.Zk[0], Qs)))
      }
      _isReadyForSubMesh(ss) {
        const Qs = ss.materialDefines;
        return !(this.checkReadyOnEveryCall || !ss.effect || !Qs || Qs._renderId !== this.Rm().getRenderId())
      }
      bindOnlyWorldMatrix(ss) {
        this._activeEffect.setMatrix("world", ss)
      }
      bindOnlyNormalMatrix(ss) {
        this._activeEffect.setMatrix("normalMatrix", ss)
      }
      bind(ss, Qs) {
        Qs && this.bindForSubMesh(ss, Qs, Qs.Zk[0])
      }
      _afterBind(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(ss, Qs, fs), this.Rm()._cachedEffect = Qs, fs ? fs._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return fs._drawWrapper._forceRebindOnNextCall || ss.isCachedMaterialInvalid(this, Qs, Ts)
      }
      dispose(ss, Qs, fs) {
        this._activeEffect = void 0, super.dispose(ss, Qs, fs)
      }
    }
  },
  42761: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      c: () => ws
    });
    const Ts = new WeakMap;

    function ws(ss) {
      const Qs = ss.getVertexBuffers();
      if (!Qs) return null;
      let fs = Ts.get(ss);
      if (fs) {
        let ss = !1;
        for (const Ts in Qs)
          if (!fs.has(Ts)) {
            ss = !0;
            break
          } if (!ss) return fs
      } else fs = new Map, Ts.set(ss, fs);
      for (const Ts in Qs) {
        const ss = Qs[Ts];
        if (ss) {
          const Qs = ss.byteOffset,
            ws = ss.byteStride,
            Ds = ss.type,
            Ks = ss.normalized;
          fs.set(Ts, {
            offset: Qs,
            stride: ws,
            type: Ds,
            normalized: Ks
          })
        }
      }
      return fs
    }

    function Ds(ss, Qs) {
      Qs.forEach(((Qs, fs) => {
        const Ts = `vp_${fs}_info`;
        ss.setFloat4(Ts, Qs.offset, Qs.stride, Qs.type, Qs.normalized ? 1 : 0)
      }))
    }
  },
  42707: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      g: () => Fs
    });
    var Ts = fs(42400),
      ws = fs(39049),
      Ds = fs(42406);
    let Ks = (() => {
      var ss;
      let Qs, fs, ws = [];
      return ss = class {
        static extractMinAndMaxIndexed(ss, Qs, fs, Ts, ws, Ds) {
          for (let Ks = fs; Ks < fs + Ts; Ks++) {
            const fs = 3 * Qs[Ks],
              Ts = ss[fs],
              ls = ss[fs + 1],
              Fs = ss[fs + 2];
            ws.minimizeInPlaceFromFloats(Ts, ls, Fs), Ds.maximizeInPlaceFromFloats(Ts, ls, Fs)
          }
        }
        static extractMinAndMax(ss, Qs, fs, Ts, ws, Ds) {
          for (let Ks = Qs, ls = Qs * Ts; Ks < Qs + fs; Ks++, ls += Ts) {
            const Qs = ss[ls],
              fs = ss[ls + 1],
              Ts = ss[ls + 2];
            ws.minimizeInPlaceFromFloats(Qs, fs, Ts), Ds.maximizeInPlaceFromFloats(Qs, fs, Ts)
          }
        }
      }, (() => {
        const Ks = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [Ds.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], fs = [Ds.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Ts.i)(ss, null, Qs, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: ss => "extractMinAndMaxIndexed" in ss,
            get: ss => ss.extractMinAndMaxIndexed
          },
          metadata: Ks
        }, null, ws), (0, Ts.i)(ss, null, fs, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: ss => "extractMinAndMax" in ss,
            get: ss => ss.extractMinAndMax
          },
          metadata: Ks
        }, null, ws), Ks && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ks
        }), (0, Ts.l)(ss, ws)
      })(), ss
    })();

    function ls(ss, Qs, fs, Ts) {
      let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const ls = new ws.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        Fs = new ws.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Ks.extractMinAndMaxIndexed(ss, Qs, fs, Ts, ls, Fs), Ds && (ls.x -= ls.x * Ds.x + Ds.y, ls.y -= ls.y * Ds.x + Ds.y, ls.z -= ls.z * Ds.x + Ds.y, Fs.x += Fs.x * Ds.x + Ds.y, Fs.y += Fs.y * Ds.x + Ds.y, Fs.z += Fs.z * Ds.x + Ds.y), {
        minimum: ls,
        maximum: Fs
      }
    }

    function Fs(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Ds = arguments.length > 4 ? arguments[4] : void 0;
      const ls = new ws.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        Fs = new ws.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Ds || (Ds = 3), Ks.extractMinAndMax(ss, Qs, fs, Ds, ls, Fs), Ts && (ls.x -= ls.x * Ts.x + Ts.y, ls.y -= ls.y * Ts.x + Ts.y, ls.z -= ls.z * Ts.x + Ts.y, Fs.x += Fs.x * Ts.x + Ts.y, Fs.y += Fs.y * Ts.x + Ts.y, Fs.z += Fs.z * Ts.x + Ts.y), {
        minimum: ls,
        maximum: Fs
      }
    }
  },
  42679: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Us
    });
    var Ts, ws = fs(42534),
      Ds = fs(42683),
      Ks = fs(42691),
      ls = fs(42707),
      Fs = fs(42714),
      vs = fs(42282);
    class Us {
      get materialDefines() {
        const ss = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof ss ? null : ss
      }
      set materialDefines(ss) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = ss
      }
      _getDrawWrapper(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss = ss ?? this._engine.currentRenderPassId;
        let fs = this._drawWrappers[ss];
        return !fs && Qs && (this._drawWrappers[ss] = fs = new Fs.d(this._mesh.Rm().tO())), fs
      }
      _removeDrawWrapper(ss) {
        let Qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[ss]?.dispose(Qs), this._drawWrappers[ss] = void 0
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
      _setMainDrawWrapperOverride(ss) {
        this._mainDrawWrapperOverride = ss
      }
      setEffect(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ws = this._drawWrapper;
        ws.setEffect(ss, Qs, Ts), void 0 !== fs && (ws.materialContext = fs), ss || (ws.defines = null, ws.materialContext = void 0)
      }
      resetDrawCache(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== ss) return void this._removeDrawWrapper(ss, !0, Qs);
          for (const ss of this._drawWrappers) ss?.dispose(Qs)
        }
        this._drawWrappers = []
      }
      static AddToMesh(ss, Qs, fs, Ts, ws, Ds, Ks) {
        return new Us(ss, Qs, fs, Ts, ws, Ds, Ks, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(ss, Qs, fs, Ts, ws, Ds, Ks) {
        let ls = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Fs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = ss, this.verticesStart = Qs, this.verticesCount = fs, this.indexStart = Ts, this.indexCount = ws, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = Ds, this._renderingMesh = Ks || Ds, Fs && Ds.Zk.push(this), this._engine = this._mesh.Rm().tO(), this.resetDrawCache(), this._trianglePlanes = [], this._id = Ds.Zk.length - 1, ls && (this.refreshBoundingInfo(), Ds.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      XV() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.XV() : this._boundingInfo
      }
      setBoundingInfo(ss) {
        return this._boundingInfo = ss, this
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
        const ss = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return ss || this._renderingMesh
      }
      pO() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Qs = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!Qs) return ss && this._mesh.Rm()._hasDefaultMaterial ? this._mesh.Rm().defaultMaterial : null;
        if (this._isMultiMaterial(Qs)) {
          const ss = Qs.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== ss && (this._currentMaterial = ss, this.resetDrawCache()), ss
        }
        return Qs
      }
      _isMultiMaterial(ss) {
        return void 0 !== ss.getSubMaterial
      }
      refreshBoundingInfo() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (ss || (ss = this._renderingMesh.getVerticesData(ws.n.PositionKind)), !ss) return this._boundingInfo = this._mesh.XV(), this;
        const Qs = this._renderingMesh.BDs();
        let fs;
        if (0 === this.indexStart && this.indexCount === Qs.length) {
          const ss = this._renderingMesh.XV();
          fs = {
            minimum: ss.minimum.clone(),
            maximum: ss.maximum.clone()
          }
        } else fs = (0, ls.c)(ss, Qs, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(fs.minimum, fs.maximum) : this._boundingInfo = new Ks.b(fs.minimum, fs.maximum), this
      }
      _checkCollision(ss) {
        return this.XV()._checkCollision(ss)
      }
      updateBoundingInfo(ss) {
        let Qs = this.XV();
        return Qs || (this.refreshBoundingInfo(), Qs = this.XV()), Qs && Qs.update(ss), this
      }
      isInFrustum(ss) {
        const Qs = this.XV();
        return !!Qs && Qs.isInFrustum(ss, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(ss) {
        const Qs = this.XV();
        return !!Qs && Qs.isCompletelyInFrustum(ss)
      }
      render(ss) {
        return this._renderingMesh.render(this, ss, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(ss, Qs) {
        if (!this._linesIndexBuffer) {
          const fs = 6 * Math.floor(this.indexCount / 3),
            Ts = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(fs) : new Uint16Array(fs);
          let ws = 0;
          if (0 === ss.length)
            for (let ss = this.indexStart; ss < this.indexStart + this.indexCount; ss += 3) Ts[ws++] = ss, Ts[ws++] = ss + 1, Ts[ws++] = ss + 1, Ts[ws++] = ss + 2, Ts[ws++] = ss + 2, Ts[ws++] = ss;
          else
            for (let Qs = this.indexStart; Qs < this.indexStart + this.indexCount; Qs += 3) Ts[ws++] = ss[Qs], Ts[ws++] = ss[Qs + 1], Ts[ws++] = ss[Qs + 1], Ts[ws++] = ss[Qs + 2], Ts[ws++] = ss[Qs + 2], Ts[ws++] = ss[Qs];
          this._linesIndexBuffer = Qs.createIndexBuffer(Ts), this._linesIndexCount = Ts.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(ss) {
        const Qs = this.XV();
        return !!Qs && ss.intersectsBox(Qs.boundingBox)
      }
      intersects(ss, Qs, fs, Ts, ws) {
        const Ds = this.pO();
        if (!Ds) return null;
        let Ks = 3,
          ls = !1;
        switch (Ds.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            Ks = 1, ls = !0
        }
        return 4 === Ds.fillMode ? fs.length ? this._intersectLines(ss, Qs, fs, this._mesh.intersectionThreshold, Ts) : this._intersectUnIndexedLines(ss, Qs, fs, this._mesh.intersectionThreshold, Ts) : !fs.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(ss, Qs, fs, Ts, ws) : this._intersectTriangles(ss, Qs, fs, Ks, ls, Ts, ws)
      }
      _intersectLines(ss, Qs, fs, Ts, ws) {
        let Ks = null;
        for (let ls = this.indexStart; ls < this.indexStart + this.indexCount; ls += 2) {
          const Fs = Qs[fs[ls]],
            vs = Qs[fs[ls + 1]],
            Us = ss.intersectionSegment(Fs, vs, Ts);
          if (!(Us < 0) && ((ws || !Ks || Us < Ks.distance) && (Ks = new Ds.c(null, null, Us), Ks.faceId = ls / 2, ws))) break
        }
        return Ks
      }
      _intersectUnIndexedLines(ss, Qs, fs, Ts, ws) {
        let Ks = null;
        for (let ls = this.verticesStart; ls < this.verticesStart + this.verticesCount; ls += 2) {
          const fs = Qs[ls],
            Fs = Qs[ls + 1],
            vs = ss.intersectionSegment(fs, Fs, Ts);
          if (!(vs < 0) && ((ws || !Ks || vs < Ks.distance) && (Ks = new Ds.c(null, null, vs), Ks.faceId = ls / 2, ws))) break
        }
        return Ks
      }
      _intersectTriangles(ss, Qs, fs, Ts, ws, Ds, Ks) {
        let ls = null,
          Fs = -1;
        for (let vs = this.indexStart; vs < this.indexStart + this.indexCount - (3 - Ts); vs += Ts) {
          Fs++;
          const Ts = fs[vs],
            Us = fs[vs + 1],
            Hs = fs[vs + 2];
          if (ws && 4294967295 === Hs) {
            vs += 2;
            continue
          }
          const as = Qs[Ts],
            Bs = Qs[Us],
            Os = Qs[Hs];
          if (!as || !Bs || !Os) continue;
          if (Ks && !Ks(as, Bs, Os, ss, Ts, Us, Hs)) continue;
          const As = ss.intersectsTriangle(as, Bs, Os);
          if (As) {
            if (As.distance < 0) continue;
            if ((Ds || !ls || As.distance < ls.distance) && (ls = As, ls.faceId = Fs, Ds)) break
          }
        }
        return ls
      }
      _intersectUnIndexedTriangles(ss, Qs, fs, Ts, ws) {
        let Ds = null;
        for (let Ks = this.verticesStart; Ks < this.verticesStart + this.verticesCount; Ks += 3) {
          const fs = Qs[Ks],
            ls = Qs[Ks + 1],
            Fs = Qs[Ks + 2];
          if (ws && !ws(fs, ls, Fs, ss, -1, -1, -1)) continue;
          const vs = ss.intersectsTriangle(fs, ls, Fs);
          if (vs) {
            if (vs.distance < 0) continue;
            if ((Ts || !Ds || vs.distance < Ds.distance) && (Ds = vs, Ds.faceId = Ks / 3, Ts)) break
          }
        }
        return Ds
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(ss, Qs) {
        const fs = new Us(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, ss, Qs, !1);
        if (!this.IsGlobal) {
          const ss = this.XV();
          if (!ss) return fs;
          fs._boundingInfo = new Ks.b(ss.minimum, ss.maximum)
        }
        return fs
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.Rm().tO()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const Qs = this._mesh.Zk.indexOf(this);
        this._mesh.Zk.splice(Qs, 1), this.resetDrawCache(void 0, ss)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(ss, Qs, fs, Ts, ws) {
        let Ds = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ks = Number.MAX_VALUE,
          ls = -Number.MAX_VALUE;
        const Fs = (ws || Ts).BDs();
        for (let vs = Qs; vs < Qs + fs; vs++) {
          const ss = Fs[vs];
          ss < Ks && (Ks = ss), ss > ls && (ls = ss)
        }
        return new Us(ss, Ks, ls - Ks + 1, Qs, fs, Ts, ws, Ds)
      }
    }(Ts = Us.prototype).projectToRef ?? (Ts.projectToRef = (0, vs.h)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);