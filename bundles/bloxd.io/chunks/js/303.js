export const id = 303;
export const ids = [303];
export const modules = {
  56512: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(43834),
      Bs = xs(56518);
    class Gs {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = xs, this.crs = [], this._maxBlockCapacity = ds || 64, this._selectionContent = new fs.b(1024), this._creationFunc = ss
      }
      update(ss, ds, xs) {
        Bs.e._CreateBlocks(ss, ds, xs, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      SGs(ss) {
        for (let ds = 0; ds < this.blocks.length; ds++) {
          this.blocks[ds].addEntry(ss)
        }
      }
      N_(ss) {
        for (let ds = 0; ds < this.blocks.length; ds++) {
          this.blocks[ds].removeEntry(ss)
        }
      }
      select(ss, ds) {
        this._selectionContent.reset();
        for (let xs = 0; xs < this.blocks.length; xs++) {
          this.blocks[xs].select(ss, this._selectionContent, ds)
        }
        return ds ? this._selectionContent.concat(this.crs) : this._selectionContent.concatWithNoDuplicate(this.crs), this._selectionContent
      }
      intersects(ss, ds, xs) {
        this._selectionContent.reset();
        for (let fs = 0; fs < this.blocks.length; fs++) {
          this.blocks[fs].intersects(ss, ds, this._selectionContent, xs)
        }
        return xs ? this._selectionContent.concat(this.crs) : this._selectionContent.concatWithNoDuplicate(this.crs), this._selectionContent
      }
      intersectsRay(ss) {
        this._selectionContent.reset();
        for (let ds = 0; ds < this.blocks.length; ds++) {
          this.blocks[ds].intersectsRay(ss, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.crs), this._selectionContent
      }
    }
    Gs.CreationFuncForMeshes = (ss, ds) => {
      const xs = ss.A_();
      !ss.isBlocked && xs.boundingBox.intersectsMinMax(ds.Lrs, ds.wrs) && ds.entries.push(ss)
    }, Gs.CreationFuncForSubMeshes = (ss, ds) => {
      ss.A_().boundingBox.intersectsMinMax(ds.Lrs, ds.wrs) && ds.entries.push(ss)
    }
  },
  56518: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(40273),
      Bs = xs(44047);
    class Gs {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        this.entries = [], this.Hrs = new Array, this._capacity = xs, this._depth = fs, this._maxDepth = Bs, this._creationFunc = Gs, this._minPoint = ss, this._maxPoint = ds, this.Hrs.push(ss.clone()), this.Hrs.push(ds.clone()), this.Hrs.push(ss.clone()), this.Hrs[2].x = ds.x, this.Hrs.push(ss.clone()), this.Hrs[3].y = ds.y, this.Hrs.push(ss.clone()), this.Hrs[4].z = ds.z, this.Hrs.push(ds.clone()), this.Hrs[5].z = ss.z, this.Hrs.push(ds.clone()), this.Hrs[6].x = ss.x, this.Hrs.push(ds.clone()), this.Hrs[7].y = ss.y
      }
      get capacity() {
        return this._capacity
      }
      get Lrs() {
        return this._minPoint
      }
      get wrs() {
        return this._maxPoint
      }
      addEntry(ss) {
        if (this.blocks)
          for (let ds = 0; ds < this.blocks.length; ds++) {
            this.blocks[ds].addEntry(ss)
          } else this._creationFunc(ss, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(ss) {
        if (this.blocks) {
          for (let ds = 0; ds < this.blocks.length; ds++) {
            this.blocks[ds].removeEntry(ss)
          }
          return
        }
        const ds = this.entries.indexOf(ss);
        ds > -1 && this.entries.splice(ds, 1)
      }
      addEntries(ss) {
        for (let ds = 0; ds < ss.length; ds++) {
          const xs = ss[ds];
          this.addEntry(xs)
        }
      }
      select(ss, ds, xs) {
        if (Bs.e.IsInFrustum(this.Hrs, ss)) {
          if (this.blocks) {
            for (let fs = 0; fs < this.blocks.length; fs++) {
              this.blocks[fs].select(ss, ds, xs)
            }
            return
          }
          xs ? ds.concat(this.entries) : ds.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(ss, ds, xs, fs) {
        if (Bs.e.IntersectsSphere(this._minPoint, this._maxPoint, ss, ds)) {
          if (this.blocks) {
            for (let Bs = 0; Bs < this.blocks.length; Bs++) {
              this.blocks[Bs].intersects(ss, ds, xs, fs)
            }
            return
          }
          fs ? xs.concat(this.entries) : xs.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(ss, ds) {
        if (ss.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let xs = 0; xs < this.blocks.length; xs++) {
              this.blocks[xs].intersectsRay(ss, ds)
            }
            return
          }
          ds.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Gs._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(ss, ds, xs, Bs, Ys, Xs, rs, Es) {
        rs.blocks = new Array;
        const qs = new fs.o((ds.x - ss.x) / 2, (ds.y - ss.y) / 2, (ds.z - ss.z) / 2);
        for (let fs = 0; fs < 2; fs++)
          for (let ds = 0; ds < 2; ds++)
            for (let Ns = 0; Ns < 2; Ns++) {
              const Ks = ss.add(qs.multiplyByFloats(fs, ds, Ns)),
                ws = ss.add(qs.multiplyByFloats(fs + 1, ds + 1, Ns + 1)),
                Ls = new Gs(Ks, ws, Bs, Ys + 1, Xs, Es);
              Ls.addEntries(xs), rs.blocks.push(Ls)
            }
      }
    }
  },
  56526: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs
    });
    var fs = xs(43818),
      Bs = xs(40273),
      Gs = xs(44178),
      Ys = xs(56462),
      Xs = xs(43892),
      rs = xs(40293),
      Es = xs(56512);
    class qs {
      constructor(ss) {
        this.name = Xs.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Ys.z(Bs.o.Zero(), new Bs.o(1, 1, 1)), (ss = ss || rs.c.LastCreatedScene) && (this.Dw = ss, this.Dw.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Dw.getActiveSubMeshCandidates = ss => this.getActiveSubMeshCandidates(ss), this.Dw.getCollidingSubMeshCandidates = (ss, ds) => this.getCollidingSubMeshCandidates(ss, ds), this.Dw.getIntersectingSubMeshCandidates = (ss, ds) => this.getIntersectingSubMeshCandidates(ss, ds))
      }
      register() {
        this.Dw.onMeshRemovedObservable.add((ss => {
          const ds = this.Dw.selectionOctree;
          if (void 0 !== ds && null !== ds) {
            const xs = ds.crs.indexOf(ss); - 1 !== xs && ds.crs.splice(xs, 1)
          }
        })), this.Dw.onMeshImportedObservable.add((ss => {
          const ds = this.Dw.selectionOctree;
          void 0 !== ds && null !== ds && ds.SGs(ss)
        }))
      }
      getActiveMeshCandidates() {
        return this.Dw.lrs?.select(this.Dw.frustumPlanes) || this.Dw._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(ss) {
        if (ss._submeshesOctree && ss.useOctreeForRenderingSelection) {
          return ss._submeshesOctree.select(this.Dw.frustumPlanes)
        }
        return this.Dw._getDefaultSubMeshCandidates(ss)
      }
      getIntersectingSubMeshCandidates(ss, ds) {
        if (ss._submeshesOctree && ss.useOctreeForPicking) {
          Ys.z.TransformToRef(ds, ss.getWorldMatrix(), this._tempRay);
          return ss._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.Dw._getDefaultSubMeshCandidates(ss)
      }
      getCollidingSubMeshCandidates(ss, ds) {
        if (ss._submeshesOctree && ss.useOctreeForCollisions) {
          const xs = ds._velocityWorldLength + Math.max(ds._radius.x, ds._radius.y, ds._radius.z);
          return ss._submeshesOctree.intersects(ds._basePointWorld, xs)
        }
        return this.Dw._getDefaultSubMeshCandidates(ss)
      }
      rebuild() {}
      dispose() {}
    }
    let Ns = !1;
    Ns || (Ns = !0, fs.h.prototype.createOrUpdateSelectionOctree = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        xs = this._getComponent(Xs.e.NAME_OCTREE);
      xs || (xs = new qs(this), this.GGs(xs)), this.lrs || (this.lrs = new Es.e(Es.e.CreationFuncForMeshes, ss, ds));
      const fs = this.getWorldExtends();
      return this.lrs.update(fs.min, fs.max, this.meshes), this.lrs
    }, Object.defineProperty(fs.h.prototype, "selectionOctree", {
      get: function() {
        return this.lrs
      },
      enumerable: !0,
      configurable: !0
    }), Gs.c.prototype.createOrUpdateSubmeshesOctree = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const xs = this.x_();
      let fs = xs._getComponent(Xs.e.NAME_OCTREE);
      fs || (fs = new qs(xs), xs.GGs(fs)), this._submeshesOctree || (this._submeshesOctree = new Es.e(Es.e.CreationFuncForSubMeshes, ss, ds)), this.computeWorldMatrix(!0);
      const Bs = this.A_().boundingBox;
      return this._submeshesOctree.update(Bs.minimumWorld, Bs.maximumWorld, this.KU), this._submeshesOctree
    })
  },
  56462: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => vs,
      e: () => Vs,
      f: () => Ls,
      j: () => ws,
      n: () => cs,
      r: () => Ws,
      u: () => Rs,
      v: () => bs,
      y: () => Ss,
      z: () => Ns
    });
    var fs = xs(40277),
      Bs = xs(40273),
      Gs = xs(40280),
      Ys = xs(44032),
      Xs = xs(43862),
      rs = xs(40293),
      Es = xs(43912);
    const qs = {
      internalPickerForMesh: void 0
    };
    class Ns {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fs.b;
        this.origin = ss, this.direction = ds, this.length = xs, this.epsilon = Bs
      }
      clone() {
        return new Ns(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const fs = Ns._TmpVector3[0].Bfs(ss.x - xs, ss.y - xs, ss.z - xs),
          Bs = Ns._TmpVector3[1].Bfs(ds.x + xs, ds.y + xs, ds.z + xs);
        let Gs, Ys, Xs, rs, Es = 0,
          qs = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < fs.x || this.origin.x > Bs.x) return !1
        } else if (Gs = 1 / this.direction.x, Ys = (fs.x - this.origin.x) * Gs, Xs = (Bs.x - this.origin.x) * Gs, Xs === -1 / 0 && (Xs = 1 / 0), Ys > Xs && (rs = Ys, Ys = Xs, Xs = rs), Es = Math.max(Ys, Es), qs = Math.min(Xs, qs), Es > qs) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < fs.y || this.origin.y > Bs.y) return !1
        } else if (Gs = 1 / this.direction.y, Ys = (fs.y - this.origin.y) * Gs, Xs = (Bs.y - this.origin.y) * Gs, Xs === -1 / 0 && (Xs = 1 / 0), Ys > Xs && (rs = Ys, Ys = Xs, Xs = rs), Es = Math.max(Ys, Es), qs = Math.min(Xs, qs), Es > qs) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < fs.z || this.origin.z > Bs.z) return !1
        } else if (Gs = 1 / this.direction.z, Ys = (fs.z - this.origin.z) * Gs, Xs = (Bs.z - this.origin.z) * Gs, Xs === -1 / 0 && (Xs = 1 / 0), Ys > Xs && (rs = Ys, Ys = Xs, Xs = rs), Es = Math.max(Ys, Es), qs = Math.min(Xs, qs), Es > qs) return !1;
        return !0
      }
      intersectsBox(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(ss.minimum, ss.maximum, ds)
      }
      intersectsSphere(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xs = ss.center.x - this.origin.x,
          fs = ss.center.y - this.origin.y,
          Bs = ss.center.z - this.origin.z,
          Gs = xs * xs + fs * fs + Bs * Bs,
          Ys = ss.radius + ds,
          Xs = Ys * Ys;
        if (Gs <= Xs) return !0;
        const rs = xs * this.direction.x + fs * this.direction.y + Bs * this.direction.z;
        if (rs < 0) return !1;
        return Gs - rs * rs <= Xs
      }
      intersectsTriangle(ss, ds, xs) {
        const fs = Ns._TmpVector3[0],
          Gs = Ns._TmpVector3[1],
          Xs = Ns._TmpVector3[2],
          rs = Ns._TmpVector3[3],
          Es = Ns._TmpVector3[4];
        ds.subtractToRef(ss, fs), xs.subtractToRef(ss, Gs), Bs.o.CrossToRef(this.direction, Gs, Xs);
        const qs = Bs.o.Dot(fs, Xs);
        if (0 === qs) return null;
        const Ks = 1 / qs;
        this.origin.subtractToRef(ss, rs);
        const ws = Bs.o.Dot(rs, Xs) * Ks;
        if (ws < -this.epsilon || ws > 1 + this.epsilon) return null;
        Bs.o.CrossToRef(rs, fs, Es);
        const Ls = Bs.o.Dot(this.direction, Es) * Ks;
        if (Ls < -this.epsilon || ws + Ls > 1 + this.epsilon) return null;
        const Vs = Bs.o.Dot(Gs, Es) * Ks;
        return Vs > this.length || Vs < 0 ? null : new Ys.e(1 - ws - Ls, ws, Vs)
      }
      intersectsPlane(ss) {
        let ds;
        const xs = Bs.o.Dot(ss.normal, this.direction);
        if (Math.abs(xs) < 9.99999997475243e-7) return null;
        {
          const fs = Bs.o.Dot(ss.normal, this.origin);
          return ds = (-ss.d - fs) / xs, ds < 0 ? ds < -9.99999997475243e-7 ? null : 0 : ds
        }
      }
      intersectsAxis(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (ss) {
          case "y": {
            const ss = (this.origin.y - ds) / this.direction.y;
            return ss > 0 ? null : new Bs.o(this.origin.x + this.direction.x * -ss, ds, this.origin.z + this.direction.z * -ss)
          }
          case "x": {
            const ss = (this.origin.x - ds) / this.direction.x;
            return ss > 0 ? null : new Bs.o(ds, this.origin.y + this.direction.y * -ss, this.origin.z + this.direction.z * -ss)
          }
          case "z": {
            const ss = (this.origin.z - ds) / this.direction.z;
            return ss > 0 ? null : new Bs.o(this.origin.x + this.direction.x * -ss, this.origin.y + this.direction.y * -ss, ds)
          }
          default:
            return null
        }
      }
      qEs(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Gs = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Xs = Bs.k.Matrix[0];
        return ss.getWorldMatrix().invertToRef(Xs), this._tmpRay ? Ns.TransformToRef(this, Xs, this._tmpRay) : this._tmpRay = Ns.Transform(this, Xs), ss.intersects(this._tmpRay, ds, xs, fs, Gs, Ys)
      }
      intersectsMeshes(ss, ds, xs) {
        xs ? xs.length = 0 : xs = [];
        for (let fs = 0; fs < ss.length; fs++) {
          const Bs = this.qEs(ss[fs], ds);
          Bs.hit && xs.push(Bs)
        }
        return xs.sort(this._comparePickingInfo), xs
      }
      _comparePickingInfo(ss, ds) {
        return ss.distance < ds.distance ? -1 : ss.distance > ds.distance ? 1 : 0
      }
      intersectionSegment(ss, ds, xs) {
        const fs = this.origin,
          Gs = Bs.k.kK[0],
          Ys = Bs.k.kK[1],
          Xs = Bs.k.kK[2],
          rs = Bs.k.kK[3];
        ds.subtractToRef(ss, Gs), this.direction.scaleToRef(Ns._Rayl, Xs), fs.addToRef(Xs, Ys), ss.subtractToRef(fs, rs);
        const Es = Bs.o.Dot(Gs, Gs),
          qs = Bs.o.Dot(Gs, Xs),
          Ks = Bs.o.Dot(Xs, Xs),
          ws = Bs.o.Dot(Gs, rs),
          Ls = Bs.o.Dot(Xs, rs),
          Vs = Es * Ks - qs * qs;
        let Fs, is, Os = Vs,
          ps = Vs;
        Vs < Ns._Smallnum ? (Fs = 0, Os = 1, is = Ls, ps = Ks) : (Fs = qs * Ls - Ks * ws, is = Es * Ls - qs * ws, Fs < 0 ? (Fs = 0, is = Ls, ps = Ks) : Fs > Os && (Fs = Os, is = Ls + qs, ps = Ks)), is < 0 ? (is = 0, -ws < 0 ? Fs = 0 : -ws > Es ? Fs = Os : (Fs = -ws, Os = Es)) : is > ps && (is = ps, -ws + qs < 0 ? Fs = 0 : -ws + qs > Es ? Fs = Os : (Fs = -ws + qs, Os = Es));
        const us = Math.abs(Fs) < Ns._Smallnum ? 0 : Fs / Os,
          gs = Math.abs(is) < Ns._Smallnum ? 0 : is / ps,
          es = Bs.k.kK[4];
        Xs.scaleToRef(gs, es);
        const Rs = Bs.k.kK[5];
        Gs.scaleToRef(us, Rs), Rs.addInPlace(rs);
        const Ss = Bs.k.kK[6];
        Rs.subtractToRef(es, Ss);
        return gs > 0 && gs <= this.length && Ss.lengthSquared() < xs * xs ? Rs.length() : -1
      }
      update(ss, ds, xs, fs, Gs, Ys, Xs) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          Ns._RayDistant || (Ns._RayDistant = Ns.Zero()), Ns._RayDistant.unprojectRayToRef(ss, ds, xs, fs, Bs.d.IdentityReadOnly, Ys, Xs);
          const rs = Bs.k.Matrix[0];
          Gs.invertToRef(rs), Ns.TransformToRef(Ns._RayDistant, rs, this)
        } else this.unprojectRayToRef(ss, ds, xs, fs, Gs, Ys, Xs);
        return this
      }
      static Zero() {
        return new Ns(Bs.o.Zero(), Bs.o.Zero())
      }
      static CreateNew(ss, ds, xs, fs, Bs, Gs, Ys) {
        return Ns.Zero().update(ss, ds, xs, fs, Bs, Gs, Ys)
      }
      static CreateNewFromTo(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bs.d.IdentityReadOnly;
        const fs = new Ns(new Bs.o(0, 0, 0), new Bs.o(0, 0, 0));
        return Ns.CreateFromToToRef(ss, ds, fs, xs)
      }
      static CreateFromToToRef(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bs.d.IdentityReadOnly;
        xs.origin.Xk(ss);
        const Gs = ds.subtractToRef(ss, xs.direction),
          Ys = Math.sqrt(Gs.x * Gs.x + Gs.y * Gs.y + Gs.z * Gs.z);
        return xs.length = Ys, xs.direction.normalize(), Ns.TransformToRef(xs, fs, xs)
      }
      static Transform(ss, ds) {
        const xs = new Ns(new Bs.o(0, 0, 0), new Bs.o(0, 0, 0));
        return Ns.TransformToRef(ss, ds, xs), xs
      }
      static TransformToRef(ss, ds, xs) {
        Bs.o.TransformCoordinatesToRef(ss.origin, ds, xs.origin), Bs.o.TransformNormalToRef(ss.direction, ds, xs.direction), xs.length = ss.length, xs.epsilon = ss.epsilon;
        const fs = xs.direction,
          Gs = fs.length();
        if (0 !== Gs && 1 !== Gs) {
          const ss = 1 / Gs;
          fs.x *= ss, fs.y *= ss, fs.z *= ss, xs.length *= Gs
        }
        return xs
      }
      unprojectRayToRef(ss, ds, xs, fs, Gs, Ys, Xs) {
        const Es = Bs.k.Matrix[0];
        Gs.multiplyToRef(Ys, Es), Es.multiplyToRef(Xs, Es), Es.invert();
        const qs = rs.c.LastCreatedEngine,
          Ns = Bs.k.kK[0];
        Ns.x = ss / xs * 2 - 1, Ns.y = -(ds / fs * 2 - 1), Ns.z = qs?.bGs ? 1 : qs?.isNDCHalfZRange ? 0 : -1;
        const Ks = Bs.k.kK[1].Bfs(Ns.x, Ns.y, 1 - 1e-8),
          ws = Bs.k.kK[2],
          Ls = Bs.k.kK[3];
        Bs.o.TransformCoordinatesToRef(Ns, Es, ws), Bs.o.TransformCoordinatesToRef(Ks, Es, Ls), this.origin.Xk(ws), Ls.subtractToRef(ws, this.direction), this.direction.normalize()
      }
    }

    function Ks(ss, ds, xs, fs, Bs) {
      let Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Ys = Ns.Zero();
      return ws(ss, ds, xs, fs, Ys, Bs, Gs), Ys
    }

    function ws(ss, ds, xs, fs, Gs, Ys) {
      let Xs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        rs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const Es = ss.IK();
      if (!Ys && !(Ys = ss.activeCamera) && !(Ys = ss.cameraToUseForPointers)) return ss;
      const qs = Ys.viewport,
        Ns = Es.getRenderHeight(),
        {
          x: Ks,
          y: ws,
          width: Ls,
          height: Vs
        } = qs.toGlobal(Es.getRenderWidth(), Ns),
        Fs = 1 / Es.getHardwareScalingLevel();
      return ds = ds * Fs - Ks, xs = xs * Fs - (Ns - ws - Vs), Gs.update(ds, xs, Ls, Vs, fs || Bs.d.IdentityReadOnly, Xs ? Bs.d.IdentityReadOnly : Ys.getViewMatrix(), Ys.getProjectionMatrix(), rs), ss
    }

    function Ls(ss, ds, xs, fs) {
      const Bs = Ns.Zero();
      return Vs(ss, ds, xs, Bs, fs), Bs
    }

    function Vs(ss, ds, xs, fs, Gs) {
      if (!Xs.c) return ss;
      const Ys = ss.IK();
      if (!Gs && !(Gs = ss.activeCamera) && !(Gs = ss.cameraToUseForPointers)) throw new Error("Active camera not set");
      const rs = Gs.viewport,
        Es = Ys.getRenderHeight(),
        {
          x: qs,
          y: Ns,
          width: Ks,
          height: ws
        } = rs.toGlobal(Ys.getRenderWidth(), Es),
        Ls = Bs.d.Identity(),
        Vs = 1 / Ys.getHardwareScalingLevel();
      return ds = ds * Vs - qs, xs = xs * Vs - (Es - Ns - ws), fs.update(ds, xs, Ks, ws, Ls, Ls, Gs.getProjectionMatrix()), ss
    }

    function Fs(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
      return is(ss, xs, fs, ds(fs, xs.enableDistantPicking), Bs, Gs, Ys, Xs)
    }

    function is(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
      const rs = ds.intersects(fs, Bs, Ys, Gs, xs, Xs);
      return rs && rs.hit ? !Bs && null != ss && rs.distance >= ss.distance ? null : rs : null
    }

    function Os(ss, ds) {
      return "InstancedLinesMesh" === ss || "LinesMesh" === ss ? ds.intersectionThreshold : 0
    }

    function ps(ss) {
      const ds = ss.getClassName();
      if ("GreasedLineMesh" === ds) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const xs = ss.rawBoundingInfo;
      return {
        rawBoundingInfo: xs,
        intersectionThreshold: xs ? Os(ds, ss) : 0
      }
    }

    function us(ss, ds, xs, fs, Bs) {
      const Gs = ss(xs, ds.enableDistantPicking);
      return Gs.intersectsSphere(fs.Irs, Bs) && Gs.intersectsBox(fs.boundingBox, Bs) ? Gs : null
    }

    function gs(ss, ds, xs, fs, Gs, Ys) {
      let rs = null;
      const Es = !!(ss.activeCameras && ss.activeCameras.length > 1 && ss.cameraToUseForPointers !== ss.activeCamera),
        Ns = ss.cameraToUseForPointers || ss.activeCamera,
        Ks = qs.internalPickerForMesh || Fs,
        ws = Ks === Fs;
      for (let Xs = 0; Xs < ss.meshes.length; Xs++) {
        const qs = ss.meshes[Xs];
        if (xs) {
          if (!xs(qs, -1)) continue
        } else if (!qs.isEnabled() || !qs.isVisible || !qs.jL) continue;
        const Ls = Es && qs.isWorldMatrixCameraDependent(),
          Vs = qs.computeWorldMatrix(Ls, Ns);
        if (qs.hasThinInstances && qs.zJs) {
          const ss = Ks(rs, ds, qs, Vs, !0, !0, Ys);
          if (ss) {
            if (Gs) return ss;
            const {
              rawBoundingInfo: Xs,
              intersectionThreshold: Es
            } = ps(qs), Ns = qs._thinInstanceDataStorage.matrixData;
            if (Ns) {
              const ss = Bs.k.Matrix[0],
                Ls = Bs.k.Matrix[1],
                Fs = Math.min(qs.Axs, Ns.length >> 4);
              for (let Os = 0; Os < Fs; Os++) {
                if (xs && !xs(qs, Os)) continue;
                Bs.d.FromArrayToRef(Ns, Os << 4, ss), ss.multiplyToRef(Vs, Ls);
                const Fs = ws && Xs ? us(ds, qs, Ls, Xs, Es) : null;
                if (ws && Xs && !Fs) continue;
                const ps = ws && Fs ? is(rs, qs, Ls, Fs, fs, Gs, Ys, !0) : Ks(rs, ds, qs, Ls, fs, Gs, Ys, !0);
                if (ps && (rs = ps, rs.thinInstanceIndex = Os, fs)) return rs
              }
            }
          }
        } else {
          const ss = Ks(rs, ds, qs, Vs, fs, Gs, Ys);
          if (ss && (rs = ss, fs)) return rs
        }
      }
      return rs || new Xs.c
    }

    function es(ss, ds, xs, fs) {
      if (!Xs.c) return null;
      const Gs = [],
        Ys = !!(ss.activeCameras && ss.activeCameras.length > 1 && ss.cameraToUseForPointers !== ss.activeCamera),
        rs = ss.cameraToUseForPointers || ss.activeCamera,
        Es = qs.internalPickerForMesh || Fs,
        Ns = Es === Fs;
      for (let Xs = 0; Xs < ss.meshes.length; Xs++) {
        const qs = ss.meshes[Xs];
        if (xs) {
          if (!xs(qs, -1)) continue
        } else if (!qs.isEnabled() || !qs.isVisible || !qs.jL) continue;
        const Ks = Ys && qs.isWorldMatrixCameraDependent(),
          ws = qs.computeWorldMatrix(Ks, rs);
        if (qs.hasThinInstances && qs.zJs) {
          if (Es(null, ds, qs, ws, !0, !0, fs)) {
            const {
              rawBoundingInfo: ss,
              intersectionThreshold: Ys
            } = ps(qs), Xs = qs._thinInstanceDataStorage.matrixData;
            if (Xs) {
              const rs = Bs.k.Matrix[0],
                Ks = Bs.k.Matrix[1],
                Ls = Math.min(qs.Axs, Xs.length >> 4);
              for (let Vs = 0; Vs < Ls; Vs++) {
                if (xs && !xs(qs, Vs)) continue;
                Bs.d.FromArrayToRef(Xs, Vs << 4, rs), rs.multiplyToRef(ws, Ks);
                const Ls = Ns && ss ? us(ds, qs, Ks, ss, Ys) : null;
                if (Ns && ss && !Ls) continue;
                const Fs = Ns && Ls ? is(null, qs, Ks, Ls, !1, !1, fs, !0) : Es(null, ds, qs, Ks, !1, !1, fs, !0);
                Fs && (Fs.thinInstanceIndex = Vs, Gs.push(Fs))
              }
            }
          }
        } else {
          const ss = Es(null, ds, qs, ws, !1, !1, fs);
          ss && Gs.push(ss)
        }
      }
      return Gs
    }

    function Rs(ss, ds, xs, fs, Gs, Ys) {
      if (!Xs.c) return null;
      const rs = gs(ss, (fs => (ss._tempPickingRay || (ss._tempPickingRay = Ns.Zero()), ws(ss, ds, xs, fs, ss._tempPickingRay, Ys || null), ss._tempPickingRay)), fs, Gs, !0);
      return rs && (rs.ray = Ks(ss, ds, xs, Bs.d.Identity(), Ys || null)), rs
    }

    function Ss(ss, ds, xs, fs, Gs, Ys, Xs) {
      const rs = gs(ss, ((fs, Bs) => (ss._tempPickingRay || (ss._tempPickingRay = Ns.Zero()), ws(ss, ds, xs, fs, ss._tempPickingRay, Ys || null, !1, Bs), ss._tempPickingRay)), fs, Gs, !1, Xs);
      return rs && (rs.ray = Ks(ss, ds, xs, Bs.d.Identity(), Ys || null)), rs
    }

    function bs(ss, ds, xs, fs, Gs) {
      const Ys = gs(ss, (xs => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = Bs.d.Identity()), xs.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = Ns.Zero()), Ns.TransformToRef(ds, ss._pickWithRayInverseMatrix, ss._cachedRayForTransform), ss._cachedRayForTransform)), xs, fs, !1, Gs);
      return Ys && (Ys.ray = ds), Ys
    }

    function Ws(ss, ds, xs, fs, Bs, Gs) {
      return es(ss, (fs => Ks(ss, ds, xs, fs, Bs || null)), fs, Gs)
    }

    function cs(ss, ds, xs, fs) {
      return es(ss, (xs => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = Bs.d.Identity()), xs.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = Ns.Zero()), Ns.TransformToRef(ds, ss._pickWithRayInverseMatrix, ss._cachedRayForTransform), ss._cachedRayForTransform)), xs, fs)
    }

    function Hs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        fs = arguments.length > 3 ? arguments[3] : void 0,
        Gs = arguments.length > 4 ? arguments[4] : void 0;
      fs || (fs = ss.getWorldMatrix()), ds.length = xs, Gs ? ds.origin.Xk(Gs) : ds.origin.Xk(ss.position);
      const Ys = Bs.k.kK[2];
      Ys.set(0, 0, ss._scene.useRightHandedSystem ? -1 : 1);
      const Xs = Bs.k.kK[3];
      return Bs.o.TransformNormalToRef(Ys, fs, Xs), Bs.o.NormalizeToRef(Xs, ds.direction), ds
    }

    function vs(ss, ds) {
      ds && (ds.prototype.getForwardRay = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        return Hs(this, new Ns(Bs.o.Zero(), Bs.o.Zero(), ss), ss, ds, xs)
      }, ds.prototype.getForwardRayToRef = function(ss) {
        return Hs(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), ss && (Es.d._IsPickingAvailable = !0, ss.prototype.createPickingRay = function(ss, ds, xs, fs) {
        return Ks(this, ss, ds, xs, fs, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    Ns._TmpVector3 = (0, Gs.c)(6, Bs.o.Zero), Ns._RayDistant = Ns.Zero(), Ns._Smallnum = 1e-8, Ns._Rayl = 1e9
  },
  56455: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs.z
    });
    var fs = xs(43818),
      Bs = xs(43928),
      Gs = xs(56462);
    let Ys = !1;
    Ys || (Ys = !0, (0, Gs.d)(fs.h, Bs.b), fs.h.prototype.createPickingRayToRef = function(ss, ds, xs, fs, Bs) {
      let Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Xs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Gs.j)(this, ss, ds, xs, fs, Bs, Ys, Xs)
    }, fs.h.prototype.createPickingRayInCameraSpace = function(ss, ds, xs) {
      return (0, Gs.f)(this, ss, ds, xs)
    }, fs.h.prototype.createPickingRayInCameraSpaceToRef = function(ss, ds, xs, fs) {
      return (0, Gs.e)(this, ss, ds, xs, fs)
    }, fs.h.prototype.pickWithBoundingInfo = function(ss, ds, xs, fs, Bs) {
      return (0, Gs.u)(this, ss, ds, xs, fs, Bs)
    }, fs.h.prototype.RN = function(ss, ds, xs, fs, Bs, Ys) {
      let Xs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Gs.y)(this, ss, ds, xs, fs, Bs, Ys, Xs)
    }, fs.h.prototype.pickWithRay = function(ss, ds, xs, fs) {
      return (0, Gs.v)(this, ss, ds, xs, fs)
    }, fs.h.prototype.multiPick = function(ss, ds, xs, fs, Bs) {
      return (0, Gs.r)(this, ss, ds, xs, fs, Bs)
    }, fs.h.prototype.multiPickWithRay = function(ss, ds, xs) {
      return (0, Gs.n)(this, ss, ds, xs)
    })
  },
  56470: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => qs
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(40273),
      Ys = xs(43974),
      Xs = xs(56472),
      rs = xs(43930),
      Es = xs(40317);
    let qs = (() => {
        var ss;
        let ds, xs, rs, Es, qs, Ns, Ks, ws, Ls = Xs.b,
          Vs = [],
          Fs = [],
          is = [],
          Os = [],
          ps = [],
          us = [],
          gs = [],
          es = [],
          Rs = [],
          Ss = [],
          bs = [],
          Ws = [],
          cs = [];
        return ss = class extends Ls {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(ss) {
            this._shadowFrustumSize = ss, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(ss) {
            this._shadowOrthoScale = ss, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(ss) {
            this._orthoLeft = ss
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(ss) {
            this._orthoRight = ss
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(ss) {
            this._orthoTop = ss
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(ss) {
            this._orthoBottom = ss
          }
          constructor(ss, ds, xs, Bs) {
            super(ss, xs, Bs), this._shadowFrustumSize = ((0, fs.l)(this, Vs), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, fs.l)(this, Fs, !0), this.autoCalcShadowZBounds = ((0, fs.l)(this, is), (0, fs.l)(this, Os, !1)), this._orthoLeft = ((0, fs.l)(this, ps), (0, fs.l)(this, us, Number.MAX_VALUE)), this._orthoRight = ((0, fs.l)(this, gs), (0, fs.l)(this, es, Number.MIN_VALUE)), this._orthoTop = ((0, fs.l)(this, Rs), (0, fs.l)(this, Ss, Number.MIN_VALUE)), this._orthoBottom = ((0, fs.l)(this, bs), (0, fs.l)(this, Ws, Number.MAX_VALUE)), (0, fs.l)(this, cs), this.position = ds.scale(-1), this.direction = ds
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Ys.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(ss, ds, xs) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(ss) : this._setDefaultAutoExtendShadowProjectionMatrix(ss, ds, xs)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(ss) {
            const ds = this.x_().activeCamera;
            Gs.d.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : ds ? ds.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ds ? ds.maxZ : 1e4, ss, this.x_().IK().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(ss, ds, xs) {
            const fs = this.x_().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const ss = Gs.o.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let fs = Number.MAX_VALUE,
                Bs = -Number.MAX_VALUE;
              for (let Ys = 0; Ys < xs.length; Ys++) {
                const Xs = xs[Ys];
                if (!Xs) continue;
                const rs = Xs.A_().boundingBox;
                for (let xs = 0; xs < rs.vectorsWorld.length; xs++) Gs.o.TransformCoordinatesToRef(rs.vectorsWorld[xs], ds, ss), ss.x < this._orthoLeft && (this._orthoLeft = ss.x), ss.y < this._orthoBottom && (this._orthoBottom = ss.y), ss.x > this._orthoRight && (this._orthoRight = ss.x), ss.y > this._orthoTop && (this._orthoTop = ss.y), this.autoCalcShadowZBounds && (ss.z < fs && (fs = ss.z), ss.z > Bs && (Bs = ss.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = fs, this._shadowMaxZ = Bs)
            }
            const Bs = this._orthoRight - this._orthoLeft,
              Ys = this._orthoTop - this._orthoBottom,
              Xs = void 0 !== this.shadowMinZ ? this.shadowMinZ : fs?.minZ || 0,
              rs = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : fs?.maxZ || 1e4,
              Es = this.x_().IK().bGs;
            Gs.d.OrthoOffCenterLHToRef(this._orthoLeft - Bs * this.shadowOrthoScale, this._orthoRight + Bs * this.shadowOrthoScale, this._orthoBottom - Ys * this.shadowOrthoScale, this._orthoTop + Ys * this.shadowOrthoScale, Es ? rs : Xs, Es ? Xs : rs, ss, this.x_().IK().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(ss, ds) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, ds), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, ds), this)
          }
          transferToNodeMaterialEffect(ss, ds) {
            return this.computeTransformedInformation() ? (ss.setFloat3(ds, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (ss.setFloat3(ds, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(ss) {
            const ds = this._scene.IK();
            return !ds.bGs && ds.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(ss) {
            const ds = this._scene.IK();
            return ds.bGs && ds.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(ss, ds) {
            ss["DIRLIGHT" + ds] = !0
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ls[Symbol.metadata] ?? null) : void 0;
          ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], rs = [(0, Bs.I)()], Es = [(0, Bs.I)()], qs = [(0, Bs.I)("orthoLeft")], Ns = [(0, Bs.I)("orthoRight")], Ks = [(0, Bs.I)("orthoTop")], ws = [(0, Bs.I)("orthoBottom")], (0, fs.h)(ss, null, ds, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: ss => "shadowFrustumSize" in ss,
              get: ss => ss.shadowFrustumSize
            },
            metadata: Gs
          }, null, Vs), (0, fs.h)(ss, null, xs, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "shadowOrthoScale" in ss,
              get: ss => ss.shadowOrthoScale
            },
            metadata: Gs
          }, null, Vs), (0, fs.h)(null, null, rs, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoUpdateExtends" in ss,
              get: ss => ss.autoUpdateExtends,
              set: (ss, ds) => {
                ss.autoUpdateExtends = ds
              }
            },
            metadata: Gs
          }, Fs, is), (0, fs.h)(null, null, Es, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoCalcShadowZBounds" in ss,
              get: ss => ss.autoCalcShadowZBounds,
              set: (ss, ds) => {
                ss.autoCalcShadowZBounds = ds
              }
            },
            metadata: Gs
          }, Os, ps), (0, fs.h)(null, null, qs, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoLeft" in ss,
              get: ss => ss._orthoLeft,
              set: (ss, ds) => {
                ss._orthoLeft = ds
              }
            },
            metadata: Gs
          }, us, gs), (0, fs.h)(null, null, Ns, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoRight" in ss,
              get: ss => ss._orthoRight,
              set: (ss, ds) => {
                ss._orthoRight = ds
              }
            },
            metadata: Gs
          }, es, Rs), (0, fs.h)(null, null, Ks, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoTop" in ss,
              get: ss => ss._orthoTop,
              set: (ss, ds) => {
                ss._orthoTop = ds
              }
            },
            metadata: Gs
          }, Ss, bs), (0, fs.h)(null, null, ws, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoBottom" in ss,
              get: ss => ss._orthoBottom,
              set: (ss, ds) => {
                ss._orthoBottom = ds
              }
            },
            metadata: Gs
          }, Ws, cs), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss
      })(),
      Ns = !1;
    Ns || (Ns = !0, rs.e.AddNodeConstructor("Light_Type_1", ((ss, ds) => () => new qs(ss, Gs.o.Zero(), ds))), (0, Es.e)("BABYLON.DirectionalLight", qs))
  },
  42036: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      e: () => Gs,
      g: () => Ys,
      i: () => Xs
    });
    var fs = xs(40390);
    class Bs {
      constructor(ss, ds, xs) {
        this.gradient = ss, this.color1 = ds, this.color2 = xs
      }
      getColorToRef(ss) {
        this.color2 ? fs.d.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.Xk(this.color1)
      }
    }
    class Gs {
      constructor(ss, ds) {
        this.gradient = ss, this.color = ds
      }
    }
    class Ys {
      constructor(ss, ds, xs) {
        this.gradient = ss, this.factor1 = ds, this.factor2 = xs
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Xs {
      static GetCurrentGradient(ss, ds, xs) {
        if (ds[0].gradient > ss) return void xs(ds[0], ds[0], 1);
        for (let Bs = 0; Bs < ds.length - 1; Bs++) {
          const fs = ds[Bs],
            Gs = ds[Bs + 1];
          if (ss >= fs.gradient && ss <= Gs.gradient) {
            return void xs(fs, Gs, (ss - fs.gradient) / (Gs.gradient - fs.gradient))
          }
        }
        const fs = ds.length - 1;
        xs(ds[fs], ds[fs], 1)
      }
    }
  },
  42044: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys
    });
    var fs = xs(40273),
      Bs = xs(40301),
      Gs = xs(42002);
    class Ys {
      constructor() {
        this.direction1 = new fs.o(0, 1, 0), this.direction2 = new fs.o(0, 1, 0), this.minEmitBox = new fs.o(-.5, -.5, -.5), this.maxEmitBox = new fs.o(.5, .5, .5)
      }
      startDirectionFunction(ss, ds, xs, Gs) {
        const Ys = (0, Bs.RandomRange)(this.direction1.x, this.direction2.x),
          Xs = (0, Bs.RandomRange)(this.direction1.y, this.direction2.y),
          rs = (0, Bs.RandomRange)(this.direction1.z, this.direction2.z);
        if (Gs) return ds.x = Ys, ds.y = Xs, void(ds.z = rs);
        fs.o.TransformNormalFromFloatsToRef(Ys, Xs, rs, ss, ds)
      }
      startPositionFunction(ss, ds, xs, Gs) {
        const Ys = (0, Bs.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Xs = (0, Bs.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          rs = (0, Bs.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Gs) return ds.x = Ys, ds.y = Xs, void(ds.z = rs);
        fs.o.TransformCoordinatesFromFloatsToRef(Ys, Xs, rs, ss, ds)
      }
      clone() {
        const ss = new Ys;
        return Gs.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2), ss.setVector3("minEmitBox", this.minEmitBox), ss.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(ss) {
        ss.addUniform("direction1", 3), ss.addUniform("direction2", 3), ss.addUniform("minEmitBox", 3), ss.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.cGs(), ss.direction2 = this.direction2.cGs(), ss.minEmitBox = this.minEmitBox.cGs(), ss.maxEmitBox = this.maxEmitBox.cGs(), ss
      }
      parse(ss) {
        fs.o.FromArrayToRef(ss.direction1, 0, this.direction1), fs.o.FromArrayToRef(ss.direction2, 0, this.direction2), fs.o.FromArrayToRef(ss.minEmitBox, 0, this.minEmitBox), fs.o.FromArrayToRef(ss.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41998: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      f: () => Ys
    });
    var fs = xs(40273),
      Bs = xs(40301),
      Gs = xs(42002);
    class Ys {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ss, this.height = ds, this.radiusRange = xs, this.directionRandomizer = Bs, this._tempVector = fs.o.Zero()
      }
      startDirectionFunction(ss, ds, xs, Gs, Ys) {
        xs.position.subtractToRef(ss.getTranslation(), this._tempVector), this._tempVector.normalize(), fs.o.TransformNormalToRef(this._tempVector, Ys, this._tempVector);
        const Xs = (0, Bs.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let rs = Math.atan2(this._tempVector.x, this._tempVector.z);
        rs += (0, Bs.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Xs, this._tempVector.x = Math.sin(rs), this._tempVector.z = Math.cos(rs), this._tempVector.normalize(), Gs ? ds.Xk(this._tempVector) : fs.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ss, ds)
      }
      startPositionFunction(ss, ds, xs, Gs) {
        const Ys = (0, Bs.RandomRange)(-this.height / 2, this.height / 2),
          Xs = (0, Bs.RandomRange)(0, 2 * Math.PI),
          rs = (0, Bs.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          Es = Math.sqrt(rs) * this.radius,
          qs = Es * Math.cos(Xs),
          Ns = Es * Math.sin(Xs);
        Gs ? ds.Bfs(qs, Ys, Ns) : fs.o.TransformCoordinatesFromFloatsToRef(qs, Ys, Ns, ss, ds)
      }
      clone() {
        const ss = new Ys(this.radius, this.directionRandomizer);
        return Gs.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("height", this.height), ss.setFloat("radiusRange", this.radiusRange), ss.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("height", 1), ss.addUniform("radiusRange", 1), ss.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.radius = this.radius, ss.height = this.height, ss.radiusRange = this.radiusRange, ss.directionRandomizer = this.directionRandomizer, ss
      }
      parse(ss) {
        this.radius = ss.radius, this.height = ss.height, this.radiusRange = ss.radiusRange, this.directionRandomizer = ss.directionRandomizer
      }
    }
    class Xs extends Ys {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new fs.o(0, 1, 0),
          Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new fs.o(0, 1, 0);
        super(ss, ds, xs), this.direction1 = Bs, this.direction2 = Gs
      }
      startDirectionFunction(ss, ds, xs, Gs) {
        const Ys = (0, Bs.RandomRange)(this.direction1.x, this.direction2.x),
          Xs = (0, Bs.RandomRange)(this.direction1.y, this.direction2.y),
          rs = (0, Bs.RandomRange)(this.direction1.z, this.direction2.z);
        Gs ? ds.Bfs(Ys, Xs, rs) : fs.o.TransformNormalFromFloatsToRef(Ys, Xs, rs, ss, ds)
      }
      clone() {
        const ss = new Xs(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Gs.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("height", this.height), ss.setFloat("radiusRange", this.radiusRange), ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("height", 1), ss.addUniform("radiusRange", 1), ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const ss = super.serialize();
        return ss.direction1 = this.direction1.cGs(), ss.direction2 = this.direction2.cGs(), ss
      }
      parse(ss) {
        super.parse(ss), fs.o.FromArrayToRef(ss.direction1, 0, this.direction1), fs.o.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
  },
  56487: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Pj
    });
    var fs = xs(42036),
      Bs = xs(40298),
      Gs = xs(40273),
      Ys = xs(43867),
      Xs = xs(56493),
      rs = xs(40293),
      Es = xs(43998),
      qs = xs(40390),
      Ns = xs(42044),
      Ks = xs(42002),
      ws = xs(40301);
    class Ls {
      constructor() {
        this.direction1 = new Gs.o(0, 1, 0), this.direction2 = new Gs.o(0, 1, 0)
      }
      startDirectionFunction(ss, ds, xs, fs) {
        const Bs = (0, ws.RandomRange)(this.direction1.x, this.direction2.x),
          Ys = (0, ws.RandomRange)(this.direction1.y, this.direction2.y),
          Xs = (0, ws.RandomRange)(this.direction1.z, this.direction2.z);
        fs ? ds.Bfs(Bs, Ys, Xs) : Gs.o.TransformNormalFromFloatsToRef(Bs, Ys, Xs, ss, ds)
      }
      startPositionFunction(ss, ds, xs, fs) {
        fs ? ds.Bfs(0, 0, 0) : Gs.o.TransformCoordinatesFromFloatsToRef(0, 0, 0, ss, ds)
      }
      clone() {
        const ss = new Ls;
        return Ks.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.cGs(), ss.direction2 = this.direction2.cGs(), ss
      }
      parse(ss) {
        Gs.o.FromArrayToRef(ss.direction1, 0, this.direction1), Gs.o.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    class Vs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ss, this.radiusRange = ds, this.directionRandomizer = xs
      }
      startDirectionFunction(ss, ds, xs, fs) {
        const Bs = xs.position.subtract(ss.getTranslation()).normalize(),
          Ys = (0, ws.RandomRange)(0, this.directionRandomizer),
          Xs = (0, ws.RandomRange)(0, this.directionRandomizer),
          rs = (0, ws.RandomRange)(0, this.directionRandomizer);
        Bs.x += Ys, Bs.y += Xs, Bs.z += rs, Bs.normalize(), fs ? ds.Xk(Bs) : Gs.o.TransformNormalFromFloatsToRef(Bs.x, Bs.y, Bs.z, ss, ds)
      }
      startPositionFunction(ss, ds, xs, fs) {
        const Bs = this.radius - (0, ws.RandomRange)(0, this.radius * this.radiusRange),
          Ys = (0, ws.RandomRange)(0, 1),
          Xs = (0, ws.RandomRange)(0, 2 * Math.PI),
          rs = Math.acos(2 * Ys - 1),
          Es = Bs * Math.cos(Xs) * Math.sin(rs),
          qs = Bs * Math.cos(rs),
          Ns = Bs * Math.sin(Xs) * Math.sin(rs);
        fs ? ds.Bfs(Es, Math.abs(qs), Ns) : Gs.o.TransformCoordinatesFromFloatsToRef(Es, Math.abs(qs), Ns, ss, ds)
      }
      clone() {
        const ss = new Vs(this.radius, this.directionRandomizer);
        return Ks.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("radiusRange", this.radiusRange), ss.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("radiusRange", 1), ss.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.radius = this.radius, ss.radiusRange = this.radiusRange, ss.directionRandomizer = this.directionRandomizer, ss
      }
      parse(ss) {
        this.radius = ss.radius, this.radiusRange = ss.radiusRange, this.directionRandomizer = ss.directionRandomizer
      }
    }
    class Fs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ss, this.radiusRange = ds, this.directionRandomizer = xs
      }
      startDirectionFunction(ss, ds, xs, fs) {
        const Bs = xs.position.subtract(ss.getTranslation()).normalize(),
          Ys = (0, ws.RandomRange)(0, this.directionRandomizer),
          Xs = (0, ws.RandomRange)(0, this.directionRandomizer),
          rs = (0, ws.RandomRange)(0, this.directionRandomizer);
        Bs.x += Ys, Bs.y += Xs, Bs.z += rs, Bs.normalize(), fs ? ds.Xk(Bs) : Gs.o.TransformNormalFromFloatsToRef(Bs.x, Bs.y, Bs.z, ss, ds)
      }
      startPositionFunction(ss, ds, xs, fs) {
        const Bs = this.radius - (0, ws.RandomRange)(0, this.radius * this.radiusRange),
          Ys = (0, ws.RandomRange)(0, 1),
          Xs = (0, ws.RandomRange)(0, 2 * Math.PI),
          rs = Math.acos(2 * Ys - 1),
          Es = Bs * Math.cos(Xs) * Math.sin(rs),
          qs = Bs * Math.cos(rs),
          Ns = Bs * Math.sin(Xs) * Math.sin(rs);
        fs ? ds.Bfs(Es, qs, Ns) : Gs.o.TransformCoordinatesFromFloatsToRef(Es, qs, Ns, ss, ds)
      }
      clone() {
        const ss = new Fs(this.radius, this.directionRandomizer);
        return Ks.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("radiusRange", this.radiusRange), ss.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("radiusRange", 1), ss.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.radius = this.radius, ss.radiusRange = this.radiusRange, ss.directionRandomizer = this.directionRandomizer, ss
      }
      parse(ss) {
        this.radius = ss.radius, this.radiusRange = ss.radiusRange, this.directionRandomizer = ss.directionRandomizer
      }
    }
    class is extends Fs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Gs.o(0, 1, 0),
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Gs.o(0, 1, 0);
        super(ss), this.direction1 = ds, this.direction2 = xs
      }
      startDirectionFunction(ss, ds, xs, fs) {
        const Bs = (0, ws.RandomRange)(this.direction1.x, this.direction2.x),
          Ys = (0, ws.RandomRange)(this.direction1.y, this.direction2.y),
          Xs = (0, ws.RandomRange)(this.direction1.z, this.direction2.z);
        fs ? ds.Bfs(Bs, Ys, Xs) : Gs.o.TransformNormalFromFloatsToRef(Bs, Ys, Xs, ss, ds)
      }
      clone() {
        const ss = new is(this.radius, this.direction1, this.direction2);
        return Ks.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("radiusRange", this.radiusRange), ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("radiusRange", 1), ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const ss = super.serialize();
        return ss.direction1 = this.direction1.cGs(), ss.direction2 = this.direction2.cGs(), ss
      }
      parse(ss) {
        super.parse(ss), Gs.o.FromArrayToRef(ss.direction1, 0, this.direction1), Gs.o.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    var Os = xs(41998);
    class ps {
      get radius() {
        return this._radius
      }
      set radius(ss) {
        this._radius = ss, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(ss) {
        this._angle = ss, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = xs, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = ds, this.radius = ss
      }
      startDirectionFunction(ss, ds, xs, fs) {
        const Bs = xs.position.subtract(ss.getTranslation()).normalize(),
          Ys = (0, ws.RandomRange)(0, this.directionRandomizer),
          Xs = (0, ws.RandomRange)(0, this.directionRandomizer),
          rs = (0, ws.RandomRange)(0, this.directionRandomizer);
        Bs.x += Ys, Bs.y += Xs, Bs.z += rs, Bs.normalize(), fs ? ds.Xk(Bs) : Gs.o.TransformNormalFromFloatsToRef(Bs.x, Bs.y, Bs.z, ss, ds)
      }
      startPositionFunction(ss, ds, xs, fs) {
        const Bs = (0, ws.RandomRange)(0, 2 * Math.PI);
        let Ys;
        this.emitFromSpawnPointOnly ? Ys = 1e-4 : (Ys = (0, ws.RandomRange)(0, this.heightRange), Ys = 1 - Ys * Ys);
        let Xs = this._radius - (0, ws.RandomRange)(0, this._radius * this.radiusRange);
        Xs *= Ys;
        const rs = Xs * Math.sin(Bs),
          Es = Xs * Math.cos(Bs),
          qs = Ys * this._height;
        if (fs) return ds.x = rs, ds.y = qs, void(ds.z = Es);
        Gs.o.TransformCoordinatesFromFloatsToRef(rs, qs, Es, ss, ds)
      }
      clone() {
        const ss = new ps(this._radius, this._angle, this.directionRandomizer);
        return Ks.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat2("radius", this._radius, this.radiusRange), ss.setFloat("coneAngle", this._angle), ss.setFloat2("height", this._height, this.heightRange), ss.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 2), ss.addUniform("coneAngle", 1), ss.addUniform("height", 2), ss.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let ss = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (ss += "\n#define CONEEMITTERSPAWNPOINT"), ss
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.radius = this._radius, ss.angle = this._angle, ss.directionRandomizer = this.directionRandomizer, ss.radiusRange = this.radiusRange, ss.heightRange = this.heightRange, ss.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, ss
      }
      parse(ss) {
        this.radius = ss.radius, this.angle = ss.angle, this.directionRandomizer = ss.directionRandomizer, this.radiusRange = void 0 !== ss.radiusRange ? ss.radiusRange : 1, this.heightRange = void 0 !== ss.heightRange ? ss.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== ss.emitFromSpawnPointOnly && ss.emitFromSpawnPointOnly
      }
    }
    class us extends ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Gs.o(0, 1, 0),
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Gs.o(0, 1, 0);
        super(ss, ds), this.direction1 = xs, this.direction2 = fs
      }
      startDirectionFunction(ss, ds, xs, fs) {
        const Bs = (0, ws.RandomRange)(this.direction1.x, this.direction2.x),
          Ys = (0, ws.RandomRange)(this.direction1.y, this.direction2.y),
          Xs = (0, ws.RandomRange)(this.direction1.z, this.direction2.z);
        fs ? ds.Bfs(Bs, Ys, Xs) : Gs.o.TransformNormalFromFloatsToRef(Bs, Ys, Xs, ss, ds)
      }
      clone() {
        const ss = new us(this.radius, this.angle, this.direction1, this.direction2);
        return Ks.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        super.applyToShader(ss), ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        super.buildUniformLayout(ss), ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const ss = super.serialize();
        return ss.direction1 = this.direction1.cGs(), ss.direction2 = this.direction2.cGs(), ss
      }
      parse(ss) {
        super.parse(ss), Gs.o.FromArrayToRef(ss.direction1, 0, this.direction1), Gs.o.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    class gs {
      get mesh() {
        return this._mesh
      }
      set mesh(ss) {
        this._mesh !== ss && (this._mesh = ss, ss ? (this._indices = ss.HGs(), this._positions = ss.getVerticesData(Ys.l.PositionKind), this._normals = ss.getVerticesData(Ys.l.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Gs.o.Zero(), this._mesh = null, this.direction1 = new Gs.o(0, 1, 0), this.direction2 = new Gs.o(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = ss
      }
      startDirectionFunction(ss, ds, xs, fs) {
        if (this.useMeshNormalsForDirection && this._normals) return void Gs.o.TransformNormalToRef(this._storedNormal, ss, ds);
        const Bs = (0, ws.RandomRange)(this.direction1.x, this.direction2.x),
          Ys = (0, ws.RandomRange)(this.direction1.y, this.direction2.y),
          Xs = (0, ws.RandomRange)(this.direction1.z, this.direction2.z);
        fs ? ds.Bfs(Bs, Ys, Xs) : Gs.o.TransformNormalFromFloatsToRef(Bs, Ys, Xs, ss, ds)
      }
      startPositionFunction(ss, ds, xs, fs) {
        if (!this._indices || !this._positions) return;
        const Bs = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Ys = Math.random(),
          Xs = Math.random() * (1 - Ys),
          rs = 1 - Ys - Xs,
          Es = this._indices[Bs],
          qs = this._indices[Bs + 1],
          Ns = this._indices[Bs + 2],
          Ks = Gs.k.kK[0],
          ws = Gs.k.kK[1],
          Ls = Gs.k.kK[2],
          Vs = Gs.k.kK[3];
        Gs.o.FromArrayToRef(this._positions, 3 * Es, Ks), Gs.o.FromArrayToRef(this._positions, 3 * qs, ws), Gs.o.FromArrayToRef(this._positions, 3 * Ns, Ls), Vs.x = Ys * Ks.x + Xs * ws.x + rs * Ls.x, Vs.y = Ys * Ks.y + Xs * ws.y + rs * Ls.y, Vs.z = Ys * Ks.z + Xs * ws.z + rs * Ls.z, fs ? ds.Bfs(Vs.x, Vs.y, Vs.z) : Gs.o.TransformCoordinatesFromFloatsToRef(Vs.x, Vs.y, Vs.z, ss, ds), this.useMeshNormalsForDirection && this._normals && (Gs.o.FromArrayToRef(this._normals, 3 * Es, Ks), Gs.o.FromArrayToRef(this._normals, 3 * qs, ws), Gs.o.FromArrayToRef(this._normals, 3 * Ns, Ls), this._storedNormal.x = Ys * Ks.x + Xs * ws.x + rs * Ls.x, this._storedNormal.y = Ys * Ks.y + Xs * ws.y + rs * Ls.y, this._storedNormal.z = Ys * Ks.z + Xs * ws.z + rs * Ls.z)
      }
      clone() {
        const ss = new gs(this.mesh);
        return Ks.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.cGs(), ss.direction2 = this.direction2.cGs(), ss.meshId = this.mesh?.id, ss.useMeshNormalsForDirection = this.useMeshNormalsForDirection, ss
      }
      parse(ss, ds) {
        Gs.o.FromArrayToRef(ss.direction1, 0, this.direction1), Gs.o.FromArrayToRef(ss.direction2, 0, this.direction2), ss.meshId && ds && (this.mesh = ds.getLastMeshById(ss.meshId)), this.useMeshNormalsForDirection = ss.useMeshNormalsForDirection
      }
    }
    class es {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ss) {
        this._targetStopDuration !== ss && (this._targetStopDuration = ss)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(ss) {
        this._noiseTexture !== ss && (this._noiseTexture = ss, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(ss) {
        this._attractors.push(ss)
      }
      removeAttractor(ss) {
        const ds = this._attractors.indexOf(ss); - 1 !== ds && this._attractors.splice(ds, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(ss) {
        this._animationSheetEnabled !== ss && (this._animationSheetEnabled = ss)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(ss) {
        this._isAnimationSheetEnabled != ss && (this._isAnimationSheetEnabled = ss, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(ss) {
        this._useLogarithmicDepth = ss && this.x_().IK().getCaps().fragmentDepthSupported
      }
      x_() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(ss) {
        switch (ss) {
          case es.BLENDMODE_MULTIPLYADD:
            return;
          case es.BLENDMODE_ADD:
            ss = 1;
            break;
          case es.BLENDMODE_ONEONE:
            ss = 6;
            break;
          case es.BLENDMODE_STANDARD:
            ss = 2;
            break;
          case es.BLENDMODE_MULTIPLY:
            ss = 4;
            break;
          case es.BLENDMODE_SUBTRACT:
            ss = 3
        }
        this._engine.setAlphaMode(ss)
      }
      getDragGradients() {
        return this._dragGradients
      }
      getLimitVelocityGradients() {
        return this._limitVelocityGradients
      }
      getColorGradients() {
        return this._colorGradients
      }
      getSizeGradients() {
        return this._sizeGradients
      }
      getColorRemapGradients() {
        return this._colorRemapGradients
      }
      getAlphaRemapGradients() {
        return this._alphaRemapGradients
      }
      getLifeTimeGradients() {
        return this._lifeTimeGradients
      }
      getAngularSpeedGradients() {
        return this._angularSpeedGradients
      }
      getVelocityGradients() {
        return this._velocityGradients
      }
      getStartSizeGradients() {
        return this._startSizeGradients
      }
      getEmitRateGradients() {
        return this._emitRateGradients
      }
      addEmitRateGradient(ss, ds, xs) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, ss, ds, xs), this
      }
      removeEmitRateGradient(ss) {
        return this._removeFactorGradient(this._emitRateGradients, ss), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Gs.o.Zero()
      }
      set direction1(ss) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = ss)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Gs.o.Zero()
      }
      set direction2(ss) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = ss)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Gs.o.Zero()
      }
      set minEmitBox(ss) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = ss)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Gs.o.Zero()
      }
      set maxEmitBox(ss) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = ss)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(ss) {
        this._billboardMode !== ss && (this._billboardMode = ss, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(ss) {
        this._isBillboardBased !== ss && (this._isBillboardBased = ss, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(ss) {
        this._attachImageProcessingConfiguration(ss)
      }
      _attachImageProcessingConfiguration(ss) {
        ss !== this._imageProcessingConfiguration && (!ss && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = ss)
      }
      _reset() {}
      _addFactorGradient(ss, ds, xs, Bs) {
        const Gs = new fs.g(ds, xs, Bs);
        ss.push(Gs), ss.sort(((ss, ds) => ss.gradient < ds.gradient ? -1 : ss.gradient > ds.gradient ? 1 : 0))
      }
      _removeFactorGradient(ss, ds) {
        if (!ss) return;
        let xs = 0;
        for (const fs of ss) {
          if (fs.gradient === ds) {
            ss.splice(xs, 1);
            break
          }
          xs++
        }
      }
      _removeGradientAndTexture(ss, ds, xs) {
        if (!ds) return this;
        let fs = 0;
        for (const Bs of ds) {
          if (Bs.gradient === ss) {
            ds.splice(fs, 1);
            break
          }
          fs++
        }
        return xs && xs.dispose(), this
      }
      constructor(ss) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Gs.o.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Gs.o(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = es.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Gs.m(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Gs.o(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Gs.o.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new qs.d(1, 1, 1, 1), this.color2 = new qs.d(1, 1, 1, 1), this.colorDead = new qs.d(0, 0, 0, 1), this.textureMask = new qs.d(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new Es.d, this.id = ss, this.name = ss
      }
      createPointEmitter(ss, ds) {
        const xs = function(ss, ds) {
          const xs = new Ls;
          return xs.direction1 = ss, xs.direction2 = ds, xs
        }(ss, ds);
        return this.particleEmitterType = xs, xs
      }
      createHemisphericEmitter() {
        const ss = function() {
          return new Vs(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ss, ss
      }
      createSphereEmitter() {
        const ss = function() {
          return new Fs(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ss, ss
      }
      createDirectedSphereEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Gs.o(0, 1, 0),
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Gs.o(0, 1, 0);
          return new is(ss, ds, xs)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Gs.o(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Gs.o(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createCylinderEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new Os.f(ss, ds, xs, fs)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = ss, ss
      }
      createDirectedCylinderEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Gs.o(0, 1, 0),
            Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Gs.o(0, 1, 0);
          return new Os.d(ss, ds, xs, fs, Bs)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Gs.o(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Gs.o(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createConeEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new ps(ss, ds)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = ss, ss
      }
      createDirectedConeEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Gs.o(0, 1, 0),
            fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Gs.o(0, 1, 0);
          return new us(ss, ds, xs, fs)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Gs.o(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Gs.o(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createBoxEmitter(ss, ds, xs, fs) {
        const Bs = new Ns.c;
        return this.particleEmitterType = Bs, this.direction1 = ss, this.direction2 = ds, this.minEmitBox = xs, this.maxEmitBox = fs, Bs
      }
      createMeshEmitter() {
        const ss = function() {
          return new gs(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = ss, ss
      }
    }
    es.BLENDMODE_ONEONE = 0, es.BLENDMODE_STANDARD = 1, es.BLENDMODE_ADD = 2, es.BLENDMODE_MULTIPLY = 3, es.BLENDMODE_MULTIPLYADD = 4, es.BLENDMODE_SUBTRACT = -1;
    class Rs {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new qs.d(0, 0, 0, 0), this.currentColor2 = new qs.d(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Gs.o.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class Ss {
      constructor(ss) {
        this.particleSystem = ss, this.position = Gs.o.Zero(), this.direction = Gs.o.Zero(), this.color = new qs.d(0, 0, 0, 0), this.colorStep = new qs.d(0, 0, 0, 0), this.initialColor = new qs.d(0, 0, 0, 0), this.colorDead = new qs.d(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Gs.m(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new Rs, this.id = Ss._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let ss = this.age,
          ds = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === ds ? (ds = 1, ss = this._properties.randomCellOffset) : ss += this._properties.randomCellOffset);
        const xs = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let fs;
        fs = this._properties.initialSpriteCellLoop ? (0, ws.Clamp)(ss * ds % this.lifeTime / this.lifeTime) : (0, ws.Clamp)(ss * ds / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + fs * xs | 0
      }
      _inheritParticleInfoToSubEmitter(ss) {
        if (ss.particleSystem.emitter.position) {
          const ds = ss.particleSystem.emitter;
          if (ds.position.Xk(this.position), ss.inheritDirection) {
            const ss = Gs.k.kK[0];
            this.direction.normalizeToRef(ss), ds.setDirection(ss, 0, Math.PI / 2)
          }
        } else {
          ss.particleSystem.emitter.Xk(this.position)
        }
        this.direction.scaleToRef(ss.inheritedVelocityAmount / 2, Gs.k.kK[0]), ss.particleSystem._inheritedVelocityOffset.Xk(Gs.k.kK[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const ss of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(ss)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = Ss._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(ss) {
        ss.position.Xk(this.position), this._properties.initialDirection ? ss._properties.initialDirection ? ss._properties.initialDirection.Xk(this._properties.initialDirection) : ss._properties.initialDirection = this._properties.initialDirection.clone() : ss._properties.initialDirection = null, ss.direction.Xk(this.direction), this._properties.localPosition && (ss._properties.localPosition ? ss._properties.localPosition.Xk(this._properties.localPosition) : ss._properties.localPosition = this._properties.localPosition.clone()), ss.color.Xk(this.color), ss.colorStep.Xk(this.colorStep), ss.initialColor.Xk(this.initialColor), ss.colorDead.Xk(this.colorDead), ss.lifeTime = this.lifeTime, ss.age = this.age, ss._properties.randomCellOffset = this._properties.randomCellOffset, ss.size = this.size, ss.scale.Xk(this.scale), ss.angle = this.angle, ss.angularSpeed = this.angularSpeed, ss.particleSystem = this.particleSystem, ss.cellIndex = this.cellIndex, ss.id = this.id, ss._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (ss._properties.currentColorGradient = this._properties.currentColorGradient, ss._properties.currentColor1.Xk(this._properties.currentColor1), ss._properties.currentColor2.Xk(this._properties.currentColor2)), this._properties.currentSizeGradient && (ss._properties.currentSizeGradient = this._properties.currentSizeGradient, ss._properties.currentSize1 = this._properties.currentSize1, ss._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (ss._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, ss._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, ss._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (ss._properties.currentVelocityGradient = this._properties.currentVelocityGradient, ss._properties.currentVelocity1 = this._properties.currentVelocity1, ss._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, ss._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (ss._properties.currentDragGradient = this._properties.currentDragGradient, ss._properties.currentDrag1 = this._properties.currentDrag1, ss._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (ss._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, ss._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, ss._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (ss.remapData && this.remapData ? ss.remapData.Xk(this.remapData) : ss.remapData = new Gs.p(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.Xk(this._properties.randomNoiseCoordinates1), ss._properties.randomNoiseCoordinates2.Xk(this._properties.randomNoiseCoordinates2)) : (ss._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), ss._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), ss.metadata = this.metadata
      }
    }
    Ss._Count = 0;
    var bs = xs(44815);
    class Ws {
      get currentFrame() {
        return this._currentFrame
      }
      get _evaluatedFrom() {
        return this._playbackFrom
      }
      get _evaluatedTo() {
        return this._playbackTo
      }
      get _evaluatedProgress() {
        return this._playbackProgress
      }
      get _evaluatedSyncRoot() {
        return this._playbackSyncRoot
      }
      get _evaluatedJump() {
        return this._playbackJumped
      }
      get weight() {
        return this._weight
      }
      get currentValue() {
        return this._currentValue
      }
      get targetPath() {
        return this._targetPath
      }
      get target() {
        return this._currentActiveTarget
      }
      get isAdditive() {
        return this._host && this._host.isAdditive
      }
      constructor(ss, ds, xs, fs) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = ds, this.aE = ss, this._scene = xs, this._host = fs, this._activeTargets = [], ds._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            gJ: this._getCorrectLoopMode()
          }, this._animation.dataType === bs.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Gs.d.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const ss = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, ss)
        }
        if (this.aE instanceof Array) {
          let ss = 0;
          for (const ds of this.aE) this._preparePath(ds, ss), this._getOriginalValues(ss), ss++;
          this._targetIsArray = !0
        } else this._preparePath(this.aE), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const Bs = ds.getEvents();
        if (Bs && Bs.length > 0)
          for (const Gs of Bs) this._events.push(Gs._clone());
        this._enableBlending = ss && ss.animationPropertiesOverride ? ss.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xs = this._animation.targetPropertyPath;
        if (xs.length > 1) {
          let fs = ss;
          for (let ss = 0; ss < xs.length - 1; ss++) {
            const ds = xs[ss];
            if (fs = fs[ds], void 0 === fs) throw new Error(`Invalid property (${ds}) in property path (${xs.join(".")})`)
          }
          this._targetPath = xs[xs.length - 1], this._activeTargets[ds] = fs
        } else this._targetPath = xs[0], this._activeTargets[ds] = ss;
        if (void 0 === this._activeTargets[ds][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${xs.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.aE instanceof Array) {
            let ss = 0;
            for (const ds of this.aE) void 0 !== this._originalValue[ss] && this._setValue(ds, this._activeTargets[ss], this._originalValue[ss], -1, ss), ss++
          } else void 0 !== this._originalValue[0] && this._setValue(this.aE, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let ss = 0; ss < this._events.length; ss++) this._events[ss].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const ss = this._animation.runtimeAnimations.indexOf(this);
        ss > -1 && this._animation.runtimeAnimations.splice(ss, 1)
      }
      setValue(ss, ds) {
        if (this._targetIsArray)
          for (let xs = 0; xs < this.aE.length; xs++) {
            const fs = this.aE[xs];
            this._setValue(fs, this._activeTargets[xs], ss, ds, xs)
          } else this._setValue(this.aE, this._directTarget, ss, ds, 0)
      }
      _getOriginalValues() {
        let ss, ds = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const xs = this._activeTargets[ds];
        if (bs.c.InheritOriginalValueFromActiveAnimations) {
          const ss = this._scene._activeAnimatables;
          for (let fs = 0; fs < ss.length; fs++) {
            const Bs = ss[fs]._runtimeAnimations;
            for (let ss = 0; ss < Bs.length; ss++) {
              const fs = Bs[ss];
              if (fs !== this && fs._targetPath === this._targetPath)
                for (let ss = 0; ss < fs._activeTargets.length; ss++)
                  if (fs._activeTargets[ss] === xs && void 0 !== fs._originalValue[ss]) return void(fs._originalValue[ss] && fs._originalValue[ss].clone ? this._originalValue[ds] = fs._originalValue[ss].clone() : this._originalValue[ds] = fs._originalValue[ss])
            }
          }
        }
        ss = xs.getLocalMatrix && "_matrix" === this._targetPath ? xs.getLocalMatrix() : xs[this._targetPath], ss && ss.clone ? this._originalValue[ds] = ss.clone() : this._originalValue[ds] = ss
      }
      _registerTargetForLateAnimationBinding(ss, ds) {
        const xs = ss.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(xs), xs._lateAnimationHolders || (xs._lateAnimationHolders = {}), xs._lateAnimationHolders[ss.targetPath] || (xs._lateAnimationHolders[ss.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: ds
        }), ss.isAdditive ? (xs._lateAnimationHolders[ss.targetPath].additiveAnimations.push(ss), xs._lateAnimationHolders[ss.targetPath].totalAdditiveWeight += ss.weight) : (xs._lateAnimationHolders[ss.targetPath].animations.push(ss), xs._lateAnimationHolders[ss.targetPath].totalWeight += ss.weight)
      }
      _setValue(ss, ds, xs, fs, Bs) {
        const Ys = this._scene._animationWrites,
          Xs = this._scene._animationWriteCount++;
        let rs = Ys[Xs];
        if (rs || (rs = Ys[Xs] = {
            runtimeAnimation: this,
            target: ss,
            weight: fs,
            additive: !1,
            blendingFactor: 1,
            SL: !1
          }), rs.runtimeAnimation = this, rs.target = ss, rs.weight = fs, rs.additive = this.isAdditive, rs.SL = !1, this._currentActiveTarget = ds, this._weight = fs, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const ss = ds[this._targetPath];
            ss.clone ? this._originalBlendValue = ss.clone() : this._originalBlendValue = ss
          }
          this._originalBlendValue.m ? bs.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Gs.d.DecomposeLerpToRef(this._originalBlendValue, xs, this._blendingFactor, this._currentValue) : this._currentValue = Gs.d.DecomposeLerp(this._originalBlendValue, xs, this._blendingFactor) : this._currentValue ? Gs.d.LerpToRef(this._originalBlendValue, xs, this._blendingFactor, this._currentValue) : this._currentValue = Gs.d.Lerp(this._originalBlendValue, xs, this._blendingFactor) : this._currentValue = bs.c._UniversalLerp(this._originalBlendValue, xs, this._blendingFactor);
          const fs = ss && ss.animationPropertiesOverride ? ss.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          rs.blendingFactor = this._blendingFactor, this._blendingFactor += fs
        } else rs.blendingFactor = 1, this._currentValue ? this._currentValue.Xk ? this._currentValue.Xk(xs) : this._currentValue = xs : this._currentValue = xs?.clone ? xs.clone() : xs; - 1 !== fs ? this._registerTargetForLateAnimationBinding(this, this._originalValue[Bs]) : this._animationState.gJ === bs.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[Bs], ds[this._targetPath]) : ds[this._targetPath] = this._originalValue[Bs] + this._currentValue : ds[this._targetPath] = this._currentValue, ss.MJs && ss.MJs(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.aE && this.aE.animationPropertiesOverride) {
          return "MorphTarget" === this.aE.getClassName?.() && null == this.aE._animationPropertiesOverride ? this._animation.gJ : this.aE.animationPropertiesOverride.gJ
        }
        return this._animation.gJ
      }
      goToFrame(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const xs = this._animation.getKeys();
        ss < xs[0].frame ? ss = xs[0].frame : ss > xs[xs.length - 1].frame && (ss = xs[xs.length - 1].frame);
        const fs = this._events;
        if (fs.length)
          for (let Gs = 0; Gs < fs.length; Gs++) fs[Gs].onlyOnce || (fs[Gs].isDone = fs[Gs].frame < ss);
        this._currentFrame = ss;
        const Bs = this._animation._interpolate(ss, this._animationState);
        this.setValue(Bs, ds)
      }
      _prepareForSpeedRatioChange(ss) {
        const ds = this._previousElapsedTime * (this._animation.framePerSecond * ss) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - ds
      }
      animate(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Ys = this._animation,
          Xs = Ys.targetPropertyPath;
        if (!Xs || Xs.length < 1) return this._stopped = !0, !1;
        let rs, Es = !0;
        const qs = this._events;
        let Ns;
        if (this._coreRuntimeAnimation) Ns = xs - ds, rs = this._coreRuntimeAnimation.currentFrame, this._currentFrame = rs, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Gs;
          (ds < this._minFrame || ds > this._maxFrame) && (ds = this._minFrame), (xs < this._minFrame || xs > this._maxFrame) && (xs = this._maxFrame), Ns = xs - ds;
          let Xs = ss * (Ys.framePerSecond * Bs) / 1e3 + this._absoluteFrameOffset,
            Ks = 0,
            ws = !1;
          const Ls = fs && this._animationState.gJ === bs.c.ANIMATIONLOOPMODE_YOYO;
          if (Ls) {
            const ss = (Xs - ds) / Ns,
              xs = Math.sin(ss * Math.PI);
            Xs = Math.abs(xs) * Ns + ds;
            const fs = xs >= 0 ? 1 : -1;
            this._yoyoDirection !== fs && (ws = !0), this._yoyoDirection = fs
          }
          if (this._previousElapsedTime = ss, this._previousAbsoluteFrame = Xs, !fs && xs >= ds && (Xs >= Ns && Bs > 0 || Xs <= 0 && Bs < 0)) Es = !1, Ks = Ys.evaluate(xs);
          else if (!fs && ds >= xs && (Xs <= Ns && Bs < 0 || Xs >= 0 && Bs > 0)) Es = !1, Ks = Ys.evaluate(ds);
          else if (this._animationState.gJ !== bs.c.ANIMATIONLOOPMODE_CYCLE) {
            const ss = xs.toString() + ds.toString();
            if (!this._offsetsCache[ss]) {
              this._animationState.repeatCount = 0, this._animationState.gJ = bs.c.ANIMATIONLOOPMODE_CYCLE;
              const fs = Ys._interpolate(ds, this._animationState),
                Bs = Ys._interpolate(xs, this._animationState);
              switch (this._animationState.gJ = this._getCorrectLoopMode(), Ys.dataType) {
                case bs.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[ss] = Bs - fs;
                  break;
                case bs.c.ANIMATIONTYPE_QUATERNION:
                case bs.c.ANIMATIONTYPE_VECTOR3:
                case bs.c.ANIMATIONTYPE_VECTOR2:
                case bs.c.ANIMATIONTYPE_SIZE:
                case bs.c.ANIMATIONTYPE_COLOR3:
                case bs.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[ss] = Bs.subtract(fs)
              }
              this._highLimitsCache[ss] = Bs
            }
            Ks = this._highLimitsCache[ss], Gs = this._offsetsCache[ss]
          }
          if (void 0 === Gs) switch (Ys.dataType) {
            case bs.c.ANIMATIONTYPE_FLOAT:
              Gs = 0;
              break;
            case bs.c.ANIMATIONTYPE_QUATERNION:
              Gs = bs.m;
              break;
            case bs.c.ANIMATIONTYPE_VECTOR3:
              Gs = bs.w;
              break;
            case bs.c.ANIMATIONTYPE_VECTOR2:
              Gs = bs.s;
              break;
            case bs.c.ANIMATIONTYPE_SIZE:
              Gs = bs.p;
              break;
            case bs.c.ANIMATIONTYPE_COLOR3:
              Gs = bs.f;
              break;
            case bs.c.ANIMATIONTYPE_COLOR4:
              Gs = bs.j
          }
          const Vs = this._host ? this._host.syncRoot : null;
          let Fs, is = this._playbackFrames,
            Os = !1;
          if (Vs) {
            const ss = Vs.toFrame - Vs.fromFrame,
              xs = Vs.masterFrame,
              fs = (xs - Vs.fromFrame) / ss;
            rs = ds + Ns * fs;
            const Bs = Vs.getAnimations()[0];
            if (Bs && 0 !== ss) {
              const ss = Ns * fs,
                ds = Bs._playbackTo - Bs._playbackFrom;
              if (0 !== ds && Bs._playbackFrom <= Vs.fromFrame && Bs._playbackTo >= Vs.toFrame) {
                is = Ns * Math.round((Bs._playbackFrames - (Bs._currentFrame - Bs._playbackFrom)) / ds) + ss
              } else Os = (xs - this._playbackSyncMasterFrame) * (Bs._playbackFrames - this._playbackSyncMasterPlayed) < 0, is = ss;
              Os = Os || Bs._playbackJumped, this._playbackSyncMasterPlayed = Bs._playbackFrames, this._playbackSyncMasterFrame = xs
            }
          } else rs = Xs > 0 && ds > xs || Xs < 0 && ds < xs ? Es && 0 !== Ns ? xs + Xs % Ns : ds : Es && 0 !== Ns ? ds + Xs % Ns : xs;
          if (!Ls && (Bs > 0 && this.currentFrame > rs || Bs < 0 && this.currentFrame < rs) || Ls && ws) {
            this._onLoop();
            for (let ss = 0; ss < qs.length; ss++) qs[ss].onlyOnce || (qs[ss].isDone = !1);
            this._animationState.key = Bs > 0 ? 0 : Ys.getKeys().length - 1
          }
          if (this._currentFrame = rs, this._animationState.repeatCount = 0 === Ns ? 0 : Xs / Ns | 0, this._animationState.highLimitValue = Ks, this._animationState.offsetValue = Gs, this._playbackFrom = ds, this._playbackTo = xs, this._playbackJumped = Os, this._playbackSyncRoot = Vs, Vs) Fs = is;
          else if (Es) Fs = Ls ? rs === ds && Xs === xs ? Ns : rs - ds : Xs;
          else {
            const ss = 0 !== Ns ? Math.floor(this._playbackFrames / Ns) : 0;
            Fs = (rs === xs ? ss + 1 : ss) * Ns
          }
          this._playbackFrames = Fs, this._playbackProgress = this._animationState.gJ === bs.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Ns : Fs
        }
        const Ks = Ys._interpolate(rs, this._animationState);
        if (this.setValue(Ks, Gs), qs.length)
          for (let ws = 0; ws < qs.length; ws++)
            if (Ns >= 0 && rs >= qs[ws].frame && qs[ws].frame >= ds || Ns < 0 && rs <= qs[ws].frame && qs[ws].frame <= ds) {
              const ss = qs[ws];
              ss.isDone || (ss.onlyOnce && (qs.splice(ws, 1), ws--), ss.isDone = !0, ss.action(rs))
            } return Es || (this._stopped = !0), Es
      }
    }
    var cs = xs(43625);
    class Hs {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(ss) {
        this._weight = -1 !== ss ? Math.min(Math.max(ss, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(ss) {
        for (let ds = 0; ds < this._runtimeAnimations.length; ds++) {
          this._runtimeAnimations[ds]._prepareForSpeedRatioChange(ss)
        }
        this._speedRatio = ss, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Xs = arguments.length > 6 ? arguments[6] : void 0,
          rs = arguments.length > 7 ? arguments[7] : void 0,
          Es = arguments.length > 8 ? arguments[8] : void 0,
          qs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Ns = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = ds, this.fromFrame = xs, this.toFrame = fs, this.loopAnimation = Gs, this.onAnimationEnd = Xs, this.onAnimationLoop = Es, this.isAdditive = qs, this.playOrder = Ns, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.AE = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new Bs.c, this.onAnimationLoopObservable = new Bs.c, this._scene = ss, rs && this.appendAnimations(ds, rs), this._speedRatio = Ys, ss._activeAnimatables.push(this)
      }
      syncWith(ss) {
        if (this._syncRoot = ss, ss) {
          const ss = this._scene._activeAnimatables.indexOf(this);
          ss > -1 && (this._scene._activeAnimatables.splice(ss, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(ss, ds) {
        for (let xs = 0; xs < ds.length; xs++) {
          const fs = ds[xs],
            Bs = new Ws(ss, fs, this._scene, this);
          Bs._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(Bs)
        }
      }
      getAnimationByTargetProperty(ss) {
        const ds = this._runtimeAnimations;
        for (let xs = 0; xs < ds.length; xs++)
          if (ds[xs].animation.targetProperty === ss) return ds[xs].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(ss) {
        const ds = this._runtimeAnimations;
        for (let xs = 0; xs < ds.length; xs++)
          if (ds[xs].animation.targetProperty === ss) return ds[xs];
        return null
      }
      reset() {
        const ss = this._runtimeAnimations;
        for (let ds = 0; ds < ss.length; ds++) ss[ds].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(ss) {
        const ds = this._runtimeAnimations;
        for (let xs = 0; xs < ds.length; xs++) ds[xs].animation.enableBlending = !0, ds[xs].animation.blendingSpeed = ss
      }
      disableBlending() {
        const ss = this._runtimeAnimations;
        for (let ds = 0; ds < ss.length; ds++) ss[ds].animation.enableBlending = !1
      }
      goToFrame(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = this._runtimeAnimations;
        if (xs[0]) {
          const ds = xs[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? xs[0].currentFrame;
          const fs = 0 === this.speedRatio ? 0 : (ss - this._frameToSyncFromJump) / ds * 1e3 / this.speedRatio;
          this._manualJumpDelay = -fs
        }
        for (let fs = 0; fs < xs.length; fs++) xs[fs].goToFrame(ss, ds ? this._weight : -1);
        this._goToFrame = ss
      }
      get paused() {
        return this.AE
      }
      pause() {
        this.AE || (this.AE = !0)
      }
      restart() {
        this.AE = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (ss || ds) {
          const Bs = this._scene._activeAnimatables.indexOf(this);
          if (Bs > -1) {
            const Gs = this._runtimeAnimations;
            for (let xs = Gs.length - 1; xs >= 0; xs--) {
              const fs = Gs[xs];
              ss && fs.animation.name != ss || (ds && !ds(fs.target) || (fs.dispose(), Gs.splice(xs, 1)))
            }
            0 == Gs.length && (xs || this._scene._activeAnimatables.splice(Bs, 1), fs || this._raiseOnAnimationEnd())
          }
        } else {
          const ss = this._scene._activeAnimatables.indexOf(this);
          if (ss > -1) {
            xs || this._scene._activeAnimatables.splice(ss, 1);
            const ds = this._runtimeAnimations;
            for (let ss = 0; ss < ds.length; ss++) ds[ss].dispose();
            this._runtimeAnimations.length = 0, fs || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((ss => {
          this.onAnimationEndObservable.add((() => {
            ss(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(ss) {
        if (this.AE) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = ss), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = ss, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += ss - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Hs.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let ds = !1;
        const xs = this._runtimeAnimations;
        let fs;
        for (fs = 0; fs < xs.length; fs++) {
          const Bs = xs[fs].animate(ss - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          ds = ds || Bs
        }
        if (this.animationStarted = ds, !ds) {
          if (this.disposeOnEnd)
            for (fs = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(fs, 1), fs = 0; fs < xs.length; fs++) xs[fs].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return ds
      }
    }

    function vs(ss) {
      if (0 === ss.totalWeight && 0 === ss.totalAdditiveWeight) return ss.originalValue;
      let ds = 1;
      const xs = Gs.k.kK[0],
        fs = Gs.k.kK[1],
        Bs = Gs.k.Quaternion[0];
      let Ys = 0;
      const Xs = ss.animations[0],
        rs = ss.originalValue;
      let Es, qs = !1;
      if (ss.totalWeight < 1) Es = 1 - ss.totalWeight, rs.decompose(fs, Bs, xs);
      else {
        if (Ys = 1, ds = ss.totalWeight, Es = Xs.weight / ds, 1 == Es) {
          if (!ss.totalAdditiveWeight) return Xs.currentValue;
          qs = !0
        }
        Xs.currentValue.decompose(fs, Bs, xs)
      }
      if (!qs) {
        fs.scaleInPlace(Es), xs.scaleInPlace(Es), Bs.scaleInPlace(Es);
        for (let Xs = Ys; Xs < ss.animations.length; Xs++) {
          const Ys = ss.animations[Xs];
          if (0 === Ys.weight) continue;
          Es = Ys.weight / ds;
          const rs = Gs.k.kK[2],
            qs = Gs.k.kK[3],
            Ns = Gs.k.Quaternion[1];
          Ys.currentValue.decompose(qs, Ns, rs), qs.scaleAndAddToRef(Es, fs), Ns.scaleAndAddToRef(Gs.f.Dot(Bs, Ns) > 0 ? Es : -Es, Bs), rs.scaleAndAddToRef(Es, xs)
        }
        Bs.normalize()
      }
      for (let Ks = 0; Ks < ss.additiveAnimations.length; Ks++) {
        const ds = ss.additiveAnimations[Ks];
        if (0 === ds.weight) continue;
        const Ys = Gs.k.kK[2],
          Xs = Gs.k.kK[3],
          rs = Gs.k.Quaternion[1];
        ds.currentValue.decompose(Xs, rs, Ys), Xs.multiplyToRef(fs, Xs), Gs.o.LerpToRef(fs, Xs, ds.weight, fs), Bs.multiplyToRef(rs, rs), Gs.f.SlerpToRef(Bs, rs, ds.weight, Bs), Ys.scaleAndAddToRef(ds.weight, xs)
      }
      const Ns = Xs ? Xs._animationState.workValue : Gs.k.Matrix[0].clone();
      return Gs.d.ComposeToRef(fs, Bs, xs, Ns), Ns
    }

    function Us(ss, ds) {
      if (0 === ss.totalWeight && 0 === ss.totalAdditiveWeight) return ds;
      const xs = ss.animations[0],
        fs = ss.originalValue;
      let Bs = ds;
      if (0 === ss.totalWeight && ss.totalAdditiveWeight > 0) Bs.Xk(fs);
      else if (1 === ss.animations.length) {
        if (Gs.f.SlerpToRef(fs, xs.currentValue, Math.min(1, ss.totalWeight), Bs), 0 === ss.totalAdditiveWeight) return Bs
      } else if (ss.animations.length > 1) {
        let xs, Ys, Xs = 1;
        if (ss.totalWeight < 1) {
          const ds = 1 - ss.totalWeight;
          xs = [], Ys = [], xs.push(fs), Ys.push(ds)
        } else {
          if (2 === ss.animations.length && (Gs.f.SlerpToRef(ss.animations[0].currentValue, ss.animations[1].currentValue, ss.animations[1].weight / ss.totalWeight, ds), 0 === ss.totalAdditiveWeight)) return ds;
          xs = [], Ys = [], Xs = ss.totalWeight
        }
        for (let ds = 0; ds < ss.animations.length; ds++) {
          const fs = ss.animations[ds];
          xs.push(fs.currentValue), Ys.push(fs.weight / Xs)
        }
        let rs = 0;
        for (let ss = 0; ss < xs.length;) ss ? (rs += Ys[ss], Gs.f.SlerpToRef(Bs, xs[ss], Ys[ss] / rs, Bs), ss++) : (Gs.f.SlerpToRef(xs[ss], xs[ss + 1], Ys[ss + 1] / (Ys[ss] + Ys[ss + 1]), ds), Bs = ds, rs = Ys[ss] + Ys[ss + 1], ss += 2)
      }
      for (let Ys = 0; Ys < ss.additiveAnimations.length; Ys++) {
        const ds = ss.additiveAnimations[Ys];
        0 !== ds.weight && (Bs.multiplyToRef(ds.currentValue, Gs.k.Quaternion[0]), Gs.f.SlerpToRef(Bs, Gs.k.Quaternion[0], ds.weight, Bs))
      }
      return Bs
    }

    function Ts(ss, ds) {
      ds && (ds.prototype.copyAnimationRange = function(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new bs.c(this.name, "_matrix", ss.animations[0].framePerSecond, bs.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Gs = ss.animations[0].getRange(ds);
        if (!Gs) return !1;
        const Ys = Gs.from,
          Xs = Gs.to,
          rs = ss.animations[0].getKeys(),
          Es = ss.length,
          qs = ss.getParent(),
          Ns = this.getParent(),
          Ks = fs && qs && Es && this.length && Es !== this.length,
          ws = Ks && Ns && qs ? Ns.length / qs.length : 1,
          Ls = fs && !Ns && Bs && (1 !== Bs.x || 1 !== Bs.y || 1 !== Bs.z),
          Vs = this.animations[0].getKeys();
        let Fs, is, Os;
        for (let ps = 0, us = rs.length; ps < us; ps++) Fs = rs[ps], Fs.frame >= Ys && Fs.frame <= Xs && (fs ? (Os = Fs.value.clone(), Ks ? (is = Os.getTranslation(), Os.setTranslation(is.scaleInPlace(ws))) : Ls && Bs ? (is = Os.getTranslation(), Os.setTranslation(is.multiplyInPlace(Bs))) : Os = Fs.value) : Os = Fs.value, Vs.push({
          frame: Fs.frame + xs,
          value: Os
        }));
        return this.animations[0].createRange(ds, Ys + xs, Xs + xs), !0
      }), ss && (ss.prototype._animate = function(ss) {
        const ds = this._animationWrites,
          xs = this._animationWriteCount;
        let fs = 0;
        for (let Gs = this._animationStepWriteCount; Gs < xs; Gs++) {
          const ss = ds[Gs];
          ss.SL && -1 === ss.weight || (ss.SL = !0, ds[Gs] = ds[fs], ds[fs] = ss, fs++)
        }
        for (let Gs = fs; Gs < xs; Gs++) {
          const ss = ds[Gs];
          ss.runtimeAnimation = null, ss.target = null
        }
        if (this._animationWriteCount = fs, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const Bs = cs.c.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = Bs
        }
        this.deltaTime = void 0 !== ss ? ss : this.useConstantAnimationDeltaTime ? 16 : (Bs - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = Bs;
        const Ys = this._activeAnimatables;
        if (0 === Ys.length) return;
        this._animationTime += this.deltaTime;
        const Xs = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Gs = 0; Gs < Ys.length; Gs++) {
          const ss = Ys[Gs];
          !ss._animate(Xs) && ss.disposeOnEnd && Gs--
        }! function(ss) {
          if (ss._registeredForLateAnimationBindings.length) {
            for (let ds = 0; ds < ss._registeredForLateAnimationBindings.length; ds++) {
              const xs = ss._registeredForLateAnimationBindings.data[ds];
              for (const ss in xs._lateAnimationHolders) {
                const ds = xs._lateAnimationHolders[ss],
                  fs = ds.animations[0],
                  Bs = ds.originalValue;
                if (void 0 === Bs || null === Bs) continue;
                const Ys = bs.c.AllowMatrixDecomposeForInterpolation && Bs.m;
                let Xs = xs[ss];
                if (Ys) Xs = vs(ds);
                else if (void 0 !== Bs.w) Xs = Us(ds, Xs || Gs.f.Identity());
                else {
                  let ss = 0,
                    xs = 1;
                  const Gs = fs && fs._animationState.gJ === bs.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (ds.totalWeight < 1) Xs = Gs ? Bs.clone ? Bs.clone() : Bs : fs && Bs.scale ? Bs.scale(1 - ds.totalWeight) : fs ? Bs * (1 - ds.totalWeight) : Bs.clone ? Bs.clone() : Bs;
                  else if (fs) {
                    xs = ds.totalWeight;
                    const Ys = fs.weight / xs;
                    Xs = 1 !== Ys ? fs.currentValue.scale ? fs.currentValue.scale(Ys) : fs.currentValue * Ys : (ds.animations.length > 1 || ds.additiveAnimations.length > 0) && fs.currentValue.clone ? fs.currentValue.clone() : fs.currentValue, Gs && (Xs.addToRef ? Xs.addToRef(Bs, Xs) : Xs += Bs), ss = 1
                  }
                  for (let fs = ss; fs < ds.animations.length; fs++) {
                    const ss = ds.animations[fs],
                      Bs = ss.weight / xs;
                    Bs && (ss.currentValue.scaleAndAddToRef ? ss.currentValue.scaleAndAddToRef(Bs, Xs) : Xs += ss.currentValue * Bs)
                  }
                  for (let fs = 0; fs < ds.additiveAnimations.length; fs++) {
                    const ss = ds.additiveAnimations[fs],
                      xs = ss.weight;
                    xs && (ss.currentValue.scaleAndAddToRef ? ss.currentValue.scaleAndAddToRef(xs, Xs) : Xs += ss.currentValue * xs)
                  }
                }
                xs[ss] = Xs
              }
              xs._lateAnimationHolders = {}
            }
            ss._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, ss.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((ss, ds) => ss.playOrder - ds.playOrder))
      }, ss.prototype.beginWeightedAnimation = function(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Bs = arguments.length > 4 ? arguments[4] : void 0,
          Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ys = arguments.length > 6 ? arguments[6] : void 0,
          Xs = arguments.length > 7 ? arguments[7] : void 0,
          rs = arguments.length > 8 ? arguments[8] : void 0,
          Es = arguments.length > 9 ? arguments[9] : void 0,
          qs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Ns = this.beginAnimation(ss, ds, xs, Bs, Gs, Ys, Xs, !1, rs, Es, qs);
        return Ns.weight = fs, Ns
      }, ss.prototype.beginAnimation = function(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Gs = arguments.length > 5 ? arguments[5] : void 0,
          Ys = arguments.length > 6 ? arguments[6] : void 0,
          Xs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          rs = arguments.length > 8 ? arguments[8] : void 0,
          Es = arguments.length > 9 ? arguments[9] : void 0,
          qs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (Bs < 0) {
          const ss = ds;
          ds = xs, xs = ss, Bs = -Bs
        }
        ds > xs && (Bs = -Bs), Xs && this.stopAnimation(ss, void 0, rs), Ys || (Ys = new Hs(this, ss, ds, xs, fs, Bs, Gs, void 0, Es, qs));
        const Ns = !rs || rs(ss);
        if (ss.animations && Ns && Ys.appendAnimations(ss, ss.animations), ss.getAnimatables) {
          const qs = ss.getAnimatables();
          for (let ss = 0; ss < qs.length; ss++) this.beginAnimation(qs[ss], ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es)
        }
        return Ys.reset(), Ys
      }, ss.prototype.beginHierarchyAnimation = function(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ys = arguments.length > 6 ? arguments[6] : void 0,
          Xs = arguments.length > 7 ? arguments[7] : void 0,
          rs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Es = arguments.length > 9 ? arguments[9] : void 0,
          qs = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Ns = ss.getDescendants(ds),
          Ks = [];
        Ks.push(this.beginAnimation(ss, xs, fs, Bs, Gs, Ys, Xs, rs, Es, void 0, qs));
        for (const ws of Ns) Ks.push(this.beginAnimation(ws, xs, fs, Bs, Gs, Ys, Xs, rs, Es, void 0, qs));
        return Ks
      }, ss.prototype.beginDirectAnimation = function(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Gs < 0) {
          const ss = xs;
          xs = fs, fs = ss, Gs = -Gs
        }
        xs > fs && (Gs = -Gs);
        return new Hs(this, ss, xs, fs, Bs, Gs, arguments.length > 6 ? arguments[6] : void 0, ds, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, ss.prototype.beginDirectHierarchyAnimation = function(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        let Es = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const qs = ss.getDescendants(ds),
          Ns = [];
        Ns.push(this.beginDirectAnimation(ss, xs, fs, Bs, Gs, Ys, Xs, rs, Es));
        for (const Ks of qs) Ns.push(this.beginDirectAnimation(Ks, xs, fs, Bs, Gs, Ys, Xs, rs, Es));
        return Ns
      }, ss.prototype.getAnimatableByTarget = function(ss) {
        for (let ds = 0; ds < this._activeAnimatables.length; ds++)
          if (this._activeAnimatables[ds].target === ss) return this._activeAnimatables[ds];
        return null
      }, ss.prototype.getAllAnimatablesByTarget = function(ss) {
        const ds = [];
        for (let xs = 0; xs < this._activeAnimatables.length; xs++) this._activeAnimatables[xs].target === ss && ds.push(this._activeAnimatables[xs]);
        return ds
      }, ss.prototype.stopAnimation = function(ss, ds, xs) {
        const fs = this.getAllAnimatablesByTarget(ss);
        for (const Bs of fs) Bs.stop(ds, xs)
      }, ss.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let ss = 0; ss < this._activeAnimatables.length; ss++) this._activeAnimatables[ss].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const ss of this.animationGroups) ss.stop()
      })
    }
    Hs.ProcessPausedAnimatables = !1;
    var ys, Zs = xs(40280),
      Cs = xs(43930),
      As = xs(43610);
    class zs extends Cs.e {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(ss) {
        (ss.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.Xk(ss), this._markAsDirtyAndDecompose())
      }
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(ss, ds.x_(), !1), this.name = ss, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = ds, this._localMatrix = fs?.clone() ?? Gs.d.Identity(), this._restMatrix = Bs ?? this._localMatrix.clone(), this._bindMatrix = Ys ?? this._localMatrix.clone(), this._index = Xs, this._absoluteMatrix = new Gs.d, this._absoluteBindMatrix = new Gs.d, this._absoluteInverseBindMatrix = new Gs.d, this._finalMatrix = new Gs.d, ds.bones.push(this), this.setParent(xs, !1), this._updateAbsoluteBindMatrices()
      }
      getClassName() {
        return "Bone"
      }
      getSkeleton() {
        return this._skeleton
      }
      get parent() {
        return this._parentNode
      }
      getParent() {
        return this.parent
      }
      getChildren() {
        return this.children
      }
      getIndex() {
        return null === this._index ? this.getSkeleton().bones.indexOf(this) : this._index
      }
      set parent(ss) {
        this.setParent(ss)
      }
      setParent(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== ss) {
          if (this.parent) {
            const ss = this.parent.children.indexOf(this); - 1 !== ss && this.parent.children.splice(ss, 1)
          }
          this._parentNode = ss, this.parent && this.parent.children.push(this), ds && this._updateAbsoluteBindMatrices(), this.MJs()
        }
      }
      getLocalMatrix() {
        return this._compose(), this._localMatrix
      }
      getBindMatrix() {
        return this._bindMatrix
      }
      getBaseMatrix() {
        return this.getBindMatrix()
      }
      getRestMatrix() {
        return this._restMatrix
      }
      getRestPose() {
        return this.getRestMatrix()
      }
      setRestMatrix(ss) {
        this._restMatrix.Xk(ss)
      }
      setRestPose(ss) {
        this.setRestMatrix(ss)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(ss) {
        this.Qxs(ss)
      }
      setBindPose(ss) {
        this.setBindMatrix(ss)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const ss = Gs.k.kK[0],
            ds = Gs.k.Quaternion[0],
            xs = Gs.k.kK[1];
          this.getRestMatrix().decompose(ss, ds, xs), this._linkedTransformNode.position.Xk(xs), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Gs.f.Identity(), this._linkedTransformNode.rotationQuaternion.Xk(ds), this._linkedTransformNode.yE.Xk(ss)
        } else this._matrix = this._restMatrix
      }
      getAbsoluteInverseBindMatrix() {
        return this._absoluteInverseBindMatrix
      }
      getInvertedAbsoluteTransform() {
        return this.getAbsoluteInverseBindMatrix()
      }
      getAbsoluteMatrix() {
        return this._skeleton.computeAbsoluteMatrices(), this._absoluteMatrix
      }
      getAbsoluteTransform() {
        return this.getAbsoluteMatrix()
      }
      linkTransformNode(ss) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = ss, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.rJs
      }
      set position(ss) {
        this._decompose(), this.rJs.Xk(ss), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(ss) {
        this.setRotation(ss)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(ss) {
        this.setRotationQuaternion(ss)
      }
      get yE() {
        return this.getScale()
      }
      set yE(ss) {
        this.setScale(ss)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Gs.o.Zero(), this._localRotation = Gs.f.Zero(), this.rJs = Gs.o.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.rJs))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Gs.d.ComposeToRef(this._localScaling, this._localRotation, this.rJs, this._localMatrix)) : this._needToCompose = !1)
      }
      Qxs(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.Xk(ss), ds && this._updateAbsoluteBindMatrices(), xs ? this._matrix = ss : this.MJs()
      }
      _updateAbsoluteBindMatrices(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (ss || (ss = this._bindMatrix), this.parent ? ss.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.Xk(ss), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), ds)
          for (let xs = 0; xs < this.children.length; xs++) this.children[xs]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      MJs() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.MJs(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.MJs(), this._needToDecompose = !0
      }
      _updatePosition(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Bs = this.getLocalMatrix();
        if (0 == ds) fs ? (Bs.addAtIndex(12, ss.x), Bs.addAtIndex(13, ss.y), Bs.addAtIndex(14, ss.z)) : Bs.setTranslationFromFloats(ss.x, ss.y, ss.z);
        else {
          const ds = zs._TmpMats[0],
            Ys = zs._TmpVecs[0];
          this.parent ? (ds.Xk(this.parent.getAbsoluteMatrix()), xs && ds.multiplyToRef(xs.getWorldMatrix(), ds)) : Gs.d.IdentityToRef(ds), fs && ds.setTranslationFromFloats(0, 0, 0), ds.invert(), Gs.o.TransformCoordinatesToRef(ss, ds, Ys), fs ? (Bs.addAtIndex(12, Ys.x), Bs.addAtIndex(13, Ys.y), Bs.addAtIndex(14, Ys.z)) : Bs.setTranslationFromFloats(Ys.x, Ys.y, Ys.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ss, ds, xs, !0)
      }
      setPosition(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ss, ds, xs, !1)
      }
      setAbsolutePosition(ss, ds) {
        this.setPosition(ss, 1, ds)
      }
      scale(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Bs = this.getLocalMatrix(),
          Ys = zs._TmpMats[0];
        Gs.d.ScalingToRef(ss, ds, xs, Ys), Ys.multiplyToRef(Bs, Bs), Ys.invert();
        for (const Gs of this.children) {
          const fs = Gs.getLocalMatrix();
          fs.multiplyToRef(Ys, fs), fs.multiplyAtIndex(12, ss), fs.multiplyAtIndex(13, ds), fs.multiplyAtIndex(14, xs), Gs._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), fs)
          for (const Gs of this.children) Gs.scale(ss, ds, xs, fs)
      }
      setScale(ss) {
        this._decompose(), this._localScaling.Xk(ss), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(ss) {
        this._decompose(), ss.Xk(this._localScaling)
      }
      setYawPitchRoll(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Bs = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === fs) {
          const Ys = zs._TmpQuat;
          return Gs.f.RotationYawPitchRollToRef(ss, ds, xs, Ys), void this.setRotationQuaternion(Ys, fs, Bs)
        }
        const Ys = zs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Ys, Bs)) return;
        const Xs = zs._TmpMats[1];
        Gs.d.RotationYawPitchRollToRef(ss, ds, xs, Xs), Ys.multiplyToRef(Xs, Xs), this._rotateWithMatrix(Xs, fs, Bs)
      }
      rotate(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        const Bs = zs._TmpMats[0];
        Bs.setTranslationFromFloats(0, 0, 0), Gs.d.RotationAxisToRef(ss, ds, Bs), this._rotateWithMatrix(Bs, xs, fs)
      }
      setAxisAngle(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === xs) {
          const Bs = zs._TmpQuat;
          return Gs.f.RotationAxisToRef(ss, ds, Bs), void this.setRotationQuaternion(Bs, xs, fs)
        }
        const Bs = zs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Bs, fs)) return;
        const Ys = zs._TmpMats[1];
        Gs.d.RotationAxisToRef(ss, ds, Ys), Bs.multiplyToRef(Ys, Ys), this._rotateWithMatrix(Ys, xs, fs)
      }
      setRotation(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(ss.y, ss.x, ss.z, ds, xs)
      }
      setRotationQuaternion(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === ds) return this._decompose(), this._localRotation.Xk(ss), void this._markAsDirtyAndCompose();
        const fs = zs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(fs, xs)) return;
        const Bs = zs._TmpMats[1];
        Gs.d.FromQuaternionToRef(ss, Bs), fs.multiplyToRef(Bs, Bs), this._rotateWithMatrix(Bs, ds, xs)
      }
      setRotationMatrix(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === ds) {
          const fs = zs._TmpQuat;
          return Gs.f.FromRotationMatrixToRef(ss, fs), void this.setRotationQuaternion(fs, ds, xs)
        }
        const fs = zs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(fs, xs)) return;
        const Bs = zs._TmpMats[1];
        Bs.Xk(ss), fs.multiplyToRef(ss, Bs), this._rotateWithMatrix(Bs, ds, xs)
      }
      _rotateWithMatrix(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const fs = this.getLocalMatrix(),
          Bs = fs.m[12],
          Gs = fs.m[13],
          Ys = fs.m[14],
          Xs = this.getParent(),
          rs = zs._TmpMats[3],
          Es = zs._TmpMats[4];
        Xs && 1 == ds ? (xs ? (rs.Xk(xs.getWorldMatrix()), Xs.getAbsoluteMatrix().multiplyToRef(rs, rs)) : rs.Xk(Xs.getAbsoluteMatrix()), Es.Xk(rs), Es.invert(), fs.multiplyToRef(rs, fs), fs.multiplyToRef(ss, fs), fs.multiplyToRef(Es, fs)) : 1 == ds && xs ? (rs.Xk(xs.getWorldMatrix()), Es.Xk(rs), Es.invert(), fs.multiplyToRef(rs, fs), fs.multiplyToRef(ss, fs), fs.multiplyToRef(Es, fs)) : fs.multiplyToRef(ss, fs), fs.setTranslationFromFloats(Bs, Gs, Ys), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(ss, ds) {
        const xs = zs._TmpMats[2];
        return ss.Xk(this.getAbsoluteMatrix()), ds ? (ss.multiplyToRef(ds.getWorldMatrix(), ss), Gs.d.ScalingToRef(ds.yE.x, ds.yE.y, ds.yE.z, xs)) : Gs.d.IdentityToRef(xs), ss.invert(), !isNaN(ss.m[0]) && (xs.multiplyAtIndex(0, this._scalingDeterminant), ss.multiplyToRef(xs, ss), !0)
      }
      JR() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const xs = Gs.o.Zero();
        return this.getPositionToRef(ss, ds, xs), xs
      }
      getPositionToRef() {
        let ss = arguments.length > 1 ? arguments[1] : void 0,
          ds = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const ss = this.getLocalMatrix();
          ds.x = ss.m[12], ds.y = ss.m[13], ds.z = ss.m[14]
        } else {
          const xs = zs._TmpMats[0].Xk(this.getAbsoluteMatrix());
          ss && xs.multiplyToRef(ss.getWorldMatrix(), xs), ds.x = xs.m[12], ds.y = xs.m[13], ds.z = xs.m[14]
        }
      }
      getAbsolutePosition() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const ds = Gs.o.Zero();
        return this.getPositionToRef(1, ss, ds), ds
      }
      getAbsolutePositionToRef(ss, ds) {
        this.getPositionToRef(1, ss, ds)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.Xk(this._localMatrix);
          const ss = this._skeleton.getPoseMatrix();
          ss && this._absoluteMatrix.multiplyToRef(ss, this._absoluteMatrix)
        }
        const ss = this.children,
          ds = ss.length;
        for (let xs = 0; xs < ds; xs++) ss[xs].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      Gds(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const xs = Gs.o.Zero();
        return this.getDirectionToRef(ss, ds, xs), xs
      }
      getDirectionToRef(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const fs = zs._TmpMats[0].Xk(this.getAbsoluteMatrix());
        ds && fs.multiplyToRef(ds.getWorldMatrix(), fs), Gs.o.TransformNormalToRef(ss, fs, xs), xs.normalize()
      }
      getRotation() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const xs = Gs.o.Zero();
        return this.getRotationToRef(ss, ds, xs), xs
      }
      getRotationToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const fs = zs._TmpQuat;
        this.getRotationQuaternionToRef(ss, ds, fs), fs.toEulerAnglesToRef(xs)
      }
      getRotationQuaternion() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const xs = Gs.f.Identity();
        return this.getRotationQuaternionToRef(ss, ds, xs), xs
      }
      getRotationQuaternionToRef() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ds = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), ds.Xk(this._localRotation);
        else {
          const xs = zs._TmpMats[0],
            fs = this.getAbsoluteMatrix();
          ss ? fs.multiplyToRef(ss.getWorldMatrix(), xs) : xs.Xk(fs), xs.multiplyAtIndex(0, this._scalingDeterminant), xs.multiplyAtIndex(1, this._scalingDeterminant), xs.multiplyAtIndex(2, this._scalingDeterminant), xs.decompose(void 0, ds, void 0)
        }
      }
      getRotationMatrix() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 ? arguments[1] : void 0;
        const xs = Gs.d.Identity();
        return this.getRotationMatrixToRef(ss, ds, xs), xs
      }
      getRotationMatrixToRef() {
        let ss = arguments.length > 1 ? arguments[1] : void 0,
          ds = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(ds);
        else {
          const xs = zs._TmpMats[0],
            fs = this.getAbsoluteMatrix();
          ss ? fs.multiplyToRef(ss.getWorldMatrix(), xs) : xs.Xk(fs), xs.multiplyAtIndex(0, this._scalingDeterminant), xs.multiplyAtIndex(1, this._scalingDeterminant), xs.multiplyAtIndex(2, this._scalingDeterminant), xs.getRotationMatrixToRef(ds)
        }
      }
      getAbsolutePositionFromLocal(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const xs = Gs.o.Zero();
        return this.getAbsolutePositionFromLocalToRef(ss, ds, xs), xs
      }
      getAbsolutePositionFromLocalToRef(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const fs = zs._TmpMats[0].Xk(this.getAbsoluteMatrix());
        ds && fs.multiplyToRef(ds.getWorldMatrix(), fs), Gs.o.TransformCoordinatesToRef(ss, fs, xs)
      }
      getLocalPositionFromAbsolute(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const xs = Gs.o.Zero();
        return this.getLocalPositionFromAbsoluteToRef(ss, ds, xs), xs
      }
      getLocalPositionFromAbsoluteToRef(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const fs = zs._TmpMats[0].Xk(this.getAbsoluteMatrix());
        ds && fs.multiplyToRef(ds.getWorldMatrix(), fs), fs.invert(), Gs.o.TransformCoordinatesToRef(ss, fs, xs)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const ss = this._skeleton.bones.indexOf(this);
        if (-1 !== ss && this._skeleton.bones.splice(ss, 1), this._parentNode && this._parentNode.children) {
          const ss = this._parentNode.children,
            ds = ss.indexOf(this); - 1 !== ds && ss.splice(ds, 1)
        }
        super.dispose()
      }
    }
    zs._TmpVecs = (0, Zs.c)(2, Gs.o.Zero), zs._TmpQuat = Gs.f.Identity(), zs._TmpMats = (0, Zs.c)(5, Gs.d.Identity), (ys = zs.prototype).copyAnimationRange ?? (ys.copyAnimationRange = (0, As.g)("Bone", "copyAnimationRange"));
    var as = xs(43818);
    let ls = !1;
    var os = xs(43686),
      ms = xs(44051),
      Is = xs(44066),
      Qs = xs(44060),
      ks = xs(43849);

    function Ps(ss, ds) {
      const xs = (0, ws.RandomRange)(0, 1);
      qs.d.LerpToRef(ds.color1, ds.color2, xs, ss.color)
    }

    function ns(ss, ds) {
      ds.colorDead.subtractToRef(ss.color, ds._colorDiff), ds._colorDiff.scaleToRef(1 / ss.lifeTime, ss.colorStep)
    }

    function Ms(ss, ds) {
      ss._properties.currentColorGradient = ds._colorGradients[0], ss._properties.currentColorGradient.getColorToRef(ss.color), ss._properties.currentColor1.Xk(ss.color), ds._colorGradients.length > 1 ? ds._colorGradients[1].getColorToRef(ss._properties.currentColor2) : ss._properties.currentColor2.Xk(ss.color)
    }

    function ts(ss, ds) {
      const xs = ds._colorGradients;
      fs.i.GetCurrentGradient(ds._ratio, xs, ((ds, xs, fs) => {
        ds !== ss._properties.currentColorGradient && (ss._properties.currentColor1.Xk(ss._properties.currentColor2), xs.getColorToRef(ss._properties.currentColor2), ss._properties.currentColorGradient = ds), qs.d.LerpToRef(ss._properties.currentColor1, ss._properties.currentColor2, fs, ss.color), ss.color.a < 0 && (ss.color.a = 0)
      }))
    }

    function hs(ss, ds) {
      ss.colorStep.scaleToRef(ds._scaledUpdateSpeed, ds._scaledColorStep), ss.color.addInPlace(ds._scaledColorStep), ss.color.a < 0 && (ss.color.a = 0)
    }

    function Ds(ss, ds) {
      fs.i.GetCurrentGradient(ds._ratio, ds._angularSpeedGradients, ((ds, xs, fs) => {
        ds !== ss._properties.currentAngularSpeedGradient && (ss._properties.currentAngularSpeed1 = ss._properties.currentAngularSpeed2, ss._properties.currentAngularSpeed2 = xs.getFactor(), ss._properties.currentAngularSpeedGradient = ds), ss.angularSpeed = (0, ws.Lerp)(ss._properties.currentAngularSpeed1, ss._properties.currentAngularSpeed2, fs)
      }))
    }

    function sj(ss, ds) {
      ss.angle += ss.angularSpeed * ds._scaledUpdateSpeed
    }

    function jj(ss, ds) {
      ds.particleEmitterType.startDirectionFunction(ds._emitterWorldMatrix, ss.direction, ss, ds.isLocal, ds._emitterInverseWorldMatrix)
    }

    function dj(ss, ds) {
      ds.startDirectionFunction(ds._emitterWorldMatrix, ss.direction, ss, ds.isLocal)
    }

    function xj(ss, ds) {
      ss._properties.currentVelocityGradient = ds._velocityGradients[0], ss._properties.currentVelocity1 = ss._properties.currentVelocityGradient.getFactor(), ds._velocityGradients.length > 1 ? ss._properties.currentVelocity2 = ds._velocityGradients[1].getFactor() : ss._properties.currentVelocity2 = ss._properties.currentVelocity1
    }

    function fj(ss, ds) {
      ss._properties.currentLimitVelocityGradient = ds._limitVelocityGradients[0], ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocityGradient.getFactor(), ds._limitVelocityGradients.length > 1 ? ss._properties.currentLimitVelocity2 = ds._limitVelocityGradients[1].getFactor() : ss._properties.currentLimitVelocity2 = ss._properties.currentLimitVelocity1
    }

    function Jj(ss, ds) {
      fs.i.GetCurrentGradient(ds._ratio, ds._velocityGradients, ((ds, xs, fs) => {
        ds !== ss._properties.currentVelocityGradient && (ss._properties.currentVelocity1 = ss._properties.currentVelocity2, ss._properties.currentVelocity2 = xs.getFactor(), ss._properties.currentVelocityGradient = ds), ss._properties.directionScale *= (0, ws.Lerp)(ss._properties.currentVelocity1, ss._properties.currentVelocity2, fs)
      }))
    }

    function Bj(ss, ds) {
      fs.i.GetCurrentGradient(ds._ratio, ds._limitVelocityGradients, ((xs, fs, Bs) => {
        xs !== ss._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocity2, ss._properties.currentLimitVelocity2 = fs.getFactor(), ss._properties.currentLimitVelocityGradient = xs);
        const Gs = (0, ws.Lerp)(ss._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2, Bs);
        ss.direction.length() > Gs && ss.direction.scaleInPlace(ds.limitVelocityDamping)
      }))
    }

    function Gj(ss) {
      ss.direction.scaleToRef(ss._properties.directionScale, ss._properties.scaledDirection)
    }

    function Yj(ss, ds) {
      ds.particleEmitterType.startPositionFunction(ds._emitterWorldMatrix, ss.position, ss, ds.isLocal)
    }

    function Xj(ss, ds) {
      ds.startPositionFunction(ds._emitterWorldMatrix, ss.position, ss, ds.isLocal)
    }

    function rj(ss, ds) {
      ss._properties.localPosition ? ss._properties.localPosition.Xk(ss.position) : ss._properties.localPosition = ss.position.clone(), Gs.o.TransformCoordinatesToRef(ss._properties.localPosition, ds._emitterWorldMatrix, ss.position)
    }

    function Ej(ss, ds) {
      ds.isLocal && ss._properties.localPosition ? (ss._properties.localPosition.addInPlace(ss._properties.scaledDirection), Gs.o.TransformCoordinatesToRef(ss._properties.localPosition, ds._emitterWorldMatrix, ss.position)) : ss.position.addInPlace(ss._properties.scaledDirection)
    }

    function qj(ss, ds) {
      ss._properties.currentDragGradient = ds._dragGradients[0], ss._properties.currentDrag1 = ss._properties.currentDragGradient.getFactor(), ds._dragGradients.length > 1 ? ss._properties.currentDrag2 = ds._dragGradients[1].getFactor() : ss._properties.currentDrag2 = ss._properties.currentDrag1
    }

    function Nj(ss, ds) {
      fs.i.GetCurrentGradient(ds._ratio, ds._dragGradients, ((ds, xs, fs) => {
        ds !== ss._properties.currentDragGradient && (ss._properties.currentDrag1 = ss._properties.currentDrag2, ss._properties.currentDrag2 = xs.getFactor(), ss._properties.currentDragGradient = ds);
        const Bs = (0, ws.Lerp)(ss._properties.currentDrag1, ss._properties.currentDrag2, fs);
        ss._properties.scaledDirection.scaleInPlace(1 - Bs)
      }))
    }

    function Kj(ss, ds) {
      ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.Bfs(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2.Bfs(Math.random(), Math.random(), Math.random())) : (ss._properties.randomNoiseCoordinates1 = new Gs.o(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2 = new Gs.o(Math.random(), Math.random(), Math.random()))
    }

    function wj(ss, ds) {
      const xs = ds._noiseTextureData,
        fs = ds._noiseTextureSize;
      if (xs && fs && ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2) {
        const Bs = ds._fetchR(ss._properties.randomNoiseCoordinates1.x, ss._properties.randomNoiseCoordinates1.y, fs.width, fs.height, xs),
          Ys = ds._fetchR(ss._properties.randomNoiseCoordinates1.z, ss._properties.randomNoiseCoordinates2.x, fs.width, fs.height, xs),
          Xs = ds._fetchR(ss._properties.randomNoiseCoordinates2.y, ss._properties.randomNoiseCoordinates2.z, fs.width, fs.height, xs),
          rs = Gs.k.kK[0],
          Es = Gs.k.kK[1];
        rs.Bfs((2 * Bs - 1) * ds.noiseStrength.x, (2 * Ys - 1) * ds.noiseStrength.y, (2 * Xs - 1) * ds.noiseStrength.z), rs.scaleToRef(ds._tempScaledUpdateSpeed, Es), ss.direction.addInPlace(Es)
      }
    }

    function Lj(ss, ds) {
      ds.gravity.scaleToRef(ds._tempScaledUpdateSpeed, ds._scaledGravity), ss.direction.addInPlace(ds._scaledGravity)
    }

    function Vj(ss, ds) {
      ss.size = (0, ws.RandomRange)(ds.minSize, ds.maxSize), ss.scale.Bfs((0, ws.RandomRange)(ds.minScaleX, ds.maxScaleX), (0, ws.RandomRange)(ds.minScaleY, ds.maxScaleY))
    }

    function Fj(ss, ds) {
      ss._properties.currentSizeGradient = ds._sizeGradients[0], ss._properties.currentSize1 = ss._properties.currentSizeGradient.getFactor(), ss.size = ss._properties.currentSize1, ds._sizeGradients.length > 1 ? ss._properties.currentSize2 = ds._sizeGradients[1].getFactor() : ss._properties.currentSize2 = ss._properties.currentSize1, ss.scale.Bfs((0, ws.RandomRange)(ds.minScaleX, ds.maxScaleX), (0, ws.RandomRange)(ds.minScaleY, ds.maxScaleY))
    }

    function ij(ss, ds) {
      const xs = ds._actualFrame / ds.targetStopDuration;
      fs.i.GetCurrentGradient(xs, ds._startSizeGradients, ((xs, fs, Bs) => {
        xs !== ds._currentStartSizeGradient && (ds._currentStartSize1 = ds._currentStartSize2, ds._currentStartSize2 = fs.getFactor(), ds._currentStartSizeGradient = xs);
        const Gs = (0, ws.Lerp)(ds._currentStartSize1, ds._currentStartSize2, Bs);
        ss.scale.scaleInPlace(Gs)
      }))
    }

    function Oj(ss, ds) {
      fs.i.GetCurrentGradient(ds._ratio, ds._sizeGradients, ((ds, xs, fs) => {
        ds !== ss._properties.currentSizeGradient && (ss._properties.currentSize1 = ss._properties.currentSize2, ss._properties.currentSize2 = xs.getFactor(), ss._properties.currentSizeGradient = ds), ss.size = (0, ws.Lerp)(ss._properties.currentSize1, ss._properties.currentSize2, fs)
      }))
    }

    function pj(ss, ds) {
      ss.remapData = new Gs.p(0, 1, 0, 1)
    }

    function uj(ss, ds) {
      ds._colorRemapGradients && ds._colorRemapGradients.length > 0 && fs.i.GetCurrentGradient(ds._ratio, ds._colorRemapGradients, ((ds, xs, fs) => {
        const Bs = (0, ws.Lerp)(ds.factor1, xs.factor1, fs),
          Gs = (0, ws.Lerp)(ds.factor2, xs.factor2, fs);
        ss.remapData.x = Bs, ss.remapData.y = Gs - Bs
      })), ds._alphaRemapGradients && ds._alphaRemapGradients.length > 0 && fs.i.GetCurrentGradient(ds._ratio, ds._alphaRemapGradients, ((ds, xs, fs) => {
        const Bs = (0, ws.Lerp)(ds.factor1, xs.factor1, fs),
          Gs = (0, ws.Lerp)(ds.factor2, xs.factor2, fs);
        ss.remapData.z = Bs, ss.remapData.w = Gs - Bs
      }))
    }

    function gj(ss, ds) {
      const xs = (0, ws.Clamp)(ds._actualFrame / ds.targetStopDuration);
      fs.i.GetCurrentGradient(xs, ds._lifeTimeGradients, ((ds, fs) => {
        const Bs = ds,
          Gs = fs,
          Ys = Bs.getFactor(),
          Xs = Gs.getFactor(),
          rs = (xs - Bs.gradient) / (Gs.gradient - Bs.gradient);
        ss.lifeTime = (0, ws.Lerp)(Ys, Xs, rs)
      })), ds._emitPower = (0, ws.RandomRange)(ds.minEmitPower, ds.maxEmitPower)
    }

    function ej(ss, ds) {
      ss.lifeTime = (0, ws.RandomRange)(ds.minLifeTime, ds.maxLifeTime), ds._emitPower = (0, ws.RandomRange)(ds.minEmitPower, ds.maxEmitPower)
    }

    function Rj(ss, ds) {
      0 === ds._emitPower ? (ss._properties.initialDirection ? ss._properties.initialDirection.Xk(ss.direction) : ss._properties.initialDirection = ss.direction.clone(), ss.direction.set(0, 0, 0)) : (ss._properties.initialDirection = null, ss.direction.scaleInPlace(ds._emitPower)), ss.direction.addInPlace(ds._inheritedVelocityOffset)
    }

    function Sj(ss, ds) {
      ss.angularSpeed = (0, ws.RandomRange)(ds.minAngularSpeed, ds.maxAngularSpeed), ss.angle = (0, ws.RandomRange)(ds.minInitialRotation, ds.maxInitialRotation)
    }

    function bj(ss, ds) {
      ss._properties.currentAngularSpeedGradient = ds._angularSpeedGradients[0], ss.angularSpeed = ss._properties.currentAngularSpeedGradient.getFactor(), ss._properties.currentAngularSpeed1 = ss.angularSpeed, ds._angularSpeedGradients.length > 1 ? ss._properties.currentAngularSpeed2 = ds._angularSpeedGradients[1].getFactor() : ss._properties.currentAngularSpeed2 = ss._properties.currentAngularSpeed1, ss.angle = (0, ws.RandomRange)(ds.minInitialRotation, ds.maxInitialRotation)
    }

    function Wj(ss, ds) {
      ss._properties.initialStartSpriteCellId = ds.startSpriteCellID, ss._properties.initialEndSpriteCellId = ds.endSpriteCellID, ss._properties.initialSpriteCellLoop = ds.spriteCellLoop
    }

    function cj(ss, ds) {
      ss.previousItem = ds.previousItem, ss.nextItem = ds, ds.previousItem && (ds.previousItem.nextItem = ss), ds.previousItem = ss
    }

    function Hj(ss, ds) {
      ss.previousItem = ds, ss.nextItem = ds.nextItem, ds.nextItem && (ds.nextItem.previousItem = ss), ds.nextItem = ss
    }

    function vj(ss) {
      ss.previousItem && (ss.previousItem.nextItem = ss.nextItem), ss.nextItem && (ss.nextItem.previousItem = ss.previousItem)
    }
    var Uj = xs(44114);
    class Tj extends es {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(ss) {
        this._startDirectionFunction !== ss && (this._startDirectionFunction = ss, this._directionCreation.process = ss ? dj : jj)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(ss) {
        this._startPositionFunction !== ss && (this._startPositionFunction = ss, this._positionCreation.process = ss ? Xj : Yj)
      }
      set onDispose(ss) {
        this._onDisposeObserver && this.f_.remove(this._onDisposeObserver), this._onDisposeObserver = this.f_.add(ss)
      }
      get vy() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(ss) {
        this._useRampGradients !== ss && (this._useRampGradients = ss, this._resetEffect(), ss ? (this._rampCreation = {
          process: pj,
          previousItem: null,
          nextItem: null
        }, Hj(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: uj,
          previousItem: null,
          nextItem: null
        }, Hj(this._remapGradientProcessing, this._gravityProcessing))) : (vj(this._rampCreation), vj(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(ss) {
        this._isLocal !== ss && (this._isLocal = ss, ss ? (this._isLocalCreation = {
          process: rj,
          previousItem: null,
          nextItem: null
        }, Hj(this._isLocalCreation, this._positionCreation)) : vj(this._isLocalCreation))
      }
      get particles() {
        return this._particles
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(ss) {
        this._animationSheetEnabled !== ss && (this._animationSheetEnabled = ss, ss ? (this._sheetCreation = {
          process: Wj,
          previousItem: null,
          nextItem: null
        }, Hj(this._sheetCreation, this._colorDeadCreation)) : vj(this._sheetCreation), this._reset())
      }
      getActiveCount() {
        return this._particles.length
      }
      getClassName() {
        return "ParticleSystem"
      }
      isStopping() {
        return this._stopped && this.isAlive()
      }
      getCustomEffect() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[ss]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[ss] ?? this._customWrappers[0]
      }
      setCustomEffect(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[ds] = new ms.c(this._engine), this._customWrappers[ds].effect = ss, this._customWrappers[ds].drawContext && (this._customWrappers[ds].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Bs.c), this._onBeforeDrawParticlesObservable
      }
      get vertexShaderName() {
        return "particles"
      }
      get vertexBuffers() {
        return this._vertexBuffers
      }
      get indexBuffer() {
        return this._indexBuffer
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(ss) {
        if (this.noiseTexture !== ss) {
          if (this._noiseTexture = ss, !ss) return vj(this._noiseCreation), void vj(this._noiseProcessing);
          this._noiseCreation = {
            process: Kj,
            previousItem: null,
            nextItem: null
          }, Hj(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: wj,
            previousItem: null,
            nextItem: null
          }, Hj(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Xs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        ls || (ls = !0, Ts(as.h, zs)), (0, os.d)(), super(ss), this._emitterInverseWorldMatrix = Gs.d.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Gs.o, this.f_ = new Bs.c, this.onStoppedObservable = new Bs.c, this.onStartedObservable = new Bs.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new qs.d(0, 0, 0, 0), this._colorDiff = new qs.d(0, 0, 0, 0), this._scaledGravity = Gs.o.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = ss => {}, this.recycleParticle = ss => {
          const ds = this._particles.pop();
          ds !== ss && ds.copyTo(ss), ds.metadata = null, this._stockParticles.push(ds)
        }, this._createParticle = () => {
          let ss;
          return 0 !== this._stockParticles.length ? (ss = this._stockParticles.pop(), ss._reset()) : ss = new Ss(this), this._prepareParticle(ss), ss
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = ds, this._epsilon = Xs, xs && "Scene" !== xs.getClassName() ? (this._engine = xs, this.defaultProjectionMatrix = Gs.d.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = xs || rs.c.LastCreatedScene, this._engine = this._scene.IK(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.pU.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: ej,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: Yj,
          previousItem: null,
          nextItem: null
        }, Hj(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: jj,
          previousItem: null,
          nextItem: null
        }, Hj(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: Rj,
          previousItem: null,
          nextItem: null
        }, Hj(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: Vj,
          previousItem: null,
          nextItem: null
        }, Hj(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Sj,
          previousItem: null,
          nextItem: null
        }, Hj(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Ps,
          previousItem: null,
          nextItem: null
        }, Hj(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: ns,
          previousItem: null,
          nextItem: null
        }, Hj(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, Es || (this._colorProcessing = {
          process: hs,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: sj,
          previousItem: null,
          nextItem: null
        }, Hj(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: Gj,
          previousItem: null,
          nextItem: null
        }, Hj(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: Ej,
          previousItem: null,
          nextItem: null
        }, Hj(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: Lj,
          previousItem: null,
          nextItem: null
        }, Hj(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Ys, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new ms.c(this._engine)
        }, this._customWrappers[0].effect = fs, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Ns.c, this.updateFunction = ss => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((ss => {
            this._noiseTextureData = ss
          })));
          const ds = ss === this._particles;
          for (let xs = 0; xs < ss.length; xs++) {
            const fs = ss[xs];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const Bs = fs.age;
            if (fs.age += this._tempScaledUpdateSpeed, fs.age > fs.lifeTime) {
              const ss = fs.age - Bs,
                ds = fs.lifeTime - Bs;
              this._tempScaledUpdateSpeed = ds * this._tempScaledUpdateSpeed / ss, fs.age = fs.lifeTime
            }
            this._ratio = fs.age / fs.lifeTime, fs._properties.directionScale = this._tempScaledUpdateSpeed;
            let Gs = this._updateQueueStart;
            for (; Gs;) Gs.process(fs, this), Gs = Gs.nextItem;
            if (this._isAnimationSheetEnabled && !Es && fs.updateCellIndex(), fs._inheritParticleInfoToSubEmitters(), fs.age >= fs.lifeTime) {
              if (this._emitFromParticle(fs), fs._properties.attachedSubEmitters) {
                for (const ss of fs._properties.attachedSubEmitters) ss.particleSystem.disposeOnStop = !0, ss.particleSystem.stop();
                fs._properties.attachedSubEmitters = null
              }
              this.recycleParticle(fs), ds && xs--
            } else;
          }
        }
      }
      serialize(ss) {
        throw new Error("Method not implemented.")
      }
      clone(ss, ds) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = gj : this._lifeTimeCreation.process = ej
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: ij,
          previousItem: null,
          nextItem: null
        }, Hj(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (vj(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ss) {
        this.targetStopDuration !== ss && (this._targetStopDuration = ss, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(ss, ds, xs) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, ss, ds, xs), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(ss) {
        return this._removeFactorGradient(this._lifeTimeGradients, ss), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(ss, ds, xs) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = Fj, this._sizeGradientProcessing = {
          process: Oj,
          previousItem: null,
          nextItem: null
        }, cj(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, ss, ds, xs), this
      }
      removeSizeGradient(ss) {
        return this._removeFactorGradient(this._sizeGradients, ss), 0 === this._sizeGradients?.length && (vj(this._sizeGradientProcessing), this._sizeCreation.process = Vj), this
      }
      addColorRemapGradient(ss, ds, xs) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, ss, ds, xs), this
      }
      removeColorRemapGradient(ss) {
        return this._removeFactorGradient(this._colorRemapGradients, ss), this
      }
      addAlphaRemapGradient(ss, ds, xs) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, ss, ds, xs), this
      }
      removeAlphaRemapGradient(ss) {
        return this._removeFactorGradient(this._alphaRemapGradients, ss), this
      }
      addAngularSpeedGradient(ss, ds, xs) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = bj, this._angularSpeedGradientProcessing = {
          process: Ds,
          previousItem: null,
          nextItem: null
        }, cj(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, ss, ds, xs), this
      }
      removeAngularSpeedGradient(ss) {
        return this._removeFactorGradient(this._angularSpeedGradients, ss), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Sj, vj(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(ss, ds, xs) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: xj,
          previousItem: null,
          nextItem: null
        }, Hj(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: Jj,
          previousItem: null,
          nextItem: null
        }, cj(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, ss, ds, xs), this
      }
      removeVelocityGradient(ss) {
        return this._removeFactorGradient(this._velocityGradients, ss), 0 === this._velocityGradients?.length && (vj(this._velocityCreation), vj(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(ss, ds, xs) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: fj,
          previousItem: null,
          nextItem: null
        }, Hj(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: Bj,
          previousItem: null,
          nextItem: null
        }, Hj(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, ss, ds, xs), this
      }
      removeLimitVelocityGradient(ss) {
        return this._removeFactorGradient(this._limitVelocityGradients, ss), 0 === this._limitVelocityGradients?.length && (vj(this._limitVelocityCreation), vj(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(ss, ds, xs) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: qj,
          previousItem: null,
          nextItem: null
        }, cj(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: Nj,
          previousItem: null,
          nextItem: null
        }, cj(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, ss, ds, xs), this
      }
      removeDragGradient(ss) {
        return this._removeFactorGradient(this._dragGradients, ss), 0 === this._dragGradients?.length && (vj(this._dragCreation), vj(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(ss, ds, xs) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, ss, ds, xs), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(ss) {
        return this._removeFactorGradient(this._startSizeGradients, ss), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const ss = new Uint8Array(4 * this._rawTextureWidth),
          ds = qs.k.Color3[0];
        for (let xs = 0; xs < this._rawTextureWidth; xs++) {
          const Bs = xs / this._rawTextureWidth;
          fs.i.GetCurrentGradient(Bs, this._rampGradients, ((fs, Bs, Gs) => {
            qs.c.LerpToRef(fs.color, Bs.color, Gs, ds), ss[4 * xs] = 255 * ds.r, ss[4 * xs + 1] = 255 * ds.g, ss[4 * xs + 2] = 255 * ds.b, ss[4 * xs + 3] = 255
          }))
        }
        this._rampGradientsTexture = Xs.c.CreateRGBATexture(ss, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((ss, ds) => ss.gradient < ds.gradient ? -1 : ss.gradient > ds.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(ss, ds) {
        this._rampGradients || (this._rampGradients = []);
        const xs = new fs.e(ss, ds);
        return this._rampGradients.push(xs), this._syncRampGradientTexture(), this
      }
      removeRampGradient(ss) {
        return this._removeGradientAndTexture(ss, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(ss, ds, xs) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = Ms, this._colorProcessing.process = ts);
        const Bs = new fs.c(ss, ds, xs);
        return this._colorGradients.push(Bs), this._colorGradients.sort(((ss, ds) => ss.gradient < ds.gradient ? -1 : ss.gradient > ds.gradient ? 1 : 0)), this
      }
      removeColorGradient(ss) {
        if (!this._colorGradients) return this;
        let ds = 0;
        for (const xs of this._colorGradients) {
          if (xs.gradient === ss) {
            this._colorGradients.splice(ds, 1);
            break
          }
          ds++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Ps, this._colorProcessing.process = hs), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const ss of this._drawWrappers)
            if (ss)
              for (const ds of ss) ds?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(ss, ds, xs, fs, Bs) {
        return Bs[4 * (((ss = .5 * Math.abs(ss) + .5) * xs % xs | 0) + ((ds = .5 * Math.abs(ds) + .5) * fs % fs | 0) * xs)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const ss = this._engine,
          ds = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * ds), this._vertexBuffer = new Ys.c(ss, this._vertexData, !0, ds);
        let xs = 0;
        const fs = this._vertexBuffer.createVertexBuffer(Ys.l.PositionKind, xs, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Ys.l.PositionKind] = fs, xs += 3;
        const Bs = this._vertexBuffer.createVertexBuffer(Ys.l.ColorKind, xs, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Ys.l.ColorKind] = Bs, xs += 4;
        const Gs = this._vertexBuffer.createVertexBuffer("angle", xs, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Gs, xs += 1;
        const Xs = this._vertexBuffer.createVertexBuffer("size", xs, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = Xs, xs += 2, this._isAnimationSheetEnabled) {
          const ss = this._vertexBuffer.createVertexBuffer("cellIndex", xs, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = ss, xs += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const ss = this._vertexBuffer.createVertexBuffer("direction", xs, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = ss, xs += 3
        }
        if (this._useRampGradients) {
          const ss = this._vertexBuffer.createVertexBuffer("remapData", xs, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = ss, xs += 4
        }
        let rs;
        if (this._useInstancing) {
          const ds = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Ys.c(ss, ds, !1, 2), rs = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else rs = this._vertexBuffer.createVertexBuffer("offset", xs, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = rs, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const ss = [],
          ds = [];
        let xs = 0;
        for (let fs = 0; fs < this._capacity; fs++) ss.push(xs), ss.push(xs + 1), ss.push(xs + 2), ss.push(xs), ss.push(xs + 2), ss.push(xs + 3), ds.push(xs, xs + 1, xs + 1, xs + 2, xs + 2, xs + 3, xs + 3, xs, xs, xs + 3), xs += 4;
        this._indexBuffer = this._engine.createIndexBuffer(ss), this._linesIndexBuffer = this._engine.createIndexBuffer(ds)
      }
      getCapacity() {
        return this._capacity
      }
      isAlive() {
        return this._alive
      }
      isStarted() {
        return this._started
      }
      _preStart() {}
      start() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (ss) return this.startDelay = ss, void setTimeout((() => {
          this.start(0)
        }), ss);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const ss = this.noiseTexture;
          if (ss && ss.onGeneratedObservable) ss.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let ds = 0; ds < this.preWarmCycles; ds++) this.animate(!0), ss.render()
            }))
          }));
          else
            for (let ds = 0; ds < this.preWarmCycles; ds++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(ss))
      }
      _postStop(ss) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(ss, ds, xs, fs) {
        let Bs = ss * this._vertexBufferSize;
        const Ys = Gs.k.kK[0].Xk(this._scene?.floatingOriginOffset || Gs.o.ZeroReadOnly);
        if (this._vertexData[Bs++] = ds.position.x + this.worldOffset.x - Ys.x, this._vertexData[Bs++] = ds.position.y + this.worldOffset.y - Ys.y, this._vertexData[Bs++] = ds.position.z + this.worldOffset.z - Ys.z, this._vertexData[Bs++] = ds.color.r, this._vertexData[Bs++] = ds.color.g, this._vertexData[Bs++] = ds.color.b, this._vertexData[Bs++] = ds.color.a, this._vertexData[Bs++] = ds.angle, this._vertexData[Bs++] = ds.scale.x * ds.size, this._vertexData[Bs++] = ds.scale.y * ds.size, this._isAnimationSheetEnabled && (this._vertexData[Bs++] = ds.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[Bs++] = ds.direction.x, this._vertexData[Bs++] = ds.direction.y, this._vertexData[Bs++] = ds.direction.z);
        else if (ds._properties.initialDirection) {
          let ss = ds._properties.initialDirection;
          this.isLocal && (Gs.o.TransformNormalToRef(ss, this._emitterWorldMatrix, Gs.k.kK[0]), ss = Gs.k.kK[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[Bs++] = ss.x, this._vertexData[Bs++] = ss.y, this._vertexData[Bs++] = ss.z
        } else {
          let ss = ds.direction;
          this.isLocal && (Gs.o.TransformNormalToRef(ss, this._emitterWorldMatrix, Gs.k.kK[0]), ss = Gs.k.kK[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[Bs++] = ss.x, this._vertexData[Bs++] = ss.y, this._vertexData[Bs++] = ss.z
        }
        this._useRampGradients && ds.remapData && (this._vertexData[Bs++] = ds.remapData.x, this._vertexData[Bs++] = ds.remapData.y, this._vertexData[Bs++] = ds.remapData.z, this._vertexData[Bs++] = ds.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === xs ? xs = this._epsilon : 1 === xs && (xs = 1 - this._epsilon), 0 === fs ? fs = this._epsilon : 1 === fs && (fs = 1 - this._epsilon)), this._vertexData[Bs++] = xs, this._vertexData[Bs] = fs)
      }
      _prepareParticle(ss) {}
      _createNewOnes(ss) {
        let ds;
        for (let xs = 0; xs < ss && this._particles.length !== this._capacity; xs++) {
          ds = this._createParticle(), this._particles.push(ds);
          let ss = this._createQueueStart;
          for (; ss;) ss.process(ds, this), ss = ss.nextItem;
          ds._inheritParticleInfoToSubEmitters()
        }
      }
      _update(ss) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const ss = this.emitter;
          this._emitterWorldMatrix = ss.getWorldMatrix()
        } else {
          const ss = this.emitter;
          this._emitterWorldMatrix = Gs.d.Translation(ss.x, ss.y, ss.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(ss)
      }
      static _GetAttributeNamesOrOptions() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = [Ys.l.PositionKind, Ys.l.ColorKind, "angle", "offset", "size"];
        return ss && fs.push("cellIndex"), ds || fs.push("direction"), xs && fs.push("remapData"), fs
      }
      static _GetEffectCreationOptions() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, Is.e)(fs), ss && fs.push("particlesInfos"), ds && fs.push("logarithmicDepthConstant"), xs && (fs.push("vFogInfos"), fs.push("vFogColor")), fs
      }
      fillDefines(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, Is.n)(this, this._scene, ss), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && ss.push("#define FOG")), this._isAnimationSheetEnabled && ss.push("#define ANIMATESHEET"), this.useLogarithmicDepth && ss.push("#define LOGARITHMICDEPTH"), ds === es.BLENDMODE_MULTIPLY && ss.push("#define BLENDMULTIPLYMODE"), this.isLocal && ss.push("#define LOCAL"), this._useRampGradients && ss.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (ss.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            ss.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            ss.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && ss.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            ss.push("#define BILLBOARDMODE_ALL")
        }
        xs && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), ss.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(ss, ds, xs) {
        ds.push(...Tj._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), ss.push(...Tj._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), xs.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, ks.f)(ss, this._imageProcessingConfigurationDefines), (0, ks.d)(xs, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(ss) {
        var ds;
        const xs = this._getCustomDrawWrapper(ss);
        if (xs?.effect) return xs;
        const fs = [];
        this.fillDefines(fs, ss);
        const Gs = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Ys = Uj.b._PrepareStringDefines(Gs, fs),
          Xs = Ys ? Uj.b.GetConfiguration(Gs) : void 0;
        let rs = this._drawWrappers[Gs];
        rs || (rs = this._drawWrappers[Gs] = [], 0 === Gs || this._renderPassObserver || (this._renderPassObserver = ((ds = this._engine)._onReleaseRenderPassObservable ?? (ds._onReleaseRenderPassObservable = new Bs.c)).add((ss => {
          const ds = this._drawWrappers[ss];
          if (ds) {
            for (const ss of ds) ss?.dispose();
            delete this._drawWrappers[ss]
          }
        }))));
        let Es = rs[ss];
        Es || (Es = new ms.c(this._engine), Es.drawContext && (Es.drawContext.useInstancing = this._useInstancing), rs[ss] = Es);
        const qs = fs.join("\n");
        if (Es.defines !== qs) {
          const ss = [],
            ds = [],
            xs = [];
          this.fillUniformsAttributesAndSamplerNames(ds, ss, xs), Ys && (ds.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== Xs?.defines.PREPASS_LOCAL_POSITION_INDEX && ds.push("inverseEmitterWM", "geometryWorldOffset")), Es.setEffect(this._engine.createEffect("particles", {
            attributes: ss,
            uniformsNames: ds,
            samplers: xs,
            defines: qs,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Ys,
            indexParameters: Ys ? {
              buffersCount: Xs?._mrtCount ?? 0
            } : void 0
          }, this._engine), qs)
        }
        return Es
      }
      _bindGeometryRendering(ss) {
        const ds = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          xs = Uj.b.GetConfiguration(ds);
        if (!xs?._defines) return;
        ss.setFloat("objectId", 0), ss.setInt("meshBlendTag", 0);
        const fs = this._scene?.activeCamera;
        if (ss.setFloat2("cameraInfo", fs?.minZ ?? 0, fs?.maxZ ?? 1), this.isLocal && void 0 !== xs.defines.PREPASS_LOCAL_POSITION_INDEX) {
          ss.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const ds = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Gs.o.ZeroReadOnly, Gs.k.kK[0]);
          ss.setVector3("geometryWorldOffset", ds)
        }
      }
      animate() {
        let ss, ds = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!ds && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (ds ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) ss = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const ds = this._calculateEmitRate();
            ss = ds * this._scaledUpdateSpeed | 0, this._newPartsExcess += ds * this._scaledUpdateSpeed - ss
          }
          if (this._newPartsExcess > 1 && (ss += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? ss = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(ss), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !ds) {
            let ss = 0;
            for (let ds = 0; ds < this._particles.length; ds++) {
              const xs = this._particles[ds];
              this._appendParticleVertices(ss, xs), ss += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const ss = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  ds = this._particles.length;
                ds < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, ds * ss, this._fixedCapacityHighWaterMark * ss), this._fixedCapacityHighWaterMark = ds, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
              } else this._vertexBuffer.updateDirectly(this._vertexData, 0, this._particles.length)
          }
          0 === this.manualEmitCount && this.disposeOnStop && this.stop()
        }
      }
      _initFixedCapacitySnapshotData() {
        return !this._useFixedCapacityForSnapshot && (this._useFixedCapacityForSnapshot = !0, this._vertexData.fill(0), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer?.updateDirectly(this._vertexData, 0, this._capacity), !0)
      }
      _clearFixedCapacitySnapshotData() {
        if (!this._useFixedCapacityForSnapshot || !this._vertexBuffer || 0 === this._fixedCapacityHighWaterMark) return;
        const ss = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * ss), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let ss = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const ds = this._actualFrame / this.targetStopDuration;
          fs.i.GetCurrentGradient(ds, this._emitRateGradients, ((ds, xs, fs) => {
            ds !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = xs.getFactor(), this._currentEmitRateGradient = ds), ss = (0, ws.Lerp)(this._currentEmitRate1, this._currentEmitRate2, fs)
          }))
        }
        return ss
      }
      _appendParticleVertices(ss, ds) {
        this._appendParticleVertex(ss++, ds, 0, 0), this._useInstancing || (this._appendParticleVertex(ss++, ds, 1, 0), this._appendParticleVertex(ss++, ds, 1, 1), this._appendParticleVertex(ss, ds, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !Tj.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([xs.e(699).then((() => xs(67229))), xs.e(693).then((() => xs(67234)))])) : await Promise.all([xs.e(682).then((() => xs(67237))), Promise.all([xs.e(675), xs.e(709)]).then((() => xs(67239)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== es.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(es.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(es.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(ss) {
        const ds = this._getWrapper(ss),
          xs = ds.effect,
          fs = this._engine;
        fs.enableEffect(ds);
        const Bs = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        xs.setTexture("diffuseSampler", this.particleTexture), xs.setMatrix("view", Bs);
        const Ys = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (xs.setMatrix("projection", Ys), this._isAnimationSheetEnabled && this.particleTexture) {
          const ss = this.particleTexture.getBaseSize();
          xs.setFloat3("particlesInfos", this.spriteCellWidth / ss.width, this.spriteCellHeight / ss.height, this.spriteCellWidth / ss.width)
        }
        if (xs.setVector2("translationPivot", this.translationPivot), xs.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const ss = this._scene.activeCamera;
          xs.setVector3("eyePosition", ss.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), xs.setTexture("rampSampler", this._rampGradientsTexture));
        const Xs = xs.defines;
        this._scene && ((0, Is.f)(xs, this, this._scene), this.applyFog && (0, Qs.l)(this._scene, void 0, xs)), Xs.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Bs.invertToRef(Gs.k.Matrix[0]), xs.setMatrix("invView", Gs.k.Matrix[0])), xs._multiTarget && this._bindGeometryRendering(xs), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? fs.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, xs) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, xs)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? fs.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, xs) : fs.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, xs), this.useLogarithmicDepth && this._scene && (0, Qs.z)(Xs, xs, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(xs), this._setEngineBasedOnBlendMode(ss), xs._multiTarget && Uj.b._BindZeroAlphaDiscard(fs, xs);
        let rs = !1;
        try {
          Uj.b._BindAttachmentsForEffect(fs, xs) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(xs), this._useInstancing ? this._scene?.forceWireframe ? fs.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : fs.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? fs.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : fs.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), rs = !0)
        } finally {
          Uj.b._RestoreAttachments(fs)
        }
        return rs ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const ss = this._engine;
        let ds;
        return ss.setState && (ss.setState(!1), this.forceDepthWrite && ss.setDepthWrite(!0)), ds = this.blendMode === es.BLENDMODE_MULTIPLYADD ? this._render(es.BLENDMODE_MULTIPLY) + this._render(es.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), ds
      }
      _onDispose() {}
      dispose() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), ss && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), ss && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(ds, xs), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const ss = this._scene.pU.indexOf(this);
          ss > -1 && this._scene.pU.splice(ss, 1), this._scene._activeParticleSystems.dispose()
        }
        this.f_.notifyObservers(this), this.f_.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    Tj.ForceGLSL = !1;
    var yj, Zj = xs(40317);
    ! function(ss) {
      ss[ss.ATTACHED = 0] = "ATTACHED", ss[ss.END = 1] = "END"
    }(yj || (yj = {}));
    class Cj {
      constructor(ss) {
        if (this.particleSystem = ss, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !ss.emitter || !ss.emitter.dispose) {
          const ds = (0, Zj.c)("BABYLON.AbstractMesh");
          ss.emitter = new ds("SubemitterSystemEmitter", ss.x_()), ss._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let ss = this.particleSystem.emitter;
        if (ss) {
          if (ss instanceof Gs.o) ss = ss.clone();
          else if (-1 !== ss.getClassName().indexOf("Mesh")) {
            ss = new((0, Zj.c)("BABYLON.Mesh"))("", ss.x_()), ss.isVisible = !1
          }
        } else ss = new Gs.o;
        const ds = new Cj(this.particleSystem.clone(this.particleSystem.name, ss));
        return ds.particleSystem.name += "Clone", ds.type = this.type, ds.inheritDirection = this.inheritDirection, ds.inheritedVelocityAmount = this.inheritedVelocityAmount, ds.particleSystem._disposeEmitterOnDispose = !0, ds.particleSystem.disposeOnStop = !0, ds
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = {};
        return ds.type = this.type, ds.inheritDirection = this.inheritDirection, ds.inheritedVelocityAmount = this.inheritedVelocityAmount, ds.particleSystem = this.particleSystem.serialize(ss), ds
      }
      static _ParseParticleSystem(ss, ds, xs) {
        throw (0, As.h)("ParseParticle")
      }
      static Parse(ss, ds, xs) {
        const fs = ss.particleSystem,
          Bs = new Cj(Cj._ParseParticleSystem(fs, ds, xs, !0));
        return Bs.type = ss.type, Bs.inheritDirection = ss.inheritDirection, Bs.inheritedVelocityAmount = ss.inheritedVelocityAmount, Bs.particleSystem._isSubEmitter = !0, Bs
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var Aj = xs(43623),
      zj = xs(43740);
    const aj = () => {};
    class lj {
      constructor() {
        this.particlePositionGenerator = aj, this.particleDestinationGenerator = aj, this.particleDirectionGenerator = aj
      }
      startDirectionFunction(ss, ds, xs, fs) {
        const Bs = Gs.k.kK[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== aj) this.particleDirectionGenerator(-1, xs, Bs);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== aj) {
          this.particleDestinationGenerator(-1, xs, Bs);
          const ss = Gs.k.kK[1];
          Bs.subtractToRef(xs.position, ss), ss.scaleToRef(1 / xs.lifeTime, Bs)
        } else Bs.set(0, 0, 0);
        fs ? ds.Xk(Bs) : Gs.o.TransformNormalToRef(Bs, ss, ds)
      }
      startPositionFunction(ss, ds, xs, fs) {
        const Bs = Gs.k.kK[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== aj ? this.particlePositionGenerator(-1, xs, Bs) : Bs.set(0, 0, 0), fs ? ds.Xk(Bs) : Gs.o.TransformCoordinatesToRef(Bs, ss, ds)
      }
      clone() {
        const ss = new lj;
        return Ks.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {}
      buildUniformLayout(ss) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.particlePositionGenerator = this.particlePositionGenerator, ss.particleDestinationGenerator = this.particleDestinationGenerator, ss
      }
      parse(ss) {
        ss.particlePositionGenerator && (this.particlePositionGenerator = ss.particlePositionGenerator), ss.particleDestinationGenerator && (this.particleDestinationGenerator = ss.particleDestinationGenerator)
      }
    }
    const oj = Gs.o.Zero(),
      mj = Gs.o.Zero(),
      Ij = Gs.o.Zero();
    class Qj {
      constructor() {
        this.strength = 0, this.position = Gs.o.Zero()
      }
      _processParticle(ss, ds) {
        this.position.subtractToRef(ss.position, oj);
        const xs = oj.lengthSquared() + 1;
        oj.normalize().scaleToRef(this.strength / xs, mj), mj.scaleToRef(ds._tempScaledUpdateSpeed, Ij), ss.direction.addInPlace(Ij)
      }
      serialize() {
        return {
          position: this.position.cGs(),
          strength: this.strength
        }
      }
    }
    const kj = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class Pj extends Tj {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = ss => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const ds = Math.floor(Math.random() * this._subEmitters.length);
          for (const xs of this._subEmitters[ds])
            if (1 === xs.type) {
              const ds = xs.clone();
              ss._inheritParticleInfoToSubEmitter(ds), ds.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(ds.particleSystem), ds.particleSystem.start()
            }
        }
      }
      get source() {
        return this._source
      }
      get isNodeGenerated() {
        return null !== this._source
      }
      get flowMap() {
        return this._flowMap
      }
      set flowMap(ss) {
        this._flowMap !== ss && (this._flowMap = ss, this._flowMapUpdate && (vj(this._flowMapUpdate), this._flowMapUpdate = null), ss && (this._flowMapUpdate = {
          process: ss => {
            const ds = this.x_()?.getTransformMatrix();
            this._flowMap._processParticle(ss, this.flowMapStrength * this._tempScaledUpdateSpeed, ds)
          },
          previousItem: null,
          nextItem: null
        }, Hj(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(ss) {
        super.addAttractor(ss), 1 === this._attractors.length && (this._attractorUpdate = {
          process: ss => {
            for (const ds of this._attractors) ds._processParticle(ss, this)
          },
          previousItem: null,
          nextItem: null
        }, Hj(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(ss) {
        super.removeAttractor(ss), 0 === this._attractors.length && this._attractorUpdate && vj(this._attractorUpdate)
      }
      start() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(ss)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const ss of this.subEmitters) ss instanceof Pj ? this._subEmitters.push([new Cj(ss)]) : ss instanceof Cj ? this._subEmitters.push([ss]) : ss instanceof Array && this._subEmitters.push(ss)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const ss of this.activeSubSystems) ss.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const ss = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== ss && this._rootParticleSystem.activeSubSystems.splice(ss, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(ss) {
        ss && this._stopSubEmitters()
      }
      _prepareParticle(ss) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const ds = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          ss._properties.attachedSubEmitters = [];
          for (const xs of ds)
            if (0 === xs.type) {
              const ds = xs.clone();
              ss._properties.attachedSubEmitters.push(ds), ds.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), ss && this.particles)
          for (const xs of this.particles)
            if (xs._properties.attachedSubEmitters)
              for (let ss = xs._properties.attachedSubEmitters.length - 1; ss >= 0; ss -= 1) xs._properties.attachedSubEmitters[ss].dispose();
        if (ds && this.activeSubSystems)
          for (let xs = this.activeSubSystems.length - 1; xs >= 0; xs -= 1) this.activeSubSystems[xs].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let ss = 0; ss < this._subEmitters.length; ss++)
            for (const ds of this._subEmitters[ss]) ds.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(ss, ds, xs, fs) {
        let Bs;
        Bs = xs instanceof Aj.e ? null : xs;
        const Ys = (0, Zj.c)("BABYLON.Texture");
        if (Ys && Bs)
          if (ss.texture) ds.particleTexture = Ys.Parse(ss.texture, Bs, fs);
          else if (ss.textureName) {
          const xs = ss.textureSettings;
          if (ds.particleTexture = new Ys(fs + ss.textureName, Bs, !1, void 0 === ss.invertY || ss.invertY, xs ? xs.samplingMode : void 0), ds.particleTexture.name = ss.textureName, xs) {
            const ss = ds.particleTexture;
            for (const ds of kj) void 0 !== xs[ds] && (ss[ds] = xs[ds])
          }
        }
        if (ss.emitterId || 0 === ss.emitterId || void 0 !== ss.emitter ? (ss.emitterId || 0 === ss.emitterId) && Bs ? (ds.emitter = Bs.getLastMeshById(ss.emitterId), ds.emitter || (ds.emitter = Gs.o.Zero())) : ds.emitter = Gs.o.FromArray(ss.emitter) : ds.emitter = Gs.o.Zero(), ds.isLocal = !!ss.isLocal, void 0 !== ss.renderingGroupId && (ds.renderingGroupId = ss.renderingGroupId), void 0 !== ss.isBillboardBased && (ds.isBillboardBased = ss.isBillboardBased), void 0 !== ss.billboardMode && (ds.billboardMode = ss.billboardMode), void 0 !== ss.useLogarithmicDepth && (ds.useLogarithmicDepth = ss.useLogarithmicDepth), ss.animations) {
          for (let xs = 0; xs < ss.animations.length; xs++) {
            const fs = ss.animations[xs],
              Bs = (0, Zj.c)("BABYLON.Animation");
            Bs && ds.animations.push(Bs.Parse(fs))
          }
          ds.beginAnimationOnStart = ss.beginAnimationOnStart, ds.beginAnimationFrom = ss.beginAnimationFrom, ds.beginAnimationTo = ss.beginAnimationTo, ds.beginAnimationLoop = ss.beginAnimationLoop
        }
        if (ss.autoAnimate && Bs && Bs.beginAnimation(ds, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), ds.startDelay = 0 | ss.startDelay, ds.minAngularSpeed = ss.minAngularSpeed, ds.maxAngularSpeed = ss.maxAngularSpeed, ds.minSize = ss.minSize, ds.maxSize = ss.maxSize, ss.minScaleX && (ds.minScaleX = ss.minScaleX, ds.maxScaleX = ss.maxScaleX, ds.minScaleY = ss.minScaleY, ds.maxScaleY = ss.maxScaleY), void 0 !== ss.preWarmCycles && (ds.preWarmCycles = ss.preWarmCycles, ds.preWarmStepOffset = ss.preWarmStepOffset), void 0 !== ss.minInitialRotation && (ds.minInitialRotation = ss.minInitialRotation, ds.maxInitialRotation = ss.maxInitialRotation), ds.minLifeTime = ss.minLifeTime, ds.maxLifeTime = ss.maxLifeTime, ds.minEmitPower = ss.minEmitPower, ds.maxEmitPower = ss.maxEmitPower, ds.emitRate = ss.emitRate, ds.gravity = Gs.o.FromArray(ss.gravity), ss.noiseStrength && (ds.noiseStrength = Gs.o.FromArray(ss.noiseStrength)), ds.color1 = qs.d.FromArray(ss.color1), ds.color2 = qs.d.FromArray(ss.color2), ds.colorDead = qs.d.FromArray(ss.colorDead), ds.updateSpeed = ss.updateSpeed, ds.targetStopDuration = ss.targetStopDuration, ds.blendMode = ss.blendMode, ss.colorGradients)
          for (const Gs of ss.colorGradients) ds.addColorGradient(Gs.gradient, qs.d.FromArray(Gs.color1), Gs.color2 ? qs.d.FromArray(Gs.color2) : void 0);
        if (ss.rampGradients) {
          for (const xs of ss.rampGradients) ds.addRampGradient(xs.gradient, qs.c.FromArray(xs.color));
          ds.useRampGradients = ss.useRampGradients
        }
        if (ss.colorRemapGradients)
          for (const Gs of ss.colorRemapGradients) ds.addColorRemapGradient(Gs.gradient, void 0 !== Gs.factor1 ? Gs.factor1 : Gs.factor, Gs.factor2);
        if (ss.alphaRemapGradients)
          for (const Gs of ss.alphaRemapGradients) ds.addAlphaRemapGradient(Gs.gradient, void 0 !== Gs.factor1 ? Gs.factor1 : Gs.factor, Gs.factor2);
        if (ss.sizeGradients)
          for (const Gs of ss.sizeGradients) ds.addSizeGradient(Gs.gradient, void 0 !== Gs.factor1 ? Gs.factor1 : Gs.factor, Gs.factor2);
        if (ss.angularSpeedGradients)
          for (const Gs of ss.angularSpeedGradients) ds.addAngularSpeedGradient(Gs.gradient, void 0 !== Gs.factor1 ? Gs.factor1 : Gs.factor, Gs.factor2);
        if (ss.velocityGradients)
          for (const Gs of ss.velocityGradients) ds.addVelocityGradient(Gs.gradient, void 0 !== Gs.factor1 ? Gs.factor1 : Gs.factor, Gs.factor2);
        if (ss.dragGradients)
          for (const Gs of ss.dragGradients) ds.addDragGradient(Gs.gradient, void 0 !== Gs.factor1 ? Gs.factor1 : Gs.factor, Gs.factor2);
        if (ss.emitRateGradients)
          for (const Gs of ss.emitRateGradients) ds.addEmitRateGradient(Gs.gradient, void 0 !== Gs.factor1 ? Gs.factor1 : Gs.factor, Gs.factor2);
        if (ss.startSizeGradients)
          for (const Gs of ss.startSizeGradients) ds.addStartSizeGradient(Gs.gradient, void 0 !== Gs.factor1 ? Gs.factor1 : Gs.factor, Gs.factor2);
        if (ss.lifeTimeGradients)
          for (const Gs of ss.lifeTimeGradients) ds.addLifeTimeGradient(Gs.gradient, void 0 !== Gs.factor1 ? Gs.factor1 : Gs.factor, Gs.factor2);
        if (ss.limitVelocityGradients) {
          for (const xs of ss.limitVelocityGradients) ds.addLimitVelocityGradient(xs.gradient, void 0 !== xs.factor1 ? xs.factor1 : xs.factor, xs.factor2);
          ds.limitVelocityDamping = ss.limitVelocityDamping
        }
        if (ss.noiseTexture && Bs) {
          const xs = (0, Zj.c)("BABYLON.ProceduralTexture");
          ds.noiseTexture = xs.Parse(ss.noiseTexture, Bs, fs)
        }
        let Xs;
        if (ss.particleEmitterType) {
          switch (ss.particleEmitterType.type) {
            case "SphereParticleEmitter":
              Xs = new Fs;
              break;
            case "SphereDirectedParticleEmitter":
              Xs = new is;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              Xs = new ps;
              break;
            case "ConeDirectedParticleEmitter":
              Xs = new us;
              break;
            case "CylinderParticleEmitter":
              Xs = new Os.f;
              break;
            case "CylinderDirectedParticleEmitter":
              Xs = new Os.d;
              break;
            case "HemisphericParticleEmitter":
              Xs = new Vs;
              break;
            case "PointParticleEmitter":
              Xs = new Ls;
              break;
            case "MeshParticleEmitter":
              Xs = new gs;
              break;
            case "CustomParticleEmitter":
              Xs = new lj;
              break;
            default:
              Xs = new Ns.c
          }
          Xs.parse(ss.particleEmitterType, Bs)
        } else Xs = new Ns.c, Xs.parse(ss, Bs);
        ds.particleEmitterType = Xs, ds.startSpriteCellID = ss.startSpriteCellID, ds.endSpriteCellID = ss.endSpriteCellID, ds.spriteCellLoop = ss.spriteCellLoop ?? !0, ds.spriteCellWidth = ss.spriteCellWidth, ds.spriteCellHeight = ss.spriteCellHeight, ds.spriteCellChangeSpeed = ss.spriteCellChangeSpeed, ds.spriteRandomStartCell = ss.spriteRandomStartCell, ds.disposeOnStop = ss.disposeOnStop ?? !1, ds.manualEmitCount = ss.manualEmitCount ?? -1
      }
      static Parse(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Bs = arguments.length > 4 ? arguments[4] : void 0;
        const Ys = ss.name;
        let Xs, rs, Es = null,
          Ns = null;
        if (ds instanceof Aj.e ? Xs = ds : (rs = ds, Xs = rs.IK()), ss.customShader && (0, As.b)(Xs.createEffectForParticles)) {
          Ns = ss.customShader;
          const ds = Ns.shaderOptions.defines.length > 0 ? Ns.shaderOptions.defines.join("\n") : "";
          Es = Xs.createEffectForParticles(Ns.shaderPath.fragmentElement, Ns.shaderOptions.uniforms, Ns.shaderOptions.samplers, ds)
        }
        const Ks = new Pj(Ys, Bs || ss.capacity, ds, Es, ss.isAnimationSheetEnabled);
        if (Ks.customShader = Ns, Ks._rootUrl = xs, ss.id && (Ks.id = ss.id), ss.subEmitters) {
          Ks.subEmitters = [];
          for (const fs of ss.subEmitters) {
            const ss = [];
            for (const Bs of fs) ss.push(Cj.Parse(Bs, ds, xs));
            Ks.subEmitters.push(ss)
          }
        }
        if (ss.attractors)
          for (const qs of ss.attractors) {
            const ss = new Qj;
            ss.position = Gs.o.FromArray(qs.position), ss.strength = qs.strength, Ks.addAttractor(ss)
          }
        return Pj._Parse(ss, Ks, ds, xs), ss.textureMask && (Ks.textureMask = qs.d.FromArray(ss.textureMask)), ss.worldOffset && (Ks.worldOffset = Gs.o.FromArray(ss.worldOffset)), ss.preventAutoStart && (Ks.preventAutoStart = ss.preventAutoStart), ss.metadata && (Ks.metadata = ss.metadata), fs || Ks.preventAutoStart || Ks.start(), Ks
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = {};
        if (Pj._Serialize(ds, this, ss), ds.textureMask = this.textureMask.cGs(), ds.customShader = this.customShader, ds.preventAutoStart = this.preventAutoStart, ds.worldOffset = this.worldOffset.cGs(), this.metadata && (ds.metadata = this.metadata), this.subEmitters) {
          ds.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const xs of this._subEmitters) {
            const fs = [];
            for (const ds of xs) ds.particleSystem.doNotSerialize || fs.push(ds.serialize(ss));
            ds.subEmitters.push(fs)
          }
        }
        if (this._attractors && this._attractors.length) {
          ds.attractors = [];
          for (const ss of this._attractors) ds.attractors.push(ss.serialize())
        }
        return ds
      }
      static _Serialize(ss, ds, xs) {
        if (ss.name = ds.name, ss.id = ds.id, ss.capacity = ds.getCapacity(), ss.disposeOnStop = ds.disposeOnStop, ss.manualEmitCount = ds.manualEmitCount, ds.emitter.position) {
          const xs = ds.emitter;
          ss.emitterId = xs.id
        } else {
          const xs = ds.emitter;
          ss.emitter = xs.cGs()
        }
        if (ds.particleEmitterType && (ss.particleEmitterType = ds.particleEmitterType.serialize()), ds.particleTexture)
          if (xs) ss.texture = ds.particleTexture.serialize();
          else {
            const xs = ds.particleTexture;
            ss.textureName = ds.particleTexture.name, ss.invertY = !!xs._invertY;
            const fs = {};
            for (const ss of kj) fs[ss] = xs[ss];
            fs.samplingMode = xs.samplingMode, ss.textureSettings = fs
          } ss.isLocal = ds.isLocal, zj.b.AppendSerializedAnimations(ds, ss), ss.beginAnimationOnStart = ds.beginAnimationOnStart, ss.beginAnimationFrom = ds.beginAnimationFrom, ss.beginAnimationTo = ds.beginAnimationTo, ss.beginAnimationLoop = ds.beginAnimationLoop, ss.startDelay = ds.startDelay, ss.renderingGroupId = ds.renderingGroupId, ss.isBillboardBased = ds.isBillboardBased, ss.billboardMode = ds.billboardMode, ss.minAngularSpeed = ds.minAngularSpeed, ss.maxAngularSpeed = ds.maxAngularSpeed, ss.minSize = ds.minSize, ss.maxSize = ds.maxSize, ss.minScaleX = ds.minScaleX, ss.maxScaleX = ds.maxScaleX, ss.minScaleY = ds.minScaleY, ss.maxScaleY = ds.maxScaleY, ss.minEmitPower = ds.minEmitPower, ss.maxEmitPower = ds.maxEmitPower, ss.minLifeTime = ds.minLifeTime, ss.maxLifeTime = ds.maxLifeTime, ss.emitRate = ds.emitRate, ss.gravity = ds.gravity.cGs(), ss.noiseStrength = ds.noiseStrength.cGs(), ss.color1 = ds.color1.cGs(), ss.color2 = ds.color2.cGs(), ss.colorDead = ds.colorDead.cGs(), ss.updateSpeed = ds.updateSpeed, ss.targetStopDuration = ds.targetStopDuration, ss.blendMode = ds.blendMode, ss.preWarmCycles = ds.preWarmCycles, ss.preWarmStepOffset = ds.preWarmStepOffset, ss.minInitialRotation = ds.minInitialRotation, ss.maxInitialRotation = ds.maxInitialRotation, ss.startSpriteCellID = ds.startSpriteCellID, ss.spriteCellLoop = ds.spriteCellLoop, ss.endSpriteCellID = ds.endSpriteCellID, ss.spriteCellChangeSpeed = ds.spriteCellChangeSpeed, ss.spriteCellWidth = ds.spriteCellWidth, ss.spriteCellHeight = ds.spriteCellHeight, ss.spriteRandomStartCell = ds.spriteRandomStartCell, ss.isAnimationSheetEnabled = ds.isAnimationSheetEnabled, ss.useLogarithmicDepth = ds.useLogarithmicDepth;
        const fs = ds.getColorGradients();
        if (fs) {
          ss.colorGradients = [];
          for (const ds of fs) {
            const xs = {
              gradient: ds.gradient,
              color1: ds.color1.cGs()
            };
            ds.color2 ? xs.color2 = ds.color2.cGs() : xs.color2 = ds.color1.cGs(), ss.colorGradients.push(xs)
          }
        }
        const Bs = ds.getRampGradients();
        if (Bs) {
          ss.rampGradients = [];
          for (const ds of Bs) {
            const xs = {
              gradient: ds.gradient,
              color: ds.color.cGs()
            };
            ss.rampGradients.push(xs)
          }
          ss.useRampGradients = ds.useRampGradients
        }
        const Gs = ds.getColorRemapGradients();
        if (Gs) {
          ss.colorRemapGradients = [];
          for (const ds of Gs) {
            const xs = {
              gradient: ds.gradient,
              factor1: ds.factor1
            };
            void 0 !== ds.factor2 ? xs.factor2 = ds.factor2 : xs.factor2 = ds.factor1, ss.colorRemapGradients.push(xs)
          }
        }
        const Ys = ds.getAlphaRemapGradients();
        if (Ys) {
          ss.alphaRemapGradients = [];
          for (const ds of Ys) {
            const xs = {
              gradient: ds.gradient,
              factor1: ds.factor1
            };
            void 0 !== ds.factor2 ? xs.factor2 = ds.factor2 : xs.factor2 = ds.factor1, ss.alphaRemapGradients.push(xs)
          }
        }
        const Xs = ds.getSizeGradients();
        if (Xs) {
          ss.sizeGradients = [];
          for (const ds of Xs) {
            const xs = {
              gradient: ds.gradient,
              factor1: ds.factor1
            };
            void 0 !== ds.factor2 ? xs.factor2 = ds.factor2 : xs.factor2 = ds.factor1, ss.sizeGradients.push(xs)
          }
        }
        const rs = ds.getAngularSpeedGradients();
        if (rs) {
          ss.angularSpeedGradients = [];
          for (const ds of rs) {
            const xs = {
              gradient: ds.gradient,
              factor1: ds.factor1
            };
            void 0 !== ds.factor2 ? xs.factor2 = ds.factor2 : xs.factor2 = ds.factor1, ss.angularSpeedGradients.push(xs)
          }
        }
        const Es = ds.getVelocityGradients();
        if (Es) {
          ss.velocityGradients = [];
          for (const ds of Es) {
            const xs = {
              gradient: ds.gradient,
              factor1: ds.factor1
            };
            void 0 !== ds.factor2 ? xs.factor2 = ds.factor2 : xs.factor2 = ds.factor1, ss.velocityGradients.push(xs)
          }
        }
        const qs = ds.getDragGradients();
        if (qs) {
          ss.dragGradients = [];
          for (const ds of qs) {
            const xs = {
              gradient: ds.gradient,
              factor1: ds.factor1
            };
            void 0 !== ds.factor2 ? xs.factor2 = ds.factor2 : xs.factor2 = ds.factor1, ss.dragGradients.push(xs)
          }
        }
        const Ns = ds.getEmitRateGradients();
        if (Ns) {
          ss.emitRateGradients = [];
          for (const ds of Ns) {
            const xs = {
              gradient: ds.gradient,
              factor1: ds.factor1
            };
            void 0 !== ds.factor2 ? xs.factor2 = ds.factor2 : xs.factor2 = ds.factor1, ss.emitRateGradients.push(xs)
          }
        }
        const Ks = ds.getStartSizeGradients();
        if (Ks) {
          ss.startSizeGradients = [];
          for (const ds of Ks) {
            const xs = {
              gradient: ds.gradient,
              factor1: ds.factor1
            };
            void 0 !== ds.factor2 ? xs.factor2 = ds.factor2 : xs.factor2 = ds.factor1, ss.startSizeGradients.push(xs)
          }
        }
        const ws = ds.getLifeTimeGradients();
        if (ws) {
          ss.lifeTimeGradients = [];
          for (const ds of ws) {
            const xs = {
              gradient: ds.gradient,
              factor1: ds.factor1
            };
            void 0 !== ds.factor2 ? xs.factor2 = ds.factor2 : xs.factor2 = ds.factor1, ss.lifeTimeGradients.push(xs)
          }
        }
        const Ls = ds.getLimitVelocityGradients();
        if (Ls) {
          ss.limitVelocityGradients = [];
          for (const ds of Ls) {
            const xs = {
              gradient: ds.gradient,
              factor1: ds.factor1
            };
            void 0 !== ds.factor2 ? xs.factor2 = ds.factor2 : xs.factor2 = ds.factor1, ss.limitVelocityGradients.push(xs)
          }
          ss.limitVelocityDamping = ds.limitVelocityDamping
        }
        ds.noiseTexture && (ss.noiseTexture = ds.noiseTexture.serialize())
      }
      clone(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = {
          ...this._customWrappers
        };
        let Bs = null;
        const Gs = this._engine;
        if ((0, As.b)(Gs.createEffectForParticles) && null != this.customShader) {
          Bs = this.customShader;
          const ss = Bs.shaderOptions.defines.length > 0 ? Bs.shaderOptions.defines.join("\n") : "",
            ds = Gs.createEffectForParticles(Bs.shaderPath.fragmentElement, Bs.shaderOptions.uniforms, Bs.shaderOptions.samplers, ss);
          fs[0] ? fs[0].effect = ds : this.setCustomEffect(ds, 0)
        }
        const Ys = this.serialize(xs),
          Xs = !1 === xs && this.particleTexture ? this.particleTexture.clone() : null;
        Xs && (Ys.textureName = void 0);
        const rs = Pj.Parse(Ys, this._scene || this._engine, this._rootUrl);
        return rs.name = ss, rs.customShader = Bs, rs._customWrappers = fs, Xs && (rs.particleTexture = Xs), void 0 === ds && (ds = this.emitter), this.noiseTexture && (rs.noiseTexture = this.noiseTexture.clone()), rs.emitter = ds, this.preventAutoStart || rs.start(), rs
      }
    }
    Pj.BILLBOARDMODE_Y = 2, Pj.BILLBOARDMODE_ALL = 7, Pj.BILLBOARDMODE_STRETCHED = 8, Pj.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let nj = !1;
    nj || (nj = !0, Cj._ParseParticleSystem = Pj.Parse)
  },
  56554: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      SkyMaterial: () => ps,
      _MaxColorValueForRenderTarget: () => Os
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(43740),
      Ys = xs(40271),
      Xs = xs(44005),
      rs = xs(44082),
      Es = xs(56500),
      qs = xs(44897),
      Ns = xs(43812),
      Ks = xs(40317),
      ws = xs(44108),
      Ls = xs(44086),
      Vs = xs(44066),
      Fs = xs(44060);
    class is extends Xs.e {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function Os(ss) {
      switch (ss) {
        case Es.b.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case Es.b.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let ps = (() => {
      var ss;
      let ds, Xs, Es, Ks, ps, us, gs, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us = rs.d,
        Ts = [],
        ys = [],
        Zs = [],
        Cs = [],
        As = [],
        zs = [],
        as = [],
        ls = [],
        os = [],
        ms = [],
        Is = [],
        Qs = [],
        ks = [],
        Ps = [],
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
        rj = [];
      return ss = class extends Us {
        constructor(ss, ds) {
          super(ss, ds, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, fs.l)(this, Ts, 1), this.turbidity = ((0, fs.l)(this, ys), (0, fs.l)(this, Zs, 10)), this.rayleigh = ((0, fs.l)(this, Cs), (0, fs.l)(this, As, 2)), this.mieCoefficient = ((0, fs.l)(this, zs), (0, fs.l)(this, as, .005)), this.mieDirectionalG = ((0, fs.l)(this, ls), (0, fs.l)(this, os, .8)), this.distance = ((0, fs.l)(this, ms), (0, fs.l)(this, Is, 500)), this.inclination = ((0, fs.l)(this, Qs), (0, fs.l)(this, ks, .49)), this.azimuth = ((0, fs.l)(this, Ps), (0, fs.l)(this, ns, .25)), this.sunPosition = ((0, fs.l)(this, Ms), (0, fs.l)(this, ts, new Ys.kK(0, 100, 0))), this.useSunPosition = ((0, fs.l)(this, hs), (0, fs.l)(this, Ds, !1)), this.cameraOffset = ((0, fs.l)(this, sj), (0, fs.l)(this, jj, Ys.kK.Zero())), this.up = ((0, fs.l)(this, dj), (0, fs.l)(this, xj, Ys.kK.Up())), this.dithering = ((0, fs.l)(this, fj), (0, fs.l)(this, Jj, !1)), this.rawHdrOutput = ((0, fs.l)(this, Bj), (0, fs.l)(this, Gj, !1)), this.cloudiness = ((0, fs.l)(this, Yj), (0, fs.l)(this, Xj, 0)), this._cameraPosition = ((0, fs.l)(this, rj), Ys.kK.Zero()), this._skyOrientation = new Ys.Quaternion
        }
        needAlphaBlending() {
          return this.alpha < 1
        }
        needAlphaTesting() {
          return !1
        }
        getAlphaTestTexture() {
          return null
        }
        isReadyForSubMesh(ds, xs) {
          const fs = xs._drawWrapper;
          if (this.isFrozen && fs.effect && fs._wasPreviouslyReady) return !0;
          xs.materialDefines || (xs.materialDefines = new is);
          const Bs = xs.materialDefines,
            Gs = this.x_();
          if (this._isReadyForSubMesh(xs)) return !0;
          if ((0, Fs.mb)(ds, Gs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Bs, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Fs.Z)(ds, Bs, !0, !1), Bs.IMAGEPROCESSINGPOSTPROCESS !== Gs.imageProcessingConfiguration.applyByPostProcess && Bs.markAsMiscDirty(), Bs.DITHER !== this.dithering && Bs.markAsMiscDirty(), Bs.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && Bs.markAsMiscDirty(), Bs.isDirty) {
            Bs.markAsProcessed(), Gs.resetCachedMaterial();
            const ds = new Ls.c;
            Bs.FOG && ds.addFallback(1, "FOG"), Bs.IMAGEPROCESSINGPOSTPROCESS = Gs.imageProcessingConfiguration.applyByPostProcess, Bs.DITHER = this.dithering, Bs.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const fs = [qs.f.PositionKind];
            Bs.VERTEXCOLOR && fs.push(qs.f.ColorKind);
            const Ys = "sky",
              Xs = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, Vs.e)(Xs);
            const rs = Bs.toString();
            xs.setEffect(Gs.IK().createEffect(Ys, {
              attributes: fs,
              uniformsNames: Xs,
              uniformBuffersNames: [],
              samplers: [],
              defines: rs,
              fallbacks: ds,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Gs.IK()), Bs, this._materialContext)
          }
          return !(!xs.effect || !xs.effect.isReady()) && (Bs._renderId = Gs.getRenderId(), fs._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(ss, ds, xs) {
          const fs = this.x_(),
            Bs = xs.materialDefines;
          if (!Bs) return;
          const Gs = xs.effect;
          if (!Gs) return;
          this._activeEffect = Gs, this.bindOnlyWorldMatrix(ss), this._activeEffect.setMatrix("viewProjection", fs.getTransformMatrix()), this._mustRebind(fs, Gs, xs) && ((0, Vs.f)(Gs, this, fs), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Fs.z)(Bs, Gs, fs)), fs.fogEnabled && ds.applyFog && fs.fogMode !== Ns.d.FOGMODE_NONE && this._activeEffect.setMatrix("view", fs.getViewMatrix()), (0, Fs.l)(fs, ds, this._activeEffect, this.rawHdrOutput);
          const Xs = fs.activeCamera;
          if (Xs) {
            const ss = Xs.getWorldMatrix();
            this._cameraPosition.x = ss.m[12], this._cameraPosition.y = ss.m[13], this._cameraPosition.z = ss.m[14], this._activeEffect.setVector3("cameraPosition", Ys.TmpVectors.kK[0].Xk(this._cameraPosition).yrs(fs.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const ss = fs.IK()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", Os(ss?.texture?.type))
          }
          if (!this.useSunPosition) {
            const ss = Math.PI * (this.inclination - .5),
              ds = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(ds) * Math.cos(ss), this.sunPosition.y = this.distance * Math.sin(-ss), this.sunPosition.z = this.distance * Math.sin(ds) * Math.cos(ss), Ys.Quaternion.FromUnitVectorsToRef(Ys.kK.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(ds, this._activeEffect, xs)
        }
        getAnimatables() {
          return []
        }
        dispose(ss) {
          super.dispose(ss)
        }
        clone(ds) {
          return Gs.b.Clone((() => new ss(ds, this.x_())), this)
        }
        serialize() {
          const ss = super.serialize();
          return ss.customType = "BABYLON.SkyMaterial", ss
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(ds, xs, fs) {
          return Gs.b.Parse((() => new ss(ds.name, xs)), ds, xs, fs)
        }
      }, (() => {
        const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Us[Symbol.metadata] ?? null) : void 0;
        ds = [(0, Bs.I)()], Xs = [(0, Bs.I)()], Es = [(0, Bs.I)()], Ks = [(0, Bs.I)()], ps = [(0, Bs.I)()], us = [(0, Bs.I)()], gs = [(0, Bs.I)()], es = [(0, Bs.I)()], Rs = [(0, Bs.H)()], Ss = [(0, Bs.I)()], bs = [(0, Bs.H)()], Ws = [(0, Bs.H)()], cs = [(0, Bs.I)()], Hs = [(0, Bs.I)()], vs = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: ss => "luminance" in ss,
            get: ss => ss.luminance,
            set: (ss, ds) => {
              ss.luminance = ds
            }
          },
          metadata: xs
        }, Ts, ys), (0, fs.h)(null, null, Xs, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: ss => "turbidity" in ss,
            get: ss => ss.turbidity,
            set: (ss, ds) => {
              ss.turbidity = ds
            }
          },
          metadata: xs
        }, Zs, Cs), (0, fs.h)(null, null, Es, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: ss => "rayleigh" in ss,
            get: ss => ss.rayleigh,
            set: (ss, ds) => {
              ss.rayleigh = ds
            }
          },
          metadata: xs
        }, As, zs), (0, fs.h)(null, null, Ks, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: ss => "mieCoefficient" in ss,
            get: ss => ss.mieCoefficient,
            set: (ss, ds) => {
              ss.mieCoefficient = ds
            }
          },
          metadata: xs
        }, as, ls), (0, fs.h)(null, null, ps, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: ss => "mieDirectionalG" in ss,
            get: ss => ss.mieDirectionalG,
            set: (ss, ds) => {
              ss.mieDirectionalG = ds
            }
          },
          metadata: xs
        }, os, ms), (0, fs.h)(null, null, us, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: ss => "distance" in ss,
            get: ss => ss.distance,
            set: (ss, ds) => {
              ss.distance = ds
            }
          },
          metadata: xs
        }, Is, Qs), (0, fs.h)(null, null, gs, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: ss => "inclination" in ss,
            get: ss => ss.inclination,
            set: (ss, ds) => {
              ss.inclination = ds
            }
          },
          metadata: xs
        }, ks, Ps), (0, fs.h)(null, null, es, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: ss => "azimuth" in ss,
            get: ss => ss.azimuth,
            set: (ss, ds) => {
              ss.azimuth = ds
            }
          },
          metadata: xs
        }, ns, Ms), (0, fs.h)(null, null, Rs, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: ss => "sunPosition" in ss,
            get: ss => ss.sunPosition,
            set: (ss, ds) => {
              ss.sunPosition = ds
            }
          },
          metadata: xs
        }, ts, hs), (0, fs.h)(null, null, Ss, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSunPosition" in ss,
            get: ss => ss.useSunPosition,
            set: (ss, ds) => {
              ss.useSunPosition = ds
            }
          },
          metadata: xs
        }, Ds, sj), (0, fs.h)(null, null, bs, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "cameraOffset" in ss,
            get: ss => ss.cameraOffset,
            set: (ss, ds) => {
              ss.cameraOffset = ds
            }
          },
          metadata: xs
        }, jj, dj), (0, fs.h)(null, null, Ws, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: ss => "up" in ss,
            get: ss => ss.up,
            set: (ss, ds) => {
              ss.up = ds
            }
          },
          metadata: xs
        }, xj, fj), (0, fs.h)(null, null, cs, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: ss => "dithering" in ss,
            get: ss => ss.dithering,
            set: (ss, ds) => {
              ss.dithering = ds
            }
          },
          metadata: xs
        }, Jj, Bj), (0, fs.h)(null, null, Hs, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: ss => "rawHdrOutput" in ss,
            get: ss => ss.rawHdrOutput,
            set: (ss, ds) => {
              ss.rawHdrOutput = ds
            }
          },
          metadata: xs
        }, Gj, Yj), (0, fs.h)(null, null, vs, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: ss => "cloudiness" in ss,
            get: ss => ss.cloudiness,
            set: (ss, ds) => {
              ss.cloudiness = ds
            }
          },
          metadata: xs
        }, Xj, rj), xs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: xs
        })
      })(), ss._ShaderLoader = new ws.c((() => [xs.e(683).then((() => xs(67244))), xs.e(676).then((() => xs(67251)))]), (() => [xs.e(700).then((() => xs(67253))), xs.e(694).then((() => xs(67260)))])), ss
    })();
    (0, Ks.e)("BABYLON.SkyMaterial", ps)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);