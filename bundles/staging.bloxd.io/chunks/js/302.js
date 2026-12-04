export const id = 302;
export const ids = [302];
export const modules = {
  56527: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(43646),
      as = qs(56536);
    class Ys {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = qs, this.wFs = [], this._maxBlockCapacity = Ms || 64, this._selectionContent = new Ps.b(1024), this._creationFunc = ss
      }
      update(ss, Ms, qs) {
        as.b._CreateBlocks(ss, Ms, qs, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      Vbs(ss) {
        for (let Ms = 0; Ms < this.blocks.length; Ms++) {
          this.blocks[Ms].addEntry(ss)
        }
      }
      tV(ss) {
        for (let Ms = 0; Ms < this.blocks.length; Ms++) {
          this.blocks[Ms].removeEntry(ss)
        }
      }
      select(ss, Ms) {
        this._selectionContent.reset();
        for (let qs = 0; qs < this.blocks.length; qs++) {
          this.blocks[qs].select(ss, this._selectionContent, Ms)
        }
        return Ms ? this._selectionContent.concat(this.wFs) : this._selectionContent.concatWithNoDuplicate(this.wFs), this._selectionContent
      }
      intersects(ss, Ms, qs) {
        this._selectionContent.reset();
        for (let Ps = 0; Ps < this.blocks.length; Ps++) {
          this.blocks[Ps].intersects(ss, Ms, this._selectionContent, qs)
        }
        return qs ? this._selectionContent.concat(this.wFs) : this._selectionContent.concatWithNoDuplicate(this.wFs), this._selectionContent
      }
      intersectsRay(ss) {
        this._selectionContent.reset();
        for (let Ms = 0; Ms < this.blocks.length; Ms++) {
          this.blocks[Ms].intersectsRay(ss, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.wFs), this._selectionContent
      }
    }
    Ys.CreationFuncForMeshes = (ss, Ms) => {
      const qs = ss.mw();
      !ss.isBlocked && qs.boundingBox.intersectsMinMax(Ms.yFs, Ms.RFs) && Ms.entries.push(ss)
    }, Ys.CreationFuncForSubMeshes = (ss, Ms) => {
      ss.mw().boundingBox.intersectsMinMax(Ms.yFs, Ms.RFs) && Ms.entries.push(ss)
    }
  },
  56536: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(40067),
      as = qs(43849);
    class Ys {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        this.entries = [], this.rFs = new Array, this._capacity = qs, this._depth = Ps, this._maxDepth = as, this._creationFunc = Ys, this._minPoint = ss, this._maxPoint = Ms, this.rFs.push(ss.clone()), this.rFs.push(Ms.clone()), this.rFs.push(ss.clone()), this.rFs[2].x = Ms.x, this.rFs.push(ss.clone()), this.rFs[3].y = Ms.y, this.rFs.push(ss.clone()), this.rFs[4].z = Ms.z, this.rFs.push(Ms.clone()), this.rFs[5].z = ss.z, this.rFs.push(Ms.clone()), this.rFs[6].x = ss.x, this.rFs.push(Ms.clone()), this.rFs[7].y = ss.y
      }
      get capacity() {
        return this._capacity
      }
      get yFs() {
        return this._minPoint
      }
      get RFs() {
        return this._maxPoint
      }
      addEntry(ss) {
        if (this.blocks)
          for (let Ms = 0; Ms < this.blocks.length; Ms++) {
            this.blocks[Ms].addEntry(ss)
          } else this._creationFunc(ss, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(ss) {
        if (this.blocks) {
          for (let Ms = 0; Ms < this.blocks.length; Ms++) {
            this.blocks[Ms].removeEntry(ss)
          }
          return
        }
        const Ms = this.entries.indexOf(ss);
        Ms > -1 && this.entries.splice(Ms, 1)
      }
      addEntries(ss) {
        for (let Ms = 0; Ms < ss.length; Ms++) {
          const qs = ss[Ms];
          this.addEntry(qs)
        }
      }
      select(ss, Ms, qs) {
        if (as.b.IsInFrustum(this.rFs, ss)) {
          if (this.blocks) {
            for (let Ps = 0; Ps < this.blocks.length; Ps++) {
              this.blocks[Ps].select(ss, Ms, qs)
            }
            return
          }
          qs ? Ms.concat(this.entries) : Ms.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(ss, Ms, qs, Ps) {
        if (as.b.IntersectsSphere(this._minPoint, this._maxPoint, ss, Ms)) {
          if (this.blocks) {
            for (let as = 0; as < this.blocks.length; as++) {
              this.blocks[as].intersects(ss, Ms, qs, Ps)
            }
            return
          }
          Ps ? qs.concat(this.entries) : qs.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(ss, Ms) {
        if (ss.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let qs = 0; qs < this.blocks.length; qs++) {
              this.blocks[qs].intersectsRay(ss, Ms)
            }
            return
          }
          Ms.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Ys._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(ss, Ms, qs, as, bs, gs, vs, Fs) {
        vs.blocks = new Array;
        const zs = new Ps.l((Ms.x - ss.x) / 2, (Ms.y - ss.y) / 2, (Ms.z - ss.z) / 2);
        for (let Ps = 0; Ps < 2; Ps++)
          for (let Ms = 0; Ms < 2; Ms++)
            for (let Xs = 0; Xs < 2; Xs++) {
              const ds = ss.add(zs.multiplyByFloats(Ps, Ms, Xs)),
                os = ss.add(zs.multiplyByFloats(Ps + 1, Ms + 1, Xs + 1)),
                Bs = new Ys(ds, os, as, bs + 1, gs, Fs);
              Bs.addEntries(qs), vs.blocks.push(Bs)
            }
      }
    }
  },
  56544: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs
    });
    var Ps = qs(43633),
      as = qs(40067),
      Ys = qs(43972),
      bs = qs(56472),
      gs = qs(43711),
      vs = qs(40091),
      Fs = qs(56527);
    class zs {
      constructor(ss) {
        this.name = gs.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new bs.x(as.l.Zero(), new as.l(1, 1, 1)), (ss = ss || vs.d.LastCreatedScene) && (this.mO = ss, this.mO.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.mO.getActiveSubMeshCandidates = ss => this.getActiveSubMeshCandidates(ss), this.mO.getCollidingSubMeshCandidates = (ss, Ms) => this.getCollidingSubMeshCandidates(ss, Ms), this.mO.getIntersectingSubMeshCandidates = (ss, Ms) => this.getIntersectingSubMeshCandidates(ss, Ms))
      }
      register() {
        this.mO.onMeshRemovedObservable.add((ss => {
          const Ms = this.mO.selectionOctree;
          if (void 0 !== Ms && null !== Ms) {
            const qs = Ms.wFs.indexOf(ss); - 1 !== qs && Ms.wFs.splice(qs, 1)
          }
        })), this.mO.onMeshImportedObservable.add((ss => {
          const Ms = this.mO.selectionOctree;
          void 0 !== Ms && null !== Ms && Ms.Vbs(ss)
        }))
      }
      getActiveMeshCandidates() {
        return this.mO.Pzs?.select(this.mO.frustumPlanes) || this.mO._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(ss) {
        if (ss._submeshesOctree && ss.useOctreeForRenderingSelection) {
          return ss._submeshesOctree.select(this.mO.frustumPlanes)
        }
        return this.mO._getDefaultSubMeshCandidates(ss)
      }
      getIntersectingSubMeshCandidates(ss, Ms) {
        if (ss._submeshesOctree && ss.useOctreeForPicking) {
          bs.x.TransformToRef(Ms, ss.getWorldMatrix(), this._tempRay);
          return ss._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.mO._getDefaultSubMeshCandidates(ss)
      }
      getCollidingSubMeshCandidates(ss, Ms) {
        if (ss._submeshesOctree && ss.useOctreeForCollisions) {
          const qs = Ms._velocityWorldLength + Math.max(Ms._radius.x, Ms._radius.y, Ms._radius.z);
          return ss._submeshesOctree.intersects(Ms._basePointWorld, qs)
        }
        return this.mO._getDefaultSubMeshCandidates(ss)
      }
      rebuild() {}
      dispose() {}
    }
    let Xs = !1;
    Xs || (Xs = !0, Ps.g.prototype.createOrUpdateSelectionOctree = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        qs = this._getComponent(gs.d.NAME_OCTREE);
      qs || (qs = new zs(this), this.Ebs(qs)), this.Pzs || (this.Pzs = new Fs.d(Fs.d.CreationFuncForMeshes, ss, Ms));
      const Ps = this.getWorldExtends();
      return this.Pzs.update(Ps.min, Ps.max, this.meshes), this.Pzs
    }, Object.defineProperty(Ps.g.prototype, "selectionOctree", {
      get: function() {
        return this.Pzs
      },
      enumerable: !0,
      configurable: !0
    }), Ys.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const qs = this.kN();
      let Ps = qs._getComponent(gs.d.NAME_OCTREE);
      Ps || (Ps = new zs(qs), qs.Ebs(Ps)), this._submeshesOctree || (this._submeshesOctree = new Fs.d(Fs.d.CreationFuncForSubMeshes, ss, Ms)), this.computeWorldMatrix(!0);
      const as = this.mw().boundingBox;
      return this._submeshesOctree.update(as.minimumWorld, as.maximumWorld, this.iH), this._submeshesOctree
    })
  },
  56472: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ks,
      e: () => Os,
      h: () => Bs,
      j: () => os,
      l: () => ps,
      o: () => Ss,
      s: () => Ws,
      v: () => cs,
      w: () => Es,
      x: () => Xs
    });
    var Ps = qs(40076),
      as = qs(40067),
      Ys = qs(40078),
      bs = qs(43838),
      gs = qs(43677),
      vs = qs(40091),
      Fs = qs(43734);
    const zs = {
      internalPickerForMesh: void 0
    };
    class Xs {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ps.c;
        this.origin = ss, this.direction = Ms, this.length = qs, this.epsilon = as
      }
      clone() {
        return new Xs(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Ps = Xs._TmpVector3[0].BPs(ss.x - qs, ss.y - qs, ss.z - qs),
          as = Xs._TmpVector3[1].BPs(Ms.x + qs, Ms.y + qs, Ms.z + qs);
        let Ys, bs, gs, vs, Fs = 0,
          zs = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < Ps.x || this.origin.x > as.x) return !1
        } else if (Ys = 1 / this.direction.x, bs = (Ps.x - this.origin.x) * Ys, gs = (as.x - this.origin.x) * Ys, gs === -1 / 0 && (gs = 1 / 0), bs > gs && (vs = bs, bs = gs, gs = vs), Fs = Math.max(bs, Fs), zs = Math.min(gs, zs), Fs > zs) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < Ps.y || this.origin.y > as.y) return !1
        } else if (Ys = 1 / this.direction.y, bs = (Ps.y - this.origin.y) * Ys, gs = (as.y - this.origin.y) * Ys, gs === -1 / 0 && (gs = 1 / 0), bs > gs && (vs = bs, bs = gs, gs = vs), Fs = Math.max(bs, Fs), zs = Math.min(gs, zs), Fs > zs) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < Ps.z || this.origin.z > as.z) return !1
        } else if (Ys = 1 / this.direction.z, bs = (Ps.z - this.origin.z) * Ys, gs = (as.z - this.origin.z) * Ys, gs === -1 / 0 && (gs = 1 / 0), bs > gs && (vs = bs, bs = gs, gs = vs), Fs = Math.max(bs, Fs), zs = Math.min(gs, zs), Fs > zs) return !1;
        return !0
      }
      intersectsBox(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(ss.minimum, ss.maximum, Ms)
      }
      intersectsSphere(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const qs = ss.center.x - this.origin.x,
          Ps = ss.center.y - this.origin.y,
          as = ss.center.z - this.origin.z,
          Ys = qs * qs + Ps * Ps + as * as,
          bs = ss.radius + Ms,
          gs = bs * bs;
        if (Ys <= gs) return !0;
        const vs = qs * this.direction.x + Ps * this.direction.y + as * this.direction.z;
        if (vs < 0) return !1;
        return Ys - vs * vs <= gs
      }
      intersectsTriangle(ss, Ms, qs) {
        const Ps = Xs._TmpVector3[0],
          Ys = Xs._TmpVector3[1],
          gs = Xs._TmpVector3[2],
          vs = Xs._TmpVector3[3],
          Fs = Xs._TmpVector3[4];
        Ms.subtractToRef(ss, Ps), qs.subtractToRef(ss, Ys), as.l.CrossToRef(this.direction, Ys, gs);
        const zs = as.l.Dot(Ps, gs);
        if (0 === zs) return null;
        const ds = 1 / zs;
        this.origin.subtractToRef(ss, vs);
        const os = as.l.Dot(vs, gs) * ds;
        if (os < -this.epsilon || os > 1 + this.epsilon) return null;
        as.l.CrossToRef(vs, Ps, Fs);
        const Bs = as.l.Dot(this.direction, Fs) * ds;
        if (Bs < -this.epsilon || os + Bs > 1 + this.epsilon) return null;
        const Os = as.l.Dot(Ys, Fs) * ds;
        return Os > this.length || Os < 0 ? null : new bs.e(1 - os - Bs, os, Os)
      }
      intersectsPlane(ss) {
        let Ms;
        const qs = as.l.Dot(ss.normal, this.direction);
        if (Math.abs(qs) < 9.99999997475243e-7) return null;
        {
          const Ps = as.l.Dot(ss.normal, this.origin);
          return Ms = (-ss.d - Ps) / qs, Ms < 0 ? Ms < -9.99999997475243e-7 ? null : 0 : Ms
        }
      }
      intersectsAxis(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (ss) {
          case "y": {
            const ss = (this.origin.y - Ms) / this.direction.y;
            return ss > 0 ? null : new as.l(this.origin.x + this.direction.x * -ss, Ms, this.origin.z + this.direction.z * -ss)
          }
          case "x": {
            const ss = (this.origin.x - Ms) / this.direction.x;
            return ss > 0 ? null : new as.l(Ms, this.origin.y + this.direction.y * -ss, this.origin.z + this.direction.z * -ss)
          }
          case "z": {
            const ss = (this.origin.z - Ms) / this.direction.z;
            return ss > 0 ? null : new as.l(this.origin.x + this.direction.x * -ss, this.origin.y + this.direction.y * -ss, Ms)
          }
          default:
            return null
        }
      }
      Uzs(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ys = arguments.length > 4 ? arguments[4] : void 0,
          bs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const gs = as.i.Matrix[0];
        return ss.getWorldMatrix().invertToRef(gs), this._tmpRay ? Xs.TransformToRef(this, gs, this._tmpRay) : this._tmpRay = Xs.Transform(this, gs), ss.intersects(this._tmpRay, Ms, qs, Ps, Ys, bs)
      }
      intersectsMeshes(ss, Ms, qs) {
        qs ? qs.length = 0 : qs = [];
        for (let Ps = 0; Ps < ss.length; Ps++) {
          const as = this.Uzs(ss[Ps], Ms);
          as.hit && qs.push(as)
        }
        return qs.sort(this._comparePickingInfo), qs
      }
      _comparePickingInfo(ss, Ms) {
        return ss.distance < Ms.distance ? -1 : ss.distance > Ms.distance ? 1 : 0
      }
      intersectionSegment(ss, Ms, qs) {
        const Ps = this.origin,
          Ys = as.i.uB[0],
          bs = as.i.uB[1],
          gs = as.i.uB[2],
          vs = as.i.uB[3];
        Ms.subtractToRef(ss, Ys), this.direction.scaleToRef(Xs._Rayl, gs), Ps.addToRef(gs, bs), ss.subtractToRef(Ps, vs);
        const Fs = as.l.Dot(Ys, Ys),
          zs = as.l.Dot(Ys, gs),
          ds = as.l.Dot(gs, gs),
          os = as.l.Dot(Ys, vs),
          Bs = as.l.Dot(gs, vs),
          Os = Fs * ds - zs * zs;
        let is, Ds, ts = Os,
          Gs = Os;
        Os < Xs._Smallnum ? (is = 0, ts = 1, Ds = Bs, Gs = ds) : (is = zs * Bs - ds * os, Ds = Fs * Bs - zs * os, is < 0 ? (is = 0, Ds = Bs, Gs = ds) : is > ts && (is = ts, Ds = Bs + zs, Gs = ds)), Ds < 0 ? (Ds = 0, -os < 0 ? is = 0 : -os > Fs ? is = ts : (is = -os, ts = Fs)) : Ds > Gs && (Ds = Gs, -os + zs < 0 ? is = 0 : -os + zs > Fs ? is = ts : (is = -os + zs, ts = Fs));
        const Zs = Math.abs(is) < Xs._Smallnum ? 0 : is / ts,
          Us = Math.abs(Ds) < Xs._Smallnum ? 0 : Ds / Gs,
          Qs = as.i.uB[4];
        gs.scaleToRef(Us, Qs);
        const Ws = as.i.uB[5];
        Ys.scaleToRef(Zs, Ws), Ws.addInPlace(vs);
        const Es = as.i.uB[6];
        Ws.subtractToRef(Qs, Es);
        return Us > 0 && Us <= this.length && Es.lengthSquared() < qs * qs ? Ws.length() : -1
      }
      update(ss, Ms, qs, Ps, Ys, bs, gs) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          Xs._RayDistant || (Xs._RayDistant = Xs.Zero()), Xs._RayDistant.unprojectRayToRef(ss, Ms, qs, Ps, as.c.IdentityReadOnly, bs, gs);
          const vs = as.i.Matrix[0];
          Ys.invertToRef(vs), Xs.TransformToRef(Xs._RayDistant, vs, this)
        } else this.unprojectRayToRef(ss, Ms, qs, Ps, Ys, bs, gs);
        return this
      }
      static Zero() {
        return new Xs(as.l.Zero(), as.l.Zero())
      }
      static CreateNew(ss, Ms, qs, Ps, as, Ys, bs) {
        return Xs.Zero().update(ss, Ms, qs, Ps, as, Ys, bs)
      }
      static CreateNewFromTo(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : as.c.IdentityReadOnly;
        const Ps = new Xs(new as.l(0, 0, 0), new as.l(0, 0, 0));
        return Xs.CreateFromToToRef(ss, Ms, Ps, qs)
      }
      static CreateFromToToRef(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : as.c.IdentityReadOnly;
        qs.origin.uL(ss);
        const Ys = Ms.subtractToRef(ss, qs.direction),
          bs = Math.sqrt(Ys.x * Ys.x + Ys.y * Ys.y + Ys.z * Ys.z);
        return qs.length = bs, qs.direction.normalize(), Xs.TransformToRef(qs, Ps, qs)
      }
      static Transform(ss, Ms) {
        const qs = new Xs(new as.l(0, 0, 0), new as.l(0, 0, 0));
        return Xs.TransformToRef(ss, Ms, qs), qs
      }
      static TransformToRef(ss, Ms, qs) {
        as.l.TransformCoordinatesToRef(ss.origin, Ms, qs.origin), as.l.TransformNormalToRef(ss.direction, Ms, qs.direction), qs.length = ss.length, qs.epsilon = ss.epsilon;
        const Ps = qs.direction,
          Ys = Ps.length();
        if (0 !== Ys && 1 !== Ys) {
          const ss = 1 / Ys;
          Ps.x *= ss, Ps.y *= ss, Ps.z *= ss, qs.length *= Ys
        }
        return qs
      }
      unprojectRayToRef(ss, Ms, qs, Ps, Ys, bs, gs) {
        const Fs = as.i.Matrix[0];
        Ys.multiplyToRef(bs, Fs), Fs.multiplyToRef(gs, Fs), Fs.invert();
        const zs = vs.d.LastCreatedEngine,
          Xs = as.i.uB[0];
        Xs.x = ss / qs * 2 - 1, Xs.y = -(Ms / Ps * 2 - 1), Xs.z = zs?.wbs ? 1 : zs?.isNDCHalfZRange ? 0 : -1;
        const ds = as.i.uB[1].BPs(Xs.x, Xs.y, 1 - 1e-8),
          os = as.i.uB[2],
          Bs = as.i.uB[3];
        as.l.TransformCoordinatesToRef(Xs, Fs, os), as.l.TransformCoordinatesToRef(ds, Fs, Bs), this.origin.uL(os), Bs.subtractToRef(os, this.direction), this.direction.normalize()
      }
    }

    function ds(ss, Ms, qs, Ps, as) {
      let Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const bs = Xs.Zero();
      return os(ss, Ms, qs, Ps, bs, as, Ys), bs
    }

    function os(ss, Ms, qs, Ps, Ys, bs) {
      let gs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        vs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const Fs = ss.hB();
      if (!bs && !(bs = ss.activeCamera) && !(bs = ss.cameraToUseForPointers)) return ss;
      const zs = bs.viewport,
        Xs = Fs.getRenderHeight(),
        {
          x: ds,
          y: os,
          width: Bs,
          height: Os
        } = zs.toGlobal(Fs.getRenderWidth(), Xs),
        is = 1 / Fs.getHardwareScalingLevel();
      return Ms = Ms * is - ds, qs = qs * is - (Xs - os - Os), Ys.update(Ms, qs, Bs, Os, Ps || as.c.IdentityReadOnly, gs ? as.c.IdentityReadOnly : bs.getViewMatrix(), bs.getProjectionMatrix(), vs), ss
    }

    function Bs(ss, Ms, qs, Ps) {
      const as = Xs.Zero();
      return Os(ss, Ms, qs, as, Ps), as
    }

    function Os(ss, Ms, qs, Ps, Ys) {
      if (!gs.b) return ss;
      const bs = ss.hB();
      if (!Ys && !(Ys = ss.activeCamera) && !(Ys = ss.cameraToUseForPointers)) throw new Error("Active camera not set");
      const vs = Ys.viewport,
        Fs = bs.getRenderHeight(),
        {
          x: zs,
          y: Xs,
          width: ds,
          height: os
        } = vs.toGlobal(bs.getRenderWidth(), Fs),
        Bs = as.c.Identity(),
        Os = 1 / bs.getHardwareScalingLevel();
      return Ms = Ms * Os - zs, qs = qs * Os - (Fs - Xs - os), Ps.update(Ms, qs, ds, os, Bs, Bs, Ys.getProjectionMatrix()), ss
    }

    function is(ss, Ms, qs, Ps, as, Ys, bs, gs) {
      return Ds(ss, qs, Ps, Ms(Ps, qs.enableDistantPicking), as, Ys, bs, gs)
    }

    function Ds(ss, Ms, qs, Ps, as, Ys, bs, gs) {
      const vs = Ms.intersects(Ps, as, bs, Ys, qs, gs);
      return vs && vs.hit ? !as && null != ss && vs.distance >= ss.distance ? null : vs : null
    }

    function ts(ss, Ms) {
      return "InstancedLinesMesh" === ss || "LinesMesh" === ss ? Ms.intersectionThreshold : 0
    }

    function Gs(ss) {
      const Ms = ss.getClassName();
      if ("GreasedLineMesh" === Ms) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const qs = ss.rawBoundingInfo;
      return {
        rawBoundingInfo: qs,
        intersectionThreshold: qs ? ts(Ms, ss) : 0
      }
    }

    function Zs(ss, Ms, qs, Ps, as) {
      const Ys = ss(qs, Ms.enableDistantPicking);
      return Ys.intersectsSphere(Ps.Yzs, as) && Ys.intersectsBox(Ps.boundingBox, as) ? Ys : null
    }

    function Us(ss, Ms, qs, Ps, Ys, bs) {
      let vs = null;
      const Fs = !!(ss.activeCameras && ss.activeCameras.length > 1 && ss.cameraToUseForPointers !== ss.activeCamera),
        Xs = ss.cameraToUseForPointers || ss.activeCamera,
        ds = zs.internalPickerForMesh || is,
        os = ds === is;
      for (let gs = 0; gs < ss.meshes.length; gs++) {
        const zs = ss.meshes[gs];
        if (qs) {
          if (!qs(zs, -1)) continue
        } else if (!zs.isEnabled() || !zs.isVisible || !zs.MJ) continue;
        const Bs = Fs && zs.isWorldMatrixCameraDependent(),
          Os = zs.computeWorldMatrix(Bs, Xs);
        if (zs.hasThinInstances && zs.PYs) {
          const ss = ds(vs, Ms, zs, Os, !0, !0, bs);
          if (ss) {
            if (Ys) return ss;
            const {
              rawBoundingInfo: gs,
              intersectionThreshold: Fs
            } = Gs(zs), Xs = zs._thinInstanceDataStorage.matrixData;
            if (Xs) {
              const ss = as.i.Matrix[0],
                Bs = as.i.Matrix[1],
                is = Math.min(zs.eqs, Xs.length >> 4);
              for (let ts = 0; ts < is; ts++) {
                if (qs && !qs(zs, ts)) continue;
                as.c.FromArrayToRef(Xs, ts << 4, ss), ss.multiplyToRef(Os, Bs);
                const is = os && gs ? Zs(Ms, zs, Bs, gs, Fs) : null;
                if (os && gs && !is) continue;
                const Gs = os && is ? Ds(vs, zs, Bs, is, Ps, Ys, bs, !0) : ds(vs, Ms, zs, Bs, Ps, Ys, bs, !0);
                if (Gs && (vs = Gs, vs.thinInstanceIndex = ts, Ps)) return vs
              }
            }
          }
        } else {
          const ss = ds(vs, Ms, zs, Os, Ps, Ys, bs);
          if (ss && (vs = ss, Ps)) return vs
        }
      }
      return vs || new gs.b
    }

    function Qs(ss, Ms, qs, Ps) {
      if (!gs.b) return null;
      const Ys = [],
        bs = !!(ss.activeCameras && ss.activeCameras.length > 1 && ss.cameraToUseForPointers !== ss.activeCamera),
        vs = ss.cameraToUseForPointers || ss.activeCamera,
        Fs = zs.internalPickerForMesh || is,
        Xs = Fs === is;
      for (let gs = 0; gs < ss.meshes.length; gs++) {
        const zs = ss.meshes[gs];
        if (qs) {
          if (!qs(zs, -1)) continue
        } else if (!zs.isEnabled() || !zs.isVisible || !zs.MJ) continue;
        const ds = bs && zs.isWorldMatrixCameraDependent(),
          os = zs.computeWorldMatrix(ds, vs);
        if (zs.hasThinInstances && zs.PYs) {
          if (Fs(null, Ms, zs, os, !0, !0, Ps)) {
            const {
              rawBoundingInfo: ss,
              intersectionThreshold: bs
            } = Gs(zs), gs = zs._thinInstanceDataStorage.matrixData;
            if (gs) {
              const vs = as.i.Matrix[0],
                ds = as.i.Matrix[1],
                Bs = Math.min(zs.eqs, gs.length >> 4);
              for (let Os = 0; Os < Bs; Os++) {
                if (qs && !qs(zs, Os)) continue;
                as.c.FromArrayToRef(gs, Os << 4, vs), vs.multiplyToRef(os, ds);
                const Bs = Xs && ss ? Zs(Ms, zs, ds, ss, bs) : null;
                if (Xs && ss && !Bs) continue;
                const is = Xs && Bs ? Ds(null, zs, ds, Bs, !1, !1, Ps, !0) : Fs(null, Ms, zs, ds, !1, !1, Ps, !0);
                is && (is.thinInstanceIndex = Os, Ys.push(is))
              }
            }
          }
        } else {
          const ss = Fs(null, Ms, zs, os, !1, !1, Ps);
          ss && Ys.push(ss)
        }
      }
      return Ys
    }

    function Ws(ss, Ms, qs, Ps, Ys, bs) {
      if (!gs.b) return null;
      const vs = Us(ss, (Ps => (ss._tempPickingRay || (ss._tempPickingRay = Xs.Zero()), os(ss, Ms, qs, Ps, ss._tempPickingRay, bs || null), ss._tempPickingRay)), Ps, Ys, !0);
      return vs && (vs.ray = ds(ss, Ms, qs, as.c.Identity(), bs || null)), vs
    }

    function Es(ss, Ms, qs, Ps, Ys, bs, gs) {
      const vs = Us(ss, ((Ps, as) => (ss._tempPickingRay || (ss._tempPickingRay = Xs.Zero()), os(ss, Ms, qs, Ps, ss._tempPickingRay, bs || null, !1, as), ss._tempPickingRay)), Ps, Ys, !1, gs);
      return vs && (vs.ray = ds(ss, Ms, qs, as.c.Identity(), bs || null)), vs
    }

    function cs(ss, Ms, qs, Ps, Ys) {
      const bs = Us(ss, (qs => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = as.c.Identity()), qs.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = Xs.Zero()), Xs.TransformToRef(Ms, ss._pickWithRayInverseMatrix, ss._cachedRayForTransform), ss._cachedRayForTransform)), qs, Ps, !1, Ys);
      return bs && (bs.ray = Ms), bs
    }

    function Ss(ss, Ms, qs, Ps, as, Ys) {
      return Qs(ss, (Ps => ds(ss, Ms, qs, Ps, as || null)), Ps, Ys)
    }

    function ps(ss, Ms, qs, Ps) {
      return Qs(ss, (qs => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = as.c.Identity()), qs.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = Xs.Zero()), Xs.TransformToRef(Ms, ss._pickWithRayInverseMatrix, ss._cachedRayForTransform), ss._cachedRayForTransform)), qs, Ps)
    }

    function Hs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Ps = arguments.length > 3 ? arguments[3] : void 0,
        Ys = arguments.length > 4 ? arguments[4] : void 0;
      Ps || (Ps = ss.getWorldMatrix()), Ms.length = qs, Ys ? Ms.origin.uL(Ys) : Ms.origin.uL(ss.position);
      const bs = as.i.uB[2];
      bs.set(0, 0, ss._scene.useRightHandedSystem ? -1 : 1);
      const gs = as.i.uB[3];
      return as.l.TransformNormalToRef(bs, Ps, gs), as.l.NormalizeToRef(gs, Ms.direction), Ms
    }

    function Ks(ss, Ms) {
      Ms && (Ms.prototype.getForwardRay = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        return Hs(this, new Xs(as.l.Zero(), as.l.Zero(), ss), ss, Ms, qs)
      }, Ms.prototype.getForwardRayToRef = function(ss) {
        return Hs(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), ss && (Fs.d._IsPickingAvailable = !0, ss.prototype.createPickingRay = function(ss, Ms, qs, Ps) {
        return ds(this, ss, Ms, qs, Ps, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    Xs._TmpVector3 = (0, Ys.c)(6, as.l.Zero), Xs._RayDistant = Xs.Zero(), Xs._Smallnum = 1e-8, Xs._Rayl = 1e9
  },
  56469: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys.x
    });
    var Ps = qs(43633),
      as = qs(43751),
      Ys = qs(56472);
    let bs = !1;
    bs || (bs = !0, (0, Ys.d)(Ps.g, as.b), Ps.g.prototype.createPickingRayToRef = function(ss, Ms, qs, Ps, as) {
      let bs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        gs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Ys.j)(this, ss, Ms, qs, Ps, as, bs, gs)
    }, Ps.g.prototype.createPickingRayInCameraSpace = function(ss, Ms, qs) {
      return (0, Ys.h)(this, ss, Ms, qs)
    }, Ps.g.prototype.createPickingRayInCameraSpaceToRef = function(ss, Ms, qs, Ps) {
      return (0, Ys.e)(this, ss, Ms, qs, Ps)
    }, Ps.g.prototype.pickWithBoundingInfo = function(ss, Ms, qs, Ps, as) {
      return (0, Ys.s)(this, ss, Ms, qs, Ps, as)
    }, Ps.g.prototype.Jo = function(ss, Ms, qs, Ps, as, bs) {
      let gs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Ys.w)(this, ss, Ms, qs, Ps, as, bs, gs)
    }, Ps.g.prototype.pickWithRay = function(ss, Ms, qs, Ps) {
      return (0, Ys.v)(this, ss, Ms, qs, Ps)
    }, Ps.g.prototype.multiPick = function(ss, Ms, qs, Ps, as) {
      return (0, Ys.o)(this, ss, Ms, qs, Ps, as)
    }, Ps.g.prototype.multiPickWithRay = function(ss, Ms, qs) {
      return (0, Ys.l)(this, ss, Ms, qs)
    })
  },
  56475: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(40067),
      bs = qs(43785),
      gs = qs(56483),
      vs = qs(43753),
      Fs = qs(40115);
    let zs = (() => {
        var ss;
        let Ms, qs, vs, Fs, zs, Xs, ds, os, Bs = gs.c,
          Os = [],
          is = [],
          Ds = [],
          ts = [],
          Gs = [],
          Zs = [],
          Us = [],
          Qs = [],
          Ws = [],
          Es = [],
          cs = [],
          Ss = [],
          ps = [];
        return ss = class extends Bs {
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
          constructor(ss, Ms, qs, as) {
            super(ss, qs, as), this._shadowFrustumSize = ((0, Ps.m)(this, Os), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, Ps.m)(this, is, !0), this.autoCalcShadowZBounds = ((0, Ps.m)(this, Ds), (0, Ps.m)(this, ts, !1)), this._orthoLeft = ((0, Ps.m)(this, Gs), (0, Ps.m)(this, Zs, Number.MAX_VALUE)), this._orthoRight = ((0, Ps.m)(this, Us), (0, Ps.m)(this, Qs, Number.MIN_VALUE)), this._orthoTop = ((0, Ps.m)(this, Ws), (0, Ps.m)(this, Es, Number.MIN_VALUE)), this._orthoBottom = ((0, Ps.m)(this, cs), (0, Ps.m)(this, Ss, Number.MAX_VALUE)), (0, Ps.m)(this, ps), this.position = Ms.scale(-1), this.direction = Ms
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return bs.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(ss, Ms, qs) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(ss) : this._setDefaultAutoExtendShadowProjectionMatrix(ss, Ms, qs)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(ss) {
            const Ms = this.kN().activeCamera;
            Ys.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Ms ? Ms.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Ms ? Ms.maxZ : 1e4, ss, this.kN().hB().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(ss, Ms, qs) {
            const Ps = this.kN().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const ss = Ys.l.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let Ps = Number.MAX_VALUE,
                as = -Number.MAX_VALUE;
              for (let bs = 0; bs < qs.length; bs++) {
                const gs = qs[bs];
                if (!gs) continue;
                const vs = gs.mw().boundingBox;
                for (let qs = 0; qs < vs.vectorsWorld.length; qs++) Ys.l.TransformCoordinatesToRef(vs.vectorsWorld[qs], Ms, ss), ss.x < this._orthoLeft && (this._orthoLeft = ss.x), ss.y < this._orthoBottom && (this._orthoBottom = ss.y), ss.x > this._orthoRight && (this._orthoRight = ss.x), ss.y > this._orthoTop && (this._orthoTop = ss.y), this.autoCalcShadowZBounds && (ss.z < Ps && (Ps = ss.z), ss.z > as && (as = ss.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = Ps, this._shadowMaxZ = as)
            }
            const as = this._orthoRight - this._orthoLeft,
              bs = this._orthoTop - this._orthoBottom,
              gs = void 0 !== this.shadowMinZ ? this.shadowMinZ : Ps?.minZ || 0,
              vs = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Ps?.maxZ || 1e4,
              Fs = this.kN().hB().wbs;
            Ys.c.OrthoOffCenterLHToRef(this._orthoLeft - as * this.shadowOrthoScale, this._orthoRight + as * this.shadowOrthoScale, this._orthoBottom - bs * this.shadowOrthoScale, this._orthoTop + bs * this.shadowOrthoScale, Fs ? vs : gs, Fs ? gs : vs, ss, this.kN().hB().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(ss, Ms) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Ms), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Ms), this)
          }
          transferToNodeMaterialEffect(ss, Ms) {
            return this.computeTransformedInformation() ? (ss.setFloat3(Ms, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (ss.setFloat3(Ms, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(ss) {
            const Ms = this._scene.hB();
            return !Ms.wbs && Ms.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(ss) {
            const Ms = this._scene.hB();
            return Ms.wbs && Ms.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(ss, Ms) {
            ss["DIRLIGHT" + Ms] = !0
          }
        }, (() => {
          const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(Bs[Symbol.metadata] ?? null) : void 0;
          Ms = [(0, as.M)()], qs = [(0, as.M)()], vs = [(0, as.M)()], Fs = [(0, as.M)()], zs = [(0, as.M)("orthoLeft")], Xs = [(0, as.M)("orthoRight")], ds = [(0, as.M)("orthoTop")], os = [(0, as.M)("orthoBottom")], (0, Ps.i)(ss, null, Ms, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: ss => "shadowFrustumSize" in ss,
              get: ss => ss.shadowFrustumSize
            },
            metadata: Ys
          }, null, Os), (0, Ps.i)(ss, null, qs, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "shadowOrthoScale" in ss,
              get: ss => ss.shadowOrthoScale
            },
            metadata: Ys
          }, null, Os), (0, Ps.i)(null, null, vs, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoUpdateExtends" in ss,
              get: ss => ss.autoUpdateExtends,
              set: (ss, Ms) => {
                ss.autoUpdateExtends = Ms
              }
            },
            metadata: Ys
          }, is, Ds), (0, Ps.i)(null, null, Fs, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoCalcShadowZBounds" in ss,
              get: ss => ss.autoCalcShadowZBounds,
              set: (ss, Ms) => {
                ss.autoCalcShadowZBounds = Ms
              }
            },
            metadata: Ys
          }, ts, Gs), (0, Ps.i)(null, null, zs, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoLeft" in ss,
              get: ss => ss._orthoLeft,
              set: (ss, Ms) => {
                ss._orthoLeft = Ms
              }
            },
            metadata: Ys
          }, Zs, Us), (0, Ps.i)(null, null, Xs, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoRight" in ss,
              get: ss => ss._orthoRight,
              set: (ss, Ms) => {
                ss._orthoRight = Ms
              }
            },
            metadata: Ys
          }, Qs, Ws), (0, Ps.i)(null, null, ds, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoTop" in ss,
              get: ss => ss._orthoTop,
              set: (ss, Ms) => {
                ss._orthoTop = Ms
              }
            },
            metadata: Ys
          }, Es, cs), (0, Ps.i)(null, null, os, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoBottom" in ss,
              get: ss => ss._orthoBottom,
              set: (ss, Ms) => {
                ss._orthoBottom = Ms
              }
            },
            metadata: Ys
          }, Ss, ps), Ys && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ys
          })
        })(), ss
      })(),
      Xs = !1;
    Xs || (Xs = !0, vs.c.AddNodeConstructor("Light_Type_1", ((ss, Ms) => () => new zs(ss, Ys.l.Zero(), Ms))), (0, Fs.e)("BABYLON.DirectionalLight", zs))
  },
  41815: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      f: () => Ys,
      h: () => bs,
      k: () => gs
    });
    var Ps = qs(40196);
    class as {
      constructor(ss, Ms, qs) {
        this.gradient = ss, this.color1 = Ms, this.color2 = qs
      }
      getColorToRef(ss) {
        this.color2 ? Ps.f.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.uL(this.color1)
      }
    }
    class Ys {
      constructor(ss, Ms) {
        this.gradient = ss, this.color = Ms
      }
    }
    class bs {
      constructor(ss, Ms, qs) {
        this.gradient = ss, this.factor1 = Ms, this.factor2 = qs
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class gs {
      static GetCurrentGradient(ss, Ms, qs) {
        if (Ms[0].gradient > ss) return void qs(Ms[0], Ms[0], 1);
        for (let as = 0; as < Ms.length - 1; as++) {
          const Ps = Ms[as],
            Ys = Ms[as + 1];
          if (ss >= Ps.gradient && ss <= Ys.gradient) {
            return void qs(Ps, Ys, (ss - Ps.gradient) / (Ys.gradient - Ps.gradient))
          }
        }
        const Ps = Ms.length - 1;
        qs(Ms[Ps], Ms[Ps], 1)
      }
    }
  },
  41820: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(40067),
      as = qs(40101),
      Ys = qs(41785);
    class bs {
      constructor() {
        this.direction1 = new Ps.l(0, 1, 0), this.direction2 = new Ps.l(0, 1, 0), this.minEmitBox = new Ps.l(-.5, -.5, -.5), this.maxEmitBox = new Ps.l(.5, .5, .5)
      }
      startDirectionFunction(ss, Ms, qs, Ys) {
        const bs = (0, as.RandomRange)(this.direction1.x, this.direction2.x),
          gs = (0, as.RandomRange)(this.direction1.y, this.direction2.y),
          vs = (0, as.RandomRange)(this.direction1.z, this.direction2.z);
        if (Ys) return Ms.x = bs, Ms.y = gs, void(Ms.z = vs);
        Ps.l.TransformNormalFromFloatsToRef(bs, gs, vs, ss, Ms)
      }
      startPositionFunction(ss, Ms, qs, Ys) {
        const bs = (0, as.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          gs = (0, as.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          vs = (0, as.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Ys) return Ms.x = bs, Ms.y = gs, void(Ms.z = vs);
        Ps.l.TransformCoordinatesFromFloatsToRef(bs, gs, vs, ss, Ms)
      }
      clone() {
        const ss = new bs;
        return Ys.d.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.mbs(), ss.direction2 = this.direction2.mbs(), ss.minEmitBox = this.minEmitBox.mbs(), ss.maxEmitBox = this.maxEmitBox.mbs(), ss
      }
      parse(ss) {
        Ps.l.FromArrayToRef(ss.direction1, 0, this.direction1), Ps.l.FromArrayToRef(ss.direction2, 0, this.direction2), Ps.l.FromArrayToRef(ss.minEmitBox, 0, this.minEmitBox), Ps.l.FromArrayToRef(ss.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41778: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      i: () => bs
    });
    var Ps = qs(40067),
      as = qs(40101),
      Ys = qs(41785);
    class bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ss, this.height = Ms, this.radiusRange = qs, this.directionRandomizer = as, this._tempVector = Ps.l.Zero()
      }
      startDirectionFunction(ss, Ms, qs, Ys, bs) {
        qs.position.subtractToRef(ss.getTranslation(), this._tempVector), this._tempVector.normalize(), Ps.l.TransformNormalToRef(this._tempVector, bs, this._tempVector);
        const gs = (0, as.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let vs = Math.atan2(this._tempVector.x, this._tempVector.z);
        vs += (0, as.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = gs, this._tempVector.x = Math.sin(vs), this._tempVector.z = Math.cos(vs), this._tempVector.normalize(), Ys ? Ms.uL(this._tempVector) : Ps.l.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ss, Ms)
      }
      startPositionFunction(ss, Ms, qs, Ys) {
        const bs = (0, as.RandomRange)(-this.height / 2, this.height / 2),
          gs = (0, as.RandomRange)(0, 2 * Math.PI),
          vs = (0, as.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          Fs = Math.sqrt(vs) * this.radius,
          zs = Fs * Math.cos(gs),
          Xs = Fs * Math.sin(gs);
        Ys ? Ms.BPs(zs, bs, Xs) : Ps.l.TransformCoordinatesFromFloatsToRef(zs, bs, Xs, ss, Ms)
      }
      clone() {
        const ss = new bs(this.radius, this.directionRandomizer);
        return Ys.d.DeepCopy(this, ss), ss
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
    class gs extends bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ps.l(0, 1, 0),
          Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ps.l(0, 1, 0);
        super(ss, Ms, qs), this.direction1 = as, this.direction2 = Ys
      }
      startDirectionFunction(ss, Ms, qs, Ys) {
        const bs = (0, as.RandomRange)(this.direction1.x, this.direction2.x),
          gs = (0, as.RandomRange)(this.direction1.y, this.direction2.y),
          vs = (0, as.RandomRange)(this.direction1.z, this.direction2.z);
        Ys ? Ms.BPs(bs, gs, vs) : Ps.l.TransformNormalFromFloatsToRef(bs, gs, vs, ss, Ms)
      }
      clone() {
        const ss = new gs(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Ys.d.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.mbs(), ss.direction2 = this.direction2.mbs(), ss
      }
      parse(ss) {
        super.parse(ss), Ps.l.FromArrayToRef(ss.direction1, 0, this.direction1), Ps.l.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
  },
  56493: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => uM
    });
    var Ps = qs(41815),
      as = qs(40093),
      Ys = qs(40067),
      bs = qs(43680),
      gs = qs(56501),
      vs = qs(40091),
      Fs = qs(43813),
      zs = qs(40196),
      Xs = qs(41820),
      ds = qs(41785),
      os = qs(40101);
    class Bs {
      constructor() {
        this.direction1 = new Ys.l(0, 1, 0), this.direction2 = new Ys.l(0, 1, 0)
      }
      startDirectionFunction(ss, Ms, qs, Ps) {
        const as = (0, os.RandomRange)(this.direction1.x, this.direction2.x),
          bs = (0, os.RandomRange)(this.direction1.y, this.direction2.y),
          gs = (0, os.RandomRange)(this.direction1.z, this.direction2.z);
        Ps ? Ms.BPs(as, bs, gs) : Ys.l.TransformNormalFromFloatsToRef(as, bs, gs, ss, Ms)
      }
      startPositionFunction(ss, Ms, qs, Ps) {
        Ps ? Ms.BPs(0, 0, 0) : Ys.l.TransformCoordinatesFromFloatsToRef(0, 0, 0, ss, Ms)
      }
      clone() {
        const ss = new Bs;
        return ds.d.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.mbs(), ss.direction2 = this.direction2.mbs(), ss
      }
      parse(ss) {
        Ys.l.FromArrayToRef(ss.direction1, 0, this.direction1), Ys.l.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    class Os {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ss, this.radiusRange = Ms, this.directionRandomizer = qs
      }
      startDirectionFunction(ss, Ms, qs, Ps) {
        const as = qs.position.subtract(ss.getTranslation()).normalize(),
          bs = (0, os.RandomRange)(0, this.directionRandomizer),
          gs = (0, os.RandomRange)(0, this.directionRandomizer),
          vs = (0, os.RandomRange)(0, this.directionRandomizer);
        as.x += bs, as.y += gs, as.z += vs, as.normalize(), Ps ? Ms.uL(as) : Ys.l.TransformNormalFromFloatsToRef(as.x, as.y, as.z, ss, Ms)
      }
      startPositionFunction(ss, Ms, qs, Ps) {
        const as = this.radius - (0, os.RandomRange)(0, this.radius * this.radiusRange),
          bs = (0, os.RandomRange)(0, 1),
          gs = (0, os.RandomRange)(0, 2 * Math.PI),
          vs = Math.acos(2 * bs - 1),
          Fs = as * Math.cos(gs) * Math.sin(vs),
          zs = as * Math.cos(vs),
          Xs = as * Math.sin(gs) * Math.sin(vs);
        Ps ? Ms.BPs(Fs, Math.abs(zs), Xs) : Ys.l.TransformCoordinatesFromFloatsToRef(Fs, Math.abs(zs), Xs, ss, Ms)
      }
      clone() {
        const ss = new Os(this.radius, this.directionRandomizer);
        return ds.d.DeepCopy(this, ss), ss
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
    class is {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ss, this.radiusRange = Ms, this.directionRandomizer = qs
      }
      startDirectionFunction(ss, Ms, qs, Ps) {
        const as = qs.position.subtract(ss.getTranslation()).normalize(),
          bs = (0, os.RandomRange)(0, this.directionRandomizer),
          gs = (0, os.RandomRange)(0, this.directionRandomizer),
          vs = (0, os.RandomRange)(0, this.directionRandomizer);
        as.x += bs, as.y += gs, as.z += vs, as.normalize(), Ps ? Ms.uL(as) : Ys.l.TransformNormalFromFloatsToRef(as.x, as.y, as.z, ss, Ms)
      }
      startPositionFunction(ss, Ms, qs, Ps) {
        const as = this.radius - (0, os.RandomRange)(0, this.radius * this.radiusRange),
          bs = (0, os.RandomRange)(0, 1),
          gs = (0, os.RandomRange)(0, 2 * Math.PI),
          vs = Math.acos(2 * bs - 1),
          Fs = as * Math.cos(gs) * Math.sin(vs),
          zs = as * Math.cos(vs),
          Xs = as * Math.sin(gs) * Math.sin(vs);
        Ps ? Ms.BPs(Fs, zs, Xs) : Ys.l.TransformCoordinatesFromFloatsToRef(Fs, zs, Xs, ss, Ms)
      }
      clone() {
        const ss = new is(this.radius, this.directionRandomizer);
        return ds.d.DeepCopy(this, ss), ss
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
    class Ds extends is {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ys.l(0, 1, 0),
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ys.l(0, 1, 0);
        super(ss), this.direction1 = Ms, this.direction2 = qs
      }
      startDirectionFunction(ss, Ms, qs, Ps) {
        const as = (0, os.RandomRange)(this.direction1.x, this.direction2.x),
          bs = (0, os.RandomRange)(this.direction1.y, this.direction2.y),
          gs = (0, os.RandomRange)(this.direction1.z, this.direction2.z);
        Ps ? Ms.BPs(as, bs, gs) : Ys.l.TransformNormalFromFloatsToRef(as, bs, gs, ss, Ms)
      }
      clone() {
        const ss = new Ds(this.radius, this.direction1, this.direction2);
        return ds.d.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.mbs(), ss.direction2 = this.direction2.mbs(), ss
      }
      parse(ss) {
        super.parse(ss), Ys.l.FromArrayToRef(ss.direction1, 0, this.direction1), Ys.l.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    var ts = qs(41778);
    class Gs {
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
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = qs, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Ms, this.radius = ss
      }
      startDirectionFunction(ss, Ms, qs, Ps) {
        const as = qs.position.subtract(ss.getTranslation()).normalize(),
          bs = (0, os.RandomRange)(0, this.directionRandomizer),
          gs = (0, os.RandomRange)(0, this.directionRandomizer),
          vs = (0, os.RandomRange)(0, this.directionRandomizer);
        as.x += bs, as.y += gs, as.z += vs, as.normalize(), Ps ? Ms.uL(as) : Ys.l.TransformNormalFromFloatsToRef(as.x, as.y, as.z, ss, Ms)
      }
      startPositionFunction(ss, Ms, qs, Ps) {
        const as = (0, os.RandomRange)(0, 2 * Math.PI);
        let bs;
        this.emitFromSpawnPointOnly ? bs = 1e-4 : (bs = (0, os.RandomRange)(0, this.heightRange), bs = 1 - bs * bs);
        let gs = this._radius - (0, os.RandomRange)(0, this._radius * this.radiusRange);
        gs *= bs;
        const vs = gs * Math.sin(as),
          Fs = gs * Math.cos(as),
          zs = bs * this._height;
        if (Ps) return Ms.x = vs, Ms.y = zs, void(Ms.z = Fs);
        Ys.l.TransformCoordinatesFromFloatsToRef(vs, zs, Fs, ss, Ms)
      }
      clone() {
        const ss = new Gs(this._radius, this._angle, this.directionRandomizer);
        return ds.d.DeepCopy(this, ss), ss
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
    class Zs extends Gs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ys.l(0, 1, 0),
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ys.l(0, 1, 0);
        super(ss, Ms), this.direction1 = qs, this.direction2 = Ps
      }
      startDirectionFunction(ss, Ms, qs, Ps) {
        const as = (0, os.RandomRange)(this.direction1.x, this.direction2.x),
          bs = (0, os.RandomRange)(this.direction1.y, this.direction2.y),
          gs = (0, os.RandomRange)(this.direction1.z, this.direction2.z);
        Ps ? Ms.BPs(as, bs, gs) : Ys.l.TransformNormalFromFloatsToRef(as, bs, gs, ss, Ms)
      }
      clone() {
        const ss = new Zs(this.radius, this.angle, this.direction1, this.direction2);
        return ds.d.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.mbs(), ss.direction2 = this.direction2.mbs(), ss
      }
      parse(ss) {
        super.parse(ss), Ys.l.FromArrayToRef(ss.direction1, 0, this.direction1), Ys.l.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    class Us {
      get mesh() {
        return this._mesh
      }
      set mesh(ss) {
        this._mesh !== ss && (this._mesh = ss, ss ? (this._indices = ss.Mgs(), this._positions = ss.getVerticesData(bs.g.PositionKind), this._normals = ss.getVerticesData(bs.g.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Ys.l.Zero(), this._mesh = null, this.direction1 = new Ys.l(0, 1, 0), this.direction2 = new Ys.l(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = ss
      }
      startDirectionFunction(ss, Ms, qs, Ps) {
        if (this.useMeshNormalsForDirection && this._normals) return void Ys.l.TransformNormalToRef(this._storedNormal, ss, Ms);
        const as = (0, os.RandomRange)(this.direction1.x, this.direction2.x),
          bs = (0, os.RandomRange)(this.direction1.y, this.direction2.y),
          gs = (0, os.RandomRange)(this.direction1.z, this.direction2.z);
        Ps ? Ms.BPs(as, bs, gs) : Ys.l.TransformNormalFromFloatsToRef(as, bs, gs, ss, Ms)
      }
      startPositionFunction(ss, Ms, qs, Ps) {
        if (!this._indices || !this._positions) return;
        const as = 3 * (Math.random() * (this._indices.length / 3) | 0),
          bs = Math.random(),
          gs = Math.random() * (1 - bs),
          vs = 1 - bs - gs,
          Fs = this._indices[as],
          zs = this._indices[as + 1],
          Xs = this._indices[as + 2],
          ds = Ys.i.uB[0],
          os = Ys.i.uB[1],
          Bs = Ys.i.uB[2],
          Os = Ys.i.uB[3];
        Ys.l.FromArrayToRef(this._positions, 3 * Fs, ds), Ys.l.FromArrayToRef(this._positions, 3 * zs, os), Ys.l.FromArrayToRef(this._positions, 3 * Xs, Bs), Os.x = bs * ds.x + gs * os.x + vs * Bs.x, Os.y = bs * ds.y + gs * os.y + vs * Bs.y, Os.z = bs * ds.z + gs * os.z + vs * Bs.z, Ps ? Ms.BPs(Os.x, Os.y, Os.z) : Ys.l.TransformCoordinatesFromFloatsToRef(Os.x, Os.y, Os.z, ss, Ms), this.useMeshNormalsForDirection && this._normals && (Ys.l.FromArrayToRef(this._normals, 3 * Fs, ds), Ys.l.FromArrayToRef(this._normals, 3 * zs, os), Ys.l.FromArrayToRef(this._normals, 3 * Xs, Bs), this._storedNormal.x = bs * ds.x + gs * os.x + vs * Bs.x, this._storedNormal.y = bs * ds.y + gs * os.y + vs * Bs.y, this._storedNormal.z = bs * ds.z + gs * os.z + vs * Bs.z)
      }
      clone() {
        const ss = new Us(this.mesh);
        return ds.d.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.mbs(), ss.direction2 = this.direction2.mbs(), ss.meshId = this.mesh?.id, ss.useMeshNormalsForDirection = this.useMeshNormalsForDirection, ss
      }
      parse(ss, Ms) {
        Ys.l.FromArrayToRef(ss.direction1, 0, this.direction1), Ys.l.FromArrayToRef(ss.direction2, 0, this.direction2), ss.meshId && Ms && (this.mesh = Ms.getLastMeshById(ss.meshId)), this.useMeshNormalsForDirection = ss.useMeshNormalsForDirection
      }
    }
    class Qs {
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
        const Ms = this._attractors.indexOf(ss); - 1 !== Ms && this._attractors.splice(Ms, 1)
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
        this._useLogarithmicDepth = ss && this.kN().hB().getCaps().fragmentDepthSupported
      }
      kN() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(ss) {
        switch (ss) {
          case Qs.BLENDMODE_MULTIPLYADD:
            return;
          case Qs.BLENDMODE_ADD:
            ss = 1;
            break;
          case Qs.BLENDMODE_ONEONE:
            ss = 6;
            break;
          case Qs.BLENDMODE_STANDARD:
            ss = 2;
            break;
          case Qs.BLENDMODE_MULTIPLY:
            ss = 4;
            break;
          case Qs.BLENDMODE_SUBTRACT:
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
      addEmitRateGradient(ss, Ms, qs) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, ss, Ms, qs), this
      }
      removeEmitRateGradient(ss) {
        return this._removeFactorGradient(this._emitRateGradients, ss), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Ys.l.Zero()
      }
      set direction1(ss) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = ss)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Ys.l.Zero()
      }
      set direction2(ss) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = ss)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Ys.l.Zero()
      }
      set minEmitBox(ss) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = ss)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Ys.l.Zero()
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
      _addFactorGradient(ss, Ms, qs, as) {
        const Ys = new Ps.h(Ms, qs, as);
        ss.push(Ys), ss.sort(((ss, Ms) => ss.gradient < Ms.gradient ? -1 : ss.gradient > Ms.gradient ? 1 : 0))
      }
      _removeFactorGradient(ss, Ms) {
        if (!ss) return;
        let qs = 0;
        for (const Ps of ss) {
          if (Ps.gradient === Ms) {
            ss.splice(qs, 1);
            break
          }
          qs++
        }
      }
      _removeGradientAndTexture(ss, Ms, qs) {
        if (!Ms) return this;
        let Ps = 0;
        for (const as of Ms) {
          if (as.gradient === ss) {
            Ms.splice(Ps, 1);
            break
          }
          Ps++
        }
        return qs && qs.dispose(), this
      }
      constructor(ss) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Ys.l.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Ys.l(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = Qs.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Ys.k(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Ys.l(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Ys.l.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new zs.f(1, 1, 1, 1), this.color2 = new zs.f(1, 1, 1, 1), this.colorDead = new zs.f(0, 0, 0, 1), this.textureMask = new zs.f(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new Fs.d, this.id = ss, this.name = ss
      }
      createPointEmitter(ss, Ms) {
        const qs = function(ss, Ms) {
          const qs = new Bs;
          return qs.direction1 = ss, qs.direction2 = Ms, qs
        }(ss, Ms);
        return this.particleEmitterType = qs, qs
      }
      createHemisphericEmitter() {
        const ss = function() {
          return new Os(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ss, ss
      }
      createSphereEmitter() {
        const ss = function() {
          return new is(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ss, ss
      }
      createDirectedSphereEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ys.l(0, 1, 0),
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ys.l(0, 1, 0);
          return new Ds(ss, Ms, qs)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ys.l(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ys.l(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createCylinderEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new ts.i(ss, Ms, qs, Ps)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = ss, ss
      }
      createDirectedCylinderEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ys.l(0, 1, 0),
            as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ys.l(0, 1, 0);
          return new ts.e(ss, Ms, qs, Ps, as)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ys.l(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ys.l(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createConeEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new Gs(ss, Ms)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = ss, ss
      }
      createDirectedConeEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ys.l(0, 1, 0),
            Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ys.l(0, 1, 0);
          return new Zs(ss, Ms, qs, Ps)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ys.l(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ys.l(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createBoxEmitter(ss, Ms, qs, Ps) {
        const as = new Xs.c;
        return this.particleEmitterType = as, this.direction1 = ss, this.direction2 = Ms, this.minEmitBox = qs, this.maxEmitBox = Ps, as
      }
      createMeshEmitter() {
        const ss = function() {
          return new Us(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = ss, ss
      }
    }
    Qs.BLENDMODE_ONEONE = 0, Qs.BLENDMODE_STANDARD = 1, Qs.BLENDMODE_ADD = 2, Qs.BLENDMODE_MULTIPLY = 3, Qs.BLENDMODE_MULTIPLYADD = 4, Qs.BLENDMODE_SUBTRACT = -1;
    class Ws {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new zs.f(0, 0, 0, 0), this.currentColor2 = new zs.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Ys.l.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class Es {
      constructor(ss) {
        this.particleSystem = ss, this.position = Ys.l.Zero(), this.direction = Ys.l.Zero(), this.color = new zs.f(0, 0, 0, 0), this.colorStep = new zs.f(0, 0, 0, 0), this.initialColor = new zs.f(0, 0, 0, 0), this.colorDead = new zs.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Ys.k(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new Ws, this.id = Es._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let ss = this.age,
          Ms = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Ms ? (Ms = 1, ss = this._properties.randomCellOffset) : ss += this._properties.randomCellOffset);
        const qs = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let Ps;
        Ps = this._properties.initialSpriteCellLoop ? (0, os.Clamp)(ss * Ms % this.lifeTime / this.lifeTime) : (0, os.Clamp)(ss * Ms / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + Ps * qs | 0
      }
      _inheritParticleInfoToSubEmitter(ss) {
        if (ss.particleSystem.emitter.position) {
          const Ms = ss.particleSystem.emitter;
          if (Ms.position.uL(this.position), ss.inheritDirection) {
            const ss = Ys.i.uB[0];
            this.direction.normalizeToRef(ss), Ms.setDirection(ss, 0, Math.PI / 2)
          }
        } else {
          ss.particleSystem.emitter.uL(this.position)
        }
        this.direction.scaleToRef(ss.inheritedVelocityAmount / 2, Ys.i.uB[0]), ss.particleSystem._inheritedVelocityOffset.uL(Ys.i.uB[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const ss of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(ss)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = Es._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(ss) {
        ss.position.uL(this.position), this._properties.initialDirection ? ss._properties.initialDirection ? ss._properties.initialDirection.uL(this._properties.initialDirection) : ss._properties.initialDirection = this._properties.initialDirection.clone() : ss._properties.initialDirection = null, ss.direction.uL(this.direction), this._properties.localPosition && (ss._properties.localPosition ? ss._properties.localPosition.uL(this._properties.localPosition) : ss._properties.localPosition = this._properties.localPosition.clone()), ss.color.uL(this.color), ss.colorStep.uL(this.colorStep), ss.initialColor.uL(this.initialColor), ss.colorDead.uL(this.colorDead), ss.lifeTime = this.lifeTime, ss.age = this.age, ss._properties.randomCellOffset = this._properties.randomCellOffset, ss.size = this.size, ss.scale.uL(this.scale), ss.angle = this.angle, ss.angularSpeed = this.angularSpeed, ss.particleSystem = this.particleSystem, ss.cellIndex = this.cellIndex, ss.id = this.id, ss._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (ss._properties.currentColorGradient = this._properties.currentColorGradient, ss._properties.currentColor1.uL(this._properties.currentColor1), ss._properties.currentColor2.uL(this._properties.currentColor2)), this._properties.currentSizeGradient && (ss._properties.currentSizeGradient = this._properties.currentSizeGradient, ss._properties.currentSize1 = this._properties.currentSize1, ss._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (ss._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, ss._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, ss._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (ss._properties.currentVelocityGradient = this._properties.currentVelocityGradient, ss._properties.currentVelocity1 = this._properties.currentVelocity1, ss._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, ss._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (ss._properties.currentDragGradient = this._properties.currentDragGradient, ss._properties.currentDrag1 = this._properties.currentDrag1, ss._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (ss._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, ss._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, ss._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (ss.remapData && this.remapData ? ss.remapData.uL(this.remapData) : ss.remapData = new Ys.o(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.uL(this._properties.randomNoiseCoordinates1), ss._properties.randomNoiseCoordinates2.uL(this._properties.randomNoiseCoordinates2)) : (ss._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), ss._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), ss.metadata = this.metadata
      }
    }
    Es._Count = 0;
    var cs = qs(44578);
    class Ss {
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
      constructor(ss, Ms, qs, Ps) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Ms, this.DX = ss, this._scene = qs, this._host = Ps, this._activeTargets = [], Ms._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            Fs: this._getCorrectLoopMode()
          }, this._animation.dataType === cs.e.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Ys.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const ss = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, ss)
        }
        if (this.DX instanceof Array) {
          let ss = 0;
          for (const Ms of this.DX) this._preparePath(Ms, ss), this._getOriginalValues(ss), ss++;
          this._targetIsArray = !0
        } else this._preparePath(this.DX), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const as = Ms.getEvents();
        if (as && as.length > 0)
          for (const Ys of as) this._events.push(Ys._clone());
        this._enableBlending = ss && ss.animationPropertiesOverride ? ss.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const qs = this._animation.targetPropertyPath;
        if (qs.length > 1) {
          let Ps = ss;
          for (let ss = 0; ss < qs.length - 1; ss++) {
            const Ms = qs[ss];
            if (Ps = Ps[Ms], void 0 === Ps) throw new Error(`Invalid property (${Ms}) in property path (${qs.join(".")})`)
          }
          this._targetPath = qs[qs.length - 1], this._activeTargets[Ms] = Ps
        } else this._targetPath = qs[0], this._activeTargets[Ms] = ss;
        if (void 0 === this._activeTargets[Ms][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${qs.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.DX instanceof Array) {
            let ss = 0;
            for (const Ms of this.DX) void 0 !== this._originalValue[ss] && this._setValue(Ms, this._activeTargets[ss], this._originalValue[ss], -1, ss), ss++
          } else void 0 !== this._originalValue[0] && this._setValue(this.DX, this._directTarget, this._originalValue[0], -1, 0);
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
      setValue(ss, Ms) {
        if (this._targetIsArray)
          for (let qs = 0; qs < this.DX.length; qs++) {
            const Ps = this.DX[qs];
            this._setValue(Ps, this._activeTargets[qs], ss, Ms, qs)
          } else this._setValue(this.DX, this._directTarget, ss, Ms, 0)
      }
      _getOriginalValues() {
        let ss, Ms = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const qs = this._activeTargets[Ms];
        if (cs.e.InheritOriginalValueFromActiveAnimations) {
          const ss = this._scene._activeAnimatables;
          for (let Ps = 0; Ps < ss.length; Ps++) {
            const as = ss[Ps]._runtimeAnimations;
            for (let ss = 0; ss < as.length; ss++) {
              const Ps = as[ss];
              if (Ps !== this && Ps._targetPath === this._targetPath)
                for (let ss = 0; ss < Ps._activeTargets.length; ss++)
                  if (Ps._activeTargets[ss] === qs && void 0 !== Ps._originalValue[ss]) return void(Ps._originalValue[ss] && Ps._originalValue[ss].clone ? this._originalValue[Ms] = Ps._originalValue[ss].clone() : this._originalValue[Ms] = Ps._originalValue[ss])
            }
          }
        }
        ss = qs.getLocalMatrix && "_matrix" === this._targetPath ? qs.getLocalMatrix() : qs[this._targetPath], ss && ss.clone ? this._originalValue[Ms] = ss.clone() : this._originalValue[Ms] = ss
      }
      _registerTargetForLateAnimationBinding(ss, Ms) {
        const qs = ss.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(qs), qs._lateAnimationHolders || (qs._lateAnimationHolders = {}), qs._lateAnimationHolders[ss.targetPath] || (qs._lateAnimationHolders[ss.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Ms
        }), ss.isAdditive ? (qs._lateAnimationHolders[ss.targetPath].additiveAnimations.push(ss), qs._lateAnimationHolders[ss.targetPath].totalAdditiveWeight += ss.weight) : (qs._lateAnimationHolders[ss.targetPath].animations.push(ss), qs._lateAnimationHolders[ss.targetPath].totalWeight += ss.weight)
      }
      _setValue(ss, Ms, qs, Ps, as) {
        const bs = this._scene._animationWrites,
          gs = this._scene._animationWriteCount++;
        let vs = bs[gs];
        if (vs || (vs = bs[gs] = {
            runtimeAnimation: this,
            target: ss,
            weight: Ps,
            additive: !1,
            blendingFactor: 1,
            EJ: !1
          }), vs.runtimeAnimation = this, vs.target = ss, vs.weight = Ps, vs.additive = this.isAdditive, vs.EJ = !1, this._currentActiveTarget = Ms, this._weight = Ps, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const ss = Ms[this._targetPath];
            ss.clone ? this._originalBlendValue = ss.clone() : this._originalBlendValue = ss
          }
          this._originalBlendValue.m ? cs.e.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Ys.c.DecomposeLerpToRef(this._originalBlendValue, qs, this._blendingFactor, this._currentValue) : this._currentValue = Ys.c.DecomposeLerp(this._originalBlendValue, qs, this._blendingFactor) : this._currentValue ? Ys.c.LerpToRef(this._originalBlendValue, qs, this._blendingFactor, this._currentValue) : this._currentValue = Ys.c.Lerp(this._originalBlendValue, qs, this._blendingFactor) : this._currentValue = cs.e._UniversalLerp(this._originalBlendValue, qs, this._blendingFactor);
          const Ps = ss && ss.animationPropertiesOverride ? ss.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          vs.blendingFactor = this._blendingFactor, this._blendingFactor += Ps
        } else vs.blendingFactor = 1, this._currentValue ? this._currentValue.uL ? this._currentValue.uL(qs) : this._currentValue = qs : this._currentValue = qs?.clone ? qs.clone() : qs; - 1 !== Ps ? this._registerTargetForLateAnimationBinding(this, this._originalValue[as]) : this._animationState.Fs === cs.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[as], Ms[this._targetPath]) : Ms[this._targetPath] = this._originalValue[as] + this._currentValue : Ms[this._targetPath] = this._currentValue, ss.dYs && ss.dYs(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.DX && this.DX.animationPropertiesOverride) {
          return "MorphTarget" === this.DX.getClassName?.() && null == this.DX._animationPropertiesOverride ? this._animation.Fs : this.DX.animationPropertiesOverride.Fs
        }
        return this._animation.Fs
      }
      goToFrame(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const qs = this._animation.getKeys();
        ss < qs[0].frame ? ss = qs[0].frame : ss > qs[qs.length - 1].frame && (ss = qs[qs.length - 1].frame);
        const Ps = this._events;
        if (Ps.length)
          for (let Ys = 0; Ys < Ps.length; Ys++) Ps[Ys].onlyOnce || (Ps[Ys].isDone = Ps[Ys].frame < ss);
        this._currentFrame = ss;
        const as = this._animation._interpolate(ss, this._animationState);
        this.setValue(as, Ms)
      }
      _prepareForSpeedRatioChange(ss) {
        const Ms = this._previousElapsedTime * (this._animation.framePerSecond * ss) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Ms
      }
      animate(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const bs = this._animation,
          gs = bs.targetPropertyPath;
        if (!gs || gs.length < 1) return this._stopped = !0, !1;
        let vs, Fs = !0;
        const zs = this._events;
        let Xs;
        if (this._coreRuntimeAnimation) Xs = qs - Ms, vs = this._coreRuntimeAnimation.currentFrame, this._currentFrame = vs, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Ys;
          (Ms < this._minFrame || Ms > this._maxFrame) && (Ms = this._minFrame), (qs < this._minFrame || qs > this._maxFrame) && (qs = this._maxFrame), Xs = qs - Ms;
          let gs = ss * (bs.framePerSecond * as) / 1e3 + this._absoluteFrameOffset,
            ds = 0,
            os = !1;
          const Bs = Ps && this._animationState.Fs === cs.e.ANIMATIONLOOPMODE_YOYO;
          if (Bs) {
            const ss = (gs - Ms) / Xs,
              qs = Math.sin(ss * Math.PI);
            gs = Math.abs(qs) * Xs + Ms;
            const Ps = qs >= 0 ? 1 : -1;
            this._yoyoDirection !== Ps && (os = !0), this._yoyoDirection = Ps
          }
          if (this._previousElapsedTime = ss, this._previousAbsoluteFrame = gs, !Ps && qs >= Ms && (gs >= Xs && as > 0 || gs <= 0 && as < 0)) Fs = !1, ds = bs.evaluate(qs);
          else if (!Ps && Ms >= qs && (gs <= Xs && as < 0 || gs >= 0 && as > 0)) Fs = !1, ds = bs.evaluate(Ms);
          else if (this._animationState.Fs !== cs.e.ANIMATIONLOOPMODE_CYCLE) {
            const ss = qs.toString() + Ms.toString();
            if (!this._offsetsCache[ss]) {
              this._animationState.repeatCount = 0, this._animationState.Fs = cs.e.ANIMATIONLOOPMODE_CYCLE;
              const Ps = bs._interpolate(Ms, this._animationState),
                as = bs._interpolate(qs, this._animationState);
              switch (this._animationState.Fs = this._getCorrectLoopMode(), bs.dataType) {
                case cs.e.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[ss] = as - Ps;
                  break;
                case cs.e.ANIMATIONTYPE_QUATERNION:
                case cs.e.ANIMATIONTYPE_VECTOR3:
                case cs.e.ANIMATIONTYPE_VECTOR2:
                case cs.e.ANIMATIONTYPE_SIZE:
                case cs.e.ANIMATIONTYPE_COLOR3:
                case cs.e.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[ss] = as.subtract(Ps)
              }
              this._highLimitsCache[ss] = as
            }
            ds = this._highLimitsCache[ss], Ys = this._offsetsCache[ss]
          }
          if (void 0 === Ys) switch (bs.dataType) {
            case cs.e.ANIMATIONTYPE_FLOAT:
              Ys = 0;
              break;
            case cs.e.ANIMATIONTYPE_QUATERNION:
              Ys = cs.t;
              break;
            case cs.e.ANIMATIONTYPE_VECTOR3:
              Ys = cs.A;
              break;
            case cs.e.ANIMATIONTYPE_VECTOR2:
              Ys = cs.w;
              break;
            case cs.e.ANIMATIONTYPE_SIZE:
              Ys = cs.v;
              break;
            case cs.e.ANIMATIONTYPE_COLOR3:
              Ys = cs.l;
              break;
            case cs.e.ANIMATIONTYPE_COLOR4:
              Ys = cs.p
          }
          const Os = this._host ? this._host.syncRoot : null;
          let is, Ds = this._playbackFrames,
            ts = !1;
          if (Os) {
            const ss = Os.toFrame - Os.fromFrame,
              qs = Os.masterFrame,
              Ps = (qs - Os.fromFrame) / ss;
            vs = Ms + Xs * Ps;
            const as = Os.getAnimations()[0];
            if (as && 0 !== ss) {
              const ss = Xs * Ps,
                Ms = as._playbackTo - as._playbackFrom;
              if (0 !== Ms && as._playbackFrom <= Os.fromFrame && as._playbackTo >= Os.toFrame) {
                Ds = Xs * Math.round((as._playbackFrames - (as._currentFrame - as._playbackFrom)) / Ms) + ss
              } else ts = (qs - this._playbackSyncMasterFrame) * (as._playbackFrames - this._playbackSyncMasterPlayed) < 0, Ds = ss;
              ts = ts || as._playbackJumped, this._playbackSyncMasterPlayed = as._playbackFrames, this._playbackSyncMasterFrame = qs
            }
          } else vs = gs > 0 && Ms > qs || gs < 0 && Ms < qs ? Fs && 0 !== Xs ? qs + gs % Xs : Ms : Fs && 0 !== Xs ? Ms + gs % Xs : qs;
          if (!Bs && (as > 0 && this.currentFrame > vs || as < 0 && this.currentFrame < vs) || Bs && os) {
            this._onLoop();
            for (let ss = 0; ss < zs.length; ss++) zs[ss].onlyOnce || (zs[ss].isDone = !1);
            this._animationState.key = as > 0 ? 0 : bs.getKeys().length - 1
          }
          if (this._currentFrame = vs, this._animationState.repeatCount = 0 === Xs ? 0 : gs / Xs | 0, this._animationState.highLimitValue = ds, this._animationState.offsetValue = Ys, this._playbackFrom = Ms, this._playbackTo = qs, this._playbackJumped = ts, this._playbackSyncRoot = Os, Os) is = Ds;
          else if (Fs) is = Bs ? vs === Ms && gs === qs ? Xs : vs - Ms : gs;
          else {
            const ss = 0 !== Xs ? Math.floor(this._playbackFrames / Xs) : 0;
            is = (vs === qs ? ss + 1 : ss) * Xs
          }
          this._playbackFrames = is, this._playbackProgress = this._animationState.Fs === cs.e.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Xs : is
        }
        const ds = bs._interpolate(vs, this._animationState);
        if (this.setValue(ds, Ys), zs.length)
          for (let os = 0; os < zs.length; os++)
            if (Xs >= 0 && vs >= zs[os].frame && zs[os].frame >= Ms || Xs < 0 && vs <= zs[os].frame && zs[os].frame <= Ms) {
              const ss = zs[os];
              ss.isDone || (ss.onlyOnce && (zs.splice(os, 1), os--), ss.isDone = !0, ss.action(vs))
            } return Fs || (this._stopped = !0), Fs
      }
    }
    var ps = qs(43434);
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
        for (let Ms = 0; Ms < this._runtimeAnimations.length; Ms++) {
          this._runtimeAnimations[Ms]._prepareForSpeedRatioChange(ss)
        }
        this._speedRatio = ss, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          gs = arguments.length > 6 ? arguments[6] : void 0,
          vs = arguments.length > 7 ? arguments[7] : void 0,
          Fs = arguments.length > 8 ? arguments[8] : void 0,
          zs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Xs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Ms, this.fromFrame = qs, this.toFrame = Ps, this.loopAnimation = Ys, this.onAnimationEnd = gs, this.onAnimationLoop = Fs, this.isAdditive = zs, this.playOrder = Xs, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.JX = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new as.d, this.onAnimationLoopObservable = new as.d, this._scene = ss, vs && this.appendAnimations(Ms, vs), this._speedRatio = bs, ss._activeAnimatables.push(this)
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
      appendAnimations(ss, Ms) {
        for (let qs = 0; qs < Ms.length; qs++) {
          const Ps = Ms[qs],
            as = new Ss(ss, Ps, this._scene, this);
          as._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(as)
        }
      }
      getAnimationByTargetProperty(ss) {
        const Ms = this._runtimeAnimations;
        for (let qs = 0; qs < Ms.length; qs++)
          if (Ms[qs].animation.targetProperty === ss) return Ms[qs].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(ss) {
        const Ms = this._runtimeAnimations;
        for (let qs = 0; qs < Ms.length; qs++)
          if (Ms[qs].animation.targetProperty === ss) return Ms[qs];
        return null
      }
      reset() {
        const ss = this._runtimeAnimations;
        for (let Ms = 0; Ms < ss.length; Ms++) ss[Ms].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(ss) {
        const Ms = this._runtimeAnimations;
        for (let qs = 0; qs < Ms.length; qs++) Ms[qs].animation.enableBlending = !0, Ms[qs].animation.blendingSpeed = ss
      }
      disableBlending() {
        const ss = this._runtimeAnimations;
        for (let Ms = 0; Ms < ss.length; Ms++) ss[Ms].animation.enableBlending = !1
      }
      goToFrame(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = this._runtimeAnimations;
        if (qs[0]) {
          const Ms = qs[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? qs[0].currentFrame;
          const Ps = 0 === this.speedRatio ? 0 : (ss - this._frameToSyncFromJump) / Ms * 1e3 / this.speedRatio;
          this._manualJumpDelay = -Ps
        }
        for (let Ps = 0; Ps < qs.length; Ps++) qs[Ps].goToFrame(ss, Ms ? this._weight : -1);
        this._goToFrame = ss
      }
      get paused() {
        return this.JX
      }
      pause() {
        this.JX || (this.JX = !0)
      }
      restart() {
        this.JX = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (ss || Ms) {
          const as = this._scene._activeAnimatables.indexOf(this);
          if (as > -1) {
            const Ys = this._runtimeAnimations;
            for (let qs = Ys.length - 1; qs >= 0; qs--) {
              const Ps = Ys[qs];
              ss && Ps.animation.name != ss || (Ms && !Ms(Ps.target) || (Ps.dispose(), Ys.splice(qs, 1)))
            }
            0 == Ys.length && (qs || this._scene._activeAnimatables.splice(as, 1), Ps || this._raiseOnAnimationEnd())
          }
        } else {
          const ss = this._scene._activeAnimatables.indexOf(this);
          if (ss > -1) {
            qs || this._scene._activeAnimatables.splice(ss, 1);
            const Ms = this._runtimeAnimations;
            for (let ss = 0; ss < Ms.length; ss++) Ms[ss].dispose();
            this._runtimeAnimations.length = 0, Ps || this._raiseOnAnimationEnd()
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
        if (this.JX) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = ss), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = ss, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += ss - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Hs.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Ms = !1;
        const qs = this._runtimeAnimations;
        let Ps;
        for (Ps = 0; Ps < qs.length; Ps++) {
          const as = qs[Ps].animate(ss - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Ms = Ms || as
        }
        if (this.animationStarted = Ms, !Ms) {
          if (this.disposeOnEnd)
            for (Ps = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(Ps, 1), Ps = 0; Ps < qs.length; Ps++) qs[Ps].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Ms
      }
    }

    function Ks(ss) {
      if (0 === ss.totalWeight && 0 === ss.totalAdditiveWeight) return ss.originalValue;
      let Ms = 1;
      const qs = Ys.i.uB[0],
        Ps = Ys.i.uB[1],
        as = Ys.i.Quaternion[0];
      let bs = 0;
      const gs = ss.animations[0],
        vs = ss.originalValue;
      let Fs, zs = !1;
      if (ss.totalWeight < 1) Fs = 1 - ss.totalWeight, vs.decompose(Ps, as, qs);
      else {
        if (bs = 1, Ms = ss.totalWeight, Fs = gs.weight / Ms, 1 == Fs) {
          if (!ss.totalAdditiveWeight) return gs.currentValue;
          zs = !0
        }
        gs.currentValue.decompose(Ps, as, qs)
      }
      if (!zs) {
        Ps.scaleInPlace(Fs), qs.scaleInPlace(Fs), as.scaleInPlace(Fs);
        for (let gs = bs; gs < ss.animations.length; gs++) {
          const bs = ss.animations[gs];
          if (0 === bs.weight) continue;
          Fs = bs.weight / Ms;
          const vs = Ys.i.uB[2],
            zs = Ys.i.uB[3],
            Xs = Ys.i.Quaternion[1];
          bs.currentValue.decompose(zs, Xs, vs), zs.scaleAndAddToRef(Fs, Ps), Xs.scaleAndAddToRef(Ys.f.Dot(as, Xs) > 0 ? Fs : -Fs, as), vs.scaleAndAddToRef(Fs, qs)
        }
        as.normalize()
      }
      for (let ds = 0; ds < ss.additiveAnimations.length; ds++) {
        const Ms = ss.additiveAnimations[ds];
        if (0 === Ms.weight) continue;
        const bs = Ys.i.uB[2],
          gs = Ys.i.uB[3],
          vs = Ys.i.Quaternion[1];
        Ms.currentValue.decompose(gs, vs, bs), gs.multiplyToRef(Ps, gs), Ys.l.LerpToRef(Ps, gs, Ms.weight, Ps), as.multiplyToRef(vs, vs), Ys.f.SlerpToRef(as, vs, Ms.weight, as), bs.scaleAndAddToRef(Ms.weight, qs)
      }
      const Xs = gs ? gs._animationState.workValue : Ys.i.Matrix[0].clone();
      return Ys.c.ComposeToRef(Ps, as, qs, Xs), Xs
    }

    function ns(ss, Ms) {
      if (0 === ss.totalWeight && 0 === ss.totalAdditiveWeight) return Ms;
      const qs = ss.animations[0],
        Ps = ss.originalValue;
      let as = Ms;
      if (0 === ss.totalWeight && ss.totalAdditiveWeight > 0) as.uL(Ps);
      else if (1 === ss.animations.length) {
        if (Ys.f.SlerpToRef(Ps, qs.currentValue, Math.min(1, ss.totalWeight), as), 0 === ss.totalAdditiveWeight) return as
      } else if (ss.animations.length > 1) {
        let qs, bs, gs = 1;
        if (ss.totalWeight < 1) {
          const Ms = 1 - ss.totalWeight;
          qs = [], bs = [], qs.push(Ps), bs.push(Ms)
        } else {
          if (2 === ss.animations.length && (Ys.f.SlerpToRef(ss.animations[0].currentValue, ss.animations[1].currentValue, ss.animations[1].weight / ss.totalWeight, Ms), 0 === ss.totalAdditiveWeight)) return Ms;
          qs = [], bs = [], gs = ss.totalWeight
        }
        for (let Ms = 0; Ms < ss.animations.length; Ms++) {
          const Ps = ss.animations[Ms];
          qs.push(Ps.currentValue), bs.push(Ps.weight / gs)
        }
        let vs = 0;
        for (let ss = 0; ss < qs.length;) ss ? (vs += bs[ss], Ys.f.SlerpToRef(as, qs[ss], bs[ss] / vs, as), ss++) : (Ys.f.SlerpToRef(qs[ss], qs[ss + 1], bs[ss + 1] / (bs[ss] + bs[ss + 1]), Ms), as = Ms, vs = bs[ss] + bs[ss + 1], ss += 2)
      }
      for (let bs = 0; bs < ss.additiveAnimations.length; bs++) {
        const Ms = ss.additiveAnimations[bs];
        0 !== Ms.weight && (as.multiplyToRef(Ms.currentValue, Ys.i.Quaternion[0]), Ys.f.SlerpToRef(as, Ys.i.Quaternion[0], Ms.weight, as))
      }
      return as
    }

    function Is(ss, Ms) {
      Ms && (Ms.prototype.copyAnimationRange = function(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new cs.e(this.name, "_matrix", ss.animations[0].framePerSecond, cs.e.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Ys = ss.animations[0].getRange(Ms);
        if (!Ys) return !1;
        const bs = Ys.from,
          gs = Ys.to,
          vs = ss.animations[0].getKeys(),
          Fs = ss.length,
          zs = ss.getParent(),
          Xs = this.getParent(),
          ds = Ps && zs && Fs && this.length && Fs !== this.length,
          os = ds && Xs && zs ? Xs.length / zs.length : 1,
          Bs = Ps && !Xs && as && (1 !== as.x || 1 !== as.y || 1 !== as.z),
          Os = this.animations[0].getKeys();
        let is, Ds, ts;
        for (let Gs = 0, Zs = vs.length; Gs < Zs; Gs++) is = vs[Gs], is.frame >= bs && is.frame <= gs && (Ps ? (ts = is.value.clone(), ds ? (Ds = ts.getTranslation(), ts.setTranslation(Ds.scaleInPlace(os))) : Bs && as ? (Ds = ts.getTranslation(), ts.setTranslation(Ds.multiplyInPlace(as))) : ts = is.value) : ts = is.value, Os.push({
          frame: is.frame + qs,
          value: ts
        }));
        return this.animations[0].createRange(Ms, bs + qs, gs + qs), !0
      }), ss && (ss.prototype._animate = function(ss) {
        const Ms = this._animationWrites,
          qs = this._animationWriteCount;
        let Ps = 0;
        for (let Ys = this._animationStepWriteCount; Ys < qs; Ys++) {
          const ss = Ms[Ys];
          ss.EJ && -1 === ss.weight || (ss.EJ = !0, Ms[Ys] = Ms[Ps], Ms[Ps] = ss, Ps++)
        }
        for (let Ys = Ps; Ys < qs; Ys++) {
          const ss = Ms[Ys];
          ss.runtimeAnimation = null, ss.target = null
        }
        if (this._animationWriteCount = Ps, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const as = ps.b.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = as
        }
        this.deltaTime = void 0 !== ss ? ss : this.useConstantAnimationDeltaTime ? 16 : (as - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = as;
        const bs = this._activeAnimatables;
        if (0 === bs.length) return;
        this._animationTime += this.deltaTime;
        const gs = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Ys = 0; Ys < bs.length; Ys++) {
          const ss = bs[Ys];
          !ss._animate(gs) && ss.disposeOnEnd && Ys--
        }! function(ss) {
          if (ss._registeredForLateAnimationBindings.length) {
            for (let Ms = 0; Ms < ss._registeredForLateAnimationBindings.length; Ms++) {
              const qs = ss._registeredForLateAnimationBindings.data[Ms];
              for (const ss in qs._lateAnimationHolders) {
                const Ms = qs._lateAnimationHolders[ss],
                  Ps = Ms.animations[0],
                  as = Ms.originalValue;
                if (void 0 === as || null === as) continue;
                const bs = cs.e.AllowMatrixDecomposeForInterpolation && as.m;
                let gs = qs[ss];
                if (bs) gs = Ks(Ms);
                else if (void 0 !== as.w) gs = ns(Ms, gs || Ys.f.Identity());
                else {
                  let ss = 0,
                    qs = 1;
                  const Ys = Ps && Ps._animationState.Fs === cs.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Ms.totalWeight < 1) gs = Ys ? as.clone ? as.clone() : as : Ps && as.scale ? as.scale(1 - Ms.totalWeight) : Ps ? as * (1 - Ms.totalWeight) : as.clone ? as.clone() : as;
                  else if (Ps) {
                    qs = Ms.totalWeight;
                    const bs = Ps.weight / qs;
                    gs = 1 !== bs ? Ps.currentValue.scale ? Ps.currentValue.scale(bs) : Ps.currentValue * bs : (Ms.animations.length > 1 || Ms.additiveAnimations.length > 0) && Ps.currentValue.clone ? Ps.currentValue.clone() : Ps.currentValue, Ys && (gs.addToRef ? gs.addToRef(as, gs) : gs += as), ss = 1
                  }
                  for (let Ps = ss; Ps < Ms.animations.length; Ps++) {
                    const ss = Ms.animations[Ps],
                      as = ss.weight / qs;
                    as && (ss.currentValue.scaleAndAddToRef ? ss.currentValue.scaleAndAddToRef(as, gs) : gs += ss.currentValue * as)
                  }
                  for (let Ps = 0; Ps < Ms.additiveAnimations.length; Ps++) {
                    const ss = Ms.additiveAnimations[Ps],
                      qs = ss.weight;
                    qs && (ss.currentValue.scaleAndAddToRef ? ss.currentValue.scaleAndAddToRef(qs, gs) : gs += ss.currentValue * qs)
                  }
                }
                qs[ss] = gs
              }
              qs._lateAnimationHolders = {}
            }
            ss._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, ss.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((ss, Ms) => ss.playOrder - Ms.playOrder))
      }, ss.prototype.beginWeightedAnimation = function(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          as = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          bs = arguments.length > 6 ? arguments[6] : void 0,
          gs = arguments.length > 7 ? arguments[7] : void 0,
          vs = arguments.length > 8 ? arguments[8] : void 0,
          Fs = arguments.length > 9 ? arguments[9] : void 0,
          zs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Xs = this.beginAnimation(ss, Ms, qs, as, Ys, bs, gs, !1, vs, Fs, zs);
        return Xs.weight = Ps, Xs
      }, ss.prototype.beginAnimation = function(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Ys = arguments.length > 5 ? arguments[5] : void 0,
          bs = arguments.length > 6 ? arguments[6] : void 0,
          gs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          vs = arguments.length > 8 ? arguments[8] : void 0,
          Fs = arguments.length > 9 ? arguments[9] : void 0,
          zs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (as < 0) {
          const ss = Ms;
          Ms = qs, qs = ss, as = -as
        }
        Ms > qs && (as = -as), gs && this.stopAnimation(ss, void 0, vs), bs || (bs = new Hs(this, ss, Ms, qs, Ps, as, Ys, void 0, Fs, zs));
        const Xs = !vs || vs(ss);
        if (ss.animations && Xs && bs.appendAnimations(ss, ss.animations), ss.getAnimatables) {
          const zs = ss.getAnimatables();
          for (let ss = 0; ss < zs.length; ss++) this.beginAnimation(zs[ss], Ms, qs, Ps, as, Ys, bs, gs, vs, Fs)
        }
        return bs.reset(), bs
      }, ss.prototype.beginHierarchyAnimation = function(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          bs = arguments.length > 6 ? arguments[6] : void 0,
          gs = arguments.length > 7 ? arguments[7] : void 0,
          vs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Fs = arguments.length > 9 ? arguments[9] : void 0,
          zs = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Xs = ss.getDescendants(Ms),
          ds = [];
        ds.push(this.beginAnimation(ss, qs, Ps, as, Ys, bs, gs, vs, Fs, void 0, zs));
        for (const os of Xs) ds.push(this.beginAnimation(os, qs, Ps, as, Ys, bs, gs, vs, Fs, void 0, zs));
        return ds
      }, ss.prototype.beginDirectAnimation = function(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Ys < 0) {
          const ss = qs;
          qs = Ps, Ps = ss, Ys = -Ys
        }
        qs > Ps && (Ys = -Ys);
        return new Hs(this, ss, qs, Ps, as, Ys, arguments.length > 6 ? arguments[6] : void 0, Ms, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, ss.prototype.beginDirectHierarchyAnimation = function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        let Fs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const zs = ss.getDescendants(Ms),
          Xs = [];
        Xs.push(this.beginDirectAnimation(ss, qs, Ps, as, Ys, bs, gs, vs, Fs));
        for (const ds of zs) Xs.push(this.beginDirectAnimation(ds, qs, Ps, as, Ys, bs, gs, vs, Fs));
        return Xs
      }, ss.prototype.getAnimatableByTarget = function(ss) {
        for (let Ms = 0; Ms < this._activeAnimatables.length; Ms++)
          if (this._activeAnimatables[Ms].target === ss) return this._activeAnimatables[Ms];
        return null
      }, ss.prototype.getAllAnimatablesByTarget = function(ss) {
        const Ms = [];
        for (let qs = 0; qs < this._activeAnimatables.length; qs++) this._activeAnimatables[qs].target === ss && Ms.push(this._activeAnimatables[qs]);
        return Ms
      }, ss.prototype.stopAnimation = function(ss, Ms, qs) {
        const Ps = this.getAllAnimatablesByTarget(ss);
        for (const as of Ps) as.stop(Ms, qs)
      }, ss.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let ss = 0; ss < this._activeAnimatables.length; ss++) this._activeAnimatables[ss].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const ss of this.animationGroups) ss.stop()
      })
    }
    Hs.ProcessPausedAnimatables = !1;
    var ks, xs = qs(40078),
      Ls = qs(43753),
      Ts = qs(43408);
    class ls extends Ls.c {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(ss) {
        (ss.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.uL(ss), this._markAsDirtyAndDecompose())
      }
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          gs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(ss, Ms.kN(), !1), this.name = ss, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Ms, this._localMatrix = Ps?.clone() ?? Ys.c.Identity(), this._restMatrix = as ?? this._localMatrix.clone(), this._bindMatrix = bs ?? this._localMatrix.clone(), this._index = gs, this._absoluteMatrix = new Ys.c, this._absoluteBindMatrix = new Ys.c, this._absoluteInverseBindMatrix = new Ys.c, this._finalMatrix = new Ys.c, Ms.bones.push(this), this.setParent(qs, !1), this._updateAbsoluteBindMatrices()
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
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== ss) {
          if (this.parent) {
            const ss = this.parent.children.indexOf(this); - 1 !== ss && this.parent.children.splice(ss, 1)
          }
          this._parentNode = ss, this.parent && this.parent.children.push(this), Ms && this._updateAbsoluteBindMatrices(), this.dYs()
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
        this._restMatrix.uL(ss)
      }
      setRestPose(ss) {
        this.setRestMatrix(ss)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(ss) {
        this.jqs(ss)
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
          const ss = Ys.i.uB[0],
            Ms = Ys.i.Quaternion[0],
            qs = Ys.i.uB[1];
          this.getRestMatrix().decompose(ss, Ms, qs), this._linkedTransformNode.position.uL(qs), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Ys.f.Identity(), this._linkedTransformNode.rotationQuaternion.uL(Ms), this._linkedTransformNode.oX.uL(ss)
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
        return this._decompose(), this.tas
      }
      set position(ss) {
        this._decompose(), this.tas.uL(ss), this._markAsDirtyAndCompose()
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
      get oX() {
        return this.getScale()
      }
      set oX(ss) {
        this.setScale(ss)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Ys.l.Zero(), this._localRotation = Ys.f.Zero(), this.tas = Ys.l.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.tas))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Ys.c.ComposeToRef(this._localScaling, this._localRotation, this.tas, this._localMatrix)) : this._needToCompose = !1)
      }
      jqs(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.uL(ss), Ms && this._updateAbsoluteBindMatrices(), qs ? this._matrix = ss : this.dYs()
      }
      _updateAbsoluteBindMatrices(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (ss || (ss = this._bindMatrix), this.parent ? ss.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.uL(ss), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Ms)
          for (let qs = 0; qs < this.children.length; qs++) this.children[qs]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      dYs() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.dYs(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.dYs(), this._needToDecompose = !0
      }
      _updatePosition(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const as = this.getLocalMatrix();
        if (0 == Ms) Ps ? (as.addAtIndex(12, ss.x), as.addAtIndex(13, ss.y), as.addAtIndex(14, ss.z)) : as.setTranslationFromFloats(ss.x, ss.y, ss.z);
        else {
          const Ms = ls._TmpMats[0],
            bs = ls._TmpVecs[0];
          this.parent ? (Ms.uL(this.parent.getAbsoluteMatrix()), qs && Ms.multiplyToRef(qs.getWorldMatrix(), Ms)) : Ys.c.IdentityToRef(Ms), Ps && Ms.setTranslationFromFloats(0, 0, 0), Ms.invert(), Ys.l.TransformCoordinatesToRef(ss, Ms, bs), Ps ? (as.addAtIndex(12, bs.x), as.addAtIndex(13, bs.y), as.addAtIndex(14, bs.z)) : as.setTranslationFromFloats(bs.x, bs.y, bs.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ss, Ms, qs, !0)
      }
      setPosition(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ss, Ms, qs, !1)
      }
      setAbsolutePosition(ss, Ms) {
        this.setPosition(ss, 1, Ms)
      }
      scale(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const as = this.getLocalMatrix(),
          bs = ls._TmpMats[0];
        Ys.c.ScalingToRef(ss, Ms, qs, bs), bs.multiplyToRef(as, as), bs.invert();
        for (const Ys of this.children) {
          const Ps = Ys.getLocalMatrix();
          Ps.multiplyToRef(bs, Ps), Ps.multiplyAtIndex(12, ss), Ps.multiplyAtIndex(13, Ms), Ps.multiplyAtIndex(14, qs), Ys._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), Ps)
          for (const Ys of this.children) Ys.scale(ss, Ms, qs, Ps)
      }
      setScale(ss) {
        this._decompose(), this._localScaling.uL(ss), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(ss) {
        this._decompose(), ss.uL(this._localScaling)
      }
      setYawPitchRoll(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          as = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === Ps) {
          const bs = ls._TmpQuat;
          return Ys.f.RotationYawPitchRollToRef(ss, Ms, qs, bs), void this.setRotationQuaternion(bs, Ps, as)
        }
        const bs = ls._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(bs, as)) return;
        const gs = ls._TmpMats[1];
        Ys.c.RotationYawPitchRollToRef(ss, Ms, qs, gs), bs.multiplyToRef(gs, gs), this._rotateWithMatrix(gs, Ps, as)
      }
      rotate(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        const as = ls._TmpMats[0];
        as.setTranslationFromFloats(0, 0, 0), Ys.c.RotationAxisToRef(ss, Ms, as), this._rotateWithMatrix(as, qs, Ps)
      }
      setAxisAngle(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === qs) {
          const as = ls._TmpQuat;
          return Ys.f.RotationAxisToRef(ss, Ms, as), void this.setRotationQuaternion(as, qs, Ps)
        }
        const as = ls._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(as, Ps)) return;
        const bs = ls._TmpMats[1];
        Ys.c.RotationAxisToRef(ss, Ms, bs), as.multiplyToRef(bs, bs), this._rotateWithMatrix(bs, qs, Ps)
      }
      setRotation(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(ss.y, ss.x, ss.z, Ms, qs)
      }
      setRotationQuaternion(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Ms) return this._decompose(), this._localRotation.uL(ss), void this._markAsDirtyAndCompose();
        const Ps = ls._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Ps, qs)) return;
        const as = ls._TmpMats[1];
        Ys.c.FromQuaternionToRef(ss, as), Ps.multiplyToRef(as, as), this._rotateWithMatrix(as, Ms, qs)
      }
      setRotationMatrix(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Ms) {
          const Ps = ls._TmpQuat;
          return Ys.f.FromRotationMatrixToRef(ss, Ps), void this.setRotationQuaternion(Ps, Ms, qs)
        }
        const Ps = ls._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Ps, qs)) return;
        const as = ls._TmpMats[1];
        as.uL(ss), Ps.multiplyToRef(ss, as), this._rotateWithMatrix(as, Ms, qs)
      }
      _rotateWithMatrix(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const Ps = this.getLocalMatrix(),
          as = Ps.m[12],
          Ys = Ps.m[13],
          bs = Ps.m[14],
          gs = this.getParent(),
          vs = ls._TmpMats[3],
          Fs = ls._TmpMats[4];
        gs && 1 == Ms ? (qs ? (vs.uL(qs.getWorldMatrix()), gs.getAbsoluteMatrix().multiplyToRef(vs, vs)) : vs.uL(gs.getAbsoluteMatrix()), Fs.uL(vs), Fs.invert(), Ps.multiplyToRef(vs, Ps), Ps.multiplyToRef(ss, Ps), Ps.multiplyToRef(Fs, Ps)) : 1 == Ms && qs ? (vs.uL(qs.getWorldMatrix()), Fs.uL(vs), Fs.invert(), Ps.multiplyToRef(vs, Ps), Ps.multiplyToRef(ss, Ps), Ps.multiplyToRef(Fs, Ps)) : Ps.multiplyToRef(ss, Ps), Ps.setTranslationFromFloats(as, Ys, bs), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(ss, Ms) {
        const qs = ls._TmpMats[2];
        return ss.uL(this.getAbsoluteMatrix()), Ms ? (ss.multiplyToRef(Ms.getWorldMatrix(), ss), Ys.c.ScalingToRef(Ms.oX.x, Ms.oX.y, Ms.oX.z, qs)) : Ys.c.IdentityToRef(qs), ss.invert(), !isNaN(ss.m[0]) && (qs.multiplyAtIndex(0, this._scalingDeterminant), ss.multiplyToRef(qs, ss), !0)
      }
      wG() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const qs = Ys.l.Zero();
        return this.getPositionToRef(ss, Ms, qs), qs
      }
      getPositionToRef() {
        let ss = arguments.length > 1 ? arguments[1] : void 0,
          Ms = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const ss = this.getLocalMatrix();
          Ms.x = ss.m[12], Ms.y = ss.m[13], Ms.z = ss.m[14]
        } else {
          const qs = ls._TmpMats[0].uL(this.getAbsoluteMatrix());
          ss && qs.multiplyToRef(ss.getWorldMatrix(), qs), Ms.x = qs.m[12], Ms.y = qs.m[13], Ms.z = qs.m[14]
        }
      }
      getAbsolutePosition() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Ms = Ys.l.Zero();
        return this.getPositionToRef(1, ss, Ms), Ms
      }
      getAbsolutePositionToRef(ss, Ms) {
        this.getPositionToRef(1, ss, Ms)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.uL(this._localMatrix);
          const ss = this._skeleton.getPoseMatrix();
          ss && this._absoluteMatrix.multiplyToRef(ss, this._absoluteMatrix)
        }
        const ss = this.children,
          Ms = ss.length;
        for (let qs = 0; qs < Ms; qs++) ss[qs].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      oMs(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const qs = Ys.l.Zero();
        return this.getDirectionToRef(ss, Ms, qs), qs
      }
      getDirectionToRef(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const Ps = ls._TmpMats[0].uL(this.getAbsoluteMatrix());
        Ms && Ps.multiplyToRef(Ms.getWorldMatrix(), Ps), Ys.l.TransformNormalToRef(ss, Ps, qs), qs.normalize()
      }
      getRotation() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const qs = Ys.l.Zero();
        return this.getRotationToRef(ss, Ms, qs), qs
      }
      getRotationToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const Ps = ls._TmpQuat;
        this.getRotationQuaternionToRef(ss, Ms, Ps), Ps.toEulerAnglesToRef(qs)
      }
      getRotationQuaternion() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const qs = Ys.f.Identity();
        return this.getRotationQuaternionToRef(ss, Ms, qs), qs
      }
      getRotationQuaternionToRef() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ms = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Ms.uL(this._localRotation);
        else {
          const qs = ls._TmpMats[0],
            Ps = this.getAbsoluteMatrix();
          ss ? Ps.multiplyToRef(ss.getWorldMatrix(), qs) : qs.uL(Ps), qs.multiplyAtIndex(0, this._scalingDeterminant), qs.multiplyAtIndex(1, this._scalingDeterminant), qs.multiplyAtIndex(2, this._scalingDeterminant), qs.decompose(void 0, Ms, void 0)
        }
      }
      getRotationMatrix() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 ? arguments[1] : void 0;
        const qs = Ys.c.Identity();
        return this.getRotationMatrixToRef(ss, Ms, qs), qs
      }
      getRotationMatrixToRef() {
        let ss = arguments.length > 1 ? arguments[1] : void 0,
          Ms = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Ms);
        else {
          const qs = ls._TmpMats[0],
            Ps = this.getAbsoluteMatrix();
          ss ? Ps.multiplyToRef(ss.getWorldMatrix(), qs) : qs.uL(Ps), qs.multiplyAtIndex(0, this._scalingDeterminant), qs.multiplyAtIndex(1, this._scalingDeterminant), qs.multiplyAtIndex(2, this._scalingDeterminant), qs.getRotationMatrixToRef(Ms)
        }
      }
      getAbsolutePositionFromLocal(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const qs = Ys.l.Zero();
        return this.getAbsolutePositionFromLocalToRef(ss, Ms, qs), qs
      }
      getAbsolutePositionFromLocalToRef(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const Ps = ls._TmpMats[0].uL(this.getAbsoluteMatrix());
        Ms && Ps.multiplyToRef(Ms.getWorldMatrix(), Ps), Ys.l.TransformCoordinatesToRef(ss, Ps, qs)
      }
      getLocalPositionFromAbsolute(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const qs = Ys.l.Zero();
        return this.getLocalPositionFromAbsoluteToRef(ss, Ms, qs), qs
      }
      getLocalPositionFromAbsoluteToRef(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const Ps = ls._TmpMats[0].uL(this.getAbsoluteMatrix());
        Ms && Ps.multiplyToRef(Ms.getWorldMatrix(), Ps), Ps.invert(), Ys.l.TransformCoordinatesToRef(ss, Ps, qs)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const ss = this._skeleton.bones.indexOf(this);
        if (-1 !== ss && this._skeleton.bones.splice(ss, 1), this._parentNode && this._parentNode.children) {
          const ss = this._parentNode.children,
            Ms = ss.indexOf(this); - 1 !== Ms && ss.splice(Ms, 1)
        }
        super.dispose()
      }
    }
    ls._TmpVecs = (0, xs.c)(2, Ys.l.Zero), ls._TmpQuat = Ys.f.Identity(), ls._TmpMats = (0, xs.c)(5, Ys.c.Identity), (ks = ls.prototype).copyAnimationRange ?? (ks.copyAnimationRange = (0, Ts.k)("Bone", "copyAnimationRange"));
    var As = qs(43633);
    let fs = !1;
    var Rs = qs(43493),
      ys = qs(43863),
      Cs = qs(43876),
      es = qs(43868),
      hs = qs(43663);

    function Ns(ss, Ms) {
      const qs = (0, os.RandomRange)(0, 1);
      zs.f.LerpToRef(Ms.color1, Ms.color2, qs, ss.color)
    }

    function us(ss, Ms) {
      Ms.colorDead.subtractToRef(ss.color, Ms._colorDiff), Ms._colorDiff.scaleToRef(1 / ss.lifeTime, ss.colorStep)
    }

    function Vs(ss, Ms) {
      ss._properties.currentColorGradient = Ms._colorGradients[0], ss._properties.currentColorGradient.getColorToRef(ss.color), ss._properties.currentColor1.uL(ss.color), Ms._colorGradients.length > 1 ? Ms._colorGradients[1].getColorToRef(ss._properties.currentColor2) : ss._properties.currentColor2.uL(ss.color)
    }

    function ws(ss, Ms) {
      const qs = Ms._colorGradients;
      Ps.k.GetCurrentGradient(Ms._ratio, qs, ((Ms, qs, Ps) => {
        Ms !== ss._properties.currentColorGradient && (ss._properties.currentColor1.uL(ss._properties.currentColor2), qs.getColorToRef(ss._properties.currentColor2), ss._properties.currentColorGradient = Ms), zs.f.LerpToRef(ss._properties.currentColor1, ss._properties.currentColor2, Ps, ss.color), ss.color.a < 0 && (ss.color.a = 0)
      }))
    }

    function rs(ss, Ms) {
      ss.colorStep.scaleToRef(Ms._scaledUpdateSpeed, Ms._scaledColorStep), ss.color.addInPlace(Ms._scaledColorStep), ss.color.a < 0 && (ss.color.a = 0)
    }

    function ms(ss, Ms) {
      Ps.k.GetCurrentGradient(Ms._ratio, Ms._angularSpeedGradients, ((Ms, qs, Ps) => {
        Ms !== ss._properties.currentAngularSpeedGradient && (ss._properties.currentAngularSpeed1 = ss._properties.currentAngularSpeed2, ss._properties.currentAngularSpeed2 = qs.getFactor(), ss._properties.currentAngularSpeedGradient = Ms), ss.angularSpeed = (0, os.Lerp)(ss._properties.currentAngularSpeed1, ss._properties.currentAngularSpeed2, Ps)
      }))
    }

    function sM(ss, Ms) {
      ss.angle += ss.angularSpeed * Ms._scaledUpdateSpeed
    }

    function MM(ss, Ms) {
      Ms.particleEmitterType.startDirectionFunction(Ms._emitterWorldMatrix, ss.direction, ss, Ms.isLocal, Ms._emitterInverseWorldMatrix)
    }

    function qM(ss, Ms) {
      Ms.startDirectionFunction(Ms._emitterWorldMatrix, ss.direction, ss, Ms.isLocal)
    }

    function PM(ss, Ms) {
      ss._properties.currentVelocityGradient = Ms._velocityGradients[0], ss._properties.currentVelocity1 = ss._properties.currentVelocityGradient.getFactor(), Ms._velocityGradients.length > 1 ? ss._properties.currentVelocity2 = Ms._velocityGradients[1].getFactor() : ss._properties.currentVelocity2 = ss._properties.currentVelocity1
    }

    function aM(ss, Ms) {
      ss._properties.currentLimitVelocityGradient = Ms._limitVelocityGradients[0], ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocityGradient.getFactor(), Ms._limitVelocityGradients.length > 1 ? ss._properties.currentLimitVelocity2 = Ms._limitVelocityGradients[1].getFactor() : ss._properties.currentLimitVelocity2 = ss._properties.currentLimitVelocity1
    }

    function YM(ss, Ms) {
      Ps.k.GetCurrentGradient(Ms._ratio, Ms._velocityGradients, ((Ms, qs, Ps) => {
        Ms !== ss._properties.currentVelocityGradient && (ss._properties.currentVelocity1 = ss._properties.currentVelocity2, ss._properties.currentVelocity2 = qs.getFactor(), ss._properties.currentVelocityGradient = Ms), ss._properties.directionScale *= (0, os.Lerp)(ss._properties.currentVelocity1, ss._properties.currentVelocity2, Ps)
      }))
    }

    function bM(ss, Ms) {
      Ps.k.GetCurrentGradient(Ms._ratio, Ms._limitVelocityGradients, ((qs, Ps, as) => {
        qs !== ss._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocity2, ss._properties.currentLimitVelocity2 = Ps.getFactor(), ss._properties.currentLimitVelocityGradient = qs);
        const Ys = (0, os.Lerp)(ss._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2, as);
        ss.direction.length() > Ys && ss.direction.scaleInPlace(Ms.limitVelocityDamping)
      }))
    }

    function gM(ss) {
      ss.direction.scaleToRef(ss._properties.directionScale, ss._properties.scaledDirection)
    }

    function vM(ss, Ms) {
      Ms.particleEmitterType.startPositionFunction(Ms._emitterWorldMatrix, ss.position, ss, Ms.isLocal)
    }

    function FM(ss, Ms) {
      Ms.startPositionFunction(Ms._emitterWorldMatrix, ss.position, ss, Ms.isLocal)
    }

    function zM(ss, Ms) {
      ss._properties.localPosition ? ss._properties.localPosition.uL(ss.position) : ss._properties.localPosition = ss.position.clone(), Ys.l.TransformCoordinatesToRef(ss._properties.localPosition, Ms._emitterWorldMatrix, ss.position)
    }

    function XM(ss, Ms) {
      Ms.isLocal && ss._properties.localPosition ? (ss._properties.localPosition.addInPlace(ss._properties.scaledDirection), Ys.l.TransformCoordinatesToRef(ss._properties.localPosition, Ms._emitterWorldMatrix, ss.position)) : ss.position.addInPlace(ss._properties.scaledDirection)
    }

    function dM(ss, Ms) {
      ss._properties.currentDragGradient = Ms._dragGradients[0], ss._properties.currentDrag1 = ss._properties.currentDragGradient.getFactor(), Ms._dragGradients.length > 1 ? ss._properties.currentDrag2 = Ms._dragGradients[1].getFactor() : ss._properties.currentDrag2 = ss._properties.currentDrag1
    }

    function oM(ss, Ms) {
      Ps.k.GetCurrentGradient(Ms._ratio, Ms._dragGradients, ((Ms, qs, Ps) => {
        Ms !== ss._properties.currentDragGradient && (ss._properties.currentDrag1 = ss._properties.currentDrag2, ss._properties.currentDrag2 = qs.getFactor(), ss._properties.currentDragGradient = Ms);
        const as = (0, os.Lerp)(ss._properties.currentDrag1, ss._properties.currentDrag2, Ps);
        ss._properties.scaledDirection.scaleInPlace(1 - as)
      }))
    }

    function BM(ss, Ms) {
      ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.BPs(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2.BPs(Math.random(), Math.random(), Math.random())) : (ss._properties.randomNoiseCoordinates1 = new Ys.l(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2 = new Ys.l(Math.random(), Math.random(), Math.random()))
    }

    function OM(ss, Ms) {
      const qs = Ms._noiseTextureData,
        Ps = Ms._noiseTextureSize;
      if (qs && Ps && ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2) {
        const as = Ms._fetchR(ss._properties.randomNoiseCoordinates1.x, ss._properties.randomNoiseCoordinates1.y, Ps.width, Ps.height, qs),
          bs = Ms._fetchR(ss._properties.randomNoiseCoordinates1.z, ss._properties.randomNoiseCoordinates2.x, Ps.width, Ps.height, qs),
          gs = Ms._fetchR(ss._properties.randomNoiseCoordinates2.y, ss._properties.randomNoiseCoordinates2.z, Ps.width, Ps.height, qs),
          vs = Ys.i.uB[0],
          Fs = Ys.i.uB[1];
        vs.BPs((2 * as - 1) * Ms.noiseStrength.x, (2 * bs - 1) * Ms.noiseStrength.y, (2 * gs - 1) * Ms.noiseStrength.z), vs.scaleToRef(Ms._tempScaledUpdateSpeed, Fs), ss.direction.addInPlace(Fs)
      }
    }

    function JM(ss, Ms) {
      Ms.gravity.scaleToRef(Ms._tempScaledUpdateSpeed, Ms._scaledGravity), ss.direction.addInPlace(Ms._scaledGravity)
    }

    function iM(ss, Ms) {
      ss.size = (0, os.RandomRange)(Ms.minSize, Ms.maxSize), ss.scale.BPs((0, os.RandomRange)(Ms.minScaleX, Ms.maxScaleX), (0, os.RandomRange)(Ms.minScaleY, Ms.maxScaleY))
    }

    function DM(ss, Ms) {
      ss._properties.currentSizeGradient = Ms._sizeGradients[0], ss._properties.currentSize1 = ss._properties.currentSizeGradient.getFactor(), ss.size = ss._properties.currentSize1, Ms._sizeGradients.length > 1 ? ss._properties.currentSize2 = Ms._sizeGradients[1].getFactor() : ss._properties.currentSize2 = ss._properties.currentSize1, ss.scale.BPs((0, os.RandomRange)(Ms.minScaleX, Ms.maxScaleX), (0, os.RandomRange)(Ms.minScaleY, Ms.maxScaleY))
    }

    function tM(ss, Ms) {
      const qs = Ms._actualFrame / Ms.targetStopDuration;
      Ps.k.GetCurrentGradient(qs, Ms._startSizeGradients, ((qs, Ps, as) => {
        qs !== Ms._currentStartSizeGradient && (Ms._currentStartSize1 = Ms._currentStartSize2, Ms._currentStartSize2 = Ps.getFactor(), Ms._currentStartSizeGradient = qs);
        const Ys = (0, os.Lerp)(Ms._currentStartSize1, Ms._currentStartSize2, as);
        ss.scale.scaleInPlace(Ys)
      }))
    }

    function GM(ss, Ms) {
      Ps.k.GetCurrentGradient(Ms._ratio, Ms._sizeGradients, ((Ms, qs, Ps) => {
        Ms !== ss._properties.currentSizeGradient && (ss._properties.currentSize1 = ss._properties.currentSize2, ss._properties.currentSize2 = qs.getFactor(), ss._properties.currentSizeGradient = Ms), ss.size = (0, os.Lerp)(ss._properties.currentSize1, ss._properties.currentSize2, Ps)
      }))
    }

    function ZM(ss, Ms) {
      ss.remapData = new Ys.o(0, 1, 0, 1)
    }

    function UM(ss, Ms) {
      Ms._colorRemapGradients && Ms._colorRemapGradients.length > 0 && Ps.k.GetCurrentGradient(Ms._ratio, Ms._colorRemapGradients, ((Ms, qs, Ps) => {
        const as = (0, os.Lerp)(Ms.factor1, qs.factor1, Ps),
          Ys = (0, os.Lerp)(Ms.factor2, qs.factor2, Ps);
        ss.remapData.x = as, ss.remapData.y = Ys - as
      })), Ms._alphaRemapGradients && Ms._alphaRemapGradients.length > 0 && Ps.k.GetCurrentGradient(Ms._ratio, Ms._alphaRemapGradients, ((Ms, qs, Ps) => {
        const as = (0, os.Lerp)(Ms.factor1, qs.factor1, Ps),
          Ys = (0, os.Lerp)(Ms.factor2, qs.factor2, Ps);
        ss.remapData.z = as, ss.remapData.w = Ys - as
      }))
    }

    function QM(ss, Ms) {
      const qs = (0, os.Clamp)(Ms._actualFrame / Ms.targetStopDuration);
      Ps.k.GetCurrentGradient(qs, Ms._lifeTimeGradients, ((Ms, Ps) => {
        const as = Ms,
          Ys = Ps,
          bs = as.getFactor(),
          gs = Ys.getFactor(),
          vs = (qs - as.gradient) / (Ys.gradient - as.gradient);
        ss.lifeTime = (0, os.Lerp)(bs, gs, vs)
      })), Ms._emitPower = (0, os.RandomRange)(Ms.minEmitPower, Ms.maxEmitPower)
    }

    function WM(ss, Ms) {
      ss.lifeTime = (0, os.RandomRange)(Ms.minLifeTime, Ms.maxLifeTime), Ms._emitPower = (0, os.RandomRange)(Ms.minEmitPower, Ms.maxEmitPower)
    }

    function EM(ss, Ms) {
      0 === Ms._emitPower ? (ss._properties.initialDirection ? ss._properties.initialDirection.uL(ss.direction) : ss._properties.initialDirection = ss.direction.clone(), ss.direction.set(0, 0, 0)) : (ss._properties.initialDirection = null, ss.direction.scaleInPlace(Ms._emitPower)), ss.direction.addInPlace(Ms._inheritedVelocityOffset)
    }

    function cM(ss, Ms) {
      ss.angularSpeed = (0, os.RandomRange)(Ms.minAngularSpeed, Ms.maxAngularSpeed), ss.angle = (0, os.RandomRange)(Ms.minInitialRotation, Ms.maxInitialRotation)
    }

    function SM(ss, Ms) {
      ss._properties.currentAngularSpeedGradient = Ms._angularSpeedGradients[0], ss.angularSpeed = ss._properties.currentAngularSpeedGradient.getFactor(), ss._properties.currentAngularSpeed1 = ss.angularSpeed, Ms._angularSpeedGradients.length > 1 ? ss._properties.currentAngularSpeed2 = Ms._angularSpeedGradients[1].getFactor() : ss._properties.currentAngularSpeed2 = ss._properties.currentAngularSpeed1, ss.angle = (0, os.RandomRange)(Ms.minInitialRotation, Ms.maxInitialRotation)
    }

    function pM(ss, Ms) {
      ss._properties.initialStartSpriteCellId = Ms.startSpriteCellID, ss._properties.initialEndSpriteCellId = Ms.endSpriteCellID, ss._properties.initialSpriteCellLoop = Ms.spriteCellLoop
    }

    function HM(ss, Ms) {
      ss.previousItem = Ms.previousItem, ss.nextItem = Ms, Ms.previousItem && (Ms.previousItem.nextItem = ss), Ms.previousItem = ss
    }

    function KM(ss, Ms) {
      ss.previousItem = Ms, ss.nextItem = Ms.nextItem, Ms.nextItem && (Ms.nextItem.previousItem = ss), Ms.nextItem = ss
    }

    function nM(ss) {
      ss.previousItem && (ss.previousItem.nextItem = ss.nextItem), ss.nextItem && (ss.nextItem.previousItem = ss.previousItem)
    }
    var IM = qs(43921);
    class kM extends Qs {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(ss) {
        this._startDirectionFunction !== ss && (this._startDirectionFunction = ss, this._directionCreation.process = ss ? qM : MM)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(ss) {
        this._startPositionFunction !== ss && (this._startPositionFunction = ss, this._positionCreation.process = ss ? FM : vM)
      }
      set onDispose(ss) {
        this._onDisposeObserver && this.lN.remove(this._onDisposeObserver), this._onDisposeObserver = this.lN.add(ss)
      }
      get WK() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(ss) {
        this._useRampGradients !== ss && (this._useRampGradients = ss, this._resetEffect(), ss ? (this._rampCreation = {
          process: ZM,
          previousItem: null,
          nextItem: null
        }, KM(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: UM,
          previousItem: null,
          nextItem: null
        }, KM(this._remapGradientProcessing, this._gravityProcessing))) : (nM(this._rampCreation), nM(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(ss) {
        this._isLocal !== ss && (this._isLocal = ss, ss ? (this._isLocalCreation = {
          process: zM,
          previousItem: null,
          nextItem: null
        }, KM(this._isLocalCreation, this._positionCreation)) : nM(this._isLocalCreation))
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
          process: pM,
          previousItem: null,
          nextItem: null
        }, KM(this._sheetCreation, this._colorDeadCreation)) : nM(this._sheetCreation), this._reset())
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Ms] = new ys.c(this._engine), this._customWrappers[Ms].effect = ss, this._customWrappers[Ms].drawContext && (this._customWrappers[Ms].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new as.d), this._onBeforeDrawParticlesObservable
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
          if (this._noiseTexture = ss, !ss) return nM(this._noiseCreation), void nM(this._noiseProcessing);
          this._noiseCreation = {
            process: BM,
            previousItem: null,
            nextItem: null
          }, KM(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: OM,
            previousItem: null,
            nextItem: null
          }, KM(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          Fs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        fs || (fs = !0, Is(As.g, ls)), (0, Rs.c)(), super(ss), this._emitterInverseWorldMatrix = Ys.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Ys.l, this.lN = new as.d, this.onStoppedObservable = new as.d, this.onStartedObservable = new as.d, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new zs.f(0, 0, 0, 0), this._colorDiff = new zs.f(0, 0, 0, 0), this._scaledGravity = Ys.l.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = ss => {}, this.recycleParticle = ss => {
          const Ms = this._particles.pop();
          Ms !== ss && Ms.copyTo(ss), Ms.metadata = null, this._stockParticles.push(Ms)
        }, this._createParticle = () => {
          let ss;
          return 0 !== this._stockParticles.length ? (ss = this._stockParticles.pop(), ss._reset()) : ss = new Es(this), this._prepareParticle(ss), ss
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Ms, this._epsilon = gs, qs && "Scene" !== qs.getClassName() ? (this._engine = qs, this.defaultProjectionMatrix = Ys.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = qs || vs.d.LastCreatedScene, this._engine = this._scene.hB(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.DH.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: WM,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: vM,
          previousItem: null,
          nextItem: null
        }, KM(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: MM,
          previousItem: null,
          nextItem: null
        }, KM(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: EM,
          previousItem: null,
          nextItem: null
        }, KM(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: iM,
          previousItem: null,
          nextItem: null
        }, KM(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: cM,
          previousItem: null,
          nextItem: null
        }, KM(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Ns,
          previousItem: null,
          nextItem: null
        }, KM(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: us,
          previousItem: null,
          nextItem: null
        }, KM(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, Fs || (this._colorProcessing = {
          process: rs,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: sM,
          previousItem: null,
          nextItem: null
        }, KM(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: gM,
          previousItem: null,
          nextItem: null
        }, KM(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: XM,
          previousItem: null,
          nextItem: null
        }, KM(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: JM,
          previousItem: null,
          nextItem: null
        }, KM(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = bs, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new ys.c(this._engine)
        }, this._customWrappers[0].effect = Ps, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Xs.c, this.updateFunction = ss => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((ss => {
            this._noiseTextureData = ss
          })));
          const Ms = ss === this._particles;
          for (let qs = 0; qs < ss.length; qs++) {
            const Ps = ss[qs];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const as = Ps.age;
            if (Ps.age += this._tempScaledUpdateSpeed, Ps.age > Ps.lifeTime) {
              const ss = Ps.age - as,
                Ms = Ps.lifeTime - as;
              this._tempScaledUpdateSpeed = Ms * this._tempScaledUpdateSpeed / ss, Ps.age = Ps.lifeTime
            }
            this._ratio = Ps.age / Ps.lifeTime, Ps._properties.directionScale = this._tempScaledUpdateSpeed;
            let Ys = this._updateQueueStart;
            for (; Ys;) Ys.process(Ps, this), Ys = Ys.nextItem;
            if (this._isAnimationSheetEnabled && !Fs && Ps.updateCellIndex(), Ps._inheritParticleInfoToSubEmitters(), Ps.age >= Ps.lifeTime) {
              if (this._emitFromParticle(Ps), Ps._properties.attachedSubEmitters) {
                for (const ss of Ps._properties.attachedSubEmitters) ss.particleSystem.disposeOnStop = !0, ss.particleSystem.stop();
                Ps._properties.attachedSubEmitters = null
              }
              this.recycleParticle(Ps), Ms && qs--
            } else;
          }
        }
      }
      serialize(ss) {
        throw new Error("Method not implemented.")
      }
      clone(ss, Ms) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = QM : this._lifeTimeCreation.process = WM
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: tM,
          previousItem: null,
          nextItem: null
        }, KM(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (nM(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ss) {
        this.targetStopDuration !== ss && (this._targetStopDuration = ss, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(ss, Ms, qs) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, ss, Ms, qs), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(ss) {
        return this._removeFactorGradient(this._lifeTimeGradients, ss), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(ss, Ms, qs) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = DM, this._sizeGradientProcessing = {
          process: GM,
          previousItem: null,
          nextItem: null
        }, HM(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, ss, Ms, qs), this
      }
      removeSizeGradient(ss) {
        return this._removeFactorGradient(this._sizeGradients, ss), 0 === this._sizeGradients?.length && (nM(this._sizeGradientProcessing), this._sizeCreation.process = iM), this
      }
      addColorRemapGradient(ss, Ms, qs) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, ss, Ms, qs), this
      }
      removeColorRemapGradient(ss) {
        return this._removeFactorGradient(this._colorRemapGradients, ss), this
      }
      addAlphaRemapGradient(ss, Ms, qs) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, ss, Ms, qs), this
      }
      removeAlphaRemapGradient(ss) {
        return this._removeFactorGradient(this._alphaRemapGradients, ss), this
      }
      addAngularSpeedGradient(ss, Ms, qs) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = SM, this._angularSpeedGradientProcessing = {
          process: ms,
          previousItem: null,
          nextItem: null
        }, HM(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, ss, Ms, qs), this
      }
      removeAngularSpeedGradient(ss) {
        return this._removeFactorGradient(this._angularSpeedGradients, ss), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = cM, nM(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(ss, Ms, qs) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: PM,
          previousItem: null,
          nextItem: null
        }, KM(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: YM,
          previousItem: null,
          nextItem: null
        }, HM(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, ss, Ms, qs), this
      }
      removeVelocityGradient(ss) {
        return this._removeFactorGradient(this._velocityGradients, ss), 0 === this._velocityGradients?.length && (nM(this._velocityCreation), nM(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(ss, Ms, qs) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: aM,
          previousItem: null,
          nextItem: null
        }, KM(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: bM,
          previousItem: null,
          nextItem: null
        }, KM(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, ss, Ms, qs), this
      }
      removeLimitVelocityGradient(ss) {
        return this._removeFactorGradient(this._limitVelocityGradients, ss), 0 === this._limitVelocityGradients?.length && (nM(this._limitVelocityCreation), nM(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(ss, Ms, qs) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: dM,
          previousItem: null,
          nextItem: null
        }, HM(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: oM,
          previousItem: null,
          nextItem: null
        }, HM(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, ss, Ms, qs), this
      }
      removeDragGradient(ss) {
        return this._removeFactorGradient(this._dragGradients, ss), 0 === this._dragGradients?.length && (nM(this._dragCreation), nM(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(ss, Ms, qs) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, ss, Ms, qs), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(ss) {
        return this._removeFactorGradient(this._startSizeGradients, ss), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const ss = new Uint8Array(4 * this._rawTextureWidth),
          Ms = zs.k.Color3[0];
        for (let qs = 0; qs < this._rawTextureWidth; qs++) {
          const as = qs / this._rawTextureWidth;
          Ps.k.GetCurrentGradient(as, this._rampGradients, ((Ps, as, Ys) => {
            zs.c.LerpToRef(Ps.color, as.color, Ys, Ms), ss[4 * qs] = 255 * Ms.r, ss[4 * qs + 1] = 255 * Ms.g, ss[4 * qs + 2] = 255 * Ms.b, ss[4 * qs + 3] = 255
          }))
        }
        this._rampGradientsTexture = gs.c.CreateRGBATexture(ss, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((ss, Ms) => ss.gradient < Ms.gradient ? -1 : ss.gradient > Ms.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(ss, Ms) {
        this._rampGradients || (this._rampGradients = []);
        const qs = new Ps.f(ss, Ms);
        return this._rampGradients.push(qs), this._syncRampGradientTexture(), this
      }
      removeRampGradient(ss) {
        return this._removeGradientAndTexture(ss, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(ss, Ms, qs) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = Vs, this._colorProcessing.process = ws);
        const as = new Ps.b(ss, Ms, qs);
        return this._colorGradients.push(as), this._colorGradients.sort(((ss, Ms) => ss.gradient < Ms.gradient ? -1 : ss.gradient > Ms.gradient ? 1 : 0)), this
      }
      removeColorGradient(ss) {
        if (!this._colorGradients) return this;
        let Ms = 0;
        for (const qs of this._colorGradients) {
          if (qs.gradient === ss) {
            this._colorGradients.splice(Ms, 1);
            break
          }
          Ms++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Ns, this._colorProcessing.process = rs), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const ss of this._drawWrappers)
            if (ss)
              for (const Ms of ss) Ms?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(ss, Ms, qs, Ps, as) {
        return as[4 * (((ss = .5 * Math.abs(ss) + .5) * qs % qs | 0) + ((Ms = .5 * Math.abs(Ms) + .5) * Ps % Ps | 0) * qs)] / 255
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
          Ms = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Ms), this._vertexBuffer = new bs.d(ss, this._vertexData, !0, Ms);
        let qs = 0;
        const Ps = this._vertexBuffer.createVertexBuffer(bs.g.PositionKind, qs, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[bs.g.PositionKind] = Ps, qs += 3;
        const as = this._vertexBuffer.createVertexBuffer(bs.g.ColorKind, qs, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[bs.g.ColorKind] = as, qs += 4;
        const Ys = this._vertexBuffer.createVertexBuffer("angle", qs, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Ys, qs += 1;
        const gs = this._vertexBuffer.createVertexBuffer("size", qs, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = gs, qs += 2, this._isAnimationSheetEnabled) {
          const ss = this._vertexBuffer.createVertexBuffer("cellIndex", qs, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = ss, qs += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const ss = this._vertexBuffer.createVertexBuffer("direction", qs, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = ss, qs += 3
        }
        if (this._useRampGradients) {
          const ss = this._vertexBuffer.createVertexBuffer("remapData", qs, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = ss, qs += 4
        }
        let vs;
        if (this._useInstancing) {
          const Ms = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new bs.d(ss, Ms, !1, 2), vs = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else vs = this._vertexBuffer.createVertexBuffer("offset", qs, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = vs, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const ss = [],
          Ms = [];
        let qs = 0;
        for (let Ps = 0; Ps < this._capacity; Ps++) ss.push(qs), ss.push(qs + 1), ss.push(qs + 2), ss.push(qs), ss.push(qs + 2), ss.push(qs + 3), Ms.push(qs, qs + 1, qs + 1, qs + 2, qs + 2, qs + 3, qs + 3, qs, qs, qs + 3), qs += 4;
        this._indexBuffer = this._engine.createIndexBuffer(ss), this._linesIndexBuffer = this._engine.createIndexBuffer(Ms)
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
              for (let Ms = 0; Ms < this.preWarmCycles; Ms++) this.animate(!0), ss.render()
            }))
          }));
          else
            for (let Ms = 0; Ms < this.preWarmCycles; Ms++) this.animate(!0)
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
      _appendParticleVertex(ss, Ms, qs, Ps) {
        let as = ss * this._vertexBufferSize;
        const bs = Ys.i.uB[0].uL(this._scene?.floatingOriginOffset || Ys.l.ZeroReadOnly);
        if (this._vertexData[as++] = Ms.position.x + this.worldOffset.x - bs.x, this._vertexData[as++] = Ms.position.y + this.worldOffset.y - bs.y, this._vertexData[as++] = Ms.position.z + this.worldOffset.z - bs.z, this._vertexData[as++] = Ms.color.r, this._vertexData[as++] = Ms.color.g, this._vertexData[as++] = Ms.color.b, this._vertexData[as++] = Ms.color.a, this._vertexData[as++] = Ms.angle, this._vertexData[as++] = Ms.scale.x * Ms.size, this._vertexData[as++] = Ms.scale.y * Ms.size, this._isAnimationSheetEnabled && (this._vertexData[as++] = Ms.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[as++] = Ms.direction.x, this._vertexData[as++] = Ms.direction.y, this._vertexData[as++] = Ms.direction.z);
        else if (Ms._properties.initialDirection) {
          let ss = Ms._properties.initialDirection;
          this.isLocal && (Ys.l.TransformNormalToRef(ss, this._emitterWorldMatrix, Ys.i.uB[0]), ss = Ys.i.uB[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[as++] = ss.x, this._vertexData[as++] = ss.y, this._vertexData[as++] = ss.z
        } else {
          let ss = Ms.direction;
          this.isLocal && (Ys.l.TransformNormalToRef(ss, this._emitterWorldMatrix, Ys.i.uB[0]), ss = Ys.i.uB[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[as++] = ss.x, this._vertexData[as++] = ss.y, this._vertexData[as++] = ss.z
        }
        this._useRampGradients && Ms.remapData && (this._vertexData[as++] = Ms.remapData.x, this._vertexData[as++] = Ms.remapData.y, this._vertexData[as++] = Ms.remapData.z, this._vertexData[as++] = Ms.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === qs ? qs = this._epsilon : 1 === qs && (qs = 1 - this._epsilon), 0 === Ps ? Ps = this._epsilon : 1 === Ps && (Ps = 1 - this._epsilon)), this._vertexData[as++] = qs, this._vertexData[as] = Ps)
      }
      _prepareParticle(ss) {}
      _createNewOnes(ss) {
        let Ms;
        for (let qs = 0; qs < ss && this._particles.length !== this._capacity; qs++) {
          Ms = this._createParticle(), this._particles.push(Ms);
          let ss = this._createQueueStart;
          for (; ss;) ss.process(Ms, this), ss = ss.nextItem;
          Ms._inheritParticleInfoToSubEmitters()
        }
      }
      _update(ss) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const ss = this.emitter;
          this._emitterWorldMatrix = ss.getWorldMatrix()
        } else {
          const ss = this.emitter;
          this._emitterWorldMatrix = Ys.c.Translation(ss.x, ss.y, ss.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(ss)
      }
      static _GetAttributeNamesOrOptions() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = [bs.g.PositionKind, bs.g.ColorKind, "angle", "offset", "size"];
        return ss && Ps.push("cellIndex"), Ms || Ps.push("direction"), qs && Ps.push("remapData"), Ps
      }
      static _GetEffectCreationOptions() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, Cs.c)(Ps), ss && Ps.push("particlesInfos"), Ms && Ps.push("logarithmicDepthConstant"), qs && (Ps.push("vFogInfos"), Ps.push("vFogColor")), Ps
      }
      fillDefines(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, Cs.i)(this, this._scene, ss), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && ss.push("#define FOG")), this._isAnimationSheetEnabled && ss.push("#define ANIMATESHEET"), this.useLogarithmicDepth && ss.push("#define LOGARITHMICDEPTH"), Ms === Qs.BLENDMODE_MULTIPLY && ss.push("#define BLENDMULTIPLYMODE"), this.isLocal && ss.push("#define LOCAL"), this._useRampGradients && ss.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (ss.push("#define BILLBOARD"), this.billboardMode) {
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
        qs && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), ss.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(ss, Ms, qs) {
        Ms.push(...kM._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), ss.push(...kM._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), qs.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, hs.h)(ss, this._imageProcessingConfigurationDefines), (0, hs.e)(qs, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(ss) {
        var Ms;
        const qs = this._getCustomDrawWrapper(ss);
        if (qs?.effect) return qs;
        const Ps = [];
        this.fillDefines(Ps, ss);
        const Ys = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          bs = IM.d._PrepareStringDefines(Ys, Ps),
          gs = bs ? IM.d.GetConfiguration(Ys) : void 0;
        let vs = this._drawWrappers[Ys];
        vs || (vs = this._drawWrappers[Ys] = [], 0 === Ys || this._renderPassObserver || (this._renderPassObserver = ((Ms = this._engine)._onReleaseRenderPassObservable ?? (Ms._onReleaseRenderPassObservable = new as.d)).add((ss => {
          const Ms = this._drawWrappers[ss];
          if (Ms) {
            for (const ss of Ms) ss?.dispose();
            delete this._drawWrappers[ss]
          }
        }))));
        let Fs = vs[ss];
        Fs || (Fs = new ys.c(this._engine), Fs.drawContext && (Fs.drawContext.useInstancing = this._useInstancing), vs[ss] = Fs);
        const zs = Ps.join("\n");
        if (Fs.defines !== zs) {
          const ss = [],
            Ms = [],
            qs = [];
          this.fillUniformsAttributesAndSamplerNames(Ms, ss, qs), bs && (Ms.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== gs?.defines.PREPASS_LOCAL_POSITION_INDEX && Ms.push("inverseEmitterWM", "geometryWorldOffset")), Fs.setEffect(this._engine.createEffect("particles", {
            attributes: ss,
            uniformsNames: Ms,
            samplers: qs,
            defines: zs,
            shaderLanguage: this._shaderLanguage,
            multiTarget: bs,
            indexParameters: bs ? {
              buffersCount: gs?._mrtCount ?? 0
            } : void 0
          }, this._engine), zs)
        }
        return Fs
      }
      _bindGeometryRendering(ss) {
        const Ms = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          qs = IM.d.GetConfiguration(Ms);
        if (!qs?._defines) return;
        ss.setFloat("objectId", 0), ss.setInt("meshBlendTag", 0);
        const Ps = this._scene?.activeCamera;
        if (ss.setFloat2("cameraInfo", Ps?.minZ ?? 0, Ps?.maxZ ?? 1), this.isLocal && void 0 !== qs.defines.PREPASS_LOCAL_POSITION_INDEX) {
          ss.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Ms = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Ys.l.ZeroReadOnly, Ys.i.uB[0]);
          ss.setVector3("geometryWorldOffset", Ms)
        }
      }
      animate() {
        let ss, Ms = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Ms && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Ms ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) ss = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Ms = this._calculateEmitRate();
            ss = Ms * this._scaledUpdateSpeed | 0, this._newPartsExcess += Ms * this._scaledUpdateSpeed - ss
          }
          if (this._newPartsExcess > 1 && (ss += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? ss = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(ss), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Ms) {
            let ss = 0;
            for (let Ms = 0; Ms < this._particles.length; Ms++) {
              const qs = this._particles[Ms];
              this._appendParticleVertices(ss, qs), ss += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const ss = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Ms = this._particles.length;
                Ms < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Ms * ss, this._fixedCapacityHighWaterMark * ss), this._fixedCapacityHighWaterMark = Ms, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
          const Ms = this._actualFrame / this.targetStopDuration;
          Ps.k.GetCurrentGradient(Ms, this._emitRateGradients, ((Ms, qs, Ps) => {
            Ms !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = qs.getFactor(), this._currentEmitRateGradient = Ms), ss = (0, os.Lerp)(this._currentEmitRate1, this._currentEmitRate2, Ps)
          }))
        }
        return ss
      }
      _appendParticleVertices(ss, Ms) {
        this._appendParticleVertex(ss++, Ms, 0, 0), this._useInstancing || (this._appendParticleVertex(ss++, Ms, 1, 0), this._appendParticleVertex(ss++, Ms, 1, 1), this._appendParticleVertex(ss, Ms, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !kM.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([qs.e(698).then((() => qs(67336))), qs.e(692).then((() => qs(67345)))])) : await Promise.all([qs.e(681).then((() => qs(67349))), Promise.all([qs.e(674), qs.e(708)]).then((() => qs(67357)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== Qs.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(Qs.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(Qs.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(ss) {
        const Ms = this._getWrapper(ss),
          qs = Ms.effect,
          Ps = this._engine;
        Ps.enableEffect(Ms);
        const as = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        qs.setTexture("diffuseSampler", this.particleTexture), qs.setMatrix("view", as);
        const bs = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (qs.setMatrix("projection", bs), this._isAnimationSheetEnabled && this.particleTexture) {
          const ss = this.particleTexture.getBaseSize();
          qs.setFloat3("particlesInfos", this.spriteCellWidth / ss.width, this.spriteCellHeight / ss.height, this.spriteCellWidth / ss.width)
        }
        if (qs.setVector2("translationPivot", this.translationPivot), qs.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const ss = this._scene.activeCamera;
          qs.setVector3("eyePosition", ss.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), qs.setTexture("rampSampler", this._rampGradientsTexture));
        const gs = qs.defines;
        this._scene && ((0, Cs.f)(qs, this, this._scene), this.applyFog && (0, es.k)(this._scene, void 0, qs)), gs.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (as.invertToRef(Ys.i.Matrix[0]), qs.setMatrix("invView", Ys.i.Matrix[0])), qs._multiTarget && this._bindGeometryRendering(qs), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? Ps.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, qs) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, qs)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? Ps.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, qs) : Ps.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, qs), this.useLogarithmicDepth && this._scene && (0, es.o)(gs, qs, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(qs), this._setEngineBasedOnBlendMode(ss), qs._multiTarget && IM.d._BindZeroAlphaDiscard(Ps, qs);
        let vs = !1;
        try {
          IM.d._BindAttachmentsForEffect(Ps, qs) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(qs), this._useInstancing ? this._scene?.forceWireframe ? Ps.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : Ps.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? Ps.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : Ps.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), vs = !0)
        } finally {
          IM.d._RestoreAttachments(Ps)
        }
        return vs ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const ss = this._engine;
        let Ms;
        return ss.setState && (ss.setState(!1), this.forceDepthWrite && ss.setDepthWrite(!0)), Ms = this.blendMode === Qs.BLENDMODE_MULTIPLYADD ? this._render(Qs.BLENDMODE_MULTIPLY) + this._render(Qs.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Ms
      }
      _onDispose() {}
      dispose() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), ss && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), ss && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Ms, qs), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const ss = this._scene.DH.indexOf(this);
          ss > -1 && this._scene.DH.splice(ss, 1), this._scene._activeParticleSystems.dispose()
        }
        this.lN.notifyObservers(this), this.lN.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    kM.ForceGLSL = !1;
    var xM, LM = qs(40115);
    ! function(ss) {
      ss[ss.ATTACHED = 0] = "ATTACHED", ss[ss.END = 1] = "END"
    }(xM || (xM = {}));
    class TM {
      constructor(ss) {
        if (this.particleSystem = ss, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !ss.emitter || !ss.emitter.dispose) {
          const Ms = (0, LM.b)("BABYLON.AbstractMesh");
          ss.emitter = new Ms("SubemitterSystemEmitter", ss.kN()), ss._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let ss = this.particleSystem.emitter;
        if (ss) {
          if (ss instanceof Ys.l) ss = ss.clone();
          else if (-1 !== ss.getClassName().indexOf("Mesh")) {
            ss = new((0, LM.b)("BABYLON.Mesh"))("", ss.kN()), ss.isVisible = !1
          }
        } else ss = new Ys.l;
        const Ms = new TM(this.particleSystem.clone(this.particleSystem.name, ss));
        return Ms.particleSystem.name += "Clone", Ms.type = this.type, Ms.inheritDirection = this.inheritDirection, Ms.inheritedVelocityAmount = this.inheritedVelocityAmount, Ms.particleSystem._disposeEmitterOnDispose = !0, Ms.particleSystem.disposeOnStop = !0, Ms
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = {};
        return Ms.type = this.type, Ms.inheritDirection = this.inheritDirection, Ms.inheritedVelocityAmount = this.inheritedVelocityAmount, Ms.particleSystem = this.particleSystem.serialize(ss), Ms
      }
      static _ParseParticleSystem(ss, Ms, qs) {
        throw (0, Ts.m)("ParseParticle")
      }
      static Parse(ss, Ms, qs) {
        const Ps = ss.particleSystem,
          as = new TM(TM._ParseParticleSystem(Ps, Ms, qs, !0));
        return as.type = ss.type, as.inheritDirection = ss.inheritDirection, as.inheritedVelocityAmount = ss.inheritedVelocityAmount, as.particleSystem._isSubEmitter = !0, as
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var lM = qs(43425),
      AM = qs(43552);
    const fM = () => {};
    class RM {
      constructor() {
        this.particlePositionGenerator = fM, this.particleDestinationGenerator = fM, this.particleDirectionGenerator = fM
      }
      startDirectionFunction(ss, Ms, qs, Ps) {
        const as = Ys.i.uB[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== fM) this.particleDirectionGenerator(-1, qs, as);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== fM) {
          this.particleDestinationGenerator(-1, qs, as);
          const ss = Ys.i.uB[1];
          as.subtractToRef(qs.position, ss), ss.scaleToRef(1 / qs.lifeTime, as)
        } else as.set(0, 0, 0);
        Ps ? Ms.uL(as) : Ys.l.TransformNormalToRef(as, ss, Ms)
      }
      startPositionFunction(ss, Ms, qs, Ps) {
        const as = Ys.i.uB[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== fM ? this.particlePositionGenerator(-1, qs, as) : as.set(0, 0, 0), Ps ? Ms.uL(as) : Ys.l.TransformCoordinatesToRef(as, ss, Ms)
      }
      clone() {
        const ss = new RM;
        return ds.d.DeepCopy(this, ss), ss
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
    const yM = Ys.l.Zero(),
      CM = Ys.l.Zero(),
      eM = Ys.l.Zero();
    class hM {
      constructor() {
        this.strength = 0, this.position = Ys.l.Zero()
      }
      _processParticle(ss, Ms) {
        this.position.subtractToRef(ss.position, yM);
        const qs = yM.lengthSquared() + 1;
        yM.normalize().scaleToRef(this.strength / qs, CM), CM.scaleToRef(Ms._tempScaledUpdateSpeed, eM), ss.direction.addInPlace(eM)
      }
      serialize() {
        return {
          position: this.position.mbs(),
          strength: this.strength
        }
      }
    }
    const NM = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class uM extends kM {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = ss => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Ms = Math.floor(Math.random() * this._subEmitters.length);
          for (const qs of this._subEmitters[Ms])
            if (1 === qs.type) {
              const Ms = qs.clone();
              ss._inheritParticleInfoToSubEmitter(Ms), Ms.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Ms.particleSystem), Ms.particleSystem.start()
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
        this._flowMap !== ss && (this._flowMap = ss, this._flowMapUpdate && (nM(this._flowMapUpdate), this._flowMapUpdate = null), ss && (this._flowMapUpdate = {
          process: ss => {
            const Ms = this.kN()?.getTransformMatrix();
            this._flowMap._processParticle(ss, this.flowMapStrength * this._tempScaledUpdateSpeed, Ms)
          },
          previousItem: null,
          nextItem: null
        }, KM(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(ss) {
        super.addAttractor(ss), 1 === this._attractors.length && (this._attractorUpdate = {
          process: ss => {
            for (const Ms of this._attractors) Ms._processParticle(ss, this)
          },
          previousItem: null,
          nextItem: null
        }, KM(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(ss) {
        super.removeAttractor(ss), 0 === this._attractors.length && this._attractorUpdate && nM(this._attractorUpdate)
      }
      start() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(ss)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const ss of this.subEmitters) ss instanceof uM ? this._subEmitters.push([new TM(ss)]) : ss instanceof TM ? this._subEmitters.push([ss]) : ss instanceof Array && this._subEmitters.push(ss)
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
          const Ms = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          ss._properties.attachedSubEmitters = [];
          for (const qs of Ms)
            if (0 === qs.type) {
              const Ms = qs.clone();
              ss._properties.attachedSubEmitters.push(Ms), Ms.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), ss && this.particles)
          for (const qs of this.particles)
            if (qs._properties.attachedSubEmitters)
              for (let ss = qs._properties.attachedSubEmitters.length - 1; ss >= 0; ss -= 1) qs._properties.attachedSubEmitters[ss].dispose();
        if (Ms && this.activeSubSystems)
          for (let qs = this.activeSubSystems.length - 1; qs >= 0; qs -= 1) this.activeSubSystems[qs].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let ss = 0; ss < this._subEmitters.length; ss++)
            for (const Ms of this._subEmitters[ss]) Ms.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(ss, Ms, qs, Ps) {
        let as;
        as = qs instanceof lM.d ? null : qs;
        const bs = (0, LM.b)("BABYLON.Texture");
        if (bs && as)
          if (ss.texture) Ms.particleTexture = bs.Parse(ss.texture, as, Ps);
          else if (ss.textureName) {
          const qs = ss.textureSettings;
          if (Ms.particleTexture = new bs(Ps + ss.textureName, as, !1, void 0 === ss.invertY || ss.invertY, qs ? qs.samplingMode : void 0), Ms.particleTexture.name = ss.textureName, qs) {
            const ss = Ms.particleTexture;
            for (const Ms of NM) void 0 !== qs[Ms] && (ss[Ms] = qs[Ms])
          }
        }
        if (ss.emitterId || 0 === ss.emitterId || void 0 !== ss.emitter ? (ss.emitterId || 0 === ss.emitterId) && as ? (Ms.emitter = as.getLastMeshById(ss.emitterId), Ms.emitter || (Ms.emitter = Ys.l.Zero())) : Ms.emitter = Ys.l.FromArray(ss.emitter) : Ms.emitter = Ys.l.Zero(), Ms.isLocal = !!ss.isLocal, void 0 !== ss.renderingGroupId && (Ms.renderingGroupId = ss.renderingGroupId), void 0 !== ss.isBillboardBased && (Ms.isBillboardBased = ss.isBillboardBased), void 0 !== ss.billboardMode && (Ms.billboardMode = ss.billboardMode), void 0 !== ss.useLogarithmicDepth && (Ms.useLogarithmicDepth = ss.useLogarithmicDepth), ss.animations) {
          for (let qs = 0; qs < ss.animations.length; qs++) {
            const Ps = ss.animations[qs],
              as = (0, LM.b)("BABYLON.Animation");
            as && Ms.animations.push(as.Parse(Ps))
          }
          Ms.beginAnimationOnStart = ss.beginAnimationOnStart, Ms.beginAnimationFrom = ss.beginAnimationFrom, Ms.beginAnimationTo = ss.beginAnimationTo, Ms.beginAnimationLoop = ss.beginAnimationLoop
        }
        if (ss.autoAnimate && as && as.beginAnimation(Ms, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), Ms.startDelay = 0 | ss.startDelay, Ms.minAngularSpeed = ss.minAngularSpeed, Ms.maxAngularSpeed = ss.maxAngularSpeed, Ms.minSize = ss.minSize, Ms.maxSize = ss.maxSize, ss.minScaleX && (Ms.minScaleX = ss.minScaleX, Ms.maxScaleX = ss.maxScaleX, Ms.minScaleY = ss.minScaleY, Ms.maxScaleY = ss.maxScaleY), void 0 !== ss.preWarmCycles && (Ms.preWarmCycles = ss.preWarmCycles, Ms.preWarmStepOffset = ss.preWarmStepOffset), void 0 !== ss.minInitialRotation && (Ms.minInitialRotation = ss.minInitialRotation, Ms.maxInitialRotation = ss.maxInitialRotation), Ms.minLifeTime = ss.minLifeTime, Ms.maxLifeTime = ss.maxLifeTime, Ms.minEmitPower = ss.minEmitPower, Ms.maxEmitPower = ss.maxEmitPower, Ms.emitRate = ss.emitRate, Ms.gravity = Ys.l.FromArray(ss.gravity), ss.noiseStrength && (Ms.noiseStrength = Ys.l.FromArray(ss.noiseStrength)), Ms.color1 = zs.f.FromArray(ss.color1), Ms.color2 = zs.f.FromArray(ss.color2), Ms.colorDead = zs.f.FromArray(ss.colorDead), Ms.updateSpeed = ss.updateSpeed, Ms.targetStopDuration = ss.targetStopDuration, Ms.blendMode = ss.blendMode, ss.colorGradients)
          for (const Ys of ss.colorGradients) Ms.addColorGradient(Ys.gradient, zs.f.FromArray(Ys.color1), Ys.color2 ? zs.f.FromArray(Ys.color2) : void 0);
        if (ss.rampGradients) {
          for (const qs of ss.rampGradients) Ms.addRampGradient(qs.gradient, zs.c.FromArray(qs.color));
          Ms.useRampGradients = ss.useRampGradients
        }
        if (ss.colorRemapGradients)
          for (const Ys of ss.colorRemapGradients) Ms.addColorRemapGradient(Ys.gradient, void 0 !== Ys.factor1 ? Ys.factor1 : Ys.factor, Ys.factor2);
        if (ss.alphaRemapGradients)
          for (const Ys of ss.alphaRemapGradients) Ms.addAlphaRemapGradient(Ys.gradient, void 0 !== Ys.factor1 ? Ys.factor1 : Ys.factor, Ys.factor2);
        if (ss.sizeGradients)
          for (const Ys of ss.sizeGradients) Ms.addSizeGradient(Ys.gradient, void 0 !== Ys.factor1 ? Ys.factor1 : Ys.factor, Ys.factor2);
        if (ss.angularSpeedGradients)
          for (const Ys of ss.angularSpeedGradients) Ms.addAngularSpeedGradient(Ys.gradient, void 0 !== Ys.factor1 ? Ys.factor1 : Ys.factor, Ys.factor2);
        if (ss.velocityGradients)
          for (const Ys of ss.velocityGradients) Ms.addVelocityGradient(Ys.gradient, void 0 !== Ys.factor1 ? Ys.factor1 : Ys.factor, Ys.factor2);
        if (ss.dragGradients)
          for (const Ys of ss.dragGradients) Ms.addDragGradient(Ys.gradient, void 0 !== Ys.factor1 ? Ys.factor1 : Ys.factor, Ys.factor2);
        if (ss.emitRateGradients)
          for (const Ys of ss.emitRateGradients) Ms.addEmitRateGradient(Ys.gradient, void 0 !== Ys.factor1 ? Ys.factor1 : Ys.factor, Ys.factor2);
        if (ss.startSizeGradients)
          for (const Ys of ss.startSizeGradients) Ms.addStartSizeGradient(Ys.gradient, void 0 !== Ys.factor1 ? Ys.factor1 : Ys.factor, Ys.factor2);
        if (ss.lifeTimeGradients)
          for (const Ys of ss.lifeTimeGradients) Ms.addLifeTimeGradient(Ys.gradient, void 0 !== Ys.factor1 ? Ys.factor1 : Ys.factor, Ys.factor2);
        if (ss.limitVelocityGradients) {
          for (const qs of ss.limitVelocityGradients) Ms.addLimitVelocityGradient(qs.gradient, void 0 !== qs.factor1 ? qs.factor1 : qs.factor, qs.factor2);
          Ms.limitVelocityDamping = ss.limitVelocityDamping
        }
        if (ss.noiseTexture && as) {
          const qs = (0, LM.b)("BABYLON.ProceduralTexture");
          Ms.noiseTexture = qs.Parse(ss.noiseTexture, as, Ps)
        }
        let gs;
        if (ss.particleEmitterType) {
          switch (ss.particleEmitterType.type) {
            case "SphereParticleEmitter":
              gs = new is;
              break;
            case "SphereDirectedParticleEmitter":
              gs = new Ds;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              gs = new Gs;
              break;
            case "ConeDirectedParticleEmitter":
              gs = new Zs;
              break;
            case "CylinderParticleEmitter":
              gs = new ts.i;
              break;
            case "CylinderDirectedParticleEmitter":
              gs = new ts.e;
              break;
            case "HemisphericParticleEmitter":
              gs = new Os;
              break;
            case "PointParticleEmitter":
              gs = new Bs;
              break;
            case "MeshParticleEmitter":
              gs = new Us;
              break;
            case "CustomParticleEmitter":
              gs = new RM;
              break;
            default:
              gs = new Xs.c
          }
          gs.parse(ss.particleEmitterType, as)
        } else gs = new Xs.c, gs.parse(ss, as);
        Ms.particleEmitterType = gs, Ms.startSpriteCellID = ss.startSpriteCellID, Ms.endSpriteCellID = ss.endSpriteCellID, Ms.spriteCellLoop = ss.spriteCellLoop ?? !0, Ms.spriteCellWidth = ss.spriteCellWidth, Ms.spriteCellHeight = ss.spriteCellHeight, Ms.spriteCellChangeSpeed = ss.spriteCellChangeSpeed, Ms.spriteRandomStartCell = ss.spriteRandomStartCell, Ms.disposeOnStop = ss.disposeOnStop ?? !1, Ms.manualEmitCount = ss.manualEmitCount ?? -1
      }
      static Parse(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          as = arguments.length > 4 ? arguments[4] : void 0;
        const bs = ss.name;
        let gs, vs, Fs = null,
          Xs = null;
        if (Ms instanceof lM.d ? gs = Ms : (vs = Ms, gs = vs.hB()), ss.customShader && (0, Ts.e)(gs.createEffectForParticles)) {
          Xs = ss.customShader;
          const Ms = Xs.shaderOptions.defines.length > 0 ? Xs.shaderOptions.defines.join("\n") : "";
          Fs = gs.createEffectForParticles(Xs.shaderPath.fragmentElement, Xs.shaderOptions.uniforms, Xs.shaderOptions.samplers, Ms)
        }
        const ds = new uM(bs, as || ss.capacity, Ms, Fs, ss.isAnimationSheetEnabled);
        if (ds.customShader = Xs, ds._rootUrl = qs, ss.id && (ds.id = ss.id), ss.subEmitters) {
          ds.subEmitters = [];
          for (const Ps of ss.subEmitters) {
            const ss = [];
            for (const as of Ps) ss.push(TM.Parse(as, Ms, qs));
            ds.subEmitters.push(ss)
          }
        }
        if (ss.attractors)
          for (const zs of ss.attractors) {
            const ss = new hM;
            ss.position = Ys.l.FromArray(zs.position), ss.strength = zs.strength, ds.addAttractor(ss)
          }
        return uM._Parse(ss, ds, Ms, qs), ss.textureMask && (ds.textureMask = zs.f.FromArray(ss.textureMask)), ss.worldOffset && (ds.worldOffset = Ys.l.FromArray(ss.worldOffset)), ss.preventAutoStart && (ds.preventAutoStart = ss.preventAutoStart), ss.metadata && (ds.metadata = ss.metadata), Ps || ds.preventAutoStart || ds.start(), ds
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = {};
        if (uM._Serialize(Ms, this, ss), Ms.textureMask = this.textureMask.mbs(), Ms.customShader = this.customShader, Ms.preventAutoStart = this.preventAutoStart, Ms.worldOffset = this.worldOffset.mbs(), this.metadata && (Ms.metadata = this.metadata), this.subEmitters) {
          Ms.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const qs of this._subEmitters) {
            const Ps = [];
            for (const Ms of qs) Ms.particleSystem.doNotSerialize || Ps.push(Ms.serialize(ss));
            Ms.subEmitters.push(Ps)
          }
        }
        if (this._attractors && this._attractors.length) {
          Ms.attractors = [];
          for (const ss of this._attractors) Ms.attractors.push(ss.serialize())
        }
        return Ms
      }
      static _Serialize(ss, Ms, qs) {
        if (ss.name = Ms.name, ss.id = Ms.id, ss.capacity = Ms.getCapacity(), ss.disposeOnStop = Ms.disposeOnStop, ss.manualEmitCount = Ms.manualEmitCount, Ms.emitter.position) {
          const qs = Ms.emitter;
          ss.emitterId = qs.id
        } else {
          const qs = Ms.emitter;
          ss.emitter = qs.mbs()
        }
        if (Ms.particleEmitterType && (ss.particleEmitterType = Ms.particleEmitterType.serialize()), Ms.particleTexture)
          if (qs) ss.texture = Ms.particleTexture.serialize();
          else {
            const qs = Ms.particleTexture;
            ss.textureName = Ms.particleTexture.name, ss.invertY = !!qs._invertY;
            const Ps = {};
            for (const ss of NM) Ps[ss] = qs[ss];
            Ps.samplingMode = qs.samplingMode, ss.textureSettings = Ps
          } ss.isLocal = Ms.isLocal, AM.e.AppendSerializedAnimations(Ms, ss), ss.beginAnimationOnStart = Ms.beginAnimationOnStart, ss.beginAnimationFrom = Ms.beginAnimationFrom, ss.beginAnimationTo = Ms.beginAnimationTo, ss.beginAnimationLoop = Ms.beginAnimationLoop, ss.startDelay = Ms.startDelay, ss.renderingGroupId = Ms.renderingGroupId, ss.isBillboardBased = Ms.isBillboardBased, ss.billboardMode = Ms.billboardMode, ss.minAngularSpeed = Ms.minAngularSpeed, ss.maxAngularSpeed = Ms.maxAngularSpeed, ss.minSize = Ms.minSize, ss.maxSize = Ms.maxSize, ss.minScaleX = Ms.minScaleX, ss.maxScaleX = Ms.maxScaleX, ss.minScaleY = Ms.minScaleY, ss.maxScaleY = Ms.maxScaleY, ss.minEmitPower = Ms.minEmitPower, ss.maxEmitPower = Ms.maxEmitPower, ss.minLifeTime = Ms.minLifeTime, ss.maxLifeTime = Ms.maxLifeTime, ss.emitRate = Ms.emitRate, ss.gravity = Ms.gravity.mbs(), ss.noiseStrength = Ms.noiseStrength.mbs(), ss.color1 = Ms.color1.mbs(), ss.color2 = Ms.color2.mbs(), ss.colorDead = Ms.colorDead.mbs(), ss.updateSpeed = Ms.updateSpeed, ss.targetStopDuration = Ms.targetStopDuration, ss.blendMode = Ms.blendMode, ss.preWarmCycles = Ms.preWarmCycles, ss.preWarmStepOffset = Ms.preWarmStepOffset, ss.minInitialRotation = Ms.minInitialRotation, ss.maxInitialRotation = Ms.maxInitialRotation, ss.startSpriteCellID = Ms.startSpriteCellID, ss.spriteCellLoop = Ms.spriteCellLoop, ss.endSpriteCellID = Ms.endSpriteCellID, ss.spriteCellChangeSpeed = Ms.spriteCellChangeSpeed, ss.spriteCellWidth = Ms.spriteCellWidth, ss.spriteCellHeight = Ms.spriteCellHeight, ss.spriteRandomStartCell = Ms.spriteRandomStartCell, ss.isAnimationSheetEnabled = Ms.isAnimationSheetEnabled, ss.useLogarithmicDepth = Ms.useLogarithmicDepth;
        const Ps = Ms.getColorGradients();
        if (Ps) {
          ss.colorGradients = [];
          for (const Ms of Ps) {
            const qs = {
              gradient: Ms.gradient,
              color1: Ms.color1.mbs()
            };
            Ms.color2 ? qs.color2 = Ms.color2.mbs() : qs.color2 = Ms.color1.mbs(), ss.colorGradients.push(qs)
          }
        }
        const as = Ms.getRampGradients();
        if (as) {
          ss.rampGradients = [];
          for (const Ms of as) {
            const qs = {
              gradient: Ms.gradient,
              color: Ms.color.mbs()
            };
            ss.rampGradients.push(qs)
          }
          ss.useRampGradients = Ms.useRampGradients
        }
        const Ys = Ms.getColorRemapGradients();
        if (Ys) {
          ss.colorRemapGradients = [];
          for (const Ms of Ys) {
            const qs = {
              gradient: Ms.gradient,
              factor1: Ms.factor1
            };
            void 0 !== Ms.factor2 ? qs.factor2 = Ms.factor2 : qs.factor2 = Ms.factor1, ss.colorRemapGradients.push(qs)
          }
        }
        const bs = Ms.getAlphaRemapGradients();
        if (bs) {
          ss.alphaRemapGradients = [];
          for (const Ms of bs) {
            const qs = {
              gradient: Ms.gradient,
              factor1: Ms.factor1
            };
            void 0 !== Ms.factor2 ? qs.factor2 = Ms.factor2 : qs.factor2 = Ms.factor1, ss.alphaRemapGradients.push(qs)
          }
        }
        const gs = Ms.getSizeGradients();
        if (gs) {
          ss.sizeGradients = [];
          for (const Ms of gs) {
            const qs = {
              gradient: Ms.gradient,
              factor1: Ms.factor1
            };
            void 0 !== Ms.factor2 ? qs.factor2 = Ms.factor2 : qs.factor2 = Ms.factor1, ss.sizeGradients.push(qs)
          }
        }
        const vs = Ms.getAngularSpeedGradients();
        if (vs) {
          ss.angularSpeedGradients = [];
          for (const Ms of vs) {
            const qs = {
              gradient: Ms.gradient,
              factor1: Ms.factor1
            };
            void 0 !== Ms.factor2 ? qs.factor2 = Ms.factor2 : qs.factor2 = Ms.factor1, ss.angularSpeedGradients.push(qs)
          }
        }
        const Fs = Ms.getVelocityGradients();
        if (Fs) {
          ss.velocityGradients = [];
          for (const Ms of Fs) {
            const qs = {
              gradient: Ms.gradient,
              factor1: Ms.factor1
            };
            void 0 !== Ms.factor2 ? qs.factor2 = Ms.factor2 : qs.factor2 = Ms.factor1, ss.velocityGradients.push(qs)
          }
        }
        const zs = Ms.getDragGradients();
        if (zs) {
          ss.dragGradients = [];
          for (const Ms of zs) {
            const qs = {
              gradient: Ms.gradient,
              factor1: Ms.factor1
            };
            void 0 !== Ms.factor2 ? qs.factor2 = Ms.factor2 : qs.factor2 = Ms.factor1, ss.dragGradients.push(qs)
          }
        }
        const Xs = Ms.getEmitRateGradients();
        if (Xs) {
          ss.emitRateGradients = [];
          for (const Ms of Xs) {
            const qs = {
              gradient: Ms.gradient,
              factor1: Ms.factor1
            };
            void 0 !== Ms.factor2 ? qs.factor2 = Ms.factor2 : qs.factor2 = Ms.factor1, ss.emitRateGradients.push(qs)
          }
        }
        const ds = Ms.getStartSizeGradients();
        if (ds) {
          ss.startSizeGradients = [];
          for (const Ms of ds) {
            const qs = {
              gradient: Ms.gradient,
              factor1: Ms.factor1
            };
            void 0 !== Ms.factor2 ? qs.factor2 = Ms.factor2 : qs.factor2 = Ms.factor1, ss.startSizeGradients.push(qs)
          }
        }
        const os = Ms.getLifeTimeGradients();
        if (os) {
          ss.lifeTimeGradients = [];
          for (const Ms of os) {
            const qs = {
              gradient: Ms.gradient,
              factor1: Ms.factor1
            };
            void 0 !== Ms.factor2 ? qs.factor2 = Ms.factor2 : qs.factor2 = Ms.factor1, ss.lifeTimeGradients.push(qs)
          }
        }
        const Bs = Ms.getLimitVelocityGradients();
        if (Bs) {
          ss.limitVelocityGradients = [];
          for (const Ms of Bs) {
            const qs = {
              gradient: Ms.gradient,
              factor1: Ms.factor1
            };
            void 0 !== Ms.factor2 ? qs.factor2 = Ms.factor2 : qs.factor2 = Ms.factor1, ss.limitVelocityGradients.push(qs)
          }
          ss.limitVelocityDamping = Ms.limitVelocityDamping
        }
        Ms.noiseTexture && (ss.noiseTexture = Ms.noiseTexture.serialize())
      }
      clone(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = {
          ...this._customWrappers
        };
        let as = null;
        const Ys = this._engine;
        if ((0, Ts.e)(Ys.createEffectForParticles) && null != this.customShader) {
          as = this.customShader;
          const ss = as.shaderOptions.defines.length > 0 ? as.shaderOptions.defines.join("\n") : "",
            Ms = Ys.createEffectForParticles(as.shaderPath.fragmentElement, as.shaderOptions.uniforms, as.shaderOptions.samplers, ss);
          Ps[0] ? Ps[0].effect = Ms : this.setCustomEffect(Ms, 0)
        }
        const bs = this.serialize(qs),
          gs = !1 === qs && this.particleTexture ? this.particleTexture.clone() : null;
        gs && (bs.textureName = void 0);
        const vs = uM.Parse(bs, this._scene || this._engine, this._rootUrl);
        return vs.name = ss, vs.customShader = as, vs._customWrappers = Ps, gs && (vs.particleTexture = gs), void 0 === Ms && (Ms = this.emitter), this.noiseTexture && (vs.noiseTexture = this.noiseTexture.clone()), vs.emitter = Ms, this.preventAutoStart || vs.start(), vs
      }
    }
    uM.BILLBOARDMODE_Y = 2, uM.BILLBOARDMODE_ALL = 7, uM.BILLBOARDMODE_STRETCHED = 8, uM.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let VM = !1;
    VM || (VM = !0, TM._ParseParticleSystem = uM.Parse)
  },
  56566: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      SkyMaterial: () => Gs,
      _MaxColorValueForRenderTarget: () => ts
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(43552),
      bs = qs(40063),
      gs = qs(43819),
      vs = qs(43891),
      Fs = qs(56509),
      zs = qs(44641),
      Xs = qs(43624),
      ds = qs(40115),
      os = qs(43914),
      Bs = qs(43896),
      Os = qs(43876),
      is = qs(43868);
    class Ds extends gs.c {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function ts(ss) {
      switch (ss) {
        case Fs.b.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case Fs.b.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let Gs = (() => {
      var ss;
      let Ms, gs, Fs, ds, Gs, Zs, Us, Qs, Ws, Es, cs, Ss, ps, Hs, Ks, ns = vs.e,
        Is = [],
        ks = [],
        xs = [],
        Ls = [],
        Ts = [],
        ls = [],
        As = [],
        fs = [],
        Rs = [],
        ys = [],
        Cs = [],
        es = [],
        hs = [],
        Ns = [],
        us = [],
        Vs = [],
        ws = [],
        rs = [],
        ms = [],
        sM = [],
        MM = [],
        qM = [],
        PM = [],
        aM = [],
        YM = [],
        bM = [],
        gM = [],
        vM = [],
        FM = [],
        zM = [];
      return ss = class extends ns {
        constructor(ss, Ms) {
          super(ss, Ms, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Ps.m)(this, Is, 1), this.turbidity = ((0, Ps.m)(this, ks), (0, Ps.m)(this, xs, 10)), this.rayleigh = ((0, Ps.m)(this, Ls), (0, Ps.m)(this, Ts, 2)), this.mieCoefficient = ((0, Ps.m)(this, ls), (0, Ps.m)(this, As, .005)), this.mieDirectionalG = ((0, Ps.m)(this, fs), (0, Ps.m)(this, Rs, .8)), this.distance = ((0, Ps.m)(this, ys), (0, Ps.m)(this, Cs, 500)), this.inclination = ((0, Ps.m)(this, es), (0, Ps.m)(this, hs, .49)), this.azimuth = ((0, Ps.m)(this, Ns), (0, Ps.m)(this, us, .25)), this.sunPosition = ((0, Ps.m)(this, Vs), (0, Ps.m)(this, ws, new bs.uB(0, 100, 0))), this.useSunPosition = ((0, Ps.m)(this, rs), (0, Ps.m)(this, ms, !1)), this.cameraOffset = ((0, Ps.m)(this, sM), (0, Ps.m)(this, MM, bs.uB.Zero())), this.up = ((0, Ps.m)(this, qM), (0, Ps.m)(this, PM, bs.uB.Up())), this.dithering = ((0, Ps.m)(this, aM), (0, Ps.m)(this, YM, !1)), this.rawHdrOutput = ((0, Ps.m)(this, bM), (0, Ps.m)(this, gM, !1)), this.cloudiness = ((0, Ps.m)(this, vM), (0, Ps.m)(this, FM, 0)), this._cameraPosition = ((0, Ps.m)(this, zM), bs.uB.Zero()), this._skyOrientation = new bs.Quaternion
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
        isReadyForSubMesh(Ms, qs) {
          const Ps = qs._drawWrapper;
          if (this.isFrozen && Ps.effect && Ps._wasPreviouslyReady) return !0;
          qs.materialDefines || (qs.materialDefines = new Ds);
          const as = qs.materialDefines,
            Ys = this.kN();
          if (this._isReadyForSubMesh(qs)) return !0;
          if ((0, is.cb)(Ms, Ys, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, as, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, is.P)(Ms, as, !0, !1), as.IMAGEPROCESSINGPOSTPROCESS !== Ys.imageProcessingConfiguration.applyByPostProcess && as.markAsMiscDirty(), as.DITHER !== this.dithering && as.markAsMiscDirty(), as.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && as.markAsMiscDirty(), as.isDirty) {
            as.markAsProcessed(), Ys.resetCachedMaterial();
            const Ms = new Bs.e;
            as.FOG && Ms.addFallback(1, "FOG"), as.IMAGEPROCESSINGPOSTPROCESS = Ys.imageProcessingConfiguration.applyByPostProcess, as.DITHER = this.dithering, as.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const Ps = [zs.i.PositionKind];
            as.VERTEXCOLOR && Ps.push(zs.i.ColorKind);
            const bs = "sky",
              gs = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, Os.c)(gs);
            const vs = as.toString();
            qs.setEffect(Ys.hB().createEffect(bs, {
              attributes: Ps,
              uniformsNames: gs,
              uniformBuffersNames: [],
              samplers: [],
              defines: vs,
              fallbacks: Ms,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Ys.hB()), as, this._materialContext)
          }
          return !(!qs.effect || !qs.effect.isReady()) && (as._renderId = Ys.getRenderId(), Ps._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(ss, Ms, qs) {
          const Ps = this.kN(),
            as = qs.materialDefines;
          if (!as) return;
          const Ys = qs.effect;
          if (!Ys) return;
          this._activeEffect = Ys, this.bindOnlyWorldMatrix(ss), this._activeEffect.setMatrix("viewProjection", Ps.getTransformMatrix()), this._mustRebind(Ps, Ys, qs) && ((0, Os.f)(Ys, this, Ps), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, is.o)(as, Ys, Ps)), Ps.fogEnabled && Ms.applyFog && Ps.fogMode !== Xs.e.FOGMODE_NONE && this._activeEffect.setMatrix("view", Ps.getViewMatrix()), (0, is.k)(Ps, Ms, this._activeEffect, this.rawHdrOutput);
          const gs = Ps.activeCamera;
          if (gs) {
            const ss = gs.getWorldMatrix();
            this._cameraPosition.x = ss.m[12], this._cameraPosition.y = ss.m[13], this._cameraPosition.z = ss.m[14], this._activeEffect.setVector3("cameraPosition", bs.TmpVectors.uB[0].uL(this._cameraPosition).Mzs(Ps.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const ss = Ps.hB()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", ts(ss?.texture?.type))
          }
          if (!this.useSunPosition) {
            const ss = Math.PI * (this.inclination - .5),
              Ms = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Ms) * Math.cos(ss), this.sunPosition.y = this.distance * Math.sin(-ss), this.sunPosition.z = this.distance * Math.sin(Ms) * Math.cos(ss), bs.Quaternion.FromUnitVectorsToRef(bs.uB.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Ms, this._activeEffect, qs)
        }
        getAnimatables() {
          return []
        }
        dispose(ss) {
          super.dispose(ss)
        }
        clone(Ms) {
          return Ys.e.Clone((() => new ss(Ms, this.kN())), this)
        }
        serialize() {
          const ss = super.serialize();
          return ss.customType = "BABYLON.SkyMaterial", ss
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Ms, qs, Ps) {
          return Ys.e.Parse((() => new ss(Ms.name, qs)), Ms, qs, Ps)
        }
      }, (() => {
        const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(ns[Symbol.metadata] ?? null) : void 0;
        Ms = [(0, as.M)()], gs = [(0, as.M)()], Fs = [(0, as.M)()], ds = [(0, as.M)()], Gs = [(0, as.M)()], Zs = [(0, as.M)()], Us = [(0, as.M)()], Qs = [(0, as.M)()], Ws = [(0, as.L)()], Es = [(0, as.M)()], cs = [(0, as.L)()], Ss = [(0, as.L)()], ps = [(0, as.M)()], Hs = [(0, as.M)()], Ks = [(0, as.M)()], (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: ss => "luminance" in ss,
            get: ss => ss.luminance,
            set: (ss, Ms) => {
              ss.luminance = Ms
            }
          },
          metadata: qs
        }, Is, ks), (0, Ps.i)(null, null, gs, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: ss => "turbidity" in ss,
            get: ss => ss.turbidity,
            set: (ss, Ms) => {
              ss.turbidity = Ms
            }
          },
          metadata: qs
        }, xs, Ls), (0, Ps.i)(null, null, Fs, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: ss => "rayleigh" in ss,
            get: ss => ss.rayleigh,
            set: (ss, Ms) => {
              ss.rayleigh = Ms
            }
          },
          metadata: qs
        }, Ts, ls), (0, Ps.i)(null, null, ds, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: ss => "mieCoefficient" in ss,
            get: ss => ss.mieCoefficient,
            set: (ss, Ms) => {
              ss.mieCoefficient = Ms
            }
          },
          metadata: qs
        }, As, fs), (0, Ps.i)(null, null, Gs, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: ss => "mieDirectionalG" in ss,
            get: ss => ss.mieDirectionalG,
            set: (ss, Ms) => {
              ss.mieDirectionalG = Ms
            }
          },
          metadata: qs
        }, Rs, ys), (0, Ps.i)(null, null, Zs, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: ss => "distance" in ss,
            get: ss => ss.distance,
            set: (ss, Ms) => {
              ss.distance = Ms
            }
          },
          metadata: qs
        }, Cs, es), (0, Ps.i)(null, null, Us, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: ss => "inclination" in ss,
            get: ss => ss.inclination,
            set: (ss, Ms) => {
              ss.inclination = Ms
            }
          },
          metadata: qs
        }, hs, Ns), (0, Ps.i)(null, null, Qs, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: ss => "azimuth" in ss,
            get: ss => ss.azimuth,
            set: (ss, Ms) => {
              ss.azimuth = Ms
            }
          },
          metadata: qs
        }, us, Vs), (0, Ps.i)(null, null, Ws, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: ss => "sunPosition" in ss,
            get: ss => ss.sunPosition,
            set: (ss, Ms) => {
              ss.sunPosition = Ms
            }
          },
          metadata: qs
        }, ws, rs), (0, Ps.i)(null, null, Es, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSunPosition" in ss,
            get: ss => ss.useSunPosition,
            set: (ss, Ms) => {
              ss.useSunPosition = Ms
            }
          },
          metadata: qs
        }, ms, sM), (0, Ps.i)(null, null, cs, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "cameraOffset" in ss,
            get: ss => ss.cameraOffset,
            set: (ss, Ms) => {
              ss.cameraOffset = Ms
            }
          },
          metadata: qs
        }, MM, qM), (0, Ps.i)(null, null, Ss, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: ss => "up" in ss,
            get: ss => ss.up,
            set: (ss, Ms) => {
              ss.up = Ms
            }
          },
          metadata: qs
        }, PM, aM), (0, Ps.i)(null, null, ps, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: ss => "dithering" in ss,
            get: ss => ss.dithering,
            set: (ss, Ms) => {
              ss.dithering = Ms
            }
          },
          metadata: qs
        }, YM, bM), (0, Ps.i)(null, null, Hs, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: ss => "rawHdrOutput" in ss,
            get: ss => ss.rawHdrOutput,
            set: (ss, Ms) => {
              ss.rawHdrOutput = Ms
            }
          },
          metadata: qs
        }, gM, vM), (0, Ps.i)(null, null, Ks, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: ss => "cloudiness" in ss,
            get: ss => ss.cloudiness,
            set: (ss, Ms) => {
              ss.cloudiness = Ms
            }
          },
          metadata: qs
        }, FM, zM), qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: qs
        })
      })(), ss._ShaderLoader = new os.c((() => [qs.e(682).then((() => qs(67361))), qs.e(675).then((() => qs(67369)))]), (() => [qs.e(699).then((() => qs(67371))), qs.e(693).then((() => qs(67375)))])), ss
    })();
    (0, ds.e)("BABYLON.SkyMaterial", Gs)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);