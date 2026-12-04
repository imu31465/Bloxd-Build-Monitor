export const id = 324;
export const ids = [324];
export const modules = {
  44032: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    class fs {
      constructor(ss, ds, xs) {
        this.bu = ss, this.bv = ds, this.distance = xs, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  44047: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys
    });
    var fs = xs(40280),
      Bs = xs(40273),
      Gs = xs(40277);
    class Ys {
      constructor(ss, ds, xs) {
        this.vectors = (0, fs.c)(8, Bs.o.Zero), this.center = Bs.o.Zero(), this.centerWorld = Bs.o.Zero(), this.extendSize = Bs.o.Zero(), this.extendSizeWorld = Bs.o.Zero(), this.directions = (0, fs.c)(3, Bs.o.Zero), this.vectorsWorld = (0, fs.c)(8, Bs.o.Zero), this.minimumWorld = Bs.o.Zero(), this.maximumWorld = Bs.o.Zero(), this.minimum = Bs.o.Zero(), this.maximum = Bs.o.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(ss, ds, xs)
      }
      reConstruct(ss, ds, xs) {
        const fs = ss.x,
          Gs = ss.y,
          Ys = ss.z,
          Xs = ds.x,
          rs = ds.y,
          Es = ds.z,
          qs = this.vectors;
        this.minimum.Bfs(fs, Gs, Ys), this.maximum.Bfs(Xs, rs, Es), qs[0].Bfs(fs, Gs, Ys), qs[1].Bfs(Xs, rs, Es), qs[2].Bfs(Xs, Gs, Ys), qs[3].Bfs(fs, rs, Ys), qs[4].Bfs(fs, Gs, Es), qs[5].Bfs(Xs, rs, Ys), qs[6].Bfs(fs, rs, Es), qs[7].Bfs(Xs, Gs, Es), ds.addToRef(ss, this.center).scaleInPlace(.5), ds.subtractToRef(ss, this.extendSize).scaleInPlace(.5), this._worldMatrix = xs || Bs.d.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(ss) {
        const ds = Ys._TmpVector3,
          xs = this.maximum.subtractToRef(this.minimum, ds[0]),
          fs = xs.length();
        xs.normalizeFromLength(fs);
        const Bs = fs * ss,
          Gs = xs.scaleInPlace(.5 * Bs),
          Xs = this.center.subtractToRef(Gs, ds[1]),
          rs = this.center.addToRef(Gs, ds[2]);
        return this.reConstruct(Xs, rs, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ss) {
        const ds = this.minimumWorld,
          xs = this.maximumWorld,
          fs = this.directions,
          Gs = this.vectorsWorld,
          Ys = this.vectors;
        if (ss.isIdentity()) {
          ds.Xk(this.minimum), xs.Xk(this.maximum);
          for (let ss = 0; ss < 8; ++ss) Gs[ss].Xk(Ys[ss]);
          this.extendSizeWorld.Xk(this.extendSize), this.centerWorld.Xk(this.center)
        } else {
          ds.vxs(Number.MAX_VALUE), xs.vxs(-Number.MAX_VALUE);
          for (let fs = 0; fs < 8; ++fs) {
            const Xs = Gs[fs];
            Bs.o.TransformCoordinatesToRef(Ys[fs], ss, Xs), ds.minimizeInPlace(Xs), xs.maximizeInPlace(Xs)
          }
          xs.subtractToRef(ds, this.extendSizeWorld).scaleInPlace(.5), xs.addToRef(ds, this.centerWorld).scaleInPlace(.5)
        }
        Bs.o.FromArrayToRef(ss.m, 0, fs[0]), Bs.o.FromArrayToRef(ss.m, 4, fs[1]), Bs.o.FromArrayToRef(ss.m, 8, fs[2]), this._worldMatrix = ss
      }
      isInFrustum(ss) {
        return Ys.IsInFrustum(this.vectorsWorld, ss)
      }
      isCompletelyInFrustum(ss) {
        return Ys.IsCompletelyInFrustum(this.vectorsWorld, ss)
      }
      intersectsPoint(ss) {
        const ds = this.minimumWorld,
          xs = this.maximumWorld,
          fs = ds.x,
          Bs = ds.y,
          Ys = ds.z,
          Xs = xs.x,
          rs = xs.y,
          Es = xs.z,
          qs = ss.x,
          Ns = ss.y,
          Ks = ss.z,
          ws = -Gs.b;
        return !(Xs - qs < ws || ws > qs - fs) && (!(rs - Ns < ws || ws > Ns - Bs) && !(Es - Ks < ws || ws > Ks - Ys))
      }
      intersectsSphere(ss) {
        return Ys.IntersectsSphere(this.minimumWorld, this.maximumWorld, ss.centerWorld, ss.radiusWorld)
      }
      intersectsMinMax(ss, ds) {
        const xs = this.minimumWorld,
          fs = this.maximumWorld,
          Bs = xs.x,
          Gs = xs.y,
          Ys = xs.z,
          Xs = fs.x,
          rs = fs.y,
          Es = fs.z,
          qs = ss.x,
          Ns = ss.y,
          Ks = ss.z,
          ws = ds.x,
          Ls = ds.y,
          Vs = ds.z;
        return !(Xs < qs || Bs > ws) && (!(rs < Ns || Gs > Ls) && !(Es < Ks || Ys > Vs))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(ss, ds) {
        return ss.intersectsMinMax(ds.minimumWorld, ds.maximumWorld)
      }
      static IntersectsSphere(ss, ds, xs, fs) {
        const Gs = Ys._TmpVector3[0];
        Bs.o.ClampToRef(xs, ss, ds, Gs);
        return Bs.o.DistanceSquared(xs, Gs) <= fs * fs
      }
      static IsCompletelyInFrustum(ss, ds) {
        for (let xs = 0; xs < 6; ++xs) {
          const fs = ds[xs];
          for (let ds = 0; ds < 8; ++ds)
            if (fs.dotCoordinate(ss[ds]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(ss, ds) {
        for (let xs = 0; xs < 6; ++xs) {
          let fs = !0;
          const Bs = ds[xs];
          for (let ds = 0; ds < 8; ++ds)
            if (Bs.dotCoordinate(ss[ds]) >= 0) {
              fs = !1;
              break
            } if (fs) return !1
        }
        return !0
      }
    }
    Ys._TmpVector3 = (0, fs.c)(3, Bs.o.Zero)
  },
  44038: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns
    });
    var fs = xs(40280),
      Bs = xs(40273),
      Gs = xs(44047);
    class Ys {
      constructor(ss, ds, xs) {
        this.center = Bs.o.Zero(), this.centerWorld = Bs.o.Zero(), this.minimum = Bs.o.Zero(), this.maximum = Bs.o.Zero(), this.reConstruct(ss, ds, xs)
      }
      reConstruct(ss, ds, xs) {
        this.minimum.Xk(ss), this.maximum.Xk(ds);
        const fs = Bs.o.Distance(ss, ds);
        ds.addToRef(ss, this.center).scaleInPlace(.5), this.radius = .5 * fs, this._update(xs || Bs.d.IdentityReadOnly)
      }
      scale(ss) {
        const ds = Ys._TmpVector3,
          xs = this.maximum.subtractToRef(this.minimum, ds[0]),
          fs = xs.length();
        xs.normalizeFromLength(fs);
        const Bs = fs * ss,
          Gs = xs.scaleInPlace(.5 * Bs),
          Xs = this.center.subtractToRef(Gs, ds[1]),
          rs = this.center.addToRef(Gs, ds[2]);
        return this.reConstruct(Xs, rs, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ss) {
        if (ss.isIdentity()) this.centerWorld.Xk(this.center), this.radiusWorld = this.radius;
        else {
          Bs.o.TransformCoordinatesToRef(this.center, ss, this.centerWorld);
          const ds = Ys._TmpVector3[0];
          Bs.o.TransformNormalFromFloatsToRef(1, 1, 1, ss, ds), this.radiusWorld = Math.max(Math.abs(ds.x), Math.abs(ds.y), Math.abs(ds.z)) * this.radius
        }
      }
      isInFrustum(ss) {
        const ds = this.centerWorld,
          xs = this.radiusWorld;
        for (let fs = 0; fs < 6; fs++)
          if (ss[fs].dotCoordinate(ds) <= -xs) return !1;
        return !0
      }
      isCenterInFrustum(ss) {
        const ds = this.centerWorld;
        for (let xs = 0; xs < 6; xs++)
          if (ss[xs].dotCoordinate(ds) < 0) return !1;
        return !0
      }
      intersectsPoint(ss) {
        const ds = Bs.o.DistanceSquared(this.centerWorld, ss);
        return !(this.radiusWorld * this.radiusWorld < ds)
      }
      static Intersects(ss, ds) {
        const xs = Bs.o.DistanceSquared(ss.centerWorld, ds.centerWorld),
          fs = ss.radiusWorld + ds.radiusWorld;
        return !(fs * fs < xs)
      }
      static CreateFromCenterAndRadius(ss, ds, xs) {
        this._TmpVector3[0].Xk(ss), this._TmpVector3[1].Bfs(0, 0, ds), this._TmpVector3[2].Xk(ss), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].yrs(this._TmpVector3[1]);
        const fs = new Ys(this._TmpVector3[0], this._TmpVector3[2]);
        return fs._worldMatrix = xs || Bs.d.Identity(), fs
      }
    }
    Ys._TmpVector3 = (0, fs.c)(3, Bs.o.Zero);
    const Xs = {
        min: 0,
        max: 0
      },
      rs = {
        min: 0,
        max: 0
      },
      Es = (ss, ds, xs) => {
        const fs = Bs.o.Dot(ds.centerWorld, ss),
          Gs = Math.abs(Bs.o.Dot(ds.directions[0], ss)) * ds.extendSize.x + Math.abs(Bs.o.Dot(ds.directions[1], ss)) * ds.extendSize.y + Math.abs(Bs.o.Dot(ds.directions[2], ss)) * ds.extendSize.z;
        xs.min = fs - Gs, xs.max = fs + Gs
      },
      qs = (ss, ds, xs) => (Es(ss, ds, Xs), Es(ss, xs, rs), !(Xs.min > rs.max || rs.min > Xs.max));
    class Ns {
      constructor(ss, ds, xs) {
        this._isLocked = !1, this.boundingBox = new Gs.e(ss, ds, xs), this.Irs = new Ys(ss, ds, xs)
      }
      reConstruct(ss, ds, xs) {
        this.boundingBox.reConstruct(ss, ds, xs), this.Irs.reConstruct(ss, ds, xs)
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
        this._isLocked || (this.boundingBox._update(ss), this.Irs._update(ss))
      }
      centerOn(ss, ds) {
        const xs = Ns._TmpVector3[0].Xk(ss).yrs(ds),
          fs = Ns._TmpVector3[1].Xk(ss).addInPlace(ds);
        return this.boundingBox.reConstruct(xs, fs, this.boundingBox.getWorldMatrix()), this.Irs.reConstruct(xs, fs, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(ss) {
        const ds = Bs.o.Minimize(this.minimum, ss),
          xs = Bs.o.Maximize(this.maximum, ss);
        return this.reConstruct(ds, xs, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(ss) {
        const ds = Bs.k.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(ds);
        const xs = Bs.k.kK[0];
        return Bs.o.TransformCoordinatesToRef(ss.boundingBox.minimumWorld, ds, xs), this.encapsulate(xs), Bs.o.TransformCoordinatesToRef(ss.boundingBox.maximumWorld, ds, xs), this.encapsulate(xs), this
      }
      scale(ss) {
        return this.boundingBox.scale(ss), this.Irs.scale(ss), this
      }
      isInFrustum(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === ds || 3 === ds) && this.Irs.isCenterInFrustum(ss)) return !0;
        if (!this.Irs.isInFrustum(ss)) return !1;
        return !(1 !== ds && 3 !== ds) || this.boundingBox.isInFrustum(ss)
      }
      get diagonalLength() {
        const ss = this.boundingBox;
        return ss.maximumWorld.subtractToRef(ss.minimumWorld, Ns._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(ss) {
        return this.boundingBox.isCompletelyInFrustum(ss)
      }
      _checkCollision(ss) {
        return ss._canDoCollision(this.Irs.centerWorld, this.Irs.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(ss) {
        return !!this.Irs.centerWorld && (!!this.Irs.intersectsPoint(ss) && !!this.boundingBox.intersectsPoint(ss))
      }
      intersects(ss, ds) {
        if (!Ys.Intersects(this.Irs, ss.Irs)) return !1;
        if (!Gs.e.Intersects(this.boundingBox, ss.boundingBox)) return !1;
        if (!ds) return !0;
        const xs = this.boundingBox,
          fs = ss.boundingBox;
        return !!qs(xs.directions[0], xs, fs) && (!!qs(xs.directions[1], xs, fs) && (!!qs(xs.directions[2], xs, fs) && (!!qs(fs.directions[0], xs, fs) && (!!qs(fs.directions[1], xs, fs) && (!!qs(fs.directions[2], xs, fs) && (!!qs(Bs.o.Cross(xs.directions[0], fs.directions[0]), xs, fs) && (!!qs(Bs.o.Cross(xs.directions[0], fs.directions[1]), xs, fs) && (!!qs(Bs.o.Cross(xs.directions[0], fs.directions[2]), xs, fs) && (!!qs(Bs.o.Cross(xs.directions[1], fs.directions[0]), xs, fs) && (!!qs(Bs.o.Cross(xs.directions[1], fs.directions[1]), xs, fs) && (!!qs(Bs.o.Cross(xs.directions[1], fs.directions[2]), xs, fs) && (!!qs(Bs.o.Cross(xs.directions[2], fs.directions[0]), xs, fs) && (!!qs(Bs.o.Cross(xs.directions[2], fs.directions[1]), xs, fs) && !!qs(Bs.o.Cross(xs.directions[2], fs.directions[2]), xs, fs))))))))))))))
      }
    }
    Ns._TmpVector3 = (0, fs.c)(2, Bs.o.Zero)
  },
  44066: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      f: () => rs,
      j: () => Xs,
      n: () => Ys
    });
    var fs = xs(43880),
      Bs = xs(40273);

    function Gs(ss) {
      -1 === ss.indexOf("vClipPlane") && ss.push("vClipPlane"), -1 === ss.indexOf("vClipPlane2") && ss.push("vClipPlane2"), -1 === ss.indexOf("vClipPlane3") && ss.push("vClipPlane3"), -1 === ss.indexOf("vClipPlane4") && ss.push("vClipPlane4"), -1 === ss.indexOf("vClipPlane5") && ss.push("vClipPlane5"), -1 === ss.indexOf("vClipPlane6") && ss.push("vClipPlane6")
    }

    function Ys(ss, ds, xs) {
      const fs = !!(ss.clipPlane ?? ds.clipPlane),
        Bs = !!(ss.clipPlane2 ?? ds.clipPlane2),
        Gs = !!(ss.clipPlane3 ?? ds.clipPlane3),
        Ys = !!(ss.clipPlane4 ?? ds.clipPlane4),
        Xs = !!(ss.clipPlane5 ?? ds.clipPlane5),
        rs = !!(ss.clipPlane6 ?? ds.clipPlane6);
      fs && xs.push("#define CLIPPLANE"), Bs && xs.push("#define CLIPPLANE2"), Gs && xs.push("#define CLIPPLANE3"), Ys && xs.push("#define CLIPPLANE4"), Xs && xs.push("#define CLIPPLANE5"), rs && xs.push("#define CLIPPLANE6")
    }

    function Xs(ss, ds, xs) {
      let fs = !1;
      const Bs = !!(ss.clipPlane ?? ds.clipPlane),
        Gs = !!(ss.clipPlane2 ?? ds.clipPlane2),
        Ys = !!(ss.clipPlane3 ?? ds.clipPlane3),
        Xs = !!(ss.clipPlane4 ?? ds.clipPlane4),
        rs = !!(ss.clipPlane5 ?? ds.clipPlane5),
        Es = !!(ss.clipPlane6 ?? ds.clipPlane6);
      return xs.CLIPPLANE !== Bs && (xs.CLIPPLANE = Bs, fs = !0), xs.CLIPPLANE2 !== Gs && (xs.CLIPPLANE2 = Gs, fs = !0), xs.CLIPPLANE3 !== Ys && (xs.CLIPPLANE3 = Ys, fs = !0), xs.CLIPPLANE4 !== Xs && (xs.CLIPPLANE4 = Xs, fs = !0), xs.CLIPPLANE5 !== rs && (xs.CLIPPLANE5 = rs, fs = !0), xs.CLIPPLANE6 !== Es && (xs.CLIPPLANE6 = Es, fs = !0), fs
    }

    function rs(ss, ds, xs) {
      let fs = ds.clipPlane ?? xs.clipPlane;
      Es(ss, "vClipPlane", fs), fs = ds.clipPlane2 ?? xs.clipPlane2, Es(ss, "vClipPlane2", fs), fs = ds.clipPlane3 ?? xs.clipPlane3, Es(ss, "vClipPlane3", fs), fs = ds.clipPlane4 ?? xs.clipPlane4, Es(ss, "vClipPlane4", fs), fs = ds.clipPlane5 ?? xs.clipPlane5, Es(ss, "vClipPlane5", fs), fs = ds.clipPlane6 ?? xs.clipPlane6, Es(ss, "vClipPlane6", fs)
    }

    function Es(ss, ds, xs) {
      if (xs) {
        const Gs = fs.d.x_()?.floatingOriginOffset || Bs.o.ZeroReadOnly;
        ss.setFloat4(ds, xs.normal.x, xs.normal.y, xs.normal.z, xs.d + Bs.o.Dot(xs.normal, Gs))
      }
    }
  },
  44086: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(ss, ds) {
        this._defines[ss] || (ss < this._currentRank && (this._currentRank = ss), ss > this._maxRank && (this._maxRank = ss), this._defines[ss] = new Array), this._defines[ss].push(ds)
      }
      addCPUSkinningFallback(ss, ds) {
        this._mesh = ds, ss < this._currentRank && (this._currentRank = ss), ss > this._maxRank && (this._maxRank = ss)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(ss, ds) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, ss = ss.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), ds._bonesComputationForcedToCPU = !0;
          const xs = this._mesh.x_();
          for (let ss = 0; ss < xs.meshes.length; ss++) {
            const fs = xs.meshes[ss];
            if (fs.material) {
              if (fs.computeBonesUsingShaders && 0 !== fs.numBoneInfluencers)
                if (fs.material.getEffect() === ds) fs.computeBonesUsingShaders = !1;
                else if (fs.KU)
                for (const ss of fs.KU) {
                  if (ss.effect === ds) {
                    fs.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && fs.computeBonesUsingShaders && fs.numBoneInfluencers > 0 && (fs.computeBonesUsingShaders = !1)
          }
        } else {
          const ds = this._defines[this._currentRank];
          if (ds)
            for (let xs = 0; xs < ds.length; xs++) ss = ss.replace("#define " + ds[xs], "");
          this._currentRank++
        }
        return ss
      }
    }
  },
  44014: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Os
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(43823),
      Ys = xs(40298),
      Xs = xs(40293),
      rs = xs(44023),
      Es = xs(43853),
      qs = xs(42004),
      Ns = xs(40997),
      Ks = xs(44051),
      ws = xs(43740);
    let Ls = (() => {
      var ss;
      let ds, xs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, Ls, Vs, Fs = [];
      return ss = class {
        constructor() {
          this._func = (0, fs.l)(this, Fs), this.reset()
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
          ws.b.Clone((() => ss), this)
        }
        serialize() {
          return ws.b.Serialize(this)
        }
        parse(ss, ds, xs) {
          ws.b.Parse((() => this), ss, ds, xs)
        }
      }, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], Ys = [(0, Bs.I)()], Xs = [(0, Bs.I)()], rs = [(0, Bs.I)()], Es = [(0, Bs.I)()], qs = [(0, Bs.I)()], Ns = [(0, Bs.I)()], Ks = [(0, Bs.I)()], Ls = [(0, Bs.I)()], Vs = [(0, Bs.I)()], (0, fs.h)(ss, null, ds, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: ss => "func" in ss,
            get: ss => ss.func
          },
          metadata: ws
        }, null, Fs), (0, fs.h)(ss, null, xs, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: ss => "backFunc" in ss,
            get: ss => ss.backFunc
          },
          metadata: ws
        }, null, Fs), (0, fs.h)(ss, null, Gs, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: ss => "funcRef" in ss,
            get: ss => ss.funcRef
          },
          metadata: ws
        }, null, Fs), (0, fs.h)(ss, null, Ys, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "funcMask" in ss,
            get: ss => ss.funcMask
          },
          metadata: ws
        }, null, Fs), (0, fs.h)(ss, null, Xs, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "opStencilFail" in ss,
            get: ss => ss.opStencilFail
          },
          metadata: ws
        }, null, Fs), (0, fs.h)(ss, null, rs, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "opDepthFail" in ss,
            get: ss => ss.opDepthFail
          },
          metadata: ws
        }, null, Fs), (0, fs.h)(ss, null, Es, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "opStencilDepthPass" in ss,
            get: ss => ss.opStencilDepthPass
          },
          metadata: ws
        }, null, Fs), (0, fs.h)(ss, null, qs, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpStencilFail" in ss,
            get: ss => ss.backOpStencilFail
          },
          metadata: ws
        }, null, Fs), (0, fs.h)(ss, null, Ns, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpDepthFail" in ss,
            get: ss => ss.backOpDepthFail
          },
          metadata: ws
        }, null, Fs), (0, fs.h)(ss, null, Ks, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpStencilDepthPass" in ss,
            get: ss => ss.backOpStencilDepthPass
          },
          metadata: ws
        }, null, Fs), (0, fs.h)(ss, null, Ls, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: ss => "mask" in ss,
            get: ss => ss.mask
          },
          metadata: ws
        }, null, Fs), (0, fs.h)(ss, null, Vs, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "enabled" in ss,
            get: ss => ss.enabled
          },
          metadata: ws
        }, null, Fs), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss
    })();
    var Vs = xs(44060),
      Fs = xs(43637),
      is = xs(43610);
    let Os = (() => {
      var ss;
      let ds, xs, is, Os, ps, us, gs, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, Ts, ys, Zs, Cs, As, zs, as, ls, os, ms, Is, Qs, ks, Ps = [],
        ns = [],
        Ms = [],
        ts = [],
        hs = [],
        Ds = [],
        sj = [],
        jj = [],
        dj = [],
        xj = [],
        fj = [],
        Jj = [],
        Bj = [],
        Gj = [],
        Yj = [],
        Xj = [],
        rj = [],
        Ej = [],
        qj = [],
        Nj = [],
        Kj = [],
        wj = [],
        Lj = [],
        Vj = [],
        Fj = [],
        ij = [],
        Oj = [],
        pj = [],
        uj = [],
        gj = [],
        ej = [],
        Rj = [],
        Sj = [],
        bj = [],
        Wj = [],
        cj = [],
        Hj = [],
        vj = [],
        Uj = [],
        Tj = [],
        yj = [],
        Zj = [],
        Cj = [],
        Aj = [],
        zj = [],
        aj = [],
        lj = [],
        oj = [],
        mj = [],
        Ij = [],
        Qj = [];
      return ss = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(ds) {
          this._useVertexPulling !== ds && (this._useVertexPulling = ds, this.MJs(ss.MiscDirtyFlag))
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
        set alpha(ds) {
          if (this._alpha === ds) return;
          const xs = this._alpha;
          this._alpha = ds, 1 !== xs && 1 !== ds || this.MJs(ss.MiscDirtyFlag + ss.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(ds) {
          this._backFaceCulling !== ds && (this._backFaceCulling = ds, this.MJs(ss.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(ds) {
          const xs = Math.max(0, Math.min(0 | ds, 4));
          this._textureRepetitionMode !== xs && (this._textureRepetitionMode = xs, this.MJs(ss.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(ds) {
          this._cullBackFaces !== ds && (this._cullBackFaces = ds, this.MJs(ss.TextureDirtyFlag))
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
          this._onDisposeObserver && this.f_.remove(this._onDisposeObserver), this._onDisposeObserver = this.f_.add(ss)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new Ys.c), this._onBindObservable
        }
        set onBind(ss) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(ss)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new Ys.c), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new Ys.c), this._onEffectCreatedObservable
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
        setAlphaMode(ds) {
          let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[xs] !== ds && (this._alphaMode[xs] = ds, this.MJs(ss.TextureDirtyFlag))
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
        set fogEnabled(ds) {
          this._fogEnabled !== ds && (this._fogEnabled = ds, this.MJs(ss.MiscDirtyFlag))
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
        set wireframe(ds) {
          this.fillMode = ds ? ss.WireFrameFillMode : ss.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case ss.PointFillMode:
            case ss.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(ds) {
          this.fillMode = ds ? ss.PointFillMode : ss.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(ds) {
          this._fillMode !== ds && (this._fillMode = ds, this.MJs(ss.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(ss) {
          const ds = this.x_().IK().getCaps().fragmentDepthSupported;
          ss && !ds && qs.d.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = ss && ds, this._markAllSubMeshesAsMiscDirty()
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
        constructor(ds, xs, Bs) {
          let rs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, fs.l)(this, Ps), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, fs.l)(this, ns, void 0), this.uniqueId = ((0, fs.l)(this, Ms), (0, fs.l)(this, ts, void 0)), this._loadedUniqueId = (0, fs.l)(this, hs), this.name = (0, fs.l)(this, Ds, void 0), this.metadata = ((0, fs.l)(this, sj), (0, fs.l)(this, jj, null)), this._internalMetadata = (0, fs.l)(this, dj), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, fs.l)(this, xj, !1), this.checkReadyOnlyOnce = ((0, fs.l)(this, fj), (0, fs.l)(this, Jj, !1)), this.state = ((0, fs.l)(this, Bj), (0, fs.l)(this, Gj, "")), this._alpha = ((0, fs.l)(this, Yj), (0, fs.l)(this, Xj, 1)), this.inspectableCustomProperties = (0, fs.l)(this, rj), this._backFaceCulling = (0, fs.l)(this, Ej, !0), this._textureRepetitionMode = ((0, fs.l)(this, qj), (0, fs.l)(this, Nj, 0)), this.textureRepetitionHexTilingParams = ((0, fs.l)(this, Kj), (0, fs.l)(this, wj, [1, .6, 7, .5])), this._cullBackFaces = ((0, fs.l)(this, Lj), (0, fs.l)(this, Vj, !0)), this._blockDirtyMechanism = ((0, fs.l)(this, Fj), !1), this.sideOrientation = (0, fs.l)(this, ij, null), this.onCompiled = ((0, fs.l)(this, Oj), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.f_ = new Ys.c, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, fs.l)(this, pj, [2]), this._needDepthPrePass = ((0, fs.l)(this, uj), (0, fs.l)(this, gj, !1)), this.disableDepthWrite = ((0, fs.l)(this, ej), (0, fs.l)(this, Rj, !1)), this.disableColorWrite = ((0, fs.l)(this, Sj), (0, fs.l)(this, bj, !1)), this.forceDepthWrite = ((0, fs.l)(this, Wj), (0, fs.l)(this, cj, !1)), this.depthFunction = ((0, fs.l)(this, Hj), (0, fs.l)(this, vj, 0)), this.separateCullingPass = ((0, fs.l)(this, Uj), (0, fs.l)(this, Tj, !1)), this._fogEnabled = ((0, fs.l)(this, yj), (0, fs.l)(this, Zj, !0)), this.pointSize = ((0, fs.l)(this, Cj), (0, fs.l)(this, Aj, 1)), this.zOffset = ((0, fs.l)(this, zj), (0, fs.l)(this, aj, 0)), this.zOffsetUnits = ((0, fs.l)(this, lj), (0, fs.l)(this, oj, 0)), this.clipPlane = (0, fs.l)(this, mj), this.stencil = new Ls, this._isVertexOutputInvariant = (0, fs.l)(this, Ij, ss.ForceVertexOutputInvariant), this._materialContext = (0, fs.l)(this, Qj), this._useUBO = !1, this._fillMode = ss.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = ds;
          const qs = xs || Xs.c.LastCreatedScene;
          qs && (this._scene = qs, this._dirtyCallbacks = {}, this._forceGLSL = rs, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = ds || Gs.f.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.IK().createMaterialContext(), this._drawWrapper = new Ks.c(this._scene.IK(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new Es.c(this._scene.IK(), void 0, void 0, ds), this._useUBO = this.x_().IK().supportsUniformBuffers, this._createUniformBuffer(), Bs || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), ss.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const ss = this.x_().IK();
          this._uniformBuffer?.dispose(), ss.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new Es.c(ss, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new Es.c(this._scene.IK(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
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
        isReady(ss, ds) {
          return !0
        }
        isReadyForSubMesh(ss, ds, xs) {
          const fs = ds.materialDefines;
          return !!fs && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = fs, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        x_() {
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
          let ds = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const xs = this.x_().meshes;
          for (const ss of xs)
            if (ss.KU)
              for (const xs of ss.KU)
                if (xs.MK() === this)
                  for (const ss of xs._drawWrappers) ss && this._materialContext === ss.materialContext && (ss._wasPreviouslyReady = !1, ss._wasPreviouslyUsingInstances = null, ss._forceRebindOnNextCall = ds);
          ds && this.MJs(ss.AllDirtyFlag)
        }
        _preBind(ds) {
          let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const fs = this._scene.IK(),
            Bs = (null == xs ? this.sideOrientation : xs) === ss.ClockWiseSideOrientation,
            Gs = ds || this._getDrawWrapper();
          return (0, Fs.b)(Gs) && Gs.materialContext && (Gs.materialContext.useVertexPulling = this.useVertexPulling), fs.enableEffect(Gs), fs.setState(this.backFaceCulling, this.zOffset, !1, Bs, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), Bs
        }
        bind(ss, ds) {}
        buildUniformLayout() {
          const ss = this._uniformBuffer;
          this._eventInfo.ubo = ss, this._callbackPluginEventGeneric(8, this._eventInfo), ss.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(ss, ds, xs) {
          const fs = xs._drawWrapper;
          this._eventInfo.subMesh = xs, this._callbackPluginEventBindForSubMesh(this._eventInfo), fs._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(ss) {}
        bindView(ss) {
          this._useUBO ? this._needToBindSceneUbo = !0 : ss.setMatrix("view", this.x_().getViewMatrix())
        }
        bindViewProjection(ss) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (ss.setMatrix("viewProjection", this.x_().getTransformMatrix()), ss.setMatrix("projection", this.x_().getProjectionMatrix()), ss.setMatrix("inverseProjection", this.x_().getInverseProjectionMatrix()))
        }
        bindEyePosition(ss, ds) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(ss, ds)
        }
        _afterBind(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && ds && (this._needToBindSceneUbo = !1, (0, Vs.D)(ds, this.x_().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = ss ? ss.visibility : 1, this._onBindObservable && ss && this._onBindObservable.notifyObservers(ss), this.disableDepthWrite) {
            const ss = this._scene.IK();
            this._cachedDepthWriteState = ss.getDepthWrite(), ss.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const ss = this._scene.IK();
            this._cachedColorWriteState = ss.getColorWrite(), ss.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const ss = this._scene.IK();
            this._cachedDepthFunctionState = ss.getDepthFunction() || 0, ss.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.IK().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.IK().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.IK().setColorWrite(this._cachedColorWriteState)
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
        _clonePlugins(ds, xs) {
          const fs = {};
          if (this._serializePlugins(fs), ss._ParsePlugins(fs, ds, this._scene, xs), this.pluginManager)
            for (const ss of this.pluginManager._plugins) {
              const xs = ds.pluginManager.getPlugin(ss.name);
              xs && ss.copyTo(xs)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const ss = [];
            for (const ds in this.meshMap) {
              const xs = this.meshMap[ds];
              xs && ss.push(xs)
            }
            return ss
          }
          return this._scene.meshes.filter((ss => ss.material === this))
        }
        forceCompilation(ss, ds, xs, fs) {
          const Bs = {
              clipPlane: !1,
              useInstances: !1,
              ...xs
            },
            Gs = this.x_(),
            Ys = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const Xs = () => {
            if (!this._scene || !this._scene.IK()) return;
            const xs = Gs.clipPlane;
            if (Bs.clipPlane && (Gs.clipPlane = new Ns.b(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let xs = !0,
                Gs = null;
              if (ss.KU) {
                const ds = new rs.c(0, 0, 0, 0, 0, ss, void 0, !1, !1);
                ds.materialDefines && (ds.materialDefines._renderId = -1), this.isReadyForSubMesh(ss, ds, Bs.useInstances) || (ds.effect && ds.effect.getCompilationError() && ds.effect.allFallbacksProcessed() ? Gs = ds.effect.getCompilationError() : (xs = !1, setTimeout(Xs, 16)))
              }
              xs && (this.allowShaderHotSwapping = Ys, Gs && fs && fs(Gs), ds && ds(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = Ys, ds && ds(this)) : setTimeout(Xs, 16);
            Bs.clipPlane && (Gs.clipPlane = xs)
          };
          Xs()
        }
        async forceCompilationAsync(ss, ds) {
          return await new Promise(((xs, fs) => {
            this.forceCompilation(ss, (() => {
              xs()
            }), ds, (ss => {
              fs(ss)
            }))
          }))
        }
        MJs(ds) {
          this.x_().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (ss._DirtyCallbackArray.length = 0, ds & ss.ImageProcessingDirtyFlag && ss._DirtyCallbackArray.push(ss._ImageProcessingDirtyCallBack), ds & ss.TextureDirtyFlag && ss._DirtyCallbackArray.push(ss._TextureDirtyCallBack), ds & ss.LightDirtyFlag && ss._DirtyCallbackArray.push(ss._LightsDirtyCallBack), ds & ss.FresnelDirtyFlag && ss._DirtyCallbackArray.push(ss._FresnelDirtyCallBack), ds & ss.AttributesDirtyFlag && ss._DirtyCallbackArray.push(ss._AttributeDirtyCallBack), ds & ss.MiscDirtyFlag && ss._DirtyCallbackArray.push(ss._MiscDirtyCallBack), ds & ss.PrePassDirtyFlag && ss._DirtyCallbackArray.push(ss._PrePassDirtyCallBack), ss._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(ss._RunDirtyCallBacks), this.x_().resetCachedMaterial())
        }
        resetDrawCache() {
          const ss = this.x_().meshes;
          for (const ds of ss)
            if (ds.KU)
              for (const ss of ds.KU) ss.MK() === this && ss.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(ss) {
          const ds = this.x_();
          if (ds.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const xs = ds.meshes;
          for (const fs of xs)
            if (fs.KU)
              for (const xs of fs.KU) {
                if ((xs.MK() || (ds._hasDefaultMaterial ? ds.defaultMaterial : null)) === this)
                  for (const ds of xs._drawWrappers) ds && ds.defines && ds.defines.markAllAsDirty && this._materialContext === ds.materialContext && ss(ds.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.x_().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const ss = this.x_().enablePrePassRenderer();
          ss && ss.MJs()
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
            this.f_.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(ss)
            }))
          }
        }
        setPrePassRenderer(ss) {
          return !1
        }
        dispose(ss, ds, xs) {
          const fs = this.x_();
          if (fs.stopAnimation(this), fs.freeProcessedMaterials(), fs.removeMaterial(this), this._eventInfo.forceDisposeTextures = ds, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const ss = this._parentContainer.materials.indexOf(this);
            ss > -1 && this._parentContainer.materials.splice(ss, 1), this._parentContainer = null
          }
          if (!0 !== xs)
            if (this.meshMap)
              for (const Bs in this.meshMap) {
                const ss = this.meshMap[Bs];
                this._disposeMeshResources(ss)
              } else {
                const ss = fs.meshes;
                for (const ds of ss) this._disposeMeshResources(ds)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.f_.notifyObservers(this), this.f_.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(ss) {
          if (!ss) return;
          const ds = ss.geometry,
            xs = ss._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (ss.KU && xs)
              for (const fs of ss.KU) {
                const ss = fs._drawWrappers;
                for (let Bs = 0; Bs < ss.length; Bs++) {
                  const Gs = ss[Bs]?.effect;
                  if (!Gs) continue;
                  xs[Bs] === this && (ds?._releaseVertexArrayObject(Gs), fs._removeDrawWrapper(Bs, !0, !0))
                }
              }
          } else ds?._releaseVertexArrayObject(this._drawWrapper.effect);
          ss.material !== this || ss.VEs || (ss.material = null)
        }
        serialize() {
          const ss = ws.b.Serialize(this);
          return ss.stencil = this.stencil.serialize(), ss.uniqueId = this.uniqueId, this._serializePlugins(ss), ss
        }
        _serializePlugins(ss) {
          if (ss.plugins = {}, this.pluginManager)
            for (const ds of this.pluginManager._plugins) ds.doNotSerialize || (ss.plugins[ds.getClassName()] = ds.serialize())
        }
        static ParseAlphaMode(ss, ds) {
          void 0 !== ss._alphaMode ? ds._alphaMode = Array.isArray(ss._alphaMode) ? [...ss._alphaMode] : [ss._alphaMode] : void 0 !== ss.alphaMode ? ds._alphaMode = Array.isArray(ss.alphaMode) ? [...ss.alphaMode] : [ss.alphaMode] : ds._alphaMode = [2]
        }
        static Parse(ds, xs, fs) {
          if (ds.customType) {
            if ("BABYLON.PBRMaterial" === ds.customType && ds.overloadedAlbedo && (ds.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return qs.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else ds.customType = "BABYLON.StandardMaterial";
          const Bs = Gs.f.Instantiate(ds.customType).Parse(ds, xs, fs);
          return Bs._loadedUniqueId = ds.uniqueId, ss.ParseAlphaMode(ds, Bs), Bs
        }
        static _ParsePlugins(ss, ds, xs, fs) {
          if (ss.plugins)
            for (const Bs in ss.plugins) {
              const Ys = ss.plugins[Bs];
              let Xs = ds.pluginManager?.getPlugin(Ys.name);
              if (!Xs) {
                const ss = Gs.f.Instantiate("BABYLON." + Bs);
                ss && (Xs = new ss(ds))
              }
              Xs?.parse(Ys, xs, fs)
            }
        }
      }, (() => {
        const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], is = [(0, Bs.I)()], Os = [(0, Bs.I)()], ps = [(0, Bs.I)()], us = [(0, Bs.I)()], gs = [(0, Bs.I)()], es = [(0, Bs.I)("alpha")], Rs = [(0, Bs.I)("backFaceCulling")], Ss = [(0, Bs.I)("textureRepetitionMode")], bs = [(0, Bs.I)("textureRepetitionHexTilingParams")], Ws = [(0, Bs.I)("cullBackFaces")], cs = [(0, Bs.I)()], Hs = [(0, Bs.I)()], vs = [(0, Bs.I)()], Us = [(0, Bs.I)()], Ts = [(0, Bs.I)()], ys = [(0, Bs.I)()], Zs = [(0, Bs.I)()], Cs = [(0, Bs.I)()], As = [(0, Bs.I)("fogEnabled")], zs = [(0, Bs.I)()], as = [(0, Bs.I)()], ls = [(0, Bs.I)()], os = [(0, Bs.I)()], ms = [(0, Bs.I)()], Is = [(0, Bs.I)()], Qs = [(0, Bs.I)()], ks = [(0, Bs.I)()], (0, fs.h)(ss, null, os, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: ss => "pointsCloud" in ss,
            get: ss => ss.pointsCloud
          },
          metadata: Gs
        }, null, Ps), (0, fs.h)(ss, null, ms, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "fillMode" in ss,
            get: ss => ss.fillMode
          },
          metadata: Gs
        }, null, Ps), (0, fs.h)(ss, null, Is, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLogarithmicDepth" in ss,
            get: ss => ss.useLogarithmicDepth
          },
          metadata: Gs
        }, null, Ps), (0, fs.h)(ss, null, ks, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "transparencyMode" in ss,
            get: ss => ss.transparencyMode
          },
          metadata: Gs
        }, null, Ps), (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, ds) => {
              ss.id = ds
            }
          },
          metadata: Gs
        }, ns, Ms), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, ds) => {
              ss.uniqueId = ds
            }
          },
          metadata: Gs
        }, ts, hs), (0, fs.h)(null, null, is, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, ds) => {
              ss.name = ds
            }
          },
          metadata: Gs
        }, Ds, sj), (0, fs.h)(null, null, Os, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, ds) => {
              ss.metadata = ds
            }
          },
          metadata: Gs
        }, jj, dj), (0, fs.h)(null, null, ps, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: ss => "checkReadyOnEveryCall" in ss,
            get: ss => ss.checkReadyOnEveryCall,
            set: (ss, ds) => {
              ss.checkReadyOnEveryCall = ds
            }
          },
          metadata: Gs
        }, xj, fj), (0, fs.h)(null, null, us, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: ss => "checkReadyOnlyOnce" in ss,
            get: ss => ss.checkReadyOnlyOnce,
            set: (ss, ds) => {
              ss.checkReadyOnlyOnce = ds
            }
          },
          metadata: Gs
        }, Jj, Bj), (0, fs.h)(null, null, gs, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ss => "state" in ss,
            get: ss => ss.state,
            set: (ss, ds) => {
              ss.state = ds
            }
          },
          metadata: Gs
        }, Gj, Yj), (0, fs.h)(null, null, es, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "_alpha" in ss,
            get: ss => ss._alpha,
            set: (ss, ds) => {
              ss._alpha = ds
            }
          },
          metadata: Gs
        }, Xj, rj), (0, fs.h)(null, null, Rs, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: ss => "_backFaceCulling" in ss,
            get: ss => ss._backFaceCulling,
            set: (ss, ds) => {
              ss._backFaceCulling = ds
            }
          },
          metadata: Gs
        }, Ej, qj), (0, fs.h)(null, null, Ss, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_textureRepetitionMode" in ss,
            get: ss => ss._textureRepetitionMode,
            set: (ss, ds) => {
              ss._textureRepetitionMode = ds
            }
          },
          metadata: Gs
        }, Nj, Kj), (0, fs.h)(null, null, bs, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRepetitionHexTilingParams" in ss,
            get: ss => ss.textureRepetitionHexTilingParams,
            set: (ss, ds) => {
              ss.textureRepetitionHexTilingParams = ds
            }
          },
          metadata: Gs
        }, wj, Lj), (0, fs.h)(null, null, Ws, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: ss => "_cullBackFaces" in ss,
            get: ss => ss._cullBackFaces,
            set: (ss, ds) => {
              ss._cullBackFaces = ds
            }
          },
          metadata: Gs
        }, Vj, Fj), (0, fs.h)(null, null, cs, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: ss => "sideOrientation" in ss,
            get: ss => ss.sideOrientation,
            set: (ss, ds) => {
              ss.sideOrientation = ds
            }
          },
          metadata: Gs
        }, ij, Oj), (0, fs.h)(null, null, Hs, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_alphaMode" in ss,
            get: ss => ss._alphaMode,
            set: (ss, ds) => {
              ss._alphaMode = ds
            }
          },
          metadata: Gs
        }, pj, uj), (0, fs.h)(null, null, vs, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: ss => "_needDepthPrePass" in ss,
            get: ss => ss._needDepthPrePass,
            set: (ss, ds) => {
              ss._needDepthPrePass = ds
            }
          },
          metadata: Gs
        }, gj, ej), (0, fs.h)(null, null, Us, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableDepthWrite" in ss,
            get: ss => ss.disableDepthWrite,
            set: (ss, ds) => {
              ss.disableDepthWrite = ds
            }
          },
          metadata: Gs
        }, Rj, Sj), (0, fs.h)(null, null, Ts, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableColorWrite" in ss,
            get: ss => ss.disableColorWrite,
            set: (ss, ds) => {
              ss.disableColorWrite = ds
            }
          },
          metadata: Gs
        }, bj, Wj), (0, fs.h)(null, null, ys, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceDepthWrite" in ss,
            get: ss => ss.forceDepthWrite,
            set: (ss, ds) => {
              ss.forceDepthWrite = ds
            }
          },
          metadata: Gs
        }, cj, Hj), (0, fs.h)(null, null, Zs, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: ss => "depthFunction" in ss,
            get: ss => ss.depthFunction,
            set: (ss, ds) => {
              ss.depthFunction = ds
            }
          },
          metadata: Gs
        }, vj, Uj), (0, fs.h)(null, null, Cs, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "separateCullingPass" in ss,
            get: ss => ss.separateCullingPass,
            set: (ss, ds) => {
              ss.separateCullingPass = ds
            }
          },
          metadata: Gs
        }, Tj, yj), (0, fs.h)(null, null, As, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "_fogEnabled" in ss,
            get: ss => ss._fogEnabled,
            set: (ss, ds) => {
              ss._fogEnabled = ds
            }
          },
          metadata: Gs
        }, Zj, Cj), (0, fs.h)(null, null, zs, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: ss => "pointSize" in ss,
            get: ss => ss.pointSize,
            set: (ss, ds) => {
              ss.pointSize = ds
            }
          },
          metadata: Gs
        }, Aj, zj), (0, fs.h)(null, null, as, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "zOffset" in ss,
            get: ss => ss.zOffset,
            set: (ss, ds) => {
              ss.zOffset = ds
            }
          },
          metadata: Gs
        }, aj, lj), (0, fs.h)(null, null, ls, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: ss => "zOffsetUnits" in ss,
            get: ss => ss.zOffsetUnits,
            set: (ss, ds) => {
              ss.zOffsetUnits = ds
            }
          },
          metadata: Gs
        }, oj, mj), (0, fs.h)(null, null, Qs, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: ss => "_isVertexOutputInvariant" in ss,
            get: ss => ss._isVertexOutputInvariant,
            set: (ss, ds) => {
              ss._isVertexOutputInvariant = ds
            }
          },
          metadata: Gs
        }, Ij, Qj), Gs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Gs
        })
      })(), ss.TriangleFillMode = 0, ss.WireFrameFillMode = 1, ss.PointFillMode = 2, ss.PointListDrawMode = 3, ss.LineListDrawMode = 4, ss.LineLoopDrawMode = 5, ss.LineStripDrawMode = 6, ss.TriangleStripDrawMode = 7, ss.TriangleFanDrawMode = 8, ss.ClockWiseSideOrientation = 0, ss.CounterClockWiseSideOrientation = 1, ss.ImageProcessingDirtyFlag = 64, ss.TextureDirtyFlag = 1, ss.LightDirtyFlag = 2, ss.FresnelDirtyFlag = 4, ss.AttributesDirtyFlag = 8, ss.MiscDirtyFlag = 16, ss.PrePassDirtyFlag = 32, ss.AllDirtyFlag = 127, ss.MATERIAL_OPAQUE = 0, ss.MATERIAL_ALPHATEST = 1, ss.MATERIAL_ALPHABLEND = 2, ss.MATERIAL_ALPHATESTANDBLEND = 3, ss.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, ss.MATERIAL_NORMALBLENDMETHOD_RNM = 1, ss.LIGHTFALLOFF_PHYSICAL = 0, ss.LIGHTFALLOFF_GLTF = 1, ss.LIGHTFALLOFF_STANDARD = 2, ss.OnEventObservable = new Ys.c, ss.ForceVertexOutputInvariant = !1, ss._AllDirtyCallBack = ss => ss.markAllAsDirty(), ss._ImageProcessingDirtyCallBack = ss => ss.markAsImageProcessingDirty(), ss._TextureDirtyCallBack = ss => ss.markAsTexturesDirty(), ss._FresnelDirtyCallBack = ss => ss.markAsFresnelDirty(), ss._MiscDirtyCallBack = ss => ss.markAsMiscDirty(), ss._PrePassDirtyCallBack = ss => ss.markAsPrePassDirty(), ss._LightsDirtyCallBack = ss => ss.markAsLightDirty(), ss._AttributeDirtyCallBack = ss => ss.markAsAttributesDirty(), ss._FresnelAndMiscDirtyCallBack = ds => {
        ss._FresnelDirtyCallBack(ds), ss._MiscDirtyCallBack(ds)
      }, ss._TextureAndMiscDirtyCallBack = ds => {
        ss._TextureDirtyCallBack(ds), ss._MiscDirtyCallBack(ds)
      }, ss._DirtyCallbackArray = [], ss._RunDirtyCallBacks = ds => {
        for (const xs of ss._DirtyCallbackArray) xs(ds)
      }, ss
    })();
    Object.getOwnPropertyDescriptor(Os.prototype, "pluginManager") || Object.defineProperty(Os.prototype, "pluginManager", (0, is.f)("Material", "pluginManager"))
  },
  44075: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(43623);
    class Bs {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(ss) {
        this._DiffuseTextureEnabled !== ss && (this._DiffuseTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(ss) {
        this._BaseWeightTextureEnabled !== ss && (this._BaseWeightTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(ss) {
        this._BaseDiffuseRoughnessTextureEnabled !== ss && (this._BaseDiffuseRoughnessTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(ss) {
        this._DetailTextureEnabled !== ss && (this._DetailTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(ss) {
        this._DecalMapEnabled !== ss && (this._DecalMapEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(ss) {
        this._AmbientTextureEnabled !== ss && (this._AmbientTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(ss) {
        this._OpacityTextureEnabled !== ss && (this._OpacityTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(ss) {
        this._ReflectionTextureEnabled !== ss && (this._ReflectionTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(ss) {
        this._EmissiveTextureEnabled !== ss && (this._EmissiveTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(ss) {
        this._SpecularTextureEnabled !== ss && (this._SpecularTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(ss) {
        this._BumpTextureEnabled !== ss && (this._BumpTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(ss) {
        this._LightmapTextureEnabled !== ss && (this._LightmapTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(ss) {
        this._RefractionTextureEnabled !== ss && (this._RefractionTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(ss) {
        this._ColorGradingTextureEnabled !== ss && (this._ColorGradingTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(ss) {
        this._FresnelEnabled !== ss && (this._FresnelEnabled = ss, fs.e.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(ss) {
        this._ClearCoatTextureEnabled !== ss && (this._ClearCoatTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(ss) {
        this._ClearCoatBumpTextureEnabled !== ss && (this._ClearCoatBumpTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(ss) {
        this._ClearCoatTintTextureEnabled !== ss && (this._ClearCoatTintTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(ss) {
        this._SheenTextureEnabled !== ss && (this._SheenTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(ss) {
        this._AnisotropicTextureEnabled !== ss && (this._AnisotropicTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(ss) {
        this._ThicknessTextureEnabled !== ss && (this._ThicknessTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(ss) {
        this._RefractionIntensityTextureEnabled !== ss && (this._RefractionIntensityTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(ss) {
        this._TranslucencyIntensityTextureEnabled !== ss && (this._TranslucencyIntensityTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(ss) {
        this._TranslucencyColorTextureEnabled !== ss && (this._TranslucencyColorTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(ss) {
        this._IridescenceTextureEnabled !== ss && (this._IridescenceTextureEnabled = ss, fs.e.MarkAllMaterialsAsDirty(1))
      }
    }
    Bs._DiffuseTextureEnabled = !0, Bs._BaseWeightTextureEnabled = !0, Bs._BaseDiffuseRoughnessTextureEnabled = !0, Bs._DetailTextureEnabled = !0, Bs._DecalMapEnabled = !0, Bs._AmbientTextureEnabled = !0, Bs._OpacityTextureEnabled = !0, Bs._ReflectionTextureEnabled = !0, Bs._EmissiveTextureEnabled = !0, Bs._SpecularTextureEnabled = !0, Bs._BumpTextureEnabled = !0, Bs._LightmapTextureEnabled = !0, Bs._RefractionTextureEnabled = !0, Bs._ColorGradingTextureEnabled = !0, Bs._FresnelEnabled = !0, Bs._ClearCoatTextureEnabled = !0, Bs._ClearCoatBumpTextureEnabled = !0, Bs._ClearCoatTintTextureEnabled = !0, Bs._SheenTextureEnabled = !0, Bs._AnisotropicTextureEnabled = !0, Bs._ThicknessTextureEnabled = !0, Bs._RefractionIntensityTextureEnabled = !0, Bs._TranslucencyIntensityTextureEnabled = !0, Bs._TranslucencyColorTextureEnabled = !0, Bs._IridescenceTextureEnabled = !0
  },
  44060: (ss, ds, xs) => {
    xs.d(ds, {
      $: () => As,
      A: () => Vs,
      Ab: () => Ms,
      D: () => Fs,
      Eb: () => Ls,
      H: () => us,
      K: () => vs,
      M: () => gs,
      Q: () => cs,
      S: () => Hs,
      W: () => ws,
      Y: () => Ks,
      Z: () => ms,
      db: () => Zs,
      e: () => Ts,
      fb: () => ys,
      i: () => es,
      jb: () => ps,
      l: () => Ns,
      mb: () => Us,
      p: () => is,
      pb: () => Is,
      qb: () => Qs,
      sb: () => ks,
      t: () => Os,
      v: () => Ws,
      vb: () => ts,
      z: () => rs,
      zb: () => ns
    });
    var fs = xs(42004),
      Bs = xs(40293),
      Gs = xs(43916),
      Ys = xs(44066),
      Xs = xs(44075);

    function rs(ss, ds, xs) {
      if (!ss || ss.LOGARITHMICDEPTH || ss.indexOf && ss.indexOf("LOGARITHMICDEPTH") >= 0) {
        const ss = xs.activeCamera;
        1 === ss.mode && fs.d.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), ds.setFloat("logarithmicDepthConstant", 2 / (Math.log(ss.maxZ + 1) / Math.LN2))
      }
    }
    const Es = {
        r: 0,
        g: 0,
        b: 0
      },
      qs = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function Ns(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      xs && ss.fogEnabled && (!ds || ds.applyFog) && 0 !== ss.fogMode && (xs.setFloat4("vFogInfos", ss.fogMode, ss.fogStart, ss.fogEnd, ss.fogDensity), fs ? (ss.fogColor.toLinearSpaceToRef(Es, ss.IK().useExactSrgbConversions), xs.setColor3("vFogColor", Es)) : xs.setColor3("vFogColor", ss.fogColor))
    }

    function Ks(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
      const Ns = ss.numMaxInfluencers || ss.numInfluencers;
      return Ns <= 0 ? 0 : (ds.push("#define MORPHTARGETS"), ss.hasPositions && ds.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), ss.hasNormals && ds.push("#define MORPHTARGETTEXTURE_HASNORMALS"), ss.hasTangents && ds.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), ss.hasUVs && ds.push("#define MORPHTARGETTEXTURE_HASUVS"), ss.hasUV2s && ds.push("#define MORPHTARGETTEXTURE_HASUV2S"), ss.hasColors && ds.push("#define MORPHTARGETTEXTURE_HASCOLORS"), ss.supportsPositions && Bs && ds.push("#define MORPHTARGETS_POSITION"), ss.supportsNormals && Gs && ds.push("#define MORPHTARGETS_NORMAL"), ss.supportsTangents && Ys && ds.push("#define MORPHTARGETS_TANGENT"), ss.supportsUVs && Xs && ds.push("#define MORPHTARGETS_UV"), ss.supportsUV2s && rs && ds.push("#define MORPHTARGETS_UV2"), ss.supportsColors && Es && ds.push("#define MORPHTARGETS_COLOR"), ds.push("#define NUM_MORPH_INFLUENCERS " + Ns), ss.isUsingTextureForTargets && ds.push("#define MORPHTARGETS_TEXTURE"), qs.NUM_MORPH_INFLUENCERS = Ns, qs.NORMAL = Gs, qs.TANGENT = Ys, qs.UV = Xs, qs.UV2 = rs, qs.COLOR = Es, ws(xs, fs, qs, Bs), Ns)
    }

    function ws(ss, ds, xs) {
      let Gs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Ys = xs.NUM_MORPH_INFLUENCERS;
      if (Ys > 0 && Bs.c.LastCreatedEngine) {
        const Xs = Bs.c.LastCreatedEngine.getCaps().maxVertexAttribs,
          rs = ds.morphTargetManager;
        if (rs?.isUsingTextureForTargets) return;
        const Es = rs && rs.supportsPositions && Gs,
          qs = rs && rs.supportsNormals && xs.NORMAL,
          Ns = rs && rs.supportsTangents && xs.TANGENT,
          Ks = rs && rs.supportsUVs && xs.UV1,
          ws = rs && rs.supportsUV2s && xs.UV2,
          Ls = rs && rs.supportsColors && xs.VERTEXCOLOR;
        for (let xs = 0; xs < Ys; xs++) Es && ss.push("position" + xs), qs && ss.push("normal" + xs), Ns && ss.push("tangent" + xs), Ks && ss.push("uv_" + xs), ws && ss.push("uv2_" + xs), Ls && ss.push("color" + xs), ss.length > Xs && fs.d.Error("Cannot add more vertex attributes for mesh " + ds.name)
      }
    }

    function Ls(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      ss.push("world0"), ss.push("world1"), ss.push("world2"), ss.push("world3"), ds && (ss.push("previousWorld0"), ss.push("previousWorld1"), ss.push("previousWorld2"), ss.push("previousWorld3"))
    }

    function Vs(ss, ds) {
      const xs = ss.morphTargetManager;
      ss && xs && ds.setFloatArray("morphTargetInfluences", xs.influences)
    }

    function Fs(ss, ds) {
      ds.bindToEffect(ss, "Scene")
    }

    function is(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        rs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Es = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        qs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Ns = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        Ks = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (ss.texturesEnabled && Bs && Xs.b.ReflectionTextureEnabled) {
        if (xs.Qxs("reflectionMatrix", Bs.getReflectionTextureMatrix()), xs.updateFloat2("vReflectionInfos", Bs.level * ss.iblIntensity, Ks), rs && Bs.boundingBoxSize) {
          const ss = Bs;
          xs.updateVector3("vReflectionPosition", ss.boundingBoxPosition), xs.updateVector3("vReflectionSize", ss.boundingBoxSize)
        }
        if (Gs) {
          const ss = Bs.getSize().width;
          xs.updateFloat2("vReflectionFilteringInfo", ss, Math.log2(ss))
        }
        if (qs && !ds.USEIRRADIANCEMAP) {
          const ss = Bs.sphericalPolynomial;
          if (ds.USESPHERICALFROMREFLECTIONMAP && ss)
            if (ds.SPHERICAL_HARMONICS) {
              const ds = ss.preScaledHarmonics;
              xs.updateVector3("vSphericalL00", ds.l00), xs.updateVector3("vSphericalL1_1", ds.l1_1), xs.updateVector3("vSphericalL10", ds.l10), xs.updateVector3("vSphericalL11", ds.l11), xs.updateVector3("vSphericalL2_2", ds.l2_2), xs.updateVector3("vSphericalL2_1", ds.l2_1), xs.updateVector3("vSphericalL20", ds.l20), xs.updateVector3("vSphericalL21", ds.l21), xs.updateVector3("vSphericalL22", ds.l22)
            } else xs.updateFloat3("vSphericalX", ss.x.x, ss.x.y, ss.x.z), xs.updateFloat3("vSphericalY", ss.y.x, ss.y.y, ss.y.z), xs.updateFloat3("vSphericalZ", ss.z.x, ss.z.y, ss.z.z), xs.updateFloat3("vSphericalXX_ZZ", ss.xx.x - ss.zz.x, ss.xx.y - ss.zz.y, ss.xx.z - ss.zz.z), xs.updateFloat3("vSphericalYY_ZZ", ss.yy.x - ss.zz.x, ss.yy.y - ss.zz.y, ss.yy.z - ss.zz.z), xs.updateFloat3("vSphericalZZ", ss.zz.x, ss.zz.y, ss.zz.z), xs.updateFloat3("vSphericalXY", ss.xy.x, ss.xy.y, ss.xy.z), xs.updateFloat3("vSphericalYZ", ss.yz.x, ss.yz.y, ss.yz.z), xs.updateFloat3("vSphericalZX", ss.zx.x, ss.zx.y, ss.zx.z)
        } else Es && ds.USEIRRADIANCEMAP && ds.USE_IRRADIANCE_DOMINANT_DIRECTION && Bs.irradianceTexture && xs.updateVector3("vReflectionDominantDirection", Bs.irradianceTexture._dominantDirection);
        Ys && xs.updateFloat3("vReflectionMicrosurfaceInfos", Bs.getSize().width, Bs.lodGenerationScale, Bs.lodGenerationOffset)
      }
      Ns && xs.updateColor3("vReflectionColor", fs)
    }

    function Os(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (fs && Xs.b.ReflectionTextureEnabled) {
        ds.LODBASEDMICROSFURACE ? xs.setTexture("reflectionSampler", fs) : (xs.setTexture("reflectionSampler", fs._lodTextureMid || fs), xs.setTexture("reflectionSamplerLow", fs._lodTextureLow || fs), xs.setTexture("reflectionSamplerHigh", fs._lodTextureHigh || fs)), ds.USEIRRADIANCEMAP && xs.setTexture("irradianceSampler", fs.irradianceTexture);
        const Gs = ss.iblCdfGenerator;
        Bs && Gs && xs.setTexture("icdfSampler", Gs.getIcdfTexture())
      }
    }

    function ps(ss, ds, xs) {
      ds._needUVs = !0, ds[xs] = !0, ss.optimizeUVAllocation && ss.getTextureMatrix().isIdentityAs3x2() ? (ds[xs + "DIRECTUV"] = ss.coordinatesIndex + 1, ds["MAINUV" + (ss.coordinatesIndex + 1)] = !0) : ds[xs + "DIRECTUV"] = 0
    }

    function us(ss, ds, xs) {
      const fs = ss.getTextureMatrix();
      ds.Qxs(xs + "Matrix", fs)
    }

    function gs(ss, ds, xs) {
      xs.BAKED_VERTEX_ANIMATION_TEXTURE && xs.INSTANCES && ss.push("bakedVertexAnimationSettingsInstanced")
    }

    function es(ss, ds, xs) {
      var fs;
      if (ds && ss && (ss.computeBonesUsingShaders && ds._bonesComputationForcedToCPU && (ss.computeBonesUsingShaders = !1), ss.useBones && ss.computeBonesUsingShaders && ss.skeleton)) {
        const Bs = ss.skeleton;
        if (Bs.isUsingTextureForMatrices && ds.getUniformIndex("boneTextureInfo") > -1) {
          const xs = Bs.getTransformMatrixTexture(ss);
          ds.setTexture("boneSampler", xs), ds.setFloat2("boneTextureInfo", Bs._textureWidth, Bs._textureHeight)
        } else {
          const Gs = Bs.getTransformMatrices(ss);
          Gs && (ds.setMatrices("mBones", Gs), xs && ss.x_().prePassRenderer && ss.x_().prePassRenderer.getIndex(2) && (xs.previousBones[ss.uniqueId] || (xs.previousBones[ss.uniqueId] = Gs.slice()), ds.setMatrices("mPreviousBones", xs.previousBones[ss.uniqueId]), fs = Gs, xs.previousBones[ss.uniqueId].set(fs)))
        }
      }
    }

    function Rs(ss, ds, xs, fs, Bs) {
      let Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      ss._bindLight(ds, xs, fs, Bs, Gs)
    }
    const Ss = 4,
      bs = new WeakMap;

    function Ws(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const Gs = Math.min(ds.lightSources.length, Bs);
      for (let Ys = 0; Ys < Gs; Ys++) {
        Rs(ds.lightSources[Ys], Ys, ss, xs, "boolean" === typeof fs ? fs : fs.SPECULARTERM, ds.receiveShadows)
      }
    }

    function cs(ss, ds, xs, fs) {
      xs.NUM_BONE_INFLUENCERS > 0 && (fs.addCPUSkinningFallback(0, ds), ss.push("matricesIndices"), ss.push("matricesWeights"), xs.NUM_BONE_INFLUENCERS > 4 && (ss.push("matricesIndicesExtra"), ss.push("matricesWeightsExtra")))
    }

    function Hs(ss, ds) {
      (ds.INSTANCES || ds.THIN_INSTANCES) && Ls(ss, !!ds.PREPASS_VELOCITY), ds.INSTANCESCOLOR && ss.push("instanceColor")
    }

    function vs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Bs = 0;
      for (let Gs = 0; Gs < xs && ss["LIGHT" + Gs]; Gs++) Gs > 0 && (Bs = fs + Gs, ds.addFallback(Bs, "LIGHT" + Gs)), ss.SHADOWS || (ss["SHADOW" + Gs] && ds.addFallback(fs, "SHADOW" + Gs), ss["SHADOWPCF" + Gs] && ds.addFallback(fs, "SHADOWPCF" + Gs), ss["SHADOWPCSS" + Gs] && ds.addFallback(fs, "SHADOWPCSS" + Gs), ss["SHADOWPOISSON" + Gs] && ds.addFallback(fs, "SHADOWPOISSON" + Gs), ss["SHADOWESM" + Gs] && ds.addFallback(fs, "SHADOWESM" + Gs), ss["SHADOWCLOSEESM" + Gs] && ds.addFallback(fs, "SHADOWCLOSEESM" + Gs));
      return Bs
    }

    function Us(ss, ds, xs, fs, Bs, Gs, Ys) {
      let Xs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        rs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Es = arguments.length > 9 ? arguments[9] : void 0,
        qs = arguments.length > 10 ? arguments[10] : void 0;
      if (Ys._areMiscDirty) {
        Ys.LOGARITHMICDEPTH = xs, Ys.POINTSIZE = fs, Ys.FOG = Bs && function(ss, ds) {
          return ds.fogEnabled && ss.applyFog && 0 !== ds.fogMode
        }(ss, ds), Ys.NONUNIFORMSCALING = ss.nonUniformScaling, Ys.ALPHATEST = Gs, Ys.DECAL_AFTER_DETAIL = Xs, Ys.USE_VERTEX_PULLING = rs, Ys.RIGHT_HANDED = ds.useRightHandedSystem;
        const Ns = rs ? Es?.geometry?.getIndexBuffer() : null,
          Ks = !!Es && Es.isUnIndexed;
        Ys.VERTEX_PULLING_USE_INDEX_BUFFER = !!Ns && !Ks, Ys.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!Ns || Ks) && Ns.is32Bits, Ys.VERTEXOUTPUT_INVARIANT = !!qs
      }
    }

    function Ts(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!ss.lightsEnabled || fs) return !0;
      const Bs = ds.lightSources,
        Gs = Math.min(Bs.length, xs);
      for (let Ys = 0; Ys < Gs; Ys++)
        if (!Bs[Ys].areLightTexturesReady()) return !1;
      return !0
    }

    function ys(ss, ds, xs, Bs) {
      let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!xs._areLightsDirty) return xs._needNormals;
      const Xs = Gs;
      Gs = function(ss, ds) {
        const xs = ss.IK().getCaps().maxUniformBuffersPerShaderStage;
        if (null == xs) return ds;
        const fs = Math.max(xs - Ss, 1);
        return Math.min(ds, fs)
      }(ss, Gs);
      let rs = 0;
      const Es = {
        needNormals: xs._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (ss.lightsEnabled && !Ys) {
        ds.lightSources.length > Gs && Gs < Xs && function(ss, ds, xs, Bs) {
          let Gs = bs.get(ss);
          Gs || (Gs = new Set, bs.set(ss, Gs)), Gs.has(Bs) || (Gs.add(Bs), fs.d.Warn(`maxSimultaneousLights is ${ds} but this engine supports at most ${xs} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${Bs} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${Bs+Ss} uniform buffers, over the device limit of ${ss.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${xs}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${xs} or less to silence this warning.`))
        }(ss.IK(), Xs, Gs, Math.min(ds.lightSources.length, Xs));
        for (const fs of ds.lightSources)
          if (Cs(ss, ds, fs, rs, xs, Bs, Es), rs++, rs === Gs) break
      }
      xs.SPECULARTERM = Es.specularEnabled, xs.SHADOWS = Es.shadowEnabled;
      const qs = Math.max(Gs, xs.MAXLIGHTCOUNT || 0);
      for (let fs = rs; fs < qs; fs++) void 0 !== xs["LIGHT" + fs] && (xs["LIGHT" + fs] = !1, xs["HEMILIGHT" + fs] = !1, xs["POINTLIGHT" + fs] = !1, xs["DIRLIGHT" + fs] = !1, xs["SPOTLIGHT" + fs] = !1, xs["AREALIGHT" + fs] = !1, xs["CLUSTLIGHT" + fs] = !1, xs["SHADOW" + fs] = !1, xs["SHADOWCSM" + fs] = !1, xs["SHADOWCSMDEBUG" + fs] = !1, xs["SHADOWCSMNUM_CASCADES" + fs] = !1, xs["SHADOWCSMUSESHADOWMAXZ" + fs] = !1, xs["SHADOWCSMNOBLEND" + fs] = !1, xs["SHADOWCSM_RIGHTHANDED" + fs] = !1, xs["SHADOWPCF" + fs] = !1, xs["SHADOWPCSS" + fs] = !1, xs["SHADOWPOISSON" + fs] = !1, xs["SHADOWESM" + fs] = !1, xs["SHADOWCLOSEESM" + fs] = !1, xs["SHADOWCUBE" + fs] = !1, xs["SHADOWLOWQUALITY" + fs] = !1, xs["SHADOWMEDIUMQUALITY" + fs] = !1);
      xs.LIGHTCOUNT = rs, xs.MAXLIGHTCOUNT = Gs;
      const Ns = ss.IK().getCaps();
      return void 0 === xs.SHADOWFLOAT && (Es.needRebuild = !0), xs.SHADOWFLOAT = Es.shadowEnabled && (Ns.textureFloatRender && Ns.textureFloatLinearFiltering || Ns.textureHalfFloatRender && Ns.textureHalfFloatLinearFiltering), xs.LIGHTMAPEXCLUDED = Es.lightmapMode, Es.needRebuild && xs.rebuild(), Es.needNormals
    }

    function Zs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (ds && Xs.b.ReflectionTextureEnabled) {
        if (!ds.isReadyOrNotBlocking()) return !1;
        xs._needNormals = !0, xs.REFLECTION = !0, xs.GAMMAREFLECTION = ds.gammaSpace, xs.RGBDREFLECTION = ds.isRGBD, xs.LODINREFLECTIONALPHA = ds.lodLevelInAlpha, xs.LINEARSPECULARREFLECTION = ds.linearSpecularLOD, xs.USEIRRADIANCEMAP = !1, xs.LODBASEDMICROSFURACE = ss.IK().getCaps().textureLOD;
        const Ys = ss.IK();
        switch (fs && Bs > 0 ? (xs.NUM_SAMPLES = "" + Bs, Ys._features.needTypeSuffixInShaderConstants && (xs.NUM_SAMPLES = xs.NUM_SAMPLES + "u"), xs.REALTIME_FILTERING = !0, ss.iblCdfGenerator && (xs.IBL_CDF_FILTERING = !0)) : xs.REALTIME_FILTERING = !1, xs.INVERTCUBICMAP = 6 === ds.coordinatesMode, xs.REFLECTIONMAP_3D = ds.isCube, xs.REFLECTIONMAP_OPPOSITEZ = xs.REFLECTIONMAP_3D && ss.useRightHandedSystem ? !ds.invertZ : ds.invertZ, xs.REFLECTIONMAP_CUBIC = !1, xs.REFLECTIONMAP_EXPLICIT = !1, xs.REFLECTIONMAP_PLANAR = !1, xs.REFLECTIONMAP_PROJECTION = !1, xs.REFLECTIONMAP_SKYBOX = !1, xs.REFLECTIONMAP_SPHERICAL = !1, xs.REFLECTIONMAP_EQUIRECTANGULAR = !1, xs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, xs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, ds.coordinatesMode) {
          case 0:
            xs.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            xs.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            xs.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            xs.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            xs.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            xs.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            xs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            xs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            xs.REFLECTIONMAP_CUBIC = !0, xs.USE_LOCAL_REFLECTIONMAP_CUBIC = !!ds.boundingBoxSize
        }
        5 !== ds.coordinatesMode && (ds.irradianceTexture ? (xs.USEIRRADIANCEMAP = !0, xs.USESPHERICALFROMREFLECTIONMAP = !1, xs.USESPHERICALINVERTEX = !1, ds.irradianceTexture._dominantDirection ? xs.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : xs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : ds.isCube && (xs.USESPHERICALFROMREFLECTIONMAP = !0, xs.USEIRRADIANCEMAP = !1, xs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, xs.USESPHERICALINVERTEX = Gs))
      } else xs.REFLECTION = !1, xs.REFLECTIONMAP_3D = !1, xs.REFLECTIONMAP_SPHERICAL = !1, xs.REFLECTIONMAP_PLANAR = !1, xs.REFLECTIONMAP_CUBIC = !1, xs.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, xs.REFLECTIONMAP_PROJECTION = !1, xs.REFLECTIONMAP_SKYBOX = !1, xs.REFLECTIONMAP_EXPLICIT = !1, xs.REFLECTIONMAP_EQUIRECTANGULAR = !1, xs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, xs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, xs.INVERTCUBICMAP = !1, xs.USESPHERICALFROMREFLECTIONMAP = !1, xs.USEIRRADIANCEMAP = !1, xs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, xs.USESPHERICALINVERTEX = !1, xs.REFLECTIONMAP_OPPOSITEZ = !1, xs.LODINREFLECTIONALPHA = !1, xs.GAMMAREFLECTION = !1, xs.RGBDREFLECTION = !1, xs.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function Cs(ss, ds, xs, fs, Bs, Ys, Xs) {
      switch (Xs.needNormals = !0, void 0 === Bs["LIGHT" + fs] && (Xs.needRebuild = !0), Bs["LIGHT" + fs] = !0, Bs["SPOTLIGHT" + fs] = !1, Bs["HEMILIGHT" + fs] = !1, Bs["POINTLIGHT" + fs] = !1, Bs["DIRLIGHT" + fs] = !1, Bs["AREALIGHT" + fs] = !1, Bs["CLUSTLIGHT" + fs] = !1, xs.prepareLightSpecificDefines(Bs, fs), Bs["LIGHT_FALLOFF_PHYSICAL" + fs] = !1, Bs["LIGHT_FALLOFF_GLTF" + fs] = !1, Bs["LIGHT_FALLOFF_STANDARD" + fs] = !1, xs.falloffType) {
        case Gs.d.FALLOFF_GLTF:
          Bs["LIGHT_FALLOFF_GLTF" + fs] = !0;
          break;
        case Gs.d.FALLOFF_PHYSICAL:
          Bs["LIGHT_FALLOFF_PHYSICAL" + fs] = !0;
          break;
        case Gs.d.FALLOFF_STANDARD:
          Bs["LIGHT_FALLOFF_STANDARD" + fs] = !0
      }
      if (Ys && !xs.specular.equalsFloats(0, 0, 0) && (Xs.specularEnabled = !0), Bs["SHADOW" + fs] = !1, Bs["SHADOWCSM" + fs] = !1, Bs["SHADOWCSMDEBUG" + fs] = !1, Bs["SHADOWCSMNUM_CASCADES" + fs] = !1, Bs["SHADOWCSMUSESHADOWMAXZ" + fs] = !1, Bs["SHADOWCSMNOBLEND" + fs] = !1, Bs["SHADOWCSM_RIGHTHANDED" + fs] = !1, Bs["SHADOWPCF" + fs] = !1, Bs["SHADOWPCSS" + fs] = !1, Bs["SHADOWPOISSON" + fs] = !1, Bs["SHADOWESM" + fs] = !1, Bs["SHADOWCLOSEESM" + fs] = !1, Bs["SHADOWCUBE" + fs] = !1, Bs["SHADOWLOWQUALITY" + fs] = !1, Bs["SHADOWMEDIUMQUALITY" + fs] = !1, ds && ds.receiveShadows && ss.shadowsEnabled && xs.shadowEnabled) {
        const ds = xs.getShadowGenerator(ss.activeCamera) ?? xs.getShadowGenerator();
        if (ds) {
          const ss = ds.getShadowMap();
          ss && ss.renderList && ss.renderList.length > 0 && (Xs.shadowEnabled = !0, ds.prepareDefines(Bs, fs))
        }
      }
      xs.lightmapMode != Gs.d.LIGHTMAP_DEFAULT ? (Xs.lightmapMode = !0, Bs["LIGHTMAPEXCLUDED" + fs] = !0, Bs["LIGHTMAPNOSPECULAR" + fs] = xs.lightmapMode == Gs.d.LIGHTMAP_SHADOWSONLY) : (Bs["LIGHTMAPEXCLUDED" + fs] = !1, Bs["LIGHTMAPNOSPECULAR" + fs] = !1)
    }

    function As(ss, ds, xs, fs, Bs) {
      let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Xs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        rs = function(ss, ds) {
          let xs = !1;
          if (ss.activeCamera) {
            const fs = ds.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              Bs = ds.CAMERA_PERSPECTIVE ? 1 : 0,
              Gs = 1 === ss.activeCamera.mode ? 1 : 0,
              Ys = 0 === ss.activeCamera.mode ? 1 : 0;
            (fs ^ Gs || Bs ^ Ys) && (ds.CAMERA_ORTHOGRAPHIC = 1 === Gs, ds.CAMERA_PERSPECTIVE = 1 === Ys, xs = !0)
          }
          return xs
        }(ss, fs);
      !1 !== Gs && (rs = (0, Ys.j)(xs, ss, fs)), fs.DEPTHPREPASS !== !ds.getColorWrite() && (fs.DEPTHPREPASS = !fs.DEPTHPREPASS, rs = !0), fs.INSTANCES !== Bs && (fs.INSTANCES = Bs, rs = !0), fs.THIN_INSTANCES !== Xs && (fs.THIN_INSTANCES = Xs, rs = !0), rs && fs.markAsUnprocessed()
    }
    const zs = 40,
      as = 64,
      ls = new WeakMap,
      os = new WeakSet;

    function ms(ss, ds, xs, Bs) {
      let Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        Xs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!ds._areAttributesDirty && ds._needNormals === ds._normals && ds._needUVs === ds._uvs) return !1;
      ds._normals = ds._needNormals, ds._uvs = ds._needUVs, ds.NORMAL = ds._needNormals && ss.isVerticesDataPresent("normal"), ds._needNormals && ss.isVerticesDataPresent("tangent") && (ds.TANGENT = !0);
      for (let fs = 1; fs <= 6; ++fs) ds["UV" + fs] = !!ds._needUVs && ss.isVerticesDataPresent(`uv${1===fs?"":fs}`);
      if (xs) {
        const xs = ss.useVertexColors && ss.isVerticesDataPresent("color");
        ds.VERTEXCOLOR = xs, ds.VERTEXALPHA = ss.hasVertexAlpha && xs && Ys
      }
      return ss.isVerticesDataPresent("instanceColor") && (ss.LEs || ss.hasThinInstances) && (ds.INSTANCESCOLOR = !0), Bs && function(ss, ds) {
        if (ss.useBones && ss.computeBonesUsingShaders && ss.skeleton) {
          ds.NUM_BONE_INFLUENCERS = ss.numBoneInfluencers;
          const xs = void 0 !== ds.BONETEXTURE;
          if (ss.skeleton.isUsingTextureForMatrices && xs) ds.BONETEXTURE = !0;
          else {
            ds.BonesPerMesh = ss.skeleton.bones.length + 1, ds.BONETEXTURE = !xs && void 0;
            const Bs = ss.x_(),
              Gs = Bs.prePassRenderer;
            if (Gs && Gs.enabled) {
              const xs = -1 === Gs.excludedSkinnedMesh.indexOf(ss);
              ds.BONES_VELOCITY_ENABLED = xs
            }
            const Ys = !0 === ds.MULTIVIEW,
              Xs = 2 * ds.BonesPerMesh + (Ys ? 1 : 0);
            if (ls.get(ss.skeleton) !== Xs) {
              ls.set(ss.skeleton, Xs);
              const xs = Bs.IK().getCaps().maxVertexUniformVectors;
              if (xs && !os.has(ss.skeleton)) {
                const Bs = 4 * ds.BonesPerMesh,
                  Gs = Ys ? as : zs,
                  Xs = Math.max(xs - Gs, 0);
                (Bs > Xs || Ys && 3 * Bs > xs) && (os.add(ss.skeleton), fs.d.Warn(`Skeleton "${ss.skeleton.name}": ${ss.skeleton.bones.length} bones stored as vertex uniforms use ${Bs} of ~${Xs} usable uniform vectors${Ys?" (multiview)":""} on a device reporting ${xs}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else ds.NUM_BONE_INFLUENCERS = 0, ds.BonesPerMesh = 0, void 0 !== ds.BONETEXTURE && (ds.BONETEXTURE = !1)
      }(ss, ds), Gs && function(ss, ds) {
        const xs = ss.morphTargetManager;
        xs ? (ds.MORPHTARGETS_UV = xs.supportsUVs && ds.UV1, ds.MORPHTARGETS_UV2 = xs.supportsUV2s && ds.UV2, ds.MORPHTARGETS_TANGENT = xs.supportsTangents && ds.TANGENT, ds.MORPHTARGETS_NORMAL = xs.supportsNormals && ds.NORMAL, ds.MORPHTARGETS_POSITION = xs.supportsPositions, ds.MORPHTARGETS_COLOR = xs.supportsColors, ds.MORPHTARGETTEXTURE_HASUVS = xs.hasUVs, ds.MORPHTARGETTEXTURE_HASUV2S = xs.hasUV2s, ds.MORPHTARGETTEXTURE_HASTANGENTS = xs.hasTangents, ds.MORPHTARGETTEXTURE_HASNORMALS = xs.hasNormals, ds.MORPHTARGETTEXTURE_HASPOSITIONS = xs.hasPositions, ds.MORPHTARGETTEXTURE_HASCOLORS = xs.hasColors, ds.NUM_MORPH_INFLUENCERS = xs.numMaxInfluencers || xs.numInfluencers, ds.MORPHTARGETS = ds.NUM_MORPH_INFLUENCERS > 0, ds.MORPHTARGETS_TEXTURE = xs.isUsingTextureForTargets) : (ds.MORPHTARGETS_UV = !1, ds.MORPHTARGETS_UV2 = !1, ds.MORPHTARGETS_TANGENT = !1, ds.MORPHTARGETS_NORMAL = !1, ds.MORPHTARGETS_POSITION = !1, ds.MORPHTARGETS_COLOR = !1, ds.MORPHTARGETTEXTURE_HASUVS = !1, ds.MORPHTARGETTEXTURE_HASUV2S = !1, ds.MORPHTARGETTEXTURE_HASTANGENTS = !1, ds.MORPHTARGETTEXTURE_HASNORMALS = !1, ds.MORPHTARGETTEXTURE_HASPOSITIONS = !1, ds.MORPHTARGETTEXTURE_HAS_COLORS = !1, ds.MORPHTARGETS = !1, ds.NUM_MORPH_INFLUENCERS = 0)
      }(ss, ds), Xs && function(ss, ds) {
        const xs = ss.bakedVertexAnimationManager;
        ds.BAKED_VERTEX_ANIMATION_TEXTURE = !(!xs || !xs.isEnabled)
      }(ss, ds), !0
    }

    function Is(ss, ds) {
      if (ss.activeCamera) {
        const xs = ds.MULTIVIEW;
        ds.MULTIVIEW = null !== ss.activeCamera.outputRenderTarget && ss.activeCamera.outputRenderTarget.getViewCount() > 1, ds.MULTIVIEW != xs && ds.markAsUnprocessed()
      }
    }

    function Qs(ss, ds, xs) {
      const fs = ds.ORDER_INDEPENDENT_TRANSPARENCY,
        Bs = ds.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      ds.ORDER_INDEPENDENT_TRANSPARENCY = ss.useOrderIndependentTransparency && xs, ds.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ss.IK().getCaps().textureFloatLinearFiltering, fs === ds.ORDER_INDEPENDENT_TRANSPARENCY && Bs === ds.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || ds.markAsUnprocessed()
    }

    function ks(ss, ds, xs) {
      const fs = ds.PREPASS;
      if (!ds._arePrePassDirty) return;
      const Bs = [{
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
      if (ss.prePassRenderer && ss.prePassRenderer.enabled && xs) {
        ds.PREPASS = !0, ds.SCENE_MRT_COUNT = ss.prePassRenderer.mrtCount, ds.PREPASS_NORMAL_WORLDSPACE = ss.prePassRenderer.generateNormalsInWorldSpace, ds.PREPASS_COLOR = !0, ds.PREPASS_COLOR_INDEX = 0;
        for (let xs = 0; xs < Bs.length; xs++) {
          const fs = ss.prePassRenderer.getIndex(Bs[xs].type); - 1 !== fs ? (ds[Bs[xs].define] = !0, ds[Bs[xs].index] = fs) : ds[Bs[xs].define] = !1
        }
      } else {
        ds.PREPASS = !1;
        for (let ss = 0; ss < Bs.length; ss++) ds[Bs[ss].define] = !1
      }
      ds.PREPASS != fs && (ds.markAsUnprocessed(), ds.markAsImageProcessingDirty())
    }

    function Ps(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Xs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        rs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Es = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      Bs && Bs.push("Light" + ss), Gs || (ds.push("vLightData" + ss, "vLightDiffuse" + ss, "vLightSpecular" + ss, "vLightDirection" + ss, "vLightWidth" + ss, "vLightHeight" + ss, "vLightFalloff" + ss, "vLightGround" + ss, "vSliceData" + ss, "vSliceRanges" + ss, "lightMatrix" + ss, "shadowsInfo" + ss, "depthValues" + ss), xs.push("shadowTexture" + ss), xs.push("depthTexture" + ss), ds.push("viewFrustumZ" + ss, "cascadeBlendFactor" + ss, "lightSizeUVCorrection" + ss, "depthCorrection" + ss, "penumbraDarkness" + ss, "frustumLengths" + ss), fs && (xs.push("projectionLightTexture" + ss), ds.push("textureProjectionMatrix" + ss)), Ys && xs.push("iesLightTexture" + ss), rs && xs.push("rectAreaLightEmissionTexture" + ss), Xs && (xs.push("lightDataTexture" + ss), Es || xs.push("tileMaskTexture" + ss)))
    }

    function ns(ss, ds, xs) {
      const fs = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      xs && fs.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), ss.push(...fs);
      ds.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function Ms(ss, ds, xs) {
      let fs, Bs, Gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        Ys = null;
      if (ss.uniformsNames) {
        const Xs = ss;
        fs = Xs.uniformsNames, Bs = Xs.uniformBuffersNames, ds = Xs.samplers, xs = Xs.defines, Gs = Xs.maxSimultaneousLights || 0, Ys = Xs.shaderLanguage ?? null
      } else fs = ss, ds || (ds = []);
      for (let Xs = 0; Xs < Gs && xs["LIGHT" + Xs]; Xs++) Ps(Xs, fs, ds, xs["PROJECTEDLIGHTTEXTURE" + Xs], Bs, !1, xs["IESLIGHTTEXTURE" + Xs], xs["CLUSTLIGHT" + Xs], xs["RECTAREALIGHTEMISSIONTEXTURE" + Xs], 1 === Ys);
      xs.NUM_MORPH_INFLUENCERS && (fs.push("morphTargetInfluences"), fs.push("morphTargetCount")), xs.BAKED_VERTEX_ANIMATION_TEXTURE && (fs.push("bakedVertexAnimationSettings"), fs.push("bakedVertexAnimationTextureSizeInverted"), fs.push("bakedVertexAnimationTime"), ds.push("bakedVertexAnimationTexture"))
    }

    function ts(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      ss.addUniform("vReflectionInfos", 2), ss.addUniform("reflectionMatrix", 16), ds && ss.addUniform("vReflectionMicrosurfaceInfos", 3), xs && (ss.addUniform("vReflectionPosition", 3), ss.addUniform("vReflectionSize", 3)), fs && (ss.addUniform("vReflectionFilteringInfo", 2), ss.addUniform("vReflectionDominantDirection", 3)), Gs && ss.addUniform("vReflectionColor", 3), Bs && (ss.addUniform("vSphericalL00", 3), ss.addUniform("vSphericalL1_1", 3), ss.addUniform("vSphericalL10", 3), ss.addUniform("vSphericalL11", 3), ss.addUniform("vSphericalL2_2", 3), ss.addUniform("vSphericalL2_1", 3), ss.addUniform("vSphericalL20", 3), ss.addUniform("vSphericalL21", 3), ss.addUniform("vSphericalL22", 3), ss.addUniform("vSphericalX", 3), ss.addUniform("vSphericalY", 3), ss.addUniform("vSphericalZ", 3), ss.addUniform("vSphericalXX_ZZ", 3), ss.addUniform("vSphericalYY_ZZ", 3), ss.addUniform("vSphericalZZ", 3), ss.addUniform("vSphericalXY", 3), ss.addUniform("vSphericalYZ", 3), ss.addUniform("vSphericalZX", 3))
    }
  },
  44082: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(40273),
      Bs = xs(44014);
    class Gs extends Bs.d {
      constructor(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(ss, ds, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new fs.d, this._storeEffectOnSubMeshes = xs
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(ss, ds) {
        return !!ss && (!this._storeEffectOnSubMeshes || (!ss.KU || 0 === ss.KU.length || this.isReadyForSubMesh(ss, ss.KU[0], ds)))
      }
      _isReadyForSubMesh(ss) {
        const ds = ss.materialDefines;
        return !(this.checkReadyOnEveryCall || !ss.effect || !ds || ds._renderId !== this.x_().getRenderId())
      }
      bindOnlyWorldMatrix(ss) {
        this._activeEffect.setMatrix("world", ss)
      }
      bindOnlyNormalMatrix(ss) {
        this._activeEffect.setMatrix("normalMatrix", ss)
      }
      bind(ss, ds) {
        ds && this.bindForSubMesh(ss, ds, ds.KU[0])
      }
      _afterBind(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(ss, ds, xs), this.x_()._cachedEffect = ds, xs ? xs._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return xs._drawWrapper._forceRebindOnNextCall || ss.isCachedMaterialInvalid(this, ds, fs)
      }
      dispose(ss, ds, xs) {
        this._activeEffect = void 0, super.dispose(ss, ds, xs)
      }
    }
  },
  44106: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      f: () => Bs
    });
    const fs = new WeakMap;

    function Bs(ss) {
      const ds = ss.getVertexBuffers();
      if (!ds) return null;
      let xs = fs.get(ss);
      if (xs) {
        let ss = !1;
        for (const fs in ds)
          if (!xs.has(fs)) {
            ss = !0;
            break
          } if (!ss) return xs
      } else xs = new Map, fs.set(ss, xs);
      for (const fs in ds) {
        const ss = ds[fs];
        if (ss) {
          const ds = ss.byteOffset,
            Bs = ss.byteStride,
            Gs = ss.type,
            Ys = ss.normalized;
          xs.set(fs, {
            offset: ds,
            stride: Bs,
            type: Gs,
            normalized: Ys
          })
        }
      }
      return xs
    }

    function Gs(ss, ds) {
      ds.forEach(((ds, xs) => {
        const fs = `vp_${xs}_info`;
        ss.setFloat4(fs, ds.offset, ds.stride, ds.type, ds.normalized ? 1 : 0)
      }))
    }
  },
  44049: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      f: () => rs
    });
    var fs = xs(43720),
      Bs = xs(40273),
      Gs = xs(43723);
    let Ys = (() => {
      var ss;
      let ds, xs, Bs = [];
      return ss = class {
        static extractMinAndMaxIndexed(ss, ds, xs, fs, Bs, Gs) {
          for (let Ys = xs; Ys < xs + fs; Ys++) {
            const xs = 3 * ds[Ys],
              fs = ss[xs],
              Xs = ss[xs + 1],
              rs = ss[xs + 2];
            Bs.minimizeInPlaceFromFloats(fs, Xs, rs), Gs.maximizeInPlaceFromFloats(fs, Xs, rs)
          }
        }
        static extractMinAndMax(ss, ds, xs, fs, Bs, Gs) {
          for (let Ys = ds, Xs = ds * fs; Ys < ds + xs; Ys++, Xs += fs) {
            const ds = ss[Xs],
              xs = ss[Xs + 1],
              fs = ss[Xs + 2];
            Bs.minimizeInPlaceFromFloats(ds, xs, fs), Gs.maximizeInPlaceFromFloats(ds, xs, fs)
          }
        }
      }, (() => {
        const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [Gs.h.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], xs = [Gs.h.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, fs.h)(ss, null, ds, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: ss => "extractMinAndMaxIndexed" in ss,
            get: ss => ss.extractMinAndMaxIndexed
          },
          metadata: Ys
        }, null, Bs), (0, fs.h)(ss, null, xs, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: ss => "extractMinAndMax" in ss,
            get: ss => ss.extractMinAndMax
          },
          metadata: Ys
        }, null, Bs), Ys && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ys
        }), (0, fs.l)(ss, Bs)
      })(), ss
    })();

    function Xs(ss, ds, xs, fs) {
      let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Xs = new Bs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        rs = new Bs.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Ys.extractMinAndMaxIndexed(ss, ds, xs, fs, Xs, rs), Gs && (Xs.x -= Xs.x * Gs.x + Gs.y, Xs.y -= Xs.y * Gs.x + Gs.y, Xs.z -= Xs.z * Gs.x + Gs.y, rs.x += rs.x * Gs.x + Gs.y, rs.y += rs.y * Gs.x + Gs.y, rs.z += rs.z * Gs.x + Gs.y), {
        minimum: Xs,
        maximum: rs
      }
    }

    function rs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Gs = arguments.length > 4 ? arguments[4] : void 0;
      const Xs = new Bs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        rs = new Bs.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Gs || (Gs = 3), Ys.extractMinAndMax(ss, ds, xs, Gs, Xs, rs), fs && (Xs.x -= Xs.x * fs.x + fs.y, Xs.y -= Xs.y * fs.x + fs.y, Xs.z -= Xs.z * fs.x + fs.y, rs.x += rs.x * fs.x + fs.y, rs.y += rs.y * fs.x + fs.y, rs.z += rs.z * fs.x + fs.y), {
        minimum: Xs,
        maximum: rs
      }
    }
  },
  44023: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs
    });
    var fs, Bs = xs(43867),
      Gs = xs(44032),
      Ys = xs(44038),
      Xs = xs(44049),
      rs = xs(44051),
      Es = xs(43610);
    class qs {
      get materialDefines() {
        const ss = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof ss ? null : ss
      }
      set materialDefines(ss) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = ss
      }
      _getDrawWrapper(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss = ss ?? this._engine.currentRenderPassId;
        let xs = this._drawWrappers[ss];
        return !xs && ds && (this._drawWrappers[ss] = xs = new rs.c(this._mesh.x_().IK())), xs
      }
      _removeDrawWrapper(ss) {
        let ds = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[ss]?.dispose(ds), this._drawWrappers[ss] = void 0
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Bs = this._drawWrapper;
        Bs.setEffect(ss, ds, fs), void 0 !== xs && (Bs.materialContext = xs), ss || (Bs.defines = null, Bs.materialContext = void 0)
      }
      resetDrawCache(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== ss) return void this._removeDrawWrapper(ss, !0, ds);
          for (const ss of this._drawWrappers) ss?.dispose(ds)
        }
        this._drawWrappers = []
      }
      static AddToMesh(ss, ds, xs, fs, Bs, Gs, Ys) {
        return new qs(ss, ds, xs, fs, Bs, Gs, Ys, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(ss, ds, xs, fs, Bs, Gs, Ys) {
        let Xs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          rs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = ss, this.verticesStart = ds, this.verticesCount = xs, this.indexStart = fs, this.indexCount = Bs, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = Gs, this._renderingMesh = Ys || Gs, rs && Gs.KU.push(this), this._engine = this._mesh.x_().IK(), this.resetDrawCache(), this._trianglePlanes = [], this._id = Gs.KU.length - 1, Xs && (this.refreshBoundingInfo(), Gs.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      A_() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.A_() : this._boundingInfo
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
      MK() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const ds = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!ds) return ss && this._mesh.x_()._hasDefaultMaterial ? this._mesh.x_().defaultMaterial : null;
        if (this._isMultiMaterial(ds)) {
          const ss = ds.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== ss && (this._currentMaterial = ss, this.resetDrawCache()), ss
        }
        return ds
      }
      _isMultiMaterial(ss) {
        return void 0 !== ss.getSubMaterial
      }
      refreshBoundingInfo() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (ss || (ss = this._renderingMesh.getVerticesData(Bs.l.PositionKind)), !ss) return this._boundingInfo = this._mesh.A_(), this;
        const ds = this._renderingMesh.HGs();
        let xs;
        if (0 === this.indexStart && this.indexCount === ds.length) {
          const ss = this._renderingMesh.A_();
          xs = {
            minimum: ss.minimum.clone(),
            maximum: ss.maximum.clone()
          }
        } else xs = (0, Xs.b)(ss, ds, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(xs.minimum, xs.maximum) : this._boundingInfo = new Ys.e(xs.minimum, xs.maximum), this
      }
      _checkCollision(ss) {
        return this.A_()._checkCollision(ss)
      }
      updateBoundingInfo(ss) {
        let ds = this.A_();
        return ds || (this.refreshBoundingInfo(), ds = this.A_()), ds && ds.update(ss), this
      }
      isInFrustum(ss) {
        const ds = this.A_();
        return !!ds && ds.isInFrustum(ss, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(ss) {
        const ds = this.A_();
        return !!ds && ds.isCompletelyInFrustum(ss)
      }
      render(ss) {
        return this._renderingMesh.render(this, ss, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(ss, ds) {
        if (!this._linesIndexBuffer) {
          const xs = 6 * Math.floor(this.indexCount / 3),
            fs = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(xs) : new Uint16Array(xs);
          let Bs = 0;
          if (0 === ss.length)
            for (let ss = this.indexStart; ss < this.indexStart + this.indexCount; ss += 3) fs[Bs++] = ss, fs[Bs++] = ss + 1, fs[Bs++] = ss + 1, fs[Bs++] = ss + 2, fs[Bs++] = ss + 2, fs[Bs++] = ss;
          else
            for (let ds = this.indexStart; ds < this.indexStart + this.indexCount; ds += 3) fs[Bs++] = ss[ds], fs[Bs++] = ss[ds + 1], fs[Bs++] = ss[ds + 1], fs[Bs++] = ss[ds + 2], fs[Bs++] = ss[ds + 2], fs[Bs++] = ss[ds];
          this._linesIndexBuffer = ds.createIndexBuffer(fs), this._linesIndexCount = fs.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(ss) {
        const ds = this.A_();
        return !!ds && ss.intersectsBox(ds.boundingBox)
      }
      intersects(ss, ds, xs, fs, Bs) {
        const Gs = this.MK();
        if (!Gs) return null;
        let Ys = 3,
          Xs = !1;
        switch (Gs.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            Ys = 1, Xs = !0
        }
        return 4 === Gs.fillMode ? xs.length ? this._intersectLines(ss, ds, xs, this._mesh.intersectionThreshold, fs) : this._intersectUnIndexedLines(ss, ds, xs, this._mesh.intersectionThreshold, fs) : !xs.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(ss, ds, xs, fs, Bs) : this._intersectTriangles(ss, ds, xs, Ys, Xs, fs, Bs)
      }
      _intersectLines(ss, ds, xs, fs, Bs) {
        let Ys = null;
        for (let Xs = this.indexStart; Xs < this.indexStart + this.indexCount; Xs += 2) {
          const rs = ds[xs[Xs]],
            Es = ds[xs[Xs + 1]],
            qs = ss.intersectionSegment(rs, Es, fs);
          if (!(qs < 0) && ((Bs || !Ys || qs < Ys.distance) && (Ys = new Gs.e(null, null, qs), Ys.faceId = Xs / 2, Bs))) break
        }
        return Ys
      }
      _intersectUnIndexedLines(ss, ds, xs, fs, Bs) {
        let Ys = null;
        for (let Xs = this.verticesStart; Xs < this.verticesStart + this.verticesCount; Xs += 2) {
          const xs = ds[Xs],
            rs = ds[Xs + 1],
            Es = ss.intersectionSegment(xs, rs, fs);
          if (!(Es < 0) && ((Bs || !Ys || Es < Ys.distance) && (Ys = new Gs.e(null, null, Es), Ys.faceId = Xs / 2, Bs))) break
        }
        return Ys
      }
      _intersectTriangles(ss, ds, xs, fs, Bs, Gs, Ys) {
        let Xs = null,
          rs = -1;
        for (let Es = this.indexStart; Es < this.indexStart + this.indexCount - (3 - fs); Es += fs) {
          rs++;
          const fs = xs[Es],
            qs = xs[Es + 1],
            Ns = xs[Es + 2];
          if (Bs && 4294967295 === Ns) {
            Es += 2;
            continue
          }
          const Ks = ds[fs],
            ws = ds[qs],
            Ls = ds[Ns];
          if (!Ks || !ws || !Ls) continue;
          if (Ys && !Ys(Ks, ws, Ls, ss, fs, qs, Ns)) continue;
          const Vs = ss.intersectsTriangle(Ks, ws, Ls);
          if (Vs) {
            if (Vs.distance < 0) continue;
            if ((Gs || !Xs || Vs.distance < Xs.distance) && (Xs = Vs, Xs.faceId = rs, Gs)) break
          }
        }
        return Xs
      }
      _intersectUnIndexedTriangles(ss, ds, xs, fs, Bs) {
        let Gs = null;
        for (let Ys = this.verticesStart; Ys < this.verticesStart + this.verticesCount; Ys += 3) {
          const xs = ds[Ys],
            Xs = ds[Ys + 1],
            rs = ds[Ys + 2];
          if (Bs && !Bs(xs, Xs, rs, ss, -1, -1, -1)) continue;
          const Es = ss.intersectsTriangle(xs, Xs, rs);
          if (Es) {
            if (Es.distance < 0) continue;
            if ((fs || !Gs || Es.distance < Gs.distance) && (Gs = Es, Gs.faceId = Ys / 3, fs)) break
          }
        }
        return Gs
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(ss, ds) {
        const xs = new qs(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, ss, ds, !1);
        if (!this.IsGlobal) {
          const ss = this.A_();
          if (!ss) return xs;
          xs._boundingInfo = new Ys.e(ss.minimum, ss.maximum)
        }
        return xs
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.x_().IK()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const ds = this._mesh.KU.indexOf(this);
        this._mesh.KU.splice(ds, 1), this.resetDrawCache(void 0, ss)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(ss, ds, xs, fs, Bs) {
        let Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ys = Number.MAX_VALUE,
          Xs = -Number.MAX_VALUE;
        const rs = (Bs || fs).HGs();
        for (let Es = ds; Es < ds + xs; Es++) {
          const ss = rs[Es];
          ss < Ys && (Ys = ss), ss > Xs && (Xs = ss)
        }
        return new qs(ss, Ys, Xs - Ys + 1, ds, xs, fs, Bs, Gs)
      }
    }(fs = qs.prototype).projectToRef ?? (fs.projectToRef = (0, Es.g)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);