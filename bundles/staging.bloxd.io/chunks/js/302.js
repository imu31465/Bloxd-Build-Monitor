export const id = 302;
export const ids = [302];
export const modules = {
  56509: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(43692),
      os = ts(56514);
    class Es {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = ts, this.Tps = [], this._maxBlockCapacity = Cs || 64, this._selectionContent = new ks.c(1024), this._creationFunc = ss
      }
      update(ss, Cs, ts) {
        os.e._CreateBlocks(ss, Cs, ts, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      zOs(ss) {
        for (let Cs = 0; Cs < this.blocks.length; Cs++) {
          this.blocks[Cs].addEntry(ss)
        }
      }
      lN(ss) {
        for (let Cs = 0; Cs < this.blocks.length; Cs++) {
          this.blocks[Cs].removeEntry(ss)
        }
      }
      select(ss, Cs) {
        this._selectionContent.reset();
        for (let ts = 0; ts < this.blocks.length; ts++) {
          this.blocks[ts].select(ss, this._selectionContent, Cs)
        }
        return Cs ? this._selectionContent.concat(this.Tps) : this._selectionContent.concatWithNoDuplicate(this.Tps), this._selectionContent
      }
      intersects(ss, Cs, ts) {
        this._selectionContent.reset();
        for (let ks = 0; ks < this.blocks.length; ks++) {
          this.blocks[ks].intersects(ss, Cs, this._selectionContent, ts)
        }
        return ts ? this._selectionContent.concat(this.Tps) : this._selectionContent.concatWithNoDuplicate(this.Tps), this._selectionContent
      }
      intersectsRay(ss) {
        this._selectionContent.reset();
        for (let Cs = 0; Cs < this.blocks.length; Cs++) {
          this.blocks[Cs].intersectsRay(ss, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.Tps), this._selectionContent
      }
    }
    Es.CreationFuncForMeshes = (ss, Cs) => {
      const ts = ss.P_();
      !ss.isBlocked && ts.boundingBox.intersectsMinMax(Cs.Pps, Cs.Eps) && Cs.entries.push(ss)
    }, Es.CreationFuncForSubMeshes = (ss, Cs) => {
      ss.P_().boundingBox.intersectsMinMax(Cs.Pps, Cs.Eps) && Cs.entries.push(ss)
    }
  },
  56514: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es
    });
    var ks = ts(40170),
      os = ts(43863);
    class Es {
      constructor(ss, Cs, ts, ks, os, Es) {
        this.entries = [], this.Mps = new Array, this._capacity = ts, this._depth = ks, this._maxDepth = os, this._creationFunc = Es, this._minPoint = ss, this._maxPoint = Cs, this.Mps.push(ss.clone()), this.Mps.push(Cs.clone()), this.Mps.push(ss.clone()), this.Mps[2].x = Cs.x, this.Mps.push(ss.clone()), this.Mps[3].y = Cs.y, this.Mps.push(ss.clone()), this.Mps[4].z = Cs.z, this.Mps.push(Cs.clone()), this.Mps[5].z = ss.z, this.Mps.push(Cs.clone()), this.Mps[6].x = ss.x, this.Mps.push(Cs.clone()), this.Mps[7].y = ss.y
      }
      get capacity() {
        return this._capacity
      }
      get Pps() {
        return this._minPoint
      }
      get Eps() {
        return this._maxPoint
      }
      addEntry(ss) {
        if (this.blocks)
          for (let Cs = 0; Cs < this.blocks.length; Cs++) {
            this.blocks[Cs].addEntry(ss)
          } else this._creationFunc(ss, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(ss) {
        if (this.blocks) {
          for (let Cs = 0; Cs < this.blocks.length; Cs++) {
            this.blocks[Cs].removeEntry(ss)
          }
          return
        }
        const Cs = this.entries.indexOf(ss);
        Cs > -1 && this.entries.splice(Cs, 1)
      }
      addEntries(ss) {
        for (let Cs = 0; Cs < ss.length; Cs++) {
          const ts = ss[Cs];
          this.addEntry(ts)
        }
      }
      select(ss, Cs, ts) {
        if (os.c.IsInFrustum(this.Mps, ss)) {
          if (this.blocks) {
            for (let ks = 0; ks < this.blocks.length; ks++) {
              this.blocks[ks].select(ss, Cs, ts)
            }
            return
          }
          ts ? Cs.concat(this.entries) : Cs.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(ss, Cs, ts, ks) {
        if (os.c.IntersectsSphere(this._minPoint, this._maxPoint, ss, Cs)) {
          if (this.blocks) {
            for (let os = 0; os < this.blocks.length; os++) {
              this.blocks[os].intersects(ss, Cs, ts, ks)
            }
            return
          }
          ks ? ts.concat(this.entries) : ts.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(ss, Cs) {
        if (ss.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let ts = 0; ts < this.blocks.length; ts++) {
              this.blocks[ts].intersectsRay(ss, Cs)
            }
            return
          }
          Cs.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Es._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(ss, Cs, ts, os, Ps, Os, zs, hs) {
        zs.blocks = new Array;
        const ps = new ks.r((Cs.x - ss.x) / 2, (Cs.y - ss.y) / 2, (Cs.z - ss.z) / 2);
        for (let ks = 0; ks < 2; ks++)
          for (let Cs = 0; Cs < 2; Cs++)
            for (let xs = 0; xs < 2; xs++) {
              const Ds = ss.add(ps.multiplyByFloats(ks, Cs, xs)),
                qs = ss.add(ps.multiplyByFloats(ks + 1, Cs + 1, xs + 1)),
                fs = new Es(Ds, qs, os, Ps + 1, Os, hs);
              fs.addEntries(ts), zs.blocks.push(fs)
            }
      }
    }
  },
  56523: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps
    });
    var ks = ts(43680),
      os = ts(40170),
      Es = ts(43995),
      Ps = ts(56465),
      Os = ts(43738),
      zs = ts(40194),
      hs = ts(56509);
    class ps {
      constructor(ss) {
        this.name = Os.c.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Ps.F(os.r.Zero(), new os.r(1, 1, 1)), (ss = ss || zs.e.LastCreatedScene) && (this.fT = ss, this.fT.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.fT.getActiveSubMeshCandidates = ss => this.getActiveSubMeshCandidates(ss), this.fT.getCollidingSubMeshCandidates = (ss, Cs) => this.getCollidingSubMeshCandidates(ss, Cs), this.fT.getIntersectingSubMeshCandidates = (ss, Cs) => this.getIntersectingSubMeshCandidates(ss, Cs))
      }
      register() {
        this.fT.onMeshRemovedObservable.add((ss => {
          const Cs = this.fT.selectionOctree;
          if (void 0 !== Cs && null !== Cs) {
            const ts = Cs.Tps.indexOf(ss); - 1 !== ts && Cs.Tps.splice(ts, 1)
          }
        })), this.fT.onMeshImportedObservable.add((ss => {
          const Cs = this.fT.selectionOctree;
          void 0 !== Cs && null !== Cs && Cs.zOs(ss)
        }))
      }
      getActiveMeshCandidates() {
        return this.fT.vps?.select(this.fT.frustumPlanes) || this.fT._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(ss) {
        if (ss._submeshesOctree && ss.useOctreeForRenderingSelection) {
          return ss._submeshesOctree.select(this.fT.frustumPlanes)
        }
        return this.fT._getDefaultSubMeshCandidates(ss)
      }
      getIntersectingSubMeshCandidates(ss, Cs) {
        if (ss._submeshesOctree && ss.useOctreeForPicking) {
          Ps.F.TransformToRef(Cs, ss.getWorldMatrix(), this._tempRay);
          return ss._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.fT._getDefaultSubMeshCandidates(ss)
      }
      getCollidingSubMeshCandidates(ss, Cs) {
        if (ss._submeshesOctree && ss.useOctreeForCollisions) {
          const ts = Cs._velocityWorldLength + Math.max(Cs._radius.x, Cs._radius.y, Cs._radius.z);
          return ss._submeshesOctree.intersects(Cs._basePointWorld, ts)
        }
        return this.fT._getDefaultSubMeshCandidates(ss)
      }
      rebuild() {}
      dispose() {}
    }
    let xs = !1;
    xs || (xs = !0, ks.h.prototype.createOrUpdateSelectionOctree = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        ts = this._getComponent(Os.c.NAME_OCTREE);
      ts || (ts = new ps(this), this.WPs(ts)), this.vps || (this.vps = new hs.c(hs.c.CreationFuncForMeshes, ss, Cs));
      const ks = this.getWorldExtends();
      return this.vps.update(ks.min, ks.max, this.meshes), this.vps
    }, Object.defineProperty(ks.h.prototype, "selectionOctree", {
      get: function() {
        return this.vps
      },
      enumerable: !0,
      configurable: !0
    }), Es.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const ts = this.JY();
      let ks = ts._getComponent(Os.c.NAME_OCTREE);
      ks || (ks = new ps(ts), ts.WPs(ks)), this._submeshesOctree || (this._submeshesOctree = new hs.c(hs.c.CreationFuncForSubMeshes, ss, Cs)), this.computeWorldMatrix(!0);
      const os = this.P_().boundingBox;
      return this._submeshesOctree.update(os.minimumWorld, os.maximumWorld, this.sK), this._submeshesOctree
    })
  },
  56465: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => vs,
      F: () => xs,
      e: () => Fs,
      g: () => Hs,
      j: () => fs,
      n: () => qs,
      p: () => Gs,
      q: () => Vs,
      u: () => ns,
      x: () => ls
    });
    var ks = ts(40179),
      os = ts(40170),
      Es = ts(40182),
      Ps = ts(43856),
      Os = ts(43714),
      zs = ts(40194),
      hs = ts(43758);
    const ps = {
      internalPickerForMesh: void 0
    };
    class xs {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ks.d;
        this.origin = ss, this.direction = Cs, this.length = ts, this.epsilon = os
      }
      clone() {
        return new xs(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const ks = xs._TmpVector3[0].Bks(ss.x - ts, ss.y - ts, ss.z - ts),
          os = xs._TmpVector3[1].Bks(Cs.x + ts, Cs.y + ts, Cs.z + ts);
        let Es, Ps, Os, zs, hs = 0,
          ps = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < ks.x || this.origin.x > os.x) return !1
        } else if (Es = 1 / this.direction.x, Ps = (ks.x - this.origin.x) * Es, Os = (os.x - this.origin.x) * Es, Os === -1 / 0 && (Os = 1 / 0), Ps > Os && (zs = Ps, Ps = Os, Os = zs), hs = Math.max(Ps, hs), ps = Math.min(Os, ps), hs > ps) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < ks.y || this.origin.y > os.y) return !1
        } else if (Es = 1 / this.direction.y, Ps = (ks.y - this.origin.y) * Es, Os = (os.y - this.origin.y) * Es, Os === -1 / 0 && (Os = 1 / 0), Ps > Os && (zs = Ps, Ps = Os, Os = zs), hs = Math.max(Ps, hs), ps = Math.min(Os, ps), hs > ps) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < ks.z || this.origin.z > os.z) return !1
        } else if (Es = 1 / this.direction.z, Ps = (ks.z - this.origin.z) * Es, Os = (os.z - this.origin.z) * Es, Os === -1 / 0 && (Os = 1 / 0), Ps > Os && (zs = Ps, Ps = Os, Os = zs), hs = Math.max(Ps, hs), ps = Math.min(Os, ps), hs > ps) return !1;
        return !0
      }
      intersectsBox(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(ss.minimum, ss.maximum, Cs)
      }
      intersectsSphere(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ts = ss.center.x - this.origin.x,
          ks = ss.center.y - this.origin.y,
          os = ss.center.z - this.origin.z,
          Es = ts * ts + ks * ks + os * os,
          Ps = ss.radius + Cs,
          Os = Ps * Ps;
        if (Es <= Os) return !0;
        const zs = ts * this.direction.x + ks * this.direction.y + os * this.direction.z;
        if (zs < 0) return !1;
        return Es - zs * zs <= Os
      }
      intersectsTriangle(ss, Cs, ts) {
        const ks = xs._TmpVector3[0],
          Es = xs._TmpVector3[1],
          Os = xs._TmpVector3[2],
          zs = xs._TmpVector3[3],
          hs = xs._TmpVector3[4];
        Cs.subtractToRef(ss, ks), ts.subtractToRef(ss, Es), os.r.CrossToRef(this.direction, Es, Os);
        const ps = os.r.Dot(ks, Os);
        if (0 === ps) return null;
        const Ds = 1 / ps;
        this.origin.subtractToRef(ss, zs);
        const qs = os.r.Dot(zs, Os) * Ds;
        if (qs < -this.epsilon || qs > 1 + this.epsilon) return null;
        os.r.CrossToRef(zs, ks, hs);
        const fs = os.r.Dot(this.direction, hs) * Ds;
        if (fs < -this.epsilon || qs + fs > 1 + this.epsilon) return null;
        const Hs = os.r.Dot(Es, hs) * Ds;
        return Hs > this.length || Hs < 0 ? null : new Ps.e(1 - qs - fs, qs, Hs)
      }
      intersectsPlane(ss) {
        let Cs;
        const ts = os.r.Dot(ss.normal, this.direction);
        if (Math.abs(ts) < 9.99999997475243e-7) return null;
        {
          const ks = os.r.Dot(ss.normal, this.origin);
          return Cs = (-ss.d - ks) / ts, Cs < 0 ? Cs < -9.99999997475243e-7 ? null : 0 : Cs
        }
      }
      intersectsAxis(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (ss) {
          case "y": {
            const ss = (this.origin.y - Cs) / this.direction.y;
            return ss > 0 ? null : new os.r(this.origin.x + this.direction.x * -ss, Cs, this.origin.z + this.direction.z * -ss)
          }
          case "x": {
            const ss = (this.origin.x - Cs) / this.direction.x;
            return ss > 0 ? null : new os.r(Cs, this.origin.y + this.direction.y * -ss, this.origin.z + this.direction.z * -ss)
          }
          case "z": {
            const ss = (this.origin.z - Cs) / this.direction.z;
            return ss > 0 ? null : new os.r(this.origin.x + this.direction.x * -ss, this.origin.y + this.direction.y * -ss, Cs)
          }
          default:
            return null
        }
      }
      Jps(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Es = arguments.length > 4 ? arguments[4] : void 0,
          Ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Os = os.j.Matrix[0];
        return ss.getWorldMatrix().invertToRef(Os), this._tmpRay ? xs.TransformToRef(this, Os, this._tmpRay) : this._tmpRay = xs.Transform(this, Os), ss.intersects(this._tmpRay, Cs, ts, ks, Es, Ps)
      }
      intersectsMeshes(ss, Cs, ts) {
        ts ? ts.length = 0 : ts = [];
        for (let ks = 0; ks < ss.length; ks++) {
          const os = this.Jps(ss[ks], Cs);
          os.hit && ts.push(os)
        }
        return ts.sort(this._comparePickingInfo), ts
      }
      _comparePickingInfo(ss, Cs) {
        return ss.distance < Cs.distance ? -1 : ss.distance > Cs.distance ? 1 : 0
      }
      intersectionSegment(ss, Cs, ts) {
        const ks = this.origin,
          Es = os.j.pH[0],
          Ps = os.j.pH[1],
          Os = os.j.pH[2],
          zs = os.j.pH[3];
        Cs.subtractToRef(ss, Es), this.direction.scaleToRef(xs._Rayl, Os), ks.addToRef(Os, Ps), ss.subtractToRef(ks, zs);
        const hs = os.r.Dot(Es, Es),
          ps = os.r.Dot(Es, Os),
          Ds = os.r.Dot(Os, Os),
          qs = os.r.Dot(Es, zs),
          fs = os.r.Dot(Os, zs),
          Hs = hs * Ds - ps * ps;
        let Ts, Ms, ws = Hs,
          Xs = Hs;
        Hs < xs._Smallnum ? (Ts = 0, ws = 1, Ms = fs, Xs = Ds) : (Ts = ps * fs - Ds * qs, Ms = hs * fs - ps * qs, Ts < 0 ? (Ts = 0, Ms = fs, Xs = Ds) : Ts > ws && (Ts = ws, Ms = fs + ps, Xs = Ds)), Ms < 0 ? (Ms = 0, -qs < 0 ? Ts = 0 : -qs > hs ? Ts = ws : (Ts = -qs, ws = hs)) : Ms > Xs && (Ms = Xs, -qs + ps < 0 ? Ts = 0 : -qs + ps > hs ? Ts = ws : (Ts = -qs + ps, ws = hs));
        const As = Math.abs(Ts) < xs._Smallnum ? 0 : Ts / ws,
          Ss = Math.abs(Ms) < xs._Smallnum ? 0 : Ms / Xs,
          us = os.j.pH[4];
        Os.scaleToRef(Ss, us);
        const ns = os.j.pH[5];
        Es.scaleToRef(As, ns), ns.addInPlace(zs);
        const vs = os.j.pH[6];
        ns.subtractToRef(us, vs);
        return Ss > 0 && Ss <= this.length && vs.lengthSquared() < ts * ts ? ns.length() : -1
      }
      update(ss, Cs, ts, ks, Es, Ps, Os) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          xs._RayDistant || (xs._RayDistant = xs.Zero()), xs._RayDistant.unprojectRayToRef(ss, Cs, ts, ks, os.b.IdentityReadOnly, Ps, Os);
          const zs = os.j.Matrix[0];
          Es.invertToRef(zs), xs.TransformToRef(xs._RayDistant, zs, this)
        } else this.unprojectRayToRef(ss, Cs, ts, ks, Es, Ps, Os);
        return this
      }
      static Zero() {
        return new xs(os.r.Zero(), os.r.Zero())
      }
      static CreateNew(ss, Cs, ts, ks, os, Es, Ps) {
        return xs.Zero().update(ss, Cs, ts, ks, os, Es, Ps)
      }
      static CreateNewFromTo(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : os.b.IdentityReadOnly;
        const ks = new xs(new os.r(0, 0, 0), new os.r(0, 0, 0));
        return xs.CreateFromToToRef(ss, Cs, ks, ts)
      }
      static CreateFromToToRef(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : os.b.IdentityReadOnly;
        ts.origin.UW(ss);
        const Es = Cs.subtractToRef(ss, ts.direction),
          Ps = Math.sqrt(Es.x * Es.x + Es.y * Es.y + Es.z * Es.z);
        return ts.length = Ps, ts.direction.normalize(), xs.TransformToRef(ts, ks, ts)
      }
      static Transform(ss, Cs) {
        const ts = new xs(new os.r(0, 0, 0), new os.r(0, 0, 0));
        return xs.TransformToRef(ss, Cs, ts), ts
      }
      static TransformToRef(ss, Cs, ts) {
        os.r.TransformCoordinatesToRef(ss.origin, Cs, ts.origin), os.r.TransformNormalToRef(ss.direction, Cs, ts.direction), ts.length = ss.length, ts.epsilon = ss.epsilon;
        const ks = ts.direction,
          Es = ks.length();
        if (0 !== Es && 1 !== Es) {
          const ss = 1 / Es;
          ks.x *= ss, ks.y *= ss, ks.z *= ss, ts.length *= Es
        }
        return ts
      }
      unprojectRayToRef(ss, Cs, ts, ks, Es, Ps, Os) {
        const hs = os.j.Matrix[0];
        Es.multiplyToRef(Ps, hs), hs.multiplyToRef(Os, hs), hs.invert();
        const ps = zs.e.LastCreatedEngine,
          xs = os.j.pH[0];
        xs.x = ss / ts * 2 - 1, xs.y = -(Cs / ks * 2 - 1), xs.z = ps?.hOs ? 1 : ps?.isNDCHalfZRange ? 0 : -1;
        const Ds = os.j.pH[1].Bks(xs.x, xs.y, 1 - 1e-8),
          qs = os.j.pH[2],
          fs = os.j.pH[3];
        os.r.TransformCoordinatesToRef(xs, hs, qs), os.r.TransformCoordinatesToRef(Ds, hs, fs), this.origin.UW(qs), fs.subtractToRef(qs, this.direction), this.direction.normalize()
      }
    }

    function Ds(ss, Cs, ts, ks, os) {
      let Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Ps = xs.Zero();
      return qs(ss, Cs, ts, ks, Ps, os, Es), Ps
    }

    function qs(ss, Cs, ts, ks, Es, Ps) {
      let Os = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        zs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const hs = ss.zH();
      if (!Ps && !(Ps = ss.activeCamera) && !(Ps = ss.cameraToUseForPointers)) return ss;
      const ps = Ps.viewport,
        xs = hs.getRenderHeight(),
        {
          x: Ds,
          y: qs,
          width: fs,
          height: Hs
        } = ps.toGlobal(hs.getRenderWidth(), xs),
        Ts = 1 / hs.getHardwareScalingLevel();
      return Cs = Cs * Ts - Ds, ts = ts * Ts - (xs - qs - Hs), Es.update(Cs, ts, fs, Hs, ks || os.b.IdentityReadOnly, Os ? os.b.IdentityReadOnly : Ps.getViewMatrix(), Ps.getProjectionMatrix(), zs), ss
    }

    function fs(ss, Cs, ts, ks) {
      const os = xs.Zero();
      return Hs(ss, Cs, ts, os, ks), os
    }

    function Hs(ss, Cs, ts, ks, Es) {
      if (!Os.c) return ss;
      const Ps = ss.zH();
      if (!Es && !(Es = ss.activeCamera) && !(Es = ss.cameraToUseForPointers)) throw new Error("Active camera not set");
      const zs = Es.viewport,
        hs = Ps.getRenderHeight(),
        {
          x: ps,
          y: xs,
          width: Ds,
          height: qs
        } = zs.toGlobal(Ps.getRenderWidth(), hs),
        fs = os.b.Identity(),
        Hs = 1 / Ps.getHardwareScalingLevel();
      return Cs = Cs * Hs - ps, ts = ts * Hs - (hs - xs - qs), ks.update(Cs, ts, Ds, qs, fs, fs, Es.getProjectionMatrix()), ss
    }

    function Ts(ss, Cs, ts, ks, os, Es, Ps, Os) {
      return Ms(ss, ts, ks, Cs(ks, ts.enableDistantPicking), os, Es, Ps, Os)
    }

    function Ms(ss, Cs, ts, ks, os, Es, Ps, Os) {
      const zs = Cs.intersects(ks, os, Ps, Es, ts, Os);
      return zs && zs.hit ? !os && null != ss && zs.distance >= ss.distance ? null : zs : null
    }

    function ws(ss, Cs) {
      return "InstancedLinesMesh" === ss || "LinesMesh" === ss ? Cs.intersectionThreshold : 0
    }

    function Xs(ss) {
      const Cs = ss.getClassName();
      if ("GreasedLineMesh" === Cs) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const ts = ss.rawBoundingInfo;
      return {
        rawBoundingInfo: ts,
        intersectionThreshold: ts ? ws(Cs, ss) : 0
      }
    }

    function As(ss, Cs, ts, ks, os) {
      const Es = ss(ts, Cs.enableDistantPicking);
      return Es.intersectsSphere(ks.Vps, os) && Es.intersectsBox(ks.boundingBox, os) ? Es : null
    }

    function Ss(ss, Cs, ts, ks, Es, Ps) {
      let zs = null;
      const hs = !!(ss.activeCameras && ss.activeCameras.length > 1 && ss.cameraToUseForPointers !== ss.activeCamera),
        xs = ss.cameraToUseForPointers || ss.activeCamera,
        Ds = ps.internalPickerForMesh || Ts,
        qs = Ds === Ts;
      for (let Os = 0; Os < ss.meshes.length; Os++) {
        const ps = ss.meshes[Os];
        if (ts) {
          if (!ts(ps, -1)) continue
        } else if (!ps.isEnabled() || !ps.isVisible || !ps.TT) continue;
        const fs = hs && ps.isWorldMatrixCameraDependent(),
          Hs = ps.computeWorldMatrix(fs, xs);
        if (ps.hasThinInstances && ps.AEs) {
          const ss = Ds(zs, Cs, ps, Hs, !0, !0, Ps);
          if (ss) {
            if (Es) return ss;
            const {
              rawBoundingInfo: Os,
              intersectionThreshold: hs
            } = Xs(ps), xs = ps._thinInstanceDataStorage.matrixData;
            if (xs) {
              const ss = os.j.Matrix[0],
                fs = os.j.Matrix[1],
                Ts = Math.min(ps.zks, xs.length >> 4);
              for (let ws = 0; ws < Ts; ws++) {
                if (ts && !ts(ps, ws)) continue;
                os.b.FromArrayToRef(xs, ws << 4, ss), ss.multiplyToRef(Hs, fs);
                const Ts = qs && Os ? As(Cs, ps, fs, Os, hs) : null;
                if (qs && Os && !Ts) continue;
                const Xs = qs && Ts ? Ms(zs, ps, fs, Ts, ks, Es, Ps, !0) : Ds(zs, Cs, ps, fs, ks, Es, Ps, !0);
                if (Xs && (zs = Xs, zs.thinInstanceIndex = ws, ks)) return zs
              }
            }
          }
        } else {
          const ss = Ds(zs, Cs, ps, Hs, ks, Es, Ps);
          if (ss && (zs = ss, ks)) return zs
        }
      }
      return zs || new Os.c
    }

    function us(ss, Cs, ts, ks) {
      if (!Os.c) return null;
      const Es = [],
        Ps = !!(ss.activeCameras && ss.activeCameras.length > 1 && ss.cameraToUseForPointers !== ss.activeCamera),
        zs = ss.cameraToUseForPointers || ss.activeCamera,
        hs = ps.internalPickerForMesh || Ts,
        xs = hs === Ts;
      for (let Os = 0; Os < ss.meshes.length; Os++) {
        const ps = ss.meshes[Os];
        if (ts) {
          if (!ts(ps, -1)) continue
        } else if (!ps.isEnabled() || !ps.isVisible || !ps.TT) continue;
        const Ds = Ps && ps.isWorldMatrixCameraDependent(),
          qs = ps.computeWorldMatrix(Ds, zs);
        if (ps.hasThinInstances && ps.AEs) {
          if (hs(null, Cs, ps, qs, !0, !0, ks)) {
            const {
              rawBoundingInfo: ss,
              intersectionThreshold: Ps
            } = Xs(ps), Os = ps._thinInstanceDataStorage.matrixData;
            if (Os) {
              const zs = os.j.Matrix[0],
                Ds = os.j.Matrix[1],
                fs = Math.min(ps.zks, Os.length >> 4);
              for (let Hs = 0; Hs < fs; Hs++) {
                if (ts && !ts(ps, Hs)) continue;
                os.b.FromArrayToRef(Os, Hs << 4, zs), zs.multiplyToRef(qs, Ds);
                const fs = xs && ss ? As(Cs, ps, Ds, ss, Ps) : null;
                if (xs && ss && !fs) continue;
                const Ts = xs && fs ? Ms(null, ps, Ds, fs, !1, !1, ks, !0) : hs(null, Cs, ps, Ds, !1, !1, ks, !0);
                Ts && (Ts.thinInstanceIndex = Hs, Es.push(Ts))
              }
            }
          }
        } else {
          const ss = hs(null, Cs, ps, qs, !1, !1, ks);
          ss && Es.push(ss)
        }
      }
      return Es
    }

    function ns(ss, Cs, ts, ks, Es, Ps) {
      if (!Os.c) return null;
      const zs = Ss(ss, (ks => (ss._tempPickingRay || (ss._tempPickingRay = xs.Zero()), qs(ss, Cs, ts, ks, ss._tempPickingRay, Ps || null), ss._tempPickingRay)), ks, Es, !0);
      return zs && (zs.ray = Ds(ss, Cs, ts, os.b.Identity(), Ps || null)), zs
    }

    function vs(ss, Cs, ts, ks, Es, Ps, Os) {
      const zs = Ss(ss, ((ks, os) => (ss._tempPickingRay || (ss._tempPickingRay = xs.Zero()), qs(ss, Cs, ts, ks, ss._tempPickingRay, Ps || null, !1, os), ss._tempPickingRay)), ks, Es, !1, Os);
      return zs && (zs.ray = Ds(ss, Cs, ts, os.b.Identity(), Ps || null)), zs
    }

    function ls(ss, Cs, ts, ks, Es) {
      const Ps = Ss(ss, (ts => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = os.b.Identity()), ts.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = xs.Zero()), xs.TransformToRef(Cs, ss._pickWithRayInverseMatrix, ss._cachedRayForTransform), ss._cachedRayForTransform)), ts, ks, !1, Es);
      return Ps && (Ps.ray = Cs), Ps
    }

    function Vs(ss, Cs, ts, ks, os, Es) {
      return us(ss, (ks => Ds(ss, Cs, ts, ks, os || null)), ks, Es)
    }

    function Gs(ss, Cs, ts, ks) {
      return us(ss, (ts => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = os.b.Identity()), ts.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = xs.Zero()), xs.TransformToRef(Cs, ss._pickWithRayInverseMatrix, ss._cachedRayForTransform), ss._cachedRayForTransform)), ts, ks)
    }

    function as(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        ks = arguments.length > 3 ? arguments[3] : void 0,
        Es = arguments.length > 4 ? arguments[4] : void 0;
      ks || (ks = ss.getWorldMatrix()), Cs.length = ts, Es ? Cs.origin.UW(Es) : Cs.origin.UW(ss.position);
      const Ps = os.j.pH[2];
      Ps.set(0, 0, ss._scene.useRightHandedSystem ? -1 : 1);
      const Os = os.j.pH[3];
      return os.r.TransformNormalToRef(Ps, ks, Os), os.r.NormalizeToRef(Os, Cs.direction), Cs
    }

    function Fs(ss, Cs) {
      Cs && (Cs.prototype.getForwardRay = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        return as(this, new xs(os.r.Zero(), os.r.Zero(), ss), ss, Cs, ts)
      }, Cs.prototype.getForwardRayToRef = function(ss) {
        return as(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), ss && (hs.d._IsPickingAvailable = !0, ss.prototype.createPickingRay = function(ss, Cs, ts, ks) {
        return Ds(this, ss, Cs, ts, ks, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    xs._TmpVector3 = (0, Es.b)(6, os.r.Zero), xs._RayDistant = xs.Zero(), xs._Smallnum = 1e-8, xs._Rayl = 1e9
  },
  56459: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es.F
    });
    var ks = ts(43680),
      os = ts(43782),
      Es = ts(56465);
    let Ps = !1;
    Ps || (Ps = !0, (0, Es.e)(ks.h, os.e), ks.h.prototype.createPickingRayToRef = function(ss, Cs, ts, ks, os) {
      let Ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Os = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Es.n)(this, ss, Cs, ts, ks, os, Ps, Os)
    }, ks.h.prototype.createPickingRayInCameraSpace = function(ss, Cs, ts) {
      return (0, Es.j)(this, ss, Cs, ts)
    }, ks.h.prototype.createPickingRayInCameraSpaceToRef = function(ss, Cs, ts, ks) {
      return (0, Es.g)(this, ss, Cs, ts, ks)
    }, ks.h.prototype.pickWithBoundingInfo = function(ss, Cs, ts, ks, os) {
      return (0, Es.u)(this, ss, Cs, ts, ks, os)
    }, ks.h.prototype.Uq = function(ss, Cs, ts, ks, os, Ps) {
      let Os = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Es.B)(this, ss, Cs, ts, ks, os, Ps, Os)
    }, ks.h.prototype.pickWithRay = function(ss, Cs, ts, ks) {
      return (0, Es.x)(this, ss, Cs, ts, ks)
    }, ks.h.prototype.multiPick = function(ss, Cs, ts, ks, os) {
      return (0, Es.q)(this, ss, Cs, ts, ks, os)
    }, ks.h.prototype.multiPickWithRay = function(ss, Cs, ts) {
      return (0, Es.p)(this, ss, Cs, ts)
    })
  },
  56469: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(40170),
      Ps = ts(43814),
      Os = ts(56474),
      zs = ts(43787),
      hs = ts(40220);
    let ps = (() => {
        var ss;
        let Cs, ts, zs, hs, ps, xs, Ds, qs, fs = Os.e,
          Hs = [],
          Ts = [],
          Ms = [],
          ws = [],
          Xs = [],
          As = [],
          Ss = [],
          us = [],
          ns = [],
          vs = [],
          ls = [],
          Vs = [],
          Gs = [];
        return ss = class extends fs {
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
          constructor(ss, Cs, ts, os) {
            super(ss, ts, os), this._shadowFrustumSize = ((0, ks.k)(this, Hs), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, ks.k)(this, Ts, !0), this.autoCalcShadowZBounds = ((0, ks.k)(this, Ms), (0, ks.k)(this, ws, !1)), this._orthoLeft = ((0, ks.k)(this, Xs), (0, ks.k)(this, As, Number.MAX_VALUE)), this._orthoRight = ((0, ks.k)(this, Ss), (0, ks.k)(this, us, Number.MIN_VALUE)), this._orthoTop = ((0, ks.k)(this, ns), (0, ks.k)(this, vs, Number.MIN_VALUE)), this._orthoBottom = ((0, ks.k)(this, ls), (0, ks.k)(this, Vs, Number.MAX_VALUE)), (0, ks.k)(this, Gs), this.position = Cs.scale(-1), this.direction = Cs
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Ps.c.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(ss, Cs, ts) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(ss) : this._setDefaultAutoExtendShadowProjectionMatrix(ss, Cs, ts)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(ss) {
            const Cs = this.JY().activeCamera;
            Es.b.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Cs ? Cs.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Cs ? Cs.maxZ : 1e4, ss, this.JY().zH().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(ss, Cs, ts) {
            const ks = this.JY().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const ss = Es.r.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let ks = Number.MAX_VALUE,
                os = -Number.MAX_VALUE;
              for (let Ps = 0; Ps < ts.length; Ps++) {
                const Os = ts[Ps];
                if (!Os) continue;
                const zs = Os.P_().boundingBox;
                for (let ts = 0; ts < zs.vectorsWorld.length; ts++) Es.r.TransformCoordinatesToRef(zs.vectorsWorld[ts], Cs, ss), ss.x < this._orthoLeft && (this._orthoLeft = ss.x), ss.y < this._orthoBottom && (this._orthoBottom = ss.y), ss.x > this._orthoRight && (this._orthoRight = ss.x), ss.y > this._orthoTop && (this._orthoTop = ss.y), this.autoCalcShadowZBounds && (ss.z < ks && (ks = ss.z), ss.z > os && (os = ss.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = ks, this._shadowMaxZ = os)
            }
            const os = this._orthoRight - this._orthoLeft,
              Ps = this._orthoTop - this._orthoBottom,
              Os = void 0 !== this.shadowMinZ ? this.shadowMinZ : ks?.minZ || 0,
              zs = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ks?.maxZ || 1e4,
              hs = this.JY().zH().hOs;
            Es.b.OrthoOffCenterLHToRef(this._orthoLeft - os * this.shadowOrthoScale, this._orthoRight + os * this.shadowOrthoScale, this._orthoBottom - Ps * this.shadowOrthoScale, this._orthoTop + Ps * this.shadowOrthoScale, hs ? zs : Os, hs ? Os : zs, ss, this.JY().zH().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(ss, Cs) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Cs), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Cs), this)
          }
          transferToNodeMaterialEffect(ss, Cs) {
            return this.computeTransformedInformation() ? (ss.setFloat3(Cs, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (ss.setFloat3(Cs, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(ss) {
            const Cs = this._scene.zH();
            return !Cs.hOs && Cs.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(ss) {
            const Cs = this._scene.zH();
            return Cs.hOs && Cs.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(ss, Cs) {
            ss["DIRLIGHT" + Cs] = !0
          }
        }, (() => {
          const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(fs[Symbol.metadata] ?? null) : void 0;
          Cs = [(0, os.C)()], ts = [(0, os.C)()], zs = [(0, os.C)()], hs = [(0, os.C)()], ps = [(0, os.C)("orthoLeft")], xs = [(0, os.C)("orthoRight")], Ds = [(0, os.C)("orthoTop")], qs = [(0, os.C)("orthoBottom")], (0, ks.h)(ss, null, Cs, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: ss => "shadowFrustumSize" in ss,
              get: ss => ss.shadowFrustumSize
            },
            metadata: Es
          }, null, Hs), (0, ks.h)(ss, null, ts, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "shadowOrthoScale" in ss,
              get: ss => ss.shadowOrthoScale
            },
            metadata: Es
          }, null, Hs), (0, ks.h)(null, null, zs, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoUpdateExtends" in ss,
              get: ss => ss.autoUpdateExtends,
              set: (ss, Cs) => {
                ss.autoUpdateExtends = Cs
              }
            },
            metadata: Es
          }, Ts, Ms), (0, ks.h)(null, null, hs, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoCalcShadowZBounds" in ss,
              get: ss => ss.autoCalcShadowZBounds,
              set: (ss, Cs) => {
                ss.autoCalcShadowZBounds = Cs
              }
            },
            metadata: Es
          }, ws, Xs), (0, ks.h)(null, null, ps, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoLeft" in ss,
              get: ss => ss._orthoLeft,
              set: (ss, Cs) => {
                ss._orthoLeft = Cs
              }
            },
            metadata: Es
          }, As, Ss), (0, ks.h)(null, null, xs, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoRight" in ss,
              get: ss => ss._orthoRight,
              set: (ss, Cs) => {
                ss._orthoRight = Cs
              }
            },
            metadata: Es
          }, us, ns), (0, ks.h)(null, null, Ds, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoTop" in ss,
              get: ss => ss._orthoTop,
              set: (ss, Cs) => {
                ss._orthoTop = Cs
              }
            },
            metadata: Es
          }, vs, ls), (0, ks.h)(null, null, qs, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoBottom" in ss,
              get: ss => ss._orthoBottom,
              set: (ss, Cs) => {
                ss._orthoBottom = Cs
              }
            },
            metadata: Es
          }, Vs, Gs), Es && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Es
          })
        })(), ss
      })(),
      xs = !1;
    xs || (xs = !0, zs.e.AddNodeConstructor("Light_Type_1", ((ss, Cs) => () => new ps(ss, Es.r.Zero(), Cs))), (0, hs.g)("BABYLON.DirectionalLight", ps))
  },
  41907: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      g: () => Es,
      j: () => Ps,
      m: () => Os
    });
    var ks = ts(40282);
    class os {
      constructor(ss, Cs, ts) {
        this.gradient = ss, this.color1 = Cs, this.color2 = ts
      }
      getColorToRef(ss) {
        this.color2 ? ks.f.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.UW(this.color1)
      }
    }
    class Es {
      constructor(ss, Cs) {
        this.gradient = ss, this.color = Cs
      }
    }
    class Ps {
      constructor(ss, Cs, ts) {
        this.gradient = ss, this.factor1 = Cs, this.factor2 = ts
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Os {
      static GetCurrentGradient(ss, Cs, ts) {
        if (Cs[0].gradient > ss) return void ts(Cs[0], Cs[0], 1);
        for (let os = 0; os < Cs.length - 1; os++) {
          const ks = Cs[os],
            Es = Cs[os + 1];
          if (ss >= ks.gradient && ss <= Es.gradient) {
            return void ts(ks, Es, (ss - ks.gradient) / (Es.gradient - ks.gradient))
          }
        }
        const ks = Cs.length - 1;
        ts(Cs[ks], Cs[ks], 1)
      }
    }
  },
  41910: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(40170),
      os = ts(40206),
      Es = ts(41868);
    class Ps {
      constructor() {
        this.direction1 = new ks.r(0, 1, 0), this.direction2 = new ks.r(0, 1, 0), this.minEmitBox = new ks.r(-.5, -.5, -.5), this.maxEmitBox = new ks.r(.5, .5, .5)
      }
      startDirectionFunction(ss, Cs, ts, Es) {
        const Ps = (0, os.RandomRange)(this.direction1.x, this.direction2.x),
          Os = (0, os.RandomRange)(this.direction1.y, this.direction2.y),
          zs = (0, os.RandomRange)(this.direction1.z, this.direction2.z);
        if (Es) return Cs.x = Ps, Cs.y = Os, void(Cs.z = zs);
        ks.r.TransformNormalFromFloatsToRef(Ps, Os, zs, ss, Cs)
      }
      startPositionFunction(ss, Cs, ts, Es) {
        const Ps = (0, os.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Os = (0, os.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          zs = (0, os.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Es) return Cs.x = Ps, Cs.y = Os, void(Cs.z = zs);
        ks.r.TransformCoordinatesFromFloatsToRef(Ps, Os, zs, ss, Cs)
      }
      clone() {
        const ss = new Ps;
        return Es.c.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.xOs(), ss.direction2 = this.direction2.xOs(), ss.minEmitBox = this.minEmitBox.xOs(), ss.maxEmitBox = this.maxEmitBox.xOs(), ss
      }
      parse(ss) {
        ks.r.FromArrayToRef(ss.direction1, 0, this.direction1), ks.r.FromArrayToRef(ss.direction2, 0, this.direction2), ks.r.FromArrayToRef(ss.minEmitBox, 0, this.minEmitBox), ks.r.FromArrayToRef(ss.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41863: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      h: () => Ps
    });
    var ks = ts(40170),
      os = ts(40206),
      Es = ts(41868);
    class Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ss, this.height = Cs, this.radiusRange = ts, this.directionRandomizer = os, this._tempVector = ks.r.Zero()
      }
      startDirectionFunction(ss, Cs, ts, Es, Ps) {
        ts.position.subtractToRef(ss.getTranslation(), this._tempVector), this._tempVector.normalize(), ks.r.TransformNormalToRef(this._tempVector, Ps, this._tempVector);
        const Os = (0, os.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let zs = Math.atan2(this._tempVector.x, this._tempVector.z);
        zs += (0, os.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Os, this._tempVector.x = Math.sin(zs), this._tempVector.z = Math.cos(zs), this._tempVector.normalize(), Es ? Cs.UW(this._tempVector) : ks.r.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ss, Cs)
      }
      startPositionFunction(ss, Cs, ts, Es) {
        const Ps = (0, os.RandomRange)(-this.height / 2, this.height / 2),
          Os = (0, os.RandomRange)(0, 2 * Math.PI),
          zs = (0, os.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          hs = Math.sqrt(zs) * this.radius,
          ps = hs * Math.cos(Os),
          xs = hs * Math.sin(Os);
        Es ? Cs.Bks(ps, Ps, xs) : ks.r.TransformCoordinatesFromFloatsToRef(ps, Ps, xs, ss, Cs)
      }
      clone() {
        const ss = new Ps(this.radius, this.directionRandomizer);
        return Es.c.DeepCopy(this, ss), ss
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
    class Os extends Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ks.r(0, 1, 0),
          Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new ks.r(0, 1, 0);
        super(ss, Cs, ts), this.direction1 = os, this.direction2 = Es
      }
      startDirectionFunction(ss, Cs, ts, Es) {
        const Ps = (0, os.RandomRange)(this.direction1.x, this.direction2.x),
          Os = (0, os.RandomRange)(this.direction1.y, this.direction2.y),
          zs = (0, os.RandomRange)(this.direction1.z, this.direction2.z);
        Es ? Cs.Bks(Ps, Os, zs) : ks.r.TransformNormalFromFloatsToRef(Ps, Os, zs, ss, Cs)
      }
      clone() {
        const ss = new Os(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Es.c.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.xOs(), ss.direction2 = this.direction2.xOs(), ss
      }
      parse(ss) {
        super.parse(ss), ks.r.FromArrayToRef(ss.direction1, 0, this.direction1), ks.r.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
  },
  56485: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => YC
    });
    var ks = ts(41907),
      os = ts(40199),
      Es = ts(40170),
      Ps = ts(43716),
      Os = ts(56491),
      zs = ts(40194),
      hs = ts(43834),
      ps = ts(40282),
      xs = ts(41910),
      Ds = ts(41868),
      qs = ts(40206);
    class fs {
      constructor() {
        this.direction1 = new Es.r(0, 1, 0), this.direction2 = new Es.r(0, 1, 0)
      }
      startDirectionFunction(ss, Cs, ts, ks) {
        const os = (0, qs.RandomRange)(this.direction1.x, this.direction2.x),
          Ps = (0, qs.RandomRange)(this.direction1.y, this.direction2.y),
          Os = (0, qs.RandomRange)(this.direction1.z, this.direction2.z);
        ks ? Cs.Bks(os, Ps, Os) : Es.r.TransformNormalFromFloatsToRef(os, Ps, Os, ss, Cs)
      }
      startPositionFunction(ss, Cs, ts, ks) {
        ks ? Cs.Bks(0, 0, 0) : Es.r.TransformCoordinatesFromFloatsToRef(0, 0, 0, ss, Cs)
      }
      clone() {
        const ss = new fs;
        return Ds.c.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.xOs(), ss.direction2 = this.direction2.xOs(), ss
      }
      parse(ss) {
        Es.r.FromArrayToRef(ss.direction1, 0, this.direction1), Es.r.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    class Hs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ss, this.radiusRange = Cs, this.directionRandomizer = ts
      }
      startDirectionFunction(ss, Cs, ts, ks) {
        const os = ts.position.subtract(ss.getTranslation()).normalize(),
          Ps = (0, qs.RandomRange)(0, this.directionRandomizer),
          Os = (0, qs.RandomRange)(0, this.directionRandomizer),
          zs = (0, qs.RandomRange)(0, this.directionRandomizer);
        os.x += Ps, os.y += Os, os.z += zs, os.normalize(), ks ? Cs.UW(os) : Es.r.TransformNormalFromFloatsToRef(os.x, os.y, os.z, ss, Cs)
      }
      startPositionFunction(ss, Cs, ts, ks) {
        const os = this.radius - (0, qs.RandomRange)(0, this.radius * this.radiusRange),
          Ps = (0, qs.RandomRange)(0, 1),
          Os = (0, qs.RandomRange)(0, 2 * Math.PI),
          zs = Math.acos(2 * Ps - 1),
          hs = os * Math.cos(Os) * Math.sin(zs),
          ps = os * Math.cos(zs),
          xs = os * Math.sin(Os) * Math.sin(zs);
        ks ? Cs.Bks(hs, Math.abs(ps), xs) : Es.r.TransformCoordinatesFromFloatsToRef(hs, Math.abs(ps), xs, ss, Cs)
      }
      clone() {
        const ss = new Hs(this.radius, this.directionRandomizer);
        return Ds.c.DeepCopy(this, ss), ss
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
    class Ts {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ss, this.radiusRange = Cs, this.directionRandomizer = ts
      }
      startDirectionFunction(ss, Cs, ts, ks) {
        const os = ts.position.subtract(ss.getTranslation()).normalize(),
          Ps = (0, qs.RandomRange)(0, this.directionRandomizer),
          Os = (0, qs.RandomRange)(0, this.directionRandomizer),
          zs = (0, qs.RandomRange)(0, this.directionRandomizer);
        os.x += Ps, os.y += Os, os.z += zs, os.normalize(), ks ? Cs.UW(os) : Es.r.TransformNormalFromFloatsToRef(os.x, os.y, os.z, ss, Cs)
      }
      startPositionFunction(ss, Cs, ts, ks) {
        const os = this.radius - (0, qs.RandomRange)(0, this.radius * this.radiusRange),
          Ps = (0, qs.RandomRange)(0, 1),
          Os = (0, qs.RandomRange)(0, 2 * Math.PI),
          zs = Math.acos(2 * Ps - 1),
          hs = os * Math.cos(Os) * Math.sin(zs),
          ps = os * Math.cos(zs),
          xs = os * Math.sin(Os) * Math.sin(zs);
        ks ? Cs.Bks(hs, ps, xs) : Es.r.TransformCoordinatesFromFloatsToRef(hs, ps, xs, ss, Cs)
      }
      clone() {
        const ss = new Ts(this.radius, this.directionRandomizer);
        return Ds.c.DeepCopy(this, ss), ss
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
    class Ms extends Ts {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Es.r(0, 1, 0),
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Es.r(0, 1, 0);
        super(ss), this.direction1 = Cs, this.direction2 = ts
      }
      startDirectionFunction(ss, Cs, ts, ks) {
        const os = (0, qs.RandomRange)(this.direction1.x, this.direction2.x),
          Ps = (0, qs.RandomRange)(this.direction1.y, this.direction2.y),
          Os = (0, qs.RandomRange)(this.direction1.z, this.direction2.z);
        ks ? Cs.Bks(os, Ps, Os) : Es.r.TransformNormalFromFloatsToRef(os, Ps, Os, ss, Cs)
      }
      clone() {
        const ss = new Ms(this.radius, this.direction1, this.direction2);
        return Ds.c.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.xOs(), ss.direction2 = this.direction2.xOs(), ss
      }
      parse(ss) {
        super.parse(ss), Es.r.FromArrayToRef(ss.direction1, 0, this.direction1), Es.r.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    var ws = ts(41863);
    class Xs {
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
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = ts, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Cs, this.radius = ss
      }
      startDirectionFunction(ss, Cs, ts, ks) {
        const os = ts.position.subtract(ss.getTranslation()).normalize(),
          Ps = (0, qs.RandomRange)(0, this.directionRandomizer),
          Os = (0, qs.RandomRange)(0, this.directionRandomizer),
          zs = (0, qs.RandomRange)(0, this.directionRandomizer);
        os.x += Ps, os.y += Os, os.z += zs, os.normalize(), ks ? Cs.UW(os) : Es.r.TransformNormalFromFloatsToRef(os.x, os.y, os.z, ss, Cs)
      }
      startPositionFunction(ss, Cs, ts, ks) {
        const os = (0, qs.RandomRange)(0, 2 * Math.PI);
        let Ps;
        this.emitFromSpawnPointOnly ? Ps = 1e-4 : (Ps = (0, qs.RandomRange)(0, this.heightRange), Ps = 1 - Ps * Ps);
        let Os = this._radius - (0, qs.RandomRange)(0, this._radius * this.radiusRange);
        Os *= Ps;
        const zs = Os * Math.sin(os),
          hs = Os * Math.cos(os),
          ps = Ps * this._height;
        if (ks) return Cs.x = zs, Cs.y = ps, void(Cs.z = hs);
        Es.r.TransformCoordinatesFromFloatsToRef(zs, ps, hs, ss, Cs)
      }
      clone() {
        const ss = new Xs(this._radius, this._angle, this.directionRandomizer);
        return Ds.c.DeepCopy(this, ss), ss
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
    class As extends Xs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Es.r(0, 1, 0),
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Es.r(0, 1, 0);
        super(ss, Cs), this.direction1 = ts, this.direction2 = ks
      }
      startDirectionFunction(ss, Cs, ts, ks) {
        const os = (0, qs.RandomRange)(this.direction1.x, this.direction2.x),
          Ps = (0, qs.RandomRange)(this.direction1.y, this.direction2.y),
          Os = (0, qs.RandomRange)(this.direction1.z, this.direction2.z);
        ks ? Cs.Bks(os, Ps, Os) : Es.r.TransformNormalFromFloatsToRef(os, Ps, Os, ss, Cs)
      }
      clone() {
        const ss = new As(this.radius, this.angle, this.direction1, this.direction2);
        return Ds.c.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.xOs(), ss.direction2 = this.direction2.xOs(), ss
      }
      parse(ss) {
        super.parse(ss), Es.r.FromArrayToRef(ss.direction1, 0, this.direction1), Es.r.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    class Ss {
      get mesh() {
        return this._mesh
      }
      set mesh(ss) {
        this._mesh !== ss && (this._mesh = ss, ss ? (this._indices = ss.DOs(), this._positions = ss.getVerticesData(Ps.m.PositionKind), this._normals = ss.getVerticesData(Ps.m.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Es.r.Zero(), this._mesh = null, this.direction1 = new Es.r(0, 1, 0), this.direction2 = new Es.r(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = ss
      }
      startDirectionFunction(ss, Cs, ts, ks) {
        if (this.useMeshNormalsForDirection && this._normals) return void Es.r.TransformNormalToRef(this._storedNormal, ss, Cs);
        const os = (0, qs.RandomRange)(this.direction1.x, this.direction2.x),
          Ps = (0, qs.RandomRange)(this.direction1.y, this.direction2.y),
          Os = (0, qs.RandomRange)(this.direction1.z, this.direction2.z);
        ks ? Cs.Bks(os, Ps, Os) : Es.r.TransformNormalFromFloatsToRef(os, Ps, Os, ss, Cs)
      }
      startPositionFunction(ss, Cs, ts, ks) {
        if (!this._indices || !this._positions) return;
        const os = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Ps = Math.random(),
          Os = Math.random() * (1 - Ps),
          zs = 1 - Ps - Os,
          hs = this._indices[os],
          ps = this._indices[os + 1],
          xs = this._indices[os + 2],
          Ds = Es.j.pH[0],
          qs = Es.j.pH[1],
          fs = Es.j.pH[2],
          Hs = Es.j.pH[3];
        Es.r.FromArrayToRef(this._positions, 3 * hs, Ds), Es.r.FromArrayToRef(this._positions, 3 * ps, qs), Es.r.FromArrayToRef(this._positions, 3 * xs, fs), Hs.x = Ps * Ds.x + Os * qs.x + zs * fs.x, Hs.y = Ps * Ds.y + Os * qs.y + zs * fs.y, Hs.z = Ps * Ds.z + Os * qs.z + zs * fs.z, ks ? Cs.Bks(Hs.x, Hs.y, Hs.z) : Es.r.TransformCoordinatesFromFloatsToRef(Hs.x, Hs.y, Hs.z, ss, Cs), this.useMeshNormalsForDirection && this._normals && (Es.r.FromArrayToRef(this._normals, 3 * hs, Ds), Es.r.FromArrayToRef(this._normals, 3 * ps, qs), Es.r.FromArrayToRef(this._normals, 3 * xs, fs), this._storedNormal.x = Ps * Ds.x + Os * qs.x + zs * fs.x, this._storedNormal.y = Ps * Ds.y + Os * qs.y + zs * fs.y, this._storedNormal.z = Ps * Ds.z + Os * qs.z + zs * fs.z)
      }
      clone() {
        const ss = new Ss(this.mesh);
        return Ds.c.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.xOs(), ss.direction2 = this.direction2.xOs(), ss.meshId = this.mesh?.id, ss.useMeshNormalsForDirection = this.useMeshNormalsForDirection, ss
      }
      parse(ss, Cs) {
        Es.r.FromArrayToRef(ss.direction1, 0, this.direction1), Es.r.FromArrayToRef(ss.direction2, 0, this.direction2), ss.meshId && Cs && (this.mesh = Cs.getLastMeshById(ss.meshId)), this.useMeshNormalsForDirection = ss.useMeshNormalsForDirection
      }
    }
    class us {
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
        const Cs = this._attractors.indexOf(ss); - 1 !== Cs && this._attractors.splice(Cs, 1)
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
        this._useLogarithmicDepth = ss && this.JY().zH().getCaps().fragmentDepthSupported
      }
      JY() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(ss) {
        switch (ss) {
          case us.BLENDMODE_MULTIPLYADD:
            return;
          case us.BLENDMODE_ADD:
            ss = 1;
            break;
          case us.BLENDMODE_ONEONE:
            ss = 6;
            break;
          case us.BLENDMODE_STANDARD:
            ss = 2;
            break;
          case us.BLENDMODE_MULTIPLY:
            ss = 4;
            break;
          case us.BLENDMODE_SUBTRACT:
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
      addEmitRateGradient(ss, Cs, ts) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, ss, Cs, ts), this
      }
      removeEmitRateGradient(ss) {
        return this._removeFactorGradient(this._emitRateGradients, ss), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Es.r.Zero()
      }
      set direction1(ss) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = ss)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Es.r.Zero()
      }
      set direction2(ss) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = ss)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Es.r.Zero()
      }
      set minEmitBox(ss) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = ss)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Es.r.Zero()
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
      _addFactorGradient(ss, Cs, ts, os) {
        const Es = new ks.j(Cs, ts, os);
        ss.push(Es), ss.sort(((ss, Cs) => ss.gradient < Cs.gradient ? -1 : ss.gradient > Cs.gradient ? 1 : 0))
      }
      _removeFactorGradient(ss, Cs) {
        if (!ss) return;
        let ts = 0;
        for (const ks of ss) {
          if (ks.gradient === Cs) {
            ss.splice(ts, 1);
            break
          }
          ts++
        }
      }
      _removeGradientAndTexture(ss, Cs, ts) {
        if (!Cs) return this;
        let ks = 0;
        for (const os of Cs) {
          if (os.gradient === ss) {
            Cs.splice(ks, 1);
            break
          }
          ks++
        }
        return ts && ts.dispose(), this
      }
      constructor(ss) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Es.r.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Es.r(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = us.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Es.n(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Es.r(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Es.r.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new ps.f(1, 1, 1, 1), this.color2 = new ps.f(1, 1, 1, 1), this.colorDead = new ps.f(0, 0, 0, 1), this.textureMask = new ps.f(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new hs.b, this.id = ss, this.name = ss
      }
      createPointEmitter(ss, Cs) {
        const ts = function(ss, Cs) {
          const ts = new fs;
          return ts.direction1 = ss, ts.direction2 = Cs, ts
        }(ss, Cs);
        return this.particleEmitterType = ts, ts
      }
      createHemisphericEmitter() {
        const ss = function() {
          return new Hs(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ss, ss
      }
      createSphereEmitter() {
        const ss = function() {
          return new Ts(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ss, ss
      }
      createDirectedSphereEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Es.r(0, 1, 0),
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Es.r(0, 1, 0);
          return new Ms(ss, Cs, ts)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Es.r(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Es.r(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createCylinderEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new ws.h(ss, Cs, ts, ks)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = ss, ss
      }
      createDirectedCylinderEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Es.r(0, 1, 0),
            os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Es.r(0, 1, 0);
          return new ws.d(ss, Cs, ts, ks, os)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Es.r(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Es.r(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createConeEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new Xs(ss, Cs)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = ss, ss
      }
      createDirectedConeEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Es.r(0, 1, 0),
            ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Es.r(0, 1, 0);
          return new As(ss, Cs, ts, ks)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Es.r(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Es.r(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createBoxEmitter(ss, Cs, ts, ks) {
        const os = new xs.d;
        return this.particleEmitterType = os, this.direction1 = ss, this.direction2 = Cs, this.minEmitBox = ts, this.maxEmitBox = ks, os
      }
      createMeshEmitter() {
        const ss = function() {
          return new Ss(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = ss, ss
      }
    }
    us.BLENDMODE_ONEONE = 0, us.BLENDMODE_STANDARD = 1, us.BLENDMODE_ADD = 2, us.BLENDMODE_MULTIPLY = 3, us.BLENDMODE_MULTIPLYADD = 4, us.BLENDMODE_SUBTRACT = -1;
    class ns {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new ps.f(0, 0, 0, 0), this.currentColor2 = new ps.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Es.r.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class vs {
      constructor(ss) {
        this.particleSystem = ss, this.position = Es.r.Zero(), this.direction = Es.r.Zero(), this.color = new ps.f(0, 0, 0, 0), this.colorStep = new ps.f(0, 0, 0, 0), this.initialColor = new ps.f(0, 0, 0, 0), this.colorDead = new ps.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Es.n(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new ns, this.id = vs._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let ss = this.age,
          Cs = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Cs ? (Cs = 1, ss = this._properties.randomCellOffset) : ss += this._properties.randomCellOffset);
        const ts = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let ks;
        ks = this._properties.initialSpriteCellLoop ? (0, qs.Clamp)(ss * Cs % this.lifeTime / this.lifeTime) : (0, qs.Clamp)(ss * Cs / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + ks * ts | 0
      }
      _inheritParticleInfoToSubEmitter(ss) {
        if (ss.particleSystem.emitter.position) {
          const Cs = ss.particleSystem.emitter;
          if (Cs.position.UW(this.position), ss.inheritDirection) {
            const ss = Es.j.pH[0];
            this.direction.normalizeToRef(ss), Cs.setDirection(ss, 0, Math.PI / 2)
          }
        } else {
          ss.particleSystem.emitter.UW(this.position)
        }
        this.direction.scaleToRef(ss.inheritedVelocityAmount / 2, Es.j.pH[0]), ss.particleSystem._inheritedVelocityOffset.UW(Es.j.pH[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const ss of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(ss)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = vs._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(ss) {
        ss.position.UW(this.position), this._properties.initialDirection ? ss._properties.initialDirection ? ss._properties.initialDirection.UW(this._properties.initialDirection) : ss._properties.initialDirection = this._properties.initialDirection.clone() : ss._properties.initialDirection = null, ss.direction.UW(this.direction), this._properties.localPosition && (ss._properties.localPosition ? ss._properties.localPosition.UW(this._properties.localPosition) : ss._properties.localPosition = this._properties.localPosition.clone()), ss.color.UW(this.color), ss.colorStep.UW(this.colorStep), ss.initialColor.UW(this.initialColor), ss.colorDead.UW(this.colorDead), ss.lifeTime = this.lifeTime, ss.age = this.age, ss._properties.randomCellOffset = this._properties.randomCellOffset, ss.size = this.size, ss.scale.UW(this.scale), ss.angle = this.angle, ss.angularSpeed = this.angularSpeed, ss.particleSystem = this.particleSystem, ss.cellIndex = this.cellIndex, ss.id = this.id, ss._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (ss._properties.currentColorGradient = this._properties.currentColorGradient, ss._properties.currentColor1.UW(this._properties.currentColor1), ss._properties.currentColor2.UW(this._properties.currentColor2)), this._properties.currentSizeGradient && (ss._properties.currentSizeGradient = this._properties.currentSizeGradient, ss._properties.currentSize1 = this._properties.currentSize1, ss._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (ss._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, ss._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, ss._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (ss._properties.currentVelocityGradient = this._properties.currentVelocityGradient, ss._properties.currentVelocity1 = this._properties.currentVelocity1, ss._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, ss._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (ss._properties.currentDragGradient = this._properties.currentDragGradient, ss._properties.currentDrag1 = this._properties.currentDrag1, ss._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (ss._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, ss._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, ss._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (ss.remapData && this.remapData ? ss.remapData.UW(this.remapData) : ss.remapData = new Es.u(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.UW(this._properties.randomNoiseCoordinates1), ss._properties.randomNoiseCoordinates2.UW(this._properties.randomNoiseCoordinates2)) : (ss._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), ss._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), ss.metadata = this.metadata
      }
    }
    vs._Count = 0;
    var ls = ts(44630);
    class Vs {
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
      constructor(ss, Cs, ts, ks) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Cs, this.oD = ss, this._scene = ts, this._host = ks, this._activeTargets = [], Cs._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            hs: this._getCorrectLoopMode()
          }, this._animation.dataType === ls.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Es.b.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const ss = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, ss)
        }
        if (this.oD instanceof Array) {
          let ss = 0;
          for (const Cs of this.oD) this._preparePath(Cs, ss), this._getOriginalValues(ss), ss++;
          this._targetIsArray = !0
        } else this._preparePath(this.oD), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const os = Cs.getEvents();
        if (os && os.length > 0)
          for (const Es of os) this._events.push(Es._clone());
        this._enableBlending = ss && ss.animationPropertiesOverride ? ss.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ts = this._animation.targetPropertyPath;
        if (ts.length > 1) {
          let ks = ss;
          for (let ss = 0; ss < ts.length - 1; ss++) {
            const Cs = ts[ss];
            if (ks = ks[Cs], void 0 === ks) throw new Error(`Invalid property (${Cs}) in property path (${ts.join(".")})`)
          }
          this._targetPath = ts[ts.length - 1], this._activeTargets[Cs] = ks
        } else this._targetPath = ts[0], this._activeTargets[Cs] = ss;
        if (void 0 === this._activeTargets[Cs][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${ts.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.oD instanceof Array) {
            let ss = 0;
            for (const Cs of this.oD) void 0 !== this._originalValue[ss] && this._setValue(Cs, this._activeTargets[ss], this._originalValue[ss], -1, ss), ss++
          } else void 0 !== this._originalValue[0] && this._setValue(this.oD, this._directTarget, this._originalValue[0], -1, 0);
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
      setValue(ss, Cs) {
        if (this._targetIsArray)
          for (let ts = 0; ts < this.oD.length; ts++) {
            const ks = this.oD[ts];
            this._setValue(ks, this._activeTargets[ts], ss, Cs, ts)
          } else this._setValue(this.oD, this._directTarget, ss, Cs, 0)
      }
      _getOriginalValues() {
        let ss, Cs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const ts = this._activeTargets[Cs];
        if (ls.c.InheritOriginalValueFromActiveAnimations) {
          const ss = this._scene._activeAnimatables;
          for (let ks = 0; ks < ss.length; ks++) {
            const os = ss[ks]._runtimeAnimations;
            for (let ss = 0; ss < os.length; ss++) {
              const ks = os[ss];
              if (ks !== this && ks._targetPath === this._targetPath)
                for (let ss = 0; ss < ks._activeTargets.length; ss++)
                  if (ks._activeTargets[ss] === ts && void 0 !== ks._originalValue[ss]) return void(ks._originalValue[ss] && ks._originalValue[ss].clone ? this._originalValue[Cs] = ks._originalValue[ss].clone() : this._originalValue[Cs] = ks._originalValue[ss])
            }
          }
        }
        ss = ts.getLocalMatrix && "_matrix" === this._targetPath ? ts.getLocalMatrix() : ts[this._targetPath], ss && ss.clone ? this._originalValue[Cs] = ss.clone() : this._originalValue[Cs] = ss
      }
      _registerTargetForLateAnimationBinding(ss, Cs) {
        const ts = ss.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(ts), ts._lateAnimationHolders || (ts._lateAnimationHolders = {}), ts._lateAnimationHolders[ss.targetPath] || (ts._lateAnimationHolders[ss.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Cs
        }), ss.isAdditive ? (ts._lateAnimationHolders[ss.targetPath].additiveAnimations.push(ss), ts._lateAnimationHolders[ss.targetPath].totalAdditiveWeight += ss.weight) : (ts._lateAnimationHolders[ss.targetPath].animations.push(ss), ts._lateAnimationHolders[ss.targetPath].totalWeight += ss.weight)
      }
      _setValue(ss, Cs, ts, ks, os) {
        const Ps = this._scene._animationWrites,
          Os = this._scene._animationWriteCount++;
        let zs = Ps[Os];
        if (zs || (zs = Ps[Os] = {
            runtimeAnimation: this,
            target: ss,
            weight: ks,
            additive: !1,
            blendingFactor: 1,
            iT: !1
          }), zs.runtimeAnimation = this, zs.target = ss, zs.weight = ks, zs.additive = this.isAdditive, zs.iT = !1, this._currentActiveTarget = Cs, this._weight = ks, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const ss = Cs[this._targetPath];
            ss.clone ? this._originalBlendValue = ss.clone() : this._originalBlendValue = ss
          }
          this._originalBlendValue.m ? ls.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Es.b.DecomposeLerpToRef(this._originalBlendValue, ts, this._blendingFactor, this._currentValue) : this._currentValue = Es.b.DecomposeLerp(this._originalBlendValue, ts, this._blendingFactor) : this._currentValue ? Es.b.LerpToRef(this._originalBlendValue, ts, this._blendingFactor, this._currentValue) : this._currentValue = Es.b.Lerp(this._originalBlendValue, ts, this._blendingFactor) : this._currentValue = ls.c._UniversalLerp(this._originalBlendValue, ts, this._blendingFactor);
          const ks = ss && ss.animationPropertiesOverride ? ss.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          zs.blendingFactor = this._blendingFactor, this._blendingFactor += ks
        } else zs.blendingFactor = 1, this._currentValue ? this._currentValue.UW ? this._currentValue.UW(ts) : this._currentValue = ts : this._currentValue = ts?.clone ? ts.clone() : ts; - 1 !== ks ? this._registerTargetForLateAnimationBinding(this, this._originalValue[os]) : this._animationState.hs === ls.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[os], Cs[this._targetPath]) : Cs[this._targetPath] = this._originalValue[os] + this._currentValue : Cs[this._targetPath] = this._currentValue, ss.FEs && ss.FEs(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.oD && this.oD.animationPropertiesOverride) {
          return "MorphTarget" === this.oD.getClassName?.() && null == this.oD._animationPropertiesOverride ? this._animation.hs : this.oD.animationPropertiesOverride.hs
        }
        return this._animation.hs
      }
      goToFrame(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const ts = this._animation.getKeys();
        ss < ts[0].frame ? ss = ts[0].frame : ss > ts[ts.length - 1].frame && (ss = ts[ts.length - 1].frame);
        const ks = this._events;
        if (ks.length)
          for (let Es = 0; Es < ks.length; Es++) ks[Es].onlyOnce || (ks[Es].isDone = ks[Es].frame < ss);
        this._currentFrame = ss;
        const os = this._animation._interpolate(ss, this._animationState);
        this.setValue(os, Cs)
      }
      _prepareForSpeedRatioChange(ss) {
        const Cs = this._previousElapsedTime * (this._animation.framePerSecond * ss) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Cs
      }
      animate(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Ps = this._animation,
          Os = Ps.targetPropertyPath;
        if (!Os || Os.length < 1) return this._stopped = !0, !1;
        let zs, hs = !0;
        const ps = this._events;
        let xs;
        if (this._coreRuntimeAnimation) xs = ts - Cs, zs = this._coreRuntimeAnimation.currentFrame, this._currentFrame = zs, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Es;
          (Cs < this._minFrame || Cs > this._maxFrame) && (Cs = this._minFrame), (ts < this._minFrame || ts > this._maxFrame) && (ts = this._maxFrame), xs = ts - Cs;
          let Os = ss * (Ps.framePerSecond * os) / 1e3 + this._absoluteFrameOffset,
            Ds = 0,
            qs = !1;
          const fs = ks && this._animationState.hs === ls.c.ANIMATIONLOOPMODE_YOYO;
          if (fs) {
            const ss = (Os - Cs) / xs,
              ts = Math.sin(ss * Math.PI);
            Os = Math.abs(ts) * xs + Cs;
            const ks = ts >= 0 ? 1 : -1;
            this._yoyoDirection !== ks && (qs = !0), this._yoyoDirection = ks
          }
          if (this._previousElapsedTime = ss, this._previousAbsoluteFrame = Os, !ks && ts >= Cs && (Os >= xs && os > 0 || Os <= 0 && os < 0)) hs = !1, Ds = Ps.evaluate(ts);
          else if (!ks && Cs >= ts && (Os <= xs && os < 0 || Os >= 0 && os > 0)) hs = !1, Ds = Ps.evaluate(Cs);
          else if (this._animationState.hs !== ls.c.ANIMATIONLOOPMODE_CYCLE) {
            const ss = ts.toString() + Cs.toString();
            if (!this._offsetsCache[ss]) {
              this._animationState.repeatCount = 0, this._animationState.hs = ls.c.ANIMATIONLOOPMODE_CYCLE;
              const ks = Ps._interpolate(Cs, this._animationState),
                os = Ps._interpolate(ts, this._animationState);
              switch (this._animationState.hs = this._getCorrectLoopMode(), Ps.dataType) {
                case ls.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[ss] = os - ks;
                  break;
                case ls.c.ANIMATIONTYPE_QUATERNION:
                case ls.c.ANIMATIONTYPE_VECTOR3:
                case ls.c.ANIMATIONTYPE_VECTOR2:
                case ls.c.ANIMATIONTYPE_SIZE:
                case ls.c.ANIMATIONTYPE_COLOR3:
                case ls.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[ss] = os.subtract(ks)
              }
              this._highLimitsCache[ss] = os
            }
            Ds = this._highLimitsCache[ss], Es = this._offsetsCache[ss]
          }
          if (void 0 === Es) switch (Ps.dataType) {
            case ls.c.ANIMATIONTYPE_FLOAT:
              Es = 0;
              break;
            case ls.c.ANIMATIONTYPE_QUATERNION:
              Es = ls.m;
              break;
            case ls.c.ANIMATIONTYPE_VECTOR3:
              Es = ls.t;
              break;
            case ls.c.ANIMATIONTYPE_VECTOR2:
              Es = ls.r;
              break;
            case ls.c.ANIMATIONTYPE_SIZE:
              Es = ls.q;
              break;
            case ls.c.ANIMATIONTYPE_COLOR3:
              Es = ls.f;
              break;
            case ls.c.ANIMATIONTYPE_COLOR4:
              Es = ls.i
          }
          const Hs = this._host ? this._host.syncRoot : null;
          let Ts, Ms = this._playbackFrames,
            ws = !1;
          if (Hs) {
            const ss = Hs.toFrame - Hs.fromFrame,
              ts = Hs.masterFrame,
              ks = (ts - Hs.fromFrame) / ss;
            zs = Cs + xs * ks;
            const os = Hs.getAnimations()[0];
            if (os && 0 !== ss) {
              const ss = xs * ks,
                Cs = os._playbackTo - os._playbackFrom;
              if (0 !== Cs && os._playbackFrom <= Hs.fromFrame && os._playbackTo >= Hs.toFrame) {
                Ms = xs * Math.round((os._playbackFrames - (os._currentFrame - os._playbackFrom)) / Cs) + ss
              } else ws = (ts - this._playbackSyncMasterFrame) * (os._playbackFrames - this._playbackSyncMasterPlayed) < 0, Ms = ss;
              ws = ws || os._playbackJumped, this._playbackSyncMasterPlayed = os._playbackFrames, this._playbackSyncMasterFrame = ts
            }
          } else zs = Os > 0 && Cs > ts || Os < 0 && Cs < ts ? hs && 0 !== xs ? ts + Os % xs : Cs : hs && 0 !== xs ? Cs + Os % xs : ts;
          if (!fs && (os > 0 && this.currentFrame > zs || os < 0 && this.currentFrame < zs) || fs && qs) {
            this._onLoop();
            for (let ss = 0; ss < ps.length; ss++) ps[ss].onlyOnce || (ps[ss].isDone = !1);
            this._animationState.key = os > 0 ? 0 : Ps.getKeys().length - 1
          }
          if (this._currentFrame = zs, this._animationState.repeatCount = 0 === xs ? 0 : Os / xs | 0, this._animationState.highLimitValue = Ds, this._animationState.offsetValue = Es, this._playbackFrom = Cs, this._playbackTo = ts, this._playbackJumped = ws, this._playbackSyncRoot = Hs, Hs) Ts = Ms;
          else if (hs) Ts = fs ? zs === Cs && Os === ts ? xs : zs - Cs : Os;
          else {
            const ss = 0 !== xs ? Math.floor(this._playbackFrames / xs) : 0;
            Ts = (zs === ts ? ss + 1 : ss) * xs
          }
          this._playbackFrames = Ts, this._playbackProgress = this._animationState.hs === ls.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? xs : Ts
        }
        const Ds = Ps._interpolate(zs, this._animationState);
        if (this.setValue(Ds, Es), ps.length)
          for (let qs = 0; qs < ps.length; qs++)
            if (xs >= 0 && zs >= ps[qs].frame && ps[qs].frame >= Cs || xs < 0 && zs <= ps[qs].frame && ps[qs].frame <= Cs) {
              const ss = ps[qs];
              ss.isDone || (ss.onlyOnce && (ps.splice(qs, 1), qs--), ss.isDone = !0, ss.action(zs))
            } return hs || (this._stopped = !0), hs
      }
    }
    var Gs = ts(43492);
    class as {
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
        for (let Cs = 0; Cs < this._runtimeAnimations.length; Cs++) {
          this._runtimeAnimations[Cs]._prepareForSpeedRatioChange(ss)
        }
        this._speedRatio = ss, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Os = arguments.length > 6 ? arguments[6] : void 0,
          zs = arguments.length > 7 ? arguments[7] : void 0,
          hs = arguments.length > 8 ? arguments[8] : void 0,
          ps = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          xs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Cs, this.fromFrame = ts, this.toFrame = ks, this.loopAnimation = Es, this.onAnimationEnd = Os, this.onAnimationLoop = hs, this.isAdditive = ps, this.playOrder = xs, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.tD = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new os.e, this.onAnimationLoopObservable = new os.e, this._scene = ss, zs && this.appendAnimations(Cs, zs), this._speedRatio = Ps, ss._activeAnimatables.push(this)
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
      appendAnimations(ss, Cs) {
        for (let ts = 0; ts < Cs.length; ts++) {
          const ks = Cs[ts],
            os = new Vs(ss, ks, this._scene, this);
          os._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(os)
        }
      }
      getAnimationByTargetProperty(ss) {
        const Cs = this._runtimeAnimations;
        for (let ts = 0; ts < Cs.length; ts++)
          if (Cs[ts].animation.targetProperty === ss) return Cs[ts].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(ss) {
        const Cs = this._runtimeAnimations;
        for (let ts = 0; ts < Cs.length; ts++)
          if (Cs[ts].animation.targetProperty === ss) return Cs[ts];
        return null
      }
      reset() {
        const ss = this._runtimeAnimations;
        for (let Cs = 0; Cs < ss.length; Cs++) ss[Cs].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(ss) {
        const Cs = this._runtimeAnimations;
        for (let ts = 0; ts < Cs.length; ts++) Cs[ts].animation.enableBlending = !0, Cs[ts].animation.blendingSpeed = ss
      }
      disableBlending() {
        const ss = this._runtimeAnimations;
        for (let Cs = 0; Cs < ss.length; Cs++) ss[Cs].animation.enableBlending = !1
      }
      goToFrame(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = this._runtimeAnimations;
        if (ts[0]) {
          const Cs = ts[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? ts[0].currentFrame;
          const ks = 0 === this.speedRatio ? 0 : (ss - this._frameToSyncFromJump) / Cs * 1e3 / this.speedRatio;
          this._manualJumpDelay = -ks
        }
        for (let ks = 0; ks < ts.length; ks++) ts[ks].goToFrame(ss, Cs ? this._weight : -1);
        this._goToFrame = ss
      }
      get paused() {
        return this.tD
      }
      pause() {
        this.tD || (this.tD = !0)
      }
      restart() {
        this.tD = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (ss || Cs) {
          const os = this._scene._activeAnimatables.indexOf(this);
          if (os > -1) {
            const Es = this._runtimeAnimations;
            for (let ts = Es.length - 1; ts >= 0; ts--) {
              const ks = Es[ts];
              ss && ks.animation.name != ss || (Cs && !Cs(ks.target) || (ks.dispose(), Es.splice(ts, 1)))
            }
            0 == Es.length && (ts || this._scene._activeAnimatables.splice(os, 1), ks || this._raiseOnAnimationEnd())
          }
        } else {
          const ss = this._scene._activeAnimatables.indexOf(this);
          if (ss > -1) {
            ts || this._scene._activeAnimatables.splice(ss, 1);
            const Cs = this._runtimeAnimations;
            for (let ss = 0; ss < Cs.length; ss++) Cs[ss].dispose();
            this._runtimeAnimations.length = 0, ks || this._raiseOnAnimationEnd()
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
        if (this.tD) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = ss), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = ss, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += ss - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !as.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Cs = !1;
        const ts = this._runtimeAnimations;
        let ks;
        for (ks = 0; ks < ts.length; ks++) {
          const os = ts[ks].animate(ss - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Cs = Cs || os
        }
        if (this.animationStarted = Cs, !Cs) {
          if (this.disposeOnEnd)
            for (ks = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(ks, 1), ks = 0; ks < ts.length; ks++) ts[ks].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Cs
      }
    }

    function Fs(ss) {
      if (0 === ss.totalWeight && 0 === ss.totalAdditiveWeight) return ss.originalValue;
      let Cs = 1;
      const ts = Es.j.pH[0],
        ks = Es.j.pH[1],
        os = Es.j.Quaternion[0];
      let Ps = 0;
      const Os = ss.animations[0],
        zs = ss.originalValue;
      let hs, ps = !1;
      if (ss.totalWeight < 1) hs = 1 - ss.totalWeight, zs.decompose(ks, os, ts);
      else {
        if (Ps = 1, Cs = ss.totalWeight, hs = Os.weight / Cs, 1 == hs) {
          if (!ss.totalAdditiveWeight) return Os.currentValue;
          ps = !0
        }
        Os.currentValue.decompose(ks, os, ts)
      }
      if (!ps) {
        ks.scaleInPlace(hs), ts.scaleInPlace(hs), os.scaleInPlace(hs);
        for (let Os = Ps; Os < ss.animations.length; Os++) {
          const Ps = ss.animations[Os];
          if (0 === Ps.weight) continue;
          hs = Ps.weight / Cs;
          const zs = Es.j.pH[2],
            ps = Es.j.pH[3],
            xs = Es.j.Quaternion[1];
          Ps.currentValue.decompose(ps, xs, zs), ps.scaleAndAddToRef(hs, ks), xs.scaleAndAddToRef(Es.d.Dot(os, xs) > 0 ? hs : -hs, os), zs.scaleAndAddToRef(hs, ts)
        }
        os.normalize()
      }
      for (let Ds = 0; Ds < ss.additiveAnimations.length; Ds++) {
        const Cs = ss.additiveAnimations[Ds];
        if (0 === Cs.weight) continue;
        const Ps = Es.j.pH[2],
          Os = Es.j.pH[3],
          zs = Es.j.Quaternion[1];
        Cs.currentValue.decompose(Os, zs, Ps), Os.multiplyToRef(ks, Os), Es.r.LerpToRef(ks, Os, Cs.weight, ks), os.multiplyToRef(zs, zs), Es.d.SlerpToRef(os, zs, Cs.weight, os), Ps.scaleAndAddToRef(Cs.weight, ts)
      }
      const xs = Os ? Os._animationState.workValue : Es.j.Matrix[0].clone();
      return Es.b.ComposeToRef(ks, os, ts, xs), xs
    }

    function Bs(ss, Cs) {
      if (0 === ss.totalWeight && 0 === ss.totalAdditiveWeight) return Cs;
      const ts = ss.animations[0],
        ks = ss.originalValue;
      let os = Cs;
      if (0 === ss.totalWeight && ss.totalAdditiveWeight > 0) os.UW(ks);
      else if (1 === ss.animations.length) {
        if (Es.d.SlerpToRef(ks, ts.currentValue, Math.min(1, ss.totalWeight), os), 0 === ss.totalAdditiveWeight) return os
      } else if (ss.animations.length > 1) {
        let ts, Ps, Os = 1;
        if (ss.totalWeight < 1) {
          const Cs = 1 - ss.totalWeight;
          ts = [], Ps = [], ts.push(ks), Ps.push(Cs)
        } else {
          if (2 === ss.animations.length && (Es.d.SlerpToRef(ss.animations[0].currentValue, ss.animations[1].currentValue, ss.animations[1].weight / ss.totalWeight, Cs), 0 === ss.totalAdditiveWeight)) return Cs;
          ts = [], Ps = [], Os = ss.totalWeight
        }
        for (let Cs = 0; Cs < ss.animations.length; Cs++) {
          const ks = ss.animations[Cs];
          ts.push(ks.currentValue), Ps.push(ks.weight / Os)
        }
        let zs = 0;
        for (let ss = 0; ss < ts.length;) ss ? (zs += Ps[ss], Es.d.SlerpToRef(os, ts[ss], Ps[ss] / zs, os), ss++) : (Es.d.SlerpToRef(ts[ss], ts[ss + 1], Ps[ss + 1] / (Ps[ss] + Ps[ss + 1]), Cs), os = Cs, zs = Ps[ss] + Ps[ss + 1], ss += 2)
      }
      for (let Ps = 0; Ps < ss.additiveAnimations.length; Ps++) {
        const Cs = ss.additiveAnimations[Ps];
        0 !== Cs.weight && (os.multiplyToRef(Cs.currentValue, Es.j.Quaternion[0]), Es.d.SlerpToRef(os, Es.j.Quaternion[0], Cs.weight, os))
      }
      return os
    }

    function bs(ss, Cs) {
      Cs && (Cs.prototype.copyAnimationRange = function(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new ls.c(this.name, "_matrix", ss.animations[0].framePerSecond, ls.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Es = ss.animations[0].getRange(Cs);
        if (!Es) return !1;
        const Ps = Es.from,
          Os = Es.to,
          zs = ss.animations[0].getKeys(),
          hs = ss.length,
          ps = ss.getParent(),
          xs = this.getParent(),
          Ds = ks && ps && hs && this.length && hs !== this.length,
          qs = Ds && xs && ps ? xs.length / ps.length : 1,
          fs = ks && !xs && os && (1 !== os.x || 1 !== os.y || 1 !== os.z),
          Hs = this.animations[0].getKeys();
        let Ts, Ms, ws;
        for (let Xs = 0, As = zs.length; Xs < As; Xs++) Ts = zs[Xs], Ts.frame >= Ps && Ts.frame <= Os && (ks ? (ws = Ts.value.clone(), Ds ? (Ms = ws.getTranslation(), ws.setTranslation(Ms.scaleInPlace(qs))) : fs && os ? (Ms = ws.getTranslation(), ws.setTranslation(Ms.multiplyInPlace(os))) : ws = Ts.value) : ws = Ts.value, Hs.push({
          frame: Ts.frame + ts,
          value: ws
        }));
        return this.animations[0].createRange(Cs, Ps + ts, Os + ts), !0
      }), ss && (ss.prototype._animate = function(ss) {
        const Cs = this._animationWrites,
          ts = this._animationWriteCount;
        let ks = 0;
        for (let Es = this._animationStepWriteCount; Es < ts; Es++) {
          const ss = Cs[Es];
          ss.iT && -1 === ss.weight || (ss.iT = !0, Cs[Es] = Cs[ks], Cs[ks] = ss, ks++)
        }
        for (let Es = ks; Es < ts; Es++) {
          const ss = Cs[Es];
          ss.runtimeAnimation = null, ss.target = null
        }
        if (this._animationWriteCount = ks, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const os = Gs.b.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = os
        }
        this.deltaTime = void 0 !== ss ? ss : this.useConstantAnimationDeltaTime ? 16 : (os - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = os;
        const Ps = this._activeAnimatables;
        if (0 === Ps.length) return;
        this._animationTime += this.deltaTime;
        const Os = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Es = 0; Es < Ps.length; Es++) {
          const ss = Ps[Es];
          !ss._animate(Os) && ss.disposeOnEnd && Es--
        }! function(ss) {
          if (ss._registeredForLateAnimationBindings.length) {
            for (let Cs = 0; Cs < ss._registeredForLateAnimationBindings.length; Cs++) {
              const ts = ss._registeredForLateAnimationBindings.data[Cs];
              for (const ss in ts._lateAnimationHolders) {
                const Cs = ts._lateAnimationHolders[ss],
                  ks = Cs.animations[0],
                  os = Cs.originalValue;
                if (void 0 === os || null === os) continue;
                const Ps = ls.c.AllowMatrixDecomposeForInterpolation && os.m;
                let Os = ts[ss];
                if (Ps) Os = Fs(Cs);
                else if (void 0 !== os.w) Os = Bs(Cs, Os || Es.d.Identity());
                else {
                  let ss = 0,
                    ts = 1;
                  const Es = ks && ks._animationState.hs === ls.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Cs.totalWeight < 1) Os = Es ? os.clone ? os.clone() : os : ks && os.scale ? os.scale(1 - Cs.totalWeight) : ks ? os * (1 - Cs.totalWeight) : os.clone ? os.clone() : os;
                  else if (ks) {
                    ts = Cs.totalWeight;
                    const Ps = ks.weight / ts;
                    Os = 1 !== Ps ? ks.currentValue.scale ? ks.currentValue.scale(Ps) : ks.currentValue * Ps : (Cs.animations.length > 1 || Cs.additiveAnimations.length > 0) && ks.currentValue.clone ? ks.currentValue.clone() : ks.currentValue, Es && (Os.addToRef ? Os.addToRef(os, Os) : Os += os), ss = 1
                  }
                  for (let ks = ss; ks < Cs.animations.length; ks++) {
                    const ss = Cs.animations[ks],
                      os = ss.weight / ts;
                    os && (ss.currentValue.scaleAndAddToRef ? ss.currentValue.scaleAndAddToRef(os, Os) : Os += ss.currentValue * os)
                  }
                  for (let ks = 0; ks < Cs.additiveAnimations.length; ks++) {
                    const ss = Cs.additiveAnimations[ks],
                      ts = ss.weight;
                    ts && (ss.currentValue.scaleAndAddToRef ? ss.currentValue.scaleAndAddToRef(ts, Os) : Os += ss.currentValue * ts)
                  }
                }
                ts[ss] = Os
              }
              ts._lateAnimationHolders = {}
            }
            ss._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, ss.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((ss, Cs) => ss.playOrder - Cs.playOrder))
      }, ss.prototype.beginWeightedAnimation = function(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          os = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ps = arguments.length > 6 ? arguments[6] : void 0,
          Os = arguments.length > 7 ? arguments[7] : void 0,
          zs = arguments.length > 8 ? arguments[8] : void 0,
          hs = arguments.length > 9 ? arguments[9] : void 0,
          ps = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const xs = this.beginAnimation(ss, Cs, ts, os, Es, Ps, Os, !1, zs, hs, ps);
        return xs.weight = ks, xs
      }, ss.prototype.beginAnimation = function(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Es = arguments.length > 5 ? arguments[5] : void 0,
          Ps = arguments.length > 6 ? arguments[6] : void 0,
          Os = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          zs = arguments.length > 8 ? arguments[8] : void 0,
          hs = arguments.length > 9 ? arguments[9] : void 0,
          ps = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (os < 0) {
          const ss = Cs;
          Cs = ts, ts = ss, os = -os
        }
        Cs > ts && (os = -os), Os && this.stopAnimation(ss, void 0, zs), Ps || (Ps = new as(this, ss, Cs, ts, ks, os, Es, void 0, hs, ps));
        const xs = !zs || zs(ss);
        if (ss.animations && xs && Ps.appendAnimations(ss, ss.animations), ss.getAnimatables) {
          const ps = ss.getAnimatables();
          for (let ss = 0; ss < ps.length; ss++) this.beginAnimation(ps[ss], Cs, ts, ks, os, Es, Ps, Os, zs, hs)
        }
        return Ps.reset(), Ps
      }, ss.prototype.beginHierarchyAnimation = function(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ps = arguments.length > 6 ? arguments[6] : void 0,
          Os = arguments.length > 7 ? arguments[7] : void 0,
          zs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          hs = arguments.length > 9 ? arguments[9] : void 0,
          ps = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const xs = ss.getDescendants(Cs),
          Ds = [];
        Ds.push(this.beginAnimation(ss, ts, ks, os, Es, Ps, Os, zs, hs, void 0, ps));
        for (const qs of xs) Ds.push(this.beginAnimation(qs, ts, ks, os, Es, Ps, Os, zs, hs, void 0, ps));
        return Ds
      }, ss.prototype.beginDirectAnimation = function(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Es < 0) {
          const ss = ts;
          ts = ks, ks = ss, Es = -Es
        }
        ts > ks && (Es = -Es);
        return new as(this, ss, ts, ks, os, Es, arguments.length > 6 ? arguments[6] : void 0, Cs, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, ss.prototype.beginDirectHierarchyAnimation = function(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        let hs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const ps = ss.getDescendants(Cs),
          xs = [];
        xs.push(this.beginDirectAnimation(ss, ts, ks, os, Es, Ps, Os, zs, hs));
        for (const Ds of ps) xs.push(this.beginDirectAnimation(Ds, ts, ks, os, Es, Ps, Os, zs, hs));
        return xs
      }, ss.prototype.getAnimatableByTarget = function(ss) {
        for (let Cs = 0; Cs < this._activeAnimatables.length; Cs++)
          if (this._activeAnimatables[Cs].target === ss) return this._activeAnimatables[Cs];
        return null
      }, ss.prototype.getAllAnimatablesByTarget = function(ss) {
        const Cs = [];
        for (let ts = 0; ts < this._activeAnimatables.length; ts++) this._activeAnimatables[ts].target === ss && Cs.push(this._activeAnimatables[ts]);
        return Cs
      }, ss.prototype.stopAnimation = function(ss, Cs, ts) {
        const ks = this.getAllAnimatablesByTarget(ss);
        for (const os of ks) os.stop(Cs, ts)
      }, ss.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let ss = 0; ss < this._activeAnimatables.length; ss++) this._activeAnimatables[ss].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const ss of this.animationGroups) ss.stop()
      })
    }
    as.ProcessPausedAnimatables = !1;
    var cs, Ks = ts(40182),
      Rs = ts(43787),
      Ls = ts(43468);
    class gs extends Rs.e {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(ss) {
        (ss.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.UW(ss), this._markAsDirtyAndDecompose())
      }
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(ss, Cs.JY(), !1), this.name = ss, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Cs, this._localMatrix = ks?.clone() ?? Es.b.Identity(), this._restMatrix = os ?? this._localMatrix.clone(), this._bindMatrix = Ps ?? this._localMatrix.clone(), this._index = Os, this._absoluteMatrix = new Es.b, this._absoluteBindMatrix = new Es.b, this._absoluteInverseBindMatrix = new Es.b, this._finalMatrix = new Es.b, Cs.bones.push(this), this.setParent(ts, !1), this._updateAbsoluteBindMatrices()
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
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== ss) {
          if (this.parent) {
            const ss = this.parent.children.indexOf(this); - 1 !== ss && this.parent.children.splice(ss, 1)
          }
          this._parentNode = ss, this.parent && this.parent.children.push(this), Cs && this._updateAbsoluteBindMatrices(), this.FEs()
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
        this._restMatrix.UW(ss)
      }
      setRestPose(ss) {
        this.setRestMatrix(ss)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(ss) {
        this.Hks(ss)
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
          const ss = Es.j.pH[0],
            Cs = Es.j.Quaternion[0],
            ts = Es.j.pH[1];
          this.getRestMatrix().decompose(ss, Cs, ts), this._linkedTransformNode.position.UW(ts), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Es.d.Identity(), this._linkedTransformNode.rotationQuaternion.UW(Cs), this._linkedTransformNode.jx.UW(ss)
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
        return this._decompose(), this.ros
      }
      set position(ss) {
        this._decompose(), this.ros.UW(ss), this._markAsDirtyAndCompose()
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
      get jx() {
        return this.getScale()
      }
      set jx(ss) {
        this.setScale(ss)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Es.r.Zero(), this._localRotation = Es.d.Zero(), this.ros = Es.r.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.ros))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Es.b.ComposeToRef(this._localScaling, this._localRotation, this.ros, this._localMatrix)) : this._needToCompose = !1)
      }
      Hks(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.UW(ss), Cs && this._updateAbsoluteBindMatrices(), ts ? this._matrix = ss : this.FEs()
      }
      _updateAbsoluteBindMatrices(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (ss || (ss = this._bindMatrix), this.parent ? ss.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.UW(ss), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Cs)
          for (let ts = 0; ts < this.children.length; ts++) this.children[ts]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      FEs() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.FEs(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.FEs(), this._needToDecompose = !0
      }
      _updatePosition(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const os = this.getLocalMatrix();
        if (0 == Cs) ks ? (os.addAtIndex(12, ss.x), os.addAtIndex(13, ss.y), os.addAtIndex(14, ss.z)) : os.setTranslationFromFloats(ss.x, ss.y, ss.z);
        else {
          const Cs = gs._TmpMats[0],
            Ps = gs._TmpVecs[0];
          this.parent ? (Cs.UW(this.parent.getAbsoluteMatrix()), ts && Cs.multiplyToRef(ts.getWorldMatrix(), Cs)) : Es.b.IdentityToRef(Cs), ks && Cs.setTranslationFromFloats(0, 0, 0), Cs.invert(), Es.r.TransformCoordinatesToRef(ss, Cs, Ps), ks ? (os.addAtIndex(12, Ps.x), os.addAtIndex(13, Ps.y), os.addAtIndex(14, Ps.z)) : os.setTranslationFromFloats(Ps.x, Ps.y, Ps.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ss, Cs, ts, !0)
      }
      setPosition(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ss, Cs, ts, !1)
      }
      setAbsolutePosition(ss, Cs) {
        this.setPosition(ss, 1, Cs)
      }
      scale(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const os = this.getLocalMatrix(),
          Ps = gs._TmpMats[0];
        Es.b.ScalingToRef(ss, Cs, ts, Ps), Ps.multiplyToRef(os, os), Ps.invert();
        for (const Es of this.children) {
          const ks = Es.getLocalMatrix();
          ks.multiplyToRef(Ps, ks), ks.multiplyAtIndex(12, ss), ks.multiplyAtIndex(13, Cs), ks.multiplyAtIndex(14, ts), Es._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), ks)
          for (const Es of this.children) Es.scale(ss, Cs, ts, ks)
      }
      setScale(ss) {
        this._decompose(), this._localScaling.UW(ss), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(ss) {
        this._decompose(), ss.UW(this._localScaling)
      }
      setYawPitchRoll(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          os = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === ks) {
          const Ps = gs._TmpQuat;
          return Es.d.RotationYawPitchRollToRef(ss, Cs, ts, Ps), void this.setRotationQuaternion(Ps, ks, os)
        }
        const Ps = gs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Ps, os)) return;
        const Os = gs._TmpMats[1];
        Es.b.RotationYawPitchRollToRef(ss, Cs, ts, Os), Ps.multiplyToRef(Os, Os), this._rotateWithMatrix(Os, ks, os)
      }
      rotate(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 ? arguments[3] : void 0;
        const os = gs._TmpMats[0];
        os.setTranslationFromFloats(0, 0, 0), Es.b.RotationAxisToRef(ss, Cs, os), this._rotateWithMatrix(os, ts, ks)
      }
      setAxisAngle(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === ts) {
          const os = gs._TmpQuat;
          return Es.d.RotationAxisToRef(ss, Cs, os), void this.setRotationQuaternion(os, ts, ks)
        }
        const os = gs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(os, ks)) return;
        const Ps = gs._TmpMats[1];
        Es.b.RotationAxisToRef(ss, Cs, Ps), os.multiplyToRef(Ps, Ps), this._rotateWithMatrix(Ps, ts, ks)
      }
      setRotation(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(ss.y, ss.x, ss.z, Cs, ts)
      }
      setRotationQuaternion(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Cs) return this._decompose(), this._localRotation.UW(ss), void this._markAsDirtyAndCompose();
        const ks = gs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(ks, ts)) return;
        const os = gs._TmpMats[1];
        Es.b.FromQuaternionToRef(ss, os), ks.multiplyToRef(os, os), this._rotateWithMatrix(os, Cs, ts)
      }
      setRotationMatrix(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Cs) {
          const ks = gs._TmpQuat;
          return Es.d.FromRotationMatrixToRef(ss, ks), void this.setRotationQuaternion(ks, Cs, ts)
        }
        const ks = gs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(ks, ts)) return;
        const os = gs._TmpMats[1];
        os.UW(ss), ks.multiplyToRef(ss, os), this._rotateWithMatrix(os, Cs, ts)
      }
      _rotateWithMatrix(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const ks = this.getLocalMatrix(),
          os = ks.m[12],
          Es = ks.m[13],
          Ps = ks.m[14],
          Os = this.getParent(),
          zs = gs._TmpMats[3],
          hs = gs._TmpMats[4];
        Os && 1 == Cs ? (ts ? (zs.UW(ts.getWorldMatrix()), Os.getAbsoluteMatrix().multiplyToRef(zs, zs)) : zs.UW(Os.getAbsoluteMatrix()), hs.UW(zs), hs.invert(), ks.multiplyToRef(zs, ks), ks.multiplyToRef(ss, ks), ks.multiplyToRef(hs, ks)) : 1 == Cs && ts ? (zs.UW(ts.getWorldMatrix()), hs.UW(zs), hs.invert(), ks.multiplyToRef(zs, ks), ks.multiplyToRef(ss, ks), ks.multiplyToRef(hs, ks)) : ks.multiplyToRef(ss, ks), ks.setTranslationFromFloats(os, Es, Ps), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(ss, Cs) {
        const ts = gs._TmpMats[2];
        return ss.UW(this.getAbsoluteMatrix()), Cs ? (ss.multiplyToRef(Cs.getWorldMatrix(), ss), Es.b.ScalingToRef(Cs.jx.x, Cs.jx.y, Cs.jx.z, ts)) : Es.b.IdentityToRef(ts), ss.invert(), !isNaN(ss.m[0]) && (ts.multiplyAtIndex(0, this._scalingDeterminant), ss.multiplyToRef(ts, ss), !0)
      }
      cV() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ts = Es.r.Zero();
        return this.getPositionToRef(ss, Cs, ts), ts
      }
      getPositionToRef() {
        let ss = arguments.length > 1 ? arguments[1] : void 0,
          Cs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const ss = this.getLocalMatrix();
          Cs.x = ss.m[12], Cs.y = ss.m[13], Cs.z = ss.m[14]
        } else {
          const ts = gs._TmpMats[0].UW(this.getAbsoluteMatrix());
          ss && ts.multiplyToRef(ss.getWorldMatrix(), ts), Cs.x = ts.m[12], Cs.y = ts.m[13], Cs.z = ts.m[14]
        }
      }
      getAbsolutePosition() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Cs = Es.r.Zero();
        return this.getPositionToRef(1, ss, Cs), Cs
      }
      getAbsolutePositionToRef(ss, Cs) {
        this.getPositionToRef(1, ss, Cs)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.UW(this._localMatrix);
          const ss = this._skeleton.getPoseMatrix();
          ss && this._absoluteMatrix.multiplyToRef(ss, this._absoluteMatrix)
        }
        const ss = this.children,
          Cs = ss.length;
        for (let ts = 0; ts < Cs; ts++) ss[ts].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      ACs(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ts = Es.r.Zero();
        return this.getDirectionToRef(ss, Cs, ts), ts
      }
      getDirectionToRef(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const ks = gs._TmpMats[0].UW(this.getAbsoluteMatrix());
        Cs && ks.multiplyToRef(Cs.getWorldMatrix(), ks), Es.r.TransformNormalToRef(ss, ks, ts), ts.normalize()
      }
      getRotation() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ts = Es.r.Zero();
        return this.getRotationToRef(ss, Cs, ts), ts
      }
      getRotationToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const ks = gs._TmpQuat;
        this.getRotationQuaternionToRef(ss, Cs, ks), ks.toEulerAnglesToRef(ts)
      }
      getRotationQuaternion() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ts = Es.d.Identity();
        return this.getRotationQuaternionToRef(ss, Cs, ts), ts
      }
      getRotationQuaternionToRef() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Cs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Cs.UW(this._localRotation);
        else {
          const ts = gs._TmpMats[0],
            ks = this.getAbsoluteMatrix();
          ss ? ks.multiplyToRef(ss.getWorldMatrix(), ts) : ts.UW(ks), ts.multiplyAtIndex(0, this._scalingDeterminant), ts.multiplyAtIndex(1, this._scalingDeterminant), ts.multiplyAtIndex(2, this._scalingDeterminant), ts.decompose(void 0, Cs, void 0)
        }
      }
      getRotationMatrix() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 ? arguments[1] : void 0;
        const ts = Es.b.Identity();
        return this.getRotationMatrixToRef(ss, Cs, ts), ts
      }
      getRotationMatrixToRef() {
        let ss = arguments.length > 1 ? arguments[1] : void 0,
          Cs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Cs);
        else {
          const ts = gs._TmpMats[0],
            ks = this.getAbsoluteMatrix();
          ss ? ks.multiplyToRef(ss.getWorldMatrix(), ts) : ts.UW(ks), ts.multiplyAtIndex(0, this._scalingDeterminant), ts.multiplyAtIndex(1, this._scalingDeterminant), ts.multiplyAtIndex(2, this._scalingDeterminant), ts.getRotationMatrixToRef(Cs)
        }
      }
      getAbsolutePositionFromLocal(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ts = Es.r.Zero();
        return this.getAbsolutePositionFromLocalToRef(ss, Cs, ts), ts
      }
      getAbsolutePositionFromLocalToRef(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const ks = gs._TmpMats[0].UW(this.getAbsoluteMatrix());
        Cs && ks.multiplyToRef(Cs.getWorldMatrix(), ks), Es.r.TransformCoordinatesToRef(ss, ks, ts)
      }
      getLocalPositionFromAbsolute(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ts = Es.r.Zero();
        return this.getLocalPositionFromAbsoluteToRef(ss, Cs, ts), ts
      }
      getLocalPositionFromAbsoluteToRef(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const ks = gs._TmpMats[0].UW(this.getAbsoluteMatrix());
        Cs && ks.multiplyToRef(Cs.getWorldMatrix(), ks), ks.invert(), Es.r.TransformCoordinatesToRef(ss, ks, ts)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const ss = this._skeleton.bones.indexOf(this);
        if (-1 !== ss && this._skeleton.bones.splice(ss, 1), this._parentNode && this._parentNode.children) {
          const ss = this._parentNode.children,
            Cs = ss.indexOf(this); - 1 !== Cs && ss.splice(Cs, 1)
        }
        super.dispose()
      }
    }
    gs._TmpVecs = (0, Ks.b)(2, Es.r.Zero), gs._TmpQuat = Es.d.Identity(), gs._TmpMats = (0, Ks.b)(5, Es.b.Identity), (cs = gs.prototype).copyAnimationRange ?? (cs.copyAnimationRange = (0, Ls.i)("Bone", "copyAnimationRange"));
    var Us = ts(43680);
    let ys = !1;
    var Ws = ts(43546),
      is = ts(43875),
      rs = ts(43883),
      Zs = ts(43881),
      Qs = ts(43707);

    function Is(ss, Cs) {
      const ts = (0, qs.RandomRange)(0, 1);
      ps.f.LerpToRef(Cs.color1, Cs.color2, ts, ss.color)
    }

    function Ys(ss, Cs) {
      Cs.colorDead.subtractToRef(ss.color, Cs._colorDiff), Cs._colorDiff.scaleToRef(1 / ss.lifeTime, ss.colorStep)
    }

    function ds(ss, Cs) {
      ss._properties.currentColorGradient = Cs._colorGradients[0], ss._properties.currentColorGradient.getColorToRef(ss.color), ss._properties.currentColor1.UW(ss.color), Cs._colorGradients.length > 1 ? Cs._colorGradients[1].getColorToRef(ss._properties.currentColor2) : ss._properties.currentColor2.UW(ss.color)
    }

    function es(ss, Cs) {
      const ts = Cs._colorGradients;
      ks.m.GetCurrentGradient(Cs._ratio, ts, ((Cs, ts, ks) => {
        Cs !== ss._properties.currentColorGradient && (ss._properties.currentColor1.UW(ss._properties.currentColor2), ts.getColorToRef(ss._properties.currentColor2), ss._properties.currentColorGradient = Cs), ps.f.LerpToRef(ss._properties.currentColor1, ss._properties.currentColor2, ks, ss.color), ss.color.a < 0 && (ss.color.a = 0)
      }))
    }

    function Ns(ss, Cs) {
      ss.colorStep.scaleToRef(Cs._scaledUpdateSpeed, Cs._scaledColorStep), ss.color.addInPlace(Cs._scaledColorStep), ss.color.a < 0 && (ss.color.a = 0)
    }

    function ms(ss, Cs) {
      ks.m.GetCurrentGradient(Cs._ratio, Cs._angularSpeedGradients, ((Cs, ts, ks) => {
        Cs !== ss._properties.currentAngularSpeedGradient && (ss._properties.currentAngularSpeed1 = ss._properties.currentAngularSpeed2, ss._properties.currentAngularSpeed2 = ts.getFactor(), ss._properties.currentAngularSpeedGradient = Cs), ss.angularSpeed = (0, qs.Lerp)(ss._properties.currentAngularSpeed1, ss._properties.currentAngularSpeed2, ks)
      }))
    }

    function sC(ss, Cs) {
      ss.angle += ss.angularSpeed * Cs._scaledUpdateSpeed
    }

    function CC(ss, Cs) {
      Cs.particleEmitterType.startDirectionFunction(Cs._emitterWorldMatrix, ss.direction, ss, Cs.isLocal, Cs._emitterInverseWorldMatrix)
    }

    function tC(ss, Cs) {
      Cs.startDirectionFunction(Cs._emitterWorldMatrix, ss.direction, ss, Cs.isLocal)
    }

    function kC(ss, Cs) {
      ss._properties.currentVelocityGradient = Cs._velocityGradients[0], ss._properties.currentVelocity1 = ss._properties.currentVelocityGradient.getFactor(), Cs._velocityGradients.length > 1 ? ss._properties.currentVelocity2 = Cs._velocityGradients[1].getFactor() : ss._properties.currentVelocity2 = ss._properties.currentVelocity1
    }

    function oC(ss, Cs) {
      ss._properties.currentLimitVelocityGradient = Cs._limitVelocityGradients[0], ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocityGradient.getFactor(), Cs._limitVelocityGradients.length > 1 ? ss._properties.currentLimitVelocity2 = Cs._limitVelocityGradients[1].getFactor() : ss._properties.currentLimitVelocity2 = ss._properties.currentLimitVelocity1
    }

    function EC(ss, Cs) {
      ks.m.GetCurrentGradient(Cs._ratio, Cs._velocityGradients, ((Cs, ts, ks) => {
        Cs !== ss._properties.currentVelocityGradient && (ss._properties.currentVelocity1 = ss._properties.currentVelocity2, ss._properties.currentVelocity2 = ts.getFactor(), ss._properties.currentVelocityGradient = Cs), ss._properties.directionScale *= (0, qs.Lerp)(ss._properties.currentVelocity1, ss._properties.currentVelocity2, ks)
      }))
    }

    function PC(ss, Cs) {
      ks.m.GetCurrentGradient(Cs._ratio, Cs._limitVelocityGradients, ((ts, ks, os) => {
        ts !== ss._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocity2, ss._properties.currentLimitVelocity2 = ks.getFactor(), ss._properties.currentLimitVelocityGradient = ts);
        const Es = (0, qs.Lerp)(ss._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2, os);
        ss.direction.length() > Es && ss.direction.scaleInPlace(Cs.limitVelocityDamping)
      }))
    }

    function OC(ss) {
      ss.direction.scaleToRef(ss._properties.directionScale, ss._properties.scaledDirection)
    }

    function zC(ss, Cs) {
      Cs.particleEmitterType.startPositionFunction(Cs._emitterWorldMatrix, ss.position, ss, Cs.isLocal)
    }

    function hC(ss, Cs) {
      Cs.startPositionFunction(Cs._emitterWorldMatrix, ss.position, ss, Cs.isLocal)
    }

    function pC(ss, Cs) {
      ss._properties.localPosition ? ss._properties.localPosition.UW(ss.position) : ss._properties.localPosition = ss.position.clone(), Es.r.TransformCoordinatesToRef(ss._properties.localPosition, Cs._emitterWorldMatrix, ss.position)
    }

    function xC(ss, Cs) {
      Cs.isLocal && ss._properties.localPosition ? (ss._properties.localPosition.addInPlace(ss._properties.scaledDirection), Es.r.TransformCoordinatesToRef(ss._properties.localPosition, Cs._emitterWorldMatrix, ss.position)) : ss.position.addInPlace(ss._properties.scaledDirection)
    }

    function DC(ss, Cs) {
      ss._properties.currentDragGradient = Cs._dragGradients[0], ss._properties.currentDrag1 = ss._properties.currentDragGradient.getFactor(), Cs._dragGradients.length > 1 ? ss._properties.currentDrag2 = Cs._dragGradients[1].getFactor() : ss._properties.currentDrag2 = ss._properties.currentDrag1
    }

    function qC(ss, Cs) {
      ks.m.GetCurrentGradient(Cs._ratio, Cs._dragGradients, ((Cs, ts, ks) => {
        Cs !== ss._properties.currentDragGradient && (ss._properties.currentDrag1 = ss._properties.currentDrag2, ss._properties.currentDrag2 = ts.getFactor(), ss._properties.currentDragGradient = Cs);
        const os = (0, qs.Lerp)(ss._properties.currentDrag1, ss._properties.currentDrag2, ks);
        ss._properties.scaledDirection.scaleInPlace(1 - os)
      }))
    }

    function fC(ss, Cs) {
      ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.Bks(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2.Bks(Math.random(), Math.random(), Math.random())) : (ss._properties.randomNoiseCoordinates1 = new Es.r(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2 = new Es.r(Math.random(), Math.random(), Math.random()))
    }

    function HC(ss, Cs) {
      const ts = Cs._noiseTextureData,
        ks = Cs._noiseTextureSize;
      if (ts && ks && ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2) {
        const os = Cs._fetchR(ss._properties.randomNoiseCoordinates1.x, ss._properties.randomNoiseCoordinates1.y, ks.width, ks.height, ts),
          Ps = Cs._fetchR(ss._properties.randomNoiseCoordinates1.z, ss._properties.randomNoiseCoordinates2.x, ks.width, ks.height, ts),
          Os = Cs._fetchR(ss._properties.randomNoiseCoordinates2.y, ss._properties.randomNoiseCoordinates2.z, ks.width, ks.height, ts),
          zs = Es.j.pH[0],
          hs = Es.j.pH[1];
        zs.Bks((2 * os - 1) * Cs.noiseStrength.x, (2 * Ps - 1) * Cs.noiseStrength.y, (2 * Os - 1) * Cs.noiseStrength.z), zs.scaleToRef(Cs._tempScaledUpdateSpeed, hs), ss.direction.addInPlace(hs)
      }
    }

    function TC(ss, Cs) {
      Cs.gravity.scaleToRef(Cs._tempScaledUpdateSpeed, Cs._scaledGravity), ss.direction.addInPlace(Cs._scaledGravity)
    }

    function MC(ss, Cs) {
      ss.size = (0, qs.RandomRange)(Cs.minSize, Cs.maxSize), ss.scale.Bks((0, qs.RandomRange)(Cs.minScaleX, Cs.maxScaleX), (0, qs.RandomRange)(Cs.minScaleY, Cs.maxScaleY))
    }

    function wC(ss, Cs) {
      ss._properties.currentSizeGradient = Cs._sizeGradients[0], ss._properties.currentSize1 = ss._properties.currentSizeGradient.getFactor(), ss.size = ss._properties.currentSize1, Cs._sizeGradients.length > 1 ? ss._properties.currentSize2 = Cs._sizeGradients[1].getFactor() : ss._properties.currentSize2 = ss._properties.currentSize1, ss.scale.Bks((0, qs.RandomRange)(Cs.minScaleX, Cs.maxScaleX), (0, qs.RandomRange)(Cs.minScaleY, Cs.maxScaleY))
    }

    function XC(ss, Cs) {
      const ts = Cs._actualFrame / Cs.targetStopDuration;
      ks.m.GetCurrentGradient(ts, Cs._startSizeGradients, ((ts, ks, os) => {
        ts !== Cs._currentStartSizeGradient && (Cs._currentStartSize1 = Cs._currentStartSize2, Cs._currentStartSize2 = ks.getFactor(), Cs._currentStartSizeGradient = ts);
        const Es = (0, qs.Lerp)(Cs._currentStartSize1, Cs._currentStartSize2, os);
        ss.scale.scaleInPlace(Es)
      }))
    }

    function AC(ss, Cs) {
      ks.m.GetCurrentGradient(Cs._ratio, Cs._sizeGradients, ((Cs, ts, ks) => {
        Cs !== ss._properties.currentSizeGradient && (ss._properties.currentSize1 = ss._properties.currentSize2, ss._properties.currentSize2 = ts.getFactor(), ss._properties.currentSizeGradient = Cs), ss.size = (0, qs.Lerp)(ss._properties.currentSize1, ss._properties.currentSize2, ks)
      }))
    }

    function SC(ss, Cs) {
      ss.remapData = new Es.u(0, 1, 0, 1)
    }

    function uC(ss, Cs) {
      Cs._colorRemapGradients && Cs._colorRemapGradients.length > 0 && ks.m.GetCurrentGradient(Cs._ratio, Cs._colorRemapGradients, ((Cs, ts, ks) => {
        const os = (0, qs.Lerp)(Cs.factor1, ts.factor1, ks),
          Es = (0, qs.Lerp)(Cs.factor2, ts.factor2, ks);
        ss.remapData.x = os, ss.remapData.y = Es - os
      })), Cs._alphaRemapGradients && Cs._alphaRemapGradients.length > 0 && ks.m.GetCurrentGradient(Cs._ratio, Cs._alphaRemapGradients, ((Cs, ts, ks) => {
        const os = (0, qs.Lerp)(Cs.factor1, ts.factor1, ks),
          Es = (0, qs.Lerp)(Cs.factor2, ts.factor2, ks);
        ss.remapData.z = os, ss.remapData.w = Es - os
      }))
    }

    function nC(ss, Cs) {
      const ts = (0, qs.Clamp)(Cs._actualFrame / Cs.targetStopDuration);
      ks.m.GetCurrentGradient(ts, Cs._lifeTimeGradients, ((Cs, ks) => {
        const os = Cs,
          Es = ks,
          Ps = os.getFactor(),
          Os = Es.getFactor(),
          zs = (ts - os.gradient) / (Es.gradient - os.gradient);
        ss.lifeTime = (0, qs.Lerp)(Ps, Os, zs)
      })), Cs._emitPower = (0, qs.RandomRange)(Cs.minEmitPower, Cs.maxEmitPower)
    }

    function vC(ss, Cs) {
      ss.lifeTime = (0, qs.RandomRange)(Cs.minLifeTime, Cs.maxLifeTime), Cs._emitPower = (0, qs.RandomRange)(Cs.minEmitPower, Cs.maxEmitPower)
    }

    function lC(ss, Cs) {
      0 === Cs._emitPower ? (ss._properties.initialDirection ? ss._properties.initialDirection.UW(ss.direction) : ss._properties.initialDirection = ss.direction.clone(), ss.direction.set(0, 0, 0)) : (ss._properties.initialDirection = null, ss.direction.scaleInPlace(Cs._emitPower)), ss.direction.addInPlace(Cs._inheritedVelocityOffset)
    }

    function VC(ss, Cs) {
      ss.angularSpeed = (0, qs.RandomRange)(Cs.minAngularSpeed, Cs.maxAngularSpeed), ss.angle = (0, qs.RandomRange)(Cs.minInitialRotation, Cs.maxInitialRotation)
    }

    function GC(ss, Cs) {
      ss._properties.currentAngularSpeedGradient = Cs._angularSpeedGradients[0], ss.angularSpeed = ss._properties.currentAngularSpeedGradient.getFactor(), ss._properties.currentAngularSpeed1 = ss.angularSpeed, Cs._angularSpeedGradients.length > 1 ? ss._properties.currentAngularSpeed2 = Cs._angularSpeedGradients[1].getFactor() : ss._properties.currentAngularSpeed2 = ss._properties.currentAngularSpeed1, ss.angle = (0, qs.RandomRange)(Cs.minInitialRotation, Cs.maxInitialRotation)
    }

    function aC(ss, Cs) {
      ss._properties.initialStartSpriteCellId = Cs.startSpriteCellID, ss._properties.initialEndSpriteCellId = Cs.endSpriteCellID, ss._properties.initialSpriteCellLoop = Cs.spriteCellLoop
    }

    function FC(ss, Cs) {
      ss.previousItem = Cs.previousItem, ss.nextItem = Cs, Cs.previousItem && (Cs.previousItem.nextItem = ss), Cs.previousItem = ss
    }

    function BC(ss, Cs) {
      ss.previousItem = Cs, ss.nextItem = Cs.nextItem, Cs.nextItem && (Cs.nextItem.previousItem = ss), Cs.nextItem = ss
    }

    function bC(ss) {
      ss.previousItem && (ss.previousItem.nextItem = ss.nextItem), ss.nextItem && (ss.nextItem.previousItem = ss.previousItem)
    }
    var cC = ts(43929);
    class KC extends us {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(ss) {
        this._startDirectionFunction !== ss && (this._startDirectionFunction = ss, this._directionCreation.process = ss ? tC : CC)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(ss) {
        this._startPositionFunction !== ss && (this._startPositionFunction = ss, this._positionCreation.process = ss ? hC : zC)
      }
      set onDispose(ss) {
        this._onDisposeObserver && this.mY.remove(this._onDisposeObserver), this._onDisposeObserver = this.mY.add(ss)
      }
      get gR() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(ss) {
        this._useRampGradients !== ss && (this._useRampGradients = ss, this._resetEffect(), ss ? (this._rampCreation = {
          process: SC,
          previousItem: null,
          nextItem: null
        }, BC(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: uC,
          previousItem: null,
          nextItem: null
        }, BC(this._remapGradientProcessing, this._gravityProcessing))) : (bC(this._rampCreation), bC(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(ss) {
        this._isLocal !== ss && (this._isLocal = ss, ss ? (this._isLocalCreation = {
          process: pC,
          previousItem: null,
          nextItem: null
        }, BC(this._isLocalCreation, this._positionCreation)) : bC(this._isLocalCreation))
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
          process: aC,
          previousItem: null,
          nextItem: null
        }, BC(this._sheetCreation, this._colorDeadCreation)) : bC(this._sheetCreation), this._reset())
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Cs] = new is.e(this._engine), this._customWrappers[Cs].effect = ss, this._customWrappers[Cs].drawContext && (this._customWrappers[Cs].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new os.e), this._onBeforeDrawParticlesObservable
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
          if (this._noiseTexture = ss, !ss) return bC(this._noiseCreation), void bC(this._noiseProcessing);
          this._noiseCreation = {
            process: fC,
            previousItem: null,
            nextItem: null
          }, BC(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: HC,
            previousItem: null,
            nextItem: null
          }, BC(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ps = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Os = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          hs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        ys || (ys = !0, bs(Us.h, gs)), (0, Ws.b)(), super(ss), this._emitterInverseWorldMatrix = Es.b.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Es.r, this.mY = new os.e, this.onStoppedObservable = new os.e, this.onStartedObservable = new os.e, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new ps.f(0, 0, 0, 0), this._colorDiff = new ps.f(0, 0, 0, 0), this._scaledGravity = Es.r.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = ss => {}, this.recycleParticle = ss => {
          const Cs = this._particles.pop();
          Cs !== ss && Cs.copyTo(ss), Cs.metadata = null, this._stockParticles.push(Cs)
        }, this._createParticle = () => {
          let ss;
          return 0 !== this._stockParticles.length ? (ss = this._stockParticles.pop(), ss._reset()) : ss = new vs(this), this._prepareParticle(ss), ss
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Cs, this._epsilon = Os, ts && "Scene" !== ts.getClassName() ? (this._engine = ts, this.defaultProjectionMatrix = Es.b.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = ts || zs.e.LastCreatedScene, this._engine = this._scene.zH(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.zK.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: vC,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: zC,
          previousItem: null,
          nextItem: null
        }, BC(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: CC,
          previousItem: null,
          nextItem: null
        }, BC(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: lC,
          previousItem: null,
          nextItem: null
        }, BC(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: MC,
          previousItem: null,
          nextItem: null
        }, BC(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: VC,
          previousItem: null,
          nextItem: null
        }, BC(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Is,
          previousItem: null,
          nextItem: null
        }, BC(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: Ys,
          previousItem: null,
          nextItem: null
        }, BC(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, hs || (this._colorProcessing = {
          process: Ns,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: sC,
          previousItem: null,
          nextItem: null
        }, BC(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: OC,
          previousItem: null,
          nextItem: null
        }, BC(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: xC,
          previousItem: null,
          nextItem: null
        }, BC(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: TC,
          previousItem: null,
          nextItem: null
        }, BC(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Ps, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new is.e(this._engine)
        }, this._customWrappers[0].effect = ks, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new xs.d, this.updateFunction = ss => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((ss => {
            this._noiseTextureData = ss
          })));
          const Cs = ss === this._particles;
          for (let ts = 0; ts < ss.length; ts++) {
            const ks = ss[ts];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const os = ks.age;
            if (ks.age += this._tempScaledUpdateSpeed, ks.age > ks.lifeTime) {
              const ss = ks.age - os,
                Cs = ks.lifeTime - os;
              this._tempScaledUpdateSpeed = Cs * this._tempScaledUpdateSpeed / ss, ks.age = ks.lifeTime
            }
            this._ratio = ks.age / ks.lifeTime, ks._properties.directionScale = this._tempScaledUpdateSpeed;
            let Es = this._updateQueueStart;
            for (; Es;) Es.process(ks, this), Es = Es.nextItem;
            if (this._isAnimationSheetEnabled && !hs && ks.updateCellIndex(), ks._inheritParticleInfoToSubEmitters(), ks.age >= ks.lifeTime) {
              if (this._emitFromParticle(ks), ks._properties.attachedSubEmitters) {
                for (const ss of ks._properties.attachedSubEmitters) ss.particleSystem.disposeOnStop = !0, ss.particleSystem.stop();
                ks._properties.attachedSubEmitters = null
              }
              this.recycleParticle(ks), Cs && ts--
            } else;
          }
        }
      }
      serialize(ss) {
        throw new Error("Method not implemented.")
      }
      clone(ss, Cs) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = nC : this._lifeTimeCreation.process = vC
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: XC,
          previousItem: null,
          nextItem: null
        }, BC(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (bC(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ss) {
        this.targetStopDuration !== ss && (this._targetStopDuration = ss, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(ss, Cs, ts) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, ss, Cs, ts), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(ss) {
        return this._removeFactorGradient(this._lifeTimeGradients, ss), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(ss, Cs, ts) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = wC, this._sizeGradientProcessing = {
          process: AC,
          previousItem: null,
          nextItem: null
        }, FC(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, ss, Cs, ts), this
      }
      removeSizeGradient(ss) {
        return this._removeFactorGradient(this._sizeGradients, ss), 0 === this._sizeGradients?.length && (bC(this._sizeGradientProcessing), this._sizeCreation.process = MC), this
      }
      addColorRemapGradient(ss, Cs, ts) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, ss, Cs, ts), this
      }
      removeColorRemapGradient(ss) {
        return this._removeFactorGradient(this._colorRemapGradients, ss), this
      }
      addAlphaRemapGradient(ss, Cs, ts) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, ss, Cs, ts), this
      }
      removeAlphaRemapGradient(ss) {
        return this._removeFactorGradient(this._alphaRemapGradients, ss), this
      }
      addAngularSpeedGradient(ss, Cs, ts) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = GC, this._angularSpeedGradientProcessing = {
          process: ms,
          previousItem: null,
          nextItem: null
        }, FC(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, ss, Cs, ts), this
      }
      removeAngularSpeedGradient(ss) {
        return this._removeFactorGradient(this._angularSpeedGradients, ss), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = VC, bC(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(ss, Cs, ts) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: kC,
          previousItem: null,
          nextItem: null
        }, BC(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: EC,
          previousItem: null,
          nextItem: null
        }, FC(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, ss, Cs, ts), this
      }
      removeVelocityGradient(ss) {
        return this._removeFactorGradient(this._velocityGradients, ss), 0 === this._velocityGradients?.length && (bC(this._velocityCreation), bC(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(ss, Cs, ts) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: oC,
          previousItem: null,
          nextItem: null
        }, BC(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: PC,
          previousItem: null,
          nextItem: null
        }, BC(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, ss, Cs, ts), this
      }
      removeLimitVelocityGradient(ss) {
        return this._removeFactorGradient(this._limitVelocityGradients, ss), 0 === this._limitVelocityGradients?.length && (bC(this._limitVelocityCreation), bC(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(ss, Cs, ts) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: DC,
          previousItem: null,
          nextItem: null
        }, FC(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: qC,
          previousItem: null,
          nextItem: null
        }, FC(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, ss, Cs, ts), this
      }
      removeDragGradient(ss) {
        return this._removeFactorGradient(this._dragGradients, ss), 0 === this._dragGradients?.length && (bC(this._dragCreation), bC(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(ss, Cs, ts) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, ss, Cs, ts), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(ss) {
        return this._removeFactorGradient(this._startSizeGradients, ss), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const ss = new Uint8Array(4 * this._rawTextureWidth),
          Cs = ps.h.Color3[0];
        for (let ts = 0; ts < this._rawTextureWidth; ts++) {
          const os = ts / this._rawTextureWidth;
          ks.m.GetCurrentGradient(os, this._rampGradients, ((ks, os, Es) => {
            ps.c.LerpToRef(ks.color, os.color, Es, Cs), ss[4 * ts] = 255 * Cs.r, ss[4 * ts + 1] = 255 * Cs.g, ss[4 * ts + 2] = 255 * Cs.b, ss[4 * ts + 3] = 255
          }))
        }
        this._rampGradientsTexture = Os.d.CreateRGBATexture(ss, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((ss, Cs) => ss.gradient < Cs.gradient ? -1 : ss.gradient > Cs.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(ss, Cs) {
        this._rampGradients || (this._rampGradients = []);
        const ts = new ks.g(ss, Cs);
        return this._rampGradients.push(ts), this._syncRampGradientTexture(), this
      }
      removeRampGradient(ss) {
        return this._removeGradientAndTexture(ss, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(ss, Cs, ts) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = ds, this._colorProcessing.process = es);
        const os = new ks.d(ss, Cs, ts);
        return this._colorGradients.push(os), this._colorGradients.sort(((ss, Cs) => ss.gradient < Cs.gradient ? -1 : ss.gradient > Cs.gradient ? 1 : 0)), this
      }
      removeColorGradient(ss) {
        if (!this._colorGradients) return this;
        let Cs = 0;
        for (const ts of this._colorGradients) {
          if (ts.gradient === ss) {
            this._colorGradients.splice(Cs, 1);
            break
          }
          Cs++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Is, this._colorProcessing.process = Ns), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const ss of this._drawWrappers)
            if (ss)
              for (const Cs of ss) Cs?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(ss, Cs, ts, ks, os) {
        return os[4 * (((ss = .5 * Math.abs(ss) + .5) * ts % ts | 0) + ((Cs = .5 * Math.abs(Cs) + .5) * ks % ks | 0) * ts)] / 255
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
          Cs = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Cs), this._vertexBuffer = new Ps.e(ss, this._vertexData, !0, Cs);
        let ts = 0;
        const ks = this._vertexBuffer.createVertexBuffer(Ps.m.PositionKind, ts, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Ps.m.PositionKind] = ks, ts += 3;
        const os = this._vertexBuffer.createVertexBuffer(Ps.m.ColorKind, ts, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Ps.m.ColorKind] = os, ts += 4;
        const Es = this._vertexBuffer.createVertexBuffer("angle", ts, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Es, ts += 1;
        const Os = this._vertexBuffer.createVertexBuffer("size", ts, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = Os, ts += 2, this._isAnimationSheetEnabled) {
          const ss = this._vertexBuffer.createVertexBuffer("cellIndex", ts, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = ss, ts += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const ss = this._vertexBuffer.createVertexBuffer("direction", ts, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = ss, ts += 3
        }
        if (this._useRampGradients) {
          const ss = this._vertexBuffer.createVertexBuffer("remapData", ts, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = ss, ts += 4
        }
        let zs;
        if (this._useInstancing) {
          const Cs = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Ps.e(ss, Cs, !1, 2), zs = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else zs = this._vertexBuffer.createVertexBuffer("offset", ts, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = zs, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const ss = [],
          Cs = [];
        let ts = 0;
        for (let ks = 0; ks < this._capacity; ks++) ss.push(ts), ss.push(ts + 1), ss.push(ts + 2), ss.push(ts), ss.push(ts + 2), ss.push(ts + 3), Cs.push(ts, ts + 1, ts + 1, ts + 2, ts + 2, ts + 3, ts + 3, ts, ts, ts + 3), ts += 4;
        this._indexBuffer = this._engine.createIndexBuffer(ss), this._linesIndexBuffer = this._engine.createIndexBuffer(Cs)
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
              for (let Cs = 0; Cs < this.preWarmCycles; Cs++) this.animate(!0), ss.render()
            }))
          }));
          else
            for (let Cs = 0; Cs < this.preWarmCycles; Cs++) this.animate(!0)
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
      _appendParticleVertex(ss, Cs, ts, ks) {
        let os = ss * this._vertexBufferSize;
        const Ps = Es.j.pH[0].UW(this._scene?.floatingOriginOffset || Es.r.ZeroReadOnly);
        if (this._vertexData[os++] = Cs.position.x + this.worldOffset.x - Ps.x, this._vertexData[os++] = Cs.position.y + this.worldOffset.y - Ps.y, this._vertexData[os++] = Cs.position.z + this.worldOffset.z - Ps.z, this._vertexData[os++] = Cs.color.r, this._vertexData[os++] = Cs.color.g, this._vertexData[os++] = Cs.color.b, this._vertexData[os++] = Cs.color.a, this._vertexData[os++] = Cs.angle, this._vertexData[os++] = Cs.scale.x * Cs.size, this._vertexData[os++] = Cs.scale.y * Cs.size, this._isAnimationSheetEnabled && (this._vertexData[os++] = Cs.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[os++] = Cs.direction.x, this._vertexData[os++] = Cs.direction.y, this._vertexData[os++] = Cs.direction.z);
        else if (Cs._properties.initialDirection) {
          let ss = Cs._properties.initialDirection;
          this.isLocal && (Es.r.TransformNormalToRef(ss, this._emitterWorldMatrix, Es.j.pH[0]), ss = Es.j.pH[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[os++] = ss.x, this._vertexData[os++] = ss.y, this._vertexData[os++] = ss.z
        } else {
          let ss = Cs.direction;
          this.isLocal && (Es.r.TransformNormalToRef(ss, this._emitterWorldMatrix, Es.j.pH[0]), ss = Es.j.pH[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[os++] = ss.x, this._vertexData[os++] = ss.y, this._vertexData[os++] = ss.z
        }
        this._useRampGradients && Cs.remapData && (this._vertexData[os++] = Cs.remapData.x, this._vertexData[os++] = Cs.remapData.y, this._vertexData[os++] = Cs.remapData.z, this._vertexData[os++] = Cs.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === ts ? ts = this._epsilon : 1 === ts && (ts = 1 - this._epsilon), 0 === ks ? ks = this._epsilon : 1 === ks && (ks = 1 - this._epsilon)), this._vertexData[os++] = ts, this._vertexData[os] = ks)
      }
      _prepareParticle(ss) {}
      _createNewOnes(ss) {
        let Cs;
        for (let ts = 0; ts < ss && this._particles.length !== this._capacity; ts++) {
          Cs = this._createParticle(), this._particles.push(Cs);
          let ss = this._createQueueStart;
          for (; ss;) ss.process(Cs, this), ss = ss.nextItem;
          Cs._inheritParticleInfoToSubEmitters()
        }
      }
      _update(ss) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const ss = this.emitter;
          this._emitterWorldMatrix = ss.getWorldMatrix()
        } else {
          const ss = this.emitter;
          this._emitterWorldMatrix = Es.b.Translation(ss.x, ss.y, ss.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(ss)
      }
      static _GetAttributeNamesOrOptions() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = [Ps.m.PositionKind, Ps.m.ColorKind, "angle", "offset", "size"];
        return ss && ks.push("cellIndex"), Cs || ks.push("direction"), ts && ks.push("remapData"), ks
      }
      static _GetEffectCreationOptions() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, rs.d)(ks), ss && ks.push("particlesInfos"), Cs && ks.push("logarithmicDepthConstant"), ts && (ks.push("vFogInfos"), ks.push("vFogColor")), ks
      }
      fillDefines(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, rs.j)(this, this._scene, ss), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && ss.push("#define FOG")), this._isAnimationSheetEnabled && ss.push("#define ANIMATESHEET"), this.useLogarithmicDepth && ss.push("#define LOGARITHMICDEPTH"), Cs === us.BLENDMODE_MULTIPLY && ss.push("#define BLENDMULTIPLYMODE"), this.isLocal && ss.push("#define LOCAL"), this._useRampGradients && ss.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (ss.push("#define BILLBOARD"), this.billboardMode) {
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
        ts && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), ss.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(ss, Cs, ts) {
        Cs.push(...KC._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), ss.push(...KC._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), ts.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, Qs.g)(ss, this._imageProcessingConfigurationDefines), (0, Qs.d)(ts, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(ss) {
        var Cs;
        const ts = this._getCustomDrawWrapper(ss);
        if (ts?.effect) return ts;
        const ks = [];
        this.fillDefines(ks, ss);
        const Es = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Ps = cC.e._PrepareStringDefines(Es, ks),
          Os = Ps ? cC.e.GetConfiguration(Es) : void 0;
        let zs = this._drawWrappers[Es];
        zs || (zs = this._drawWrappers[Es] = [], 0 === Es || this._renderPassObserver || (this._renderPassObserver = ((Cs = this._engine)._onReleaseRenderPassObservable ?? (Cs._onReleaseRenderPassObservable = new os.e)).add((ss => {
          const Cs = this._drawWrappers[ss];
          if (Cs) {
            for (const ss of Cs) ss?.dispose();
            delete this._drawWrappers[ss]
          }
        }))));
        let hs = zs[ss];
        hs || (hs = new is.e(this._engine), hs.drawContext && (hs.drawContext.useInstancing = this._useInstancing), zs[ss] = hs);
        const ps = ks.join("\n");
        if (hs.defines !== ps) {
          const ss = [],
            Cs = [],
            ts = [];
          this.fillUniformsAttributesAndSamplerNames(Cs, ss, ts), Ps && (Cs.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== Os?.defines.PREPASS_LOCAL_POSITION_INDEX && Cs.push("inverseEmitterWM", "geometryWorldOffset")), hs.setEffect(this._engine.createEffect("particles", {
            attributes: ss,
            uniformsNames: Cs,
            samplers: ts,
            defines: ps,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Ps,
            indexParameters: Ps ? {
              buffersCount: Os?._mrtCount ?? 0
            } : void 0
          }, this._engine), ps)
        }
        return hs
      }
      _bindGeometryRendering(ss) {
        const Cs = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          ts = cC.e.GetConfiguration(Cs);
        if (!ts?._defines) return;
        ss.setFloat("objectId", 0), ss.setInt("meshBlendTag", 0);
        const ks = this._scene?.activeCamera;
        if (ss.setFloat2("cameraInfo", ks?.minZ ?? 0, ks?.maxZ ?? 1), this.isLocal && void 0 !== ts.defines.PREPASS_LOCAL_POSITION_INDEX) {
          ss.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Cs = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Es.r.ZeroReadOnly, Es.j.pH[0]);
          ss.setVector3("geometryWorldOffset", Cs)
        }
      }
      animate() {
        let ss, Cs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Cs && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Cs ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) ss = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Cs = this._calculateEmitRate();
            ss = Cs * this._scaledUpdateSpeed | 0, this._newPartsExcess += Cs * this._scaledUpdateSpeed - ss
          }
          if (this._newPartsExcess > 1 && (ss += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? ss = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(ss), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Cs) {
            let ss = 0;
            for (let Cs = 0; Cs < this._particles.length; Cs++) {
              const ts = this._particles[Cs];
              this._appendParticleVertices(ss, ts), ss += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const ss = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Cs = this._particles.length;
                Cs < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Cs * ss, this._fixedCapacityHighWaterMark * ss), this._fixedCapacityHighWaterMark = Cs, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
          const Cs = this._actualFrame / this.targetStopDuration;
          ks.m.GetCurrentGradient(Cs, this._emitRateGradients, ((Cs, ts, ks) => {
            Cs !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = ts.getFactor(), this._currentEmitRateGradient = Cs), ss = (0, qs.Lerp)(this._currentEmitRate1, this._currentEmitRate2, ks)
          }))
        }
        return ss
      }
      _appendParticleVertices(ss, Cs) {
        this._appendParticleVertex(ss++, Cs, 0, 0), this._useInstancing || (this._appendParticleVertex(ss++, Cs, 1, 0), this._appendParticleVertex(ss++, Cs, 1, 1), this._appendParticleVertex(ss, Cs, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !KC.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([ts.e(698).then((() => ts(67211))), ts.e(692).then((() => ts(67217)))])) : await Promise.all([ts.e(681).then((() => ts(67219))), Promise.all([ts.e(674), ts.e(708)]).then((() => ts(67225)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== us.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(us.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(us.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(ss) {
        const Cs = this._getWrapper(ss),
          ts = Cs.effect,
          ks = this._engine;
        ks.enableEffect(Cs);
        const os = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        ts.setTexture("diffuseSampler", this.particleTexture), ts.setMatrix("view", os);
        const Ps = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (ts.setMatrix("projection", Ps), this._isAnimationSheetEnabled && this.particleTexture) {
          const ss = this.particleTexture.getBaseSize();
          ts.setFloat3("particlesInfos", this.spriteCellWidth / ss.width, this.spriteCellHeight / ss.height, this.spriteCellWidth / ss.width)
        }
        if (ts.setVector2("translationPivot", this.translationPivot), ts.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const ss = this._scene.activeCamera;
          ts.setVector3("eyePosition", ss.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), ts.setTexture("rampSampler", this._rampGradientsTexture));
        const Os = ts.defines;
        this._scene && ((0, rs.e)(ts, this, this._scene), this.applyFog && (0, Zs.e)(this._scene, void 0, ts)), Os.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (os.invertToRef(Es.j.Matrix[0]), ts.setMatrix("invView", Es.j.Matrix[0])), ts._multiTarget && this._bindGeometryRendering(ts), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? ks.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, ts) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, ts)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? ks.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, ts) : ks.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, ts), this.useLogarithmicDepth && this._scene && (0, Zs.n)(Os, ts, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(ts), this._setEngineBasedOnBlendMode(ss), ts._multiTarget && cC.e._BindZeroAlphaDiscard(ks, ts);
        let zs = !1;
        try {
          cC.e._BindAttachmentsForEffect(ks, ts) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(ts), this._useInstancing ? this._scene?.forceWireframe ? ks.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : ks.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? ks.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : ks.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), zs = !0)
        } finally {
          cC.e._RestoreAttachments(ks)
        }
        return zs ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const ss = this._engine;
        let Cs;
        return ss.setState && (ss.setState(!1), this.forceDepthWrite && ss.setDepthWrite(!0)), Cs = this.blendMode === us.BLENDMODE_MULTIPLYADD ? this._render(us.BLENDMODE_MULTIPLY) + this._render(us.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Cs
      }
      _onDispose() {}
      dispose() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), ss && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), ss && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Cs, ts), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const ss = this._scene.zK.indexOf(this);
          ss > -1 && this._scene.zK.splice(ss, 1), this._scene._activeParticleSystems.dispose()
        }
        this.mY.notifyObservers(this), this.mY.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    KC.ForceGLSL = !1;
    var RC, LC = ts(40220);
    ! function(ss) {
      ss[ss.ATTACHED = 0] = "ATTACHED", ss[ss.END = 1] = "END"
    }(RC || (RC = {}));
    class gC {
      constructor(ss) {
        if (this.particleSystem = ss, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !ss.emitter || !ss.emitter.dispose) {
          const Cs = (0, LC.e)("BABYLON.AbstractMesh");
          ss.emitter = new Cs("SubemitterSystemEmitter", ss.JY()), ss._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let ss = this.particleSystem.emitter;
        if (ss) {
          if (ss instanceof Es.r) ss = ss.clone();
          else if (-1 !== ss.getClassName().indexOf("Mesh")) {
            ss = new((0, LC.e)("BABYLON.Mesh"))("", ss.JY()), ss.isVisible = !1
          }
        } else ss = new Es.r;
        const Cs = new gC(this.particleSystem.clone(this.particleSystem.name, ss));
        return Cs.particleSystem.name += "Clone", Cs.type = this.type, Cs.inheritDirection = this.inheritDirection, Cs.inheritedVelocityAmount = this.inheritedVelocityAmount, Cs.particleSystem._disposeEmitterOnDispose = !0, Cs.particleSystem.disposeOnStop = !0, Cs
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = {};
        return Cs.type = this.type, Cs.inheritDirection = this.inheritDirection, Cs.inheritedVelocityAmount = this.inheritedVelocityAmount, Cs.particleSystem = this.particleSystem.serialize(ss), Cs
      }
      static _ParseParticleSystem(ss, Cs, ts) {
        throw (0, Ls.j)("ParseParticle")
      }
      static Parse(ss, Cs, ts) {
        const ks = ss.particleSystem,
          os = new gC(gC._ParseParticleSystem(ks, Cs, ts, !0));
        return os.type = ss.type, os.inheritDirection = ss.inheritDirection, os.inheritedVelocityAmount = ss.inheritedVelocityAmount, os.particleSystem._isSubEmitter = !0, os
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var UC = ts(43484),
      yC = ts(43608);
    const WC = () => {};
    class iC {
      constructor() {
        this.particlePositionGenerator = WC, this.particleDestinationGenerator = WC, this.particleDirectionGenerator = WC
      }
      startDirectionFunction(ss, Cs, ts, ks) {
        const os = Es.j.pH[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== WC) this.particleDirectionGenerator(-1, ts, os);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== WC) {
          this.particleDestinationGenerator(-1, ts, os);
          const ss = Es.j.pH[1];
          os.subtractToRef(ts.position, ss), ss.scaleToRef(1 / ts.lifeTime, os)
        } else os.set(0, 0, 0);
        ks ? Cs.UW(os) : Es.r.TransformNormalToRef(os, ss, Cs)
      }
      startPositionFunction(ss, Cs, ts, ks) {
        const os = Es.j.pH[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== WC ? this.particlePositionGenerator(-1, ts, os) : os.set(0, 0, 0), ks ? Cs.UW(os) : Es.r.TransformCoordinatesToRef(os, ss, Cs)
      }
      clone() {
        const ss = new iC;
        return Ds.c.DeepCopy(this, ss), ss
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
    const rC = Es.r.Zero(),
      ZC = Es.r.Zero(),
      QC = Es.r.Zero();
    class JC {
      constructor() {
        this.strength = 0, this.position = Es.r.Zero()
      }
      _processParticle(ss, Cs) {
        this.position.subtractToRef(ss.position, rC);
        const ts = rC.lengthSquared() + 1;
        rC.normalize().scaleToRef(this.strength / ts, ZC), ZC.scaleToRef(Cs._tempScaledUpdateSpeed, QC), ss.direction.addInPlace(QC)
      }
      serialize() {
        return {
          position: this.position.xOs(),
          strength: this.strength
        }
      }
    }
    const IC = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class YC extends KC {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = ss => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Cs = Math.floor(Math.random() * this._subEmitters.length);
          for (const ts of this._subEmitters[Cs])
            if (1 === ts.type) {
              const Cs = ts.clone();
              ss._inheritParticleInfoToSubEmitter(Cs), Cs.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Cs.particleSystem), Cs.particleSystem.start()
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
        this._flowMap !== ss && (this._flowMap = ss, this._flowMapUpdate && (bC(this._flowMapUpdate), this._flowMapUpdate = null), ss && (this._flowMapUpdate = {
          process: ss => {
            const Cs = this.JY()?.getTransformMatrix();
            this._flowMap._processParticle(ss, this.flowMapStrength * this._tempScaledUpdateSpeed, Cs)
          },
          previousItem: null,
          nextItem: null
        }, BC(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(ss) {
        super.addAttractor(ss), 1 === this._attractors.length && (this._attractorUpdate = {
          process: ss => {
            for (const Cs of this._attractors) Cs._processParticle(ss, this)
          },
          previousItem: null,
          nextItem: null
        }, BC(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(ss) {
        super.removeAttractor(ss), 0 === this._attractors.length && this._attractorUpdate && bC(this._attractorUpdate)
      }
      start() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(ss)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const ss of this.subEmitters) ss instanceof YC ? this._subEmitters.push([new gC(ss)]) : ss instanceof gC ? this._subEmitters.push([ss]) : ss instanceof Array && this._subEmitters.push(ss)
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
          const Cs = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          ss._properties.attachedSubEmitters = [];
          for (const ts of Cs)
            if (0 === ts.type) {
              const Cs = ts.clone();
              ss._properties.attachedSubEmitters.push(Cs), Cs.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), ss && this.particles)
          for (const ts of this.particles)
            if (ts._properties.attachedSubEmitters)
              for (let ss = ts._properties.attachedSubEmitters.length - 1; ss >= 0; ss -= 1) ts._properties.attachedSubEmitters[ss].dispose();
        if (Cs && this.activeSubSystems)
          for (let ts = this.activeSubSystems.length - 1; ts >= 0; ts -= 1) this.activeSubSystems[ts].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let ss = 0; ss < this._subEmitters.length; ss++)
            for (const Cs of this._subEmitters[ss]) Cs.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(ss, Cs, ts, ks) {
        let os;
        os = ts instanceof UC.d ? null : ts;
        const Ps = (0, LC.e)("BABYLON.Texture");
        if (Ps && os)
          if (ss.texture) Cs.particleTexture = Ps.Parse(ss.texture, os, ks);
          else if (ss.textureName) {
          const ts = ss.textureSettings;
          if (Cs.particleTexture = new Ps(ks + ss.textureName, os, !1, void 0 === ss.invertY || ss.invertY, ts ? ts.samplingMode : void 0), Cs.particleTexture.name = ss.textureName, ts) {
            const ss = Cs.particleTexture;
            for (const Cs of IC) void 0 !== ts[Cs] && (ss[Cs] = ts[Cs])
          }
        }
        if (ss.emitterId || 0 === ss.emitterId || void 0 !== ss.emitter ? (ss.emitterId || 0 === ss.emitterId) && os ? (Cs.emitter = os.getLastMeshById(ss.emitterId), Cs.emitter || (Cs.emitter = Es.r.Zero())) : Cs.emitter = Es.r.FromArray(ss.emitter) : Cs.emitter = Es.r.Zero(), Cs.isLocal = !!ss.isLocal, void 0 !== ss.renderingGroupId && (Cs.renderingGroupId = ss.renderingGroupId), void 0 !== ss.isBillboardBased && (Cs.isBillboardBased = ss.isBillboardBased), void 0 !== ss.billboardMode && (Cs.billboardMode = ss.billboardMode), void 0 !== ss.useLogarithmicDepth && (Cs.useLogarithmicDepth = ss.useLogarithmicDepth), ss.animations) {
          for (let ts = 0; ts < ss.animations.length; ts++) {
            const ks = ss.animations[ts],
              os = (0, LC.e)("BABYLON.Animation");
            os && Cs.animations.push(os.Parse(ks))
          }
          Cs.beginAnimationOnStart = ss.beginAnimationOnStart, Cs.beginAnimationFrom = ss.beginAnimationFrom, Cs.beginAnimationTo = ss.beginAnimationTo, Cs.beginAnimationLoop = ss.beginAnimationLoop
        }
        if (ss.autoAnimate && os && os.beginAnimation(Cs, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), Cs.startDelay = 0 | ss.startDelay, Cs.minAngularSpeed = ss.minAngularSpeed, Cs.maxAngularSpeed = ss.maxAngularSpeed, Cs.minSize = ss.minSize, Cs.maxSize = ss.maxSize, ss.minScaleX && (Cs.minScaleX = ss.minScaleX, Cs.maxScaleX = ss.maxScaleX, Cs.minScaleY = ss.minScaleY, Cs.maxScaleY = ss.maxScaleY), void 0 !== ss.preWarmCycles && (Cs.preWarmCycles = ss.preWarmCycles, Cs.preWarmStepOffset = ss.preWarmStepOffset), void 0 !== ss.minInitialRotation && (Cs.minInitialRotation = ss.minInitialRotation, Cs.maxInitialRotation = ss.maxInitialRotation), Cs.minLifeTime = ss.minLifeTime, Cs.maxLifeTime = ss.maxLifeTime, Cs.minEmitPower = ss.minEmitPower, Cs.maxEmitPower = ss.maxEmitPower, Cs.emitRate = ss.emitRate, Cs.gravity = Es.r.FromArray(ss.gravity), ss.noiseStrength && (Cs.noiseStrength = Es.r.FromArray(ss.noiseStrength)), Cs.color1 = ps.f.FromArray(ss.color1), Cs.color2 = ps.f.FromArray(ss.color2), Cs.colorDead = ps.f.FromArray(ss.colorDead), Cs.updateSpeed = ss.updateSpeed, Cs.targetStopDuration = ss.targetStopDuration, Cs.blendMode = ss.blendMode, ss.colorGradients)
          for (const Es of ss.colorGradients) Cs.addColorGradient(Es.gradient, ps.f.FromArray(Es.color1), Es.color2 ? ps.f.FromArray(Es.color2) : void 0);
        if (ss.rampGradients) {
          for (const ts of ss.rampGradients) Cs.addRampGradient(ts.gradient, ps.c.FromArray(ts.color));
          Cs.useRampGradients = ss.useRampGradients
        }
        if (ss.colorRemapGradients)
          for (const Es of ss.colorRemapGradients) Cs.addColorRemapGradient(Es.gradient, void 0 !== Es.factor1 ? Es.factor1 : Es.factor, Es.factor2);
        if (ss.alphaRemapGradients)
          for (const Es of ss.alphaRemapGradients) Cs.addAlphaRemapGradient(Es.gradient, void 0 !== Es.factor1 ? Es.factor1 : Es.factor, Es.factor2);
        if (ss.sizeGradients)
          for (const Es of ss.sizeGradients) Cs.addSizeGradient(Es.gradient, void 0 !== Es.factor1 ? Es.factor1 : Es.factor, Es.factor2);
        if (ss.angularSpeedGradients)
          for (const Es of ss.angularSpeedGradients) Cs.addAngularSpeedGradient(Es.gradient, void 0 !== Es.factor1 ? Es.factor1 : Es.factor, Es.factor2);
        if (ss.velocityGradients)
          for (const Es of ss.velocityGradients) Cs.addVelocityGradient(Es.gradient, void 0 !== Es.factor1 ? Es.factor1 : Es.factor, Es.factor2);
        if (ss.dragGradients)
          for (const Es of ss.dragGradients) Cs.addDragGradient(Es.gradient, void 0 !== Es.factor1 ? Es.factor1 : Es.factor, Es.factor2);
        if (ss.emitRateGradients)
          for (const Es of ss.emitRateGradients) Cs.addEmitRateGradient(Es.gradient, void 0 !== Es.factor1 ? Es.factor1 : Es.factor, Es.factor2);
        if (ss.startSizeGradients)
          for (const Es of ss.startSizeGradients) Cs.addStartSizeGradient(Es.gradient, void 0 !== Es.factor1 ? Es.factor1 : Es.factor, Es.factor2);
        if (ss.lifeTimeGradients)
          for (const Es of ss.lifeTimeGradients) Cs.addLifeTimeGradient(Es.gradient, void 0 !== Es.factor1 ? Es.factor1 : Es.factor, Es.factor2);
        if (ss.limitVelocityGradients) {
          for (const ts of ss.limitVelocityGradients) Cs.addLimitVelocityGradient(ts.gradient, void 0 !== ts.factor1 ? ts.factor1 : ts.factor, ts.factor2);
          Cs.limitVelocityDamping = ss.limitVelocityDamping
        }
        if (ss.noiseTexture && os) {
          const ts = (0, LC.e)("BABYLON.ProceduralTexture");
          Cs.noiseTexture = ts.Parse(ss.noiseTexture, os, ks)
        }
        let Os;
        if (ss.particleEmitterType) {
          switch (ss.particleEmitterType.type) {
            case "SphereParticleEmitter":
              Os = new Ts;
              break;
            case "SphereDirectedParticleEmitter":
              Os = new Ms;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              Os = new Xs;
              break;
            case "ConeDirectedParticleEmitter":
              Os = new As;
              break;
            case "CylinderParticleEmitter":
              Os = new ws.h;
              break;
            case "CylinderDirectedParticleEmitter":
              Os = new ws.d;
              break;
            case "HemisphericParticleEmitter":
              Os = new Hs;
              break;
            case "PointParticleEmitter":
              Os = new fs;
              break;
            case "MeshParticleEmitter":
              Os = new Ss;
              break;
            case "CustomParticleEmitter":
              Os = new iC;
              break;
            default:
              Os = new xs.d
          }
          Os.parse(ss.particleEmitterType, os)
        } else Os = new xs.d, Os.parse(ss, os);
        Cs.particleEmitterType = Os, Cs.startSpriteCellID = ss.startSpriteCellID, Cs.endSpriteCellID = ss.endSpriteCellID, Cs.spriteCellLoop = ss.spriteCellLoop ?? !0, Cs.spriteCellWidth = ss.spriteCellWidth, Cs.spriteCellHeight = ss.spriteCellHeight, Cs.spriteCellChangeSpeed = ss.spriteCellChangeSpeed, Cs.spriteRandomStartCell = ss.spriteRandomStartCell, Cs.disposeOnStop = ss.disposeOnStop ?? !1, Cs.manualEmitCount = ss.manualEmitCount ?? -1
      }
      static Parse(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          os = arguments.length > 4 ? arguments[4] : void 0;
        const Ps = ss.name;
        let Os, zs, hs = null,
          xs = null;
        if (Cs instanceof UC.d ? Os = Cs : (zs = Cs, Os = zs.zH()), ss.customShader && (0, Ls.c)(Os.createEffectForParticles)) {
          xs = ss.customShader;
          const Cs = xs.shaderOptions.defines.length > 0 ? xs.shaderOptions.defines.join("\n") : "";
          hs = Os.createEffectForParticles(xs.shaderPath.fragmentElement, xs.shaderOptions.uniforms, xs.shaderOptions.samplers, Cs)
        }
        const Ds = new YC(Ps, os || ss.capacity, Cs, hs, ss.isAnimationSheetEnabled);
        if (Ds.customShader = xs, Ds._rootUrl = ts, ss.id && (Ds.id = ss.id), ss.subEmitters) {
          Ds.subEmitters = [];
          for (const ks of ss.subEmitters) {
            const ss = [];
            for (const os of ks) ss.push(gC.Parse(os, Cs, ts));
            Ds.subEmitters.push(ss)
          }
        }
        if (ss.attractors)
          for (const ps of ss.attractors) {
            const ss = new JC;
            ss.position = Es.r.FromArray(ps.position), ss.strength = ps.strength, Ds.addAttractor(ss)
          }
        return YC._Parse(ss, Ds, Cs, ts), ss.textureMask && (Ds.textureMask = ps.f.FromArray(ss.textureMask)), ss.worldOffset && (Ds.worldOffset = Es.r.FromArray(ss.worldOffset)), ss.preventAutoStart && (Ds.preventAutoStart = ss.preventAutoStart), ss.metadata && (Ds.metadata = ss.metadata), ks || Ds.preventAutoStart || Ds.start(), Ds
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = {};
        if (YC._Serialize(Cs, this, ss), Cs.textureMask = this.textureMask.xOs(), Cs.customShader = this.customShader, Cs.preventAutoStart = this.preventAutoStart, Cs.worldOffset = this.worldOffset.xOs(), this.metadata && (Cs.metadata = this.metadata), this.subEmitters) {
          Cs.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const ts of this._subEmitters) {
            const ks = [];
            for (const Cs of ts) Cs.particleSystem.doNotSerialize || ks.push(Cs.serialize(ss));
            Cs.subEmitters.push(ks)
          }
        }
        if (this._attractors && this._attractors.length) {
          Cs.attractors = [];
          for (const ss of this._attractors) Cs.attractors.push(ss.serialize())
        }
        return Cs
      }
      static _Serialize(ss, Cs, ts) {
        if (ss.name = Cs.name, ss.id = Cs.id, ss.capacity = Cs.getCapacity(), ss.disposeOnStop = Cs.disposeOnStop, ss.manualEmitCount = Cs.manualEmitCount, Cs.emitter.position) {
          const ts = Cs.emitter;
          ss.emitterId = ts.id
        } else {
          const ts = Cs.emitter;
          ss.emitter = ts.xOs()
        }
        if (Cs.particleEmitterType && (ss.particleEmitterType = Cs.particleEmitterType.serialize()), Cs.particleTexture)
          if (ts) ss.texture = Cs.particleTexture.serialize();
          else {
            const ts = Cs.particleTexture;
            ss.textureName = Cs.particleTexture.name, ss.invertY = !!ts._invertY;
            const ks = {};
            for (const ss of IC) ks[ss] = ts[ss];
            ks.samplingMode = ts.samplingMode, ss.textureSettings = ks
          } ss.isLocal = Cs.isLocal, yC.c.AppendSerializedAnimations(Cs, ss), ss.beginAnimationOnStart = Cs.beginAnimationOnStart, ss.beginAnimationFrom = Cs.beginAnimationFrom, ss.beginAnimationTo = Cs.beginAnimationTo, ss.beginAnimationLoop = Cs.beginAnimationLoop, ss.startDelay = Cs.startDelay, ss.renderingGroupId = Cs.renderingGroupId, ss.isBillboardBased = Cs.isBillboardBased, ss.billboardMode = Cs.billboardMode, ss.minAngularSpeed = Cs.minAngularSpeed, ss.maxAngularSpeed = Cs.maxAngularSpeed, ss.minSize = Cs.minSize, ss.maxSize = Cs.maxSize, ss.minScaleX = Cs.minScaleX, ss.maxScaleX = Cs.maxScaleX, ss.minScaleY = Cs.minScaleY, ss.maxScaleY = Cs.maxScaleY, ss.minEmitPower = Cs.minEmitPower, ss.maxEmitPower = Cs.maxEmitPower, ss.minLifeTime = Cs.minLifeTime, ss.maxLifeTime = Cs.maxLifeTime, ss.emitRate = Cs.emitRate, ss.gravity = Cs.gravity.xOs(), ss.noiseStrength = Cs.noiseStrength.xOs(), ss.color1 = Cs.color1.xOs(), ss.color2 = Cs.color2.xOs(), ss.colorDead = Cs.colorDead.xOs(), ss.updateSpeed = Cs.updateSpeed, ss.targetStopDuration = Cs.targetStopDuration, ss.blendMode = Cs.blendMode, ss.preWarmCycles = Cs.preWarmCycles, ss.preWarmStepOffset = Cs.preWarmStepOffset, ss.minInitialRotation = Cs.minInitialRotation, ss.maxInitialRotation = Cs.maxInitialRotation, ss.startSpriteCellID = Cs.startSpriteCellID, ss.spriteCellLoop = Cs.spriteCellLoop, ss.endSpriteCellID = Cs.endSpriteCellID, ss.spriteCellChangeSpeed = Cs.spriteCellChangeSpeed, ss.spriteCellWidth = Cs.spriteCellWidth, ss.spriteCellHeight = Cs.spriteCellHeight, ss.spriteRandomStartCell = Cs.spriteRandomStartCell, ss.isAnimationSheetEnabled = Cs.isAnimationSheetEnabled, ss.useLogarithmicDepth = Cs.useLogarithmicDepth;
        const ks = Cs.getColorGradients();
        if (ks) {
          ss.colorGradients = [];
          for (const Cs of ks) {
            const ts = {
              gradient: Cs.gradient,
              color1: Cs.color1.xOs()
            };
            Cs.color2 ? ts.color2 = Cs.color2.xOs() : ts.color2 = Cs.color1.xOs(), ss.colorGradients.push(ts)
          }
        }
        const os = Cs.getRampGradients();
        if (os) {
          ss.rampGradients = [];
          for (const Cs of os) {
            const ts = {
              gradient: Cs.gradient,
              color: Cs.color.xOs()
            };
            ss.rampGradients.push(ts)
          }
          ss.useRampGradients = Cs.useRampGradients
        }
        const Es = Cs.getColorRemapGradients();
        if (Es) {
          ss.colorRemapGradients = [];
          for (const Cs of Es) {
            const ts = {
              gradient: Cs.gradient,
              factor1: Cs.factor1
            };
            void 0 !== Cs.factor2 ? ts.factor2 = Cs.factor2 : ts.factor2 = Cs.factor1, ss.colorRemapGradients.push(ts)
          }
        }
        const Ps = Cs.getAlphaRemapGradients();
        if (Ps) {
          ss.alphaRemapGradients = [];
          for (const Cs of Ps) {
            const ts = {
              gradient: Cs.gradient,
              factor1: Cs.factor1
            };
            void 0 !== Cs.factor2 ? ts.factor2 = Cs.factor2 : ts.factor2 = Cs.factor1, ss.alphaRemapGradients.push(ts)
          }
        }
        const Os = Cs.getSizeGradients();
        if (Os) {
          ss.sizeGradients = [];
          for (const Cs of Os) {
            const ts = {
              gradient: Cs.gradient,
              factor1: Cs.factor1
            };
            void 0 !== Cs.factor2 ? ts.factor2 = Cs.factor2 : ts.factor2 = Cs.factor1, ss.sizeGradients.push(ts)
          }
        }
        const zs = Cs.getAngularSpeedGradients();
        if (zs) {
          ss.angularSpeedGradients = [];
          for (const Cs of zs) {
            const ts = {
              gradient: Cs.gradient,
              factor1: Cs.factor1
            };
            void 0 !== Cs.factor2 ? ts.factor2 = Cs.factor2 : ts.factor2 = Cs.factor1, ss.angularSpeedGradients.push(ts)
          }
        }
        const hs = Cs.getVelocityGradients();
        if (hs) {
          ss.velocityGradients = [];
          for (const Cs of hs) {
            const ts = {
              gradient: Cs.gradient,
              factor1: Cs.factor1
            };
            void 0 !== Cs.factor2 ? ts.factor2 = Cs.factor2 : ts.factor2 = Cs.factor1, ss.velocityGradients.push(ts)
          }
        }
        const ps = Cs.getDragGradients();
        if (ps) {
          ss.dragGradients = [];
          for (const Cs of ps) {
            const ts = {
              gradient: Cs.gradient,
              factor1: Cs.factor1
            };
            void 0 !== Cs.factor2 ? ts.factor2 = Cs.factor2 : ts.factor2 = Cs.factor1, ss.dragGradients.push(ts)
          }
        }
        const xs = Cs.getEmitRateGradients();
        if (xs) {
          ss.emitRateGradients = [];
          for (const Cs of xs) {
            const ts = {
              gradient: Cs.gradient,
              factor1: Cs.factor1
            };
            void 0 !== Cs.factor2 ? ts.factor2 = Cs.factor2 : ts.factor2 = Cs.factor1, ss.emitRateGradients.push(ts)
          }
        }
        const Ds = Cs.getStartSizeGradients();
        if (Ds) {
          ss.startSizeGradients = [];
          for (const Cs of Ds) {
            const ts = {
              gradient: Cs.gradient,
              factor1: Cs.factor1
            };
            void 0 !== Cs.factor2 ? ts.factor2 = Cs.factor2 : ts.factor2 = Cs.factor1, ss.startSizeGradients.push(ts)
          }
        }
        const qs = Cs.getLifeTimeGradients();
        if (qs) {
          ss.lifeTimeGradients = [];
          for (const Cs of qs) {
            const ts = {
              gradient: Cs.gradient,
              factor1: Cs.factor1
            };
            void 0 !== Cs.factor2 ? ts.factor2 = Cs.factor2 : ts.factor2 = Cs.factor1, ss.lifeTimeGradients.push(ts)
          }
        }
        const fs = Cs.getLimitVelocityGradients();
        if (fs) {
          ss.limitVelocityGradients = [];
          for (const Cs of fs) {
            const ts = {
              gradient: Cs.gradient,
              factor1: Cs.factor1
            };
            void 0 !== Cs.factor2 ? ts.factor2 = Cs.factor2 : ts.factor2 = Cs.factor1, ss.limitVelocityGradients.push(ts)
          }
          ss.limitVelocityDamping = Cs.limitVelocityDamping
        }
        Cs.noiseTexture && (ss.noiseTexture = Cs.noiseTexture.serialize())
      }
      clone(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = {
          ...this._customWrappers
        };
        let os = null;
        const Es = this._engine;
        if ((0, Ls.c)(Es.createEffectForParticles) && null != this.customShader) {
          os = this.customShader;
          const ss = os.shaderOptions.defines.length > 0 ? os.shaderOptions.defines.join("\n") : "",
            Cs = Es.createEffectForParticles(os.shaderPath.fragmentElement, os.shaderOptions.uniforms, os.shaderOptions.samplers, ss);
          ks[0] ? ks[0].effect = Cs : this.setCustomEffect(Cs, 0)
        }
        const Ps = this.serialize(ts),
          Os = !1 === ts && this.particleTexture ? this.particleTexture.clone() : null;
        Os && (Ps.textureName = void 0);
        const zs = YC.Parse(Ps, this._scene || this._engine, this._rootUrl);
        return zs.name = ss, zs.customShader = os, zs._customWrappers = ks, Os && (zs.particleTexture = Os), void 0 === Cs && (Cs = this.emitter), this.noiseTexture && (zs.noiseTexture = this.noiseTexture.clone()), zs.emitter = Cs, this.preventAutoStart || zs.start(), zs
      }
    }
    YC.BILLBOARDMODE_Y = 2, YC.BILLBOARDMODE_ALL = 7, YC.BILLBOARDMODE_STRETCHED = 8, YC.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let dC = !1;
    dC || (dC = !0, gC._ParseParticleSystem = YC.Parse)
  },
  56545: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      SkyMaterial: () => Xs,
      _MaxColorValueForRenderTarget: () => ws
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(43608),
      Ps = ts(40163),
      Os = ts(43838),
      zs = ts(43895),
      hs = ts(56497),
      ps = ts(44690),
      xs = ts(43675),
      Ds = ts(40220),
      qs = ts(43921),
      fs = ts(43900),
      Hs = ts(43883),
      Ts = ts(43881);
    class Ms extends Os.e {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function ws(ss) {
      switch (ss) {
        case hs.c.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case hs.c.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let Xs = (() => {
      var ss;
      let Cs, Os, hs, Ds, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs, Bs = zs.b,
        bs = [],
        cs = [],
        Ks = [],
        Rs = [],
        Ls = [],
        gs = [],
        Us = [],
        ys = [],
        Ws = [],
        is = [],
        rs = [],
        Zs = [],
        Qs = [],
        Is = [],
        Ys = [],
        ds = [],
        es = [],
        Ns = [],
        ms = [],
        sC = [],
        CC = [],
        tC = [],
        kC = [],
        oC = [],
        EC = [],
        PC = [],
        OC = [],
        zC = [],
        hC = [],
        pC = [];
      return ss = class extends Bs {
        constructor(ss, Cs) {
          super(ss, Cs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, ks.k)(this, bs, 1), this.turbidity = ((0, ks.k)(this, cs), (0, ks.k)(this, Ks, 10)), this.rayleigh = ((0, ks.k)(this, Rs), (0, ks.k)(this, Ls, 2)), this.mieCoefficient = ((0, ks.k)(this, gs), (0, ks.k)(this, Us, .005)), this.mieDirectionalG = ((0, ks.k)(this, ys), (0, ks.k)(this, Ws, .8)), this.distance = ((0, ks.k)(this, is), (0, ks.k)(this, rs, 500)), this.inclination = ((0, ks.k)(this, Zs), (0, ks.k)(this, Qs, .49)), this.azimuth = ((0, ks.k)(this, Is), (0, ks.k)(this, Ys, .25)), this.sunPosition = ((0, ks.k)(this, ds), (0, ks.k)(this, es, new Ps.pH(0, 100, 0))), this.useSunPosition = ((0, ks.k)(this, Ns), (0, ks.k)(this, ms, !1)), this.cameraOffset = ((0, ks.k)(this, sC), (0, ks.k)(this, CC, Ps.pH.Zero())), this.up = ((0, ks.k)(this, tC), (0, ks.k)(this, kC, Ps.pH.Up())), this.dithering = ((0, ks.k)(this, oC), (0, ks.k)(this, EC, !1)), this.rawHdrOutput = ((0, ks.k)(this, PC), (0, ks.k)(this, OC, !1)), this.cloudiness = ((0, ks.k)(this, zC), (0, ks.k)(this, hC, 0)), this._cameraPosition = ((0, ks.k)(this, pC), Ps.pH.Zero()), this._skyOrientation = new Ps.Quaternion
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
        isReadyForSubMesh(Cs, ts) {
          const ks = ts._drawWrapper;
          if (this.isFrozen && ks.effect && ks._wasPreviouslyReady) return !0;
          ts.materialDefines || (ts.materialDefines = new Ms);
          const os = ts.materialDefines,
            Es = this.JY();
          if (this._isReadyForSubMesh(ts)) return !0;
          if ((0, Ts.W)(Cs, Es, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, os, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Ts.J)(Cs, os, !0, !1), os.IMAGEPROCESSINGPOSTPROCESS !== Es.imageProcessingConfiguration.applyByPostProcess && os.markAsMiscDirty(), os.DITHER !== this.dithering && os.markAsMiscDirty(), os.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && os.markAsMiscDirty(), os.isDirty) {
            os.markAsProcessed(), Es.resetCachedMaterial();
            const Cs = new fs.b;
            os.FOG && Cs.addFallback(1, "FOG"), os.IMAGEPROCESSINGPOSTPROCESS = Es.imageProcessingConfiguration.applyByPostProcess, os.DITHER = this.dithering, os.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const ks = [ps.h.PositionKind];
            os.VERTEXCOLOR && ks.push(ps.h.ColorKind);
            const Ps = "sky",
              Os = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, Hs.d)(Os);
            const zs = os.toString();
            ts.setEffect(Es.zH().createEffect(Ps, {
              attributes: ks,
              uniformsNames: Os,
              uniformBuffersNames: [],
              samplers: [],
              defines: zs,
              fallbacks: Cs,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Es.zH()), os, this._materialContext)
          }
          return !(!ts.effect || !ts.effect.isReady()) && (os._renderId = Es.getRenderId(), ks._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(ss, Cs, ts) {
          const ks = this.JY(),
            os = ts.materialDefines;
          if (!os) return;
          const Es = ts.effect;
          if (!Es) return;
          this._activeEffect = Es, this.bindOnlyWorldMatrix(ss), this._activeEffect.setMatrix("viewProjection", ks.getTransformMatrix()), this._mustRebind(ks, Es, ts) && ((0, Hs.e)(Es, this, ks), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Ts.n)(os, Es, ks)), ks.fogEnabled && Cs.applyFog && ks.fogMode !== xs.e.FOGMODE_NONE && this._activeEffect.setMatrix("view", ks.getViewMatrix()), (0, Ts.e)(ks, Cs, this._activeEffect, this.rawHdrOutput);
          const Os = ks.activeCamera;
          if (Os) {
            const ss = Os.getWorldMatrix();
            this._cameraPosition.x = ss.m[12], this._cameraPosition.y = ss.m[13], this._cameraPosition.z = ss.m[14], this._activeEffect.setVector3("cameraPosition", Ps.TmpVectors.pH[0].UW(this._cameraPosition).Sps(ks.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const ss = ks.zH()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", ws(ss?.texture?.type))
          }
          if (!this.useSunPosition) {
            const ss = Math.PI * (this.inclination - .5),
              Cs = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Cs) * Math.cos(ss), this.sunPosition.y = this.distance * Math.sin(-ss), this.sunPosition.z = this.distance * Math.sin(Cs) * Math.cos(ss), Ps.Quaternion.FromUnitVectorsToRef(Ps.pH.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Cs, this._activeEffect, ts)
        }
        getAnimatables() {
          return []
        }
        dispose(ss) {
          super.dispose(ss)
        }
        clone(Cs) {
          return Es.c.Clone((() => new ss(Cs, this.JY())), this)
        }
        serialize() {
          const ss = super.serialize();
          return ss.customType = "BABYLON.SkyMaterial", ss
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Cs, ts, ks) {
          return Es.c.Parse((() => new ss(Cs.name, ts)), Cs, ts, ks)
        }
      }, (() => {
        const ts = "function" === typeof Symbol && Symbol.metadata ? Object.create(Bs[Symbol.metadata] ?? null) : void 0;
        Cs = [(0, os.C)()], Os = [(0, os.C)()], hs = [(0, os.C)()], Ds = [(0, os.C)()], Xs = [(0, os.C)()], As = [(0, os.C)()], Ss = [(0, os.C)()], us = [(0, os.C)()], ns = [(0, os.A)()], vs = [(0, os.C)()], ls = [(0, os.A)()], Vs = [(0, os.A)()], Gs = [(0, os.C)()], as = [(0, os.C)()], Fs = [(0, os.C)()], (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: ss => "luminance" in ss,
            get: ss => ss.luminance,
            set: (ss, Cs) => {
              ss.luminance = Cs
            }
          },
          metadata: ts
        }, bs, cs), (0, ks.h)(null, null, Os, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: ss => "turbidity" in ss,
            get: ss => ss.turbidity,
            set: (ss, Cs) => {
              ss.turbidity = Cs
            }
          },
          metadata: ts
        }, Ks, Rs), (0, ks.h)(null, null, hs, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: ss => "rayleigh" in ss,
            get: ss => ss.rayleigh,
            set: (ss, Cs) => {
              ss.rayleigh = Cs
            }
          },
          metadata: ts
        }, Ls, gs), (0, ks.h)(null, null, Ds, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: ss => "mieCoefficient" in ss,
            get: ss => ss.mieCoefficient,
            set: (ss, Cs) => {
              ss.mieCoefficient = Cs
            }
          },
          metadata: ts
        }, Us, ys), (0, ks.h)(null, null, Xs, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: ss => "mieDirectionalG" in ss,
            get: ss => ss.mieDirectionalG,
            set: (ss, Cs) => {
              ss.mieDirectionalG = Cs
            }
          },
          metadata: ts
        }, Ws, is), (0, ks.h)(null, null, As, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: ss => "distance" in ss,
            get: ss => ss.distance,
            set: (ss, Cs) => {
              ss.distance = Cs
            }
          },
          metadata: ts
        }, rs, Zs), (0, ks.h)(null, null, Ss, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: ss => "inclination" in ss,
            get: ss => ss.inclination,
            set: (ss, Cs) => {
              ss.inclination = Cs
            }
          },
          metadata: ts
        }, Qs, Is), (0, ks.h)(null, null, us, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: ss => "azimuth" in ss,
            get: ss => ss.azimuth,
            set: (ss, Cs) => {
              ss.azimuth = Cs
            }
          },
          metadata: ts
        }, Ys, ds), (0, ks.h)(null, null, ns, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: ss => "sunPosition" in ss,
            get: ss => ss.sunPosition,
            set: (ss, Cs) => {
              ss.sunPosition = Cs
            }
          },
          metadata: ts
        }, es, Ns), (0, ks.h)(null, null, vs, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSunPosition" in ss,
            get: ss => ss.useSunPosition,
            set: (ss, Cs) => {
              ss.useSunPosition = Cs
            }
          },
          metadata: ts
        }, ms, sC), (0, ks.h)(null, null, ls, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "cameraOffset" in ss,
            get: ss => ss.cameraOffset,
            set: (ss, Cs) => {
              ss.cameraOffset = Cs
            }
          },
          metadata: ts
        }, CC, tC), (0, ks.h)(null, null, Vs, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: ss => "up" in ss,
            get: ss => ss.up,
            set: (ss, Cs) => {
              ss.up = Cs
            }
          },
          metadata: ts
        }, kC, oC), (0, ks.h)(null, null, Gs, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: ss => "dithering" in ss,
            get: ss => ss.dithering,
            set: (ss, Cs) => {
              ss.dithering = Cs
            }
          },
          metadata: ts
        }, EC, PC), (0, ks.h)(null, null, as, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: ss => "rawHdrOutput" in ss,
            get: ss => ss.rawHdrOutput,
            set: (ss, Cs) => {
              ss.rawHdrOutput = Cs
            }
          },
          metadata: ts
        }, OC, zC), (0, ks.h)(null, null, Fs, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: ss => "cloudiness" in ss,
            get: ss => ss.cloudiness,
            set: (ss, Cs) => {
              ss.cloudiness = Cs
            }
          },
          metadata: ts
        }, hC, pC), ts && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ts
        })
      })(), ss._ShaderLoader = new qs.d((() => [ts.e(682).then((() => ts(67227))), ts.e(675).then((() => ts(67234)))]), (() => [ts.e(699).then((() => ts(67243))), ts.e(693).then((() => ts(67247)))])), ss
    })();
    (0, Ds.g)("BABYLON.SkyMaterial", Xs)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);